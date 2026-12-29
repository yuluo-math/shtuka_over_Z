'use strict';
// Source locations for public declarations in the pinned Mathlib. Only names
// and coordinates are retained. Ambiguous spellings get no automatic link.
const fs=require('node:fs'),path=require('node:path');
const lock=JSON.parse(fs.readFileSync(path.join(__dirname,'../library/source.lock.json')));
const model=fs.readFileSync(path.join(__dirname,'../reader/parse.js'),'utf8');
const LeanText=new Function(model+'\nreturn LeanText')();
const name=/^(?:[\p{L}_][\p{L}\p{M}\p{N}_'′!?]*)(?:\.[\p{L}_][\p{L}\p{M}\p{N}_'′!?]*)*/u;
const declaration=/^(?:(?:noncomputable|protected|public|nonrec|unsafe|partial)\s+)*(?:theorem|lemma|def|abbrev|structure|class|inductive|irreducible_def)\s+/;
const begin=/^(?:(?:noncomputable|public|private|meta)\s+)*(section|namespace|mutual)(?:\s|$)/;
function indexMathlib(root){
  const fileNames=fs.readdirSync(path.join(root,'Mathlib'),{recursive:true}).filter(s=>s.endsWith('.lean')).sort().map(s=>'Mathlib/'+s);
  const byName=new Map(),leaves=new Set(),seen=new Set();
  const maxLine=100000;
  let count=0;
  for(let i=0;i<fileNames.length;i++){
    const raw=fs.readFileSync(path.join(root,fileNames[i]),'utf8');
    const lines=LeanText.comments(raw).split('\n');
    if(lines.length>=maxLine)throw Error(fileNames[i]);
    const stack=[];
    for(let k=0;k<lines.length;k++){
      const s=LeanText.stripAttrs(lines[k]);
      if(!s||s.startsWith('|'))continue;
      const m=begin.exec(s);
      if(m){
        const key=m[1]==='namespace'?name.exec(s.slice(m[0].length).trim())?.[0]:'';
        stack.push(...(key||'').split('.'));
        continue;
      }
      if(/^end(?:\s|$)/.test(s)){
        const key=name.exec(s.slice(3).trim())?.[0]||'';
        for(let n=key.split('.').length;n>0;n--)stack.pop();
        continue;
      }
      const op=declaration.exec(s);
      if(!op)continue;
      const tail=s.slice(op[0].length),key=name.exec(tail)?.[0];
      if(!key||key==='_'||key.startsWith('inst')||!/^([\s:({[⦃]|\.\{|$)/u.test(tail.slice(key.length)))continue;
      const full=key.startsWith('_root_.')?key.slice(7):[...stack,key].filter(Boolean).join('.');
      const code=(i+1)*maxLine+k+1;
      const leaf=key.split('.').at(-1);
      leaves.add(leaf);
      if(byName.has(full)){byName.set(full,0);continue}
      byName.set(full,code);count++;
    }
  }
  function resolve(token,opens){
    const key=token.replace(/^_root_\./,'');
    if(!leaves.has(key.split('.').at(-1)))return 0;
    if(key.length<5&&!key.includes('.'))return 0;
    let code=byName.get(key)||0;
    if(!token.startsWith('_root_.')){
      for(const scope of opens){
        const id=byName.get(scope+'.'+key);
        if(id){if(code&&code!==id)return 0;code=id}
      }
    }
    if(code)seen.add(code);
    return code;
  }
  return {fileNames,revision:lock.mathlib,maxLine,byName,seen,count,resolve};
}
module.exports=indexMathlib;
if(require.main===module){
  const t=indexMathlib(process.argv[2]);
  console.log(t.fileNames.length+' source files, '+t.count+' names at '+t.revision);
  for(const key of process.argv.slice(3)){
    const code=t.byName.get(key);
    console.log(key,code&&t.fileNames[Math.floor(code/t.maxLine)-1],code%t.maxLine);
  }
}
