'use strict';
// Usage: node tools/audit_reader.cjs /path/to/gln [--english] [--linked] [--from=N] [--until=N]
// Can also check a partial checkout or the compressed edition without a checkout.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const options=process.argv.slice(2),linked=options.includes('--linked'),english=linked||options.includes('--english'),statements=options.includes('--statements');
const arg=(k,d)=>Number(options.find(x=>x.startsWith('--'+k+'='))?.split('=')[1]||d);
const source=options.find(x=>!x.startsWith('--')), samples=arg('samples',4);
const read=(file)=>fs.readFileSync(path.join(root,file),'utf8');
const packed=file=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'library',file+'.pack'))));
const manifest=JSON.parse(read('library/index.json'));
const archive=!source&&JSON.parse(read('library/archive.json'));
const start=arg('from',0),last=arg('until',manifest.last+1);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const scripts=['parse',...english?['formula','proof','english']:statements?['formula','english']:[]].map(x=>read('reader/'+x+'.js')).join('\n');
const {LeanText,English}=new Function('esc',(statements&&!english?'const EnglishProof={render:()=>""};\n':'')+scripts+'\nreturn {LeanText,English:typeof English==="undefined"?null:English}')(esc);
const associated=linked?new Function('esc',
  'const outbound=`<span aria-hidden="true" class="out">↗</span>`;\n'+
  read('catalog.js')+'\n'+read('edition.js')+'\n'+read('library.js')+'\n'+read('source.js')+'\n'+
  scripts+'\n'+read('reader/links.js')+'\n'+read('reader/view.js')+
  '\nreturn {Concordant,English,entryKey,entryRef,extraId,edition,init:m=>{manifest=m}}'
)(esc):null;
let group=-1,forward,back,ml,unfolded=0,solutionProofs=0,placeholders=0;
if(associated){
  manifest.shortcuts=Object.fromEntries(Object.entries(manifest.aliases).map(([k,v])=>[v,k]));
  associated.init(manifest);
  ml=associated.edition.mentions.mathlib?packed('mathlib'):null;
}
let files=0,entries=0,exampleCount=0,withBodies=0,types={},forms={},issues={},examples={},slot=-1,pack,slow=[];
function flag(why,tag,data){
  issues[why]=(issues[why]||0)+1;
  const a=examples[why]??=[];
  if(a.length<samples)a.push([tag,String(data).trim().slice(0,220)]);
  if(options.includes('--trace'))console.error(why,tag);
}
function check(i,row){
  const [name,lines,div,imports,users,depth,sha,headers]=row,m={i,path:name,lines,div,imports,users,depth,sha,headers};
  let bytes;
  if(source){
    const filename=path.join(source,name+'.lean');
    if(!fs.existsSync(filename))return;
    bytes=fs.readFileSync(filename);
  }else{
    if(slot!==Math.floor(i/archive.batch)){
      slot=Math.floor(i/archive.batch);
      pack=packed('lean/'+slot);
    }
    bytes=Buffer.from(pack[i%archive.batch],'utf8');
  }
  if(createHash('sha256').update(bytes).digest('base64')!==sha)throw Error('Digest mismatch at '+name);
  files++;
  if(!m.headers.length&&!bytes.includes('example')&&!bytes.includes('irreducible_def'))return;
  const before=performance.now();
  const {items,examples:extra}=LeanText.parse(m,bytes.toString('utf8'),manifest.kinds);
  let refs=english||statements?English.references(items,()=> ''):null,links=null;
  if(associated){
    const {English:engine,Concordant,entryKey,entryRef,extraId,edition}=associated;
    const batch=edition.mentions.batch;
    if(group!==Math.floor(i/batch)){
      group=Math.floor(i/batch);forward=packed('mentions/'+group);back=packed('uses/'+group);
    }
    links=Concordant.prepare(i%batch,forward,back,ml);
    const local=engine.references([...items,...extra],(e,name)=>entryRef(e.ordinal<=headers.length?entryKey(m,e.ordinal-1):extraId(i,e.ln),Concordant.matchTitle(name)));
    refs=Concordant.finder(links,local);
  }
  if(items.length!==headers.length)flag('count',i,items.length);
  exampleCount+=extra.filter(r=>r.kind==='example').length;
  for(const e of [...items,...extra]){
    const k=e.kind,tag=k==='example'?i+'.L'+e.ln:i+'.'+e.ordinal;
    entries++;
    types[k]=(types[k]||0)+1;
    forms[k+' '+(e.sep||'–')]=(forms[k+' '+(e.sep||'–')]||0)+1;
    if(e.missing)flag('missing',tag,headers[e.ordinal-1]+' | '+e.raw);
    if(e.value)withBodies++;
    if(!e.value&&e.sep!=='where'&&!['opaque','axiom','structure','inductive','class','class inductive'].includes(k))flag('no body '+k,tag,e.raw);
    if(!e.type&&['theorem','lemma','instance','axiom'].includes(k))flag('no type '+k,tag,e.raw);
    if(e.type.match(/^(?:[:=]|def\b|lemma\b|variable\b|theorem\b|instance\b)/))flag('bad type',tag,e.type);
    if(/(?:^|\n)\s*(?:theorem|lemma|def|abbrev|structure|instance|inductive|alias|axiom|opaque|namespace|attribute|variable)\s+/m.test(e.value))flag('next command',tag,e.value.slice(-230));
    if(e.block&&e.fields.some(f=>!f.name||!f.type&&!f.value&&!e.isInductive))flag('field split',tag,e.fields.filter(f=>!f.name||!f.type&&!f.value).map(f=>f.raw).join(' | '));
    if(/^\s*(?:by\s*)?$/.test(e.value)&&e.value)flag('empty by',tag,e.raw);
    if(e.type.includes(':=')&&!/\b(letI?|haveI?|suffices)\b/.test(e.type)&&!/[{(]/.test(e.type))flag('type assignment',tag,e.type);
    if(i!==2911&&/\b(?:admit|sorry)\b/.test(e.value))flag('placeholder',tag,e.value);
    if(english||statements){
      try{
        let entry=(associated?.English||English).render(e,refs,{spec:i===2911});
        if(links){
          entry=associated.Concordant.predicate(entry,e,links(e.ordinal-1));
          if(entry.body.includes('class="unfolded"'))unfolded++;
        }
        const {body,proof}=entry;
        if(i===2911&&/\b(?:sorry|admit)\b/.test(e.value)){
          placeholders++;
          if(english&&!/placeholder|unproved step/.test(body+proof))flag('unmarked specification',tag,body);
        }
        if(i!==2911&&english&&['lemma','theorem'].includes(k)&&proof)solutionProofs++;
        if(!body||body.length<8)flag('short statement',tag,body);
        if(english&&['theorem','lemma'].includes(k)&&!proof)flag('missing proof',tag,e.value);
        const html=body+' '+(proof||'');
        if(/<(?:script|img|iframe|object|style|form|input|svg|embed|base|link)\b|<[^>]+\s(?:on\w+|srcdoc|style)\s*=/i.test(html))throw Error('HTML safety');
        if(linked)for(const href of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)){
          if(!(href[1].startsWith('#U')&&Object.hasOwn(associated.edition.notes,href[1].slice(1)))&&!/^#(?:[A-Z]\d{3}|E\d{6}L\d{6}|X\d{6}N\d{5})$/.test(href[1])&&
             !href[1].startsWith('https://github.com/leanprover-community/mathlib4/blob/'+associated.edition.mentions.mathlib.revision+'/Mathlib/'))
             throw Error('Unexpected reference '+href[1]);
        }
        if(/\b(?:undefined|NaN)\b|\[object Object\]/.test(html))flag('undefined',tag,html.slice(-215));
        const visible=html.replace(/<\/(?:li|p|div)>/g,' ').replace(/<[^>]*>/g,'');
        const leak=visible.match(/(?:\b(?:simp_all|rintro|rcases|apply_rules|simpa|rw|aesop|linarith|ring_nf|grind|nlinarith|norm_num)\b|:=|\bby\s+(?:simp|exact|intro|decide|apply)\b)/);
        if(leak)flag('technical notation',tag,visible.slice(Math.max(0,leak.index-85),leak.index+129));
        const missing=visible.match(/(?:could not recover the structure|No proof term is supplied|exceeds the size or nesting|remains untranslated)/i);
        if(missing)flag('incomplete reading',tag,visible.slice(Math.max(0,missing.index-65),missing.index+121));
        if(/\b(?:sorry|admit)\b/.test(visible)&&!/\b(?:sorry|admit)\b/.test(e.name))flag('untranslated hole',tag,visible.slice(-200));
        // Use blocking writes for bulk export to the mathematics audit. The
        // producer may run much faster than the TeX renderer on long proofs.
        if(options.includes('--corpus')){
          const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&(?:[a-z]+|#\d+);/gi,' ').replace(/\s+/g,' ').trim();
          fs.writeSync(1,JSON.stringify([i,e.ordinal,e.ln,entry.title,clean(body),clean(proof)])+'\n');
        }
        if(options.includes('--print'))fs.writeSync(1,JSON.stringify({tag,body,proof})+'\n');
      }catch(err){flag('render error',tag,err.stack);if(options.includes('--fail'))throw err}
    }
  }
  const elapsed=performance.now()-before;
  if(elapsed>150)slow.push([i,Math.round(elapsed),items.length]);
}
for(let b=Math.floor(start/manifest.batch);b<Math.ceil(last/manifest.batch);b++){
  const records=packed('modules/'+b);
  for(let j=0;j<records.length;j++){
    const i=b*manifest.batch+j;
    if(i>=start&&i<last)check(i,records[j]);
  }
  if(b%20===0)console.error('Read through block',b,'·',files,'files ·',entries,'declarations');
}
console.log(JSON.stringify({files,entries,solutionProofs,placeholders,unfolded,exampleCount,withBodies,types,forms,issues,examples,slow:slow.sort((a,b)=>b[1]-a[1]).slice(0,8)},null,2));
if(Object.keys(issues).some(k=>k!=='technical notation'))process.exitCode=1;
if(!source&&start===0&&last===manifest.last+1){
  if(files!==archive.files||linked&&entries!==associated.edition.mentions.entries)process.exitCode=1;
  if(english&&solutionProofs!==1151008+48163)process.exitCode=1;
}
