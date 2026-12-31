'use strict';
// The large-scale map distinguishes the survey's organization from the
// proof terms in Results/Main.lean and from common intermediate results.
const ResultsMap=(()=>{
  const wings=[['transfer','spectrum','zeros','curves'],['periods','geometry','G']];
  const themes={
    transfer:'Reciprocity',spectrum:'Spectrum',zeros:'Zeros and primes',
    curves:'Curves and connections',periods:'Periods and weights',
    geometry:'Cohomology',G:'Shtukas and Frobenius'
  };
  const labels={
    G001:'Local Langlands',G002:'Eigenforms and covers',G003:'Ramanujan and Selberg',
    G004:'Standard and pair zeros',G005:'Base change and Artin',
    G006:'Purity and zeros',G007:'Maass forms and Artin',
    G008:'Cuspidality',G009:'Functorial lifts',G010:'Galois to automorphic',
    G011:'Lifts and Sato–Tate',G012:'Automorphic to Galois',
    G013:'Frobenius criteria',G014:'Weight–monodromy',G015:'Finite image',
    G016:'Abelian varieties',G017:'Hasse–Weil and motives',G018:'The section conjecture',
    G019:'Grothendieck–Katz',G020:'Ramanujan',G021:'Zeros by weight',
    G022:'Automorphy of motives',G023:'Grand Riemann hypothesis',
    G024:'Maass forms and weight zero',G025:'Points and zeros',
    G026:'Shtukas over the integers',G027:'Period rings',
    G028:'Spherical Arthur parameters',G029:'Generic temperedness'
  };
  // The proof of G013 projects the last conjunct of G006. All other
  // inter-result uses are the alias and conjunctions in catalog.tags.
  const outputs=['G020','G013','G021','G022','G023','G024'];
  const inputs=id=>id==='G013'?['G006']:tags[id].refs;
  const uses=id=>outputs.filter(k=>inputs(k).includes(id));
  const kind=id=>id==='G013'?'One clause':id==='G020'?'Restatement':'Conjunction';
  const reuse='G013 uses the arithmeticity and duality comparison in the last clause of G006. The assertion about zeros plays no role in this step.';
  // Each row describes a particular common input. The remaining references
  // below are derived from the proof steps, never from general reading lists.
  const bridges=[
    ['X128636N00002','Transport to a number field',['G003','G004'],
      'One branch transports bounds on Satake parameters to the given field. The other compares completed products and their poles.'],
    ['X129004N00007','Zeros of isobaric sums',['G004','G011'],
      'The zero lines for isobaric sums and their tensor products also apply to the family that realizes a holomorphic lift.'],
    ['X129024N00002','Pure geometric representations',['G006','G010'],
      'Both proofs take the same pure representation clause. It identifies the automorphic family by inverse Frobenius and compares its local factors.'],
    ['X129191N00013','Monodromy in extensions',['G010','G012'],
      'Passing to the graded representation can lower the ranks of powers of monodromy. Equality for every power detects agreement after Frobenius semisimplification.'],
    ['X128696N00002','A smooth projective modification',['G014','G017','G022'],
      'Smooth proper cohomology is a Galois-stable summand of smooth projective cohomology. One restricts monodromy isomorphisms to the summand, or computes its Frobenius traces with a projector.'],
    ['X058507N00001','Places, scaling and counting',['G016','G026'],
      'The same system of places supports the flag construction and the positivity argument used in the two-adic realization by abelian varieties.'],
    ['X041281N00002','Passage to a Levi subgroup',['G028','G029'],
      'An embedding of Cartan matrices lets one descend spherical Arthur parameters in one argument and a ramified Hecke estimate in the other.']
  ];
  function sharedSteps(){
    const refs=new Map();
    for(const [id,nodes] of Object.entries(proofMaps)){
      for(const n of nodes)if(n.kind==='step')for(const ref of n.refs){
        if(!refs.has(ref))refs.set(ref,new Set());
        refs.get(ref).add(id);
      }
    }
    return [...refs].filter(([,ids])=>ids.size>1).map(([ref,ids])=>{
      const title=Array.from(ids,id=>survey[id].links.find(row=>row[1]===ref)?.[2]).find(Boolean)
        ||({'X129495N00010':'From Galois representations to automorphy','X129495N00017':'Cohomology and Hasse–Weil functions'})[ref]||ref;
      return [ref,title,[...ids]];
    });
  }
  function node(id,short=false){
    return `<button type="button" class="rm-result" data-result="${id}" aria-pressed="false" aria-label="${id} · ${esc(labels[id])}" title="${esc(labels[id])}"><span class="rm-id">${id}</span>${short?'':'<span>'+esc(labels[id])+'</span>'}</button>`;
  }
  function topics(){
    return `<div class="rm-tree" role="group" aria-label="All 29 Main Results by subject">
      <svg aria-hidden="true" width="100%" height="100%"></svg>
      <div class="rm-center">Main <br>Results</div>
      ${wings.map(wing=>`<div class="rm-wing">${wing.map(key=>`<div class="rm-branch" data-theme="${key}">
        <button type="button" class="rm-subject" aria-expanded="true" aria-controls="rm-${key}">${themes[key]}</button>
        <div class="rm-leaves" id="rm-${key}">${resultGroups[key][3].map(id=>node(id)).join('')}</div>
      </div>`).join('')}</div>`).join('')}
    </div>`;
  }
  function statements(){
    const sources=[...new Set(outputs.flatMap(inputs))];
    return `<div class="rm-flow">
      <svg width="100%" height="100%" aria-hidden="true">${outputs.flatMap(out=>inputs(out).map(id=>
        `<g ${out==='G013'?'data-clause-from':'data-input'}="${id}" data-output="${out}"><path/><polyline/></g>`)).join('')}</svg>
      <div class="rm-sources">${sources.map(id=>node(id)).join('')}</div>
      <div class="rm-destinations">${outputs.map(id=>`<div class="rm-out"><span>${kind(id)}</span>${node(id)}
        <div class="rm-from">From ${inputs(id).join(' + ')}</div></div>`).join('')}</div>
    </div>
    <p class="rm-caption">The dashed arrow denotes the use of a single clause. See ${src('Results/Main.lean#L201','line 201')} and ${src('Results/Main.lean#L288-L292','lines 288–292')} of the submission.</p>`;
  }
  function shared(){
    const steps=sharedSteps();
    const row=([ref,title,ids,text])=>`<div class="rm-cross" ${text?'data-bridge':'data-source-tag'}="${ref}">
      <div class="rm-common"><p>${entryRef(ref,title)}</p>${text?`<div>${esc(text)}</div>`:''}</div>
      <span aria-hidden="true">→</span><div class="rm-to">${ids.map(id=>node(id,!text)).join('')}</div>
    </div>`;
    return `${bridges.map(row).join('')}
      <details class="rm-step-index"><summary>All ${steps.length} entries cited in the proof steps of multiple maps</summary>
      ${steps.map(row).join('')}</details>`;
  }
  const addresses={topics:'proof-map',statements:'proof-uses',shared:'proof-shared'};
  function layerFor(id){
    return Object.keys(addresses).find(key=>addresses[key]===id);
  }
  const layers={
    topics:['All 29 results','Branches group results by subject. Select a result to read it or a subject to fold its branch.',topics],
    statements:['Direct uses','Arrows show where one Main Result occurs in the proof of another. Select a result to trace its uses.',statements],
    shared:['Shared arguments','Each row links an intermediate result to the arguments that use it. Open its title to read the source entry here.',shared]
  };
  function html(){
    return `<section id="results-map" aria-labelledby="rm-title">
      <div class="rm-bar">
        <h2 id="rm-title">Map of the Main Results</h2>
        <div class="rm-controls" role="group" aria-label="Map of the Main Results">${Object.entries(layers).map(([key,[name]])=>
          `<button type="button" data-layer="${key}" aria-pressed="${key==='topics'}">${name}</button>`).join('')}</div>
      </div>
      <div class="rm-guide"><span>${layers.topics[1]}</span><a href="#challenge-statements" data-skip-map>Statements ↓</a></div>
      ${Object.entries(layers).map(([key,[,,render]])=>`<div data-diagram="${key}"${key==='topics'?'':' hidden'}>${render()}</div>`).join('')}
      <div class="rm-detail" tabindex="-1" hidden></div>
    </section>`;
  }

  // All labels are real HTML buttons. Draw only the connecting lines in SVG
  // using measured positions so font changes and folding preserve the tree.
  function connect(root){
    const tree=root.querySelector('.rm-tree'),flow=root.querySelector('.rm-flow');
    const center=tree.querySelector('.rm-center'),branches=[...tree.querySelectorAll('.rm-branch')];
    const curve=(x,y,u,v,t=.52)=>`M${x} ${y} C${x+(u-x)*t} ${y} ${u-(u-x)*t} ${v} ${u} ${v}`;
    function draw(){
      const box=tree.getBoundingClientRect(),panel=flow.getBoundingClientRect();
      const mid=(r,area)=>r.top-area.top+r.height/2;
      if(box.width){
        const hub=center.getBoundingClientRect(),lines=[];
        const vertical=getComputedStyle(tree).getPropertyValue('--rm-stack').trim()==='1';
        for(const b of branches){
          const label=b.querySelector('.rm-subject').getBoundingClientRect();
          const right=vertical||label.left>hub.left,side=right?'left':'right',opposite=right?'right':'left';
          const end=label[side]-box.left,y=mid(label,box),x=label[opposite]-box.left;
          const stem=vertical?`M${hub.left-box.left+10} ${hub.bottom-box.top} V${y-10} q0 10 10 10 H${end}`
            :curve(hub[opposite]-box.left,mid(hub,box),end,y,.62);
          const paths=[`<path class="rm-stem" d="${stem}"/>`];
          for(const leaf of b.querySelectorAll('.rm-result')){
            const r=leaf.getBoundingClientRect();
            if(!r.width)continue;
            const u=r[side]-box.left,v=mid(r,box);
            paths.push(`<path d="${curve(x,y,u,v)}"/><circle cx="${u}" cy="${v}" r="2"/>`);
          }
          lines.push(`<g class="rm-lines" data-color="${b.dataset.theme}">${paths.join('')}</g>`);
        }
        tree.querySelector('svg').innerHTML=lines.join('');
      }
      if(panel.width){
        const rect=id=>flow.querySelector('[data-result="'+id+'"]').getBoundingClientRect();
        for(const g of flow.querySelectorAll('svg g')){
          const source=g.dataset.input||g.dataset.clauseFrom,target=g.dataset.output;
          const a=rect(source),b=rect(target),others=inputs(target);
          const u=b.left-panel.left-4,v=mid(b,panel)+7*(others.indexOf(source)-(others.length-1)/2);
          g.querySelector('path').setAttribute('d',curve(a.right-panel.left,mid(a,panel),u,v));
          g.querySelector('polyline').setAttribute('points',`${u-5},${v-4} ${u},${v} ${u-5},${v+4}`);
        }
      }
    }
    if(typeof ResizeObserver==='function'){
      const observer=new ResizeObserver(draw);
      for(const el of [tree,center,flow,...branches,...root.querySelectorAll('.rm-tree button,.rm-flow button')])observer.observe(el);
    }
    draw();
    return draw;
  }
  function detail(id){
    const links=(label,ids)=>ids.length?`<div class="rm-relations"><span>${label}</span>${ids.map(k=>node(k)).join('')}</div>`:'';
    const other=new Set();
    for(const [,,ids] of [...bridges,...sharedSteps()])if(ids.includes(id))for(const k of ids)if(k!==id)other.add(k);
    return `<div class="rm-detail-head"><h3>${esc(survey[id].title)} <a data-direct class="tag-id" href="#${id}">[${id}]</a></h3>
        <button type="button" data-clear-map>Back to map ↑</button></div>
      <article class="survey-text rm-summary"><p>${esc(survey[id].lead)}</p></article>
      ${links(id==='G013'?'Uses one clause of':id==='G020'?'Restates':'Combines',inputs(id))}
      ${links('Used in',uses(id))}
      ${id==='G013'||id==='G006'?`<p class="rm-caption">${reuse} ${src('Results/Main.lean#L201','Submission')}</p>`:''}
      ${links('Shares a proof step with',[...other].filter(k=>!inputs(id).includes(k)&&!uses(id).includes(k)))}
      <div class="rm-actions"><button type="button" data-read-result aria-expanded="false">Setup and theorem</button>
      <a href="#map-${id}">Proof map for ${id} →</a><a href="#group-${resultGroup(id)}">Read the survey</a></div>
      <div class="result-content" hidden></div>`;
  }
  function bind(root){
    const panel=root.querySelector('.rm-detail');
    const draw=connect(root);
    let last;
    function select(id,button){
      const near=new Set(id?[...inputs(id),...uses(id)]:[]);
      for(const n of root.querySelectorAll('[data-diagram] [data-result]')){
        n.setAttribute('aria-pressed',String(n.dataset.result===id));
        n.classList.toggle('rm-related',near.has(n.dataset.result));
      }
      for(const g of root.querySelectorAll('.rm-flow svg g')){
        g.classList.toggle('rm-dim',!!id&&![g.dataset.input||g.dataset.clauseFrom,g.dataset.output].includes(id));
      }
      panel.hidden=!id;
      panel.dataset.selection=id||'';
      panel.innerHTML=id?detail(id):'';
      if(!id)return;
      if(!panel.contains(button)&&button?.isConnected)last=button;
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:'nearest'});
    }
    function activate(key){
      if(root.dataset.layerShown===key)return;
      root.dataset.layerShown=key;
      select(null);
      for(const button of root.querySelectorAll('[data-layer]'))button.setAttribute('aria-pressed',String(button.dataset.layer===key));
      for(const d of root.querySelectorAll('[data-diagram]'))d.hidden=d.dataset.diagram!==key;
      root.querySelector('.rm-guide span').textContent=layers[key][1];
      draw();
    }
    root.dataset.layerShown='topics';
    root.showLayer=activate;
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||b.closest('.result-content,.citation'))return;
      if(b.dataset.layer){
        const key=b.dataset.layer;
        if(b.getAttribute('aria-pressed')==='true')return;
        activate(key);
        if(layerFor(location.hash.slice(1)))history.replaceState(history.state,'','#'+addresses[key]);
      }else if(b.classList.contains('rm-subject')){
        const leaves=b.nextElementSibling;
        leaves.hidden=!leaves.hidden;
        b.setAttribute('aria-expanded',String(!leaves.hidden));
        if(leaves.querySelector('[aria-pressed=true]'))select(null);
        draw();
      }else if(b.dataset.result){
        select(b.dataset.result===panel.dataset.selection?null:b.dataset.result,b);
      }else if(b.hasAttribute('data-read-result')){
        const box=panel.querySelector('.result-content');
        box.hidden=!box.hidden;
        b.setAttribute('aria-expanded',String(!box.hidden));
        if(!box.hidden){
          fillCitation(box,panel.dataset.selection);
          b.scrollIntoView({block:'start'});
        }
      }else if(b.hasAttribute('data-clear-map')){
        select(null);
        last?.focus({preventScroll:true});
        last?.scrollIntoView({block:'center'});
      }
    });
  }
  return {html,bind,sharedSteps,bridges,layerFor};
})();
