'use strict';
const targetKind={main:'Main result',generated:'Generated proof',auxiliary:'Auxiliary declaration'};
// G026 also names a guide chapter. The canonical X-address opens the
// corresponding declaration with the English proof and folded source.
function solutionId(id){
  return named(canonical(id));
}
let parallels;
async function parallelLinks(i){
  if(!edition.paired?.includes(i))return null;
  if(!parallels){
    const [matches,targets]=await Promise.all([dataFile('parallels.pack'),dataFile('concordance.pack')]);
    const bySolution=new Map(),bySpec=new Map();
    for(const [j,target] of matches.entries())if(target)bySolution.set(target,j);
    // Prefer a comparator entry for the written declaration itself. Several
    // numbered proof targets can otherwise share one enclosing definition.
    for(const [pos,row] of targets.entries()){
      const index=row[2]-1;
      if(!bySpec.has(index)||row[1]!=='generated')bySpec.set(index,pos+1);
    }
    parallels={matches,bySolution,bySpec};
  }
  const {matches,bySolution,bySpec}=parallels;
  return function pair(j){
    const at=i===2911?j:bySolution.get(entryId(i,j+1));
    if(at===undefined||!matches[at])return '';
    const counterpart=i===2911?named(matches[at]):entryId(2911,at+1);
    const label=i===2911?'Read the submitted solution →':'Read the specification →';
    const pos=bySpec.get(at);
    const context=at===1418||at===1419?'<p class="hint">The solution section includes an extra [Rank] variable. It is absent from this specification.</p>':'';
    return `${context}<details class="connections"><summary>Compare</summary>
      <div class="locator counterpart">${entryRef(counterpart,label)}${pos?entryRef('c-'+pos,'Compare both texts'):''}</div></details>`;
  };
}
async function pairedSolution([id,i,ln]){
  const key=solutionId(id),j=+canonical(id).slice(8)-1,m=await moduleData(i);
  const [parsed,entries]=await Promise.all([readFile(m),noteData(i)]);
  const e=entries.find(e=>e.id===key);
  const text=e?noteText(e,m,true,moreDetails(e,m,parsed)):renderedText(parsed.get(j),m,true);
  const anonymous=m.headers[j][1]===manifest.kinds.indexOf('instance')&&!m.headers[j][2];
  return `<div class="paired-solution">${anonymous?'<p class="hint">This instance is anonymous in the solution. The link compares its written namespace and signature with the named specification.</p>':''}
    <p class="locator">${entryRef(key,'Open this result separately →')} ${moduleRef(i,moduleName(m))} ${pin(m,ln,ln,'Line '+ln)}</p>${text}</div>`;
}
// This index follows the source order. It contains one row per written
// declaration, including entries absent from the list of comparator names.
const challengeFilters={text:'',role:'',volume:'',page:1};
async function challengeRows(){
  const [m,notes,parallel,solutions,paths]=await Promise.all([
    moduleData(2911),noteData(2911),dataFile('parallel-notes.pack'),dataFile('parallels.pack'),allPaths()
  ]);
  const own=new Map(notes.map(e=>[e.id,e]));
  const roots=new Map(volumes.map(v=>[v.root,v]));
  const plainWords=html=>html?html.replace(/<[^>]*>/g,' ').replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'):'';
  return m.headers.map(([line,k,name],j)=>{
    const id=entryId(2911,j+1),raw=solutions[j],sol=named(raw),file=+raw.slice(1,7);
    const path=paths[file],volume=roots.get(path.split('/',1)[0]);
    const a=own.get(id),b=parallel[j+1],kind=manifest.kinds[k];
    const title=a?.title||b?.title||English.title(name,kind,line);
    const tag=manifest.shortcuts[raw]||'';
    const role=isSubmittedMain(tag||sol)?'main':b?.mode==='solution'?(kind==='instance'?'instance':'proof'):'other';
    const label=role==='main'?tag+' · Main result':role==='proof'?'Submitted proof':role==='instance'?'Submitted construction':English.kindName(kind);
    const key=norm([id,sol,raw,tag,line,'L'+line,name,a?.name,kind,path,title,volume.title,plainWords(a?.body||b?.body),plainWords(a?.proof),plainWords(b?.proof)].join(' '));
    return {id,sol,title,tag,line,label,role,name,volume,key};
  });
}
function challengeMatch(row,q,role,volume){
  return (!volume||row.volume.number===+volume)&&(!role||row.role===role||role==='submitted'&&row.role!=='other')&&
    q.every(w=>/^g\d{3}$/.test(w)?row.tag.toLowerCase()===w:row.key.includes(w));
}
async function challengePage(){
  const rows=await challengeRows();
  const count=role=>rows.filter(r=>challengeMatch(r,[],role,'')).length;
  const byVolume=new Map();
  for(const r of rows)byVolume.set(r.volume.number,(byVolume.get(r.volume.number)||0)+1);
  const roles=[['submitted','All submitted arguments'],['main','Main results'],['proof','Other submitted proofs'],['instance','Submitted constructions'],['other','Entries without a placeholder']];
  const filters=`<select data-role aria-label="Filter by argument"><option value="">All entries</option>${roles.map(([k,label])=>`<option value="${k}">${label} (${number(count(k))})</option>`).join('')}</select>
    <select data-volume aria-label="Filter by solution volume"><option value="">All solution volumes</option>${volumes.filter(v=>byVolume.has(v.number)).map(v=>`<option value="${v.number}">${roman[v.number]} · ${esc(v.title)} (${number(byVolume.get(v.number))})</option>`).join('')}</select>`;
  const title='Challenge statements and solutions';
  const body=crumb([entryRef('main-results','Main Results')])+pageHead('Specification',title,`Browse all ${number(rows.length)} entries in the order of Challenge.lean. For each of its ${number(count('submitted'))} placeholders, the English statement is followed by the argument from the submitted solution. The Lean source is folded below.`)+
    `<p class="locator">${moduleRef(2911,'Read in file order →')} ${entryRef('concordance','Compare the 3,858 target names →')}</p>
     <section id="challenge-index" aria-label="Challenge entries">${listQuery('Search English notes, names, or tags…',filters)}</section>`;
  return {title,body,view:'tags',bind(){
    const box=$('#challenge-index'),search=box.querySelector('[data-filter]'),role=box.querySelector('[data-role]'),volume=box.querySelector('[data-volume]');
    search.value=challengeFilters.text;
    role.value=challengeFilters.role;volume.value=challengeFilters.volume;
    bindList(box,{rows,noun:'entry',filters:[role,volume],size:24,startPage:challengeFilters.page,
      count:list=>units(list.length,'entry','entries'),
      onPage:page=>Object.assign(challengeFilters,{text:search.value,role:role.value,volume:volume.value,page}),
      matches:(row,q)=>challengeMatch(row,q,role.value,volume.value),
      html:r=>`<div class="row module-row challenge-row"><div>
        <strong>${esc(r.label)} · L${r.line}</strong>
        <h3>${entryRef(r.id,r.title)}</h3><small>${printed(r.name)} · Volume ${roman[r.volume.number]}</small>
        </div><a class="answer-link" href="#${r.sol}" aria-label="Open the solution for ${esc(r.title)}">Solution ${arrow}</a></div>`
    });
  }};
}

