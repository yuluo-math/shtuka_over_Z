'use strict';
// An export makes an existing declaration available in a new namespace.
// Preserve that distinction in the reader. A match must come from a prior
// line or a transitive import, and it must be unique at the chosen scope.
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib');
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'../library');
const read=file=>fs.readFileSync(path.join(dir,file));
const packed=file=>JSON.parse(z.gunzipSync(read(file+'.pack')));
const LeanText=new Function(read('../reader/parse.js')+'\nreturn LeanText')();
const meta=JSON.parse(read('index.json')),archive=JSON.parse(read('archive.json'));
assert.equal(meta.revision,archive.revision);
const withoutHeaders=[],withoutEntries=[],imports=[],depth=[],touched=new Int32Array(meta.last+1);
let total=0,commands=0,matched=0,throughAlias=0,members=0,unknown=new Map(),exportsByFile={};
const declarations=new Map(),aliases=new Map(),types=new Map();
const add=(map,k,val)=>{
  if(!map.has(k))map.set(k,val);
  else{const v=map.get(k);if(Array.isArray(v))v.push(val);else if(v!==val)map.set(k,[v,val])}
};
let b=-1,records;
for(let pos=0;pos<=Math.floor(meta.last/meta.batch);pos++){
  const modules=packed('modules/'+pos);
  for(let k=0;k<modules.length;k++){
    const i=pos*meta.batch+k;
    if(b!==Math.floor(i/archive.batch)){b=Math.floor(i/archive.batch);records=packed('lean/'+b)}
    const [name,lines,div,dep,users,h,sha,headers]=modules[k],raw=records[i%archive.batch];
    assert.equal(createHash('sha256').update(raw).digest('base64'),sha);
    imports[i]=dep;depth[i]=h;
    const {items,examples,reexports}=LeanText.parse({i,path:name,lines,div,imports:dep,users,depth:h,sha,headers},raw,meta.kinds);
    if(!headers.length){withoutHeaders.push(i);if(!examples.length)withoutEntries.push(i)}
    const entries=[...items,...examples].filter(e=>e.qualified&&e.name).sort((a,b)=>a.ln-b.ln);
    let cursor=0;
    function indexThrough(before){
      while(cursor<entries.length&&entries[cursor].ln<before){
        const e=entries[cursor++];
        const code=i*10000+e.ordinal;
        add(declarations,e.qualified,code);
        // A negative link opens the declaration containing a structural
        // projection or an inductive constructor, rather than a separate lemma.
        if(e.isRecord||e.isInductive){
          add(types,e.qualified,code);
          for(const f of e.fields)if(f.name)add(declarations,e.qualified+'.'+f.name,-code);
        }
      }
    }
    if(reexports.length){
      const todo=[...dep],mark=i+1;
      for(const j of dep)touched[j]=mark;
      function visible(file){
        if(file===i)return true;
        if(file>i||depth[file]>=h)return false;
        while(touched[file]!==mark&&todo.length){
          for(const j of imports[todo.pop()])if(touched[j]!==mark){
            todo.push(j);touched[j]=mark;
          }
        }
        return touched[file]===mark;
      }
      const rows=[];
      for(const {scope,opened,origin,names,line} of reexports){
        indexThrough(line);
        commands++;
        const root=origin.startsWith('_root_.');
        const parts=scope?scope.split('.'):[];
        const prefixes=root?[[origin.slice(7)]]:[[...parts,origin].join('.')].map(x=>[x]);
        if(!root){
          while(parts.length){parts.pop();prefixes.push([[...parts,origin].join('.')])}
          if(opened.length)prefixes.push([...new Set(opened)].map(x=>x+'.'+origin));
        }
        function search(word){
          for(const heads of prefixes){
            const hits=new Set();let alias=false;
            for(const head of heads){
              const key=head+'.'+word;
              const direct=declarations.get(key);
              if(direct)for(const code of Array.isArray(direct)?direct:[direct])
                if(visible(Math.floor(Math.abs(code)/10000)))hits.add(code);
              // An automatic projection to a parent, extensionality lemma,
              // constructor or eliminator is indexed at the type declaring it.
              if(!direct){
                const parent=key.match(/^(.+?)\.(?:mk(?:\.(?:inj|noConfusion))?|rec|recOn|casesOn|noConfusion|ext|ext_iff|to[A-Z][\p{L}\p{M}\p{N}′']*)$/u);
                const type=parent&&types.get(parent[1]);
                if(type)for(const code of Array.isArray(type)?type:[type])
                  if(visible(Math.floor(code/10000)))hits.add(-code);
              }
              const other=aliases.get(key);
              if(other)for(const {owner,code} of Array.isArray(other)?other:[other]){
                if(visible(owner)){hits.add(code);alias=true}
              }
            }
            if(hits.size>1)return 0;
            if(hits.size===1){if(alias)throughAlias++;return [...hits][0]}
          }
          return 0;
        }
        const codes=names.map(word=>{
          const code=search(word);
          if(code){
            matched++;if(code<0)members++;
            add(aliases,scope?scope+'.'+word:word,{owner:i,code});
          }else{
            const token=origin+'.'+word;
            if(!unknown.has(token))unknown.set(token,[i,line]);
          }
          total++;return code;
        });
        rows.push([line,codes]);
      }
      exportsByFile[i]=rows;
    }
    indexThrough(Infinity);
  }
  if(pos%64===0)console.log('Through',imports.length,'files,',matched,'of',total,'names linked');
}
const files=Object.keys(exportsByFile).map(Number);
const summary={revision:meta.revision,files,total,commands,matched,members,throughAlias,withoutHeaders,withoutEntries};
console.log(files.length,'modules,',commands,'commands,',total,'exported names,',matched,'linked, including',members,'members and',throughAlias,'through other exports.');
if(unknown.size)console.log(unknown.size,'unmatched spellings',JSON.stringify([...unknown].slice(0,12)));
const text=JSON.stringify(summary)+'\n',data=JSON.stringify(exportsByFile);
if(process.argv.includes('--check')){
  assert.equal(read('exports.json').toString(),text);
  assert.equal(z.gunzipSync(read('exports.pack')).toString(),data);
}else{
  fs.writeFileSync(path.join(dir,'exports.json'),text);
  fs.writeFileSync(path.join(dir,'exports.pack'),z.gzipSync(data,{level:9}));
}
