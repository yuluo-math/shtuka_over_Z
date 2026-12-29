'use strict';
// Reader routes share one file-level parse. A chapter contains a bounded number
// of notes so even the 5,231 headers of the specification can be read on mobile.
const parsedFiles=new Map();
const viewTitle=(m,j)=>edition.notes[entryKey(m,j)]?.[1]||m.parallel?.[j+1]?.title||English.title(m.headers[j][2],manifest.kinds[m.headers[j][1]],m.headers[j][0]);
const sourceCaption='English rendering';
const editorialCaption='Expository note';
const inModule=(m,j)=>[entryKey(m,j),viewTitle(m,j)];
const displayPage=(m,page)=>moduleId(m.i)+(page>1?'-'+page:'');
const chapterLength=14,expositoryLength=28;
const extraId=(i,ln)=>'E'+String(i).padStart(6,'0')+'L'+String(ln).padStart(6,'0');
const readingOrder=m=>m.headers.map((r,j)=>j).sort((a,b)=>m.headers[a][0]-m.headers[b][0]);
async function readFile(m){
  let result=parsedFiles.get(m.i);
  if(!result){
    result=(async()=>{
      const [text,links,pairs,parallel]=await Promise.all([
        textOf(m),Concordant.load(m.i).catch(()=>null),parallelLinks(m.i).catch(()=>null),
        m.i===2911&&edition.parallelHash?dataFile('parallel-notes.pack').catch(()=>null):null
      ]);
      const {items,examples,reexports}=LeanText.parse(m,text,manifest.kinds);
      const model=examples.length?{...m,headers:[...m.headers,...examples.map(e=>[e.ln,manifest.kinds.indexOf(e.kind),e.name,extraId(m.i,e.ln)])]}:m;
      items.push(...examples);
      if(parallel)model.parallel=parallel;
      const local=English.references(items,(item,name)=>{
        const id=entryKey(model,item.ordinal-1);
        return entryRef(id,Concordant.matchTitle(name));
      });
      const resolve=Concordant.finder(links,local);
      const readings=new Map();
      function get(j){
        if(readings.has(j))return readings.get(j);
        const e=items[j];
        const text=English.render(e,resolve,{spec:m.i===2911});
        const row=Concordant.predicate(text,e,links?.(j));
        const r={...row,mentions:(pairs?.(j)||'')+Concordant.markup(links,j,m.i),id:entryKey(model,j),name:e.qualified||e.name||(e.kind==='example'?'Example':'Anonymous instance'),start:e.ln,end:e.end};
        const paired=parallel?.[j+1];
        if(paired?.mode==='same'){
          r.body=paired.body;
          r.title=paired.title;
          r.shared=paired.id;
          if(paired.proof){
            r.proof=paired.proof;
            r.proofTitle=argumentHeading(paired);
          }else if(r.proof)r.proofTitle+=' · automatic';
        }
        if(paired?.mode==='solution')r.answer=paired;
        if(readings.size>74)readings.delete(readings.keys().next().value);
        readings.set(j,r);
        return r;
      }
      return {items,get,model,links,pairs,reexports};
    })().catch(e=>{parsedFiles.delete(m.i);throw e});
  }
  parsedFiles.delete(m.i);parsedFiles.set(m.i,result);
  if(parsedFiles.size>4)parsedFiles.delete(parsedFiles.keys().next().value);
  return result;
}
function isSubmittedMain(id){
  return /^G\d{3}$/.test(id)||id==='X128940N00002';
}
function argumentHeading(e){
  if(e.placeholder)return e.construction||e.kind==='Construction'||e.kind==='Instance'?'Construction status':'Proof status';
  if(isSubmittedMain(e.id))return 'Proof outline in the submitted solution';
  if(e.proofTitle)return e.proofTitle;
  return ['Theorem','Proposition','Lemma','Corollary'].includes(e.kind)?'Proof':
    ['Construction','Instance'].includes(e.kind)?'Construction':'Verification';
}
function englishParts(entry){
  return `<div class="note-body">${entry.body}</div>`+
    (entry.proof?`<div class="argument"><h3>${esc(argumentHeading(entry))}</h3>${entry.proof}</div>`:'');
}
function inlineSolution(note){
  if(!note||note.mode!=='solution')return '';
  const heading=isSubmittedMain(note.id)?'Proof outline in the submitted solution':
    ['Theorem','Proposition','Lemma','Corollary'].includes(note.kind)?'Submitted proof':'Submitted construction';
  return `<div class="argument parallel-argument"><h3>${heading}</h3>
    <p class="hint">From ${entryRef(note.id,note.title)} in the solution.</p>${note.proof}</div>`;
}
function sharedNotice(id){
  return id?`<p class="hint">The English note is shared with ${entryRef(id,'the corresponding solution entry')}. The written binders, type and body match in the two files.</p>`:'';
}
function renderedText(entry,m,chapter=false){
  const {id,title,name,kind,start,end}=entry;
  const heading=chapter?'h2':'h1';
  return `<section class="mathematical-note generated" id="note-${id}">
    <div class="eyebrow">${esc(kind)} <i></i> ${entryRef(id,id)} <span class="origin">${entry.shared?'Shared expository note':sourceCaption+' · automatic'}</span></div>
    <${heading}>${esc(title)}${chapter?anchor(id,title):''}</${heading}>
    ${englishParts(entry)}${sharedNotice(entry.shared)}${inlineSolution(entry.answer)}
    ${references(id)}${entry.mentions||''}
    <div class="pair"><code>${printed(name)}</code>${pin(m,start,end,'L'+start+(end>start?'–'+end:''))}</div>
    ${textPanel(m,start,end,false,'Lean source')}</section>`;
}
function moreDetails(e,m,parsed){
  const k=canonical(e.id);
  const mentions=/^X\d{6}N\d{5}$/.test(k)?Concordant.markup(parsed?.links,Number(k.slice(8))-1,m.i):'';
  const parallel=/^X\d{6}N\d{5}$/.test(k)?parsed?.pairs?.(Number(k.slice(8))-1):'';
  const answer=m.i===2911?inlineSolution(parsed?.model?.parallel?.[Number(k.slice(8))]):'';
  return answer+stepDetails(e,m,parsed)+(parallel||'')+mentions;
}
function stepDetails(e,m,parsed){
  if(!parsed||!e)return '';
  const k=canonical(e.id);
  if(!/^X\d{6}N\d{5}$/.test(k))return '';
  const j=Number(k.slice(8))-1;
  const item=parsed.items[j];
  if(!item)return '';
  const r=parsed.get(j);
  if(!r.proof||/status$/.test(r.proofTitle)||e.placeholder)return '';
  if(!e.proof)return `<div class="argument generated"><h3>${esc(r.proofTitle)}</h3><div class="eyebrow">Automatic English rendering</div>${r.proof}</div>`;
  return `<details class="connections step-reading"><summary>${r.proofTitle==='Proof'?'Proof steps':'Construction steps'} <small>Automatic rendering</small></summary><div class="argument">${r.proof}</div></details>`;
}
function readingInfo(){
  return '<p class="hint rendering-info">Expository notes follow selected arguments in the submitted solution. Automatic English renderings describe the written formulas and proof steps. They may misread notation, implicit hypotheses or tactic goals. The original Lean text follows each entry.</p>';
}
function pagedChapter(m,page,notes=0){
  const n=notes||m.headers.length,size=notes?expositoryLength:chapterLength;
  if(n<=size)return '';
  const total=Math.ceil(n/size),a=(page-1)*size;
  const address=p=>notes?'read-'+m.i+(p===1?'':'-'+p):displayPage(m,p);
  const target=(p,txt)=>p<1||p>total?'<span></span>':entryRef(address(p),txt);
  return `<nav class="reader-pages" aria-label="Module pages">${target(page-1,'← Previous')}<span>${number(a+1)}–${number(Math.min(n,a+size))} of ${number(n)}</span>${target(page+1,'Next →')}</nav>`;
}
function selectionFor(entries,m,j){
  if(m.headers[j][3])return entries.filter(e=>e.id===entryKey(m,j));
  const k=entryId(m.i,j+1);
  return entries.filter(e=>canonical(e.id)===k||canonical(e.id).startsWith(k+'F'));
}
function chapterEntry(entries,m,j,parsed){
  const selected=selectionFor(entries,m,j);
  const key=m.headers[j][3]?entryKey(m,j):entryId(m.i,j+1);
  const base=selected.find(e=>canonical(e.id)===key);
  const rest=selected.filter(e=>e!==base);
  const body=base?noteText(base,m,true,moreDetails(base,m,parsed)):renderedText(parsed.get(j),m,true);
  return body+rest.map(e=>noteText(e,m,true)).join('');
}
function moduleGuide(m){
  const html=edition.moduleGuides?.[m.i];
  return html?`<div class="note-body module-guide">${html}</div>`:'';
}
async function importEssay(m,parsed){
  if(edition.moduleGuides?.[m.i])return moduleGuide(m);
  const names=parsed.reexports.reduce((n,r)=>n+r.names.length,0);
  if(names)return `<div class="note-body"><p>This file makes ${units(names,'name')} available in ${new Set(parsed.reexports.map(row=>row.scope)).size===1?'a new namespace':'new namespaces'}. The statements and proofs belong to the declarations linked below. No new proof is required for a change of name.</p></div>`;
  if(!m.imports.length)return '<div class="note-body"><p>This file has no mathematical declaration or import from the solution library.</p></div>';
  const paths=await allPaths(),top=m.imports.slice(0,10);
  const samples=top.map(i=>moduleRef(i,edition.titles[i]||folderTitle(paths[i].split('/').slice(-2).join('/'))));
  if(m.imports.length===1)return `<div class="note-body"><p>This file imports ${samples[0]}. Follow that link for the definitions, statements and proofs used here.</p></div>`;
  return `<div class="note-body"><p>This file brings together ${units(m.imports.length,'module')} from the solution library. The statements and arguments appear in the imported files.</p>
    <p>${top.length===m.imports.length?'The imports are':'The first imports include'} ${samples.join(', ')}.</p></div>`;
}

