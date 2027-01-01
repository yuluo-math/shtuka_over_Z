#!/usr/bin/env python3
"""Arrange the frozen declaration inventory into a book and check its partition.

Run after build_notes.py. Source ordinals never depend on the arrangement.
Ranges are zero-based, half-open intervals in the editorial order when
one is supplied, and in source line order otherwise.
A numeric name is the volume, chapter and section; the old division is an alias.
"""
import argparse
from collections import Counter, defaultdict
import gzip
import hashlib
import json
from pathlib import Path
import re
import sys
from build_index import LIB, ROOT, read, encode, tag, write_pack

BOOK = LIB / 'book'
REVIEW = ROOT / 'content' / 'reviews.json'
CHALLENGE = 2911
FIELDS = ('files', 'entries', 'integrated', 'theorems', 'notes', 'statements',
          'proofs', 'proofTargets', 'proofTexts', 'reviewed', 'independent',
          'untouched', 'outstanding', 'placeholders', 'axioms', 'subsections')


def js(name):
    return json.loads((ROOT / (name + '.js')).read_text().split('=', 1)[1].strip().rstrip(';'))


def unpack(path):
    with gzip.open(path, 'rb') as stream:
        return json.load(stream)


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()[:12]


def key_for(id, aliases, examples):
    return aliases.get(id, examples.get(id, id))


def safe_review(authors, meta, edition):
    # Keep the mathematical content, not the dependency-list metadata, in the
    # fingerprint. Editing a statement, proof or its source interval loses credit.
    examples = {v: k for k, v in edition['exampleNotes'].items()}
    aliases = meta['aliases']
    def key(x):
        return key_for(x, aliases, examples)
    quality = read(REVIEW) if REVIEW.exists() else {}
    fingerprints = {}
    lookup = {}
    for file in sorted((LIB / 'notes').glob('*.json')):
        for e in read(file):
            k = key(e['id'])
            lookup[k] = e
            fingerprints[k] = hashlib.sha256(encode([meta['revision']] + [e.get(field)
                for field in ('id','title','kind','name','start','end','body','proof')])).hexdigest()
    new = {}
    if authors:
        for f in sorted(authors.glob('*/quality/[0-9]*.json')):
            notes = f.parent.parent / 'content' / f.name
            source = {key(row['id']):row for row in read(notes)} if notes.exists() else {}
            for id, item in read(f).items():
                k = key(id)
                if k not in fingerprints or (k in source and any(
                    source[k].get(a) != lookup[k].get(a) for a in ('title', 'body', 'proof'))):
                    print('Pending integration of reviewed text', k, file=sys.stderr)
                    continue
                assert re.fullmatch(r'X\d{6}N\d{5}|E\d{6}L\d{6}', k), (f, id)
                assert int(k[1:7]) == int(f.stem) and k not in new, (k, f)
                s = item.get('statement', False)
                p = item.get('proof', False)
                assert type(s) is bool and type(p) is bool and (s or p), (f, id)
                review = item.get('review', '').strip()
                assert not review or len(review) > 35, (f, id)
                if p:
                    assert lookup[k].get('proof') and not lookup[k].get('placeholder'), k
                candidate = [fingerprints[k], int(s) + 2 * int(p), review]
                # A changed text cannot inherit an old report by re-import.
                if k in quality and quality[k][0] != fingerprints[k] and quality[k][2] == review:
                    raise ValueError(f'Reread revised text and update the review for {k}')
                new[k] = candidate
    quality.update(new)
    for k, (fingerprint, flags, report) in quality.items():
        assert fingerprints.get(k) == fingerprint, ('Stale review', k)
        assert 1 <= flags <= 3
        assert not flags & 2 or (lookup[k]['proof'] and not lookup[k].get('placeholder')), k
    return dict(sorted(quality.items()))


