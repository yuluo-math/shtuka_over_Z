'use strict';
// A lexical reading of Lean proofs. This module never runs a tactic or assumes
// access to Lean's elaborated types. In particular, a search step is reported
// as a search and an explicitly missing argument remains marked as missing.
const EnglishProof = (() => {
  const starts = new Map(Object.entries({'(':')','[':']','{':'}','⦃':'⦄','⟨':'⟩','⟦':'⟧','⟪':'⟫','‹':'›','⁅':'⁆','⟮':'⟯','⦋':'⦌','⌈':'⌉','⌊':'⌋','⦇':'⦈','⟬':'⟭','⟅':'⟆','⸨':'⸩','⦅':'⦆'}));
  const ends = new Set(starts.values());
  const operators = ['<;>', '<|>', '=>', ':=', '::', '->', '←', '↔', '→', '≔', '⟶', '<|', '|>', '<-', '||', '&&', '==', '!=', '≤', '≥', '⊢', '⊆', '⊇', '∈', '∉', '∧', '∨', '▸', '∃!', '∃', '∀', '¬', '≠', '≃', '≈', '≡', '∣', '∤', '⟹', '⟷', '⟺', '∼', '⊥', '⊤'];
  const opIndex = new Map();
  for (const s of operators) {
    if (!opIndex.has(s[0])) opIndex.set(s[0], []);
    opIndex.get(s[0]).push(s);
  }
  const single = new Set([...',;:=·|<>↦']);
  const code = new Set(['by','have','haveI','let','letI','suffices','show','match','calc','obtain','sorry','admit','nomatch','where']);
  const locals = new Set(['have','haveI','haveI\'','let','letI','letI\'','let_fun','letI!','have!','suffices','obtain','replace','set']);
  const lambdas = new Set(['fun','λ']);
  const relations = new Set(['=','≠','<','>','≤','≥','↔','⊆','⊇','∈','∉','≈','≡','≃','∼','∣','∤','∝','⊂','⊃','⟹','⟺','⟷','≪','≫','≃ₗ','<:','≤ᵐ','≤ᶠ','ᶠ','∼[']);
  const tname = /^@?(?:_root_\.)?[\p{L}\p{M}_][\p{L}\p{M}\p{N}_'.!?₀-₉]*$/u;
  const aname = /^[\p{L}\p{M}_][\p{L}\p{M}\p{N}_'₀-₉]*$/u;
  const punctuation = new Set([';',',',':','=>',':=','<-','←','|','<;>']);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const word = s => String(s||'').replace(/\s+/gu,' ').trim();
  const head = t => t[0]?.v || '';
  const tail = t => t.at(-1)?.v || '';
  const peel = t => {while(t.length===1 && t[0].v==='(' && t[0].kids.length) t=t[0].kids; return t};
  const ix = (t,val,from=0) => {for(let i=from;i<t.length;i++) if(t[i].v===val)return i; return -1};
  const any = (t,vals,from=0) => {for(let i=from;i<t.length;i++) if(vals.includes(t[i].v))return i; return -1};
  // Arguments such as `using h fun x => by ...` and `refine ... by ...`
  // have their own locations and auxiliary lemmas. These cannot be locations
  // or lemmas of the command that encloses the argument.
  const optionIx = (t,val) => {
    for(let i=0;i<t.length;i++){
      if(t[i].v===val||val==='using'&&t[i].v==='using!')return i;
      if(t[i].v==='by'||t[i].v==='calc'||t[i].v==='match')break;
    }
    return -1;
  };
  const sub = n => String(n).replace(/\d/g,x=>'₀₁₂₃₄₅₆₇₈₉'[+x]);
  const list = (a,w='and') => a.length<=1?(a[0]||''):a.length===2?a.join(' '+w+' '):a.slice(0,-1).join(', ')+', '+w+' '+a.at(-1);
  const p = s => s?'<p>'+s+'</p>':'';
  const mathLine = s => '<div class="formula">'+s+'</div>';
  const numbered = xs => xs.length?'<ol>'+xs.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'';
  const finish = s => s && !/[.!?](?:<\/[^>]+>)*$/.test(s)?s+'.':s;
  const cite = s => '<em>'+esc(s)+'</em>';
  const ordinal = n => n>0 && n<11?['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'][n]:String(n)+((n%100>10&&n%100<14)?'th':({1:'st',2:'nd',3:'rd'})[n%10]||'th');
  const lack = 'The source leaves this step unproved.';
  const overload = 'This argument exceeds the size or nesting limit for the English rendering. The full argument is available in the source.';
  const halt = Symbol('proof limit');
  // Keep original offsets, including indentation. Groups are formed with an
  // explicit stack so a source containing very many parentheses cannot recurse.
  function lex(s) {
    const root={kids:[],embedded:false}, stack=[root];
    let i=0,line=0,start=0,n=0;
    const skip = () => {if(s[i++]==='\n'){line++;start=i}};
    const literal = close => {
      i++;
      while(i<s.length){
        if(s[i]===close){i++;break}
        if(close==='"' && s[i]==='\\' && i+1<s.length)i++;
        skip();
      }
    };
    while(i<s.length){
      let c=s[i];
      if(/\s/u.test(c)){skip();continue}
      if(++n>100000 || stack.length>160) throw halt;
      const group=stack.at(-1);
      if(c===group.close){
        i++; group.b=i; group.last=line; stack.pop();
        if(group.embedded)stack.at(-1).embedded=true;
        continue;
      }
      const a=i,row=line,col=i-start;
      const t={v:c,a,b:i+1,row,last:line,col,embedded:false};
      group.kids.push(t);
      if(starts.has(c)){
        t.close=starts.get(c); t.kids=[];
        stack.push(t);i++;continue;
      }
      if(c==='"'||c==='«')literal(c==='"'?'"':'»');
      else if(c==="'" && s[i+2]==="'")i+=3;
      else if(opIndex.has(c)||single.has(c)||ends.has(c)){
        const op=opIndex.get(c)?.find(x=>s.startsWith(x,i)); i+=op?.length||1;
      }else{
        i++;
        while(i<s.length){
          c=s[i];
          if(/\s/u.test(c)||starts.has(c)||ends.has(c)||opIndex.has(c)||single.has(c)||c==='"')break;
          if(c==='«'){literal('»');continue}
          i++;
        }
      }
      t.v=s.slice(a,i);t.b=i;t.last=line;
      if(t.v==='↦')t.v='=>';
      t.embedded=code.has(t.v)||locals.has(t.v);
      if(t.embedded)group.embedded=true;
    }
    // A fragment can end halfway through a parenthesized argument.
    while(stack.length>1){
      const g=stack.pop();g.b=s.length;g.last=line;
      if(g.embedded)stack.at(-1).embedded=true;
    }
    return root.kids;
  }
  function comments(s){
    if(!s.includes('--')&&!s.includes('/-'))return s;
    let result='',i=0,start=0,depth=0;
    while(i<s.length){
      const c=s[i],d=s[i+1];
      if(!depth&&(c==='"'||c==='«')){
        const end=c==='"'?'"':'»';i++;
        while(i<s.length && s[i]!==end){if(end==='"'&&s[i]==='\\')i++;i++}
        i++;continue;
      }
      if(!depth&&c==='-'&&d==='-'){
        result+=s.slice(start,i);while(i<s.length&&s[i]!=='\n')i++;
        start=i;continue;
      }
      if(c==='/'&&d==='-'){
        if(!depth)result+=s.slice(start,i)+' ';
        depth++;i+=2;continue;
      }
      if(depth&&c==='-'&&d==='/'){
        depth--;i+=2;if(!depth)start=i;continue;
      }
      if(depth&&c==='\n')result+='\n';
      i++;
    }
    return result+(depth?'':s.slice(start));
  }
  function split(t,at,keepEmpty=false){
    let a=0,waiting=0,multi=''; const out=[];
    for(let i=0;i<t.length;i++){
      const v=t[i].v;
      if(at===','){
        if([';','<;>','with','at','using','=>'].includes(v)||onNewLine(t,i)&&t[i-1].v!==',')multi='';
        if(['generalize','induction','cases','fin_cases','rcases'].includes(v)&&i>0&&
           (onNewLine(t,i)||['by',';','<;>','·','=>'].includes(t[i-1].v)))multi=v;
      }
      // An opening norm or absolute value sign can be attached directly to
      // a binder. In ‖∏ i ∈ S, f i‖ the comma belongs to the product.
      if(at===','&&/^[‖|↑⇑⁻+−-]*(?:∀|∃!?|[∑∏][ᶠ']?|⋃|⋂|⨆|⨅|⨍|∫[⁻⁺]?|⨁|⨂|⋀|⋁|⨄|⨀)$/u.test(v)){
        waiting++;continue;
      }
      if(v!==at)continue;
      if(waiting){waiting--;continue}
      // In ⟨..., by induction n, h using ... with ...⟩ the comma belongs
      // to the command. The same applies to simultaneous generalizations.
      if(multi&&at===','&&i+1<t.length){
        let k=i+1;
        while(k<t.length&&!['by',';','<;>','using','with','at','=',',','=>'].includes(t[k].v)&&
              (k===i+1||!onNewLine(t,k)))k++;
        const follow=t[k]?.v;
        if(multi==='generalize'?follow==='=':[';','<;>','using','with',','].includes(follow))continue;
      }
      if(i>a||keepEmpty)out.push(t.slice(a,i));a=i+1;
      multi='';
    }
    if(a<t.length||keepEmpty)out.push(t.slice(a));
    return out;
  }
  // A lambda, a local proof or a match inside an application consumes the
  // remaining argument. A suffix such as (h a).2.1 stays with its receiver.
  function args(t) {
    const out=[];let a=0;
    for(let i=0;i<t.length;i++){
      const x=t[i];
      if(i>0 && x.a>t[i-1].b && t[i-1].v!=='@' && !x.v.startsWith('.{')){
        out.push(t.slice(a,i));a=i;
      }
      if(lambdas.has(x.v)||locals.has(x.v)||['show','match','by','calc','if','dite','nomatch'].includes(x.v))break;
      if(x.v==='<|'||x.v==='$'){
        if(i>a)out.push(t.slice(a,i));
        a=i+1;break;
      }
    }
    if(a<t.length)out.push(t.slice(a));
    return out.filter(x=>x.length);
  }
  const onNewLine = (t,i) => !!i&&t[i].row>t[i-1].last;
  const continuation = new Set([':=','=>','→','↔','∧','∨','=',',','<|','<;>','from','then','else','using','using!','by']);
  function stepContinuation(t,i){
    const prev=t[i-1].v,v=t[i].v;
    if(continuation.has(prev)&&v!=='·')return true;
    if(['→','∧','∨','↔',':',':=','<;>','using','using!'].includes(v))return true;
    // In `rw [...] at exact`, "exact" is the name of a local hypothesis.
    return ['exact','apply','refine','refine\'','show','use','exact_mod_cast'].includes(prev)&&
      (i===1||onNewLine(t,i-1)||[';','<;>','·','=>','by','try','all_goals','any_goals'].includes(t[i-2].v));
  }
  const freshStep = new Set(['all_goals','any_goals','simp','simp_all','simpa','rw','rwa','grw','change','show','unfold','rcases','rintro','intro','ext','ext1','have','haveI','let','letI','refine','obtain','constructor','exact','exact_mod_cast','apply','apply_fun','first','try','by_cases','by_contra','induction','cases','case','next','·','linarith','nlinarith','ring','grind','omega','norm_num','positivity','assumption','rfl','gcongr','congr']);
  function layout(t,mode='steps',inlineStart=false){
    if(!t.length)return [];
    const boundaries=[];let minimum=Infinity;
    for(let i=1;i<t.length;i++){
      if(!onNewLine(t,i))continue;
      boundaries.push(i);
      // A right-hand side can start flush left after :=. Its indentation
      // must not reduce the base column of the entire surrounding proof.
      if(mode==='steps'&&stepContinuation(t,i))continue;
      if(mode==='calc'&&t[i-1].v===':=')continue;
      if(t[i].col<minimum)minimum=t[i].col;
    }
    let base=t[0].col;
    if(minimum<Infinity&&(base===0||base>minimum))base=minimum;
    if(inlineStart&&minimum>base&&boundaries.length&&
       !t.slice(0,boundaries[0]).some(x=>['by','fun','λ','match','calc','with','=>','·'].includes(x.v))&&
       boundaries.some(i=>t[i].col===minimum&&freshStep.has(t[i].v)))base=minimum;
    if(mode==='fields'){
      const nextFields=boundaries.filter(i=>aname.test(t[i].v)&&!locals.has(t[i].v)&&t[i].v!=='by'&&t[i].v!=='show'&&t[i].v!=='exact'&&t[i].v!=='refine'&&t[i].v!=='intro'&&
        (()=>{
          for(let j=i+1;j<t.length&&j<i+120;j++){
            if(onNewLine(t,j))break;
            if(t[j].v===':=')return true;
            if(!aname.test(t[j].v)&&!['(','{','[','⦃',':'].includes(t[j].v))break;
          }
          return false;
        })());
      if(nextFields.length){
        let fieldCol=Infinity;
        for(const i of nextFields)fieldCol=Math.min(fieldCol,t[i].col);
        const cut=new Set(nextFields.filter(i=>t[i].col<=fieldCol));
        // Lean also permits shorthand fields on a line of their own.
        for(const i of boundaries){
          if(t[i].col!==fieldCol||!aname.test(t[i].v)||freshStep.has(t[i].v)||locals.has(t[i].v))continue;
          if(i+1===t.length||onNewLine(t,i+1)||t[i+1].v===',')cut.add(i);
        }
        return [0,...[...cut].sort((a,b)=>a-b)].map((i,j,a)=>t.slice(i,a[j+1]??t.length));
      }
      return [t];
    }
    const result=[]; let a=0;
    for(const i of boundaries){
      const v=t[i].v, prev=t[i-1].v;
      if(t[i].col>base)continue;
      if(mode==='steps' && stepContinuation(t,i))continue;
      if(mode==='calc'&&prev===':=')continue;
      if(mode==='steps' && t[a].v==='calc' && (i===a+1||v==='_'||relations.has(v)))continue;
      result.push(t.slice(a,i));a=i;
    }
    if(a<t.length)result.push(t.slice(a));
    return result;
  }
  // Parse the outer shape only. This routine intentionally makes no claims
  // about reducible definitions, typeclass search or the elaborator's goal.
  function shape(goal){
    if(!goal||goal.length>50000)return {kind:''};
    const t=peel(lex(goal)),v=head(t);
    const raw=(a,b=t.length)=>a<b?goal.slice(t[a].a,t[b-1].b).trim():'';
    if(!t.length)return {kind:''};
    if(['∀','∃','∃!'].includes(v)){
      const j=ix(t,',',1);
      if(j>1){
        const binding=t.slice(1,j);
        let names=[],type='',rest='';
        const x=binding[0];
        if(binding.length>=3&&aname.test(x.v)&&['∈','∉','≤','≥','<','>','≠','⊆','⊂'].includes(binding[1].v)){
          const restricted=raw(1,j),body=raw(j+1);
          return {kind:v,name:x.v,type:'',body:'('+restricted+')'+(v==='∀'?' → ':' ∧ ')+'('+body+')'};
        }
        if(x.kids && ['(','{','[','⦃'].includes(x.v)){
          const k=ix(x.kids,':');
          if(k>0){
            names=x.kids.slice(0,k).map(t=>t.v);
            type=goal.slice(x.kids[k].b,x.b-1).trim();
          }else if(x.v==='['){names=['_'];type=goal.slice(x.a+1,x.b-1).trim()}
          else names=x.kids.map(t=>t.v);
          rest=raw(2,j);
        }else {
          const k=ix(t,':',1);
          if(k>1&&k<j){names=binding.slice(0,k-1).map(t=>t.v);type=raw(k+1,j)}
          else names=binding.map(t=>t.v);
        }
        if(names.length&&names.every(x=>aname.test(x))){
          const other=names.slice(1);
          const newBind=(other.length?'('+other.join(' ')+(type?' : '+type:'')+') ':'')+rest;
          return {kind:v,name:names[0],type,body:(newBind.trim()?v+' '+newBind.trim()+', ':'')+raw(j+1)};
        }
      }
      return {kind:v};
    }
    if(['let','fun','have','if','match'].includes(v))return {kind:''};
    // A trailing quantifier binds the remainder of its clause. A connective
    // in its body is not the outer connective of the entire goal.
    const outer=any(t,['∀','∃','∃!','fun','let','have','match','by'],1);
    const front=outer<0?t:t.slice(0,outer);
    for(const k of ['↔','→','∨','∧','=']){
      const j=ix(front,k);
      if(j>0&&j<t.length-1)return {kind:k,left:raw(0,j),right:raw(j+1)};
    }
    if(v==='¬')return {kind:'¬',left:raw(1),right:'False'};
    return {kind:v==='False'||v==='True'?v:''};
  }
  function substitute(s,name,value){
    if(!s||!name||!value||value===name)return s||'';
    // Avoid claiming a renamed type when dependent binder capture is possible.
    if(value==='_'||!aname.test(name)||!aname.test(value)&&!/^\d+$/.test(value))return '';
    const re=/[\p{L}\p{M}_][\p{L}\p{M}\p{N}_'₀-₉]*/gu;
    const hits=s.match(re)||[];
    if(hits.includes(value)&&hits.includes(name))return '';
    return s.replace(re,(x,at)=>x===name&&s[at-1]!=='.'?value:x);
  }
  const facts = new Map(Object.entries({
    'MeasureTheory.integral_nonneg':'nonnegativity of the integral','integral_nonneg':'nonnegativity of the integral',
    'ae_of_all':'the almost-everywhere form of the pointwise assertion','liminf_le_of_frequently_le':'the liminf bound from a frequently valid upper bound',
    'liminf_le_of_frequently_le\'':'the liminf bound from a frequently valid upper bound',
    'Real.enorm_eq_ofReal':'the extended norm of a nonnegative real number','ofReal_integral_eq_lintegral_ofReal':'agreement of the integral with the lower integral for a nonnegative integrable function',
    'ENNReal.ofReal_le_ofReal':'monotonicity of the nonnegative real embedding','ENNReal.ofReal_le_ofReal_iff':'the order comparison for real numbers with a nonnegative upper bound',
    'integrable_of_tendsto':'integrability of the almost-everywhere limit with finite lower-integral liminf',
    'lintegral_enorm_le_liminf_of_tendsto':'Fatou’s inequality for the extended norms',
    'ENNReal.ofReal_ne_top':'finiteness of the extended nonnegative real associated to a real number',
    'ne_top_of_le_ne_top':'finiteness under a finite upper bound',
    'ae_all_iff':'the almost-everywhere criterion for countably many conditions',
    'exists_rat_lt':'existence of a smaller rational number','exists_rat_gt':'existence of a larger rational number',
    'ge_of_tendsto\'':'preservation of lower bounds under limits','le_of_tendsto\'':'preservation of upper bounds under limits',
    'measure_mono':'monotonicity of the measure','subset_iUnion':'inclusion in an indexed union','iInter_subset':'inclusion of an indexed intersection in a factor',
    'Set.mem_union':'membership in a union','Set.mem_inter_iff':'membership in an intersection','Set.mem_setOf_eq':'the defining membership condition','not_or':'De Morgan’s law for a disjunction','not_and':'the negation of a conjunction',
    'sub_ne_zero':'the criterion for a nonzero difference','div_mul_cancel₀':'cancellation of a nonzero denominator',
    'CategoryTheory.Functor.map_comp':'compatibility of the functor with composition','op_comp':'the order of composition under passage to the opposite category',
    'le_refl':'reflexivity of ≤','le_rfl':'reflexivity of ≤','le_antisymm':'antisymmetry of ≤','le_trans':'transitivity of ≤','lt_trans':'transitivity of <','lt_of_le_of_lt':'the implication from ≤ followed by < to <','lt_of_lt_of_le':'the implication from < followed by ≤ to <',
    'lt_irrefl':'irreflexivity of <','le_of_lt':'the passage from < to ≤','ne_of_lt':'the inequality implied by <','not_lt_of_ge':'the incompatibility of ≥ and <','not_le_of_gt':'the incompatibility of > and ≤',
    'Subset.antisymm':'mutual inclusion','Set.Subset.antisymm':'mutual inclusion','Set.ext':'set extensionality','Subtype.ext':'equality of the underlying elements','Subsingleton.elim':'uniqueness in a subsingleton','funext':'function extensionality','propext':'propositional extensionality',
    'Eq.refl':'reflexivity of equality','Eq.symm':'symmetry of equality','Eq.trans':'transitivity of equality','Eq.mp':'substitution along the equality','Eq.mpr':'substitution along the reversed equality','Iff.mp':'the forward implication','Iff.mpr':'the reverse implication','Iff.trans':'transitivity of equivalence','Iff.symm':'symmetry of equivalence',
    'And.left':'the first conjunct','And.right':'the second conjunct','Classical.choice':'the axiom of choice','Classical.choose':'the chosen witness','Classical.choose_spec':'the defining property of the chosen witness','Classical.byContradiction':'proof by contradiction','Classical.em':'the law of excluded middle',
    'Exists.choose':'the chosen witness','Exists.choose_spec':'the property of the chosen witness','Exists.elim':'elimination of the existential quantifier','Or.elim':'the two cases of the disjunction','False.elim':'elimination of a contradiction','False.rec':'elimination of a contradiction','absurd':'incompatibility of a proposition with its negation',
    'congrArg':'application of a function to equal arguments','congrFun':'evaluation of equal functions','congr':'congruence','rfl':'reflexivity','Iff.rfl':'reflexivity of equivalence','trivial':'the trivial assertion','True.intro':'the truth of the proposition True','inferInstance':'the instance available in the current context','inferInstanceAs':'instance synthesis for the indicated type','byContradiction':'proof by contradiction',
    'add_zero':'the identity x + 0 = x','zero_add':'the identity 0 + x = x','one_mul':'the identity 1 · x = x','mul_one':'the identity x · 1 = x','zero_mul':'the identity 0 · x = 0','mul_zero':'the identity x · 0 = 0','sub_self':'the identity x − x = 0','sub_zero':'the identity x − 0 = x','div_one':'the identity x / 1 = x','pow_one':'the identity x¹ = x','pow_zero':'the identity x⁰ = 1',
    'mul_assoc':'associativity of multiplication','add_assoc':'associativity of addition','mul_comm':'commutativity of multiplication','add_comm':'commutativity of addition','add_mul':'right distributivity','mul_add':'left distributivity','map_add':'preservation of addition','map_mul':'preservation of multiplication','map_zero':'preservation of zero','map_one':'preservation of one','map_sub':'preservation of subtraction','map_sum':'preservation of finite sums','map_prod':'preservation of finite products','map_pow':'preservation of powers','map_smul':'compatibility with scalar multiplication','Function.comp_apply':'the definition of function composition',
    'Finset.sum_congr':'termwise equality in the finite sum','Finset.prod_congr':'termwise equality in the finite product','Finset.sum_eq_zero':'vanishing of the individual summands','Finset.sum_add_distrib':'additivity of the finite sum','add_nonneg':'nonnegativity of a sum','mul_nonneg':'nonnegativity of a product','mul_pos':'positivity of a product','add_pos':'positivity of a sum','pow_nonneg':'nonnegativity of a power of a nonnegative number','zero_le_one':'the inequality 0 ≤ 1','zero_lt_one':'the inequality 0 < 1','Nat.zero_le':'nonnegativity of a natural number'
  }));
  for(const [name,description] of Object.entries({
    "Category.assoc":"associativity of composition",
    "Category.comp_id":"the identity f ≫ 𝟙 = f",
    "Category.id_comp":"the identity 𝟙 ≫ f = f",
    "Matrix.mul_assoc":"associativity of matrix multiplication",
    "Matrix.mul_apply":"the entry formula for matrix multiplication",
    "Module.End.mul_apply":"evaluation of a product of endomorphisms by composition",
    "pullback.lift_fst":"the first projection of the map to the pullback",
    "pullback.lift_snd":"the second projection of the map to the pullback",
    "pullback.hom_ext":"equality of maps to a pullback from their two projections",
    "Spec.map_comp":"contravariant functoriality of Spec",
    "smul_eq_mul":"the identification of scalar multiplication with multiplication",
    "nsmul_eq_mul":"the identification of repeated addition with multiplication by a natural number",
    "smul_smul":"associativity of the scalar action",
    "mul_smul":"the action of a product of scalars",
    "one_smul":"the identity 1 • x = x",
    "smul_zero":"the identity a • 0 = 0",
    "zero_smul":"the identity 0 • x = 0",
    "Algebra.smul_def":"scalar multiplication through the algebra structure map",
    "Pi.smul_apply":"pointwise scalar multiplication",
    "Pi.add_apply":"pointwise addition",
    "Pi.sub_apply":"pointwise subtraction",
    "Pi.mul_apply":"pointwise multiplication",
    "Pi.one_apply":"evaluation of the constant function 1",
    "Pi.zero_apply":"evaluation of the constant function 0",
    "Finset.mul_sum":"left multiplication through a finite sum",
    "Finset.sum_mul":"right multiplication through a finite sum",
    "Finset.mem_univ":"membership in the full finite set",
    "Finset.mem_filter":"the criterion for membership in a filtered finite set",
    "Finset.mem_image":"the criterion for membership in the image of a finite set",
    "Finset.sum_le_sum":"termwise comparison of finite sums",
    "Finset.sum_neg_distrib":"negation through a finite sum",
    "Finset.sum_sub_distrib":"subtraction through a finite sum",
    "Fintype.card_fin":"the cardinality of Fin n",
    "Finset.mem_union":"the disjunction describing membership in a union",
    "true_and":"the identity (True ∧ P) ↔ P",
    "and_true":"the identity (P ∧ True) ↔ P",
    "false_or":"the identity (False ∨ P) ↔ P",
    "or_false":"the identity (P ∨ False) ↔ P",
    "if_pos":"the true branch of the conditional",
    "if_neg":"the false branch of the conditional",
    "ite_and":"the nested conditional for a conjunction",
    "sub_eq_zero":"the equivalence x − y = 0 ↔ x = y",
    "mul_eq_zero":"the zero-product criterion",
    "div_eq_zero_iff":"the criterion for a zero quotient",
    "mul_ne_zero":"nonvanishing of a product",
    "pow_ne_zero":"nonvanishing of a power",
    "one_ne_zero":"the inequality 1 ≠ 0",
    "zero_ne_one":"the inequality 0 ≠ 1",
    "mul_le_mul_of_nonneg_left":"monotonicity of left multiplication by a nonnegative factor",
    "mul_le_mul_of_nonneg_right":"monotonicity of right multiplication by a nonnegative factor",
    "mul_le_mul":"comparison of products under the given sign conditions",
    "add_le_add":"addition of the two inequalities",
    "le_of_eq":"the weak inequality following from equality",
    "pow_succ":"the identity aⁿ⁺¹ = aⁿ · a",
    "pow_succ'":"the identity aⁿ⁺¹ = a · aⁿ",
    "mul_pow":"the power of a product",
    "pow_mul":"the rule for a product of exponents",
    "pow_add":"the rule for a sum of exponents",
    "one_pow":"the identity 1ⁿ = 1",
    "pow_pos":"positivity of a power of a positive element",
    "one_pos":"positivity of 1",
    "Real.exp_pos":"positivity of the real exponential",
    "le_max_left":"the first lower bound on the maximum",
    "le_max_right":"the second lower bound on the maximum",
    "le_top":"the defining upper bound of the greatest element",
    "max_le":"the criterion for bounding a maximum from above",
    "le_inf":"the criterion for a lower bound on a meet",
    "sup_le":"the criterion for an upper bound on a join",
    "mul_left_cancel₀":"left cancellation by a nonzero factor",
    "mul_right_cancel₀":"right cancellation by a nonzero factor",
    "add_mem":"closure under addition",
    "mul_mem":"closure under multiplication",
    "inv_mem":"closure under inversion",
    "sum_mem":"closure under finite sums",
    "zero_mem":"membership of zero",
    "one_mem":"membership of one",
    "Submodule.smul_mem":"closure of the submodule under scalar multiplication",
    "Submodule.sum_mem":"closure of the submodule under finite sums",
    "Submodule.subset_span":"inclusion in the generated submodule",
    "map_inv":"preservation of inverses",
    "map_div₀":"preservation of division",
    "map_natCast":"preservation of natural number casts",
    "map_neg":"preservation of negation",
    "Units.val_mul":"multiplication of the underlying elements of units",
    "Nat.cast_nonneg":"nonnegativity of the image of a natural number",
    "norm_mul":"multiplicativity of the norm",
    "norm_pow":"the norm of a power",
    "norm_nonneg":"nonnegativity of the norm",
    "abs_nonneg":"nonnegativity of the absolute value",
    "div_nonneg":"nonnegativity of a quotient",
    "continuous_const":"continuity of a constant function",
    "continuous_subtype_val":"continuity of the inclusion of a subtype",
    "tendsto_nhds_unique":"uniqueness of limits",
    "integral_congr_ae":"invariance of the integral under almost-everywhere equality",
    "Prod.ext":"equality of ordered pairs from their two coordinates",
    "Units.ext":"equality of units from their underlying elements",
    "RingHom.ext":"pointwise equality of ring homomorphisms",
    "LinearMap.ext":"pointwise equality of linear maps",
    "Matrix.ext":"entrywise equality of matrices",
    "LinearMap.congr_fun":"evaluation of equal linear maps",
    "DFunLike.congr_fun":"evaluation of equal functions at the same argument",
    "Fin.cases":"the zero and successor cases for a finite ordinal",
    "List.cons_lt_cons_iff":"lexicographic comparison by the heads and tails of the two lists",
    "mul_left_comm":"interchange of the two left factors",
    "add_left_comm":"interchange of the first two summands",
    "Fin.elim0":"elimination of an impossible index in Fin 0",
    "Relation.ReflTransGen.head_induction_on":"induction on the first step of the reflexive transitive closure",
    "Set.mem_range":"the criterion for belonging to the range",
    "Set.mem_image":"the image membership criterion",
    "Finset.mem_insert":"membership after inserting one element",
    "Equiv.apply_symm_apply":"evaluation after the inverse equivalence",
    "Equiv.symm_apply_apply":"evaluation of the inverse after the equivalence",
    "apply_symm_apply":"the identity obtained by applying a map after its inverse",
    "symm_apply_apply":"the identity obtained by applying the inverse after the map",
    "Submodule.span_le":"the universal property of the generated submodule",
  }))facts.set(name,description);
  // These equivalences are commonly projected with .1 and .2. Resolve
  // the direction before reading the supplied argument.
  for(const [name,label] of Object.entries({
    abs_le:'the two-sided bound for absolute value',abs_lt:'the strict two-sided bound for absolute value',
    'ZMod.intCast_eq_intCast_iff_dvd_sub':'the divisibility criterion for equality modulo an integer',
    'Real.exp_injective':'injectivity of the real exponential',
    monotone_nat_of_le_succ:'the successive-term criterion for monotonicity on the natural numbers',
    'Set.univ':'the whole space',sub_add_cancel:'cancellation of subtraction followed by addition',
    'norm_one':'the norm of one','Set.image_univ':'the image of the entire domain',
    'measurableSet_univ':'measurability of the whole space',
    'MeasureTheory.integrableOn_univ':'the criterion for integrability on the whole space',
    'Filter.Eventually.of_forall':'the eventual consequence of a pointwise assertion'
  }))facts.set(name,label);
  // Use the same mathematical descriptions for terms without external links
  // and for citations that point to the locked version of Mathlib.
  for(const [name,label] of Object.entries({
    "neg_lt_neg": "reversal of a strict inequality by negation",
    "neg_le_neg": "reversal of a weak inequality by negation",
    "Fin.ext": "equality of finite indices from equality of their values",
    "Fin.ext_iff": "the equality criterion for finite indices",
    "Fin.val_injective": "injectivity of the value map on finite indices",
    "Fin.ofNat": "the index obtained by reduction modulo its bound",
    "Nat.cast_injective": "injectivity of the natural number embedding",
    "Nat.cast_zero": "the image of zero under the natural number map",
    "Nat.cast_add": "additivity of the natural number map",
    "Int.cast_natCast": "compatibility of the integer and natural number maps",
    "Nat.card_congr": "invariance of cardinality under an equivalence",
    "Nat.strong_induction_on": "strong induction on the natural number",
    "Fintype.equivFin": "an enumeration of the finite type by consecutive indices",
    "card_univ": "the size of the full finite set",
    "mem_univ": "membership in the full set",
    "exists_nat_gt": "the Archimedean property of the natural numbers",
    "lt_add_one": "the strict increase obtained by adding one",
    "one_lt_two": "the inequality 1 < 2",
    "one_le_two": "the inequality 1 ≤ 2",
    "le_of_tendsto": "passage of an eventual upper bound to the limit",
    "squeeze_zero": "the squeeze theorem at zero",
    "exists_pow_lt_of_lt_one": "the existence of a sufficiently small power",
    "tendsto_pow_atTop_nhds_zero_of_lt_one": "convergence to zero of powers with nonnegative base less than one",
    "eventually_atTop": "the eventual lower threshold criterion",
    "eventually_countable_forall": "the countable conjunction of eventual assertions",
    "tendsto_id": "convergence of the identity map",
    "Metric.tendsto_nhds": "the distance criterion for convergence",
    "ContinuousOn": "continuity on a set",
    "continuous_iff_continuousAt": "the pointwise criterion for continuity",
    "Differentiable": "differentiability",
    "dist_nonneg": "nonnegativity of distance",
    "isClosed_iInter": "closedness of an arbitrary intersection of closed sets",
    "isClosed_le": "closedness of the weak inequality locus",
    "closure_minimal": "minimality of the closure among closed supersets",
    "MeasurableSet": "measurability of a set",
    "Set.mem_of_eq_of_mem": "transport of membership along equality",
    "Set.mem_singleton_iff": "the equality criterion for singleton membership",
    "Set.mem_iInter": "membership in every set of the intersection",
    "Set.forall_mem_range": "quantification over the elements of a range",
    "Set.range_comp": "the range of a composite as an image",
    "Set.Icc": "the closed interval",
    "Set.countable_empty": "countability of the empty set",
    "mem_range": "the existence of a preimage",
    "mem_of_superset": "passage to a larger set",
    "mem_filter": "the membership criterion for the filtered set",
    "Finset.le_sup": "the bound of a term by the finite supremum",
    "Finset.mem_coe": "membership in the set underlying a finite set",
    "Finset.mem_singleton_self": "membership in one’s own singleton",
    "Finset.mem_union_right": "inclusion of the right finite set in the union",
    "Finset.mem_union_left": "inclusion of the left finite set in the union",
    "Finset.ne_of_mem_erase": "exclusion of the deleted element",
    "Multiset.map_cons": "mapping after adjoining an element to a multiset",
    "Function.update_self": "evaluation of an updated function at the changed argument",
    "Function.update_of_ne": "invariance of an updated function away from the changed argument",
    "Fin.cons": "extension of a finite tuple by a first entry",
    "if_congr": "congruence of the two branches of a conditional",
    "dif_pos": "the true branch with its supporting proof",
    "dif_neg": "the false branch with the proof of negation",
    "dite_true": "the true branch of a dependent conditional",
    "dite_false": "the false branch of a dependent conditional",
    "mul_ite": "distribution of multiplication over a conditional",
    "sup_le_sup_left": "monotonicity of the join with a fixed first argument",
    "sup_le_sup": "monotonicity of the join in both arguments",
    "le_sup_of_le_right": "the join bound from its second term",
    "top_unique": "the characterization of the greatest element",
    "sub_div": "division of a difference by a common denominator",
    "div_lt_iff₀": "clearing a positive denominator in a strict upper bound",
    "div_le_iff₀'": "clearing a positive denominator in an upper bound",
    "div_le_one_of_le₀": "the unit bound for a quotient",
    "inv_mul_le_iff₀": "moving the inverse of a positive factor across an inequality",
    "eq_div_iff": "the equality criterion after clearing a nonzero denominator",
    "div_eq_inv_mul": "division expressed by multiplication by the inverse",
    "one_div": "the reciprocal as an inverse",
    "zero_div": "division of zero",
    "mul_div_cancel_left₀": "cancellation of a nonzero left factor with the divisor",
    "mul_inv_cancel_right": "cancellation of a right factor with its inverse",
    "inv_mul_cancel_left₀": "cancellation of a nonzero factor against its inverse on the left",
    "eq_inv_of_mul_eq_one_left": "identification of an inverse from a product equal to one",
    "inv_mul_eq_one": "the equality criterion for an inverse times an element to be one",
    "mul_eq_zero_of_right": "vanishing of a product with zero right factor",
    "mul_le_one₀": "the unit bound for a product",
    "mul_le_mul'": "order preservation by multiplication",
    "le_mul_of_one_le_right": "the lower bound obtained by a right factor at least one",
    "one_le_mul_of_one_le_of_one_le": "the unit lower bound for a product of factors at least one",
    "neg_mul": "multiplication by a negative on the left",
    "dvd_rfl": "reflexivity of divisibility",
    "dvd_zero": "divisibility of zero",
    "map_dvd": "preservation of divisibility",
    "pow_two": "the square as a product",
    "zpow_one": "the integer power with exponent one",
    "zpow_mul": "the power law for a product of integer exponents",
    "pow_le_pow_of_le_one": "comparison of powers of a nonnegative base bounded by one",
    "map_zpow": "preservation of integer powers",
    "map_zpow₀": "preservation of integer powers by a map preserving zero",
    "smul_nonneg": "nonnegativity of a scalar multiple",
    "smul_inv_smul": "cancellation of a scalar action with its inverse",
    "inv_smul_smul₀": "cancellation of a nonzero scalar action by its inverse",
    "zsmul_eq_mul": "integer scalar multiplication as a product",
    "norm_sum_le": "the triangle inequality for a finite sum",
    "norm_prod": "multiplicativity of the norm over a finite product",
    "norm_algebraMap'": "the norm of an element transported by the algebra map",
    "Real.rpow_natCast": "agreement of real powers with natural powers",
    "Real.rpow_add": "the product formula for addition of real exponents",
    "Real.rpow_pos_of_pos": "positivity of a real power with positive base",
    "Real.rpow_nonneg": "nonnegativity of a real power with nonnegative base",
    "Real.rpow_le_rpow_of_exponent_le": "monotonicity in the exponent for a base at least one",
    "Real.exp_le_exp": "comparison of real exponentials by their exponents",
    "Real.exp_log": "cancellation of the logarithm by the exponential",
    "exp_pos": "positivity of the exponential",
    "Complex.exp": "the complex exponential",
    "Complex.exp_add": "the addition law for the complex exponential",
    "ENNReal.ofReal": "the nonnegative part in the extended nonnegative reals",
    "ENNReal.ofReal_mul": "the product formula for the nonnegative real embedding",
    "integral_sub": "linearity of integration over differences",
    "integral_mul_const": "extraction of a constant right factor from an integral",
    "integral_finsetSum": "interchange of integration and finite summation",
    "integrable_const": "integrability of the constant function",
    "Lagrange.eval_basis_self": "the value one of a Lagrange basis polynomial at its own node",
    "Lagrange.eval_basis_of_ne": "vanishing of a Lagrange basis polynomial at a different node",
    "Lagrange.eq_interpolate": "recovery of a polynomial by Lagrange interpolation",
    "Lagrange.interpolate_apply": "the expansion in the Lagrange basis",
    "degree_le_natDegree": "the bound of the polynomial degree by its natural-number degree",
    "natDegree": "the polynomial degree with zero assigned degree zero",
    "eval_C": "evaluation of a constant polynomial",
    "eval_X": "evaluation of the indeterminate",
    "aeval_C": "algebra evaluation of a constant polynomial",
    "coeff_C_mul": "coefficients after multiplication by a constant polynomial",
    "constantCoeff": "the constant coefficient",
    "MvPolynomial.aeval": "algebra evaluation of a multivariate polynomial",
    "MvPolynomial.C": "the inclusion of scalars as constant multivariate polynomials",
    "MvPowerSeries": "the multivariate formal power series ring",
    "IsScalarTower.of_algebraMap_eq": "compatibility of the scalar actions from equality of the algebra maps",
    "algebraMap_smul": "compatibility of scalar multiplication with the algebra map",
    "Submodule.mem_comap": "the inverse image criterion for submodule membership",
    "Submodule.mem_span_range_iff_exists_fun": "expression of a vector in the span as a linear combination",
    "Submodule.zero_mem": "membership of zero in a submodule",
    "Submodule.coe_smul": "compatibility of the inclusion of a submodule with scalar multiplication",
    "Submodule.Quotient.mk": "the projection to the quotient module",
    "subset_span": "containment of the generators in their span",
    "sub_mem": "closure under subtraction",
    "LinearMap.ker_eq_bot": "the trivial-kernel criterion for injectivity",
    "LinearMap.mulLeft": "left multiplication as a linear map",
    "Module.End.one_apply": "evaluation of the identity endomorphism",
    "Module.finrank_pos": "positivity of the finite dimension",
    "TensorProduct.induction_on": "induction on sums of pure tensors",
    "Finsupp.add_apply": "pointwise addition of finitely supported functions",
    "Finsupp.mem_support_iff": "the nonvanishing criterion for membership in the support",
    "Matrix.sum_apply": "evaluation of a sum of matrices entry by entry",
    "Matrix.diagonal": "the diagonal matrix construction",
    "Matrix.add_mul": "right distributivity of matrix multiplication",
    "Matrix.mul_add": "left distributivity of matrix multiplication",
    "Matrix.one_apply_ne": "vanishing of an off-diagonal entry of the identity matrix",
    "Matrix.mulVec_smul": "linearity of the matrix action in the vector",
    "smul_mulVec": "compatibility of scalar multiplication of a matrix with its action",
    "dotProduct_mulVec": "the dot product identity for a matrix acting on a vector",
    "dotProduct_smul": "extraction of a scalar from the dot product",
    "Matrix.trace": "the matrix trace",
    "GeneralLinearGroup.map": "the induced map on invertible matrices",
    "NeZero.pos": "positivity from nonvanishing",
    "isUnit_iff_ne_zero": "the nonvanishing criterion for invertibility",
    "isUnit_one": "invertibility of one",
    "Units.ne_zero": "nonvanishing of a unit",
    "Units.val_inv_eq_inv_val": "agreement of the two inverse operations on units",
    "nonZeroDivisors": "the set of non-zero-divisors",
    "Ideal.mem_span_singleton_self": "membership of the generator in its principal ideal",
    "Ideal.pow_le_pow_right": "reverse inclusion for successive ideal powers",
    "Ideal.map_span": "the image of a generated ideal",
    "IsLocalRing.ResidueField": "the residue field",
    "IsLocalRing.residue": "the residue homomorphism",
    "IsLocalRing.maximalIdeal": "the maximal ideal of the local ring",
    "Derivation.leibniz": "the product rule for a derivation",
    "IsAlgClosed.lift": "extension of the embedding into an algebraically closed field",
    "IsAlgClosure": "the algebraic closure property",
    "IsAlgebraic": "algebraicity",
    "IsPrimitiveRoot": "the primitive root condition",
    "IntermediateField.mem_fixingSubgroup_iff": "the pointwise criterion for membership in the fixing subgroup",
    "InfinitePlace": "an infinite place",
    "FractionRing": "the ring of fractions",
    "ValuationSubring.mem_comap": "membership in the inverse image of a valuation subring",
    "Valuation.ne_zero_iff": "the nonvanishing criterion for a valuation",
    "PadicInt.toZModPow": "reduction of a p-adic integer modulo a power of p",
    "ZMod.natCast_zmod_val": "recovery of the residue class from its natural representative",
    "Subgroup.mem_comap": "membership in the inverse image subgroup",
    "Subgroup.subset_closure": "inclusion of the generating set in the generated subgroup",
    "Subgroup.mem_subgroupOf": "the membership criterion for a subgroup inside a subgroup",
    "Subgroup.mem_iInf": "membership in every subgroup of the intersection",
    "Subgroup.mem_top": "membership in the full subgroup",
    "Subgroup.inclusion": "inclusion of one subgroup in another",
    "Subgroup.zpowers": "the subgroup of integer powers",
    "Subgroup.quotient_finite_of_isOpen": "finiteness of the quotient by an open subgroup",
    "Subgroup.isClosed_of_isOpen": "closedness of an open subgroup",
    "MulAction.stabilizer": "the stabilizer of a point",
    "ProfiniteGrp.exist_openNormalSubgroup_sub_open_nhds_of_one": "the existence of an open normal subgroup inside a neighbourhood of the identity",
    "OpenSubgroup": "an open subgroup",
    "MonoidHom.id": "the identity monoid homomorphism",
    "Multiplicative.toAdd": "passage to additive notation",
    "MulSemiringAction.toRingHom": "the ring homomorphism induced by the action",
    "starRingEnd": "conjugation as a ring endomorphism",
    "AddChar.map_add_eq_mul": "the product formula for an additive character",
    "AlgHom.comp_apply": "evaluation of a composite of algebra homomorphisms",
    "CommRingCat.ofHom": "the morphism associated to a commutative ring homomorphism",
    "pullback.fst": "the first projection of the pullback",
    "pullback.snd": "the second projection of the pullback",
    "Spec.map": "the morphism of spectra induced by a ring homomorphism",
    "Classical.arbitrary": "a choice of an element of a nonempty type"
  }))if(!facts.has(name))facts.set(name,label);
  const knownIffs = new Set(['abs_lt','abs_le','abs_eq_zero','sub_ne_zero','sub_eq_zero','mul_eq_zero','not_lt','not_le','Set.mem_range','Set.mem_image','Set.mem_union','Finset.mem_filter','Finset.mem_image','Finset.mem_insert','Finset.mem_union','Submodule.span_le']);
  const viewOps = new Map(Object.entries({
    'injOn':'the restriction of injectivity to a subset supplied by ',
    'hasDerivWithinAt':'the derivative on the subset obtained from ',
    'aestronglyMeasurable':'the almost-everywhere strong measurability supplied by ',
    'aemeasurable':'the almost-everywhere measurability supplied by ','measurable':'the measurability supplied by ',
    'measurableSet':'the measurability supplied by ','nullMeasurableSet':'the null measurability supplied by ',
    'enorm':'the corresponding assertion for extended norms from ','frequently':'the frequent occurrence implied by ',
    'measurable_mk':'the measurable representative supplied by ','continuous':'the continuity supplied by ',
    'injective':'the injectivity supplied by ','surjective':'the surjectivity supplied by ','bijective':'the bijectivity supplied by ',
    'toMonoidHom':'the underlying monoid homomorphism of ','toRingHom':'the underlying ring homomorphism of ',
    'toAlgHom':'the underlying algebra homomorphism of ','hom':'the underlying morphism of ','inv':'the inverse of ',
    'op':'the opposite of ','unop':'the corresponding object in the original category for ',
    'prodMk':'the product construction from ','comp':'the composition with ','map':'the map induced by ',
    'image':'the assertion for the image obtained from ','preimage':'the assertion for the inverse image obtained from ',
    'mp':'the forward implication of ','mpr':'the reverse implication of ','symm':'the reverse of ','left':'the first conjunct of ','right':'the second conjunct of ','out':'the assertion contained in ','some':'the witness chosen from ','choose':'the witness chosen from ','choose_spec':'the property of the witness chosen from ','exists':'the existence assertion in ','ne':'the inequality given by ','ne\'':'the reversed inequality given by ','le':'the weak inequality given by ','ge':'the reversed weak inequality given by ','elim':'elimination using ','toIso':'the isomorphism induced by '
  }));
  const envChild = (e,goal='') => ({goal,vars:Object.create(e.vars),branches:[],term:e.term});
  function render(raw,ctx={}){
    let source=String(raw??'');
    if(source.length>280000)return p(overload);
    try{
      source=comments(source).replace(/^\s*:=\s*/,'').replace(/\n(?:noncomputable|private|protected|public)\s*$/u,'').replace(/\n(?:#?p2m_(?:open(?:_scoped)?|ns|reactivate|alias|export(?:_all)?|type_eq(?:_warn)?)\b|scoped\s*\[[^\]\n]*\]\s+attribute\b)[\s\S]*$/u,'').trimEnd();
      const tokens=lex(source);
      if(!tokens.length)return p('No proof term is supplied here.');
      const env={goal:typeof ctx.goal==='string'?ctx.goal:'',vars:Object.create(null),branches:[],term:false};
      for(const name of ctx.locals||[])env.vars[name]=ctx.types?.get(name)||'';
      if(ctx.types)for(const [name,type] of ctx.types)env.vars[name]=type;
      if(/\bby\s+/.test(env.goal))env.goal='';
      let budget=4000000,nodes=0,chars=0,auxNo=0;
      const reserved=new Set(source.match(/aux[₀-₉]+/gu)||[]);
      const room=(t,d=0)=>{
        if(d>180||++nodes>90000||(budget-=1+t.length)<0)throw halt;
      };
      const str=t=>t.length?source.slice(t[0].a,t.at(-1).b).trim():'';
      const allowed=(r)=>{
        if((chars+=r.length)>12500000)throw halt;
        return r;
      };
      const call=(name,s)=>{
        if(!s)return '';
        const fallback=()=>cite(word(s));
        if(s.length>30000||typeof ctx[name]!=='function')return fallback();
        try{const out=ctx[name](s);return typeof out==='string'&&out?allowed(out):fallback()}
        catch(e){if(e===halt)throw e;return fallback()}
      };
      const math=s=>{
        const html=call('math',s);
        // Keep an ordinary English word distinguishable when it is used as
        // an identifier, even if the formula formatter returns bare text.
        return html===s&&/^(?:as|at|by|on|or|and|in|of|for|it|with|that|then|to|from|exact|rw|simp|grind|apply)$/.test(s)?'<em>'+html+'</em>':html;
      };
      const claim=s=>call('claim',s);
      const bind=s=>typeof ctx.binders==='function'?call('binders',s):'Fix '+math(s);
      const isVar=(name,e)=>name in e.vars;
      const named=(raw,e)=>{
        const name=raw.replace(/^@/,'').replace(/^_root_\./,'');
        if(!name||name.length>2000||!tname.test(name)||isVar(name.split('.')[0],e)||typeof ctx.ref!=='function')return '';
        try{
          const result=ctx.ref(name,true);
          return typeof result==='string'?allowed(result):'';
        }catch(err){if(err===halt)throw err;return ''}
      };
      // Preserve all projections. A chain of right projections with a final
      // left projection is the usual access path through a nested conjunction.
      function project(base,ops){
        let out=base;
        for(let i=0;i<ops.length;i++){
          const op=ops[i];
          if(op==='2'){
            let end=i;while(ops[end]==='2')end++;
            if(ops[end]==='1'){
              out='the '+ordinal(end-i+1)+' component of '+out;i=end;
            }else if(end-i>1){
              out='the remainder of '+out+' after '+(end-i)+' second projections';i=end-1;
            }else out='the second component of '+out;
          }else if(op==='1')out='the first component of '+out;
          else if(viewOps.has(op))out=viewOps.get(op)+out;
          else out='the '+math(op)+' component of '+out;
        }
        return out;
      }
      function atom(raw,e){
        const name=raw.replace(/^@/,'').replace(/^_root_\./,'');
        if(!name)return math(raw);
        if(name==='_')return 'the inferred argument';
        if(/^\?[\p{L}\p{M}\p{N}_']*$/u.test(name))return name==='?_'?'the next subgoal':'the subgoal '+math(name.slice(1));
        if(name==='*')return 'the available hypotheses';
        if(name==='sorry'||name==='admit')return '<strong>an unproved step</strong>';
        if(name==='this'&&isVar(name,e))return 'the preceding fact';
        if(isVar(name,e))return math(name);
        if(!tname.test(name))return math(name);
        const parts=name.split('.');
        let j=parts.length;
        while(j>1&&(/^[12]$/.test(parts[j-1])||viewOps.has(parts[j-1])))j--;
        const root=parts.slice(0,j).join('.'),ops=parts.slice(j);
        if(facts.has(name))return named(name,e)||esc(facts.get(name));
        if(!isVar(parts[0],e)&&!ops.some(x=>/^\d+$/.test(x))){
          const exact=named(name,e);
          if(exact)return exact;
        }
        if(ops.length&&(/_iff(?:_|$)/.test(root)||knownIffs.has(root)||isVar(root,e)&&shape(e.vars[root]).kind==='↔')){
          if(ops[0]==='1')ops[0]='mp';
          else if(ops[0]==='2')ops[0]='mpr';
        }
        const basic=(root==='this'&&isVar(root,e)?'the preceding fact':isVar(root,e)?'':named(root,e))||(facts.has(root)?esc(facts.get(root)):math(root));
        return project(basic,ops);
      }
      const side=()=>[];
      function clause(body,s=[]){
        return p(finish(body))+numbered(s.map(x=>x.html));
      }
      function smallProof(t,e,s,d,goal='',role='fact'){
        room(t,d);
        let mark;
        do {mark='aux'+sub(++auxNo)}while(reserved.has(mark)||isVar(mark,e));
        const label=(role==='function'?'Auxiliary function ':role==='value'?'Auxiliary construction ':'Auxiliary argument ')+math(mark);
        const child=envChild(e,goal);
        const text=proof(t,child,d+1);
        s.push({mark,html:p('<strong>'+label+'.</strong>')+text});
        return mark;
      }
      // Opaque mathematical expressions still occasionally carry tactic
      // arguments. Name these locally and present the corresponding derivations.
      function clean(t,e,s,d){
        room(t,d);
        if(!t.length)return '';
        if(!t.some(x=>x.embedded))return str(t);
        const pieces=[];let a=t[0].a;
        for(let j=0;j<t.length;j++){
          const x=t[j];
          if(!x.embedded)continue;
          pieces.push(source.slice(a,x.a));
          if(x.kids){
            const marker=x.v==='{'?any(x.kids,[':=','|','by','fun','let','have']):-1;
            if(marker>0&&x.kids[marker].v===':=')pieces.push(smallProof([x],e,s,d+1,'','value'));
            else pieces.push(x.v+clean(x.kids,e,s,d+1)+(x.close||''));
            a=x.b;
          }else{
            let k=j+1;
            while(k<t.length&&![';',','].includes(t[k].v))k++;
            if(['have','haveI','let','letI','suffices','calc','by','show'].includes(x.v)&&k<t.length&&t[k].v===';')k=t.length;
            pieces.push(smallProof(t.slice(j,k),e,s,d+1));
            a=t[k-1].b;j=k-1;
          }
        }
        pieces.push(source.slice(a,t.at(-1).b));
        return pieces.join('');
      }
      const expr=(t,e,s,d)=>math(clean(t,e,s,d));
      const assertion=(t,e,s,d)=>claim(clean(t,e,s,d));
      // Local definitions in the *type* bind the following proposition. Send
      // that whole proposition to the formula reader when no tactic is present.
      const typeText=(t,e,s,d)=>{
        const raw=str(t);
        if(!t.some(x=>x.embedded)||!/(?:^|[^\p{L}\p{M}\p{N}_'])(?:by|calc|admit|sorry)\b/u.test(raw))return raw;
        return clean(t,e,s,d);
      };
      function groupArgs(phrases) {
        const result=[];
        for(let i=0;i<phrases.length;i++){
          const a=phrases[i];
          if(a==='the inferred argument'||a==='the next subgoal'){
            let j=i+1;while(phrases[j]===a)j++;
            if(j-i>1)result.push(a==='the inferred argument'?(j-i)+' inferred arguments':'the next '+(j-i)+' subgoals');
            else result.push(a);
            i=j-1;
          }else if(a)result.push(a);
        }
        return list(result);
      }
      // Only adjacent ignored fields at the same tuple depth may be grouped.
      // Keep user-chosen names, witnesses and inner patterns in their exact positions.
      function patternFields(parts,e,s,d){
        const out=[];
        let ignored=0;
        const flush=()=>{
          if(ignored)out.push(ignored===1?'an unnamed component':ignored+' unnamed components');
          ignored=0;
        };
        for(const part of parts){
          if(part.length===1&&(part[0].v==='-'||part[0].v==='_'))ignored++;
          else {flush();out.push(pattern(part,e,s,d+1))}
        }
        flush();
        return out.join(', ');
      }
      function pattern(t,e,s,d){
        room(t,d);
        if(t.length===1&&t[0].v==='['&&!t[0].kids.length)return 'the empty list';
        if(t.length===1&&t[0].v==='⟨'){
          return '('+patternFields(split(t[0].kids,','),e,s,d)+')';
        }
        if(t.length===1&&t[0].v==='('&&t[0].kids.length)return pattern(t[0].kids,e,s,d+1);
        if(ix(t,'|')>=0)return list(split(t,'|').map(j=>pattern(j,e,s,d+1)),'or');
        if(ix(t,',')>=0){
          const parts=split(t,',');
          if(parts.length>1)return patternFields(parts,e,s,d);
        }
        const cons=ix(t,'::');
        if(cons>0&&cons<t.length-1)return 'the list with head '+pattern(t.slice(0,cons),e,s,d+1)+' and tail '+pattern(t.slice(cons+1),e,s,d+1);
        if(t.length===2&&['Nat.succ','succ'].includes(head(t)))return 'the successor of '+pattern(t.slice(1),e,s,d+1);
        if(head(t)==='rfl'&&t.length===1)return 'substitution by equality';
        if(t.length===1&&(head(t)==='-'||head(t)==='_'))return 'an unnamed component';
        return expr(t,e,s,d);
      }
      function register(t,e,type=''){
        for(const v of t){
          if(v.kids&&['⟨','(','[','{','⦃'].includes(v.v)){
            const j=ix(v.kids,':');
            if(j>=0)register(v.kids.slice(0,j),e,str(v.kids.slice(j+1)));
            else register(v.kids,e);
          }else if(aname.test(v.v)&&!['_','rfl','with','in','at'].includes(v.v))e.vars[v.v]=type;
        }
      }
      // Recover the obligation hidden by a few standard predicates only
      // when the written argument count and the simple binders agree.
      function propertyIntro(groups,e){
        if(!e.goal || e.goal.length>3000 ||
          !/^\s*(?:(?:Function|Set)\.)?(?:Injective|InjOn|Surjective|(?:Strict)?(?:Mono|Anti)(?:tone)?(?:On)?)\s/.test(e.goal))return '';
        const goal=lex(e.goal),pred=head(goal).replace(/^(Function|Set)\./,'');
        if(isVar(head(goal),e))return '';
        const on=pred.endsWith('On'),inj=pred==='Injective'||pred==='InjOn',onto=pred==='Surjective';
        if(!inj&&!onto&&!/^(?:StrictMono|StrictAnti|Monotone|Antitone)(?:On)?$/.test(pred))return '';
        if(goal.length!==(on?3:2)||goal.slice(1).some(x=>!x.kids&&!tname.test(x.v)))return '';
        const ns=[];
        for(const a of groups){
          if(a.length!==1)return '';
          const v=a[0];
          if(v.kids&&!['{','⦃','('].includes(v.v))return '';
          for(const k of v.kids||a){
            if(!aname.test(k.v)||['rfl','this'].includes(k.v))return '';
            ns.push(k.v);
          }
        }
        if(ns.length!==(onto?1:on?5:3))return '';
        const fn=e.goal.slice(goal[1].a,goal[1].b);
        const f=math(fn);
        const domain=on?' in '+math(e.goal.slice(goal[2].a,goal[2].b)):'';
        for(const n of ns)if(n!=='_')e.vars[n]='';
        e.goal='';
        const annot=n=>n==='_'?'':' ('+math(n)+')';
        if(onto){
          if(ns[0]!=='_'&&!fn.includes('preimage')&&!fn.includes(ns[0])&&ns[0]!=='preimage')
            e.goal='∃ preimage, '+fn+' preimage = '+ns[0];
          return p('Take an arbitrary element'+annot(ns[0])+' of the target. We must find a preimage under '+f+'.');
        }
        const x=ns[0],y=ns[on?2:1],both=x!=='_'&&y!=='_',equal=annot(ns.at(-1));
        const label=both?' '+math(x)+' and '+math(y):x!=='_'?', the first called '+math(x)+',':y!=='_'?', the second called '+math(y)+',':'';
        let out='Take two elements'+label+domain+'.';
        if(on&&(ns[1]!=='_'||ns[3]!=='_')){
          const info=[];
          if(ns[1]!=='_')info.push(math(ns[1])+' for the first');
          if(ns[3]!=='_')info.push(math(ns[3])+' for the second');
          out+=' Denote the membership hypotheses by '+info.join(' and ')+'.';
        }
        if(inj){
          out+=' Suppose their images under '+f+' agree'+equal+'. We must show that the two elements are equal.';
          if(both)e.goal=x+' = '+y;
        }else{
          const strict=pred.startsWith('Strict'),reverse=pred.includes('Anti');
          out+=' Suppose '+(both?math(x):'the first')+(strict?' is less than ':' is at most ')+(both?math(y):'the second')+equal+'.';
          out+=' We must show that '+f+(reverse?' reverses':' preserves')+' this '+(strict?'strict ':'')+'inequality.';
        }
        return p(out);
      }
      function introduce(t,e,d,destruct=false){
        room(t,d);
        const s=side(),pieces=[],loose=[];
        const flush=()=>{
          if(loose.length){pieces.push('Introduce '+list(loose));loose.length=0}
        };
        if(!t.length)return p('Introduce the universally quantified variables and hypotheses.');
        if(ix(t,':')>0 && !destruct){
          const j=ix(t,':');
          register(t.slice(0,j),e,str(t.slice(j+1)));
          e.goal='';
          return clause(bind('('+clean(t,e,s,d)+')'),s);
        }
        const groups=args(t);
        const intro=propertyIntro(groups,e);
        if(intro)return intro;
        let skipped=0;
        for(const a of groups){
          const first=a[0],v=first.v, g=shape(e.goal);
          const namedVar=aname.test(v)&&v!=='_'&&v!=='rfl'&&a.length===1;
          const explicit=first.kids&&['(','[','{','⦃'].includes(v)&&ix(first.kids,':')>0;
          const type=g.kind==='∀'?g.type:((g.kind==='→'||g.kind==='¬')?g.left:'');
          if(g.kind==='∀')e.goal=v==='_'?(g.body||''):substitute(g.body,g.name,v);
          else if(g.kind==='→'||g.kind==='¬')e.goal=g.right;
          else e.goal='';
          register(a,e,type||'');
          if(explicit){
            flush();pieces.push(bind(clean(a,e,s,d)));continue;
          }
          if(v==='_'&&g.kind==='∀'&&g.name&&g.name!=='_'&&g.type){
            flush();pieces.push(bind('('+g.name+' : '+g.type+')'));e.vars[g.name]=g.type;continue;
          }
          if(first.kids&&['{','⦃','('].includes(v)&&first.kids.length&&first.kids.every(x=>aname.test(x.v))){
            loose.push(...first.kids.filter(x=>x.v!=='_').map(x=>math(x.v)));continue;
          }
          if(g.kind==='→'&&namedVar&&(e.term||/^(?:Type|Sort)/.test(word(e.vars[g.left]))||/^(?:[ℕℚℤℝℂ]|Set|List|Finset|Fin|Type|Sort|Measure|Submodule|Ideal|Matrix|Vector)/u.test(g.left)&&!/^(?:Prop|.*(?:→|↔|∧|∨|∈|≤|≥|=).*)$/.test(g.left)&&word(e.vars[g.left])!=='Prop')){
            flush();pieces.push(bind('('+v+' : '+g.left+')'));
          }else if(g.kind==='→'||g.kind==='¬'){
            flush();pieces.push('Assume that '+claim(g.left)+(namedVar?' ('+math(v)+')':''));
            if(!namedVar&&v!=='_'&&v!=='-')pieces.push('Unpack this assumption as '+pattern(a,e,s,d));
          }else if(namedVar&&g.kind==='∀'&&type){
            flush();pieces.push(bind('('+v+' : '+type+')'));
          }else if(namedVar)loose.push(math(v));
          else if(v==='_'||v==='-')skipped++;
          else if(v==='rfl'){flush();pieces.push('Substitute using the equality')}
          else if(first.kids&&v==='⟨'){flush();pieces.push('Unpack the next hypothesis as '+pattern(a,e,s,d))}
          else if(v==='|'||v==='('&&ix(first.kids,'|')>=0){flush();pieces.push('Consider the alternatives '+pattern(a,e,s,d))}
          else loose.push(pattern(a,e,s,d));
        }
        flush();
        if(skipped)pieces.push('Leave '+(skipped===1?'one argument':skipped+' arguments')+' unnamed');
        return clause(pieces.join('. '),s);
      }
      function receiver(t,e,s,d){
        if(!t.length)return null;
        const last=tail(t),cut=last.lastIndexOf('.');
        if(cut<0)return null;
        const op=last.slice(cut+1),root=last.slice(0,cut);
        if(!['trans','trans_le','trans_lt','mp','mpr','mono','elim','imp','comp','prodMk','and','or','inter','trans_eq','trans_ge','trans_gt','trans_ne'].includes(op))return null;
        let basis='';
        if(t.length===1){
          if(!root||!isVar(root.split('.')[0],e)&&!/[a-zα-ω]/u.test(root[0]))return null;
          basis=atom(root,e);
        }else if(t.length===2&&t[0].kids&&last.startsWith('.')){
          basis=project(inline([t[0]],e,s,d+1),root.slice(1).split('.').filter(Boolean));
        }
        return basis?{op,basis}:null;
      }
      // Read a proof argument as a phrase. Compound proofs are given their
      // own scope rather than being passed through the formula formatter.
      function inline(t,e,s,d,mode='argument'){
        room(t,d);
        if(!t.length)return '';
        const outer=t;
        if(mode==='math'&&!t.some(x=>x.embedded)&&!t.some(x=>x.v.startsWith('?'))&&head(t)!=='_')return expr(t,e,s,d+1);
        t=peel(t);
        const v=head(t);
        if(!t.length)return math('()');
        if(v==='by'||locals.has(v)||['calc','match','nomatch','if','|','show'].includes(v)||lambdas.has(v)){
          if(v==='show'){
            const j=any(t,['from','by'],1);
            if(j>1){
              const c=assertion(t.slice(1,j),e,s,d);
              const u=t.slice(t[j].v==='by'?j:j+1);
              return 'the fact that '+c+' (from '+inline(u,e,s,d+1)+')';
            }
          }
          if(lambdas.has(v)){
            const j=ix(t,'=>',1);
            const body=t.slice(j+1);
            const unadorned=head(body);
            const pointwise=aname.test(unadorned)&&unadorned!=='rfl'&&unadorned!=='trivial'&&!/^(?:h|H|ih|this)/.test(unadorned)&&
              !facts.has(unadorned)&&!named(unadorned,e)&&!str(body).includes('?_')&&body.length<15;
            if(j>0 && !body.some(x=>x.embedded)&&!body.some(x=>x.v==='⟨')&&
               (pointwise||mode==='math'||body.some(x=>relations.has(x.v)||['+','-','*','/','^','•','∘','⊓','⊔','≫','⟶','∩','∪'].includes(x.v)))){
              return expr(t,e,s,d);
            }
          }
          return math(smallProof(t,e,s,d+1,'',lambdas.has(v)?'function':'fact'));
        }
        if(t.length===1){
          const x=t[0];
          if(x.v==='⟨'){
            const parts=split(x.kids,',');
            if(!parts.length)return 'the empty tuple';
            return 'the tuple ('+parts.map(j=>inline(j,e,s,d+1)).join(', ')+')';
          }
          if(x.v==='‹')return 'the hypothesis that '+assertion(x.kids,e,s,d+1);
          if(x.v==='{'&&ix(x.kids,':=')>=0)return math(smallProof(t,e,s,d+1,'','value'));
          if(x.kids)return expr(t,e,s,d+1);
          return atom(x.v,e);
        }
        const boundaries=any(t,['fun','λ','show','by','match','if','let','letI','have','haveI','calc','suffices','obtain']);
        const first=boundaries<0?t:t.slice(0,boundaries);
        const own=ix(first,':='),ascription=ix(first,':');
        if(own>0){
          return expr(t.slice(0,own),e,s,d)+' set to '+inline(t.slice(own+1),e,s,d+1);
        }
        if(ascription>0){
          const before=t.slice(0,ascription),after=t.slice(ascription+1);
          return inline(before,e,s,d+1)+' of type '+expr(after,e,s,d+1);
        }
        if(v==='←'||v==='<-')return 'the reverse of '+inline(t.slice(1),e,s,d+1);
        if(v==='-')return 'the negative of '+inline(t.slice(1),e,s,d+1);
        if(first.some(x=>relations.has(x.v)||['→','↦','∧','∨','⊓','⊔','∪','∩','∘','+','-','*','/','^','•','⊗','∑','∏','∀','∃','∃!','¬','⊢',','].includes(x.v)))return expr(t,e,s,d+1);
        const tr=ix(first,'▸');
        if(tr>0)return inline(t.slice(tr+1),e,s,d+1)+' transported along '+inline(t.slice(0,tr),e,s,d+1);
        const ts=args(t);
        if(ts.length>1){
          const method=receiver(ts[0],e,s,d+1);
          const a=method?'':inline(ts[0],e,s,d+1,'head');
          const rest=ts.slice(1).map(x=>inline(x,e,s,d+1,mode==='math'?'math':'argument'));
          // A list of holes supplies no mathematical information. The
          // visible arguments and every explicit proof obligation remain.
          if(a&&rest.length&&rest.every(x=>x==='the inferred argument'))return a;
          const other=groupArgs(rest);
          let text=a+' applied to '+other;
          if(method){
            const {op,basis}=method;
            if(op.startsWith('trans'))text='transitivity of '+basis+' and '+other;
            else if(op==='mp'||op==='mpr')text='the '+(op==='mp'?'forward':'reverse')+' implication of '+basis+' applied to '+other;
            else if(op==='mono')text='monotonicity applied to '+basis+' with '+other;
            else if(op==='comp')text='composition of '+basis+' with '+other;
            else if(op==='prodMk')text='the product of '+basis+' and '+other;
            else if(op==='inter')text='the intersection property for '+basis+' and '+other;
            else if(op==='elim')text='elimination of '+basis+' using '+other;
            else if(op==='imp')text='the implication obtained from '+basis+' using '+other;
            else text=basis+' '+op+' '+other;
          }
          return outer!==t&&mode==='argument'?'('+text+')':text;
        }
        if(t.length>=2&&t[0].kids&&t.slice(1).every(x=>x.v.startsWith('.'))){
          const ops=t.slice(1).flatMap(x=>x.v.split('.').filter(Boolean));
          const origin=inline([t[0]],e,s,d+1);
          if(ops.length&&(/_iff(?:_|$|\s)/.test(str([t[0]]))||knownIffs.has(head(t[0].kids)))){
            if(ops[0]==='1')ops[0]='mp';else if(ops[0]==='2')ops[0]='mpr';
          }
          return project(origin,ops);
        }
        return expr(t,e,s,d+1);
      }
      function use(t,e,d,how='use'){
        room(t,d);
        const s=side();
        t=peel(t);
        if(!t.length)return '';
        const v=head(t);
        if(v==='sorry'||v==='admit')return p(lack);
        if(e.term&&!t.some(x=>x.embedded||x.v.startsWith('?'))&&t.some(x=>['•','+','-','*','/','^','∪','∩','⊓','⊔','∘','∘ₗ','∑','∏','⊗','⊕'].includes(x.v)))
          return clause('Take '+expr(t,e,s,d+1),s);
        if(t.length===1&&v==='rfl')return p('The two sides agree by definition.');
        if(t.length===1&&v==='this'&&isVar(v,e))return p('Use the preceding fact.');
        if(t.length===1&&v==='Iff.rfl')return p('Both sides are the same proposition.');
        if(t.length===1&&['trivial','True.intro'].includes(v))return p(v==='True.intro'?'This is the proposition True.':'Discharge the elementary assertion directly.');
        if(t.length===1&&v==='inferInstance')return p('Use the instance supplied by the current assumptions and instance rules.');
        if(t.length===1&&/^\?[\p{L}\p{N}_]*$/u.test(v))return p(v==='?_'?'This is the next subgoal.':'Keep '+math(v.slice(1))+' as a separate subgoal.');
        if((v==='congr'||v==='congr!')&&t[1]?.v==='('&&t[1].a===t[0].b){
          const inside=t[1].kids;
          const parts=[],terms=[];
          for(let j=0;j<inside.length;j++){
            if(inside[j].v==='$'&&inside[j+1]?.v==='('){
              terms.push(inline(inside[j+1].kids,e,s,d+1));j++;
            }else parts.push(inside[j]);
          }
          if(terms.length){
            const reverse=t.slice(2).some(x=>x.v==='.symm');
            const lead='Use congruence with '+list(terms)+(parts.length?' evaluated at '+expr(parts,e,s,d+1):'')+(reverse?', then reverse the equality':'');
            return clause(lead,s);
          }
        }
        const tr=ix(t,'▸');
        if(tr>0&&any(t.slice(0,tr),['fun','by','show','let','have','match'])<0){
          const eq=inline(t.slice(0,tr),e,s,d+1);
          return clause('Transport the following argument along '+eq,s)+proof(t.slice(tr+1),envChild(e),d+1);
        }
        const cast=ix(t,':');
        if(cast>0&&any(t.slice(0,cast),['fun','by','show','let','have','match'])<0){
          const type=t.slice(cast+1);
          if(!type.some(x=>relations.has(x.v)||['→','∀','∃','∧','∨'].includes(x.v))&&
            (/^(?:ℕ|ℝ|ℚ|ℤ|ℂ|ℤ_|ℚ_|ℕ∞|ℝ≥0|ℝ≥0∞|Fin|ZMod|Finset|Set|List|Matrix|Type|Sort)(?:$|\s|\[)/u.test(str(type))||
              cast===1&&/^\d+(?:\.\d+)?$/.test(v))){
            return clause('Take '+expr(t.slice(0,cast),e,s,d+1)+' of type '+expr(type,e,s,d+1),s);
          }
          const stated=assertion(t.slice(cast+1),e,s,d+1);
          return clause('It suffices to establish that '+stated,s)+proof(t.slice(0,cast),envChild(e,str(t.slice(cast+1))),d+1);
        }
        const pieces=args(t);
        const name=str(pieces[0]).replace(/^@/,'').replace(/^_root_\./,'');
        const a=pieces.slice(1);
        const phr=i=>inline(a[i],e,s,d+1);
        const term=i=>expr(a[i],e,s,d+1);
        const parts=(j=0)=>groupArgs(a.slice(j).map(x=>inline(x,e,s,d+1)));
        const method=a.length?receiver(pieces[0],e,s,d+1):null;
        if(method){
          const {basis,op}=method;
          if(op.startsWith('trans'))return clause('Combine '+basis+' with '+parts()+' by transitivity',s);
          if(op==='mp'||op==='mpr')return clause('Use the '+(op==='mp'?'forward':'reverse')+' implication of '+basis+' with '+parts(),s);
          if(op==='comp')return clause('Compose '+basis+' with '+parts(),s);
          if(op==='prodMk')return clause('Form the product using '+basis+' and '+parts(),s);
          if(op==='inter')return clause('Apply the intersection property to '+basis+' and '+parts(),s);
          if(op==='mono')return clause('Use monotonicity for '+basis+' with '+parts(),s);
          if(op==='and')return clause('Combine '+basis+' and '+parts(),s);
          if(op==='elim')return clause('Use '+basis+' and consider the following cases',s)+numbered(a.map(x=>proof(x,envChild(e,e.goal),d+1)));
          if(op==='imp')return clause('Use '+basis+' with the following implication',s)+numbered(a.map(x=>proof(x,envChild(e),d+1)));
          if(op==='or')return clause('Use the alternative given by '+basis+' or '+parts(),s);
        }
        if(['Iff.intro','And.intro','Exists.intro','ExistsUnique.intro','Prod.mk','Subtype.mk','Nonempty.intro'].includes(name)&&a.length>=1){
          if(name==='Nonempty.intro'&&a.length===1)return clause('Take '+phr(0)+' as a witness of nonemptiness',s);
          return tuple(a,e,d+1,how,name);
        }
        if(['Or.inl','Or.inr','False.elim','False.rec','Classical.byContradiction','byContradiction'].includes(name)&&a.length===1){
          const g=shape(e.goal);
          const lead=name==='Or.inl'?'Prove the left alternative.':name==='Or.inr'?'Prove the right alternative.':name.startsWith('False.')?'It suffices to derive a contradiction.':'Argue by contradiction.';
          const goal=name==='Or.inl'?g.left:name==='Or.inr'?g.right:name.startsWith('False.')?'False':'';
          return p(lead)+proof(a[0],envChild(e,goal),d+1);
        }
        if(['le_antisymm','Subset.antisymm','Set.Subset.antisymm','Iff.trans','Eq.trans','le_trans','lt_trans'].includes(name)&&a.length===2){
          const lead=name==='le_antisymm'?'Prove the two inequalities for antisymmetry.':name.includes('Subset')?'Prove both inclusions.':'Combine the following steps by transitivity.';
          return p(lead)+numbered(a.map(x=>proof(x,envChild(e),d+1)));
        }
        if(name==='congrArg'&&a.length===2)return clause('Apply '+inline(a[0],e,s,d+1,'math')+' to the two sides of '+phr(1),s);
        if(name==='congrFun'&&a.length===2)return clause('Evaluate the equality '+phr(0)+' at '+term(1),s);
        if(name==='absurd'&&a.length===2)return clause('The assertion '+phr(0)+' contradicts '+phr(1),s);
        if(name==='Eq.symm'&&a.length===1)return clause('Reverse the equality '+phr(0),s);
        if(['Eq.mp','Eq.mpr'].includes(name)&&a.length===2)return clause('Transport '+phr(1)+' along '+(name==='Eq.mpr'?'the reverse of ':'')+phr(0),s);
        if(name==='funext'&&a.length===1)return p('By function extensionality it suffices to prove pointwise equality.')+proof(a[0],envChild(e),d+1);
        if(name==='propext'&&a.length===1)return p('By propositional extensionality it suffices to prove equivalence.')+proof(a[0],envChild(e),d+1);
        if(name==='Classical.choice'&&a.length===1)return clause('Choose an element using '+phr(0),s);
        if(name==='Or.elim'&&a.length===3)return clause('Distinguish the two alternatives in '+phr(0),s)+numbered(a.slice(1).map(x=>proof(x,envChild(e,e.goal),d+1)));
        if(name==='Exists.elim'&&a.length===2)return clause('Take a witness and its defining property from '+phr(0),s)+proof(a[1],envChild(e),d+1);
        if(a.length===0&&isVar(name,e)){
          const type=e.vars[name];
          if(type&&type.length<=250&&word(type)===word(e.goal))return clause('This is the hypothesis '+math(name),s);
          return clause('Use '+math(name),s);
        }
        const predicate=inline(pieces[0],e,s,d+1,'head');
        if(a.length&&a.every(x=>head(x)==='_'&&x.length===1))return clause('Use '+predicate,s);
        const verb=how==='refine'?'Use ':how==='apply'||a.length?'Apply ':'Use ';
        const linking=verb==='Apply '?' to ':' with ';
        const sideNote='';
        return clause(verb+predicate+(a.length?linking+parts():'')+sideNote,s);
      }
      function tuple(items,e,d,how='',ctor=''){
        room(items,d);
        if(!items.length)return p('Use the empty constructor.');
        let goal=e.goal,g=shape(goal);
        const kind=ctor==='Iff.intro'?'↔':ctor==='And.intro'?'∧':ctor==='Exists.intro'?'∃':ctor==='ExistsUnique.intro'?'∃!':g.kind;
        const parts=[];
        let lead=kind==='↔'?'Prove the two implications.':kind==='∧'?'Establish the conjuncts in order.':kind==='∃'||kind==='∃!'?'':'Supply the following components in order.';
        if(items.length===1)lead='';
        const branchGoals=[];
        let consumed=false,canLabel=true;
        for(let i=0;i<items.length;i++){
          const t=items[i],s=side();
          let label='',local='',witness=false;
          if(i===0&&(kind==='∃'||kind==='∃!')||g.kind==='∃'&&items.length-i>=2){
            witness=true;
            goal=substitute(g.body,g.name,str(t));g=shape(goal);consumed=true;
          }else if(kind==='↔'&&items.length===2){
            label=i===0?'Forward implication':'Reverse implication';
            if(g.left&&g.right)local=i===0?g.left+' → '+g.right:g.right+' → '+g.left;
          }else if(kind==='∃!'&&i>0){
            label=i===1?'Existence':'Uniqueness';
            if(i===1)local=goal;
          }else if(g.kind==='∧'&&items.length-i>=2){
            local=g.left||'';goal=g.right||'';g=shape(goal);consumed=true;
          }else if(items.length-i===1&&consumed)local=goal;
          else if(i<items.length-1){g={kind:''};goal='';consumed=false}
          const tt=peel(t),v=head(tt);
          if(!(tt.length===1&&v.startsWith('?'))&&/\?[\p{L}_]/u.test(str(tt)))canLabel=false;
          let body='';
          if(witness){
            const doc=inline(t,e,s,d+1,'math');
            body=clause(v==='_'?'Take the witness determined by the remaining data':'Choose '+doc+' as the witness',s);
          }else if(/^\?[\p{L}\p{N}_]*$/u.test(v)&&tt.length===1){
            branchGoals.push({goal:local,label:label||'Component '+(i+1)});
            body=clause((local?'It remains to show that '+claim(local):'Prove this component separately')+(v==='?_'?'':' ('+math(v.slice(1))+')'),s);
          }else if(['rfl','by','show','fun','λ','let','have','haveI','calc','match','|','⟨','sorry','admit'].includes(v)||v==='{'&&ix(tt[0].kids,':=')>=0){
            body=proof(t,envChild(e,local),d+1);
          }else if(!tt.some(x=>x.embedded||x.v.startsWith('?'))&&(
            /^[-+]?\d/.test(v)||tt.some(x=>['∪','∩','⊔','⊓','+','-','*','/','•','∕','∘','∘ₗ','×','⊗','⊕','≫','⟶','⋙','⁻¹','⁻¹\'','^','⋃','⋂','⨆','⨅'].includes(x.v)))){
            body=clause('Take '+expr(t,e,s,d+1)+' for this component',s);
          }else if(items.length===1&&v==='_')body=p('The component is determined by the expected type.');
          else if(v==='_'&&tt.length===1)body=p('Infer this component from the other data.');
          else body=use(t,envChild(e,local),d+1,how);
          parts.push((label?p('<strong>'+label+'.</strong>'):'')+body);
        }
        if(branchGoals.length)e.branches=canLabel?branchGoals:[];
        return p(lead)+(parts.length===1?parts[0]:numbered(parts));
      }
      function cases(t,e,d,mode='patterns'){
        room(t,d);
        const marks=[];
        let nested=Infinity;
        for(let i=0;i<t.length;i++)if(t[i].v==='|'&&(i===0||onNewLine(t,i)||t[i].a>t[i-1].b)){
          // A nested match, induction or tactic choice starts its own list of
          // bars. Keep those cases with the outer branch that introduced them.
          if(i>0&&['with','first','solve','fun','λ'].includes(t[i-1].v)){
            nested=Math.min(nested,t[i].col);
            continue;
          }
          if(t[i].col>=nested)continue;
          nested=Infinity;
          if(i>0&&!onNewLine(t,i)&&mode!=='alternatives'){
            let j=i+1;
            while(j<t.length&&!onNewLine(t,j)&&!['=>',':=','|'].includes(t[j].v))j++;
            if(t[j]?.v!=='=>')continue;
          }
          marks.push(i);
        }
        if(!marks.length)return '';
        let min=Infinity;for(const j of marks)if(j!==0||t[j].col>0&&!source.slice(t[j].a-t[j].col,t[j].a).trim())min=Math.min(min,t[j].col);
        const possible=marks.filter(j=>j===0||!onNewLine(t,j)||t[j].col<=min);
        // Multiple patterns may share a branch, as in `| 0 | 1 => ...`.
        // Only a bar following a completed pattern and arrow begins a new one.
        const cuts=possible.filter((j,i)=>!i||mode==='alternatives'||t.slice(possible[i-1]+1,j).some(x=>x.v==='=>'));
        cuts.push(t.length);
        const lines=[];
        for(let j=0;j<cuts.length-1;j++){
          const branch=t.slice(cuts[j]+1,cuts[j+1]),k=ix(branch,'=>');
          const child=envChild(e,e.goal),s=side();
          if(!branch.length)continue;
          if(mode==='alternatives'){lines.push(tactics(branch,child,d+1));continue}
          if(k<0){
            lines.push(mode==='tactics'?tactics(branch,child,d+1):proof(branch,child,d+1));
            continue;
          }
          const pat=branch.slice(0,k),body=branch.slice(k+1);
          register(pat,child);
          if(mode==='patterns'){
            for(const a of split(pat,',')){
              const g=shape(child.goal);
              if(g.kind==='∀')child.goal=substitute(g.body,g.name,str(a));
              else if(g.kind==='→')child.goal=g.right;
              else break;
            }
          }
          const prefix=mode==='tactics'?'Case ':'For ';
          lines.push(clause('<strong>'+prefix+pattern(pat,e,s,d+1)+'.</strong>',s)+(mode==='tactics'?tactics(body,child,d+1):proof(body,child,d+1)));
        }
        return numbered(lines);
      }
      function calculation(t,e,d){
        room(t,d);
        let rows=layout(t,'calc');
        const merged=[];
        for(const row of rows){
          if(merged.length&&ix(merged.at(-1),':=')<0)merged.at(-1).push(...row);
          else merged.push(row);
        }
        const lines=[];let rhs='';
        for(const row of merged){
          const j=ix(row,':='),s=side(),x=j<0?row:row.slice(0,j);
          const op=x.findIndex(q=>relations.has(q.v));
          let text=clean(x,e,s,d+1);
          if(head(x)==='_'&&rhs)text=rhs+' '+clean(x.slice(1),e,s,d+1);
          if(op>=0&&op<x.length-1)rhs=clean(x.slice(op+1),e,s,d+1);
          else rhs='';
          const relation=mathLine(math(text))+numbered(s.map(q=>q.html));
          const reason=j<0?'':proof(row.slice(j+1),envChild(e,text),d+1);
          lines.push(relation+reason);
        }
        return p('Chain the following relations.')+numbered(lines);
      }
      function declaration(t,e,d){
        room(t,d);
        const v=head(t),s=side(),abbrev=['let','letI','letI\'','letI!','let_fun','set'].includes(v);
        const inst=/I['!]?$/.test(v),obtain=v==='obtain',suff=v==='suffices';
        // A proposition may contain local definitions or instances, each of
        // which has its own assignment before the proof's assignment.
        let i=-1,localDepth=0;
        for(let k=1;k<t.length;k++){
          const tok=t[k].v;
          if(['let','letI','have','haveI','letI\'','haveI\'','let_fun'].includes(tok)){localDepth++;continue}
          if(tok===':='||tok==='from'){
            if(localDepth){localDepth--;continue}
            i=k;break;
          }
          if(tok==='|'&&onNewLine(t,k)&&!localDepth){
            let j=k+1;
            while(j<t.length&&!['=>',':=','|'].includes(t[j].v)&&!onNewLine(t,j))j++;
            if(t[j]?.v==='=>'){i=k;break}
          }
        }
        const byAt=ix(t,'by',1);
        if(suff&&byAt>0&&(i<0||byAt<i))i=byAt;
        const header=t.slice(1,i<0?t.length:i);
        const j=ix(header,':'),left=j<0?(suff?[]:header):header.slice(0,j),right=j<0?(suff?header:[]):header.slice(j+1);
        const type=typeText(right,e,s,d+1);
        let val=i<0?[]:t.slice(t[i].v==='by'||t[i].v==='|'?i:i+1);
        let withEq='';
        if(v==='set'){
          const q=ix(val,'with');
          if(q>0){
            const eq=val.slice(q+1);
            register(eq,e);
            const back=head(eq)==='←';
            withEq=', recording '+(back?'the reverse equality':'the equality')+' as '+expr(back?eq.slice(1):eq,e,s,d);
            val=val.slice(0,q);
          }
        }
        const grouped=!obtain&&left.length>1&&aname.test(head(left))&&left.slice(1).every(x=>aname.test(x.v)||['(','[','{','⦃'].includes(x.v));
        const name=left.length?head(left):'this';
        const namedTarget=(name!=='_'&&name!=='this')||left.length>0;
        const nm=namedTarget&&left.length?(grouped?math(name):pattern(left,e,s,d+1)):'';
        const binder=grouped?left.slice(1):[];
        const child=envChild(e,type);
        child.term=abbrev||inst;
        const intro=binder.length?introduce(binder,child,d+1):'';
        const value=peel(val),first=head(value),byBlock=first==='by';
        const elaborate=byBlock||value.some(x=>x.embedded)||lambdas.has(first)||locals.has(first)||['|','match','show','calc','if','sorry','admit'].includes(first)||first==='⟨'&&type&&['∧','∃','∃!','↔'].includes(shape(type).kind);
        let out='';
        if(obtain){
          const what=nm||(type?'a witness':'the required data');
          if(val.length&&!elaborate){
            const from=inline(val,e,s,d+1);
            out=clause('From '+from+' obtain '+what+(type?' with '+claim(type):''),s);
          }else{
            out=clause('Obtain '+what+(type?' by proving that '+claim(type):''),s);
            if(val.length)out+=numbered([proof(val,child,d+1)]);
          }
        }else if(suff){
          const old=e.goal;
          out=clause('It suffices to prove '+(type?'that '+claim(type):expr(left,e,s,d+1))+(nm&&type?', denoting this assertion by '+nm:''),s);
          if(val.length){
            const rest=envChild(e,old);rest.vars[name]=type;
            out+=numbered([p('Assuming this, recover the original conclusion.')+proof(val,rest,d+1)]);
          }
          e.goal=type;
        }else if(abbrev||inst){
          const obj=inst?'a local instance'+(nm?' '+nm:''):nm||'the auxiliary object';
          const desc=type?' of type '+math(type):'';
          if(!val.length)out=clause('Introduce '+obj+desc+withEq,s);
          else if(abbrev&&!inst&&!intro&&!val.some(x=>x.embedded)&&first!=='⟨'&&first!=='{'){
            const j=lambdas.has(first)?ix(value,'=>'):-1;
            if(j>0&&namedTarget&&value.slice(1,j).every(x=>aname.test(x.v)&&x.v!=='_')){
              const xs=value.slice(1,j).map(q=>q.v);
              const lhs=math(name+' '+xs.join(' '));
              const rhs=expr(value.slice(j+1),e,s,d+1);
              out=clause('Define '+obj+desc+' by '+lhs+' = '+rhs+withEq,s);
            }else out=clause('Set '+obj+desc+' equal to '+expr(val,e,s,d+1)+withEq,s);
          }else if(elaborate||intro)out=clause((inst?'Construct ':'Define ')+obj+desc+withEq,s)+numbered([intro+proof(val,child,d+1)]);
          else out=clause((inst?'Use ':'Set ')+obj+desc+(inst?' given by ':' equal to ')+inline(val,e,s,d+1,inst?'argument':'math')+withEq,s);
        }else{
          const title=type?'that '+claim(type):'';
          const lab=nm?' ('+nm+')':'';
          let lead=v==='replace'?'Replace '+(nm||'the previous assertion')+' by the assertion '+title:
            type?'We claim '+title+lab:nm?'Derive '+nm:'Establish the following auxiliary fact';
          if(!val.length)out=clause(lead,s);
          else if(elaborate||intro){
            if(first==='by'&&value.length===2&&head(value.slice(1))==='rfl'||first==='rfl'&&value.length===1)out=clause(lead+' by definition',s);
            else out=clause(lead,s)+numbered([intro+proof(val,child,d+1)]);
          }else if(first==='rfl')out=clause(lead+' by definition',s);
          else{
            const basis=inline(val,e,s,d+1);
            if(type)out=clause('By '+basis+', '+title.slice(5)+(nm?' ('+nm+')':''),s);
            else if(nm)out=clause('Let '+nm+' be the consequence of '+basis,s);
            else out=clause('Use the consequence of '+basis,s);
          }
        }
        if(!suff){
          if(obtain)register(left,e);
          else if(aname.test(name)&&name!=='_')e.vars[name]=type;
        }
        return out;
      }
      function fieldBlock(t,e,d){
        room(t,d);
        let base=ix(t,'with');
        const set=ix(t,':=');
        // A structure can inherit from a term containing a tactic proof.
        // Its local assignments precede the outer "with". Distinguish this
        // from an ordinary field whose own proof uses cases ... with ...
        if(base>set&&set>=0&&any(t.slice(0,set),['by','let','letI','have','haveI','match'])>=0){
          const firstWith=base;
          base=-1;
          for(let k=firstWith;k>=0;k=ix(t,'with',k+1)){
            let j=k+1;
            if(!aname.test(t[j]?.v||'')||locals.has(t[j].v)||freshStep.has(t[j].v))continue;
            while(j<t.length&&(j===k+1||!onNewLine(t,j))&&(aname.test(t[j].v)||['(','{','[','⦃'].includes(t[j].v)))j++;
            if(t[j]?.v===':='){base=k;break}
          }
        }else if(set>=0&&base>set)base=-1;
        const update=base>=0;
        const fields=update?t.slice(base+1):t;
        const pieces=[];
        for(const row of layout(fields,'fields')){
          let at=0;
          for(let j=0;j<row.length;j++){
            if(row[j].v!==',')continue;
            if(row[j].row!==row[at].row&&row[j+1]?.row===row[j].row)continue;
            let k=j+1;
            if(k===row.length){if(j>at)pieces.push(row.slice(at,j));at=k;break}
            if(!aname.test(row[k].v)||locals.has(row[k].v))continue;
            while(k<row.length&&(aname.test(row[k].v)||row[k].v==='('||row[k].v==='{'||row[k].v==='['))k++;
            if(row[k]?.v===':='){pieces.push(row.slice(at,j));at=j+1}
          }
          if(at<row.length)pieces.push(row.slice(at));
        }
        const result=[];
        const sourceFact=side();
        const title=update?clause('Start with '+inline(t.slice(0,base),e,sourceFact,d+1)+' and replace the following fields',sourceFact):p('Specify the fields of the structure.');
        for(const row of pieces){
          const j=ix(row,':='),s=side();
          if(j<0){if(row.length)result.push(clause('Use '+inline(row,e,s,d+1),s));continue}
          const key=row.slice(0,j),rhs=row.slice(j+1),splitAt=ix(key,':');
          const hdr=splitAt<0?key:key.slice(0,splitAt),typ=splitAt<0?[]:key.slice(splitAt+1);
          const child=envChild(e,str(typ));
          const first=hdr[0]?.v||'field';
          const label='For '+math(first)+(typ.length?', of type '+expr(typ,e,s,d+1):'');
          const dataField=/^(?:app|map|toFun|obj|val|carrier|hom|inv|toLinearMap|toAddMonoidHom|toMonoidHom|toRingHom|toEquiv|toAlgHom|mk|fst|snd|one|zero|mul|add|neg|sub|div|smul|coe)$/.test(first);
          const body=(hdr.length>1?introduce(hdr.slice(1),child,d+1):'')+(dataField&&!rhs.some(x=>x.embedded)&&rhs.length?clause('Take '+expr(rhs,e,s,d+1)):proof(rhs,child,d+1));
          result.push(clause('<strong>'+label+'.</strong>',s)+body);
        }
        return title+numbered(result);
      }
      function proof(t,e,d){
        room(t,d);
        t=peel(t);
        if(!t.length)return '';
        const v=head(t),s=side();
        if(v==='by'){
          // In (by ... : P) the ascription is outside the tactic block.
          // A type attached to a local hypothesis inside the block is different.
          const colon=t.findLastIndex(q=>q.v===':');
          if(colon>1&&colon<t.length-1&&['simp','simpa','ring','omega','exact','linarith','nlinarith','norm_num','norm_cast','positivity','fun_prop','rw','rwa','rfl','decide','infer_instance','aesop','grind','trivial','continuity','assumption'].includes(t[1].v)){
            const before=t.slice(1,colon),after=t.slice(colon+1);
            const guarded=before.some(x=>locals.has(x.v)||lambdas.has(x.v)||['ext','ext1','congr','gcongr','by_cases','by_contra','by_contra!','show','change','generalize','case','induction','intro','rintro','cases','∀','∃','with','=>','∫','∫⁻','∫⁺','∏','∑','∐','⨆','⨅','trans','transitivity'].includes(x.v))||
              after.some((x,i)=>x.v===':='||x.v===';'||x.v==='<;>'||onNewLine(after,i)&&freshStep.has(x.v));
            if(!guarded){
              const statement=clause('Here we need that '+assertion(after,e,s,d+1),s);
              return statement+tactics(before,envChild(e,str(after)),d+1);
            }
          }
          return tactics(t.slice(1),e,d+1);
        }
        if(v==='sorry'||v==='admit')return p(lack);
        if(v==='nomatch')return clause('There are no possible cases for '+expr(t.slice(1),e,s,d+1),s);
        if(v==='calc')return calculation(t.slice(1),e,d+1);
        if(v==='|')return p('Consider each input pattern.')+cases(t,e,d+1);
        if(v==='match'){
          const w=ix(t,'with',1);
          if(w>1)return clause('Distinguish the possible values of '+expr(t.slice(1,w),e,s,d+1),s)+cases(t.slice(w+1),e,d+1,'match');
          return clause('Distinguish the possible values of '+expr(t.slice(1),e,s,d+1),s);
        }
        if(v==='if'){
          let x=ix(t,'then',1),y=-1,n=0;
          for(let i=x+1;i<t.length;i++){
            if(t[i].v==='if')n++;
            if(t[i].v==='else'){if(!n){y=i;break}n--}
          }
          if(x>0&&y>x){
            const cond=t.slice(1,x),k=ix(cond,':'),formula=k<0?cond:cond.slice(k+1);
            const positive=envChild(e,e.goal),negative=envChild(e,e.goal);
            if(k>0){register(cond.slice(0,k),positive,str(formula));register(cond.slice(0,k),negative,'¬ ('+str(formula)+')')}
            return clause('Distinguish whether '+assertion(formula,e,s,d+1)+(k>0?', calling the corresponding assumption '+expr(cond.slice(0,k),e,s,d+1):''),s)+numbered([
              p('<strong>If so.</strong>')+proof(t.slice(x+1,y),positive,d+1),
              p('<strong>Otherwise.</strong>')+proof(t.slice(y+1),negative,d+1)
            ]);
          }
          return clause('Use the conditional expression '+expr(t,e,s,d+1),s);
        }
        if(v==='show'){
          const k=any(t,['from','by'],1),split=k<0?t.length:k;
          const goal=t.slice(1,split);
          const statement=clause('We show that '+assertion(goal,e,s,d+1),s);
          return statement+(k<0?'':proof(t.slice(t[k].v==='by'?k:k+1),envChild(e,str(goal)),d+1));
        }
        if(lambdas.has(v)){
          if(t[1]?.v==='|')return p('Consider the following cases.')+cases(t.slice(1),e,d+1);
          const a=ix(t,'=>',1);
          if(a>=0){
            const child=envChild(e,e.goal);
            return introduce(t.slice(1,a),child,d+1)+proof(t.slice(a+1),child,d+1);
          }
          return clause('Use the function '+expr(t,e,s,d+1),s);
        }
        if(locals.has(v)){
          // Read successive local declarations iteratively, with the final term
          // receiving the same scope. An unparenthesized semicolon may delimit
          // a local binding even when the expression is all on one line.
          let rows=layout(t),chain=[],finishAt=0;
          for(let j=0;j<rows.length;j++){
            const r=rows[j];
            if(!locals.has(head(r)))break;
            const k=ix(r,';'),a=ix(r,'by');
            if(k>=0&&a>=0&&r[a+1]?.v==='{'&&a+2===k){
              chain.push(declaration(r.slice(0,k),e,d+1));
              const rest=t.slice(finishAt+k+1);
              return chain.join('')+(rest.length?proof(rest,e,d+1):'');
            }
            if(k>=0&&(a<0||k<a)&&!r.slice(1,k).some(x=>['letI','let','have','haveI'].includes(x.v))){
              const more=split(r,';');
              let consumed=0;
              for(const a of more){
                if(!locals.has(head(a)))break;
                chain.push(declaration(a,e,d+1));consumed+=a.length+1;
              }
              if(consumed<r.length){
                const from=t.indexOf(r[consumed]);
                return chain.join('')+proof(t.slice(from),e,d+1);
              }
            }else chain.push(declaration(r,e,d+1));
            finishAt+=r.length;
          }
          if(finishAt>0)return chain.join('')+(finishAt<t.length?proof(t.slice(finishAt),e,d+1):'');
          return declaration(t,e,d+1);
        }
        if(t.length===1&&v==='⟨')return tuple(split(t[0].kids,','),e,d+1);
        if(t.length===1&&v==='{'&&ix(t[0].kids,':=')>=0)return fieldBlock(t[0].kids,e,d+1);
        if(v==='where')return fieldBlock(t.slice(1),e,d+1);
        const assign=ix(t,':=');
        if(assign>=0&&aname.test(v)&&any(t.slice(0,assign),['by','fun','λ','match','let','letI','have','haveI','show','calc','<|','=>','if'])<0)return fieldBlock(t,e,d+1);
        return use(t,e,d+1);
      }
      const methods = new Map(Object.entries({
        'omega':'Use integer and natural-number arithmetic',
        'tiles':'Expand membership in the intersections and complements and check the resulting integer inequalities',
        'padic':'Restrict scalars to the normed algebra over the p-adic field',
        'in_class':'Use the closure rules for membership in the class',
        'par_end':'Combine the size bounds for the parameters and the bounds for the index sets',
        'par_up':'Use monotonicity of the upper estimate, the logarithmic upper bound and the linear parameter inequalities',
        'par_lo':'Use monotonicity of the lower estimate, the logarithmic lower bound and the linear parameter inequalities',
        'par_small':'Use the smallness bounds for the chosen parameters',
        'par_choice':'Separate the alternatives for the chosen powers and small parameters',
        'nc':'Expand products and scalar actions, cancel inverses and collect additive terms',
        'small':'Apply the available smallness estimates',
        'equivariant':'Fix a group element and a vertex, use extensionality and unfold their actions on the defining sets',
        'labels':'Expand the label maps, simplify the set membership and pair equalities, and apply automated reasoning',
        'tauto_set':'Use extensionality and propositional reasoning about membership in the sets',
        'monicity':'Verify monicity from the rules for polynomial operations',
        'monicity!':'Verify monicity from the rules for polynomial operations',
        'level':'Bound the circuit size by comparing the levels in the growth scale',
        'first_order':'Reduce the first-order logical expressions and use automated reasoning',
        'fun_of':'Compare the two inputs, expand the coordinate maps and simplify using equality of the pairs',
        'nmem':'Use closure under integer constants, sums, differences, negatives, products and powers',
        'roots':'Expand the actions of the cycles and transpositions and resolve the resulting cases',
        'nb':'Reduce the bound on the product of powers to a comparison of exponents and use integer arithmetic',
        'indep':'Use the independence rules and the closure properties of the class',
        'isBoundedDefault':'Use the default bounds supplied by the order structure',
        'cts':'Use the closure properties of continuous maps under the indicated operations',
        'C_simp':'Push the constant-polynomial map through the arithmetic operations',
        'beta_reduce':'Evaluate the explicit functions at their arguments',
        'algebraize':'Express the indicated homomorphisms as algebra structures',
        'tfae_finish':'Combine the established implications to obtain all the equivalences',
        'par_lin':'Apply the linear parameter bounds and integer arithmetic',
        'par_le':'Compare the logarithmic bounds and apply the linear parameter inequalities',
        'par_sizes':'Use the smallness estimates and the upper bounds for the parameters',
        'order':'Use the order relations among the expressions',
        'compute_degree':'Determine the polynomial degree from the degrees of the terms',
        'eval_simp':'Simplify polynomial evaluation on constants, variables, sums, differences, products and powers',
        'match_scalars':'Compare the scalar coefficients',
        'field':'Reduce the field identity by clearing denominators and normalizing',
        'linarith':'Combine the available linear equalities and inequalities',
        'nlinarith':'Use arithmetic consequences of the hypotheses, including products and squares',
        'ring':'Normalize both sides as commutative ring expressions',
        'ring1':'Compare the commutative ring normal forms',
        'ring_nf':'Put the ring expressions in normal form',
        'ring_nf!':'Put the ring expressions in normal form',
        'ring!':'Compare the ring normal forms after unfolding reducible definitions',
        'noncomm_ring':'Expand and collect terms, retaining the order of multiplication',
        'positivity':'Use the signs of the constituent expressions to check the required sign',
        'norm_num':'Evaluate the numerical expressions',
        'norm_num1':'Evaluate the numerical expressions',
        'norm_cast':'Normalize the coercions',
        'push_cast':'Push the coercions through the operations',
        'pull_cast':'Collect the coercions outside the operations',
        'field_simp':'Clear denominators using the available nonvanishing conditions',
        'group':'Cancel inverses and compare the group normal forms',
        'abel':'Compare the additive commutative group normal forms',
        'abel_nf':'Normalize the expressions in the additive commutative group',
        'ac_rfl':'Use associativity and commutativity to identify the two sides',
        'simp_arith':'Simplify and use arithmetic',
        'decide':'Evaluate the decision procedure for this proposition',
        'native_decide':'Evaluate the decision procedure by native computation',
        'decide!':'Evaluate the decision procedure after reduction',
        'trivial':'Discharge the immediate assertion',
        'tauto':'Use propositional reasoning',
        'tauto!':'Use propositional reasoning after unfolding definitions',
        'intuition':'Use intuitionistic propositional reasoning',
        'aesop':'Use automated proof search with the available rules',
        'aesop_cat':'Use the category-theoretic proof search rules',
        'grind':'Use automated reasoning with the available equalities and hypotheses',
        'solve_by_elim':'Search for a derivation by successive applications of available implications',
        'exact?':'Search for a theorem giving the conclusion directly',
        'apply?':'Search for an applicable theorem',
        'continuity':'Use the elementary rules for continuity',
        'continuity!':'Use the continuity rules after unfolding definitions',
        'measurability':'Use the closure properties of measurable maps',
        'sites':'Apply the site criteria and the rules for which sets a test ultrafilter meets or avoids',
        'inside':'Check membership in the specified class using the field and frame closure rules',
        'apart':'Use the local separation rules to establish the required disjointness or independence',
        'apart!':'Separate the components and apply the local disjointness rules',
        'fun_prop':'Use the rules for the required property of this function',
        'bound':'Combine known bounds using the order rules',
        'finiteness':'Use the available finiteness rules',
        'polyrith':'Search for a polynomial combination of the hypotheses',
        'module':'Expand and collect coefficients in the module expressions',
        'linear_combination':'Take the indicated linear combination',
        'linear_combination\'':'Take the indicated linear combination',
        'algebra':'Normalize scalar actions and polynomial expressions',
        'rify':'Transport the arithmetic expressions to the real numbers',
        'zify':'Transport the arithmetic expressions to the integers',
        'qify':'Transport the arithmetic expressions to the rational numbers',
        'lift_lets':'Move the local definitions outside the expression',
        'positivity!':'Use the available sign rules',
        'normaesop':'Normalize and use automated proof search',
        'norm_num!':'Evaluate numerical expressions after reduction',
        'norm_cast!':'Normalize coercions after reduction',
        'exact_mod_cast':'Use the following fact after normalizing coercions',
        'apply_mod_cast':'Apply the following fact after normalizing coercions',
        'apply_rules':'Apply the specified rules successively',
        'library_search':'Search for a library result giving the required assertion',
        'decide +kernel':'Reduce the decision procedure in the kernel',
        'infer_instance':'Obtain the required instance from the current context and the instance rules',
        'infer_instance_as':'Use instance synthesis at the following type',
        'infer_instance_only':'Use only the indicated instances',
        'inferInstance':'Use the instance supplied by the available rules',
        'contradiction':'Use the incompatible assumptions to derive a contradiction',
        'assumption':'Use a matching hypothesis',
        'assumption_mod_cast':'Use a matching hypothesis after normalizing coercions',
        'rfl':'The two sides agree by definition',
        'rfl\'':'The two sides agree after unfolding the relevant definitions',
        'refl':'Use reflexivity',
        'done':'There are no remaining subgoals',
        'classical':'Use classical reasoning',
        'exfalso':'It suffices to derive a contradiction',
        'subst_vars':'Substitute the variables determined by equalities',
        'subst_eqs':'Substitute using the available equalities',
        'symm':'Reverse the relation',
        'simpa?':'Search for a simplification proving the assertion',
        'push_neg':'Move negations inward using the logical equivalences',
        'split_ifs':'Separate the cases in the conditional expressions',
        'split':'Separate the alternatives in the expression',
        'constructor':'Use the constructor of the required object',
        'left':'Prove the left alternative',
        'right':'Prove the right alternative',
        'skip':'Leave the current goal unchanged',
        'exact_decide':'Use the decision procedure',
        'congr':'Reduce by congruence to the corresponding arguments',
        'congr!':'Reduce by congruence to the corresponding arguments',
        'congrm':'Use congruence with the indicated pattern',
        'gcongr':'Use monotonicity and congruence for the indicated operations',
        'ext':'Use extensionality',
        'ext1':'Apply one step of extensionality',
        'funext':'Reduce to pointwise equality',
        'norm_hom':'Normalize compositions of homomorphisms',
        'simp_wf':'Simplify the well-foundedness conditions',
        'decreasing_tactic':'Use the termination rules to compare the recursive arguments',
        'exact_rfl':'Use reflexivity of the defining equality',
        'sum_bij':'Compare the sums by a bijection of their index sets',
        'cat_disch':'Use the standard categorical identities',
        'tidy':'Use the available automatic simplification and proof search rules',
        'norm_num_of_factors_only':'Verify the numerical identity from the given factors',
        'fin_cases':'Enumerate all possibilities',
        'injection':'Use injectivity of the constructor',
        'injections':'Use injectivity of the constructors',
        'induction':'Proceed by induction',
        'cases':'Distinguish cases',
        'by_cases':'Distinguish the two cases',
        'congrArg':'Use congruence',
        'solve':'Solve the remaining goals'
      }));
      function atLocation(t,e,s,d){
        if(!t.length)return '';
        const targets=args(t).map(x=>head(x)==='⊢'?'the goal':head(x)==='*'?'all hypotheses and the goal':x.length===1&&head(x)==='this'&&isVar('this',e)?'the preceding fact':expr(x,e,s,d+1));
        return ' in '+list(targets);
      }
      function rule(t,e,s,d){
        room(t,d);
        if(!t.length)return '';
        const x=head(t);
        if(x==='←'||x==='<-')return 'the reverse of '+rule(t.slice(1),e,s,d+1);
        if(x==='-'&&t.length>1)return 'omitting '+rule(t.slice(1),e,s,d+1);
        if(x.startsWith('-')&&x.length>1&&aname.test(x.slice(1)))return 'omitting '+atom(x.slice(1),e);
        if(x==='*')return 'all available hypotheses';
        if(x==='↑'||x==='↓'||x==='↗'||x==='↘')return (x==='↓'?'the first-pass rule ':'the later rule ')+inline(t.slice(1),e,s,d+1);
        return inline(t,e,s,d+1);
      }
      const rewrites=new Set(['grw','grwa','rw','rw!','rwa','erw','erewrite','rewrite','rewrite!','rw_mod_cast','nth_rw','nth_rewrite','simp_rw','rw_search','conv_rw','rw_seq']);
      const simplifies=new Set(['simp','simp!','simp?','simp_all','simp_all!','simpa','simpa!','simpa?','dsimp','dsimp!','simp_arith','simp_arith!','simp_wf','simp_intro','simp_intros','simp_nf','simp_cat','simpa_all']);
      function transform(v,t,e,d){
        room(t,d);
        const s=side(),rw=rewrites.has(v),using=optionIx(t,'using');
        const at=optionIx(using<0?t:t.slice(0,using),'at');
        let end=t.length;
        if(using>=0)end=Math.min(end,using);
        if(at>=0)end=Math.min(end,at);
        const base=t.slice(0,end),place=at>=0?atLocation(t.slice(at+1,using>at?using:undefined),e,s,d+1):'';
        const source=using<0?[]:t.slice(using+(t[using+1]?.v==='!'&&t[using+1].a===t[using].b?2:1));
        const only=ix(base,'only')>=0;
        const core=base.filter(x=>x.v!=='only'),sets=core.filter(x=>x.v==='[');
        let opts=core.filter(x=>x.v!=='[');
        const rules=sets.flatMap(x=>split(x.kids,',').map(z=>rule(z,e,s,d+1)));
        let lead='',extra='',what='';
        if(rw){
          const first=v==='nth_rw'||v==='nth_rewrite';
          if(first&&opts.length){
            const k=opts.shift().v;
            lead='Rewrite occurrence '+math(k);
          }else lead=v==='simp_rw'?'Apply the rewrites successively throughout the expression':v==='rw_mod_cast'?'Normalize coercions and rewrite':v==='erw'||v==='erewrite'?'Rewrite after unfolding definitions as needed':'Rewrite';
          if(!sets.length&&opts.length){rules.push(rule(opts,e,s,d+1));opts=[]}
          what=rules.length?(rules.length===1?' using ':' successively using ')+list(rules):'';
          if(v==='grw'||v==='grwa')lead='Use congruence and monotonicity to rewrite';
        }else if(simplifies.has(v)){
          lead=v.startsWith('simp_all')?'Simplify the hypotheses and the goal together':
            v.startsWith('dsimp')?'Reduce by definitional simplification':
            v.startsWith('simp_intro')?'Introduce the arguments and simplify':
            v.startsWith('simpa')&&source.length?'Simplify both the goal and '+inline(source,e,s,d+1):
            v.startsWith('simpa')?'Simplify the goal and use a matching fact':'Simplify';
          if(v.startsWith('simpa')&&source.length)extra='. The reduced statements agree';
          if(v.startsWith('simp_arith'))extra='. Use arithmetic on the result';
          if(rules.length)what=(only?' using only ':' using ')+list(rules);
          else if(only)what=' using definitional reductions only';
        }else{
          lead=methods.get(v)||'Transform the expression';
          if(rules.length)what=(only?' using only ':' using ')+list(rules);
          if(v.includes('linear_combination')&&opts.length){lead='Take the linear combination '+expr(opts,e,s,d+1);opts=[]}
        }
        const subsidiary=[];
        if(opts.length){
          const flags=[];
          for(const x of args(opts)){
            const val=str(x);
            const setting=x.length===1&&x[0].v==='('?x[0].kids:[];
            const key=head(setting);
            if(setting[1]?.v===':='&&['disch','discharger','norm','tactic'].includes(key)&&setting.length>2){
              const job=key==='norm'?'For normalization':key==='tactic'?'For the subsidiary goals':'For the side conditions';
              subsidiary.push(p(job+', use the following argument.')+tactics(peel(setting.slice(2)),envChild(e),d+1));
            }else if(val==='+contextual')flags.push('using local assumptions under binders');
            else if(val==='+decide')flags.push('using decision procedures');
            else if(val==='-zeta')flags.push('retaining local definitions');
            else if(val==='+zetaDelta')flags.push('expanding local definitions');
            else if(val==='-failIfUnchanged')flags.push('allowing no change');
            else if(val==='+split')flags.push('allowing case splits');
            else if(val==='+instances')flags.push('including instances');
            else if(val==='!')flags.push('after further reduction');
            else if(val==='*')flags.push('using the hypotheses');
            else flags.push('with '+inline(x,e,s,d+1));
          }
          if(flags.length)extra=' '+flags.join(', ')+extra;
        }
        if(source.length&&!v.startsWith('simpa'))extra+=' using '+inline(source,e,s,d+1);
        if(!place||place.includes('the goal'))e.goal='';
        const close=v==='rwa'||v==='grwa'?p('Then use a matching hypothesis.'):'';
        if(rw&&rules.length>=5){
          const opening=p(finish(lead+place+extra+' using the following rules in order'));
          return opening+numbered(rules.map(q=>p(finish(q))))+numbered(s.map(q=>q.html))+numbered(subsidiary)+close;
        }
        return clause(lead+place+what+extra,s)+numbered(subsidiary)+close;
      }
      function splitGoal(v,t,e,d){
        room(t,d);
        const s=side(),condition=ix(t,':'),withAt=optionIx(t,'with');
        const header=withAt<0?t:t.slice(0,withAt);
        const usingAt=optionIx(header,'using'),genAt=optionIx(header,'generalizing');
        if(v==='by_cases'||v==='by_cases!'){
          const name=condition>=0?str(t.slice(0,condition)):'';
          const c=condition>=0?t.slice(condition+1):t;
          const raw=str(c),statement=assertion(c,e,s,d+1);
          e.branches=[{goal:e.goal,label:'Positive case',name,type:raw},{goal:e.goal,label:'Negative case',name,type:'¬ ('+raw+')'}];
          return clause('Distinguish whether '+statement+(name?', calling the corresponding assumption in each case '+math(name):''),s);
        }
        const isInd=v.startsWith('induction')||v==='fun_induction';
        const target=t.slice(0,Math.min(...[withAt,usingAt,genAt,t.length].filter(k=>k>=0)));
        const after=k=>t.slice(k+1,Math.min(...[withAt,usingAt,genAt,t.length].filter(j=>j>k)));
        let label=isInd?'Proceed by induction':v==='fin_cases'?'Enumerate the possible values':v==='casesm'?'Distinguish the cases matching the pattern':'Distinguish cases';
        if(target.length){
          const j=ix(target,':');
          label+=(v==='fin_cases'?' of ':v==='casesm'?' ':' on ')+inline(j>=0?target.slice(j+1):target,e,s,d+1);
          if(j>=0)label+=', recording the equation as '+expr(target.slice(0,j),e,s,d+1);
        }
        if(usingAt>=0)label+=' using '+inline(after(usingAt),e,s,d+1);
        if(genAt>=0)label+=', keeping '+expr(after(genAt),e,s,d+1)+' arbitrary';
        const branches=withAt>=0?after(withAt):[];
        if(head(branches)==='|'&&ix(branches,'=>')<0){
          register(branches.slice(1),e);e.goal='';
          return clause(label+', with case arguments '+list(args(branches.slice(1)).map(x=>pattern(x,e,s,d+1))),s);
        }
        if(branches.length&&head(branches)!=='|'){
          const work=peel(branches);
          if(freshStep.has(head(work))||locals.has(head(work))||rewrites.has(head(work))||simplifies.has(head(work))||
             methods.has(head(work))||['intros','rintros','repeat','repeat\'','solve','focus'].includes(head(work))){
            return clause(label,s)+p('In each case, begin as follows.')+tactics(work,e,d+1);
          }
          label+=', naming the resulting data '+pattern(branches,e,s,d+1);
          register(branches,e);
        }
        e.goal='';
        return clause(label,s)+(head(branches)==='|'?cases(branches,e,d+1,'tactics'):'');
      }
      function step(t,e,d){
        room(t,d);
        if(!t.length)return '';
        const s=side(),v=head(t),a=t.slice(1),first=head(a),all=()=>inline(a,e,s,d+1);
        const terms=()=>list(args(a).map(z=>expr(z,e,s,d+1)));
        const formula=()=>expr(a,e,s,d+1),state=()=>assertion(a,e,s,d+1);
        const speak=x=>clause(x,s);
        const fresh=()=>envChild(e,e.goal);
        if(v==='('&&t.length===1)return tactics(t[0].kids,e,d+1);
        if(v==='{'&&t.length===1)return ix(t[0].kids,':=')>=0&&!locals.has(head(t[0].kids))?fieldBlock(t[0].kids,e,d+1):tactics(t[0].kids,fresh(),d+1);
        if(v==='['&&t.length===1)return numbered(split(t[0].kids,';').map(x=>tactics(x,fresh(),d+1)));
        if(v==='by')return tactics(a,e,d+1);
        if(v==='classical')return p('Use classical reasoning.')+tactics(a,e,d+1);
        if(v==='at_place')return speak(a.length?'Apply extensionality at '+formula()+' and simplify the products':'Expand the pointwise operations at the chosen place');
        if(['case','case\'','next'].includes(v))return tactics(t,e,d+1);
        if(v==='·')return numbered([tactics(a,fresh(),d+1)]);
        if(v==='on_goal'&&ix(a,'=>')>0){
          const j=ix(a,'=>');return speak('For goal '+expr(a.slice(0,j),e,s,d+1))+numbered([tactics(a.slice(j+1),fresh(),d+1)]);
        }
        if(v==='open'&&ix(a,'in')>0){
          const j=ix(a,'in'),off=first==='scoped'?1:0;
          const intro=speak('Use the notation from '+expr(a.slice(off,j),e,s,d+1));
          return intro+(j<a.length-1?tactics(a.slice(j+1),e,d+1):'');
        }
        if(v==='first'&&!a.length)return p('Try the following alternatives in order until one succeeds.');
        if(v==='with_reducible'||v==='with_reducible_and_instances'||v==='with_unfolding_all'||v==='with_unfolding_reducible'){
          const lead=v==='with_unfolding_all'?'Allow all definitions to unfold.':v==='with_reducible_and_instances'?'Allow reducible definitions and instances to unfold.':'Allow reducible definitions to unfold.';
          return p(lead)+tactics(a,e,d+1);
        }

        if(v==='tfae_have'||v==='tfae_have!'){
          const j=ix(a,':='),c=j<0?a:a.slice(0,j),b=any(c,['↔','→','←']);
          const left=b>0?expr(c.slice(0,b),e,s,d+1):'',right=b>0?expr(c.slice(b+1),e,s,d+1):'';
          const lead=b<0?'Prove '+expr(c,e,s,d+1):c[b].v==='↔'?'Prove that conditions '+left+' and '+right+' are equivalent':'Show that condition '+(c[b].v==='←'?right:left)+' implies condition '+(c[b].v==='←'?left:right);
          return speak(lead)+(j>=0?numbered([proof(a.slice(j+1),envChild(e,str(c)),d+1)]):'');
        }
        if(v==='wlog'||v==='wlog!'){
          const j=ix(a,':'),g=ix(a,'generalizing'),w=ix(a,'with');
          const claim=assertion(a.slice(j<0?0:j+1,Math.min(...[g,w,a.length].filter(k=>k>=0))),e,s,d+1);
          const assertionName=j>0&&first!=='_'?' ('+expr(a.slice(0,j),e,s,d+1)+')':'';
          return speak('Reduce to the case in which '+claim+assertionName+(g>=0?', keeping '+expr(a.slice(g+1,w>g?w:undefined),e,s,d+1)+' arbitrary':'')+(w>=0?'. Denote the restricted assertion by '+expr(a.slice(w+1),e,s,d+1):''));
        }
        if(v==='inhabit')return speak('Choose a default element of '+formula());
        if(v==='nontriviality')return speak('Reduce to the nontrivial case'+(a.length?' for '+formula():''));
        if(v==='borelize')return speak('Use the Borel measurable structure on '+formula());
        if(v==='dvd_by')return speak('Apply transitivity of divisibility to '+all()+' and reduce the remaining comparison to equality');
        if(v.startsWith('linear_combination')&&first==='('&&head(a[0].kids)==='norm'&&a[0].kids[1]?.v===':='){
          const norm=peel(a[0].kids.slice(2));
          return speak('Take the linear combination '+expr(a.slice(1),e,s,d+1)+'. Normalize the result as follows')+numbered([tactics(norm,fresh(),d+1)]);
        }
        if(v==='interval_cases')return speak('Enumerate the possible values of '+formula()+' in its bounded interval');
        if(v==='slice_lhs'||v==='slice_rhs'){
          const k=ix(a,'=>'),sub=a.slice(0,k<0?a.length:k);
          return speak('Focus on factors '+expr(sub,e,s,d+1)+' of the '+(v==='slice_lhs'?'left':'right')+' side')+(k>=0?tactics(a.slice(k+1),e,d+1):'');
        }
        if(v==='sorry'||v==='admit')return p(lack);
        if(v==='?_')return p('Keep this case as a separate subgoal.');
        if(v==='p2m_exact_reverting'){
          // OpenCommand.lean reverts every non-implementation local while
          // preserving declaration order, then checks the complete term.
          const names=[];for(const k in e.vars)if(k!=='_'&&k!=='this')names.push(k);
          const label=names.length?' ('+list(names.map(k=>math(k)))+')':'';
          const general='Restore the local variables and hypotheses'+label+' as binders of the goal in their original order.';
          const target=envChild(e);target.vars=Object.create(null);
          if(a.length===1&&!a[0].kids)return p(general)+speak('The resulting statement is supplied by '+atom(first,target));
          return p(general)+proof(a,target,d+1);
        }
        if(locals.has(v))return declaration(t,e,d+1);
        if(['intro','intros','intro!','rintro','rintros'].includes(v))return introduce(a,e,d+1,v.startsWith('r'));
        if(['cases','cases\'','casesm','casesm*','induction','induction\'','fun_induction','fin_cases','by_cases','by_cases!'].includes(v))return splitGoal(v,a,e,d+1);
        if(v==='by_contra'||v==='by_contra!'||v==='by_contradiction'||v==='by_contra?'){
          const j=ix(a,':'),name=j>=0?a.slice(0,j):a;
          const assumed=j>=0?str(a.slice(j+1)):e.goal?'¬ ('+e.goal+')':'';
          if(name.length)register(name,e,assumed);
          e.goal='False';
          const text=assumed&&assumed.length<450?' that '+claim(assumed):' the negation of the conclusion';
          return speak('Argue by contradiction. Assume'+text+(name.length?' ('+expr(name,e,s,d+1)+')':'')+(v.endsWith('!')?' and move the negation inward':''));
        }
        if(v==='rcases'||v==='rcases?'||v==='rcases!'||v==='choose'||v==='choose!'){
          const choice=v.startsWith('choose'),j=ix(a,choice?'using':'with');
          const input=j<0?a:choice?a.slice(j+1):a.slice(0,j);
          const pat=j<0?[]:choice?a.slice(0,j):a.slice(j+1);
          const eq=!choice&&input[1]?.v===':'?1:-1;
          const src=inline(eq<0?input:input.slice(eq+1),e,s,d+1);
          const result=choice?'Choose '+(pat.length?pattern(pat,e,s,d+1):'the witnesses')+' using '+src:
            'Unpack '+src+(pat.length?' as '+pattern(pat,e,s,d+1):'')+(eq>=0?', keeping the equation '+expr(input.slice(0,eq),e,s,d+1):'');
          if(pat.length)register(pat,e);
          return speak(result);
        }
        if(v==='calc')return calculation(a,e,d+1);
        if(v==='match'){
          // A match used as a tactic has tactic sequences on the right.
          // In an exact or a function body its branches are proof terms.
          const w=ix(a,'with');
          if(w>0)return speak('Distinguish the possible values of '+expr(a.slice(0,w),e,s,d+1))+cases(a.slice(w+1),e,d+1,'tactics');
          return proof(t,e,d+1);
        }
        if(v==='exact'||v==='exact?'&&a.length||v==='from'||v==='exact!'||v==='exact_no_check')return proof(a,e,d+1);
        if(v==='exacts'||v==='refine_exacts'){
          const parts=a.flatMap(x=>x.v==='['?split(x.kids,','):[[x]]);
          return p('Discharge the remaining goals in order.')+numbered(parts.map((t,j)=>proof(t,envChild(e,e.branches[j]?.goal),d+1)));
        }
        if(['refine','refine\'','refine!','apply','apply\'','eapply','apply!','apply_assumption','apply_mod_cast','exact_mod_cast'].includes(v)){
          const at=optionIx(a,'at');
          if(at>0){
            const result=inline(a.slice(0,at),e,s,d+1);
            return speak('Apply '+result+' to '+expr(a.slice(at+1),e,s,d+1));
          }
          const tt=peel(a);
          let result='';
          if(v==='apply_assumption')result=speak('Apply a suitable hypothesis'+(a.length?' with '+all():''));
          else if(tt.length===1&&head(tt)==='⟨')result=tuple(split(tt[0].kids,','),e,d+1,'refine');
          else if(['by','fun','λ','show','match','calc','if','let','have'].includes(head(tt)))result=proof(tt,e,d+1);
          else result=use(a,e,d+1,v.startsWith('refine')?'refine':'apply');
          e.goal='';
          return (v.includes('mod_cast')?p('Normalize the coercions first.'):'')+result;
        }
        if(['have','show','change','change!'].includes(v)){
          const at=optionIx(a,'at'),j=any(a,['from','by']);
          if(v==='show'&&j>0)return proof(t,e,d+1);
          const next=at<0?a:a.slice(0,at);
          const places=at<0?[]:a.slice(at+1);
          if(!places.length||ix(places,'⊢')>=0)e.goal=str(next);
          return speak(places.length?'Use the definitionally equal expression '+expr(next,e,s,d+1)+atLocation(places,e,s,d+1):'It remains to show that '+assertion(next,e,s,d+1));
        }
        if(v==='constructor'||v==='constructor!'||v==='fconstructor'){
          const g=shape(e.goal);
          if(g.kind==='↔'){
            e.branches=[{label:'Forward implication',goal:g.left+' → '+g.right},{label:'Reverse implication',goal:g.right+' → '+g.left}];
            e.goal='';
            return p('Prove the implications in both directions.');
          }
          if(g.kind==='∧'){
            e.branches=[{label:'First conjunct',goal:g.left},{label:'Second conjunct',goal:g.right}];
            e.goal='';
            return p('Prove the two assertions separately.');
          }
          e.goal='';
          return speak('Use the constructor of the required object'+(a.length?' with '+all():''));
        }
        if(v==='use'||v==='use!'||v==='exists'||v==='existsi'||v==='exists!'){
          const parts=split(a,','),objects=parts.map(x=>inline(x,e,s,d+1,'math'));
          for(const x of parts){const g=shape(e.goal);e.goal=g.kind==='∃'?substitute(g.body,g.name,str(x)):''}
          return speak('Choose '+list(objects)+' as '+(objects.length>1?'witnesses':'the witness'));
        }
        if(v==='left'||v==='right'){
          const g=shape(e.goal);e.goal=g.kind==='∨'?(v==='left'?g.left:g.right):'';
          return p('Prove the '+v+' alternative.');
        }
        if(v==='exfalso'){e.goal='False';return p('It suffices to derive a contradiction.')}
        if(['ext','ext1','funext','ext!'].includes(v)){
          const j=ix(a,':'),vars=j<0?a:a.slice(0,j);
          const ft=v==='funext';
          let lead=ft?'Reduce to pointwise equality':v==='ext1'?'Apply extensionality once':'Apply extensionality';
          if(vars.length)lead+=', taking '+list(args(vars).map(x=>pattern(x,e,s,d+1)))+' arbitrary';
          if(j>=0)lead+=' to depth '+expr(a.slice(j+1),e,s,d+1);
          register(vars,e);e.goal='';
          return speak(lead);
        }
        if(v==='contrapose'||v==='contrapose!'){
          e.goal='';
          return speak('Pass to the contrapositive'+(a.length?' with '+formula():'')+(v.endsWith('!')?' and move the negations inward':''));
        }
        if(['generalize','generalize\'','generalize_proofs'].includes(v)){
          const at=ix(a,'at'),eq=ix(a,'='),name=ix(a,':');
          if(eq>=0){
            const changes=split(at>=0?a.slice(0,at):a,',');
            if(changes.length>1&&changes.every(c=>ix(c,'=')>0)){
              const rules=changes.map(c=>{
                const splitAt=ix(c,'='),j=ix(c,':'),record=j>=0&&j<splitAt;
                const term=c.slice(record?j+1:0,splitAt),variable=c.slice(splitAt+1);
                const label=expr(term,e,s,d+1)+' by '+expr(variable,e,s,d+1);
                register(variable,e);
                if(record)register(c.slice(0,j),e);
                return label+(record?', retaining the equality '+expr(c.slice(0,j),e,s,d+1):'');
              });
              e.goal='';
              return speak('Make the following replacements'+(at>=0?atLocation(a.slice(at+1),e,s,d+1):''))+numbered(rules.map(q=>p(finish('Replace '+q))));
            }
            const what=a.slice(name>=0&&name<eq?name+1:0,eq),into=a.slice(eq+1,at<0?undefined:at);
            const text='Replace '+expr(what,e,s,d+1)+' by a variable '+expr(into,e,s,d+1)+(name>=0&&name<eq?', retaining the equality '+expr(a.slice(0,name),e,s,d+1):'')+(at>=0?atLocation(a.slice(at+1),e,s,d+1):'');
            register(into,e);if(name>=0&&name<eq)register(a.slice(0,name),e);e.goal='';
            return speak(text);
          }
          return speak('Generalize '+(v==='generalize_proofs'?'the proof arguments':'the expression')+(a.length?' using '+formula():''));
        }
        if(v==='specialize'||v==='specialize!')return speak('Specialize '+all());
        if(v==='subst'||v==='subst!'){e.goal='';return speak('Substitute using the equalities for '+terms())}
        if(v==='clear'||v==='clear_value'||v==='clear_except'||v==='clear!')return speak(v==='clear_except'?'Retain only '+terms():v==='clear_value'?'Forget the definitions of '+terms():'Discard '+terms());
        if(v==='revert'||v==='revert!'){e.goal='';return speak('Return '+terms()+' to the quantified statement')}
        if(v==='rename_i'||v==='rename'||v==='rename\''){
          const text=terms();register(a,e);
          return speak(v==='rename_i'?'Name the previously unnamed arguments '+text:'Rename the local variables according to '+text);
        }
        if(v==='filter_upwards'){
          const w=optionIx(a,'with'),u=optionIx(a,'using');
          const prefix=a.slice(0,Math.min(...[w,u,a.length].filter(k=>k>=0)));
          const patterns=w<0?[]:a.slice(w+1,u>w?u:undefined);
          const conditions=prefix.flatMap(x=>x.v==='['?split(x.kids,','):[[x]]).map(x=>inline(x,e,s,d+1));
          const lead=conditions.length?'Work on the intersection of the eventual conditions '+list(conditions):'Pass to an arbitrary point of the filter';
          const vars=patterns.length?'. Introduce '+list(args(patterns).map(x=>pattern(x,e,s,d+1))):'';
          register(patterns,e);e.goal='';
          return speak(lead+vars)+(u>=0?proof(a.slice(u+1),e,d+1):'');
        }
        if(v==='lift'){
          const to=ix(a,'to'),using=ix(a,'using'),withAt=ix(a,'with');
          if(to>0){
            const out='Lift '+expr(a.slice(0,to),e,s,d+1)+' to '+expr(a.slice(to+1,Math.min(...[using,withAt,a.length].filter(k=>k>to))),e,s,d+1)+(using>=0?' using '+inline(a.slice(using+1,withAt>using?withAt:undefined),e,s,d+1):'')+(withAt>=0?', obtaining '+pattern(a.slice(withAt+1),e,s,d+1):'');
            return speak(out);
          }
        }
        if(['convert','convert!','convert_to','convert_to!'].includes(v)){
          const u=optionIx(a,'using'),w=optionIx(a,'with');
          const x=a.slice(0,Math.min(...[u,w,a.length].filter(k=>k>=0)));
          const lead=v.startsWith('convert_to')?'Replace the target by '+expr(x,e,s,d+1):'Compare the target with the conclusion of '+inline(x,e,s,d+1);
          const levels=u>=0?' by congruence to depth '+expr(a.slice(u+1,w>u?w:undefined),e,s,d+1):' by congruence';
          const more=w>=0?', introducing '+pattern(a.slice(w+1),e,s,d+1):'';
          e.goal='';
          return speak(lead+levels+more);
        }
        if(v==='suffices'||v==='suffices!')return declaration(t,e,d+1);
        if(v==='trans'||v==='transitivity'){
          e.goal='';
          return speak('Use transitivity'+(a.length?' through '+formula():''));
        }
        if(['unfold','unfold1','delta','fold','unfold_let','dsimp_only'].includes(v)){
          const at=ix(a,'at'),items=a.slice(0,at<0?undefined:at);
          const act=v==='fold'?'Use the definition of ':v==='delta'?'Expand the constants ':'Unfold ';
          const names=list(args(items).map(x=>inline(x,e,s,d+1)));
          if(at<0)e.goal='';
          return speak(act+(names||'the local definitions')+(at>=0?atLocation(a.slice(at+1),e,s,d+1):''));
        }
        if(['push','pull','push_not'].includes(v)){
          const at=ix(a,'at'),x=at<0?a:a.slice(0,at);
          const text=(x.length?expr(x,e,s,d+1):'negations')+(v==='pull'?' outward':' inward');
          return speak('Move '+text+(at>=0?atLocation(a.slice(at+1),e,s,d+1):''));
        }
        if(v==='split'||v==='split_ifs'){
          e.goal='';const j=ix(a,'with'),k=ix(a,'at');
          const end=Math.min(...[j,k,a.length].filter(x=>x>=0));
          let lead=v==='split_ifs'?'Distinguish the cases in the conditional expressions':'Distinguish the alternatives';
          if(end>0)lead+=' for '+expr(a.slice(0,end),e,s,d+1);
          if(k>=0)lead+=atLocation(a.slice(k+1,j>k?j:undefined),e,s,d+1);
          if(j>=0){
            const data=a.slice(j+1,k>j?k:undefined);lead+=', naming the assumptions '+pattern(data,e,s,d+1);register(data,e);
          }
          return speak(lead);
        }
        if(['all_goals','any_goals','first','first_success','solve','repeat','repeat\'','try','focus','done','without_modifying_state','fail_if_success','run_tac','iterate','repeat1','repeat1\''].includes(v)&&a.length){
          const lead={all_goals:'For every remaining goal',any_goals:'For each goal where this applies',first:'Try the following alternatives in order until one succeeds',first_success:'Use the first successful alternative',solve:'Try these arguments until the goal is solved',repeat:'Repeat while applicable',"repeat'":'Repeat on the resulting goals',repeat1:'Apply at least once and repeat while possible',"repeat1'":'Repeat on the resulting goals at least once',try:'If possible, use the following argument',focus:'For the current goal',fail_if_success:'Check that the following attempt does not succeed',iterate:'Repeat the following step'}[v]||'Use the following argument';
          if((v==='first'||v==='first_success'||v==='solve')&&ix(a,'|')>=0)return p(lead+'.')+cases(a,fresh(),d+1,'alternatives');
          let into=a;
          if(v==='iterate'&&/^\d+$/.test(first))into=a.slice(1);
          return p(lead+(into!==a?' '+esc(first)+' times':'')+'.')+numbered([tactics(into,fresh(),d+1)]);
        }
        if(['conv','conv_lhs','conv_rhs'].includes(v)){
          const i=ix(a,'=>'),sel=i<0?a:a.slice(0,i);
          const loc=v==='conv_lhs'?'the left-hand side':v==='conv_rhs'?'the right-hand side':sel.length?'the selected expression '+expr(sel,e,s,d+1):'the indicated expression';
          return speak('Transform '+loc)+(i>=0?numbered([tactics(a.slice(i+1),fresh(),d+1)]):'');
        }
        if(v==='lhs'||v==='rhs'||v==='arg'||v==='enter'||v==='pattern'||v==='congr'&&a.length&&first==='=>'){
          const act=v==='lhs'?'Focus on the left-hand side':v==='rhs'?'Focus on the right-hand side':v==='arg'?'Focus on argument ':v==='enter'?'Descend to the indicated subexpression ':'Focus on occurrences of ';
          return speak(act+(a.length?formula():''));
        }
        if(['congr','congr!','gcongr','congrm','gcongr!'].includes(v)){
          e.goal='';
          const lead=v.startsWith('g')?'Use monotonicity and congruence':'Reduce by congruence';
          if(!a.length)return speak(lead);
          if(/^\d+$/.test(first)&&a.length===1)return speak(lead+' to depth '+esc(first));
          const w=ix(a,'with'),tmpl=w<0?a:a.slice(0,w);
          return speak(lead+(tmpl.length?' with pattern '+expr(tmpl,e,s,d+1):'')+(w>=0?', introducing '+pattern(a.slice(w+1),e,s,d+1):''));
        }
        if(v==='suffices_to_show')return speak('It suffices to show that '+state());
        if(v==='obtain' || v==='letI')return declaration(t,e,d+1);
        if(v==='apply_fun'){
          const at=optionIx(a,'at'),using=optionIx(a,'using');
          const z=a.slice(0,Math.min(...[at,using,a.length].filter(k=>k>=0)));
          return speak('Apply '+expr(z,e,s,d+1)+' to both sides'+(at>=0?atLocation(a.slice(at+1,using>at?using:undefined),e,s,d+1):'')+(using>=0?' using '+inline(a.slice(using+1),e,s,d+1):''));
        }
        if(v==='contradiction'&&a.length)return speak('Use the contradiction supplied by '+all());
        if(v==='set_option'&&ix(a,'in')>=0)return tactics(a.slice(ix(a,'in')+1),e,d+1);
        if(['rotate_left','rotate_right','rotate','swap','swap_var','pick_goal','case_tag'].includes(v))return speak((v==='swap'?'Interchange the next two goals':v==='rotate_right'?'Rotate the remaining goals to the right':'Reorder the remaining goals')+(a.length?' by '+formula():''));
        if(v==='fail'||v==='fail!'||v==='unreachable')return p('This branch is required to be unreachable.');
        if(rewrites.has(v)||simplifies.has(v)||methods.has(v))return transform(v,a,e,d+1);
        if(v==='⟨'||v==='fun'||v==='|'||v==='if'||v==='λ')return proof(t,e,d+1);
        if(typeof ctx.onUnhandled==='function')ctx.onUnhandled(v,str(t));
        const ref=named(v,e);
        const label=ref||cite(v.replaceAll('_',' '));
        return speak('Use '+label+(a.length?' with '+all():''));
      }
      function tactics(t,e,d){
        room(t,d);
        if(!t.length)return '';
        const first=t[0];
        const inlineStart=first.row===0&&first.col>0&&/\bby\s*$/u.test(source.slice(Math.max(0,first.a-40),first.a));
        const rows=layout(t,'steps',inlineStart),out=[];
        for(let i=0;i<rows.length;i++){
          const row=rows[i],v=head(row);
          if(['first','first_success','solve'].includes(v)&&head(rows[i+1]||[])==='|'){
            const all=[...row];
            while(head(rows[i+1]||[])==='|')for(const x of rows[++i])all.push(x);
            out.push(step(all,e,d+1));continue;
          }
          if(['·','case','case\'','next','|','focus'].includes(v)||/^\d+$/.test(v)&&row[1]?.v===':'){
            const branches=[];
            for(;i<rows.length;i++){
              const r=rows[i],k=head(r);
              if(!(['·','case','case\'','next','|','focus'].includes(k)||/^\d+$/.test(k)&&r[1]?.v===':')){i--;break}
              const meta=e.branches.shift()||{},child=envChild(e,meta.goal||e.goal),s=side();
              if(meta.name)child.vars[meta.name]=meta.type||'';
              let title=meta.label||'',into=r.slice(1);
              if(k==='case'||k==='case\''||k==='|'||k==='next'){
                const cut=ix(r,'=>');
                if(cut>=1){
                  const pat=r.slice(1,cut);
                  if(pat.length){
                    title=(k==='next'?'With ':'Case ')+pattern(pat,e,s,d+1);
                    register(pat,child);
                  }
                  into=r.slice(cut+1);
                }
              }else if(k!=='·'&&k!=='focus'){
                title='Goal '+esc(k);into=r.slice(2);
              }
              const content=(title?clause('<strong>'+title+'.</strong>',s):'')+tactics(into,child,d+1);
              if(content)branches.push(content);
            }
            out.push(numbered(branches));continue;
          }
          // Semicolons bind to the current tactic sequence. Once an inner
          // "by" or a scoped combinator starts, its separators belong to it.
          let a=0;
          for(let j=0;j<=row.length;j++){
            const x=row[j]?.v;
            if(x==='by'&&['rcases','rcases!','rcases?'].includes(row[a].v)){
              const w=ix(row,'with',j+1);
              if(w>0){j=w;continue}
            }
            if(j<row.length&&(x==='by'||j>a&&['let','letI','have','haveI','match'].includes(x)||
              j===a&&['first','first_success','solve','all_goals','any_goals','try','repeat','repeat\'','conv','conv_lhs','conv_rhs','focus','case','case\'','next'].includes(x)||
              x==='with'&&['induction','fun_induction','cases'].includes(row[a]?.v)&&freshStep.has(row[j+1]?.v)||
              x==='|'&&j>a&&row[j-1]?.v==='with'&&ix(row,'=>',j+1)>0)){
              j=row.length;
            }else if(j<row.length&&x!==';'&&x!=='<;>')continue;
            if(j>a){
              const part=row.slice(a,j);
              const more=step(part,e,d+1);
              if(a>0&&row[a-1].v==='<;>')out.push(p('For each resulting goal, proceed as follows.')+numbered([more]));
              else out.push(more);
            }
            a=j+1;
          }
        }
        return out.join('');
      }
      // Termination annotations accompany a recursive proof as separate
      // clauses, even when its last equation ends in a tactic block.
      const annotations=[];
      for(let j=1;j<tokens.length;j++){
        if(onNewLine(tokens,j)&&['termination_by','termination_by?','decreasing_by'].includes(tokens[j].v))annotations.push(j);
      }
      let result=proof(annotations.length?tokens.slice(0,annotations[0]):tokens,env,0);
      for(let j=0;j<annotations.length;j++){
        const i=annotations[j],a=tokens.slice(i+1,annotations[j+1]??tokens.length),s=side();
        if(tokens[i].v==='decreasing_by'){
          result+=p('For each recursive call, verify that the measure decreases.')+numbered([tactics(a,envChild(env),0)]);
        }else if(a.length){
          const k=ix(a,'=>');
          const lead=k>0?'For '+pattern(a.slice(0,k),env,s,0)+', use ':'Use ';
          const measure=k<0?a:a.slice(k+1);
          result+=clause(lead+(head(measure)==='structural'?'structural recursion on '+expr(measure.slice(1),env,s,0):expr(measure,env,s,0)+' as the termination measure'),s);
        }else result+=p('Infer the termination measure.');
      }
      return result.length>5500000?p(overload):result||p('No proof term is supplied here.');
    }catch(err){
      if(typeof ctx.onError==='function')ctx.onError(err===halt?'limit':err);
      return p(err===halt?overload:'The English rendering could not recover the structure of this proof. The original argument is available in the source.');
    }
  }
  return Object.freeze({render,label:name=>facts.get(name)||''});
})();
