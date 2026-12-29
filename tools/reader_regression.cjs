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
function synthetic(){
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
  const [term,one]=fixture(`def diagonal (n : ℕ) : { k : ℕ // k = n } := ⟨n, by rfl⟩
example (n : ℕ) : ∃ k : ℕ, k = n := by
  exact ⟨n, rfl⟩`);
  assert.match(term.text,/reflexiv|definition|itself|identical/i);
  assert.equal(one.item.kind,'example');
  assert.match(one.statement,/there exists/i);
  assert.match(one.text,/n/);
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
  console.log('Source readings, quantifiers, proof steps, deferred citations, and escaping passed.');
}
if(require.main===module)test().catch(error=>{console.error(error);process.exitCode=1});
module.exports={fixture,entry,plain};
