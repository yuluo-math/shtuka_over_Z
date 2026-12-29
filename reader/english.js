'use strict';
// English prose for declarations. The source text is never evaluated. The layout
// parser, mathematical notation and proof narration share the same local names.
const English=(()=>{
  const upper=s=>/^[a-z]/.test(s)?s[0].toUpperCase()+s.slice(1):s;
  const plain=s=>s.replace(/<[^>]+>/g,'');
  const join=(a,word='and')=>a.length<2?(a[0]||''):a.length===2?a.join(' '+word+' '):a.slice(0,-1).join(', ')+', '+word+' '+a.at(-1);
  const {white,binders:parseBinders,split,walk,matchPair,fieldParts}=LeanText;
  const fact=k=>k==='theorem'||k==='lemma';
  const kindName=k=>({def:'Definition',irreducible_def:'Irreducible definition',abbrev:'Abbreviation',opaque:'Opaque declaration','class inductive':'Inductive class'})[k]||upper(k);
  const glossary=new Map(Object.entries({
    eq:'equality',ne:'inequality',le:'upper bound',lt:'strict bound',iff:'equivalence',of:'of',
    add:'addition',mul:'multiplication',div:'division',sub:'subtraction',inv:'inversion',subsingleton:'uniqueness',
    fst:'first projection',snd:'second projection',map:'map',comp:'composition',id:'identity',neg:'negation',
    hom:'homomorphism',obj:'object',iso:'isomorphism',symm:'symmetry',trans:'transitivity',refl:'reflexivity',
    sup:'supremum',inf:'infimum',iSup:'indexed supremum',iInf:'indexed infimum',aux:'auxiliary result',
    inj:'injectivity',surj:'surjectivity',injOn:'injectivity on a subset',tendsto:'convergence',congr:'congruence',
    abs:'absolute value',card:'cardinality',prod:'product',finrank:'dimension',linindep:'linear independence',
    eval:'evaluation',smul:'scalar multiplication',det:'determinant',ord:'order',pow:'power',
    nonneg:'nonnegativity',nonpos:'nonpositivity',pos:'positivity',coe:'coercion',ext:'extensionality',
    mem:'membership',notMem:'nonmembership',nonempty:'existence',existsUnique:'unique existence',
    dist:'distance',op:'opposite',unop:'opposite',res:'restriction',eqOn:'equality on a subset',
    GLn:'GLₙ',GL:'GL',SL:'SL',PGL:'PGL',Galois:'Galois',Hecke:'Hecke',Frob:'Frobenius',
    Zp:'ℤₚ',Qp:'ℚₚ',Nat:'natural numbers',Int:'integers',Real:'real numbers',Complex:'complex numbers'
  }));
  function words(s){
    return s.replace(/^_root_\./,'').replace(/[«»]/g,'').replace(/([a-z])([A-Z])/g,'$1 $2')
      .replace(/([A-Z])([A-Z][a-z])/g,'$1 $2').replaceAll('_',' ').replace(/\s+/g,' ').trim();
  }
  const mathematicalWords=new Map(Object.entries({
    add:'sum',mul:'product',sub:'difference',div:'quotient',prod:'product',sum:'sum',
    smul:'scalar multiple',inv:'inverse',pow:'power',rpow:'real power',zpow:'integer power',
    tr:'trace',ker:'kernel',coker:'cokernel',deg:'degree',rk:'rank',det:'determinant',
    coeff:'coefficient',eval:'evaluation',aeval:'algebra evaluation',abs:'absolute value',
    sup:'supremum',inf:'infimum',iSup:'indexed supremum',iInf:'indexed infimum',
    poly:'polynomial',lagrangeBasisPoly:'Lagrange basis polynomial',sum_eval:'sum of evaluations',
    eval_lagrangeBasisPoly:'evaluation of a Lagrange basis polynomial',coeff_eq_sum_eval:'a coefficient as a sum of evaluations',
    le_of_mul_le_add:'an upper bound from a family of product inequalities',
    comp:'composition',id:'identity',hom:'homomorphism',iso:'isomorphism',equiv:'equivalence',
    dist:'distance',diam:'diameter',finrank:'dimension',card:'cardinality',ncard:'cardinality',
    linearIndependent:'linear independence',nonempty:'nonemptiness',subsingleton:'uniqueness',
    continuous:'continuity',measurable:'measurability',integrable:'integrability',
    differentiable:'differentiability',summable:'summability',tendsto:'convergence',
    isClosed:'closedness',isOpen:'openness',isCompact:'compactness',isUnit:'unit condition',
    injective:'injectivity',surjective:'surjectivity',bijective:'bijectivity',mono:'monotonicity',
    eq_zero:'vanishing',ne_zero:'nonvanishing',eq_one:'equality to one',ne_one:'inequality with one',
    lt_one:'strict bound by one',le_one:'bound by one',lt_zero:'negativity',le_zero:'nonpositivity',
    eq:'equality',ne:'inequality',le:'upper bound',lt:'strict bound',ge:'lower bound',gt:'strict lower bound',
    pos:'positivity',nonneg:'nonnegativity',nonpos:'nonpositivity',mem:'membership',notMem:'nonmembership',
    natDegree:'polynomial degree',natCast:'natural number cast',intCast:'integer cast',
    GLn:'GLₙ',SLn:'SLₙ',Zp:'ℤₚ',Qp:'ℚₚ',Frob:'Frobenius',Fintype:'finite type',
    lim:'limit',coe:'coercion',im:'image',dim:'dimension',
    gens:'generators',rep:'representation',reps:'representations',proj:'projection',eq_iff:'an equality criterion',
    statesAdmitSmallMoves_sum:'small moves for a pair of states',statesAdmitSmallMoves_const:'small moves for constant states',
    norm_le_of_pow:'a norm bound from a power estimate',exists_limit:'existence of a limit',exists_lift:'existence of a lift',
    exists_level:'existence of a level',exists_form:'existence of a form',exists_inverse:'existence of an inverse',
    exists_generator:'existence of a generator',exists_basis:'existence of a basis',exists_homotopy:'existence of a homotopy',
    exists_chart:'existence of a chart',exists_place:'existence of a place',exists_section:'existence of a section',
    exists_model:'existence of a model',exists_rep:'existence of a representation',exists_hom:'existence of a homomorphism',
    exists_frame:'existence of a frame',exists_sum:'existence of a sum',exists_pair:'existence of a pair',
    map_mul:'preservation of multiplication',map_add:'preservation of addition',map_sub:'preservation of subtraction',
    map_zero:'preservation of zero',map_one:'preservation of one',map_pow:'preservation of powers',
    map_inv:'preservation of inverses',map_smul:'compatibility with scalar multiplication',map_comp:'compatibility with composition',
    map_id:'preservation of the identity',map_sum:'preservation of sums',map_prod:'preservation of products',
    sum_pow:'sum of powers',mul_pow:'power of a product',pow_mul:'power of a power',mem_iff:'a membership criterion',
    dist_eq_zero_iff:'a criterion for zero distance',act_one:'action of the identity',of_le:'consequence of an upper bound',
    of_equiv:'transport through an equivalence',of_eq_zero:'consequence of vanishing',sum_le:'an upper bound for the sum',
    contDiffAt:'smoothness at a point',contDiffOn:'smoothness on a set',contDiff:'smoothness',
    ofFinite:'finiteness',ae:'almost everywhere',atTop:'at the upper limit',atBot:'at the lower limit',
    inl:'left inclusion',inr:'right inclusion',fst:'first projection',snd:'second projection',
    eqOn:'equality on a subset',zero:'zero',one:'one',top:'top',bot:'bottom'
  }));
  const relationMarks=new Map(Object.entries({eq:'=',ne:'≠',le:'≤',lt:'<',ge:'≥',gt:'>',mem:'∈',notMem:'∉',subset:'⊆',dvd:'∣',iff:'⇔'}));
  const endings=new Map(Object.entries({
    pos:'positivity of',nonneg:'nonnegativity of',nonpos:'nonpositivity of',eq:'an identity for',
    ne:'an inequality for',le:'an upper bound for',lt:'a strict upper bound for',ge:'a lower bound for',gt:'a strict lower bound for',
    inj:'injectivity of',injective:'injectivity of',surj:'surjectivity of',surjective:'surjectivity of',
    bijective:'bijectivity of',mono:'monotonicity of',congr:'congruence for',ext:'extensionality for',
    iff:'a criterion for',comm:'commutativity of',assoc:'associativity of',continuous:'continuity of',
    mem:'membership of',notMem:'nonmembership of',spec:'the defining property of'
  }));
  const topicWords=s=>mathematicalWords.get(s)||words(s).replace(/\b([a-z])([A-Z])/g,'$1 $2')
    .replace(/(?<=\p{Ll} )\p{Lu}(?=\p{Ll})/gu,c=>c.toLowerCase())
    .replace(/\b(Galois|Frobenius|Hecke|Weil|Borel|Haar|Cartan|Artin|Tate|Cauchy|Fourier|Euler|Hilbert|Langlands|Schur|Lie|Gram|Lagrange|Hermitian|Fourier|Witt|Dirichlet|Sylow|Gauss|Lebesgue|Betti|Taylor|Newton|Hodge|Chow|Dedekind|Schwartz|Hadamard|Banach)\b/gi,upper)
    .replace(/\b(nat|int|rat) Cast\b/gi,'$1 cast');
  function resultTopic(parts,depth=0){
    const key=parts.join('_');
    if(parts.length<2||depth>3||mathematicalWords.has(key))return topicWords(key);
    const before=j=>topicWords(parts.slice(0,j).join('_')),after=j=>topicWords(parts.slice(j+1).join('_'));
    const first=parts[0],last=parts.at(-1),end=parts.length-1;
    const recur=a=>resultTopic(a,depth+1);
    // Separate the premise before looking for infix signs. In particular,
    // x_le_of_y does not compare x with an expression named "of y".
    const of=parts.indexOf('of',1);
    if(of>0&&of<end&&parts[of+1]!=='of')return recur(parts.slice(0,of))+' from '+recur(parts.slice(of+1));
    const iff=parts.indexOf('iff',1);
    if(iff>0&&iff<end)return recur(parts.slice(0,iff))+' ⇔ '+recur(parts.slice(iff+1));
    if(first==='of')return 'consequence of '+recur(parts.slice(1));
    if(first==='exists'||first==='existsUnique')
      return (first==='exists'?'existence':'unique existence')+' · '+recur(parts.slice(1));
    if(first==='eventually')return 'eventually · '+recur(parts.slice(1));
    if(last==='iff')return 'a criterion for '+recur(parts.slice(0,-1));
    if(last==='atEveryPrime')return recur(parts.slice(0,-1))+' at every prime';
    if(last==='holds'||last==='holds₂')return before(end)+(last==='holds₂'?' II':'');
    if(last==='of')return before(end)+' under additional assumptions';
    const rel=parts.findIndex((s,j)=>j>0&&j<end&&relationMarks.has(s));
    if(rel>0&&!relationMarks.has(parts[rel+1]))return before(rel)+' '+relationMarks.get(parts[rel])+' '+after(rel);
    if(last==='apply')return 'evaluation of '+before(end);
    if(endings.has(last))return endings.get(last)+' '+before(end);
    if(first==='mem'||first==='notMem')return (first==='mem'?'membership in ':'nonmembership in ')+after(0);
    if(first==='eq')return 'equality with '+after(0);
    if(first==='ne')return 'inequality with '+after(0);
    if(first==='le'||first==='lt')return (first==='le'?'a bound by ':'a strict bound by ')+after(0);
    if(first==='continuous'||first==='measurable'||first==='integrable'||first==='differentiable'||first==='injective'||first==='surjective')return topicWords(first)+' of '+after(0);
    if(first==='isClosed'||first==='isOpen'||first==='isCompact')return topicWords(first)+' of '+after(0);
    return topicWords(key).replace(/\b(add|mul|smul|inv|pow|finrank|sub|det|card|natDegree|coeff|ncard|trk|ker|tr|prod|eval|comp|dist|sup|inf|abs|hom|iso|prod|div|deg|dim|rk)\b/g,w=>mathematicalWords.get(w)||w);
  }
  function title(name,kind,line=0){
    if(!name)return (kind==='example'?'Example':'Instance')+(line?' at line '+line:'');
    const pieces=name.split('.'),key=pieces.at(-1),ns=pieces.at(-2);
    const text=glossary.get(key)||resultTopic(key.replace(/^_+|_+$/g,'').split('_').filter(Boolean));
    return upper(text||kindName(kind))+(ns&&ns!=='_root_'?' · '+topicWords(ns):'');
  }
  function references(items,link){
    const full=new Map(),partial=new Map(),prev=new Map();
    for(const e of items){
      if(!e?.name)continue;
      if(e.qualified)full.set(e.qualified,full.has(e.qualified)?null:e);
      for(const s of new Set([e.name,e.name.split('.').at(-1)])){
        if(s)partial.set(s,partial.has(s)?null:e);
      }
    }
    function find(name,here,sort=false){
      if(!name||name===here?.name||name===here?.qualified)return '';
      if(name.startsWith('_root_.'))name=name.slice(7);
      let e=full.get(name);
      if(!e&&here?.namespace){
        let parts=prev.get(here.namespace);
        if(!parts){
          parts=[];const ar=here.namespace.split('.');
          while(ar.length){parts.push(ar.join('.')+'.');ar.pop()}
          prev.set(here.namespace,parts);
        }
        for(const start of parts){e=full.get(start+name);if(e)break}
      }
      e=e||partial.get(name);
      if(!e||e===here||(e.ln||e.ordinal)>=(here?.ln||here?.ordinal))return '';
      return sort?LeanText.resultSort(e):link(e,name);
    }
    find.sort=(name,e)=>find(name,e,true)||0;
    return find;
  }
  const plural=s=>s.replace(/^(an?|the) /,'').replace(/^([a-z -]+?)( less than | at most | greater than | at least | of | on | from | over | in | with |$)/,(m,x,y)=>{
    if(/matrix$/.test(x))return x.slice(0,-2)+'ices'+y;
    if(/(?:ss|ch|sh|x)$/.test(x))return x+'es'+y;
    if(/[^aeiou]y$/.test(x))return x.slice(0,-1)+'ies'+y;
    if(/s$/.test(x))return x+y;
    return x+'s'+y;
  });
  function isProp(t,name='',types=new Map(),sort=null){
    const result=EnglishMath.classify(t,{types,sort});
    if(result)return result===1;
    const s=t.trim(),leaf=s.split(/\s+/)[0].split('.').at(-1);
    if(!s||/^(?:Type|Sort|Prop)(?:[ .{*]|$)/.test(s))return false;
    if(/^[∀∃¬]|^False$|^True$|^(?:Not|And|Or|Iff|Exists|Eq|Ne|LT\.lt|LE\.le|HEq|Pairwise|Disjoint|Nonempty|Subsingleton|Finite|Infinite|Unique|Even|Odd|Prime|Continuous(?:At|On|WithinAt)?|Integrable(?:On|AtFilter)?|StrictMono|StrictAnti|Tendsto|Monotone|Antitone|Measurable|Summable|HasSum|HasProd|Differentiable|InjOn|Irreducible|Covariant|Dense|Nontrivial|PairwiseDisjoint|BddAbove|BddBelow|LinearlyIndependent|LinearIndependent|Exact|Nodup|Injective|Surjective|Bijective|Countable)(?:\s|$)/.test(s))return true;
    if(sort&&/^[\p{L}_]/u.test(s)){
      const head=s.split(/\s/,1)[0];
      if(!types.has(head)&&!types.has(head.split('.')[0])){
        const k=sort(head);
        if(k&&walk(s,(v,i,c)=>'=∈∉≤≥≠∧∨↔→×⊕∣⊆<>'.includes(c))===-1)return k>0;
      }
    }
    if(/^(?:Is[A-Z]|Has[A-Z]|Nonempty$|Injective$|Surjective$|Bijective$|Prime$|Monotone$|Continuous$|Pairwise$|Nodup$|Disjoint$|Finite$|Antitone$|Tendsto$|NeZero$|Fact$)/.test(leaf))return true;
    if(/(?:→\s*|^|\s)Prop$/.test(types.get(s.split(/\s+/)[0])||''))return true;
    if(walk(s,(v,i,c)=>'↔≤≥≠∈∉⊆⊂∣∧∨≈≡'.includes(c)||c==='='&&v[i-1]!==':'&&v[i+1]!=='>'||'<>'.includes(c)&&/\s/.test(v[i-1])&&/\s/.test(v[i+1]))>=0)return true;
    const arrow=split(s,'→');
    if(arrow.length>1)return isProp(arrow.at(-1),name,types,sort);
    return /^(?:h(?:$|[a-zA-Z0-9₀-₉'_])|H[₀-₉0-9_]|hyp|proof|assumption)/.test(name)&&
      !/^(?:ℕ|ℝ|ℂ|ℚ|ℤ|[A-Zα-ω])(?:$|[_⁻ˣ])/.test(s)&&!/[⟶⥤↪≃≅→×]/.test(s)&&
      !/^(?:Hom|Scheme|Module|Submodule|Vector|Basis|Fin|Finset|Set|List|Matrix|Ideal|Fintype|LinearMap|Algebra|Ring|Field)\b/.test(leaf);
  }
  function environment(e,lookup,prior){
    const ctx={esc,goal:e.type||'',locals:new Set(prior?.locals),types:new Map(prior?.types)};
    for(const g of [...e.context||[],...e.groups||[]]){
      for(const n of g.names||[])if(n&&n!=='_'){ctx.locals.add(n);ctx.types.set(n,g.type)}
    }
    ctx.sort=lookup.sort?s=>lookup.sort(s,e):null;
    ctx.ref=(s,asFact=false)=>ctx.locals.has(s)?'':lookup(s,e,asFact);
    ctx.math=s=>EnglishMath.term(s,ctx);
    ctx.claim=s=>EnglishMath.claim(s,ctx);
    ctx.type=s=>EnglishMath.type(s,ctx);
    ctx.binders=s=>{
      if(Array.isArray(s))return assumptions(s,ctx);
      const raw=String(s||'').trim(), {groups,rest}=parseBinders(raw);
      if(!raw)return '';
      if(!groups.length&&rest.includes(':'))return assumptions(parseBinders('('+rest+')').groups,ctx);
      const lead=assumptions(groups,ctx);
      return [lead,rest?'Take '+ctx.math(rest):''].filter(Boolean).join('. ');
    };
    return ctx;
  }
  const sorts=/^(?:Type|Sort)(?:\s*[^→]*)?$/;
  const unary=new Map(Object.entries({
    Field:'a field',NumberField:'a number field',CommRing:'a commutative ring',Ring:'a ring',Group:'a group',
    AddGroup:'an additive group',AddCommGroup:'an abelian group',CommGroup:'a commutative group',Monoid:'a monoid',
    AddMonoid:'an additive monoid',CommMonoid:'a commutative monoid',AddCommMonoid:'a commutative additive monoid',
    Semiring:'a semiring',CommSemiring:'a commutative semiring',DivisionRing:'a division ring',NormedField:'a normed field',
    NormedCommRing:'a normed commutative ring',NormedRing:'a normed ring',TopologicalSpace:'a topological space',
    MeasurableSpace:'a measurable space',MetricSpace:'a metric space',PseudoMetricSpace:'a pseudometric space',
    NormedAddCommGroup:'a normed abelian group',SeminormedAddCommGroup:'a seminormed abelian group',
    Category:'a category',LargeCategory:'a large category',SmallCategory:'a small category',
    LinearOrder:'a linearly ordered type',PartialOrder:'a partially ordered type',Preorder:'a preordered type',
    Fintype:'a finite type with a specified enumeration',Finite:'a finite type'
  }));
  function labelNames(g,ctx){return join(g.names.filter(k=>k!=='_').map(x=>ctx.math(x)))}
  function declared(names,typ,multiple){
    if(!names)return 'Choose '+typ;
    if(!multiple)return 'Let '+names+' be '+typ;
    if(/^(?:a|an) (?:type|field|number field|ring|group|natural number|integer|real number|complex number|rational number|point|element|function|map|vector|prime|matrix|module|category|set|finite set|topological space|commutative ring|scheme)(?: |$)/.test(typ))
      return 'Let '+names+' be '+plural(typ).replace('matrixes','matrices');
    return 'Let '+names+' each be '+typ;
  }
  function assumptions(groups,ctx){
    const clauses=[],used=new Set();
    for(let j=0;j<groups.length;j++){
      if(used.has(j))continue;
      const g=groups[j],t=white(g.type),names=labelNames(g,ctx),many=g.names.filter(k=>k!=='_').length>1;
      let sentence;
      if(!t)sentence='Take '+(names||'an arbitrary argument');
      else if(g.classLike){
        const named=names?' and denote it by '+names:'';
        if(/^Fact\s+/.test(t))sentence='Assume that '+ctx.claim(t.replace(/^Fact\s+/,''))+(names?' ('+names+')':'');
        else if(isProp(t,'',ctx.types,ctx.sort)&&!/^(Classical|Fintype|Unique|Decidable)/.test(t))sentence='Assume that '+ctx.claim(t)+(names?' ('+names+')':'');
        else if(/^DecidableEq\s+/.test(t))sentence='Use decidable equality on '+ctx.math(t.slice(12))+named;
        else {
          const description=ctx.type(t);
          sentence=(/^the (?:condition|assumption) that /.test(description)?description.replace(/^the (?:condition|assumption) that /,'Assume that '):'Fix '+description)+named;
        }
      }else if(sorts.test(t)&&!t.includes('(')&&g.names.length===1){
        const x=g.names[0],adj=[];
        for(let k=j+1;k<groups.length;k++){
          const v=groups[k];
          if(!v.classLike||v.names.length)continue;
          const [head,arg,...tail]=white(v.type).replace(/\.\{[^{}]+\}/g,'').split(' ');
          if(arg===x&&!tail.length&&unary.has(head))adj.push([k,head]);
        }
        let chosen=adj[0];
        if(chosen?.[1]==='Field'&&adj.some(([k,c])=>c==='NumberField')){
          used.add(chosen[0]);chosen=adj.find(([k,c])=>c==='NumberField');
        }
        if(chosen)used.add(chosen[0]);
        sentence=declared(names,chosen?unary.get(chosen[1]):ctx.type(t),false);
      }else if(isProp(t,g.names[0],ctx.types,ctx.sort)){
        sentence='Assume that '+ctx.claim(t)+(names?' ('+names+')':'');
      }else sentence=declared(names,ctx.type(t),many);
      if(g.defaultValue&&!/^by\b/.test(g.defaultValue))sentence+=', with default value '+ctx.math(g.defaultValue);
      clauses.push(sentence);
    }
    return clauses.join('. ');
  }
  const stopWords=/\b(?:sorry|admit)\b/;
  const commonProof=/^(?:by\b|rfl\b|(?:have|haveI|calc|obtain|suffices)\b|Subtype\.ext\b|(?:False|True|And|Eq|Or|Iff)\.|(?:le|lt|ne|eq|not|iff|is)_\w+|(?:Subsingleton|propext|funext|congrArg)\b)/;
  const containsProof=s=>/\bby\b/.test(s)&&!/^by\b/.test(s.trim());
  // A tuple can contain proofs of membership, bounds or well-definedness.
  // Give each proof a local symbol and state its argument below the definition.
  function extract(s,obligations,offset=0,enclosing=''){
    if(!/\bby\b/.test(s)||offset>60)return s;
    let pos=0,out='';
    for(let i=0;i<s.length;i++){
      if('([{⟨⦃⟪⟦«'.includes(s[i])){
        const j=matchPair(s,i);if(j<0)continue;
        const sub=s.slice(i+1,j);
        if(s[i]!=='«'&&/\bby\b/.test(sub)){
          out+=s.slice(pos,i+1)+extract(sub,obligations,offset+1,s[i])+s[j];pos=j+1;
        }
        i=j;continue;
      }
      if(s[i]==='"'){
        i++;while(i<s.length&&s[i]!=='"'){if(s[i]==='\\')i++;i++}
        continue;
      }
      if(s[i]!=='b'||!LeanText.word(s,i,'by'))continue;
      const tail=s.slice(i);
      const first=tail.match(/^by[ \t]*(?:\r?\n)?([ \t]*)[^\n]*/);
      const indent=first?.[1]?.length||0;
      let clause=0;
      const cut=walk(tail,(v,n,c)=>{
        if(c===','&&'⟨⟪⟦[({'.includes(enclosing)&&enclosing){
          // Commas in the quantified type of a local lemma, a sum or a
          // pattern match are internal to its proof, not tuple separators.
          const prefix=v.slice(clause,n);
          clause=n+1;
          if(/\b(?:fin_cases|subst_vars|generalize|cases|induction|match)\b[^,;\n]*$/.test(prefix))return false;
          if(/[∀∃∑∏∫⨆⨅⋃⋂⨁⨂⨄⨃][^,;]*$/u.test(prefix)||
             /\b(?:match|fun|obtain|rcases|rintro|cases|induction)\b[^:\n]*$/.test(prefix)&&
             !/(?:=>|↦|\b(?:with|using)\b)/.test(prefix.split('\n').at(-1)))return false;
          if(enclosing==='('&&indent&&/\b(?:have|show|simp|obtain|suffices)\b/.test(prefix)&&
             /(?:^|\n)\s*(?:have|show|obtain|let|suffices)\b/.test(prefix))return false;
          return true;
        }
        if(c!=='\n'||n<=(first?.[0].length||1)-1)return false;
        const next=v.slice(n+1).match(/^([ \t]*)(\S[^\n]*)/);
        if(!next||next[1].length>=indent)return false;
        return /^(?:else\b|[\p{L}_][\p{L}\p{M}\p{N}_'.]*\s+(?:[\p{L}_]\S*\s+)*:=|let\s|have\s)/u.test(next[2]);
      });
      const end=cut<0?s.length:i+cut;
      const key='π'+String(obligations.length+1).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
      obligations.push([key,s.slice(i,end).trim()]);
      out+=s.slice(pos,i)+key;
      pos=end;i=end-1;
    }
    return out+s.slice(pos);
  }
  function eqns(value){
    let start=0,outer=null;const list=[];
    walk(value,(s,i,c)=>{
      if(c!=='|'||!/\s/.test(s[i+1])||i&&s[i-1]&&!/\s/.test(s[i-1]))return;
      const lead=s.slice(s.lastIndexOf('\n',i)+1,i);
      // The first pattern can be left-trimmed by the declaration parser.
      // Align subsequent branches by the least indentation among line starts.
      if(!lead.trim()&&i>0){
        if(outer===null)outer=Math.min(...[...s.matchAll(/\n([ \t]*)\|[ \t]+[^\n|]*?=>/g)].map(v=>v[1].length));
        if(lead.length>outer)return;
      }
      const next=s.slice(i+1,i+520).match(/^[^|\n]*?=>/);
      if(!next||/\b(?:fun|match|with|let)\b/.test(next[0]))return;
      if(i>start)list.push(s.slice(start,i).trim());
      start=i+1;
    });
    list.push(value.slice(start).trim());
    return list.filter(Boolean).map(s=>{
      const a=walk(s,(t,i,c)=>c==='='&&t[i+1]==='>');
      return a<0?['',s]:[s.slice(0,a).trim(),s.slice(a+2).trim()];
    });
  }
  function render(e,lookup=()=>'',opts={}){
    const ctx=environment(e,lookup),blocks=[],args=[],obligations=[];
    const isExample=e.kind==='example',isFact=fact(e.kind)||isExample&&isProp(e.type,'',ctx.types,ctx.sort), isAlias=e.kind==='alias';
    const phrase=v=>extract(v||'',obligations);
    const math=(s,c=ctx)=>c.math(phrase(s));
    const claim=(s,c=ctx)=>c.claim(phrase(s));
    const type=(s,c=ctx)=>c.type(phrase(s));
    const explicit=[...e.context,...e.groups].filter(g=>!g.implicit&&g.names.length).flatMap(g=>g.names).filter(k=>k!=='_');
    const symbol=e.rawName||e.name;
    const subject=symbol?esc(symbol.split('.').at(-1)):'the instance';
    const lhs=subject+(explicit.length?'('+explicit.map(s=>ctx.math(s)).join(', ')+')':'');
    const put=s=>{if(s)blocks.push('<p>'+s+'</p>')};
    const show=s=>{if(s)blocks.push('<div class="formula">'+s+'</div>')};
    const verify=(label,v,c=ctx)=>{
      if(!v)return '';
      const lead=label?'<p><strong>'+label+'.</strong></p>':'';
      if(stopWords.test(v))return lead+'<p>This step is left as a placeholder in the source.</p>';
      return lead+EnglishProof.render(v,c);
    };
    function details(groups,c=ctx){
      return assumptions(groups.map(g=>({...g,type:phrase(g.type),defaultValue:/^by\b/.test(g.defaultValue)?'':phrase(g.defaultValue)})),c);
    }
    if(e.guard)put('This declaration is used when '+math(e.guard)+' is unavailable.');
    const pref=details([...e.context,...e.groups]);
    if(pref)put(pref+'.');
    const hasHole=stopWords.test(e.value);
    const recursive=/\n[ \t]*(?:termination_by\??|decreasing_by)(?=\s|$)/.test(e.value);
    const ptype=e.type.trim()==='Prop';
    let proofTitle=isFact?'Proof':e.kind==='instance'?'Construction':'Construction and verification';
    if(isAlias){
      const av=e.aliasSource.trim();
      if(symbol.startsWith('⟨')){
        const a=split(symbol.slice(1,-1),',');
        put('For the equivalence '+math(av)+', '+a.map((v,j)=>v==='_'?'':('write '+esc(v)+' for the '+(j===0?'forward':'reverse')+' implication')).filter(Boolean).join(' and ')+'.');
      }else put('The name '+subject+' refers to '+math(av)+'. It preserves the original statement and its argument.');
    }else if(e.isRecord||e.isInductive){
      const noun=e.kind==='class'?'class':e.kind==='class inductive'?'inductively defined class':e.kind;
      if(e.isInductive)put((ptype?'The proposition ':'The inductive family ')+lhs+' is generated by '+(e.fields.length?'the following rules.':'no constructors.'));
      else if(ptype)put('The condition '+lhs+' holds when '+(e.parents?'the requirements of '+math(e.parents)+' hold'+(e.fields.length?' and ':''):'')+(e.fields.length?'the following conditions are satisfied.':e.parents?'.':'there are no further conditions.'));
      else put('A '+noun+' of type '+lhs+(e.parents?' extends '+math(e.parents)+' and':'')+(e.fields.length?' consists of the following data and conditions.':' has no additional fields.'));
      const rows=[];
      for(const field of e.fields){
        const fctx=environment({...e,context:[],groups:field.groups,type:field.type},lookup,ctx);
        const name=field.name?esc(field.name):'Instance';
        const head='<strong>'+name+'.</strong> ';
        const pre=details(field.groups,fctx);
        const hypothesis=!e.isInductive&&ptype||isProp(field.type,field.name,ctx.types,ctx.sort);
        let text='';
        if(e.isInductive){
          if(field.type)text=(ptype?'This rule yields ':'The constructor has type ')+math(field.type,fctx)+'.';
          else text='This gives '+(ptype?'a proof of ':'an element of ')+subject+'.';
        }else if(field.type){
          text=hypothesis?'Require that '+claim(field.type,fctx)+'.':(field.wasClass?'Equip the data with ':'Specify ')+type(field.type,fctx)+'.';
          if(field.name.includes(' ')&&!hypothesis)text='For each of these fields, specify '+type(field.type,fctx)+'.';
        }
        if(field.value){
          if(hypothesis||commonProof.test(field.value))args.push(verify('Default for '+name,field.value,fctx));
          else text+=' The default is '+math(field.value,fctx)+'.';
        }
        if(!text)text='Include '+math(field.raw,fctx)+'.';
        rows.push('<li>'+head+(pre?pre+'. ':'')+text+'</li>');
        for(const n of field.name.split(/\s+/)){ctx.locals.add(n);ctx.types.set(n,field.type)}
      }
      if(rows.length)blocks.push('<ol class="fields">'+rows.join('')+'</ol>');
      if(e.deriving)put('The declaration also derives '+math(e.deriving)+'.');
    }else{
      if(isExample&&!isFact){
        put(e.type?'We exhibit '+type(e.type)+'.':'We make the following construction.');
      }else if(isFact||e.kind==='axiom'){
        const start=e.kind==='axiom'?'Take as an axiom that ':pref?'Then ':'';
        const text=claim(e.type);
        put(start+(start?text:upper(text))+'.');
      }else if(e.kind==='instance'){
        put('We construct '+type(e.type)+(symbol?' and denote it by '+subject:'')+'.');
      }else if(e.kind==='opaque'&&!e.value){
        put('The symbol '+lhs+' denotes '+type(e.type)+'. Its implementation is opaque.');
      }else if(ptype&&!e.block&&!recursive&&e.sep!=='equations'&&!/^by\b/.test(e.value)&&!hasHole){
        put('By definition, '+lhs+' holds if and only if '+claim(e.value)+'.');
      }else if(e.type){
        if(e.kind==='abbrev')put('Use '+lhs+' as an abbreviation of type '+math(e.type)+'.');
        else if(ptype)put('Define the condition '+lhs+'.');
        else if(isProp(e.type,'',ctx.types,ctx.sort)&&!/^∀/.test(e.type))put('The term '+lhs+' witnesses the assertion that '+claim(e.type)+'.');
        else put('Let '+lhs+' denote '+type(e.type)+'.');
      }else if(!e.value)put('The symbol '+lhs+' is declared without a value.');
      else put((e.kind==='abbrev'?'We abbreviate the following expression by ':'We define ')+lhs+(e.kind==='abbrev'?'.':' as follows.'));
      if(hasHole&&!e.block){
        proofTitle=isFact?'Proof status':'Construction status';
        args.push('<p>'+(opts.spec?'This specification leaves '+(isFact?'the proof':'the construction')+' as a placeholder.':'The source leaves part of this argument as a placeholder.')+'</p>');
      }else if(e.block){
        const rows=[];
        for(const f of e.fields){
          const c=environment({...e,context:[],groups:f.groups,type:f.type},lookup,ctx);
          const label=esc(f.name||'component');
          const pre=details(f.groups,c);
          const val=f.value||f.type;
          const intro='<strong>'+label+'.</strong> '+(pre?pre+'. ':'');
          if(f.pun)rows.push('<li>'+intro+'Use the given value of '+math(f.name,c)+'.</li>');
          else if(!val)rows.push('<li>'+intro+'Use '+math(f.raw,c)+'.</li>');
          else if(isFact||commonProof.test(val)||/\bcalc\s/.test(val)||isProp(f.type,f.name,c.types,c.sort)){
            rows.push('<li>'+intro+(f.type?'We need '+claim(f.type,c)+'. ':'')+verify('',val,c)+'</li>');
          }else if(/^\{/.test(val)&&val.includes(':=')&&matchPair(val)===val.length-1){
            rows.push('<li>'+intro+verify('',val,c)+'</li>');
          }else if(f.sep==='where'){
            const sub=LeanText.splitBlock(f.raw.slice(f.raw.indexOf('where')+5));
            const inner=sub.map(s=>{
              const part=fieldParts(s),v=part.value;
              return '<li>'+esc(part.name)+'. '+(v&&commonProof.test(v)?verify('',v,c):'Take '+math(v||part.type||part.raw,c)+'.')+'</li>';
            });
            rows.push('<li>'+intro+'Use the following components.<ul>'+inner.join('')+'</ul></li>');
          }else rows.push('<li>'+intro+'Take '+math(val,c)+'.</li>');
        }
        if(!rows.length)args.push('<p>The required components are supplied by inherited structures or default fields. No further data are specified here.</p>');
        if(rows.length)args.push('<p>'+(isFact?'We establish the required components separately.':'Specify each component as follows.')+'</p><ol>'+rows.join('')+'</ol>');
      }else if(recursive||e.sep==='equations'&&isFact){
        args.push(verify('',e.value));
      }else if(e.sep==='equations'){
        const rows=eqns(e.value).map(([pat,v])=>{
          const intro=pat?'For the pattern '+math(pat)+', ':'';
          return '<li>'+(isFact||commonProof.test(v)?(pat?'In the case '+math(pat)+', proceed as follows. ':'')+verify('',v):intro+(pat?'take ':'Take ')+math(v)+'.')+'</li>';
        });
        const clause='<p>We distinguish the following cases.</p><ol>'+rows.join('')+'</ol>';
        (isFact?args:blocks).push(clause);
      }else if(isFact||isExample){
        args.push(verify('',e.value));
      }else if(e.value&&(/^by\b/.test(e.value)||e.kind==='instance'&&commonProof.test(e.value))){
        args.push(verify('',e.value));
      }else if(e.value&&!ptype){
        const v=e.value.replace(/^\s*open\s+(?:scoped\s+)?Classical\s+in\s+/,'');
        if(/^⟨/.test(v)&&matchPair(v)===v.length-1||/^\{/.test(v)&&v.includes(':=')&&matchPair(v)===v.length-1||/^(?:letI?|haveI?|match|show|calc)\b/.test(v)&&/\b(?:by|haveI?)\b/.test(v))args.push(verify('',v));
        else if(e.kind==='instance')args.push('<p>Use '+math(v)+' for this structure.</p>');
        else if(/^fun\b/.test(v))put('Its action is given by '+math(v)+'.');
        else show(lhs+' = '+math(v)+'.');
      }
    }
    for(const h of e.helpers){
      for(const row of LeanText.splitBlock(h)){
        const f=fieldParts(row),c=environment({...e,context:[],groups:f.groups,type:f.type},lookup,ctx);
        const pre=details(f.groups,c);
        const desc=(pre?pre+'. ':'')+(f.type?(isProp(f.type,f.name,c.types,c.sort)?'We use that '+claim(f.type,c)+'.':'We need '+type(f.type,c)+'.'):'');
        const label='Auxiliary construction '+esc(f.name);
        args.push('<p><strong>'+label+'.</strong> '+desc+'</p>'+(commonProof.test(f.value)?verify('',f.value,c):'<p>Use '+math(f.value||f.raw,c)+'.</p>'));
      }
    }
    for(const g of e.groups){
      if(/^by\b/.test(g.defaultValue))args.push(verify('Default for '+labelNames(g,ctx),g.defaultValue,{...ctx,goal:g.type}));
    }
    if(obligations.length){
      for(const [key,v] of obligations)args.push(verify('Justification of '+key,v,{...ctx,goal:''}));
    }
    return {body:blocks.join(''),proof:args.join(''),proofTitle,kind:kindName(e.kind),title:title(e.name,e.kind,e.ln)};
  }
  return {render,references,title,kindName,environment,assumptions,isProp,extract,eqns};
})();
