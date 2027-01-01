// Run the same renderers as GitHub Pages against static files, with Node.js 22+.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const linkFixture=process.argv.find(s=>s.startsWith('--mentions='))?.slice(11);
const elements=new Map();
function get(selector){
  if(selector==='canvas'||selector==='aside [aria-current]')return null;
  if(!elements.has(selector))elements.set(selector,{
    innerHTML:'',value:'',dataset:{},setAttribute(){},removeAttribute(){},focus(){},
    scrollIntoView(){},addEventListener(){},querySelector:get,querySelectorAll:()=>[]
  });
  return elements.get(selector);
}
const api=vm.createContext({
  window:{addEventListener(){},scrollTo(){}},location:{hash:''},setTimeout,clearTimeout,
  crypto,TextEncoder,TextDecoder,atob,btoa,DecompressionStream,Response,
  fetch:async name=>{
    name=name.replace(/\?v=[0-9a-f]{12}$/,'');
    assert(/^library\/[a-zA-Z0-9./_-]+$/.test(name)&&!name.includes('..'),name);
    if(linkFixture&&/^library\/(?:(uses|mentions)\/|mathlib\.pack$)/.test(name))return new Response(fs.readFileSync(path.join(linkFixture,name.slice(8))));
    return new Response(fs.readFileSync(path.join(__dirname,name)));
  },
  document:{querySelector:get,querySelectorAll:()=>[],getElementById:id=>id?get('#'+id):null,addEventListener(){}}
});
for(const [,file] of read('index.html').matchAll(/<script defer src="([\w.\/-]+\.js)(?:\?[^"]*)?"/g)){
  vm.runInContext(read(file),api,{filename:file});
}
const {volumes,tags,chapters,fields,notes,directory,revision,reverse,edition,moduleNotes,allDivisions}=
  vm.runInContext('({volumes,tags,chapters,fields,notes,directory,revision,reverse,edition,moduleNotes,allDivisions})',api);
