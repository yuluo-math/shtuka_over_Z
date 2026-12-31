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
const vm=require('node:vm'),ctx=d.getInternalVMContext();
for(const el of all('script[defer]')){const file=el.getAttribute('src').split('?')[0];vm.runInContext(read(file),ctx,{filename:file})}
async function until(s){for(let i=0;i<130;i++){if($(s))return $(s);await wait(60)}throw Error('missing '+s+' '+$('#main').textContent.slice(0,185)+' '+errors)}
const click=s=>{const a=$(s);assert(a,s);a.click();return a};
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
async function browseVolumes(){
 await navigate('#volumes',()=>click('.home-links a[href="#volumes"]'));
 assert(!$('#volumes').closest('[hidden]'));
}
async function volumeNavigation(){
 if($('#home'))await browseVolumes();
 else await navigate('#volumes',()=>{w.location.hash='#volumes'});
 const plan=JSON.parse(vm.runInContext('JSON.stringify(catalog.volumes.map(v=>[v.number,v.title,monograph.volumes[v.number].map(c=>c.id)]))',ctx));
 assert.equal(plan.length,15);
 const rail=n=>'#rail-index .rail-title>a[href="#vol-'+n+'"]';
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
  assert.equal($(rail(n)).getAttribute('aria-current'),'location');
  assert.equal(all('#rail-index .rail-title>a[href^="#vol-"][aria-current]').length,1);
  assert.equal($(rail(n)+' + .rail-toggle').getAttribute('aria-expanded'),'true');
  assert(!$('#rail-'+n).hidden);
 }
 for(const volume of plan){
  const [n]=volume,link=$(rail(n)),button=$(rail(n)+' + .rail-toggle');
  assert(link&&button,'Separate volume link and disclosure for '+n);
  assert.equal(button.getAttribute('aria-controls'),'rail-'+n);
  const before=w.location.hash,content=$('#main').firstElementChild;
  if(!$('#rail-'+n).hidden)button.click();
  button.click();assert(!$('#rail-'+n).hidden);
  button.click();assert($('#rail-'+n).hidden);
  assert.equal(button.getAttribute('aria-expanded'),'false');
  assert.equal(w.location.hash,before);assert.equal($('#main').firstElementChild,content);
  await navigate('#vol-'+n,()=>link.click());
  checkVolume(volume);
  if(n===1){
   click('#main .chapter-row>a[href="#ch-1.1"]');
   await until('#main .volume-overview .passage[data-key="s-1.1.2"] .book-entry');
   assert.equal(w.location.hash,'#vol-1');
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
  if(!$('#rail-'+n).hidden)$(rail(n)+' + .rail-toggle').click();
  assert($('#rail-'+n).hidden);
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
 narrow.matches=true;narrow.dispatchEvent(new w.Event('change'));
 assert($('#book-rail').hidden);
 click('#panel-toggle');
 assert(!$('#book-rail').hidden&&$('#main').inert);
 await navigate('#vol-2',()=>click(rail(2)));
 checkVolume(plan[1]);
 assert($('#book-rail').hidden&&!$('#main').inert);
 assert.equal($('#panel-toggle').getAttribute('aria-expanded'),'false');
 assert.deepEqual(errors,[]);
 console.log('All 15 rail and homepage volume titles, disclosures, return links, chapter, selector and narrow drawer passed');
}
async function topics(){
 const links=all('.problem-links a');
 for(const a of links){
  const key='#'+a.id+'-text';
  a.click();
  await until(key+' .problem-reading :is(.survey-text,.book-entry)');
  await until(key+' a[href^="#s-"]');
  const scope=$(key+' .problem-scope');
  if($(key+' .problem-reading .book-entry'))assert(scope.querySelector('a[href^="#X"]'),a.id);
  assert(!$(key+' .katex-error,'+key+' .tex-fallback'),a.id);
  assert.equal(w.location.hash,'');
  a.click();
  assert($(key).hidden,a.id);
 }
 console.log(links.length,'subjects opened and closed, with source tags and section locations');
}
async function paneNavigation(){
 const results=$('.problem-index'),survey=$('.survey-pane'),volumes=$('#volumes');
 const filter=$('#problem-filter');
 const filterBy=query=>{filter.value=query;filter.dispatchEvent(new w.Event('input'))};
 assert(!results.hidden&&survey.hidden&&volumes.hidden);
 filterBy('Mumford Tate');
 assert.deepEqual(all('.problem-line>a:not([hidden])').map(a=>a.id),['problem-mumford-tate']);
 filterBy('G004');assert(!$('#problem-rh').hidden);
 filterBy('no such entry');assert.equal(all('.problem-group:not([hidden])').length,0);
 await navigate('#problem-abc',()=>{w.location.hash='#problem-abc'});
 assert.equal(filter.value,'');
 const proof=await until('#problem-abc-text .book-proof');
 proof.open=true;
 await navigate('#survey',()=>click('.home-links a[href="#survey"]'));
 assert(results.hidden&&!survey.hidden&&volumes.hidden);
 await navigate('#G026',()=>{w.location.hash='#G026'});
 assert(!doc.title.includes('\\('));
 click('#rail-index a[href="#s-11.4.1"]');
 await until('#volumes .inset-reader .book-entry');
 assert.equal(w.location.hash,'#volumes');
 assert(results.hidden&&survey.hidden&&!volumes.hidden);
 await navigate('#G026',()=>w.history.back());
 assert(!survey.hidden&&$('#G026').open);
 await navigate('#main-results',()=>click('.home-links a[href="#main-results"]'));
 assert(!results.hidden&&survey.hidden&&volumes.hidden&&proof.isConnected&&proof.open);
 assert.deepEqual(errors,[]);
 console.log('Subject filters, direct URLs, rail history and proof state passed');
}
async function run(){
 await until('#home h1');
 assert.equal(all('[data-problem]').length,vm.runInContext('problemById.size',ctx));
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
 click('#problem-rh');
 await until('#problem-rh-text .survey-text');
 click('#problem-abc');
 await until('#problem-abc-text .book-entry');
 click('#problem-abc-text .book-proof summary');
 click('#problem-abc');assert($('#problem-abc-text').hidden);assert(!$('#problem-rh-text').hidden);
 click('#problem-abc');assert($('#problem-abc-text .book-proof').open);
 click('#problem-rh-text .reading-links a.section-location');
 await until('#problem-rh-text .inset-reader .book-entry');
 assert.equal(w.location.hash,'');
 console.log('Front matter, subject index, retained proofs and survey section links passed');
 click('#problem-abc-text .book-entry [data-book-links="in"] summary');
 const reverse=await until('#problem-abc-text .book-entry .reference-label [data-problem]');
 reverse.click();
 await until('#problem-abc-text .reference-label+section.problem-text .book-entry');
 assert.equal(w.location.hash,'');
 await browseVolumes();
 const top='.chapter-row a[href="#ch-1.1"]';
 const chapter=click(top),selector='.passage[data-key="s-1.1.2"]';
 const opened=await until(selector+' .book-entry');
 assert.equal(chapter.getAttribute('aria-expanded'),'true');
 const firstBox=opened.closest('.passage');
 const source=firstBox.querySelector('.source-box');
 source.open=true;
 await until(selector+' .viewer pre');
 const link=firstBox.previousElementSibling;
 assert(link.hash==='#s-1.1.2');
 const old=firstBox.querySelector('.book-proof');
 if(old)old.open=true;
 chapter.click();assert(firstBox.closest('.chapter-outline').hidden);
 chapter.click();assert(!firstBox.closest('.chapter-outline').hidden);
 if(old)assert(old.open);
 click('.chapter-row a[href="#ch-11.4"]');
 const second=await until('.passage[data-key="s-11.4.1"] .book-entry');
 assert(second.closest('.passage').querySelector('.opening-definition'));
 const cursor=click('.subdirs>li>a[href="#s-1.1.4"]');
 await until('.passage[data-key="s-1.1.4"] .book-entry');
 const readBox=doc.getElementById(cursor.getAttribute('aria-controls'));
 const more=readBox.querySelector('.continue');
 if(more){more.click();await until('.passage[data-key="s-1.1.4"] [data-step="2"]')}
 const moreLink=readBox.querySelector('[data-step-link="3"]');
 if(moreLink){moreLink.click();await until('.passage[data-key="s-1.1.4"] [data-step="3"]')}
 link.click();assert(firstBox.hidden);assert(!second.closest('.passage').hidden);
 click('#rail-index a[href="#s-1.1.2"]');
 assert(!firstBox.hidden);assert(firstBox.contains(opened));
 assert.equal(w.location.hash,'#volumes');
 assert.deepEqual(all('[id]').map(el=>el.id).filter((x,i,list)=>list.indexOf(x)!==i),[]);
 console.log('Two inline readers, chapter fold, subsection cursor and rail links passed');
 const noSteps=vm.runInContext('Object.keys(monograph.heads).find(s=>!monograph.heads[s].steps)',ctx);
 if(noSteps){
  click('#rail-index a[href="#s-'+noSteps+'"]');
  await until('.passage[data-key="s-'+noSteps+'"] .formalization');
 }
 assert.equal(w.location.hash,'#volumes');
 assert(!$('.tex-fallback,.katex-error'));
 click(selector+' .passage-bar a[data-direct]');
 await until('.book-reading[data-section="1.1.2"]');
 assert.equal(w.location.hash,'#s-1.1.2');
 w.location.hash='#problem-zilber-pink';await until('#problem-zilber-pink-text .book-entry');
 const toc=$('#problem-zilber-pink-text .book-entry .book-foot a[href^="#s-"]');
 assert(toc);
 w.location.hash='#ch-11.4';await until('.book-sections');
 click('.book-sections a[href="#s-11.4.1"]');
 await until('.book-sections .inset-reader .book-entry');
 assert.equal(w.location.hash,'#ch-11.4');
 assert.deepEqual(errors,[]);
 console.log('Formalization details, direct addresses and stand-alone chapter reading passed');
 await volumeNavigation();
}
(process.argv.includes('--panes')?paneNavigation():process.argv.includes('--topics')?topics():process.argv.includes('--volumes')?volumeNavigation():run()).then(()=>{w.close();process.exit(0)}).catch(e=>{console.error(errors.slice(0,5),e.stack.slice(0,650));process.exit(1)});
