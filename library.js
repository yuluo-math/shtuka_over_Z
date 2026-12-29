'use strict';
// Static gzip pages. Only a reader's current directory, name prefix and module need loading.
const shelf=new Map(),moduleNotes=new Map(),noteLinks=new Map();
const moduleId=i=>'m-'+String(i).padStart(6,'0');
const entryId=(i,k)=>'X'+String(i).padStart(6,'0')+'N'+String(k).padStart(5,'0');
const units=(n,noun,plural=noun+'s')=>number(n)+' '+(n===1?noun:plural);
const allDivisions=new Map(catalog.volumes.flatMap(v=>v.sections.map(row=>[row[0],{v,row}])));
for(const [id,[i,title,kind,refs]] of Object.entries(edition.notes)){
  if(!moduleNotes.has(i))moduleNotes.set(i,[]);
  moduleNotes.get(i).push(id);
  for(const to of refs||[]){
    if(!noteLinks.has(to))noteLinks.set(to,new Set());
    noteLinks.get(to).add(id);
  }
}
// Compressed archive and concordance pages expand to several MB each.
const shelves={words:new Map(),lean:new Map(),mentions:new Map(),uses:new Map(),modules:new Map()};
function cachedItem(key,loader){
  const bucket=key.split('/',1)[0];
  const cache=Object.hasOwn(shelves,bucket)?shelves[bucket]:shelf;
  const p=cache.get(key)||loader().catch(e=>{if(cache.get(key)===p)cache.delete(key);throw e});
  cache.delete(key);cache.set(key,p);
  if(cache.size>(cache===shelf?28:bucket==='modules'?6:3))cache.delete(cache.keys().next().value);
  return p;
}
async function download(file,version){
  const match=/^library\/notes\/(\d+)\.json$/.exec(file);
  const hash=version||((file==='library/words/index.json'&&monograph.hashes.words)||null)||(file.startsWith('library/book/')?monograph.hashes[file.slice(13)]:file==='library/english.pack'?edition.englishHash:file==='library/parallel-notes.pack'?edition.parallelHash:file==='library/exports.pack'?edition.exportsHash:match?edition.noteHashes?.[+match[1]]:
    /^library\/(?:mathlib|(?:uses|mentions)\/\d+)\.pack$/.test(file)?edition.linkHash:null);
  const res=await fetch(hash?file+'?v='+hash:file);
  if(!res.ok)throw Error('Could not open '+file+' ('+res.status+').');
  if(!file.endsWith('.pack'))return res.json();
  if(!('DecompressionStream' in globalThis))throw Error('This source library requires a browser with gzip support.');
  return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
}
const dataFile=name=>cachedItem(name,()=>download('library/'+name));
let manifest;
async function inventory(){
  if(!manifest){
    const m=await dataFile('index.json');
    if(m.revision!==catalog.revision)throw Error('The source editions do not match. Reload this page.');
    for(const extra of ['example','irreducible_def'])if(!m.kinds.includes(extra))m.kinds.push(extra);
    m.shortcuts=Object.fromEntries(Object.entries(m.aliases).map(([k,v])=>[v,k]));
    manifest=m;
  }
  return manifest;
}
const allPaths=()=>dataFile('paths.pack');
async function moduleData(i){
  const meta=await inventory();
  if(i<0||i>meta.last||!Number.isInteger(i))return null;
  const group=await dataFile('modules/'+Math.floor(i/meta.batch)+'.pack');
  const [path,lines,div,imports,users,depth,sha,headers]=group[i%meta.batch];
  return {i,path,lines,div,imports,users,depth,sha,headers};
}
const printed=s=>esc(s).replaceAll('/','/<wbr>').replaceAll('_','_<wbr>');
const fileName=s=>readable(s.split('/').at(-1)).replaceAll('_',' ');
const moduleName=m=>m.i===2911?'Challenge specifications':fileName(m.path);
const entryRef=(id,title)=>`<a href="#${id}">${esc(title)}</a>`;
const moduleRef=(i,title)=>entryRef(moduleId(i),title);
const named=id=>Object.hasOwn(edition.notes,id)?id:edition.exampleNotes?.[id]||manifest?.shortcuts[id]||id;
const canonical=id=>manifest?.aliases[id]||id;
const noteData=async i=>moduleNotes.has(i)?dataFile('notes/'+String(i).padStart(6,'0')+'.json'):[];
const crumb=links=>'<div class="breadcrumbs" aria-label="Location">'+links.join(' <span aria-hidden="true">/</span> ')+'</div>';
function ancestry(div,selected=false){
  if(!div)return [entryRef('main-results','Main Results'),entryRef('challenge','Challenge')];
  const {v,row}=allDivisions.get(div);
  return [entryRef('book-'+v.number,'Contents'),entryRef('vol-'+v.number,roman[v.number]+' · '+v.title),
    ...(selected?[entryRef('div-'+div,div+' '+readable(row[1]))]:[])];
}
function pagerLinks(prev,next){
  return `<div class="pager"><span>${prev?'← '+entryRef(...prev):''}</span><span>${next?entryRef(...next)+' →':''}</span></div>`;
}
function references(id){
  const ids=[...new Set([...(noteLinks.get(id)||[]),...(noteLinks.get(canonical(id))||[]),...(noteLinks.get(named(id))||[])])];
  if(!ids.length)return '';
  return `<div class="backlinks"><span>Cited by</span>${ids.map(k=>entryRef(k,k+' · '+edition.notes[k][1])).join('')}</div>`;
}
const lineMeta=list=>list.filter(Boolean).map(s=>`<span>${s}</span>`).join('');
function sectionList(which,links){
  if(!links.length)return '';
  return `<details class="connections"><summary>${which} <small>${units(links.length,'division')}</small></summary>
  <p class="hint">Counts refer to direct file imports between divisions.</p>
  <ul class="links">${links.map(([to,n])=>`<li>${entryRef('div-'+to,to+' · '+readable(allDivisions.get(to).row[1]))} <small>${units(n,'import')}</small></li>`).join('')}</ul></details>`;
}
function resultsPager(n,page,size){
  if(n<=size)return '';
  const last=Math.ceil(n/size);
  const b=(to,text,opts='')=>`<button type="button" data-page="${to}" ${opts}>${text}</button>`;
  const shown=[...new Set([1,page-1,page,page+1,last].filter(i=>i>0&&i<=last))];
  return `<div class="pagination" aria-label="Result pages">${b(page-1,'←',(page===1?'disabled ':'')+'aria-label="Previous"')}${shown.map((i,j)=>(i-shown[j-1]>1?'…':'')+b(i,i,i===page?'aria-current="page"':'')).join('')}${b(page+1,'→',(page===last?'disabled ':'')+'aria-label="Next"')}</div>`;
}
const listQuery=(label,extra='')=>`<div class="list-tools"><input type="search" placeholder="${esc(label)}" aria-label="${esc(label)}" autocomplete="off" data-filter>${extra}</div>
  <div class="list-status" role="status"></div><div class="list-results"></div>`;