async function concordancePage(){
  const rows=await dataFile('concordance.pack');
  const counts={};
  for(const [,kind] of rows)counts[kind]=(counts[kind]||0)+1;
  const status=rows.filter(r=>r[5].length).length;
  const body=crumb([entryRef('main-results','Main Results')])+
    pageHead('Specification and solution','Challenge concordance','The comparator names 29 main results, 492 auxiliary declarations and 3,337 generated proofs. Its order is preserved here.')+
    `<article class="overview"><p>Each name is linked to its written declaration in ${moduleRef(2911,'Challenge.lean')}. The ${entryRef('challenge','index of all 5,231 entries')} also includes declarations outside the comparator list. A generated proof is shown with its parent. An instance introduced by <code>deriving</code> is linked to the corresponding command. Placeholders in the specification carry no proof.</p>
    <p>${number(status)} of ${number(rows.length)} names have a matching solution header or parent in this edition. Links follow written names or the signatures of anonymous instances. The generated terms and elaborated types still need separate verification.</p></article>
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
  const specId=entryId(2911,k),spec=(await noteData(2911)).find(e=>e.id===specId);
  const specText=spec?{...spec,proofTitle:argumentHeading(spec),
    proof:spec.proof||(spec.placeholder?'<p>The specification uses a placeholder. The submitted solution follows below.</p>':'')}:parentNote;
  const list=await Promise.all(solutions.map(pairedSolution));
  const next=n=>n>0&&n<=rows.length?['c-'+n,'Target '+n]:null;
  return {title:'Target '+pos+' · '+name,view:'tags',body:crumb([entryRef('main-results','Main Results'),entryRef('concordance','Challenge concordance')])+
    `<article class="single-target"><div class="eyebrow">Target ${number(pos)} <i></i> ${targetKind[role]}</div>
      <h1>${esc(specText.title)}</h1>
      ${role==='generated'?`<p>The comparator names an auxiliary proof generated for <code>${printed(name.split('._proof_')[0])}</code>. The excerpts locate the enclosing declaration. The numbered proof has no separate written declaration at this location.</p>`:''}
      ${derive?`<p>The corresponding instance comes from the <code>deriving</code> clause of <code>${printed(parent)}</code> at line ${derive}.</p>`:''}
      <h2>Specification</h2>
      <div class="mathematical-note generated"><div class="eyebrow">${spec?editorialCaption:specText.shared?'Shared expository note':'Automatic English rendering'}</div>${englishParts(specText)}${sharedNotice(specText.shared)}
      <p class="target-name">${printed(name)}</p>
      <p>${entryRef(specId,parent)} · ${pin(m,line,end,'Challenge.lean, '+(line===end?'line '+line:'lines '+line+'–'+end))}</p>
      </div>
      <h2>${role==='main'?'Submitted result':role==='generated'?'Enclosing solution declaration':'Matching solution'}</h2>
      ${list.length?list.join(''):'<p>No matching solution header has been located in the checked source files.</p>'}
      ${textPanel(m,line,end,false,'Lean specification')}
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
