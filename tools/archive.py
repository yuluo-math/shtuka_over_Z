#!/usr/bin/env python3
"""Read this edition's pinned Lean sources offline, using only the standard library.

    python3 -B tools/archive.py X129495N00001 > Main.lean
    python3 -B tools/archive.py --verify
    python3 -B tools/archive.py --all --output /path/to/sources

A tag selects its whole module, including imports, comments and original line
endings. A zero-based file number, m-129495, E000277L000105 or a short alias
such as G001 also works. Only the verified UTF-8 bytes go to standard output.
Verification reads every module without extracting it. Extraction recreates
the relative .lean paths, accepts identical files and stops at any conflict.
Already extracted files can be reused on the next run.
"""
import argparse
import base64
import gzip
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import zlib


LIB = Path(__file__).resolve().parents[1] / 'library'


def _read(path):
    with (gzip.open(path) if path.suffix == '.pack' else path.open('rb')) as stream:
        return json.load(stream)


class Archive:
    """Read verified text in file order, retaining just one batch per table."""

    def __init__(self, library=LIB, *, index=None, paths=None):
        self.library = Path(library)
        self.index = index if index is not None else _read(self.library / 'index.json')
        self.manifest = _read(self.library / 'archive.json')
        lock = _read(self.library / 'source.lock.json')
        self.revision = lock['revision']
        if (not re.fullmatch('[0-9a-f]{40}', self.revision)
                or self.index['revision'] != self.revision
                or self.manifest['revision'] != self.revision):
            raise ValueError('archive, index and source lock must pin the same revision')
        self.pins = {k: v for k, v in lock['sha256'].items() if k.endswith('.lean')}
        self.paths = paths if paths is not None else _read(self.library / 'paths.pack')
        count = len(self.paths)
        batch = self.manifest['batch']
        if (not count or count != self.index['last'] + 1 or count != self.manifest['files']
                or self.index['batch'] <= 0 or batch <= 0
                or self.manifest['parts'] != (count + batch - 1) // batch):
            raise ValueError('archive and module inventory sizes disagree')
        self._cache = {}

    def _entry(self, table, i):
        size = self.index['batch'] if table == 'modules' else self.manifest['batch']
        block, offset = divmod(i, size)
        if table not in self._cache or self._cache[table][0] != block:
            path = self.library / table / f'{block}.pack'
            rows = _read(path)
            if not isinstance(rows, list) or len(rows) != min(size, len(self.paths) - block * size):
                raise ValueError(f'incorrect batch length in {path}')
            self._cache[table] = block, rows
        return self._cache[table][1][offset]

    def _check_number(self, i):
        if not 0 <= i < len(self.paths):
            raise ValueError(f'file number out of range: {i}')

    def resolve(self, tag):
        """Resolve only actual addresses, including ordinals and indexed extra lines."""
        tag = tag.removeprefix('#')
        tag = self.index['aliases'].get(tag, tag)
        match = re.fullmatch(
            r'([0-9]{1,6})|m-([0-9]{6})|X([0-9]{6})N([0-9]{5})|E([0-9]{6})L([0-9]{6})',
            tag)
        if not match:
            raise ValueError(f'unknown address: {tag}')
        i = int(match[1] or match[2] or match[3] or match[5])
        self._check_number(i)
        if match[4] and not 1 <= int(match[4]) <= len(self._entry('modules', i)[-1]):
            raise ValueError(f'unknown declaration: {tag}')
        if match[6]:
            mentions = _read(self.library / 'mentions.json')
            if mentions['revision'] != self.revision:
                raise ValueError('extra line index has a different revision')
            extras = mentions['extras'].get(str(i), [0])[1:]
            if not any(row[0] == int(match[6]) for row in extras):
                raise ValueError(f'unknown extra line: {tag}')
        return i

    def _path(self, i):
        # Inventory paths are slash-separated module names without an extension.
        path = self.paths[i]
        if not re.fullmatch(r'[A-Za-z0-9_]+(?:/[A-Za-z0-9_]+)*', path):
            raise ValueError(f'unsafe module path at {i}: {path!r}')
        return path + '.lean'

    def source(self, i, record=None):
        """Check a module against its SHA-256, optionally reusing a loaded index row."""
        self._check_number(i)
        path = self._path(i)
        if record is None:
            record = self._entry('modules', i)
        if record[0] != self.paths[i]:
            raise ValueError(f'path mismatch at {i}: {path}')
        text = self._entry('lean', i)
        if not isinstance(text, str):
            raise ValueError(f'expected Lean text for {path}')
        digest = hashlib.sha256(text.encode('utf-8'))
        if (base64.b64encode(digest.digest()).decode('ascii') != record[6]
                or path in self.pins and self.pins[path] != digest.hexdigest()):
            raise ValueError(f'SHA-256 mismatch for {path}')
        return text

    def files(self):
        """Yield every verified (relative filename, text) in inventory order."""
        parts = list((self.library / 'lean').glob('*.pack'))
        if (len(parts) != self.manifest['parts']
                or sum(p.stat().st_size for p in parts) != self.manifest['bytes']):
            raise ValueError('archive part count or compressed size disagrees with manifest')
        seen = set()
        missing = set(self.pins)
        for i in range(len(self.paths)):
            path = self._path(i)
            missing.discard(path)
            if path.casefold() in seen:
                raise ValueError(f'duplicate module path: {path}')
            seen.add(path.casefold())
        if missing:
            raise ValueError(f'missing locked Lean files: {sorted(missing)}')
        del seen
        for i, path in enumerate(self.paths):
            yield path + '.lean', self.source(i)


def _write(root, path, data):
    # Anchor every lookup below the open directory. Never traverse a symlink
    # in the destination tree, even if the directory changes during extraction.
    *parents, name = path.split('/')
    directory = os.dup(root)
    try:
        for part in parents:
            try:
                os.mkdir(part, dir_fd=directory)
            except FileExistsError:
                pass
            child = os.open(part, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=directory)
            os.close(directory)
            directory = child
        try:
            fd = os.open(name, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o666, dir_fd=directory)
        except FileExistsError:
            info = os.stat(name, dir_fd=directory, follow_symlinks=False)
            if stat.S_ISREG(info.st_mode) and info.st_size == len(data):
                fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=directory)
                with os.fdopen(fd, 'rb') as f:
                    if f.read(len(data) + 1) == data:
                        return
            raise FileExistsError(f'refusing to overwrite {path}') from None
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
    finally:
        os.close(directory)


