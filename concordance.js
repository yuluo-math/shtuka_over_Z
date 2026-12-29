'use strict';
const targetKind={main:'Main result',generated:'Generated proof',auxiliary:'Auxiliary declaration'};
async function concordancePage(){
  const rows=await dataFile('concordance.pack');
  const counts={};
  for(const [,kind] of rows)counts[kind]=(counts[kind]||0)+1;
  const status=rows.filter(r=>r[5].length).length;
  const body=crumb([entryRef('tags','Tag index')])+
    pageHead('Specification and solution','Challenge concordance','The comparator names 29 main results, 492 auxiliary declarations and 3,337 generated proofs. Its order is preserved here.')+
    `<article class="overview"><p>Each name is linked to its written declaration in ${moduleRef(2911,'Challenge.lean')}. A generated proof is shown with its parent. An instance introduced by <code>deriving</code> is linked to the corresponding command. Placeholders in the specification carry no proof.</p>
    <p>${number(status)} of ${number(rows.length)} names have a matching solution header or parent in this edition. The links track written names. The generated terms and elaborated types still need separate verification.</p></article>
    <section class="concordance" id="target-list"><h2>Comparator names</h2>
    ${listQuery('Filter by name, namespace or G-tag…',`<select data-kind aria-label="Target category"><option value="">All targets</option>${Object.entries(targetKind).map(([k,v])=>`<option value="${k}">${v} (${number(counts[k])})</option>`).join('')}</select>`)}</section>`;
  return {title:'Challenge concordance',body,view:'tags',bind(){
    const kind=$('[data-kind]');
    const indexed=rows.map(([name,role],j)=>[j,norm([name,role==='main'?'G'+String(j+1).padStart(3,'0'):'',j+1].join(' '))]);
    bindList($('#target-list'),{rows:indexed,noun:'target',filters:[kind],matches:([j,s],q)=>(!kind.value||kind.value===rows[j][1])&&q.every(w=>s.includes(w)),
      html:([j])=>{
        const [name,role,,line,derive,solutions]=rows[j];
        return `<a class="row declaration-row" href="#c-${j+1}"><div>
          <span class="type">${j+1} · ${targetKind[role]}${role==='main'?' · '+solutions[0][0]:''}</span>
          <code>${printed(name)}</code></div><small>L${derive||line}</small>${arrow}</a>`;
      }});
  }};
}
async function comparatorTarget(pos){
  const rows=await dataFile('concordance.pack');
  const row=rows[pos-1];
  if(!row)return;
  const [name,role,k,line,derive,solutions,parent]=row;
  const m=await moduleData(2911);
  const parentNote=(await readFile(m)).get(k-1);
  const end=derive||parentNote.end;
  const related=rows.map((x,j)=>[j+1,x]).filter(([n,x])=>n!==pos&&x[6]===parent);
  const list=await Promise.all(solutions.map(async ([id,i,ln])=>{
    const mod=await moduleData(i);
    return `<li><div>${entryRef(id,edition.notes[id]?.[1]||parent)}
      <small>${moduleRef(i,mod.path+'.lean')} · ${pin(mod,ln,ln,'Line '+ln)}</small></div></li>`;
  }));
  const next=n=>n>0&&n<=rows.length?['c-'+n,'Target '+n]:null;
  return {title:'Target '+pos+' · '+name,view:'tags',body:crumb([entryRef('tags','Tag index'),entryRef('concordance','Challenge concordance')])+
    `<article class="single-target"><div class="eyebrow">Target ${number(pos)} <i></i> ${targetKind[role]}</div>
      <h1>${esc(parentNote.title)}</h1>
      ${role==='generated'?`<p>The comparator names an auxiliary proof generated for <code>${printed(name.split('._proof_')[0])}</code>. The excerpts locate the enclosing declaration. The numbered proof has no separate written declaration at this location.</p>`:''}
      ${derive?`<p>The corresponding instance comes from the <code>deriving</code> clause of <code>${printed(parent)}</code> at line ${derive}.</p>`:''}
      <h2>Specification</h2>
      <section class="mathematical-note generated"><div class="eyebrow">Automatic English rendering</div>${englishParts(parentNote)}</section>
      <p class="target-name">${printed(name)}</p>
      <p>${entryRef(entryId(2911,k),parent)} · ${pin(m,line,end,'Challenge.lean, lines '+line+'–'+end)}</p>
      ${textPanel(m,line,end,false,'Lean specification')}
      <h2>${role==='main'?'Submitted result':'Matching solution headers'}</h2>
      ${list.length?`<ul class="links">${list.join('')}</ul>`:'<p>No matching solution header has been located in the checked source files.</p>'}
      ${related.length?`<details class="connections"><summary>Other targets in this declaration <small>${related.length}</small></summary>
      <ul class="links">${related.map(([n,r])=>`<li>${entryRef('c-'+n,r[0])}</li>`).join('')}</ul></details>`:''}
      ${pagerLinks(next(pos-1),next(pos+1))}</article>`,bind:bindPanels};
}
async function supplemental(id){
  const meta=edition.notes[id];
  if(!meta)return;
  const m=await moduleData(meta[0]),entries=await noteData(meta[0]),e=entries.find(r=>r.id===id);
  const near=j=>entries[j]?[entries[j].id,entries[j].title]:null;
  const n=entries.indexOf(e);
  return {title:e.title,body:crumb([...ancestry(m.div,true),moduleRef(m.i,moduleName(m))])+
    `<div class="reading entry-page">${sideNav(m,id,entries.map(x=>[x.id,x.title]),true)}<article>${noteText(e,m)}
    ${pagerLinks(near(n-1),near(n+1))}</article></div>`,bind:bindPanels};
}
