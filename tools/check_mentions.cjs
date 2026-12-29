'use strict';
// Validate the lexical concordance separately from the module import graph.
// Pass a scratch directory for a partial build. With no argument require a
// complete edition. No Lean installation, checkout or network is needed.
const fs=require('node:fs'),zlib=require('node:zlib'),path=require('node:path'),assert=require('node:assert/strict');
const library=path.resolve(__dirname,'../library');
const opts=process.argv.slice(2);
const sample=opts.find(v=>!v.startsWith('--')),root=sample?path.resolve(sample):library;
const checkout=opts.find(v=>v.startsWith('--mathlib='))?.slice(10);
const json=(folder,name)=>JSON.parse(fs.readFileSync(path.join(folder,name+'.json'),'utf8'));
const data=json(library,'index'),info=json(root,'mentions');
let bytes=0,peak=0;
function packed(folder,key,measure=false){
  const buf=fs.readFileSync(path.join(folder,key+'.pack'));
  if(measure){bytes+=buf.length;peak=Math.max(peak,buf.length)}
  return JSON.parse(zlib.gunzipSync(buf));
}
const n=data.last+1,base=10000;
const math=info.mathlib;
const [mathfiles,locations]=math?packed(root,'mathlib',true):[[],[]];
let mathCount=0,mathSources=0;
const seenLocations=new Set();
const spellings=checkout?new Map():null;
if(checkout)assert(math,'There are no Mathlib references in this edition.');
if(math){
  assert.equal(json(library,'source.lock').mathlib,math.revision);
  assert.equal(math.files,mathfiles.length);
  assert.equal(math.targets,locations.length);
  assert.equal(mathfiles.length,new Set(mathfiles).size);
  for(const file of mathfiles)assert(/^Mathlib\/[-\p{L}\p{M}\p{N}_'.\/]+\.lean$/u.test(file)&&!file.includes('..'),file);
  for(const [id,line] of locations){
    assert(Number.isInteger(id)&&id>=0&&id<mathfiles.length);
    assert(Number.isInteger(line)&&line>0&&line<100000);
  }
}
assert.equal(info.revision,data.revision);
assert(info.batch>0&&info.batch<=n);
if(!sample)assert.equal(info.files,n);
const starts=new Uint32Array(n+1),levels=new Uint32Array(n),imports=[],lines=[],leaf=[];
let total=0,extraCount=0;
for(let block=0;block<=Math.floor(data.last/data.batch);block++){
  for(const row of packed(library,'modules/'+block)){
    const i=imports.length;
    imports.push(row[3]);levels[i]=row[5];starts[i]=total;
    const extras=info.extras[i],heads=row.at(-1);
    const records=heads.map(([ln,k,label])=>[ln,label]);
    if(extras){
      assert.equal(extras[0],heads.length);
      const seen=new Set(records.map(r=>r[0]));
      for(const [ln,label,kind] of extras.slice(1)){
        assert(Number.isInteger(ln)&&ln>=1&&ln<=row[1]&&!seen.has(ln));
        assert(kind==='example'||kind==='irreducible_def');
        assert(kind==='example'||label);
        seen.add(ln);records.push([ln,label]);extraCount++;
      }
    }
    assert(records.length<base&&i<1e6);
    for(const [ln,label] of records){lines.push(ln);leaf.push(label.split('.').at(-1));total++}
  }
}
starts[n]=total;
assert.equal(imports.length,n);
assert.equal(info.withExtras,extraCount);
assert.equal(Object.keys(info.extras).filter(i=>+i>=n||+i<0).length,0);
if(!sample)assert.equal(info.entries,total);
function slot(code){
  const i=Math.floor(code/base),k=code%base;
  if(!Number.isSafeInteger(code)||i<0||i>=n||!k||starts[i]+k>starts[i+1])
    throw Error('Unknown declaration address '+code);
  return starts[i]+k-1;
}
function visit(kind,run){
  for(let block=0;block<=Math.floor(data.last/info.batch);block++){
    const rows=packed(root,kind+'/'+block,true),start=block*info.batch;
    assert.equal(rows.length,Math.min(info.batch,n-start));
    for(let j=0;j<rows.length;j++)if(rows[j])run(start+j,rows[j]);
  }
}
// Rebuild the direct incidence list solely from the reverse index. A linked
// list per source checks all edges with only a few bytes per reference.
const heads=new Uint32Array(total),next=new Uint32Array(info.links+1),targets=new Uint32Array(info.links+1);
let incoming=0,hit=0;
visit('uses',(i,rows)=>{
  assert.equal(rows.length,starts[i+1]-starts[i]);
  for(let k=0;k<rows.length;k++){
    const a=rows[k];if(!a)continue;
    assert(a.length);hit++;
    const dest=i*base+k+1;
    for(const code of a){
      const p=slot(code);
      const x=++incoming;
      targets[x]=dest;next[x]=heads[p];heads[p]=x;
    }
  }
});
assert.equal(incoming,info.links);
assert.equal(hit,info.targets);
const marked=new Uint32Array(n);
let paired=0,sources=0;
visit('mentions',(i,[dict,rows])=>{
  assert.equal(rows.length,starts[i+1]-starts[i]);
  const need=new Set(),indices=new Set();
  for(const [token,code,definition] of dict){
    assert.notEqual(token,"by_cases","Case splits are not references to a theorem");
    if(code<0){
      assert(Number.isInteger(code)&&code>=-locations.length);seenLocations.add(-code);
      if(spellings){
        const key=token.split('.').at(-1);
        if(spellings.has(-code))assert.equal(spellings.get(-code),key);
        else spellings.set(-code,key);
      }
      continue;
    }
    const p=slot(code),j=Math.floor(code/base);
    assert.equal(token.split('.').at(-1),leaf[p],'Wrong name at '+i+' → '+code+' ('+token+' / '+leaf[p]+')');
    assert(!definition||definition===1||definition===-1||typeof definition==='string'&&definition.length<=12000);
    if(i!==j){assert(j<i&&levels[j]<levels[i]);need.add(j)}
  }
  // Traverse from this file only as far as the required imports. A marker
  // unique to i prevents visiting a diamond-shaped dependency graph twice.
  if(need.size){
    const q=[...imports[i]];
    for(let h=0;h<q.length&&need.size;h++){
      const j=q[h];if(marked[j]===i+1)continue;
      marked[j]=i+1;need.delete(j);
      for(const a of imports[j])if(marked[a]!==i+1)q.push(a);
    }
    if(need.size)throw Error('Not in import closure of '+i+': '+[...need].join(','));
  }
  for(let k=0;k<rows.length;k++){
    const source=i*base+k+1,p=slot(source),links=rows[k]||[];
    let internal=false,libraryHit=false;
    const back=new Set(),seen=new Set();
    for(let x=heads[p];x;x=next[x]){assert(!back.has(targets[x]));back.add(targets[x])}
    for(const ref of links){
      assert(Number.isInteger(ref)&&ref>=0&&ref<2*dict.length);
      const j=ref>>1;
      indices.add(j);
      const [token,code]=dict[j];
      assert(!seen.has(token),'Duplicate token '+token+' at '+source);seen.add(token);
      if(code<0){mathCount++;libraryHit=true;continue}
      internal=true;
      if(i===Math.floor(code/base))assert(lines[slot(code)]<lines[p]);
      assert(back.delete(code),'Missing return link '+code+' ← '+source);paired++;
    }
    if(internal)sources++;if(libraryHit)mathSources++;
    assert.equal(back.size,0,'Unpaired backlink to '+source);
  }
  assert.equal(indices.size,dict.length);
});
if(math){
  assert.equal(mathCount,math.links);
  assert.equal(mathSources,math.linked);
  assert.equal(seenLocations.size,math.targets);
  if(spellings){
    const byFile=mathfiles.map(()=>[]);
    for(const [ref,key] of spellings){
      const [id,line]=locations[ref-1];byFile[id].push([line,key]);
    }
    for(let i=0;i<byFile.length;i++){
      if(!byFile[i].length)continue;
      const file=mathfiles[i],rows=fs.readFileSync(path.join(checkout,file),'utf8').split('\n');
      for(const [line,key] of byFile[i]){
        const s=rows[line-1]||'';
        const found=[...s.matchAll(/[\p{L}_][\p{L}\p{M}\p{N}_'′!?]*/gu)].some(m=>m[0]===key);
        assert(found,'Name '+key+' absent in '+file+'#L'+line+' '+s);
      }
    }
    console.log('Compared Mathlib names with their source lines.');
  }
  console.log('Verified '+mathCount.toLocaleString('en')+' references to '+math.targets.toLocaleString('en')+' Mathlib locations.');
}
assert.equal(paired,incoming);
assert.equal(sources,info.linked);
assert.equal(peak,info.peak);
assert.equal(bytes,info.size);
console.log('Verified '+paired.toLocaleString('en')+' pairs, '+sources.toLocaleString('en')+' citing entries, '+hit.toLocaleString('en')+' targets and '+extraCount+' supplemental entries.');
