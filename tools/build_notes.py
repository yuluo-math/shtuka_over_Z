#!/usr/bin/env python3
"""Check and assemble the edition register from selected, source-compared notes.

    python3 tools/build_notes.py
    python3 tools/build_notes.py --authors WORKDIR --source CHECKOUT

No drafts or work logs are read from the upstream project. When --authors is used,
WORKDIR has an editor's content/ subdirectory per contributor. Select only content
already compared to the cited source for publication as explanatory notes. This
checks links, coordinates and file hashes, not the mathematical reasoning itself.
"""
import argparse,base64,collections,functools,gzip,hashlib,json,re
from html.parser import HTMLParser
from pathlib import Path
from build_index import LIB,ROOT,encode,read,write_pack,tag
M=read(LIB/'index.json')
PATHS=json.load(gzip.open(LIB/'paths.pack'))
PATHIDS={p+'.lean':i for i,p in enumerate(PATHS)}
SHORT={v:k for k,v in M['aliases'].items()}
H=LIB/'notes'
class Body(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack=[]
        self.links=[]
    def handle_starttag(self,t,attrs):
        assert t in ('p','div','a','em','i','strong','b','sub','sup','ol','ul','li','code','span'),(t,attrs)
        if t=='a':
            assert len(attrs)==1 and attrs[0][0]=='href' and re.fullmatch(r'#[a-zA-Z0-9.-]+',attrs[0][1]) and 'a' not in self.stack,attrs
            self.links.append(attrs[0][1][1:])
        elif t=='div':assert attrs==[('class','formula')]
        else:assert not attrs,attrs
        self.stack.append(t)
    def handle_endtag(self,t):
        assert self.stack and self.stack.pop()==t,(t,self.stack)
    def handle_comment(self,data):raise ValueError('unexpected comment')
    def handle_decl(self,data):raise ValueError('unexpected declaration')
    def handle_pi(self,data):raise ValueError('unexpected instruction')
    def validate(self,body):
        self.feed(body)
        self.close()
        assert not self.stack,self.stack
        return self.links

@functools.lru_cache(maxsize=12)
def modblock(k):return json.load(gzip.open(LIB/'modules'/f'{k}.pack'))
def record(i):return modblock(i//M['batch'])[i%M['batch']]
def locate(path,a,b):
    i=PATHIDS[path]
    m=record(i)
    assert 1<=a<=b<=m[1],(path,a,b,m[1])
    for k,(ln,kind,name) in enumerate(m[-1],1):
        if ln==a:
            address=tag(i,k)
            return SHORT.get(address,address)
        if ln>a:break
    return f'm-{i:06d}'
def valid_address(id,known):
    if id in known or id in M['aliases']:return True
    if re.fullmatch('m-[0-9]{6}',id):return int(id[2:])<=M['last']
    if re.fullmatch('X[0-9]{6}N[0-9]{5}',id):
        i,k=int(id[1:7]),int(id[8:])
        return i<=M['last'] and 0<k<=len(record(i)[-1])
    return False
def optional(f):
    return read(f) if f.is_file() else {}
def check_source(i,roots):
    p=PATHS[i]+'.lean'
    for root in roots:
        f=root/p
        if f.is_file():
            data=f.read_bytes()
            assert base64.b64encode(hashlib.sha256(data).digest()).decode()==record(i)[6],p
            return data.decode('utf-8')
    raise FileNotFoundError(p)
def run(options):
    H.mkdir(exist_ok=True)
    bank=collections.defaultdict(dict)
    if not options.fresh:
        for path in sorted(H.glob('*.json')):
            for item in read(path):bank[int(path.stem)][item['id']]=item
    if options.authors:
        assert options.source
        for folder in sorted(options.authors.iterdir()):
            if not folder.is_dir():continue
            refs=optional(folder/'refs.json')
            for file in sorted(folder.glob('content/[0-9]*.json')):
                i=int(file.stem)
                for item in read(file):
                    key=item['id']
                    if i in options.skip:continue
                    assert item.pop('file')==PATHS[i]+'.lean',key
                    item.pop('status')
                    if key in refs:item['sources']=[r[:4]+[locate(*r[1:4])] for r in refs[key]]
                    bank[i][key]=item
    known={k for bb in bank.values() for k in bb}
    assert len(known)==sum(map(len,bank.values()))
    # Include supplemental rows for structure fields and generated declarations.
    labels=optional(ROOT/'content/titles.json')
    registry={}
    links=collections.defaultdict(set)
    nrefs=0
    spec_main={tag(2911,r[2]) for r in json.load(gzip.open(LIB/'concordance.pack')) if r[1]=='main'} if (LIB/'concordance.pack').exists() else set()
    total_proofs=0
    primary=set()
    solution_notes=0
    written_proofs=0
    pending=[]
    for i in sorted(bank):
        m=record(i)
        if options.source:
            roots=[options.source]
            if options.authors:
                roots.extend(options.authors.glob('*/source'))
                roots.extend(options.authors.glob('*/lean'))
            text=check_source(i,roots)
            if not (LIB/'archive.json').exists() and not options.no_local:
                write_pack(LIB/'texts'/f'{i}.pack',text)
        items=sorted(bank[i].values(),key=lambda e:(e['start'],e['id']))
        if str(i) not in labels:labels[str(i)]=items[0]['title']
        for row in items:
            k=row['id']
            assert re.fullmatch('[A-Z][A-Z0-9]{3,18}',k),k
            key=M['aliases'].get(k,k)
            assert 1<=row['start']<=row['end']<=m[1],(k,row['start'],row['end'],m[1])
            if key[0]=='X':
                parts=re.fullmatch(r'X(\d{6})N(\d{5})(?:F(\d+))?',key)
                assert parts and int(parts[1])==i,k
                ordinal=int(parts[2])-1
                assert 0<=ordinal<len(m[-1]),k
                line,kind,_=m[-1][ordinal]
                if not parts[3]:
                    assert key not in primary,('Duplicate note for',key)
                    primary.add(key)
                    if i!=2911:
                        solution_notes+=1
                        if M['kinds'][kind] in ('theorem','lemma'):
                            assert row['proof'],('Missing argument for',k)
                            written_proofs+=1
                assert line==row['start'] or (parts[3] and line<=row['start']), (k,line,row['start'])
            elif key.startswith('U'):assert int(key[1:7])==i
            else:raise ValueError(k)
            assert row['body'] and row['title'] and row['name']
            if row['kind'] in ('Lemma','Proposition','Theorem','Corollary'):assert row['proof'],k
            if k in spec_main or (i==2911 and row['kind']=='Assumption'):
                row['placeholder']=True
                if not row['proof'] and row['body'].startswith('<p><strong>Challenge.lean leaves this proof as a placeholder.'):
                    status,_,statement=row['body'].partition('</p>')
                    assert statement and status
                    row['body']=statement
                    row['proof']=status+'</p>'
            elif row['proof']:total_proofs+=1
            try:refs=Body().validate(row['body'])+Body().validate(row['proof'])
            except Exception as ex:raise ValueError(k) from ex
            nrefs+=len(refs)
            for ref in refs:
                if not valid_address(ref,known):pending.append((k,ref))
                links[k].add(ref)
            for name,file,a,b,dest in row.get('sources',[]):
                assert locate(file,a,b)==dest and valid_address(dest,known)
            registry[k]=[i,row['title'],row['kind'],sorted(links[k])]
        bank[i]=items
    assert not pending, pending[:20]
    for i,items in bank.items():
        (H/f'{i:06d}.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
    topics=optional(ROOT/'content/topics.json')
    divisions=optional(ROOT/'content/divisions.json')
    for collection in (topics,divisions):
        for k,item in collection.items():
            for v in Body().validate(item['body'])+[r[0] for r in item.get('links',[])]:
                assert valid_address(v,known) or v in topics or re.fullmatch(r'((div-|vol-|read-)[0-9.]+|statement|fields|theorem-d|assembly|G026|concordance|tags|notes)',v),(k,v)
    archive=optional(LIB/'archive.json')
    register={'revision':M['revision'],'titles':labels,'notes':registry,'topics':topics,'divisions':divisions,'archive':archive,'mentions':optional(LIB/'mentions.json'),'local':sorted(int(f.stem) for f in (LIB/'texts').glob('*.pack'))}
    register['noteHashes']={i:hashlib.sha256((H/f'{i:06d}.json').read_bytes()).hexdigest()[:12] for i in bank}
    if register['mentions']:
        # The numeric Mathlib locations in the packs refer to one shared table.
        # Keep forward links, backlinks and table on the same revision in browsers.
        digest=hashlib.sha256((LIB/'mentions.json').read_bytes())
        if (LIB/'mathlib.pack').exists():digest.update((LIB/'mathlib.pack').read_bytes())
        register['linkHash']=digest.hexdigest()[:12]
    register['coverage']={'expository':len(primary),'solution':solution_notes,
        'proofs':written_proofs,'arguments':total_proofs,'specification':len(record(2911)[-1])}
    if (LIB/'parallels.pack').exists():
        pairs=json.load(gzip.open(LIB/'parallels.pack'))
        assert len(pairs)==len(record(2911)[-1])
        register['paired']=sorted({2911}|{int(x[1:7]) for x in pairs if x})
    (ROOT/'edition.js').write_bytes(b'const edition = '+encode(register)+b';\n')
    print(len(known),'English notes in',len(bank),'modules,',total_proofs,'proofs or verifications,',nrefs,'inline links,',len(divisions),'divisions.')
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source',type=Path)
    ap.add_argument('--authors',type=Path)
    ap.add_argument('--skip',nargs='*',type=int,default=[])
    ap.add_argument('--fresh',action='store_true')
    ap.add_argument('--no-local',action='store_true')
    run(ap.parse_args())
