
function locationEntry(m,ln){
  let found=-1;
  for(let i=0;i<m.headers.length&&m.headers[i][0]<=ln;i++)found=i;
  return found>=0?entryKey(m,found):moduleId(m.i);
}
async function declarationPage(raw){
  await inventory();
  const full=canonical(raw.toUpperCase());
  const example=/^E(\d{6})L(\d{6})$/.exec(full);
  const match=example||/^X(\d{6})N(\d{5})(F\d+)?$/.exec(full);
  if(!match)return;
  const i=+match[1],mod=await moduleData(i);
  if(!mod||!example&&!mod.headers[+match[2]-1])return;
  const parsed=await readFile(mod),m=parsed.model,order=readingOrder(m);
  const j=example?m.headers.findIndex(row=>row[3]===full):+match[2]-1;
  if(j<0)return;
  const id=named(full),entries=await noteData(i),note=entries.find(row=>row.id===id||row.id===full);
  if(match[3]&&!note)return;
  const title=note?.title||viewTitle(m,j);
  const place=order.indexOf(j);
  const near=n=>n>=0&&n<order.length?inModule(m,order[n]):null;
  const items=[];
  for(let n=Math.max(0,Math.min(place-10,order.length-23));n<Math.min(order.length,Math.max(place+13,23));n++)items.push(near(n));
  const top=crumb([...ancestry(m.div,true),moduleRef(i,edition.titles[i]||moduleName(m))]);
  const links=Object.hasOwn(tags,id)?targetLinks(id)+relatedTags(id):'';
  const content=note?noteText(note,m,false,moreDetails(note,m,parsed))+noteRelated(id):
    renderedText(parsed.get(j),m)+readingInfo();
  const page=1+Math.floor(place/chapterLength);
  const body=top+`<div class="reading entry-page">${sideNav(m,named(full.replace(/F\d+$/,'')),items)}
    <article>${introMark(m)}${content}${links}
    <p class="related">${entryRef(displayPage(m,page),'Read this in the module →')}</p>
    ${pagerLinks(near(place-1),near(place+1))}</article></div>`;
  return {title:id+' · '+title,body,view:id.startsWith('G')?'tags':'volumes',bind(){
    bindPanels();
  }};
}
async function libraryView(id){
  const section=/^s-(\d+\.\d+\.\d+)(?:-(\d+))?$/.exec(id);
  if(section)return Book.section(section[1],+(section[2]||1));
  if(id.startsWith('ch-'))return Book.chapter(id.slice(3));
  if(id==='progress')return Book.progress();
  if(/^(?:[A-Z]\d{3}|E\d{6}L\d{6}|X\d{6}N\d{5}|U\d{6}EXAMPLE)$/.test(id)){
    const page=await Book.single(id);
    if(page)return page;
  }
  if(/^imports-\d+$/.test(id))return focusedModules(Number(id.slice(8)));
  if(/^c-\d{1,4}$/.test(id))return comparatorTarget(+id.slice(2));
  if(id.startsWith('U')&&Object.hasOwn(edition.notes,id))return supplemental(id);
  if(id.startsWith('div-')&&allDivisions.has(id.slice(4)))return Book.oldSection(id.slice(4));
  const moduleRoute=/^m-(\d{1,6})(?:-(\d{1,5}))?$/i.exec(id);
  if(moduleRoute)return modulePage(+moduleRoute[1],false,Number(moduleRoute[2]||1));
  const essay=/^read-(\d{1,6})(?:-(\d{1,5}))?$/i.exec(id);
  if(essay)return modulePage(+essay[1],true,Number(essay[2]||1));
  if(/^([A-Z]\d{3}|E\d{6}L\d{6}|X\d{6}N\d{5}(F\d+)?)$/i.test(id))return declarationPage(id);
  if(id==='concordance'&&typeof concordancePage==='function')return concordancePage();
  if(id==='shtuka-files'){await inventory();return shtukaFiles()}
  if(id==='challenge')return challengePage();
  if(id==='full-text')return FullText.page();
  if(id==='find-notes')return findNotesPage();
  if(id==='notes')return notesPage();
}
function notesPage(){
  const rows=[...moduleNotes.entries()].sort((a,b)=>a[0]-b[0]);
  const n=Object.keys(edition.notes).length,c=edition.coverage;
  const headline=units(n,'expository note')+' in '+units(rows.length,'module')+'. Each entry opens with an English statement or definition. Its proof or construction follows when the source supplies one. Expand the Lean text underneath to compare.';
  const total=edition.mentions?.entries;
  const scope=total&&c?`<details class="connections edition-coverage"><summary>Coverage of the English edition</summary>
    <p>The solution contains ${number(total-c.specification)} written declarations and examples. ${number(c.solution)} of them have individual notes, including ${number(c.proofs)} theorems and lemmas with arguments. The other ${number(total-c.specification-c.solution)} have automatic English renderings.</p>
    <p>The ${moduleRef(2911,'specification')} has ${number(c.specification)} entries of its own. Each has an English explanation and a matching solution. The note count above also includes separate explanations of selected fields and generated declarations. The ${entryRef('concordance','concordance')} identifies the corresponding solution headers.</p>
    <p>${number(c.pairedProofs)} of the ${number(c.placeholders)} entries with placeholders show the submitted argument directly beneath the specification. Of all specifications, ${number(c.writtenSpecs)} have their own notes and ${number(c.shared)} share a note across the two files because the written declarations match.</p>
    <p>Automatic readings follow formulas and proof steps in the written source. They can miss implicit assumptions, the meaning of notation or a tactic’s goal. Links follow written names and can be ambiguous. Mathematical review is ongoing.</p>
    </details>`:'';
  return {title:'English notes',view:'tags',body:crumb([entryRef('main-results','Main Results')])+pageHead('English edition','Mathematical notes',headline)+scope+
    `<p class="locator">${entryRef('find-notes','Search English text →')} ${entryRef('challenge','Challenge statements and solutions')} ${entryRef('shtuka-files','Shtukas directory')} ${entryRef('imports-47635','Files used in the shtuka statement')} ${entryRef('imports-51286','Files used in Theorem D')}</p>`+
    '<div id="note-list">'+listQuery('Filter by chapter, tag or topic…')+'</div>',bind(){
      const key=new Map(rows.map(([i,ids])=>[i,norm([i,edition.titles[i],...ids.flatMap(id=>[id,edition.notes[id][1]])].join(' '))]));
      bindList($('#note-list'),{rows,noun:'module',matches:([i],q)=>q.every(w=>key.get(i).includes(w)),
        html:([i,ids])=>`<a class="row module-row" href="#read-${i}"><div><small>Module ${moduleId(i).slice(2)}</small><h3>${esc(edition.titles[i]||edition.notes[ids[0]][1])}</h3>
          <code>${esc(ids[0])}${ids.length>1?' – '+esc(ids.at(-1)):''}</code></div><small>${units(ids.length,'entry','entries')}</small>${arrow}</a>`});
    }};
}
// Prefix lookups are done on the last source-name component. Equal keys never cross shards.
const normalizeName=s=>{
  const leaf=s.split('.').at(-1)||s;
  return leaf.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\s_\-'’«»]+/g,'')||leaf.toLowerCase();
};
const codepointCompare=(a,b)=>{
  if(a===b)return 0;
  const la=Array.from(a),lb=Array.from(b);
  for(let i=0;i<Math.min(la.length,lb.length);i++){
    const d=la[i].codePointAt(0)-lb[i].codePointAt(0);
    if(d)return d;
  }
  return la.length-lb.length;
};
async function nameResults(query,offset,limit,valid){
  const meta=await inventory(),q=normalizeName(query),cut=q+String.fromCodePoint(0x10ffff);
  const results=[];
  let skipped=0;
  for(const [part,[start,end]] of meta.index.entries()){
    if(codepointCompare(start,cut)>0||codepointCompare(end,q)<0)continue;
    const rows=await dataFile('names/'+part+'.pack');
    if(!valid())return [];
    for(const [k,matches] of rows){
      if(!k.startsWith(q))continue;
      for(const [name,codes] of matches){
        if(skipped+codes.length<=offset){skipped+=codes.length;continue}
        for(const code of codes){
          if(skipped++<offset)continue;
          const i=Math.floor(code/10000),id=named(entryId(i,code%10000));
          results.push({id,title:name,i});
          if(results.length===limit)return results;
        }
      }
    }
  }
  return results;
}
let searchEpoch=0,searchTimer,searchTab='Topics',searchPage=0,searchKeys;
function searchResultHTML(r){
  return `<a href="#${r.id}"><span>${esc(r.title)}</span><small>${esc(r.info)}</small></a>`;
}
function tabSelect(name){
  searchTab=name;
  const labels={Notes:'Search English statements and proofs…',Modules:'Search by module name or path…',Declarations:'Search by declaration name…',Topics:'Search by topic, name or tag…'};
  input.placeholder=labels[name];input.setAttribute('aria-label',labels[name].slice(0,-1));
  document.querySelectorAll('[data-search]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.search===name)));
  search();
}
async function extendedSearch(query,stamp){
  const panel=$('#hits'),info=$('.search-info');
  const size=30,from=searchPage*size,valid=()=>stamp===searchEpoch;
  if(!query){
    if(searchTab==='Notes'){
      info.textContent='Search titles, statements and proofs across the entire book';
      panel.innerHTML=searchResultHTML({id:'full-text',title:'Search the full text by volume',info:'Full search →'});
      return;
    }
    info.textContent=searchTab==='Modules'?'Enter a file name or path':'Enter a declaration name or prefix';
    panel.innerHTML='';
    return;
  }
  info.textContent='Searching '+searchTab.toLowerCase()+'…';
  panel.innerHTML='';
  try{
    let hits=[],more=false,count;
    if(searchTab==='Notes')return await FullText.quick(query,valid,from,size,panel,info);
    if(searchTab==='Modules'){
      const paths=await allPaths();
      if(!valid())return;
      const normalized=norm(query.replace(/\.lean$/i,'')),words=normalized.split(/\s+/);
      if(!searchKeys)searchKeys=paths.map(norm);
      const exact=[],last=[],all=[];
      const numeric=/^(?:m[- ])?\d+$/i.test(query)?Number(query.replace(/^m[- ]/i,'')):-1;
      for(let i=0;i<paths.length;i++){
        const value=searchKeys[i];
        if(value===normalized||i===numeric)exact.push(i);
        else if(value.endsWith(' '+normalized))last.push(i);
        else if(words.every(w=>value.includes(w)))all.push(i);
      }
      const ids=exact.concat(last,all);
      count=ids.length;
      more=count>from+size;
      hits=ids.slice(from,from+size).map(i=>({id:moduleId(i),title:paths[i]+'.lean',info:moduleId(i)}));
    }else{
      const rows=await nameResults(query,from,size+1,valid);
      if(!valid())return;
      if(rows.length){
        const paths=await allPaths();
        hits=rows.slice(0,size).map(({id,title,i})=>({id,title,info:paths[i]+' · '+id}));
      }
      more=rows.length>size;
    }
    if(!valid())return;
    info.textContent=hits.length?(searchTab==='Modules'?units(count,'module')+' · ':'Written names · ')+(from+1)+'–'+number(from+hits.length):'No matches';
    panel.innerHTML=hits.map(searchResultHTML).join('')+((more||from)?`<div class="pagination">${from?'<button type="button" data-move="-1">← Previous</button>':''}${more?'<button type="button" data-move="1">Next →</button>':''}</div>`:'');
    panel.scrollTop=0;
  }catch(e){if(valid())info.textContent='Search unavailable. '+e.message}
}
function queueSearch(nextPage=0){
  const stamp=++searchEpoch;
  clearTimeout(searchTimer);
  searchPage=nextPage;
  const query=input.value.trim();
  if(searchTab!=='Topics'){
    $('#hits').innerHTML='';
    $('.search-info').textContent='Searching…';
    searchTimer=setTimeout(()=>extendedSearch(query,stamp),query?170:0);
    return true;
  }
  return false;
}
function searchActions(q,list){
  if(!q)return '';
  const direct=/^(?:x\d{6}n\d{5}(?:f\d+)?|e\d{6}l\d{6})$/i.test(q)?q.toUpperCase():/^(m-)?\d{6}$/i.test(q)?moduleId(+q.slice(-6)):'';
  const jump=direct&&!list.some(item=>item.id===direct)?searchResultHTML({id:direct,title:'Open '+direct,info:'Source index'}):'';
  const button=`<button class="additional" type="button" data-switch="Declarations">Look up “${esc(q)}” in Lean declarations →</button>`;
  return jump+button+`<button class="additional" type="button" data-switch="Notes">Search for “${esc(q)}” in the English text →</button>`;
}

function focusLink(i){
  const f=edition.focus?.[i];
  if(!f)return '';
  return `<p class="related">${entryRef('imports-'+i,'Browse all '+number(f.rows.length)+' files used in '+(i===51286?'Theorem D':'the statement')+' →')}</p>`;
}
async function focusedModules(i){
  const f=edition.focus?.[i];
  if(!f)return;
  const paths=await allPaths();
  const tally=k=>f.rows.reduce((n,r)=>n+r[k],0);
  const n=tally(2),covered=tally(3),examples=tally(5),proofs=tally(4);
  const direct=f.rows.filter(r=>r[1]===1).length;
  const rows=f.rows.map(([j,d,total,notes,theorems,more])=>({
    j,d,total,notes,theorems,more,label:edition.titles[j]||fileName(paths[j]),
    key:norm([edition.titles[j],moduleId(j),paths[j],j].join(' '))
  }));
  const title=i===51286?'Files used in Theorem D':'Files used in the shtuka statement';
  const id=i===51286?'theorem-d':'statement';
  const desc=`This list starts with ${moduleRef(i,'the source module')} and its ${units(direct,'direct import')}. It includes every further import within the solution. The number of steps is the length of a shortest chain of file imports.${covered===n?' Each of the '+units(n,'declaration')+' has an individual English note.':''}${examples?' The files also contain '+units(examples,'example')+'.':''}`;
  const filters=`<select data-step aria-label="Distance from the source"><option value="all">All files</option><option value="1">Direct imports</option><option value="2">Further imports</option></select><select data-order aria-label="Order"><option value="near">Fewest steps</option><option value="title">By title</option><option value="size">Most declarations</option></select>`;
  return {title,body:crumb([entryRef('home','Contents'),entryRef(id,f.title)])+
    pageHead('Source files',title,units(rows.length,'file')+' · '+units(n,'declaration')+' · '+number(proofs)+' theorems and lemmas')+
    `<article class="overview"><p>${desc}</p><p class="hint">Imports describe which files are available. An individual proof can use just a few of their results. See “Names in this entry” under the proof for specific references.</p></article>
    <p class="related"><a href="#shtuka-files">Browse the complete Shtukas directory →</a></p>
    <section id="focus-list">${listQuery('Filter by module, folder or title…',filters)}</section>`,
    bind(){
      const step=$('[data-step]'),order=$('[data-order]');
      bindList($('#focus-list'),{rows,noun:'file',filters:[step,order],size:24,
        matches:(r,q)=>(!step.value||step.value==='all'||(step.value==='1'?r.d===1:r.d>1))&&q.every(w=>r.key.includes(w)),
        sort:(a,b)=>(order.value==='title'?a.label.localeCompare(b.label):order.value==='size'?b.total-a.total:a.d-b.d)||a.j-b.j,
        html:r=>`<a class="row module-row" href="#${moduleId(r.j)}"><div><small>${r.d===0?'Source module':r.d===1?'Direct import':units(r.d,'step')}</small>
          <h3>${esc(r.label)}</h3><code>${printed(paths[r.j])}.lean</code></div>
          <div class="right">${r.total?units(r.total,'declaration'):'Imports'}${r.more?'<small>'+units(r.more,'example')+'</small>':''}</div>${arrow}</a>`});
    }};
}

// Show the source folders independently of the two transitive import lists.
const folderState={query:'',open:new Set(['Statement','Main'])};
function shtukaDirectories(){
  return edition.shtukas.map(([dir,title,summary,to,label,files])=>({
    dir,title,summary,to,label,files:files.map(([i,path,total,covered,theorems,examples,names])=>{
      const name=edition.titles[i]||folderTitle(path);
      const base=norm([moduleId(i),i,path,readable(path),name].join(' '));
      const items=new Map(names.map((raw,j)=>{
        const id=entryId(i,j+1),key=named(id);
        return [key,[key,edition.notes[key]?.[1]||raw||'Entry '+(j+1),norm([id,key,raw,readable(raw),edition.notes[key]?.[1]].join(' '))]];
      }));
      for(const id of moduleNotes.get(i)||[]){
        if(!items.has(id))items.set(id,[id,edition.notes[id][1],norm([id,edition.notes[id][1]].join(' '))]);
      }
      const notes=[...items.values()];
      return {i,path,name,total,covered,theorems,examples,base,notes};
    })
  }));
}
function shtukaMatches(groups,value){
  const words=norm(value.replace(/\.lean$/i,'')).split(/\s+/).filter(Boolean);
  if(!words.length)return groups;
  return groups.map(g=>{
    const folder=norm([g.dir,g.title].join(' ')),files=[];
    for(const f of g.files){
      const left=words.filter(w=>!folder.includes(w)&&!f.base.includes(w));
      const found=left.length?f.notes.filter(n=>left.every(w=>n[2].includes(w))):[];
      if(!left.length||found.length)files.push({...f,found});
    }
    return {...g,files};
  }).filter(g=>g.files.length);
}
function shtukaFiles(){
  const groups=shtukaDirectories(),files=groups.flatMap(g=>g.files);
  const sum=k=>files.reduce((n,r)=>n+r[k],0);
  const n=sum('total'),covered=sum('covered'),examples=sum('examples');
  const title='Shtukas over ℤ';
  const headline=units(files.length,'source file')+' · '+units(n-examples,'declaration')+' · '+units(examples,'example');
  const nav=[entryRef('statement','The seven conditions'),entryRef('theorem-d','Theorem D'),entryRef('imports-51286','All imports of Theorem D'),entryRef('G026','G026')];
  const blurb='Every file opens with English statements and proofs, followed by the corresponding Lean source. '+(n===covered?'Every entry in this directory has an individual expository note.':number(covered)+' entries have individual expository notes. The rest use automatic English renderings.');
  return {title,body:crumb(ancestry('11.01',true))+pageHead('Source directory',title,headline)+
    `<article class="overview"><p>${blurb}</p><p class="hint">The folders below belong to the Shtukas directory. The import list for Theorem D also includes files from other directories.</p></article>
    <p class="locator">${nav.join(' ')}</p>
    <div id="shtuka-files"><div class="list-tools">
    <input type="search" autocomplete="off" aria-label="Search the Shtukas directory" placeholder="Filter by file, Lean name, tag or note title…" data-shtuka-search>
    <div class="toggles"><button type="button" data-unfold-all>Expand all</button><button type="button" data-fold-all>Collapse all</button></div></div>
    <div class="list-status" role="status"></div><div class="file-groups"></div></div>`,
    bind(){
      const box=$('#shtuka-files'),search=box.querySelector('[data-shtuka-search]');
      const info=box.querySelector('.list-status'),target=box.querySelector('.file-groups');
      search.value=folderState.query;
      const row=f=>`<li><div><a class="file-name" href="#${moduleId(f.i)}">${esc(f.name)}</a>
          <code>${printed(f.path)}.lean</code>
          ${f.found?.length?`<div class="hit-links">${f.found.slice(0,4).map(([id,title])=>entryRef(id,'Read entry · '+title)).join('')}${f.found.length>4?moduleRef(f.i,'Open the full file →'):''}</div>`:''}
          </div><small>${units(f.total,'entry','entries')}</small></li>`;
      function update(){
        const value=search.value.trim(),selected=shtukaMatches(groups,value);
        folderState.query=search.value;
        const count=selected.reduce((n,g)=>n+g.files.length,0);
        info.textContent=units(count,'file')+' in '+units(selected.length,'section');
        target.innerHTML=selected.map(g=>`<details class="book file-group" data-dir="${esc(g.dir)}" ${value||folderState.open.has(g.dir)?'open':''}>
          <summary><h2>${esc(g.title)}</h2><span>${units(g.files.length,'file')}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg></summary>
          <div class="group-intro">${esc(g.summary)} ${entryRef(g.to,g.label+' →')}</div>
          <ul>${g.files.map(row).join('')}</ul></details>`).join('')||'<p class="empty">No matching files. Clear the filter or try another title.</p>';
      }
      function toggleAll(open){
        for(const item of target.querySelectorAll('details'))item.open=open;
      }
      target.addEventListener('toggle',e=>{
        if(e.target.dataset.dir&&!search.value.trim()&&target.contains(e.target)){
          if(e.target.open)folderState.open.add(e.target.dataset.dir);
          else folderState.open.delete(e.target.dataset.dir);
        }
      },true);
      box.querySelector('[data-unfold-all]').onclick=()=>toggleAll(true);
      box.querySelector('[data-fold-all]').onclick=()=>toggleAll(false);
      search.addEventListener('input',update);
      update();
    }};
}
