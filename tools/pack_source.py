#!/usr/bin/env python3
"""Build the static, lossless Lean text archive from a pinned source checkout.

Run python3 tools/pack_source.py path/to/gln, then tools/build_notes.py.
The browser checks the SHA-256 digest for each requested file again.
"""
import argparse
import base64
import gzip
import hashlib
import json
from pathlib import Path
from build_index import LIB,read,write_pack

def build(source,batch,partial=False):
    meta=read(LIB/'index.json')
    if (LIB/'archive.json').is_file():
        old=read(LIB/'archive.json')
        assert old['batch']==batch and old['revision']==meta['revision']
    rows=[]
    for i in range(meta['last']//meta['batch']+1):
        with gzip.open(LIB/'modules'/f'{i}.pack') as f:
            rows.extend((name+'.lean',sha) for name,_,_,_,_,_,sha,_ in json.load(f))
    assert len(rows)==meta['last']+1
    count=size=peak=n=0
    folder=LIB/'lean'
    for start in range(0,len(rows),batch):
        items=rows[start:start+batch]
        if partial and any(not (source/p).is_file() for p,_ in items):continue
        packed=[]
        for name,expected in items:
            b=(source/name).read_bytes()
            if hashlib.sha256(b).digest()!=base64.b64decode(expected):
                raise ValueError('Source digest mismatch at '+name)
            packed.append(b.decode('utf-8'))
        path=folder/f'{start//batch}.pack'
        write_pack(path,packed)
        with gzip.open(path) as f:assert json.load(f)==packed
        count+=len(items)
        n+=1
        size+=path.stat().st_size
        peak=max(peak,path.stat().st_size)
        if n%100==0:print(count,'sources packed',flush=True)
    if not partial:
        assert count==len(rows)
        archive={'revision':meta['revision'],'batch':batch,'files':count,'bytes':size,'parts':n}
        (LIB/'archive.json').write_text(json.dumps(archive,indent=2)+'\n')
    print(count,'files,',n,'blocks,',size,'bytes in total,',peak,'bytes in the largest block.')

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('source',type=Path)
    ap.add_argument('--batch',type=int,default=192)
    ap.add_argument('--partial',action='store_true',help='Build available blocks without publishing a manifest')
    args=ap.parse_args()
    assert 1<=args.batch<=1024
    build(args.source,args.batch,args.partial)
