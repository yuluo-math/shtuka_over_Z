#!/usr/bin/env python3
"""Check and assemble the edition register from selected, source-compared notes.

    python3 tools/build_notes.py
    python3 tools/build_notes.py --authors WORKDIR --source CHECKOUT
    python3 -B tools/build_notes.py --authors WORKDIR --archive

No drafts or work logs are read from the upstream project. When --authors is used,
WORKDIR has an editor's content/ subdirectory per contributor. Select only content
already compared to the cited source for publication as explanatory notes. This
checks links, coordinates and file hashes, not the mathematical reasoning itself.

Choose --source to check against a checkout, or --archive to verify each noted
module against the bundled Lean source and its pinned SHA-256 without consulting
any checkout or contributor source directories. With no --authors, --archive
also works on the published notes alone. Both modes rebuild the register.
For a read-only check of every archived module use tools/archive.py --verify.
"""
import argparse,base64,collections,functools,gzip,hashlib,json,re
from html.parser import HTMLParser
from html import unescape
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
def searchable(html):
    # Retain displayed prose only, including subscripts and link labels.
    spaced=re.sub(r'</(?:li|p|div|ul|ol)>',' ',html or '')
    assert not re.search(r'[\x01-\x03]',spaced)
    spaced=spaced.replace('<sub>','\x01').replace('<sup>','\x02').replace('</sub>','\x03').replace('</sup>','\x03')
    return ' '.join(unescape(re.sub(r'<[^>]+>','',spaced)).split())

def search_index(bank):
    # Keep the large search table out of the initial page load. Sources and
    # links remain exclusively in the per-file notes used for reading.
    text=[]
    for i,entries in sorted(bank.items()):
        div=record(i)[2]
        for e in entries:
            statement=searchable(e['body'])
            proof='' if e.get('placeholder') else searchable(e.get('proof'))
            assert statement and (proof or not e.get('proof') or e.get('placeholder'))
            text.append([e['id'],div,e['name'],statement,proof])
    table=LIB/'english.pack'
    write_pack(table,text)
    return hashlib.sha256(table.read_bytes()).hexdigest()[:12]