def extract(archive, output):
    """Extract on systems supporting symlink-safe directory-relative operations."""
    if not hasattr(os, 'O_NOFOLLOW') or os.open not in os.supports_dir_fd:
        raise OSError('safe extraction requires directory-relative open with O_NOFOLLOW')
    output.mkdir(parents=True, exist_ok=True)
    root = os.open(output, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        for path, text in archive.files():
            _write(root, path, text.encode('utf-8'))
    finally:
        os.close(root)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('tag', metavar='TAG', nargs='?', help='print a complete Lean module')
    mode.add_argument('--all', action='store_true', help='extract all Lean files to --output')
    mode.add_argument('--verify', action='store_true', help='check the full archive without writing')
    parser.add_argument('--output', type=Path, metavar='DIR')
    args = parser.parse_args()
    if args.all != (args.output is not None):
        parser.error('--all and --output DIR must be used together')
    try:
        archive = Archive()
        if args.tag is not None:
            sys.stdout.buffer.write(archive.source(archive.resolve(args.tag)).encode('utf-8'))
            return
        if args.verify:
            for _ in archive.files():
                pass
        else:
            extract(archive, args.output)
        print(f'Verified {len(archive.paths)} Lean files at {archive.revision}.')
    except (OSError, EOFError, ValueError, KeyError, TypeError, IndexError, zlib.error) as error:
        parser.exit(1, f'{parser.prog}: {error}\n')


if __name__ == '__main__':
    main()
