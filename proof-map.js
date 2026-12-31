'use strict';
// One graph for each Challenge statement. The data contain only authored
// edges. Section order and shared references never imply a dependency.
const ProofMap=(()=>{
  const subjects={
    G001:'Local Langlands and periods',G002:'Eigenforms and covers',G003:'Ramanujan and Selberg',
    G004:'Standard and pair Riemann hypotheses',G005:'Base change and strong Artin',
    G006:'Purity and zeros',G007:'Maass forms and Artin representations',
    G008:'Cusps and irreducibility',G009:'Functorial lifts',G010:'Galois to automorphic',
    G011:'Zeros of lifts and Sato–Tate',G012:'Automorphic to Galois',G013:'Frobenius criteria',
    G014:'Weight–monodromy',G015:'Finite image and Artin type',G016:'Abelian varieties',
    G017:'Hasse–Weil and motives',G018:'Sections of hyperbolic curves',
    G019:'Curvature and algebraic solutions',G020:'Ramanujan',G021:'Zeros by weight',
    G022:'Automorphy of motives',G023:'Standard, pair and lifted functions',
    G024:'Maass forms and weight zero',G025:'Points and zeros',
    G026:'Shtukas over the integers',G027:'Fontaine’s period rings',
    G028:'Spherical Arthur parameters',G029:'Generic temperedness'
  };
  const names={concept:'Concept',step:'Proof step',claim:'Conclusion'};
  function route(id){
    if(ResultsMap.layerFor(id))return 'all';
    return id.startsWith('map-')&&Object.hasOwn(proofMaps,id.slice(4))?id.slice(4):null;
  }
  function pane(){
    const groups=Object.values(resultGroups).filter(g=>g[3][0][0]==='G');
    const picker=groups.map(([label,,,ids])=>`<optgroup label="${esc(label)}">${ids.map(id=>
      `<option value="${id}">${id} · ${esc(subjects[id])}</option>`).join('')}</optgroup>`).join('');
    return `<section id="proof-map" aria-labelledby="rm-title">
      ${ResultsMap.html()}
      <div class="pm-single" hidden>
        <div class="map-head"><a href="#proof-map">← All 29 Main Results</a>
          <select id="map-picker" aria-label="Choose a Main Result"><option value="all">Map of all 29 results</option>${picker}</select></div>
        <h2 id="map-title" class="visually-hidden">Individual proof map</h2>
        <div class="map-view"></div>
      </div></section>`;
  }

  // Arrange a small DAG in layers. Give long edges their own empty slots in
  // intervening rows, so that a path never crosses a theorem label.
  function layout(nodes){
    const rows=[],links=[],byId=new Map();
    function add(id,rank,node){
      const slot={id,rank,node,up:[],down:[]};
      (rows[rank]??=[]).push(slot);
      byId.set(id,slot);
      return slot;
    }
    for(const node of nodes){
      let rank=Math.max(0,...node.from.map(k=>byId.get(k).rank+1));
      while(rows[rank]?.length>=6)rank++;
      add(node.id,rank,node);
    }
    for(const node of nodes)for(const source of node.from){
      const start=byId.get(source),end=byId.get(node.id),chain=[start];
      for(let r=start.rank+1;r<end.rank;r++)chain.push(add('via-'+links.length+'-'+r,r,null));
      chain.push(end);
      for(let j=1;j<chain.length;j++){
        chain[j-1].down.push(chain[j]);
        chain[j].up.push(chain[j-1]);
      }
      links.push({source,target:node.id,context:start.node.kind==='concept',chain});
    }
    const positions=row=>row.forEach((slot,i)=>{slot.x=(i+.5)/row.length});
    rows.forEach(positions);
    function sweep(layers,side){
      for(const row of layers){
        for(const slot of row){
          const near=slot[side];
          slot.mean=near.length?near.reduce((n,p)=>n+p.x,0)/near.length:slot.x;
        }
        row.sort((a,b)=>a.mean-b.mean);
        positions(row);
      }
    }
    for(let i=0;i<4;i++){sweep(rows,'up');sweep([...rows].reverse(),'down')}
    return {rows,links};
  }

  function card(n){
    const type=n.kind==='claim'?(n.parts.length===1?'Part '+n.parts[0]:'Parts '+n.parts.join(', ')):names[n.kind];
    return `<button type="button" data-node="${n.id}" class="pm-node pm-${n.kind}" aria-pressed="false">
      <span class="pm-kind">${type}</span><span class="pm-label">${esc(n.label)}</span></button>`;
  }
  function diagram(graph){
    let width=0;
    const layers=graph.rows.map(row=>{
      const count=row.filter(s=>s.node).length;
      width=Math.max(width,count*127+(row.length-count)*13+row.length*9);
      return `<div class="pm-row">${row.map(s=>s.node?card(s.node):
        `<div aria-hidden="true" class="pm-via" data-via="${s.id}"></div>`).join('')}</div>`;
    });
    const paths=graph.links.map(e=>`<path class="${e.context?'pm-context':'pm-argument'}" data-source="${e.source}" data-target="${e.target}"/><polyline/>`);
    return `<div class="pm-scroll" tabindex="0" role="region" aria-label="Proof diagram. Read from top to bottom.">
      <div class="pm-canvas" style="min-width:${width}px">
        <svg aria-hidden="true" focusable="false" width="100%" height="100%">${paths.join('')}</svg>
        ${layers.join('')}
      </div></div>`;
  }
  function connect(canvas,graph){
    const slots=Array.from(canvas.querySelectorAll('[data-node],[data-via]'));
    const paths=canvas.querySelectorAll('svg path');
    function draw(){
      const origin=canvas.getBoundingClientRect();
      if(!origin.width)return;
      const rects=new Map(slots.map(el=>[el.dataset.node||el.dataset.via,el.getBoundingClientRect()]));
      const x=(slot,peer,side)=>{
        const rect=rects.get(slot.id),others=slot[side];
        const neighbors=[...others].sort((a,b)=>a.x-b.x);
        const delta=(neighbors.indexOf(peer)-(neighbors.length-1)/2)*Math.min(16,rect.width/(others.length+1));
        return rect.left-origin.left+rect.width/2+delta;
      };
      graph.links.forEach(({chain},i)=>{
        let d='';
        for(let j=1;j<chain.length;j++){
          const a=chain[j-1],b=chain[j],ax=x(a,b,'down'),bx=x(b,a,'up');
          const top=rects.get(a.id).bottom-origin.top,bottom=rects.get(b.id).top-origin.top-(b.node?3:0);
          const bend=(bottom-top)*.49;
          d+=`${j===1?'M':'L'}${ax} ${top} C${ax} ${top+bend} ${bx} ${bottom-bend} ${bx} ${bottom}`;
          if(b.node)paths[i].nextElementSibling.setAttribute('points',`${bx-3.5},${bottom-5} ${bx},${bottom} ${bx+3.5},${bottom-5}`);
        }
        paths[i].setAttribute('d',d);
      });
    }
    // A hidden pane may become visible after a route change. Recompute after
    // font loading, math typesetting and changes to the reader's text settings.
    if(typeof ResizeObserver==='function'){
      const watcher=new ResizeObserver(draw);
      watcher.observe(canvas);
      for(const slot of slots)watcher.observe(slot);
    }
    draw();
  }

  function refLabels(row){
    const labels=new Map(row.links.map(([,tag,label])=>[tag,label]));
    for(const line of surveyParagraphs(row)){
      for(const [,label,tag] of line.matchAll(/\[([^\]]+)\]\(#(X\d{6}N\d{5})\)/g))labels.set(tag,label);
    }
    return labels;
  }
  function explanation(node,item,labels,index){
    const refs=node.refs.map(id=>`<p>${entryRef(id,labels.get(id)||id)} <a data-direct class="tag-id" href="#${id}">[${id}]</a></p>`).join('');
    const parts=node.parts.map(i=>{
      const p=item.parts[i-1];
      return `<details data-clause="${i}"><summary>${i}. ${esc(p.title)}</summary>${paragraphs(p.statement)}</details>`;
    }).join('');
    const contextOnly=node.kind==='claim'&&node.from.every(id=>index.get(id).kind==='concept');
    return `<article class="pm-note">
      <p class="pm-text">${esc(node.text)}</p>
      ${contextOnly?'<p class="pm-context-only">The survey identifies the setting for this part but gives no separate derivation. Only context links are shown.</p>':''}
      ${parts?`<div class="pm-clauses">${parts}</div>`:''}
      ${refs?`<div class="pm-refs"><h5>Supporting entries</h5>${refs}</div>`:''}
    </article>`;
  }
  function mount(host,tag,standalone=false){
    const nodes=proofMaps[tag],item=survey[tag],graph=layout(nodes),labels=refLabels(item);
    const index=new Map(nodes.map(n=>[n.id,n]));
    const next=new Map(nodes.map(n=>[n.id,[]]));
    for(const {id,from} of nodes)for(const parent of from)next.get(parent).push(id);
    const start=nodes.find(n=>n.parts.includes(tag==='G026'?2:1));
    const graphTitle=standalone?`<h3 class="pm-title">${esc(item.title)} <a class="tag-id" data-direct href="#${tag}">[${tag}]</a></h3>`:'';
    const components=standalone?tags[tag].refs:[];
    host.innerHTML=`<section class="proof-graph" data-map-tag="${tag}" aria-label="Proof map for ${tag}" tabindex="-1">
      ${graphTitle}
      ${components.length?`<div class="pm-components">${tag==='G020'?'Same statement as':'Component maps'} ${components.map(id=>`<a href="#map-${id}">${id} · ${esc(subjects[id])}</a>`).join('')}</div>`:''}
      <div class="pm-tools">
        <div class="pm-modes" role="group" aria-label="Diagram view">
          <button type="button" data-mode="all">Whole map</button>
          <button type="button" data-mode="local">Step by step</button>
        </div>
        <div class="pm-key"><span class="pm-key-context">Concept or hypothesis</span><span class="pm-key-proof">Used in the argument</span><span class="pm-key-end">Theorem part</span></div>
        <a class="pm-address" href="#map-${tag}">${standalone?'Permalink':'Open larger map'} ↗</a>
      </div>
      <div class="pm-all">
        <div class="pm-hint">Select a node to trace its connections and read the supporting entries.</div>
        ${diagram(graph)}
        <div class="pm-inspector" aria-live="polite"></div>
      </div>
      <div class="pm-local" hidden></div>
      <div class="pm-note-bar">
        <span>Selected steps from the submission · Independent review pending</span>
        ${entryRef(tag,'Full statement and proof')}
      </div>
      ${standalone?`<div class="pm-reading">
        <details><summary>Setup</summary><article class="pm-note">${paragraphs(item.setup)}</article></details>
        <details><summary>Idea of the proof</summary><article class="pm-note">${paragraphs(item.idea)}</article></details>
      </div>`:''}
    </section>`;
    const root=host.firstElementChild,all=root.querySelector('.pm-all'),local=root.querySelector('.pm-local');
    const canvas=all.querySelector('.pm-canvas'),inspector=all.querySelector('.pm-inspector');
    const modes=root.querySelectorAll('.pm-modes button');
    const cards=canvas.querySelectorAll('[data-node]'),paths=canvas.querySelectorAll('svg path');
    let selected=null,mode;
    const textButton=k=>`<button type="button" class="pm-neighbor" data-node="${k}">${esc(index.get(k).label)}</button>`;
    function adjacent(n){
      const explain=(title,ids)=>ids.length?`<div><span>${title}</span>${ids.map(textButton).join('')}</div>`:'';
      return `<div class="pm-neighbors">${explain('Context',n.from.filter(k=>index.get(k).kind==='concept'))}
        ${explain('Argument',n.from.filter(k=>index.get(k).kind==='step'))}
        ${explain('Leads to',next.get(n.id))}</div>`;
    }
    function trace(){
      const node=index.get(selected);
      const related=new Set(),strong=new Set();
      function visit(k,up){
        if(related.has(k))return;
        related.add(k);
        for(const dest of up?index.get(k).from:next.get(k)){
          strong.add(up?dest+':'+k:k+':'+dest);
          visit(dest,up);
        }
      }
      if(node){
        visit(node.id,true);
        related.delete(node.id);
        visit(node.id,false);
      }
      for(const card of cards){
        const key=card.dataset.node;
        card.setAttribute('aria-pressed',String(key===selected));
        card.classList.toggle('pm-muted',!!node&&!related.has(key));
      }
      for(const path of paths){
        const lit=strong.has(path.dataset.source+':'+path.dataset.target);
        path.classList.toggle('pm-lit',lit);
        path.classList.toggle('pm-muted',!!node&&!lit);
      }
      inspector.innerHTML=node?`<div class="pm-note-heading"><h4>${esc(node.label)}</h4>
        <button type="button" data-clear>Clear selection ×</button></div>
        ${explanation(node,item,labels,index)}${adjacent(node)}`:'';
    }
    function byStep(){
      const n=index.get(selected);
      const row=ids=>`<div class="pm-near">${ids.map(k=>card(index.get(k))).join('')}</div>`;
      const current=nodes.indexOf(n);
      local.innerHTML=`<details class="pm-choose"><summary>Browse ${nodes.length} nodes</summary>${nodes.map(m=>textButton(m.id)).join('')}</details>
        <div class="pm-focus" tabindex="-1">
          ${n.from.length?row(n.from)+'<div class="pm-down" aria-hidden="true">↓</div>':''}
          <div class="pm-here pm-${n.kind}">
            <div class="pm-note-heading"><h4>${esc(n.label)}</h4><span>${names[n.kind]}</span></div>
            ${explanation(n,item,labels,index)}
          </div>
          ${next.get(n.id).length?'<div class="pm-down" aria-hidden="true">↓</div>'+row(next.get(n.id)):''}
        </div>
        <div class="pm-turn"><button type="button" data-node="${nodes[current-1]?.id||''}" ${current?'':'disabled'}>← Previous</button>
          <span>${current+1} of ${nodes.length}</span>
          <button type="button" data-node="${nodes[current+1]?.id||''}" ${current+1<nodes.length?'':'disabled'}>Next →</button></div>`;
    }
    function switchMode(to){
      mode=to;
      root.dataset.mode=mode;
      all.hidden=mode!=='all';
      local.hidden=!all.hidden;
      for(const b of modes)b.setAttribute('aria-pressed',String(to===b.dataset.mode));
      if(mode==='local'){
        selected??=start.id;
        byStep();
      }else trace();
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||b.closest('.proof-graph')!==root)return;
      if(b.dataset.mode){switchMode(b.dataset.mode);return}
      const key=b.dataset.node;
      if(!index.has(key)&&!b.hasAttribute('data-clear'))return;
      if(mode==='local'){
        selected=key;
        byStep();
        const center=local.querySelector('.pm-focus');
        center.focus({preventScroll:true});
        center.scrollIntoView({block:'start'});
      }else{
        const fromPanel=inspector.contains(b),old=selected;
        selected=key&&key!==selected?key:null;
        trace();
        if(fromPanel)Array.from(cards).find(c=>c.dataset.node===(selected||old))?.focus({preventScroll:true});
        if(selected)inspector.querySelector('.pm-text').scrollIntoView({block:'nearest'});
        else if(fromPanel)canvas.scrollIntoView({block:'nearest'});
      }
    });
    switchMode(window.matchMedia?.('(max-width: 700px)').matches?'local':'all');
    connect(canvas,graph);
    return root;
  }

  function show(tag,layer){
    const pane=document.getElementById('proof-map');
    const overall=tag==='all';
    pane.setAttribute('aria-labelledby',overall?'rm-title':'map-title');
    pane.querySelector('#results-map').hidden=!overall;
    pane.querySelector('.pm-single').hidden=overall;
    const picker=document.getElementById('map-picker');
    picker.value=tag;
    if(overall){
      if(layer)pane.querySelector('#results-map').showLayer(layer);
      return;
    }
    picker.onchange=()=>{location.hash=picker.value==='all'?'proof-map':'map-'+picker.value};
    const host=main.querySelector('.map-view');
    if(host.firstElementChild?.dataset.mapTag!==tag)mount(host,tag,true);
  }
  function inline(box,tag){
    const toggle=box.querySelector('[data-map-toggle]');
    const host=box.querySelector('.pm-inline');
    toggle.onclick=()=>{
      host.hidden=!host.hidden;
      toggle.setAttribute('aria-expanded',String(!host.hidden));
      if(!host.hidden&&!host.firstElementChild)mount(host,tag);
    };
  }
  return {route,pane,show,inline,layout,refLabels,explanation};
})();
