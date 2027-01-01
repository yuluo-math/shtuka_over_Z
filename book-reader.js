'use strict';
// The printed numbers describe this arrangement. X…N… and E…L… always
// address the pinned source, independently of chapter or subsection order.
const Book=(()=>{
  const {heads,volumes:plan,legacy,counts}=monograph;
  const byChapter=new Map(Object.values(plan).flat().map(c=>[c.id,c]));
  const sids=Object.keys(heads);
  const cids=[...byChapter.keys()].filter(c=>c[0]!=='0').concat('0.1');
  const vOf=sid=>Number(sid.split('.')[0]);
  const cOf=sid=>sid.split('.').slice(0,2).join('.');
  const short=sid=>sid.slice(sid.indexOf('.')+1);
  const vTitle=v=>v?'Volume '+roman[v]:'Appendix';
  const heading=sid=>(vOf(sid)?'§'+short(sid):'Appendix')+' · '+heads[sid].title;
  const readVolume=v=>dataFile('book/'+v+'.pack');
  const where=i=>dataFile('book/where.pack').then(rows=>rows[i]);
  // Section numbering and permanent links use the same permutation. The
  // technical source index continues to follow the original file.
  const bookOrder=(section,m)=>section.order?.[m.i]??readingOrder(m);
  const loc=(sid,k=1)=>'s-'+sid+(k>1?'-'+k:'');
  const xExamples=new Map(Object.entries(edition.exampleNotes||{}).map(([x,u])=>[u,x]));
  const canon=id=>xExamples.get(id)||canonical(id);
  const isTagKey=id=>/^X\d{6}N\d{5}$|^E\d{6}L\d{6}$/.test(id);
  const sectionLinks=new Map();
  const chapterLink=c=>entryRef('ch-'+c.id,(vOf(c.id)?'Chapter '+short(c.id)+' · ':'')+c.title);
  const vlink=v=>v?entryRef('vol-'+v,vTitle(v)+' · '+volumes[v-1].title):entryRef('challenge','Challenge');
  const trail=(sid,inside=false)=>crumb([entryRef('volumes','Contents'),vlink(vOf(sid)),chapterLink(byChapter.get(cOf(sid))),...(inside?[entryRef(loc(sid),heading(sid))]:[])]);
  let openProofs=false;
  try{openProofs=localStorage.getItem('handbook:proofs')==='open'}catch{}
  const toolbar=()=>`<div class="proof-switch" role="group" aria-label="Proofs throughout the book"><button type="button" data-proofs="open">Expand all proofs</button><span>·</span><button type="button" data-proofs="close">Collapse all proofs</button></div>`;
  function switchProofs(expand){
    openProofs=expand;
    if(expand)for(const el of main.querySelectorAll('details.result[open] .full-reading'))el.open=true;
    try{localStorage.setItem('handbook:proofs',expand?'open':'closed')}catch{}
    for(const box of main.querySelectorAll('details.book-proof'))box.open=expand;
  }
  function qualityMark(k,q,e,authored,kind){
    if(e.placeholder)return 'Specification · placeholder';
    if(kind==='axiom')return 'Axiom · assumed';
    if(kind==='opaque')return 'Opaque declaration';
    if(!authored)return 'Automatic draft · unreviewed';
    if(!q)return (e.shared?'Shared text':'Editorial draft')+' · unreviewed';
    if(q[1]&&(q[0]&1)&&((q[0]&2)||!['theorem','lemma','example'].includes(kind)))return 'Source comparison recorded';
    return 'Editorial draft · review in progress';
  }
  // The same bar is used in chapters, nested citations and compact previews.
  function entryBar(proof,tools,links,located=false){
    return `<div class="entry-bar">${proof}
      ${tools?`<div class="entry-tools">${tools}</div>`:''}
      ${links?`<div class="${located?'book-foot':'entry-meta'}">${links}</div>`:''}
    </div>`;
  }
  function proofPanel(content,title='Proof',draft=false){
    if(!content)return '';
    const short=title==='Construction and verification'?'Construction':title==='Submitted argument'?'Solution':title;
    return `<details class="book-proof" ${openProofs?'open':''}><summary${short!==title?' title="'+esc(title)+'"':''}>${esc(short)}${draft?' <small>Draft</small>':''}</summary><div class="argument">${content}</div></details>`;
  }
  function reviewMark(label,q){
    if(!q?.[1])return `<span class="book-status">${esc(label)}</span>`;
    return `<details class="book-review"><summary>${esc(label)}</summary><p>${esc(q[1])}</p><small>Internal comparison with the pinned source. No independent certification.</small></details>`;
  }
  function proofMarkup(e,auto,solution,q,authored){
    const type=e.kind||auto?.kind;
    const proof=e.proof||auto?.proof||'';
    const heading=e.placeholder?'Proof status':['Definition','Construction','Instance','Notation','Abbreviation','Structure','Class'].includes(type)?'Construction and verification':'Proof';
    let body=proof;
    if(e.placeholder&&!proof)body='<p>The specification leaves this assertion open.</p>';
    if(authored&&e.proof&&auto?.proof&&!e.placeholder&&!(q?.[0]&2)&&auto.proof!==e.proof&&!/status/i.test(auto.proofTitle||'')){
      body+=`<details class="connections step-reading"><summary>Compare the automatic draft <small>Unreviewed</small></summary>${auto.proof}</details>`;
    }
    return proofPanel(body,heading,!e.placeholder&&!(q?.[0]&2))+
      (solution?.mode==='solution'?proofPanel(`<p>See ${entryRef(solution.id,solution.title)} for the submitted solution.</p>${solution.proof}`,'Submitted argument',true):'');
  }
  function citationKeys(id,back){
    const names=new Set([id,canon(id),named(canon(id))]);
    return new Set([...names].flatMap(k=>back?[...(noteLinks.get(k)||[])]:edition.notes[k]?.[3]||[]).map(canon).filter(k=>!names.has(k)));
  }
  function linksBox(key,j,back){
    return `<details class="entry-links connections" data-book-links="${back?'in':'out'}" data-key="${key}" data-ordinal="${j}"><summary>${back?'Used by':'Dependencies'}</summary><div class="links-body"></div></details>`;
  }
  async function showLinks(box){
    if(!box.open||box.dataset.loaded)return;
    box.dataset.loaded='yes';
    const node=box.querySelector('.links-body'),key=box.dataset.key,back=box.dataset.bookLinks==='in';
    node.innerHTML='<p class="hint" role="status">Opening references…</p>';
    try{
      const i=+key.slice(1,7),j=+box.dataset.ordinal;
      const table=await Concordant.load(i);
      if(!table)throw Error('Reference data are unavailable.');
      const {refs,ins,external}=table(j);
      const note=(await noteData(i)).find(row=>canon(row.id)===key);
      const all=new Map();
      // Keep narrative entry points visible even for results cited thousands of times.
      if(back)for(const k of guideLinks.get(key)||[])all.set(k,{k,role:'Shtukas over ℤ',label:notes.get(k).title});
      if(back)for(const [k,row] of sectionLinks.get(key)||[])all.set(k,row);
      for(const k of citationKeys(note?.id||key,back))if(!all.has(k))all.set(k,{k,role:'Text'});
      if(!back)for(const [label,,,,id] of note?.sources||[])if(id&&isTagKey(canon(id)))all.set(canon(id),{k:canon(id),role:'Source',label});
      const items=back?ins.map(n=>({id:Concordant.address(n),n})):refs.values();
      for(const {id,n,source,token} of items){
        const k=canon(id);
        if(k!==key&&!all.has(k))all.set(k,{k,n,token,role:back?'Mention':source?'Argument':'Statement'});
      }
      const rows=[...all.values()],size=12;
      let stamp=0;
      const math=!back?Concordant.mathLinks(external):'';
      async function draw(page){
        const current=++stamp;
        const body=await Promise.all(rows.slice((page-1)*size,page*size).map(async r=>{
          if(r.role==='Topic'){
            return `<li><div class="reference-label"><a data-problem href="#${r.k}" aria-expanded="false">${esc(r.label)}</a> <small>Topic index</small></div></li>`;
          }
          if(r.role==='Survey'){
            return `<li><div class="reference-label survey-reference">${entryRef(r.k,r.label)} <small>${esc(r.k)} · Main Results</small></div></li>`;
          }
          const k=named(r.k),stamp=edition.notes[k];
          let label=stamp?.[1]||r.label;
          if(!label&&r.n)label=(await Concordant.label(r.n))[1];
          if(!label&&isTagKey(r.k)){
            const m=await moduleData(+r.k.slice(1,7));
            if(r.k[0]==='X')label=viewTitle(m,+r.k.slice(8)-1);
            else label='Example at line '+Number(r.k.slice(8));
          }
          label=label||tags[k]?.title||r.token||k;
          return `<li><div class="reference-label">${entryRef(k,label)} <small>${esc(k)} · ${r.role}</small></div></li>`;
        }));
        if(current!==stamp||!node.isConnected)return;
        node.innerHTML=`<p class="hint">${rows.length?units(rows.length,'reference')+'. ':'No local reference recorded. '}Links include editorial citations and written names. Inferred dependencies may be missing.</p>${body.length?'<ul class="entry-ref-list">'+body.join('')+'</ul>':''}${resultsPager(rows.length,page,size)}${math}${!back&&note?sourceRefs(note):''}`;
        bindPanels(node);
      }
      node.onclick=event=>{
        const b=event.target.closest('[data-page]');
        if(b&&b.closest('.links-body')===node)draw(+b.dataset.page).then(()=>box.querySelector('summary').scrollIntoView({block:'start'})).catch(failed);
      };
      await draw(1);
    }catch(error){failed(error)}
    function failed(err){
      delete box.dataset.loaded;
      node.textContent=err.message+' Close and reopen to retry.';
    }
  }
  function entry(parsed,entries,j,sid,step,numberInSection,pack,mode='chapter'){
    const m=parsed.model,raw=m.headers[j][3]||entryId(m.i,j+1);
    const here=entries.filter(e=>canon(e.id)===raw||canon(e.id).startsWith(raw+'F'));
    const note=here.find(e=>canon(e.id)===raw),q=pack.reviews[raw];
    const sourceKind=manifest.kinds[m.headers[j][1]];
    const kind=sourceKind==='example'&&note?.kind==='Definition'?'def':sourceKind;
    const completeDefinition=note&&(q?.[0]&1)&&!['theorem','lemma','example'].includes(kind);
    const auto=(!note||(!completeDefinition&&!(q?.[0]&2)&&!note.placeholder))?parsed.get(j):null;
    const e=note||auto;
    const authored=!!note||!!e.shared;
    const answer=m.i===2911?m.parallel?.[j+1]:null;
    const label=qualityMark(raw,q,e,authored,kind);
    const tag=e.id,level=mode==='page'?'h1':mode==='inline'?'h3':'h4';
    const position=(vOf(sid)?short(sid):'A')+'.'+numberInSection;
    const key=mode==='inline'?'':` id="note-${tag}" tabindex="-1"`;
    const pairing=parsed.pairs?.(j)||'';
    const printedTag=Object.hasOwn(tags,tag)?tag:raw[0]==='E'?raw:tag;
    const showSource=textPanel(m,e.start,e.end,false,'Lean code');
    const sectionLabel='§ '+(vOf(sid)?short(sid):'A');
    const sectionName=esc(heads[sid].title);
    const mention=kind==='axiom'?'<p>This assertion is assumed without proof.</p>':'';
    const conditions=raw==='X047635N00006';
    const extras=here.filter(a=>a!==note);
    const supplements=conditions?'<ol class="axioms">'+extras.map(a=>`<li class="entry-supplement"><div class="condition">${a.body.replace('<p>',`<p><strong>${entryRef(a.id,a.title)}.</strong> `)}</div></li>`).join('')+'</ol>':extras.map(a=>`<section class="entry-supplement"><h5>${entryRef(a.id,a.title)}</h5><div class="note-body">${a.body}</div>${entryBar(proofPanel(a.proof,'Verification',true),textPanel(m,a.start,a.end,false,'Lean code'),directLink(a.id,'Permalink'))}</section>`).join('');
    return `<section class="mathematical-note book-entry"${key} data-address="${raw}">
      <${level} class="book-byline"><strong class="entry-kind">${esc(e.kind)} ${position}</strong>
        <a class="tag-id" href="#${printedTag}" data-direct title="Permanent link to ${printedTag}">[${printedTag}]</a>
        <strong class="entry-title">${esc(e.title)}</strong></${level}>
      ${reviewMark(label,q)}
      <div class="note-body">${mention}${e.body}</div>${sharedNotice(e.shared)}
      ${conditions?supplements:''}
      ${entryBar(proofMarkup(e,auto,answer,q,authored),
        showSource+linksBox(raw,j,false)+linksBox(raw,j,true)+pairing,
        `${directLink(raw,'Permalink')}
          <a class="entry-location" href="#${loc(sid,step)}" title="${sectionLabel} · ${sectionName} · ${step}">${sectionLabel}<span> · ${sectionName}</span> · ${step}</a>
          ${pin(m,e.start,e.end,'<span class="source-label">Lean source · </span>'+e.start+(e.end>e.start?'–'+e.end:''))}`,true)}
      ${conditions?'':supplements}</section>`;
  }
  async function address(id){
    await inventory();
    const key=canon(id);
    if(!isTagKey(key))return null;
    const i=Number(key.slice(1,7));
    if(i>manifest.last)return null;
    const [m,entries,[sid,first,offset]]=await Promise.all([moduleData(i),noteData(i),where(i)]);
    const [parsed,pack]=await Promise.all([readFile(m),readVolume(vOf(sid))]);
    const j=key[0]==='E'?parsed.model.headers.findIndex(row=>row[3]===key):Number(key.slice(8))-1;
    if(j<0||!parsed.model.headers[j])return null;
    const at=bookOrder(pack.sections[sid],parsed.model).indexOf(j);
    const steps=pack.sections[sid].steps;
    let step=first;
    while(steps[step]&&steps[step][2]<=offset+at)step++;
    return {parsed,entries,j,sid,step,n:offset+at+1,pack};
  }
  async function single(id,mode='page'){
    const info=await address(id);
    if(!info)return;
    const {parsed,entries,j,sid,step,n,pack}=info;
    const html=entry(parsed,entries,j,sid,step,n,pack,mode);
    if(mode==='inline')return `<article class="inline-reading">${html}</article>`;
    const model=parsed.model,seq=pack.sections[sid].steps;
    const surround=`<div class="reading single-reading" data-section="${sid}" data-start="${step}"><article>${toolbar()}${html}<p class="related">${entryRef(loc(sid,step),'Read the surrounding subsection →')}</p>${turn(sid,step,seq.length)}</article></div>`;
    return {title:id+' · '+viewTitle(model,j),body:trail(sid,true)+surround,view:'volumes',bind:()=>bindPanels()};
  }


  function turn(sid,step,total){
    const pos=sids.indexOf(sid),prev=sids[pos-1],next=sids[pos+1];
    const a=step>1?loc(sid,step-1):prev?loc(prev,heads[prev].steps):'';
    const b=step<total?loc(sid,step+1):next?loc(next):'';
    const link=(key,title,hint)=>key?`<a href="#${key}" title="${esc(hint)}">${title}</a>`:'<span></span>';
    return `<nav class="chapter-turn" aria-label="Reading order">${link(a,'← Previous',step>1?'Previous subsection':heads[prev]?.title)}${link(step>1?loc(sid):'ch-'+cOf(sid),'↑ Up',step>1?heads[sid].title:byChapter.get(cOf(sid)).title)}${link(b,'Next →',step<total?'Next subsection':heads[next]?.title)}</nav>`;
  }
  function contents(v,expand=false){
    return `<ol class="chapter-list">${plan[v].map(ch=>`<li>
      <div class="chapter-row"><a href="#ch-${ch.id}"><span>${pad(short(ch.id))}</span>${esc(ch.title)}</a>
      <button type="button" aria-expanded="${expand}" aria-controls="list-${ch.id}" aria-label="Sections of ${esc(ch.title)}" data-sections>${units(ch.sections.length,'section')} ${resultChevron}</button></div>
      <div class="chapter-outline" id="list-${ch.id}" ${expand?'':'hidden'}>
      <div class="chapter-aim"><p>${esc(ch.objective)}</p></div>
      <ol class="subdirs">${ch.sections.map(sid=>`<li><a href="#${loc(sid)}"><span>${short(sid)}</span>${esc(heads[sid].title)}</a></li>`).join('')}</ol></div>
    </li>`).join('')}</ol>`;
  }
  function sectionList(ids){
    return `<ol class="book-sections">${ids.map(sid=>{
      const head=heads[sid];
      return `<li><a href="#${loc(sid)}">${esc(heading(sid))}</a> <small>${units(head.count,'entry','entries')}</small>${head.objective?'<p>'+prose(head.objective)+'</p>':''}</li>`;
    }).join('')}</ol>`;
  }
  function chapter(cid){
    const ch=byChapter.get(cid);
    if(!ch)return;
    const v=vOf(cid),j=cids.indexOf(cid);
    const bar=`<nav class="chapter-turn" aria-label="Chapters">${j?entryRef('ch-'+cids[j-1],'← Previous'):'<span></span>'}${entryRef(v?'vol-'+v:'challenge','↑ Up')}${cids[j+1]?entryRef('ch-'+cids[j+1],'Next →'):'<span></span>'}</nav>`;
    return {title:ch.title,body:crumb([entryRef('volumes','Contents'),vlink(v)])+
      `<div class="reading"><article>${bar}${pageHead(v?vTitle(v)+' · Chapter '+short(cid):'Appendix',esc(ch.title),esc(ch.objective))}${cid==='11.4'?openingDefinition():''}${sectionList(ch.sections)}${bar}</article></div>`};
  }
  function sTitle(sid,step,k){
    const text=step[0].trim();
    return text?text.charAt(0).toUpperCase()+text.slice(1):heads[sid].title+' · '+k;
  }
  function sublist(sid,steps,current,side=false){
    const total=steps.length,perPage=36;
    const render=(a,b)=>steps.slice(a,b).map((step,j)=>{
      const n=a+j+1;
      return `<a href="#${loc(sid,n)}" data-step-link="${n}" ${n===current?'aria-current="location"':''}><span>${short(sid)}.${n}</span>${esc(sTitle(sid,step,n))}</a>`;
    }).join('');
    const from=Math.floor((current-1)/perPage)*perPage;
    return `<div class="subsection-menu" data-from="${from}">${total>perPage?'<input type="search" placeholder="Find a subsection…" aria-label="Find a subsection">':''}<div class="step-links">${render(from,from+perPage)}</div>${resultsPager(total,1+from/perPage,perPage)}</div>`;
  }
  async function mountSteps(node){
    const sid=node.dataset.steps;
    if(node.loaded)return node.loaded;
    node.innerHTML='<p role="status">Opening subsections…</p>';
    node.loaded=readVolume(vOf(sid)).then(pack=>{
      const {steps}=pack.sections[sid];
      const k=node.currentStep||0;
      node.innerHTML=sublist(sid,steps,k||1);
      const menu=node.querySelector('.subsection-menu');
      node.selectStep=attachMenu(menu,sid,steps,k);
      node.selectStep(k);
    }).catch(()=>{
      node.loaded=null;
      node.innerHTML='<p role="status">Could not load the list. Close and reopen to retry.</p>';
    });
    return node.loaded;
  }
  function attachMenu(box,sid,steps,k){
    if(!box)return;
    const search=box.querySelector('input'),perPage=36;
    const links=box.querySelector('.step-links');
    const items=steps.map((step,j)=>[j+1,sTitle(sid,step,j+1)]);
    function draw(page){
      const terms=norm(search?.value||'').split(/\s+/);
      const rows=search?.value?items.filter(([n,t])=>terms.every(s=>norm(n+' '+t).includes(s))):items;
      const from=perPage*(page-1);
      box.dataset.from=from;
      links.innerHTML=rows.slice(from,from+perPage).map(([n,t])=>`<a href="#${loc(sid,n)}" data-step-link="${n}" ${n===k?'aria-current="location"':''}><span>${short(sid)}.${n}</span>${esc(t)}</a>`).join('')||'<p>No matching subsection.</p>';
      box.querySelector('.pagination')?.remove();
      box.insertAdjacentHTML('beforeend',resultsPager(rows.length,page,perPage));
    }
    box.addEventListener('click',ev=>{
      const b=ev.target.closest('[data-page]');
      if(b){draw(+b.dataset.page);box.scrollIntoView({block:'nearest'})}
      const link=ev.target.closest('[data-step-link]');
      if(link&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey&&!ev.shiftKey){
        const reading=link.closest('.inset-reader')||main.querySelector('.book-reading');
        if(reading?.dataset.section===sid&&reading.goToStep){
          ev.preventDefault();
          reading.goToStep(+link.dataset.stepLink);
        }
      }
    });
    search?.addEventListener('input',()=>draw(1));
    return next=>{
      k=next;
      if(k&&!search?.value&&Math.floor((k-1)/perPage)!==Number(box.dataset.from)/perPage)draw(Math.ceil(k/perPage));
      for(const a of links.querySelectorAll('[aria-current]'))a.removeAttribute('aria-current');
      const target=links.querySelector('[data-step-link="'+k+'"]');
      if(!target)return;
      target.setAttribute('aria-current','location');
      const rail=box.closest('#rail-index');
      if(rail&&!box.closest('[hidden]')&&!rail.matches(':hover,:focus-within')){
        const item=target.getBoundingClientRect(),view=rail.getBoundingClientRect();
        if(item.top<view.top||item.bottom>view.bottom)rail.scrollTop+=item.top-view.top-64;
      }
    };
  }
  function sourceIndex(files){
    return `<details class="connections book-files"><summary>Lean source files <small>${number(files)}</small></summary>
      <p class="hint">Open a file for its original source, line numbers, imports and reverse imports.</p>
      <div class="book-file-content"></div></details>`;
  }
  async function fillFiles(container,sid,ids,div){
    const target=container.querySelector('.book-file-content');
    if(!container.open||container.dataset.started)return;
    container.dataset.started='yes';
    target.innerHTML='<p class="hint" role="status">Opening file index…</p>';
    try{
      const tables=div?[div]:Object.keys(legacy).filter(k=>legacy[k].includes(sid));
      const rows=new Map();
      for(const t of tables){
        const block=await dataFile('divisions/'+t+'.pack');
        for(const row of block.rows)rows.set(row[0],row);
      }
      if(sid==='0.1.1'){
        const m=await moduleData(2911);
        rows.set(m.i,[m.i,m.path,m.lines,m.headers.length,0]);
      }
      const files=ids?ids.map(i=>rows.get(i)):[...rows.values()];
      if(!files.length||!files.every(Boolean))throw Error('The file index is incomplete.');
      const normalized=files.map(([i,path])=>norm(path+' '+i+' '+(edition.titles[i]||'')));
      target.innerHTML=listQuery('Find a source file…');
      bindList(target,{rows:files.map((row,i)=>[row,normalized[i]]),html:([r])=>divRow(r),matches:([r,s],q)=>q.every(w=>s.includes(w)),size:25,noun:'source file'});
    }catch(e){delete container.dataset.started;target.textContent=e.message+' Close and reopen to retry.'}
  }
  function introductionText(head,guide){
    if(head.subheadings){
      return head.subheadings.map(([start,title],i,groups)=>{
        const end=groups[i+1]?.[0]??head.exposition.length;
        return '<h3>'+esc(title)+'</h3>'+paragraphs(head.exposition.slice(start,end));
      }).join('');
    }
    const body=head.exposition?paragraphs(head.exposition):guide?.body||'<p>'+prose(head.background||'')+'</p>';
    return '<h3>Background and notation</h3>'+body;
  }
  function intro(sid,steps,k){
    const head=heads[sid],guide=edition.divisions[head.division];
    const chapter=byChapter.get(cOf(sid));
    const requires=head.requires.filter(([s])=>heads[s].count>0);
    const principal=guide?.links?.at(-1);
    const goal=head.objective?prose(head.objective):principal?'Establish the result on '+entryRef(...principal)+'.':esc(chapter.objective);
    const dependency=requires.length?`<details class="section-prereqs"><summary>${units(requires.length,'related section')}</summary><ul>${requires.map(([id,n])=>`<li>${entryRef(loc(id),heading(id))} <small>${units(n,'source import')}</small></li>`).join('')}</ul></details>`:'';
    const links=head.landmarks||guide?.links||[];
    const landmarks=links.length?links:steps.length?[steps[0],steps[Math.floor(steps.length/2)],steps.at(-1)].filter((x,j,a)=>a.indexOf(x)===j).map(([title,key])=>[key,title]):[];
    const path=landmarks.length?`<div class="section-links"><h3>Results in this section</h3><ol>${landmarks.filter(([key,title])=>key&&title).map(([key,title])=>`<li>${entryRef(key,title)}</li>`).join('')}</ol></div>`:'';
    const first=steps.length?`<p class="start-reading">${entryRef(loc(sid),'Read from the beginning →')}</p>`:'';
    const text=`<div class="section-intro">${head.opening?paragraphs([head.opening]):''}<p><strong>Main objective.</strong> ${goal}</p>
      ${introductionText(head,guide)}${path}${dependency}
      ${head.remark?'<p class="book-remark"><em>Remark.</em> '+prose(head.remark)+'</p>':''}
      </div>`;
    return (k>1?`<details class="section-summary"><summary>Introduction and notation</summary>${text}${first}</details>`:text)+
      (steps.length>1?`<details class="section-summary"><summary>Subsections <small>${number(steps.length)}</small></summary>${sublist(sid,steps,k)}</details>`:'');
  }
  async function renderStep(pack,sid,k,inset=false){
    const step=pack.sections[sid].steps[k-1];
    const title=sTitle(sid,step,k);
    let pos=step[2];
    const tasks=step[3].map(([i,a,b])=>{
      const offset=pos;
      pos+=b-a;
      return (async()=>{
        const [parsed,entries]=await Promise.all([moduleData(i).then(readFile),noteData(i)]);
        const order=bookOrder(pack.sections[sid],parsed.model);
        if(b>order.length)throw Error('The source and section ranges differ. Reload this page.');
        return order.slice(a,b).map((j,t)=>entry(parsed,entries,j,sid,k,offset+t+1,pack,inset?'inline':'chapter')).join('');
      })();
    });
    const groups=await Promise.all(tasks);
    const lines=heads[sid].transitions?.[k]?.slice(1);
    const lead=lines?'<div class="step-intro">'+paragraphs(lines)+'</div>':'';
    return `<section class="book-step" ${inset?'':'id="sub-'+sid+'-'+k+'"'} data-step="${k}" tabindex="-1"><h2><span>${short(sid)}.${k}</span> ${esc(title)}${anchor(loc(sid,k),title)}</h2>${lead}${groups.join('')}</section>`;
  }
  function bindReading(sid,pack,k,host){
    const box=host||main.querySelector('.book-reading');
    if(!document.createElement||!box)return;
    const {steps,files}=pack.sections[sid];
    bindPanels(box);
    const tech=box.querySelector('.book-files');
    tech.addEventListener('toggle',()=>fillFiles(tech,sid,files));
    if(!steps.length)return;
    const menus=Array.from(box.querySelectorAll('.subsection-menu'),m=>attachMenu(m,sid,steps,k));
    let active=k,last=k;
    const start=box.querySelector('.section-turn'),end=box.querySelector('.last-turn');
    const container=box.querySelector('.chapter-text'),more=box.querySelector('.continue');
    function observeStep(){
      if(!box.isConnected)return;
      const top=$('.mast').offsetHeight+105;
      let n=+container.querySelector('.book-step').dataset.step;
      for(const el of container.querySelectorAll('.book-step')){
        if(el.getBoundingClientRect().top>top)break;
        n=+el.dataset.step;
      }
      if(n===active)return;
      active=n;
      menus.forEach(fn=>fn(n));
      const host=document.getElementById('steps-'+sid);
      if(host){host.currentStep=n;host.selectStep?.(n)}
      start.innerHTML=turn(sid,n,steps.length);
    }
    let queue=false;
    const scroll=()=>{
      if(!queue){
        queue=true;
        requestAnimationFrame(()=>{queue=false;observeStep()});
      }
    };
    if(!host)window.addEventListener('scroll',scroll,{passive:true});
    const obs=!host&&more&&'IntersectionObserver' in window?new IntersectionObserver(events=>{
      if(events.some(x=>x.isIntersecting))advance();
    },{rootMargin:'900px 0px'}):null;
    const pending=new Map();
    // Keep already read passages, disclosures and annotations live. A jump
    // across a large section need only fetch the requested subsection.
    function loadStep(n){
      const find=()=>container.querySelector(':scope > [data-step="'+n+'"]');
      const existing=find();
      if(existing)return Promise.resolve(existing);
      if(pending.has(n))return pending.get(n);
      const job=renderStep(pack,sid,n,!!host).then(markup=>{
        if(!box.isConnected)return;
        const next=Array.from(container.querySelectorAll('.book-step')).find(el=>+el.dataset.step>n);
        if(next)next.insertAdjacentHTML('beforebegin',markup);
        else container.insertAdjacentHTML('beforeend',markup);
        const target=find();
        bindPanels(target);
        box.querySelectorAll('.step-gap').forEach(gap=>gap.remove());
        let prev=0;
        for(const el of container.querySelectorAll('.book-step')){
          const pos=+el.dataset.step;
          if(pos>prev+1){
            const gap=document.createElement('button');
            gap.className='continue step-gap';gap.type='button';
            const first=prev+1;
            gap.textContent='Read §'+short(sid)+'.'+first+' · '+sTitle(sid,steps[first-1],first)+' ↓';
            gap.onclick=()=>box.goToStep(first);
            el.before(gap);
          }
          prev=pos;
        }
        last=prev;
        if(end)end.innerHTML=turn(sid,last,steps.length);
        if(last===steps.length){more?.remove();obs?.disconnect()}
        if(!host)scroll();
        return target;
      }).finally(()=>pending.delete(n));
      pending.set(n,job);
      return job;
    }
    let jump=0;
    box.goToStep=async n=>{
      const ticket=++jump;
      try{
        const el=await loadStep(n);
        if(!el||ticket!==jump||!box.isConnected)return;
        el.focus({preventScroll:true});
        el.scrollIntoView({block:'start'});
        if(host)menus.forEach(fn=>fn(n));
        else scroll();
      }catch{
        if(!box.isConnected||ticket!==jump)return;
        if(!host)location.hash=loc(sid,n);
        else{
          const retry=document.createElement('button');
          retry.type='button';
          retry.className='continue';
          retry.textContent='Unable to open subsection '+n+'. Retry';
          retry.onclick=()=>{retry.remove();box.goToStep(n)};
          container.before(retry);
        }
      }
    };
    async function advance(){
      if(last>=steps.length||!box.isConnected)return;
      obs?.unobserve(more);
      more.textContent='Opening next subsection…';
      try{
        await loadStep(last+1);
        if(more.isConnected){more.textContent='Continue reading ↓';obs?.observe(more)}
      }catch(err){more.textContent=err.message+' Try again ↓'}
    }
    if(more){more.onclick=advance;obs?.observe(more)}
    if(!host)cleanup=()=>{window.removeEventListener('scroll',scroll);obs?.disconnect()};
  }
  let cleanup;
  function detach(){cleanup?.();cleanup=null}
  async function section(sid,k=1,old='',inset=false){
    const head=heads[sid];
    if(!head||k<1||k>Math.max(1,head.steps))return;
    const v=vOf(sid),pack=await readVolume(v);
    const {steps,files}=pack.sections[sid];
    const text=steps.length?await renderStep(pack,sid,k,inset):
      '<details class="connections formalization"><summary>Formalization details</summary>'+
      files.map(i=>edition.moduleGuides[i]?`<div class="note-body">${edition.moduleGuides[i]}</div>`:'').join('')+
      '</details>';
    const turner=turn(sid,k,steps.length);
    const titleTag=inset?'h2':'h1';
    const body=(inset?'':trail(sid))+`<div class="${inset?'inset-reader':'reading book-reading'}" data-section="${sid}" data-start="${k}" ${old?'id="div-'+old+'"':''}>
      <article>
      ${inset?'':'<div class="section-turn">'+turner+'</div>'}
      <header class="section-title"><div class="eyebrow">${vTitle(v)} · ${v?'Section '+short(sid):'Specifications'}</div>
      <${titleTag}>${esc(head.title)}</${titleTag}><div class="book-tools">${head.count?'<span>'+units(head.count,'entry','entries')+'</span>':''}${toolbar()}</div></header>
      ${sid==='11.4.1'&&k===1?openingDefinition():''}
      ${intro(sid,steps,k)}
      <div class="chapter-text">${text}</div>
      ${steps.length>k?'<button class="continue" type="button">Continue reading ↓</button>':''}
      ${sourceIndex(head.files)}${inset?'':'<div class="last-turn">'+turner+'</div>'}
      </article></div>`;
    return {title:head.title,body,bind:host=>bindReading(sid,pack,k,host)};
  }
  async function oldSection(div){
    const ids=legacy[div];
    if(!ids)return;
    if(ids.length===1)return section(ids[0],1,div);
    const {v,row:[,raw,n]}=allDivisions.get(div);
    const title=readable(raw);
    return {title,body:crumb(ancestry(div))+`<div id="div-${div}" class="reading" data-section="${ids[0]}"><article>
      ${pageHead(vTitle(v.number),esc(title),'This material is now organized in '+units(ids.length,'section')+'.')}
      ${edition.divisions[div].body}${sectionList(ids)}${sourceIndex(n)}</article></div>`,bind(){
        if(!document.createElement)return;
        const tech=main.querySelector('.book-files');
        tech.addEventListener('toggle',()=>fillFiles(tech,null,null,div));
      }};
  }


  function progress(){
    const t=monograph.total;
    const fields=[['entries','Total'],['integrated','In text'],['notes','English notes'],['statements','Statements checked'],['proofTexts','Proofs checked'],['reviewed','Source checks'],['independent','Independent reviews'],['untouched','Automatic only'],['outstanding','To check']];
    const row=(title,stats)=>`<tr><th scope="row">${title}</th>${fields.map(([k])=>`<td>${number(stats[k])}${k==='proofTexts'?`<small> / ${number(stats.proofTargets)}</small>`:''}</td>`).join('')}</tr>`;
    const table=rows=>`<div class="coverage-table" role="region" tabindex="0" aria-label="Coverage figures"><table><thead><tr><th>Part</th>${fields.map(([,name])=>'<th scope="col">'+name+'</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
    const all=volumes.map(v=>row(entryRef('vol-'+v.number,roman[v.number]),counts[v.number])).join('')+row(entryRef('s-0.1.1','Appendix'),counts[0])+row('Total',t);
    const desc=`<div class="edition-notes"><p><strong>In text</strong> counts declarations assigned to exactly one subsection, including anonymous instances and examples. The appendix keeps specifications separate from their solutions.</p>
      <p><strong>English notes</strong> include first drafts and shared explanations of identical statements. <strong>Automatic only</strong> counts entries still awaiting an individual note. Unreviewed drafts may misstate hypotheses, notation or proof steps.</p>
      <p><strong>Statements checked</strong> counts comparisons of the current English statement with the pinned source. <strong>Proofs checked</strong> gives the number of theorem, lemma and example entries with a checked statement and proof, out of all such entries excluding placeholders and anonymous definitions of propositions. The edition also records ${number(t.proofs-t.proofTexts)} argument checks for other entries, including constructions.</p>
      <p><strong>Source checks</strong> counts internal, AI-assisted comparisons of statements and, where required, proofs. <strong>To check</strong> counts entries still awaiting this comparison. These checks do not compile the Lean development. <strong>Independent reviews</strong> counts separately documented mathematical reviews of the current wording.</p>
      <p>The specification contains ${number(t.placeholders)} placeholders. Each remains marked and paired with its submitted solution. The inventory counts ${units(t.axioms,'explicit axiom')} in these files. This count says nothing about axioms inherited from imported libraries.</p></div>`;
    const body=crumb([entryRef('volumes','Contents')])+pageHead('English edition','Editorial progress',units(t.entries,'indexed entry','indexed entries')+' in '+units(t.files,'source file')+' at revision '+monograph.revision.slice(0,8)+'.')+
      `<p>Of the ${number(t.entries)} entries, <strong>${number(t.notes)}</strong> have English notes and <strong>${number(t.untouched)}</strong> still show only automatic drafts. The statement and proof counts record AI-assisted source comparisons. Independent mathematical reviews are counted separately.</p>`+
      table(all)+desc+`<div class="coverage-by-volume">${[11,...volumes.filter(v=>v.number!==11).map(v=>v.number),0].map(v=>`<details class="connections" data-coverage="${v}"><summary>${v?vTitle(v)+' · '+esc(volumes[v-1].title):'Appendix'} <small>${number(counts[v].reviewed)} / ${number(counts[v].entries)} checked against source</small></summary><div></div></details>`).join('')}</div>`;
    return {title:'Editorial progress',body,bind(){
      for(const d of main.querySelectorAll('[data-coverage]'))d.addEventListener('toggle',async()=>{
        const content=d.querySelector('div');
        if(!d.open||content.querySelector('table'))return;
        try{
          const data=await dataFile('book/coverage.json');
          const ids=plan[d.dataset.coverage].flatMap(ch=>ch.sections);
          content.innerHTML=table(ids.map(id=>row(entryRef(loc(id),heading(id)),data.bySection[id])).join(''));
        }catch(e){content.textContent=e.message}
      });
    }};
  }
  function install(){
    main.addEventListener('click',ev=>{
      const btn=ev.target.closest('[data-proofs]');
      if(btn)switchProofs(btn.dataset.proofs==='open');
      const b=ev.target.closest('[data-sections]');
      if(b){
        const box=document.getElementById(b.getAttribute('aria-controls'));
        box.hidden=!box.hidden;
        b.setAttribute('aria-expanded',String(!box.hidden));
      }
    });
    main.addEventListener('toggle',ev=>{
      const box=ev.target;
      if(box.matches?.('[data-book-links]'))showLinks(box);
    },true);
  }
  function register(directory){
    const addReferences=(text,link,targets=[])=>{
      for(const [,,href] of text.matchAll(citePattern))if(href.startsWith('#'))targets.push(href.slice(1));
      for(const key of targets.map(canon).filter(isTagKey)){
        if(!sectionLinks.has(key))sectionLinks.set(key,new Map());
        sectionLinks.get(key).set(link.k,link);
      }
    };
    for(const [k,row] of Object.entries(survey)){
      const prose=surveyParagraphs(row).join(' ');
      addReferences(prose,{k,role:'Survey',label:row.title},row.links.map(([,tag])=>tag));
    }
    for(const {id,name,tag,source,idea} of problemById.values()){
      addReferences(idea||'',{k:id,role:'Topic',label:name},[tag,source].filter(k=>k?.startsWith('X')));
    }
    for(const c of byChapter.values())directory.push({id:'ch-'+c.id,title:c.title,info:vTitle(vOf(c.id))+' · Chapter '+short(c.id),keywords:c.objective});
    for(const [id,h] of Object.entries(heads)){
      const text=[h.opening,h.objective,h.background,...h.exposition||[],h.remark].join(' ');
      const links=h.landmarks||edition.divisions[h.division]?.links||[];
      const info=vTitle(vOf(id))+' · §'+short(id);
      const section={id:loc(id),title:h.title,info,keywords:plain(text)+' '+links.map(([,label])=>label).join(' ')};
      directory.push(section);
      addReferences(text,{k:loc(id),role:'Introduction',label:vTitle(vOf(id))+' · '+heading(id)},links.map(([key])=>key));
      for(const [number,[title,...lines]] of Object.entries(h.transitions||{})){
        const k=loc(id,+number),passage=lines.join(' '),label=info+'.'+number;
        if(+number===1)section.keywords+=' '+title+' '+plain(passage);
        else directory.push({id:k,title,info:label,keywords:plain(passage)});
        addReferences(passage,{k,role:'Subsection',label:label+' · '+title});
      }
    }
    directory.push({id:'progress',title:'Editorial progress',info:'English edition',keywords:'coverage statistics statements proofs status review source'});
  }
  return {proofsOpen:()=>openProofs,section,chapter,single,oldSection,toolbar,contents,mountSteps,register,install,detach,progress,entryBar,proofPanel,proofMarkup,linksBox,where,canon,loc,heading};
})();
