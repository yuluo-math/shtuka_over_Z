'use strict';
// The large-scale map distinguishes the survey's organization from the
// proof terms in Results/Main.lean and from common intermediate results.
const ResultsMap=(()=>{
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
  const inputs=id=>id==='G013'?['G006']:tags[id].refs;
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
    ['X128696N00002','A smooth projective modification',['G014','G017'],
      'Smooth proper cohomology is a Galois-stable summand of smooth projective cohomology. One restricts monodromy isomorphisms to the summand, or computes its Frobenius traces with a projector.'],
    ['X058507N00001','Places, scaling and counting',['G016','G026'],
      'The same construction of a system of places supports the flag construction and the positivity argument used in the two-adic realization by abelian varieties.'],
    ['X041281N00002','Passage to a Levi subgroup',['G028','G029'],
      'An embedding of Cartan matrices lets one descend spherical Arthur parameters in one argument and a ramified Hecke estimate in the other.']
  ];
  let citedTogether;
  function sharedSteps(){
    if(citedTogether)return citedTogether;
    const refs=new Map();
    for(const [id,nodes] of Object.entries(proofMaps)){
      for(const n of nodes)if(n.kind==='step')for(const ref of n.refs){
        if(!refs.has(ref))refs.set(ref,new Set());
        refs.get(ref).add(id);
      }
    }
    return citedTogether=[...refs].filter(([,ids])=>ids.size>1).map(([ref,ids])=>{
      const title=Array.from(ids,id=>survey[id].links.find(row=>row[1]===ref)?.[2]).find(Boolean)
        ||({'X129495N00010':'From Galois representations to automorphy','X129495N00017':'Cohomology and Hasse–Weil functions'})[ref]||ref;
      return [ref,title,[...ids]];
    });
  }

  // Sources for the common arguments. For the two branches that share only
  // a projection, the description singles out that projection.
  const evidence={
    X128636N00002:[['X128727N00001','Transport of the field model']],
    X129004N00007:[['X128910N00005','Products of completions'],['X129066N00003','Application to lifts']],
    X129024N00002:[['X128723N00013','The pure representation clause']],
    X129191N00013:[['X129219N00006','Application to a filtered parameter'],['X129370N00002','The reverse comparison']],
    X128696N00002:[['X128696N00003','Weight–monodromy on the summand'],['X129179N00001','The smooth proper comparison']],
    X058507N00001:[['X106106N00002','The common place system for shtukas'],['X060280N00002','Positivity at two'],['X126578N00003','Realization by a Tate module']],
    X041281N00002:[['X041281N00004','Spherical descent'],['X049027N00008','The ramified estimate']]
  };
  const bridgeByKey=new Map(bridges.map(b=>[b[0],b]));
  const entryNames={concept:'Concept',step:'Proof step',shared:'Shared result',result:'Main Result'};
  const local=key=>{
    const [group,id]=key.split('.');
    return proofMaps[group]?.find(n=>n.id===id);
  };
  // Indicate which part an incoming path illustrates. In particular these
  // annotations are not claims that one path proves every conjunct.
  const handled={
    X128636N00002:{G003:[1],G004:[3]},X129004N00007:{G004:[3],G011:[3]},
    X129024N00002:{G006:[6],G010:[6]},X129191N00013:{G010:[2,4],G012:[6]},
    'G010.graded':{G010:[2,4]},'G013.trace':{G006:[9]},G006:{G013:[6]}
  };
  function partsFor(key,out){
    const fixed=handled[key]?.[out];
    if(fixed)return fixed;
    if(!key.startsWith(out+'.'))return [];
    const step=local(key);
    return proofMaps[out].filter(n=>n.kind==='claim'&&n.from.includes(step.id)).flatMap(n=>n.parts);
  }
  let built;
  function model(){
    if(built)return built;
    const nodes=new Map();
    const bands=resultPaths.map(([title,columns],band)=>{
      const edges=[];
      const ranks=columns.map((col,rank)=>col.map(([key,from='',name],i)=>{
        const kind=labels[key]?'result':bridgeByKey.has(key)?'shared':local(key)?.kind;
        if(nodes.has(key)||!entryNames[kind])throw Error('Invalid vertex '+key);
        const prior=from?from.split(' '):[];
        if(kind==='result')prior.push(...inputs(key));
        const n={key,kind,name:name||labels[key],band,rank,prior,next:[],y:(i+.5)/col.length};
        nodes.set(key,n);
        for(const parent of prior){
          const a=nodes.get(parent);
          if(!a||a.rank>=rank||a.band!==band||a.next.includes(key))throw Error('Invalid dependency '+parent+' → '+key);
          a.next.push(key);
          const type=a.kind==='result'?(key==='G013'?'clause':'direct'):a.kind==='concept'?'context':'argument';
          edges.push({a,b:n,type,parts:kind==='result'?partsFor(parent,key):[]});
        }
        return n;
      }));
      // Reserve a gap for an edge that spans multiple columns. The line
      // runs through this gap, never behind the text of another vertex.
      for(const [i,e] of edges.entries()){
        const {a,b}=e;
        e.stops=[];
        for(let j=a.rank+1;j<b.rank;j++){
          const via={via:i+'-'+j,edge:i,y:a.y+(b.y-a.y)*(j-a.rank)/(b.rank-a.rank)};
          ranks[j].push(via);
          e.stops.push(via.via);
        }
      }
      for(const column of ranks)column.sort((a,b)=>a.y-b.y);
      // On a phone, visit related inputs together before their conclusion.
      // No premise is placed below a result that depends on it.
      let serial=0;
      function order(n){
        if(n.mobile!==undefined)return;
        for(const key of n.prior)order(nodes.get(key));
        n.mobile=serial++;
      }
      for(const row of ranks)for(const n of row)if(n.kind==='result'&&!n.next.length)order(n);
      return {title,band,edges,ranks};
    });
    built={bands,nodes};
    return built;
  }
  const layerFor=id=>['proof-map','proof-uses','proof-shared'].includes(id)?'all':
    id.startsWith('trace-')&&Object.hasOwn(labels,id.slice(6))?id.slice(6):null;
  function walk(key,forward){
    const {nodes}=model(),found=new Set(),edges=new Set();
    function visit(id,projection=false){
      const n=nodes.get(id);
      if(found.has(id))return;
      found.add(id);
      for(const next of forward?n.next:n.prior){
        // G013 invokes the adic dictionary, not the other G006 conclusions.
        if(projection&&next!=='G013.trace')continue;
        if(forward&&id==='G006'&&next==='G013'&&key!=='G006'&&!found.has('G013.trace'))continue;
        edges.add(forward?id+'>'+next:next+'>'+id);
        visit(next,!forward&&id==='G013'&&next==='G006');
      }
    }
    visit(key);
    return {found,edges};
  }
  function vertex(n){
    if(n.via)return `<span class="rm-via" aria-hidden="true" data-via="${n.via}"></span>`;
    const result=n.kind==='result',caption=result?n.key:n.kind==='shared'?'Shared':'';
    return `<button type="button" data-vertex="${n.key}" style="--rm-order:${n.mobile}" data-type="${n.kind}"${result?' data-result="'+n.key+'"':''} aria-expanded="false" aria-controls="rm-note-${n.band}">
      ${caption?'<small>'+caption+'</small>':''}<span>${esc(n.name)}</span></button>`;
  }
  function bandHTML({band,title,ranks,edges}){
    return `<section class="rm-band" aria-labelledby="rm-name-${band}">
      <h3 id="rm-name-${band}"><span class="num">${pad(band+1)}</span> ${esc(title)}</h3>
      <div class="rm-plot">
        <svg aria-hidden="true" width="100%" height="100%">${edges.map(({a,b,type})=>
          `<g data-kind="${type}" data-from="${a.key}" data-to="${b.key}"><path/><polyline/></g>`).join('')}</svg>
        ${ranks.map(col=>`<div class="rm-rank">${col.map(vertex).join('')}</div>`).join('')}
      </div>
      <div class="rm-detail" id="rm-note-${band}" tabindex="-1" hidden></div>
    </section>`;
  }
  function html(){
    const options=Object.keys(labels).map(key=>`<option value="${key}">${key} · ${esc(labels[key])}</option>`).join('');
    return `<section id="results-map" aria-labelledby="rm-title">
      <div class="rm-heading"><h2 id="rm-title">Map of the Main Results</h2>
        <button type="button" id="rm-toggle" aria-expanded="true" aria-controls="rm-body">Collapse map</button>
        <a href="#challenge-statements">Statements ↓</a></div>
      <div id="rm-body">
        <div class="rm-bar"><label for="rm-trace">Trace a result</label>
          <select id="rm-trace"><option value="all">All 29 results</option>${options}</select>
          <a class="rm-address" href="#proof-map" title="Link to this view">Permalink</a>
          <button type="button" data-overview hidden>Show all</button>
        </div>
        <div class="rm-legend">
          <span class="rm-key-concept">Concept</span><span class="rm-key-step">Proof step</span>
          <span class="rm-key-shared">Shared result</span><span class="rm-key-result">Main Result</span>
        </div>
        <p class="rm-guide">Select a node to see its argument and sources. Dotted lines give context. Arrows trace selected steps in the submission, sometimes through intermediate lemmas. A path can establish just one part of a result.</p>
        <div class="rm-projection" hidden>${reuse} ${src('Results/Main.lean#L201','Source')}</div>
        <div class="rm-network">${model().bands.map(bandHTML).join('')}</div>
        <p class="rm-caption">The arrows between Main Results follow ${src('Results/Main.lean#L201','line 201')} and ${src('Results/Main.lean#L288-L292','lines 288–292')}. These editorial paths await independent mathematical review.</p>
      </div>
    </section>`;
  }
  function sourceLink(ref,label){
    return `<p>${entryRef(ref,label)} <a data-direct class="tag-id" href="#${ref}">[${ref}]</a></p>`;
  }
  function localNote(key){
    const id=key.split('.')[0],n=local(key),item=survey[id];
    return ProofMap.explanation(n,item,ProofMap.refLabels(item));
  }
  function commonEntries(id){
    const list=sharedSteps().filter(([, ,ids])=>ids.includes(id));
    if(!list.length)return '';
    return `<details class="rm-extra"><summary>Entries also used in other proofs (${list.length})</summary>
      <div class="rm-references">${list.map(([ref,title,ids])=>
        `<div data-common="${ref}">${sourceLink(ref,title)}
          <div>Also cited in ${ids.filter(k=>k!==id).map(k=>`<a href="#trace-${k}">${k}</a>`).join(' · ')}</div></div>`).join('')}</div>
    </details>`;
  }
  function clauses(n){
    if(n.kind==='result')return '';
    const edges=model().bands[n.band].edges.filter(e=>e.a===n&&e.parts.length);
    if(!edges.length)return '';
    return `<article class="pm-note"><div class="pm-clauses">${edges.map(({b,parts})=>parts.map(i=>{
      const p=survey[b.key].parts[i-1];
      return `<details><summary>${b.key} (${i}) · ${esc(p.title)}</summary>${paragraphs(p.statement)}</details>`;
    }).join('')).join('')}</div></article>`;
  }
  function nodeText(n){
    const id=n.key;
    if(n.kind==='result'){
      const text=id==='G013'?reuse:id==='G020'?'The submission reuses the entire statement and proof of G003.':
        tags[id].refs.length?'Each incoming result supplies one conjunct, with its own hypotheses and quantifiers.':'';
      return `<article class="survey-text rm-summary"><p>${esc(survey[id].lead)}</p></article>
        ${text?`<p class="rm-caption">${text} ${src(tags[id].links[1],'Submission')}</p>`:''}`;
    }
    if(n.kind==='shared'){
      const [,title,,text]=bridgeByKey.get(id);
      return `<article class="pm-note"><p>${esc(text)}</p><div class="pm-refs"><h5>Supporting entries</h5>${sourceLink(id,title)}
        ${evidence[id].map(([key,label])=>sourceLink(key,label)).join('')}</div></article>`;
    }
    const entry=local(id),owner=id.slice(0,4);
    // A long edge in the overview may omit local inputs. Preserve the
    // corresponding explanations here, including parallel hypotheses.
    const omitted=entry.from.map(k=>owner+'.'+k).filter(key=>!n.prior.includes(key)&&
      !local(key).refs.some(ref=>n.prior.includes(ref)));
    return localNote(id)+omitted.map(key=>`<details class="rm-extra"><summary>${esc(local(key).label)}</summary>${localNote(key)}</details>`).join('');
  }
  function detail(n){
    const {key,kind,band}=n,{nodes,bands}=model(),result=kind==='result';
    function neighbors(keys,prior){
      if(!keys.length)return '';
      return `<div><span>${prior?'Inputs':'Used in'}</span>${keys.map(k=>{
        const t=nodes.get(k);
        const link=bands[band].edges.find(e=>e.a.key===(prior?k:key)&&e.b.key===(prior?key:k));
        const part=link.parts.length?' · '+link.b.key+' ('+link.parts.join(', ')+')':'';
        const note=link.type==='direct'?(link.b.key==='G020'?' · restated':' · conjunct'):link.type==='clause'?' · one clause':part;
        return `<button type="button" data-follow="${k}">${esc(t.name)}${t.kind==='result'&&!part?' ['+k+']':''}<small>${note}</small></button>`;
      }).join('')}</div>`;
    }
    const title=result?survey[key].title:n.name;
    return `<div class="rm-detail-head">
        <h4>${esc(title)}${result?' <a class="tag-id" data-direct href="#'+key+'">['+key+']</a>':''}</h4>
        <button type="button" data-clear-map>Close ×</button>
      </div>
      <div class="rm-links">${neighbors(n.prior,true)}${neighbors(n.next,false)}</div>
      ${nodeText(n)}${clauses(n)}
      ${result?`<div class="rm-actions">
          <button type="button" data-read-result aria-expanded="false">Setup and theorem</button>
          <a href="#trace-${key}">Trace ${key}</a>
          <a href="#map-${key}">Proof map for ${key} →</a>
        </div><div class="result-content" hidden></div>${commonEntries(key)}`:''}`;
  }

  // Wide columns use ports on opposite sides of each node. On a phone
  // the same DAG reads down the page, with disjoint lanes in the margin.
  function connect(plot,band){
    const byKey=new Map(Array.from(plot.querySelectorAll('[data-vertex]'),b=>[b.dataset.vertex,b]));
    const vias=new Map(Array.from(plot.querySelectorAll('[data-via]'),el=>[el.dataset.via,el]));
    const edges=Array.from(plot.querySelectorAll('svg g'),(g,i)=>{
      const e=band.edges[i];
      return {...e,g,path:g.querySelector('path'),head:g.querySelector('polyline'),through:e.stops.map(key=>vias.get(key))};
    });
    function draw(){
      const box=plot.getBoundingClientRect();
      if(!box.width)return;
      const narrow=getComputedStyle(plot).getPropertyValue('--rm-vertical').trim()==='1';
      const rects=new Map();
      for(const [key,b] of byKey)if(!b.hidden)rects.set(key,b.getBoundingClientRect());
      const visible=edges.filter(e=>!e.g.hasAttribute('hidden'));
      const order=r=>r.top-box.top+r.height/2;
      const port=(n,other,side)=>{
        const r=rects.get(n.key);
        const peers=n[side].filter(k=>rects.has(k)).sort((a,b)=>order(rects.get(a))-order(rects.get(b)));
        const split=narrow&&n.next.length&&n.prior.length;
        const offset=split?(side==='next'?1:-1)*r.height*.21:0;
        const gap=Math.min(7,r.height*(split ? .43 : 1)/(peers.length+1));
        return order(r)+offset+(peers.indexOf(other.key)-(peers.length-1)/2)*gap;
      };
      if(narrow)visible.sort((a,b)=>order(rects.get(a.a.key))-order(rects.get(b.a.key)));
      const lanes=[];
      for(const edge of visible){
        const {a,b}=edge,top=port(a,b,'next'),bottom=port(b,a,'prior');
        if(narrow){
          let i=lanes.findIndex(y=>y<top-4);
          if(i<0)i=lanes.length;
          lanes[i]=bottom;
          edge.lane=i;
        }
      }
      for(const {a,b,path,head,through,lane} of visible){
        const r=rects.get(a.key),s=rects.get(b.key);
        let x=(narrow?r.left:r.right)-box.left,y=port(a,b,'next');
        const u=s.left-box.left-3,v=port(b,a,'prior');
        let line=`M${x} ${y}`;
        if(narrow){
          const left=(x-17)*(1-lane/lanes.length),bend=Math.min(7,(v-y)/3);
          line+=` H${left+bend} Q${left} ${y} ${left} ${y+bend} V${v-bend} Q${left} ${v} ${left+bend} ${v} H${u}`;
        }else{
          function turn(px,py){
            const dx=(px-x)*.46;
            line+=` C${x+dx} ${y} ${px-dx} ${py} ${px} ${py}`;
            x=px;y=py;
          }
          for(const el of through){
            const gap=el.getBoundingClientRect();
            turn(gap.left-box.left,order(gap));
            x=gap.right-box.left;line+=' H'+x;
          }
          turn(u,v);
        }
        path.setAttribute('d',line);
        head.setAttribute('points',`${u-4},${v-3.2} ${u},${v} ${u-4},${v+3.2}`);
      }
    }
    function filter(keep){
      for(const [key,button] of byKey)button.hidden=!!keep&&!keep.found.has(key);
      for(const {a,b,g,through} of edges){
        const hide=!!keep&&!keep.edges.has(a.key+'>'+b.key);
        g.toggleAttribute('hidden',hide);
        for(const el of through)el.hidden=hide;
      }
      for(const col of plot.querySelectorAll('.rm-rank'))col.hidden=!col.querySelector(':scope > :not([hidden])');
      draw();
    }
    if(typeof ResizeObserver==='function'){
      const observer=new ResizeObserver(draw);
      for(const el of [plot,...byKey.values(),...vias.values()])observer.observe(el);
    }
    draw();
    return {filter,byKey,edges};
  }
  function bind(root){
    const {bands,nodes}=model();
    const trace=root.querySelector('#rm-trace'),showAll=root.querySelector('[data-overview]');
    const toggle=root.querySelector('#rm-toggle'),body=root.querySelector('#rm-body');
    const preference='handbook:results-map';
    let collapsed=false;
    try{collapsed=localStorage.getItem(preference)==='closed'}catch{}
    function setExpanded(open){
      body.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'Collapse map':'Expand map';
    }
    setExpanded(!collapsed);
    toggle.onclick=()=>{
      collapsed=!body.hidden;
      setExpanded(!collapsed);
      try{localStorage.setItem(preference,collapsed?'closed':'open')}catch{}
      // Even the map-only view should offer the statements when folded.
      if(layerFor(location.hash.slice(1)))document.getElementById('challenge-statements').hidden=!collapsed;
    };
    const sections=Array.from(root.querySelectorAll('.rm-band'),(el,i)=>({
      el,panel:el.querySelector('.rm-detail'),...connect(el.querySelector('.rm-plot'),bands[i])
    }));
    function clear(section){
      const {panel,byKey,edges}=section;
      const previous=byKey.get(panel.dataset.selection);
      if(!previous)return;
      previous.setAttribute('aria-expanded','false');
      for(const b of byKey.values())b.classList.remove('rm-dim');
      for(const {g} of edges)g.classList.remove('rm-dim','rm-strong');
      panel.hidden=true;
      delete panel.dataset.selection;
      panel.replaceChildren();
      return previous;
    }
    function focus(key){
      trace.value=key;
      const keep=key==='all'?null:walk(key,false);
      root.querySelector('.rm-address').href=keep?'#trace-'+key:'#proof-map';
      showAll.hidden=!keep;
      root.querySelector('.rm-projection').hidden=key!=='G013';
      for(const section of sections){
        clear(section);
        section.el.hidden=!!keep&&!section.byKey.has(key);
        section.filter(keep);
      }
    }
    function select(key,follow=false){
      const n=nodes.get(key),section=sections[n.band],{el,byKey,panel,edges}=section;
      const button=byKey.get(key);
      if(button.hidden||el.hidden)change('all',false);
      if(clear(section)===button&&!follow)return;
      const up=walk(key,false),down=walk(key,true);
      for(const [id,b] of byKey)b.classList.toggle('rm-dim',!up.found.has(id)&&!down.found.has(id));
      for(const {a,b,g} of edges){
        const edge=a.key+'>'+b.key,lit=up.edges.has(edge)||down.edges.has(edge);
        g.classList.toggle('rm-strong',lit);
        g.classList.toggle('rm-dim',!lit);
      }
      button.setAttribute('aria-expanded','true');
      panel.dataset.selection=key;
      panel.innerHTML=detail(n);
      panel.hidden=false;
      panel.focus({preventScroll:true});
      const bounds=panel.getBoundingClientRect();
      if(bounds.height>window.innerHeight*.63)panel.scrollIntoView({block:'start'});
      else panel.scrollIntoView({block:'nearest'});
    }
    root.showLayer=key=>{
      // Direct map links open the diagram without changing the home preference.
      setExpanded(!!key||!collapsed);
      if(key&&key!==trace.value)focus(key);
    };
    function change(key,scroll=true){
      focus(key);
      if(layerFor(location.hash.slice(1)))history.replaceState(history.state,'',key==='all'?'#proof-map':'#trace-'+key);
      if(scroll)root.scrollIntoView({block:'start'});
    }
    trace.onchange=()=>change(trace.value);
    showAll.onclick=()=>{change('all');trace.focus({preventScroll:true})};
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||b.closest('.result-content,.citation'))return;
      if(b.dataset.vertex){select(b.dataset.vertex);return}
      if(b.dataset.follow){select(b.dataset.follow,true);return}
      const panel=b.closest('.rm-detail');
      if(!panel)return;
      if(b.hasAttribute('data-clear-map')){
        const previous=clear(sections[nodes.get(panel.dataset.selection).band]);
        previous.focus({preventScroll:true});
        previous.scrollIntoView({block:'nearest'});
      }else if(b.hasAttribute('data-read-result')){
        const box=panel.querySelector('.result-content');
        box.hidden=!box.hidden;
        b.setAttribute('aria-expanded',String(!box.hidden));
        if(!box.hidden){
          fillCitation(box,panel.dataset.selection);
          b.scrollIntoView({block:'start'});
        }
      }
    });
  }
  return {html,bind,layerFor,bridges,sharedSteps,evidence,model};
})();
