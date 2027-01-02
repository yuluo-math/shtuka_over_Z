'use strict';
const $ = s => document.querySelector(s);
const main = $('#main'), modal = $('#search'), input = $('#search input');
const {revision, upstream, sources, tags, volumes} = catalog;
const project = upstream+'/tree/'+revision;
const pad = n => String(n).padStart(2,'0');
const number = n => n.toLocaleString('en-US');
const roman = ['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<span aria-hidden="true" class="arrow">→</span>';
const outbound = '<span aria-hidden="true" class="out">↗</span>';
const sourcePath = s => {
  if (!s.includes(':')) return s;
  const [key,line]=s.split(':');
  if (!Object.hasOwn(sources,key)) throw Error('Missing source '+key);
  return sources[key]+'#L'+line.replace('-','-L');
};
function url(s) {
  const [file,lines]=sourcePath(s).split('#');
  return upstream+(file.endsWith('.lean')?'/blob/':'/tree/')+revision+'/'+file.split('/').map(encodeURIComponent).join('/')+(lines?'#'+lines:'');
}
const src = (s, label, cls='') => '<a class="'+cls+'" href="'+url(s)+'" target="_blank" rel="noopener">'+label+outbound+'</a>';
const citePattern = /\[([^\]]+)\]\(([^)]+)\)/g;
const prose = text => text.replaceAll('<','&lt;').replace(citePattern,(_,label,dest)=>dest.startsWith('#')?'<a href="'+dest+'">'+label+'</a>':src(dest,label));
const plain = s => s.replace(citePattern,'$1').replace(/<[^>]+>/g,'').replace(/&emsp;|&ensp;/g,' ');
const anchor = (id,title) => '<a href="#'+id+'" class="section-anchor" aria-label="Permalink to '+esc(title)+'">#</a>';
const notes = new Map(), reverse = new Map(), guideLinks = new Map(), directory=[];
function record(id,title,chapter,content=[],label='') {
  if(notes.has(id)) throw Error('Duplicate anchor '+id);
  notes.set(id,{title,chapter});
  directory.push({id,title,info:label||chapter.kind, keywords:plain(content.join(' '))+' '+label});
  for(const line of content) for(const [, ,dest] of line.matchAll(citePattern)) {
    if(!dest.startsWith('#'))continue;
    const key=dest.slice(1);
    const citations=/^X\d{6}N\d{5}$/.test(key)?guideLinks:reverse;
    if(!citations.has(key))citations.set(key,new Set());
    citations.get(key).add(id);
  }
}
for(const c of chapters) {
  record(c.id,c.title,c,[c.name,c.module,c.summary,c.intro],c.kind+' · '+c.module);
  for(const s of c.sections) record(s.id,s.title,c,s.text,c.title);
}
for(const [id,title,,,text] of fields) record(id,title,chapters[0],[text.replaceAll('~P~',' '),'ShtukaOf '+id],'ShtukaOf · '+id);
for(const id of reverse.keys()) if(!notes.has(id)&&!edition.notes[id]&&!tags[id]) throw Error('Unresolved reference '+id);
for(const [id,t] of Object.entries(tags)){
  const {title,lead,links}=survey[id];
  const keywords=[t.title,t.name,...t.links,edition.notes[id]?.[1],edition.topics[id]?.title,lead,...surveyParagraphs(survey[id]),...links.map(row=>row[2])];
  if(!notes.has(id))directory.push({id,title,info:id,keywords:plain(keywords.join(' '))});
  else {
    const old=directory.find(x=>x.id===id);
    old.keywords+=' '+old.title+' '+plain(keywords.join(' '));old.title=title;
  }
}
for(const v of volumes){
  directory.push({id:'vol-'+v.number,title:v.title,info:'Volume '+roman[v.number],keywords:v.root+' '+v.scope});
  for(const [id,title] of v.sections) directory.push({id:'div-'+id,title:readable(title),info:'§ '+id+' · '+v.title,keywords:v.root+'/'+title});
}
for(const [id,[i,title,kind]] of Object.entries(edition.notes)){
  if(!notes.has(id)&&!Object.hasOwn(tags,id))directory.push({id,title,info:kind+' · '+id,keywords:edition.titles[i]||''});
}
directory.push({id:'shtuka-files',title:'Shtukas over ℤ directory',info:'Volume XI',keywords:'Shtukas modules source files AbelianVarieties Theorem D Frobenius'});
directory.push({id:'full-text',title:'Search the full text',info:'All volumes',keywords:'full text search theorem title words statements proofs definitions'});
directory.push({id:'find-notes',title:'Search English statements and proofs',info:'English text',keywords:'expository full text word search mathematical argument construction'});
directory.push({id:'notes',title:'Mathematical notes',info:'English edition',keywords:'proofs theorems definitions chapters'});
directory.push({id:'challenge',title:'Challenge statements and solutions',info:'5,231 entries',keywords:'Challenge.lean submitted proofs specification definitions instances p-curvature'});
directory.push({id:'concordance',title:'Challenge concordance',info:'3,858 targets',keywords:'specification comparator'});
for(const {id,name,tag,subject,scope,idea} of problemById.values()){
  directory.push({id,title:name,info:subject+' · '+tag,keywords:scope+' '+tag+' '+plain(idea||'')});
}
Book.register(directory);
Book.install();
function readable(str){
  const title = {
    AbsolutelyContinuousLemmas:'Absolute continuity', Compatibility02:'Compatibility II',
    LogDerivLemmas:'Logarithmic derivatives', SumInjOnLemmas:'Sums over injections',
    WithTopLemmas:'Lemmas on WithTop', CatZeroCone:'CAT(0) cone', LFunction:'L-function',
    BlowUps:'Blow-ups', DeRham:'de Rham', AbcAndZeta:'abc and zeta', Defs:'Definitions',
    GrothendieckTeichmuller:'Grothendieck–Teichmüller', TeichmullerForms:'Teichmüller Forms'
  };
  if(Object.hasOwn(title,str))return title[str];
  return str.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2')
    .replace('Padic','p-adic').replace('Pro P ','Pro-p ').replace('Mumford Tate','Mumford–Tate')
    .replace('Fontaine Mazur','Fontaine–Mazur').replace('Grothendieck Katz','Grothendieck–Katz')
    .replace('Riemann Hilbert','Riemann–Hilbert').replace(/ (And|Of|To|As) /g,s=>s.toLowerCase());
}
function backlinks(id) {
  const refs=[...(reverse.get(id)||[])];
  return refs.length?'<div class="backlinks"><span>Cited by</span>'+refs.map(k=>'<a href="#'+k+'">'+notes.get(k).title+'</a>').join('')+'</div>':'';
}
const collapsed = new Set();
const divisionCount = volumes.reduce((n,v)=>n+v.sections.length,0);
const moduleCount = volumes.reduce((n,v)=>n+v.sections.reduce((sum,d)=>sum+d[2],0),0);
function chapterId(c){return c.id==='G026'?'guide-G026':c.id}
function book(v) {
  const n=v.number;
  const related=n===11?chapters.slice(0,3):n===15?chapters.slice(3):[];
  return `<details id="book-${n}" class="book" ${collapsed.has(n)?'':'open'}>
    <summary>
      <h2><a href="#vol-${n}" title="Volume ${roman[n]} overview"><span class="num">${roman[n]}</span><span>${esc(v.title)}</span></a></h2>
      <span class="book-count">${units(monograph.volumes[n].length,'chapter')}</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg>
    </summary>
    <div class="book-body">
      <p class="volume-aim">${esc(v.scope)}</p>
      ${n===11?shtukaContents():''}
      ${Book.contents(n)}
      ${n===15?related.map(c=>`<a href="#${chapterId(c)}">${c.title} ${arrow}</a>`).join(''):''}
    </div>
  </details>`;
}
function shtukaContents(){
  return `<nav class="shtuka-contents" aria-label="Shtukas over ℤ">${chapters.map((c,i)=>`<a href="#${chapterId(c)}"><span>${i+1}</span>${c.title}</a>`).join('')}<a href="#shtuka-files">Lean source files</a></nav>`;
}
function home(){
  return frontPage()+mainResults()+`<section class="contents" id="volumes" hidden aria-label="Volumes" tabindex="-1">
    <div class="vol-heading"><h2>Volumes</h2>
      <p>${volumes.length} volumes · ${Object.values(monograph.volumes).flat().length-1} chapters · ${number(monograph.total.entries)} entries including the appendix · <a href="#progress">Editorial progress</a></p>
    </div>
    <div class="catalog-list">
      <div class="catalog-tools">
        <div class="eyebrow">Chapters</div>
        <select aria-label="Jump to volume" id="jump-volume"><option value="">Jump to volume</option>${volumes.map(v=>`<option value="vol-${v.number}">${roman[v.number]} · ${esc(v.title)}</option>`).join('')}</select>
        <div class="toggles"><button type="button" data-fold="open">Expand all</button><button type="button" data-fold="close">Collapse all</button></div>
      </div>
      ${volumes.map(book).join('')}
    </div>
  </section>
  <details class="edition"><summary>About the English edition</summary><p>Each entry opens with its statement. Proofs, constructions, Lean code and references unfold independently. The <a href="#progress">editorial register</a> distinguishes automatic drafts, individual notes and entries compared against the source. Unreviewed text may misread notation or omit implicit hypotheses.</p>
  <p>The <a href="#s-0.1.1">appendix</a> pairs all 5,231 specifications with the submitted solutions. The <a href="#concordance">concordance</a> and <a href="#notes">English notes</a> index the source material at <a href="${project}">constantterm/gln · 9924a353</a>.</p>
  <p><a href="https://github.com/yuluo-math/shtuka_over_Z#contribute">Contribute to the English edition ↗</a></p></details>`;
}
function bindContents(){
  const books=Array.from(document.querySelectorAll('.catalog-list details.book'));
  if(!books.length)return;
  const buttons=document.querySelectorAll('[data-fold]');
  function sync() {
    for(const button of buttons){
      const on=button.dataset.fold==='open';
      button.disabled=books.every(b=>b.open===on)&&(!on||Array.from(main.querySelectorAll('[data-sections]')).every(b=>b.getAttribute('aria-expanded')==='true'));
    }
  }
  for(const [i,b] of books.entries()){
    b.addEventListener('toggle',()=>{
      if(!b.isConnected)return;
      if(b.open)collapsed.delete(volumes[i].number);
      else collapsed.add(volumes[i].number);
      sync();
    });
  }
  for(const b of main.querySelectorAll('[data-sections]'))b.addEventListener('click',()=>queueMicrotask(sync));
  for(const button of buttons)button.onclick=()=>{
    const expand=button.dataset.fold==='open';
    for(const b of books)b.open=expand;
    for(const b of main.querySelectorAll('[data-sections]')){
      b.setAttribute('aria-expanded',String(expand));
      document.getElementById(b.getAttribute('aria-controls')).hidden=!expand;
    }
    sync();
    Array.from(buttons).find(b=>!b.disabled)?.focus({preventScroll:true});
  };
  $('#jump-volume').onchange=e=>{
    const dest=e.target.value;
    e.target.value='';
    if(!dest)return;
    if(location.hash==='#'+dest)route();
    else location.hash=dest;
  };
  sync();
}
function paragraphs(lines) {
  let out='',list=false;
  for(let line of lines) {
    if(line.startsWith('•')) {
      if(!list)out+='<ul>';
      list=true;out+='<li>'+prose(line.slice(1))+'</li>';continue;
    }
    if(list){out+='</ul>';list=false}
    out+=line.startsWith('=')?'<div class="formula" tabindex="0">'+prose(line.slice(1))+'</div>':'<p>'+prose(line)+'</p>';
  }
  return out+(list?'</ul>':'');
}
function fieldList(withIds=true){
  return '<ol class="axioms">'+fields.map(([id,title,def,proof,content],i)=>{
    const label=withIds?`id="${id}" tabindex="-1"`:'';
    const target='X047635N00006F'+pad(i+1);
    return `<li class="field" ${label}><div class="condition">
      ${paragraphs(content.split('~P~')).replace('<p>',`<p><strong>${esc(title)}.</strong> `)}
      ${withIds?`<details class="condition-references"><summary>References</summary><div class="pair">
        ${entryRef(target,'Full condition')} ${src('statement:'+def,'Definition '+def.replace('-','–'))}
        ${proof.split(',').map(range=>src('proof:'+range,'Proof '+range.replace('-','–'))).join('')}</div>
        ${backlinks(id)}</details>`:''}
    </div></li>`;
  }).join('')+'</ol>';
}
function openingDefinition(){
  const [data,tests]=chapters[0].sections;
  return `<section class="opening-definition"><h2>Definition of a shtuka over the integers</h2>
  ${paragraphs(data.text)}${paragraphs(tests.text)}${fieldList(false)}
  <p class="related">${entryRef('two-roles','Why Frobenius enters twice')} · ${entryRef('box-calculus','How the flags measure a vector')} · ${entryRef('witnesses','Theorem D')}</p></section>`;
}

