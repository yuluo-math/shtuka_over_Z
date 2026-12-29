'use strict';
// Build an index of explicit written names and their occurrences. A unique
// spelling in the import closure is a navigation aid, never an elaboration result.
// Usage: node --max-old-space-size=3000 tools/build_mentions.cjs [path/to/gln] [--mathlib=path/to/mathlib4]
// --sample=DEST is for an incomplete sandbox checkout. It writes outside library/.
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),lib=path.join(root,'library');
const argv=process.argv.slice(2),source=argv.find(s=>!s.startsWith('--'));
const test=argv.find(s=>s.startsWith('--sample='))?.slice(9);
const dest=test?path.resolve(test):lib;
const mathDir=argv.find(s=>s.startsWith('--mathlib='))?.slice(10);
const math=mathDir?require('./mathlib_names.cjs')(mathDir):null;
let external=0,externalEntries=0;
const externalTargets=new Map();
const read=p=>JSON.parse(fs.readFileSync(path.join(lib,p+'.json'),'utf8'));
const unpack=p=>JSON.parse(z.gunzipSync(fs.readFileSync(path.join(lib,p+'.pack'))));
const save=(name,value)=>{
  const p=path.join(dest,name+'.pack');
  fs.mkdirSync(path.dirname(p),{recursive:true});
  const buf=z.gzipSync(Buffer.from(JSON.stringify(value)),{level:7});
  fs.writeFileSync(p,buf);size+=buf.length;peak=Math.max(peak,buf.length);
};
const meta=read('index'),archive=!source&&read('archive'),total=meta.last+1;
const LeanText=new Function(fs.readFileSync(path.join(root,'reader/parse.js'),'utf8')+'\nreturn LeanText')();
if(test&&dest===lib)throw Error('Incomplete runs require a temporary destination.');
let slot=-1,records;
function bytes(i,p,sha){
  let b;
  if(source){
    const file=path.join(source,p+'.lean');
    if(test&&!fs.existsSync(file))return;
    b=fs.readFileSync(file);
  }else{
    if(Math.floor(i/archive.batch)!==slot){
      slot=Math.floor(i/archive.batch);records=unpack('lean/'+slot);
    }
    b=Buffer.from(records[i%archive.batch]);
  }
  if(crypto.createHash('sha256').update(b).digest('base64')!==sha)throw Error('Digest mismatch on '+p);
  return b;
}
const batch=1024,base=10000;
const propositions=new Map(),sorts=new Map(),ids=new Map(),uniqueLeaf=new Map(),files=new Array(total),depth=new Uint16Array(total);
const offsets=new Uint32Array(total+1),extras={},taking=new Uint32Array(total);
const head=new Uint32Array(1800000),stores=[],chunk=1048576;
let size=0,peak=0,expansions=0,edges=0,targets=0,linked=0,readFiles=0,count=0,loaded=0,withExtras=0;
function index(map,name,code){
  if(!name||name==='_')return;
  const old=map.get(name);
  if(!old)map.set(name,code);
  else if(Array.isArray(old))old.push(code);
  else if(old!==code)map.set(name,[old,code]);
}
function pushEdge(code,from){
  const index=offsets[Math.floor(code/base)]+code%base-1;
  if(!Number.isFinite(index)||index>=count||index<0||index>=head.length)throw Error('Bad edge '+from+' → '+code);
  const e=++edges,block=Math.floor(e/chunk),k=(e%chunk)*2;
  if(!stores[block])stores[block]=new Uint32Array(chunk*2);
  const a=stores[block];
  a[k]=from;a[k+1]=head[index];if(!head[index])targets++;head[index]=e;
}
function incoming(index){
  const result=[];
  for(let n=head[index];n;){
    const arr=stores[Math.floor(n/chunk)],k=(n%chunk)*2;
    result.push(arr[k]);n=arr[k+1];
  }
  return result.length?result.reverse():null;
}
const stop=new Set(('abbrev axiom def lemma theorem structure class instance example inductive where by generalize import end universe variable open scoped noncomputable '+
 'using show case with rename_i take from have haveI let letI suffices fun if then else match return matchAlts do as in at only this that false true True False type Type Prop Sort some none '+
 'by_cases by_contra push_neg norm_cast norm_num apply_fun ext1 rfl simp simp_all simpa rw rwa nth_rw exact exact? apply apply? aesop decide grind constructor cases obtain rcases sorry admit done intro intros assumption inferInstance inferInstanceAs '+
 'intros ext ring ring_nf convert induction change first skip refine omega left right all_goals linarith nlinarith gcongr syntax macro').split(/\s+/));