function bindList(box,{rows,html,filters=[],matches,count,noun='item',sort,size=36,startPage=1,onPage,terms}){
  const search=box.querySelector('[data-filter]');
  let page=startPage;
  const output=box.querySelector('.list-results'),info=box.querySelector('.list-status');
  function show(move=false){
    const q=terms?terms(search?.value||''):norm(search?.value||'').split(/\s+/).filter(Boolean);
    const list=rows.filter(r=>matches(r,q));
    if(sort)list.sort(sort);
    page=Math.max(1,Math.min(Math.ceil(list.length/size),page));
    onPage?.(page);
    const offset=(page-1)*size;
    info.textContent=(count?count(list):units(list.length,noun))+(list.length>size?' · '+number(offset+1)+'–'+number(Math.min(offset+size,list.length)):'');
    const part=list.slice(offset,offset+size);
    output.innerHTML=(part.length?part.map((x,j)=>html(x,j+offset)).join(''):'<p class="empty">No matching entries. Try a shorter name or clear the filter.</p>')+resultsPager(list.length,page,size);
    if(move){info.tabIndex=-1;info.focus({preventScroll:true});info.scrollIntoView({block:'start'})}
  }
  const reset=()=>{page=1;show()};
  for(const f of filters)f.addEventListener('change',reset);
  search?.addEventListener('input',reset);
  output.addEventListener('click',e=>{
    const b=e.target.closest('[data-page]');
    if(!b)return;
    page=+b.dataset.page;show(true);
  });
  show();return reset;
}
const folderTitle=s=>s.split('/').map(readable).join(' / ');
function folderOptions(rows){
  const counts=new Map();
  for(const [,path] of rows){
    const key=path.includes('/')?path.split('/')[0]:'';
    counts.set(key,(counts.get(key)||0)+1);
  }
  if(counts.size<2||counts.size===rows.length&&counts.size>80)return '';
  return `<select data-folder aria-label="Subdirectory"><option value="*">All folders</option>${[...counts].map(([k,n])=>`<option value="${esc(k)}">${esc(k?readable(k):'Top level')} (${number(n)})</option>`).join('')}</select>`;
}
function divRow([i,path,lines,n,anonymous]){
  const dir=path.split('/').slice(0,-1),label=moduleNotes.get(i)?.length;
  return `<a class="row module-row" href="#${moduleId(i)}">
    <div>${dir.length?`<small>${printed(folderTitle(dir.join('/')))}</small>`:''}
    <h3>${esc(edition.titles[i]||fileName(path))}</h3><code>${printed(path)}.lean</code></div>
    <div class="right">${label?`<strong>${units(label,'reading note')}</strong>`:''}${units(n+anonymous,'header')}<small>${units(lines,'line')}</small></div>${arrow}</a>`;
}
function noteHighlights(ids,label){
  if(!ids?.length)return '';
  return `<section class="highlights"><div class="eyebrow">${label}</div>${ids.map(([id,title])=>`<a href="#${id}">${esc(title)} ${arrow}</a>`).join('')}</section>`;
}
async function divisionSelection(id){
  const selected=edition.notes[id];
  if(!selected)return '';
  const [i,title]=selected;
  // Only the note is needed here. Opening the source requests its own file.
  const e=(await noteData(i).catch(()=>[])).find(item=>item.id===id);
  if(!e)return noteHighlights([[id,title]],'From this division');
  const label=isSubmittedMain(id)?'Submitted theorem':e.kind;
  return `<article class="division-selection" aria-labelledby="chosen-title">
    <section class="mathematical-note" id="note-${id}">
      <div class="eyebrow">${esc(label)} <i></i> ${entryRef(id,id)} <span class="origin">${editorialCaption}</span></div>
      <h2 id="chosen-title">${entryRef(id,title)}</h2>
      ${englishParts(e)}
      <p class="selection-link">${entryRef(id,'Full entry and references →')}</p>
      ${textPanel({i},e.start,e.end)}
    </section>
  </article>`;
}
async function divisionPage(div){
  const {row:[,raw,total,files]}=allDivisions.get(div);
  const data=await dataFile('divisions/'+div+'.pack'),rows=data.rows;
  const title=readable(raw),ids=[...allDivisions.keys()],j=ids.indexOf(div);
  const near=i=>ids[i]?['div-'+ids[i],ids[i]+' · '+readable(allDivisions.get(ids[i]).row[1])]:null;
  const headers=Object.values(data.counts).reduce((x,n)=>x+n,0);
  const withNotes=rows.filter(([i])=>moduleNotes.has(i)),details=edition.divisions[div];
  const example=await divisionSelection(details?.selection);
  const also=details?.links?.filter(([id])=>id!==details.selection);
  const body=crumb(ancestry(div))+`<div class="division-page" id="div-${div}">
    <div class="pagehead"><div class="eyebrow">Division ${div}</div><h1>${esc(title)}</h1>
    <div class="statistics">${lineMeta([`<button type="button" data-jump-modules aria-controls="division-files">${units(total,'module')} <span aria-hidden="true">↓</span></button>`,units(headers,'named header'),units(rows.reduce((n,r)=>n+r[2],0),'line')])}</div></div>
    ${details?`<article class="overview">${details.body}</article>`:''}
    ${div==='11.01'?'<p class="related"><a href="#shtuka-files">Browse the Shtukas directory by subject →</a></p>':''}
    ${example}
    ${noteHighlights(also,example?'Related entries':'Selected entries')}
    ${noteHighlights(withNotes.slice(0,6).map(([i,path])=>['read-'+i,edition.titles[i]||folderTitle(path)]),'Expository notes')}
    <section id="division-files"><h2>Modules</h2>
    ${listQuery('Filter by module or folder…',folderOptions(rows)+`<select data-order aria-label="Sort modules"><option value="alpha">By name</option><option value="dependency">By import depth</option><option value="usage">Most imported</option><option value="length">Most headers</option>${withNotes.length?'<option value="notes">With expository notes</option>':''}</select>`)}</section>
    ${sectionList('Imports from',data.imports)}${sectionList('Imported by',data.users)}
    <div class="locator">${files.map(f=>src(f,printed(f))).join(' ')}</div>${pagerLinks(near(j-1),near(j+1))}</div>`;
  return {title,body,bind(){
    if(example)bindPanels();
    $('[data-jump-modules]').onclick=()=>{
      const area=$('#division-files');
      area.scrollIntoView({block:'start'});
      area.querySelector('input').focus({preventScroll:true});
    };
    const order=$('[data-order]'),folder=$('[data-folder]');
    const keys=new Map(rows.map(([i,path])=>[i,norm(path+' '+moduleId(i)+' '+folderTitle(path)+' '+(edition.titles[i]||''))]));
    bindList($('#division-files'),{rows,html:divRow,noun:'module',filters:[order,folder].filter(Boolean),
      matches:([i,path],q)=>(!folder||folder.value==='*'||(path.includes('/')?path.split('/')[0]:'')===folder.value)
        &&(order.value!=='notes'||moduleNotes.has(i))&&q.every(w=>keys.get(i).includes(w)),
      sort:(a,b)=>order.value==='dependency'?a[5]-b[5]||a[0]-b[0]:order.value==='usage'?b[6]-a[6]:order.value==='length'?b[3]+b[4]-a[3]-a[4]:0});
  }};
}
