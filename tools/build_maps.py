#!/usr/bin/env python3
r"""Build maps.js offline from content/maps.json and content/survey.json.

List each result's nodes in dependency order. A node's "from" field names
earlier nodes, "refs" gives module.ordinal citations, and "parts" numbers
the theorem parts from one. Use $...$ for inline mathematics in labels and
text, doubling backslashes in JSON. Run after tools/build_book.py and before
tools/refresh.py. Use --check to compare without writing.
"""
import argparse
import json
import re

from build_book import ROOT, tag
import build_survey

SOURCE = ROOT / 'content' / 'maps.json'
OUTPUT = ROOT / 'maps.js'
HEAD = ("'use strict';\n"
        "// Concepts, arguments and theorem parts for the Main Results.\n"
        "const proofMaps = ")
FIELDS = {'id', 'kind', 'label', 'text', 'from', 'refs', 'parts'}
KINDS = {'concept', 'step', 'claim'}
MATH = re.compile(r'\$([^$]+)\$')
CITATION = re.compile(r'\]\(#(X[0-9]{6}N[0-9]{5})\)')


def unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Duplicate map key {key}')
        result[key] = value
    return result


def prose(value, field):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f'Expected nonempty {field}')
    plain = MATH.sub('x', value)
    if ('$' in plain or '\\' in plain or plain.lstrip().startswith('=')
            or any(not match[1].strip() for match in MATH.finditer(value))
            or re.search(r'[\x00-\x1f]', value)):
        raise ValueError(f'Check inline math delimiters and JSON escapes in {field}')
    if '](' in plain or re.search(r'</?[A-Za-z]+[ >]|[:;]', plain):
        raise ValueError(f'Unexpected markup or prose punctuation in {field}')
    if field == 'label' and (len(plain.strip()) > 40 or plain.rstrip().endswith('.')):
        raise ValueError(f'Expected a short label without a terminal period, got {value!r}')
    return MATH.sub(r'\\(\1\\)', value)


def source_tag(ref):
    if not isinstance(ref, str) or not re.fullmatch(r'[0-9]+\.[0-9]+', ref):
        raise ValueError(f'Expected module.ordinal, got {ref!r}')
    return tag(*map(int, ref.split('.')))


def proof_map(record, survey):
    if not isinstance(record, dict) or record.keys() != {'nodes'}:
        raise ValueError('Expected an object with a nodes field')
    nodes = record['nodes']
    if not isinstance(nodes, list) or len(nodes) < 3:
        raise ValueError('Expected at least 3 nodes')

    # build_survey.build has already checked each source coordinate against
    # the frozen inventory and converted inline citations to permanent tags.
    required = set(CITATION.findall('\n'.join(survey['idea'])))
    allowed = required | {key for _, key, _ in survey['links']}
    allowed.update(CITATION.findall('\n'.join(survey['setup'])))
    for part in survey['parts']:
        allowed.update(CITATION.findall('\n'.join(part['statement'])))

    kinds = {}
    used = set()
    cited = set()
    assigned = set()
    expected = set(range(1, len(survey['parts']) + 1))
    result = []
    for index, node in enumerate(nodes, 1):
        if not isinstance(node, dict) or node.keys() != FIELDS:
            raise ValueError(f'Expected fields {sorted(FIELDS)} in node {index}')
        key, kind = node['id'], node['kind']
        if not isinstance(key, str) or not re.fullmatch(r'[a-z][a-z0-9-]*', key) or key in kinds:
            raise ValueError(f'Invalid or repeated node id {key!r}')
        if not isinstance(kind, str) or kind not in KINDS:
            raise ValueError(f'Unknown kind {kind!r} for {key}')
        if not all(isinstance(node[field], list) for field in ('from', 'refs', 'parts')):
            raise ValueError(f'Expected lists for from, refs and parts in {key}')

        # An edge can only start at an earlier node. This rules out cycles,
        # including self-loops, without reordering the authored diagram.
        parents = node['from']
        for parent in parents:
            if not isinstance(parent, str) or parent not in kinds:
                raise ValueError(f'{key} refers to an unknown or later node {parent!r}')
            if kinds[parent] == 'claim' or (kind == 'concept' and kinds[parent] == 'step'):
                raise ValueError(f'Invalid edge from {parent} to {key}')
        if len(set(parents)) != len(parents):
            raise ValueError(f'Repeated incoming edge in {key}')
        used.update(parents)
        kinds[key] = kind

        parts = node['parts']
        if kind == 'claim' and (not parts or not parents):
            raise ValueError(f'Claim {key} needs both incoming edges and theorem parts')
        if kind != 'claim' and parts:
            raise ValueError(f'Only a claim can cover theorem parts in {key}')
        for number in parts:
            if type(number) is not int or number not in expected or number in assigned:
                raise ValueError(f'Invalid or repeated theorem part {number!r} in {key}')
            assigned.add(number)

        refs = [source_tag(ref) for ref in node['refs']]
        if kind == 'step' and not refs:
            raise ValueError(f'Step {key} needs a source')
        if len(set(refs)) != len(refs):
            raise ValueError(f'Repeated source in {key}')
        if set(refs) - allowed:
            raise ValueError(f'Uncited source for {key}: {sorted(set(refs) - allowed)}')
        cited.update(refs)
        try:
            label = prose(node['label'], 'label')
            text = prose(node['text'], 'text')
        except ValueError as error:
            raise ValueError(f'{key} — {error}') from error
        result.append({'id': key, 'kind': kind, 'label': label, 'text': text,
                       'from': parents, 'refs': refs, 'parts': parts})

    if set(kinds.values()) != KINDS:
        raise ValueError('Include concepts, steps and claims')
    unused = {key for key, kind in kinds.items() if kind != 'claim'} - used
    if unused:
        raise ValueError(f'Nodes without an outgoing edge: {sorted(unused)}')
    if expected - assigned:
        raise ValueError(f'Missing theorem parts {sorted(expected - assigned)}')
    if required - cited:
        raise ValueError(f'Missing proof idea citations {sorted(required - cited)}')
    return result


def build():
    source = json.loads(SOURCE.read_text(encoding='utf-8'), object_pairs_hook=unique)
    if not isinstance(source, dict):
        raise ValueError('Expected maps keyed by Main Result tag')
    survey = build_survey.build()
    keys = sorted(key for key in survey if key.startswith('G'))
    if source.keys() != set(keys):
        raise ValueError(f'Missing or unexpected map tags {sorted(source.keys() ^ set(keys))}')
    records = {}
    for key in keys:
        try:
            records[key] = proof_map(source[key], survey[key])
        except ValueError as error:
            raise ValueError(f'{key} in content/maps.json — {error}') from error
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if maps.js is stale, without writing')
    args = parser.parse_args()
    try:
        records = build()
    except (OSError, ValueError) as error:
        parser.error(str(error))
    data = (HEAD + json.dumps(records, ensure_ascii=False, indent=2) + ';\n').encode('utf-8')
    if not OUTPUT.is_file() or OUTPUT.read_bytes() != data:
        if args.check:
            parser.error('Stale maps.js. Run python3 -B tools/build_maps.py')
        OUTPUT.write_bytes(data)
    nodes = [node for graph in records.values() for node in graph]
    edges, refs, parts = (sum(len(node[field]) for node in nodes) for field in ('from', 'refs', 'parts'))
    print(f'{len(records)} maps, {len(nodes)} nodes, {edges} edges, {refs} citations, {parts} theorem parts.')


if __name__ == '__main__':
    main()
