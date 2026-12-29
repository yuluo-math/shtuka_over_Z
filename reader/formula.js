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
  const set = s => new Set(s.split(' ').filter(Boolean));
  const comparisons = set('= ⫫ ≠ ≤ < ≥ > ∈ ∉ ⊂ ⊆ ⊃ ⊇ ⊄ ⊈ ∣ ∤ ≡ ≈ ≍ ≺ ≼ ⋖ ≤ᵐ =ᵐ ≠ᵐ =ᶠ ≤ᶠ =ᵇ =ᵒ =ᴼ =o =O =Θ ≪ ≫');
  const boolOps = set('↔ → ↦ ⇒ ∧ ∨ ⟺ ⟹');
  const quantified = set('∀ ∃ ∃! ∀ᶠ ∃ᶠ ∀ᵐ ∃ᵐ ∀ᵉ ∃ᵉ ∀ᶜ ∃ᵇ');
  const largeOps = set("∑ ∏ ∑' ∏' ∑ᶠ ∏ᶠ ∑ᶜ ∑ᵈ ∑ᵢ ∫ ∫⁻ ∮ ∫ᵒ ∫ᶜ ∬ ∭ ⋃ ⋂ ⨆ ⨅ ⨂ ⨁ ⋁ ⋀ ∐ ∏ᶜ");
  const lambdas = set('fun λ');
  const lets = set('let letI have haveI');
  const additive = set('+ - − +ᵥ -ᵥ ∪ ∩ ⊔ ⊓ ∖ \\ ⊕ ∔ ⊞ × ∘ ↦');
  const mathNames = set('𝓝 𝓟 𝓞 Γ Gal π');
  const moreArrows = {
    '→ₜ*':'continuous multiplicative homomorphism','→ₜ+':'continuous additive homomorphism',
    '→ᵣ':'equivariant ring homomorphism','→ₒ':'norm-preserving equivariant ring homomorphism',
    '→ᵥ':'equivariant field homomorphism preserving both norm and valuation','→ᵍ':'graded ring homomorphism',
    '→ₛₐ':'semilinear algebra homomorphism','→ₐc':'bialgebra homomorphism','→ₗc':'coalgebra homomorphism',
    '→A':'continuous algebra homomorphism','→ₗ⋆':'conjugate-linear map','→L⋆':'continuous conjugate-linear map',
    '→ₗ.':'partially defined linear map','→ₗᵢ⋆':'conjugate-linear isometric embedding','→ₛₗᵢ':'semilinear isometric embedding',
    '→ₚ':'positive linear map','→P':'positive continuous linear map','→ₚₗ':'polynomial law','→ᵃ':'affine map','→ᴬ':'continuous affine map',
    '→ₘ':'almost-everywhere equivalence class of almost everywhere strongly measurable maps',
    '→₁':'class of integrable functions','→₂':'class of square-integrable functions','→₁ₛ':'class of integrable simple functions',
    '→ₙ*':'multiplication-preserving map','→ₙ+':'addition-preserving map','→ₛₙₐ':'nonunital semilinear algebra homomorphism',
    '→⋆*':'star-preserving monoid homomorphism','→⋆ₐ':'star-algebra homomorphism',
    '→⋆ₙₐ':'nonunital star-algebra homomorphism','→⋆ₙ+*':'nonunital star-ring homomorphism',
    '→+*ᵍ':'graded ring homomorphism','→ₐᵍ':'graded algebra homomorphism','→r':'relation homomorphism',
    '→o':'order-preserving map','→+o':'order-preserving additive homomorphism','→*o':'order-preserving monoid homomorphism',
    '→*₀o':'order-preserving monoid homomorphism preserving zero','→+*o':'order-preserving ring homomorphism',
    '→.':'partial function','→C_c':'compactly supported continuous function','→C₀':'continuous function vanishing at infinity',
    '→ₑ':'equivariant map','→CP':'completely positive map','→L_c':'continuous linear map with the compact convergence topology',
    '→SL_c':'continuous semilinear map with the compact convergence topology','→Lₚₜ':'continuous linear map with the pointwise convergence topology',
    '→SLₚₜ':'continuous semilinear map with the pointwise convergence topology',
    '↪o':'order embedding','↪r':'relation embedding','↪ₑ':'elementary embedding',
    '≃ₜ+':'additive homeomorphism','≃A':'continuous algebra isomorphism','≃⋆ₐ':'star-algebra isomorphism',
    '≃ₐc':'bialgebra isomorphism','≃ₗc':'coalgebra isomorphism','≃ₗᵢ⋆':'conjugate-linear isometric isomorphism',
    '≃ₛₗᵢ':'semilinear isometric isomorphism','≃ₗ⋆':'conjugate-linear isomorphism','≃SL':'continuous semilinear isomorphism',
    '≃L⋆':'continuous conjugate-linear isomorphism','≃ᵃ':'affine isomorphism','≃ᴬ':'continuous affine isomorphism',
    '≃ᵐ':'measurable isomorphism','≃ᵤ':'uniform isomorphism','≃o':'order isomorphism','≃r':'relation isomorphism',
    '≃*o':'ordered monoid isomorphism','≃+o':'ordered additive monoid isomorphism','≃+*o':'ordered ring isomorphism',
    '≃.':'partial bijection','⥤ₗ':'left exact functor','⥤ᵣ':'right exact functor','⥤ₑ':'exact functor','⥤+':'additive functor',
    '⥤q':'prefunctor of quivers','⥤ᵖ':'pseudofunctor','⥤ᴸ':'lax functor','⥤ᵒᵖᴸ':'oplax functor'
  };
  const dependent = set('Π Π₀ Σ Σʼ Σ′');
  const typeArrows = set('→ ⟶ →₀ →ₗ →ₛₗ →ₐ →L →Lₗ →ₗᵢ →ₗᵤ →SL →+ →+* →* →*₀ →+₀ →ₙ+* →ₙ* →ₙₐ →ᵢ →ᵢₗ →ᵇ →ᵤ →ₘ →ᵐ ↪ ↪ₗ ↪ₐ ↪+* ↪* ↪ₒ ↪ᵢ ↪ₜ ↪ᵤ ≃ ≃ₐ ≃+* ≃ₗ ≃ₛₗ ≃ₗᵢ ≃L ≃* ≃+ ≃ₜ ≃ₜ* ≃ₒ ≃ᵢ ≃ᵤ ≅ ≌ ⥤ ⥤ₗ ⟹ ⇾');
  const coeffOps = set('⊗ ⊕ ⨂ ⨁ ⧸ ⊛ ⟶ →ₗ →L →ₐ →ₛₗ →ₗᵢ →SL ↪ₗ ↪ₐ ≃ₐ ≃ₗ ≃ₛₗ ≃ₗᵢ ≃L =ᶠ ≤ᶠ =ᵐ ≤ᵐ ≠ᵐ =ᵒ =ᴼ =o =O =Θ ≪ ≫ ⤳ ∫');
  for(const name of Object.keys(moreArrows)){typeArrows.add(name);coeffOps.add(name);}
  for(const name of ['→','→ₙₐ','↪','≃'])coeffOps.add(name);
  const prefixOps = set('↑ ↑↑ ⇑ ↥ ⇓ ↧ @ - − + ¬ √ ∂ ∇ ∆ # ! ‼ ∁ ~ 𝟙 𝟘');
  const postfixOps = set('⁻¹ ᵀ ᴴ ᶜ ᵒᵖ ˣ ᵐᵒᵖ ᵃᵒᵖ ᵒᵈ ′ ᶠ ᵖ ᵐ ₑ ₊ ₋ ᵁ ⁺ ⁻');
  const infixes = set('<| |> ↔ → ∧ ∨ ⇒ ↦ ⟺ ⟹ ⊆ ⊂ ⊇ ⊃ = ≠ ≤ ≥ < > ∈ ∉ ∣ ∤ ∪ ∩ ∖ \\ ⊓ ⊔ ⊑ ⊐ ⊕ + - − ∔ ⋆ * / • •ₗ ⬝ *ᵥ ᵥ* ⊗ ⊠ ⊞ × ∧ᵢ ‰ % ^ ^^ ** ∙ ∘ ∘ₗ ∘ₐ ≫ ≪ ≪≫ ≪≫ₗ ⋙ ⋊ ⋉ ⊚ ⊣ ⊛ ◎ ⧸ ⁄ ≈ ≍ ≡ ∼ ⊥ ≺ ≼ ⋖ ⊳ ⊳ₗ ◁ ▷ ▸ ₛ ⊲ ▷ ▷ₗ ∘ᵣ +ᵥ -ᵥ +ᵐ ⊞ₗ ×ˢ ×ᵐ ×ₗ ⁻¹\' \'\' ᶜᵐ : := , ; | .. … …< ... ↝ ⟷ ^ᵐ ∝ ↓ ↑ₗ =ᶠ ≤ᶠ =ᵐ ≤ᵐ ≠ᵐ =ᵒ =ᴼ =o =O =Θ');
  const multi = [...new Set([...comparisons,...boolOps,...quantified,...largeOps,...typeArrows,...prefixOps,...postfixOps,...infixes,'<;>','<|','|>','=>','<-','->','<->','!=','>=','<=','∑ᶠ','∏ᶠ','ᵐᵒᵖ','‖₊','!!','//','ℝ≥0∞','ℝ≥0','ℕ∞','ℝ∞','ℤᵐ⁰','...','∑ᵢ','.+','⁻¹\'','↑↑↑','∞₊','¬¬'])].filter(x=>x.length>1 && !/^[A-Za-z]/.test(x) && x!=='‖₊').sort((a,b)=>b.length-a.length);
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
      if(c==='?'&&src[i+1]==='_'){kind='word';v='_';i+=2;}
      else if(c==='"') {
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
        if(choices) for(const candidate of choices) if(src.startsWith(candidate,i)) {
          // ASCII suffixes such as the o in →o must not swallow a
          // letter of the next identifier, as in α→ordinary.
          if(/[A-Za-z]$/.test(candidate)&&/[A-Za-z0-9_]/.test(src[i+candidate.length]||''))continue;
          v=candidate;break;
        }
        if(v&&['ℝ≥0∞','ℝ≥0','ℕ∞','ℝ∞','ℤᵐ⁰'].includes(v))kind='word';
        if(!v && ((nameRe.lastIndex=i,wordHead.test(c)) || c==='«') && (match=nameRe.exec(src))) {
          kind='word';v=match[0];
          if((v==='Type'||v==='Sort')&&src[i+v.length]==='*')v+='*';
          if(v==='type_of'&&src[i+v.length]==='%')v+='%';
        }
        if((v==='=o'||v==='=O')&&src[i+v.length]!=='[')v='';
        if(!v && digit.test(c)) { numRe.lastIndex=i;match=numRe.exec(src);if(match){v=match[0];kind='number';} }
        if(!v && /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]/.test(c)) {superRe.lastIndex=i;v=superRe.exec(src)[0];kind='super';}
        if(!v && /[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎]/.test(c)) {subRe.lastIndex=i;v=subRe.exec(src)[0];kind='sub';}
        if(!v) v=c;
        i+=v.length;
      }
      previous=i;
      if(v==='=>'||v==='->'||v==='<->'||v==='!='||v==='>='||v==='<=')v=normEsc(v);
      const delimiter = v==='‖'||v==='|'||v==='∥';
      const operand=!prev||prev.v===','||prev.v==='↦'||prev.v==='then'||prev.v==='else'||prev.v==='in'||prev.v==='if'||prev.v==='¬'||(prev.kind==='op'&&infixes.has(prev.v));
      if(v===layer.end && (closes.has(v)||delimiter&&!operand)) {
        layer.node.end=i;layer.node.close=v;
        levels.pop();continue;
      }
      let isAbs=(v==='|'||v==='∥')&&(operand||(gap&&!white.test(src[i]||' ')&&prev?.v!=='with'&&prev?.v!=='match'&&src.indexOf(v,i)>=0));
      if(v==='|'&&layer.node?.v==='{'&&prev&&!layer.hasBar&&!operand){isAbs=false;layer.hasBar=true;}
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
  const isBinding = v => quantified.has(v)||lambdas.has(v)||lets.has(v)||v==='if'||v==='match'||v==='show'||v==='by';
  const isOp = t => t&&t.kind!=='group'&&(infixes.has(t.v)||typeArrows.has(t.v)||comparisons.has(t.v));
  const isPrefix = (xs,i) => i===0||isOp(xs[i-1])||prefixOps.has(xs[i-1].v);
  const basicTypes = new Map(Object.entries({
    'Type':'a type','Type*':'a type','Sort':'a sort','Sort*':'a sort','Prop':'a proposition',
    'ℕ':'a natural number',Nat:'a natural number','ℤ':'an integer',Int:'an integer','ℚ':'a rational number',Rat:'a rational number',
    'ℝ':'a real number',Real:'a real number','ℂ':'a complex number',Complex:'a complex number','ℝ≥0':'a nonnegative real number',
    NNReal:'a nonnegative real number','ℝ≥0∞':'an extended nonnegative real number',ENNReal:'an extended nonnegative real number',
    'ℝ∞':'an extended real number',EReal:'an extended real number','ℕ∞':'an extended natural number',ENat:'an extended natural number',
    'ℤᵐ⁰':'an element of the multiplicative integers with zero',Unit:'the unique point of the singleton type',PUnit:'the unique point of the singleton type',
    Empty:'an element of the empty type',PEmpty:'an element of the empty type',Bool:'a Boolean value',String:'a string',
    HeightedPlaceSystem:'a heighted place system', 'Nat.Primes':'a prime number', 'NumberField.InfinitePlace':'an infinite place',
    ProfiniteGrp:'a profinite group',Profinite:'a profinite space', 'CategoryTheory.Profinite':'a profinite space',
    'CompHaus':'a compact Hausdorff space','LightProfinite':'a light profinite space',
    Scheme:'a scheme',CommRingCat:'a commutative ring',TopCat:'a topological space',GrpCat:'a group',AddCommGrpCat:'an abelian group',
    'CategoryTheory.Cat':'a category', 'AlgebraicGeometry.Scheme':'a scheme', 'ZMod':'a ring of integers modulo a natural number'
  }));
  const typeSymbols = new Map(Object.entries({
    Nat:'ℕ',Int:'ℤ',Rat:'ℚ',Real:'ℝ',Complex:'ℂ',NNReal:'ℝ≥0',ENNReal:'ℝ≥0∞',ENat:'ℕ∞',EReal:'ℝ∞',
    'Real.pi':'π','Complex.I':'ⅈ','Real.exp':'exp','Real.log':'log','Real.sqrt':'√','Complex.exp':'exp','Complex.log':'log',
    'Nat.succ':'succ','Nat.gcd':'gcd','Nat.lcm':'lcm','Int.gcd':'gcd','Int.lcm':'lcm',
    'Set.univ':'𝕌','Finset.univ':'𝕌','Set.empty':'∅','Set.id':'id','Function.id':'id','Unit.unit':'∗',
    '⊤':'⊤','⊥':'⊥','True':'⊤','False':'⊥', 'Classical.choice':'choice','AlgebraicGeometry.Spec':'Spec',
    'WeilReal':'W(ℝ)','Matrix.det':'det','Matrix.trace':'tr','Module.finrank':'dim','Module.rank':'rank','LinearMap.ker':'ker',
    'LinearMap.range':'im','RingHom.ker':'ker','Real.sin':'sin','Real.cos':'cos','Complex.sin':'sin','Complex.cos':'cos',
    'Set.range':'im','Function.comp':'∘','Subtype.val':'val','SetLike.coe':'underlying set','algebraMap':'ι',
    'MeasureTheory.volume':'vol','MeasureTheory.MeasureSpace.volume':'vol','Real.volume':'vol',
    'Matrix.transpose':'transpose','Nat.factorial':'factorial','EuclideanSpace':'Euclidean space','Algebra.trace':'Tr','Algebra.norm':'N',
    'Real.negativePart':'negative part','id':'id','Filter.atTop':'at infinity','atTop':'at infinity','Filter.atBot':'at negative infinity','atBot':'at negative infinity',
    'Filter.cofinite':'cofinite filter','cofinite':'cofinite filter','Nat.Primes':'rational primes','AlgebraicClosure':'algebraic closure',
    'LinearMap.trace':'tr','Module.End':'End','NumberFieldGaloisGroup':'absolute Galois group','volume':'vol',
    'CommRingCat.of':'underlying ring','Set.prod':'Cartesian product','rfl':'reflexivity','inferInstance':'the given structure',
    'HeightedPlaceSystem':'heighted place system','Scheme.ΓSpecIso':'global sections isomorphism for Spec',
    'Function.LeftInverse':'left inverse','Function.RightInverse':'right inverse','IsLocalRing.maximalIdeal':'maximal ideal',
    'IsLocalRing.ResidueField':'residue field','Polynomial.X':'X','PowerSeries.X':'X','Lie.S3':'S³','Classical.choose':'chosen witness','Classical.choose_spec':'property of the chosen witness','trivial':'the immediate proof','le_rfl':'reflexivity of the order','byContradiction':'contradiction'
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
    Bot:'least element',Top:'greatest element',OrderBot:'order with a least element',
    CompactSpace:'compact space',LocallyCompactSpace:'locally compact space',T2Space:'Hausdorff space',T1Space:'T₁ space',T0Space:'T₀ space',CompleteSpace:'complete space',
    TotallyDisconnectedSpace:'totally disconnected space',ConnectedSpace:'connected space',PreconnectedSpace:'preconnected space',SecondCountableTopology:'second-countable topology',
    IsDomain:'integral domain',IsLocalRing:'local ring',IsNoetherianRing:'Noetherian ring',IsDedekindDomain:'Dedekind domain',IsPrincipalIdealRing:'principal ideal ring',
    IsDiscreteValuationRing:'discrete valuation ring',IsPrincipalIdealDomain:'principal ideal domain',IsIntegrallyClosed:'integrally closed ring',IsValuationRing:'valuation ring',
    IsAlgClosed:'algebraically closed field',IsSepClosed:'separably closed field',IsCMField:'CM field',IsTotallyReal:'totally real field',
    IsTopologicalGroup:'topological group',IsTopologicalAddGroup:'topological additive group',IsTopologicalRing:'topological ring',
    IsPreImmersion:'preimmersion',IsOpenImmersion:'open immersion',IsClosedImmersion:'closed immersion',IsImmersion:'immersion',
    StarRing:'star ring',Star:'star operation',StarMul:'multiplicative star structure',Abelian:'abelian category',
    Ranked:'ranked structure',HCone:'metric cone',RkLat:'complete valued lattice with normalized rank',
    PerfectField:'perfect field',PerfectRing:'perfect ring',RankLattice:'rank lattice',World:'world',BooleanAlgebra:'Boolean algebra',
    LinearOrderedCommGroupWithZero:'linearly ordered abelian group with zero',OrderTop:'order with a greatest element',
    OrderedRing:'ordered ring',CommGroupCat:'abelian group',TopologicalGroup:'topological group',MonoidalCategory:'monoidal category',
    IsIso:'isomorphism',Mono:'monomorphism',Epi:'epimorphism',IsIntegralClosure:'integral closure',IsCurve:'curve',IsAffine:'affine scheme',
    IsLocallyNoetherian:'locally Noetherian scheme',IsProjective:'projective object',IsScalarTower:'compatible scalar tower'
  }));
  const predicates = new Map(Object.entries({
    Continuous:'is continuous',UniformContinuous:'is uniformly continuous',Measurable:'is measurable',StronglyMeasurable:'is strongly measurable',Differentiable:'is differentiable',
    Injective:'is injective',Surjective:'is surjective',Bijective:'is bijective',StrictMono:'is strictly increasing',StrictAnti:'is strictly decreasing',
    Monotone:'is order-preserving',Antitone:'is order-reversing',Isometry:'is an isometry',IsOpenMap:'is an open map',IsClosedMap:'is a closed map',IsEmbedding:'is an embedding',
    DenseRange:'has dense image',Dense:'is dense',
    IsOpen:'is open',IsClosed:'is closed',IsCompact:'is compact',IsConnected:'is connected',IsClopen:'is both open and closed',IsConvex:'is convex',
    IsBounded:'is bounded',BddAbove:'is bounded above',BddBelow:'is bounded below',IsEmpty:'is empty',Finite:'is finite',Infinite:'is infinite',Countable:'is countable',
    Uncountable:'is uncountable',Nonempty:'is nonempty',Nontrivial:'is nontrivial',Subsingleton:'has at most one element',Pairwise:'holds pairwise',
    IsUnit:'is a unit',IsCyclic:'is cyclic',IsNilpotent:'is nilpotent',IsIrreducible:'is irreducible',Irreducible:'is irreducible',Prime:'is prime',IsPrime:'is prime',
    IsMaximal:'is maximal',IsPrincipal:'is principal',IsRadical:'is radical',IsSimple:'is simple',IsCommutative:'is commutative',
    IsAffine:'is affine',IsAffineOpen:'is an affine open subset',Smooth:'is smooth',Etale:'is étale',IsEtale:'is étale',
    Flat:'is flat',FaithfullyFlat:'is faithfully flat',IsFinite:'is finite',FiniteType:'is of finite type',FinitePresentation:'is of finite presentation',
    LocallyOfFiniteType:'is locally of finite type',LocallyOfFinitePresentation:'is locally of finite presentation',QuasiCompact:'is quasi-compact',QuasiSeparated:'is quasi-separated',
    IsQuasiFinite:'is quasi-finite',QuasiFinite:'is quasi-finite',IsDominant:'is dominant',IsSurjective:'is surjective',IsInjective:'is injective',IsIntegral:'is integral',
    IsElliptic:'is elliptic',IsInvertible:'is invertible',IsGalois:'is Galois',IsSeparable:'is separable',IsAlgebraic:'is algebraic',IsTotallyReal:'is totally real',
    IsRamified:'is ramified',IsArchimedean:'is Archimedean',IsReal:'is real',IsComplex:'is complex',IsIso:'is an isomorphism',
    IsHaarMeasure:'is a Haar measure',IsAddHaarMeasure:'is an additive Haar measure',IsProbabilityMeasure:'is a probability measure',IsFiniteMeasure:'is a finite measure',
    SigmaFinite:'is σ-finite',HasCompactSupport:'has compact support',ContinuousAt:'is continuous',Integrable:'is integrable',Summable:'is summable',
    IsCauchy:'is Cauchy',CauchySeq:'is a Cauchy sequence',IsClosedUnderMatrices:'is closed under matrices',IsFlat:'is flat',IsSubcone:'is a subcone',
    IsZero:'is zero',IsSquare:'is a square',Even:'is even',Odd:'is odd',Positive:'is positive',IsPositive:'is positive',IsSelfAdjoint:'is self-adjoint',
    IsDiagonal:'is diagonal',IsSymm:'is symmetric',IsHermitian:'is Hermitian',IsPositiveDefinite:'is positive definite',PosDef:'is positive definite',
    PosSemidef:'is positive semidefinite',IsIdempotentElem:'is idempotent',CharZero:'has characteristic zero',NoZeroDivisors:'has no zero divisors',
    IsUltrametricDist:'has an ultrametric distance',CompleteSpace:'is complete',CompactSpace:'is compact',DecidableEq:'has decidable equality',IsNoetherian:'is Noetherian',
    IsArtinianRing:'is an Artinian ring',IsArtinian:'is Artinian',IsJacobsonRing:'is a Jacobson ring',IsIntegrallyClosed:'is integrally closed',
    IsLocalizationAtPrime:'is a localization at a prime ideal',IsFiniteLength:'has finite length',IsSimpleModule:'is simple',
    IsOpenEmbedding:'is an open embedding',NoetherianSpace:'is Noetherian as a topological space',IsPreconnected:'is preconnected',
    IsHausdorff:'is Hausdorff',IsUniformInducing:'is uniformly inducing',IsNonarchimedean:'is nonarchimedean',Hadamard:'is a Hadamard space',
    NormedStarGroup:'has norm preserved by the star operation',ContinuousMul:'has continuous multiplication',ContinuousAdd:'has continuous addition',
    ContinuousInv:'has continuous inversion',ContinuousNeg:'has continuous negation',ContinuousStar:'has a continuous star operation',
    IsTopologicalSemiring:'is a topological semiring',IsTopologicalMonoid:'is a topological monoid',IsTopologicalAddMonoid:'is a topological additive monoid',
    IsSubsingleton:'has at most one element',IsSimpleGroup:'is a simple group',IsSolvable:'is solvable',IsNormal:'is normal',
    IsQuotientMap:'is a quotient map',IsCoreducible:'is coreducible',IsHomeomorph:'is a homeomorphism',IsProper:'is proper',
    IsQuasiCompact:'is quasi-compact',IsQuasiSeparated:'is quasi-separated',IsFiniteType:'is of finite type',IsOpenImmersion:'is an open immersion',
    IsClosedImmersion:'is a closed immersion',IsSeparated:'is separated',IsUnramified:'is unramified',IsReduced:'is reduced',
    IsLocallyClosed:'is locally closed',IsPreirreducible:'is preirreducible',IsGeometricallyConnected:'is geometrically connected',
    GeometricallyConnected:'is geometrically connected',GeometricallyReduced:'is geometrically reduced',GeometricallyIrreducible:'is geometrically irreducible',
    IsIntegralScheme:'is an integral scheme',IsMonic:'is monic',IsEpimorphism:'is an epimorphism',IsMonomorphism:'is a monomorphism',
    IsContinuous:'is continuous',AEStronglyMeasurable:'is almost everywhere strongly measurable',AEMeasurable:'is almost everywhere measurable',
    IsSemisimpleRepresentation:'is semisimple',IsIrreducibleRepresentation:'is irreducible',IsNumberFieldGaloisRepresentation:'is a continuous Galois representation unramified at all but finitely many finite places',
    IsGaloisRep:'satisfies the Galois representation conditions',NeBot:'is a nontrivial filter',NeTop:'is different from the top element',
    IsLocalHom:'is a local homomorphism',NeZero:'is nonzero',IsMulRightInvariant:'is right-invariant under multiplication',
    IsMulLeftInvariant:'is left-invariant under multiplication',IsAddRightInvariant:'is right-invariant under addition',
    IsAddLeftInvariant:'is left-invariant under addition',IsAffineHom:'is an affine morphism',IsRegularLocalRing:'is a regular local ring',
    Normal:'is normal',IsOpenNormal:'is open and normal',IsTotallyComplex:'is totally complex',IsPerfect:'is perfect',
    IsCenter:'is the center',PreservesFiniteLimits:'preserves finite limits',PreservesFiniteColimits:'preserves finite colimits',
    IsClosedEmbedding:'is a closed embedding',Mono:'is a monomorphism',Epi:'is an epimorphism',IsIntegralDomain:'is an integral domain',
    IsProperMap:'is a proper map',IsDiscrete:'is discrete',SFinite:'is s-finite',IsCompactlyGeneratedSpace:'is compactly generated',
    IsBoundedUnder:'is bounded',IsLowerSet:'is a lower set',IsUpperSet:'is an upper set',IsDirected:'is directed',
    IsStrongLimit:'is a strong limit',IsRegular:'is regular',IsDedekindDomain:'is a Dedekind domain',IsLocalRing:'is a local ring',
    IsNoetherianRing:'is a Noetherian ring',IsDiscreteValuationRing:'is a discrete valuation ring',IsPrincipalIdealRing:'is a principal ideal ring',
    IsPerfectoid:'is perfectoid',IsCompactOpen:'is compact and open',IsPGroup:'is a p-group',MeasurableSet:'is measurable',
    ContDiff:'is continuously differentiable',DifferentiableOn:'is differentiable',ContinuousLinearMap:'is a continuous linear map',
    IsStrictlyPositive:'is strictly positive',IsSquarefree:'is squarefree',Squarefree:'is squarefree',IsFiniteSet:'is finite',
    NonemptyInterior:'has nonempty interior',Monic:'is monic',Separable:'is separable',IsSemisimple:'is semisimple',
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
    '≅':'isomorphism','≌':'equivalence of categories','⥤':'functor','⥤ₗ':'linear functor','⟹':'natural transformation','⇾':'natural transformation',...moreArrows
  }));
  const wrappers = new Map(Object.entries({
    'Set':'a subset of','Finset':'a finite subset of','Multiset':'a multiset of elements of','List':'a list of elements of','Array':'an array of elements of',
    'Filter':'a filter on','Ideal':'an ideal of','PrimeSpectrum':'a point of the prime spectrum of','MaximalSpectrum':'a maximal ideal of',
    'HeightOneSpectrum':'a height-one prime of','InfinitePlace':'an infinite place of','FinitePlace':'a finite place of','Subgroup':'a subgroup of',
    'AddSubgroup':'an additive subgroup of','Submonoid':'a submonoid of','Subring':'a subring of',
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
    'ValuationSubring':'a valuation subring of','Place':'a place of','Clopens':'a clopen subset of','PrimeDivisors':'a prime divisor of',
    'ResidueField':'an element of the residue field of','RingOfIntegers':'an algebraic integer in','PadicAlgCl':'an element of the algebraic closure of the field of adic numbers for',
    'NumberFieldGaloisGroup':'an element of the absolute Galois group of','RepresentationTheory':'a representation theory for',
    'Subrepresentation':'a subrepresentation of','ModuleCat':'a module over','AddSubmonoid':'an additive submonoid of',
    'GradedRing':'a graded ring on','NumberField':'a number field structure on'
  }));
  const simpleDomains=set('ℕ ℤ ℚ ℝ ℂ ℝ≥0 ℝ≥0∞ ℕ∞ ℝ∞ Nat Int Rat Real Complex NNReal ENNReal EReal ENat');
  const implicitNames=set('Type Type* Prop Sort Sort* fun by have let else then if match with return in do show from inferInstance rfl _');
  const prettify = s=>s.replace(/^_root_\./,'').replace(/^«|»$/g,'').replace(/_+/g,' ').replace(/([a-z\d])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2').replace(/\s+/g,' ').trim();
  const short = s=> /^[\p{L}\p{Nl}](?:[0-9₀-₉'′″]*)$/u.test(s);
  const article = s => (/^(?:[aeiou]|[A-Z](?:[- ]|$))/i.test(s)&&!/^(?:uni(?:t|v|f)|one|eu|u[- ]|Y[- ]|X[- ])/i.test(s)?'an ':'a ')+s;
  const typeName = s=>/^(?:Type|Sort)(?:\*)?$/.test(s);
  const structures = set('Field DivisionRing CommRing Ring CommSemiring Semiring Group CommGroup AddGroup AddCommGroup AddMonoid AddCommMonoid Monoid CommMonoid GroupWithZero CommGroupWithZero NormedField NontriviallyNormedField NormedAddCommGroup SeminormedAddCommGroup NormedRing NormedCommRing NormedDivisionRing LinearOrder PartialOrder Preorder CompleteLinearOrder Lattice CompleteLattice MetricSpace PseudoMetricSpace MeasurableSpace TopologicalSpace UniformSpace MeasureSpace Category SmallCategory LargeCategory Fintype T2Space OrderedRing');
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
    '⫫':'is apart from','∈':'belongs to','∉':'does not belong to','⊆':'is contained in','⊇':'contains','⊂':'is a proper subset of','⊃':'properly contains',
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
    function ref(s,label,preferLabel=false) {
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
      const open=refCache.get(s);return open?open.open+(preferLabel?label:open.title||label)+'</a>':label;
    }
    function simpleName(s){
      if(!s)return '';
      if(s==='_')return '<span class="math-implicit" title="Determined by the surrounding expression">⋯</span>';
      if(s==='·')return '·';
      if(mathNames.has(s))return safe(s);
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
      if(/^[ℕℤℚℝℂ𝕂]_$/.test(s))return safe(s.slice(0,-1))+primes+extra;
      if(/^[ℕℤℚℝℂ𝕂]$/u.test(s))return safe(s)+primes+extra;
      if(short(s))return italic(safe(s))+primes+extra;
      if(/^[\p{L}][_]([\p{L}\d]{1,5})$/u.test(s))return italic(safe(s.split('_')[0]))+sub(safe(s.split('_')[1]))+primes+extra;
      if(known(s)&&s.length<15)return italic(safe(s))+primes+extra;
      if(isNum(s))return safe(s)+primes+extra;
      const clean=prettify(s);
      return (clean?safe(clean):safe(s))+primes+extra;
    }
    function projection(text,part,base='') {
      if(!text)return simpleName(part);
      if(/^\d+$/.test(part)||part==='fst'||part==='snd')return 'π'+sub(safe(part==='fst'?'1':part==='snd'?'2':part))+'('+text+')';
      if(part==='symm'){
        const tp=asText(named.get(base)||types.get(base));
        return /(?:≃|≅|Equiv|Iso\b|Homeomorph)/.test(tp)?text+sup('−1'):'reverse('+text+')';
      }
      if(part==='transpose')return text+sup('T');
      if(part==='conjTranspose')return text+sup('H');
      if(part==='card')return '#('+text+')';
      if(part==='op'||part==='unop')return text+sup(part);
      const names={det:'det',ker:'ker',range:'im',re:'Re',im:'Im',charpoly:'charpoly',natDegree:'deg',trace:'tr',abs:'abs',norm:'norm',
        toString:'string',toNat:'natural value',val:'val',carrier:'carrier',asIdeal:'ideal',obj:'object',coeff:'coeff',
        inv:'inverse',Sub:'Sub',Boxes:'Boxes',Hom:'Hom',Opens:'opens',presheaf:'presheaf',Modules:'modules',top:'top'};
      const label=Object.hasOwn(names,part)?names[part]:simpleName(part);
      if(['Sub','Boxes','Hom','Map','map','eval','comp','toFun','label','ι','char','frob'].includes(part)||short(part))return label+sub(text);
      return label+'('+text+')';
    }
    function sym(s) {
      s=s.replace(/^_root_\./,'');
      if(!s)return '';
      if(known(s)&&!s.includes('.'))return simpleName(s);
      if(typeSymbols.has(s)&&!known(s))return ref(s,safe(typeSymbols.get(s)));
      const ns=s.split('.');
      const tail=ns.at(-1);
      let text='';
      if(ns.length===1)text=simpleName(s);
      else if(known(ns[0])||short(ns[0])||/^\d+$/.test(tail)||ns[0]===''){
        text=ns[0]?simpleName(ns[0]):'';
        for(let i=1;i<ns.length;i++)text=projection(text,ns[i],i===1?ns[0]:'');
      }else text=ns.map(simpleName).join(' . ');
      return ref(s,text);
    }
    function displayToken(t){
      if(t.kind==='rendered')return t.html;
      if(t.kind==='word'&&!postfixOps.has(t.v))return sym(t.v);
      if(t.kind==='number')return safe(t.v.replace(/_/g,''));
      if(t.kind==='string')return '“'+safe(t.v.slice(1,t.v.endsWith('"')?-1:undefined))+'”';
      if(t.kind==='super')return sup(safe(fixDigits(t.v,true)));
      if(t.kind==='sub')return sub(safe(fixDigits(t.v)));
      if(t.v==='⁻¹')return sup('−1');
      if(t.v==='ₑ')return sub('e');
      if(t.v==='*ᵥ'||t.v==='ᵥ*')return '·'+sub('v');
      if(t.v==='ˣ')return sup('×');
      if(t.v==='ᵀ'||t.v==='ᴴ'||t.v==='ᶜ')return sup(t.v==='ᵀ'?'T':t.v==='ᴴ'?'H':'c');
      if(t.v==='ᵒᵖ'||t.v==='ᵐᵒᵖ'||t.v==='ᵃᵒᵖ'||t.v==='ᵒᵈ')return sup('op');
      if(t.kind==='word')return sym(t.v);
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
        else if(t.v==='letI'||t.v==='haveI')out.push('using the instance ');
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
    function separated(xs) {
      const result=[];let start=0,pending=0,match=0;
      for(let i=0;i<xs.length;i++){
        const x=xs[i];
        if(x.kind==='group')continue;
        if(quantified.has(x.v)||largeOps.has(x.v)){pending++;continue;}
        if(x.v==='match'){match++;continue;}
        if(match&&x.v==='with'){match--;continue;}
        if(x.v!==','||match)continue;
        if(pending){pending--;continue;}
        if(i>start)result.push(xs.slice(start,i));
        start=i+1;
      }
      if(start<xs.length)result.push(xs.slice(start));
      return result;
    }
    function group(t,d,asArg=false) {
      const xs=t.kids,op=t.v;
      if(d>=maxDepth)return flat([t]);
      if(!xs.length)return op==='('? '∗':safe(op+t.close);
      if(op==='{'||op==='⦃'){
        const first=at(xs,':=');
        if(first===1&&xs[0].kind==='word'){
          const indexes=[0];
          const col=x=>x.start-1-source.lastIndexOf('\n',x.start-1);
          for(let j=2;j<xs.length-1;j++){
            if(xs[j].kind!=='word'||xs[j+1].v!==':=')continue;
            if(xs[j-1].v===','||source.slice(xs[j-1].end,xs[j].start).includes('\n')&&col(xs[j])<=col(xs[0]))indexes.push(j);
          }
          if(indexes.length>1)return '{'+indexes.map((j,k)=>{
            const end=indexes[k+1]||xs.length,tail=xs.slice(j+2,xs[end-1].v===','?end-1:end);
            return sym(xs[j].v)+' ≔ '+math(tail,d+1);
          }).join(', ')+'}';
        }
        const bar=at(xs,'|'), dual=at(xs,'//');
        if(dual>0||bar>0){
          const pos=dual>0?dual:bar;
          const domain=xs.slice(0,pos),rest=xs.slice(pos+1);
          const bound=binder(domain,d+1,false);
          return '{'+bound.text+' ∣ '+scoped(bound.binds,()=>math(rest,d+1))+'}';
        }
        const withIx=at(xs,'with');
        if(withIx>=0)return '{'+math(xs.slice(0,withIx),d+1)+' with '+math(xs.slice(withIx+1),d+1)+'}';
      }
      if(at(xs,',')>=0&&['(','⟨','[','{','⟪'].includes(op)){
        const parts=separated(xs);
        if(parts.length>1)return safe(op)+parts.map(p=>math(p,d+1)).join(', ')+safe(t.close);
      }
      if(op==='('&&asArg&&at(xs,':=')>0)return math(xs,d+1);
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
        if(t.v==='.'&&xs[end]?.kind==='word'&&!xs[end].gap)end++;
        if(prefixOps.has(t.v)&&end<xs.length){
          while(end<xs.length&&prefixOps.has(xs[end].v))end++;
          if(end<xs.length)end++;
        }
        while(end<xs.length){
          if(xs[end].v==='.'&&xs[end+1]&&!xs[end].gap){end+=2;continue;}
          if((xs[end].v==='['||xs[end].v==='⟦'||xs[end].v==='(')&&!xs[end].gap){end++;continue;}
          if(xs[end].kind==='word'&&/^_[\p{L}]/u.test(xs[end].v)&&!xs[end].gap&&xs[end-1].v==='⟪'){end++;continue;}
          if(postfixOps.has(xs[end].v)||xs[end].kind==='sub'||xs[end].kind==='super'){end++;continue;}
          break;
        }
        a.push(xs.slice(i,end));i=end;
      }
      return a;
    }
    function app(xs,d) {
      const parts=argumentsOf(xs);
      if(parts.length<2||!['word','group','rendered'].includes(parts[0][0].kind)&&head(parts[0])!=='.')return '';
      const f=head(parts[0]), n=parts.length-1,t=parts[0][0];
      const args=parts.slice(1).map(p=>p.length===1?atomic(p[0],d+1,true):math(p,d+1));
      const [a,b,c,h]=args;
      if(parts[0].length>1){
        const prefix=parts[0];
        if(head(prefix)==='.'&&prefix.length===2&&prefix[1].v==='of'&&n===1)return 'of('+a+')';
        return math(prefix,d+1)+'('+args.join(', ')+')';
      }
      if(!known(f)){
        if(n===1){
          if(f==='WeilGroup')return 'W(ℚ'+sub(a)+')';
          if(f==='NumberFieldGaloisGroup')return 'G'+sub(a);
          if(f==='PadicAlgCl')return 'alg.cl.('+('ℚ'+sub(a))+')';
          if(f==='AlgebraicClosure')return 'alg.cl.('+a+')';
          if(f==='ResidueFieldSize')return '#κ('+a+')';
          if(f==='Fact.mk')return 'the fact supplied by '+a;
          if(f==='Nat.Primes')return 'Primes('+a+')';
          if(f==='IsLocalRing.maximalIdeal')return '𝔪'+sub(a);
          if(f==='IsLocalRing.ResidueField')return 'κ('+a+')';
          if(f==='Real.norm'||f==='Complex.norm')return '‖'+a+'‖';
          if(f==='CommRingCat.of'||f==='ModuleCat.of')return 'of('+a+')';
          if(f==='type_of%')return 'the proposition proved by '+a;
          if(f==='Matrix.of')return 'matrix('+a+')';
          if(f==='Fintype.card'||f==='Nat.card'||f==='Set.ncard'||f==='Set.encard'||f==='Finset.card')return '#('+a+')';
          if(f==='Real.sqrt')return '√('+a+')';
          if(f==='abs'||f==='Int.natAbs'||f==='Complex.abs')return '|'+a+'|';
          if(f==='norm')return '‖'+a+'‖';
          if(f==='Nat.factorial')return '('+a+')!';
          if(f==='Nat.succ')return '('+a+' + 1)';
          if(f==='Nat.cast'||f==='Int.cast'||f==='Rat.cast'||f==='NNReal.toReal')return '↑('+a+')';
          if(f==='ENNReal.toReal')return 'real part with ∞ sent to 0 ('+a+')';
          if(f==='Set'||f==='Finset')return (f==='Set'?'𝒫':'𝒫'+sub('fin'))+'('+a+')';
          if(f==='Polynomial')return a+'[X]';
          if(f==='PowerSeries')return a+'⟦X⟧';
          if(f==='ZMod')return 'ℤ/'+(unwrap(parts[1]).some(isOp)?'('+a+')':a)+'ℤ';
          if((f==='Spec'||f==='AlgebraicGeometry.Spec')&&head(unwrap(parts[1]))==='.'){
            const u=unwrap(parts[1]);
            if(u[1]?.v==='of'&&u.length>2)return 'Spec('+math(u.slice(2),d+1)+')';
          }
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
          if(/^Finset\.I[oc][oc]$/.test(f))return (f.at(-2)==='c'?'[':'(')+a+', '+b+(f.at(-1)==='c'?']':')')+sub('fin');
          if(f==='Set.image')return a+'['+b+']';
          if(f==='Module.End'||f==='LinearMap.End')return 'End'+sub(a)+'('+b+')';
          if(f==='Nat.choose')return 'binom('+a+', '+b+')';
          if(f==='Nat.gcd'||f==='Int.gcd')return 'gcd('+a+', '+b+')';
          if(f==='Set.preimage')return a+sup('−1')+'['+b+']';
          if(f==='Function.comp')return a+' ∘ '+b;
          if(f==='Module.finrank'||f==='finrank'||f==='Module.rank'||f==='Submodule.span'||f==='Algebra.trace'||f==='Algebra.norm')return (appTerms.get(f)||'dim')+sub(a)+'('+b+')';
          if(f==='algebraMap')return 'ι'+sub(a+' → '+b);
          if(f==='Matrix.mulVec')return a+' '+b;
          if(f==='Matrix.vecMul')return a+' '+b;
          if(['GL','SL','Matrix.GeneralLinearGroup','Matrix.SpecialLinearGroup','Matrix.unitaryGroup','Matrix.specialUnitaryGroup','Matrix.orthogonalGroup','Matrix.specialOrthogonalGroup'].includes(f)){
            const symbol=({GL:'GL',SL:'SL','Matrix.GeneralLinearGroup':'GL','Matrix.SpecialLinearGroup':'SL','Matrix.unitaryGroup':'U','Matrix.specialUnitaryGroup':'SU','Matrix.orthogonalGroup':'O','Matrix.specialOrthogonalGroup':'SO'})[f];
            const ix=unwrap(parts[1]),index=head(ix)==='Fin'&&ix.length===2?atomic(ix[1],d+1,true):a;
            return symbol+sub(index)+'('+b+')';
          }
          if(f==='MvPolynomial')return b+'[X'+sub('i')+' ∣ i ∈ '+a+']';
          if(f==='dist')return 'd('+a+', '+b+')';
          if(f==='edist')return 'd'+sub('∞')+'('+a+', '+b+')';
        }
        if(n===3){
          if(f==='LinearMap.trace')return 'tr'+sub(a+', '+b)+'('+c+')';
          if(f==='Algebra.trace'||f==='Algebra.norm')return (f==='Algebra.trace'?'Tr':'N')+sub(b+' / '+a)+'('+c+')';
          if(f==='Representation')return 'Rep'+sub(a)+'('+b+', '+c+')';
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
      const functor=t.kind==='group'||t.kind==='rendered'?atomic(t,d+1):(!known(f)&&appTerms.has(f)?ref(f,appTerms.get(f)):sym(f));
      return functor+'('+args.join(', ')+')';
    }
    function letParts(xs){
      const eq=at(xs,':=');
      if(eq<1)return null;
      let end=at(xs,';',eq+1);
      const col=x=>x.start-1-source.lastIndexOf('\n',x.start-1);
      for(let j=eq+2;j<(end<0?xs.length:end);j++){
        if(!source.slice(xs[j-1].end,xs[j].start).includes('\n'))continue;
        if(isOp(xs[j-1])||isOp(xs[j])||['then','else','by','in'].includes(xs[j-1].v)||['then','else'].includes(xs[j].v))continue;
        if(lets.has(xs[j].v)||col(xs[j])<=Math.max(col(xs[0]),col(xs[eq+1]))){end=j;break;}
      }
      const value=xs.slice(eq+1,end<0?undefined:end);
      const rest=end<0?[]:xs.slice(end+(xs[end]?.v===';'?1:0));
      return {lhs:xs.slice(1,eq),value,rest,kind:head(xs)};
    }
    function withLet(p,d,asClaim,asType=false){
      const tc=(p.kind==='letI'||p.kind==='haveI'),colon=at(p.lhs,':'),anonymous=!p.lhs.length||colon===0||head(p.lhs)==='_';
      const tp=colon>=0?p.lhs.slice(colon+1):[],rawTp=tp.length?source.slice(tp[0].start,tp.at(-1).end):'';
      const names=p.lhs.slice(0,colon<0?undefined:colon),varName=anonymous?'':head(p.lhs);
      const desc=anonymous?(tp.length?type(tp,d+1):tc?'the structure':'the value'):math(names,d+1)+(tp.length?' ∶ '+math(tp,d+1):'');
      const given=math(p.value,d+1);
      let assignment=tc?'using '+desc+' supplied by '+given:anonymous?'with '+desc+' supplied by '+given:'with '+desc+' = '+given;
      if(tc&&anonymous&&!tp.length&&head(p.value)==='Fact.mk'&&p.value.length>1){
        const witness=unwrap(p.value.slice(1));
        const base=witness.length===1?head(witness).match(/^([^.]+)\.(?:2|property)$/u)?.[1]:'';
        const domain=base?asText(named.get(base)??types.get(base)).trim():'';
        assignment=(domain==='Nat.Primes')?'using the primality of '+sym(base):'using '+math(witness,d+1)+' as a fact';
      }
      if(!p.rest.length)return assignment;
      const result=scoped([[varName,rawTp]],()=>asType?type(p.rest,d+1):asClaim?claim(p.rest,d+1):math(p.rest,d+1));
      return asType?result+' ('+assignment+')':asClaim?assignment+', '+result:'('+result+', '+assignment+')';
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
    // The finite sum and product take a body of precedence 67. An
    // integral takes a body of precedence 60, then an optional measure.
    // In particular, relations inside a summation binder belong to that
    // binder, and do not form the main assertion of the theorem.
    function bigSpan(xs,i,depth=0) {
      const op=xs[i]?.v,sep=at(xs,',',i+1);
      if(sep<0||depth>maxDepth)return {sep:-1,end:i+1,measure:-1};
      const integral=op.startsWith('∫')||op==='∮',tight=op.startsWith('∑')||op.startsWith('∏')||op==='∫ᶜ';
      let j=sep+1,measure=-1;
      for(;j<xs.length;j++){
        const x=xs[j],v=x.v;
        if(x.kind==='group')continue;
        if(largeOps.has(v)){
          const span=bigSpan(xs,j,depth+1);
          if(span.sep>j){j=span.end-1;continue;}
        }
        if(isBinding(v)){j=xs.length;break;}
        if(v==='∂'){
          if(!integral||measure>=0)break;
          measure=j;continue;
        }
        if(j<=sep+1||j===measure+1)continue;
        if((comparisons.has(v)&&v!=='≫'&&v!=='≪')||boolOps.has(v)||typeArrows.has(v)||v===':'||v===';'||v===','||v===':=')break;
        if((tight||measure>=0)&&additive.has(v)&&!isPrefix(xs,j))break;
      }
      return {sep,end:j,measure};
    }
    function big(xs,d){
      const op=head(xs),{sep,end,measure:by}=bigSpan(xs,0);
      if(sep<0||end<=sep+1)return '';
      const params=xs.slice(1,sep),body=xs.slice(sep+1,by<0?end:by);
      let answer='';
      if(op.startsWith('∫')||op==='∮'){
        const ix=at(params,'in'),lo=ix>0?params.slice(ix+1):[];
        const dots=at(lo,'..'),typed=params.slice(0,ix>0?ix:undefined),colon=at(typed,':');
        const variable=math(typed.slice(0,colon>0?colon:undefined),d+1);
        const dom=colon>0?math(typed.slice(colon+1),d+1):'';
        const label=dots>0?sub(math(lo.slice(0,dots),d+1))+sup(math(lo.slice(dots+1),d+1)):lo.length?sub(math(lo,d+1)):dom?sub(dom):'';
        const measure=by>=0?' d'+math(xs.slice(by+1,end),d+1):'';
        let integrand=math(body,d+1);
        if(body.some((x,k)=>k>0&&additive.has(x.v)))integrand='('+integrand+')';
        answer=safe(op)+label+' '+integrand+(measure?measure+'('+variable+')':' d'+variable);
      }else{
        const withIx=at(params,'with');
        const bound=withIx<1?math(params,d+1):math(params.slice(0,withIx),d+1)+', '+math(params.slice(withIx+1),d+1);
        const glyph=op==="∑'"?'∑':op==="∏'"?'∏':safe(op);
        answer=glyph+sub(bound)+(op.endsWith("'")?sup('∞'):'')+' '+math(body,d+1);
      }
      return end===xs.length?answer:math([{kind:'rendered',html:answer,v:'',gap:false},...xs.slice(end)],d+1);
    }
    function math(xs,d=0) {
      if(!xs.length)return '…';
      const guarded=protect(xs,d);if(guarded!==null)return guarded;
      if(xs.length===1&&xs[0].v==='by')return 'the indicated proof';
      if(xs.length===1)return atomic(xs[0],d+1);
      const f=head(xs);
      if(lets.has(f)){const p=letParts(xs);if(p)return withLet(p,d,false);}
      if(f==='if'){
        const p=ifParts(xs);if(p)return '('+math(p[1],d+1)+' if '+math(p[0],d+1)+', '+math(p[2],d+1)+' otherwise)';
      }
      if(f==='by')return 'a proof by '+evidence(xs.slice(1),d+1);
      if(f==='show'){
        const from=at(xs,'from'),by=at(xs,'by'),i=from>0?from:by;
        if(i>1)return 'the assertion that '+claim(xs.slice(1,i),d+1)+(from>0?', by '+math(xs.slice(i+1),d+1):', by '+evidence(xs.slice(i+1),d+1));
      }
      if(f==='match'){
        const i=at(xs,'with');
        if(i>1){
          const branches=pieces(xs.slice(i+1),'|').filter(p=>p.length);
          if(branches.length&&branches.every(p=>at(p,'↦')>0)){
            const alternatives=branches.map(p=>{const j=at(p,'↦');return math(p.slice(j+1),d+1)+' for '+math(p.slice(0,j),d+1);});
            return '(according to '+math(xs.slice(1,i),d+1)+', '+join(alternatives)+')';
          }
        }
      }
      if(f==='fun'||f==='λ'){
        const sep=at(xs,'↦');if(sep>0){const b=binder(xs.slice(1,sep),d+1,false);return '('+b.text+' ↦ '+scoped(b.binds,()=>math(xs.slice(sep+1),d+1))+')';}
      }
      if(quantified.has(f)||dependent.has(f)){
        const sep=binderComma(xs);if(sep>0){const b=binder(xs.slice(1,sep),d+1,false);return safe(f)+' '+b.text+', '+scoped(b.binds,()=>math(xs.slice(sep+1),d+1));}
      }
      if(largeOps.has(f)){const z=big(xs,d);if(z)return z;}
      let main=-1,priority=100;
      for(let i=0;i<xs.length;i++){
        const v=xs[i].v;
        if(i>0&&isBinding(v))break;
        if(xs[i].kind==='group')continue;
        if((i===0||i===xs.length-1)&&v!==',')continue;
        const q=v===';'?0:v===','?1:v===':='?2:v===':'?3:v==='<|'||v==='|>'?3.5:v==='↔'?4:typeArrows.has(v)||v==='↦'?5:v==='∨'?6:v==='∧'?7:comparisons.has(v)&&v!=='≫'&&v!=='≪'?8:100;
        if(q<priority){main=i;priority=q;}
        if(largeOps.has(v)&&i===0)break;
        if(largeOps.has(v)&&i>0)break;
      }
      if(main>=0) {
        const v=xs[main].v;
        if(v==='<|'||v==='|>'){
          const left=math(xs.slice(0,main),d+1),right=math(xs.slice(main+1),d+1);
          return v==='<|'?left+'('+right+')':right+'('+left+')';
        }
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
            if(p[j-1].v.endsWith('_')||p[j-1].v==='𝓝')value+=sub(b);
            else value+='['+b+']';
          } else if(v==='.'&&next&&!x.gap){
            j++;
            if(next.v==='{')value+=sup(math(next.kids,d+1));
            else if(next.kind==='word'||next.kind==='number'){
              const parts=next.v.split('.');
              for(const part of parts)value=projection(value,part);
            }else value+=' . '+atomic(next,d+1);
          } else if(v==='.'&&next&&j===0&&next.kind==='word'){
            value=displayToken(next);j++;
          } else if(x.kind==='word'&&/^_[\p{L}]/u.test(v)&&!x.gap&&p[j-1]?.v==='⟪'){
            value+=sub(sym(v.slice(1)));
          } else {
            const item=atomic(x,d+1,v==='('&&next?.v==='.');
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
          let k=i+1;
          for(;k<xs.length;k++){
            const a=xs[k];
            if(a.kind==='group')continue;
            if(isBinding(a.v)||largeOps.has(a.v)){k=xs.length;break;}
            if(a.v==="⁻¹'"||a.v==="''"||a.v==='^')continue;
            if(isOp(a)&&k>i+1)break;
          }
          flush(i);out.push((v==="⁻¹'"?sup('−1'):'')+'['+math(xs.slice(i+1,k),d+1)+']');
          i=k-1;pos=k;continue;
        }
        if(x.kind==='group')continue;
        const unary=(v==='-'||v==='−'||v==='+'||v==='⊥')&&(i===0||isPrefix(xs,i)||i===xs.length-1);
        if(unary)continue;
        if(v==='^'&&i>pos&&xs[i+1]){
          flush(i);
          let k=i+1;
          for(;k<xs.length;k++){
            const token=xs[k];
            if(token.kind==='group')continue;
            if(isBinding(token.v)||largeOps.has(token.v)){k=xs.length;break;}
            if(token.v==='^')continue;
            if(prefixOps.has(token.v)&&(k===i+1||isPrefix(xs,k)))continue;
            if(isOp(token)||token.v==='in'||token.v==='then'||token.v==='else'||token.v==='∂')break;
          }
          if(k===i+1)k++;
          const e=xs.slice(i+1,k);
          out.push(sup(e.length===1?atomic(e[0],d+1,true):math(e,d+1)));
          i=k-1;pos=k;continue;
        }
        if((isOp(x)||v==='in'||v==='then'||v==='else'||v==='∂')&&i>0&&i+1<xs.length){
          flush(i);let sym=safe(normEsc(v));
          if(coeffOps.has(v)&&xs[i+1].v==='['&&!xs[i+1].gap){sym+=sub(math(xs[i+1].kids,d+1));i++;}
          if(v==='in')sym='∈';
          if(v==='*ᵥ'||v==='ᵥ*')sym='·'+sub('v');
          out.push(' '+sym+' ');pos=i+1;
        }
      }
      flush(xs.length);
      return out.join('');
    }
    function evidence(xs,d) {
      if(!xs.length)return 'the stated conditions';
      if(d>maxDepth||xs.length>1800)return flat(xs);
      const groups=[];let start=0,adverb='';
      const starts=set('simp simp_all simpa rw rwa exact apply refine have let obtain rcases subst intro intros constructor ext funext cases decide omega linarith nlinarith ring ring_nf positivity aesop grind trivial contradiction rfl norm_num norm_cast change show by_cases by_contra induction fin_cases split assumption infer_instance exact_mod_cast congr congrm all_goals first');
      function finish(j){
        if(j>start)groups.push({args:xs.slice(start,j),adverb});
        start=j;adverb='';
      }
      for(let j=0;j<xs.length;j++){
        const v=xs[j].v;
        if(v===';'||v==='<;>'){
          finish(j);start=j+1;
          adverb=v==='<;>'?' in every resulting case':'';
          continue;
        }
        if(j>start&&starts.has(v)&&source.slice(xs[j-1].end,xs[j].start).includes('\n')&&!isOp(xs[j-1])&&xs[j-1].v!=='by')finish(j);
      }
      finish(xs.length);
      function piece(ts){
        const name=head(ts);
        let tail=ts.slice(1);
        const val=x=>x.length?math(x,d+1):'';
        const namesOf=x=>join(x.filter(t=>t.v!==',').map(t=>atomic(t,d+1)));
        const rules=x=>{
          if(x.length===1&&x[0]?.v==='['){
            const items=separated(x[0].kids);
            return join(items.map(p=>{
              if(head(p)==='←')return val(p.slice(1))+' in reverse';
              if(head(p)==='*')return 'the available hypotheses';
              if(head(p)==='-'&&p.length>1)return 'excluding '+val(p.slice(1));
              return val(p);
            }));
          }
          return val(x);
        };
        if(name==='by')return evidence(tail,d+1);
        if(name==='show')return 'the assertion that '+claim(tail,d+1);
        if(name==='simp'||name==='simp_all'||name==='simpa'||name==='dsimp'){
          const ix=at(tail,'using'),location=at(tail,'at');
          const sourceProof=ix>=0?' applied to '+val(tail.slice(ix+1)):'';
          const loc=location>=0?' in '+namesOf(tail.slice(location+1)):'';
          if(ix>=0||location>=0)tail=tail.slice(0,ix>=0?ix:location);
          const only=head(tail)==='only';
          if(only)tail=tail.slice(1);
          const list=rules(tail);
          return (name==='dsimp'?'definitional simplification':name==='simp_all'?'simplification of all hypotheses and the goal':'simplification')+
            (list?' using '+(only?'only ':'')+list:'')+loc+sourceProof;
        }
        if(name==='rw'||name==='rwa'||name==='erw'||name==='simp_rw'||name==='rewrite'){
          const loc=at(tail,'at'),where=loc<0?'':' in '+namesOf(tail.slice(loc+1));
          const list=rules(loc<0?tail:tail.slice(0,loc));
          return 'rewriting'+(list?' with '+list:'')+where+(name==='rwa'?' and applying the resulting hypothesis':'');
        }
        if(name==='intro'||name==='intros'||name==='rintro')return 'introducing '+(namesOf(tail)||'the variables and assumptions');
        if(name==='ext'||name==='funext'||name==='ext1'){
          const k=at(tail,':');
          const names=namesOf(k<0?tail:tail.slice(0,k));
          return 'extensionality'+(names?' at '+names:'')+(k>=0?' to depth '+val(tail.slice(k+1)):'');
        }
        if(name==='obtain'||name==='rcases'||name==='have'||name==='let'||name==='suffices'){
          const sep=at(tail,':='),withIx=at(tail,'with');
          if(withIx>=0&&name==='rcases')return 'decomposing '+val(tail.slice(0,withIx))+' as '+val(tail.slice(withIx+1));
          const before=tail.slice(0,sep<0?undefined:sep),colon=at(before,':');
          const first=colon<0?val(before):(colon>0?val(before.slice(0,colon))+' asserting that ':'the fact that ')+claim(before.slice(colon+1),d+1);
          const reason=sep<0?'':(name==='let'?' as ':' from ')+val(tail.slice(sep+1));
          return (name==='let'?'defining ':name==='suffices'?'reduction to ':name==='obtain'?'obtaining ':'establishing ')+first+reason;
        }
        if(name==='fin_cases'||name==='cases'||name==='induction'||name==='by_cases'||name==='by_contra'){
          const lead={fin_cases:'exhausting the finite possibilities for',cases:'a case split on',induction:'induction on',by_cases:'splitting according to',by_contra:'contradiction under the assumption'};
          return lead[name]+(tail.length?' '+val(tail):'');
        }
        if(name==='all_goals')return 'applying '+evidence(tail,d+1)+' in every case';
        if(name==='exact'||name==='apply'||name==='refine'||name==='convert'||name==='exact_mod_cast'){
          const arg=val(tail);
          return (name==='convert'?'conversion of ':name==='exact_mod_cast'?'transporting across the canonical casts in ':name==='refine'?'reduction using ':'application of ')+(arg||'the given argument');
        }
        if(name==='subst')return 'substitution'+(tail.length?' for '+namesOf(tail):'');
        if(name==='change')return 'restating the goal as '+val(tail);
        if(name==='unfold')return 'expansion of '+namesOf(tail);
        const words={ring:'polynomial normalization',ring_nf:'polynomial normalization',rfl:'reflexivity',refl:'reflexivity',omega:'integer arithmetic',
          linarith:'linear arithmetic',nlinarith:'polynomial inequalities',decide:'decidability',native_decide:'finite computation',
          infer_instance:'the given structures',inferInstance:'the given structures',positivity:'positivity',assumption:'the stated hypothesis',
          aesop:'the applicable inference rules',grind:'the stated relations',fun_prop:'the mapping properties',norm_num:'numerical evaluation',
          norm_cast:'normalization of casts',push_cast:'distributing the canonical casts',constructor:'the defining clauses',trivial:'the immediate case',
          contradiction:'contradiction',tauto:'propositional logic',continuity:'the continuity rules',measurability:'the measurability rules',
          split:'a case split',split_ifs:'splitting the conditional expressions',congr:'congruence',congrm:'congruence',field_simp:'clearing denominators',
          classical:'classical reasoning',calc:'a chain of equalities or inequalities',ac_rfl:'associativity and commutativity',module:'the module identities',
          group:'the group identities',noncomm_ring:'noncommutative ring identities','linarith!':'linear arithmetic',norm_num1:'numerical evaluation'};
        const base=Object.hasOwn(words,name)?words[name]:atomic(ts[0],d+1);
        return base+(tail.length?' using '+rules(tail):'');
      }
      return groups.map(g=>piece(g.args)+g.adverb).join(', followed by ');
    }
    function filterInfo(xs,d){
      xs=unwrap(xs);
      const k=lastName(head(xs));
      if(!xs.length||d>maxDepth)return {kind:'filter',value:flat(xs)};
      if(xs.length===1){
        if(k==='atTop'||k==='atBot')return {kind:k,value:k==='atTop'?'+∞':'−∞'};
        if(k==='cofinite')return {kind:k,value:'the cofinite filter'};
        if(k==='cocompact')return {kind:k,value:'the cocompact filter'};
      }
      if((k==='𝓝'||k==='nhds')&&xs.length>=2){
        const within=xs[1].v==='['?xs[1].kids:[],raw=unwrap(xs.slice(within.length?2:1));
        let restriction='';
        if(within.length)restriction=within.length===1&&head(within)==='≠'?' through distinct points':within.length===1&&head(within)==='>'?' from above':within.length===1&&head(within)==='<'?' from below':' within '+math(within,d+1);
        return {kind:'nhds',value:math(raw,d+1),restriction};
      }
      if(k==='nhdsWithin'){
        const pieces=argumentsOf(xs.slice(1));
        if(pieces.length===2)return {kind:'nhds',value:math(unwrap(pieces[0]),d+1),restriction:' within '+math(unwrap(pieces[1]),d+1)};
      }
      if(k==='ae'&&xs.length>1)return {kind:'ae',value:math(unwrap(xs.slice(1)),d+1)};
      return {kind:'filter',value:math(xs,d+1)};
    }
    function limit(fn,from,to,d){
      const src=filterInfo(from,d+1),tgt=filterInfo(to,d+1);
      const xs=unwrap(fn),sep=at(xs,'↦');
      let expr='',variable='its argument',domain='';
      if(lambdas.has(head(xs))&&sep>1&&d<maxDepth){
        const vars=unwrap(xs.slice(1,sep)),b=binder(vars,d+1,false);
        if(b.binds.length===1&&b.binds[0][0]!=='_'){
          variable=sym(b.binds[0][0]);
          if(b.binds[0][1])domain=' in '+math(vars.slice(at(vars,':')+1),d+1);
          expr=scoped(b.binds,()=>math(xs.slice(sep+1),d+1));
        }
      }
      if(!expr)expr=math(xs,d+1);
      const verb=tgt.kind==='nhds'?' converges to '+tgt.value+tgt.restriction:
        tgt.kind==='atTop'||tgt.kind==='atBot'?' tends to '+tgt.value:' converges to '+(tgt.kind==='filter'?'the filter ':'')+tgt.value;
      if(src.kind==='atTop'||src.kind==='atBot'||src.kind==='nhds')return expr+verb+' as '+variable+' tends to '+src.value+(src.restriction||'')+domain;
      if(src.kind==='cofinite')return expr+verb+' as '+variable+' leaves every finite set'+domain;
      if(src.kind==='cocompact')return expr+verb+' as '+variable+' leaves every compact set'+domain;
      return expr+verb+' as '+variable+' varies along '+(src.kind==='ae'?'the almost-everywhere filter for ':'')+src.value+domain;
    }
    function family(xs,d,asType) {
      if(!xs.length||d>maxDepth)return '';
      if(xs.length>=3&&xs.at(-2).v==='.'&&!xs.at(-2).gap&&xs.at(-1).kind==='word'&&!xs.at(-1).gap){
        const target=xs.slice(0,-2),field=xs.at(-1).v;
        if(predicates.has(field)&&argumentsOf(target).length===1){
          const subject=(head(target)==='{'?'the set ':'')+math(unwrap(target),d+1);
          return (asType?'the condition that ':'')+subject+' '+ref(field,predicates.get(field),true);
        }
      }
      const full=head(xs),name=lastName(full), postfix=full.includes('.')&&(known(full.split('.')[0])||short(full.split('.')[0]));
      if(full===''||xs[0].kind!=='word'||known(full)&&!postfix)return '';
      const firstBinding=xs.findIndex(t=>isBinding(t.v));
      if(xs.slice(1,firstBinding<0?undefined:firstBinding).some(t=>isOp(t)&&!prefixOps.has(t.v)))return '';
      const pieces=argumentsOf(xs.slice(1));
      const args=pieces.map(p=>p.length===1?atomic(p[0],d+1,true):math(p,d+1));
      if(postfix)args.unshift(sym(full.slice(0,full.lastIndexOf('.'))));
      const [a,b,c,l,m]=args;
      const n=args.length;
      const noun=classNouns.get(name), prop=predicates.get(name);
      const singleton = (subject,verb,txt) => asType ? (txt||'the condition that '+subject+' '+verb) : subject+' '+verb;
      const relation = (v,t) => asType ? t||'the condition that '+v : v;
      if(!postfix&&name==='type_of%'&&n===1)return 'the proposition proved by '+a+(asType?'':' holds');
      if(!postfix&&name==='Fact'&&n===1){
        const arg=unwrap(xs.slice(1));
        return (asType?'the assumption that ':'')+claim(arg,d+1);
      }
      if(n===1){
        if(name==='NormOneClass')return relation('the identity of '+a+' has norm one');
        if(name==='StarRing')return singleton(a,'has a star operation compatible with its ring operations','a compatible star operation on '+a);
        if(name==='Abelian')return singleton(a,'is an abelian category','an abelian category structure on '+a);
        if(name==='RkLat')return singleton(a,'is a complete valued lattice with value zero at the least element','a complete valued lattice structure on '+a+' with value zero at the least element');
        if(name==='Ranked')return singleton(a,'carries a rank','a rank on '+a);
        if(name==='HCone')return singleton(a,'is a metric cone','a metric cone structure on '+a);
        if(name==='IsArtinianRing')return singleton(a,'is an Artinian ring');
        if(name==='DecidableEq')return singleton(a,'has decidable equality','a decision procedure for equality on '+a);
        if(name==='NoSmallSubgroups')return singleton(a,'has no small subgroups');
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
        if(name==='PerfectField')return singleton(a,'is a perfect field');
        if(name==='IsSepClosed')return singleton(a,'is separably closed');
        if(name==='IsCMField')return singleton(a,'is a CM field');
        if(name==='IsTotallyReal')return singleton(a,'is totally real');
        if(name==='IsTopologicalRing')return singleton(a,'is a topological ring');
        if(name==='IsTopologicalGroup')return singleton(a,'is a topological group');
        if(name==='IsTopologicalAddGroup')return singleton(a,'is a topological additive group');
        if(name==='IsIntegrallyClosed')return singleton(a,'is integrally closed');
        if(name==='IsOpenImmersion'||name==='IsClosedImmersion'||name==='IsImmersion'||name==='IsPreImmersion')return singleton(a,'is '+article(noun));
        if(name==='DecidablePred')return singleton(a,'is a decidable predicate','a decision procedure for '+a);
        if(name==='Decidable')return singleton(a,'is decidable','a decision procedure for '+a);
        if(name==='HasCompactMulSupport')return singleton(a,'has compact multiplicative support');
        if(name==='World')return singleton(a,'carries the world structure','a world structure on '+a);
        if(name==='RankLattice')return singleton(a,'is a ranked lattice','a lattice rank on '+a);
        if(name==='Not')return (asType?'the assumption that ':'')+'it is not the case that '+claim(unwrap(xs.slice(1)),d+1);
        if(name==='IsUnit')return singleton(a,'is a unit');
        if(name==='IsAlgClosed')return singleton(a,'is algebraically closed');
        if(name==='IsDomain')return singleton(a,'is an integral domain');
        if(name==='Inhabited')return singleton(a,'has a distinguished element','a distinguished element of '+a);
        if(name==='Unique')return singleton(a,'has exactly one element','a choice of the unique element of '+a);
        if(prop)return singleton(a,ref(full,prop,true));
        if(noun){
          const bare=article(noun);
          return singleton(a,'is '+bare, /^(?:Is|T[012]Space|Nontrivial|CompactSpace|ConnectedSpace|CompleteSpace)/.test(name)?'the assumption that '+a+' is '+bare:bare+' structure on '+a);
        }
        if(!asType&&name==='Fin')return '';
        if(name.startsWith('Is')&&/^Is[A-Z]/.test(name))return singleton(a,'satisfies the '+ref(full,safe(prettify(name.slice(2)).toLowerCase()))+' condition');
      }
      if(n===2){
        if(name==='CharP')return singleton(a,'has characteristic '+b);
        if(name==='ExpChar')return singleton(a,'has exponential characteristic '+b);
        if(name==='IsCentralScalar')return relation('the left and right scalar actions of '+a+' on '+b+' coincide');
        if(name==='StarModule')return relation('the star operations on '+a+' and '+b+' are compatible with scalar multiplication');
        if(name==='HopfAlgebra')return singleton(b,'is a Hopf algebra over '+a,'a Hopf algebra structure on '+b+' over '+a);
        if(name==='SmoothOfRelativeDimension'||name==='IsSmoothOfRelativeDimension')return singleton(b,'is smooth of relative dimension '+a);
        if(name==='IsArtinian'||name==='IsFiniteLength')return singleton(b,name==='IsArtinian'?'is Artinian over '+a:'has finite length over '+a);
        if(name==='IsSimpleModule')return singleton(b,'is a simple module over '+a);
        if(name==='IsTorsion')return singleton(b,'is a torsion module over '+a);
        if(name==='IsFaithfulSMul'||name==='FaithfulSMul')return relation(a+' acts faithfully on '+b);
        if(name==='IsAdicComplete')return singleton(b,'is complete and separated for the '+a+'-adic topology');
        if(name==='IsAlgClosure')return singleton(b,'is an algebraic closure of '+a);
        if(name==='IsSepClosure')return singleton(b,'is a separable closure of '+a);
        if(name==='IsFunctionField')return singleton(b,'is a function field over '+a);
        if(name==='IsCurveOver')return singleton(b,'satisfies the curve axioms over '+a);
        if(name==='PerfectRing')return singleton(a,'is perfect for exponent '+b);
        if(name==='Transcendental')return singleton(b,'is transcendental over '+a);
        if(name==='IsPurelyInseparable')return singleton(b,'is purely inseparable over '+a);
        if(name==='IsIntegralExtension')return singleton(b,'is integral over '+a);
        if(name==='IsFrobeniusAt')return singleton(b,'is a Frobenius element at '+a);
        if(name==='IsInertiaAt')return singleton(b,'is an inertia element at '+a);
        if(name==='IsFrobenius')return singleton(b,'is a Frobenius element at '+a);
        if(name==='IsInertia')return singleton(b,'is an inertia element at '+a);
        if(name==='SmallTrace')return relation('the '+ref(full,'trace',true)+' of '+a+' comes from an integer of absolute value at most '+b);
        if(name==='LiesOver')return singleton(a,'lies over '+b);
        if(name==='IsUnramifiedAt')return singleton(b,'is unramified at '+a);
        if(name==='LeftInverse'||name==='RightInverse')return singleton(a,'is a '+(name==='LeftInverse'?'left':'right')+' inverse of '+b);
        if(name==='IsLocalHomeomorph')return '';
        if(name==='ContinuousConstSMul')return relation('each scalar in '+a+' acts continuously on '+b);
        if(name==='NormSMulClass')return relation('the norm on '+b+' is multiplicative under scaling by '+a);
        if(name==='MulSemiringAction')return relation(a+' acts on '+b+' by semiring endomorphisms','an action of '+a+' on '+b+' by semiring endomorphisms');
        if(name==='MulDistribMulAction')return relation(a+' acts on '+b+' by multiplicative endomorphisms','an action of '+a+' on '+b+' by multiplicative endomorphisms');
        if(name==='Module'||name==='NormedSpace'||name==='Algebra'||name==='NormedAlgebra'||name==='InnerProductSpace'||name==='LieAlgebra'||name==='Coalgebra'||name==='Bialgebra'){
          const k=baseClassTerm.get(name);
          return singleton(b,'is '+article(k)+' over '+a,article(k)+' structure on '+b+' over '+a);
        }
        if(name==='FiniteDimensional')return singleton(b,'is finite-dimensional over '+a,'the assumption that '+b+' is finite-dimensional over '+a);
        if(full==='Module.FinitePresentation')return singleton(b,'is finitely presented as a module over '+a);
        if(full==='Module.Finite')return singleton(b,'is finitely generated over '+a);
        if(full==='Module.Free')return singleton(b,'is free over '+a);
        if(full==='Module.Projective')return singleton(b,'is projective over '+a);
        if(full==='Module.Flat')return singleton(b,'is flat over '+a);
        if(full==='Module.FaithfullyFlat')return singleton(b,'is faithfully flat over '+a);
        if(full==='Algebra.FiniteType'||full==='Algebra.FinitePresentation'||full==='Algebra.EssFiniteType')return singleton(b,'is '+(name==='FiniteType'?'of finite type':name==='FinitePresentation'?'finitely presented':'essentially of finite type')+' over '+a);
        if(name==='IsFractionRing')return singleton(b,'is the total ring of fractions of '+a);
        if(name==='IsGalois')return singleton(b+' over '+a,'is a Galois extension');
        if(name==='IsIntegral'||name==='IsAlgebraic'||name==='IsSeparable'||name==='IsNoetherian'||name==='IsTorsionFree')return singleton(b,prop+' over '+a);
        if(name==='SMul'||name==='MulAction'||name==='AddAction'||name==='DistribMulAction'){
          const act=baseClassTerm.get(name);
          return relation(a+' acts on '+b,article(act)+' of '+a+' on '+b);
        }
        if(name==='ContinuousSMul')return relation('the action of '+a+' on '+b+' is continuous');
        if(name==='IsLocalization')return singleton(b,'is a localization at '+a);
        if(name==='Disjoint')return relation(a+' and '+b+' are disjoint');
        if(name==='IsCoprime'||name==='Coprime')return relation(a+' and '+b+' are coprime');
        if(name==='IsConj')return relation(a+' is conjugate to '+b);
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
        if(name==='IntegrableOn')return singleton(a,'is integrable on '+b);
        if(name==='AEStronglyMeasurable')return singleton(a,'is almost everywhere strongly measurable with respect to '+b);
        if(name==='ContinuousWithinAt')return '';
        if(name==='AnalyticOn'||name==='AnalyticOnNhd')return '';
        if(name==='CauchySeq')return '';
        if(name==='Convex')return singleton(b,'is convex over '+a);
        if(name==='StrictConvex')return singleton(b,'is strictly convex over '+a);
        if(name==='HolderWith')return '';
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
        if(name==='AnalyticAt')return '';
        if(name==='RespectsLabels'&&postfix)return '';
        if(name==='IsFixedPt')return singleton(b,'is fixed by '+a);
      }
      if(n===3){
        if(name==='Tendsto')return relation(!postfix&&pieces.length===3?limit(pieces[0],pieces[1],pieces[2],d+1):a+' tends along '+b+' to '+c);
        if(name==='ContinuousWithinAt')return singleton(a,'is continuous at '+c+' within '+b);
        if(name==='ConvexOn'||name==='ConcaveOn')return singleton(c,'is '+(name==='ConvexOn'?'convex':'concave')+' on '+b+' over '+a);
        if(name==='ContDiff')return singleton(c,'is of class C'+sup(b)+' over '+a);
        if(name==='AnalyticOn')return singleton(b,'is analytic on '+c+' over '+a);
        if(name==='AnalyticOnNhd')return singleton(b,'is analytic over '+a+' at every point of '+c);
        if(name==='HasFDerivAt')return singleton(a,'has Fréchet derivative '+b+' at '+c);
        if(name==='IntervalIntegrable')return '';
        if(name==='MemLp')return singleton(a,'belongs to L'+sup(b)+' with respect to '+c);
        if(name==='HasSum'||name==='HasProd')return relation('the '+(name==='HasSum'?'sum':'product')+' of '+a+' is '+b+' for the summation filter '+c);
        if(name==='SMulCommClass')return relation('the scalar actions of '+a+' and '+b+' on '+c+' commute');
        if(name==='IsCentralScalar')return '';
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
      if(n===4){
        if(name==='ContDiffOn')return singleton(c,'is of class C'+sup(b)+' on '+l+' over '+a);
        if(name==='ContDiffAt')return singleton(c,'is of class C'+sup(b)+' at '+l+' over '+a);
        if(name==='DifferentiableWithinAt')return singleton(b,'is differentiable over '+a+' at '+l+' within '+c);
        if(name==='HasDerivWithinAt'||name==='HasFDerivWithinAt')return singleton(a,'has '+(name==='HasFDerivWithinAt'?'Fréchet ':'')+'derivative '+b+' at '+l+' within '+c);
        if(name==='IntervalIntegrable')return singleton(a,'is interval integrable between '+c+' and '+l+' with respect to '+b);
        if(name==='IsLipschitz')return '';
      }
      if(n===7&&name==='ShtukaOf')return relation('the '+ref(full,'shtuka conditions',true)+' for '+b+' with place system '+a+', exponent '+c+', trace '+l+', boxes '+m+', index '+args[5]+', and scale '+args[6]+' hold');
      if(n===4&&(name==='IsPullback'||name==='IsPushout'))return relation('the square formed by '+join(args)+' is a '+(name==='IsPullback'?'pullback':'pushout'));
      return '';
    }
    // +1 is a proposition, -1 a data type, and 0 undecided. The third
    // outcome matters for opaque local notation and unresolved applications.
    function classify(xs,d=0){
      xs=unwrap(xs);
      if(!xs.length||d>maxDepth||xs.length>3800)return 0;
      const f=head(xs),nm=lastName(f);
      if(lets.has(f)){
        const p=letParts(xs);if(!p?.rest.length)return 0;
        const i=at(p.lhs,':'),tp=i<0?[]:p.lhs.slice(i+1);
        const domain=tp.length?source.slice(tp[0].start,tp.at(-1).end):'';
        const name=i===0?'':head(p.lhs);
        return scoped([[name,domain]],()=>classify(p.rest,d+1));
      }
      if(f==='∀'||dependent.has(f)){
        const sep=binderComma(xs);
        if(sep>0){
          if(f.startsWith('Σ')||f==='Π₀')return -1;
          const {binds}=binder(xs.slice(1,sep),d+1,'binds');
          return scoped(binds,()=>classify(xs.slice(sep+1),d+1));
        }
      }
      if(quantified.has(f)||f==='type_of%')return 1;
      if(f==='if'){
        const parts=ifParts(xs);
        if(!parts)return 0;
        const a=classify(parts[1],d+1),b=classify(parts[2],d+1);
        return a===b?a:0;
      }
      let relation=false,data=false;
      for(let i=0;i<xs.length;i++){
        const v=xs[i].v;
        if(xs[i].kind==='group')continue;
        if(largeOps.has(v)){i=bigSpan(xs,i).end-1;continue;}
        if(isBinding(v))break;
        if(!i||i===xs.length-1)continue;
        if(v==='↔'||v==='⇒'||v==='⟺')return 1;
        if(v==='→'&&!(xs[i+1].v==='['&&!xs[i+1].gap)){
          const left=xs.slice(0,i),right=xs.slice(i+1);
          if(typedParameter(left)){
            const {binds}=binder(left,d+1,'binds');
            return scoped(binds,()=>classify(right,d+1));
          }
          // A codomain such as α → Prop denotes a predicate as data.
          // In contrast α → P a is a proposition whenever P a is one.
          return classify(right,d+1);
        }
        if(typeArrows.has(v)||v==='×'||v==='⊕'||v==='⊗'||v==='⧸')data=true;
        if((comparisons.has(v)&&v!=='≫'&&v!=='≪')||v==='∧'||v==='∨'||v==='⫫')relation=true;
      }
      if(relation)return 1;
      if(data)return -1;
      if((xs.length===1&&xs[0].kind==='group'&&f==='{')||basicTypes.has(f)||typeName(f)||f==='Prop')return -1;
      if(xs.length>1&&['[','⟦'].includes(xs.at(-1).v)&&!xs.at(-1).gap&&head(xs.at(-1).kids)==='X')return -1;
      if(xs.length===1&&(f.endsWith('ˣ')||f.endsWith('ᵐᵒᵖ')))return -1;
      if(xs.length>=3&&xs.at(-2).v==='.'&&predicates.has(xs.at(-1).v))return 1;
      const local=asText(named.get(f)??types.get(f)).trim();
      if(local){
        if(local==='Prop'&&xs.length===1)return 1;
        if(/^(?:Type|Sort)(?:[ .{*]|$)/.test(local)&&!local.includes('→')&&xs.length===1)return -1;
        if(xs.length>1){
          if(/(?:→|,)\s*Prop\s*$/.test(local))return 1;
          if(/(?:→|,)\s*(?:Type|Sort)(?:\*|[ .{].*)?$/.test(local))return -1;
        }
      }
      if(known(f)&&!f.includes('.'))return 0;
      if(typeof ctx?.sort==='function'&&xs[0].kind==='word'&&!known(f)){
        let n=0;
        try{n=ctx.sort(f);}catch{}
        if(n===1||n===-1)return n;
      }
      if(f==='¬'||f==='True'||f==='False'||/^(?:Not|And|Or|Iff|Exists|ExistsUnique|Eq|Ne|HEq|Nonempty|Fact|NeZero|Even|Odd|Prime|Finite|Infinite|FiniteDimensional|SetLike\.le|Pairwise|PairwiseDisjoint|Disjoint|IsConj|Tendsto|HasSum|HasProd|IsCoprime|Commute|Associated|IntegrableOn|Injective|Surjective|Bijective|MonotoneOn|AntitoneOn|InjOn|BijOn|BddAbove|BddBelow|LinearIndependent|AlgebraicIndependent|Nodup|CharZero|CharP|NoSmallSubgroups)$/.test(nm))return 1;
      if(structures.has(nm)&&nm!=='T2Space'||/^(?:Unique|Decidable|DecidableEq|Inhabited|Fintype|DecidablePred|LinearMap|ContinuousLinearMap|Algebra|Module|LieAlgebra|SMul|AddAction|MulAction|NormedSpace|Basis|Submodule|Subalgebra|Matrix|Fin|ZMod|GL|SL|Sum|Prod|Sigma|Subtype|Representation|Valuation|AbsoluteValue|WittVector|MvPolynomial|MvPowerSeries|Scheme|LinearEquiv|TensorProduct|ContinuousMap|Option|Quotient|Equiv|Setoid)$/.test(nm))return -1;
      if(predicates.has(nm)||/^(?:Is|Has)[A-Z]/.test(nm)||/^(?:CompactSpace|LocallyCompactSpace|T[012]Space|SecondCountableTopology|TotallyDisconnectedSpace|CompleteSpace|Nontrivial|NumberField)$/.test(nm))return 1;
      if(wrappers.has(nm))return -1;
      return 0;
    }
    function binderComma(xs){
      let pending=0;
      for(let i=1;i<xs.length;i++){
        if(xs[i].kind==='group')continue;
        const v=xs[i].v;
        if(quantified.has(v)||largeOps.has(v)||dependent.has(v)&&i>1&&(isOp(xs[i-1])||xs[i-1].v===':')&&xs[i+1]?.v!==',')pending++;
        if(v===','){if(!pending)return i;pending--;}
      }
      return -1;
    }
    function typedParameter(xs){
      if(xs.length!==1||xs[0].kind!=='group'||!['(','{','[','⦃'].includes(head(xs)))return false;
      const inner=xs[0].kids,i=at(inner,':');
      return head(xs)==='['||i>0&&inner.slice(0,i).every(t=>t.kind==='word');
    }
    function dependentType(params,rhs,d,kind='∀'){
      const info=binder(params,d+1,true),many=info.parts.length!==1||info.parts[0]?.many;
      const subject=many?join(info.parts.map(p=>p.exist)):info.text;
      const cond=join(info.conditions);
      const body=scoped(info.binds,()=>type(rhs,d+1));
      if(kind.startsWith('Σ'))return 'a dependent pair consisting of '+(join(info.parts.map(p=>p.exist))||'an index')+(cond?' satisfying '+cond:'')+' and '+body;
      const domain=subject?(many?'choice of ':'')+subject+(cond?' such that '+cond:''):cond?'proof that '+cond:'index';
      return (kind==='Π₀'?'a finitely supported family':'a family')+' assigning to each '+domain+' '+body;
    }
    function knownGroup(xs){
      xs=unwrap(xs);const f=head(xs);
      const domain=asText(named.get(f)??types.get(f)).trim();
      return named.has('#group '+f)||f==='WeilReal'||f==='WeilGroup'||f==='Lie.S3'||f==='GL'||f==='SL'||f==='Matrix.unitaryGroup'||
        /^(?:Flow|GroupCat|CommGroupCat|ProfiniteGrp|Subgroup|Group|CommGroup)(?:\s|$)/.test(domain)||xs.at(-1)?.v==='ˣ'||f.endsWith('ˣ');
    }
    function type(xs,d=0){
      xs=unwrap(xs);
      if(!xs.length)return 'an object of the indicated type';
      const g=protect(xs,d,'type');if(g!==null)return g;
      const f=head(xs), nm=lastName(f);
      if(lets.has(f)){
        const p=letParts(xs);
        if(p&&p.rest.length)return withLet(p,d,false,true);
      }
      if(f==='∀'||dependent.has(f)){
        const i=binderComma(xs);
        if(i>0){
          if((f==='∀'||f==='Π')&&classify(xs,d+1)===1)return 'the condition that '+claim(xs,d+1);
          return dependentType(xs.slice(1,i),xs.slice(i+1),d+1,f);
        }
      }
      const arrowIx=xs.findIndex((t,j)=>j>0&&j<xs.length-1&&typeArrows.has(t.v));
      if(arrowIx>0){
        const op=xs[arrowIx].v,token=xs[arrowIx+1];
        const param=['[','⁅'].includes(token.v)&&!token.gap;
        const lhs=xs.slice(0,arrowIx),rhs=xs.slice(arrowIx+(param?2:1));
        const base=param?math(token.kids,d+1):'';
        const over=param?' over '+base:'';
        let desc=arrows.get(op);
        if(op==='→'&&param)desc='structure-preserving map';
        if((op==='→ₜ*'||op==='→*')&&knownGroup(lhs)&&knownGroup(rhs))desc=(op==='→*'?'':'continuous ')+'group homomorphism';
        if(op==='→ₒ'&&param)desc='norm-preserving equivariant algebra homomorphism';
        if(token.v==='⁅'&&param)desc='Lie '+(at(token.kids,',')>=0?'module ':'algebra ')+(op==='≃ₗ'?'isomorphism':'homomorphism');
        if(op==='→'&&!param&&rhs.length){
          if(rhs.length===1&&head(rhs)==='Prop'&&!typedParameter(lhs))return 'a predicate on '+math(lhs,d+1);
          if(classify(xs,d+1)===1)return 'the condition that '+claim(xs,d+1);
          if(typedParameter(lhs))return dependentType(lhs,rhs,d+1);
          if(classify(lhs,d+1)===1)return 'a function assigning to each proof that '+claim(lhs,d+1)+' '+type(rhs,d+1);
          if(at(rhs,'→')>0&&rhs.length<240){
            const factors=pieces(xs,'→');
            if(factors.length<=7&&factors.every(p=>p.length&&!typedParameter(p)&&!p.some(t=>t.v===':'||isBinding(t.v)||typeArrows.has(t.v)))){
              const target=factors.pop();
              const vals=factors.map(p=>math(p,d+1));
              return target.length===1&&head(target)==='Prop'?'a relation on '+join(vals):'a function of arguments in '+join(vals)+' with values in '+math(target,d+1);
            }
          }
          if(rhs.some(t=>typeArrows.has(t.v))||head(rhs)==='∀'||dependent.has(head(rhs))||lets.has(head(rhs)))
            return 'a function assigning to each element of '+math(lhs,d+1)+' '+type(rhs,d+1);
        }
        if(desc&&rhs.length){
          const src=math(lhs,d+1),tgt=math(rhs,d+1);
          if(op==='→₁'||op==='→₂'||op==='→₁ₛ'||op==='→ₘ')return article(desc)+' from '+src+' to '+tgt+(base?' with respect to '+base:'');
          if(op==='→ₛₗ'||op==='→ₛₐ'||op==='→ₛₙₐ'||op==='→SL'||op==='≃ₛₗ'||op==='≃SL'||op==='→ₑ')return article(desc)+' from '+src+' to '+tgt+(base?' relative to '+base:'');
          if(op==='⟶'&&param)return 'an element of the internal hom from '+src+' to '+tgt+' in '+base;
          return article(desc)+over+' from '+src+' to '+tgt;
        }
      }
      if(xs.length===1&&basicTypes.has(f))return basicTypes.get(f);
      if(f==='type_of%'&&xs.length>1)return 'the proposition proved by '+math(unwrap(xs.slice(1)),d+1);
      if(xs[1]?.v==='.'&&xs[2]?.v==='{'&&!xs[1].gap){
        const u=math(xs[2].kids,d+1);
        if(nm==='Category'&&xs.length>3)return 'a category structure on '+math(xs.slice(3),d+1)+' with morphisms in universe '+u;
        return type([xs[0],...xs.slice(3)],d+1)+' in universe '+u;
      }
      if(xs.length===1&&f.includes('.')){
        const base=f.slice(0,f.lastIndexOf('.')),target=sym(base);
        if(nm==='Opens')return 'an open subset of '+target;
        if(nm==='Closeds')return 'a closed subset of '+target;
        if(nm==='Modules')return 'a sheaf of modules on '+target;
        if(nm==='Over')return 'an object over '+target;
        if(nm==='ResidueField')return 'an element of the residue field of '+target;
        if(nm==='asIdeal')return 'an element of the ideal of '+target;
        if(nm==='Carrier')return 'an element of the underlying type of '+target;
        if(nm==='PrimeSpectrum')return 'a point of the prime spectrum of '+target;
        if(nm==='Place'&&known(base))return 'a place of '+target;
      }
      // A terminal [X] or ⟦X⟧ binds to its adjacent coefficient argument,
      // e.g. the entries of Matrix ι ι κ[X], and not to an entire application.
      if(xs.length>=2&&['ˣ','ᵐᵒᵖ','[','⟦'].includes(xs.at(-1).v)&&argumentsOf(xs).length===1){
        const last=xs.at(-1);
        if(last.v==='ˣ')return 'a unit of '+math(unwrap(xs.slice(0,-1)),d+1);
        if(last.v==='ᵐᵒᵖ')return 'an element of '+math(xs,d+1);
        if(!last.gap&&last.kids?.length===1&&head(last.kids)==='X'&&(!f.endsWith('_')||xs.length>2))
          return (last.v==='['?'a polynomial over ':'a formal power series over ')+math(unwrap(xs.slice(0,-1)),d+1);
      }
      if(xs.length===2&&['ℚ_','ℤ_','ℂ_'].includes(f)&&xs[1].v==='['){
        const p=math(xs[1].kids,d+1);
        return f==='ℚ_'?'a '+p+'-adic number':f==='ℤ_'?'a '+p+'-adic integer':'an element of ℂ'+sub(p);
      }
      if(xs.length===1&&f==='_')return 'an object of the inferred type';
      if(typeName(f)&&!xs.some(t=>typeArrows.has(t.v)))return (f.startsWith('Sort')?'a sort':'a type')+(xs.length>1?' in universe '+math(xs.slice(1),d+1):'');
      if(f==='Prop'&&xs.length===1)return 'a proposition';
      if(xs.length===1&&xs[0].kind==='group'&&xs[0].v==='[')return type(xs[0].kids,d+1);
      if(xs.length===1&&xs[0].kind==='group'&&xs[0].v==='{'){
        const body=xs[0].kids,i=at(body,'//');
        if(i>0)return 'an element '+binder(body.slice(0,i),d+1,false).text+' satisfying the condition that '+claim(body.slice(i+1),d+1);
      }
      if(xs.length>1&&xs[0].kind==='word'&&!xs.some(isOp)){
        const ps=argumentsOf(xs.slice(1)),vals=ps.map(p=>p.length===1?atomic(p[0],d+1,true):math(p,d+1));
        const [a,b,c,z]=vals;
        if(vals.length===1){
          if(nm==='PadicAlgCl')return 'an element of the algebraic closure of ℚ'+sub(a);
          if(f==='𝓞')return 'an algebraic integer in '+a;
          if(nm==='ModuleCat')return 'a module over '+a;
          if(nm==='NumberFieldGaloisGroup')return 'an element of the absolute Galois group of '+a;
          if(nm==='Subrepresentation')return 'a subrepresentation of '+a;
          if(nm==='Spanned')return 'an element of the algebra spanned by '+a;
          if(nm==='Sub'&&f.includes('.'))return 'a subobject of '+sym(f.slice(0,-4))+' indexed by '+a;
          if(wrappers.has(nm)&&!known(f))return wrappers.get(nm)+' '+a;
        }
        if(vals.length===2){
          if(f==='Module.End'||f==='LinearMap.End')return 'a linear endomorphism of '+b+' over '+a;
          if(nm==='SylvesterRank')return 'a Sylvester rank over '+a+' with labels in '+b;
          if(nm==='Submodule')return 'a submodule of '+b+' over '+a;
          if(nm==='Subalgebra')return 'a subalgebra of '+b+' over '+a;
          if(nm==='IntermediateField')return 'an intermediate field between '+a+' and '+b;
          if(nm==='Valuation')return 'a valuation on '+a+' with values in '+b;
          if(nm==='AbsoluteValue')return 'an absolute value on '+a+' with values in '+b;
          if(nm==='MvPolynomial')return 'a polynomial over '+b+' with variables indexed by '+a;
          if(nm==='MvPowerSeries')return 'a formal power series over '+b+' with variables indexed by '+a;
          if(nm==='FractionalIdeal')return 'a fractional ideal in '+b+' relative to '+a;
          if(nm==='WittVector')return 'a '+a+'-typical Witt vector over '+b;
          if(nm==='ContinuousMap')return 'a continuous function from '+a+' to '+b;
          if(nm==='BilinearForm')return 'a bilinear form on '+b+' over '+a;
          if(nm==='GL'||nm==='SL'||/^Matrix\.(?:GeneralLinearGroup|SpecialLinearGroup|(?:specialU|u)nitaryGroup|(?:specialO|o)rthogonalGroup)$/.test(f))return 'an element of '+math(xs,d+1);
          if(nm==='MulEquiv')return 'a multiplicative isomorphism from '+a+' to '+b;
          if(nm==='Map'&&f.includes('.')&&known(f.split('.')[0]))return 'a map from '+a+' to '+b+' in '+sym(f.slice(0,-4));
        }
        if(vals.length===3){
          if(nm==='Representation')return 'a representation of '+b+' on '+c+' over '+a;
          if(nm==='Basis')return 'a basis of '+c+' over '+b+' indexed by '+a;
          if(nm==='Matrix'){
            const i=unwrap(ps[0]),j=unwrap(ps[1]);
            if(head(i)==='Fin'&&i.length===2&&head(j)==='Fin'&&j.length===2)
              return 'a matrix over '+c+' with '+atomic(i[1],d+1,true)+' rows and '+atomic(j[1],d+1,true)+' columns';
            return 'a matrix over '+c+' with rows indexed by '+a+' and columns by '+b;
          }
          if(nm==='LinearMap')return 'a linear map over '+a+' from '+b+' to '+c;
          if(nm==='LinearEquiv')return 'a linear equivalence over '+a+' from '+b+' to '+c;
          if(nm==='Derivation')return 'a derivation over '+a+' from '+b+' to '+c;
          if(nm==='PositivePrimitiveFormula')return 'a positive primitive formula over '+a+' with labels in '+b+' and outputs indexed by '+c;
        }
      }
      if(f==='Fin'&&xs.length===2)return 'a natural number less than '+atomic(xs[1],d+1,true);
      if(f==='ZMod'&&xs.length===2)return 'a residue class modulo '+atomic(xs[1],d+1,true);
      if(xs.length===1&&(f.endsWith('ˣ')||f.endsWith('ᵐᵒᵖ')))return f.endsWith('ˣ')?'a unit of '+sym(f.slice(0,-1)):'an element of '+sym(f);
      if(xs.length===2&&nm==='Obj'&&f.includes('.'))return 'an object of '+sym(f.slice(0,-4))+' indexed by '+atomic(xs[1],d+1,true);
      const phrase=family(xs,d+1,true);if(phrase)return phrase;
      if(xs.some(t=>comparisons.has(t.v)||['∧','∨','↔'].includes(t.v))||quantified.has(f))return 'the condition that '+claim(xs,d+1);
      return 'an element of '+math(xs,d+1);
    }
    function namedNoun(desc,label,many=false) {
      const bare=desc.replace(/^(?:a|an|the) /,'');
      const parts=bare.match(/^(.+?)( (?:of|at|over|from|in|on|with|for|to|between|less than|modulo|indexed by|assigning|consisting|that|satisfying|relative to|equipped with)\b.*)$/u);
      let noun=parts?parts[1]:bare;
      const rest=parts?parts[2]:'';
      if(many) noun=noun.replace(/([A-Za-z]+)$/,(word)=>{
        if(word==='matrix')return 'matrices';
        if(word==='basis')return 'bases';
        if(word==='integer')return 'integers';
        if(word==='hypothesis')return 'hypotheses';
        if(word==='index')return 'indices';
        if(/[^aeiou]y$/.test(word))return word.slice(0,-1)+'ies';
        return word+(/(?:s|x|sh|ch)$/.test(word)?'es':'s');
      });
      return noun+(label?' '+label:'')+rest;
    }
    function binder(xs,d,english=true){
      const binds=[],entries=[],parts=[],conditions=[];
      if(!xs.length||d>maxDepth)return {text:flat(xs),binds,parts,conditions};
      const rawOf=ts=>ts.length?source.slice(ts[0].start,ts.at(-1).end):'';
      const rawKey=ts=>rawOf(unwrap(ts)).replace(/\s+/g,'');
      function add(names,typ=[],special='',domain=[]){
        if(!names.length&&special!=='class')return;
        const inferred=rawOf(typ);
        names.forEach(n=>{if(n.kind==='word'&&n.v!=='_')binds.push([n.v,inferred]);});
        entries.push({names,typ,special,domain,index:entries.length,used:false});
      }
      function collect(seq,level){
        if(level>maxDepth){add(seq);return;}
        let pending=[];
        const flush=()=>{if(pending.length){add(pending);pending=[];}};
        for(let i=0;i<seq.length;i++){
          const x=seq[i];
          if(x.kind==='group'&&['(','{','[','⦃'].includes(x.v)){
            flush();
            const inner=x.kids,colon=at(inner,':');
            if(x.v==='[')add(colon>0?inner.slice(0,colon):[],inner.slice(colon+1),'class');
            else if(colon>0)add(inner.slice(0,colon),inner.slice(colon+1));
            else if(inner.length)collect(inner,level+1);
          }else if(x.v===':'||comparisons.has(x.v)||x.v==='in'){
            const rest=seq.slice(i+1);
            if(x.v===':')add(pending,rest);
            else add(pending,[],x.v==='in'?'∈':x.v,rest);
            pending=[];break;
          }else if(x.v!==',')pending.push(x);
        }
        flush();
      }
      collect(xs,d);
      if(english==='binds')return {binds};
      const symbolic=entry=>{
        const {names,typ,special,domain}=entry;
        const label=names.map(n=>atomic(n,d+1)).join(', ');
        if(special==='class')return '['+(label?label+' ∶ ':'')+math(typ,d+1)+']';
        if(special&&domain.length)return label+' '+safe(normEsc(special))+' '+math(domain,d+1);
        if(!typ.length)return label;
        const asSet=typ[0].kind==='word'&&((typ.length===1&&!bigType.has(head(typ)))||(head(typ)==='Fin'&&typ.length===2));
        return label+(asSet?' ∈ ':' ∶ ')+math(typ,d+1);
      };
      if(!english)return {text:entries.map(symbolic).join(', '),binds,parts,conditions};
      const attached=new Map();
      for(const e of entries){
        if(e.special!=='class'||e.names.length)continue;
        const typ=unwrap(e.typ);
        if(!typ.length||typ[0].kind!=='word'||typ.some(isOp))continue;
        e.key=head(typ);e.args=argumentsOf(typ.slice(1));e.tags=e.args.map(rawKey);
        let target=e.tags.at(-1)||'';
        if(e.key==='Fact'&&e.args.length===1){
          const prop=unwrap(e.args[0]);
          if(prop.length===1&&head(prop).endsWith('.Prime')){e.key='primeNumber';target=head(prop).slice(0,-6);}
          if(prop.length===2&&head(prop)==='Nat.Prime'){e.key='primeNumber';target=rawKey(prop.slice(1));}
        }
        if(e.key==='CharP'&&e.args.length===2)target=e.tags[0];
        if(!target)continue;
        if((e.key==='Group'||e.key==='CommGroup')&&e.args.length===1)binds.push(['#group '+target,'Group']);
        if(!attached.has(target))attached.set(target,[]);
        attached.get(target).push(e);
      }
      function addPart(text,many=false,noun=false,singular='',plural=''){
        if(!text)return;
        parts.push({text,many,noun,plural,exist:singular||(noun&&!many?article(text):text)});
      }
      const collapse=(e,v)=>{
        const key=v.v,items=(attached.get(key)||[]).filter(t=>!t.used&&t.index>e.index);
        if(!items.length||key==='_')return false;
        const label=atomic(v,d+1);
        const get=(name,n=1)=>items.find(t=>!t.used&&t.key===name&&t.args.length===n);
        const take=(name,n=1)=>{const t=get(name,n);if(t)t.used=true;return t;};
        if((head(e.typ)==='ℕ'||head(e.typ)==='Nat')&&e.typ.length===1&&take('primeNumber')){
          addPart('prime number '+label,false,true);return true;
        }
        if(!typeName(head(e.typ))||e.typ.some(isOp))return false;
        const principal=items.find(t=>!t.used&&t.args.length===1&&structures.has(t.key)&&classNouns.has(t.key));
        if(!principal)return false;
        principal.used=true;
        const u=e.typ.length>1?' in universe '+math(e.typ.slice(1),d+1):'';
        const kind=principal.key,extras=[],adj=[];
        let noun=classNouns.get(kind),suffix='';
        if(kind==='Field'){
          if(take('NumberField'))noun='number field';
          if(take('PerfectField'))adj.push('perfect');
          if(take('IsAlgClosed'))adj.push('algebraically closed');
          if(take('IsSepClosed'))adj.push('separably closed');
          if(take('IsTotallyReal'))adj.push('totally real');
          if(take('IsCMField'))adj.push('CM');
        }
        if(kind==='CommRing'||kind==='Ring'){
          if(kind==='CommRing'&&take('IsDiscreteValuationRing')){noun='discrete valuation ring';take('IsDomain');}
          else if(kind==='CommRing'&&take('IsDedekindDomain')){noun='Dedekind domain';take('IsDomain');}
          else if(kind==='CommRing'&&take('IsDomain'))noun='integral domain';
          if(take('IsNoetherianRing'))adj.push('Noetherian');
          if(kind==='CommRing'&&take('IsLocalRing'))adj.push('local');
        }
        if(kind==='Group'&&take('IsCyclic'))adj.push('cyclic');
        let topology=kind==='TopologicalSpace';
        if((kind==='Group'||kind==='CommGroup')&&get('TopologicalSpace')&&get('IsTopologicalGroup')){
          take('TopologicalSpace');take('IsTopologicalGroup');topology=true;
          noun=kind==='Group'?'topological group':'abelian topological group';
        }
        if(topology){
          if(take('CompactSpace'))adj.push('compact');
          if(take('LocallyCompactSpace'))adj.push('locally compact');
          if(take('T2Space'))adj.push('Hausdorff');
          if(take('TotallyDisconnectedSpace'))adj.push('totally disconnected');
          if(take('SecondCountableTopology'))adj.push('second-countable');
        }
        if(take('Nontrivial'))adj.unshift('nontrivial');
        if(take('Finite'))adj.unshift('finite');
        if(take('Infinite'))adj.unshift('infinite');
        if(take('Nonempty'))adj.unshift('nonempty');
        if(take('CharZero'))suffix+=' of characteristic zero';
        const cp=take('CharP',2);
        if(cp)suffix+=' of characteristic '+math(cp.args[1],d+1);
        const modules=items.filter(t=>!t.used&&t.key==='Module'&&t.args.length===2);
        if(kind==='AddCommGroup'&&modules.length){
          const finite=items.find(t=>!t.used&&t.key==='FiniteDimensional'&&t.args.length===2&&modules.some(m=>m.tags[0]===t.tags[0]));
          if(finite){
            const primary=modules.find(t=>t.tags[0]===finite.tags[0]);
            finite.used=true;primary.used=true;
            noun='finite-dimensional vector space';
            suffix+=' over '+math(primary.args[0],d+1);
          }
        }
        for(const mod of modules)if(!mod.used){
          mod.used=true;
          extras.push('a module structure over '+math(mod.args[0],d+1));
        }
        const alg=take('Algebra',2);
        if(alg)extras.push('an algebra structure over '+math(alg.args[0],d+1));
        const tower=take('IsScalarTower',3);
        if(tower)extras.push('compatible scalar actions along '+tower.args.map(p=>math(p,d+1)).join(' → '));
        if(extras.length)suffix+=' with '+join(extras);
        addPart([...adj,noun,label].join(' ')+u+suffix,false,true);
        return true;
      };
      const ordinary=(e,names)=>{
        const {typ,special,domain}=e;
        const many=names.length>1;
        const labels=names.filter(n=>n.v!=='_').map(n=>atomic(n,d+1)),label=join(labels);
        if(special==='class'){
          const description=type(typ,d+1);
          const assume=/^the (?:assumption|condition) that /.test(description);
          if(assume&&!names.length){conditions.push(description.replace(/^the (?:assumption|condition) that /,''));return;}
          if(assume){addPart('proof '+label+' that '+description.replace(/^the (?:assumption|condition) that /,''),many,true);return;}
          if(!label&&/^an element of /.test(description)){addPart('choice of structure of type '+math(typ,d+1),false,true);return;}
          addPart(namedNoun(description,label,many),many,true);
          return;
        }
        if(special&&domain.length){addPart((label||'an element')+' '+safe(normEsc(special))+' '+math(domain,d+1),many);return;}
        if(!typ.length){addPart(label||(many?'objects':'object'),many,!label);return;}
        const h=head(typ),kind=classify(typ,d+1);
        const proofName=/^(?:h|proof|hyp)(?:[_'₀-₉A-Za-z0-9]|$)/u.test(head(names));
        const assumption=kind===1||kind===0&&proofName&&
          (quantified.has(h)||/^(?:Is[A-Z]|Has[A-Z]|[A-Z][a-z]+\.)/.test(h)&&!typ.some(t=>typeArrows.has(t.v)));
        if(assumption){
          if(!label){conditions.push(claim(typ,d+1));return;}
          addPart((many?'proofs ':'proof ')+label+' that '+claim(typ,d+1),many,true);return;
        }
        if(h==='_'&&typ.length===1){addPart((label||'an object')+' of inferred type',many);return;}
        if(!many&&label&&typ.length===1&&!bigType.has(h)&&!basicTypes.has(h)&&!h.includes('.')&&!h.endsWith('ˣ')&&typ[0].kind==='word'){
          addPart(label+' ∈ '+math(typ,d+1));return;
        }
        const desc=type(typ,d+1);
        if(/^the (?:condition|assumption) that /.test(desc)){
          const cond=desc.replace(/^the (?:condition|assumption) that /,'');
          if(!label){conditions.push(cond);return;}
          addPart((many?'proofs ':'proof ')+label+' that '+cond,many,true);return;
        }
        if(/^an element of /.test(desc)&&label&&typ.length>1&&/^(?:h|hyp|proof)(?:[_'₀-₉A-Za-z0-9]|$)/u.test(head(names))){
          addPart(label+' ∶ '+math(typ,d+1),many);return;
        }
        if(/^an element of /.test(desc)&&label){
          addPart(label+' ∈ '+desc.slice('an element of '.length),many);return;
        }
        if(/^an element /.test(desc)&&label){addPart(label+' ∈ '+math(typ,d+1),many);return;}
        addPart(namedNoun(desc,label,many),many,true,'',namedNoun(desc,label,true));
      };
      scoped(binds,()=>{
        for(const e of entries){
          if(e.used)continue;
          if(!e.special&&e.names.length&&e.names.some(n=>attached.has(n.v))){
            const uncombined=[];
            for(const v of e.names)if(!collapse(e,v))uncombined.push(v);
            if(uncombined.length)ordinary(e,uncombined);
          }else ordinary(e,e.names);
        }
      });
      return {text:join(parts.map(p=>p.text)),binds,parts,conditions};
    }
    function quant(xs,d) {
      const q=head(xs),sep=binderComma(xs);
      if(sep<1)return '';
      const binders=xs.slice(1,sep),rest=xs.slice(sep+1);
      if(q==='∀ᶠ'||q==='∃ᶠ'||q==='∀ᵐ'||q==='∃ᵐ'){
        const i=binders.findIndex(t=>t.v==='in'||t.v==='∂'),bound=i<0?binders:binders.slice(0,i);
        const info=binder(bound,d+1,true),body=scoped(info.binds,()=>claim(rest,d+1));
        const filter=i<0?[]:binders.slice(i+1),raw=math(filter,d+1);
        const v=info.text||math(bound,d+1);
        if(q==='∀ᵐ')return 'for almost every '+v+(filter.length?' with respect to '+raw:'')+', '+body;
        if(q==='∃ᵐ')return 'the set of '+v+' for which ('+body+') has nonzero measure'+(filter.length?' with respect to '+raw:'');
        const desc=filterInfo(filter,d+1),positive=q==='∀ᶠ';
        const many=info.parts.length===1&&info.parts[0].plural?info.parts[0].plural:v;
        if(desc.kind==='atTop'||desc.kind==='atBot')return (positive?'for all sufficiently ':'for arbitrarily ')+(desc.kind==='atTop'?'large ':'small ')+many+', '+body;
        if(desc.kind==='cofinite')return (positive?'for all but finitely many ':'for infinitely many ')+many+', '+body;
        if(desc.kind==='nhds')return (positive?'for every '+v+' sufficiently near ':'for '+v+' arbitrarily near ')+desc.value+desc.restriction+', '+body;
        if(desc.kind==='ae')return positive?'for almost every '+v+' with respect to '+desc.value+', '+body:'the set of '+v+' for which ('+body+') has nonzero measure with respect to '+desc.value;
        return (positive?'eventually':'frequently')+' as '+v+' varies'+(filter.length?' along '+raw:'')+', '+body;
      }
      const info=binder(binders,d+1,true),body=scoped(info.binds,()=>claim(rest,d+1));
      const assumptions=join(info.conditions);
      if(q==='∀'||q==='∀ᵉ'||q==='∀ᶜ'){
        if(!info.parts.length&&assumptions)return 'if '+assumptions+', then '+body;
        const each=join(info.parts.map(p=>(p.many?'all ':'every ')+p.text));
        const prefix=each||'every '+(info.text||'object under consideration');
        return 'for '+prefix+(assumptions?' such that '+assumptions:'')+', '+body;
      }
      const many=info.parts.length>1||info.parts[0]?.many;
      const desc=join(info.parts.map(p=>p.exist))||info.text||'an object under consideration';
      const conclusion=assumptions?assumptions+' and ('+body+')':body;
      if(q==='∃!')return 'there exists a unique '+desc.replace(/^(?:a|an) /,'')+' such that '+conclusion;
      return (many?'there exist ':'there exists ')+desc+' such that '+conclusion;
    }
    function claim(xs,d=0) {
      xs=unwrap(xs);
      const g=protect(xs,d,'claim');if(g!==null)return g;
      if(!xs.length)return 'the indicated condition holds';
      const f=head(xs);
      if(f==='True'&&xs.length===1)return 'the assertion is true';
      if(f==='False'&&xs.length===1)return 'a contradiction follows';
      if(quantified.has(f)){const t=quant(xs,d+1);if(t)return t;}
      if(lets.has(f)){
        const p=letParts(xs);
        if(p){
          return withLet(p,d,true);
        }
      }
      if(f==='if'){
        const p=ifParts(xs);
        if(p){
          const colon=at(p[0],':');
          const guard=colon===1?claim(p[0].slice(2),d+1)+' (with proof '+atomic(p[0][0],d+1)+')':claim(p[0],d+1);
          return 'if '+guard+', then '+claim(p[1],d+1)+', and otherwise '+claim(p[2],d+1);
        }
      }
      let pivot=-1,prec=99;
      for(let j=0;j<xs.length-1;j++){
        const v=xs[j].v;
        if(largeOps.has(v)){j=bigSpan(xs,j).end-1;continue;}
        if(isBinding(v))break;
        if(!j)continue;
        const q=v==='↔'?1:v==='→'||v==='⇒'?2:v==='∨'?3:v==='∧'?4:99;
        if(q<prec){prec=q;pivot=j;}
      }
      if(pivot>0){
        const op=xs[pivot].v, left=xs.slice(0,pivot),right=xs.slice(pivot+1);
        const side=(a,antecedent=false)=>{
          const x=unwrap(a),grouped=a!==x;
          const text=claim(a,d+1);
          const wrapped=grouped&&(quantified.has(head(x))||x.some(t=>['↔','→','∨','∧'].includes(t.v)));
          const mixed=antecedent&&x.some(t=>t.v==='∨')||op==='∨'&&x.some(t=>t.v==='∧')||op==='∧'&&x.some(t=>t.v==='∨');
          return wrapped||mixed?'('+text+')':text;
        };
        if(op==='→'||op==='⇒'){
          const typed=a=>a.length===1&&a[0].kind==='group'&&['(','{','[','⦃'].includes(head(a))&&
            (head(a)==='['||at(a[0].kids,':')>0&&a[0].kids.slice(0,at(a[0].kids,':')).every(t=>t.kind==='word'));
          if(typed(left)){
            const info=binder(left,d+1,true),lead=join(info.parts.map(p=>(p.many?'all ':'every ')+p.text));
            const body=scoped(info.binds,()=>claim(right,d+1));
            if(!lead&&info.conditions.length)return 'if '+join(info.conditions)+', then '+body;
            if(lead)return 'for '+lead+(info.conditions.length?' such that '+join(info.conditions):'')+', '+body;
          }
          const parts=[side(left,true)];let tail=right;
          while(tail.length&&parts.length<14&&!isBinding(head(tail))){
            const n=tail.findIndex(t=>isBinding(t.v)||['→','⇒','↔'].includes(t.v));
            if(n<=0||!['→','⇒'].includes(tail[n].v)||typed(tail.slice(0,n)))break;
            parts.push(side(tail.slice(0,n),true));tail=tail.slice(n+1);
          }
          return 'if '+join(parts)+', then '+side(tail);
        }
        return side(left)+(op==='↔'?' if and only if ':op==='∧'?' and ':' or ')+side(right);
      }
      if(f==='¬'||f==='Not'){
        const body=unwrap(xs.slice(1));
        if(quantified.has(head(body))&&head(body)==='∃'){
          const txt=quant(body,d+1);if(txt)return txt.replace(/^there exists (?:an? )?/,'there is no ').replace(/^there exist /,'there are no ');
        }
        return 'it is not the case that '+claim(body,d+1);
      }
      let ix=-1;
      for(let i=0;i<xs.length-1;i++){
        if(largeOps.has(xs[i].v)){i=bigSpan(xs,i).end-1;continue;}
        if(isBinding(xs[i].v))break;
        if(!i)continue;
        if(comparisons.has(xs[i].v)&&xs[i].v!=='≫'&&xs[i].v!=='≪'){ix=i;break;}
      }
      if(ix>0){
        const v=xs[ix].v;
        if(xs[ix+1]?.v==='['&&xs[ix+1].kind==='group'&&ix+2<xs.length&&coeffOps.has(v)){
          const a=math(xs.slice(0,ix),d+1),b=math(xs.slice(ix+2),d+1),data=xs[ix+1].kids;
          const raw=math(data,d+1),info=filterInfo(data,d+1);
          const where=info.kind==='atTop'?' for all sufficiently large arguments':info.kind==='atBot'?' for all sufficiently small arguments':info.kind==='cofinite'?' outside a finite set':info.kind==='nhds'?' near '+info.value+info.restriction:info.kind==='ae'?' almost everywhere with respect to '+info.value:' eventually along '+raw;
          if(v==='=ᶠ')return a+' and '+b+' agree'+where;
          if(v==='≤ᶠ')return a+' is at most '+b+where;
          if(v==='=ᵐ')return a+' and '+b+' agree almost everywhere with respect to '+raw;
          if(v==='≤ᵐ'||v==='≠ᵐ')return a+(v==='≤ᵐ'?' is at most ':' differs from ')+b+' almost everywhere with respect to '+raw;
          const asymptote=info.kind==='atTop'||info.kind==='atBot'?' at '+info.value:info.kind==='nhds'?' near '+info.value+info.restriction:' along '+raw;
          if(v==='=o'||v==='=ᵒ')return a+' is little-o of '+b+asymptote;
          if(v==='=O'||v==='=ᴼ')return a+' is big-O of '+b+asymptote;
          if(v==='=Θ')return a+' and '+b+' have the same order of growth'+asymptote;
        }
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
      if(deep||nodes.length>3800)return mode==='classify'?0:fallback(nodes,mode);
      return mode==='classify'?classify(nodes):mode==='claim'?claim(nodes):mode==='type'?type(nodes):math(nodes);
    }catch{
      // Keep a legible, escaped symbolic transcription even on malformed input.
      if(mode==='classify')return 0;
      return safe(source.replaceAll(':=','≔').replaceAll('=>','↦').replace(/\bfun\b/g,'λ'))+(mode==='claim'?' holds':'');
    }
  }
  return Object.freeze({
    classify:(raw,ctx)=>render(raw,ctx,'classify'),
    term:(raw,ctx)=>render(raw,ctx,'term'),
    claim:(raw,ctx)=>render(raw,ctx,'claim'),
    type:(raw,ctx)=>render(raw,ctx,'type')
  });
})();
