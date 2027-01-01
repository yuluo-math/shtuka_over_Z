#!/usr/bin/env python3
"""Independently expand the published ranges and compare to the source inventory."""
from collections import Counter
from build_book import BOOK, CHALLENGE, LIB, REVIEW, ROOT, js, unpack, digest, read, tag
from build_index import encode
from hashlib import sha256
import re

def main():
    directory = js('monograph')
    captions = read(ROOT/'content'/'subsections.json')
    plans = read(ROOT/'content'/'reading-order.json')
    assert set(captions) <= set(directory['heads'])
    edition = js('edition')
    report = read(BOOK/'coverage.json')
    metadata = read(LIB/'index.json')
    assert metadata['revision']==directory['revision']==report['revision']==edition['revision']
    for name, expected in directory['hashes'].items():
        assert digest(LIB/'words/index.json' if name=='words' else BOOK/name)==expected, name
    n = metadata['last'] + 1
    assert report['byVolume']==directory['counts']
    where = unpack(BOOK/'where.pack')
    assert len(where)==n
    extra = edition['mentions']['extras']
    expected, imports, keys = [], [], {}
    # Check fully written volumes and sections, including anonymous examples, against the
    # source inventory independently of the progress ledger.
    examples={v:k for k,v in edition['exampleNotes'].items()}
    definitions=set()
    for uid,key in examples.items():
        if edition['notes'][uid][2]!='Definition':continue
        i=int(key[1:7])
        row,=[e for e in read(LIB/'notes'/f'{i:06d}.json') if e['id']==uid]
        assert row['kind']=='Definition' and not row['proof'] and row['start']==int(key[8:])
        (name, kind), = [(name, kind) for ln, name, kind in extra[str(i)][1:]
                         if ln == row['start']]
        assert kind == 'example' or (kind == 'irreducible_def' and row['name'] == name), key
        definitions.add(key)
    individual={key:Counter() for key in (
        '1','2','3','4','11','12','13','15','5.1.2'
    )}
    # Track continuous runs in sections that are still being written.
    # Every step up to and including the given endpoint is required.
    through = {}
    required_arguments = set()
    # Every direct reference from the individual notes of Volumes II and XI
    # should open an authored passage. A field is checked with its parent
    # structure, since only the structure is a declaration in the inventory.
    chapter_citations = {cid: Counter() for cid in
                         {sid.rsplit('.', 1)[0] for sid in report['bySection']
                          if sid.split('.')[0] in ('2', '11')}}
    cited_declarations = set()
    quality=read(REVIEW)
    # Every entry opened directly from the survey must have a source comparison.
    # Check the main theorem itself, the references in the prose and the reading list.
    survey = js('survey')
    targets = {metadata['aliases'][k] for k in survey if k.startswith('G')}
    for item in survey.values():
        for sid, key, _ in item['links']:
            assert where[int(key[1:7])][0] == sid, (key, sid)
            targets.add(key)
        if 'parts' in item:
            statements = [p for part in item['parts'] for p in part['statement']]
            for para in [*item['setup'], *statements, *item['idea']]:
                targets.update(re.findall(r'\]\(#(X\d{6}N\d{5})\)', para))
    for key in targets:
        assert key in quality and quality[key][1]&1 and quality[key][2], ('Unchecked survey reference',key)
        identifier=next((short for short, addr in metadata['aliases'].items() if addr==key),key)
        if identifier not in edition['notes']:
            identifier=key
        if edition['notes'][identifier][2] in ('Theorem','Lemma','Proposition','Corollary'):
            assert quality[key][1]&2, ('Unchecked argument linked from survey',key)
    print(f'{len(targets)} source comparisons for the main statements and direct survey references.')
    independent=read(ROOT/'content'/'independent-reviews.json')
    for key,record in independent.items():
        assert record['digest']==quality[key][0] and record['reference'].strip()
    proof_targets, proof_texts=Counter(),Counter()
    holes={tag(CHALLENGE,j) for j in read(LIB/'specification.json')['placeholders']}
    proof, placeholders = Counter(), Counter()
    for b in range(metadata['last']//metadata['batch']+1):
        for path,lines,division,uses,_,_,sha,h in unpack(LIB/'modules'/f'{b}.pack'):
            i = len(expected)
            sid = where[i][0]
            if i==CHALLENGE:
                assert sid=='0.1.1' and path=='Challenge'
            else:
                assert sid in directory['legacy'][division], (sid,path)
            for j,(ln,kind,name) in enumerate(h,1):
                if kind in (0,2):
                    proof[sid]+=1
            extras=extra.get(str(i),[len(h)])
            assert extras[0]==len(h)
            event=[(ln,tag(i,j)) for j,(ln,_,_) in enumerate(h,1)]
            event.extend((ln,f'E{i:06d}L{ln:06d}') for ln,name,kind in extras[1:])
            event.sort(key=lambda r:r[0])
            for _,key in event:
                if key in holes or key in definitions:continue
                kind=metadata['kinds'][h[int(key[8:])-1][1]] if key.startswith('X') else next(k for ln,_,k in extras[1:] if ln==int(key[8:]))
                if kind in ('theorem','lemma','example'):
                    proof_targets[sid]+=1
                    if sid in through:
                        required_arguments.add(key)
                    if key in quality and quality[key][1]==3 and quality[key][2]:
                        proof_texts[sid]+=1
            volume=sid.split('.')[0]
            scope=volume if volume in individual else sid
            if scope in individual and event:
                written=individual[scope]
                entries=read(LIB/'notes'/f'{i:06d}.json')
                by_id={metadata['aliases'].get(e['id'],examples.get(e['id'],e['id'])):e for e in entries}
                assert len(by_id)==len(entries),('Duplicate entry',i)
                for line,key in event:
                    e=by_id.get(key)
                    assert e and e['start']==line and e['body'].strip(),('Missing English text',key)
                    written['text']+=1
                    if key[0]=='E':
                        kind=next(k for ln,_,k in extras[1:] if ln==line)
                    else:
                        kind=metadata['kinds'][h[int(key[8:])-1][1]]
                    if kind in ('theorem','lemma','example') and key not in definitions:
                        assert e['proof'].strip() and not e.get('placeholder'),('Missing argument',key)
                        written[kind]+=1
            if len(extras)>1:
                assert len(set(k for _,k in event))==len(event)
                keys[i]=[k for _,k in event]
            expected.append(len(event))
            imports.append(uses)
    assert len(expected)==n
    assert sum(expected)==edition['mentions']['entries']
    assert expected[CHALLENGE]==edition['coverage']['specification']
    for addr in metadata['aliases'].values():
        i=int(addr[1:7])
        assert 1<=int(addr[8:])<=expected[i]-len(extra.get(str(i),[0]))+1
    cursor=[0]*n
    file_count=[0]*n
    checked=set()
    digests=set()
    bysection=report['bySection']
    previous=read(ROOT/'content'/'previous-steps.json')
    assert directory['redirects'].keys()==previous.keys()
    for file in sorted((LIB/'notes').glob('*.json')):
        for e in read(file):
            k=metadata['aliases'].get(e['id'],examples.get(e['id'],e['id']))
            if k not in quality:
                continue
            val=sha256(encode([metadata['revision']]+[e.get(a) for a in
                ('id','title','kind','name','start','end','body','proof')])).hexdigest()
            assert val==quality[k][0],k
            assert e['body'].strip() and (not quality[k][1]&2 or e['proof'].strip()), k
            assert k not in digests, k
            digests.add(k)
            chapter = where[int(file.stem)][0].rsplit('.', 1)[0]
            if chapter in chapter_citations:
                for ref in re.findall(r'href="#([^"]+)"', e['body']+e['proof']):
                    target = metadata['aliases'].get(ref, examples.get(ref, ref))
                    field = re.fullmatch(r'(X\d{6}N\d{5})F\d+', target)
                    if field:
                        assert ref in edition['notes'] or target in edition['notes'], (k, ref)
                        target = field[1]
                    assert target in quality and quality[target][1]&1 and quality[target][2], (k, ref)
                    cited_declarations.add(target)
                    chapter_citations[chapter][target] += 1
            if quality[k][1]&2:
                assert e['proof'].strip() and not e.get('placeholder'),k
    for vol, chapters in directory['volumes'].items():
        data=unpack(BOOK/f'{vol}.pack')
        for key,val in data['reviews'].items():
            assert key in quality and quality[key][1:]==val
            assert key not in checked
            checked.add(key)
        ids=[sid for ch in chapters for sid in ch['sections']]
        assert ids==list(data['sections'])
        for sid,section in data['sections'].items():
            head=directory['heads'][sid]
            complete=vol in individual or sid in individual
            if complete or not section['steps']:
                assert all(head.get(f) for f in ('opening', 'objective', 'exposition', 'remark')), sid
                if section['steps']:
                    assert sid in captions and head.get('landmarks'),sid
                else:
                    assert not head['count'] and not head['landmarks'],sid
                    assert all(edition['moduleGuides'].get(str(i)) for i in section['files']),sid
            count=bysection[sid]
            positions={i:at for at,i in enumerate(section['files'])}
            assert len(positions)==len(section['files'])==count['files']==head['files']
            for i in section['files']:
                file_count[i]+=1
                assert where[i][0]==sid
                assert all(positions[j]<positions[i] for j in imports[i] if j in positions),(i,sid)
            assert len(section['steps'])==count['subsections']==head['steps']
            assert set(section.get('order',{}))==set(map(str,section['files'])) & plans.keys()
            for file,order in section.get('order',{}).items():
                i=int(file)
                assert i not in keys and sorted(order)==list(range(expected[i])),file
                keys[i]=[tag(i,j+1) for j in order]
                actual=[]
                for title,anchor,_,segments in section['steps']:
                    for m,a,z in segments:
                        if m==i:
                            assert len(segments)==1 and anchor==keys[i][a],file
                            actual.append([title,[j+1 for j in order[a:z]]])
                assert actual==plans[file],file
            if complete:
                assert len(head.get('transitions',{}))==len(section['steps']), (sid,'missing introduction')
            if sid in through:
                end = through[sid]
                assert 0 < end <= len(section['steps'])
                assert all(str(j) in head.get('transitions', {}) for j in range(1, end+1))
                texts = arguments = 0
                for _, _, _, segments in section['steps'][:end]:
                    for i, start, stop in segments:
                        # Use the same printed positions for reordered files and
                        # anonymous examples as for the address check below.
                        for j in range(start, stop):
                            key = keys[i][j] if i in keys else tag(i, j+1)
                            assert key in quality and quality[key][1]&1 and quality[key][2], ('Missing comparison',key)
                            texts += 1
                            if key in required_arguments:
                                assert quality[key][1]&2, ('Missing argument',key)
                                arguments += 1
                print(f'Section {sid} through subsection {end} has {texts} texts and {arguments} proofs.')
            if sid in captions:
                assert len(captions[sid])==len(section['steps']),sid
                for row,(title,_,_,segments) in zip(captions[sid],section['steps']):
                    assert row[:2]==segments[0][:2],sid
                    if row[2] is None:
                        assert len(row)==3 and not complete,sid
                    else:
                        assert row[2]==title,sid
                assert head.get('transitions',{})=={str(j):row[2:] for j,row in enumerate(captions[sid],1) if len(row)>3},sid
            for key, label in head.get('landmarks', []):
                assert label and where[int(key[1:7])][0] == sid, (sid,key)
            if 'subheadings' in head:
                # A heading must begin a passage, never separate a formula
                # from its lead-in or drop the first paragraphs.
                groups = head['subheadings']
                assert groups and groups[0][0] == 0, sid
                previous_start = -1
                for start, title in groups:
                    assert previous_start < start < len(head['exposition']), sid
                    assert title.strip() and not head['exposition'][start].startswith(('=', '•')), sid
                    previous_start = start
            text = ' '.join([head.get('opening',''), head.get('objective',''), head.get('remark',''), head.get('background',''), *head.get('exposition', [])])
            assert '~P~' not in text, (sid,'unparsed paragraph or formula')
            for j,(_, *paragraphs) in head.get('transitions',{}).items():
                passage=' '.join(paragraphs)
                step=section['steps'][int(j)-1]
                # Anonymous examples occupy a position in the reading order but
                # do not increment the ordinal of the next named declaration.
                assert any(f'](#{keys[i][n] if i in keys else tag(i,n+1)})' in passage
                           for i,a,b in step[3] for n in range(a,b)),(sid,j,'no local reference')
                text+=' '+passage
            targets = [k for k, _ in head.get('landmarks', [])]
            targets.extend(re.findall(r'\]\(#([^)]+)\)',text))
            assert not re.search(r'\]\((?!#)',text), (sid,'unresolved citation')
            for key in targets:
                assert re.fullmatch(r'X\d{6}N\d{5}',key), (sid,key)
                i = int(key[1:7])
                assert 0 < int(key[8:]) <= expected[i]-len(extra.get(str(i),[0]))+1,key
            pos=0
            last=-1
            for step,(title,anchor,offset,segments) in enumerate(section['steps'],1):
                assert offset==pos and segments and title,(sid,step)
                hit=False
                for i,start,stop in segments:
                    assert i in positions and last<=positions[i]
                    last=positions[i]
                    assert start==cursor[i]<stop<=expected[i],(i,sid,step,start,stop,cursor[i])
                    if start==0:
                        assert where[i]==[sid,step,pos]
                    if i in keys:
                        hit |= anchor in keys[i][start:stop]
                    else:
                        hit |= int(anchor[1:7])==i and start<int(anchor[8:])<=stop
                    pos+=stop-start
                    cursor[i]=stop
                assert hit,(sid,step,anchor)
            assert pos==head['count']==count['entries']==count['integrated']
            assert count['theorems']==proof[sid]
            assert count['proofTargets']==proof_targets[sid]
            assert count['proofTexts']==proof_texts[sid]<=count['proofs']
            assert count['independent']==sum(where[int(k[1:7])][0]==sid for k in independent)
            assert count['untouched']+count['notes']==pos
            assert count['outstanding']+count['reviewed']==pos
            assert count['reviewed']<=count['statements']<=count['notes']
        for old,(sid,k,i,start) in previous.items():
            if sid.split('.')[0]!=vol:continue
            assert 1<=k<=len(data['sections'][sid]['steps'])
            assert data['sections'][sid]['steps'][k-1][3][0][:2]==[i,start],old
            assert directory['redirects'][old]=='s-'+sid+(f'-{k}' if k>1 else ''),old
        for field,v in report['byVolume'][vol].items():
            assert v==sum(bysection[sid].get(field,0) for sid in ids), (field,vol)
    assert checked==quality.keys()==digests
    short_names = {v: k for k, v in metadata['aliases'].items()}
    for key in cited_declarations:
        address = short_names.get(key, key)
        uid = edition['exampleNotes'].get(key, address)
        note = edition['notes'].get(uid) or edition['notes'][key]
        if note[2] in ('Theorem', 'Lemma', 'Corollary', 'Proposition', 'Example'):
            assert quality[key][1] & 2, ('Missing cited proof', key)
    for chapter, citations in sorted(chapter_citations.items()):
        print(f'Chapter {chapter} links to {len(citations):,} source-compared entries '
              f'in {sum(citations.values()):,} citations.')
    assert all(x==1 for x in file_count)
    assert expected==cursor
    for scope,written in individual.items():
        unit='Section' if '.' in scope else 'Volume'
        counts=report['by'+unit][scope]
        assert written['text']==counts['notes']==counts['entries'],scope
        assert written['theorem']+written['lemma']==counts['theorems'],scope
        assert counts['reviewed']==counts['entries']==counts['statements'],scope
        assert counts['proofTexts']==counts['proofTargets']==counts['theorems']+written['example'],scope
        print(f'{unit} {scope} individual texts and nonempty argument fields',dict(written))
    for field,v in report['total'].items():
        assert v==sum(row[field] for row in report['byVolume'].values())
    print(f'{sum(cursor):,} entries across {n:,} files. All ranges contiguous, all reverse addresses exact, no duplicate or missing owner.')
    print(f"{len(checked):,} editorial records. Volume XI contains {report['byVolume']['11']['entries']:,} entries.")
if __name__=='__main__':
    main()
