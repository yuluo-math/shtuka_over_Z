'use strict';
// Search the English text outside the file reader. Packed postings contain a
// dense source ordinal plus three low bits for title, statement, and argument.
// The small editorial overlay replaces the automatic record for a written note.
const FullText=(()=>{
  const {words,bucket}=WordSearch;
  const blank=s=>s.replace(/<[^>]*>/g,' ').replace(/&(?:[a-z]+|#\d+);/gi,' ').replace(/\s+/g,' ').trim();
  const parts=['','title','body','','argument'];
  const store={query:'',vol:'',part:'',page:1};
  const decoded=new Map();
  let setup,previous;
  function unpack(value){
    const raw=atob(value),numbers=new Uint32Array(raw.length);
    let delta=0,shift=0,total=0,j=0;
    for(let i=0;i<raw.length;i++){
      const c=raw.charCodeAt(i);
      delta|=(c&127)<<shift;
      if(c&128){shift+=7;continue}
      total+=delta;numbers[j++]=total;
      delta=0;shift=0;
    }
    if(shift)throw Error('Incomplete search data. Reload this page.');
    return numbers.subarray(0,j);
  }
  async function postings(term,meta){
    const cached=decoded.get(term);
    if(cached)return cached;
    const which=bucket(term,meta.buckets);
    const list=await cachedItem('words/'+which,()=>download('library/words/'+which+'.pack',meta.index[which]));
    const data=unpack(list.find(row=>row[0]===term)?.[1]||'');
    if(decoded.size>6)decoded.delete(decoded.keys().next().value);
    decoded.set(term,data);
    return data;
  }
  function findFile(starts,n){
    let lo=0,hi=starts.length-1;
    while(lo+1<hi){
      const j=(lo+hi)>>>1;
      if(starts[j]<=n)lo=j;else hi=j;
    }
    return lo;
  }
  async function load(){
    if(setup)return setup;
    setup=(async()=>{
      const meta=await dataFile('words/index.json');
      if(meta.revision!==edition.revision||meta.entries!==monograph.total.entries)throw Error('Search and book revisions differ.');
      const [[starts,vols],individual,parallel]=await Promise.all([
        download('library/words/map.pack',meta.map),englishIndex(),dataFile('parallel-notes.pack')
      ]);
      const authors=new Map(individual.map(row=>[Book.canon(row.id),row]));
      const replaced=new Uint8Array(meta.entries);
      const bodies=[];
      for(const [k,p] of Object.entries(parallel)){
        if(p.mode!=='same')continue;
        const r=authors.get(Book.canon(p.id));
        if(r){
          const id=entryId(2911,+k);
          authors.set(id,{...r,id,url:id,i:2911,volume:0});
        }
      }
      for(const [key,r] of authors){
        const i=r.i;
        if(/^X\d{6}N\d{5}$/.test(key)){
          replaced[starts[i]+Number(key.slice(8))-1]=1;
        }else if(/^E\d{6}L\d{6}$/.test(key)){
          const extras=edition.mentions.extras[i];
          const idx=extras.slice(1).findIndex(x=>x[0]===Number(key.slice(8)));
          if(idx!==-1)replaced[starts[i]+extras[0]+idx]=1;
        }
        bodies.push({r,title:' '+words(r.title).join(' ')+' ',statement:' '+words(r.body).join(' ')+' ',argument:' '+words(r.proof).join(' ')+' '});
      }
      return {meta,starts,vols,replaced,bodies};
    })().catch(err=>{setup=null;throw err});
    return setup;
  }
  async function query(value,vol='',part='',valid=()=>true){
    const terms=[...new Set(words(value))],fingerprint=JSON.stringify([terms,vol,part]);
    if(!terms.length)return {terms,rows:[],count:0,notes:[]};
    if(previous?.fingerprint===fingerprint)return previous;
    const {meta,starts,vols,replaced,bodies}=await load();
    if(!valid())return;
    const lists=await Promise.all(terms.map(t=>postings(t,meta)));
    if(!valid())return;
    lists.sort((a,b)=>a.length-b.length);
    const mask=part?parts.indexOf(part):7;
    const notes=[],want=terms.map(t=>' '+t+' ');
    for(const {r,title,statement,argument} of bodies){
      if(vol!==''&&r.volume!==+vol)continue;
      if(want.every(t=>((mask&1)&&title.includes(t))||((mask&2)&&statement.includes(t))||((mask&4)&&argument.includes(t))))notes.push(r);
    }
    const candidates=lists[0],rows=new Uint32Array(candidates.length);
    const cursors=lists.map(()=>0);
    let len=0;
    outer:for(const x of candidates){
      const id=x>>>3;
      if(!(mask&x)||replaced[id])continue;
      for(let j=1;j<lists.length;j++){
        const row=lists[j];
        while(cursors[j]<row.length&&(row[cursors[j]]>>>3)<id)cursors[j]++;
        if(cursors[j]===row.length)break outer;
        const v=row[cursors[j]];
        if((v>>>3)!==id||!(v&mask))continue outer;
      }
      if(vol!==''&&vols[findFile(starts,id)]!==+vol)continue;
      rows[len++]=id;
    }
    return previous={fingerprint,terms,rows:rows.subarray(0,len),count:len+notes.length,notes,starts,vols};
  }
  async function extract(search,start,size,valid=()=>true,light=false){
    const {rows,count,notes,starts,vols}=search;
    const results=notes.slice(start,start+size);
    if(results.length===size||start+results.length>=count)return results;
    const a=Math.max(0,start-notes.length),b=Math.min(rows.length,start+size-notes.length);
    for(let n=a;n<b;n+=4){
      if(!valid())return [];
      const fresh=await Promise.all(Array.from(rows.subarray(n,Math.min(b,n+4)),async id=>{
        const i=findFile(starts,id),j=id-starts[i];
        const m=await moduleData(i);
        const tag=Concordant.address(i*10000+j+1);
        if(light){
          return {id:tag,url:tag,i,title:j<m.headers.length?viewTitle(m,j):'Example or definition',volume:vols[i],automatic:true};
        }
        const parsed=await readFile(m),e=parsed.get(j);
        const body=blank(e.body),proof=blank(e.proof||'');
        return {id:tag,url:tag,i,kind:e.kind,title:e.title,name:e.name,volume:vols[i],body,proof,s:noteFold(body),p:noteFold(proof),automatic:true};
      }));
      results.push(...fresh);
    }
    return results;
  }
  function label(search,from,size){
    return search.count?number(search.count)+' matches · '+number(from+1)+'–'+number(Math.min(search.count,from+size)):'No matches';
  }
  async function quick(value,valid,from,size,panel,info){
    const search=await query(value,'','',valid);
    if(!search||!valid())return;
    const rows=await extract(search,from,size,valid,true);
    if(!valid())return;
    info.textContent=label(search,from,size);
    const more=from+size<search.count;
    panel.innerHTML='<a href="#full-text" data-full-search>Filter full text by volume, statement or proof →</a>'+rows.map(r=>`<a class="quick-note" href="#${r.url}"><span>${esc(r.title)}${r.automatic?'':'<span class="note-hit">'+matchedPassage(r,search.terms,'',120)+'</span>'}</span><small>${sourceVolume(r)}<br>${r.id}</small></a>`).join('')+
      ((more||from)?`<div class="pagination">${from?'<button type="button" data-move="-1">← Previous</button>':''}${more?'<button type="button" data-move="1">Next →</button>':''}</div>`:'');
    panel.querySelector('[data-full-search]').onclick=()=>Object.assign(store,{query:value,vol:'',part:'',page:1});
    panel.scrollTop=0;
  }


  function page(){
    const title='Search the full text';
    const options=volumes.map(v=>`<option value="${v.number}">${roman[v.number]} · ${esc(v.title)}</option>`).join('');
    const text='Search titles, statements and arguments across all '+number(monograph.total.entries)+' entries. Every word must occur in the same entry. Results include unreviewed automatic drafts.';
    const form=`<div class="list-tools"><input type="search" placeholder="Try Frobenius trace or theta height…" aria-label="Full text" autocomplete="off" data-query>
      <select data-which aria-label="Part of entry"><option value="">All text</option><option value="title">Titles</option><option value="body">Statements and definitions</option><option value="argument">Proofs and constructions</option></select>
      <select data-vol aria-label="Volume"><option value="">All volumes</option>${options}<option value="0">Appendix</option></select></div>
      <div class="list-status" role="status"></div><div class="list-results"></div>`;
    return {title,body:crumb([entryRef('volumes','Contents')])+pageHead('English edition',title,text)+
      '<p class="locator">'+entryRef('find-notes','Exact phrases in individual notes')+entryRef('progress','Editorial progress')+'</p><section id="book-search">'+form+'</section>',bind(){
      if(!document.createElement)return;
      const area=$('#book-search'),input=area.querySelector('[data-query]'),vol=area.querySelector('[data-vol]'),part=area.querySelector('[data-which]');
      const status=area.querySelector('.list-status'),result=area.querySelector('.list-results');
      input.value=store.query;vol.value=store.vol;part.value=store.part;
      let epoch=0,timer;
      function run(page=1,delay=0){
        const stamp=++epoch,valid=()=>stamp===epoch&&area.isConnected;
        clearTimeout(timer);
        Object.assign(store,{query:input.value,vol:vol.value,part:part.value,page});
        result.innerHTML='';
        if(!input.value.trim()){status.textContent='Enter one or more words.';return}
        status.textContent='Searching the edition…';
        timer=setTimeout(async()=>{
          try{
            const size=12,from=(page-1)*size;
            const search=await query(store.query,store.vol,store.part,valid);
            if(!search||!valid())return;
            status.textContent=label(search,from,size);
            const rows=await extract(search,from,size,valid);
            if(!valid())return;
            result.innerHTML=rows.map(r=>`<article class="note-result"><small>${sourceVolume(r)} · ${esc(r.id)} · ${r.automatic?'Automatic draft':'Individual note'}</small>
              <h2>${entryRef(r.url,r.title)}</h2>${part.value==='title'?'':'<p class="note-hit">'+matchedPassage(r,search.terms,part.value)+'</p>'}</article>`).join('')+resultsPager(search.count,page,size);
          }catch(e){if(valid())status.textContent='Search unavailable. '+e.message}
        },delay);
      }
      input.addEventListener('input',()=>run(1,270));
      for(const select of [vol,part])select.onchange=()=>run();
      result.addEventListener('click',e=>{
        const button=e.target.closest('button[data-page]');
        if(button&&!button.closest('.citation')){run(+button.dataset.page);area.scrollIntoView({block:'start'})}
      });
      run(store.page);
    }};
  }
  return {query,extract,quick,page,findFile,unpack};
})();
