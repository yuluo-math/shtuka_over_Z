#!/usr/bin/env python3
r"""Build survey.js offline from content/survey.json and the current book.

Use $...$ for mathematics, doubling backslashes in JSON. A paragraph starting
with =$...$ is displayed. A main result has a setup, one theorem written as
an ordered list of parts (title and statement), and an idea of the proof.
Cite [the lemma](47635.6) in any of the paragraph lists. Each reading link
is a pair ["47635.6", "The seven conditions"].
The generator resolves the module and ordinal to a permanent tag and looks
up the section, so changes to the book never require renumbering citations.

Run after tools/build_book.py and before tools/refresh.py. Use --check for a
read-only comparison. Longer thematic notes live in content/topics.json.
"""
import argparse
from functools import lru_cache
import json
import re

from build_book import BOOK, LIB, ROOT, digest, js, read, tag, unpack

SOURCE = ROOT / 'content' / 'survey.json'
OUTPUT = ROOT / 'survey.js'
HEAD = ("'use strict';\n"
        "// Setups, theorem statements, proof ideas and reading locations for the permanent tags.\n"
        "const survey = ")


def unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Duplicate survey key {key}')
        result[key] = value
    return result


def build():
    source = json.loads(SOURCE.read_text(encoding='utf-8'), object_pairs_hook=unique)
    catalog, book = js('catalog'), js('monograph')
    meta = read(LIB / 'index.json')
    revision = read(LIB / 'source.lock.json')['revision']
    if not (catalog['revision'] == book['revision'] == meta['revision'] == revision):
        raise ValueError('The catalogue, book and inventory must match the pinned revision')
    if digest(BOOK / 'where.pack') != book['hashes']['where.pack']:
        raise ValueError('Rebuild the book before resolving survey sections')
    where = unpack(BOOK / 'where.pack')
    if source.keys() != catalog['tags'].keys():
        raise ValueError(f'Missing or unexpected tags {sorted(source.keys() ^ catalog["tags"].keys())}')

    @lru_cache(maxsize=8)
    def modules(block):
        return unpack(LIB / 'modules' / f'{block}.pack')

    def location(ref):
        if not isinstance(ref, str) or not re.fullmatch(r'[0-9]+\.[0-9]+', ref):
            raise ValueError(f'Expected module.ordinal, got {ref!r}')
        i, j = map(int, ref.split('.'))
        block, slot = divmod(i, meta['batch'])
        if i > meta['last'] or not 1 <= j <= len(modules(block)[slot][-1]):
            raise ValueError(f'Unknown declaration {ref}')
        sid = where[i][0]
        if sid not in book['heads']:
            raise ValueError(f'Unknown section {sid} for {ref}')
        return sid, tag(i, j)

    def prose(text, citations=False):
        if not isinstance(text, str) or not text.strip():
            raise ValueError('Expected nonempty survey text')
        plain = re.sub(r'\$[^$]+\$', '', text)
        if '$' in plain or re.search(r'</?[A-Za-z]+[ >]', plain):
            raise ValueError(f'Check math delimiters or HTML in {text!r}')
        text = re.sub(r'\$([^$]+)\$', r'\\(\1\\)', text)
        if '](' in text:
            pattern = r'\[([^\]]+)\]\(([0-9]+\.[0-9]+)\)'
            if not citations or '](' in re.sub(pattern, '', text):
                raise ValueError(f'Invalid citation in {text!r}')
            text = re.sub(pattern, lambda m: f'[{m[1]}](#{location(m[2])[1]})', text)
        return text

    def paragraphs(lines, field, minimum=1):
        if not isinstance(lines, list) or len(lines) < minimum:
            raise ValueError(f'Expected at least {minimum} paragraphs in {field}')
        result = [prose(line, citations=True) for line in lines]
        if not any(not line.startswith('=') for line in lines):
            raise ValueError(f'Expected explanatory text in {field}')
        for line in lines:
            if line.startswith('=') and not re.fullmatch(r'=\$[^$]+\$', line):
                raise ValueError(f'Invalid display in {field}: {line!r}')
        return result

    def theorem(parts):
        if not isinstance(parts, list) or not parts:
            raise ValueError('Expected at least one theorem part')
        titles = set()
        result = []
        for i, part in enumerate(parts, 1):
            if not isinstance(part, dict) or part.keys() != {'title', 'statement'}:
                raise ValueError(f'Expected title and statement in part {i}')
            title = prose(part['title'])
            normalized = ' '.join(title.split()).casefold()
            if normalized in titles:
                raise ValueError(f'Duplicate part title {title}')
            titles.add(normalized)
            result.append({'title': title, 'statement': paragraphs(part['statement'], f'part {i}')})
        return result

    def entry(key):
        item = source[key]
        main = key.startswith('G')
        fields = {'title', 'lead', 'links'}
        if main:
            fields.update(('setup', 'parts', 'idea'))
        if not isinstance(item, dict) or item.keys() != fields:
            raise ValueError(f'Expected fields {sorted(fields)}')
        out = {}
        if main:
            alias = meta['aliases'][key]
            out['section'], target = location(f'{alias[1:7]}.{alias[8:]}')
            if target != alias:
                raise ValueError(f'Invalid source alias {alias}')
        for field in ('title', 'lead'):
            out[field] = prose(item[field])
        if main:
            out['setup'] = paragraphs(item['setup'], 'setup')
            out['parts'] = theorem(item['parts'])
            out['idea'] = paragraphs(item['idea'], 'idea', 2)
        if not isinstance(item['links'], list) or len(item['links']) < 2:
            raise ValueError('Expected at least two reading links')
        out['links'] = [[*location(ref), prose(label)] for ref, label in item['links']]
        return out

    records = {}
    for key in catalog['tags']:
        try:
            records[key] = entry(key)
        except (ValueError, TypeError, KeyError) as error:
            raise ValueError(f'{key} in content/survey.json — {error}') from error
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if survey.js is stale, without writing')
    args = parser.parse_args()
    try:
        records = build()
    except ValueError as error:
        parser.error(str(error))
    data = (HEAD + json.dumps(records, ensure_ascii=False, indent=2) + ';\n').encode('utf-8')
    if not OUTPUT.is_file() or OUTPUT.read_bytes() != data:
        if args.check:
            parser.error('Stale survey.js. Run python3 -B tools/build_survey.py')
        OUTPUT.write_bytes(data)
    links = sum(len(row['links']) for row in records.values())
    print(f'{len(records)} tags, {links} reading links, {data.count(b"](#X")} inline citations.')


if __name__ == '__main__':
    main()
