#!/usr/bin/env python3
"""Exercise all compact indices and their cross-links without a checkout or network."""
import argparse,base64,collections,gzip,hashlib,json,sys
from pathlib import Path
from build_index import LIB,normalize,tag,read
def packed(file):
    with gzip.open(LIB/file) as stream:return json.load(stream)
def verify():
    meta=read(LIB/'index.json')
    assert meta['revision']==read(LIB/'source.lock.json')['revision']
    paths=packed('paths.pack')
    assert len(paths)==len(set(paths))==meta['last']+1
    headercount=anonymous=edges=lines=0
    names={}
    modules=[]
    divis={}
    for p in sorted((LIB/'divisions').glob('*.pack')):
        table=packed(p.relative_to(LIB));n=0
        for i,title,length,count,anon,depth,users in table['rows']:
            assert i not in divis and title and i!=2911
            n+=count
            divis[i]=(p.stem,length,count,anon,depth,users)
        assert n==sum(table['counts'].values())
    assert len(divis)==129496
    back=[[] for _ in paths]
    totals=collections.Counter()
    hashes=[]
    for block in range(meta['last']//meta['batch']+1):
        group=packed(f'modules/{block}.pack')
        for j,(name,n,d,imports,users,depth,sha,headers) in enumerate(group):
            i=block*meta['batch']+j
            assert name==paths[i] and len(base64.b64decode(sha))==32
            hashes.append(sha)
            assert depth==max((modules[x][0]+1 for x in imports),default=0)
            modules.append((depth,users,len(headers)))
            assert all(x<i for x in imports)
            assert all(x>i for x in users)
            for x in imports:
                back[x].append(i)
                if divis[x][0]!=d:totals[(d,divis[x][0])]+=1
            edges+=len(imports)
            if i==2911:
                assert name=='Challenge' and not d and len(headers)==5231
                continue
            ct=sum(bool(row[2]) for row in headers)
            assert (d,n,ct,len(headers)-ct,depth,len(users))==divis[i],i
            lines+=n
            anonymous+=len(headers)-ct
            headercount+=ct
            prev=0
            for ordinal,(line,kind,decl) in enumerate(headers,1):
                assert prev<=line<=n and kind<len(meta['kinds']),(i,n,line)
                prev=line
                if decl:names[i*10000+ordinal]=decl
                else:assert meta['kinds'][kind]=='instance'
    assert all(lst==modules[i][1] for i,lst in enumerate(back))
    for p in sorted((LIB/'divisions').glob('*.pack')):
        div=p.stem
        table=packed(p.relative_to(LIB))
        assert dict(table['imports'])=={x:n for (v,x),n in totals.items() if v==div}
        assert dict(table['users'])=={v:n for (v,x),n in totals.items() if x==div}
    assert len(names)==headercount==1548335 and anonymous==11146
    assert edges==344046 and lines==18164368,(edges,lines)
    before=''
    for k,(start,last,n) in enumerate(meta['index']):
        rows=packed(f'names/{k}.pack')
        assert rows[0][0]==start and rows[-1][0]==last
        count=0
        for key,group in rows:
            assert key>before
            before=key
            for decl,items in group:
                assert key==normalize(decl)
                for item in items:
                    assert names.pop(item)==decl
                count+=len(items)
        assert count==n
    assert not names
    for ref in meta['aliases'].values():
        assert int(ref[8:])<=modules[int(ref[1:7])][2]
    if (LIB/'archive.json').exists():
        arch=read(LIB/'archive.json')
        loaded=0
        for slot in range((len(paths)+arch['batch']-1)//arch['batch']):
            for text in packed(f'lean/{slot}.pack'):
                assert base64.b64encode(hashlib.sha256(text.encode()).digest()).decode()==hashes[loaded]
                loaded+=1
        assert loaded==len(paths)
        print(loaded,'source files matched the frozen hashes.')
    peers=None
    if (LIB/'parallels.pack').exists():
        peers=packed('parallels.pack')
        assert len(peers)==len(set(peers))==modules[2911][2]
        for key in peers:
            assert key[0]=='X' and key[7]=='N' and len(key)==13
            i=int(key[1:7])
            assert i!=2911 and 1<=int(key[8:])<=modules[i][2]
    if (LIB/'concordance.pack').exists():
        rows=packed('concordance.pack')
        assert len(rows)==3858 and len(set(x[0] for x in rows))==3858
        for name,role,k,line,derived,solutions,parent in rows:
            assert 1<=k<=modules[2911][2] and parent
            if peers:assert len(solutions)==1
            for id,i,ln in solutions:
                key=meta['aliases'].get(id,id)
                if peers:assert peers[k-1]==key
                assert int(key[1:7])==i and int(key[8:])<=modules[i][2] and ln>=1
    print(len(divis),'solution files,',lines,'lines,',edges,'direct imports,',headercount,'named headers and',anonymous,'anonymous instances. All index checks passed.')
if __name__=='__main__':verify()