def readable(name):
    special = {'AbsolutelyContinuousLemmas':'Absolute continuity','Compatibility02':'Compatibility II',
        'LogDerivLemmas':'Logarithmic derivatives','SumInjOnLemmas':'Sums over injections',
        'WithTopLemmas':'Adjoining a greatest element','CatZeroCone':'The CAT(0) cone',
        'LFunction':'L-functions','BlowUps':'Blow-ups','DeRham':'de Rham theory',
        'AbcAndZeta':'The abc conjecture and zeta functions','Defs':'Definitions',
        'GrothendieckTeichmuller':'Grothendieck–Teichmüller theory','TeichmullerForms':'Teichmüller forms',
        'ProPGrothendieckConjecture':'The pro-p Grothendieck conjecture'}
    if name in special:
        return special[name]
    text = re.sub(r'([a-z])([A-Z])',r'\1 \2',name)
    text = re.sub(r'([A-Z])([A-Z][a-z])',r'\1 \2',text).replace('_',' ')
    for k,v in [('Padic','p-adic'),('Mumford Tate','Mumford–Tate'),('Fontaine Mazur','Fontaine–Mazur'),
                ('Grothendieck Katz','Grothendieck–Katz'),('Riemann Hilbert','Riemann–Hilbert')]:
        text = text.replace(k, v)
    return re.sub(r' (And|Of|To|As|In|Over|The) ',lambda m:m[0].lower(),text)


def layout(catalog):
    structure = read(ROOT / 'content' / 'chapters.json')
    heads = {}
    by_old = {}
    prefixes = {}
    by_vol = defaultdict(list)
    for v in catalog['volumes']:
        n = v['number']
        old = {row[0]:row[1] for row in v['sections']}
        for j, chapter in enumerate(structure[str(n)], 1):
            cid = f'{n}.{j}'
            by_vol[n].append(dict(id=cid, title=chapter['title'], objective=chapter['objective'], sections=[]))
            if 'divisions' in chapter:
                sections = []
                for k in chapter['divisions']:
                    d = f'{n:02d}.{k:02d}'
                    sections.append(dict(title=readable(old[d]), division=d))
            else:
                sections = chapter['sections']
            for k, row in enumerate(sections, 1):
                sid = f'{cid}.{k}'
                by_vol[n][-1]['sections'].append(sid)
                heads[sid] = {name:value for name,value in row.items() if name!='paths'}
                if row.get('division'):
                    assert row['division'] not in by_old
                    by_old[row['division']] = sid
                else:
                    for p in row['paths']:
                        p = v['root']+'/'+p
                        assert p not in prefixes
                        prefixes[p] = sid
    heads['0.1.1'] = dict(title='Matching each assertion with its submitted solution',
        objective='Compare each specification with the corresponding solution at the same source revision.',
        background='The two columns of the concordance identify declarations with corresponding types. A gap in the specification retains its original status even when the solution supplies a proof.',
        remark='The submitted solution and the specification have different roles. Each has a separate stable address and its own account of the hypotheses.')
    by_vol[0].append(dict(id='0.1', title='The mathematical problems and their proposed solutions',
                         objective=heads['0.1.1']['objective'], sections=['0.1.1']))
    return by_vol, heads, by_old, prefixes


def ordered(files, deps, users, depth):
    # Read the supporting branches of the deepest conclusions first. Within a
    # branch, direct imports occur in the order used by its author.
    allowed = set(files)
    seen = set()
    result = []
    def visit(root):
        stack = [(root, False)]
        while stack:
            i, leave = stack.pop()
            if leave:
                result.append(i)
            elif i in allowed and i not in seen:
                seen.add(i)
                stack.append((i, True))
                stack.extend((j, False) for j in reversed(deps[i]))
    for i in sorted(files, key=lambda i:(-depth[i], -users[i], i)):
        visit(i)
    assert len(result) == len(files) == len(allowed)
    return result


def label_for(rows, titles, catalog, start, stop):
    # Prefer a titled mathematical assertion at the end of an argument. The
    # stable address also lets readers open it directly from a subsection.
    i, entries = rows
    candidates = []
    for j in range(start,stop):
        k, kind, name = entries[j]
        note = titles.get(k)
        score = 10 * bool(note) + 4 * (kind in ('theorem','lemma')) + bool(name)
        if name and re.match(r'(inst|aux|private|match_|proof_)',name.split('.')[-1]):
            score -= 3
        candidates.append((score,j,note or readable(name.split('.')[-1]) if name or note else '',k))
    score, pos, title, key = max(candidates)
    return score, title or catalog.get(str(i),'') or ('Instances of the construction' if not title else title), key


