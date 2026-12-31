'use strict';
// Keep the ordinary link for copy, a new tab, and the stand-alone reader.
// Each opening has its own DOM and its own subsection cursor.
const InlineBook=(()=>{
  let serial=0,selection=0;
  const panes=new WeakMap();
  const section=/^s-(\d+\.\d+\.\d+)(?:-(\d+))?$/;
  const guide=id=>id==='guide-G026'||(!Object.hasOwn(tags,id)&&notes.has(id));
  const direct=a=>a.closest('[data-direct],.section-anchor,.breadcrumbs,.chapter-turn');
  function reveal(target){
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  function show(a,box,on){
    a.setAttribute('aria-expanded',String(on));
    box.hidden=!on;
  }
  function create(a,key){
    const box=document.createElement('div');
    box.id='passage-'+(++serial);
    box.className='passage';
    box.dataset.key=key;
    box.setAttribute('role','region');
    box.setAttribute('aria-label',a.textContent.trim());
    box.innerHTML=`<div class="passage-bar">${directLink(key,'Permalink')}<button type="button">Close ×</button></div><div class="passage-body"></div>`;
    a.setAttribute('aria-controls',box.id);
    const pos=a.closest('p,.problem-meta,.book-foot,.pager,.chapter-aim,.home-links,.section-prereqs li,.section-links li,.reading-links li,.book-sections>li,.shtuka-contents,.guide-links,.backlinks');
    if(pos&&pos.closest('.passage')===a.closest('.passage')){
      if(pos.matches('li'))pos.append(box);
      else pos.after(box);
    }else a.after(box);
    box.querySelector('button').onclick=()=>{show(a,box,false);a.focus()};
    panes.set(a,box);
    return box;
  }
  async function mount(box,key){
    const body=box.querySelector('.passage-body');
    body.innerHTML='<p role="status" class="hint">Opening the text…</p>';
    try{
      const match=key.match(section);
      if(match){
        await inventory();
        const result=await Book.section(match[1],+(match[2]||1),'',true);
        if(!box.isConnected)return;
        if(!result)throw Error('Unknown section.');
        body.innerHTML=result.body;
        result.bind(body.firstElementChild);
      }else if(guide(key)){
        const item=notes.get(key==='guide-G026'?'G026':key);
        const page=document.createElement('template');
        page.innerHTML=reader(item.chapter);
        const readerBox=page.content.firstElementChild;
        readerBox.className='inset-guide';
        // A second copy of this guide can be open elsewhere on the page.
        for(const el of readerBox.querySelectorAll('[id]')){
          el.dataset.guideTarget=el.id;
          el.removeAttribute('id');
        }
        const title=readerBox.querySelector('h1'),heading=document.createElement('h2');
        heading.innerHTML=title.innerHTML;
        title.replaceWith(heading);
        body.replaceChildren(readerBox);
        bindPanels(body);
      }
    }catch(err){
      body.innerHTML=`<p role="alert">${esc(err.message)} <button type="button">Try again</button></p>`;
      body.querySelector('button').onclick=()=>{box.loaded=mount(box,key)};
    }
  }
  function open(a,force=false){
    const key=a.hash.slice(1);
    let box=panes.get(a);
    if(box){
      show(a,box,force||box.hidden);
    }else{
      box=create(a,key);
      show(a,box,true);
      box.loaded=mount(box,key);
    }
    return box;
  }
  function chapter(a,mode){
    const btn=a.nextElementSibling,panel=document.getElementById(btn.getAttribute('aria-controls'));
    const links=Array.from(panel.querySelectorAll('.subdirs>li>a'));
    const first=links.find(link=>monograph.heads[link.hash.slice(3)]?.steps)||links[0];
    const fold=mode==='toggle'&&!panel.hidden&&first&&panes.get(first)?.hidden===false;
    if(panel.hidden||fold)btn.click();
    if(!fold&&first&&mode!=='list')open(first,true);
    return panel;
  }
  function choose(a){
    const key=a.hash.slice(1);
    if(a.matches('.mast [data-nav="guide"]')&&main.querySelector('#home'))return fromRail(key);
    if(!a.closest('#main')||direct(a))return false;
    if(key.startsWith('ch-')&&!a.matches('.chapter-row>a')&&main.querySelector('#home'))return fromRail(key);
    if(a.matches('.chapter-row>a')){chapter(a,'toggle');return true}
    if(a.closest('.inset-guide')&&guide(key)){
      const local=a.closest('.inset-guide').querySelector('[data-guide-target="'+key+'"]');
      if(local){reveal(local);return true}
    }
    if(!a.closest('#main-results,#volumes,.book-sections,.edition,.chapter-list,.shtuka-contents,.home-intro,.passage,.problem-text,.reading-links,.opening-definition'))return false;
    if(a.matches('[data-step-link]'))return false;
    if(!section.test(key)&&!guide(key))return false;
    const reader=a.closest('.inset-reader');
    const m=key.match(section);
    if(reader&&m&&reader.dataset.section===m[1]){
      if(reader.goToStep)reader.goToStep(+(m[2]||1));else reveal(reader);
      return true;
    }
    const box=open(a);
    if(guide(key)&&!box.hidden){
      const target=box.querySelector('[data-guide-target="'+key+'"]');
      if(target)reveal(target);
    }
    return true;
  }
  function fromRail(key,step){
    const ticket=++selection;
    const part=key.match(section);
    if(guide(key)){
      const c=notes.get(key==='guide-G026'?'G026':key).chapter;
      const a=main.querySelector('.guide-links a[href="#'+chapterId(c)+'"]');
      if(!a)return false;
      const box=open(a,true);
      reveal(box.querySelector('[data-guide-target="'+key+'"]')||box);
      return true;
    }
    if(!part&&!key.startsWith('ch-'))return false;
    const cid=part?part[1].split('.').slice(0,2).join('.'):key.slice(3);
    if(cid==='0.1'){
      const appendix=main.querySelector('.edition a[href="#s-0.1.1"]');
      if(!appendix)return false;
      appendix.closest('details').open=true;
      const box=open(appendix,true);
      reveal(box);
      if(part?.[2])box.loaded.then(()=>{
        if(selection===ticket&&box.isConnected&&!box.hidden)box.querySelector('.inset-reader')?.goToStep?.(+part[2]);
      });
      return true;
    }
    const a=main.querySelector('.chapter-row>a[href="#ch-'+cid+'"]');
    if(!a)return false;
    // Crossing from a different home pane is a history step. Within the
    // volume catalogue keep the existing location and every open passage.
    if(main.querySelector('#volumes')?.hidden){
      history.pushState(null,'','#volumes');
      route();
    }
    const book=a.closest('details.book');
    if(book)book.open=true;
    const panel=chapter(a,part?'list':'open');
    if(!part){reveal(a);return true}
    const link=panel.querySelector('a[href="#s-'+part[1]+'"]');
    if(!link)return false;
    const box=open(link,true);
    reveal(link);
    if(part[2]||step){
      box.loaded.then(()=>{
        if(selection===ticket&&box.isConnected&&!box.hidden)box.querySelector('.inset-reader')?.goToStep?.(+(part[2]||1));
      });
    }
    return true;
  }
  return {choose,fromRail};
})();
