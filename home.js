'use strict';
const problemById=new Map();
for(const [subject,rows] of Object.entries(problems)){
  for(const [slug,[name,tag,scope,source,idea]] of Object.entries(rows)){
    const id='problem-'+slug;
    if(problemById.has(id))throw Error('Repeated problem '+id);
    problemById.set(id,{id,subject,name,tag,scope,source,idea});
  }
}
function frontPage(){
  const labels=['What is a shtuka?', 'Constructing the flags', 'Choosing the places', 'The existence statements'];
  return `<section class="home-intro" id="home" tabindex="-1">
    <div class="hero">
      <div class="intro"><h1>Shtukas over \\(\\mathbb Z\\)</h1>
        <p class="survey-opening">A shtuka equips the integral algebra of a Galois representation with a family of flags. In residue characteristic \\(p\\), conjugation by Frobenius relates the flags at scales \\(s\\) and \\(ps\\).</p>
      </div>
      <canvas width="1668" height="1170" aria-hidden="true"></canvas>
    </div>
    <nav class="guide-links" aria-label="Introduction to shtukas">${chapters.map((c,i)=>`<a href="#${chapterId(c)}"><span>${pad(i+1)}</span>${labels[i]}</a>`).join('')}</nav>
  </section>
  <nav class="home-links" aria-label="Browse the handbook" id="home-index" tabindex="-1">
    <a href="#main-results" aria-current="location">Main Results</a>
    <a href="#proof-map" aria-label="Mind map"><span>Mind </span>Map</a>
    <a href="#topics">Topics</a>
    <a href="#volumes">Volumes</a>
    <a href="#survey">Survey <span>&amp; notes</span></a>
  </nav>`;
}
function problemDirectory(){
  const groups=Object.entries(problems).map(([group,items])=>{
    const links=Object.entries(items).map(([key,[name]])=>
      `<a id="problem-${key}" href="#problem-${key}" data-problem aria-expanded="false">${esc(name)}</a>`);
    const rows=[];
    for(let n=0;n<links.length;n+=2)rows.push(`<div class="problem-line">${links.slice(n,n+2).join('')}</div>`);
    return `<section class="problem-group"><div class="problem-links"><h3>${esc(group)}</h3>${rows.join('')}</div></section>`;
  }).join('');
  return `<div class="problem-index" hidden>
    <div class="index-head">
      <h2 class="index-lead" id="topics">Conjectures and theorems</h2>
      <input id="problem-filter" type="search" aria-label="Filter results by name, subject or tag" placeholder="Filter by name, subject or tag" autocomplete="off">
    </div>
    <p class="survey-status">Browse individual questions, special cases and related results across the book. A G tag refers to a broader <a href="#main-results">Challenge statement</a>. An X tag points to a separate entry. <a href="#progress">Independent review is pending.</a></p>
    <p class="filter-message" role="status" hidden></p>
    ${groups}
  </div>`;
}
// Keep the home views mounted so that changing views preserves open proofs.
function homePaneFor(id){
  if(ProofMap.route(id))return 'proof-map';
  if(id==='volumes'||id.startsWith('book-'))return 'volumes';
  if(id==='topics'||problemById.has(id))return 'topics';
  if(id==='survey'||id.startsWith('group-')||Object.hasOwn(tags,id))return 'survey';
  return 'main-results';
}
function selectHomePane(id){
  const nav=main.querySelector('.home-links');
  if(!document.createElement||!nav)return;
  const chosen=homePaneFor(id);
  for(const link of nav.querySelectorAll('a')){
    if(link.hash==='#'+chosen)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  const results=main.querySelector('#main-results');
  results.hidden=chosen==='volumes';
  results.setAttribute('aria-labelledby',['survey','topics'].includes(chosen)?chosen:'results-title');
  const map=main.querySelector('#proof-map');
  map.hidden=chosen!=='proof-map'&&chosen!=='main-results';
  if(!map.hidden){
    const tag=ProofMap.route(id)||'all';
    if(chosen==='proof-map')results.setAttribute('aria-labelledby',tag==='all'?'rm-title':'map-title');
    ProofMap.show(tag,ResultsMap.layerFor(id));
  }
  main.querySelector('.challenge-index').hidden=chosen!=='main-results';
  main.querySelector('.problem-index').hidden=chosen!=='topics';
  main.querySelector('.survey-pane').hidden=chosen!=='survey';
  main.querySelector('#volumes').hidden=chosen!=='volumes';
  if(problemById.has(id)&&document.getElementById(id)?.hidden){
    const filter=main.querySelector('#problem-filter');
    filter.value='';
    filter.oninput();
  }
}
function bindTargetFilter(){
  if(!document.createElement)return;
  const filter=main.querySelector('#target-filter');
  if(!filter)return;
  const message=main.querySelector('.target-message');
  const terms=s=>norm(s.replace(/[\\(){}]/g,''));
  const rows=Array.from(main.querySelectorAll('[data-main-tag]'),row=>{
    const id=row.dataset.mainTag;
    const topics=Array.from(problemById.values()).filter(x=>x.tag===id).map(x=>x.name);
    const {title,lead,parts}=survey[id];
    return [row,terms([id,tags[id].name,tags[id].title,title,lead,...parts.map(p=>p.title),...topics].join(' '))];
  });
  filter.oninput=()=>{
    const words=terms(filter.value).split(/\s+/);
    let count=0;
    for(const [row,text] of rows){
      row.hidden=!words.every(word=>text.includes(word));
      if(!row.hidden)count++;
    }
    message.hidden=!filter.value.trim();
    message.textContent=count?units(count,'matching statement'):'No matching statements. Try a group, a name or a tag such as G026.';
  };
}
function bindProblemFilter(){
  if(!document.createElement)return;
  const filter=main.querySelector('#problem-filter');
  if(!filter)return;
  const message=main.querySelector('.problem-index .filter-message');
  const entries=Array.from(main.querySelectorAll('.problem-links a[data-problem]'),link=>{
    const {subject,name,tag}=problemById.get(link.id);
    return [link,norm([name,subject,tag,link.id.slice(8)].join(' ').replace(/[\\(){}]/g,''))];
  });
  filter.oninput=()=>{
    const words=norm(filter.value).split(/\s+/);
    let count=0;
    for(const [link,haystack] of entries){
      const show=words.every(word=>haystack.includes(word));
      link.hidden=!show;
      if(show)count++;
      const box=document.getElementById(link.getAttribute('aria-controls'));
      if(box)box.hidden=!show||link.getAttribute('aria-expanded')!=='true';
    }
    for(const row of main.querySelectorAll('.problem-line,.problem-group')){
      row.hidden=!row.querySelector('a[data-problem][id]:not([hidden])');
    }
    message.hidden=!filter.value.trim();
    message.textContent=count?units(count,'matching result'):'No matching results. Try a name such as Ramanujan or a tag such as G026.';
  };
}
let problemSerial=0;
function openProblem(a,force=false){
  const {id,name,tag,scope,source,idea}=problemById.get(a.hash.slice(1));
  const group=a.matches('.problem-line>a');
  let box=document.getElementById(a.getAttribute('aria-controls'));
  if(!box){
    box=document.createElement('section');
    box.id=group?id+'-text':'problem-copy-'+(++problemSerial);
    box.className='problem-text';
    box.setAttribute('aria-label',name);
    const passage=source?.startsWith('X')?entryRef(source,(tag.startsWith('X')?'Required input · ':'Related passage · ')+source):source?src(source,'Specification in Lean'):'';
    const overview=Object.hasOwn(survey,tag);
    box.innerHTML=`<div class="passage-bar"><h3>${esc(name)}</h3><button type="button">Close ×</button></div>
      <article class="problem-scope"><p>${esc(scope)}</p>
      ${idea?'<h4>Idea of the argument</h4>'+paragraphs([idea]):''}</article>
      <div class="problem-meta">${directLink(id,'Permalink')}${passage}${directLink(tag,(overview?'Survey':'Entry')+' · '+tag)}</div>
      ${overview?`<h4>Related Challenge statement · ${esc(resultName(tag))}</h4>`:''}<div class="problem-reading"></div>`;
    if(group)a.after(box);
    else a.closest('li').append(box);
    a.setAttribute('aria-controls',box.id);
    const text=box.querySelector('.problem-reading');
    if(overview)text.dataset.survey='yes';
    else Book.where(+tag.slice(1,7)).then(([sid])=>{
      const place=box.querySelector('.problem-meta');
      const v=+sid.split('.')[0];
      const label='Volume '+roman[v]+' · '+Book.heading(sid);
      place.insertAdjacentHTML('beforeend',entryRef(Book.loc(sid),label));
    }).catch(()=>{});
    fillCitation(text,tag);
    box.querySelector('button').onclick=()=>{
      box.hidden=true;
      a.setAttribute('aria-expanded','false');
      a.focus();
    };
  }else box.hidden=force?false:!box.hidden;
  a.setAttribute('aria-expanded',String(!box.hidden));
  if(group&&!box.hidden){
    for(const row of a.parentElement.querySelectorAll(':scope > .problem-text')){
      row.classList.toggle('most-recent',row===box);
    }
  }
}
