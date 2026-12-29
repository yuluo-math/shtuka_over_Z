'use strict';
// The chapter title and disclosure button are separate controls. The first
// takes readers to the book, the second shows its divisions in the margin.
function contentsTree(){
  const child=(href,key,title)=>`<li><a href="#${href}"><span>${esc(key)}</span>${esc(title)}</a></li>`;
  const branch=(key,href,prefix,title,items,open=false)=>`<li class="rail-branch">
    <div class="rail-title"><a href="#${href}">${prefix?`<span>${prefix}</span>`:''}${esc(title)}</a>
    <button type="button" aria-label="Subsections of ${esc(title)}" aria-controls="rail-${key}" aria-expanded="${open}">${resultChevron}</button></div>
    <ol id="rail-${key}" ${open?'':'hidden'}>${items}</ol></li>`;
  const results=Object.entries(resultGroups).map(([k,label])=>child('group-'+k,k,label)).join('');
  const books=volumes.map(v=>branch(v.number,'book-'+v.number,roman[v.number],v.title,
    monograph.volumes[v.number].map(ch=>branch('ch-'+ch.id,'ch-'+ch.id,ch.id.split('.')[1],ch.title,
      ch.sections.map(sid=>child('s-'+sid,sid.slice(sid.indexOf('.')+1),monograph.heads[sid].title)).join(''))).join(''))).join('');
  const guide=chapters.map((c,i)=>child(chapterId(c),pad(i+1),c.title)).join('')+child('shtuka-files','↳','Shtukas directory');
  const links=[['progress','Editorial progress'],['ch-0.1','Appendix'],['full-text','Search the full text'],['find-notes','Search individual notes'],['notes','Mathematical notes'],['challenge','Challenge statements'],['concordance','Challenge concordance']];
  return `<ol class="rail-list">${branch('results','main-results','','Main Results',results,true)}</ol>
    <a class="rail-label" href="#volumes">Volumes</a><ol class="rail-list">${books}</ol>
    <div class="rail-label">Guide &amp; indexes</div>
    <ol class="rail-list">${branch('guide','statement','','Shtukas over ℤ',guide)}
    ${links.map(([id,title])=>`<li class="rail-title"><a href="#${id}">${title}</a></li>`).join('')}</ol>`;
}
function installContents(){
  if(!document.createElement)return ()=>{};
  const rail=$('#book-rail'),index=$('#rail-index'),local=$('#rail-context');
  const button=$('#panel-toggle'),close=$('#close-panel'),shade=$('#panel-shade');
  const globalTab=$('#global-tab'),localTab=$('#local-tab');
  const narrow=window.matchMedia('(max-width: 960px)');
  let desktop=true,drawer=false,localMode=false,tracked=[],lastActive=null;
  index.innerHTML=contentsTree();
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
    btn.setAttribute('aria-expanded',String(on));
    document.getElementById(btn.getAttribute('aria-controls')).hidden=!on;
  }
  function showLocal(on){
    localMode=on&&!localTab.hidden;
    index.hidden=localMode;local.hidden=!localMode;
    globalTab.setAttribute('aria-pressed',String(!localMode));
    localTab.setAttribute('aria-pressed',String(localMode));
    reveal();
  }
  localTab.onclick=()=>showLocal(true);
  globalTab.onclick=()=>showLocal(false);
  rail.addEventListener('click',e=>{
    const btn=e.target.closest('.rail-title button');
    if(btn)expand(btn,btn.getAttribute('aria-expanded')!=='true');
    const a=e.target.closest('a[href^="#"]');
    if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
      dismiss(false);
      const adjacent=a.nextElementSibling;
      if(adjacent?.matches('button'))expand(adjacent,true);
      if(a.closest('#rail-context')){
        const section=document.getElementById('note-'+a.hash.slice(1));
        if(section){
          e.preventDefault();
          section.setAttribute('tabindex','-1');section.focus({preventScroll:true});
          section.scrollIntoView({block:'start'});
        }
      }
    }
  });
  function reveal(){
    if(rail.hidden)return;
    const scope=localMode?local:index;
    const link=scope.querySelector('[aria-current]');
    if(!link)return;
    const box=scope.getBoundingClientRect(),item=link.getBoundingClientRect();
    if(item.top<box.top||item.bottom>box.bottom)scope.scrollTop+=item.top-box.top-80;
  }
  function active(key,intoView=false){
    if(lastActive===key&&!intoView)return;
    lastActive=key;
    for(const a of index.querySelectorAll('[aria-current]'))a.removeAttribute('aria-current');
    for(const li of index.querySelectorAll('.in-branch'))li.classList.remove('in-branch');
    if(!key)return;
    const link=Array.from(index.querySelectorAll('a')).find(a=>a.hash==='#'+key);
    if(link){
      link.setAttribute('aria-current','location');
      let branch=link.closest('.rail-branch');
      while(branch){
        branch.classList.add('in-branch');
        if(intoView)expand(branch.querySelector('button'),true);
        branch=branch.parentElement.closest('.rail-branch');
      }
    }
    if(intoView)reveal();
  }
  let queued=false;
  function follow(){
    queued=false;
    if(!tracked.length)return;
    const margin=$('.mast').offsetHeight+92;
    let key=tracked[0].id;
    for(const section of tracked){
      if(section.getBoundingClientRect().top>margin)break;
      key=section.id;
    }
    active(key);
    const current=key==='volumes'||key.startsWith('book-')?'volumes':'tags';
    for(const a of document.querySelectorAll('[data-nav]')){
      if(a.dataset.nav===current)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll',()=>{
    if(!queued&&tracked.length){queued=true;requestAnimationFrame(follow)}
  },{passive:true});
  panel();
  return function update(id,home){
    dismiss(false);
    const aside=main.querySelector('.reading>aside');
    local.replaceChildren();
    if(aside)local.append(aside);
    localTab.hidden=!aside;
    showLocal(!!aside);
    tracked=home?Array.from(main.querySelectorAll('#main-results,.result-group,#volumes,.book')):[];
    const crumb=main.querySelector('.breadcrumbs a[href^="#div-"]')||main.querySelector('.breadcrumbs a[href^="#book-"]');
    let key=id;
    if(home){
      if(Object.hasOwn(tags,id))key='group-'+id[0];
      else if(!/^(group-|book-|volumes$)/.test(id))key='main-results';
    }else if(main.querySelector('[data-section]')){
      const sid=main.querySelector('[data-section]').dataset.section;
      key=sid.startsWith('0.')?'ch-0.1':'s-'+sid;
    }else if(id.startsWith('ch-'))key=id;
    else if(crumb&&!id.startsWith('div-'))key=crumb.hash.slice(1);
    else if(id.startsWith('vol-'))key='book-'+id.slice(4);
    else if(notes.has(id))key=chapterId(notes.get(id).chapter);
    else if(id.startsWith('c-'))key='concordance';
    else if(id.startsWith('imports-'))key='shtuka-files';
    else if(main.querySelector('.breadcrumbs a[href="#challenge"]'))key='challenge';
    active(key,true);
    reveal();
  };
}
