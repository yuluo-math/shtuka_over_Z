const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const read=file=>fs.readFileSync(file,'utf8');
const errors=[],vc=new VirtualConsole();
vc.on('jsdomError',e=>{if(!String(e).includes('Could not parse CSS'))errors.push(String(e).slice(0,250))});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const d=new JSDOM(read('index.html'),{url:'https://yuluo-math.github.io/shtuka_over_Z/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
const w=d.window,doc=w.document,$=s=>doc.querySelector(s),all=s=>[...doc.querySelectorAll(s)];
const narrow=Object.assign(new w.EventTarget(),{matches:false,media:'(max-width: 960px)'});
w.matchMedia=query=>query===narrow.media?narrow:Object.assign(new w.EventTarget(),{matches:false,media:query});
w.HTMLElement.prototype.scrollIntoView=()=>{};w.scrollTo=()=>{};
Object.defineProperty(w,'crypto',{value:crypto});
Object.assign(w,{TextDecoder,TextEncoder,DecompressionStream,Response,fetch:async name=>new Response(fs.readFileSync(name.split('?')[0]),{status:200})});
w.HTMLCanvasElement.prototype.getContext=()=>null;
// Without IntersectionObserver jsdom eagerly typesets even closed details.
// For the 29-result sweeps render the headings, first paragraphs, map
// labels and the full G026 result. Leave closed reading panels deferred.
// The other tests keep the eager path for inline passages and full sections.
if(['--targets','--maps','--feedback'].includes(process.argv[2]))w.IntersectionObserver=class{
 constructor(callback){this.callback=callback}
 observe(target){
  if(target.closest('.challenge-result>summary,[data-main-tag="G026"],.pm-title,.pm-label,.pm-text')||target.matches('.result-setup>h3+p')){
   queueMicrotask(()=>this.callback([{target,isIntersecting:true}]));
  }
 }
 unobserve(){}
 disconnect(){}
};
const vm=require('node:vm'),ctx=d.getInternalVMContext();
for(const el of all('script[defer]')){const file=el.getAttribute('src').split('?')[0];vm.runInContext(read(file),ctx,{filename:file})}
async function until(s,root=doc){
 for(let i=0;i<130;i++){
  const el=root.querySelector(s);
  if(el)return el;
  await wait(60);
 }
 throw Error('missing '+s+' '+$('#main').textContent.slice(0,185)+' '+errors);
}
const click=s=>{const a=$(s);assert(a,s);a.click();return a};
const visible=el=>!!el&&el.isConnected&&!el.closest('[hidden]');
// A native anchor changes the hash before the reader handles the event.
// Wait for the actual route so a still-mounted previous view cannot pass.
async function navigate(hash,action){
 assert.notEqual(w.location.hash,hash);
 await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('No hash change to '+hash+' from '+w.location.hash)),3000);
  w.addEventListener('hashchange',()=>{clearTimeout(timer);resolve()},{once:true});
  action();
 });
 assert.equal(w.location.hash,hash);
}
function pane(key){
 assert.deepEqual(all('.home-links a[aria-current]').map(a=>a.hash),['#'+key]);
 const views={'main-results':'.challenge-index',topics:'.problem-index',survey:'.survey-pane',volumes:'#volumes'};
 for(const [id,s] of Object.entries(views))assert.equal(!$(s).closest('[hidden]'),id===key,id);
 const withMap=key==='main-results'||key==='proof-map';
 const individual=key==='proof-map'&&/^#map-G\d{3}$/.test(w.location.hash);
 assert.equal(visible($('#proof-map')),withMap,'Proof map pane');
 assert.equal(visible($('#proof-map #results-map')),withMap&&!individual,'Combined results map');
 assert.equal(visible($('#map-picker')),individual,'Individual map picker');
}
async function browse(key){
 await navigate('#'+key,()=>click('.home-links a[href="#'+key+'"]'));
 pane(key);
}
const rail=key=>'#rail-index .rail-title>a[href="#'+key+'"]';
function disclosure(title,open){
 const a=$(title),button=a?.nextElementSibling;
 assert(button?.matches('.rail-toggle,[data-sections]'),title);
 assert(!a.hasAttribute('aria-controls')&&!a.hasAttribute('aria-expanded'));
 const panel=doc.getElementById(button.getAttribute('aria-controls'));
 const before=w.location.hash,content=$('#main').firstElementChild;
 assert.equal(button.getAttribute('aria-expanded'),String(!panel.hidden));
 if(button.getAttribute('aria-expanded')!==String(open))button.click();
 assert.equal(button.getAttribute('aria-expanded'),String(open));
 assert.equal(panel.hidden,!open);
 assert.equal(w.location.hash,before);
 assert.equal($('#main').firstElementChild,content);
 return panel;
}
async function chapter(cid,selector){
 const hash='#ch-'+cid;
 await navigate(hash,()=>click(selector+'[href="'+hash+'"]'));
 await until('.reading .book-sections>li>a[href="#s-'+cid+'.1"]');
 assert($('.reading .pagehead h1')&&!$('#main .passage'));
 assert($(rail('ch-'+cid)+'[aria-current]'));
 assert(!$(rail('s-'+cid+'.1')).closest('#rail-index [hidden]'));
}
async function section(sid,selector,step=1){
 const hash='#s-'+sid+(step===1?'':'-'+step);
 await navigate(hash,()=>click(selector+'[href="'+hash+'"]'));
 const reader=await until('.reading.book-reading[data-section="'+sid+'"][data-start="'+step+'"]');
 assert(reader.querySelector('.section-title h1')&&!$('#main .passage'));
 assert(!$(rail('s-'+sid)).closest('#rail-index [hidden]'));
 if(reader.querySelector('.formalization')){
  assert($(rail('s-'+sid)+'[aria-current]'));
  assert(!$(rail('s-'+sid)+' + .rail-toggle'));
 }else{
  assert(reader.querySelector('.book-step[data-step="'+step+'"] .book-entry'));
  const active=await until('#rail-index [data-steps="'+sid+'"] a[data-step-link="'+step+'"][aria-current]');
  assert(!active.closest('#rail-index [hidden]'));
 }
 return reader;
}
async function openVolumes(){
 if($('#home'))await browse('volumes');
 else await navigate('#volumes',()=>click('#rail-index a[href="#volumes"]'));
}
async function volumeNavigation(){
 await openVolumes();
 const plan=JSON.parse(vm.runInContext('JSON.stringify(catalog.volumes.map(v=>[v.number,v.title,monograph.volumes[v.number].map(c=>c.id)]))',ctx));
 assert.equal(plan.length,15);
 const title=n=>'#book-'+n+'>summary h2>a[href="#vol-'+n+'"]';
 const jump=$('#jump-volume');
 assert.deepEqual(Array.from(jump.options,o=>o.value).filter(Boolean),plan.map(([n])=>'vol-'+n));
 function checkVolume([n,name,chapters]){
  const view=$('#main .volume-overview[data-volume="'+n+'"]');
  assert(view,'Missing main pane for volume '+n);
  const heading=view.querySelector('.pagehead h1').cloneNode(true);
  heading.querySelectorAll('.katex-mathml').forEach(el=>el.remove());
  assert.equal(heading.textContent,name);
  assert.deepEqual(Array.from(view.querySelectorAll('.chapter-list>li>.chapter-row>a'),a=>a.hash),chapters.map(id=>'#ch-'+id));
  assert(!view.querySelector('.chapter-outline:not([hidden]),.chapter-row>a[aria-expanded],.chapter-row>a[aria-controls]'));
  assert.equal($(rail('vol-'+n)).getAttribute('aria-current'),'location');
  assert.equal(all('#rail-index .rail-title>a[href^="#vol-"][aria-current]').length,1);
  assert.equal($(rail('vol-'+n)+' + .rail-toggle').getAttribute('aria-expanded'),'true');
  assert(!$('#rail-'+n).hidden);
 }
 for(const volume of plan){
  const [n]=volume,link=rail('vol-'+n);
  assert.equal(disclosure(link,true).id,'rail-'+n);
  disclosure(link,false);
  await navigate('#vol-'+n,()=>click(link));
  checkVolume(volume);
  if(n===1){
   const first='.chapter-row>a[href="#ch-1.1"]';
   disclosure(first,true);disclosure(first,false);
   await chapter('1.1','.volume-overview .chapter-row>a');
   await section('1.1.2','.book-sections>li>a');
   $('.book-reading .source-box').open=true;
   await until('.book-reading .viewer pre');
  }
 }
 await navigate('#book-15',()=>click('#main .back[href="#book-15"]'));
 for(const volume of plan){
  const [n]=volume;
  const book=$('#book-'+n),link=$(title(n));
  assert(link&&!link.closest('[hidden]'),'Visible homepage volume link '+n);
  const before=w.location.hash,open=book.open;
  book.querySelector('summary').click();
  assert.equal(book.open,!open);assert.equal(w.location.hash,before);
  disclosure(rail('vol-'+n),false);
  await navigate('#vol-'+n,()=>link.click());
  assert.equal(book.open,!open,'The title must not toggle the disclosure');
  checkVolume(volume);
  await navigate('#book-'+n,()=>click('#main .back[href="#book-'+n+'"]'));
  assert($('#book-'+n).open&&!$('#book-'+n).closest('[hidden]'));
 }
 await navigate('#vol-11',()=>{
  const select=$('#jump-volume');
  select.value='vol-11';select.dispatchEvent(new w.Event('change'));
 });
 checkVolume(plan[10]);
 disclosure('.chapter-row>a[href="#ch-11.4"]',true);
 const reader=await section('11.4.1','.volume-overview .subdirs>li>a');
 assert(reader.querySelector('.opening-definition'));
 narrow.matches=true;narrow.dispatchEvent(new w.Event('change'));
 assert($('#book-rail').hidden);
 click('#panel-toggle');
 assert(!$('#book-rail').hidden&&$('#main').inert);
 await navigate('#vol-2',()=>click(rail('vol-2')));
 checkVolume(plan[1]);
 assert($('#book-rail').hidden&&!$('#main').inert);
 assert.equal($('#panel-toggle').getAttribute('aria-expanded'),'false');
 click('#panel-toggle');
 disclosure(rail('ch-2.1'),true);
 assert(!$('#book-rail').hidden&&$('#main').inert);
 await chapter('2.1','#rail-index .rail-title>a');
 assert($('#book-rail').hidden&&!$('#main').inert);
 narrow.matches=false;narrow.dispatchEvent(new w.Event('change'));
 assert.deepEqual(errors,[]);
 console.log('All 15 rail and homepage volume titles, disclosures, return links, chapter, selector and narrow drawer passed');
}
function homeIndexes(){
 pane('main-results');
 const rows=all('#main-results details.challenge-result.result[data-main-tag]');
 assert.deepEqual(rows.map(a=>a.dataset.mainTag),Array.from({length:29},(_,i)=>'G'+String(i+1).padStart(3,'0')));
 const ids=all('[id]').map(el=>el.id);
 assert.equal(new Set(ids).size,ids.length);
 for(const row of rows){
  const tag=row.dataset.mainTag;
  assert(!row.id&&row.querySelector('summary a[data-direct]').hash==='#'+tag);
  assert($('.survey-pane .result#'+tag));
 }
 assert.equal(all('.problem-index .problem-line>a[data-problem]').length,76);
 return rows;
}
const filterBy=(s,query)=>{const el=$(s);el.value=query;el.dispatchEvent(new w.Event('input'))};
function resultLines(parent,lines,label){
 assert(lines.length,label);
 const blocks=parent.querySelectorAll(':scope>p,:scope>.formula,:scope>ul>li');
 assert.equal(blocks.length,lines.length,label);
 for(const [i,line] of lines.entries()){
  const block=blocks[i];
  assert(block.matches(line.startsWith('=')?'.formula':line.startsWith('•')?'li':'p')&&block.textContent.trim(),label);
  for(const [,href] of line.matchAll(/\]\((#[^)]+)\)/g))assert(block.querySelector('a[href="'+href+'"]'),label+' '+href);
 }
}
async function targets(){
 const rows=homeIndexes();
 const {tags,upstream,revision}=vm.runInContext('catalog',ctx);
 const survey=vm.runInContext('survey',ctx);
 const sources=id=>Array.from(tags[id].links,path=>upstream+'/blob/'+revision+'/'+path);
 const selected=rows.find(row=>row.dataset.mainTag==='G026');
 const toggle=row=>row.querySelector('summary').click();
 const openTags=()=>rows.filter(row=>row.open).map(row=>row.dataset.mainTag);
 let scrolled;
 w.HTMLElement.prototype.scrollIntoView=function(){scrolled=this};
 function jump(button,target,label){
  scrolled=null;
  assert(button&&!button.disabled,label);
  button.click();
  assert(scrolled===target&&doc.activeElement===target,'Local jump to '+label);
  assert.equal(w.location.hash,'#main-results');
 }
 async function checkResult(root,id){
  const item=survey[id];
  const body=await until('.survey-text',root);
  assert.equal(root.querySelector('.result-byline code').textContent,tags[id].name,id);
  const [spec,submission,compare]=root.querySelectorAll('.target-links a');
  assert.deepEqual([spec.href,submission.href],sources(id),id);
  assert.equal(compare.hash,'#c-'+Number(id.slice(1)),id);

  const setup=body.querySelector(':scope>.result-setup');
  const theorem=body.querySelector(':scope>.result-theorem');
  assert(setup&&theorem,id);
  assert.equal(setup.querySelector('h3').textContent.trim(),'Setup',id);
  resultLines(setup,item.setup,id+' setup');
  const h=theorem.querySelector('h3');
  assert.equal(h.textContent.replace(/\s+/g,''),'Theorem['+id+']',id);
  assert.equal(h.querySelector('a[data-direct]').hash,'#'+id,id);
  const parts=theorem.querySelectorAll('.theorem-part');
  assert(parts.length,id);
  assert.equal(parts.length,item.parts.length,id);
  function partTitle(el,title){
   const heading=el.cloneNode(true);
   for(const math of heading.querySelectorAll('.tex-math'))math.replaceWith(math.dataset.tex);
   const normalize=text=>text.replace(/\\[()]|\s+/g,'');
   assert(title.trim()&&normalize(heading.textContent).includes(normalize(title)),id+' '+title);
  }
  for(const [i,{title,statement}] of item.parts.entries()){
   partTitle(parts[i].querySelector('h4'),title);
   resultLines(parts[i],statement,id+' '+title);
  }

  const idea=body.querySelector(':scope>h3.result-idea');
  assert.equal(idea.textContent.trim(),'Idea of the proof',id);
  resultLines(body,item.idea,id+' proof idea');
  const reading=body.querySelector('.reading-links');
  assert.equal(reading.querySelector('h3').textContent,'Where to read',id);
  assert.equal(reading.querySelector('.result-section').hash,'#s-'+item.section,id);
  assert.deepEqual(Array.from(reading.querySelectorAll('li a'),a=>a.hash),
    Array.from(item.links,([sid,tag])=>['#s-'+sid,'#'+tag]).flat(),id);
  const nav=root.querySelector('.result-nav');
  for(const [key,target] of [['setup',setup.querySelector('h3')],['theorem',h],['idea',idea],['links',reading.querySelector('h3')]]){
   jump(nav.querySelector('button[data-result-jump="'+key+'"]'),target,id+' '+key);
  }
  assert(nav.querySelector('button[data-result-jump="full"]'),id);
  const outline=theorem.querySelector('.theorem-index');
  assert.equal(!!outline,parts.length>=4,id);
  if(outline){
   const buttons=outline.querySelectorAll('button[data-part]');
   assert.equal(buttons.length,parts.length,id);
   for(const [i,button] of buttons.entries()){
    partTitle(button,item.parts[i].title);
    outline.querySelector('summary').click();
    assert(outline.open&&button.dataset.part===String(i),id);
    jump(button,parts[i].querySelector('h4'),id+' part '+(i+1));
    assert(!outline.open,id);
   }
  }
 }
 await browse('main-results');
 assert.deepEqual(openTags(),[]);
 toggle(selected);
 await until('.survey-text',selected);
 for(const row of rows){
  const id=row.dataset.mainTag,{refs}=tags[id];
  if(row!==selected)toggle(row);
  await checkResult(row,id);
  assert.deepEqual(openTags().sort(),row===selected?[id]:[id,'G026'].sort());
  const components=Array.from(row.querySelectorAll('.survey-reference a'));
  assert.deepEqual(components.map(a=>a.hash.slice(1)),Array.from(refs),id);
  if(refs.length)assert.equal(row.querySelector('.survey-reference span').textContent,id==='G020'?'Same statement as':'Conjunction of',id);
  for(const a of components){
   a.click();
   const card=doc.getElementById(a.getAttribute('aria-controls'));
   assert(card&&!card.hidden&&row.contains(card),id);
   await checkResult(card,a.hash.slice(1));
   a.click();assert(card.hidden,id);
  }
  assert(!row.querySelector('.katex-error,.tex-fallback,[role="alert"]'),id);
  assert(!doc.getElementById(id).open,id);
  assert.equal(w.location.hash,'#main-results');
  if(row!==selected){
   toggle(row);
   assert.deepEqual(openTags(),['G026']);
  }
 }
 const full=selected.querySelector('.full-reading');
 const trace=Array.from(selected.querySelectorAll('.theorem-part p')).find(p=>p.textContent.startsWith('Then the ordinary trace on '));
 assert(trace&&Array.from(trace.childNodes).some(n=>n.nodeType===3&&n.data.endsWith(' restricts to a ')));
 assert(!trace.querySelector('.tex-math[data-tex="a"]'));
 const stop=selected.querySelector('.theorem-part .tex-punctuated');
 assert(stop&&stop.firstElementChild.matches('.tex-inline')&&/^[,.;:!?]$/.test(stop.lastChild.textContent));
 assert(!full.open);
 jump(selected.querySelector('.result-nav button[data-result-jump="full"]'),full.querySelector('summary'),'G026 full');
 assert(full.open);
 const proof=await until('.book-proof',full);
 assert.equal(full.querySelector('.result-byline code').textContent,tags.G026.name);
 proof.querySelector('summary').click();
 assert(proof.open);
 const note=JSON.parse(read('library/notes/128940.json')).find(e=>e.id==='X128940N00002');
 assert.equal(note.name,tags.G026.name);
 for(const [s,html] of [['.note-body',note.body],['.book-proof>.argument',note.proof]]){
  const block=full.querySelector(s);
  assert(block.textContent.trim());
  const refs=Array.from(html.matchAll(/href="(#[^"]+)"/g),m=>m[1]);
  assert(refs.length&&refs.every(href=>block.querySelector('a[href="'+href+'"]')),s);
 }
 const source=full.querySelector('.source-box[data-file="128940"]');
 source.querySelector('summary').click();
 const code=await until('.viewer pre',source);
 assert.equal(source.querySelector('.code-tools a').href,sources('G026')[1]);
 const text=await vm.runInContext('moduleData(128940).then(textOf)',ctx);
 const lines=Array.from(code.querySelectorAll('.source-line'),el=>el.textContent.slice(el.querySelector('.lineno').textContent.length));
 assert.deepEqual(lines,text.split(/\r?\n/).slice(note.start-1,note.end));
 assert.match(lines[0],/^theorem shtukas_definition /);
 assert(!selected.querySelector('.katex-error,.tex-fallback,[role="alert"]'));
 const filter=query=>{
  filterBy('#target-filter',query);
  return rows.filter(row=>!row.hidden).map(row=>row.dataset.mainTag);
 };
 assert.deepEqual(filter('G020'),['G020']);
 assert.deepEqual(filter('S001'),[]);
 assert.deepEqual(filter('no matching theorem'),[]);
 assert(!$('.target-message').hidden&&/No matching statements/.test($('.target-message').textContent));
 assert(filter(survey.G026.parts[0].title).includes('G026'));
 assert.deepEqual(filter(tags.G026.name),['G026']);
 await browse('topics');
 filterBy('#problem-filter','Mumford Tate');
 await browse('survey');
 assert(!$('#G026').open);
 await browse('main-results');
 assert.equal($('#target-filter').value,tags.G026.name);
 assert(selected.isConnected&&!selected.hidden&&selected.open&&full.open&&proof.open&&source.open&&code.isConnected);
 assert.equal(filter('').length,29);assert($('.target-message').hidden);
 toggle(selected);assert.deepEqual(openTags(),[]);
 assert.deepEqual(errors,[]);
 console.log('All 29 Main Results, setups, theorem parts and indexes, proof ideas, local jumps, nested components, G026 proof and Lean code, filters and pane state passed');
}
async function maps(){
 const data=JSON.parse(vm.runInContext('JSON.stringify(proofMaps)',ctx));
 const survey=vm.runInContext('survey',ctx);
 const references=vm.runInContext('tags',ctx);
 const ids=homeIndexes().map(row=>row.dataset.mainTag);
 assert.deepEqual(Object.keys(data).sort(),ids);
 const graphFor=id=>'.proof-graph[data-map-tag="'+id+'"]';
 const normalize=text=>text.replace(/\\[()]|\s+/g,'');
 function canvas(graph,id){
  const nodes=data[id],box=graph.querySelector('.pm-canvas');
  assert(visible(box),id);
  const buttons=Array.from(box.querySelectorAll('button[data-node]'));
  assert.deepEqual(buttons.map(b=>b.dataset.node).sort(),nodes.map(n=>n.id).sort(),id+' nodes');
  for(const button of buttons){
   const node=nodes.find(n=>n.id===button.dataset.node);
   assert(button.classList.contains('pm-'+node.kind),id+' '+node.id);
   const label=button.querySelector('.pm-label').cloneNode(true);
   for(const math of label.querySelectorAll('.tex-math'))math.replaceWith(math.dataset.tex);
   assert.equal(normalize(label.textContent),normalize(node.label),id+' '+node.id);
  }
  // jsdom has no layout or ResizeObserver. Check the orientation and
  // multiplicity of each edge independently of the SVG path coordinates.
  const paths=box.querySelectorAll('svg path[data-source][data-target]');
  const edges=Array.from(paths,p=>[p.dataset.source,p.dataset.target,p.classList.contains('pm-context')]);
  const expected=nodes.flatMap(n=>n.from.map(src=>[src,n.id,nodes.find(m=>m.id===src).kind==='concept']));
  assert.deepEqual(edges.sort(),expected.sort(),id+' edges');
 }
 function inspect(graph,node,mode='canvas'){
  const name=graph.dataset.mapTag+' '+node.id;
  const button=graph.querySelector((mode==='local'?'.pm-local .pm-near':'.pm-canvas')+' button[data-node="'+node.id+'"]');
  assert(visible(button)&&!button.disabled,name);
  button.click();
  const box=graph.querySelector(mode==='local'?'.pm-local .pm-here':'.pm-inspector');
  assert(visible(box),name);
  const neighbors=graph.querySelectorAll(mode==='local'?'.pm-local .pm-near button':'.pm-inspector .pm-neighbors button');
  const outgoing=data[graph.dataset.mapTag].filter(n=>n.from.includes(node.id)).map(n=>n.id);
  assert.deepEqual(Array.from(neighbors,b=>b.dataset.node).sort(),[...node.from,...outgoing].sort(),name+' adjacent nodes');
  // Read the authored inline TeX before the typesetting observer runs.
  assert.equal(box.querySelector('.pm-text').textContent.trim(),node.text.trim(),name);
  for(const selector of ['a:not([data-direct])','a[data-direct]']){
   const refs=Array.from(box.querySelectorAll('.pm-refs '+selector),a=>a.hash.slice(1));
   assert.deepEqual(refs.sort(),node.refs.slice().sort(),name+' sources');
  }
  const clauses=Array.from(box.querySelectorAll('details[data-clause]'));
  assert.deepEqual(clauses.map(el=>Number(el.dataset.clause)),node.parts,name+' theorem parts');
  for(const el of clauses){
   const number=Number(el.dataset.clause),part=survey[graph.dataset.mapTag].parts[number-1];
   assert.equal(el.querySelector('summary').textContent,number+'. '+part.title,name);
   resultLines(el,part.statement,name+' part '+number);
  }
 }
 async function inline(root,id){
  const before=w.location.hash;
  const toggle=await until('.result-nav button[data-map-toggle]',root);
  assert(!toggle.hasAttribute('data-result-jump')&&!root.querySelector('.proof-graph'),id);
  assert.equal(toggle.getAttribute('aria-expanded'),'false');
  toggle.click();
  const graph=await until(graphFor(id),root);
  assert.equal(toggle.getAttribute('aria-expanded'),'true');
  canvas(graph,id);
  inspect(graph,data[id].find(n=>n.kind==='claim'));
  toggle.click();
  assert(!visible(graph)&&toggle.getAttribute('aria-expanded')==='false',id);
  toggle.click();
  assert(visible(graph)&&root.querySelectorAll('.proof-graph').length===1,id);
  toggle.click();
  root.querySelector('.result-nav button[data-result-jump="theorem"]').click();
  assert(doc.activeElement===root.querySelector('.result-theorem h3'));
  assert.equal(w.location.hash,before);
 }
 function combined(){
  const networks=all('#results-map .rm-network');
  assert.equal(networks.length,1);
  const network=networks[0];
  assert(visible(network)&&network.querySelectorAll('.rm-band').length>1);
  assert(!$('#results-map [data-diagram],#results-map button[data-layer]'));
  return network;
 }
 async function chooseResult(key,control=vertices.get(key)){
  const before=w.location.hash,button=vertices.get(key);
  assert(visible(button)&&visible(control),key);
  control.click();
  const band=button.closest('.rm-band');
  const detail=await until('.rm-detail[data-selection="'+key+'"]',band);
  assert(visible(detail)&&!detail.closest('.rm-plot,button[data-vertex]'),key);
  assert.equal(w.location.hash,before);
  if(ids.includes(key)){
   assert(visible(detail.querySelector('.rm-actions a[href="#map-'+key+'"]')),key);
   assert(visible(detail.querySelector('.rm-actions button[data-read-result]')),key);
  }
  return detail;
 }
 async function followMap(id,detail){
  await navigate('#map-'+id,()=>detail.querySelector('.rm-actions a[href="#map-'+id+'"]').click());
  pane('proof-map');
  assert(visible(await until('#proof-map '+graphFor(id))));
  assert.equal($('#map-picker').value,id);
 }
 function pick(id){
  const select=$('#map-picker');
  select.value=id;
  select.dispatchEvent(new w.Event('change',{bubbles:true}));
 }

 // The overview and both older bookmarks open the same connected view.
 assert(!$('#proof-map .proof-graph[data-map-tag]'));
 combined();
 const mapToggle=$('button#rm-toggle'),mapBody=$('#rm-body'),trace=$('#rm-trace');
 function mapState(open){
  assert(visible(mapToggle));
  assert.equal(mapToggle.getAttribute('aria-controls'),'rm-body');
  assert.equal(mapToggle.getAttribute('aria-expanded'),String(open));
  assert.equal(mapToggle.textContent,open?'Collapse map':'Expand map');
  assert.equal(mapBody.hidden,!open);
  assert.equal(visible(trace),open);
  assert.equal(visible($('#results-map .rm-network')),open);
 }
 mapState(true);
 await browse('main-results');
 combined();
 trace.value='G021';
 trace.dispatchEvent(new w.Event('change',{bubbles:true}));
 click('#results-map [data-vertex="G017"]');
 const selectedStep=await until('#results-map .rm-detail[data-selection="G017"]');
 mapToggle.click();
 mapState(false);
 assert(!visible(selectedStep));
 assert(visible($('#target-filter')));
 assert.equal(all('#challenge-statements [data-main-tag]').filter(visible).length,29);
 mapToggle.click();
 mapState(true);
 assert.equal(trace.value,'G021');
 assert(visible(selectedStep));
 // A saved collapse preference must never hide a direct map link.
 mapToggle.click();
 mapState(false);
 await browse('proof-map');
 mapState(true);
 assert.equal(trace.value,'all');
 await browse('main-results');
 mapState(false);
 await navigate('#trace-G021',()=>{w.location.hash='#trace-G021'});
 mapState(true);
 assert.equal(trace.value,'G021');
 mapToggle.click();
 mapState(false);
 assert(visible($('#challenge-statements')));
 mapToggle.click();
 mapState(true);
 assert.equal(trace.value,'G021');
 assert(!visible($('#challenge-statements')));
 for(const hash of ['#proof-uses','#proof-shared']){
  await navigate(hash,()=>{w.location.hash=hash});
  pane('proof-map');
  combined();
 }
 await browse('proof-map');
 const network=combined();
 const buttons=Array.from(network.querySelectorAll('button[data-vertex]'));
 const vertices=new Map(buttons.map(b=>[b.dataset.vertex,b]));
 const keys=[...vertices.keys()];
 assert.equal(vertices.size,buttons.length,'Duplicate vertex in the combined map');
 assert.deepEqual(buttons.filter(b=>b.hasAttribute('data-result')).map(b=>b.dataset.result).sort(),ids);
 const paths=JSON.parse(vm.runInContext('JSON.stringify(resultPaths)',ctx));
 const rows=paths.flatMap(([,columns])=>columns.flat());
 assert.deepEqual(keys.slice().sort(),rows.map(([key])=>key).sort(),'Authored vertices');
 const inputs=rows.flatMap(([to,from])=>from?from.split(/\s+/).map(key=>[key,to]):[]);
 const nodes=new Map();
 for(const [key,button] of vertices){
  assert(visible(button)&&button.closest('.rm-band'),key);
  let kind,refs=[];
  if(ids.includes(key)){
   assert.equal(button.dataset.result,key);
   kind='result';
  }else if(/^X\d{6}N\d{5}$/.test(key)){
   kind='step';
   refs=[key];
  }else{
   const [id,slug]=key.split('.');
   assert.equal(key,id+'.'+slug,key);
   const source=data[id]?.find(n=>n.id===slug);
   kind=source?.kind;
   assert(['step','concept'].includes(kind),'Unknown concept or step '+key);
   if(kind==='step')refs=source.refs;
  }
  nodes.set(key,{kind,refs,prior:[],next:[]});
 }
 const argumentsShown=[],direct=[],clauseEdges=[];
 for(const edge of network.querySelectorAll('svg g[data-from][data-to][data-kind]')){
  const {from,to,kind}=edge.dataset;
  const a=nodes.get(from),b=nodes.get(to);
  assert(a&&b,'Unknown endpoint '+from+' → '+to);
  assert(!a.next.includes(to),'Repeated edge '+from+' → '+to);
  a.next.push(to);b.prior.push(from);
  if(a.kind==='result'){
   assert.equal(b.kind,'result',from+' → '+to);
   assert(kind==='direct'||kind==='clause',kind);
   (kind==='direct'?direct:clauseEdges).push([from,to]);
  }else{
   assert.equal(kind,a.kind==='concept'?'context':'argument',from+' → '+to);
   argumentsShown.push([from,to]);
  }
 }
 assert.deepEqual(argumentsShown.sort(),inputs.sort(),'Authored concept and argument edges');
 const components=ids.flatMap(output=>Array.from(references[output].refs,input=>[input,output]));
 assert.equal(components.length,10);
 assert.deepEqual(direct.sort(),components.sort());
 assert.deepEqual(clauseEdges,[['G006','G013']]);

 // Compute the transitive inputs from the rendered edges, independently
 // of the trace control. A consequence may also be an input to a later one.
 const ancestors=new Map(),visiting=new Set();
 function upstream(key){
  if(ancestors.has(key))return ancestors.get(key);
  assert(!visiting.has(key),'Cycle at '+key);
  visiting.add(key);
  const found=new Set([key]);
  for(const input of nodes.get(key).prior)for(const k of upstream(input))found.add(k);
  visiting.delete(key);
  ancestors.set(key,found);
  return found;
 }
 for(const [key,node] of nodes){
  upstream(key);
  if(node.kind==='result')assert(node.prior.length,'No path into '+key);
  else assert(node.next.length,'Unused input '+key);
  if(key.includes('.'))assert(upstream(key.split('.')[0]).has(key),'Detached step '+key);
 }
 const covered=new Set(ids.flatMap(id=>[...upstream(id)]));
 assert.deepEqual([...covered].sort(),keys.slice().sort(),'All vertices must lead to a Main Result');
 const shared={
  X128636N00002:['G003','G004'],X129004N00007:['G004','G011'],
  X129024N00002:['G006','G010'],X129191N00013:['G010','G012'],
  X128696N00002:['G014','G017','G022'],X058507N00001:['G016','G026'],
  X041281N00002:['G028','G029']
 };
 for(const [ref,outputs] of Object.entries(shared)){
  assert(nodes.has(ref),'Missing shared argument '+ref);
  for(const id of outputs)assert(upstream(id).has(ref),ref+' must lead to '+id);
 }
 assert(visible(trace)&&trace.value==='all');
 assert.deepEqual(Array.from(trace.options,o=>o.value).sort(),['all',...ids].sort());
 for(const id of [...ids,'all']){
  trace.value=id;
  trace.dispatchEvent(new w.Event('change',{bubbles:true}));
  const shown=Array.from(network.querySelectorAll('button[data-vertex]')).filter(visible).map(b=>b.dataset.vertex);
  // G013 projects a single clause. The independent trace estimates of
  // G006 and its assertions about zeros do not enter this projection.
  const expected=id==='G013'?new Set(['G013','G006',...upstream('G013.periods'),...upstream('G013.trace')]):id==='all'?keys:upstream(id);
  assert.deepEqual(shown.sort(),[...expected].sort(),id+' upstream trace');
 }
 await navigate('#trace-G021',()=>{w.location.hash='#trace-G021'});
 assert.equal(trace.value,'G021');
 await browse('proof-map');
 assert.equal(trace.value,'all');
 const recurring=new Set();
 for(const [key,{prior,next,refs}] of nodes){
  const detail=await chooseResult(key);
  const links=Array.from(detail.querySelectorAll('.rm-links button[data-follow]'),b=>b.dataset.follow);
  assert.deepEqual(links.sort(),[...prior,...next].sort(),key+' neighbors');
  for(const row of detail.querySelectorAll('[data-common]')){
   recurring.add(row.dataset.common);
   assert(row.querySelector('a[href="#'+row.dataset.common+'"]:not([data-direct])'));
  }
  for(const ref of refs){
   const source=detail.querySelector('a[href="#'+ref+'"]:not([data-direct])');
   assert(visible(source),key+' missing source '+ref);
  }
  detail.querySelector('button[data-clear-map]').click();
  assert(!visible(detail),'Close panel for '+key);
 }
 assert.equal(recurring.size,16,'Shared sources across the proof maps');
 // Follow an input into its consequence and back across the panel boundary.
 const input=await chooseResult('G006');
 const output=await chooseResult('G013',input.querySelector('button[data-follow="G013"]'));
 const back=await chooseResult('G006',output.querySelector('button[data-follow="G006"]'));
 back.querySelector('button[data-clear-map]').click();
 const detail=await chooseResult('G001');
 detail.querySelector('button[data-read-result]').click();
 const setup=await until('#results-map .result-setup');
 const theorem=await until('#results-map .result-theorem');
 assert(visible(setup)&&visible(theorem));
 assert.equal(theorem.querySelector('h3 a[data-direct]').hash,'#G001');
 assert.equal(theorem.querySelectorAll('.theorem-part').length,survey.G001.parts.length);
 assert.equal(w.location.hash,'#proof-map');
 await followMap('G001',detail);
 const picker=$('#map-picker');
 assert(picker.querySelector(':scope>option[value="all"]'));
 assert.equal(picker.options.length,ids.length+1);
 assert(picker.querySelectorAll('optgroup').length>1);
 assert.deepEqual(Array.from(picker.querySelectorAll('optgroup option'),o=>o.value).sort(),ids);
 await navigate('#proof-map',()=>click('#proof-map a[href="#proof-map"]'));
 pane('proof-map');
 await followMap('G026',await chooseResult('G026'));
 await navigate('#proof-map',()=>pick('all'));
 pane('proof-map');
 await followMap('G002',await chooseResult('G002'));
 // End on G026 to test its detailed view and its separate local copies.
 for(const id of [...ids.filter(id=>id!=='G026'),'G026']){
  await navigate('#map-'+id,()=>pick(id));
  pane('proof-map');
  const graph=await until('#proof-map '+graphFor(id));
  assert.equal($('#map-picker').value,id);
  assert.equal(all('#proof-map .proof-graph').filter(visible).length,1);
  assert.deepEqual(Array.from(graph.querySelectorAll('.pm-components a'),a=>a.hash),Array.from(references[id].refs,t=>'#map-'+t),id+' components');
  canvas(graph,id);
  const inspector=graph.querySelector('.pm-inspector');
  assert(inspector&&!inspector.querySelector('.pm-text,.pm-refs a,details[data-clause]'),id);
  for(const node of data[id])inspect(graph,node);
  assert.equal(w.location.hash,'#map-'+id);
 }
 const graph=$('#proof-map '+graphFor('G026'));
 const last=data.G026.at(-1);
 const clause=graph.querySelector('.pm-inspector details[data-clause]');
 clause.querySelector('summary').click();
 assert(clause.open);
 graph.querySelector('button[data-mode="local"]').click();
 const local=await until('.pm-local .pm-near button[data-node]',graph);
 assert(visible(local));
 const next=data.G026.find(n=>last.from.includes(n.id));
 assert(next);
 inspect(graph,next,'local');
 graph.querySelector('button[data-mode="all"]').click();
 canvas(graph,'G026');
 assert.equal(graph.querySelector('.pm-canvas button[aria-pressed="true"]').dataset.node,next.id);
 graph.querySelector('.pm-inspector button[data-clear]').click();
 assert(!graph.querySelector('.pm-inspector .pm-text,.pm-canvas button[aria-pressed="true"]'));
 graph.querySelector('.pm-canvas [data-node="compare"]').click();
 graph.querySelector('.pm-inspector .pm-refs a:not([data-direct])[href="#X051286N00002"]').click();
 assert(visible(await until('.pm-inspector .citation .book-entry',graph)));
 assert.equal(w.location.hash,'#map-G026');
 await navigate('#G026',()=>click('#proof-map a[data-direct][href="#G026"]'));
 pane('survey');
 assert($('#G026').open);
 await inline($('#G026>.result-content'),'G026');
 await browse('main-results');
 click('[data-main-tag="G026"]>summary');
 await inline($('[data-main-tag="G026"]>.result-content'),'G026');
 await browse('topics');
 click('#problem-shtukas');
 await inline(await until('#problem-shtukas-text .problem-reading'),'G026');
 const pageIds=all('[id]').map(el=>el.id);
 assert.equal(new Set(pageIds).size,pageIds.length);
 assert.deepEqual(errors,[]);
 console.log('Merged proof diagram, seven shared arguments, 29 upstream traces, all vertex panels, 29 individual maps and local navigation passed');
}
async function topics(){
 await browse('topics');
 const links=all('.problem-index .problem-line>a[data-problem]');
 assert.equal(links.length,vm.runInContext('problemById.size',ctx));
 for(const a of links){
  const key='#'+a.id+'-text';
  a.click();
  await until(key+' .problem-reading :is(.survey-text,.book-entry)');
  await until(key+' a[href^="#s-"]');
  const scope=$(key+' .problem-scope');
  if($(key+' .problem-reading .book-entry'))assert(scope.querySelector('a[href^="#X"]'),a.id);
  assert(!$(key+' .katex-error,'+key+' .tex-fallback'),a.id);
  assert.equal(w.location.hash,'#topics');
  a.click();
  assert($(key).hidden,a.id);
 }
 assert.deepEqual(errors,[]);
 console.log(links.length,'subjects opened and closed, with source tags and section locations');
}
async function paneNavigation(){
 homeIndexes();
 filterBy('#target-filter','G026');
 assert.deepEqual(all('.challenge-result:not([hidden])').map(row=>row.dataset.mainTag),['G026']);
 filterBy('#target-filter','');
 await browse('topics');
 filterBy('#problem-filter','Mumford Tate');
 assert.deepEqual(all('.problem-line>a:not([hidden])').map(a=>a.id),['problem-mumford-tate']);
 filterBy('#problem-filter','G004');assert(!$('#problem-rh').hidden);
 filterBy('#problem-filter','no such entry');assert.equal(all('.problem-group:not([hidden])').length,0);
 await browse('main-results');
 await navigate('#problem-abc',()=>{w.location.hash='#problem-abc'});
 pane('topics');
 assert($('#rail-index a[href="#topics"][aria-current]'));
 assert.equal($('#problem-filter').value,'');
 const proof=await until('#problem-abc-text .book-proof');
 proof.open=true;
 await browse('survey');
 await browse('main-results');
 assert(proof.isConnected&&proof.open);
 await navigate('#G026',()=>click('[data-main-tag="G026"]>summary a[data-direct]'));
 pane('survey');
 assert($('#G026').open);
 assert(!doc.title.includes('\\('));
 disclosure(rail('vol-11'),true);
 disclosure(rail('ch-11.4'),true);
 await section('11.4.1','#rail-index .rail-title>a');
 await navigate('#G026',()=>w.history.back());
 pane('survey');
 assert($('#G026').open);
 assert.deepEqual(errors,[]);
 console.log('Subject filters, direct URLs, rail history and proof state passed');
}
async function chapterNavigation(){
 await openVolumes();
 const plan=JSON.parse(vm.runInContext('JSON.stringify(Object.values(monograph.volumes).flat().flatMap(ch=>["#ch-"+ch.id,...ch.sections.map(sid=>"#s-"+sid)]))',ctx));
 const links=all('#rail-index .rail-title>a').map(a=>a.hash).filter(id=>/^#(ch|s)-/.test(id));
 assert.deepEqual(links.sort(),plan.sort());
 await chapter('1.1','#book-1 .chapter-row>a');
 await chapter('1.2','.chapter-turn>a');
 await chapter('1.1','.chapter-turn>a');
 await navigate('#vol-1',()=>click('.chapter-turn>a[href="#vol-1"]'));
 await navigate('#book-1',()=>click('.volume-overview .back[href="#book-1"]'));
 const list=disclosure('#book-1 .chapter-row>a[href="#ch-1.1"]',true);
 assert(list.querySelector('.subdirs>li>a[href="#s-1.1.4"]'));
 const first=await section('1.1.4','#book-1 .subdirs>li>a');
 click('.book-reading .continue');
 await until('.book-reading .book-step[data-step="2"]');
 const third=first.querySelector('[data-step-link="3"]');
 third.closest('details').open=true;
 third.click();
 await until('.book-reading .book-step[data-step="3"]:focus');
 assert(first.isConnected);
 const plain=await section('1.1.1','#rail-index .rail-title>a');
 assert(plain.querySelector('.formalization'));

 // A chapter or section button reveals the next level without opening a page.
 await openVolumes();
 for(const key of ['ch-1.1','s-1.1.4']){
  disclosure(rail(key),false);disclosure(rail(key),true);
 }
 const menu='#rail-index [data-steps="1.1.4"] [data-step-link]';
 await until(menu);
 const reader=await section('1.1.4',menu,2);
 click(menu+'[data-step-link="3"]');
 await until('.book-reading .book-step[data-step="3"]:focus');
 assert(reader.isConnected,'Jumping inside a section keeps the text mounted');
 await section('1.1.4','#rail-index .rail-title>a');
 await section('1.1.4','.section-turn a',2);
 await section('1.1.4','.section-turn a');
 await chapter('1.1','.section-turn a');
 await openVolumes();
 disclosure(rail('ch-1.1'),false);
 await chapter('1.1','#rail-index .rail-title>a');
 assert(!$('.tex-fallback,.katex-error'));
 assert.deepEqual(errors,[]);
 console.log('Home and rail chapter, section and subsection routes, local jumps, formalization and reading order passed');
}
async function run(){
 await until('#home h1');
 homeIndexes();
 click('[data-main-tag="G020"]>summary');
 const ref=await until('[data-main-tag="G020"] .survey-reference a[href="#G003"]');
 ref.click();
 await until('[data-main-tag="G020"] .citation .survey-text');
 const heading=await until('[data-main-tag="G020"] .citation-head strong .tex-math[data-tex*="GL"]');
 assert(heading.querySelector('.katex-html'));
 assert.equal(w.location.hash,'');
 assert.equal(all('#home .guide-links a').length,4);
 for(const a of all('.guide-links>a')){
  a.click();
  const page=doc.getElementById(a.getAttribute('aria-controls'));
  assert(page.querySelector('.inset-guide article>section'));
  assert.equal(w.location.hash,'');
  a.click();assert(page.hidden);
 }
 click('.mast [data-nav="guide"]');
 assert(!doc.getElementById($('.guide-links>a').getAttribute('aria-controls')).hidden);
 assert.equal(w.location.hash,'');
 const search=$('#search input');
 search.value='Mumford Tate';
 search.dispatchEvent(new w.Event('input'));
 assert($('#hits a[href="#problem-mumford-tate"]'));
 await browse('topics');
 click('#problem-rh');
 await until('#problem-rh-text .survey-text');
 click('#problem-abc');
 const entry=await until('#problem-abc-text .book-entry');
 const bar=entry.querySelector(':scope > .entry-bar');
 assert(bar,'A single control row follows the statement');
 const proof=bar.querySelector(':scope > .book-proof');
 const tools=bar.querySelector(':scope > .entry-tools');
 const foot=bar.querySelector(':scope > .book-foot');
 assert(proof&&tools&&foot);
 const source=tools.querySelector('.source-box');
 const deps=tools.querySelector('[data-book-links="out"]');
 const uses=tools.querySelector('[data-book-links="in"]');
 assert.equal(foot.querySelector('a[data-direct]').hash,'#'+entry.dataset.address);
 assert(foot.querySelector('a[href^="#s-"]'));
 for(const panel of [proof,source,deps,uses])panel.querySelector('summary').click();
 assert(proof.open&&source.open&&deps.open&&uses.open);
 await until('.viewer pre',source);
 assert.equal(foot.querySelector('a[target="_blank"]').href,source.querySelector('.code-tools a').href);
 await until('.links-body .hint:not([role])',deps);
 source.querySelector('summary').click();
 assert(proof.open&&!source.open&&deps.open&&uses.open);
 deps.querySelector('summary').click();
 assert(proof.open&&!deps.open&&uses.open);
 click('#problem-abc');assert($('#problem-abc-text').hidden);assert(!$('#problem-rh-text').hidden);
 click('#problem-abc');assert($('#problem-abc-text .book-proof').open);
 click('#problem-rh-text .reading-links a.section-location');
 await until('#problem-rh-text .inset-reader .book-entry');
 assert.equal(w.location.hash,'#topics');
 console.log('Front matter, subject index, retained proofs and survey section links passed');
 const reverse=await until('.reference-label [data-problem]',uses);
 reverse.click();
 await until('#problem-abc-text .reference-label+section.problem-text .book-entry');
 assert.equal(w.location.hash,'#topics');
 const ids=all('[id]').map(el=>el.id);
 assert.equal(new Set(ids).size,ids.length);
 const direct=$('#problem-rh-text .passage-bar a[data-direct]');
 await navigate(direct.hash,()=>direct.click());
 await until('.reading.book-reading[data-section="'+direct.hash.slice(3)+'"]');
 await navigate('#problem-zilber-pink',()=>{w.location.hash='#problem-zilber-pink'});
 await until('#problem-zilber-pink-text .book-entry .book-foot a[href^="#s-"]');
 pane('topics');
 await chapterNavigation();
 await volumeNavigation();
}
async function typography(){
 await until('.hero .survey-opening .tex-inline .katex-html');
 const sample=$('.hero .survey-opening');
 const expressions=[...sample.querySelectorAll('.tex-inline')];
 assert.deepEqual(expressions.map(el=>el.dataset.tex),['p','s','ps']);
 // Apply the actual styles to a small copy. Include the narrow-screen rules
 // explicitly since jsdom does not evaluate responsive media queries.
 for(const width of [1200,375]){
  const preview=new JSDOM('<main id="main">'+$('.home-intro').outerHTML+
   '<div class="backlinks"><span>Cited by</span><a href="#G026">'+expressions[2].outerHTML+'</a></div></main>');
  const win=preview.window,page=win.document;
  const add=css=>{
   const style=page.createElement('style');
   style.textContent=css;
   page.head.append(style);
   return style.sheet;
  };
  for(const link of all('link[rel="stylesheet"]')){
   const file=link.getAttribute('href').split('?')[0];
   const sheet=add(read(file));
   assert(sheet,file);
   for(const rule of sheet.cssRules){
    const max=rule.media?.mediaText.match(/max-width:\s*(\d+)px/);
    if(max&&width<=Number(max[1]))add(Array.from(rule.cssRules,r=>r.cssText).join('\n'));
   }
  }
  // A fixed height inherited from the top bar clips a wrapped guide.
  assert(['','auto'].includes(win.getComputedStyle(page.querySelector('.guide-links')).height));
  const glyphs=page.querySelectorAll('.survey-opening .katex-html .mathnormal');
  assert.equal(Array.from(glyphs,el=>el.textContent).join(''),'psps');
  for(const parent of page.querySelectorAll('.survey-opening,.backlinks a')){
   const ink=win.getComputedStyle(parent).color;
   for(const span of parent.querySelectorAll('.tex-math,.tex-math span')){
    const computed=win.getComputedStyle(span);
    for(const prop of ['paddingInline','paddingLeft','paddingRight']){
     assert.equal(parseFloat(computed[prop]||'0'),0,width+'px '+span.className+' '+prop);
    }
    assert.equal(computed.color,ink,width+'px '+span.className+' must inherit the surrounding ink');
   }
  }
  preview.window.close();
 }
 console.log('KaTeX p, s and ps retain the original ink and zero horizontal padding in the intro and backlinks at both breakpoints.');
}
async function feedback(){
 await until('#home h1');
 const get=id=>$('#feedback-'+id);
 const form=get('form'),comment=get('comment'),ref=get('reference');
 const send=()=>form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
 const draft=()=>new w.URLSearchParams(new w.FormData(form));
 function type(el,text){el.value=text;el.dispatchEvent(new w.Event('input',{bubbles:true}))}
 const go=hash=>navigate(hash,()=>{w.location.hash=hash});
 assert.equal(all('#feedback-form').length,1);
 assert.equal(form.action,'https://github.com/yuluo-math/shtuka_over_Z/issues/new');
 assert.equal(form.target,'_blank');
 await go('#feedback');
 assert.equal(doc.activeElement.id,'feedback');
 assert(!form.checkValidity());
 type(comment,'    ');
 assert(!send()&&!form.checkValidity());
 const text='For \\(s < p\\), check α & β. #2\n这里需要加一个假设。';
 type(comment,text);
 type(ref,'x003709n00002');
 get('topic').selectedIndex=1;
 assert(form.checkValidity()&&send());
 const params=draft();
 assert.deepEqual([...params.keys()],['title','body']);
 assert.match(params.get('title'),/Exposition or notation/);
 const base='https://yuluo-math.github.io/shtuka_over_Z/#';
 assert.equal(params.get('body'),text+'\n\nPage: '+base+'home\nPassage: '+base+'X003709N00002');
 await go('#vol-11');
 assert.equal(comment.value,'');assert.equal(ref.value,'');
 assert.equal(get('topic').selectedIndex,0);
 assert.match(get('page').textContent,/shtuka/i);
 type(comment,'Check the opening paragraph.');
 assert(send());assert(draft().get('body').endsWith('#vol-11'));
 click('#feedback-copy');await wait(5);
 assert(visible(get('manual'))&&get('report').value.includes('#vol-11'));
 type(comment,'长'.repeat(850));
 assert(!send());assert(visible(get('manual')));
 assert(get('report').value.includes(comment.value));
 assert(!get('manual').querySelector('a').href.includes('body='));
 await go('#home');
 assert(!visible(get('manual')));
 assert.equal(comment.value,text);assert.equal(ref.value,'x003709n00002');
 let copied;
 Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{copied=t}}});
 click('#feedback-copy');await wait(5);
 assert.equal(copied,params.get('title')+'\n\n'+params.get('body'));
 assert.equal(get('status').textContent,'Report copied.');
 assert.deepEqual(errors,[]);
 console.log('Reader feedback passed. Draft, copy, long report, validation and navigation tested offline.');
}
const tests={'--feedback':feedback,'--typography':typography,'--maps':maps,'--targets':targets,'--panes':paneNavigation,'--topics':topics,'--volumes':volumeNavigation,'--chapters':chapterNavigation};
const test=tests[process.argv[2]]||run;
test().then(()=>{w.close();process.exit(0)}).catch(e=>{console.error(errors.slice(0,5),e.stack.slice(0,650));process.exit(1)});
