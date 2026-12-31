'use strict';
// Book titles navigate independently of the buttons that reveal their contents.
function contentsTree(){
  const child=(href,key,title)=>`<li><a href="#${href}">${key?`<span>${esc(key)}</span>`:''}${esc(title)}</a></li>`;
  const branch=(key,href,prefix,title,items,overview,open=false)=>`<li class="rail-branch">
    <div class="rail-title"><button type="button" class="rail-toggle" aria-controls="rail-${key}" aria-expanded="${open}">
    ${prefix?`<span class="rail-num">${prefix}</span>`:''}<span class="rail-name">${esc(title)}</span>${resultChevron}</button></div>
    <ol id="rail-${key}" ${open?'':'hidden'}>${overview?`<li class="rail-overview"><a href="#${href}">${overview}</a></li>`:''}${items}</ol></li>`;
  const bookRow=(href,prefix,title,items,label,key=href)=>`<li${items?' class="rail-branch"':''}>
    <div class="rail-title${href.startsWith('vol-')?' rail-volume':''}">
      <a href="#${href}"${href.startsWith('vol-')?` title="Volume ${prefix} overview"`:''}>${prefix?`<span class="rail-num">${prefix}</span>`:''}<span class="rail-name">${esc(title)}</span></a>
      ${items?`<button type="button" class="rail-toggle" aria-label="${esc(label)}" aria-controls="rail-${key}" aria-expanded="false">${resultChevron}</button>`:''}
    </div>
    ${items?`<ol id="rail-${key}" hidden>${items}</ol>`:''}</li>`;
  const section=sid=>{
    const h=monograph.heads[sid],n=sid.slice(sid.indexOf('.')+1);
    const steps=h.steps?`<li class="step-index" id="steps-${sid}" data-steps="${sid}"></li>`:'';
    return bookRow('s-'+sid,n,h.title,steps,'Subsections of '+h.title);
  };
  const results=Object.entries(resultGroups).map(([k,[label]],i)=>child('group-'+k,i<7?pad(i+1):k,label)).join('');
  const books=volumes.map(({number:n,title})=>{
    const items=monograph.volumes[n].map(ch=>bookRow('ch-'+ch.id,ch.id.split('.')[1],ch.title,
      ch.sections.map(section).join(''),'Sections of '+ch.title)).join('');
    return bookRow('vol-'+n,roman[n],title,items,'Chapters of Volume '+roman[n],n);
  }).join('');
  const guide=chapters.map((c,i)=>branch('guide-'+i,chapterId(c),pad(i+1),c.title,
    c.sections.map(s=>s.fields?branch('conditions',s.id,'',s.title,
      fields.map(([id,title],j)=>child(id,String(j+1),title)).join(''),'Definition'):child(s.id,'',s.title)).join(''),'Read from the beginning')).join('');
  const links=[['progress','Editorial progress'],['shtuka-files','Shtukas directory'],['full-text','Search the full text'],['find-notes','Search individual notes'],['notes','Mathematical notes'],['challenge','Challenge statements'],['concordance','Challenge concordance']];
  return `<ol class="rail-list"><li class="rail-title"><a href="#home">Home</a></li>
    ${branch('results','main-results','','Main Results',child('proof-map','','Mind map of all 29 results')+child('challenge-statements','','Statements of the Challenge')+child('topics','','Topics')+child('survey','','Survey and proof ideas')+results,'Overview',true)}
    ${branch('guide','','','Shtukas over ℤ',guide,'')}</ol>
    <a class="rail-label" href="#volumes">Volumes</a><ol class="rail-list">${books}
    ${bookRow('ch-0.1','','Appendix',section('0.1.1'),'Sections of the appendix','appendix')}</ol>
    <div class="rail-label">Indexes</div>
    <ol class="rail-list">${links.map(([id,title])=>`<li class="rail-title"><a href="#${id}">${title}</a></li>`).join('')}</ol>`;
}
function installContents(){
  if(!document.createElement)return ()=>{};
  const rail=$('#book-rail'),index=$('#rail-index');
  const button=$('#panel-toggle'),close=$('#close-panel'),shade=$('#panel-shade');
  const narrow=window.matchMedia('(max-width: 960px)');
  let desktop=true,drawer=false,tracked=[],lastActive=null,homeView=false,host,epoch=0;
  index.innerHTML=contentsTree();
  const links=new Map(Array.from(index.querySelectorAll('a[href]'),a=>[a.hash.slice(1),a]));

  function panel(){
    const open=narrow.matches?drawer:desktop;
    button.setAttribute('aria-expanded',String(open));
    rail.hidden=!open;
    shade.hidden=!drawer;
    document.body.classList.toggle('drawer-open',drawer);
    document.body.classList.toggle('wide-page',!open);
    for(const s of ['.mast','#main','.foot','.skip'])$(s).inert=drawer;
    if(drawer){rail.setAttribute('role','dialog');rail.setAttribute('aria-modal','true')}
    else {rail.setAttribute('role','navigation');rail.removeAttribute('aria-modal')}
  }
  function dismiss(restore=true){
    if(!drawer)return;
    drawer=false;panel();
    if(restore)button.focus({preventScroll:true});
  }
  button.onclick=()=>{
    if(narrow.matches)drawer=!drawer;else desktop=!desktop;
    panel();
    if(drawer)close.focus({preventScroll:true});
    reveal();
  };
  shade.onclick=close.onclick=()=>dismiss();
  narrow.addEventListener('change',()=>{drawer=false;panel();reveal()});
  rail.addEventListener('keydown',e=>{
    if(!drawer)return;
    if(e.key==='Escape'){e.preventDefault();dismiss();return}
    if(e.key!=='Tab')return;
    const items=Array.from(rail.querySelectorAll('button,a[href]')).filter(x=>x.getClientRects().length);
    const from=e.shiftKey?items[0]:items.at(-1),to=e.shiftKey?items.at(-1):items[0];
    if(document.activeElement===from){e.preventDefault();to.focus()}
  });
  function expand(btn,on){
    const list=document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded',String(on));
    list.hidden=!on;
    const steps=on&&list.querySelector(':scope > [data-steps]');
    if(steps)Book.mountSteps(steps);
  }
  $('#rail-collapse').onclick=()=>{
    for(const btn of index.querySelectorAll('.rail-toggle[aria-expanded="true"]'))expand(btn,false);
    index.scrollTop=0;
  };
  function go(el){
    dismiss(false);
    el.setAttribute('tabindex','-1');
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  }
  rail.addEventListener('click',e=>{
    const btn=e.target.closest('.rail-toggle');
    if(btn){expand(btn,btn.getAttribute('aria-expanded')!=='true');return}
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    dismiss(false);
    if(e.defaultPrevented)return;
    const key=a.hash.slice(1),reading=main.querySelector('.reading');
    let target;
    if(homeView&&InlineBook.fromRail(key)){
      e.preventDefault();
      active(key);
      return;
    }
    if(a.closest('[data-source-index]'))target=document.getElementById('note-'+key);
    else if(reading?.dataset.guide){
      target=key===reading.dataset.guide?reading:document.getElementById(key);
      if(target&&!reading.contains(target))target=null;
    }else if(reading?.matches('.book-reading')&&a.hash===location.hash&&key==='s-'+reading.dataset.section){
      const details=reading.querySelector('.section-intro')?.closest('details');
      if(details)details.open=true;
      target=reading;
    }
    if(target){e.preventDefault();go(target);active(key)}
  });
  function reveal(){
    if(rail.hidden)return;
    const link=index.querySelector('a[aria-current]:not(.rail-overview a)')||index.querySelector('a[aria-current]');
    if(!link||link.closest('[hidden]'))return;
    const box=index.getBoundingClientRect(),item=link.getBoundingClientRect();
    if(item.top<box.top||item.bottom>box.bottom)index.scrollTop+=item.top-box.top-95;
  }
  function active(key,intoView=false){
    if(key.startsWith('book-'))key='vol-'+key.slice(5);
    if(lastActive===key&&!intoView)return;
    lastActive=key;
    for(const a of index.querySelectorAll('a[aria-current]:not([data-step-link])'))a.removeAttribute('aria-current');
    for(const li of index.querySelectorAll('.in-branch'))li.classList.remove('in-branch');
    const link=links.get(key)||Array.from(index.querySelectorAll('[data-source-index] a')).find(a=>a.hash==='#'+key);
    if(!link)return;
    if(!host?.currentStep||key!=='s-'+host.dataset.steps)link.setAttribute('aria-current','location');
    let branch=link.closest('.rail-branch');
    while(branch){
      branch.classList.add('in-branch');
      if(intoView)expand(branch.querySelector('.rail-toggle'),true);
      branch=branch.parentElement.closest('.rail-branch');
    }
    if(intoView)reveal();
  }
  let queued=false;
  function follow(){
    queued=false;
    if(!tracked.length)return;
    const margin=$('.mast').offsetHeight+92;
    let key=tracked[0][0];
    for(const [id,section] of tracked){
      if(section.closest('[hidden]'))continue;
      if(section.getBoundingClientRect().top>margin)break;
      key=id;
    }
    if(homeView){
      const passage=document.elementFromPoint?.(main.getBoundingClientRect().left+main.offsetWidth/2,margin)?.closest('.passage');
      if(passage)key=passage.dataset.key.replace(/^(s-[\d.]+)-\d+$/,'$1');
    }
    active(key);
    if(!homeView)return;
    const current=key==='home'?'home':/^(volumes|book-|s-)/.test(key)?'volumes':'tags';
    for(const a of document.querySelectorAll('[data-nav]')){
      if(a.dataset.nav===current)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll',()=>{
    if(!queued&&tracked.length){queued=true;requestAnimationFrame(follow)}
  },{passive:true});
  panel();
  return async function update(id,home){
    const version=++epoch;
    dismiss(false);
    homeView=home;
    if(host){host.currentStep=0;host.selectStep?.(0);host=null}
    index.querySelector('[data-source-index]')?.closest('li.source-index')?.remove();
    const reading=main.querySelector('.reading');
    const aside=main.querySelector('aside[data-source-index]');
    aside?.remove();
    tracked=home?Array.from(main.querySelectorAll('#home,#main-results,#proof-map,#challenge-statements,#topics,#survey,.result-group,#volumes,.book'),el=>[el.id,el]):[];
    let key=id,sid=reading?.dataset.section,step=Number(reading?.dataset.start||0);
    if(aside){
      try{[sid,step]=await Book.where(+aside.dataset.sourceIndex)}catch{sid=null}
      if(version!==epoch)return;
      const row=document.createElement('li');
      row.className='source-index';
      row.append(aside);
      (document.getElementById('rail-s-'+sid)||index.querySelector('.rail-list')).prepend(row);
      tracked=Array.from(aside.querySelectorAll('li a'),a=>[a.hash.slice(1),document.getElementById('note-'+a.hash.slice(1))]).filter(([,el])=>el);
    }
    if(home){
      if(Object.hasOwn(tags,id))key='group-'+resultGroup(id);
      else if(!links.has(id)&&!id.startsWith('book-'))key=homePaneFor(id);
    }else if(sid){
      key='s-'+sid;
      host=document.getElementById('steps-'+sid);
      if(host){host.currentStep=aside?0:step;host.selectStep?.(host.currentStep)}
    }else if(reading?.dataset.guide){
      const guide=reading.dataset.guide;
      tracked=[[guide,reading],...Array.from(reading.querySelectorAll('article>section[id],.field[id]'),el=>[el.id,el])];
      if(!links.has(key))key=guide;
    }else if(id.startsWith('c-'))key='concordance';
    else if(id.startsWith('imports-'))key='shtuka-files';
    else if(!links.has(key)&&main.querySelector('.breadcrumbs a[href="#challenge"]'))key='challenge';
    active(key,true);
    if(host)await host.loaded;
    if(version===epoch)reveal();
  };
}
