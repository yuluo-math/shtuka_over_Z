'use strict';
// Check all shards and posting lists as actually decoded in the browser.
const {api,edition}=require('../check.cjs');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),z=require('node:zlib');
const assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const {FullText,WordSearch}=vm.runInContext('({FullText,WordSearch})',api);
const root=path.join(__dirname,'..'),words=path.join(root,'library','words');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const meta=JSON.parse(read('library/words/index.json'));
const hash=v=>createHash('sha256').update(v).digest('hex').slice(0,12);
function data(file,h){
  const raw=fs.readFileSync(path.join(words,file+'.pack'));
  assert.equal(hash(raw),h);
  return JSON.parse(z.gunzipSync(raw));
}
async function check(){
  assert.equal(meta.revision,edition.revision);
  assert.equal(meta.engine,hash(['formula','proof','english','parse','tokens'].map(name=>read('reader/'+name+'.js')).join('\n')),'Rebuild the English search index');
  assert.equal(meta.entries,edition.mentions.entries);
  const [starts,vols]=data('map',meta.map);
  const manifest=await api.inventory();
  assert.equal(starts.length,vols.length+1);
  assert.equal(vols.length,manifest.last+1);
  for(let i=0;i<vols.length;i++){
    const m=await api.moduleData(i);
    assert.equal(starts[i+1]-starts[i],m.headers.length+(edition.mentions.extras[i]?.length||1)-1,i);
    assert.equal(vols[i],Number(m.div?.split('.')[0]||0));
    if(starts[i+1]!==starts[i])assert.equal(FullText.findFile(starts,starts[i]),i);
  }
  const seen=new Uint8Array(meta.entries);
  let terms=0,postings=0;
  for(const [i,h] of meta.index.entries()){
    const list=data(i,h);
    const keys=new Set();
    for(const [word,blob] of list){
      assert(!keys.has(word)&&WordSearch.bucket(word,meta.buckets)===i,word);
      keys.add(word);
      const records=FullText.unpack(blob);
      assert(records.length>0);
      let last=-1;
      for(let j=0;j<records.length;j++){
        const n=records[j],id=n>>>3;
        if(!(n&7)||id<=last||id>=seen.length)throw Error('Invalid posting for '+word);
        last=id;seen[id]|=n&7;
      }
      terms++;
      postings+=records.length;
    }
  }
  assert.equal(terms,meta.terms);
  assert.equal(postings,meta.postings);
  assert(seen.every(n=>n>0));
  for(const [text,v,part] of [['Frobenius trace','11','argument'],['Hodge Tate','','body'],['theta height','','title'],['congruent','8','argument'],['shtuka','11',''],['point counts','11','body']]){
    const search=await FullText.query(text,v,part);
    assert(search.count>0,text);
    const results=await FullText.extract(search,0,3);
    if(search.rows.length)results.push(...await FullText.extract(search,search.notes.length,4));
    for(const r of results){
      if(v)assert.equal(r.volume,+v);
      const hay=new Set(WordSearch.words(part==='body'?r.body:part==='title'?r.title:part==='argument'?r.proof:r.title+' '+r.body+' '+r.proof));
      assert(search.terms.every(t=>hay.has(t)),r.id+' '+text);
    }
  }
  console.log(seen.length,'records,',terms,'words,',postings,'postings. Search, filters and passage checks passed.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
