'use strict';
// Stable URL slug, display title, reading tag, scope and (where applicable) a source passage.
const problems = {
  "Zeros and primes": {
    "rh": [
      "Riemann hypothesis",
      "G004",
      "Every nontrivial zero of the Riemann zeta function lies on \\(\\Re s=1/2\\).",
      "X046562N00001"
    ],
    "grh": [
      "Generalized Riemann hypothesis for Dirichlet characters",
      "G004",
      "For primitive Dirichlet characters viewed as finite-order Hecke characters over \\(\\mathbf Q\\), the nontrivial zeros lie on \\(\\Re s=1/2\\).",
      "X046562N00004"
    ],
    "dedekind-grh": [
      "Dedekind zeta functions",
      "X066045N00001",
      "For every number field \\(K\\), all zeros of the entire function \\(\\xi_K(s)\\) lie on \\(\\Re s=\\tfrac12\\).",
      null,
      "Embed \\(K\\) in a finite Galois extension \\(L/\\mathbf Q\\) containing \\(i\\). A [Castelnuovo–Severi inequality](#X065446N00003) for weighted prime sums gives a [one-sided bound](#X024190N00004) \\(E_\\sigma(u)\\le Cu\\) for each smoothed Frobenius error. The [analytic argument](#X046995N00008) uses the permutation character on the embeddings of \\(K\\) to recover \\(\\zeta_K\\) as an Artin \\(L\\)-function. A zero with \\(\\tfrac12<\\Re s<1\\) would give the Laplace transform of the corresponding error a pole, since the smoothing factor never vanishes there. Yet the one-sided estimate gives a [holomorphic Laplace transform](#X046995N00004) throughout this strip. The functional equation excludes zeros on the opposite side."
    ],
    "hecke-grh": [
      "Hecke characters",
      "X046562N00002",
      "For each unitary Hecke character of a number field, the meromorphic continuation of its \\(L\\)-series has no zeros in \\(\\Re s>\\tfrac12\\) away from its possible pole.",
      null,
      "The [Weil bound](#X044923N00003) majorizes smoothed sums over degree-one primes. In a normal closure, suppose some Frobenius residue has nonzero real part at a point of \\((\\tfrac12,1)\\), and choose the largest such point. The [cyclic subextension argument](#X029304N00002) shows that all these real parts are nonpositive. Their sum vanishes by the rational case, a contradiction. This excludes real zeros for the trivial character. The nonnegative difference between the majorant and the prime sum then has a [holomorphic twisted transform](#X027744N00014) for \\(\\Re s>\\tfrac12\\). Choosing a test function with nonvanishing Mellin transform forces the [residue detecting a zero](#X024295N00016) to vanish."
    ],
    "grand-rh": [
      "Grand Riemann hypothesis",
      "G004",
      "For nonempty isobaric sums of unitary cusp forms over number fields, all zeros of the completed standard \\(L\\)-function after removal of its poles lie on \\(\\Re s=1/2\\).",
      "X128465N00011"
    ],
    "rankin-selberg": [
      "Rankin–Selberg products",
      "G004",
      "For two nonempty isobaric sums of unitary cusp forms, the completed Rankin–Selberg \\(L\\)-function has all its zeros on \\(\\Re s=1/2\\) after its poles are removed.",
      "X128465N00014"
    ],
    "galois-rh": [
      "Galois \\(L\\)-functions",
      "G006",
      "For a pure geometric \\(\\ell\\)-adic representation of weight \\(w\\), every zero of its completed \\(L\\)-function after removal of poles lies on \\(\\Re s=(w+1)/2\\).",
      "X128572N00012"
    ],
    "lindelof": [
      "Generalized Lindelöf hypothesis",
      "X128939N00001",
      "For fixed standard and Rankin–Selberg \\(L\\)-functions of unitary isobaric sums over number fields, \\(L(\\sigma+it)\\ll_{L,\\varepsilon}|t|^\\varepsilon\\) uniformly for \\(\\sigma\\ge\\tfrac12\\) as \\(|t|\\to\\infty\\), for every \\(\\varepsilon>0\\).",
      null,
      "For a [unitary isobaric sum](#X128721N00010), the logarithmic Dirichlet series bounds \\(L\\) above and away from zero on \\(\\Re s\\ge2\\). At large height the open disc of radius \\(5/2\\) about \\(3+it\\) is zero-free by the preceding Riemann hypothesis. Apply Borel–Carathéodory and the [three-circles theorem](#X009223N00004) to a logarithm of \\(L\\) there. A second interpolation, now applied to \\(L\\) itself using polynomial growth on the larger disc, gives the [Lindelöf bound](#X009223N00005) \\(O_\\varepsilon(|t|^\\varepsilon)\\) up to and including the critical line. The [tensor product transfer](#X128567N00004) identifies the Rankin–Selberg factors with standard factors of another unitary sum."
    ],
    "sato-tate": [
      "Sato–Tate conjecture",
      "G011",
      "For geometric Galois representations over number fields, including smooth projective cohomology, normalized Frobenius eigenvalues are equidistributed according to Haar measure on the associated compact group.",
      "Challenge.lean#L24297-L24302"
    ],
    "joint": [
      "Joint Sato–Tate equidistribution",
      "G023",
      "For joint unitary Langlands parameters, logarithmic Frobenius averages give Haar measure, and natural averages do so exactly when no character of the closed image pulls back to a nontrivial imaginary norm power.",
      "Challenge.lean#L25411-L25425"
    ]
  },
  "Heights and rational points": {
    "abc": [
      "The \\(abc\\) conjecture",
      "X120786N00009",
      "For coprime positive integers \\(a+b=c\\) and \\(n\\ge 0\\), a computable \\(K(n)\\) gives \\(c\\le K(n)\\operatorname{rad}(abc)^{1+1/(n+1)}\\).",
      null,
      "Take \\(x=a/c\\) in the degree-one specialization of the effective number field height inequality, with \\(\\varepsilon=1/(n+1)\\). Since \\(c=a+b\\) and \\(\\gcd(a,b)=1\\), the fraction is reduced and \\(h(x)=\\log c\\). As \\(x-1=-b/c\\), every prime contributing to the [logarithmic radical](#X103810N00003) divides \\(abc\\), and each occurs only once. The discriminant of \\(\\mathbb Q\\) is one, so the additive error reduces to the computable integer \\(A(1,n)\\). [Exponentiation](#X103809N00005) gives a factor of \\(e^{A(1,n)}\\), so \\(e<3\\) justifies the [computable choice](#X106598N00007) \\(K(n)=3^{A(1,n)}\\)."
    ],
    "effective-abc": [
      "Effective \\(abc\\)",
      "X120786N00006",
      "For coprime positive integers \\(a+b=c\\) and \\(n\\ge0\\), \\(c\\le T_{10}(2^{15}(n+2))\\operatorname{rad}(abc)^{1+1/(n+1)}\\), where \\(T_{10}\\) iterates \\(x\\mapsto2^x\\) ten times.",
      null,
      "The [degree-one estimate](#X120786N00004) already gives the desired exponent with constant \\(3^{A(1,n)}\\). To bound this integer, the proof tracks the growth of the degrees under polynomial elimination and passage to integral coordinates. Combining these bounds with the estimates for the auxiliary polynomials gives the [additive error bound](#X106840N00022) \\(A(1,n)\\le T_9(L+300)\\), where \\(L=17600(n+2)\\). Raising three to this power costs one more exponential and a shift of two in the argument. Since \\(L+302\\le 2^{15}(n+2)\\), the [tower comparison](#X106840N00025) gives the stated constant."
    ],
    "number-fields-abc": [
      "Number field \\(abc\\)",
      "X119056N00001",
      "For \\(x\\ne 0,1\\) in a degree-\\(d\\) number field \\(F\\), the normalized height satisfies \\(h(x)\\le(1+\\varepsilon)\\operatorname{rad}_F(x)+O_{d,\\varepsilon}(1+\\log|D_F|)\\) for every \\(\\varepsilon>0\\), with normalized logarithmic radical.",
      null,
      "The [uniform reduction](#X102998N00013) chooses \\(t\\) with \\(1/(t+1)<\\varepsilon\\). It suffices to prove the estimate with this smaller error in the coefficient of the radical. Suppose it fails. Then the normalized logarithmic radical is at most \\((1-1/(t+2))h(x)\\). This deficit yields integral coordinates satisfying seven polynomial relations and bounds on their sizes and norms. The [contradiction at a suitable prime](#X103835N00004) uses two of these coordinates, \\(c,m\\). The prime avoids \\(N_{F/\\mathbb Q}(cm)\\), yet the relations and height bounds force a monomial in the reductions of their conjugates to vanish. Every factor is nonzero by the choice of prime."
    ],
    "many-terms": [
      "Several-term \\(abc\\)",
      "X125019N00002",
      "For fixed number field \\(F\\), \\(g\\ge n\\) and \\(x\\in F^n\\) outside an explicitly bounded polynomial exceptional set, \\(h(1:x)\\le(1+1/(g+1))r_F(x)+O_{F,g}(1)\\), where the normalized log radical counts primes at which some \\(x_i\\) or \\(1+\\sum_i x_i\\) fails to be a unit.",
      null,
      "Write \\(z=(1+\\sum_i x_i,x_1,\\ldots,x_n)\\). A zero entry already gives an exceptional equation. Otherwise, at each place omit an entry \\(z_j\\) of largest absolute value. The [logarithmic Jacobian of the remaining entries](#X122994N00011) is \\(z_j/\\prod_i z_i\\). The common denominator disappears by the product formula, and each prime where an entry fails to be a unit costs at most one logarithmic norm. Recovering \\(1\\) by subtraction gives \\(h(1:x)\\le h(z)+\\log(n+1)\\). Outside the exceptional set, the [frame estimate](#X123279N00002) therefore gives \\(H-r_F(x)\\le H/(g+2)+O_{F,g}(1)\\), where \\(H=h(1:x)\\). Moving the height term to the left yields the factor \\(1+1/(g+1)\\)."
    ],
    "vojta": [
      "Vojta’s inequality for logarithmic forms",
      "X125019N00002",
      "For pairs with a logarithmic chart cover of type \\((m,k)\\) and presentation bounded by \\(g\\), specializations \\(y\\) over a fixed number field \\(F\\) outside an explicit polynomial exceptional set satisfy \\(h(p(y))\\le mN^{(1)}(y)+(k+1/(g+1))h(y)+O_{F,g}(1)\\) for the prescribed system of forms \\(p\\). Here the bounded integral forms represent the functions in the charts up to a common factor, \\(p_i(x)=q f_i\\), and the exceptional equations involve the chosen transcendence coordinates.",
      null,
      "Choose [derivations dual to the transcendence coordinates](#X108184N00001). If the change of basis has determinant \\(\\delta\\), each old logarithmic Jacobian is \\(\\delta\\) times the new one. Dividing every \\(f_i\\) by \\(\\delta^m\\) and multiplying \\(q\\) by \\(\\delta^m\\) preserves the forms \\(p_i\\). [Summing the chart estimates](#X102512N00008) gives \\(k h(y)\\), the truncated count \\(mN^{(1)}(y)\\) and \\(m\\) sums of logarithmic Jacobian terms. Away from the exceptional equations, the [bound for each sum](#X122998N00002) is \\(h(y)/(g+1)^2+O_{F,g}(1)\\) after normalization. Since \\(m\\le g\\), their combined height coefficient is at most \\(1/(g+1)\\)."
    ],
    "bombieri-lang": [
      "Bombieri–Lang for hypersurfaces",
      "X125019N00002",
      "On a smooth hypersurface \\(\\Phi=0\\) over \\(\\mathbb Q\\) of degree \\(>n+1\\) in \\(\\mathbb P^n\\), points over a fixed number field with \\(\\partial_0\\Phi\\ne0\\) have explicitly bounded height or satisfy a nonzero homogeneous integral relation in \\(x_1,\\ldots,x_n\\) of explicitly bounded degree and coefficients.",
      null,
      "Compare two estimates for the height of the gradient. Where \\(\\partial_0\\Phi\\ne0\\), the ratios \\(-\\partial_i\\Phi/\\partial_0\\Phi\\) describe the tangent hyperplane. Expressing the gradient by the maximal minors of a tangent basis gives the [upper bound](#X122991N00016) \\((n+1/2)h(x)+O(1)\\), unless a bounded homogeneous relation holds among \\(x_1,\\ldots,x_n\\). Smoothness implies that the partial derivatives have no common projective zero. For \\(d=\\deg\\Phi\\), the [effective Nullstellensatz estimate](#X106879N00004) thus gives the lower bound \\((d-1)h(x)-O(1)\\). Since \\(d-1\\ge n+1\\), comparison leaves at least half the height bounded by explicit constants."
    ],
    "mordell": [
      "Effective Mordell for weighted models",
      "X121115N00007",
      "For geometrically irreducible monic weighted forms \\(G\\) satisfying the stated common-resultant degree condition with auxiliary data, \\(G(1,t;s)=0\\) over a number field \\(F\\) bounds \\(h(t)\\) linearly in the coefficient and auxiliary heights and \\(1+\\log|D_F|\\), with a computable factor depending only on the weights, degree and \\([F:\\mathbb Q]\\).",
      null,
      "Suppose \\(h(t)\\) exceeds the proposed bound. After a change of model, write the transformed parameter as \\(z/x\\) with [integral coordinates](#X105124N00005) of controlled size. Adjoin to the curve equation the Bézout relation \\(ux+vz=m\\), where \\(m\\) is the absolute norm of the ideal \\((x,z)\\). At a suitable prime, the [height estimates](#X104536N00007) force a space of polynomials in the first two Witt coordinates to vanish at the point. The resultant hypothesis allows one to construct a polynomial for each conjugate whose [product](#X103806N00027) belongs to this space but has nonzero value. The [constants are computable](#X120882N00009)."
    ]
  },
  "Abelian varieties": {
    "mumford-tate": [
      "Mumford–Tate conjecture",
      "X043918N00002",
      "For an abelian variety over a number field with a chosen period basis, the \\(\\ell\\)-adic Galois image after a finite extension and the Mumford–Tate group over \\(\\mathbb Q_\\ell\\) have the same vanishing ideal. The linked argument assumes a generation statement for the core. The accompanying result supplies that input.",
      "X080532N00001",
      "Complex uniformization puts the Hodge action and the Galois action on torsion in the same period coordinates. The [fixed-vector congruence](#X080532N00001) enters the proof that the spaces of Tate tensors arise from rational subspaces. Comparing these with Hodge tensors gives one inclusion of vanishing ideals after adjoining a field over which finitely many generating tensors transform by the required cyclotomic power. The [reverse inclusion](#X042794N00005) uses Galois-stable lines in tensor spaces. A [change of basis](#X035171N00010) transports both ideals to the chosen period basis."
    ],
    "tate": [
      "Tate’s endomorphism theorem",
      "X061980N00005",
      "For an abelian variety \\(A/K\\) over a number field, \\(V_\\ell A\\) is semisimple and \\(\\operatorname{End}_K(A)\\) spans its Galois commutant over \\(\\mathbb Q_\\ell\\).",
      null,
      "First restrict to a [subgroup of finite index](#X045047N00004) for which the trace pairing on the span of the Galois image is nondegenerate and geometric endomorphisms span the commutant. The trace criterion gives an equivariant projection onto each invariant subspace. [Averaging the projection](#X049869N00006) over cosets gives a Galois-equivariant complement. For an operator commuting with the full Galois group, average its expression in geometric endomorphisms. The resulting sums of conjugates [descend to the ground field](#X049869N00007), since their Galois conjugates agree on the dense set of \\(\\ell\\)-power torsion points."
    ],
    "modularity": [
      "Modularity of elliptic curves",
      "X128510N00001",
      "Every elliptic curve over a number field has a rank-two isobaric automorphic representation matching its Euler factors and conductor, cuspidal in the non-CM case.",
      null,
      "The [modularity argument](#X106809N00001) first applies automorphy of cohomology to the semisimplified dual of the \\(2\\)-adic Tate module. The Frobenius polynomials at good places determine the same isobaric sum for every coefficient prime. To check a finite place separately, choose a coefficient prime away from it and compare Weil–Deligne parameters. The [bad reduction calculation](#X082510N00015) gives the missing Euler factors, and the [Artin exponent calculation](#X088687N00005) identifies the conductor. For a non-CM curve, a large residual image at one prime forces irreducibility and hence cuspidality."
    ],
    "abelian": [
      "Modularity of abelian varieties",
      "G016",
      "The first étale cohomology of a \\(g\\)-dimensional abelian variety over a number field matches an isobaric family of rank \\(2g\\).",
      "Challenge.lean#L33844-L33871"
    ],
    "serre": [
      "Serre’s uniformity conjecture",
      "X069604N00008",
      "For non-CM elliptic curves over degree-\\(d\\) number fields, the mod-\\(p\\) Galois image contains \\(\\mathrm{SL}_2(\\mathbb F_p)\\) above an explicit bound depending only on \\(d\\) and equals \\(\\mathrm{GL}_2(\\mathbb F_p)\\) there if \\(p\\) is unramified.",
      null,
      "Suppose the required Galois image fails for a non-CM curve over a field of degree \\(d\\). For large \\(p\\), [pass to an isogenous curve](#X043675N00002) whose modular parameter \\(\\lambda\\) lies in a field of degree \\(D\\le16d\\). The [height inequality](#X069604N00001) applied to \\(\\lambda\\) has error \\(A\\sqrt D\\). Bounds for the radical and root discriminant then force an auxiliary integer \\(k<A\\sqrt D\\). Yet for the chosen large constant \\(A\\), the inequality \\(p\\ge A^{256}d^4\\) [permits a choice](#X045398N00016) with \\(k\\ge A\\sqrt D\\). This contradiction gives the [two image assertions](#X069604N00003)."
    ],
    "torsion": [
      "Uniform boundedness of torsion",
      "X127324N00056",
      "For abelian varieties \\(A/K\\) over number fields, \\(\\#A(K)_{\\mathrm{tors}}\\) is bounded in terms of \\(\\dim A\\) and \\([K:\\mathbb Q]\\) alone.",
      null,
      "Choose torsion coordinates for \\(A\\). At each level, rational points give vectors on which the Galois action and its complex conjugate agree. The [diagonal lattice argument](#X031290N00009) uses averaging and the vanishing trace of an antilinear block to annihilate all such vectors by a positive integer at most \\(X\\), where \\(X\\) depends only on the dimension and field degree. The integer may vary with the level, but each divides \\(X!\\). Applying the bound once more at [this common level](#X032654N00008) leaves at most \\(X\\) choices for each of the \\(2\\dim A\\) coordinates."
    ],
    "coleman": [
      "Coleman’s conjecture",
      "X127324N00054",
      "For fixed dimension and bounded number field degree, only finitely many geometric and ground-field endomorphism rings of abelian varieties occur up to isomorphism.",
      null,
      "In period coordinates, geometric endomorphisms preserve the complex structure, and those defined over the ground field must also commute with Galois. The [order bound](#X031260N00011) gives integral bases of the ambient lattice in which the respective matrix rings have additive generators with uniformly bounded entries. Each ring is saturated, so its rational span determines it by intersection with the integral matrices. Only finitely many such spans arise from the bounded generators. The [counting argument](#X031270N00011) therefore gives one finite list covering [both endomorphism rings](#X054664N00007)."
    ]
  },
  "Unlikely intersections": {
    "zilber-pink": [
      "Zilber–Pink for Siegel varieties",
      "X126199N00323",
      "On Siegel modular varieties of congruence level, every subvariety has finitely many optimal subvarieties and only finitely many maximal atypical intersections in a fixed special ambient variety.",
      null,
      "Pass to a [common theta level](#X018575N00029) whose principal congruence subgroup lies in \\(\\Gamma\\). Write \\(s(p)\\) for the dimension of the least special variety through \\(p\\). Point counting and Ax–Schanuel on arcs give an [orbit estimate](#X126199N00304). Too many distinct theta images in \\(V\\) with fixed \\(s(p)\\) and bounded complexity force a positive-dimensional \\(W\\subseteq V\\) through one such \\(p\\), with \\(s(q)\\le s(p)+\\dim W\\) throughout \\(W\\). Together with polynomial complexity bounds in the degree of algebraic points, this gives [optimal finiteness](#X126199N00312). [Descent to modular forms](#X126199N00321) gives both finiteness assertions for \\(\\Gamma\\)."
    ],
    "andre-oort": [
      "André–Oort for Siegel varieties",
      "X126580N00001",
      "At sufficiently divisible Siegel modular levels, the special subvarieties contained in a closed algebraic set lie in finitely many maximal ones, with uniform bounds for the specified theta equations.",
      null,
      "The key is that [every maximal special subvariety is optimal](#X032564N00015). The defect of \\(W\\) is the dimension of its special closure minus \\(\\dim W\\). A maximal special \\(Q\\subseteq V\\) has defect zero. Every strictly larger irreducible \\(W\\subseteq V\\) containing \\(Q\\) is strictly smaller than its special closure, by maximality, and hence has positive defect. The [uniform bounds for optimal subvarieties](#X126385N00003) therefore control the number and theta relations of the maximal special loci, as well as their complexity. Every special locus in \\(V\\) lies in a maximal one by dimension growth."
    ],
    "pink": [
      "Pink’s non-density conjecture",
      "X127184N00003",
      "For an irreducible Siegel locus \\(V\\) given by theta equations over a finitely generated field at sufficiently divisible level, a form of explicitly bounded degree cuts out a proper subset of \\(V\\) containing every \\(V\\cap T\\) for special \\(T\\subseteq S\\) with \\(\\dim V+\\dim T<\\dim S\\), where \\(S\\) is the special closure of \\(V\\).",
      null,
      "For \\(p\\in V\\cap T\\), enlarge its orbit inside \\(V\\) to a subvariety maximal among those of defect at most \\(\\dim T\\). Since \\(\\dim T<\\dim S-\\dim V\\), this gives a [proper optimal subvariety](#X032564N00008). Choose \\(\\dim V+1\\) [theta coordinates](#X032564N00017) satisfying no nonzero homogeneous relation on \\(V\\). Each proper optimal subvariety supplies a nonzero homogeneous relation over the field of definition in these coordinates. Their [product](#X032564N00018) vanishes at every required point but does not vanish identically on \\(V\\). The same bound \\(\\omega\\) controls the number of factors and their degrees, giving degree at most \\(\\omega^2\\)."
    ],
    "ax-schanuel": [
      "Differential Ax–Schanuel for \\(j\\)",
      "X020690N00001",
      "In a differential field of characteristic zero with algebraically closed constants, take \\(n\\ge1\\) Ramanujan solutions with \\(Dt_i\\ne0\\) and \\(Q_i^3\\ne R_i^2\\). The transcendence degrees over the constants of the parameters and of the \\(j\\)-values sum to at least \\(n+1\\), unless some pair is algebraically dependent in both lists.",
      null,
      "Suppose the sum of the two transcendence degrees is at most \\(n\\). Passing to [Legendre coordinates](#X018520N00027) gives a field of transcendence degree at most \\(3n\\) over the constants \\(C\\). The differential forms annihilate a nonzero derivation, so their joint image is proper. It descends to a Lie subalgebra of \\((C^3)^n\\) projecting onto every factor. The [graph lemma](#X018519N00011) identifies two projections up to an automorphism. The [Schwarzian matrix argument](#X018519N00057) then gives algebraic dependence for that pair of parameters and the same pair of Legendre coordinates, hence also for their \\(j\\)-values."
    ]
  },
  "Langlands reciprocity": {
    "local": [
      "Local Langlands",
      "G001",
      "Over each finite completion of a number field, irreducible smooth representations of \\(\\mathrm{GL}_n\\) correspond to Frobenius-semisimple Weil–Deligne representations of dimension \\(n\\).",
      "X009186N00075"
    ],
    "global": [
      "Global Langlands reciprocity",
      "G010",
      "With local Langlands data and a coefficient comparison fixed, each geometric \\(\\ell\\)-adic representation over a number field matches an algebraic isobaric family, unique up to isomorphism, by geometric Frobenius almost everywhere.",
      "X128632N00006"
    ],
    "langlands-group": [
      "Langlands group",
      "G008",
      "The field subgroups of a global Langlands datum with compact modulus kernel realize isobaric sums as continuous semisimple complex representations, with cuspidal representations corresponding to irreducible ones.",
      "X128588N00006"
    ],
    "strong-artin": [
      "Strong Artin conjecture",
      "G005",
      "Every irreducible continuous complex representation of the absolute Galois group of a number field corresponds to a unitary cuspidal representation of \\(\\mathrm{GL}_n\\) with matching local parameters.",
      "X128465N00016"
    ],
    "artin": [
      "Artin’s holomorphy conjecture",
      "G005",
      "The completed Artin \\(L\\)-function of a complex representation with no invariant vectors is entire, in particular for every nontrivial irreducible representation.",
      "X128465N00016"
    ],
    "maass": [
      "Maass forms and Artin representations",
      "G007",
      "Weight-zero Maass cusp newforms on \\(\\Gamma_0(N)\\) with nebentypus and Laplace eigenvalue \\(1/4\\) correspond after normalization to even irreducible two-dimensional Artin representations of conductor \\(N\\).",
      "X010904N00030"
    ],
    "serre-modularity": [
      "Serre modularity over totally real fields",
      "X090724N00094",
      "For sufficiently large \\(p\\) and totally real \\(F\\) with \\([F(\\zeta_p):F]>4\\), continuous totally odd two-dimensional mod \\(p\\) representations irreducible over \\(F(\\zeta_p)\\) have Frobenius traces matching parallel weight-two Hilbert cusp forms modulo \\(p\\) almost everywhere.",
      null,
      "The proof passes to the contragredient \\(\\bar\\rho^\\vee\\), which remains odd and irreducible over \\(F(\\zeta_p)\\). A Teichmüller character fixes the determinant in the [construction of a potentially crystalline lift](#X084110N00036) with Hodge–Tate weights \\(0,1\\). The residually irreducible Fontaine–Mazur theorem then gives a cusp form of parallel weight two. Taking the trace at inverse Frobenius [cancels the effect of duality](#X084110N00037) upon reduction. Finally, [integrality and comparison of residue fields](#X075707N00020) give the congruence for the prescribed identification of the residue field with \\(\\overline{\\mathbf F}_p\\)."
    ],
    "potential": [
      "Potential automorphy over CM fields",
      "X099047N00006",
      "Over CM \\(F\\supset\\mu_{2p}\\), regular geometric \\(p\\)-adic representations of rank at least two irreducible over \\(F(\\mu_{p^\\infty})\\) acquire cuspidal matches over CM extensions linearly disjoint from any prescribed finite Galois extension of \\(F\\). The comparison uses inverse Frobenius and the weight normalization \\(q_v^{w/2}\\). The argument calls on a separate lifting theorem with change of weight.",
      "X100064N00109",
      "The argument uses [lifting with change of weight](#X100064N00109) to obtain, in particular, [lifting with monodromy at \\(p\\)](#X099047N00002). Over successive CM extensions disjoint from the prescribed field, it [constructs auxiliary representations](#X085437N00015) \\(A_i\\) for which both \\(A_i\\) and \\(\\rho\\otimes A_i\\) have automorphic matches. The gaps between the new weights are chosen large enough to keep the requisite tensor products regular. Once there are sufficiently many factors, the [untensoring argument](#X085437N00017) recovers a cuspidal match for \\(\\rho\\). Cancelling the auxiliary weights in the sums of infinitesimal characters determines its infinity type."
    ]
  },
  "Functoriality": {
    "functoriality": [
      "Langlands functoriality",
      "G009",
      "For products of restrictions of scalars of general linear groups over number fields, continuous \\(L\\)-homomorphisms that respect the Galois projection and are holomorphic on the dual groups transfer isobaric families compatibly at every place.",
      "X129015N00015"
    ],
    "base-change": [
      "Base change",
      "G005",
      "Across every finite extension of number fields, restricting local parameters at every place takes isobaric families to isobaric families of the same rank.",
      "X128465N00015"
    ],
    "induction": [
      "Automorphic induction",
      "G005",
      "For every finite extension \\(K/F\\) of number fields, induction of local parameters gives an isobaric transfer from \\(\\mathrm{GL}_n/K\\) to \\(\\mathrm{GL}_{n[K:F]}/F\\).",
      "X128465N00015"
    ],
    "tensor": [
      "Tensor products",
      "G009",
      "The tensor product of parameters gives an isobaric lift from \\(\\mathrm{GL}_m\\times\\mathrm{GL}_n\\) to \\(\\mathrm{GL}_{mn}\\) over any number field, including at ramified places.",
      "Challenge.lean#L32760-L32762"
    ],
    "symmetric": [
      "Symmetric powers",
      "G009",
      "Every symmetric power of the standard representation of \\(\\mathrm{GL}_n(\\mathbf C)\\) gives an isobaric lift over number fields matching local parameters at every place.",
      "Challenge.lean#L34504-L34514"
    ],
    "exterior": [
      "Exterior powers",
      "G009",
      "For \\(1\\le d\\le n\\), the exterior power \\(\\bigwedge^d\\) gives an isobaric lift from \\(\\mathrm{GL}_n\\) to \\(\\mathrm{GL}_{\\binom nd}\\) matching all local parameters.",
      "Challenge.lean#L34504-L34514"
    ],
    "buzzard-gee": [
      "Buzzard–Gee for general linear groups",
      "G009",
      "For products of restrictions of scalars of general linear groups, \\(L\\)-algebraic isobaric families correspond to geometric semisimple \\(\\ell\\)-adic \\(L\\)-group parameters up to dual-group conjugacy.",
      "X128776N00011"
    ],
    "clozel": [
      "Clozel’s rationality conjecture",
      "G012",
      "The finite part of a nonzero \\(C\\)-algebraic isobaric sum is defined over its field of rationality, a totally real or CM number field.",
      "Challenge.lean#L33670-L33681"
    ]
  },
  "The spectrum": {
    "ramanujan": [
      "Generalized Ramanujan conjecture",
      "G003",
      "Every unitary cuspidal representation of \\(\\mathrm{GL}_n\\) over a number field is tempered at all places, with Satake parameters of modulus one at unramified places.",
      "X128465N00012"
    ],
    "petersson": [
      "Ramanujan–Petersson bounds",
      "G020",
      "For spherical cuspidal Hecke eigenvectors on \\(\\mathrm{GL}_n\\), the block operator of index \\(i\\) has eigenvalue bounded in absolute value by \\(\\binom ni q_v^{i(n-i)/2}\\).",
      "Challenge.lean#L22867-L22868"
    ],
    "selberg": [
      "Selberg’s eigenvalue conjecture",
      "G003",
      "Nonzero weight-zero cuspidal Laplace eigenforms of congruence level have eigenvalue at least \\(1/4\\) at real places and at least \\(1\\) at complex places.",
      "X128654N00015"
    ],
    "arthur": [
      "Arthur–Ramanujan conjecture",
      "G028",
      "For the split and Chevalley models at a finite place, spherical automorphic parameters have simple coroot absolute values \\(q_v^{d_i/2}\\) with the \\(d_i\\) coming from one dual \\(\\mathfrak{sl}_2\\)-triple.",
      "Challenge.lean#L37369-L37376"
    ],
    "iwahori": [
      "Generic temperedness at Iwahori level",
      "G029",
      "For the split and Chevalley models at a finite place, every irreducible unitary generic representation weakly contained in the adelic quotient and admitting a nonzero Iwahori fixed vector is tempered.",
      "X062248N00001"
    ],
    "orthogonality": [
      "Selberg orthogonality",
      "X128832N00005",
      "For unitary isobaric sums \\(A,B\\) over \\(\\mathbb Q\\), \\(\\sum_{p\\le x}a_A(p)\\overline{a_B(p)}/p=m\\log\\log x+O(1)\\), where \\(m\\) counts matching pairs of cuspidal constituents with multiplicity.",
      null,
      "Form the unitary weak tensor product \\(Y\\) of \\(A\\) and \\(B^\\vee\\). At almost every prime, [duality conjugates the Satake trace](#X128832N00002), so the coefficient of \\(p^{-s}\\) in \\(\\log L(Y,s)\\) is \\(a_A(p)\\overline{a_B(p)}\\). The [pole formula](#X070925N00008) counts one contribution at \\(s=1\\) for each matching pair of constituents, with multiplicity. Thus \\((\\sigma-1)^m L(Y,\\sigma)\\) tends to a nonzero limit as \\(\\sigma\\downarrow1\\). The [Mertens estimate](#X009224N00008) converts this limit into the term \\(m\\log\\log x\\), with bounded error even after changing finitely many prime coefficients."
    ],
    "factorization": [
      "Selberg factorization",
      "X128832N00007",
      "A standard \\(L\\)-series of a unitary isobaric sum over a number field factors uniquely into unitary cuspidal \\(L\\)-series over \\(\\mathbb Q\\) within this automorphic family.",
      null,
      "[Automorphic induction](#X128721N00006) carries the given sum to a unitary isobaric sum over \\(\\mathbf Q\\) with the same Dirichlet coefficients. Its Euler product factors over its cuspidal constituents for \\(\\Re s>1\\). To [recover each multiplicity](#X128832N00006), pair the prime coefficients with those of a single unitary cuspidal representation. [Selberg orthogonality](#X128832N00005) gives its multiplicity as the coefficient of \\(\\log\\log x\\). Hence a factorization of a single cuspidal series into two series in this family would give two induced sums of total length one. One must be empty, and induction preserves nonemptiness."
    ]
  },
  "Galois representations": {
    "fontaine-mazur": [
      "Fontaine–Mazur conjecture",
      "G013",
      "For continuous semisimple \\(\\ell\\)-adic representations over number fields, geometricity is equivalent both to matching an algebraic isobaric family and to membership in a compatible system as defined here.",
      "Challenge.lean#L31282-L31295"
    ],
    "unramified": [
      "Unramified Fontaine–Mazur",
      "G015",
      "A continuous \\(\\ell\\)-adic representation over a number field unramified outside finitely many places has finite image if inertia has finite image at every place above \\(\\ell\\).",
      "Challenge.lean#L6536-L6544"
    ],
    "even": [
      "Even Fontaine–Mazur",
      "X100574N00002",
      "Every irreducible two-dimensional geometric \\(p\\)-adic representation over a totally real number field with distinct Hodge–Tate weights at each embedding has determinant \\(-1\\) at every complex conjugation.",
      null,
      "The [rank two argument](#X020673N00099) first applies the irreducible Fontaine–Mazur theorem to obtain a cuspidal representation of weight \\(w\\). At each real place the two infinitesimal parameters are distinct and exchanged by negation. The [real parameter calculation](#X092733N00004) gives the central character the value \\((-1)^{w+1}\\) at \\(-1\\). If \\(\\nu\\) is its Galois character and \\(\\varepsilon\\) is cyclotomic, [multiplication of the two Satake parameters](#X022750N00078) gives \\(\\det\\rho=\\nu\\varepsilon^{-w}\\) on almost all inverse Frobenius elements. Density extends the identity to complex conjugation, where the two signs multiply to \\(-1\\)."
    ],
    "weight-one": [
      "Weight one and abelian varieties",
      "G016",
      "An irreducible geometric representation over a number field of pure weight one with Hodge–Tate weights in \\(\\{0,1\\}\\) occurs as a subquotient of \\(H^1\\) of a simple abelian variety.",
      "Challenge.lean#L33872-L33878"
    ],
    "algebraic": [
      "Galois representations of algebraic forms",
      "G012",
      "After coefficient comparison, \\(L\\)-algebraic isobaric sums on \\(\\mathrm{GL}_n\\) over number fields correspond to semisimple geometric \\(\\ell\\)-adic representations, with cuspidality equivalent to irreducibility.",
      "X128634N00007"
    ],
    "monodromy": [
      "The \\(p\\)-adic monodromy theorem",
      "G027",
      "Over a finite extension of \\(\\mathbb Q_p\\), a continuous \\(p\\)-adic Galois representation is de Rham exactly when it is potentially semistable.",
      "Challenge.lean#L27210-L27215"
    ]
  },
  "Weights and motives": {
    "weight-monodromy": [
      "Weight–monodromy conjecture",
      "G014",
      "For smooth proper schemes of pure dimension over a \\(p\\)-adic field and \\(\\ell\\ne p\\), monodromy on \\(H^i_{\\mathrm{\\acute et}}\\) induces isomorphisms \\(N^j:V_{i+j}\\simeq V_{i-j}\\) between Frobenius weight spaces for all \\(j\\ge0\\).",
      "Challenge.lean#L26088-L26093"
    ],
    "jannsen": [
      "Jannsen’s \\(p\\)-adic version",
      "G014",
      "For smooth proper schemes of pure dimension over finite extensions of \\(\\mathbb Q_p\\), the \\(p\\)-adic cohomology in degree \\(i\\) is potentially semistable with Weil–Deligne parameter pure of weight \\(i\\).",
      "Challenge.lean#L26094-L26102"
    ],
    "weil": [
      "Weil conjectures at good reduction",
      "X063950N00024",
      "At good reductions of smooth projective varieties over number fields, integral Frobenius polynomials give the point counts and duality, with degree-\\(i\\) eigenvalues of absolute value \\(q^{i/2}\\).",
      null,
      "At a good place \\(v\\), choose a smooth projective model and take the Weil numbers of its special fibre. The [cohomological comparison](#X063950N00016) identifies their monic integral polynomial in each degree with the Frobenius polynomial for every auxiliary prime away from \\(v\\). Comparing two models through the same representation proves [independence of the model](#X063950N00019). Comparing the auxiliary prime with \\(2\\) at a good place away from both fixes the ranks globally. The alternating power sums giving point counts become [traces of Frobenius powers](#X063950N00010), and [duality](#X063950N00018) pairs roots by \\(\\alpha\\mapsto q_v^{\\dim X}/\\alpha\\)."
    ],
    "hasse-weil": [
      "Hasse–Weil conjecture",
      "G017",
      "For smooth proper schemes of pure dimension over number fields, the completed degree-\\(i\\) cohomological \\(L\\)-function continues meromorphically and satisfies a functional equation relating \\(s\\) and \\(i+1-s\\).",
      "Challenge.lean#L26724-L26734"
    ],
    "motivic-rh": [
      "Riemann hypothesis for motives",
      "G021",
      "For a pure geometric \\(\\ell\\)-adic representation of weight \\(w\\) over a number field, all zeros of the completed \\(L\\)-function after clearing poles lie on \\(\\operatorname{Re}s=(w+1)/2\\).",
      "Challenge.lean#L24158-L24167"
    ],
    "motives": [
      "Automorphy of cohomology",
      "G022",
      "For a smooth projective variety over a number field, Frobenius on each cohomology group determines a unique algebraic isobaric family up to isomorphism in the stated local correspondence.",
      "Challenge.lean#L24258-L24274"
    ]
  },
  "Curves and connections": {
    "section": [
      "Grothendieck’s section conjecture",
      "G018",
      "For a smooth proper geometrically connected curve of genus at least two over a number field, rational points correspond bijectively to continuous sections of the étale fundamental group sequence up to geometric conjugacy.",
      "Challenge.lean#L29491-L29501"
    ],
    "birational": [
      "Birational sections",
      "G018",
      "For a smooth proper geometrically connected curve \\(C/K\\) of any genus over a number field, each continuous section of \\(G_{K(C)}\\to G_K\\) has a unique rational centre, and every rational point occurs.",
      "Challenge.lean#L35088-L35104"
    ],
    "padic-sections": [
      "Sections at good reduction",
      "X128350N00001",
      "For a genus \\(\\ge2\\) curve with good reduction over a finite extension \\(k/\\mathbb Q_p\\), \\(p\\ge5\\), every continuous section fixes a unique place of the maximal unramified extension of its function field trivial on \\(k\\).",
      null,
      "Good reduction supplies the resolution needed for excision. After adjoining \\(\\mu_p\\), suppose the section fails to kill the mod-\\(p\\) Chern class of a rational point. The [eigenvalue count](#X021703N00002) then makes two multiplicities \\(m,m'\\) of the eigenvalue \\(1\\) in middle convolution divisible by \\(p\\), whereas excision gives \\(m'=2m+p-1\\). This contradiction and the [Roquette–Lichtenbaum argument](#X023626N00002) give index prime to \\(p\\) in every finite neighbourhood of the section. Uniqueness for the pro-\\(p\\) quotient at each level makes the [points in the tower compatible](#X021713N00013), yielding a single [fixed place](#X014899N00005) on the unramified tower."
    ],
    "hom": [
      "Grothendieck’s Hom conjecture",
      "X117886N00004",
      "For odd \\(p\\) over a sub-\\(p\\)-adic field, continuous open maps of geometrically pro-\\(p\\) curve groups over the base Galois group with nonabelian geometric target determine unique function field embeddings.",
      null,
      "Let \\(L,L'\\) be the function fields of the source and target curves. The [reduction to towers](#X103208N00006) realizes the geometric quotients by towers of covers. Noncommutativity gives cofinality on the target side, which persists upon restriction to the open geometric image. Compatibility on constants allows sufficiently small Galois automorphisms to lift simultaneously to both towers. The [unique tower morphism](#X116609N00009) is then equivariant by uniqueness, so its restriction to \\(L'\\) lands in \\(L\\). Conversely, any [embedding inducing the given homomorphism](#X102771N00003) yields the same tower morphism and hence the same embedding."
    ],
    "gt": [
      "Grothendieck–Teichmüller conjecture",
      "G018",
      "The Ihara action on the thrice-punctured projective line gives a topological isomorphism \\(G_{\\mathbf Q}\\simeq\\widehat{\\mathrm{GT}}\\) for the profinite group defined by Drinfeld pairs.",
      "Challenge.lean#L30478-L30485"
    ],
    "p-curvature": [
      "Grothendieck–Katz \\(p\\)-curvature conjecture",
      "G019",
      "An integrable connection on a vector bundle over a smooth integral scheme in characteristic zero becomes trivial on a finite étale cover exactly when its \\(p\\)-curvatures vanish on a model of some nonempty affine open for all sufficiently large primes.",
      "Challenge.lean#L35887-L35892"
    ],
    "katz": [
      "Katz’s differential Galois conjecture",
      "G019",
      "Over a characteristic-zero function field, the generic differential Galois group of an integrable connection has the smallest algebraic Lie algebra containing the \\(p\\)-curvatures modulo almost all primes.",
      "Challenge.lean#L35946-L35966"
    ]
  },
  "Shtukas and covers": {
    "shtukas": [
      "Shtukas over \\(\\mathbb Z\\)",
      "G026",
      "One system of places supports shtukas for all nonzero finite-dimensional continuous semisimple \\(\\mathbf Q_\\ell\\)-representations of number field Galois groups with finite ramification and integral Frobenius traces bounded by \\(Cq_v^\\theta\\) outside finitely many places, \\(\\theta\\ge0\\).",
      "Challenge.lean#L28684-L28689"
    ],
    "lang": [
      "Lang’s theorem over the integers",
      "G026",
      "For small families at good places, surjections whose kernels commute with Frobenius admit a single finite filtered basis for the kernel in the completed fibre, valid at every radius, under the stated closedness and scale invariance hypotheses.",
      "Challenge.lean#L28702-L28710"
    ],
    "covers": [
      "Frobenius on labelled covers",
      "G002",
      "Each cuspidal Hecke eigenform of positive rank over a number field gives an irreducible unitary representation of each labelled subgroup of an absolute cover in the prescribed model, matching Satake parameters almost everywhere.",
      "X043224N00003"
    ],
    "theta": [
      "Point classes and orders of vanishing",
      "G025",
      "For a Lie flow cover in the theta model of \\(y^2=x^3-x\\), irreducible multiplicities satisfy \\(m_H(\\pi)\\le\\operatorname{ord}_{1/2-it}L(s,\\pi_0)\\), with equality in characteristic zero under the hard flag condition.",
      "Challenge.lean#L18992-L19026"
    ],
    "spectral": [
      "A spectral interpretation of zeta zeros",
      "G025",
      "In the characteristic-zero theta model under the hard flag condition, scaled Lie flow eigenspaces have dimensions equal to the corresponding zero multiplicities of the completed Riemann zeta function.",
      "Challenge.lean#L18992-L19026"
    ],
    "finite": [
      "The eigenvalue \\(1/4\\) and finite image",
      "G024",
      "As level and nebentypus vary, the Hecke systems away from the level of weight-zero Maass cusp forms of eigenvalue \\(1/4\\) correspond to even irreducible two-dimensional complex Artin representations of \\(G_{\\mathbb Q}\\).",
      "Challenge.lean#L24977-L25013"
    ]
  }
};
