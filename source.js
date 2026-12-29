'use strict';
function pin(m,from=0,to=0,label='View on GitHub'){
  return src(m.path+'.lean'+(from?'#L'+from+(to>from?'-L'+to:''):''),label);
}
async function checkedText(m,bytes) {
  const checksum=await crypto.subtle.digest('SHA-256',bytes);
  if(btoa(String.fromCharCode(...new Uint8Array(checksum)))!==m.sha)throw Error('Checksum mismatch. The contents have been withheld.');
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
}
async function textOf(m) {
  return cachedItem('source:'+m.i,async()=>{
    const batch=edition.archive?.batch;
    if(batch){
      const slot=Math.floor(m.i/batch);
      const records=await dataFile('lean/'+slot+'.pack');
      return checkedText(m,new TextEncoder().encode(records[m.i%batch]));
    }
    if(edition.local?.includes(m.i)){
      const content=await dataFile('texts/'+m.i+'.pack');
      return checkedText(m,new TextEncoder().encode(content));
    }
    const path=m.path.split('/').map(encodeURIComponent).join('/');
    const res=await fetch('https://raw.githubusercontent.com/constantterm/gln/'+revision+'/'+path+'.lean',{credentials:'omit',referrerPolicy:'no-referrer'});
    if(!res.ok)throw Error('The pinned source is temporarily unavailable.');
    return checkedText(m,await res.arrayBuffer());
  });
}
function textPanel(m,from=1,to=m.lines,expanded=false,label='Lean source'){
  return `<details class="source-box" data-file="${m.i}" data-start="${from}" data-end="${to}" ${expanded?'open':''}>
    <summary>${label} <small>${from===to?'Line '+number(from):'Lines '+number(from)+'–'+number(to)}</small></summary>
    <div class="viewer" aria-live="polite"></div></details>`;
}
function renderCode(text,start,end,target=0){
  return `<pre class="lean" tabindex="0" aria-label="Lean source lines ${start} to ${end}"><code>${text.slice(start-1,end).map((s,j)=>`<span class="source-line${j+start===target?' marked':''}"><span class="lineno" aria-hidden="true">${j+start}</span>${esc(s)}</span>`).join('\n')}</code></pre>`;
}
async function initViewer(box){
  if(!box.open||box.dataset.rendering)return;
  const output=box.querySelector('.viewer');
  box.dataset.rendering='yes';
  const {file,start,end}=box.dataset;
  const a=+start,b=+end;
  output.innerHTML='<p class="hint" role="status">Checking the source against the pinned edition…</p>';
  try{
    const m=await moduleData(+file),text=await textOf(m);
    if(!output.isConnected)return;
    const lines=text.split(/\r?\n/);
    if(lines.at(-1)==='')lines.pop();
    let from=a,to=Math.min(b,lines.length);
    const draw=()=>{
      const excerpt=lines.slice(from-1,to).join('\n');
      output.innerHTML=`<div class="code-tools">
        ${pin(m,from,to,'GitHub')}<button type="button" data-copy>Copy Lean</button>
        ${from>1?'<button type="button" data-up>Earlier lines</button>':''}
        ${to<lines.length?'<button type="button" data-down>Later lines</button>':''}
        ${from!==a||to!==Math.min(b,lines.length)?'<button type="button" data-reset>Reset range</button>':''}
        </div>${renderCode(lines,from,to,a>1?a:0)}
        <div class="source-caption">${printed(m.path)}.lean · ${revision.slice(0,8)} · SHA-256 matched</div>`;
      output.querySelector('[data-copy]').onclick=async e=>{
        const btn=e.currentTarget;
        try{await navigator.clipboard.writeText(excerpt);btn.textContent='Copied'}
        catch{btn.textContent='Select the text to copy'}
      };
      const up=output.querySelector('[data-up]'),down=output.querySelector('[data-down]'),reset=output.querySelector('[data-reset]');
      if(up)up.onclick=()=>{from=Math.max(1,from-40);draw()};
      if(down)down.onclick=()=>{to=Math.min(lines.length,to+40);draw()};
      if(reset)reset.onclick=()=>{from=a;to=Math.min(b,lines.length);draw()};
    };
    draw();
  }catch(e){
    delete box.dataset.rendering;
    output.innerHTML=`<p class="hint" role="alert">${esc(e.message)} Close and reopen to retry, or follow the pinned GitHub link.</p>`;
  }
}
function bindPanels(){
  for(const el of document.querySelectorAll('details.source-box')){
    el.addEventListener('toggle',()=>initViewer(el));
    if(el.open)initViewer(el);
  }
  for(const box of document.querySelectorAll('[data-ref-filter]')){
    const filter=box.querySelector('input');
    const items=Array.from(box.querySelectorAll('li'));
    filter.oninput=()=>{
      const q=norm(filter.value);
      items.forEach(item=>{item.hidden=!norm(item.textContent).includes(q)});
      box.querySelector('[role="status"]').textContent=number(items.filter(x=>!x.hidden).length)+' of '+number(items.length);
    };
  }
}
function sourceRefs(entry) {
  const refs=entry.sources;
  if(!refs?.length)return '';
  return `<details class="connections source-refs"><summary>Source references <small>${number(refs.length)}</small></summary>
    <div ${refs.length>8?'data-ref-filter':''}>
    ${refs.length>8?'<div class="list-tools"><input type="search" aria-label="Filter references" placeholder="Filter references…"><small role="status"></small></div>':''}
    <ul class="links">${refs.map(([name,path,start,end,id])=>`<li><div>${id?entryRef(id,name):esc(name)}
      <small>${src(path+'#L'+start+(end>start?'-L'+end:''),printed(path)+' · '+start+(end>start?'–'+end:''))}</small></div></li>`).join('')}</ul></div></details>`;
}
function noteText(entry,m,chapter=false){
  const {id,title,name,kind,start,end,body,proof}=entry;
  const facts=['Theorem','Proposition','Lemma','Corollary'].includes(kind);
  const top=chapter?'h2':'h1';
  return `<section class="mathematical-note" id="note-${id}">
    <div class="eyebrow">${id.startsWith('G')?'Submitted theorem':esc(kind)} <i></i> ${entryRef(id,id)}</div>
    <${top}>${esc(title)}${chapter?anchor(id,title):''}</${top}>
    <div class="note-body">${body}</div>
    ${proof?`<div class="argument"><h3>${id.startsWith('G')?'Proof outline in the submitted solution':facts?'Proof':'Verification'}</h3>${proof}</div>`:''}
    ${references(id)}
    <div class="pair"><code>${printed(name)}</code>${pin(m,start,end,'L'+start+(end>start?'–'+end:''))}</div>
    ${sourceRefs(entry)}${textPanel(m,start,end)}
    ${id.startsWith('G')?`<p class="hint">This note follows the submitted Lean argument. The statement and its dependencies have not been independently certified here. ${entryRef('c-'+Number(id.slice(1)),'Compare the specification →')}</p>`:''}</section>`;
}
function noteRelated(id){
  const parent=canonical(id).replace(/F\d+$/,'');
  const kids=(moduleNotes.get(+parent.slice(1,7))||[]).filter(k=>k.startsWith(parent+'F'));
  if(!kids.length)return '';
  const entries=[named(parent),...kids].filter(key=>key!==id&&edition.notes[key]);
  return noteHighlights(entries.map(key=>[key,edition.notes[key][1]]),'In this declaration');
}
const entryKey=(m,j)=>named(entryId(m.i,j+1));
const writtenTitle=(m,j)=>m.headers[j][2]||'Unnamed instance at line '+m.headers[j][0];
function entryRow(m,j){
  const [ln,kind,name]=m.headers[j],id=entryKey(m,j);
  const note=edition.notes[id];
  return `<a href="#${id}" class="row declaration-row">
    <div><span class="type">${esc(manifest.kinds[kind])} ${note?' · '+esc(id):''}</span>
    ${note?`<h3>${esc(note[1])}</h3>`:''}<code>${printed(name||'Unnamed instance')}</code></div>
    <small>L${ln}</small>${arrow}</a>`;
}
function introMark(m){
  return m.i===2911?'<p class="notice">Challenge.lean is a specification file. Its placeholders are not proofs. Use the <a href="#concordance">concordance</a> to find the submitted results.</p>':'';
}
function moduleEdges(label,ids,key){
  if(!ids.length)return '';
  return `<details class="connections" data-edges="${key}"><summary>${label} <small>${units(ids.length,'module')}</small></summary>
    <div class="import-list"><p class="hint">Loading module names…</p></div></details>`;
}
function bindEdges(m){
  for(const box of document.querySelectorAll('[data-edges]')){
    box.addEventListener('toggle',async()=>{
      if(!box.open||box.dataset.loaded)return;
      box.dataset.loaded='true';
      const inner=box.querySelector('.import-list');
      try{
        const paths=await allPaths();
        const rows=m[box.dataset.edges].map(i=>[i,paths[i]]).sort((a,b)=>a[1].localeCompare(b[1]));
        inner.innerHTML=rows.length>20?listQuery('Filter modules…'):'<div class="list-status" hidden></div><div class="list-results"></div>';
        bindList(inner,{rows,noun:'module',matches:([,path],q)=>q.every(w=>norm(path).includes(w)),html:([i,path])=>`<a class="edge" href="#${moduleId(i)}">${printed(path)}.lean</a>`});
      }catch(e){delete box.dataset.loaded;inner.textContent=e.message}
    });
  }
}
function sideNav(m,j,items,reading=false){
  return `<aside><a class="back" href="#${reading?moduleId(m.i):m.div?'div-'+m.div:'concordance'}">← ${reading?'Module overview':m.div?'Division '+m.div:'Concordance'}</a>
    <div class="eyebrow">${reading?'In this chapter':'In this module'}</div>
    <ol>${items.map(([id,title])=>`<li><a href="#${id}" ${j===id?'aria-current="page"':''}>${esc(title)}</a></li>`).join('')}</ol>
    ${items.length<m.headers.length?`<a class="all-entries" href="#${moduleId(m.i)}">All ${number(m.headers.length)} headers →</a>`:''}</aside>`;
}
function relationText(m){
  if(!m.users.length&&!m.imports.length)return '';
  return `<section class="edge-panel"><h2>File dependencies</h2><p class="hint">Direct imports within this edition. Proof citations are listed with the English notes.</p>
    ${moduleEdges('Imports',m.imports,'imports')}${moduleEdges('Imported by',m.users,'users')}</section>`;
}
async function modulePage(i,continuous){
  const m=await moduleData(i);
  if(!m)return;
  const entries=await noteData(i);
  const title=edition.titles[i]||moduleName(m),links=ancestry(m.div,true);
  const head=`<div class="pagehead"><div class="eyebrow">${m.i===2911?'Specification':'Module '+moduleId(i).slice(2)}</div>
    <h1>${esc(title)}</h1><div class="statistics">${lineMeta([units(m.headers.length,'header'),units(m.lines,'line'),m.div?'Import depth '+m.depth:''])}</div></div>
    <div class="locator">${pin(m,0,0,printed(m.path+'.lean'))}${entries.length?entryRef('read-'+i,'Read '+units(entries.length,'English note')+' →'):''}</div>${introMark(m)}`;
  if(continuous&&entries.length){
    const body=crumb([...links,moduleRef(i,title)])+
      `<div class="reading continuous">${sideNav(m,'',entries.map(e=>[e.id,e.title]),true)}<article>
      <div class="eyebrow">English notes <i></i> ${moduleRef(i,'Module '+moduleId(i).slice(2))}</div><h1>${esc(title)}</h1>
      <div class="locator">${pin(m,0,0,printed(m.path+'.lean'))}<span>${units(entries.length,'entry','entries')}</span></div>
      ${introMark(m)}${entries.map(entry=>noteText(entry,m,true)).join('')}
      <p class="related">${moduleRef(i,'View all declarations and imports →')}</p></article></div>`;
    return {title,body,bind:bindPanels};
  }
  const kinds=[...new Set(m.headers.map(([,k])=>k))].sort((a,b)=>a-b);
  const body=crumb(links)+`<div class="module-page">${head}
    ${m.headers.length?`<section id="declarations"><h2>Declarations</h2>
      ${m.headers.length>12?listQuery('Filter by name, title or tag…',kinds.length>1?`<select data-kind aria-label="Declaration kind"><option value="">All kinds</option>${kinds.map(k=>`<option value="${k}">${esc(manifest.kinds[k])}</option>`).join('')}</select>`:''):'<div class="list-status" hidden></div><div class="list-results">'+m.headers.map((_,j)=>entryRow(m,j)).join('')+'</div>'}</section>`:
      '<p class="hint">No declaration headers are recorded in this file. Its Lean text and imports are available below.</p>'}
    ${textPanel(m,1,m.lines,!m.headers.length&&m.lines<500,'Complete Lean file')}
    ${relationText(m)}</div>`;
  return {title,body,bind(){
    if(m.headers.length>12){
      const kind=$('[data-kind]');
      const rows=m.headers.map(([line,k,name],j)=>[j,k,norm([name||'unnamed instance',entryKey(m,j),entryId(i,j+1),edition.notes[entryKey(m,j)]?.[1],line].join(' '))]);
      bindList($('#declarations'),{rows,filters:kind?[kind]:[],noun:'header',matches:([,k,txt],q)=>(!kind||!kind.value||k===+kind.value)&&q.every(w=>txt.includes(w)),html:([j])=>entryRow(m,j)});
    }
    bindEdges(m);bindPanels();
  }};
}
