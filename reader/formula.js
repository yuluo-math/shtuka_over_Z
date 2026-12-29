/* Mathematical notation and sentence fragments for the pinned GL_n text.
 * Static, dependency-free reader. Only the supplied escape and reference
 * callbacks may produce markup. The input is never evaluated.
 */
const EnglishMath = (() => {
  'use strict';
  const pairs = new Map(Object.entries({
    '(':')','[':']','{':'}','⦃':'⦄','⟨':'⟩','⟪':'⟫','⟦':'⟧','⟮':'⟯','⌈':'⌉','⌊':'⌋',
    '⦋':'⦌','⁅':'⁆','⸨':'⸩','⟬':'⟭','⟅':'⟆','⦇':'⦈'
  }));
  const closes = new Set(pairs.values());
  const set = s => new Set(s.split(' '));
  const comparisons = set('= ≠ ≤ < ≥ > ∈ ∉ ⊂ ⊆ ⊃ ⊇ ⊄ ⊈ ∣ ∤ ≡ ≈ ≍ ≺ ≼ ⋖ ≤ᵐ =ᵐ ≠ᵐ =ᶠ ≤ᶠ =ᵇ =ᵒ =ᴼ =Θ ≪ ≫');
  const boolOps = set('↔ → ↦ ⇒ ∧ ∨ ⟺ ⟹');
  const quantified = set('∀ ∃ ∃! ∀ᶠ ∃ᶠ ∀ᵐ ∃ᵐ ∀ᵉ ∃ᵉ ∀ᶜ ∃ᵇ');
  const largeOps = set('∑ ∏ ∑ᶠ ∏ᶠ ∑ᶜ ∑ᵈ ∑ᵢ ∫ ∫⁻ ∮ ∫ᵒ ∫ᶜ ∬ ∭ ⋃ ⋂ ⨆ ⨅ ⨂ ⨁ ⋁ ⋀ ∐ ∏ᶜ ∀ᶠ ∃ᶠ');
  const lambdas = set('fun λ');
  const typeArrows = set('→ ⟶ →₀ →ₗ →ₛₗ →ₐ →L →Lₗ →ₗᵢ →ₗᵤ →SL →+ →+* →* →*₀ →+₀ →ₙ+* →ₙ* →ₙₐ →ᵢ →ᵢₗ →ᵇ →ᵤ →ₘ →ᵐ ↪ ↪ₗ ↪ₐ ↪+* ↪* ↪ₒ ↪ᵢ ↪ₜ ↪ᵤ ≃ ≃ₐ ≃+* ≃ₗ ≃ₛₗ ≃ₗᵢ ≃L ≃* ≃+ ≃ₜ ≃ₜ* ≃ₒ ≃ᵢ ≃ᵤ ≅ ≌ ⥤ ⥤ₗ ⟹ ⇾');
  const coeffOps = set('⊗ ⊕ ⨂ ⨁ ⧸ ⊛ ⟶ →ₗ →L →ₐ →ₛₗ →ₗᵢ →SL ↪ₗ ↪ₐ ≃ₐ ≃ₗ ≃ₛₗ ≃ₗᵢ ≃L =ᶠ ≤ᶠ =ᵐ ≤ᵐ ≠ᵐ =ᵒ =ᴼ =Θ ≪ ≫ ⤳ ∫');
  const prefixOps = set('↑ ↑↑ ⇑ ↥ ⇓ ↧ @ - − + ¬ √ ∂ ∇ ∆ # ! ‼ ∁ ~ 𝟙 𝟘');
  const postfixOps = set('⁻¹ ᵀ ᴴ ᶜ ᵒᵖ ˣ ᵐᵒᵖ ᵃᵒᵖ ᵒᵈ ′ ᶠ ᵖ ᵐ ₑ ₊ ₋ ᵁ ⁺ ⁻');
  const infixes = set('↔ → ∧ ∨ ⇒ ↦ ⟺ ⟹ ⊆ ⊂ ⊇ ⊃ = ≠ ≤ ≥ < > ∈ ∉ ∣ ∤ ∪ ∩ ∖ \\ ⊓ ⊔ ⊑ ⊐ ⊕ + - − ∔ ⋆ * / • •ₗ ⬝ *ᵥ ᵥ* ⊗ ⊠ ⊞ × ∧ᵢ ‰ % ^ ^^ ** ∙ ∘ ∘ₗ ∘ₐ ≫ ≪ ⋙ ⋊ ⋉ ⊚ ⊣ ⊛ ◎ ⧸ ⁄ ≈ ≍ ≡ ∼ ⊥ ≺ ≼ ⋖ ⊳ ⊳ₗ ◁ ▷ ▸ ₛ ⊲ ▷ ▷ₗ ∘ᵣ +ᵥ -ᵥ +ᵐ ⊞ₗ ×ˢ ×ᵐ ×ₗ ⁻¹\' \'\' ᶜᵐ : := , ; | .. … …< ... ↝ ⟷ ^ᵐ ∝ ↓ ↑ₗ =ᶠ ≤ᶠ =ᵐ ≤ᵐ ≠ᵐ =ᵒ =ᴼ =Θ');
  const multi = [...new Set([...comparisons,...boolOps,...quantified,...largeOps,...typeArrows,...prefixOps,...postfixOps,...infixes,'=>','<-','->','<->','!=','>=','<=','∑ᶠ','∏ᶠ','ᵐᵒᵖ','‖₊','!!','//','ℝ≥0∞','ℝ≥0','ℕ∞','ℝ∞','ℤᵐ⁰','...','∑ᵢ','.+','⁻¹\'','↑↑↑','∞₊','¬¬'])].filter(x=>x.length>1 && !/^[A-Za-z]/.test(x) && x!=='‖₊').sort((a,b)=>b.length-a.length);
  const multByFirst = new Map();
  for(const m of multi) {
    const ch=m[0];
    if(!multByFirst.has(ch)) multByFirst.set(ch,[]);
    multByFirst.get(ch).push(m);
  }
  const repl = new Map(Object.entries({'->':'→','=>':'↦','<->':'↔','!=':'≠','>=':'≥','<=':'≤','\\':'∖','*':'·','-':'−',':':'∶','...':'…',':=':'≔','<-':'←'}));
  const amp = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
  const escape = s => String(s).replace(/[&<>"']/g, c=>amp[c]);
  const join = (a,and='and') => a.length<2 ? (a[0]||'') : a.length===2 ? a[0]+' '+and+' '+a[1] : a.slice(0,-1).join(', ')+', '+and+' '+a[a.length-1];
  const sub = x => '<sub>'+x+'</sub>';
  const sup = x => '<sup>'+x+'</sup>';
  const italic = x => '<i>'+x+'</i>';
  const normEsc = c => repl.get(c)||c;
  const maxDepth = 54;
  const bigType = set('Type Sort Prop Type* Sort*');
  const wordHead = /[\p{L}\p{Nl}_]/u;
  const nameRe = /(?:[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{M}\p{No}\p{Nd}_'′″!?]*|«[^»\n]*»)(?:\.(?:[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{M}\p{No}\p{Nd}_'′″!?]*|\d+|«[^»\n]*»))*/uy;
  const numRe = /(?:0[xX][0-9a-fA-F]+|\d+(?:_\d+)*(?:\.\d+)?(?:[eE][+-]?\d+)?)/y;
  const superRe = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]+/uy;
  const subRe = /[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎]+/uy;
  const white = /\s/u;
  const digit = /[0-9]/;
  const fixDigits = (s,upper=false) => s.replace(upper ? /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]/g : /[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎]/g,c=>'0123456789+−=()'[(upper?'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾':'₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎').indexOf(c)]);
  function lex(src) {
    const base=[], levels=[{kids:base,end:''}];
    let i=0, previous=0, deep=false;
    while(i<src.length) {
      const start=i,c=String.fromCodePoint(src.codePointAt(i));
      if(white.test(c)) { i+=c.length; continue; }
      const layer=levels[levels.length-1], cur=layer.kids, prev=cur[cur.length-1];
      const gap=i>previous;
      let kind='op',v='',match;
      if(c==='"') {
        i++;
        while(i<src.length) { const q=src[i++]; if(q==='\\'&&i<src.length)i++; else if(q==='"')break; }
        kind='string';v=src.slice(start,i);
      } else if(src.startsWith('/-',i)) {
        let n=1;i+=2;
        while(n>0 && i<src.length) {
          if(src.startsWith('/-',i)){n++;i+=2;}
          else if(src.startsWith('-/',i)){n--;i+=2;}
          else i++;
        }
        continue;
      } else if(src.startsWith('--',i)) {
        const k=src.indexOf('\n',i); i=k<0?src.length:k+1; continue;
      } else {
        const choices=multByFirst.get(c);
        if(choices) for(const candidate of choices) if(src.startsWith(candidate,i)) {v=candidate;break;}
        if(v&&['ℝ≥0∞','ℝ≥0','ℕ∞','ℝ∞','ℤᵐ⁰'].includes(v))kind='word';
        if(!v && ((nameRe.lastIndex=i,wordHead.test(c)) || c==='«') && (match=nameRe.exec(src))) {
          kind='word';v=match[0];
          if((v==='Type'||v==='Sort')&&src[i+v.length]==='*')v+='*';
        }
        if(!v && digit.test(c)) { numRe.lastIndex=i;match=numRe.exec(src);if(match){v=match[0];kind='number';} }
        if(!v && /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]/.test(c)) {superRe.lastIndex=i;v=superRe.exec(src)[0];kind='super';}
        if(!v && /[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎]/.test(c)) {subRe.lastIndex=i;v=subRe.exec(src)[0];kind='sub';}
        if(!v) v=c;
        i+=v.length;
      }
      previous=i;
      if(v==='=>'||v==='->'||v==='<->'||v==='!='||v==='>='||v==='<=')v=normEsc(v);
      const delimiter = v==='‖'||v==='|'||v==='∥';
      if(v===layer.end && (closes.has(v)||delimiter)) {
        layer.node.end=i;layer.node.close=v;
        levels.pop();continue;
      }
      let isAbs = (v==='|'||v==='∥')&&(!prev||prev.v===','||prev.v==='↦'||prev.v==='then'||prev.v==='else'||(prev.kind==='op'&&infixes.has(prev.v)));
      if(v==='|'&&layer.node?.v==='{'&&prev&&!layer.hasBar){isAbs=false;layer.hasBar=true;}
      if(pairs.has(v)||v==='‖'||isAbs) {
        const node={v,kind:'group',kids:[],gap,start,end:i,close:''};
        cur.push(node);
        levels.push({kids:node.kids,end:pairs.get(v)||v,node});
        if(levels.length>maxDepth)deep=true;
      } else cur.push({v,kind,gap,start,end:i});
    }
    return {nodes:base,deep};
  }
  function at(xs, v, from=0) {
    for(let i=from;i<xs.length;i++)if(xs[i].kind!=='group'&&xs[i].v===v)return i;
    return -1;
  }
  function pieces(xs, v) {
    const out=[];let first=0;
    for(let i=0;i<xs.length;i++)if(xs[i].kind!=='group'&&xs[i].v===v){out.push(xs.slice(first,i));first=i+1;}
    out.push(xs.slice(first));return out;
  }
  const head = a => a[0]?.v||'';
  const lastName = s => s.slice(s.lastIndexOf('.')+1);
  const unwrap = xs => {while(xs.length===1&&xs[0].kind==='group'&&xs[0].v==='('&&xs[0].close)xs=xs[0].kids;return xs;};
  const isBinding = v => quantified.has(v)||lambdas.has(v)||v==='let'||v==='letI'||v==='have'||v==='if'||v==='match'||v==='by';
  const isOp = t => t&&t.kind!=='group'&&(infixes.has(t.v)||typeArrows.has(t.v)||comparisons.has(t.v));
  const isPrefix = (xs,i) => i===0||isOp(xs[i-1])||prefixOps.has(xs[i-1].v);
  const count = (s,unit) => s===1 ? unit : unit+'s';
  const basicTypes = new Map(Object.entries({
    'Type':'a type','Type*':'a type','Sort':'a sort','Sort*':'a sort','Prop':'a proposition',
    'ℕ':'a natural number',Nat:'a natural number','ℤ':'an integer',Int:'an integer','ℚ':'a rational number',Rat:'a rational number',
    'ℝ':'a real number',Real:'a real number','ℂ':'a complex number',Complex:'a complex number','ℝ≥0':'a nonnegative real number',
    NNReal:'a nonnegative real number','ℝ≥0∞':'an extended nonnegative real number',ENNReal:'an extended nonnegative real number',
    'ℝ∞':'an extended real number',EReal:'an extended real number','ℕ∞':'an extended natural number',ENat:'an extended natural number',
    'ℤᵐ⁰':'an element of the multiplicative integers with zero',Unit:'the unique point of the singleton type',PUnit:'the unique point of the singleton type',
    Empty:'an element of the empty type',PEmpty:'an element of the empty type',Bool:'a Boolean value',String:'a string',
    Scheme:'a scheme',CommRingCat:'a commutative ring',TopCat:'a topological space',GrpCat:'a group',AddCommGrpCat:'an abelian group',
    'CategoryTheory.Cat':'a category', 'AlgebraicGeometry.Scheme':'a scheme', 'ZMod':'a ring of integers modulo a natural number'
  }));
  const typeSymbols = new Map(Object.entries({
    Nat:'ℕ',Int:'ℤ',Rat:'ℚ',Real:'ℝ',Complex:'ℂ',NNReal:'ℝ≥0',ENNReal:'ℝ≥0∞',ENat:'ℕ∞',EReal:'ℝ∞',
    'Real.pi':'π','Complex.I':'ⅈ','Real.exp':'exp','Real.log':'log','Real.sqrt':'√','Complex.exp':'exp','Complex.log':'log',
    'Nat.succ':'succ','Nat.gcd':'gcd','Nat.lcm':'lcm','Int.gcd':'gcd','Int.lcm':'lcm',
    'Set.univ':'𝕌','Finset.univ':'𝕌','Set.empty':'∅','Set.id':'id','Function.id':'id','Unit.unit':'∗',
    '⊤':'⊤','⊥':'⊥','True':'⊤','False':'⊥', 'Classical.choice':'choice','AlgebraicGeometry.Spec':'Spec',
    'Matrix.det':'det','Matrix.trace':'tr','Module.finrank':'dim','Module.rank':'rank','LinearMap.ker':'ker',
    'LinearMap.range':'im','RingHom.ker':'ker','Real.sin':'sin','Real.cos':'cos','Complex.sin':'sin','Complex.cos':'cos',
    'Set.range':'im','Function.comp':'∘','Subtype.val':'val','SetLike.coe':'underlying set','algebraMap':'ι',
    'MeasureTheory.volume':'vol','MeasureTheory.MeasureSpace.volume':'vol','Real.volume':'vol',
    'Matrix.transpose':'transpose','Nat.factorial':'factorial','EuclideanSpace':'Euclidean space','Algebra.trace':'Tr','Algebra.norm':'N',
    'Real.negativePart':'negative part','id':'id'
  }));
  const classNouns = new Map(Object.entries({
    Field:'field',DivisionRing:'division ring',CommRing:'commutative ring',Ring:'ring',CommSemiring:'commutative semiring',Semiring:'semiring',
    NonUnitalRing:'nonunital ring',NonAssocSemiring:'possibly nonassociative semiring',Group:'group',CommGroup:'abelian group',Monoid:'monoid',
    CommMonoid:'commutative monoid',AddGroup:'additive group',AddCommGroup:'additive abelian group',AddMonoid:'additive monoid',AddCommMonoid:'commutative additive monoid',
    GroupWithZero:'group with zero',CommGroupWithZero:'commutative group with zero',MonoidWithZero:'monoid with zero',CommMonoidWithZero:'commutative monoid with zero',
    NumberField:'number field',GlobalField:'global field',NormedField:'normed field',NontriviallyNormedField:'nontrivially normed field',
    NormedAddCommGroup:'normed additive abelian group',SeminormedAddCommGroup:'seminormed additive abelian group',NormedRing:'normed ring',NormedCommRing:'normed commutative ring',
    NormedDivisionRing:'normed division ring',TopologicalSpace:'topological space',UniformSpace:'uniform space',MeasurableSpace:'measurable space',MeasureSpace:'measure space',
    MetricSpace:'metric space',PseudoMetricSpace:'pseudometric space',EMetricSpace:'extended metric space',PseudoEMetricSpace:'extended pseudometric space',
    LinearOrder:'linearly ordered set',PartialOrder:'partially ordered set',Preorder:'preordered set',Lattice:'lattice',SemilatticeSup:'join semilattice',
    SemilatticeInf:'meet semilattice',CompleteLattice:'complete lattice',CompleteLinearOrder:'complete linear order',BoundedOrder:'bounded ordered set',
    Category:'category',CategoryTheory:'category-theoretic structure',SmallCategory:'small category',LargeCategory:'large category',
    CategoryStruct:'category structure',Fintype:'finite type',CatZeroCone:'CAT(0) cone',MetricLattice:'metric lattice',CompleteMetricLattice:'complete metric lattice',
    ValuedLattice:'valued lattice',GroupWithZeroAction:'group action with zero',LieRing:'Lie ring',Nontrivial:'nontrivial type',
    LinearOrderedField:'linearly ordered field',LinearOrderedRing:'linearly ordered ring',LinearOrderedCommMonoidWithZero:'linearly ordered commutative monoid with zero',
    RCLike:'real or complex scalar field',Quiver:'quiver',Subsingleton:'subsingleton',Inhabited:'pointed type',Unique:'singleton type',
    Zero:'distinguished zero',One:'distinguished unit',Add:'addition operation',Mul:'multiplication operation',Neg:'negation operation',Inv:'inversion operation',
    Bot:'least element',Top:'greatest element',OrderBot:'order with a least element',OrderTop:'order with a greatest element',
    CompactSpace:'compact space',LocallyCompactSpace:'locally compact space',T2Space:'Hausdorff space',T1Space:'T₁ space',T0Space:'T₀ space',CompleteSpace:'complete space',
    TotallyDisconnectedSpace:'totally disconnected space',ConnectedSpace:'connected space',PreconnectedSpace:'preconnected space',SecondCountableTopology:'second-countable topology',
    IsDomain:'integral domain',IsLocalRing:'local ring',IsNoetherianRing:'Noetherian ring',IsDedekindDomain:'Dedekind domain',IsPrincipalIdealRing:'principal ideal ring',
    IsDiscreteValuationRing:'discrete valuation ring',IsPrincipalIdealDomain:'principal ideal domain',IsIntegrallyClosed:'integrally closed ring',IsValuationRing:'valuation ring',
    IsAlgClosed:'algebraically closed field',IsSepClosed:'separably closed field',IsCMField:'CM field',IsTotallyReal:'totally real field',
    IsTopologicalGroup:'topological group',IsTopologicalAddGroup:'topological additive group',IsTopologicalRing:'topological ring',
    IsPreImmersion:'preimmersion',IsOpenImmersion:'open immersion',IsClosedImmersion:'closed immersion',IsImmersion:'immersion',
    IsIso:'isomorphism',Mono:'monomorphism',Epi:'epimorphism',IsIntegralClosure:'integral closure',IsCurve:'curve',IsAffine:'affine scheme',
    IsLocallyNoetherian:'locally Noetherian scheme',IsProjective:'projective object',IsScalarTower:'compatible scalar tower'
  }));
  const predicates = new Map(Object.entries({
    Continuous:'is continuous',UniformContinuous:'is uniformly continuous',Measurable:'is measurable',StronglyMeasurable:'is strongly measurable',Differentiable:'is differentiable',
    Injective:'is injective',Surjective:'is surjective',Bijective:'is bijective',StrictMono:'is strictly increasing',StrictAnti:'is strictly decreasing',
    Monotone:'is order-preserving',Antitone:'is order-reversing',Isometry:'is an isometry',IsOpenMap:'is an open map',IsClosedMap:'is a closed map',IsEmbedding:'is an embedding',
    IsOpenEmbedding:'is an open embedding',IsClosedEmbedding:'is a closed embedding',DenseRange:'has dense image',Dense:'is dense',
    IsOpen:'is open',IsClosed:'is closed',IsCompact:'is compact',IsConnected:'is connected',IsPreconnected:'is preconnected',IsClopen:'is both open and closed',IsConvex:'is convex',
    IsBounded:'is bounded',BddAbove:'is bounded above',BddBelow:'is bounded below',IsEmpty:'is empty',Finite:'is finite',Infinite:'is infinite',Countable:'is countable',
    Uncountable:'is uncountable',Nonempty:'is nonempty',Nontrivial:'is nontrivial',Subsingleton:'has at most one element',Pairwise:'holds pairwise',
    IsUnit:'is a unit',IsCyclic:'is cyclic',IsNilpotent:'is nilpotent',IsIrreducible:'is irreducible',Irreducible:'is irreducible',Prime:'is prime',IsPrime:'is prime',
    IsMaximal:'is maximal',IsPrincipal:'is principal',IsRadical:'is radical',IsSimple:'is simple',IsReduced:'is reduced',IsNormal:'is normal',IsCommutative:'is commutative',
    IsAffine:'is affine',IsAffineOpen:'is an affine open subset',IsProper:'is proper',IsSeparated:'is separated',Smooth:'is smooth',Etale:'is étale',IsEtale:'is étale',
    Flat:'is flat',FaithfullyFlat:'is faithfully flat',IsFinite:'is finite',FiniteType:'is of finite type',FinitePresentation:'is of finite presentation',
    LocallyOfFiniteType:'is locally of finite type',LocallyOfFinitePresentation:'is locally of finite presentation',QuasiCompact:'is quasi-compact',QuasiSeparated:'is quasi-separated',
    IsQuasiFinite:'is quasi-finite',QuasiFinite:'is quasi-finite',IsDominant:'is dominant',IsSurjective:'is surjective',IsInjective:'is injective',IsIntegral:'is integral',
    IsElliptic:'is elliptic',IsInvertible:'is invertible',IsGalois:'is Galois',IsSeparable:'is separable',IsAlgebraic:'is algebraic',IsTotallyReal:'is totally real',
    IsUnramified:'is unramified',IsRamified:'is ramified',IsArchimedean:'is Archimedean',IsReal:'is real',IsComplex:'is complex',IsIso:'is an isomorphism',
    IsHaarMeasure:'is a Haar measure',IsAddHaarMeasure:'is an additive Haar measure',IsProbabilityMeasure:'is a probability measure',IsFiniteMeasure:'is a finite measure',
    SigmaFinite:'is σ-finite',HasCompactSupport:'has compact support',ContinuousAt:'is continuous',Integrable:'is integrable',Summable:'is summable',
    IsCauchy:'is Cauchy',CauchySeq:'is a Cauchy sequence',IsClosedUnderMatrices:'is closed under matrices',IsFlat:'is flat',IsSubcone:'is a subcone',
    IsZero:'is zero',IsSquare:'is a square',Even:'is even',Odd:'is odd',Positive:'is positive',IsPositive:'is positive',IsSelfAdjoint:'is self-adjoint',
    IsDiagonal:'is diagonal',IsSymm:'is symmetric',IsHermitian:'is Hermitian',IsPositiveDefinite:'is positive definite',PosDef:'is positive definite',
    PosSemidef:'is positive semidefinite',IsIdempotentElem:'is idempotent',CharZero:'has characteristic zero',NeZero:'is nonzero',NoZeroDivisors:'has no zero divisors',
    IsUltrametricDist:'has an ultrametric distance',CompleteSpace:'is complete',CompactSpace:'is compact',DecidableEq:'has decidable equality',IsNoetherian:'is Noetherian',
    Fintype:'is finite',BorelSpace:'has the Borel measurable structure',DiscreteTopology:'has the discrete topology',IsTorsion:'is torsion',IsTorsionFree:'is torsion-free'
  }));
  const arrows = new Map(Object.entries({
    '→':'function','⟶':'morphism','→₀':'finitely supported function','→ₗ':'linear map','→ₛₗ':'semilinear map','→ₐ':'algebra homomorphism',
    '→L':'continuous linear map','→SL':'continuous semilinear map','→ₗᵢ':'linear isometric embedding','→+':'additive homomorphism','→+*':'ring homomorphism',
    '→*':'monoid homomorphism','→*₀':'zero-preserving monoid homomorphism','→ₙ+*':'nonunital ring homomorphism','→ₙₐ':'nonunital algebra homomorphism',
    '→ᵢ':'isometry','→ᵇ':'bounded continuous map','→ᵤ':'uniformly continuous map','→ᵐ':'almost-everywhere equivalence class of measurable maps',
    '↪':'embedding','↪ₗ':'linear embedding','↪ₐ':'algebra embedding','↪+*':'ring embedding','↪*':'multiplicative embedding','↪ₒ':'order embedding',
    '↪ᵢ':'isometric embedding','↪ₜ':'topological embedding','≃':'bijection','≃ₐ':'algebra isomorphism','≃+*':'ring isomorphism','≃ₗ':'linear isomorphism',
    '≃ₛₗ':'semilinear isomorphism','≃ₗᵢ':'linear isometric isomorphism','≃L':'continuous linear isomorphism','≃*':'multiplicative isomorphism',
    '≃+':'additive isomorphism','≃ₜ':'homeomorphism','≃ₜ*':'multiplicative homeomorphism','≃ₒ':'order isomorphism','≃ᵢ':'isometric equivalence',
    '≅':'isomorphism','≌':'equivalence of categories','⥤':'functor','⥤ₗ':'linear functor','⟹':'natural transformation','⇾':'natural transformation'
  }));
  const wrappers = new Map(Object.entries({
    'Set':'a subset of','Finset':'a finite subset of','Multiset':'a multiset of elements of','List':'a list of elements of','Array':'an array of elements of',
    'Filter':'a filter on','Ideal':'an ideal of','PrimeSpectrum':'a point of the prime spectrum of','MaximalSpectrum':'a maximal ideal of',
    'HeightOneSpectrum':'a height-one prime of','InfinitePlace':'an infinite place of','FinitePlace':'a finite place of','Subgroup':'a subgroup of',
    'AddSubgroup':'an additive subgroup of','Submonoid':'a submonoid of','AddSubmonoid':'an additive submonoid of','Subring':'a subring of',
    'Subfield':'a subfield of','Subsemiring':'a subsemiring of','OpenSubgroup':'an open subgroup of','ClosedSubgroup':'a closed subgroup of',
    'Measure':'a measure on','SignedMeasure':'a signed measure on','OuterMeasure':'an outer measure on','ProbabilityMeasure':'a probability measure on',
    'Opens':'an open subset of','Closeds':'a closed subset of','Compacts':'a compact subset of','NonemptyCompacts':'a nonempty compact subset of',
    'Polynomial':'a polynomial over','PowerSeries':'a formal power series over','LaurentSeries':'a Laurent series over','RatFunc':'a rational function over',
    'FractionRing':'an element of the total ring of fractions of','AlgebraicClosure':'an element of the algebraic closure of','SeparableClosure':'an element of the separable closure of',
    'Completion':'an element of the completion of','WithTop':'an element of the extension by a top element of','WithBot':'an element of the extension by a bottom element of',
    'WithZero':'an element of the extension by zero of','Perm':'a permutation of','Equiv.Perm':'a permutation of','Units':'a unit of',
    'Localization':'an element of the localization at','AbsoluteGaloisGroup':'an element of the absolute Galois group of',
    'WeierstrassCurve':'a Weierstrass curve over','EllipticCurve':'an elliptic curve over','ProjectivePlane':'a point of the projective plane over',
    'AdicCompletion':'an element of the adic completion of','Chain':'a chain of','RealFiltration':'a real filtration on',
    'RankModule':'a rank module over','ValuedModule':'a valued module over','Premodule':'a premodule over','Sublattice':'a sublattice of',
    'GradedRing':'a graded ring on','NumberField':'a number field structure on'
  }));
  const simpleDomains=set('ℕ ℤ ℚ ℝ ℂ ℝ≥0 ℝ≥0∞ ℕ∞ ℝ∞ Nat Int Rat Real Complex NNReal ENNReal EReal ENat');
  const implicitNames=set('Type Type* Prop Sort Sort* fun by have let else then if match with return in do show from inferInstance rfl _');
  const opStrings = set('∑ ∏ ⋃ ⋂ ⨆ ⨅ ⨁ ⨂ ∫ ∫⁻ ∮ ∑ᶠ ∏ᶠ');
  const prettify = s=>s.replace(/^_root_\./,'').replace(/^«|»$/g,'').replace(/_+/g,' ').replace(/([a-z\d])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2').replace(/\s+/g,' ').trim();
  const short = s=> /^[\p{L}\p{Nl}](?:[0-9₀-₉'′″]*)$/u.test(s);
  const article = s => (/^(?:[aeiou]|[A-Z](?:[- ]|$))/i.test(s)&&!/^(?:uni(?:t|v|f)|one|eu|u[- ]|Y[- ]|X[- ])/i.test(s)?'an ':'a ')+s;
  const typeName = s=>/^(?:Type|Sort)(?:\*)?$/.test(s);
  const baseClassTerm = new Map(Object.entries({
    Algebra:'algebra',Module:'module',NormedSpace:'normed space',InnerProductSpace:'inner product space',NormedAlgebra:'normed algebra',
    LieAlgebra:'Lie algebra',LinearOrderedCommRing:'linearly ordered commutative ring',Coalgebra:'coalgebra',Bialgebra:'bialgebra',
    MulAction:'multiplicative action',AddAction:'additive action',SMul:'scalar action',DistribMulAction:'distributive multiplicative action',
    LinearMap:'linear map',IsLocalization:'localization',IsFractionRing:'fraction ring'
  }));
  const appTerms = new Map(Object.entries({
    'Matrix.mulVec':'matrix product','Matrix.vecMul':'row-vector product','Set.image':'image','Set.preimage':'preimage','Set.range':'im',
    'Set.iUnion':'⋃','Set.iInter':'⋂','Set.sUnion':'⋃','Set.sInter':'⋂','Finset.sum':'∑','Finset.prod':'∏','Real.sqrt':'√',
    'Nat.abs':'abs','Int.natAbs':'abs','Nat.succ':'succ','Nat.factorial':'!','Fintype.card':'card','Nat.card':'card','Set.ncard':'ncard','Set.encard':'encard',
    'Module.finrank':'dim','Module.rank':'rank','Matrix.rank':'rank','Matrix.det':'det','Matrix.trace':'tr','Matrix.diagonal':'diag',
    'LinearMap.ker':'ker','LinearMap.range':'im','Submodule.span':'span','Ideal.span':'ideal span','Polynomial.eval':'eval','Polynomial.coeff':'coeff',
    'Submodule.map':'map','Submodule.comap':'comap','Filter.Eventually':'eventually','Filter.Frequently':'frequently','MeasureTheory.volume':'vol',
    'Real.exp':'exp','Real.log':'log','Complex.exp':'exp','Complex.log':'log','Real.sin':'sin','Real.cos':'cos','Real.tan':'tan',
    'Real.arctan':'arctan','Complex.sin':'sin','Complex.cos':'cos','Real.abs':'abs','Complex.abs':'abs','norm':'norm','abs':'abs',
    'Function.comp':'composition','Function.iterate':'iterate','Function.support':'supp','Algebra.norm':'N','Algebra.trace':'Tr'
  }));
  const natural = new Map(Object.entries({
    '∈':'belongs to','∉':'does not belong to','⊆':'is contained in','⊇':'contains','⊂':'is a proper subset of','⊃':'properly contains',
    '⊄':'is not a proper subset of','⊈':'is not contained in','∣':'divides','∤':'does not divide','≡':'is congruent to','≠':'is different from',
    '=':'equals','>':'is greater than','<':'is less than','≥':'is at least','≤':'is at most'
  }));
  const isNum = s => /^(?:[0-9]+(?:\.[0-9]+)?|0x[\da-fA-F]+)$/.test(s);
  function asText(x){try{return x==null?'':String(x)}catch{return '';}}
  function render(raw,ctx,mode) {
    const source=asText(raw).trim();
    const safe = typeof ctx?.esc==='function' ? z=>{try{let t=ctx.esc(String(z)); if(typeof t==='string'&&!/[<>]/.test(t))return t;}catch{}return escape(z);} : escape;
    const locals=ctx?.locals&&typeof ctx.locals.has==='function'?ctx.locals:new Set();
    const types=ctx?.types&&typeof ctx.types.get==='function'?ctx.types:new Map();
    const named=new Map(),refCache=new Map();
    function known(s){return locals.has(s)||locals.has(s.split('.')[0])||types.has?.(s)||named.has(s)||named.has(s.split('.')[0]);}
    function ref(s,label) {
      if(!s||typeof ctx?.ref!=='function'||known(s)||short(s)||implicitNames.has(s)||s.length>210||!/^[\p{L}\p{Nl}_][\p{L}\p{M}\p{N}.'′_!?]*$/u.test(s))return label;
      if(!refCache.has(s)){
        let t='';
        try{ t=ctx.ref(s)||''; } catch {}
        if(typeof t!=='string')t='';
        // References are supplied by the surrounding reader. Accept only one
        // anchor and preserve its navigation attributes, replacing its label.
        const m=/^<a\s+([^<>]*?)>(.*?)<\/a>$/is.exec(t.trim());
        if(m){
          const href=m[1].match(/(?:^|\s)href\s*=\s*(["'])(.*?)\1/i);
          const valid=href && /^(?:#|\.{0,2}\/(?!\/)|\?|https:\/\/|[a-zA-Z0-9_-]+(?:[/.?#]|$))/i.test(href[2]) && !/[\u0000-\u001f<>"'\\]/.test(href[2])&&!/^(?:javascript|data|vbscript):/i.test(href[2]);
          let attrs=valid?' href="'+escape(href[2].replace(/&amp;/g,'&'))+'"':'';
          if(valid)for(const match of m[1].matchAll(/(?:^|\s)(class|data-[a-z0-9_-]+|aria-label|title)\s*=\s*(["'])([^<>]*?)\2/gi))attrs+=' '+match[1]+'="'+escape(match[3].replace(/&amp;/g,'&'))+'"';
          t=attrs?{open:'<a'+attrs+'>',title:m[2].length<400&&m[2].trim()&&!/[<>]/.test(m[2])?m[2]:''}:'';
        }else t='';
        refCache.set(s,t);
      }
      const open=refCache.get(s);return open?open.open+(open.title||label)+'</a>':label;
    }
    function simpleName(s){
      if(!s)return '';
      if(s==='_')return '<span class="math-implicit" title="Determined by the surrounding expression">⋯</span>';
      if(s==='·')return '·';
      if(s==='()')return '∗';
      if(!known(s)&&typeSymbols.has(s))return safe(typeSymbols.get(s));
      if(s==='Type*'||s==='Sort*')return safe(s.slice(0,-1));
      let extra='';
      const suffix=s.match(/(ᵒᵖ|ᵐᵒᵖ|ᵃᵒᵖ|ᵒᵈ|ᵀ|ᴴ|ˣ|ᶜ|⁻¹)$/u);
      if(suffix&&s!==suffix[0]){
        s=s.slice(0,-suffix[0].length);
        extra=sup(({'ᵒᵖ':'op','ᵐᵒᵖ':'op','ᵃᵒᵖ':'op','ᵒᵈ':'op','ᵀ':'T','ᴴ':'H','ˣ':'×','ᶜ':'c','⁻¹':'−1'})[suffix[0]]);
      }
      if(s==='ℝ≥0∞')return 'ℝ'+sub('≥0')+sup('∞')+extra;
      if(s==='ℝ≥0')return 'ℝ'+sub('≥0')+extra;
      if(s==='ℕ∞'||s==='ℝ∞')return s[0]+sup('∞')+extra;
      let primes='';
      const prime=s.match(/['′″]+$/);
      if(prime){primes=prime[0].replace(/'/g,'′');s=s.slice(0,-prime[0].length);}
      const digitSubs=s.match(/([₀-₉]+)$/);
      if(digitSubs){extra=sub(fixDigits(digitSubs[1]))+extra;s=s.slice(0,-digitSubs[1].length);}
      const supDigits=s.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/);
      if(supDigits){extra=sup(fixDigits(supDigits[1],true))+extra;s=s.slice(0,-supDigits[1].length);}
      if(short(s))return italic(safe(s))+primes+extra;
      if(/^[\p{L}][_]([\p{L}\d]{1,5})$/u.test(s))return italic(safe(s.split('_')[0]))+sub(safe(s.split('_')[1]))+primes+extra;
      if(known(s)&&s.length<15)return italic(safe(s))+primes+extra;
      if(isNum(s))return safe(s)+primes+extra;
      const clean=prettify(s);
      return (clean?safe(clean):safe(s))+primes+extra;
    }
    function sym(s) {
      s=s.replace(/^_root_\./,'');
      if(!s)return '';
      if(known(s)&&!s.includes('.'))return simpleName(s);
      if(typeSymbols.has(s)&&!known(s))return ref(s,safe(typeSymbols.get(s)));
      const ns=s.split('.');
      const tail=ns[ns.length-1];
      let text='';
      if(ns.length===1)text=simpleName(s);
      else if(known(ns[0])||short(ns[0])||/^\d+$/.test(tail)||ns[0]===''){
        text=ns[0]?simpleName(ns[0]):'';
        for(let i=1;i<ns.length;i++){
          const part=ns[i];
          if(/^\d+$/.test(part))text+=sub(safe(part));
          else if(part==='symm'&&i===ns.length-1)text+=sup('−1');
          else if(part==='transpose')text+=sup('T');
          else if(part==='card')text='#('+text+')';
          else if(part==='det')text='det('+text+')';
          else if(part==='ker')text='ker('+text+')';
          else if(part==='range')text='im('+text+')';
          else if(part==='fst'||part==='snd')text+=sub(part==='fst'?'1':'2');
          else if(part==='op')text+=sup('op');
          else if(part==='re'||part==='im')text=(part==='re'?'Re':'Im')+'('+text+')';
          else text+=(text?' . ':'')+simpleName(part);
        }
      } else {
        const parts=ns.map(simpleName);
        text=parts.join(' · ');
      }
      return ref(s,text);
    }
    function displayToken(t){
      if(t.kind==='word')return sym(t.v);
      if(t.kind==='number')return safe(t.v.replace(/_/g,''));
      if(t.kind==='string')return '“'+safe(t.v.slice(1,t.v.endsWith('"')?-1:undefined))+'”';
      if(t.kind==='super')return sup(safe(fixDigits(t.v,true)));
      if(t.kind==='sub')return sub(safe(fixDigits(t.v)));
      if(t.v==='⁻¹')return sup('−1');
      if(t.v==='@')return '<span class="math-explicit" title="All arguments displayed">explicit</span> ';
      if(t.v==='↑'||t.v==='↑↑'||t.v==='↑↑↑'||t.v==='⇑'||t.v==='↥'||t.v==='⇓'||t.v==='↧')return '<span class="math-coercion" title="Canonical interpretation in the indicated type">'+safe(t.v)+'</span>';
      return safe(normEsc(t.v));
    }
    function flat(xs){
      // This path also handles inputs with extreme nesting. It keeps every token.
      const out=[],stack=[];
      for(let j=xs.length-1;j>=0;j--)stack.push(xs[j]);
      while(stack.length){
        const t=stack.pop();
        if(typeof t==='string'){out.push(t);continue;}
        if(t.gap&&out.length)out.push(' ');
        if(t.kind==='group'){
          out.push(safe(t.v));stack.push(safe(t.close));
          for(let j=t.kids.length-1;j>=0;j--)stack.push(t.kids[j]);
        }else if(t.v==='fun')out.push('λ');
        else if(t.v==='by')out.push('using ');
        else if(t.v==='rfl')out.push('reflexivity');
        else out.push(displayToken(t));
      }
      return out.join('');
    }
    function fallback(xs,mode) {
      const t=flat(xs);
      if(!t)return mode==='type'?'an object of the indicated type':mode==='claim'?'the indicated condition holds':'…';
      return mode==='claim'?t+' holds':mode==='type'?'an element of '+t:t;
    }
    function protect(xs,d,mode='term'){return d>maxDepth||xs.length>3800?fallback(xs,mode):null;}
    function scoped(bind,thunk) {
      const old=[];
      for(const [k,t] of bind)if(k&&k!=='_'){old.push([k,named.has(k),named.get(k)]);named.set(k,t);}
      let r;
      try{r=thunk();}finally{for(let i=old.length-1;i>=0;i--){const [k,was,t]=old[i];if(was)named.set(k,t);else named.delete(k);}}
      return r;
    }
    function group(t,d,asArg=false) {
      const xs=t.kids,op=t.v;
      if(d>=maxDepth)return flat([t]);
      if(!xs.length)return op==='('? '∗':safe(op+t.close);
      if(op==='{'||op==='⦃'){
        const bar=at(xs,'|'), dual=at(xs,'//');
        if(dual>0||bar>0){
          const pos=dual>0?dual:bar;
          const domain=xs.slice(0,pos),rest=xs.slice(pos+1);
          return '{'+binder(domain,d+1,false).text+' ∣ '+math(rest,d+1)+'}';
        }
        const withIx=at(xs,'with');
        if(withIx>=0)return '{'+math(xs.slice(0,withIx),d+1)+' with '+math(xs.slice(withIx+1),d+1)+'}';
      }
      const ins=math(xs,d+1);
      if(op==='('&&asArg&&t.close&&at(xs,',')<0&&at(xs,':')<0&&at(xs,':=')<0)return ins;
      return safe(op)+ins+safe(t.close);
    }
    function atomic(t,d,asArg=false){
      if(!t)return '…';
      return t.kind==='group'?group(t,d,asArg):displayToken(t);
    }
    function argumentsOf(xs){
      const a=[];
      for(let i=0;i<xs.length;){
        const t=xs[i];
        if(isBinding(t.v)||largeOps.has(t.v)){a.push(xs.slice(i));break;}
        let end=i+1;
        if(prefixOps.has(t.v)&&end<xs.length){
          while(end<xs.length&&prefixOps.has(xs[end].v))end++;
          if(end<xs.length)end++;
        }
        while(end<xs.length){
          if(xs[end].v==='.'&&xs[end+1]&&!xs[end].gap){end+=2;continue;}
          if(xs[end].v==='['&&!xs[end].gap){end++;continue;}
          if(postfixOps.has(xs[end].v)||xs[end].kind==='sub'||xs[end].kind==='super'){end++;continue;}
          break;
        }
        a.push(xs.slice(i,end));i=end;
      }
      return a;
    }
    function app(xs,d) {
      const parts=argumentsOf(xs);
      if(parts.length<2||parts[0].length!==1||!['word','group'].includes(parts[0][0].kind))return '';
      const f=head(parts[0]), n=parts.length-1,t=parts[0][0];
      const args=parts.slice(1).map(p=>p.length===1?atomic(p[0],d+1,true):math(p,d+1));
      const [a,b,c,h]=args;
      if(!known(f)){
        if(n===1){
          if(f==='Fintype.card'||f==='Nat.card'||f==='Set.ncard'||f==='Set.encard'||f==='Finset.card')return '#('+a+')';
          if(f==='Real.sqrt')return '√('+a+')';
          if(f==='abs'||f==='Int.natAbs'||f==='Complex.abs')return '|'+a+'|';
          if(f==='norm')return '‖'+a+'‖';
          if(f==='Nat.factorial')return '('+a+')!';
          if(f==='Nat.succ')return '('+a+' + 1)';
          if(f==='Nat.cast'||f==='Int.cast'||f==='Rat.cast'||f==='NNReal.toReal'||f==='ENNReal.toReal')return '↑('+a+')';
          if(f==='Set'||f==='Finset')return (f==='Set'?'𝒫':'𝒫'+sub('fin'))+'('+a+')';
          if(f==='Polynomial')return a+'[X]';
          if(f==='PowerSeries')return a+'⟦X⟧';
          if(f==='ZMod')return 'ℤ/'+a+'ℤ';
          if(f==='Set.Ioi'||f==='Ioi')return '('+a+', +∞)';
          if(f==='Set.Ici'||f==='Ici')return '['+a+', +∞)';
          if(f==='Set.Iio'||f==='Iio')return '(−∞, '+a+')';
          if(f==='Set.Iic'||f==='Iic')return '(−∞, '+a+']';
          if(f==='Set.range')return 'im('+a+')';
          if(f==='Set.singleton')return '{'+a+'}';
          if(f==='Matrix.transpose')return '('+a+')'+sup('T');
          if(f==='Fin')return 'Fin('+a+')';
          if(f==='𝓞')return '𝒪'+sub(a);
          if(f==='Ideal.span')return '⟨'+a+'⟩';
        }
        if(n===2){
          if(/^(?:Set\.)?I[oc][oc]$/.test(f))return (f.at(-2)==='c'?'[':'(')+a+', '+b+(f.at(-1)==='c'?']':')');
          if(f==='Set.image')return a+'['+b+']';
          if(f==='Set.preimage')return a+sup('−1')+'['+b+']';
          if(f==='Function.comp')return a+' ∘ '+b;
          if(f==='Module.finrank'||f==='finrank'||f==='Module.rank'||f==='Submodule.span'||f==='Algebra.trace'||f==='Algebra.norm')return (appTerms.get(f)||'dim')+sub(a)+'('+b+')';
          if(f==='algebraMap')return 'ι'+sub(a+' → '+b);
          if(f==='Matrix.mulVec')return a+' '+b;
          if(f==='Matrix.vecMul')return a+' '+b;
          if(f==='GL'||f==='SL')return f+sub(a)+'('+b+')';
          if(f==='MvPolynomial')return b+'[X'+sub('i')+' ∣ i ∈ '+a+']';
          if(f==='dist')return 'd('+a+', '+b+')';
          if(f==='edist')return 'd'+sub('∞')+'('+a+', '+b+')';
        }
        if(n===3){
          if(f==='Matrix')return 'Mat'+sub(a+' × '+b)+'('+c+')';
          if(f==='algebraMap')return 'ι'+sub(a+' → '+b)+'('+c+')';
          if(f==='inner')return '⟨'+b+', '+c+'⟩'+sub(a);
        }
        if(f==='Matrix'&&n===4)return 'Mat'+sub(a+' × '+b)+'('+c+')('+h+')';
        if((f==='ite'||f==='dite')&&n===3)return '('+b+' if '+a+', otherwise '+c+')';
        if(f==='And'&&n===2)return '('+a+' ∧ '+b+')';
        if(f==='Or'&&n===2)return '('+a+' ∨ '+b+')';
        if(f==='Not'&&n===1)return '¬('+a+')';
      }
      const tp=known(f)?asText(named.get(f)||types.get(f)):'';
      if(n===2&&/^(?:(?:[a-zA-Z0-9_]+)\.)?(?:Matrix|Mat)\b/.test(tp))return atomic(t,d+1)+sub(a+', '+b);
      const functor=t.kind==='group'?atomic(t,d+1):(!known(f)&&appTerms.has(f)?ref(f,appTerms.get(f)):sym(f));
      return functor+'('+args.join(', ')+')';
    }
    function letParts(xs){
      const eq=at(xs,':='), stop=at(xs,';',eq+1);
      if(eq<1)return null;
      let end=stop;
      if(end<0){
        for(let j=eq+2;j<xs.length;j++){
          if(source.slice(xs[j-1].end,xs[j].start).includes('\n')&&!isOp(xs[j-1])&&!isOp(xs[j])){end=j;break;}
        }
      }
      const value=xs.slice(eq+1,end<0?undefined:end);
      const rest=end<0?[]:xs.slice(end+(xs[end]?.v===';'?1:0));
      return {lhs:xs.slice(1,eq),value,rest,kind:head(xs)};
    }
    function ifParts(xs){
      let i=1, then=-1,depth=0;
      for(;i<xs.length;i++){
        const v=xs[i].v;
        if(v==='if')depth++;
        if(v==='then'&&depth===0)then=i;
        if(v==='else'){
          if(depth){depth--;continue;}
          if(then>0)return [xs.slice(1,then),xs.slice(then+1,i),xs.slice(i+1)];
        }
      }
      return null;
    }
    function big(xs,d){
      const op=head(xs), sep=at(xs,',');
      if(sep<0)return '';
      let params=xs.slice(1,sep),body=xs.slice(sep+1),measure='';
      if(op.startsWith('∫')||op==='∮'){
        let by=at(body,'∂');
        if(by>=0){
          if(at(body,'∫')>=0||at(body,'∫⁻')>=0){
            for(let k=body.length-1;k>by;k--)if(body[k].v==='∂'){by=k;break;}
          }
          measure=' d'+math(body.slice(by+1),d+1);
          body=body.slice(0,by);
        }
        const ix=at(params,'in');
        const lo=ix>0?params.slice(ix+1):[];
        const dots=at(lo,'..');
        const label=dots>0?sub(math(lo.slice(0,dots),d+1))+sup(math(lo.slice(dots+1),d+1)):lo.length?sub(math(lo,d+1)):'';
        const variable=math(params.slice(0,ix>0?ix:undefined),d+1);
        return safe(op)+label+' '+math(body,d+1)+(measure?measure+'('+variable+')':' d'+variable);
      }
      return safe(op)+sub(math(params,d+1))+' '+math(body,d+1);
    }
    function math(xs,d=0) {
      if(!xs.length)return '…';
      const guarded=protect(xs,d);if(guarded!==null)return guarded;
      if(xs.length===1)return atomic(xs[0],d+1);
      const f=head(xs);
      if(f==='let'||f==='letI'||f==='have'||f==='haveI'){
        const p=letParts(xs);
        if(p)return '('+math(p.lhs,d+1)+' ≔ '+math(p.value,d+1)+(p.rest.length?', '+math(p.rest,d+1):'')+')';
      }
      if(f==='if'){
        const p=ifParts(xs);if(p)return '('+math(p[1],d+1)+' if '+math(p[0],d+1)+', '+math(p[2],d+1)+' otherwise)';
      }
      if(f==='by')return 'by '+evidence(xs.slice(1),d+1);
      if(f==='fun'||f==='λ'){
        const sep=at(xs,'↦');if(sep>0){const b=binder(xs.slice(1,sep),d+1,false);return '('+b.text+' ↦ '+scoped(b.binds,()=>math(xs.slice(sep+1),d+1))+')';}
      }
      if(quantified.has(f)){
        const sep=at(xs,',');if(sep>0){const b=binder(xs.slice(1,sep),d+1,false);return safe(f)+' '+b.text+', '+scoped(b.binds,()=>math(xs.slice(sep+1),d+1));}
      }
      if(largeOps.has(f)){const z=big(xs,d);if(z)return z;}
      let main=-1,priority=100;
      for(let i=0;i<xs.length;i++){
        const v=xs[i].v;
        if(i>0&&isBinding(v))break;
        if(xs[i].kind==='group')continue;
        if((i===0||i===xs.length-1)&&v!==',')continue;
        const q=v===';'?0:v===','?1:v===':='?2:v===':'?3:v==='↔'?4:typeArrows.has(v)||v==='↦'?5:v==='∨'?6:v==='∧'?7:comparisons.has(v)&&v!=='≫'&&v!=='≪'?8:100;
        if(q<priority){main=i;priority=q;}
        if(largeOps.has(v)&&i===0)break;
        if(largeOps.has(v)&&i>0)break;
      }
      if(main>=0) {
        const v=xs[main].v;
        let skip=1;
        let sep=safe(normEsc(v));
        if(coeffOps.has(v)&&xs[main+1]?.v==='['&&!xs[main+1].gap){sep+=sub(math(xs[main+1].kids,d+1));skip++;}
        if(v===','||v===';')sep+= ' ';else sep=' '+sep+' ';
        return math(xs.slice(0,main),d+1)+sep+math(xs.slice(main+skip),d+1);
      }
      if(f==='¬')return '¬('+math(xs.slice(1),d+1)+')';
      if(f==='∃!'&&xs[1])return '∃! '+math(xs.slice(1),d+1);
      if(f==='-'||f==='−'||f==='+'||f==='√'||f==='#'||f==='@'||f==='↑'||f==='↑↑'||f==='↑↑↑'||f==='↥'||f==='⇑'){
        if(xs.length===2||!xs.slice(1).some(isOp))return displayToken(xs[0])+math(xs.slice(1),d+1);
      }
      if((f==='!'||f==='!!')&&xs.length===2&&xs[1].v==='['){
        const rows=pieces(xs[1].kids,';').map(row=>pieces(row,',').map(x=>math(x,d+1)).join(', '));
        return f==='!!'?'['+rows.map(x=>'['+x+']').join(', ')+']':'('+rows.join(', ')+')';
      }
      const out=[];let pos=0;
      function flush(end) {
        if(pos>=end)return;
        const p=xs.slice(pos,end),special=app(p,d);
        if(special){out.push(special);pos=end;return;}
        let value='';
        for(let j=0;j<p.length;j++){
          const x=p[j],next=p[j+1],v=x.v;
          if(x.kind==='group'&&v==='['&&value&&!x.gap){
            const b=math(x.kids,d+1);
            if(p[j-1].v.endsWith('_'))value+=sub(b);
            else value+='['+b+']';
          } else if(v==='.'&&next&&!x.gap){
            j++;
            if(next.v==='{')value+=sup(math(next.kids,d+1));
            else if(next.kind==='number')value+=sub(displayToken(next));
            else if(next.v==='symm')value+=sup('−1');
            else value+=' . '+atomic(next,d+1);
          } else {
            const item=atomic(x,d+1);
            value+=(x.gap&&value&&!postfixOps.has(v)&&!prefixOps.has(p[j-1]?.v)?' ':'')+item;
          }
        }
        out.push(value);pos=end;
      }
      for(let i=0;i<xs.length;i++){
        const x=xs[i],v=x.v;
        if(i>0&&(isBinding(v)||largeOps.has(v))){
          if(i===pos){out.push(math(xs.slice(i),d+1));pos=xs.length;}
          break;
        }
        if((v==="⁻¹'"||v==="''")&&i>pos&&i+1<xs.length){
          flush(i);out.push((v==="⁻¹'"?sup('−1'):'')+'['+math(xs.slice(i+1),d+1)+']');pos=xs.length;break;
        }
        if(x.kind==='group')continue;
        const unary=(v==='-'||v==='−'||v==='+'||v==='⊥')&&(i===0||isPrefix(xs,i)||i===xs.length-1);
        if(unary)continue;
        if(v==='^'&&i>pos&&xs[i+1]){
          flush(i);
          let k=i+1;
          while(k<xs.length&&(prefixOps.has(xs[k].v)||xs[k].v==='^'))k++;
          k=Math.min(k+1,xs.length);
          while(k<xs.length&&!xs[k].gap&&xs[k].v!=='.'&&!isOp(xs[k]))k++;
          if(xs[k]?.v==='^')k=xs.length;
          const e=xs.slice(i+1,k);
          out.push(sup(e.length===1?atomic(e[0],d+1,true):math(e,d+1)));
          i=k-1;pos=k;continue;
        }
        if((isOp(x)||v==='in'||v==='then'||v==='else'||v==='∂')&&i>0&&i+1<xs.length){
          flush(i);let sym=safe(normEsc(v));
          if(coeffOps.has(v)&&xs[i+1].v==='['&&!xs[i+1].gap){sym+=sub(math(xs[i+1].kids,d+1));i++;}
          if(v==='in')sym='∈';
          out.push(' '+sym+' ');pos=i+1;
        }
      }
      flush(xs.length);
      return out.join('');
    }
    function evidence(xs,d) {
      const names={simp:'simplification',simp_all:'simplification with the hypotheses',simpa:'simplification',ring:'polynomial normalization',rfl:'reflexivity',
        omega:'integer arithmetic',linarith:'linear arithmetic',nlinarith:'polynomial inequalities',decide:'decidability',infer_instance:'the given structures',
        inferInstance:'the given structures',exact:'application of',apply:'application of',positivity:'positivity',assumption:'the stated hypothesis',
        aesop:'the available hypotheses',grind:'the stated relations',fun_prop:'the mapping properties',norm_num:'numerical evaluation',constructor:'the defining clauses',
        ext:'extensionality',rw:'rewriting',trivial:'the immediate case',contradiction:'contradiction'};
      if(!xs.length)return 'the stated conditions';
      if(d>maxDepth)return flat(xs);
      return (Object.hasOwn(names,head(xs))?names[head(xs)]:atomic(xs[0],d+1))+(xs.length>1?' '+math(xs.slice(1),d+1):'');
    }
    function family(xs,d,asType) {
      if(!xs.length||d>maxDepth)return '';
      const full=head(xs),name=lastName(full), postfix=full.includes('.')&&(known(full.split('.')[0])||short(full.split('.')[0]));
      if(full===''||xs[0].kind!=='word'||known(full)&&!postfix)return '';
      if(xs.slice(1).some(t=>isOp(t)&&!prefixOps.has(t.v)))return '';
      const args=argumentsOf(xs.slice(1)).map(p=>p.length===1?atomic(p[0],d+1,true):math(p,d+1));
      if(postfix)args.unshift(sym(full.slice(0,full.lastIndexOf('.'))));
      const [a,b,c,l,m]=args;
      const n=args.length;
      const noun=classNouns.get(name), prop=predicates.get(name);
      const singleton = (subject,verb,txt) => asType ? (txt||'the condition that '+subject+' '+verb) : subject+' '+verb;
      const relation = (v,t) => asType ? t||'the condition that '+v : v;
      if(!postfix&&name==='Fact'&&n===1){
        const arg=unwrap(xs.slice(1));
        return (asType?'the assumption that ':'')+claim(arg,d+1);
      }
      if(n===1){
        if(name==='DecidableEq')return singleton(a,'has decidable equality','a decision procedure for equality on '+a);
        if(name==='Fintype')return singleton(a,'is finite','a finite enumeration of '+a);
        if(name==='Nonempty')return singleton(a,'is nonempty','the assumption that '+a+' is nonempty');
        if(name==='NeZero')return singleton(a,'is nonzero','the assumption that '+a+' is nonzero');
        if(name==='CharZero')return singleton(a,'has characteristic zero','the assumption that '+a+' has characteristic zero');
        if(name==='TopologicalSpace')return singleton(a,'is a topological space','a topology on '+a);
        if(name==='MeasurableSpace')return singleton(a,'is a measurable space','a σ-algebra on '+a);
        if(name==='UniformSpace')return singleton(a,'is a uniform space','a uniform structure on '+a);
        if(name==='SetLike'||name==='Zero'||name==='One'||name==='Inv'||name==='Neg'||name==='Add'||name==='Mul'||name==='Top'||name==='Bot')
          return singleton(a,'has '+article(noun||prettify(name).toLowerCase()),article(noun||prettify(name).toLowerCase())+' on '+a);
        if(name==='IsEmpty')return singleton(a,'is empty');
        if(name==='Not')return (asType?'the assumption that ':'')+'it is not the case that '+claim(unwrap(xs.slice(1)),d+1);
        if(name==='IsUnit')return singleton(a,'is a unit');
        if(name==='IsAlgClosed')return singleton(a,'is algebraically closed');
        if(name==='IsDomain')return singleton(a,'is an integral domain');
        if(name==='Inhabited')return singleton(a,'has a distinguished element','a distinguished element of '+a);
        if(name==='Unique')return singleton(a,'has exactly one element','a choice of the unique element of '+a);
        if(prop)return singleton(a,prop);
        if(noun){
          const bare=article(noun);
          return singleton(a,'is '+bare, /^(?:Is|T[012]Space|Nontrivial|CompactSpace|ConnectedSpace|CompleteSpace)/.test(name)?'the assumption that '+a+' is '+bare:bare+' structure on '+a);
        }
        if(!asType&&name==='Fin')return '';
        if(!asType&&name.startsWith('Is')&&/^Is[A-Z]/.test(name))return singleton(a,'satisfies the '+ref(full,safe(prettify(name.slice(2)).toLowerCase()))+' condition');
      }
      if(n===2){
        if(name==='CharP')return singleton(a,'has characteristic '+b);
        if(name==='Module'||name==='NormedSpace'||name==='Algebra'||name==='NormedAlgebra'||name==='InnerProductSpace'||name==='LieAlgebra'||name==='Coalgebra'||name==='Bialgebra'){
          const k=baseClassTerm.get(name);
          return singleton(b,'is '+article(k)+' over '+a,article(k)+' structure on '+b+' over '+a);
        }
        if(name==='FiniteDimensional')return singleton(b,'is finite-dimensional over '+a,'the assumption that '+b+' is finite-dimensional over '+a);
        if(full==='Module.Finite')return singleton(b,'is finitely generated over '+a);
        if(full==='Module.Free')return singleton(b,'is free over '+a);
        if(full==='Module.Projective')return singleton(b,'is projective over '+a);
        if(full==='Module.Flat')return singleton(b,'is flat over '+a);
        if(full==='Module.FaithfullyFlat')return singleton(b,'is faithfully flat over '+a);
        if(full==='Algebra.FiniteType'||full==='Algebra.FinitePresentation'||full==='Algebra.EssFiniteType')return singleton(b,'is '+(name==='FiniteType'?'of finite type':name==='FinitePresentation'?'finitely presented':'essentially of finite type')+' over '+a);
        if(name==='IsFractionRing')return singleton(b,'is the total ring of fractions of '+a);
        if(name==='IsGalois')return singleton(b+' over '+a,'is a Galois extension');
        if(name==='IsScalarTower')return '';
        if(name==='IsIntegral'||name==='IsAlgebraic'||name==='IsSeparable'||name==='IsNoetherian'||name==='IsTorsionFree')return singleton(b,prop+' over '+a);
        if(name==='SMul'||name==='MulAction'||name==='AddAction'||name==='DistribMulAction'){
          const act=baseClassTerm.get(name);
          return relation(a+' acts on '+b,article(act)+' of '+a+' on '+b);
        }
        if(name==='ContinuousSMul')return relation('the action of '+a+' on '+b+' is continuous');
        if(name==='IsLocalization')return singleton(b,'is a localization at '+a);
        if(name==='Disjoint')return relation(a+' and '+b+' are disjoint');
        if(name==='IsCoprime'||name==='Coprime')return relation(a+' and '+b+' are coprime');
        if(name==='Commute')return relation(a+' commutes with '+b);
        if(name==='Associated')return relation(a+' and '+b+' are associated');
        if(name==='IsOpposite')return relation(a+' and '+b+' are opposite');
        if(name==='IsEquivalent')return relation(a+' and '+b+' are equivalent');
        if(name==='LinearIndependent')return singleton(b,'is linearly independent over '+a);
        if(name==='AlgebraicIndependent')return singleton(b,'is algebraically independent over '+a);
        if(name==='ContinuousAt')return singleton(a,'is continuous at '+b);
        if(name==='ContinuousOn')return singleton(a,'is continuous on '+b);
        if(name==='MonotoneOn'||name==='AntitoneOn')return singleton(a,'is '+(name==='MonotoneOn'?'order-preserving':'order-reversing')+' on '+b);
        if(name==='Integrable')return singleton(a,'is integrable with respect to '+b);
        if(name==='AEMeasurable')return singleton(a,'is almost everywhere measurable with respect to '+b);
        if(name==='LipschitzWith')return singleton(b,'is Lipschitz with constant '+a);
        if(name==='ContDiff')return '';
        if(name==='Differentiable')return singleton(b,'is differentiable over '+a);
        if(name==='InjOn')return singleton(a,'is injective on '+b);
        if(name==='IsPrimitiveRoot')return singleton(a,'is a primitive root of unity of order '+b);
        if(name==='HasSum')return relation('the sum of '+a+' is '+b);
        if(name==='HasProd')return relation('the product of '+a+' is '+b);
        if(name==='IsGreatest'||name==='IsLeast'||name==='IsLUB'||name==='IsGLB')return singleton(b,'is the '+({IsGreatest:'greatest element',IsLeast:'least element',IsLUB:'least upper bound',IsGLB:'greatest lower bound'})[name]+' of '+a);
        if(name==='IsPrincipalIdealRing')return '';
        if(name==='IsCurveOver')return '';
        if(name==='IsClosedUnderMatrices')return '';
        if(name==='IsScalarTower')return '';
        if(name==='AnalyticAt')return '';
        if(name==='RespectsLabels'&&postfix)return '';
        if(name==='IsFixedPt')return singleton(b,'is fixed by '+a);
      }
      if(n===3){
        if(name==='Tendsto')return singleton(a,'tends along '+b+' to '+c);
        if(name==='MapsTo')return singleton(a,'maps '+b+' into '+c);
        if(name==='SurjOn')return singleton(a,'maps '+b+' onto '+c);
        if(name==='BijOn')return singleton(a,'restricts to a bijection from '+b+' to '+c);
        if(name==='EqOn')return relation(a+' and '+b+' agree on '+c);
        if(name==='IsScalarTower')return relation('the scalar actions in '+a+' → '+b+' → '+c+' are compatible','a compatible scalar tower '+a+' → '+b+' → '+c);
        if(name==='IsIntegralClosure')return singleton(a,'is the integral closure of '+b+' in '+c);
        if(name==='RespectsLabels')return singleton(a,'respects the labels from '+b+' to '+c);
        if(name==='AnalyticAt'||name==='DifferentiableAt')return singleton(b,'is '+(name==='AnalyticAt'?'analytic':'differentiable')+' over '+a+' at '+c);
        if(name==='DifferentiableOn')return singleton(b,'is differentiable over '+a+' on '+c);
        if(name==='IntegrableOn')return singleton(a,'is integrable on '+b+' with respect to '+c);
        if(name==='HasDerivAt')return singleton(a,'has derivative '+b+' at '+c);
        if(name==='IsMinOn'||name==='IsMaxOn')return singleton(a,'attains its '+(name==='IsMinOn'?'minimum':'maximum')+' on '+b+' at '+c);
        if(name==='IsGradientOn')return singleton(c,'is a gradient of '+b+' on '+a);
        if(name==='IsLax')return singleton(c,'is lax for the scalar maps '+a+' and '+b);
      }
      if(n===4&&(name==='IsPullback'||name==='IsPushout'))return relation('the square formed by '+join(args)+' is a '+(name==='IsPullback'?'pullback':'pushout'));
      return '';
    }
    function type(xs,d=0){
      xs=unwrap(xs);
      if(!xs.length)return 'an object of the indicated type';
      const g=protect(xs,d,'type');if(g!==null)return g;
      const f=head(xs), nm=lastName(f);
      if(xs.length===1&&basicTypes.has(f))return basicTypes.get(f);
      if(xs.length===2&&['ℚ_','ℤ_','ℂ_'].includes(f)&&xs[1].v==='['){
        const p=math(xs[1].kids,d+1);
        return f==='ℚ_'?'a '+p+'-adic number':f==='ℤ_'?'a '+p+'-adic integer':'an element of ℂ'+sub(p);
      }
      if(xs.length===1&&f==='_')return 'an object of the inferred type';
      if(typeName(f))return 'a type'+(xs.length>1?' in universe '+math(xs.slice(1),d+1):'');
      if(f==='Prop')return 'a proposition';
      if(xs.length===1&&xs[0].kind==='group'&&xs[0].v==='[')return type(xs[0].kids,d+1);
      if(xs.length===1&&xs[0].kind==='group'&&xs[0].v==='{'){
        const body=xs[0].kids,i=at(body,'//');
        if(i>0)return 'an element '+binder(body.slice(0,i),d+1,false).text+' satisfying the condition that '+claim(body.slice(i+1),d+1);
      }
      if(f==='∀'){
        const i=at(xs,',');if(i>0)return 'a family of values '+math(xs.slice(i+1),d+1)+' indexed by '+binder(xs.slice(1,i),d+1,false).text;
      }
      const arrowIx=xs.findIndex((t,j)=>j>0&&j<xs.length-1&&typeArrows.has(t.v));
      if(arrowIx>0){
        const op=xs[arrowIx].v;
        const param=xs[arrowIx+1]?.v==='['&&!xs[arrowIx+1].gap;
        const lhs=xs.slice(0,arrowIx),rhs=xs.slice(arrowIx+(param?2:1));
        const over=param?' over '+math(xs[arrowIx+1].kids,d+1):'';
        const desc=arrows.get(op);
        if(desc&&rhs.length)return article(desc)+over+' from '+math(lhs,d+1)+' to '+math(rhs,d+1);
      }
      if(f==='Matrix'&&xs.length===4)return 'a matrix over '+atomic(xs[3],d+1,true)+' with rows indexed by '+atomic(xs[1],d+1,true)+' and columns by '+atomic(xs[2],d+1,true);
      if(f==='Fin'&&xs.length===2)return 'a natural number less than '+atomic(xs[1],d+1,true);
      if((f==='ZMod'||f==='Finset')&&xs.length===2)return f==='ZMod'?'a residue class modulo '+atomic(xs[1],d+1,true):'a finite subset of '+atomic(xs[1],d+1,true);
      if(xs.length===1&&(f.endsWith('ˣ')||f.endsWith('ᵐᵒᵖ')))return f.endsWith('ˣ')?'a unit of '+sym(f.slice(0,-1)):'an element of '+sym(f);
      if(xs.length===2&&f.endsWith('.Sub'))return 'a subspace of '+sym(f.slice(0,-4))+' indexed by '+atomic(xs[1],d+1,true);
      if(xs.length===2&&nm==='Obj'&&f.includes('.'))return 'an object of '+sym(f.slice(0,-4))+' indexed by '+atomic(xs[1],d+1,true);
      if(xs.length===2&&wrappers.has(nm)&&!known(f))return wrappers.get(nm)+' '+atomic(xs[1],d+1,true);
      if(xs.length===3){
        const a=atomic(xs[1],d+1,true),b=atomic(xs[2],d+1,true);
        if(nm==='Submodule')return 'a submodule of '+b+' over '+a;
        if(nm==='Subalgebra')return 'a subalgebra of '+b+' over '+a;
        if(nm==='IntermediateField')return 'an intermediate field between '+a+' and '+b;
        if(nm==='MvPolynomial')return 'a polynomial over '+b+' with variables indexed by '+a;
        if(nm==='MvPowerSeries')return 'a formal power series over '+b+' with variables indexed by '+a;
        if(nm==='GL'||nm==='SL')return 'an element of '+math(xs,d+1);
        if(nm==='Valuation')return 'a valuation on '+a+' with values in '+b;
        if(nm==='AbsoluteValue')return 'an absolute value on '+a+' with values in '+b;
        if(nm==='WittVector')return 'a '+a+'-typical Witt vector over '+b;
        if(nm==='FractionalIdeal')return 'a fractional ideal in '+b+' relative to '+a;
        if(nm==='SylvesterRank')return 'a Sylvester rank over '+a+' with labels in '+b;
      }
      if(xs.length===4){
        const a=atomic(xs[1],d+1,true),b=atomic(xs[2],d+1,true),c=atomic(xs[3],d+1,true);
        if(nm==='PositivePrimitiveFormula')return 'a positive primitive formula over '+a+' with labels in '+b+' and outputs indexed by '+c;
        if(nm==='Basis')return 'a basis of '+c+' over '+b+' indexed by '+a;
        if(nm==='Derivation')return 'a derivation over '+a+' from '+b+' to '+c;
        if(nm==='LinearMap')return 'a linear map over '+a+' from '+b+' to '+c;
      }
      const phrase=family(xs,d+1,true);if(phrase)return phrase;
      if(xs.some(t=>comparisons.has(t.v)||['∧','∨','↔'].includes(t.v))||quantified.has(f))return 'the condition that '+claim(xs,d+1);
      return 'an element of '+math(xs,d+1);
    }
    function binder(xs,d,english=true){
      const binds=[],phrases=[];
      if(!xs.length||d>maxDepth)return {text:flat(xs),binds};
      let pending=[];
      function add(names,typ=[],special='',domain=[]){
        if(!names.length&&special!=='class')return;
        const txt=names.map(n=>atomic(n,d+1)),str=english?join(txt):txt.join(', ');
        const inferred=typ.length?source.slice(typ[0].start,typ.at(-1).end):'';
        names.forEach(n=>{if(n.kind==='word')binds.push([n.v,inferred]);});
        if(special==='class'){
          const val=type(typ,d+1);phrases.push((str?str+' ('+val+')':val));return;
        }
        if(special&&domain.length){phrases.push(str+' '+safe(normEsc(special))+' '+math(domain,d+1));return;}
        if(!typ.length){phrases.push(str);return;}
        if(typ.length===1&&typeName(head(typ)))phrases.push(english?(txt.length>1?'types ':'type ')+str:str+' ∶ Type');
        else if(typ.length===1&&head(typ)==='Prop')phrases.push(english?(txt.length>1?'propositions ':'proposition ')+str:str+' ∶ Prop');
        else if(typ.length===1&&head(typ)==='_')phrases.push(str+' (of inferred type)');
        else if(typ[0].kind==='word'&&(typ.length===1||head(typ)==='Fin')&&head(typ)!=='Prop')phrases.push(str+' ∈ '+math(typ,d+1));
        else if(english&&typ.some(t=>comparisons.has(t.v)||t.v==='∧'||t.v==='↔'))phrases.push(str+' (a proof that '+claim(typ,d+1)+')');
        else phrases.push(str+' ∶ '+math(typ,d+1));
      }
      function flush(){if(pending.length){add(pending);pending=[];}}
      for(let i=0;i<xs.length;i++){
        const x=xs[i];
        if(x.kind==='group'&&['(','{','[','⦃'].includes(x.v)){
          flush();
          const inner=x.kids,colon=at(inner,':');
          if(x.v==='[')add(colon>0?inner.slice(0,colon):[],inner.slice(colon+1),'class');
          else if(colon>0)add(inner.slice(0,colon),inner.slice(colon+1));
          else if(inner.length){const b=binder(inner,d+1,english);phrases.push(b.text);binds.push(...b.binds);}
        } else if(x.v===':'||comparisons.has(x.v)||x.v==='in'){
          const rest=xs.slice(i+1);
          if(x.v===':')add(pending,rest);
          else add(pending,[],x.v==='in'?'∈':x.v,rest);
          pending=[];break;
        }else if(x.v!==',')pending.push(x);
      }
      flush();
      return {text:english?join(phrases):phrases.join(', '),binds};
    }
    function quant(xs,d) {
      const q=head(xs),sep=at(xs,',');
      if(sep<1)return '';
      const binders=xs.slice(1,sep),rest=xs.slice(sep+1);
      const info=binder(binders,d+1,true),body=scoped(info.binds,()=>claim(rest,d+1));
      const b=info.text||'the indicated object';
      if(q==='∀ᶠ'||q==='∃ᶠ'||q==='∀ᵐ'||q==='∃ᵐ'){
        const i=at(binders,'in'),v=i<0?math(binders,d+1):math(binders.slice(0,i),d+1),filter=i<0?'':math(binders.slice(i+1),d+1);
        if(q==='∀ᵐ')return 'for almost every '+v+(filter?' with respect to '+filter:'')+', '+body;
        if(q==='∃ᵐ')return 'on a set of positive measure'+(filter?' for '+filter:'')+', '+body;
        return (q==='∀ᶠ'?'eventually':'frequently')+(filter?' along '+filter:'')+' in '+v+', '+body;
      }
      if(q==='∀'||q==='∀ᵉ'||q==='∀ᶜ'){
        const begins=/^(?:type |proposition |a |an |the )/.test(b);
        const intro=begins?'for every choice of ':info.binds.length>1?'for all ':'for every ';
        return intro+b+', '+body;
      }
      if(q==='∃!')return 'there exists a unique '+b+' such that '+body;
      return (info.binds.length>1?'there exist ':'there exists ')+b+' such that '+body;
    }
    function claim(xs,d=0) {
      xs=unwrap(xs);
      const g=protect(xs,d,'claim');if(g!==null)return g;
      if(!xs.length)return 'the indicated condition holds';
      const f=head(xs);
      if(f==='True'&&xs.length===1)return 'the assertion is true';
      if(f==='False'&&xs.length===1)return 'a contradiction follows';
      if(quantified.has(f)){const t=quant(xs,d+1);if(t)return t;}
      if(f==='let'||f==='letI'||f==='have'||f==='haveI'){
        const p=letParts(xs);
        if(p){
          const tc=(p.kind==='letI'||p.kind==='haveI');
          const colon=at(p.lhs,':');
          const lhs=colon===0?type(p.lhs.slice(1),d+1):math(p.lhs,d+1);
          const assignment=(tc?'using ':'with ')+lhs+' given by '+math(p.value,d+1);
          return assignment+(p.rest.length?', '+scoped([[head(p.lhs),'']],()=>claim(p.rest,d+1)):'');
        }
      }
      if(f==='if'){
        const p=ifParts(xs);
        if(p)return 'if '+claim(p[0],d+1)+', then '+claim(p[1],d+1)+', and otherwise '+claim(p[2],d+1);
      }
      let pivot=-1,prec=99;
      for(let j=1;j<xs.length-1;j++){
        const v=xs[j].v;
        if(isBinding(v))break;
        const q=v==='↔'?1:v==='→'||v==='⇒'?2:v==='∨'?3:v==='∧'?4:99;
        if(q<prec){prec=q;pivot=j;}
      }
      if(pivot>0){
        const op=xs[pivot].v, left=xs.slice(0,pivot),right=xs.slice(pivot+1);
        const side=a=>{
          const x=unwrap(a),grouped=a!==x;
          const text=claim(a,d+1);
          return grouped&&(quantified.has(head(x))||x.some(t=>['↔','→','∨','∧'].includes(t.v)))?'('+text+')':text;
        };
        if(op==='→'||op==='⇒'){
          const parts=[side(left)];let tail=right;
          while(tail.length&&parts.length<14&&!isBinding(head(tail))){
            const n=tail.findIndex(t=>isBinding(t.v)||['→','⇒','↔'].includes(t.v));
            if(n<=0||!['→','⇒'].includes(tail[n].v))break;
            parts.push(side(tail.slice(0,n)));tail=tail.slice(n+1);
          }
          return 'if '+join(parts)+', then '+side(tail);
        }
        return side(left)+(op==='↔'?' if and only if ':op==='∧'?' and ':' or ')+side(right);
      }
      if(f==='¬'||f==='Not'){
        const body=unwrap(xs.slice(1));
        if(quantified.has(head(body))&&head(body)==='∃'){
          const txt=quant(body,d+1);if(txt)return txt.replace(/^there exists? /,'there exists no ');
        }
        return 'it is not the case that '+claim(body,d+1);
      }
      let ix=-1;
      for(let i=1;i<xs.length-1;i++){
        if(isBinding(xs[i].v))break;
        if(comparisons.has(xs[i].v)&&xs[i].v!=='≫'&&xs[i].v!=='≪'){ix=i;break;}
      }
      if(ix>0){
        const v=xs[ix].v;
        if(natural.has(v)){
          const a=math(xs.slice(0,ix),d+1),b=math(xs.slice(ix+1),d+1);
          if(v==='≠'&&b==='0')return a+' is nonzero';
          if(v==='='&&b==='0')return a+' vanishes';
          if(v==='='&&b==='1')return a+' equals one';
          if(v==='≤'&&a==='0')return b+' is nonnegative';
          if(v==='<'&&a==='0')return b+' is positive';
          if(v==='≥'&&b==='0')return a+' is nonnegative';
          if(v==='>'&&b==='0')return a+' is positive';
          if(v==='≤'&&b==='0')return a+' is nonpositive';
          if(v==='<'&&b==='0')return a+' is negative';
          return a+' '+natural.get(v)+' '+b;
        }
      }
      const phrase=family(xs,d+1,false);if(phrase)return phrase;
      return math(xs,d+1)+' holds';
    }
    try {
      const {nodes,deep}=lex(source);
      if(deep||nodes.length>3800)return fallback(nodes,mode);
      return mode==='claim'?claim(nodes):mode==='type'?type(nodes):math(nodes);
    }catch{
      // Keep a legible, escaped symbolic transcription even on malformed input.
      return safe(source.replaceAll(':=','≔').replaceAll('=>','↦').replace(/\bfun\b/g,'λ'))+(mode==='claim'?' holds':'');
    }
  }
  return Object.freeze({
    term:(raw,ctx)=>render(raw,ctx,'term'),
    claim:(raw,ctx)=>render(raw,ctx,'claim'),
    type:(raw,ctx)=>render(raw,ctx,'type')
  });
})();
