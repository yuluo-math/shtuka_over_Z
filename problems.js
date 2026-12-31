'use strict';
// Stable URL slug, display title, reading tag, scope and (where applicable) a source passage.
const problems = {
  "Zeros and primes": {
    "rh": [
      "Riemann hypothesis",
      "G004",
      "Every nontrivial zero of the Riemann zeta function \\(\\zeta(s)\\) lies on \\(\\Re s=\\tfrac12\\).",
      "X046562N00001"
    ],
    "grh": [
      "Generalized Riemann hypothesis for Dirichlet characters",
      "G004",
      "For a primitive Dirichlet character \\(\\chi\\), regarded as a finite-order Hecke character over \\(\\mathbb Q\\), every nontrivial zero of \\(L(s,\\chi)\\) lies on \\(\\Re s=\\tfrac12\\).",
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
      "Let \\(\\Pi\\) be a nonempty isobaric sum of unitary cuspidal representations of general linear groups over a number field. After clearing its poles, the completed standard \\(L\\)-function of \\(\\Pi\\) has all its zeros on \\(\\Re s=\\tfrac12\\).",
      "Challenge.lean#L23629-L23639"
    ],
    "rankin-selberg": [
      "Rankin–Selberg products",
      "G004",
      "For nonempty isobaric sums \\(\\Pi,\\Pi'\\) of unitary cuspidal representations over the same number field, every zero of the completed Rankin–Selberg \\(L(s,\\Pi\\times\\Pi')\\) lies on \\(\\Re s=\\tfrac12\\) after the poles are cleared.",
      "Challenge.lean#L23629-L23639"
    ],
    "galois-rh": [
      "Galois \\(L\\)-functions",
      "G006",
      "Fix \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Let \\(\\rho\\) be a geometric \\(\\ell\\)-adic Galois representation over a number field, pure of weight \\(w\\) with respect to \\(\\iota\\). After clearing its poles, the completed \\(L\\)-function of \\(\\rho\\) has all its zeros on \\(\\Re s=(w+1)/2\\).",
      "Challenge.lean#L24158-L24167"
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
      "For a geometric \\(\\ell\\)-adic Galois representation over a number field, the normalized geometric Frobenius classes at unramified places away from \\(\\ell\\) are equidistributed for Haar probability measure on the associated maximal compact group. This includes smooth projective cohomology.",
      "Challenge.lean#L24297-L24301"
    ],
    "joint": [
      "Joint Sato–Tate equidistribution",
      "G023",
      "For a finite family of unitary Langlands parameters over a number field, logarithmic Frobenius averages of continuous class functions give their Haar integrals on the closed joint image. Natural averages do so exactly when no continuous character of that image pulls back to a nontrivial imaginary power of the norm.",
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
      "For a \\(g\\)-dimensional abelian variety \\(A\\) over a number field \\(F\\), the dual of the rational Tate module gives \\(H^1_{\\mathrm{\\acute et}}(A_{\\overline F},\\mathbb Q_\\ell)\\). At each good place \\(v\\nmid\\ell\\), its geometric Frobenius polynomial matches that of a single isobaric family of rank \\(2g\\) independent of \\(\\ell\\).",
      "Challenge.lean#L33842-L33866"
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
      "For a finite place \\(v\\) of a number field \\(F\\), irreducible smooth complex representations of \\(\\mathrm{GL}_n(F_v)\\) correspond bijectively, up to isomorphism, to \\(n\\)-dimensional Frobenius-semisimple complex Weil–Deligne representations of \\(F_v\\).",
      "Challenge.lean#L8244-L8257"
    ],
    "global": [
      "Global Langlands reciprocity",
      "G010",
      "Fix local Langlands data and \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). For a geometric \\(\\ell\\)-adic representation of the absolute Galois group of a number field, the geometric Frobenius eigenvalues at almost all places determine a unique algebraic isobaric family up to isomorphism.",
      "Challenge.lean#L24287-L24288"
    ],
    "langlands-group": [
      "Langlands group",
      "G008",
      "Fix a global Langlands datum with compact modulus kernel. For a number field \\(F\\), isobaric sums of rank \\(n\\) correspond to conjugacy classes of continuous semisimple \\(n\\)-dimensional complex representations of the subgroup over \\(F\\). Cuspidality corresponds to irreducibility.",
      "Challenge.lean#L32586-L32597"
    ],
    "strong-artin": [
      "Strong Artin conjecture",
      "G005",
      "For a number field \\(F\\), each continuous irreducible representation \\(G_F\\to\\mathrm{GL}_n(\\mathbb C)\\) corresponds to a unitary cuspidal representation of \\(\\mathrm{GL}_n(\\mathbb A_F)\\) with matching parameters at every place.",
      "Challenge.lean#L23645-L23649"
    ],
    "artin": [
      "Artin’s holomorphy conjecture",
      "G005",
      "For a continuous complex representation of the absolute Galois group of a number field, the completed Artin \\(L\\)-function is entire if the representation has no nonzero invariant vector. This includes every nontrivial irreducible representation.",
      "Challenge.lean#L23645-L23649"
    ],
    "maass": [
      "Maass forms and Artin representations",
      "G007",
      "Normalized weight-zero Maass cusp newforms on \\(\\Gamma_0(N)\\) with nebentypus \\(\\chi\\) and Laplace eigenvalue \\(1/4\\) correspond to even irreducible two-dimensional complex Artin representations of \\(G_{\\mathbb Q}\\) of conductor \\(N\\). Their determinants are the Galois characters attached to \\(\\chi\\).",
      "Challenge.lean#L24977-L25015"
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
      "For products of restrictions of scalars of general linear groups over a number field, a continuous \\(L\\)-homomorphism preserving the Galois projection and holomorphic on the dual groups transfers isobaric families compatibly with local parameters at every place.",
      "Challenge.lean#L34867-L34873"
    ],
    "base-change": [
      "Base change",
      "G005",
      "For any finite extension \\(K/F\\) of number fields, restriction of local parameters at every place carries an isobaric family for \\(\\mathrm{GL}_n\\) over \\(F\\) to one of the same rank over \\(K\\).",
      "Challenge.lean#L23641-L23643"
    ],
    "induction": [
      "Automorphic induction",
      "G005",
      "For a finite extension \\(K/F\\) of number fields, a rank-\\(n\\) isobaric family over \\(K\\) induces one of rank \\(n[K:F]\\) over \\(F\\). At each place \\(v\\) its parameter is the direct sum of the inductions from the places \\(w\\mid v\\).",
      "Challenge.lean#L23641-L23643"
    ],
    "tensor": [
      "Tensor products",
      "G009",
      "Two isobaric families of ranks \\(m,n\\) over a number field have a tensor product lift of rank \\(mn\\), unique up to isomorphism. Its local parameters are their tensor products at every place, including the ramified ones.",
      "Challenge.lean#L32760-L32762"
    ],
    "symmetric": [
      "Symmetric powers",
      "G009",
      "For \\(n\\ge1\\) and \\(d\\ge0\\), the \\(d\\)-th symmetric power of the standard representation of \\(\\mathrm{GL}_n(\\mathbb C)\\) gives an isobaric lift of rank \\(\\binom{n+d-1}{d}\\) over any number field, matching local parameters at every place.",
      "Challenge.lean#L34504-L34513"
    ],
    "exterior": [
      "Exterior powers",
      "G009",
      "For \\(1\\le d\\le n\\), the \\(d\\)-th exterior power gives an isobaric lift from \\(\\mathrm{GL}_n\\) to \\(\\mathrm{GL}_{\\binom nd}\\) over any number field, matching local parameters at every place.",
      "Challenge.lean#L34504-L34513"
    ],
    "buzzard-gee": [
      "Buzzard–Gee for general linear groups",
      "G009",
      "For products of restrictions of scalars of general linear groups over a number field, fix \\(\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Then \\(L\\)-algebraic isobaric families up to isomorphism correspond to geometric semisimple \\(\\ell\\)-adic \\(L\\)-group parameters up to dual-group conjugacy.",
      "Challenge.lean#L32845-L32854"
    ],
    "clozel": [
      "Clozel’s rationality conjecture",
      "G012",
      "The finite part of a nonzero \\(C\\)-algebraic isobaric sum over a number field is defined over its field of rationality. This field is totally real or CM and equals the Hecke field of the corresponding \\(L\\)-algebraic twist.",
      "Challenge.lean#L33671-L33704"
    ]
  },
  "The spectrum": {
    "ramanujan": [
      "Generalized Ramanujan conjecture",
      "G003",
      "Every unitary cuspidal representation of \\(\\mathrm{GL}_n(\\mathbb A_F)\\) over a number field \\(F\\) is tempered at every place. At each unramified finite place its Satake parameters have modulus one.",
      "Challenge.lean#L23632"
    ],
    "petersson": [
      "Ramanujan–Petersson bounds",
      "G020",
      "Let \\(v\\) be a finite place of a number field \\(F\\) with residue field of size \\(q_v\\). For a cuspidal Hecke eigenvector on \\(\\mathrm{GL}_n(\\mathbb A_F)\\) spherical at \\(v\\), the block Hecke eigenvalue of index \\(0\\le i\\le n\\) has absolute value at most \\(\\binom ni q_v^{i(n-i)/2}\\).",
      "Challenge.lean#L22867-L22868"
    ],
    "selberg": [
      "Selberg’s eigenvalue conjecture",
      "G003",
      "For a nonzero weight-zero Maass cusp form of congruence level over a number field, the Laplace eigenvalue is at least \\(1/4\\) at every real place and at least \\(1\\) at every complex place.",
      "Challenge.lean#L30999-L31006"
    ],
    "arthur": [
      "Arthur–Ramanujan conjecture",
      "G028",
      "At a finite place \\(v\\) of a number field, a spherical automorphic parameter in either the split or Chevalley model has absolute values \\(q_v^{d_i/2}\\) along the simple coroots. A single \\(\\mathfrak{sl}_2\\)-triple in the dual Lie algebra gives the weights \\(d_i\\).",
      "Challenge.lean#L37369-L37383"
    ],
    "iwahori": [
      "Generic temperedness at Iwahori level",
      "G029",
      "Fix a finite place \\(v\\) of a number field \\(F\\). An irreducible unitary generic representation of \\(G(F_v)\\) with a nonzero Iwahori fixed vector is tempered if it is weakly contained in the action on the adelic quotient. The invariant measure is a probability measure in the Chevalley model and may be \\(\\sigma\\)-finite in the split model.",
      "Challenge.lean#L37556-L37571"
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
      "For a continuous semisimple \\(\\ell\\)-adic Galois representation over a number field, geometricity means finite ramification and the de Rham condition at every place above \\(\\ell\\). It is equivalent both to matching an algebraic isobaric family and to membership in a compatible system as defined here.",
      "Challenge.lean#L31282-L31295"
    ],
    "unramified": [
      "Unramified Fontaine–Mazur",
      "G015",
      "Let \\(F\\) be a number field and \\(\\rho\\colon G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) a continuous representation unramified outside finitely many places. If inertia has finite image at every place above \\(\\ell\\), then \\(\\rho\\) has finite image.",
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
      "An irreducible \\(\\ell\\)-adic representation of \\(G_F\\) for a number field \\(F\\) occurs as a subquotient of \\(H^1_{\\mathrm{\\acute et}}\\) of a simple abelian variety over \\(F\\) exactly when it is geometric, pure of weight one and has Hodge–Tate weights in \\(\\{0,1\\}\\) at every embedding.",
      "Challenge.lean#L33872-L33875"
    ],
    "algebraic": [
      "Galois representations of algebraic forms",
      "G012",
      "Fix local Langlands data and \\(\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Over a number field \\(F\\), \\(L\\)-algebraic isobaric sums on \\(\\mathrm{GL}_n\\) correspond up to isomorphism to semisimple geometric \\(\\ell\\)-adic representations of \\(G_F\\) of dimension \\(n\\). Cuspidality is equivalent to irreducibility.",
      "Challenge.lean#L23721-L23730"
    ],
    "monodromy": [
      "The \\(p\\)-adic monodromy theorem",
      "G027",
      "For a finite extension \\(K/\\mathbb Q_p\\), a continuous \\(p\\)-adic representation of \\(G_K\\) is de Rham exactly when it becomes semistable over a finite Galois extension of \\(K\\).",
      "Challenge.lean#L27207-L27214"
    ]
  },
  "Weights and motives": {
    "weight-monodromy": [
      "Weight–monodromy conjecture",
      "G014",
      "Let \\(X\\) be smooth and proper of pure dimension over a finite extension \\(K/\\mathbb Q_p\\), with \\(\\ell\\ne p\\). On \\(H^i_{\\mathrm{\\acute et}}(X_{\\overline K},\\overline{\\mathbb Q}_\\ell)\\), monodromy induces isomorphisms \\(N^j\\colon V_{i+j}\\simeq V_{i-j}\\) between Frobenius weight spaces for every \\(j\\ge0\\).",
      "Challenge.lean#L26086-L26092"
    ],
    "jannsen": [
      "Jannsen’s \\(p\\)-adic version",
      "G014",
      "For a smooth proper scheme \\(X\\) of pure dimension over a finite extension \\(K/\\mathbb Q_p\\), the representation on \\(H^i_{\\mathrm{\\acute et}}(X_{\\overline K},\\overline{\\mathbb Q}_p)\\) is potentially semistable and its Weil–Deligne parameter is pure of weight \\(i\\).",
      "Challenge.lean#L26094-L26101"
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
      "For smooth proper schemes of pure dimension over number fields, the degree-\\(i\\) cohomological \\(L\\)-function continues meromorphically. After clearing the poles, its completion satisfies \\(\\Lambda_i(s)=\\varepsilon_i\\Lambda_i(i+1-s)\\) with \\(\\varepsilon_i\\in\\{1,-1\\}\\).",
      "Challenge.lean#L26724-L26734"
    ],
    "motivic-rh": [
      "Riemann hypothesis for motives",
      "G021",
      "For a pure geometric \\(\\ell\\)-adic representation of weight \\(w\\) over a number field, all zeros of the completed \\(L\\)-function after clearing poles lie on \\(\\Re s=(w+1)/2\\). For degree-\\(i\\) cohomology of a smooth projective variety, \\(w=i\\).",
      "Challenge.lean#L24158-L24167"
    ],
    "motives": [
      "Automorphy of cohomology",
      "G022",
      "For a smooth projective variety over a number field, the geometric Frobenius polynomials at almost all finite places in each cohomological degree \\(i\\) determine a unique algebraic isobaric family up to isomorphism. Its rank is the \\(i\\)-th Betti number.",
      "Challenge.lean#L24258-L24291"
    ]
  },
  "Curves and connections": {
    "section": [
      "Grothendieck’s section conjecture",
      "G018",
      "For a smooth proper geometrically connected curve of genus at least two over a number field, rational points correspond bijectively to continuous sections of the étale fundamental group sequence up to geometric conjugacy.",
      "Challenge.lean#L29493-L29501"
    ],
    "birational": [
      "Birational sections",
      "G018",
      "Let \\(C/K\\) be a smooth proper geometrically connected curve of any genus over a number field. Each continuous section of \\(G_{K(C)}\\to G_K\\) fixes a unique valuation ring centred at a closed point of \\(C\\). The centre is \\(K\\)-rational, and every \\(K\\)-point occurs.",
      "Challenge.lean#L35089-L35104"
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
      "The Ihara action on the geometric fundamental group of \\(\\mathbb P^1\\setminus\\{0,1,\\infty\\}\\) identifies \\(G_{\\mathbb Q}\\) topologically with \\(\\widehat{\\mathrm{GT}}\\), the subgroup of outer automorphisms defined by Drinfeld pairs.",
      "Challenge.lean#L30478-L30482"
    ],
    "p-curvature": [
      "Grothendieck–Katz \\(p\\)-curvature conjecture",
      "G019",
      "Let \\(X\\) be smooth and integral over a field of characteristic zero. An integrable connection on a vector bundle on \\(X\\) becomes trivial on a finite étale cover exactly when its \\(p\\)-curvatures vanish on a model of some nonempty affine open for all sufficiently large primes.",
      "Challenge.lean#L35887-L35892"
    ],
    "katz": [
      "Katz’s differential Galois conjecture",
      "G019",
      "For a finite-dimensional integrable connection over a finitely generated extension \\(L/k\\) of fields of characteristic zero, the Lie algebra of its generic differential Galois group is the smallest algebraic Lie algebra containing the \\(p\\)-curvatures modulo almost all primes.",
      "Challenge.lean#L35962-L35966"
    ]
  },
  "Shtukas and covers": {
    "shtukas": [
      "Shtukas over \\(\\mathbb Z\\)",
      "G026",
      "One system of places supports shtukas for all nonzero finite-dimensional continuous semisimple \\(\\mathbb Q_\\ell\\)-representations of number field Galois groups unramified outside finitely many places, provided the arithmetic Frobenius traces are integers of absolute value at most \\(Cq_v^\\theta\\) at almost every \\(v\\), with \\(\\theta\\ge0\\).",
      "Challenge.lean#L28684-L28689"
    ],
    "lang": [
      "Lang’s theorem over the integers",
      "G026",
      "Consider a small family at good places with maps to a fixed finite free module. Suppose that almost everywhere in the ultrafilter the maps are surjective and their kernels commute with Frobenius. Under the stated closedness and scale invariance hypotheses, a single finite filtered basis spans the kernel in the completed fibre at every radius.",
      "Challenge.lean#L28702-L28710"
    ],
    "covers": [
      "Frobenius on labelled covers",
      "G002",
      "Let \\(f\\) be a cuspidal Hecke eigenform of rank \\(n\\ge1\\) over a number field. Every absolute cover in the prescribed model admits labels, and each labelled subgroup has an irreducible continuous unitary representation of dimension \\(n\\) whose Frobenius eigenvalues agree with the Satake parameters of \\(f\\) almost everywhere.",
      "Challenge.lean#L15347-L15351"
    ],
    "theta": [
      "Point classes and orders of vanishing",
      "G025",
      "For a Lie flow cover in the theta model of \\(y^2=x^3-x\\), an irreducible unitary parameter \\(\\pi\\) of frequency \\(t\\) has multiplicity \\(m_H(\\pi)\\le\\operatorname{ord}_{s=1/2-it} L(s,\\pi_0)\\) in the space of point classes. Equality holds in characteristic zero under the hard flag condition.",
      "Challenge.lean#L18992-L19026"
    ],
    "spectral": [
      "A spectral interpretation of zeta zeros",
      "G025",
      "For a Lie flow cover in the characteristic-zero theta model satisfying the hard flag condition, the dimension of the scaled flow eigenspace with exponent \\(s\\) equals the order of vanishing of the completed Riemann zeta function at \\(s\\).",
      "Challenge.lean#L19008-L19026"
    ],
    "finite": [
      "The eigenvalue \\(1/4\\) and finite image",
      "G024",
      "For a weight-zero Maass cusp eigenform on \\(\\Gamma_0(N)\\) with Laplace eigenvalue \\(1/4\\), the Hecke eigenvalues at primes \\(p\\nmid N\\) are Frobenius traces of an even irreducible two-dimensional complex Artin representation of \\(G_{\\mathbb Q}\\). Every such representation occurs as the level and nebentypus vary.",
      "Challenge.lean#L24977-L25015"
    ]
  }
};