// Limit checks to one bar, including nested proof and source panels. A link
// elsewhere on the page cannot stand in for a missing control in this row.
function checkEntryBar(html,id,located){
  const start=html.indexOf('<div class="entry-bar">');
  assert(start>=0,id+' missing entry bar');
  let depth=0;
  for(const tag of html.slice(start).matchAll(/<\/?div\b[^>]*>/g)){
    depth+=tag[0][1]==='/'?-1:1;
    if(depth)continue;
    const bar=html.slice(start,start+tag.index);
    const meta=bar.indexOf(located?'class="book-foot"':'class="entry-meta"');
    const tools=bar.indexOf('class="entry-tools"');
    assert(tools>=0&&meta>tools,id+' missing tools or links');
    const controls=bar.slice(tools,meta),links=bar.slice(meta);
    assert(controls.includes('class="source-box"'),id+' missing source');
    assert(links.includes('data-direct')&&links.includes('Permalink'),id+' missing permalink');
    if(located)assert(links.includes('href="#s-'),id+' missing section link');
    if(located||id.startsWith('G')){
      for(const side of ['out','in'])assert(controls.includes('data-book-links="'+side+'"'),id+' missing '+side);
      if(!located||html.includes('class="book-proof"')){
        assert(bar.slice(0,tools).includes('class="book-proof"'),id+' proof outside row');
      }
    }
    return;
  }
  assert.fail(id+' unclosed entry bar');
}
async function test(){
  if(linkFixture)edition.mentions=JSON.parse(fs.readFileSync(path.join(linkFixture,"mentions.json")));
  const manifest=await api.inventory();
  const book=vm.runInContext('monograph',api);
  const escapeHeading=vm.runInContext('esc',api);
  assert.equal(manifest.revision,revision);
  assert.equal(edition.revision,revision);
  assert.equal(chapters.length,4);
  assert.equal(fields.length,7);
  assert.deepEqual(Array.from(chapters[0].sections.slice(0,2),s=>s.id),['representation','fields']);
  assert.equal((api.openingDefinition().match(/class="field"/g)||[]).length,7);
  const guideLinks=vm.runInContext('guideLinks',api);
  assert(guideLinks.size>70,'Missing mathematical references in the shtuka chapters');
  for(const [key,readers] of guideLinks){
    const model=await api.moduleData(Number(key.slice(1,7)));
    assert(model.headers[Number(key.slice(8))-1],key);
    for(const section of readers)assert(notes.has(section),section);
  }
  for(const mode of ['inline','page']){
    const example=await vm.runInContext("Book.single('X003709N00002','"+mode+"')",api);
    const heading=(mode==='inline'?example:example.body).match(/<h[13] class="book-byline">([\s\S]*?)<\/h[13]>/)?.[1]||'';
    assert.match(heading,/Notation 1\.1\.2<\/strong>\s*<a [^>]*>\[X003709N00002\]<\/a>\s*<strong class="entry-title">The absolute Galois group of the rationals<\/strong>/);
    assert(!heading.includes('book-status')&&!heading.includes('book-review'));
    const out=await vm.runInContext("Book.single('X003352N00002','"+mode+"')",api);
    const body=mode==='inline'?out:out.body;
    assert.match(body,/<strong class="entry-kind">Notation 1\.1\.2<\/strong>\s*<a class="tag-id" href="#X003352N00002" data-direct [^>]*>\[X003352N00002\]<\/a>/);
    assert.match(body,/<div class="entry-tools">\s*<details class="source-box"[^>]*>[\s\S]*?data-book-links="out"[^>]*>[\s\S]*?data-book-links="in"/);
  }
  assert.equal(volumes.length,15);
  assert.equal(volumes.flatMap(v=>v.sections).length,190);
  assert.equal(volumes.flatMap(v=>v.sections).reduce((n,d)=>n+d[2],0),129496);
  const selections=Object.values(edition.divisions).filter(d=>d.selection);
  assert.equal(selections.length,186);
  assert.equal(selections.filter(d=>['Theorem','Lemma','Corollary','Proposition'].includes(edition.notes[d.selection][2])).length,176);
  assert.equal(Object.keys(tags).length,45);
  assert.equal(Object.keys(tags).filter(k=>k.startsWith('G')).length,29);
  assert.equal(directory.length,new Set(directory.map(d=>d.id)).size);
  const core=new Set(['proof-map','proof-uses','proof-shared','challenge-statements',...Object.keys(tags).filter(k=>k.startsWith('G')).flatMap(k=>['map-'+k,'trace-'+k]),'home','main-results','topics','survey','tags','guide-G026','volumes','group-G','group-S','group-W','group-A',...volumes.map(v=>'book-'+v.number),...directory.map(x=>x.id)]);
  const {survey,resultGroups}=vm.runInContext('({survey,resultGroups})',api);
  const sections=await vm.runInContext("dataFile('book/where.pack')",api);
  const names=vm.runInContext('Array.from(problemById.values())',api);
  assert.deepEqual([...new Set(names.map(x=>x.tag).filter(k=>k.startsWith('G')))].sort(),Object.keys(tags).filter(k=>k.startsWith('G')).sort());
  for(const {id,name,scope,tag,source,idea} of names){
    assert(name&&scope&&/^problem-[a-z-]+$/.test(id),id);
    const support=Array.from((idea||'').matchAll(/\]\(#([^)]+)\)/g),m=>m[1]);
    if(tag.startsWith('X'))assert(idea&&support.some(k=>k!==tag),'Missing argument '+id);
    for(const dest of [tag,source,...support].filter(Boolean)){
      if(Object.hasOwn(survey,dest))continue;
      if(dest.startsWith('Challenge.lean#L')){
        const [,a,b]=dest.match(/#L(\d+)(?:-L(\d+))?$/);
        assert(+a>=1&&+(b||a)>=+a&&+(b||a)<=(await api.moduleData(2911)).lines,dest);
      }else{
        assert(/^X\d{6}N\d{5}$/.test(dest),dest);
        assert((await api.moduleData(+dest.slice(1,7)))?.headers[+dest.slice(8)-1],dest);
      }
    }
  }
  const {bridges,sharedSteps,evidence,model}=vm.runInContext('ResultsMap',api);
  const {nodes,bands}=model();
  for(const [key,n] of nodes){
    assert(n.name&&n.name!=='undefined',key);
    assert(n.kind==='concept'||n.prior.length,key+' has no inputs');
    assert(n.kind==='result'||n.next.length,key+' has no outputs');
  }
  for(const {edges} of bands)for(const {a,b,parts} of edges){
    if(b.kind==='result'&&a.kind!=='result')assert(parts.length,a.key+' needs a result part');
    for(const i of parts)assert(survey[b.key].parts[i-1],a.key+' → '+b.key+' part '+i);
  }
  assert.deepEqual(Array.from(nodes.values()).filter(n=>n.kind==='result').map(n=>n.key).sort(),Object.keys(tags).filter(t=>t.startsWith('G')).sort());
  for(const [id,refs] of Object.entries(evidence)){
    assert(nodes.get(id).kind==='shared');
    for(const [ref,label] of refs)assert(label&&(await api.moduleData(+ref.slice(1,7))).headers[+ref.slice(8)-1],ref);
  }
  for(const [ref,label,ids] of [...bridges,...sharedSteps()]){
    assert(label&&label!==ref&&ids.length>=2&&ids.every(id=>id[0]==='G'&&tags[id]),ref);
    assert(/^X\d{6}N\d{5}$/.test(ref)&&(await api.moduleData(+ref.slice(1,7))).headers[+ref.slice(8)-1],ref);
  }
  const sequence=Object.values(resultGroups).flatMap(row=>row[3]);
  assert.deepEqual(sequence.slice().sort(),Object.keys(tags).sort());
  assert.deepEqual(Object.keys(survey).sort(),Object.keys(tags).sort());
  assert.equal(sequence[0],'G026');
  for(const key of Object.keys(resultGroups))core.add('group-'+key);
  for(const [id,r] of Object.entries(survey)){
    assert(r.title && r.lead && r.links.length>=2,id);
    const text=id[0]==='G'?api.surveyBody(id):api.readingLinks(id);
    if(id[0]==='G'){
      assert.equal(r.section,sections[+manifest.aliases[id].slice(1,7)][0],id);
      assert(text.includes(tags[id].name)&&text.includes('href="#c-'+Number(id.slice(1))+'"'),id);
      for(const path of tags[id].links)assert(text.includes(api.url(path)),id+' '+path);
      assert(text.includes('href="#s-'+r.section+'"'),id);
      assert(r.setup.length && r.parts.length && r.idea.length>=2,id);
      assert(text.includes(api.paragraphs(r.setup)),id+' setup');
      assert.equal((text.match(/class="theorem-part"/g)||[]).length,r.parts.length,id);
      const order=['class="result-setup"','class="result-theorem"','class="result-idea"','class="reading-links"','class="full-reading"'].map(s=>text.indexOf(s));
      assert(order.every((offset,i)=>offset>=0&&(!i||offset>order[i-1])),id+' reading order');
      const body=text.slice(order[1],order[2]);
      let pos=0;
      for(const {title,statement} of r.parts){
        assert(title&&statement.length,id);
        const block=api.paragraphs(statement);
        pos=body.indexOf(block,pos);
        assert(pos>=0,id+' '+title);
        pos+=block.length;
      }
      assert(text.includes('Idea of the proof')&&text.includes('Full statement and proof'),id);
      assert(api.paragraphs(r.idea).includes('href="#X'),id);
    }
    assert(!/\]\(|\$\$|undefined/.test(text),id);
    for(const [sid,tag] of r.links){
      assert(book.heads[sid]&&sections[+tag.slice(1,7)][0]===sid,id+' '+tag);
      assert(text.includes('href="#s-'+sid+'"'));
    }
    for(const [,tag] of text.matchAll(/href="#(X\d{6}N\d{5})"/g))
      assert((await api.moduleData(+tag.slice(1,7))).headers[+tag.slice(8)-1],id+' '+tag);
  }
  const routes=new Set([...core,...[...moduleNotes.keys()].flatMap(i=>['read-'+i,'m-'+String(i).padStart(6,'0')]),
    'imports-47635','imports-51286','m-015828-6','E015828L000210','c-1','c-26','c-30','c-3858','m-000000','m-000015-2','m-000331','m-000277','E000277L000105','m-002911','m-002911-374','m-129496','X000000N00001','X047635N00006F04','X002911N05231']);
  for(const i of new Set([...edition.exports.withoutHeaders,...Object.keys(edition.moduleGuides),8,15379,47950,111859]))
    routes.add('m-'+String(i).padStart(6,'0'));
  for(const i of [1419,1420,5231])routes.add('X002911N'+String(i).padStart(5,'0'));
  const pageCapacity=vm.runInContext('expositoryLength',api);
  for(const [i,ids] of moduleNotes){
    for(let n=2;n<=Math.ceil(ids.length/pageCapacity);n++)routes.add('read-'+i+'-'+n);
  }
  if(process.argv.includes('--comparisons')){
    for(let j=1;j<=3858;j++)routes.add('c-'+j);
  }
  const links=new Set(),refs=new Set(),pages=new Map();
  // RegExp captures and slices can retain the HTML for an entire route. Keep
  // only the distinct addresses alive during the book-wide rendering pass.
  function remember(set, address) {
    if (!set.has(address)) set.add(Buffer.from(address).toString());
  }
  const uncheckedVolumes=new Set([0,...volumes.map(v=>v.number)]);
  const validate=async id=>{
    api.location.hash='#'+id;
    await api.route();
    const html=get('#main').innerHTML;
    assert(/<h1(?: |>|$)/.test(html)&&!/Page not found|Unable to open this page|>undefined</.test(html),id+' '+html.slice(0,310));
    assert(!/\[[^\]]+\]\(#[a-z-]+\)/.test(html),'Unresolved citation '+id);
    if(notes.has(id)&&notes.get(id).chapter.id!==id||/^(group|div|book)-/.test(id))assert(html.includes('id="'+id+'"'),'No target '+id);
    for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
      if(href.startsWith('#'))remember(refs,href.slice(1));
      else{
        const u=new URL(href);
        if(href==='https://github.com/yuluo-math/shtuka_over_Z#contribute')continue;
        assert.equal(u.origin,'https://github.com');
        if(u.pathname.startsWith('/leanprover-community/mathlib4/')){
          assert(u.pathname.startsWith('/leanprover-community/mathlib4/blob/'+edition.mentions.mathlib.revision+'/Mathlib/')&&u.hash,href);
        }else assert(u.pathname.includes('/constantterm/gln/')&&u.pathname.includes(revision),href);
        if(u.hash)assert(/^#L\d+(-L\d+)?$/.test(u.hash),href);
        remember(links,href);
      }
    }
    assert(!html.includes('Reading path'));
    assert(!/<details class="source-box"[^>]*\sopen(?:\s|>)/.test(html),'Unfolded source on '+id);
    const volume=id.startsWith('s-')?Number(id.slice(2).split('.')[0]):null;
    for(const section of html.split('<section class="mathematical-note').slice(1)){
      if(section.startsWith(' book-entry"')&&uncheckedVolumes.delete(volume)){
        checkEntryBar(section.split('<section class="entry-supplement"',1)[0],id,true);
      }
      const body=section.indexOf('class="note-body"'),proof=section.indexOf('class="argument"'),source=section.indexOf('class="source-box"');
      assert(body!==-1&&source>body,'Statement must precede source on '+id);
      if(proof!==-1)assert(proof>body&&proof<source,'Proof must follow statement and precede source on '+id);
    }
    if(id.startsWith('div-')||id.startsWith('s-')){
      const ids=id.startsWith('s-')?[id.split('-')[1]]:book.legacy[id.slice(4)];
      assert(ids?.length,id);
      assert(html.includes('>Lean source files <small>'),id);
      assert(!html.includes('<h2>Modules</h2>'),id);
      if(ids.length===1){
        const head=book.heads[ids[0]];
        assert(html.includes('Main objective.'),id);
        const headings=head.subheadings?.map(([,title])=>title)??['Background and notation'];
        assert(headings.length>0,id);
        let previousHeading=-1;
        for(const heading of headings){
          const index=html.indexOf('<h3>'+escapeHeading(heading)+'</h3>',previousHeading+1);
          assert(index>previousHeading,id+' missing or misplaced introduction heading '+heading);
          previousHeading=index;
        }
        assert(html.includes('Expand all proofs')&&html.includes('Collapse all proofs'),id);
        if(head.count){
          const row=html.indexOf('class="mathematical-note book-entry"');
          assert(row>=0&&row<html.indexOf('>Lean source files <small>'),id);
          assert(html.includes('<summary>Lean code')&&html.includes('<summary>Dependencies</summary>')&&html.includes('<summary>Used by</summary>'),id);
        }
      }else for(const sid of ids)assert(html.includes('href="#s-'+sid+'"'),id);
    }
    if(/^m-\d{6}$/.test(id)){
      const i=+id.slice(2);
      if(edition.exports.withoutEntries.includes(i)){
        const english=html.indexOf('class="note-body');
        assert(english>0&&english<html.indexOf('class="source-box"'),id);
      }
      if(edition.exports.files.includes(i))assert(html.includes('id="reexports"'),id);
      if(edition.moduleGuides[i])assert(html.includes(edition.moduleGuides[i]),id);
    }
    if(id==='m-015828-6'||id==='E015828L000210')assert(html.includes('id="note-U015828EXAMPLE"'),id);
    if(id==='imports-51286'||id==='imports-47635'){
      assert(html.includes('id="focus-list"')&&html.includes(id==='imports-51286'?'4,843':'3,204'),id);
      const root=+id.split('-')[1];
      const {rows}=edition.focus[root];
      assert.equal(rows.length,root===51286?128:90);
      for(const [i,d,total,covered,proofs,extras,more] of rows){
        assert.equal(total,covered,'Missing note for '+i);
        assert.equal(extras,more,'Missing example for '+i);
        assert(edition.titles[i]&&(!total?edition.moduleGuides[i]:moduleNotes.has(i)));
      }
    }
    if(id==='X000000N00001'){
      assert(html.includes('is integrable')&&html.includes('class="argument"')&&html.includes('Lean source'));
      assert(!html.includes('<pre class="lean"'));
    }
    if(id==='m-000015-2')assert(html.includes('href="#m-000015"')&&html.includes('href="#m-000015-3"'));
    if(id==='m-002911-374')assert(html.includes('X002911N05231'));
    if(/^read-/.test(id)){
      const [,moduleNo,page='1']=id.split('-');
      const tags=moduleNotes.get(+moduleNo).slice((page-1)*pageCapacity,page*pageCapacity);
      for(const tag of tags)assert(html.includes('id="note-'+tag+'"'),id+' missing '+tag);
    }
    if(id==='find-notes'){
      const index=await api.englishIndex();
      assert.equal(index.length,Object.keys(edition.notes).length);
      assert(index.every(r=>r.s&&(r.volume>0||r.i===2911)));
      assert.equal(index.filter(r=>api.noteMatches(r,['x048655n00001'],'name','11')).length,1);
      const words=api.noteTerms('“integral trace”');
      assert.equal(words.length,1);
      assert(index.some(r=>api.noteMatches(r,words,'argument','11')));
      assert(get('.list-results').innerHTML.includes('data-note-preview'));
      assert.match(api.noteQuote('f\x01n\x03 and ℤₚ < 3',['zp']),/f<sub>n<\/sub> and <mark>ℤₚ<\/mark> &lt; 3/);
      assert.match(api.noteQuote('a\x02b\x01i\x03\x03',['i']),/<mark><sup><sub>i<\/sub><\/sup><\/mark>/);
      assert(!api.noteQuote('<img src=x>',['img']).includes('<img'));
    }
    if(id==='shtuka-files'){
      const all=api.shtukaDirectories(),files=all.flatMap(d=>d.files);
      assert.equal(new Set(files.map(f=>f.i)).size,453);
      assert.equal(files.reduce((n,r)=>n+r.total,0),7832);
      assert.equal(files.reduce((n,r)=>n+r.theorems,0),6311);
      assert(get('.file-groups').innerHTML.includes('href="#m-051286"'));
      assert.equal(api.shtukaMatches(all,'Theta/Matrix/AverageCount.lean').flatMap(g=>g.files)[0].i,53944);
      assert(api.shtukaMatches(all,'X047635N00007').length);
      assert.equal(api.shtukaMatches(all,'LangTheoremOverIntegers').flatMap(g=>g.files)[0].i,48655);
      assert.equal(api.shtukaMatches(all,'no-match-xyz9876543').length,0);
    }
    if(id==='challenge'){
      assert(html.includes('id="challenge-index"')&&html.includes('5,231')&&html.includes('516'),id);
      assert(get('.list-results').innerHTML.includes('#X002911N00001'),id);
      assert(get('.list-status').textContent.includes('5,231 entries'),id);
    }
    if(/^c-\d+$/.test(id)&&edition.paired){
      assert(html.includes('Lean specification')&&html.includes('Lean source')&&html.includes('Open this result separately'),id);
      assert(html.indexOf('class="paired-solution"')<html.indexOf('class="source-box"'),id);
      assert(html.includes('paired-solution')&&!html.includes('No matching solution'),id);
      if(+id.slice(2)<=29)assert(/placeholder/.test(html)&&html.includes('Proof status'),id);
    }
    if(chapters.some(c=>api.chapterId(c)===id))assert(html.includes('Lean source for this chapter'),id);
    if(id==='notes'&&edition.mentions?.entries)assert(html.includes('Coverage of the English edition'));
    if(['home','volumes','topics','tags','main-results'].includes(id)||Object.hasOwn(tags,id)){
      assert(html.includes('>Main Results</h2>')&&html.includes('id="home"')&&!/tag index/i.test(html));
      assert(html.indexOf('id="main-results"')<html.indexOf('id="volumes"'));
      assert.deepEqual(Array.from(html.matchAll(/data-main-tag="(G\d{3})"/g),m=>m[1]),Object.keys(tags).filter(t=>t.startsWith('G')).sort());
      assert(html.includes('href="#topics"')&&html.includes('id="topics"'));
      assert.deepEqual([...html.matchAll(/<details class="result" id="([GSAW]\d{3})">/g)].map(m=>m[1]),sequence);
    }
    if(id==='home'||id==='volumes'){
      const sections=Array.from(html.matchAll(/<details id="book-(\d+)" class="book" open>([\s\S]*?)<\/details>/g));
      assert.equal(sections.length,volumes.length);
      for(const [i,[,bookNum,body]] of sections.entries()){
        assert.equal(+bookNum,volumes[i].number);
        assert(body.includes('<h2><a href="#vol-'+bookNum+'"'),bookNum);
        const targets=Array.from(body.matchAll(/href="#ch-([\d.]+)"/g),m=>m[1]);
        assert.equal([...new Set(targets)].join(','),book.volumes[i+1].map(c=>c.id).join(','));
        for(const c of book.volumes[i+1])for(const sid of c.sections)assert(body.includes('href="#s-'+sid+'"'));
      }
      for(const c of chapters)assert(html.includes('href="#'+api.chapterId(c)+'"'));
    }
    if(id==='guide-G026')pages.set('G026',html);
    else if(id!=='G026'&&notes.has(id)&&notes.get(id).chapter.id===id)pages.set(id,html);
  };
  const tree=api.contentsTree();
  for(const [id,h] of Object.entries(book.heads)){
    if(h.steps)assert(tree.includes('data-steps="'+id+'"'),'Missing submenu for '+id);
  }
  for(const chapter of chapters)for(const s of chapter.sections)assert(tree.includes('href="#'+s.id+'"'));
  for(const [id] of fields)assert(tree.includes('href="#'+id+'"'));
  for(const sid of Object.keys(book.heads))if(sid[0]!=='0')assert(tree.includes('href="#s-'+sid+'"'));
  for(const id of ['main-results',...volumes.map(v=>'vol-'+v.number)])assert(tree.includes('href="#'+id+'"'));
  for(const id of [...Object.keys(tags),...Object.keys(manifest.aliases).filter(k=>!Object.hasOwn(tags,k))]){
    const body=await api.citationBody(id);
    const start=body.indexOf('class="note-body"'),source=body.indexOf('class="source-box"'),proof=body.indexOf('class="argument"');
    assert(start>=0&&source>start,id);
    if(proof>=0||id.startsWith('G'))assert(proof>start&&proof<source,id);
    if(Object.hasOwn(tags,id)){
      checkEntryBar(body,id,false);
      const panels=[...body.matchAll(/data-file="(\d+)" data-start="(\d+)" data-end="(\d+)"/g)];
      const sources=tags[id].links;
      assert.equal(panels.length,sources.length,id);
      for(const [,i,a,b] of panels){
        const m=await api.moduleData(+i);
        assert(+a>0&&+a<=+b&&+b<=m.lines,id);
        assert(sources.includes(m.path+'.lean#L'+a+(b===a?'':'-L'+b)),id+' '+a+' '+b);
      }
      assert(!/<details class="source-box"[^>]*\sopen(?:\s|>)/.test(body));
    }
  }
  const challenge=await api.challengeRows();
  assert.equal(challenge.length,5231);
  const direct=challenge.filter(row=>edition.notes[row.id]).length;
  assert.equal(direct,edition.coverage.writtenSpecs);
  assert.equal(direct+edition.coverage.shared,5231);
  assert.equal(challenge.filter(row=>edition.notes[row.sol]).length,5231);
  assert.equal(edition.coverage.matched,5231);
  assert.equal(edition.coverage.pairedProofs,516);
  for(const id of routes)await validate(id);
  assert.deepEqual([...uncheckedVolumes],[],'Missing entry bar sample in a volume or the appendix');
  for(const id of [...refs].sort()){
    if(core.has(id)||/^imports-(47635|51286)$/.test(id)||id.startsWith('U')&&edition.notes[id])continue;
    if(/^m-\d{6}(-\d+)?$|^read-\d+(-\d+)?$/.test(id)){assert(await api.moduleData(+id.split('-')[1]),id);continue}
    if(/^c-\d+$/.test(id)){assert(+id.slice(2)>=1&&+id.slice(2)<=3858);continue}
    if(/^E\d{6}L\d{6}$/.test(id)){
      const meta=await api.moduleData(+id.slice(1,7));assert(meta&&+id.slice(8)<=meta.lines,id);continue;
    }
    if(/^s-[\d.]+-\d+$/.test(id)){
      const [,sid,step]=id.split('-');assert(book.heads[sid]?.steps>=Number(step),id);continue;
    }
    const k=manifest.aliases[id]||id;
    assert(/^X\d{6}N\d{5}$/.test(k),id);
    assert((await api.moduleData(+k.slice(1,7)))?.headers[+k.slice(8)-1],id);
  }
  for(const [id,from] of reverse){
    const page=pages.get(notes.get(id).chapter.id);
    for(const ref of from)assert(page.includes('href="#'+ref+'">'+notes.get(ref).title+'</a>'),ref);
  }
  for(const [query,dest] of [['g026','G026'],['theoremD','theorem-d'],['Frobenius','frobenius'],['Results.weight_monodromy_theorem','G014'],['11.02','div-11.02'],['M007','M007']]){
    get('#search input').value=query;
    api.search();
    assert(get('#hits').innerHTML.startsWith('<a href="#'+dest+'"'),query);
  }
  for(const [query,dest] of [['ShtukaOf','X047635N00006'],['Results.weight_monodromy_theorem','G014'],['representation_has_shtuka','X047635N00007']]){
    const res=await api.nameResults(query,0,80,()=>true);
    assert(res.some(r=>r.id===dest),query);
  }
  for(const i of new Set([2911,...Object.keys(edition.notes).slice(0,4).map(k=>edition.notes[k][0]),47635,129495])){
    const m=await api.moduleData(i);
    const source=await api.textOf(m);
    assert(source.length);
  }
  const ids=[...allDivisions.keys()];
  for(const d of ids){
    const obj=await vm.runInContext("dataFile('divisions/"+d+".pack')",api);
    assert(obj.rows.length===allDivisions.get(d).row[2],d);
    for(const index of new Set([0,obj.rows.length-1])){
      const row=obj.rows[index],mod=await api.moduleData(row[0]);
      assert.equal(mod.div,d);
      assert.equal(mod.headers.length,row[3]+row[4]);
    }
  }
  console.log(routes.size+' routes, '+refs.size+' linked addresses, '+links.size+' distinct pinned URLs, '+Object.keys(edition.notes).length+' English entries. All tests passed.');
}
module.exports={api,get,edition};
if(require.main===module)test().catch(error=>{console.error(error);process.exitCode=1});
