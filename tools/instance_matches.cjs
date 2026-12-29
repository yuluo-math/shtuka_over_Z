'use strict';
// The specification assigns names to otherwise anonymous solution instances.
// Compare the written namespace, binders and resulting type. This test does
// not reconstruct the names assigned by the elaborator or any auxiliary terms.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),lib=path.join(root,'library');
const source=process.argv[2],check=process.argv[3];
const read=file=>JSON.parse(fs.readFileSync(path.join(lib,file+'.json'),'utf8'));
const packed=file=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(lib,file+'.pack'))));
const meta=read('index'),archive=!source&&read('archive');
const LeanText=new Function(fs.readFileSync(path.join(root,'reader/parse.js'),'utf8')+'\nreturn LeanText')();
let slot=-1,contents;
function bytes(i,filename,hash){
  let buf;
  if(source){
    const file=i===2911&&check?check:path.join(source,filename+'.lean');
    if(!fs.existsSync(file))return;
    buf=fs.readFileSync(file);
  }else{
    if(Math.floor(i/archive.batch)!==slot){
      slot=Math.floor(i/archive.batch);
      contents=packed('lean/'+slot);
    }
    buf=Buffer.from(contents[i%archive.batch]);
  }
  if(createHash('sha256').update(buf).digest('base64')!==hash)throw Error(filename);
  return buf.toString('utf8');
}
const spec=[],anon=[];
const white=s=>s.trim().replace(/\s+/g,' ');
const instance=meta.kinds.indexOf('instance');
for(let block=0;block<=Math.floor(meta.last/meta.batch);block++){
  const group=packed('modules/'+block);
  for(let j=0;j<group.length;j++){
    const i=block*meta.batch+j,[name,lines,div,imports,users,depth,sha,headers]=group[j];
    if(i!==2911&&!headers.some(row=>row[1]===instance&&!row[2]))continue;
    const content=bytes(i,name,sha);
    if(!content)continue;
    const m={i,path:name,lines,div,imports,users,depth,sha,headers};
    for(const e of LeanText.parse(m,content,meta.kinds).items){
      if(e.kind!=='instance'||i!==2911&&e.name)continue;
      const key=[e.namespace,white(e.type),e.groups.map(g=>white(g.raw)),e.context.map(g=>white(g.raw))];
      if(i===2911)spec.push([e.qualified,e.ordinal,key]);
      else anon.push([i,e.ordinal,e.ln,key]);
    }
  }
}
console.log(JSON.stringify({spec,anon}));