// A re-export gives a new path to an existing declaration. Keep the written
// spelling in the row, and preview the English text at the original location.
async function moduleExports(m,parsed){
  const commands=parsed.reexports;
  if(!commands?.length)return {html:''};
  let index;
  try{index=(await dataFile('exports.pack'))[m.i]}catch{}
  const rows=[];
  let direct=0,members=0,external=0;
  for(const [j,{scope,origin,names,line}] of commands.entries()){
    const src=origin.replace(/^_root_\./,'');
    const pair=index?.[j],codes=pair?.[0]===line&&pair[1].length===names.length?pair[1]:[];
    for(const [k,name] of names.entries()){
      const code=codes[k],n=Math.abs(code||0);
      const id=n?Concordant.address(n):'';
      const token=src+'.'+name,member=code<0;
      const host=src.replace(/\.mk$/,'').split('.').at(-1);
      const title=member?Concordant.matchTitle(name)+' · '+(edition.notes[id]?.[1]||Concordant.matchTitle(host)):
        edition.notes[id]?.[1]||English.title(name,'declaration');
      const math=token==='Finset.HasAntidiagonal.antidiagonal'&&edition.mentions?.mathlib?.revision==='d13f23b723b8a846827a245b89c10fc7d3f11612';
      if(member)members++;else if(code)direct++;else if(math)external++;
      rows.push({id,n,title,token,member,scope,line,math,search:norm([title,id,token,scope,name,line].join(' '))});
    }
  }
  const hint=[
    direct?'Links open the original statements and arguments.':'',
    members?'For fields, constructors and generated names, the link opens the containing type.':'',
    external?'The antidiagonal is a field of a Mathlib class.':'',
    direct+members+external<rows.length?'Where a name has no unique match, the link opens its export line.':''
  ].filter(Boolean).join(' ');
  function row(r){
    const caption=`${printed(r.token)} · ${pin(m,r.line,r.line,'L'+r.line)}`;
    if(r.n)return Concordant.referenceRow(r,caption,'div');
    const math=`https://github.com/leanprover-community/mathlib4/blob/${edition.mentions?.mathlib?.revision}/Mathlib/Algebra/Order/Antidiag/Prod.lean#L67`;
    const href=r.math?`<a href="${math}">Pairs with a given sum in a finite antidiagonal</a>`:esc(r.title);
    return `<div class="reference-row"><div class="reference-label">${href}<small>${caption}</small></div></div>`;
  }
  const many=rows.length>16;
  return {rows,html:`<details id="reexports" class="connections" ${m.headers.length?'':'open'}><summary>Re-exported names <small>${number(rows.length)}</small></summary>
    <p class="hint">${hint}</p>
    <div class="reference-list">${many?listQuery('Filter by name, namespace or title…'):rows.map(row).join('')}</div></details>`,
    bind(){if(many)bindList($('#reexports'),{rows,noun:'name',size:24,matches:(r,q)=>q.every(w=>r.search.includes(w)),html:row})}};
}
