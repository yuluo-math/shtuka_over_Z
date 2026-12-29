'use strict';
// Reader routes share one file-level parse. A chapter contains a bounded number
// of notes so even the 5,231 headers of the specification can be read on mobile.
const parsedFiles=new Map();
const viewTitle=(m,j)=>edition.notes[entryKey(m,j)]?.[1]||English.title(m.headers[j][2],manifest.kinds[m.headers[j][1]],m.headers[j][0]);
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
      const [text,links,pairs]=await Promise.all([
        textOf(m),Concordant.load(m.i).catch(()=>null),parallelLinks(m.i).catch(()=>null)
      ]);
      const {items,examples}=LeanText.parse(m,text,manifest.kinds);
      const model=examples.length?{...m,headers:[...m.headers,...examples.map(e=>[e.ln,manifest.kinds.indexOf(e.kind),e.name,extraId(m.i,e.ln)])]}:m;
      items.push(...examples);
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
        if(readings.size>74)readings.delete(readings.keys().next().value);
        readings.set(j,r);
        return r;
      }
      return {items,get,model,links,pairs};
    })().catch(e=>{parsedFiles.delete(m.i);throw e});
  }
  parsedFiles.delete(m.i);parsedFiles.set(m.i,result);
  if(parsedFiles.size>4)parsedFiles.delete(parsedFiles.keys().next().value);
  return result;
}
function englishParts(entry){
  return `<div class="note-body">${entry.body}</div>`+
    (entry.proof?`<div class="argument"><h3>${esc(entry.proofTitle||'Proof')}</h3>${entry.proof}</div>`:'');
}
function renderedText(entry,m,chapter=false){
  const {id,title,name,kind,start,end}=entry;
  const heading=chapter?'h2':'h1';
  return `<section class="mathematical-note generated" id="note-${id}">
    <div class="eyebrow">${esc(kind)} <i></i> ${entryRef(id,id)} <span class="origin">${sourceCaption} · automatic</span></div>
    <${heading}>${esc(title)}${chapter?anchor(id,title):''}</${heading}>
    ${englishParts(entry)}
    ${references(id)}${entry.mentions||''}
    <div class="pair"><code>${printed(name)}</code>${pin(m,start,end,'L'+start+(end>start?'–'+end:''))}</div>
    ${textPanel(m,start,end,false,'Lean source')}</section>`;
}
function moreDetails(e,m,parsed){
  const k=canonical(e.id);
  const mentions=/^X\d{6}N\d{5}$/.test(k)?Concordant.markup(parsed?.links,Number(k.slice(8))-1,m.i):'';
  const parallel=/^X\d{6}N\d{5}$/.test(k)?parsed?.pairs?.(Number(k.slice(8))-1):'';
  return stepDetails(e,m,parsed)+(parallel||'')+mentions;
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
  const k=entryId(m.i,j+1);
  return entries.filter(e=>canonical(e.id)===k||canonical(e.id).startsWith(k+'F'));
}
function chapterEntry(entries,m,j,parsed){
  const selected=selectionFor(entries,m,j);
  const key=entryId(m.i,j+1);
  const base=selected.find(e=>canonical(e.id)===key);
  const rest=selected.filter(e=>e!==base);
  const body=base?noteText(base,m,true,moreDetails(base,m,parsed)):renderedText(parsed.get(j),m,true);
  return body+rest.map(e=>noteText(e,m,true)).join('');
}
async function importEssay(m){
  if(!m.imports.length)return '<p>This file has no indexed declaration of its own and no imports from the solution library.</p>';
  const paths=await allPaths(),top=m.imports.slice(0,10);
  const samples=top.map(i=>moduleRef(i,edition.titles[i]||fileName(paths[i])));
  return `<div class="note-body"><p>This file brings together ${units(m.imports.length,'module')} from the solution library. Its statements and arguments appear in the imported files. No new declaration is indexed here.</p>
    <p>${top.length===m.imports.length?'The imports are':'The first imports include'} ${samples.join(', ')}.</p></div>`;
}
