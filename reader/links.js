'use strict';
// Cross-references by name in the pinned sources. These are distinct from
// editorial citations and from dependencies of an elaborated term.
const Concordant=(()=>{
  function address(n){
    const i=Math.floor(n/10000),ordinal=n%10000,extra=edition.mentions?.extras?.[i];
    if(extra&&ordinal>extra[0]){
      const v=extra[ordinal-extra[0]];
      if(v)return named(extraId(i,v[0]));
    }
    return named(entryId(i,ordinal));
  }
  let mathlib;
  function mathUrl(n){
    if(!mathlib||n>=0)return '';
    const [paths,table]=mathlib;
    const [key,ln]=table[-n-1],file=paths[key];
    return 'https://github.com/leanprover-community/mathlib4/blob/'+edition.mentions.mathlib.revision+'/'+file.split('/').map(encodeURIComponent).join('/')+'#L'+ln;
  }
  // Use mathematical names for cited facts. The name in Lean stays available
  // from the link title. A term inside a formula keeps its notation.
  const libraryNames=new Map(Object.entries({
    'ZMod.intCast_eq_intCast_iff_dvd_sub':'the divisibility criterion for equality modulo an integer',
    'ZMod.natCast_eq_natCast_iff':'the criterion for equality of two residues',
    'abs_le':'the two-sided bound for absolute value',
    'abs_lt':'the strict two-sided bound for absolute value',
    'integrableOn_image_iff_integrableOn_abs_deriv_smul':'the change of variables criterion for integrability on an image',
    'Real.hasDerivAt_exp':'the derivative of the exponential',
    'Real.exp_injective':'injectivity of the real exponential',
    'Real.range_exp':'the range of the real exponential',
    'Set.image_univ':'the image of the whole domain',
    image_univ:'the image of the whole domain',
    integrableOn_univ:'the criterion for integrability on the whole space',
    integrable_congr:'invariance of integrability under almost everywhere equality',
    'MeasurableSet.univ':'measurability of the whole space',
    Continuous:'continuity','Set.range':'the range',NumberField:'the number field structure',
    dotProduct:'the dot product',FiniteDimensional:'finite dimensionality',
    le_sup_left:'the bound on the first term by the join',le_sup_right:'the bound on the second term by the join',
    eventually_ge_atTop:'the eventual lower bound at infinity',
    'Fintype.card':'finite cardinality',eventually_all:'the criterion for simultaneous eventual conditions over a finite index set',
    'Submodule.span':'the linear span','Finset.univ':'the full finite set',
    inv_inv:'involutivity of inversion',inv_mul_cancel:'cancellation of a left inverse',
    Submodule:'the submodule structure','Module.finrank':'the dimension',
    pow_mem:'closure under natural powers','Finset.range':'the finite initial segment',
    'Matrix.one_apply':'the entries of the identity matrix','Nat.cast_ne_zero':'the criterion for a natural number to remain nonzero after casting',
    half_pos:'positivity after halving',not_lt:'the negation of a strict inequality',
    'Units.val_one':'the underlying value of the identity unit','Ideal.Quotient.mk':'the quotient map by an ideal',
    'div_le_iff₀':'clearing a positive denominator on the left',mul_inv_cancel:'cancellation of a right inverse',
    'Fintype.ofFinite':'a finite enumeration supplied by finiteness',inv_one:'the inverse of one',
    'map_inv₀':'preservation of inversion',smul_sub:'distributivity of scalar multiplication over subtraction',
    CompactSpace:'compactness of the space',smul_add:'distributivity of scalar multiplication over addition',
    MvPolynomial:'the multivariable polynomial ring','inv_mul_cancel₀':'left inverse cancellation for a nonzero element',
    'Ideal.span':'the generated ideal','Matrix.of':'the matrix with the prescribed entries',
    IsAlgClosed:'algebraic closedness','Nat.card':'the natural-number cardinality',
    zpow_natCast:'agreement of integer and natural powers on natural exponents',
    'Real.log':'the real logarithm',eq_or_ne:'the alternative of equality or inequality',
    integral_const_mul:'pulling a constant factor out of an integral','mul_inv_cancel₀':'right inverse cancellation for a nonzero element',
    eventually_gt_atTop:'the eventual strict lower bound at infinity',
    'Finset.smul_sum':'distributivity of a scalar over a finite sum',
    continuous_id:'continuity of the identity','Finset.prod_mul_distrib':'the product of pointwise products',
    'Matrix.map_mul':'compatibility of entrywise mapping with matrix multiplication',
    'RingHom.comp_apply':'evaluation of a composite ring homomorphism',
    'Multiset.map_map':'composition of maps on multisets','le_div_iff₀':'clearing a positive denominator on the right',
    add_smul:'addition of scalars acting on one vector',sq_nonneg:'nonnegativity of a square',
    'mul_div_cancel₀':'cancellation of a nonzero factor against the denominator',
    TopologicalSpace:'the topology',IsScalarTower:'compatibility of the scalar actions',
    'Finset.induction_on':'induction on a finite set','Matrix.map_apply':'evaluation of an entrywise map',
    'LinearMap.comp_apply':'evaluation of a composite linear map','Submodule.span_induction':'induction on membership in a span',
    mul_inv_cancel_left:'left cancellation using the inverse','Real.exp':'the real exponential',
    'Matrix.smul_apply':'the entries of a scalar multiple of a matrix',mul_div_assoc:'reassociation of multiplication with division',
    smul_mul_assoc:'compatibility of scalar multiplication with multiplication',
    'pow_le_pow_left₀':'monotonicity of powers in a nonnegative base',inv_pow:'inversion of a power',
    'QuotientGroup.eq':'the coset equality criterion','RingHom.ker':'the kernel of a ring homomorphism',
    div_eq_mul_inv:'division as multiplication by an inverse',two_ne_zero:'nonvanishing of two',
    'Finset.card_univ':'the cardinality of the full finite set',mul_smul_comm:'interchanging multiplication and a scalar action',
    'Ideal.Quotient.eq_zero_iff_mem':'the vanishing criterion in a quotient by an ideal',
    mulVec_mulVec:'composition of matrix actions on vectors','Matrix.mulVec_mulVec':'composition of matrix actions on vectors',
    'Matrix.one_mul':'left multiplication by the identity matrix','Matrix.of_apply':'evaluation of a matrix at its indices',
    'Matrix.mul_one':'right multiplication by the identity matrix',norm_inv:'the norm of an inverse',
    'Finset.mem_range':'the membership criterion for a finite initial segment',
    'Nat.cast_pow':'compatibility of the natural-number embedding with powers',
    'Subtype.val_injective':'injectivity of the inclusion of a subtype',mul_apply:'evaluation of a product',
    one_apply:'evaluation of the identity element',div_pos:'positivity of a quotient',PadicAlgCl:'the algebraic closure of the p-adic field',
    abs_mul:'multiplicativity of absolute value','one_le_pow₀':'the lower bound one for a natural power',
    'Ideal.mem_span_singleton':'the principal ideal membership criterion',
    mul_le_of_le_one_right:'the product bound when the right factor is at most one',
    mul_le_of_le_one_left:'the product bound when the left factor is at most one',
    'LinearMap.ker':'the kernel of a linear map',Multiplicative:'multiplicative notation for an additive structure',
    continuous_apply:'continuity of evaluation at a fixed index','Nat.cast_mul':'preservation of multiplication of natural numbers',
    'Finsupp.single':'a function supported at a single index','Set.univ':'the whole set',
    mul_right_comm:'interchanging the two rightmost factors',IntermediateField:'an intermediate field',
    mul_sum:'left distributivity over a sum',ValuationSubring:'a valuation subring',
    le_of_mul_le_mul_left:'cancellation of the left factor in an inequality',
    'IsScalarTower.algebraMap_apply':'the composite scalar map in a tower',
    'RingHom.mem_ker':'the kernel membership criterion for ring homomorphisms',
    'Nat.cast_smul_eq_nsmul':'agreement with repeated addition for natural scalars',
    continuous_snd:'continuity of the second projection',zero_pow:'a positive power of zero',
    'Units.map':'the induced map on units',inv_pos:'the criterion for positivity of the inverse',
    isClosed_eq:'closedness of the equality locus of continuous functions',
    'Ideal.Quotient.mk_surjective':'surjectivity of the quotient map by an ideal',
    AlgebraicClosure:'the algebraic closure',IsTopologicalGroup:'the topological group structure',
    'Set.mem_ofPred_eq':'the defining membership condition','Matrix.mul_smul':'moving a scalar out of the right matrix factor',
    'LinearMap.smul_apply':'evaluation of a scalar multiple of a linear map',
    min_le_left:'the upper bound on a minimum by the first term','Finset.prod_ne_zero_iff':'the nonvanishing criterion for a finite product',
    'Matrix.mulVec':'matrix action on a vector',IsIntegral:'integrality',
    'LinearMap.range':'the image of a linear map',continuous_pi:'continuity from the coordinate maps',
    'Matrix.sub_apply':'the entries of a matrix difference',eq_top_iff:'the criterion for equality with the top element',
    'Multiset.mem_map':'the membership criterion for the image of a multiset',
    min_le_right:'the upper bound on a minimum by the second term','IntermediateField.adjoin':'the field generated by a set',
    'Matrix.smul_mul':'moving a scalar out of the left matrix factor',map_ne_zero:'preservation of nonvanishing',
    inv_ne_zero:'nonvanishing of an inverse',maximalIdeal:'the maximal ideal',
    'Ideal.mem_comap':'membership in the preimage of an ideal',mem_univ:'membership in the full set',
    'Subgroup.coe_mul':'compatibility of subgroup inclusion with multiplication',
    'Ideal.subset_span':'inclusion of the generators in their ideal','RingHom.map_det':'compatibility of determinants with ring homomorphisms',
    div_pow:'the power of a quotient','Finset.mem_image_of_mem':'membership of an image point in a finite image',
    exists_pos_mul_lt:'the existence of a sufficiently small positive factor',
    'Ideal.Quotient.eq':'the equality criterion in a quotient by an ideal',
    continuous_fst:'continuity of the first projection',right_ne_zero_of_mul:'nonvanishing of the right factor of a nonzero product',
    div_self:'self-division of a nonzero element',norm_smul:'the norm of a scalar multiple',Integrable:'integrability',
    'pow_le_pow_right₀':'monotonicity of powers in the exponent for a base at least one',
    'AlgEquiv.mul_apply':'evaluation of a product of algebra automorphisms',
    norm_div:'the norm of a quotient','Module.Finite':'finite generation of a module',
    'RingHom.id':'the identity ring homomorphism','zpow_add₀':'addition of integer exponents for a nonzero base',
    'Matrix.add_apply':'the entries of a matrix sum',isCompact_iff_compactSpace:'compactness of a set via the subspace topology',
    'Eventually.of_forall':'the eventual consequence of a pointwise statement',IsCompact:'compactness',
    'Ideal.mem_map_of_mem':'membership in the image ideal','Units.val_pow_eq_pow_val':'the underlying value of a power of a unit',
    Polynomial:'the polynomial ring',dist_comm:'symmetry of the distance',tendsto_const_nhds:'convergence of a constant function',
    'Units.mk0':'the unit represented by a nonzero element',lt_min:'the criterion for being strictly below a minimum',
    'Nat.cast_one':'preservation of one under the natural-number map',
    'LinearMap.sum_apply':'evaluation of a sum of linear maps','Set.finite_range':'finiteness of the range',
    'SetLike.mem_coe':'membership in the underlying set','Submodule.mem_top':'membership in the full submodule',
    'Multiset.map_congr':'congruence of maps on a multiset',mul_sub:'left distributivity over subtraction',
    'LinearMap.mem_ker':'the kernel membership criterion for linear maps',nhdsWithin_le_nhds:'the comparison of relative and ordinary neighbourhoods',
    'Units.mul_inv':'right inverse cancellation for units',TotallyDisconnectedSpace:'total disconnectedness',
    not_le:'the negation of a weak inequality',left_ne_zero_of_mul:'nonvanishing of the left factor of a nonzero product',
    mul_inv_rev:'reversing the factors when inverting a product','Ideal.mul_mem_left':'closure of an ideal under left multiplication',
    'RingHom.congr_fun':'evaluation of equal ring homomorphisms','Real.exp_add':'the exponential addition formula',
    'Set.range_subset_iff':'the criterion for an image to lie in a set','Set.mem_iUnion':'membership in an indexed union',
    inv_mul_cancel_right:'right cancellation using the inverse',le_mul_of_one_le_left:'the product bound for a left factor at least one',
    div_mul_eq_mul_div:'moving a factor across a quotient','MonoidHom.mem_ker':'the kernel membership criterion for monoid homomorphisms',
    sup_comm:'commutativity of the join','Finset.cons_induction':'induction by adjoining a new element to a finite set',
    'Module.End':'the endomorphism ring','Function.ne_iff':'the pointwise criterion for distinct functions',
    'Algebra.adjoin':'the algebra generated by a set','QuotientGroup.eq_one_iff':'the criterion for the identity coset',
    'Nat.cast_pos':'the criterion for positivity of a natural number after casting',isOpen_univ:'openness of the whole space',
    AddCommGroup:'the abelian group structure',aeval_X:'evaluation of a polynomial variable',
    zpow_zero:'the zeroth integer power','pow_le_one₀':'the upper bound one for powers of a base in the unit interval',
    'Submodule.Quotient.mk_eq_zero':'the vanishing criterion in a quotient module',
    'Nat.cast_le':'order comparison after casting natural numbers','MulAut.conj':'the conjugation automorphism',
    'Nat.card_eq_fintype_card':'agreement of the two finite cardinalities',add_div:'a sum divided by a common denominator',
    LinearIndependent:'linear independence','Set.mem_univ':'membership in the whole set',
    'MonoidHom.ext':'extensionality of monoid homomorphisms','Ideal.absNorm':'the absolute ideal norm',
    exp_add:'the exponential addition formula',sub_smul:'a difference of scalars acting on one vector',
    mul_inv:'the inverse of a product',IsCMField:'the CM field condition',
    pow_dvd_pow:'divisibility of powers with ordered exponents','Real.norm_of_nonneg':'the norm of a nonnegative real number',
    'Finsupp.single_apply':'evaluation of a function supported at one index','Polynomial.X':'the indeterminate',
    'Units.inv_mul':'left inverse cancellation for units',one_mulVec:'the action of the identity matrix',
    'Ideal.span_le':'the containment criterion for a generated ideal',coeff_map:'coefficients after mapping a polynomial',
    'RingHom.id_apply':'evaluation of the identity ring homomorphism',le_total:'totality of the order',
    'Function.update':'changing one function value','Polynomial.C':'the constant polynomial map',
    two_mul:'twice an element as a sum','Submodule.mem_sup':'membership in a sum of submodules',
    iSup_le:'the upper bound criterion for an indexed supremum',sub_mul:'right distributivity over subtraction',
    'Real.pi':'π','MvPolynomial.X':'a polynomial variable','Matrix.map_one':'the image of the identity matrix',
    'Finset.mem_insert_self':'membership of the newly inserted element','LinearMap.proj':'the coordinate projection',
    'Module.finBasis':'a basis indexed by the dimension','Subgroup.mem_inf':'membership in the intersection of two subgroups',
    'AlgHom.commutes':'compatibility of an algebra homomorphism with scalars',mul_mul_mul_comm:'interchanging the middle factors of a fourfold product',
    'MonoidHom.comp_apply':'evaluation of a composite monoid homomorphism',self_mem_nhdsWithin:'membership in the relative neighbourhood filter',
    'Algebra.IsAlgebraic':'algebraicity of the extension',Measurable:'measurability',sum_mul:'right distributivity over a sum',
    'Complex.norm_real':'the complex norm of a real scalar','IsFractionRing.injective':'injectivity of the inclusion into the fraction field',
    'Finset.mem_insert_of_mem':'preservation of membership under insertion','Submodule.mem_bot':'membership in the zero submodule',
    'QuotientGroup.out_eq\'':'the coset of a chosen representative','Ideal.mul_mem_right':'closure of an ideal under right multiplication',
    'Int.castRingHom':'the canonical homomorphism from the integers','Real.norm_eq_abs':'the real norm as absolute value',
    'Multiplicative.ofAdd':'the passage to multiplicative notation','LinearMap.id':'the identity linear map',
    'QuotientGroup.mk':'the map to the quotient group',zpow_ne_zero:'nonvanishing of integer powers of a nonzero element',
    lt_of_le_of_ne:'strict inequality from weak inequality and distinctness',
    'inv_lt_one_of_one_lt₀':'the inverse bound for an element greater than one',
    'IntermediateField.subset_adjoin':'inclusion of the generators in the generated field',
    'AlgEquiv.ext':'extensionality of algebra equivalences',continuous_const_mul:'continuity of multiplication by a fixed element',
    inv_mul_cancel_left:'left cancellation using the inverse','Fintype.linearIndependent_iff':'the finite-family criterion for linear independence',
    'Finset.prod_insert':'a finite product after insertion of a new factor',
    'Nat.cast_succ':'the image of a successor','Function.iterate_succ_apply\'':'evaluation of a successor iterate',
    det_mul:'multiplicativity of the determinant',sup_assoc:'associativity of the join',
    'MvPolynomial.induction_on':'induction on a multivariable polynomial','QuotientGroup.mk\'':'the quotient group homomorphism',
    norm_mul_le_of_le:'the norm bound for a product from bounds on the factors', 'Submodule.span_mono':'monotonicity of the linear span',
    integral_add:'additivity of the integral','map_smul\'':'preservation of scalar multiplication',
    inv_smul_smul:'cancellation of a scalar action by its inverse','LinearMap.sub_apply':'evaluation of a difference of linear maps',
    'Set.mem_preimage':'membership in a preimage','Multiset.induction_on':'induction on a multiset',
    div_le_one:'the criterion for a quotient to be at most one',subset_closure:'inclusion of a set in its closure',
    'IsAlgClosed.exists_pow_nat_eq':'existence of roots in an algebraically closed field',
    'Finset.sum_smul':'a finite sum of scalars acting on one vector','smul_mul\'':'compatibility of scalar multiplication with multiplication',
    'Complex.I':'the imaginary unit',mulVec_smul:'the matrix action on a scalar multiple',
    div_ne_zero:'nonvanishing of a quotient','MonoidHom.mk\'':'the construction of a multiplicative homomorphism',
    'Submodule.mem_iInf':'membership in an indexed intersection of submodules','Algebra.algebraMap_eq_smul_one':'the scalar image as a multiple of one',
    IsLocallyConstant:'local constancy','LinearMap.funLeft':'precomposition of functions as a linear map',
    'le_div_iff₀\'':'the criterion for a lower bound on a quotient','Equiv.Perm':'the permutation group',
    'Nat.le_ceil':'the bound by the natural ceiling','Matrix.one_mulVec':'the action of the identity matrix',
    'LinearMap.add_apply':'evaluation of a sum of linear maps',sup_le_sup_right:'monotonicity of the join with a fixed right argument',
    'Finset.mem_singleton':'membership in a singleton','Matrix.isUnit_iff_isUnit_det':'the determinant criterion for matrix invertibility',
    div_le_div_of_nonneg_right:'monotonicity of division by a nonnegative element on the right',
    'Finset.prod_eq_zero':'vanishing of a finite product with a zero factor',
    'Ideal.map_le_iff_le_comap':'the adjunction between image and preimage of ideals',
    dvd_mul_right:'divisibility of a product by its left factor',
    charZero_of_injective_algebraMap:'characteristic zero from injectivity of the scalar map',
    'Function.Bijective':'bijectivity','QuotientGroup.mk_out_eq_mul':'the relation between a quotient representative and the original element',
    'Algebra.subset_adjoin':'inclusion of the generators in the generated algebra','IsScalarTower.toAlgHom':'the algebra homomorphism of a tower',
    'map_one\'':'preservation of the identity',le_sup_of_le_left:'the join bound from the left term',
    'Set.subset_union_left':'inclusion of the left set in the union','Set.Finite.mem_toFinset':'membership in the enumeration of a finite set',
    zpow_neg:'negation of an integer exponent',isOpen_lt:'openness of a strict inequality locus',
    'Finset.prod_const':'the finite product of a constant family','inv_le_one_of_one_le₀':'the inverse bound for an element at least one',
    'Finset.induction':'induction on a finite set','Matrix.det_mul':'multiplicativity of the determinant',
    'Subgroup.isOpen_mono':'openness of a subgroup containing an open subgroup','Finset.sum_div':'a finite sum divided by a common denominator',
    'Finset.prod_eq_one':'the finite product of factors equal to one'
  }));
  function libraryLabel(name){
    const key=name.replace(/^_root_\./,'');
    return libraryNames.get(key)||EnglishProof.label(key)||matchTitle(key);
  }
  function mathAnchor(n,name){
    return `<a href="${mathUrl(n)}" title="Mathlib · ${esc(name)}" target="_blank" rel="noopener">${esc(libraryLabel(name))}${outbound}</a>`;
  }
  async function load(i){
    const links=edition.mentions;
    if(!links||links.revision!==edition.revision)return null;
    const block=Math.floor(i/links.batch),j=i%links.batch;
    const [forward,back,libraryIndex]=await Promise.all([
      dataFile('mentions/'+block+'.pack'),dataFile('uses/'+block+'.pack'),
      links.mathlib?(mathlib||dataFile('mathlib.pack').catch(()=>null)):null
    ]);
    return prepare(j,forward,back,libraryIndex);
  }
  function prepare(j,forward,back,libraryIndex){
    if(libraryIndex)mathlib=libraryIndex;
    const [dict,rows]=forward[j]||[[],[]];
    const uses=back[j]||[];
    const table=new Map();
    return function at(k){
      if(table.has(k))return table.get(k);
      const out=rows[k]||[],ins=uses[k]||[];
      const refs=new Map(),external=new Map();
      for(const x of out){
        const [token,n,body]=dict[x>>1];
        if(n>0)refs.set(token,{token,n,body,source:x&1,id:address(n)});
        else if(mathlib)external.set(token,{token,n,source:x&1});
      }
      const value={refs,external,ins};
      table.set(k,value);
      return value;
    };
  }
  const matchTitle=name=>name.split('.').map(s=>s.replaceAll('_',' ').replace(/([a-z])([A-Z])/g,'$1 $2')).join(' . ');
  function finder(table,local){
    function resolve(name,e,asFact=false){
      const row=table?.(e.ordinal-1),ref=row?.refs.get(name);
      if(!ref){
        const internal=local(name,e);
        if(internal)return internal;
        const n=row?.external.get(name)?.n;
        return n?mathAnchor(n,name):'';
      }
      const title=asFact&&(edition.notes[ref.id]?.[1]||(/[_]/.test(name)&&name.length<125?English.title(name,'lemma'):''));
      const label=title?'“'+title+'”':matchTitle(name);
      return `<a href="#${ref.id}" title="${esc(name)} · ${ref.id}">${esc(label)}</a>`;
    }
    resolve.sort=(name,e)=>{
      const v=table?.(e.ordinal-1)?.refs.get(name)?.body;
      return (typeof v==='string'?1:v)||local.sort?.(name,e)||0;
    };
    return resolve;
  }
  function predicate(row,e,links){
    if(!links||!['theorem','lemma','example'].includes(e.kind))return row;
    const hit=links.refs.get(e.type.trim());
    if(typeof hit?.body!=='string')return row;
    // This is a literal closed Prop definition. Do not substitute arguments
    // into an open predicate, guess its binders or change the proof goal.
    const c=English.environment({type:'',context:[],groups:[],name:'',ordinal:0},()=> '');
    const meaning=c.claim(hit.body);
    const label=edition.notes[hit.id]?.[1]||matchTitle(hit.token);
    return {...row,body:row.body+`<div class="unfolded"><p>The definition of ${entryRef(hit.id,label)} spells out the assertion.</p><p>We require that ${meaning}.</p></div>`};
  }
  function referenceRow(r,context='',tag='li'){
    const title=r.title||edition.notes[r.id]?.[1]||English.title(r.token,'declaration');
    const link=`<a href="#${r.id}" title="${esc(r.token)}">${esc(title)}</a>`;
    return `<${tag} class="reference-row"><div class="reference-label">${link} <small>${context||esc(r.id)}</small></div>
      <details class="read-here" data-preview="${r.n}"><summary aria-label="Read ${esc(title)} here">Read here</summary><div class="preview"></div></details></${tag}>`;
  }
  function outgoing(refs,role){
    const branch=[...refs.values()].filter(x=>x.source===role);
    if(!branch.length)return '';
    return `<h4>${role?'In the argument or construction':'In the statement'}</h4><ul class="reference-list">${branch.map(r=>referenceRow(r)).join('')}</ul>`;
  }
  function mathLinks(external){
    if(!external.size)return '';
    return `<details class="connections"><summary>Mathlib references <small>${number(external.size)}</small></summary>
      <p class="hint">Written names matched in Mathlib at revision ${edition.mentions.mathlib.revision.slice(0,8)}. Each link opens the corresponding source line.</p>
      <ul class="links">${[...external.values()].map(({n,token,source})=>{
        const [f,line]=mathlib[1][-n-1];
        const path=mathlib[0][f].slice(8,-5).replaceAll('/','.');
        return `<li><div>${mathAnchor(n,token)}<small>${source?'Argument':'Statement'} · ${esc(path)} · L${line}</small></div></li>`;
      }).join('')}</ul></details>`;
  }
  function markup(table,j,i){
    if(!table)return '';
    const {refs,ins,external}=table(j);
    if(!refs.size&&!ins.length&&!external.size)return '';
    return `<div class="occurrences">
      ${refs.size?`<details class="connections"><summary>Names in this entry <small>${number(refs.size)}</small></summary>
        <p class="hint">Links match written names in this file or its imports. They can miss inferred arguments and overloaded notation.</p>
        ${outgoing(refs,0)}${outgoing(refs,1)}</details>`:''}
      ${mathLinks(external)}
      ${ins.length?`<details class="connections" data-citing="${i}" data-ordinal="${j}">
        <summary>Other entries mentioning this name <small>${number(ins.length)}</small></summary>
        <p class="hint">These references come from matching names in statements and arguments.</p><div class="use-list"></div></details>`:''}</div>`;
  }
  async function label(n){
    const id=address(n),i=Math.floor(n/10000),ordinal=n%10000;
    const meta=edition.notes[id];
    if(meta)return [id,meta[1],edition.titles[i]||'Module '+i];
    const m=await moduleData(i);
    if(ordinal<=m.headers.length)return [id,viewTitle(m,ordinal-1),edition.titles[i]||moduleName(m)];
    const a=edition.mentions.extras[i];
    const [ln,name,kind]=a[ordinal-a[0]];
    return [id,English.title(name,kind,ln),moduleName(m)];
  }
  // Expand exactly one statement on request. Never embed its lists of names,
  // chapter navigation or source panels recursively inside the citing entry.
  async function preview(n){
    const id=address(n),i=Math.floor(n/10000),j=n%10000-1;
    const note=edition.notes[id]?(await noteData(i)).find(x=>x.id===id):null;
    const entry=note||(await readFile(await moduleData(i))).get(j);
    if(entry.id!==id)throw Error('This reference changed. Reload the chapter.');
    const caption=note?editorialCaption:entry.shared?'Shared expository note':sourceCaption+' · automatic';
    const heading=argumentHeading(entry);
    return `<div class="eyebrow">${esc(entry.kind)} <i></i> ${caption}</div>
      <h5>${esc(entry.title)}</h5>
      <div class="note-body">${entry.body}</div>
      ${entry.proof?`<details class="preview-proof"><summary>${esc(heading)}</summary><div class="argument">${entry.proof}</div></details>`:''}
      <p class="hint">${entryRef(id,'Open full entry →')}</p>`;
  }
  async function fillPreview(ev){
    const box=ev.target;
    if(!box.open||!box.dataset.preview||box.dataset.ready)return;
    const el=box.querySelector('.preview');
    box.dataset.ready='yes';
    el.innerHTML='<p role="status" class="hint">Opening this entry…</p>';
    try{
      const body=await preview(Number(box.dataset.preview));
      if(el.isConnected)el.innerHTML=body;
    }catch(err){
      delete box.dataset.ready;
      el.textContent=err.message+' Close and reopen to retry.';
    }
  }
  function bind(){
    for(const list of document.querySelectorAll('.reference-list')){
      list.addEventListener('toggle',fillPreview,true);
    }
    for(const box of document.querySelectorAll('[data-citing]')){
      box.addEventListener('toggle',async()=>{
        if(!box.open||box.dataset.ready)return;
        box.dataset.ready='yes';
        const i=+box.dataset.citing,k=+box.dataset.ordinal,target=box.querySelector('.use-list');
        target.innerHTML='<p class="hint" role="status">Opening references…</p>';
        try{
          const table=await load(i),list=table(k).ins;
          const size=8;
          async function fill(page){
            const start=(page-1)*size;
            const entries=await Promise.all(list.slice(start,start+size).map(label));
            if(!target.isConnected)return;
            target.innerHTML=`<ul class="links">${entries.map(([id,title,module])=>`<li><div>${entryRef(id,title)}<small>${esc(module)} · ${esc(id)}</small></div></li>`).join('')}</ul>`+resultsPager(list.length,page,size);
          }
          target.onclick=async ev=>{
            const b=ev.target.closest('[data-page]');
            if(!b)return;
            try{await fill(Number(b.dataset.page));box.querySelector('summary').scrollIntoView({block:'start'})}
            catch(e){delete box.dataset.ready;target.textContent=e.message}
          };
          await fill(1);
        }catch(err){delete box.dataset.ready;target.textContent=err.message}
      });
    }
  }
  return {load,prepare,markup,address,bind,preview,mathLinks,label,referenceRow,finder,predicate,matchTitle,libraryLabel};
})();