def run(options):
    archive_reader=None
    if getattr(options,'archive',False):
        from archive import Archive
        archive_reader=Archive(LIB,index=M,paths=PATHS)
    if options.authors and not (options.source or archive_reader):
        raise ValueError('--authors requires --source CHECKOUT or --archive')
    H.mkdir(exist_ok=True)
    bank=collections.defaultdict(dict)
    if not options.fresh:
        for path in sorted(H.glob('*.json')):
            for item in read(path):bank[int(path.stem)][item['id']]=item
    if options.authors:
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
    specification=optional(LIB/'specification.json')
    if specification:assert specification['revision']==M['revision']
    holes={tag(2911,j) for j in specification.get('placeholders',[])}
    covered_holes=0
    total_proofs=0
    primary=set()
    solution_notes=0
    written_proofs=0
    pending=[]
    for i in sorted(bank):
        m=record(i)
        if archive_reader:
            # Sorted file numbers let the reader decompress each text batch
            # once. Reuse the module index batch already cached by record().
            text=archive_reader.source(i,m)
        elif options.source:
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
            elif key.startswith('U'):
                assert int(key[1:7])==i
                if re.fullmatch(r'U\d{6}L\d{6}',key) and row['kind']=='Definition':
                    # Extra addresses cover both anonymous examples of type
                    # Prop and named definitions introduced by a source macro.
                    assert not row['proof'] and int(key[8:])==row['start']
                    if options.source or archive_reader:
                        line = text.splitlines()[row['start']-1]
                        if re.match(r'\s*irreducible_def\s+', line):
                            assert re.match(r'\s*irreducible_def\s+'+re.escape(row['name'])+r'(?=\s|:|\(|\{|$)',line),k
                        else:
                            assert re.match(r'\s*example\s*:\s*Prop\s*:=',line),k
            else:raise ValueError(k)
            assert row['body'] and row['title'] and row['name']
            # A reference label containing a TeX interval can survive the
            # editorial conversion as literal Markdown, invisible to HTMLParser.
            for field in ('body','proof'):
                source = row[field]
                assert '~P~' not in source, (k,field,'unparsed paragraph break')
                prose = re.sub(r'\\\(.*?\\\)|\\\[.*?\\\]', '', source, flags=re.S)
                assert not re.search(r'\]\((?:\d+(?:\.\d+)?|#?[XE]\d{6}[NL]\d+)\)',prose), (k,field,'unresolved reference')
            if row['kind'] in ('Lemma','Proposition','Theorem','Corollary'):assert row['proof'],k
            if key in holes:
                covered_holes+=1
                if M['kinds'][kind]=='instance':row['construction']=True
                row['placeholder']=True
                if not row['proof'] and row['body'].startswith(('<p><strong>Challenge.lean leaves this proof as a placeholder.','<p><strong>Challenge.lean leaves this instance as a placeholder.')):
                    status,_,statement=row['body'].partition('</p>')
                    assert statement and status
                    row['body']=statement
                    row['proof']=status+'</p>'
            else:
                assert not row.get('placeholder'),k
                if row['proof']:total_proofs+=1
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
    # These are complete entries, displayed before the list of source files.
    # Do not move an example across divisions or silently replace a proof.
    selections=optional(ROOT/'content/selections.json')
    for d,key in selections.items():
        assert d in divisions and key in registry,(d,key)
        i=registry[key][0]
        x=M['aliases'].get(key,key)
        assert i!=2911 and record(i)[2]==d and x in primary,(d,key,i)
        divisions[d]['selection']=key
    archive=optional(LIB/'archive.json')
    # Resolve the short list of bookmarked source ranges at build time.
    # Expanding a topic should not download the full module directory.
    catalog=json.loads((ROOT/'catalog.js').read_text().split('=',1)[1].strip().removesuffix(';'))
    assert catalog['revision']==M['revision']
    bookmark_files={}
    for t in catalog['tags'].values():
        for ref in t['links']:
            path,lines=ref.split('#L')
            a,*b=map(int,lines.split('-L'))
            i=PATHIDS[path]
            assert 1<=a<=(b[0] if b else a)<=record(i)[1],ref
            bookmark_files[path]=i
    register={'resultFiles':bookmark_files,'revision':M['revision'],'titles':labels,'notes':registry,'topics':topics,'divisions':divisions,'archive':archive,'mentions':optional(LIB/'mentions.json'),'local':sorted(int(f.stem) for f in (LIB/'texts').glob('*.pack'))}
    guides=optional(ROOT/'content/module_guides.json')
    for key,html in guides.items():
        assert 0<=int(key)<=M['last'] and html
        for dest in Body().validate(html):
            assert valid_address(dest,known) or dest=='concordance',(key,dest)
    register['moduleGuides']=guides
    register['englishHash']=search_index(bank)
    if (LIB/'exports.json').exists():
        export=read(LIB/'exports.json')
        assert export['revision']==M['revision']
        register['exports']=export
        register['exportsHash']=hashlib.sha256((LIB/'exports.pack').read_bytes()).hexdigest()[:12]
    register['noteHashes']={i:hashlib.sha256((H/f'{i:06d}.json').read_bytes()).hexdigest()[:12] for i in bank}
    if register['mentions']:
        more=register['mentions']['extras']
        extra_notes={}
        for i,rows in bank.items():
            for row in rows:
                if (row['id'].startswith('U') and row['kind']=='Example') or (
                    re.fullmatch(r'U\d{6}L\d{6}',row['id']) and row['kind']=='Definition'):
                    assert any(row['start']==ln for ln,*_ in more.get(str(i),[0])[1:])
                    extra_notes[f"E{i:06d}L{row['start']:06d}"]=row['id']
        register['exampleNotes']=extra_notes
        # Compute the two transitive import sets from the actual local edges.
        # Each set contains its root and is independent of the reading order.
        groups={}
        if (LIB/'routes.pack').exists():
            routes=json.load(gzip.open(LIB/'routes.pack'))
            for title,route in [('The shtuka statement','shtuka_statement'),('Theorem D','theorem_d')]:
                wanted=routes[route]
                root,=wanted['roots']
                distance={root:0}
                queue=collections.deque([root])
                while queue:
                    i=queue.popleft()
                    for j in record(i)[3]:
                        if j not in distance:
                            distance[j]=distance[i]+1
                            queue.append(j)
                assert sorted(distance)==sorted(wanted['ids'])
                rows=[]
                for i,steps in sorted(distance.items(),key=lambda kv:kv[1]):
                    h=record(i)[-1]
                    count=sum(tag(i,k+1) in primary for k in range(len(h)))
                    proofs=sum(M['kinds'][kind] in ('theorem','lemma') for _,kind,name in h)
                    extras=more.get(str(i),[0])[1:]
                    covered=sum(f'E{i:06d}L{ln:06d}' in extra_notes for ln,*_ in extras)
                    rows.append([i,steps,len(h),count,proofs,len(extras),covered])
                groups[str(root)]={'title':title,'route':route,'rows':rows}
        register['focus']=groups
        # The Shtukas source directory and the import closures overlap, but
        # neither contains the other. Record the former independently.
        prefix='Motives/AbelianVarieties/Shtukas/'
        descriptions=read(ROOT/'content/shtukas.json')
        folders={key:[] for key in descriptions}
        for i,path in enumerate(PATHS):
            if not path.startswith(prefix):continue
            base=path[len(prefix):]
            h=record(i)[-1]
            extras=more.get(str(i),[0])[1:]
            total=len(h)+len(extras)
            count=sum(tag(i,k+1) in primary for k in range(len(h)))
            count+=sum(f'E{i:06d}L{ln:06d}' in extra_notes for ln,*_ in extras)
            proofs=sum(M['kinds'][kind] in ('theorem','lemma') for _,kind,name in h)
            folders[base.split('/')[0]].append([i,base,total,count,proofs,len(extras),[name for _,_,name in h]])
        sections=[]
        for key,rows in folders.items():
            title,summary,i,k,text=descriptions[key]
            assert rows and any(j==i for j,*_ in rows) and 1<=k<=len(record(i)[-1])
            sections.append([key,title,summary,tag(i,k),text,sorted(rows,key=lambda r:r[1])])
        register['shtukas']=sections
    if register['mentions']:
        # The numeric Mathlib locations in the packs refer to one shared table.
        # Keep forward links, backlinks and table on the same revision in browsers.
        digest=hashlib.sha256((LIB/'mentions.json').read_bytes())
        if (LIB/'mathlib.pack').exists():digest.update((LIB/'mathlib.pack').read_bytes())
        register['linkHash']=digest.hexdigest()[:12]
    register['coverage']={'expository':len(primary),'solution':solution_notes+len(register.get('exampleNotes',{})),
        'proofs':written_proofs,'placeholders':len(holes),'explainedHoles':covered_holes,'arguments':total_proofs,'specification':len(record(2911)[-1])}
    if (LIB/'parallels.pack').exists():
        pairs=json.load(gzip.open(LIB/'parallels.pack'))
        assert len(pairs)==len(record(2911)[-1])
        register['paired']=sorted({2911}|{int(x[1:7]) for x in pairs if x})
        # The written result and its binders and body coincide for many
        # definitions. Reuse the same explanation without counting it twice.
        # Arguments for gaps are displayed as separate submitted solutions.
        if specification:
            data={M['aliases'].get(e['id'],e['id']):e for rows in bank.values() for e in rows}
            parallel={}
            for mode,indices in [('same',specification['same']),('solution',specification['placeholders'])]:
                for n in indices:
                    e=data.get(pairs[n-1])
                    if not e or (mode=='same' and tag(2911,n) in data):continue
                    if mode=='solution':
                        assert e['proof'],('Missing separate argument for paired specification',tag(2911,n),e['id'])
                    item={k:e[k] for k in ['id','kind','title','proof']}
                    if mode=='same':item['body']=e['body']
                    item['mode']=mode
                    parallel[n]=item
            file=LIB/'parallel-notes.pack'
            write_pack(file,parallel)
            register['parallelHash']=hashlib.sha256(file.read_bytes()).hexdigest()[:12]
            register['coverage']['shared']=sum(e['mode']=='same' for e in parallel.values())
            register['coverage']['pairedProofs']=sum(e['mode']=='solution' for e in parallel.values())
            coverage=register['coverage']
            coverage['writtenSpecs']=sum(tag(2911,k) in primary for k in range(1,len(pairs)+1))
            coverage['matched']=sum(M['aliases'].get(key,key) in primary for key in pairs)
            assert coverage['writtenSpecs']+coverage['shared']==coverage['matched']==len(pairs),coverage
            assert coverage['pairedProofs']==coverage['placeholders']==coverage['explainedHoles'],coverage
            print(register['coverage']['shared'],'shared statements,',register['coverage']['pairedProofs'],'parallel arguments.')
    (ROOT/'edition.js').write_bytes(b'const edition = '+encode(register)+b';\n')
    print(len(known),'English notes in',len(bank),'modules,',total_proofs,'proofs or verifications,',nrefs,'inline links,',len(divisions),'divisions.')
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter)
    sources=ap.add_mutually_exclusive_group()
    sources.add_argument('--source',type=Path,metavar='CHECKOUT',help='validate against a Lean checkout')
    sources.add_argument('--archive',action='store_true',help='validate against the bundled pinned Lean archive')
    ap.add_argument('--authors',type=Path)
    ap.add_argument('--skip',nargs='*',type=int,default=[])
    ap.add_argument('--fresh',action='store_true')
    ap.add_argument('--no-local',action='store_true')
    options=ap.parse_args()
    if options.authors and not (options.source or options.archive):
        ap.error('--authors requires --source CHECKOUT or --archive')
    run(options)
