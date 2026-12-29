'use strict';
// From the unedited rendering of the pinned archive. Notes that replace it
// are overlaid at query time, so a new chapter does not stale the index.
// node tools/audit_reader.cjs --linked --corpus --fail | node tools/build_search.cjs
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib'),{createHash}=require('node:crypto');
const assert=require('node:assert/strict'),{createInterface}=require('node:readline');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const meta=JSON.parse(read('library/index.json')),mentions=JSON.parse(read('library/mentions.json'));
const {words,bucket}=new Function(read('reader/tokens.js')+'\nreturn WordSearch')();
const buckets=128;
const target=path.join(root,'library','words');
const fingerprint=data=>createHash('sha256').update(data).digest('hex').slice(0,12);
const dictionary=new Map(),starts=[],volumes=[],index=[];
function packed(name){return JSON.parse(z.gunzipSync(fs.readFileSync(path.join(root,'library',name+'.pack'))))}
function put(file,obj){
  const raw=z.gzipSync(JSON.stringify(obj),{level:8});
  fs.writeFileSync(path.join(target,file+'.pack'),raw);
  return [raw.length,fingerprint(raw)];
}
function encode(rows){
  let prev=0,p=0;
  const buf=Buffer.allocUnsafe(4*rows.length);
  for(const row of rows){
    let value=row-prev;
    prev=row;
    while(value>127){
      buf[p++]=(value&127)|128;
      value>>>=7;
    }
    buf[p++]=value;
  }
  return buf.subarray(0,p).toString('base64');
}
async function build(){
  fs.mkdirSync(target,{recursive:true});
  let doc=0;
  for(let b=0;b<=Math.floor(meta.last/meta.batch);b++){
    for(const [path,ln,div,,,,,h] of packed('modules/'+b)){
      const i=starts.length;
      starts.push(doc);
      volumes.push(div?+div.split('.')[0]:0);
      doc+=h.length+(mentions.extras[i]?.length||1)-1;
    }
  }
  assert.equal(doc,mentions.entries);
  starts.push(doc);
  const source=process.argv[2]?fs.createReadStream(process.argv[2]).pipe(z.createGunzip()):process.stdin;
  const rows=createInterface({input:source,crlfDelay:Infinity});
  const bound=doc;
  let total=0;
  doc=0;
  for await(const line of rows){
    if(line[0]!=='[')continue;
    const [i,k,ln,title,body,proof]=JSON.parse(line);
    assert.equal(starts[i]+k-1,doc);
    assert(doc<starts[i+1]);
    const key=new Map();
    for(const [s,role] of [[title,1],[body,2],[proof,4]])if(s){
      for(const t of words(s))key.set(t,(key.get(t)||0)|role);
    }
    assert(key.size,i+'.'+k);
    for(const [word,flags] of key){
      let postings=dictionary.get(word);
      if(!postings)dictionary.set(word,postings=[]);
      postings.push(doc*8+flags);
      total++;
    }
    if(++doc%200000===0)console.log(doc,dictionary.size,total);
  }
  assert.equal(doc,bound);
  const groups=Array.from({length:buckets},()=>[]);
  for(const [term,list] of dictionary)groups[bucket(term,buckets)].push([term,encode(list)]);
  let bytes=0;
  for(const [i,g] of groups.entries()){
    const [size,hash]=put(i,g);
    index.push(hash);
    bytes+=size;
  }
  const [size,hash]=put('map',[starts,volumes]);
  const digest=fingerprint(['formula','proof','english','parse','tokens'].map(k=>read('reader/'+k+'.js')).join('\n'));
  const out={revision:meta.revision,engine:digest,entries:doc,terms:dictionary.size,postings:total,bytes:bytes+size,buckets,index,map:hash};
  fs.writeFileSync(path.join(target,'index.json'),JSON.stringify(out)+'\n');
  console.log(doc,'entries,',dictionary.size,'terms,',total,'postings,',bytes,'bytes');
}
build().catch(e=>{console.error(e);process.exitCode=1});