const identifier=/[\p{L}_][\p{L}\p{M}\p{N}_'′!?]*(?:\.[\p{L}_][\p{L}\p{M}\p{N}_'′!?]*)*/gu;
const localNames=/\b(?:haveI?|letI?|fun|intro|rintro|obtain|choose|rcases)\s+(?:⟨\s*)?([\p{L}\p{M}\p{N}_'′ ]+)/gu;
function indexFile(i,row){
  const [p,lines,div,imports,users,h,sha,headers]=row;
  depth[i]=h;files[i]=imports;
  const b=bytes(i,p,sha),m={i,path:p,lines,div,imports,users,depth:h,sha,headers};
  offsets[i]=count;
  if(!b){count+=headers.length;return null}
  readFiles++;
  const {items,examples}=LeanText.parse(m,b.toString('utf8'),meta.kinds);
  if(examples.length){
    extras[i]=[items.length,...examples.map(e=>[e.ln,e.name,e.kind])];withExtras+=examples.length;
  }
  const list=[...items,...examples].sort((a,b)=>a.ln-b.ln);
  if(list.length>=base)throw Error('Coordinate overflow');
  count+=list.length;loaded+=list.length;
  const pending=[...imports];
  for(const j of imports)taking[j]=i+1;
  // The source files are in dependency order. Only earlier files in this
  // transitive import closure may provide references for this module.
  function imported(j){
    if(j===i)return true;
    if(j>=i||depth[j]>=h)return false;
    while(taking[j]!==i+1&&pending.length){
      for(const k of files[pending.pop()]){
        if(taking[k]!==i+1){taking[k]=i+1;pending.push(k)}
      }
    }
    return taking[j]===i+1;
  }
  const locals=new Map(),prefixes=new Map(),memo=new Map();
  function match(entry){
    if(!entry)return 0;
    if(typeof entry==='number')return imported(Math.floor(entry/base))?entry:0;
    let found=0;
    for(const code of entry){
      if(imported(Math.floor(code/base))){
        if(found&&found!==code)return -1;
        found=code;
      }
    }
    return found;
  }
  function candidate(full){
    return match(locals.get(full)||ids.get(full));
  }
  function resolve(token,ns,opened){
    const global=token.startsWith('_root_.');
    if(global)return candidate(token.slice(7));
    if(ns){
      let prefixesForNamespace=prefixes.get(ns);
      if(!prefixesForNamespace){
        prefixesForNamespace=[];const a=ns.split('.');
        while(a.length){prefixesForNamespace.push(a.join('.')+'.');a.pop()}
        prefixes.set(ns,prefixesForNamespace);
      }
      for(const prefix of prefixesForNamespace){
        const code=candidate(prefix+token);
        if(code)return code;
      }
    }
    const direct=candidate(token);
    if(direct)return direct;
    let result=0;
    for(const prefix of opened){
      const code=candidate(prefix+'.'+token);
      if(code<0||code&&result&&result!==code)return -1;
      if(code)result=code;
    }
    return result;
  }
  const dict=[],positions=new Map(),uses=new Array(list.length).fill(null),visible=[];
  function wordNumber(token,id){
    const key=token+' '+id;
    if(positions.has(key))return positions.get(key);
    const n=dict.length,sort=sorts.get(id);dict.push(sort?[token,id,sort]:[token,id]);positions.set(key,n);return n;
  }
  for(const e of list){
    const code=i*base+e.ordinal,ns=e.namespace;
    const bound=new Set([...e.groups,...e.context].flatMap(g=>g.names));
    const found=new Set(),hits=[];let inside=false,outside=false;
    const rawHeader=[e.type,e.parents,...[...e.context,...e.groups].map(g=>g.type+' '+g.defaultValue)].join('\n');
    const rawProof=[e.value,...e.helpers].join('\n');
    for(const [raw,role] of [[rawHeader,0],[rawProof,1]]){
      if(!raw)continue;
      for(const m of raw.matchAll(localNames)){
        for(const k of m[1].trim().split(/\s+/))if(k.length>=3)bound.add(k);
      }
      // Resolution is lexical. Within one entry, repeated mentions share one
      // target and one return link. Distinct spellings can share that target.
      const seen=new Set();
      for(const m of raw.matchAll(identifier)){
        const t=m[0];
        if((t.length<3&&!/^[A-Z][0-9₀-₉]$/.test(t))||stop.has(t)||seen.has(t)||bound.has(t)||e.name===t||e.qualified===t)continue;
        seen.add(t);
        const terms=t.split('.');
        if(bound.has(terms[0]))continue;
        let word=t,target=0;
        while(terms.length){
          const leaf=terms.at(-1);
          if((uniqueLeaf.has(leaf)||locals.has(word)||locals.has((ns?ns+'.':'')+word))&&!stop.has(word)){
            const cache=ns+' '+(e.opened||[]).join(' ')+' '+word;
            if(memo.has(cache))target=memo.get(cache);
            else{
              target=resolve(word,ns,e.opened||[]);
              if(!target&&word.length>=7&&(!word.includes('.')||uniqueLeaf.get(leaf))){
                const id=uniqueLeaf.get(leaf);
                if(id&&imported(Math.floor(id/base))&&word===leaf)target=id;
              }
              memo.set(cache,target);
            }
            if(target)break;
          }
          terms.pop();if(terms.length)word=terms.join('.');
        }
        // Library citations use negative addresses and an independent table
        // of Mathlib locations. Do not reinterpret a local name as an import.
        if(!target&&math&&t.length>=5&&!locals.has(t)&&!ids.has(t)&&
           (t.includes('_')||t.includes('.')||t.length>=9)&&!/^((Nat|Int|Real|Complex)\.)?(mk|mk'|of|map|one|zero)$/.test(t)){
          const id=math.resolve(t,e.opened||[]);
          if(id&&!found.has(-id)){
            let pos=externalTargets.get(id);
            if(pos===undefined){pos=externalTargets.size+1;externalTargets.set(id,pos)}
            hits.push(wordNumber(t,-pos)*2+role);external++;found.add(-id);outside=true;
          }
          continue;
        }
        if(target<=0||target===code)continue;
        if(found.has(target))continue;
        found.add(target);inside=true;
        const pos=wordNumber(word,target);
        hits.push(pos*2+role);
        if(role===0&&['theorem','lemma','example'].includes(e.kind)&&word===e.type.trim()&&propositions.has(target)){
          dict[pos][2]=propositions.get(target);expansions++;
        }
        pushEdge(target,code);
      }
    }
    if(hits.length){uses[e.ordinal-1]=hits;if(inside)linked++;if(outside)externalEntries++}
    if(e.qualified&&e.name){
      const sort=LeanText.resultSort(e);if(sort)sorts.set(code,sort);
      if(['def','abbrev','irreducible_def'].includes(e.kind)&&e.type==='Prop'&&e.value&&
         !e.groups.length&&!e.context.length&&!e.block&&!e.helpers.length&&!/\b(?:by|sorry|admit)\b/.test(e.value)&&e.value.length<=12000)
        propositions.set(code,e.value);
      index(locals,e.qualified,code);
      if(!/\b(?:private|local)\b/.test(e.prefix))visible.push([e.qualified,code]);
      memo.clear();
    }
  }
  for(const [key,code] of visible){
    index(ids,key,code);
    const leaf=key.slice(key.lastIndexOf('.')+1);
    uniqueLeaf.set(leaf,uniqueLeaf.has(leaf)?0:code);
  }
  return dict.length?[dict,uses]:null;
}
let out=[],pos=0;
for(let block=0;block<=Math.floor(meta.last/meta.batch);block++){
  for(const row of unpack('modules/'+block)){
    const i=pos++;out.push(indexFile(i,row));
    if(out.length===batch||pos===total){save('mentions/'+Math.floor(i/batch),out);out=[]}
  }
  if(block%16===0)console.log('Files',readFiles,'entries',loaded,'links',edges,'heap',Math.round(process.memoryUsage().heapUsed/1048576),'MB');
}
offsets[total]=count;
if(!test&&readFiles!==total)throw Error('Missing sources');
let reverse=0;
for(let i=0;i<total;i++){
  let uses=null;
  for(let k=offsets[i];k<offsets[i+1];k++){
    const vals=incoming(k);
    if(!vals)continue;
    reverse+=vals.length;
    if(!uses)uses=new Array(offsets[i+1]-offsets[i]).fill(null);
    uses[k-offsets[i]]=vals;
  }
  out.push(uses);
  if(out.length===batch||i===total-1){save('uses/'+Math.floor(i/batch),out);out=[]}
}
if(edges!==reverse)throw Error('Backlink mismatch');
let mathlib;
if(math){
  const ids=[...externalTargets.keys()],files=[],keys=new Map();
  const locations=ids.map(id=>{
    const file=Math.floor(id/math.maxLine)-1;
    if(!keys.has(file)){keys.set(file,files.length);files.push(math.fileNames[file])}
    return [keys.get(file),id%math.maxLine];
  });
  save('mathlib',[files,locations]);
  mathlib={revision:math.revision,files:files.length,targets:locations.length,links:external,linked:externalEntries};
}
const summary={revision:meta.revision,batch,files:readFiles,entries:loaded,links:edges,linked,targets,withExtras,expansions,mathlib,size,peak};
fs.writeFileSync(path.join(dest,'mentions.json'),JSON.stringify({...summary,extras})+'\n');
console.log(summary);
