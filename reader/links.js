'use strict';
// Cross-references by name in the pinned sources. These are distinct from
// editorial citations and from dependencies of an elaborated term.
const Concordant=(()=>{
  function address(n){
    const i=Math.floor(n/10000),ordinal=n%10000,extra=edition.mentions?.extras?.[i];
    if(extra&&ordinal>extra[0]){
      const v=extra[ordinal-extra[0]];
      if(v)return extraId(i,v[0]);
    }
    return named(entryId(i,ordinal));
  }
  async function load(i){
    const links=edition.mentions;
    if(!links||links.revision!==edition.revision)return null;
    const block=Math.floor(i/links.batch),j=i%links.batch;
    const [forward,back]=await Promise.all(['mentions','uses'].map(key=>dataFile(key+'/'+block+'.pack')));
    const [dict,rows]=forward[j]||[[],[]];
    const uses=back[j]||[];
    const table=new Map();
    return function at(k){
      if(table.has(k))return table.get(k);
      const out=rows[k]||[],ins=uses[k]||[];
      const refs=new Map(out.map(x=>{
        const [token,n,body]=dict[x>>1];
        return [token,{token,n,body,source:x&1,id:address(n)}];
      }));
      const value={refs,ins};
      table.set(k,value);
      return value;
    };
  }
  const matchTitle=name=>name.split('.').map(s=>s.replaceAll('_',' ').replace(/([a-z])([A-Z])/g,'$1 $2')).join(' . ');
  function finder(table,local){
    return function resolve(name,e){
      const ref=table?.(e.ordinal-1)?.refs.get(name);
      if(!ref)return local(name,e);
      const label=matchTitle(name);
      return `<a href="#${ref.id}" title="${esc(name)} · ${ref.id}">${esc(label)}</a>`;
    };
  }
  function predicate(row,e,links){
    if(!links||!['theorem','lemma','example'].includes(e.kind))return row;
    const hit=links.refs.get(e.type.trim());
    if(!hit?.body)return row;
    // This is a literal closed Prop definition. Do not substitute arguments
    // into an open predicate, guess its binders or change the proof goal.
    const c=English.environment({type:'',context:[],groups:[],name:'',ordinal:0},()=> '');
    const meaning=c.claim(hit.body);
    const label=edition.notes[hit.id]?.[1]||matchTitle(hit.token);
    return {...row,body:row.body+`<div class="unfolded"><p>The definition of ${entryRef(hit.id,label)} spells out the assertion.</p><p>We require that ${meaning}.</p></div>`};
  }
  function outgoing(refs,role){
    const branch=[...refs.values()].filter(x=>x.source===role);
    if(!branch.length)return '';
    return `<h4>${role?'In the argument or construction':'In the statement'}</h4><ul class="links">${branch.map(r=>{
      const title=edition.notes[r.id]?.[1]||matchTitle(r.token);
      return `<li>${entryRef(r.id,title)}<small>${esc(r.id)}</small></li>`;
    }).join('')}</ul>`;
  }
  function markup(table,j,i){
    if(!table)return '';
    const {refs,ins}=table(j);
    if(!refs.size&&!ins.length)return '';
    return `<div class="occurrences">
      ${refs.size?`<details class="connections"><summary>Names in this entry <small>${number(refs.size)}</small></summary>
        <p class="hint">Links match written names in this file or its imports. They can miss inferred arguments and overloaded notation.</p>
        ${outgoing(refs,0)}${outgoing(refs,1)}</details>`:''}
      ${ins.length?`<details class="connections" data-citing="${i}" data-ordinal="${j}">
        <summary>Other entries mentioning this name <small>${number(ins.length)}</small></summary>
        <p class="hint">These references come from matching names in statements and arguments.</p><div class="use-list"></div></details>`:''}</div>`;
  }
  async function label(n){
    const id=address(n),i=Math.floor(n/10000),ordinal=n%10000;
    const meta=edition.notes[id];
    if(meta)return [id,meta[1],edition.titles[i]||'Module '+i];
    const m=await moduleData(i);
    if(ordinal<=m.headers.length)return [id,viewTitle(m,ordinal-1),edition.titles[i]||moduleName(m)];
    const a=edition.mentions.extras[i];
    const [ln,name,kind]=a[ordinal-a[0]];
    return [id,English.title(name,kind,ln),moduleName(m)];
  }
  function bind(){
    for(const box of document.querySelectorAll('[data-citing]')){
      box.addEventListener('toggle',async()=>{
        if(!box.open||box.dataset.ready)return;
        box.dataset.ready='yes';
        const i=+box.dataset.citing,k=+box.dataset.ordinal,target=box.querySelector('.use-list');
        target.innerHTML='<p class="hint" role="status">Opening references…</p>';
        try{
          const table=await load(i),list=table(k).ins;
          const size=8;
          async function fill(page){
            const start=(page-1)*size;
            const entries=await Promise.all(list.slice(start,start+size).map(label));
            if(!target.isConnected)return;
            target.innerHTML=`<ul class="links">${entries.map(([id,title,module])=>`<li><div>${entryRef(id,title)}<small>${esc(module)} · ${esc(id)}</small></div></li>`).join('')}</ul>`+resultsPager(list.length,page,size);
          }
          target.onclick=async ev=>{
            const b=ev.target.closest('[data-page]');
            if(!b)return;
            try{await fill(Number(b.dataset.page));box.querySelector('summary').scrollIntoView({block:'start'})}
            catch(e){delete box.dataset.ready;target.textContent=e.message}
          };
          await fill(1);
        }catch(err){delete box.dataset.ready;target.textContent=err.message}
      });
    }
  }
  return {load,markup,address,bind,finder,predicate,matchTitle};
})();