function chapterSource(chapter){
  const [a,b]=chapter.source.split(':')[1].split('-').map(Number);
  return textPanel({i:Number(chapter.module)},a,b||a,false,'Lean source for this chapter');
}
function reader(chapter) {
  const i=chapters.indexOf(chapter), prev=chapters[i-1], next=chapters[i+1];
  return `<div class="reading guide-reading" data-guide="${chapterId(chapter)}">
    <article>
      <div class="eyebrow">Chapter ${pad(i+1)} <i></i> ${chapter.kind}</div>
      <h1>${chapter.title}</h1><p class="standfirst">${chapter.intro}</p>
      ${chapter.sections.map(s=>`<section id="${s.id}" tabindex="-1"><h2>${s.title}${anchor(s.id,s.title)}</h2>
      ${paragraphs(s.text)}${s.fields?fieldList():''}${s.fields?'':backlinks(s.id)}</section>`).join('')}
      <div class="book-tools"><span>Editorial draft · awaiting independent review</span>${Book.toolbar()}</div>
      <div class="locator">${src(chapter.source,esc(chapter.name))}${moduleRef(+chapter.module,'Module '+chapter.module)}${chapter.id==='G026'?entryRef('G026','G026 · Main Results'):entryRef('shtuka-files','Shtukas directory')}</div>
      ${chapter.id==='statement'?'<p class="related"><a href="#read-47635">Read the definitions and all seven conditions →</a></p>':chapter.id==='theorem-d'?'<p class="related"><a href="#X051286N00002">Read the detailed proof of Theorem D →</a></p>':chapter.id==='G026'&&edition.notes.X128940N00002?'<p class="related"><a href="#X128940N00002">Read the argument for all three conjuncts →</a></p>':''}
      ${focusLink(+chapter.module)}${chapterSource(chapter)}
      ${chapter.id==='G026'?targetLinks('G026'):''}${backlinks(chapter.id)}
      <div class="pager"><a href="#${prev?chapterId(prev):'volumes'}">← ${prev?.title||'All volumes'}</a><a href="#${next?chapterId(next):'main-results'}">${next?.title||'Main Results'} →</a></div>
    </article></div>`;
}
function pageHead(kicker,title,subtitle){
  return `<div class="pagehead"><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div>`;
}
function volume(v) {
  return `<div class="volume-overview" data-volume="${v.number}"><a class="back" href="#book-${v.number}">← Volume ${roman[v.number]} in contents</a>`+pageHead('Volume '+roman[v.number]+' · Overview',esc(v.title),esc(v.scope))+
    `<div class="locator">${src(v.root,v.root)}<span>${units(monograph.volumes[v.number].length,'chapter')}</span><span>${units(monograph.counts[v.number].entries,'entry','entries')}</span>${entryRef('progress','Editorial progress')}</div>`+
    (v.number===11?shtukaContents():'')+Book.contents(v.number)+'</div>';
}
function targetLinks(id) {
  const t=tags[id], isMain=id.startsWith('G');
  return '<div class="source-list">'+t.links.map((s,i)=>src(s,'<b>'+(isMain?['Specification','Solution'][i]:'Source '+pad(i+1))+'</b><code>'+esc(s)+'</code>','row')).join('')+'</div>';
}
function relatedTags(id,back=true){
  const t=tags[id];
  const links=(label,arr)=>arr.length?'<div class="backlinks"><span>'+label+'</span>'+arr.map(k=>`<a href="#${k}">${k} · ${esc(resultName(k))}</a>`).join('')+'</div>':'';
  return links(id==='G020'?'Alias of':'Conjuncts',t.refs)+links('Referenced by',Object.keys(tags).filter(k=>tags[k].refs.includes(id)))+(back?'<p class="related"><a href="#main-results">← Main Results</a></p>':'');
}
const updateContents=installContents();
let viewEpoch=0;
async function route() {
  const stamp=++viewEpoch;
  Book.detach();
  if(modal.open)modal.close();
  let hash=location.hash.slice(1)||'home';
  const feedbackLink=hash==='feedback';
  if(feedbackLink)hash='home';
  if(Object.hasOwn(monograph.redirects||{},hash)){
    hash=monograph.redirects[hash];
    history.replaceState(history.state,'','#'+hash);
  }
  const id=/^([a-z]\d{3}|x\d{6}n\d{5}(f\d+)?)$/i.test(hash)?hash.toUpperCase():hash;
  if(id==='main' && main.querySelector('h1')){main.focus();return}
  let view='volumes',title='Volumes',body,bind,focus='';
  const jumpTo=volumes.find(v=>'book-'+v.number===id);
  const v=volumes.find(v=>'vol-'+v.number===id);
  const isTag=Object.hasOwn(tags,id),group=id.startsWith('group-')&&Object.hasOwn(resultGroups,id.slice(6));
  const problem=problemById.get(id);
  const mapTag=ProofMap.route(id);
  const isHome=!!mapTag||!!problem||['home','main','tags','main-results','challenge-statements','topics','survey','volumes'].includes(id)||!!jumpTo||group||isTag;
  if(isHome){
    if(jumpTo)collapsed.delete(jumpTo.number);
    if(!jumpTo&&id!=='volumes'){
      title=mapTag==='all'?'Map of the Main Results':mapTag?'Proof map · '+mapTag:isTag?id+' · '+resultName(id):problem?problem.name:id==='home'?'Shtukas over ℤ':id==='topics'?'Topic index':id==='survey'?'Survey and notes':'Main Results';
      view=id==='home'?'home':'tags';
    }
    if(jumpTo||['volumes','main-results','challenge-statements','topics','survey'].includes(id)||group||isTag||problem)focus=id;
    // Preserve other disclosures when following a bookmark within the contents.
    if(!main.querySelectorAll('#main-results').length)body=home();
  }
  else if(id==='guide-G026'||notes.has(id)){
    view='guide';const c=notes.get(id==='guide-G026'?'G026':id).chapter;
    body=reader(c);title=c.title;bind=bindPanels;
    if(id!==chapterId(c))focus=id;
    if(document.createElement&&main.querySelector('.guide-reading')?.dataset.guide===chapterId(c)){body=undefined;bind=null}
  }
  else if(v){view='volumes';title=v.title;body=volume(v)}
  else {
    main.setAttribute('aria-busy','true');
    const timer=setTimeout(()=>{if(viewEpoch===stamp)main.innerHTML='<p class="loading" role="status">Opening the handbook…</p>'},225);
    try{
      const result=await libraryView(id);
      if(stamp!==viewEpoch)return;
      if(result){({title,body,bind}=result);view=result.view||'volumes'}
      else {title='Page not found';body=pageHead('The GLₙ Handbook',title,'This address is not in the current edition.')+'<a href="#home">Return to contents →</a>'}
    }catch(e){
      if(stamp!==viewEpoch)return;
      title='Unable to open this page';
      body=pageHead('The GLₙ Handbook',title,esc(e.message))+'<button class="retry" type="button">Retry</button> · <a href="#home">Return to contents</a>';
      bind=()=>{$('.retry').onclick=route};
    }finally{clearTimeout(timer)}
  }
  main.removeAttribute('aria-busy');
  const caption=title.replace(/\\\((.*?)\\\)/g,(_,tex)=>tex
    .replace(/\\mathbb\s*([AZQ])/g,(_,letter)=>({A:'𝔸',Z:'ℤ',Q:'ℚ'})[letter])
    .replace(/\\mathrm\{(\w+)\}/g,'$1').replace(/\\ell/g,'ℓ').replace(/\\Gamma/g,'Γ')
    .replace(/_([012nr])/g,(_,i)=>({0:'₀',1:'₁',2:'₂',n:'ₙ',r:'ᵣ'})[i])
    .replace(/\^2/g,'²').replace(/\^3/g,'³'));
  document.title=caption+' · The GLₙ Handbook';
  document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(body!==undefined){
    main.innerHTML=body;
    if($('canvas'))drawKnot($('canvas'));
    bindContents();
    bindProblemFilter();
    bindTargetFilter();
    bindResults();
    if(bind)bind();
  }
  if(isHome)selectHomePane(id);
  updateContents(id,isHome);
  if(mapTag||['volumes','survey','topics','main-results'].includes(id))focus='home-index';
  ReaderFeedback.page(id,caption);
  if(feedbackLink)focus='feedback';
  let target=document.getElementById(focus)||main;
  if(jumpTo||isTag){
    target.open=true;
    if(isTag&&document.createElement)fillCitation(target.querySelector('.result-content'),id);
    target=target.querySelector('summary');
  }
  if(problem&&document.createElement)openProblem(target,true);
  target.focus({preventScroll:true});
  if(focus)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
const norm = s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[_./‐‑–—-]/g,' ').trim();
function search(){
  if(queueSearch())return;
  const q=norm(input.value), words=q.split(/\s+/);
  const list=q?directory.map(rec=>{
    const [id,title,all]=[norm(rec.id),norm(rec.title),norm([rec.id,rec.title,rec.info,rec.keywords].join(' '))];
    return [rec,(tags[rec.id]?.name&&norm(tags[rec.id].name)===q)||id===q||id==='div '+q?5:title===q?4:id.startsWith(q)||title.startsWith(q)?3:title.includes(q)?2:words.every(w=>all.includes(w))?1:0];
  }).filter(([,score])=>score).sort((a,b)=>b[1]-a[1]).map(([rec])=>rec):directory.filter(r=>r.id.startsWith('vol-'));
  $('.search-info').textContent=q?(list.length?list.length+' result'+(list.length===1?'':'s'):'No matches. Try G026, Frobenius or a volume title.'):'Volumes';
  $('#hits').innerHTML=list.map(searchResultHTML).join('')+searchActions(input.value.trim(),list);
  $('#hits').scrollTop=0;
}
function openSearch(){input.value='';tabSelect('Topics');modal.showModal();input.focus()}
for(const b of document.querySelectorAll('[data-search]'))b.onclick=()=>{tabSelect(b.dataset.search);input.focus()};
$('#hits').addEventListener('click',e=>{
  const move=e.target.closest('[data-move]'),change=e.target.closest('[data-switch]');
  if(move)queueSearch(searchPage+Number(move.dataset.move));
  if(change){tabSelect(change.dataset.switch);input.focus()}
});
$('#open-search').onclick=openSearch;
$('#close-search').onclick=()=>modal.close();
input.addEventListener('input',search);
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('a'))modal.close()});
document.addEventListener('keydown',e=>{
  if(document.body.classList.contains('drawer-open'))return;
  if(!modal.open && (!e.target.closest?.('input,textarea,select,[contenteditable]')||e.ctrlKey||e.metaKey) && (e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))){e.preventDefault();openSearch();return}
  if(!modal.open||e.target.closest?.('button'))return;
  const items=Array.from(document.querySelectorAll('#hits a')),i=items.indexOf(document.activeElement);
  if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();items[0]?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(items[i+(e.key==='ArrowDown'?1:-1)]||input).focus()}
});
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  const a=e.target.closest('a[href^="#"]');
  if(!a)return;
  if(a.hasAttribute('data-problem')){e.preventDefault();openProblem(a);return}
  if(InlineBook.choose(a)){e.preventDefault();return}
  if(toggleCitation(a)){e.preventDefault();return}
  if(a.hash===location.hash){e.preventDefault();route()}
});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener('hashchange',route);
route();
