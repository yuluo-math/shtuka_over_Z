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
const prose = text => text.replace(citePattern,(_,label,dest)=>dest.startsWith('#')?'<a href="'+dest+'">'+label+'</a>':src(dest,label));
const plain = s => s.replace(citePattern,'$1').replace(/<[^>]+>/g,'').replace(/&emsp;|&ensp;/g,' ');
const anchor = (id,title) => '<a href="#'+id+'" class="section-anchor" aria-label="Permalink to '+esc(title)+'">#</a>';
const notes = new Map(), reverse = new Map(), directory=[];
function record(id,title,chapter,content=[],label='') {
  if(notes.has(id)) throw Error('Duplicate anchor '+id);
  notes.set(id,{title,chapter});
  directory.push({id,title,info:label||chapter.kind, keywords:plain(content.join(' '))+' '+label});
  for(const line of content) for(const [, ,dest] of line.matchAll(citePattern)) {
    if(!dest.startsWith('#'))continue;
    const key=dest.slice(1);
    if(!reverse.has(key))reverse.set(key,new Set());
    reverse.get(key).add(id);
  }
}
for(const c of chapters) {
  record(c.id,c.title,c,[c.name,c.module,c.summary,c.intro],c.kind+' · '+c.module);
  for(const s of c.sections) record(s.id,s.title,c,s.text,c.title);
}
for(const [id,title,,,text] of fields) record(id,title,chapters[0],[text,'ShtukaOf '+id],'ShtukaOf · '+id);
for(const id of reverse.keys()) if(!notes.has(id)&&!edition.notes[id]&&!tags[id]) throw Error('Unresolved reference '+id);
for(const [id,t] of Object.entries(tags)) if(!notes.has(id)) directory.push({id,title:edition.topics[id]?.title||t.title,info:id,keywords:t.name+' '+t.links.join(' ')+' '+(edition.notes[id]?.[1]||'')});
for(const v of volumes){
  directory.push({id:'vol-'+v.number,title:v.title,info:'Volume '+roman[v.number],keywords:v.root+' '+v.scope});
  for(const [id,title] of v.sections) directory.push({id:'div-'+id,title:readable(title),info:'§ '+id+' · '+v.title,keywords:v.root+'/'+title});
}
for(const [id,[i,title,kind]] of Object.entries(edition.notes)){
  if(!notes.has(id)&&!Object.hasOwn(tags,id))directory.push({id,title,info:kind+' · '+id,keywords:edition.titles[i]||''});
}
directory.push({id:'shtuka-files',title:'Shtukas over ℤ directory',info:'Volume XI',keywords:'Shtukas modules source files AbelianVarieties Theorem D Frobenius'});
directory.push({id:'find-notes',title:'Search English statements and proofs',info:'English text',keywords:'expository full text word search mathematical argument construction'});
directory.push({id:'notes',title:'Mathematical notes',info:'English edition',keywords:'proofs theorems definitions chapters'});
directory.push({id:'challenge',title:'Challenge statements and solutions',info:'5,231 entries',keywords:'Challenge.lean submitted proofs specification definitions instances p-curvature'});
directory.push({id:'concordance',title:'Challenge concordance',info:'3,858 targets',keywords:'specification comparator'});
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
function book(v) {
  const n=v.number;
  const related=n===11?chapters.slice(0,3):n===15?chapters.slice(3):[];
  return `<details id="book-${n}" class="book" ${collapsed.has(n)?'':'open'}>
    <summary>
      <h2><span class="num">${roman[n]}</span><span>${esc(v.title)}</span></h2>
      <span class="book-count">${v.sections.length} divisions</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg>
    </summary>
    <div class="book-body">
      <ol class="subdirs">${v.sections.map(([id,title])=>`<li><a href="#div-${id}"><span>${id}</span>${esc(readable(title))}</a></li>`).join('')}</ol>
      ${related.length?`<div class="related-notes"><span>Shtukas over ℤ</span>${n===11?'<a href="#shtuka-files">All source folders →</a>':''}${related.map(c=>`<a href="#${c.id}">${c.title} ${arrow}</a>`).join('')}</div>`:''}
      <a class="volume-link" href="#vol-${n}">Volume ${roman[n]} overview ${arrow}</a>
    </div>
  </details>`;
}
function home(){
  return `<section class="hero">
    <div class="intro">
      <h1>Table of contents</h1>
      <p>${volumes.length} volumes <span>·</span> ${divisionCount} divisions <span>·</span> ${number(moduleCount)} Lean modules</p>
    </div>
    <canvas width="1668" height="1170" aria-hidden="true"></canvas>
  </section>
  <section class="contents" aria-label="Volumes">
    <div class="volume-jump">
      <div class="eyebrow">Volumes</div>
      <ol>${volumes.map(v=>`<li><a href="#book-${v.number}"><span>${roman[v.number]}</span>${esc(v.title)}</a></li>`).join('')}</ol>
    </div>
    <div class="catalog-list">
      <div class="catalog-tools">
        <div class="eyebrow">Divisions</div>
        <select aria-label="Jump to volume" id="jump-volume"><option value="">Jump to volume</option>${volumes.map(v=>`<option value="book-${v.number}">${roman[v.number]} · ${esc(v.title)}</option>`).join('')}</select>
        <div class="toggles"><button type="button" data-fold="open">Expand all</button><button type="button" data-fold="close">Collapse all</button></div>
      </div>
      ${volumes.map(book).join('')}
    </div>
  </section>
  <section class="edition"><h2>About the handbook</h2><p>The volumes group the Lean modules imported by <a href="${url('Results/All.lean')}">Results.All</a> and the root file itself by subject. Open any division to browse its modules and declarations at <a href="${project}">constantterm/gln · 9924a353</a>. The <a href="#statement">Shtukas over ℤ guide</a> follows G026 through Volumes XI and XV. The <a href="#tags">tag index</a> pairs specifications with their solutions. Each declaration opens with an English statement or definition. Proofs and constructions precede the folded Lean source. The <a href="#notes">expository notes</a> cover selected arguments. Other entries use automatic English renderings, which may miss implicit hypotheses or the meaning of a tactic. The <a href="#challenge">Challenge index</a> pairs all 5,231 written entries with their solutions. The <a href="#concordance">concordance</a> lists comparator names. Counts refer to written headers. Mathematical review is ongoing.</p></section>`;
}
function bindContents(){
  const books=Array.from(document.querySelectorAll('.catalog-list details.book'));
  if(!books.length)return;
  const buttons=document.querySelectorAll('[data-fold]');
  function sync() {
    for(const button of buttons) button.disabled=books.every(b=>b.open===(button.dataset.fold==='open'));
  }
  for(const [i,b] of books.entries()){
    b.addEventListener('toggle',()=>{
      if(!b.isConnected)return;
      if(b.open)collapsed.delete(volumes[i].number);
      else collapsed.add(volumes[i].number);
      sync();
    });
  }
  for(const button of buttons)button.onclick=()=>{
    const expand=button.dataset.fold==='open';
    for(const b of books)b.open=expand;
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
function fieldList(){
  return fields.map(([id,title,def,proof,content],i)=>`
  <section id="${id}" class="field" tabindex="-1">
    <h3><span class="num">${pad(i+1)}</span>${title}${anchor(id,title)}</h3>
    <p>${prose(content)}</p><div class="pair"><code>${id}</code>
    ${entryRef('X047635N00006F'+pad(i+1),'Detailed condition')}
    ${src('statement:'+def,'Definition '+def.replace('-','–'))}
    ${proof.split(',').map(range=>src('proof:'+range,'Proof '+range.replace('-','–'))).join('')}</div>
    ${backlinks(id)}</section>`).join('');
}
function chapterSource(chapter){
  const [a,b]=chapter.source.split(':')[1].split('-').map(Number);
  return textPanel({i:Number(chapter.module)},a,b||a,false,'Lean source for this chapter');
}
function reader(chapter) {
  const i=chapters.indexOf(chapter), prev=chapters[i-1], next=chapters[i+1];
  return `<div class="reading"><aside><a class="back" href="#home">← All volumes</a>
    <div class="eyebrow">Shtukas over ℤ</div>
    <ol>${chapters.map((c,j)=>`<li><a href="#${c.id}" ${i===j?'aria-current="page"':''}><span>${pad(j+1)}</span>${c.title}</a></li>`).join('')}</ol>
    <div class="onpage"><div class="eyebrow">On this page</div>${chapter.sections.map(s=>`<a href="#${s.id}">${s.title}</a>`).join('')}</div></aside>
    <article>
      <div class="eyebrow">Chapter ${pad(i+1)} <i></i> ${chapter.kind}</div>
      <h1>${chapter.title}</h1><p class="standfirst">${chapter.intro}</p>
      <div class="locator">${src(chapter.source,esc(chapter.name))}${moduleRef(+chapter.module,'Module '+chapter.module)}${chapter.id==='G026'?'':entryRef('shtuka-files','Shtukas directory')}</div>
      ${chapter.id==='statement'?'<p class="related"><a href="#read-47635">Read the definitions and all seven conditions →</a></p>':chapter.id==='theorem-d'?'<p class="related"><a href="#X051286N00002">Read the detailed proof of Theorem D →</a></p>':chapter.id==='G026'&&edition.notes.X128940N00002?'<p class="related"><a href="#X128940N00002">Read the argument for all three conjuncts →</a></p>':''}
      ${chapter.sections.map(s=>`<section id="${s.id}" tabindex="-1"><h2>${s.title}${anchor(s.id,s.title)}</h2>
      ${paragraphs(s.text)}${s.fields?fieldList():''}${backlinks(s.id)}</section>`).join('')}
      ${focusLink(+chapter.module)}${chapterSource(chapter)}
      ${chapter.id==='G026'?targetLinks('G026'):''}${backlinks(chapter.id)}
      <div class="pager"><a href="#${prev?.id||'home'}">← ${prev?.title||'All volumes'}</a><a href="#${next?.id||'tags'}">${next?.title||'Tag index'} →</a></div>
    </article></div>`;
}
function pageHead(kicker,title,subtitle){
  return `<div class="pagehead"><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div>`;
}
function volume(v) {
  return `<a class="back" href="#book-${v.number}">← Volume ${roman[v.number]} in contents</a>`+pageHead('Volume '+roman[v.number],esc(v.title),esc(v.scope))+
    `<div class="locator">${src(v.root,v.root)}<span>${v.sections.length} divisions</span></div>`+
    (v.number===11?'<p class="related"><a href="#statement">Shtukas over ℤ →</a></p>':v.number===15?'<p class="related"><a href="#G026">The full statement of G026 →</a></p>':'')+
    v.sections.map(([id,title,n,files])=>`<div id="div-${id}" class="row division" tabindex="-1">
      <a class="num" href="#div-${id}">${id}</a>
      <div><h2><a href="#div-${id}">${esc(readable(title))}</a></h2>${files.map(f=>src(f,esc(f),'file')).join(' ')}</div>
      <span class="count">${number(n)} module${n===1?'':'s'}</span></div>`).join('');
}
function tagIndex(){
  return pageHead('Source concordance','Tag index','Each main tag pairs the specification in Challenge.lean with its submitted solution. The thematic tags retain the original source locations.')+
    '<div class="jump"><a href="#notes">English notes →</a><a href="#find-notes">Search English text →</a><a href="#challenge">All Challenge entries →</a><a href="#concordance">Challenge concordance →</a>'+['Main results','Shtukas','Adelic models','Weights'].map((s,j)=>`<a href="#group-${'GSAW'[j]}">${s}</a>`).join('')+'</div>'+
    Object.entries({G:'Main results',S:'Shtukas',A:'Adelic models',W:'Weights'}).map(([letter,title])=>`
      <section id="group-${letter}" tabindex="-1" class="taggroup"><h2>${title}</h2>
      ${Object.entries(tags).filter(([id])=>id.startsWith(letter)).map(([id,t])=>`
        <a class="row tagrow" href="#${id}"><span class="num">${id}</span><div><h3>${esc(edition.topics[id]?.title||t.title)}</h3>
        <code>${esc(t.name||t.links[0])}</code></div>${arrow}</a>`).join('')}</section>`).join('');
}
function targetLinks(id) {
  const t=tags[id], isMain=id.startsWith('G');
  return '<div class="source-list">'+t.links.map((s,i)=>src(s,'<b>'+(isMain?['Specification','Solution'][i]:'Source '+pad(i+1))+'</b><code>'+esc(s)+'</code>','row')).join('')+'</div>';
}
function relatedTags(id){
  const t=tags[id];
  const links=(label,arr)=>arr.length?'<div class="backlinks"><span>'+label+'</span>'+arr.map(k=>`<a href="#${k}">${k} · ${esc(tags[k].title)}</a>`).join('')+'</div>':'';
  return links(id==='G020'?'Alias of':'Conjuncts',t.refs)+links('Referenced by',Object.keys(tags).filter(k=>tags[k].refs.includes(id)))+'<p class="related"><a href="#tags">← Tag index</a></p>';
}
function tag(id){
  const t=tags[id];
  const topic=edition.topics[id];
  return '<a class="back" href="#tags">← Tag index</a>'+pageHead('Tag '+id,esc(topic?.title||t.title),esc(topic?.summary||t.name||'This tag records the original source references.'))+
    (topic?'<article class="overview">'+topic.body+'</article>'+noteHighlights(topic.links,'Related entries'):'')+
    targetLinks(id)+relatedTags(id)+
    (id.startsWith('S')?'<p class="related"><a href="#G026">Read the G026 guide →</a></p>':'');
}
let viewEpoch=0;
async function route() {
  const stamp=++viewEpoch;
  if(modal.open)modal.close();
  const hash=location.hash.slice(1)||'home';
  const id=/^([a-z]\d{3}|x\d{6}n\d{5}(f\d+)?)$/i.test(hash)?hash.toUpperCase():hash;
  if(id==='main' && main.querySelector('h1')){main.focus();return}
  let view='volumes',title='Table of contents',body,bind,focus='';
  const jumpTo=volumes.find(v=>'book-'+v.number===id);
  const v=volumes.find(v=>'vol-'+v.number===id);
  if(id==='home'||id==='main'||id==='volumes'||jumpTo){
    if(jumpTo){collapsed.delete(jumpTo.number);focus=id}
    body=home();
  }
  else if(notes.has(id)){
    view='guide';const c=notes.get(id).chapter;body=reader(c);title=c.title;bind=bindPanels;
    if(id!==c.id)focus=id;
  }
  else if(v){view='volumes';title=v.title;body=volume(v)}
  else if(id==='tags'||/^group-[GSAW]$/.test(id)){
    view='tags';title='Tag index';body=tagIndex();if(id!=='tags')focus=id;
  } else if(Object.hasOwn(tags,id)&&!Object.hasOwn(edition.notes,id)){view='tags';title=id+' · '+(edition.topics[id]?.title||tags[id].title);body=tag(id)}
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
  document.title=title+' · The GLₙ Handbook';
  document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  main.innerHTML=body;
  if($('canvas'))drawKnot($('canvas'));
  bindContents();
  if(bind)bind();
  const target=jumpTo?$('#'+focus+' summary'):document.getElementById(focus)||main;
  target.focus({preventScroll:true});
  if(focus)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
const norm = s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[_./-]/g,' ').trim();
function search(){
  if(queueSearch())return;
  const q=norm(input.value), words=q.split(/\s+/);
  const list=q?directory.map(rec=>{
    const [id,title,all]=[norm(rec.id),norm(rec.title),norm([rec.id,rec.title,rec.info,rec.keywords].join(' '))];
    return [rec,id===q||id==='div '+q?5:title===q?4:id.startsWith(q)||title.startsWith(q)?3:title.includes(q)?2:words.every(w=>all.includes(w))?1:0];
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
  if(!modal.open && (!e.target.closest?.('input,textarea,select,[contenteditable]')||e.ctrlKey||e.metaKey) && (e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))){e.preventDefault();openSearch();return}
  if(!modal.open||e.target.closest?.('button'))return;
  const items=Array.from(document.querySelectorAll('#hits a')),i=items.indexOf(document.activeElement);
  if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();items[0]?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(items[i+(e.key==='ArrowDown'?1:-1)]||input).focus()}
});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && a.hash===location.hash){e.preventDefault();route()}
});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener('hashchange',route);
route();
