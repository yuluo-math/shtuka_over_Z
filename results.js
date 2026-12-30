'use strict';
// A result is a disclosure in the table of contents. Its hash also works as
// a bookmark. The English text loads independently of the Lean source viewer.
const resultGroups={G:'Main statements',S:'Shtukas',A:'Adelic models',W:'Weights'};
const resultName=id=>edition.topics[id]?.title||tags[id].title;
const resultChevron='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4 7 5 5 5-5"/></svg>';
function mainResults(){
  const groups=Object.entries(resultGroups).map(([key,label])=>{
    const group=Object.keys(tags).filter(id=>id[0]===key);
    return `<section class="result-group" id="group-${key}" aria-labelledby="heading-${key}" tabindex="-1">
      <div class="group-heading"><h2 id="heading-${key}">${label}</h2><span>${group[0]}–${group.at(-1)}</span></div>
      ${group.map(id=>`<details class="result" id="${id}"><summary><span>${esc(resultName(id))}</span><a class="tag-id" href="#${id}" data-direct title="Permanent link to ${id}">[${id}]</a>${resultChevron}</summary>
        <div class="result-content"></div></details>`).join('')}</section>`;
  });
  return `<section id="main-results" aria-labelledby="results-title" tabindex="-1">
    <div class="hero">
      <div class="intro"><h1 id="results-title">Main Results</h1>
      <p>29 statements <span>·</span> 16 thematic notes <span>·</span> <a href="#volumes">15 volumes ↓</a></p></div>
      <canvas width="1668" height="1170" aria-hidden="true"></canvas>
    </div>
    <div class="result-tools">
      <div class="group-shortcuts">${Object.entries(resultGroups).map(([key,label])=>`<a href="#group-${key}">${key==='G'?'Statements':label}</a>`).join('')}</div>
      <div class="toggles"><button type="button" data-results="open">Expand all</button><button type="button" data-results="close" disabled>Collapse all</button></div>
    </div>
    ${Book.toolbar()}
    ${Book.toolbar()}
    ${groups.join('')}
  </section>`;
}
function resultSource(path,label){
  const [file,range]=path.split('#L'),[a,b]=range.split('-L').map(Number);
  return textPanel({i:edition.resultFiles[file]},a,b||a,false,label);
}
function directLink(id,title){
  return `<a href="#${id}" data-direct>${esc(title)}</a>`;
}
function tagSuggestions(list){
  return list?.length?`<div class="backlinks"><span>Related entries</span>${list.map(([key,title])=>entryRef(key,title)).join('')}</div>`:'';
}
async function resultBody(id){
  const topic=edition.topics[id],tag=tags[id];
  const share=directLink(id,'Permalink ↗');
  if(topic){
    return `<article class="mathematical-note">
      <div class="result-byline"><span>Thematic note · ${id}</span>${share}</div>
      <div class="note-body">${id==='S001'?openingDefinition():''}${topic.body}</div>
      ${tagSuggestions(topic.links)}
      ${tag.links.map((path,i)=>resultSource(path,'Lean source '+pad(i+1)+' · '+esc(path.split('#')[0].split('/').at(-1)))).join('')}
      <details class="connections"><summary>Source locations on GitHub</summary>${targetLinks(id)}</details>
    </article>`;
  }
  const key=id==='G026'?'X128940N00002':id;
  const [i]=edition.notes[key];
  const e=(await noteData(i)).find(x=>x.id===key);
  if(!e?.body||!e.proof)throw Error('Could not load the statement and proof of '+id+'.');
  await inventory();
  return `<article class="mathematical-note">
    <div class="result-byline"><code>${printed(e.name)}</code>${share}</div>
    <div class="note-body">${e.body}</div>
    ${Book.proofMarkup(e,null,null,null,true)}
    <p class="hint">The specification leaves a proof placeholder. This note follows the submitted argument. Its dependencies have not been independently verified here.</p>
    ${id==='G026'?'<p class="related"><a href="#guide-G026">Read the full G026 guide →</a> &nbsp; <a href="#statement">The seven conditions on a shtuka →</a></p>':''}
    ${relatedTags(id,false)}
    <div class="entry-tools">
      ${textPanel({i},e.start,e.end,false,'Lean code')}
      ${resultSource(tag.links[0],'Specification')}
      ${Book.linksBox(canonical(key),+canonical(key).slice(8)-1,false)}${Book.linksBox(canonical(key),+canonical(key).slice(8)-1,true)}
    </div>
    <div class="result-foot">${entryRef('c-'+Number(id.slice(1)),'Compare both texts')} ${directLink(canonical(id),'Full entry and references →')}</div>
  </article>`;
}
// Cross-references in the prose work like the short tags. Readers can inspect
// a cited statement without losing their position or the opened proof.
async function citationBody(id){
  if(Object.hasOwn(tags,id))return resultBody(id);
  await inventory();
  const rendered=await Book.single(id,'inline');
  if(rendered)return rendered;
  const key=canonical(id),short=named(key);
  const meta=edition.notes[short]||edition.notes[id];
  const i=meta?.[0]??Number(key.slice(1,7));
  const entry=meta?(await noteData(i)).find(row=>row.id===short||row.id===id):null;
  let text=entry;
  if(!text){
    const parsed=await readFile(await moduleData(i));
    const j=key[0]==='E'?parsed.model.headers.findIndex(row=>row[3]===key):Number(key.slice(8))-1;
    text=parsed.get(j);
  }
  const solution=i===2911?(await dataFile('parallel-notes.pack'))[Number(key.slice(8))]:null;
  const caption=entry?editorialCaption:text.shared?'Shared expository note':'Automatic English rendering';
  return `<article class="mathematical-note"><div class="result-byline"><span>${esc(text.kind)} · ${caption}</span></div>
    <h3>${esc(text.title)}</h3>${englishParts(text)}${sharedNotice(text.shared)}${inlineSolution(solution)}
    ${textPanel({i},text.start,text.end,false,'Lean source')}
    <div class="result-foot">${directLink(key,'Full entry and references →')}</div></article>`;
}
async function fillCitation(box,id){
  if(box.dataset.started)return;
  box.dataset.started='yes';
  box.innerHTML='<p class="hint" role="status">Opening the English text…</p>';
  try{
    const body=await citationBody(id);
    if(!box.isConnected)return;
    box.innerHTML=body;
    bindPanels(box);
  }catch(error){
    delete box.dataset.started;
    box.innerHTML=`<p class="hint" role="alert">${esc(error.message)} <button type="button">Try again</button></p>`;
    box.querySelector('button').onclick=()=>fillCitation(box,id);
  }
}
function bindResults(){
  const items=Array.from(main.querySelectorAll('details.result'));
  if(!items.length)return;
  const buttons=Array.from(main.querySelectorAll('[data-results]'));
  function sync(){
    for(const b of buttons)b.disabled=items.every(t=>t.open===(b.dataset.results==='open'));
  }
  for(const row of items){
    row.addEventListener('toggle',()=>{
      if(!row.isConnected)return;
      if(row.open)fillCitation(row.querySelector('.result-content'),row.id);
      sync();
    });
  }
  for(const b of buttons)b.onclick=()=>{
    for(const item of items)item.open=b.dataset.results==='open';
    sync();
    buttons.find(x=>!x.disabled)?.focus({preventScroll:true});
  };
}
const openCitations=new WeakMap();
let citationSerial=0;
function toggleCitation(a){
  const id=a.hash.slice(1);
  if(!/^(?:[A-Z]\d{3}|X\d{6}N\d{5}(?:F\d+)?|E\d{6}L\d{6}|U[A-Z0-9]{3,18})$/.test(id))return false;
  if(!a.closest('#main')||a.closest('[data-direct],.pager,.section-anchor,.breadcrumbs,.selection-link,aside,.reader-pages')||
    /^(?:Open (?:this|the|full)|Full entry|Read this in)/.test(a.textContent.trim()))return false;
  let card=openCitations.get(a);
  if(card?.isConnected){
    card.hidden=!card.hidden;
    a.setAttribute('aria-expanded',String(!card.hidden));
    return true;
  }
  card=document.createElement('div');
  card.id='citation-'+(++citationSerial);
  card.className='citation';
  card.setAttribute('role','region');
  card.setAttribute('aria-label','Reference '+id);
  const heading=Object.hasOwn(tags,id)?id+' · '+resultName(id):id;
  card.innerHTML=`<div class="citation-head"><strong>${esc(heading)}</strong><button type="button" aria-label="Close ${id}">Close ×</button></div><div class="citation-body"></div>`;
  const parent=a.closest('.challenge-row')||a.closest('.formula,p,.backlinks,.eyebrow,.highlights,.pair,.locator,.result-foot,.reference-row,.related-notes,.hit-links,.note-tools,.reference-label,h1,h2,h3,h4,h5,li');
  const block=parent&&parent.closest('.citation')===a.closest('.citation')?parent:a;
  if(block.matches('li'))block.append(card);
  else block.after(card);
  a.setAttribute('aria-controls',card.id);
  a.setAttribute('aria-expanded','true');
  openCitations.set(a,card);
  card.querySelector('button').onclick=()=>{
    card.hidden=true;
    a.setAttribute('aria-expanded','false');
    a.focus();
  };
  fillCitation(card.querySelector('.citation-body'),id);
  return true;
}
