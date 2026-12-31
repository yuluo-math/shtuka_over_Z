'use strict';
// The key is a public anchor. Keep it independent of the order within a theme.
const resultGroups={
  G:['Shtukas and Frobenius','Shtukas and Frobenius over the integers',
    'The trace of Frobenius is a single number. How can bounds on these numbers control an entire algebra of operators? At fixed precision, a shtuka gives a filtration for each choice of level and scale. The first theorem explains how changing scale records the action of Frobenius. The next two comparisons ask what one can recover from point classes and from a labelled cover.',
    ['G026','G025','G002']],
  transfer:['Reciprocity','How local parameters determine global forms',
    'At a good finite place, a Hecke eigenform gives a polynomial. The same polynomial can arise from the action of Frobenius. We first ask when the polynomials determine a global representation. We then follow their roots through base change, descent and more general lifts.',
    ['G001','G008','G005','G009']],
  spectrum:['The spectrum','From Hecke eigenvalues to temperedness',
    'The absolute values of the roots are as important as the roots themselves. For a unitary cusp form, the proposed bounds at finite places have a counterpart in the spectrum of the Laplacian. For other split groups we must distinguish spherical vectors from vectors fixed only by an Iwahori subgroup.',
    ['G003','G020','G028','G029']],
  periods:['Periods and weights','What a Galois representation remembers',
    'A list of characteristic polynomials survives passage to the associated graded of a filtration. Monodromy can change in the process. Period rings supply local invariants that let us ask how much information a comparison at almost all primes preserves at the remaining primes.',
    ['G027','G013','G010','G012','G014']],
  geometry:['Cohomology','From modular forms to the cohomology of varieties',
    'When do Hodge–Tate weights force the image to be finite? Which pure systems of weight one come from the Tate modules of abelian varieties? In higher degrees the trace formula records the contributions of several weights in one point count. Varying the residue field extension helps separate them.',
    ['G007','G015','G024','G016','G017','G022']],
  zeros:['Zeros and primes','Zeros of completed functions and the distribution of primes',
    'A norm twist translates the variable of an Euler product. This simple observation relates the weight of a representation to the position of its central line. Looking instead at the poles leads to a second question. Which characters contribute to the average of Frobenius classes over primes?',
    ['G004','G006','G021','G011','G023']],
  curves:['Curves and connections','Recovering geometry from arithmetic data',
    'Two reconstruction problems bring the survey to a close. Can a section of a fundamental group recover a rational point? Can reductions at almost every prime tell us when a differential equation has a full set of algebraic solutions?',
    ['G018','G019']],
  S:['Shtuka construction','Constructing the flags of a shtuka',
    'Start with division in a residue ring. Its quotient and remainder define the scalar flags. The following notes explain how to transport these flags to a representation algebra and how to compare the resulting filtrations.',
    ['S001','S002','S003','S004','S005']],
  A:['Adelic heights','How local discrepancies contribute to height',
    'Reduction and taking an image need not commute. We measure the discrepancy one prime at a time, then use the height of a kernel intersection to control the weighted sum over primes.',
    Object.keys(survey).filter(id=>id[0]==='A')],
  W:['Local purity','Reading purity from monodromy',
    'Group the generalized eigenspaces of Frobenius according to the sizes of their eigenvalues. Purity relates the groups on opposite sides of a central weight through powers of the monodromy operator.',
    Object.keys(survey).filter(id=>id[0]==='W')]
};
const resultGroup=id=>Object.keys(resultGroups).find(key=>resultGroups[key][3].includes(id));
const resultName=id=>survey[id].title;
const resultChevron='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4 7 5 5 5-5"/></svg>';
function surveyRow(id,primary=false){
  const attrs=primary?`class="challenge-result result" data-main-tag="${id}"`:`class="result" id="${id}"`;
  return `<details ${attrs}><summary><span class="result-label"><strong>${esc(resultName(id))}</strong><span class="result-lead">${esc(survey[id].lead)}</span></span><a class="tag-id" href="#${id}" data-direct title="Permanent link to ${id}">[${id}]</a>${resultChevron}</summary>
    <div class="result-content"></div></details>`;
}
function challengeDirectory(){
  // Source order is independent of the seven thematic essays and of the topic index.
  const targets=Object.keys(tags).filter(id=>/^G\d{3}$/.test(id)).sort();
  const first=tags[targets[0]].links[0].split('#L')[1].split('-')[0];
  const last=tags[targets.at(-1)].links[0].split('L').at(-1);
  return `<div class="challenge-index" id="challenge-statements" tabindex="-1">
    <h2 id="results-title" class="visually-hidden">Main Results</h2>
    <div class="index-head">
      <h3 class="index-lead">The ${targets.length} statements of the Challenge</h3>
      <input id="target-filter" type="search" aria-label="Filter Challenge statements by name, group or tag" placeholder="Filter by name, group or tag" autocomplete="off">
    </div>
    <p class="survey-status">In the order of ${src('Challenge.lean#L'+first+'-L'+last,'Challenge.lean')}. The specifications leave proofs as placeholders. The English accounts follow the submitted solutions and <a href="#progress">await independent review</a>.</p>
    <div class="challenge-tools"><a href="#topics">Browse individual conjectures →</a>${Book.toolbar()}</div>
    <p class="filter-message target-message" role="status" hidden></p>
    ${targets.map(id=>surveyRow(id,true)).join('')}
  </div>`;
}
function mainResults(){
  const groups=Object.entries(resultGroups).map(([key,[short,title,intro,ids]],i)=>
    `<section class="result-group" id="group-${key}" aria-labelledby="heading-${key}" tabindex="-1">
      <div class="group-heading"><h2 id="heading-${key}">${esc(title)}</h2><span>${i<7?'Survey '+pad(i+1):'Notes · '+key}</span></div>
      <p class="survey-intro">${esc(intro)}</p>${ids.map(id=>surveyRow(id)).join('')}</section>`);
  return `<section id="main-results" aria-labelledby="results-title" tabindex="-1">
    ${ProofMap.pane()}
    ${challengeDirectory()}
    ${problemDirectory()}
    <div class="survey-pane" hidden>
    <h2 class="survey-title" id="survey" tabindex="-1">Survey and proof ideas</h2>
    <p class="survey-intro">The following seven essays connect 29 statements. Open a title to read the setup, the theorem in parts, the idea of the proof and the relevant sections. Sixteen further notes trace the constructions in detail.</p>
    <div class="result-tools">
      <div class="group-shortcuts">${Object.entries(resultGroups).slice(0,7).map(([key,[label]])=>`<a href="#group-${key}">${label}</a>`).join('')}<a href="#group-S">Thematic notes</a></div>
      <div class="toggles"><button type="button" data-results="open">Expand all</button><button type="button" data-results="close" disabled>Collapse all</button></div>
      ${Book.toolbar()}
    </div>
    ${groups.join('')}
    </div>
  </section>`;
}
function readingLinks(id){
  const rows=survey[id].links.map(([sid,tag,label])=>{
    const [v,...sec]=sid.split('.');
    return `<li><a class="section-location" href="#s-${sid}" title="${esc(monograph.heads[sid].title)}">Vol. ${roman[v]} · §${sec.join('.')}</a> <a href="#${tag}">${esc(label)}</a></li>`;
  });
  const sid=survey[id].section;
  const section=sid?'<a class="result-section" href="#s-'+sid+'" title="'+esc(monograph.heads[sid].title)+'">Main statement in Vol. '+roman[sid.split('.')[0]]+' · §'+sid.split('.').slice(1).join('.')+' →</a>':'';
  return `<div class="reading-links"><h3 tabindex="-1">Where to read</h3>${section}<ul>${rows.join('')}</ul></div>`;
}
function surveyParagraphs(item){
  if(!item.parts)return [];
  return [...item.setup,...item.parts.flatMap(part=>[part.title,...part.statement]),...item.idea];
}
function theoremText(id,parts){
  const headings=parts.map(({title},i)=>parts.length===1?esc(title):
    `<span class="part-number">(${i+1})</span> ${esc(title)}`);
  const outline=parts.length<4?'':`<details class="theorem-index"><summary>Browse ${parts.length} parts</summary>
    ${headings.map((heading,i)=>`<button type="button" data-part="${i}">${heading}</button>`).join('')}</details>`;
  return `<section class="result-theorem">
    <h3 tabindex="-1">Theorem <a class="tag-id" href="#${id}" data-direct title="Permanent link to ${id}">[${id}]</a></h3>
    <div class="theorem-status">Challenge statement · Independent review pending</div>
    ${outline}
    ${parts.map(({statement},i)=>`<section class="theorem-part">
      <h4 tabindex="-1">${headings[i]}</h4>${paragraphs(statement)}</section>`).join('')}
    </section>`;
}
function surveyBody(id){
  const item=survey[id];
  const {name,links,refs}=tags[id];
  const components=refs.length?`<div class="backlinks survey-reference"><span>${id==='G020'?'Same statement as':'Conjunction of'}</span>${refs.map(x=>entryRef(x,x)).join('')}</div>`:'';
  return `<div class="result-byline"><code>${esc(name)}</code>
      <div class="target-links">${src(links[0],'Specification')} ${src(links[1],'Submission')} ${entryRef('c-'+Number(id.slice(1)),'Compare texts')}</div></div>
      ${components}
      <nav class="result-nav" aria-label="Within ${id}">
        <button type="button" data-result-jump="setup">Setup</button>
        <button type="button" data-result-jump="theorem">Theorem</button>
        <button type="button" data-map-toggle aria-expanded="false">Proof map</button>
        <button type="button" data-result-jump="idea">Proof idea</button>
        <button type="button" data-result-jump="links">Where to read</button>
        <button type="button" data-result-jump="full">Full text</button>
      </nav>
      <div class="pm-inline" hidden></div>
      <article class="survey-text">
        <section class="result-setup"><h3 tabindex="-1">Setup</h3>${paragraphs(item.setup)}</section>
        ${theoremText(id,item.parts)}
        <h3 class="result-idea" tabindex="-1">Idea of the proof</h3>${paragraphs(item.idea)}${readingLinks(id)}
      </article>
      <details class="full-reading"><summary>Full statement and proof</summary><div class="full-content"></div></details>`;
}
// An entry can occur in several panes and inside another result. Keep the
// destinations local to this particular copy, without changing the URL.
function bindSurvey(box,id){
  ProofMap.inline(box,id);
  const article=box.querySelector(':scope > .survey-text');
  const full=box.querySelector(':scope > .full-reading');
  const targets={
    setup:article.querySelector('.result-setup h3'),
    theorem:article.querySelector('.result-theorem h3'),
    idea:article.querySelector('.result-idea'),
    links:article.querySelector('.reading-links h3'),
    full:full.querySelector('summary')
  };
  function jump(target){
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  box.querySelector('.result-nav').onclick=e=>{
    const key=e.target.closest('button')?.dataset.resultJump;
    if(!key)return;
    if(key==='full')full.open=true;
    jump(targets[key]);
  };
  const outline=article.querySelector('.theorem-index');
  if(outline){
    const headings=article.querySelectorAll('.theorem-part h4');
    outline.onclick=e=>{
      const button=e.target.closest('button[data-part]');
      if(!button)return;
      outline.open=false;
      jump(headings[button.dataset.part]);
    };
  }
  full.addEventListener('toggle',()=>{if(full.open)fillCitation(full.querySelector('.full-content'),id)});
  full.open=Book.proofsOpen();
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
    const files=tag.links.map((path,i)=>resultSource(path,'Lean source '+pad(i+1)+' · '+esc(path.split('#')[0].split('/').at(-1)))).join('');
    const code=tag.links.length===1?resultSource(tag.links[0],'Lean code'):
      `<details class="connections"><summary>Lean code (${tag.links.length})</summary><div>${files}</div></details>`;
    return `<article class="mathematical-note">
      <div class="result-byline"><span>Thematic note · ${id}</span></div>
      <div class="note-body">${id==='S001'?openingDefinition():''}${topic.body}</div>
      ${readingLinks(id)}
      ${tagSuggestions(topic.links)}
      ${Book.entryBar('',code+`<details class="connections"><summary>Source locations on GitHub</summary>${targetLinks(id)}</details>`,share)}
    </article>`;
  }
  const key=id==='G026'?'X128940N00002':id;
  const [i]=edition.notes[key];
  const e=(await noteData(i)).find(x=>x.id===key);
  if(!e?.body||!e.proof)throw Error('Could not load the statement and proof of '+id+'.');
  await inventory();
  return `<article class="mathematical-note">
    <div class="result-byline"><code>${printed(e.name)}</code></div>
    <div class="note-body">${e.body}</div>
    ${Book.entryBar(Book.proofMarkup(e,null,null,null,true),
      textPanel({i},e.start,e.end,false,'Lean code')+resultSource(tag.links[0],'Specification')+
      Book.linksBox(canonical(key),+canonical(key).slice(8)-1,false)+Book.linksBox(canonical(key),+canonical(key).slice(8)-1,true),
      share+entryRef('c-'+Number(id.slice(1)),'Compare texts')+directLink(canonical(id),'Full entry →'))}
    <p class="hint">The specification leaves a proof placeholder. This note follows the submitted argument. Its dependencies have not been independently verified here.</p>
    ${id==='G026'?'<p class="related"><a href="#guide-G026">Read the full G026 guide →</a> &nbsp; <a href="#statement">The seven conditions on a shtuka →</a></p>':''}
    ${relatedTags(id,false)}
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
    <h3>${esc(text.title)}</h3><div class="note-body">${text.body}</div>${sharedNotice(text.shared)}
    ${Book.entryBar(Book.proofPanel(text.proof,argumentHeading(text))+inlineSolution(solution),
      textPanel({i},text.start,text.end,false,'Lean source'),directLink(key,'Full entry and references →'))}</article>`;
}
async function fillCitation(box,id){
  if((box.classList.contains('result-content')||box.dataset.survey)&&survey[id]?.parts){
    // The overview is self-contained. Defer the long statement until requested.
    if(!box.querySelector('.full-reading')){
      box.innerHTML=surveyBody(id);
      bindSurvey(box,id);
    }
    return;
  }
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
  const items=Array.from(main.querySelectorAll('.survey-pane details.result'));
  if(!items.length)return;
  ResultsMap.bind(main.querySelector('#results-map'));
  const buttons=Array.from(main.querySelectorAll('[data-results]'));
  function sync(){
    for(const b of buttons)b.disabled=items.every(t=>t.open===(b.dataset.results==='open'));
  }
  for(const row of main.querySelectorAll('details.result')){
    row.addEventListener('toggle',()=>{
      if(!row.isConnected)return;
      if(row.open)fillCitation(row.querySelector('.result-content'),row.dataset.mainTag||row.id);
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
  const parent=a.closest('.challenge-row')||a.closest('.formula,p,.problem-meta,.pm-note-bar,.backlinks,.eyebrow,.highlights,.pair,.locator,.result-foot,.reference-row,.related-notes,.hit-links,.note-tools,.reference-label,h1,h2,h3,h4,h5,li');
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
  const body=card.querySelector('.citation-body');
  if(a.closest('.survey-reference'))body.dataset.survey='yes';
  fillCitation(body,id);
  return true;
}
