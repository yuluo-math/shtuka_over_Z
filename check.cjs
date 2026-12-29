// Exercise the static renderer in a minimal document, with no browser dependencies.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(__dirname+'/'+name,'utf8');
const elements = new Map();
const get = selector => {
  if (selector==='canvas') return null;
  if (!elements.has(selector)) elements.set(selector, {
    addEventListener(){}, focus(){}, scrollIntoView(){}, innerHTML:'', value:''
  });
  return elements.get(selector);
};
const api = vm.createContext({
  window:{addEventListener(){},scrollTo(){}}, location:{hash:''},
  document:{querySelector:get,querySelectorAll:()=>[],getElementById:id=>id?get('#'+id):null,addEventListener(){}}
});
for(const file of ['catalog.js','guide.js','art.js','app.js']) vm.runInContext(read(file),api,{filename:file});
const {volumes,tags,chapters,fields,notes,directory,revision,reverse} =
  vm.runInContext('({volumes,tags,chapters,fields,notes,directory,revision,reverse})',api);
assert.equal(chapters.length,4);
assert.equal(fields.length,7);
assert.equal(volumes.length,15);
assert.equal(volumes.flatMap(v=>v.sections).length,190);
assert.equal(volumes.flatMap(v=>v.sections).reduce((n,d)=>n+d[2],0),129496);
assert.equal(Object.keys(tags).length,45);
assert.equal(Object.keys(tags).filter(k=>k.startsWith('G')).length,29);
assert.equal(directory.length,new Set(directory.map(d=>d.id)).size);
const routes=new Set(['home','tags','volumes','group-G','group-S','group-W','group-A',...volumes.map(v=>"book-"+v.number),...directory.map(x=>x.id)]);
const links=new Set();
const pages=new Map();
for (const id of routes) {
  api.location.hash='#'+id;
  api.route();
  const html=get('#main').innerHTML;
  assert(html.includes('<h1>')&&!html.includes('Page not found')&&!html.includes('undefined'),id);
  assert(!/\[[^\]]+\]\(/.test(html),'Unresolved citation '+id);
  if(notes.has(id)&&notes.get(id).chapter.id!==id || /^(group|div|book)-/.test(id))
    assert(html.includes('id="'+id+'"'),'No target '+id);
  for(const [,href] of html.matchAll(/href="([^"]+)"/g)) {
    if(href.startsWith('#')) assert(routes.has(href.slice(1)),id+' → '+href);
    else {
      const u=new URL(href);
      assert.equal(u.origin,'https://github.com');
      assert(u.pathname.includes('/constantterm/gln/')&&u.pathname.includes(revision),href);
      if(u.hash)assert(/^#L\d+(-L\d+)?$/.test(u.hash),href);
      links.add(href);
    }
  }
  assert(!html.includes('Reading path'));
  if(id==='home'||id==='volumes'){
    const sections=Array.from(html.matchAll(/<details id="book-(\d+)" class="book" open>([\s\S]*?)<\/details>/g));
    assert.equal(sections.length,volumes.length);
    for(const [i,[,book,body]] of sections.entries()){
      assert.equal(+book,volumes[i].number);
      const targets=Array.from(body.matchAll(/href="#div-([\d.]+)"/g),m=>m[1]);
      assert.equal(targets.join(','),volumes[i].sections.map(s=>s[0]).join(','));
    }
    for(const c of chapters)assert(html.includes('href="#'+c.id+'"'));
  }
  if(notes.has(id)&&notes.get(id).chapter.id===id)pages.set(id,html);
}
for(const [id,refs] of reverse) {
  const page=pages.get(notes.get(id).chapter.id);
  for(const ref of refs)assert(page.includes('href="#'+ref+'">'+notes.get(ref).title+'</a>'),ref);
}
for(const [query,dest] of [['g026','G026'],['theoremD','theorem-d'],['Frobenius','frobenius'],['Results.weight_monodromy_theorem','G014'],['11.02','div-11.02']]){
  get('#search input').value=query;
  api.search();
  assert(get('#hits').innerHTML.startsWith('<a href="#'+dest+'"'),query);
}
console.log(routes.size+' routes, '+links.size+' distinct pinned URLs, '+[...reverse.values()].reduce((n,r)=>n+r.size,0)+' backlinks. Search checks passed.');
