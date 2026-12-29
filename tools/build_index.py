#!/usr/bin/env python3
"""Build client-side source navigation from the frozen GLn inventory, Python 3.11+.

Usage: python3 tools/build_index.py path/to/GLn_Codex_Kit
Only source inventory tables and tag coordinates are read into the published index.
No draft prose or review data are included.
"""
import argparse
import base64
import collections
import csv
import gzip
import hashlib
import itertools
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / 'library'
KINDS = ['theorem','def','lemma','structure','abbrev','instance','class','inductive','alias','opaque','axiom','class inductive']
BATCH = 512
def read(path):
    return json.loads(path.read_text(encoding='utf-8'))
def encode(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',',':')).encode()
def write_pack(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(gzip.compress(encode(obj), compresslevel=7, mtime=0))
def normalize(name):
    leaf = name.split('.')[-1] or name
    key = unicodedata.normalize('NFKD',leaf.lower())
    return re.sub(r'[\u0300-\u036f\s_\-\'’«»]+','',key) or leaf.lower()
def tag(module,ordinal):
    return f'X{module:06d}N{ordinal:05d}'
def read_rows(path):
    with path.open(newline='', encoding='utf8') as f:
        yield from csv.DictReader(f)
def assign_tags(root):
    # Keep only permanent tag coordinates. Never import sample prose into these packs.
    tags = collections.defaultdict(list)
    for f in sorted((root/'content').glob('[0-9]*.json')):
        for item in read(f):
            tags[int(f.stem)].append((item['start'],item['name'].split('.')[-1],item['id']))
    for r in read_rows(root/'data/targets.csv'):
        if r['group']!='main':continue
        loc,line=r['solution'].split('#L')
        i={'Results/Main.lean':129495,'Results/Beyond.lean':62909,'Results/Definitions.lean':128940}[loc]
        tags[i].append((int(line),r['source_name'].split('.')[-1],r['site_tag']))
    return tags
def build(root):
    dat=root/'data'
    lock=read(dat/'source.lock.json')
    assert lock==read(LIB/'source.lock.json')
    mods=read(dat/'modules.json')
    anonymous=read(dat/'anonymous.json')
    hashes=(dat/'lean_sha256.txt').read_text().splitlines()
    assert len(mods)==len(hashes)==129497 and mods[2911][0]=='Challenge'
    assert mods[129496][0]=='Results/All'
    paths=[m[0] for m in mods]
    alias_sources=assign_tags(root)
    reverse=[[] for _ in mods]
    divisions={r['prefix']:r['division'] for r in read_rows(dat/'divisions.csv')}
    groups={d:[] for d in divisions.values()}
    for n, m in enumerate(mods):
        for dep in m[2]:
            assert dep<n
            reverse[dep].append(n)
    write_pack(LIB/'paths.pack',paths)
    counts=collections.defaultdict(collections.Counter)
    imports=collections.defaultdict(collections.Counter)
    users=collections.defaultdict(collections.Counter)
    by_mod=[divisions.get('/'.join(p.split('/')[:2])) for p in paths]
    index=[]
    aliases={}
    batches=[]
    slots=[]
    total_named=0
    total_anon=0
    all_names={}
    for line in (dat/'symbols.jsonl').open(encoding='utf8'):
        i,symbols=json.loads(line)
        assert len(slots)==i%BATCH
        path,length,deps,depth,named=mods[i]
        assert named==len(symbols)
        d=by_mod[i]
        unnamed=anonymous.get(str(i),[])
        if d:
            total_named+=named
            total_anon+=len(unnamed)
            groups[d].append([i,'/'.join(path.split('/')[2:]) or path.split('/')[1],length,named,len(unnamed),depth,len(reverse[i])])
            counts[d].update(k for _,k,_ in symbols)
            imports[d].update(by_mod[n] for n in deps if by_mod[n]!=d)
            users[d].update(by_mod[n] for n in reverse[i] if by_mod[n]!=d)
        else:
            assert i==2911
        headers=sorted(symbols+[[ln,'instance',''] for ln in unnamed],key=lambda x:x[0])
        assert len(headers)<10000
        for ordinal,(ln,kind,name) in enumerate(headers,1):
            if name and d:
                key=normalize(name)
                index.append((key,name,i*10000+ordinal))
            if i in alias_sources:
                matches=[t for start,token,t in alias_sources[i] if ln==start and (not name or token==name.split('.')[-1])]
                if len(matches)==1:
                    aliases[matches[0]]=tag(i,ordinal)
        if i in alias_sources:
            for start,token,t in alias_sources[i]:
                if t in aliases:continue
                fallback=[j for j,(ln,kind,name) in enumerate(headers,1) if ln==start]
                if len(fallback)==1:aliases[t]=tag(i,fallback[0])
                else:print('Unresolved tag',i,t,token,start)
        small=[[ln,KINDS.index(k),name] for ln,k,name in headers]
        digest=base64.b64encode(bytes.fromhex(hashes[i])).decode('ascii')
        slots.append([path,length,d,deps,reverse[i],depth,digest,small])
        if len(slots)==BATCH or i==len(mods)-1:
            write_pack(LIB/'modules'/f'{i//BATCH}.pack',slots)
            batches.append(len(slots))
            slots=[]
    assert sum(batches)==len(mods)
    assert total_named==len(index)==1548335 and total_anon==11146
    assert len(aliases)==259,(len(aliases),'tag count')
    assert len(set(aliases.values()))==len(aliases), 'tag collision'
    assert sum(map(len,groups.values()))==129496
    print('Modules',len(mods),'named headers',len(index),'aliases',len(aliases),flush=True)
    for div,rr in groups.items():
        rr.sort(key=lambda r:(r[1].casefold(),r[1]))
        summary={'counts':counts[div],'imports':imports[div].most_common(),'users':users[div].most_common(),'rows':rr}
        write_pack(LIB/'divisions'/(div+'.pack'),summary)
    # Lexical lookup by the final component of a written Lean name.
    # Keep identical normalized keys together across page breaks.
    index.sort()
    keys=[]
    records=[]
    size=0
    def save():
        keys.append([records[0][0],records[-1][0],size])
        write_pack(LIB/'names'/f'{len(keys)-1}.pack',records)
    for key,match in itertools.groupby(index,key=lambda row:row[0]):
        names=[]
        for written,same in itertools.groupby(match,key=lambda row:row[1]):
            ids=[x[2] for x in same]
            names.append([written,ids])
            size+=len(ids)
        records.append([key,names])
        if size>=12500:
            save()
            records=[]
            size=0
    if records:save()
    assert sum(r[2] for r in keys)==total_named
    routes=read(dat/'routes.json')
    ids={p:i for i,p in enumerate(paths)}
    for k,r in routes.items():
        r['roots']=[ids[p] for p in r['roots']]
        q=r['roots'][:]
        closure=set()
        while q:
            x=q.pop()
            if x in closure:continue
            closure.add(x);q.extend(mods[x][2])
        assert len(closure)==r['modules']
        if k!='results':r['ids']=sorted(closure)
    write_pack(LIB/'routes.pack',routes)
    manifest={'revision':lock['revision'],'kinds':KINDS,'batch':BATCH,'last':len(mods)-1,'aliases':aliases,'index':keys}
    (LIB/'index.json').write_bytes(encode(manifest)+b'\n')
    print('Search shards',len(keys),'total bytes',sum(f.stat().st_size for f in LIB.rglob('*') if f.is_file()))
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('kit',type=Path)
    build(ap.parse_args().kit)
