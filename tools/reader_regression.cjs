'use strict';
// Semantic landmarks for the source reader. The full inventory scan detects
// empty proofs and failures but cannot tell whether a quantifier has changed.
const {api,get,edition}=require('../check.cjs');
const {LeanText,English,Concordant}=require('node:vm').runInContext('({LeanText,English,Concordant})',api);
const assert=require('node:assert/strict');
const plain=s=>s.replace(/<\/li>|<\/p>|<\/div>/g,' ').replace(/<[^>]*>/g,'')
  .replaceAll('↗','').replace(/\s+/g,' ').replaceAll('&lt;','<').replaceAll('&gt;','>')
  .replaceAll('&#39;',"'").replaceAll('&amp;','&').trim();
function fixture(src){
  const lines=src.trim().split('\n'),kinds=['theorem','def','lemma','instance','structure'];
  const headers=[];
  lines.forEach((s,i)=>{
    const m=s.match(/^(theorem|def|lemma|instance|structure)\s+([^\s:(]+)/);
    if(m)headers.push([i+1,kinds.indexOf(m[1]),m[2]]);
  });
  const model={i:0,headers,lines:lines.length};
  const {items,examples}=LeanText.parse(model,lines.join('\n'),kinds);
  const query=English.references([...items,...examples],(e,name)=>'<a href="#test">'+name+'</a>');
  return [...items,...examples].map(item=>{
    const r=English.render(item,query);
    return {...r,item,statement:plain(r.body),text:plain(r.proof||'')};
  });
}
async function entry(i,k){
  const file=await api.readFile(await api.moduleData(i));
  const e=file.get(k-1);
  return {...e,statement:plain(e.body),text:plain(e.proof||''),item:file.items[k-1]};
}
async function examples(){
  const fatou=await entry(0,1);
  assert.match(fatou.statement,/for all sufficiently large n/);
  assert.match(fatou.statement,/for every x, f\(n, x\) converges to g\(x\)/);
  assert.match(fatou.statement,/Then g is integrable/);
  assert.match(fatou.text,/Fatou|liminf/);
  const node=await entry(40,2);
  assert.match(node.text,/their images under .* agree/);
  assert.match(node.text,/injectivity of the natural number embedding/);
  const basis=await entry(40,4);
  assert.match(basis.statement,/natural numbers less than N/);
  assert.match(basis.text,/at its own node/);
  assert.match(basis.text,/at a different node/);
  const fields=await entry(47635,6);
  assert.equal(fields.item.fields.map(e=>e.name).join(' '),'low scale value frobenius short unique algebra');
  assert.match(fields.statement,/compatible/);
  assert.equal((fields.body.match(/<li>/g)||[]).length,7);
  const challenge=await entry(2911,5231);
  assert.equal(challenge.proofTitle,'Proof status');
  assert.match(challenge.text,/placeholder/);
  assert.match(challenge.body,/class="unfolded"/);
  assert.match(challenge.statement,/for every finite type/);
  const tuple=await entry(12367,1);
  assert.match(tuple.text,/10 unnamed components, h11, an unnamed component/);
  const divisibility=await entry(121237,2);
  assert.match(divisibility.text,/a1, a2/);
  assert.match(divisibility.text,/b1, b2/);
  assert.match(divisibility.text,/divisibility criterion/);
  assert.doesNotMatch(divisibility.text,/3 inferred arguments/);
  assert.match(divisibility.proof,/ZMod.intCast_eq_intCast_iff_dvd_sub/);
  const short=await entry(97816,19);
  assert.match(short.text,/k\. Use the given value of k\./);
  assert.match(short.text,/k₀\. Use the given value of k0\./);
  const nested=await entry(9075,29);
  assert.match(nested.text,/mem, term/);
  assert.doesNotMatch(nested.text,/\bsimpa\b/);
  const inequality=await entry(66019,14);
  assert.match(inequality.text,/Rewrite in t successively/);
  assert.match(inequality.text,/linear equalities and inequalities using hx applied to v/);
  assert.doesNotMatch(inequality.text,/\blinarith\b/);
  const change=await entry(38621,2);
  assert.match(change.text,/change of variables criterion/);
  assert.match(change.proof,new RegExp('/mathlib4/blob/'+edition.mentions.mathlib.revision+'/'));
  // Previews select exactly the address shown, do not include code, and must
  // never reproduce the next level of previews inside the current one.
  const anchor=await entry(51286,2);
  assert.match(anchor.mentions,/data-preview=/);
  const target=Number(anchor.mentions.match(/data-preview="(\d+)"/)[1]);
  for(const addr of [target,1,29115231,476350006,386210002,2770030]){
    const html=await Concordant.preview(addr);
    assert.match(html,/class="note-body"/);
    assert(html.includes('href="#'+Concordant.address(addr)+'">Open full entry'));
    assert.doesNotMatch(html,/source-box|data-preview=|<pre/);
    if(addr===1)assert.match(html,/Expository note/);
    if(addr===29115231)assert.match(html,/Proof status/);
  }
}
async function parallelReadings(){
  const m=await api.moduleData(2911),parsed=await api.readFile(m);
  const entries=parsed.model.parallel;
  const {placeholders}=require('../library/specification.json');
  const authored=new Map(require('../library/notes/002911.json').map(e=>[e.id,e]));
  assert.equal(placeholders.length,516);
  assert.equal(edition.coverage.explainedHoles,516);
  assert.equal(edition.coverage.pairedProofs,516);
  for(const i of placeholders){
    assert.equal(entries[i]?.mode,'solution','Missing submission for specification '+i);
    const e=parsed.get(i-1);
    assert(e.proof && e.answer.proof);
    assert.equal(authored.get(e.id)?.placeholder,true);
  }
  assert.equal(Object.values(entries).filter(e=>e.mode==='solution').length,edition.coverage.pairedProofs);
  assert.equal(Object.values(entries).filter(e=>e.mode==='same').length,edition.coverage.shared);
  for(const [i,row] of Object.entries(entries)){
    const e=parsed.get(i-1);
    if(row.mode==='solution'){
      assert.match(e.proof,/placeholder/);
      assert.equal(e.answer.id,row.id);
      assert(row.proof);
    }else{
      assert.equal(e.shared,row.id);
      assert.equal(e.body,row.body);
    }
  }
  for(const j of [1419,1420,2658,2659,2660])assert(!entries[j]);
  for(const j of [1419,1420])assert.match(parsed.pairs(j-1),/extra \[Rank\]/);
  for(const i of [66,...Array.from({length:29},(_,n)=>5203+n)]){
    const html=(await api.declarationPage('X002911N'+String(i).padStart(5,'0'))).body;
    const status=html.indexOf(i===66?'Construction status':'Proof status');
    const heading=html.indexOf('<summary>'+(i===66?'Submitted construction':'Proof outline in the submitted solution')+'</summary>');
    const proof=html.indexOf('class="argument"',heading);
    const submitted=html.indexOf(entries[i].proof,proof);
    assert(status>0 && status<heading && heading<proof && proof<submitted && submitted<html.indexOf('class="source-box"'),'Argument order at '+i);
  }
}
async function challengeIndex(){
  const rows=await api.challengeRows();
  const query=(role='',volume='',q='')=>rows.filter(r=>api.challengeMatch(r,q?q.split(' '):[],role,volume));
  assert.equal(rows.length,5231);
  assert.equal(new Set(rows.map(r=>r.id)).size,5231);
  assert.equal(new Set(rows.map(r=>r.sol)).size,5231);
  assert(rows.every(r=>r.volume&&r.title));
  assert.equal(query('submitted').length,516);
  assert.equal(query('main').length,29);
  assert.equal(query('instance').length,87);
  assert.equal(query('proof').length,400);
  assert.equal(query('other').length,4715);
  assert.equal(query('','12').length,44);
  assert.equal(query('','','g026').length,1);
  assert.equal(query('main','','g026')[0].sol,'X128940N00002');
  assert.equal(query('','12','p curvature').some(r=>r.sol==='X003741N00005'),true);
  for(let k=1;k<=29;k++){
    const html=(await api.comparatorTarget(k)).body;
    const proof=html.indexOf('Proof outline in the submitted solution');
    assert(proof>html.indexOf('Proof status')&&proof<html.indexOf('class="source-box"'));
    assert(html.indexOf('Lean specification')>proof);
  }
}
async function exportsInContext(){
  let commands=0,direct=0,members=0,external=0;
  for(const i of edition.exports.files){
    const m=await api.moduleData(i);
    const parsed=await api.readFile(m),data=await api.moduleExports(parsed.model,parsed);
    assert(data.html.includes('id="reexports"'));
    commands+=parsed.reexports.length;
    for(const r of data.rows){
      if(r.math){assert.equal(r.token,'Finset.HasAntidiagonal.antidiagonal');external++;continue}
      assert(r.n&&r.id,'Unresolved '+i+' '+r.token);
      if(r.member)members++;else direct++;
    }
    if(i===47950){
      assert.equal(data.rows.length,3);
      assert.equal(data.rows[0].id,'X047482N00010');
      assert.match(data.html,/data-preview="474820010"/);
      const view=await Concordant.preview(data.rows[0].n);
      assert.match(view,/class="argument"/);
    }
  }
  assert.equal(commands,edition.exports.commands);
  assert.equal(members,edition.exports.members);
  assert.equal(members+direct,edition.exports.matched);
  assert.equal(members+direct+external,edition.exports.total);
  console.log(commands+' exports, '+direct+' declarations, '+members+' members, '+external+' external.');
}
function synthetic(){
  assert.equal(English.title('norm_le_of_pow','lemma'),'A norm bound from a power estimate');
  assert.equal(English.title('exists_basis','lemma'),'Existence of a basis');
  assert.equal(English.title('sum_pow_ne_zero','lemma'),'Sum of powers ≠ zero');
  const [t,s,r]=fixture(`namespace Check
section
variable {α : Type} (x : α) (h : x = x)
include h in
theorem equality : x = x := h
theorem plain (y : α) : y = y := rfl
end
lemma different (a b : ℕ) (h : a < b) : a ≠ b := ne_of_lt h
end Check`);
  assert.equal(t.item.qualified,'Check.equality');
  assert.match(t.statement,/x equals x \(h\)/);
  assert.doesNotMatch(s.statement,/\bx\b|\bh\b/);
  assert.match(s.statement,/y equals y/);
  assert.match(r.statement,/a is less than b/);
  assert.match(r.statement,/a is different from b/);
  const enumFile={i:0,lines:3,headers:[[1,0,'Space']]};
  const duo=LeanText.parse(enumFile,'inductive Space | 𝔸 | 𝔻\nexport Space (𝔸\n  𝔻)',['inductive']);
  assert.equal(duo.items[0].fields.map(f=>f.name).join(','),'𝔸,𝔻');
  assert.equal(duo.reexports[0].names.join(','),'𝔸,𝔻');
  const [term,one]=fixture(`def diagonal (n : ℕ) : { k : ℕ // k = n } := ⟨n, by rfl⟩
example (n : ℕ) : ∃ k : ℕ, k = n := by
  exact ⟨n, rfl⟩`);
  assert.match(term.text,/reflexiv|definition|itself|identical/i);
  assert.equal(one.item.kind,'example');
  assert.match(one.statement,/there exists/i);
  assert.match(one.text,/n/);
  const [injection,onto,reverse]=fixture(`theorem one (S : Set ℕ) : Set.InjOn id S := fun x hx y hy h => h
lemma two : Function.Surjective (fun n : ℕ => n) := fun a => ⟨a,rfl⟩
lemma three : StrictAnti (fun n : ℤ => -n) := by
  intro _ _ h
  exact neg_lt_neg h`);
  assert.match(injection.text,/two elements x and y in S/);
  assert.match(onto.text,/find a preimage/);
  assert.match(onto.text,/Choose a as the witness/);
  assert.match(reverse.text,/reverses this strict inequality/);
  const [unsafe]=fixture('def label : String := "<script>alert(1)</script>"');
  assert.doesNotMatch(unsafe.body+unsafe.proof,/<script>/i);
  const [defaults]=fixture('def value (a : ℕ := 4) : ℕ := a');
  assert.match(defaults.statement,/4/);
  assert.equal(defaults.item.value,'a');
}
async function test(){
  await api.inventory();
  await examples();
  synthetic();
  await parallelReadings();
  await challengeIndex();
  await exportsInContext();
  console.log('Source readings, quantifiers, proof steps, deferred citations, and escaping passed.');
}
if(require.main===module)test().catch(error=>{console.error(error);process.exitCode=1});
module.exports={fixture,entry,plain};
