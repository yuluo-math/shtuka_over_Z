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
for(const id of reverse.keys()) if(!notes.has(id)) throw Error('Unresolved reference '+id);
for(const [id,t] of Object.entries(tags)) if(!notes.has(id)) directory.push({id,title:t.title,info:id,keywords:t.name+' '+t.links.join(' ')});
for(const v of volumes){
  directory.push({id:'vol-'+v.number,title:v.title,info:'Volume '+roman[v.number],keywords:v.root+' '+v.scope});
  for(const [id,title] of v.sections) directory.push({id:'div-'+id,title:readable(title),info:'§ '+id+' · '+v.title,keywords:v.root+'/'+title});
}
function readable(str){return str.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2').replace('Padic','p-adic').replace('P Curvature','p-curvature')}
function backlinks(id) {
  const refs=[...(reverse.get(id)||[])];
  return refs.length?'<div class="backlinks"><span>Cited by</span>'+refs.map(k=>'<a href="#'+k+'">'+notes.get(k).title+'</a>').join('')+'</div>':'';
}
function home(){
  return `<section class="hero">
    <div class="intro">
      <a class="eyebrow" href="#vol-11">Volume XI <i></i> Motives and shtukas</a>
      <h1>Shtukas over ℤ</h1>
      <p>How does an ℓ‑adic Galois representation give rise to a shtuka? Trace the seven conditions through Theorem D and the full statement of G026.</p>
      <div class="actions"><a class="primary" href="#statement">Start reading ${arrow}</a>${src('result:62-63','View Lean source','secondary')}</div>
    </div>
    <canvas width="1668" height="1170" aria-hidden="true"></canvas>
  </section>
  <section class="path">
    <div class="headline"><h2>Reading path</h2><a href="#volumes">All volumes ${arrow}</a></div>
    <ol class="chapters">${chapters.map((c,i)=>`<li><a href="#${c.id}"><span class="num">${pad(i+1)}</span>
      <div><h3>${c.title}</h3><p>${c.summary}</p></div>
      <span class="kind">${c.kind}</span>${arrow}</a></li>`).join('')}</ol>
  </section>
  <section class="edition"><h2>About this guide</h2><p>These notes follow the Lean declarations at <a href="${project}">constantterm/gln · 9924a353</a>. The <a href="#tags">tag index</a> pairs specifications with their solution files. The <a href="#volumes">volume index</a> groups source modules by subject. These are reading aids. No independent proof review or local Lean build is claimed.</p></section>`;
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
    ${src('statement:'+def,'Definition '+def.replace('-','–'))}
    ${proof.split(',').map(range=>src('proof:'+range,'Proof '+range.replace('-','–'))).join('')}</div>
    ${backlinks(id)}</section>`).join('');
}
function reader(chapter) {
  const i=chapters.indexOf(chapter), prev=chapters[i-1], next=chapters[i+1];
  return `<div class="reading"><aside><a class="back" href="#home">← Reading guide</a>
    <div class="eyebrow">Reading path</div>
    <ol>${chapters.map((c,j)=>`<li><a href="#${c.id}" ${i===j?'aria-current="page"':''}><span>${pad(j+1)}</span>${c.title}</a></li>`).join('')}</ol>
    <div class="onpage"><div class="eyebrow">On this page</div>${chapter.sections.map(s=>`<a href="#${s.id}">${s.title}</a>`).join('')}</div></aside>
    <article>
      <div class="eyebrow">Chapter ${pad(i+1)} <i></i> ${chapter.kind}</div>
      <h1>${chapter.title}</h1><p class="standfirst">${chapter.intro}</p>
      <div class="locator">${src(chapter.source,esc(chapter.name))}<span>Module ${chapter.module}</span></div>
      ${chapter.sections.map(s=>`<section id="${s.id}" tabindex="-1"><h2>${s.title}${anchor(s.id,s.title)}</h2>
      ${paragraphs(s.text)}${s.fields?fieldList():''}${backlinks(s.id)}</section>`).join('')}
      ${chapter.id==='G026'?targetLinks('G026'):''}${backlinks(chapter.id)}
      <div class="pager"><a href="#${prev?.id||'home'}">← ${prev?.title||'Reading guide'}</a><a href="#${next?.id||'tags'}">${next?.title||'Tag index'} →</a></div>
    </article></div>`;
}
function pageHead(kicker,title,subtitle){
  return `<div class="pagehead"><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div>`;
}
function contents(){
  return pageHead('The GLₙ Handbook','Volumes','Browse 15 volumes and 190 source divisions. Counts refer to Lean modules in the import closure of Results.All.')+
    volumes.map(v=>`<a class="row volume" href="#vol-${v.number}"><span class="num">${roman[v.number]}</span><h2>${esc(v.title)}</h2>
    <span class="count">${number(v.sections.reduce((n,d)=>n+d[2],0))} modules</span>${arrow}</a>`).join('');
}
function volume(v) {
  return '<a class="back" href="#volumes">← All volumes</a>'+pageHead('Volume '+roman[v.number],esc(v.title),esc(v.scope))+
    `<div class="locator">${src(v.root,v.root)}<span>${v.sections.length} divisions</span></div>`+
    (v.number===11?'<p class="related">Read the <a href="#statement">shtuka statement →</a></p>':v.number===15?'<p class="related">Explore the <a href="#tags">tag index →</a></p>':'')+
    v.sections.map(([id,title,n,files])=>`<div id="div-${id}" class="row division" tabindex="-1">
      <a class="num" href="#div-${id}">${id}</a>
      <div><h2>${esc(readable(title))}</h2>${files.map(f=>src(f,esc(f),'file')).join(' ')}</div>
      <span class="count">${number(n)} module${n===1?'':'s'}</span></div>`).join('');
}
function tagIndex(){
  return pageHead('Source concordance','Tag index','The 29 main tags pair a specification in Challenge.lean with its solution. The other 16 tags retain their original source locations.')+
    '<div class="jump">'+['Main results','Shtukas','Adelic models','Weights'].map((s,j)=>`<a href="#group-${'GSAW'[j]}">${s}</a>`).join('')+'</div>'+
    Object.entries({G:'Main results',S:'Shtukas',A:'Adelic models',W:'Weights'}).map(([letter,title])=>`
      <section id="group-${letter}" tabindex="-1" class="taggroup"><h2>${title}</h2>
      ${Object.entries(tags).filter(([id])=>id.startsWith(letter)).map(([id,t])=>`
        <a class="row tagrow" href="#${id}"><span class="num">${id}</span><div><h3>${esc(t.title)}</h3>
        <code>${esc(t.name||t.links[0])}</code></div>${arrow}</a>`).join('')}</section>`).join('');
}
function targetLinks(id) {
  const t=tags[id], isMain=id.startsWith('G');
  return '<div class="source-list">'+t.links.map((s,i)=>src(s,'<b>'+(isMain?['Specification','Solution'][i]:'Source '+pad(i+1))+'</b><code>'+esc(s)+'</code>','row')).join('')+'</div>';
}
function tag(id){
  const t=tags[id];
  const links=(label,arr)=>arr.length?'<div class="backlinks"><span>'+label+'</span>'+arr.map(k=>`<a href="#${k}">${k} · ${esc(tags[k].title)}</a>`).join('')+'</div>':'';
  return '<a class="back" href="#tags">← Tag index</a>'+pageHead('Tag '+id,esc(t.title),esc(t.name||'This tag is reserved. Only the original source references are listed.'))+
    targetLinks(id)+links(id==='G020'?'Alias of':'Conjuncts',t.refs)+links('Referenced by',Object.keys(tags).filter(k=>tags[k].refs.includes(id)))+
    (id.startsWith('S')?'<p class="related"><a href="#G026">Read the G026 guide →</a></p>':'');
}
function route() {
  if(modal.open)modal.close();
  const hash=location.hash.slice(1)||'home';
  const id=/^[gasw]\d{3}$/i.test(hash)?hash.toUpperCase():hash;
  if(id==='main' && main.querySelector('h1')){main.focus();return}
  let view='home',title='Shtukas over ℤ',body,focus='';
  const v=volumes.find(v=>'vol-'+v.number===id||v.sections.some(([n])=>'div-'+n===id));
  if(id==='home'||id==='main')body=home();
  else if(notes.has(id)){
    const c=notes.get(id).chapter;body=reader(c);title=c.title;
    if(id!==c.id)focus=id;
  } else if(id==='volumes'){view='volumes';title='Volumes';body=contents()}
  else if(v){view='volumes';title=v.title;body=volume(v);if(id.startsWith('div-'))focus=id}
  else if(id==='tags'||/^group-[GSAW]$/.test(id)){
    view='tags';title='Tag index';body=tagIndex();if(id!=='tags')focus=id;
  } else if(Object.hasOwn(tags,id)){view='tags';title=id+' · '+tags[id].title;body=tag(id)}
  else {title='Page not found';body=pageHead('The GLₙ Handbook',title,'This address is not in the reading guide.')+'<a href="#home">Return to the guide →</a>'}
  document.title=title+' · The GLₙ Handbook';
  document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  main.innerHTML=body;
  if($('canvas'))drawKnot($('canvas'));
  const target=document.getElementById(focus)||main;
  target.focus({preventScroll:true});
  if(focus)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
const norm = s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[_./-]/g,' ').trim();
function search(){
  const q=norm(input.value), words=q.split(/\s+/);
  const list=q?directory.map(rec=>{
    const [id,title,all]=[norm(rec.id),norm(rec.title),norm([rec.id,rec.title,rec.info,rec.keywords].join(' '))];
    return [rec,id===q||id==='div '+q?5:title===q?4:id.startsWith(q)||title.startsWith(q)?3:title.includes(q)?2:words.every(w=>all.includes(w))?1:0];
  }).filter(([,score])=>score).sort((a,b)=>b[1]-a[1]).map(([rec])=>rec):chapters.map(c=>directory.find(x=>x.id===c.id));
  $('.search-info').textContent=q?(list.length?list.length+' result'+(list.length===1?'':'s'):'No matches. Try G026, Frobenius or a volume title.'):'Reading path';
  $('#hits').innerHTML=list.map(r=>`<a href="#${r.id}"><span>${esc(r.title)}</span><small>${esc(r.info)}</small></a>`).join('');
  $('#hits').scrollTop=0;
}
function openSearch(){input.value='';search();modal.showModal();input.focus()}
$('#open-search').onclick=openSearch;
$('#close-search').onclick=()=>modal.close();
input.addEventListener('input',search);
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('a'))modal.close()});
document.addEventListener('keydown',e=>{
  if(!modal.open && (e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))){e.preventDefault();openSearch();return}
  if(!modal.open)return;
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
