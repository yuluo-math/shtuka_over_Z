'use strict';
// Run against the checked-in publication. With --automatic the same checks
// also accept one JSON row per line from audit_reader.cjs --linked --print.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const math=require('../reader/tex.js'),katex=require('../vendor/katex/katex.min.js');
const seen=new Set();
const stats={notes:0,automatic:0,inline:0,display:0,linkedDisplays:0,failures:0};
const flags=process.argv.slice(2);
const standalone=flags.includes('--automatic'),quick=flags.includes('--display-only');
const all=flags.includes('--dump');
function verify(id,html,display=false,explicitOnly=false){
  if(!html.trim()||!display&&quick)return;
  const plan=math.plan(html,display,explicitOnly);
  if(explicitOnly)assert(!plan.some(p=>!p.tex&&/\\[a-zA-Z()]/.test(p.raw)),id+' unparsed LaTeX');
  if(!display)math.inProse(plan);
  assert.equal(plan.map(item=>item.raw).join(''),html,'content changed in '+id);
  if(display)assert(plan.length&&plan.every(p=>p.tex||!p.raw.trim()),id+' unparsed display');
  for(const p of plan){
    if(!p.tex)continue;
    stats[p.display?'display':'inline']++;
    if(p.display&&p.refs.length)stats.linkedDisplays++;
    if(all)console.log(JSON.stringify([id,p.raw,p.tex]));
    const key=(p.display?'D':'I')+p.tex;
    if(seen.has(key))continue;
    if(seen.size>=150000)seen.clear();
    seen.add(key);
    try{
      const result=katex.renderToString(math.visual(p),math.options(p));
      assert(result.includes('application/x-tex'));
      assert(!result.includes('katex-error'));
      if(p.refs.length){
        assert(!math.plainTex(p).includes('#texref'));
        for(const [j] of p.refs.entries())assert(result.includes('href="#texref'+j+'">'),'lost citation '+j);
      }
    }catch(err){
      if(stats.failures++<15)console.error(id,p.tex.slice(0,240),err.message.slice(0,120));
    }
  }
}
function passage(id,s){
  if(!s)return;
  const source=s.replace(/<code\b[^>]*>[\s\S]*?<\/code>/g,'').replace(/<span [^>]+class="out"[^>]*>↗<\/span>/g,'');
  const rest=source.replace(/<div class="formula"[^>]*>([\s\S]*?)<\/div>/g,(_,raw)=>{
    verify(id,raw.replace(/<\/?(?:em|b|strong|span)\b[^>]*>/g,''),true);return '\n';
  });
  if(quick)return;
  for(const part of rest.replace(/<a\b[^>]*>(.+?)<\/a>/g,(_,text)=>{
    if(!/\s/.test(text)&&(/^[a-zA-Z]$/.test(text)||math.opNames.has(text)||/[^A-Za-z0-9 ._:,!?'-]/.test(text)))return _;
    return '\n'+text+'\n';
  }).split(/<\/?(?!sub\b|sup\b|i\b|a\b)[a-z]+\b[^>]*>|\n/gi)){
    if(part)verify(id,part);
  }
}
function testBasics(){
  const line=String.raw`The trace on \(V\) restricts to a \(\mathbb Z_\ell\)-linear form.`;
  const authored=math.plan(line,false,true);
  assert.deepEqual(authored.filter(p=>p.tex).map(p=>p.tex),['V','\\mathbb Z_\\ell']);
  assert.equal(authored[2].raw,' restricts to a ');
  assert.equal(authored.map(p=>p.raw).join(''),line);
  const flow=s=>math.inProse(math.plan(s)).filter(p=>p.tex);
  const short=String.raw`For \(x\in\operatorname{End}_{\mathbb Q_\ell}(V)\) let \(y=2x\).`;
  assert(!flow(short).some(p=>p.display));
  const prose=String.raw`Thus \(\sum_{i=1}^n (a_i+b_i)^2=\sum_{i=1}^n(a_i^2+2a_i b_i+b_i^2)\), as claimed.`;
  const items=math.inProse(math.plan(prose));
  assert.equal(items.map(p=>p.raw).join(''),prose);
  assert.equal(items.filter(p=>p.display).length,1);
  assert(items.find(p=>p.display).tex.endsWith(','));
  assert(flow(String.raw`We get \[x=y\].`)[0].display);
  const pair=flow(String.raw`\[MN=t^w I,\qquad R(g)\varphi_g(M)=M\quad(g\in G).\]`)[0];
  const source=math.plainTex(pair), visual=math.visual(pair);
  assert.equal(visual.split('\\allowbreak ').join(''),source);
  assert.equal(visual.split('\\allowbreak ').length,3);
  assert.equal(math.plainTex(pair),source);
  const nested=flow(String.raw`\[\sum_{i\in I}\frac{a_i\quad b_i}{c_i}=1\]`)[0];
  assert.equal(math.visual(nested),nested.tex);
  const expr=s=>math.plan(s,true).map(math.plainTex).join('').replaceAll(' ','');
  assert.equal(expr('ℚ<sub>ℓ</sub>'),'\\mathbb{Q}_{\\ell}');
  assert.equal(expr('End<sub>ℚ<sub>ℓ</sub></sub>(V)'),'\\operatorname{End}_{\\mathbb{Q}_{\\ell}}(V)');
  assert.equal(expr('ρ(σ)'),'\\rho(\\sigma)');
  assert.equal(expr('∑<sub>i∈I</sub>xᵢ²'),'\\sum_{i\\inI}x_{i}^{2}');
  assert.equal(expr('ℤₚ'),'\\mathbb{Z}_{p}');
  assert.equal(expr('∯'), '\\oiint');
  assert(!math.plan('$π<sub>1</sub> + $π<sub>2</sub>').some(t=>t.tex?.includes('<sub>')));
  assert.equal(expr('1/2'),'\\frac{1}{2}');
  assert.equal(expr('√Uᵢ'),'\\sqrt{U_{i}}');
  assert.equal(math.plan('x×y')[0].tex,'x \\times y');
  assert.equal(expr('K̄'),'\\bar{K}');
  assert.equal(expr('a ≤ <a href="#G003">b</a>'),'a\\leb');
  assert.equal(expr(String.raw`\(\sum_{i\in I}x_i\)`),'\\sum_{i\\inI}x_i');
  for(const s of ['A result about a field','Theorem D','G026','X047635N00006','Let a prime be given.'])assert(!math.plan(s).some(p=>p.tex),s);
  assert.equal(math.plan('Let ℓ be a prime.').filter(p=>p.tex).length,1);
  assert.equal(math.plan('A ∩ B').filter(p=>p.tex).length,1);
  assert(!math.options({refs:[]}).trust({command:'\\href',url:'https://example.org'}));
  for(const tex of Object.values(math.texControls))katex.renderToString(tex,math.options({refs:[]}));
}
async function run(){
  testBasics();
  if(standalone){
    const lines=require('node:readline').createInterface({input:process.stdin,crlfDelay:Infinity});
    let summary='';
    for await(const line of lines)if(line.startsWith('{"tag":')){
      const {tag,body,proof}=JSON.parse(line);
      passage(tag,body);passage(tag,proof);stats.automatic++;
    }else summary+=line+'\n';
    assert(stats.automatic>0);
    if(summary.trim()){
      const report=JSON.parse(summary);
      assert.equal(report.entries,stats.automatic);
      console.log(JSON.stringify({report,stats},null,2));
    }
  }else{
    const {api,edition}=require('../check.cjs');
    const dir=path.join(root,'library/notes');
    for(const name of fs.readdirSync(dir).filter(x=>x.endsWith('.json'))){
      for(const e of JSON.parse(fs.readFileSync(path.join(dir,name)))){
        passage(e.id,e.title);passage(e.id,e.body);passage(e.id,e.proof);
        stats.notes++;
      }
    }
    assert.equal(stats.notes,Object.keys(edition.notes).length);
    for(const [k,e] of Object.entries({...edition.topics,...edition.divisions})){
      passage(k,e.body);passage(k,e.summary);passage(k,e.title);
    }
    for(const {id,name,scope,idea} of vm.runInContext('problemById.values()',api)){
      passage(id,name);passage(id,scope);
      if(idea)passage(id,api.paragraphs([idea]));
    }
    const survey=vm.runInContext('survey',api);
    const maps=vm.runInContext('proofMaps',api);
    for(const [id,row] of Object.entries(survey)){
      const lines=[row.title,row.lead,...api.surveyParagraphs(row),...row.links.map(link=>link[2])];
      for(const node of maps[id]||[])lines.push(node.label,node.text);
      for(const line of lines){
        const display=line.startsWith('=');
        const raw=line.replace(/^=/,'').replace(/\[([^\]]+)\]\(#[^)]+\)/g,'$1');
        verify(id,raw.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),display,true);
      }
    }
    const plan=vm.runInContext('monograph',api);
    for(const c of Object.values(plan.volumes).flat()){
      passage(c.id,c.title);passage(c.id,c.objective);
    }
    for(const [id,h] of Object.entries(plan.heads)){
      for(const k of ['title','objective','background','remark'])if(h[k])passage(id,api.paragraphs([h[k]]));
      if(h.opening)passage(id,api.paragraphs([h.opening]));
      if(h.exposition)passage(id,api.paragraphs(h.exposition));
      for(const [,label] of h.landmarks||[])passage(id,label);
    }
    for(const [id,rows] of Object.entries(JSON.parse(fs.readFileSync(path.join(root,'content/subsections.json'))))){
      for(const [,,title,...lines] of rows){
        passage(id,title);
        if(lines.length)passage(id,api.paragraphs(lines));
      }
    }
    for(const [id,[digest,flags,report]] of Object.entries(JSON.parse(fs.readFileSync(path.join(root,'content/reviews.json')))))passage(id,report);
    const {chapters,fields}=vm.runInContext('({chapters,fields})',api);
    for(const c of chapters){
      passage(c.id,c.title);passage(c.id,c.intro);
      for(const s of c.sections)passage(s.id,api.paragraphs(s.text));
    }
    for(const [id,,,,text] of fields)passage(id,api.paragraphs(text.split('~P~')));
  }
  console.error(stats);
  assert.equal(stats.failures,0);
}
run().catch(e=>{console.error(e);process.exitCode=1});
