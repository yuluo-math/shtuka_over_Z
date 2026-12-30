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
  return `<section class="home-intro" id="home" tabindex="-1">
    <div class="hero">
      <div class="intro"><h1>Shtukas over \\(\\mathbb Z\\)</h1>
      <p>Galois representations, automorphic forms and the arithmetic of varieties</p></div>
      <canvas width="1668" height="1170" aria-hidden="true"></canvas>
    </div>
    <nav class="home-links" aria-label="Explore the handbook">
      <a href="#main-results">Main Results</a><a href="#volumes">Browse 15 volumes</a>
      <a href="#progress">Editorial progress</a><a href="https://github.com/yuluo-math/shtuka_over_Z#contribute">Contribute ↗</a>
    </nav>
    <p class="survey-opening">What can the action of Frobenius at almost every prime tell us about a global object? For a shtuka over \\(\\mathbb Z\\), the starting point is a family of flags on the algebra of a Galois representation. The flags measure the size of an element, and Frobenius relates measurements at different scales.</p>
    <nav class="guide-links" aria-label="Introduction to shtukas">${chapters.map((c,i)=>`<a href="#${chapterId(c)}"><span>${pad(i+1)}</span>${['What is a shtuka?','Constructing the shtuka','One system of places','The quantifiers in G026'][i]}</a>`).join('')}</nav>
  </section>`;
}
function problemDirectory(){
  const groups=Object.entries(problems).map(([group,items])=>
    `<div class="problem-group">
      <div class="problem-links"><h3>${esc(group)}</h3><div>${Object.entries(items).map(([key,[name]])=>
      `<a id="problem-${key}" href="#problem-${key}" data-problem aria-expanded="false">${esc(name)}</a>`).join('<span aria-hidden="true"> · </span>')}</div></div>
    </div>`).join('');
  return `<div class="problem-index">
    <h2 id="results-title">Main Results</h2>
    <p class="index-lead">Conjectures and theorems by name</p>
    <p class="survey-status">Select a name to read the formulation used here, its source and the argument. These are claims in the submitted development. The specifications contain proof placeholders. The English text and the claimed solutions await <a href="#progress">independent mathematical review</a>.</p>
    ${groups}
  </div>`;
}
let problemSerial=0;
function openProblem(a,force=false){
  const {id,name,tag,scope,source,idea}=problemById.get(a.hash.slice(1));
  const group=a.closest('.problem-links')?.parentElement;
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
      ${overview?`<h4>${esc(resultName(tag))}</h4>`:''}<div class="problem-reading"></div>`;
    if(group)group.append(box);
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
  if(group&&!box.hidden)group.querySelector('.problem-links').after(box);
}