def pieces(n, entries):
    # Prefer starting a new group at a definition. Never detach the statement
    # from its proof. Every header occurs exactly once including anonymous ones.
    start = 0
    while n-start > 35:
        end = min(n-10, start+32)
        choices = range(start+17,end+1)
        cut = min(choices, key=lambda j:abs(j-start-25) + 6*(entries[j][1] not in ('def','structure','class','inductive')))
        yield start,cut
        start = cut
    if n>start:
        yield start,n


def build(options):
    meta = read(LIB/'index.json')
    edition = js('edition')
    catalog = js('catalog')
    assert edition['revision'] == meta['revision'] == catalog['revision']
    assert edition['mentions']['revision'] == meta['revision']
    volumes, heads, by_old, prefixes = layout(catalog)
    captions = read(ROOT/'content'/'subsections.json')
    plans = {int(i): groups for i,groups in read(ROOT/'content'/'reading-order.json').items()}
    orders = {}
    assert set(captions) <= set(heads), 'Subsection captions for an unknown section'
    aliases = meta['aliases']
    examples = {v:k for k,v in edition['exampleNotes'].items()}
    definitions = {k for uid,k in examples.items() if edition['notes'][uid][2]=='Definition'}
    titles = {key_for(id,aliases,examples):v[1] for id,v in edition['notes'].items()}
    quality = safe_review(options.authors,meta,edition)
    independent = read(ROOT/'content'/'independent-reviews.json')
    for key, record in independent.items():
        assert record['digest']==quality[key][0] and record['reference'].strip(), ('Review needs updating',key)
    specs = read(LIB/'specification.json')
    placeholders = {tag(CHALLENGE, j) for j in specs['placeholders']}
    shared = {tag(CHALLENGE, int(j)):row['title'] for j,row in unpack(LIB/'parallel-notes.pack').items()
              if row['mode']=='same'}
    assert not titles.keys() & shared.keys()
    titles.update(shared)
    stats = defaultdict(Counter)
    files = defaultdict(list)
    oldmap = defaultdict(set)
    lengths, users, depth, deps, owner, chunks, family = [],[],[],[],[],[],[]
    visited = set()
    seen_quality = set()
    extras = edition['mentions']['extras']
    paths = unpack(LIB/'paths.pack')
    kinds = Counter()
    n = meta['last']+1
    for b in range(1+meta['last']//meta['batch']):
        for path, lines, div, incoming, outgoing, level, sha, headers in unpack(LIB/'modules'/f'{b}.pack'):
            i = len(owner)
            assert path == paths[i] and all(0<=d<i for d in incoming)
            if i == CHALLENGE:
                assert path=='Challenge' and div is None
                sid = '0.1.1'
            elif div in by_old:
                sid = by_old[div]
            else:
                choices = [p for p in prefixes if path==p or path.startswith(p+'/')]
                assert len(choices)==1,(i,path,choices)
                visited.add(choices[0])
                sid = prefixes[choices[0]]
                assert int(div[:2])==int(sid.split('.')[0])
            if div:
                oldmap[div].add(sid)
            owner.append(sid)
            files[sid].append(i)
            deps.append(incoming)
            users.append(len(outgoing))
            depth.append(level)
            family.append(path.rpartition('/')[0])
            ledger = stats[sid]
            ledger['files'] += 1
            rows = [(ln, tag(i,j), meta['kinds'][kind], name)
                    for j,(ln,kind,name) in enumerate(headers,1)]
            if str(i) in extras:
                count, *extra = extras[str(i)]
                assert count==len(rows)
                assert len(set(ln for ln,*_ in extra))==len(extra)
                rows.extend((ln,f'E{i:06d}L{ln:06d}',kind,name) for ln,name,kind in extra)
                rows.sort(key=lambda r:r[0])
            entries = []
            for ln, key, kind, name in rows:
                assert 1 <= ln <= lines
                kinds[kind] += 1
                entries.append((key,kind,name))
                ledger['entries'] += 1
                ledger['theorems'] += int(kind in ('theorem','lemma'))
                ledger['axioms'] += int(kind=='axiom')
                ledger['placeholders'] += int(key in placeholders)
                needs_proof = kind in ('theorem','lemma','example') and key not in placeholders and key not in definitions
                ledger['proofTargets'] += needs_proof
                if key in titles:
                    ledger['notes'] += 1
                if key in quality:
                    assert key in titles
                    seen_quality.add(key)
                    _, marks, review = quality[key]
                    complete = bool(marks & 1)
                    proof = bool(marks & 2)
                    ledger['statements'] += complete
                    ledger['proofs'] += proof
                    ledger['proofTexts'] += int(needs_proof and complete and proof and bool(review))
                    if complete and review and (proof or not needs_proof):
                        ledger['reviewed'] += 1
                        ledger['independent'] += int(key in independent)
            lengths.append(len(rows))
            if i in plans:
                # The editorial order lists named ordinals. Keep original
                # ordinals for links, the concordance and source display.
                assert str(i) not in extras, (i, 'order must include examples')
                order = [j-1 for title,group in plans[i] for j in group]
                assert sorted(order)==list(range(len(entries))), (i, 'incomplete or repeated ordinal')
                orders[i] = order
                spans = []
                a = 0
                for title,group in plans[i]:
                    assert title.strip() and group
                    z = a + len(group)
                    spans.append((a,z,(0,title,entries[order[a]][0])))
                    a = z
                chunks.append(spans)
            else:
                chunks.append([(a,z,label_for((i,entries),titles,edition['titles'],a,z)) for a,z in pieces(len(rows),entries)])
    assert plans.keys()==orders.keys()
    assert len(paths)==len(owner)==n
    assert seen_quality==quality.keys(), quality.keys()-seen_quality
    assert set(prefixes)==visited, set(prefixes)-visited
    assert heads.keys()==files.keys(), heads.keys()-files.keys()
    assert set(oldmap)=={s[0] for v in catalog['volumes'] for s in v['sections']}
    assert sum(kinds.values())==edition['mentions']['entries']
    addresses = [None]*n
    parts = defaultdict(dict)
    edge = defaultdict(Counter)
    for i, incoming in enumerate(deps):
        for d in incoming:
            if owner[d]!=owner[i]:
                edge[owner[i]][owner[d]] += 1
    for sid, head in heads.items():
        v = int(sid.split('.')[0])
        ledger = stats[sid]
        if head.pop('inOrder',False):
            # In an authored sequence each path denotes one specific file.
            # Keep the progression through independent branches of the proof.
            selected = {paths[i]:i for i in files[sid]}
            seq = [selected[p] for p,s in prefixes.items() if s==sid]
            assert set(seq)==set(files[sid]), (sid,'incomplete sequence')
            order = {i:j for j,i in enumerate(seq)}
            assert all(order[d]<order[i] for i in seq for d in deps[i] if d in order),sid
        else:
            seq = ordered(files[sid],deps,users,depth)
        steps = []
        position = 0
        prev = None
        score = None
        for i in seq:
            addresses[i] = [sid, len(steps)+1, position]
            for start,end,(weight,title,key) in chunks[i]:
                same = prev is not None and i not in plans and prev not in plans and (family[prev]==family[i] or prev in deps[i])
                if not steps or not same or len(steps[-1][3])>=4 or position-steps[-1][2]+end-start>33:
                    steps.append([title, key, position, []])
                    score = weight
                elif weight>=score:
                    steps[-1][0:2] = title,key
                    score = weight
                if start==0:
                    addresses[i][1] = len(steps)
                steps[-1][3].append([i,start,end])
                position += end-start
                prev = i
        for i in seq:
            if not lengths[i]:
                addresses[i][1]=max(1,min(len(steps),addresses[i][1]))
        assert position==ledger['entries']
        if sid in captions:
            # Pin the opening passage as well as the number. If the partition
            # changes, an editor must check the mathematical scope of each title.
            assert len(captions[sid]) == len(steps), (sid, 'subsection count changed')
            for number, ((file, start, title, *passage), step) in enumerate(zip(captions[sid], steps), 1):
                assert step[3][0][:2] == [file, start], (sid, file, start)
                # Publish each finished passage immediately, keeping the ordinary
                # generated heading in slots that have no editorial text yet.
                if title is None:
                    assert not passage, (sid,number)
                    continue
                assert title.strip(), (sid, file, start)
                step[0] = title
                if passage:
                    assert all(isinstance(p,str) and p.strip() for p in passage), (sid,number)
                    head.setdefault('transitions',{})[str(number)] = [title,*passage]
        ledger['integrated']=position
        ledger['subsections']=len(steps)
        ledger['untouched']=position-ledger['notes']
        ledger['outstanding']=position-ledger['reviewed']
        head.update(count=position,steps=len(steps),files=len(seq))
        head['requires'] = [[other,n] for other,n in edge[sid].most_common()]
        parts[v][sid] = dict(steps=steps, files=seq)
        custom = {str(i):orders[i] for i in seq if i in orders}
        if custom:
            parts[v][sid]['order'] = custom
    assert all(addresses)
    counts = {}
    def totalize(rows):
        return {key:sum(r[key] for r in rows) for key in FIELDS}
    for v,chapters in volumes.items():
        for chapter in chapters:
            chapter['count']=sum(heads[sid]['count'] for sid in chapter['sections'])
        counts[v]=totalize([stats[k] for k in parts[v]])
    total=totalize(list(counts.values()))
    assert total['notes']==edition['coverage']['solution']+edition['coverage']['specification'],total
    assert total['entries']==total['integrated']==edition['mentions']['entries']
    assert total['files']==n
    assert total['placeholders']==len(placeholders)
    assert len(quality)>=total['reviewed']
    assert total['independent']==len(independent)
    BOOK.mkdir(parents=True,exist_ok=True)
    review_vol = defaultdict(dict)
    for key, (_, flags, note) in quality.items():
        sid = owner[int(key[1:7])]
        review_vol[int(sid.split('.')[0])][key]=[flags,note]
    hashes = {}
    for v in volumes:
        out = BOOK/f'{v}.pack'
        write_pack(out, dict(sections=parts[v], reviews=review_vol[v]))
        hashes[out.name]=digest(out)
    out = BOOK/'where.pack'
    write_pack(out, addresses)
    hashes[out.name]=digest(out)
    legacy = {d:[sid for sid in heads if sid in seq] for d,seq in sorted(oldmap.items())}
    report = dict(revision=meta['revision'], byVolume=counts,total=total,kinds=dict(kinds),bySection={k:totalize([v]) for k,v in stats.items()})
    (BOOK/'coverage.json').write_bytes(encode(report)+b'\n')
    hashes['coverage.json']=digest(BOOK/'coverage.json')
    if (LIB/'words/index.json').exists():
        search = read(LIB/'words/index.json')
        assert search['entries']==total['entries'] and search['revision']==meta['revision']
        hashes['words']=digest(LIB/'words/index.json')
    redirects = {}
    for old,(sid,step,i,start) in read(ROOT/'content'/'previous-steps.json').items():
        source,_,number = old[2:].rpartition('-')
        assert old.startswith('s-') and int(number)>heads[source]['steps'],old
        assert step>=1 and parts[int(sid.split('.')[0])][sid]['steps'][step-1][3][0][:2]==[i,start],old
        redirects[old] = 's-'+sid+(f'-{step}' if step>1 else '')
    directory = dict(revision=meta['revision'],volumes=volumes,heads=heads,legacy=legacy,redirects=redirects,
                     counts=counts,total=total,hashes=hashes)
    (ROOT/'monograph.js').write_bytes(b'const monograph = '+encode(directory)+b';\n')
    # One line per address preserves useful diffs while keeping the growing
    # ledger compact. The JSON object and all three fields stay unchanged.
    with REVIEW.open('w', encoding='utf-8') as stream:
        stream.write('{\n')
        for i, key in enumerate(sorted(quality)):
            if i:
                stream.write(',\n')
            stream.write(json.dumps(key) + ':')
            json.dump(quality[key], stream, ensure_ascii=False, separators=(',', ':'))
        stream.write('\n}\n')
    print(len(heads),'sections,',sum(map(len,volumes.values())),'chapters')
    print('Volume XI',counts[11])
    print('All',total)


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--authors',type=Path)
    build(ap.parse_args())
