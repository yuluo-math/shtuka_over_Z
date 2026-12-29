'use strict';
// Check every specification-to-solution link against both sources. This is a
// lexical consistency check. It does not compare elaborated statements.
const fs=require('node:fs'),zlib=require('node:zlib'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const lib=path.resolve(__dirname,'../library');
const packed=name=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(lib,name+'.pack'))));
const json=name=>JSON.parse(fs.readFileSync(path.join(lib,name+'.json'),'utf8'));
const LeanText=new Function(fs.readFileSync(path.join(__dirname,'../reader/parse.js'),'utf8')+'\nreturn LeanText')();
const m=json('index'),arch=json('archive'),peers=packed('parallels'),targets=packed('concordance');
let batch=-1,group=-1,files,modules;
function read(i){
  if(Math.floor(i/arch.batch)!==batch){batch=Math.floor(i/arch.batch);files=packed('lean/'+batch)}
  if(Math.floor(i/m.batch)!==group){group=Math.floor(i/m.batch);modules=packed('modules/'+group)}
  const [name,lines,div,imports,users,depth,sha,headers]=modules[i%m.batch];
  const s=files[i%arch.batch];
  assert.equal(createHash('sha256').update(s).digest('base64'),sha);
  return LeanText.parse({i,path:name,lines,div,imports,users,depth,sha,headers},s,m.kinds).items;
}
const challenge=read(2911),queue=new Map(),pairs=new Map();
assert.equal(peers.length,challenge.length);
assert.equal(peers.length,new Set(peers).size);
for(let j=0;j<peers.length;j++){
  const k=peers[j];assert(/^X\d{6}N\d{5}$/.test(k),k);
  const i=+k.slice(1,7);assert(i!==2911);
  if(!queue.has(i))queue.set(i,[]);
  queue.get(i).push([j,+k.slice(8)-1]);
}
let anonymous=0,verbatim=0,holes=0;
const white=s=>s.trim().replace(/\s+/g,' ');
const shape=e=>[white(e.type),...e.groups.map(g=>white(g.raw)),'context',...e.context.map(g=>white(g.raw))];
const discrepancies=[],placeholders=[],identical=[];
for(const i of [...queue.keys()].sort((a,b)=>a-b)){
  const items=read(i);
  for(const [j,k] of queue.get(i)){
    const given=challenge[j],submitted=items[k],tag=peers[j];
    assert(submitted&&!submitted.missing&&given&&!given.missing,tag);
    if(submitted.kind==='instance'&&!submitted.name){
      assert.equal(given.kind,'instance',tag);
      assert.equal(given.namespace,submitted.namespace,tag);
      assert.deepEqual(shape(given),shape(submitted),tag);
      anonymous++;
    }else assert.equal(given.qualified,submitted.qualified,tag);
    if(JSON.stringify(shape(given))===JSON.stringify(shape(submitted)))verbatim++;
    else {
      // The section containing these two instances explicitly declares [Rank].
      // The specification omits that binder. All other written binders agree.
      assert(['X076747N00001','X076747N00002'].includes(tag),tag);
      assert.deepEqual(shape(given),shape(submitted).filter(s=>s!=='[Rank]'),tag);
      discrepancies.push([tag,given.qualified,'type',shape(given),shape(submitted)]);
    }
    if(/\b(?:sorry|admit)\b/.test(given.value)){holes++;placeholders.push(j+1)}
    else if(given.kind===submitted.kind&&given.parents===submitted.parents&&given.value===submitted.value&&given.sep===submitted.sep&&JSON.stringify(shape(given))===JSON.stringify(shape(submitted)))identical.push(j+1);
    assert(!/\b(?:sorry|admit)\b/.test(submitted.value),tag);
    pairs.set(tag,submitted.ln);
  }
}
for(const [name,role,k,line,derive,solutions,parent] of targets){
  assert.equal(challenge[k-1].qualified,parent,name);
  assert.equal(challenge[k-1].ln,line,name);
  assert.equal(solutions.length,1);
  const [id,i,ln]=solutions[0],key=m.aliases[id]||id;
  assert.equal(peers[k-1],key);
  assert.equal(pairs.get(key),ln);
  assert.equal(+key.slice(1,7),i);
}
const status={revision:m.revision,placeholders:placeholders.sort((a,b)=>a-b),same:identical.sort((a,b)=>a-b)};
assert.equal(status.placeholders.length,516);
if(process.argv.includes('--write'))fs.writeFileSync(path.join(lib,'specification.json'),JSON.stringify(status)+'\n');
else assert.deepEqual(json('specification'),status);
console.log(status.same.length+' pairs also have identical declaration bodies after comments are removed.');
console.log('Compared '+peers.length+' pairs and '+targets.length+' target names with the source. '+anonymous+' anonymous instances, '+holes+' placeholder-bearing specifications.');
console.log(verbatim+' pairs have the same written result type and binder lists after whitespace normalization.');
for(const [tag,name] of discrepancies)console.log(tag+' · '+name+' has an additional [Rank] section binder.');
if(process.argv.includes('--report'))console.log(JSON.stringify(discrepancies));
