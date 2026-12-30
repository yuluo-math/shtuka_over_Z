'use strict';
// Short introductions, proof ideas and exact reading locations for the permanent tags.
const survey = {
  "G001": {
    "section": "15.2.1",
    "title": "From local parameters to global representations",
    "lead": "Two isobaric families that agree at almost every finite place agree at every place, including the archimedean ones.",
    "conclusion": [
      "Let \\(F\\) be a number field and fix local Artin maps, epsilon factors and a local Langlands correspondence satisfying the prescribed compatibility laws. An isobaric family is built from cuspidal representations by taking a finite sum of their local parameters. For two such families of the same rank, strong multiplicity one takes the form",
      "=\\(\\phi_v\\simeq\\psi_v\\ \\text{for almost all finite }v\\quad\\Longrightarrow\\quad\\phi\\simeq\\psi.\\)",
      "Here almost all allows finitely many exceptions. The comparison also identifies local factors and the global invariants of unitary sums. On the Galois side it relates the global de Rham condition to local period spaces for every embedding into an algebraic closure of the coefficient field."
    ],
    "idea": [
      "Choose a copy of \\(F\\) inside \\(\\overline{\\mathbf Q}\\). The [comparison of cusp forms](#X128573N00020) represents an isobaric family by a multiset of cuspidal summands on this copy. At unramified places the Satake correspondence converts the given local isomorphisms into equal multisets of eigenvalues. [Strong multiplicity one](#X065419N00004) identifies the two multisets of cuspidal summands, so all local parameters agree. The [restricted tensor product](#X099555N00002) explains how the local components recover a global representation.",
      "For the period comparison the key step is a [common embedding](#X104153N00001) into the de Rham period ring. Each semistable construction maps into the other after Frobenius. On their common image Frobenius agrees and monodromy is minus the derivative in the logarithmic variable. Frobenius is onto on both spaces of invariants. Taking a Frobenius preimage on either side gives both inclusions, so the [invariant spaces](#X064552N00018) agree inside the same de Rham space."
    ],
    "links": [
      [
        "15.1.2",
        "X099555N00002",
        "Restricted tensor products and local components"
      ],
      [
        "15.1.1",
        "X128727N00001",
        "Isobaric families over an arbitrary number field"
      ],
      [
        "15.1.1",
        "X104496N00001",
        "Comparison of the period rings"
      ],
      [
        "15.1.1",
        "X128728N00001",
        "Local de Rham conditions over number fields"
      ]
    ]
  },
  "G002": {
    "section": "15.2.1",
    "title": "Cusp forms and Frobenius on a labelled cover",
    "lead": "The Satake parameters of a cusp eigenform occur as the eigenvalues of labelled Frobenius elements in an irreducible unitary representation.",
    "conclusion": [
      "Let \\(K\\) be a number field and \\(f\\) a cusp eigenform on \\(\\mathrm{GL}_n(\\mathbf A_K)\\) with \\(n\\geq1\\). In an equipped large linear world, every absolute cover admits labels over \\(K\\). Each labelling singles out an open subgroup \\(H\\) of index \\([K:\\mathbf Q]\\) and identifies Frobenius elements at the finite places of \\(K\\).",
      "For every such labelling there is a continuous irreducible \\(\\rho\\colon H\\to U(n)\\). At almost every finite place \\(v\\), labelled Frobenius elements exist and every one of them satisfies",
      "=\\(\\det(TI_n-\\rho(u_v))=\\prod_{j=1}^n(T-\\alpha_j(v)).\\)",
      "Here the \\(\\alpha_j(v)\\) are the Satake parameters of \\(f\\), counted with multiplicity. More generally, cuspidal representations correspond to irreducible complex representations of \\(H\\) up to conjugacy. Unitarity on the automorphic side means that one change of basis makes the entire image unitary."
    ],
    "idea": [
      "The [cover identification](#X124045N00002) relates \\(H\\) to the subgroup of a Langlands group that fixes a model of \\(K\\). To compare their actions one takes the transpose of the inverse matrix. In the [unitary correspondence](#X128935N00004), direct sums of representations correspond to multisets of cuspidal constituents. Irreducibility picks out a single constituent.",
      "To pass beyond the unitary case, write each constituent as a real norm twist of a unitary one. The [power sum calculation](#X128876N00020) shows how the twist changes the traces of all Frobenius powers. Those traces recover the eigenvalues with their multiplicities. Conversely, [agreement at almost every place](#X128876N00021) identifies the resulting sum by strong multiplicity one."
    ],
    "links": [
      [
        "5.3.1",
        "X043224N00003",
        "Prime labels and the cycles of Frobenius"
      ],
      [
        "15.1.1",
        "X128935N00004",
        "The unitary comparison at every place"
      ],
      [
        "15.1.2",
        "X128876N00020",
        "Real norm twists and traces of powers"
      ],
      [
        "15.1.2",
        "X128974N00003",
        "Recovering the cuspidal representation"
      ]
    ]
  },
  "G003": {
    "section": "15.2.1",
    "title": "From Satake parameters to the Selberg bound",
    "lead": "Temperedness of unitary cuspidal representations controls Hecke eigenvalues at finite places and Laplace eigenvalues at infinity.",
    "conclusion": [
      "Let \\(F\\) be a number field. For every choice of local Langlands data satisfying the correspondence axioms, a unitary cuspidal representation of \\(\\mathrm{GL}_n\\) and every matching parameter family are tempered. At a spherical finite place \\(v\\) the Satake parameters have absolute value one. Write \\(q_v\\) for the residue field size. On a cusp form fixed by the local maximal compact subgroup, any block Hecke eigenvalue of index \\(0\\le i\\le n\\) satisfies",
      "=\\(\\lvert c_i\\rvert\\le \\binom ni q_v^{i(n-i)/2}.\\)",
      "For nonzero congruence cusp forms of positive rank with the required special orthogonal or unitary invariance, the local Laplace eigenvalue is real and at least \\((n^3-n)/24\\) at a real place and \\((n^3-n)/6\\) at a complex place. In rank two these thresholds are \\(1/4\\) and \\(1\\). For real-place weight \\(k\\), exceptions have the form \\(\\ell(2-\\ell)/4\\) with \\(2\\le\\ell\\le\\lvert k\\rvert\\) and \\(\\ell\\equiv k\\pmod2\\)."
    ],
    "idea": [
      "The [comparison of parameter families](#X128636N00002) transports temperedness to the chosen number field. At a spherical place the Hecke operator acts on a fixed vector by a power of \\(q_v\\) times an elementary symmetric polynomial in the Satake parameters. Its \\(\\binom ni\\) terms each have modulus one, giving the [Hecke bound](#X128611N00003).",
      "At infinity, [decomposition into cuspidal vectors](#X128654N00010) retains the compact symmetries and eigenvalue equations. For a spherical vector the infinitesimal exponents are purely imaginary, so their squares are nonpositive. The [Casimir calculation](#X128964N00016) gives the real Laplacian by multiplying the Casimir value by \\(-1/2\\). At a complex place the Laplacian takes the negative sum of two Casimir values. This accounts for the factor of four between the two bounds."
    ],
    "links": [
      [
        "15.1.1",
        "X128611N00004",
        "Local coefficients and the bounds on exponents"
      ],
      [
        "15.1.2",
        "X076024N00009",
        "The unitary component at infinity"
      ],
      [
        "15.1.2",
        "X128654N00014",
        "The congruence spectrum and the total Laplacian"
      ],
      [
        "15.1.2",
        "X128654N00015",
        "Rank-two weights and the exceptional eigenvalues"
      ]
    ]
  },
  "G004": {
    "section": "15.2.1",
    "title": "Where the zeros of a product lie",
    "lead": "The central exponents of the cuspidal summands determine exactly which vertical lines carry zeros of the completed \\(L\\)-function.",
    "conclusion": [
      "Let \\(A\\) be a finite isobaric sum of cuspidal representations over a number field. A summand has exponent \\(x\\) if twisting by the norm to the power \\(-x\\) makes it unitary. For a second sum \\(B\\), write \\(y\\) for an exponent of \\(B\\). The standard and Rankin–Selberg completions in this theory have respective zero lines",
      "=\\(\\operatorname{Re}s=\\tfrac12-x,\\qquad \\operatorname{Re}s=\\tfrac12-(x+y).\\)",
      "Each indicated line contains infinitely many zeros. A norm character can contribute a pole where another summand contributes a zero. The theorem computes the net order there, including multiplicities, and identifies the local factors of a pair with those of its tensor parameter. It also gives the critical line statement for the Riemann zeta function outside its trivial zeros."
    ],
    "idea": [
      "Begin with the [unitary completion](#X083121N00011). Translation from \\(s\\) to \\(s+x\\) shifts its zero line to the left by \\(x\\). For a pair, the two norm twists multiply, so their exponents add. The [product formula](#X128910N00005) first multiplies the factors in a common half-plane of convergence and then extends the identity to the entire functions obtained by clearing poles.",
      "The [order calculation](#X128803N00024) separates the summands on the line through \\(s\\) from the two possible polar contributions. Rapid decay in vertical strips and [Hadamard factorization](#X004007N00005) force infinitely many zeros for a nonempty part. Removing finitely many possible poles leaves infinitely many.",
      "For \\(\\mathbb Q\\), the [trivial Hecke character](#X026133N00003) gives the zeta series. Reflection of the completed function turns a bound on one side of the critical line into the opposite bound."
    ],
    "links": [
      [
        "15.1.1",
        "X083121N00013",
        "Tensor parameters and twisted dual pairs"
      ],
      [
        "15.1.2",
        "X128910N00005",
        "Multiplication of completed functions and conductors"
      ],
      [
        "15.1.2",
        "X128803N00029",
        "Meromorphic orders and cancellation"
      ],
      [
        "5.1.1",
        "X026133N00003",
        "From the trivial Hecke character to zeta"
      ]
    ]
  },
  "G005": {
    "section": "15.2.1",
    "title": "When does an automorphic form descend?",
    "lead": "Base change and induction relate number fields, while a cohomology class detects whether an invariant cuspidal representation descends.",
    "conclusion": [
      "Fix a local Langlands correspondence satisfying the stated axioms. For an extension \\(K/F\\) of number fields, base change takes an isobaric sum of cuspidal representations over \\(F\\) to one over \\(K\\) of the same rank. Automorphic induction in the opposite direction multiplies rank by \\([K:F]\\). On parameters arising from continuous complex Galois representations, cuspidality is equivalent to irreducibility.",
      "Suppose \\(K/F\\) is Galois with group \\(G\\). If \\(G\\) fixes a cuspidal representation \\(\\pi\\) over \\(K\\), its obstruction \\(o(\\pi)\\) lies in \\(H^2(G,\\mathbf C^\\times)\\). Descent of \\(m\\) copies of \\(\\pi\\) is equivalent to the existence of invertible complex matrices of size \\(m\\) satisfying",
      "=\\(P_gP_h=c(g,h)P_{gh},\\qquad [c]=o(\\pi).\\)",
      "For a single copy this requires \\(o(\\pi)=0\\). For cyclic extensions, invariance alone suffices for descent of any isobaric sum."
    ],
    "idea": [
      "On the Langlands group, base change restricts a representation and induction sums its character over conjugates. [Frobenius reciprocity](#X084278N00009) identifies the multiplicity of \\(\\pi\\) in a base change with that of the original constituent in the induction of \\(\\pi\\). [Clifford theory](#X128997N00027) reduces a whole orbit of constituents to copies of one member over its stabilizer field.",
      "To handle an invariant member, one can first [twist it into a base change](#X129020N00001) by a finite order invariant character. Lifting elements of \\(G\\) to the absolute Galois group introduces a defect in multiplication. Evaluating the inverse character on this defect gives a scalar cocycle representing \\(o(\\pi)\\). The [multiplicity space](#X129000N00023) carries the compensating projective action. Since [every class occurs](#X129057N00001) from a character, one common twist works for a multiplicity-free sum of invariant members exactly when their obstructions agree."
    ],
    "links": [
      [
        "15.1.1",
        "X128635N00012",
        "Complex Galois representations and cuspidality"
      ],
      [
        "15.1.1",
        "X128438N00001",
        "Local factors and global transfer"
      ],
      [
        "15.1.1",
        "X106350N00012",
        "Extending parameters across a field extension"
      ],
      [
        "15.1.2",
        "X129000N00025",
        "The obstruction and the common twist criterion"
      ]
    ]
  },
  "G006": {
    "section": "15.2.1",
    "title": "Frobenius weights and the zeros of Galois \\(L\\)-functions",
    "lead": "The growth of integral Frobenius traces detects the largest weight, while each pure weight determines a line of zeros.",
    "conclusion": [
      "Let \\(\\rho\\) be a continuous \\(\\ell\\)-adic representation of a number field, unramified outside finitely many places. Suppose its arithmetic Frobenius traces are integers of absolute value at most \\(Cq_v^\\theta\\) on a set of places of natural density one, where \\(q_v\\) is the residue field size. Its irreducible factors have nonnegative integral weights. In positive rank the least possible \\(\\theta\\) is half the largest weight.",
      "For a piece of weight \\(w\\), the completed function \\(\\xi\\) with poles cleared satisfies",
      "=\\(\\xi(s)=0\\quad\\Longrightarrow\\quad \\operatorname{Re}s=\\frac{w+1}{2}.\\)",
      "Replacing \\(s\\) by \\(s+w/2\\) puts this line at real part \\(1/2\\). A second formulation starts from pure integral inverse Frobenius polynomials and uses inertia invariants at ramified places away from \\(\\ell\\). For geometric representations, the functional equation pairs a pure representation with its dual of opposite weight."
    ],
    "idea": [
      "The [weight argument](#X009217N00021) works in both directions. Summing the absolute values of Frobenius roots bounds each trace. Conversely, the integral trace bound on a set of density one constrains the size of every root at good places, even when cancellation makes an individual trace small.",
      "For the inverse Frobenius formulation, [power sums](#X100569N00006) compare local polynomials with automorphic factors. Each missing normalized factor has parameters of modulus at most one. Restoring those factors therefore introduces no zeros or poles in the open right half-plane. The [functional equation](#X101105N00003) reflects this information across the central line.",
      "Finally, [geometric companions of a pure representation](#X129065N00009) have matching Frobenius eigenvalues almost everywhere. Uniqueness of the matching automorphic representation gives them the same completion and local data."
    ],
    "links": [
      [
        "15.1.1",
        "X009217N00021",
        "Recovering weights from integral traces"
      ],
      [
        "10.2.2",
        "X100569N00006",
        "Inertia invariants and local Euler factors"
      ],
      [
        "15.1.1",
        "X128443N00001",
        "The functional equation for a representation and its dual"
      ],
      [
        "15.1.2",
        "X129065N00009",
        "Common data for pure companions"
      ]
    ]
  },
  "G007": {
    "section": "15.2.1",
    "title": "The Maass eigenvalue \\(1/4\\) and Artin representations",
    "lead": "The normalized Hecke eigenvalues of a weight-zero Maass cusp eigenform with eigenvalue \\(1/4\\) are traces of an even Artin representation.",
    "conclusion": [
      "Let \\(f\\) be a nonzero weight-zero Maass cusp form on \\(\\Gamma_0(N)\\) with character \\(\\chi\\) and Laplace eigenvalue \\(1/4\\). Suppose its normalized Hecke eigenvalues away from \\(N\\) are \\(a_p\\). The correspondence assigns to \\(f\\) a continuous irreducible representation \\(r\\) of the absolute Galois group of \\(\\mathbb Q\\) into \\(\\mathrm{GL}_2(\\mathbb C)\\), unique up to conjugacy. Its image is finite. At every prime \\(p\\) away from \\(N\\) it is unramified and arithmetic Frobenius satisfies",
      "=\\(\\det(XI-r(\\operatorname{Frob}_p))=X^2-a_pX+\\chi(p).\\)",
      "Complex conjugation acts by a scalar, and every even irreducible representation of this kind occurs. Over a number field the corresponding Laplace eigenvalues are \\(1/4\\) at real places and \\(1\\) at complex places. For each weight compatible with the real signs, the Artin conductor gives the least level, where the form is unique up to scaling."
    ],
    "idea": [
      "Lifting \\(f\\) to the adelic group turns the Laplace equation into a condition on two archimedean exponents. Both vanish. The [newform decomposition](#X084277N00012) isolates the system of eigenvalues carried by \\(f\\), and the [Artin comparison](#X106033N00003) matches the adelic data with Frobenius at almost all places.",
      "To recover a prescribed good place \\(v\\), enlarge a finite Galois quotient through which \\(r\\) factors so that the field contains a root of unity of order \\(q_v^{2d}-1\\), where \\(q_v\\) is the residue cardinality and \\(d\\) the image order. The [local trace calculation](#X102877N00009) gives the first two power sums for Frobenius averaged over inertia. They determine its trace and determinant. The determinant is nonzero, so this average has full image, forcing inertia to act trivially.",
      "The [conductor theorem](#X129158N00001) compares the local level bounds with the Artin exponents. At the least level the newvector dimension formula gives a single line."
    ],
    "links": [
      [
        "15.1.1",
        "X084276N00011",
        "Integrality of Hecke eigenvalues"
      ],
      [
        "5.2.1",
        "X103283N00003",
        "Recovering a prescribed Frobenius polynomial"
      ],
      [
        "15.1.2",
        "X128913N00003",
        "The rank two converse"
      ],
      [
        "15.1.2",
        "X129158N00001",
        "The least level and its eigenline"
      ]
    ]
  },
  "G008": {
    "section": "15.2.1",
    "title": "Cuspidality and irreducibility for the Langlands group",
    "lead": "Each cuspidal representation determines an irreducible parameter whose restrictions recover the local data at every place.",
    "conclusion": [
      "Choose a Langlands datum \\(D\\) satisfying the compactness condition. For a number field \\(K\\) embedded in \\(\\overline{\\mathbf Q}\\), write \\(L_K\\) for the inverse image of the absolute Galois group of \\(K\\) under the Galois projection of \\(D\\). In each rank \\(n\\), isobaric sums over \\(K\\) correspond bijectively to conjugacy classes of continuous semisimple representations of \\(L_K\\) on \\(\\mathbf C^n\\).",
      "For a sum \\(A\\) with parameter \\(\\rho\\), the number of cuspidal summands, counted with multiplicity, detects irreducibility.",
      "=\\(A=\\{\\pi\\}\\text{ for some cuspidal representation }\\pi\\quad\\Longleftrightarrow\\quad\\rho\\text{ is irreducible}.\\)",
      "The representation is unitarizable precisely when all the constituents of \\(A\\) are unitary. At each finite place the local parameter determines the Frobenius semisimple Weil–Deligne representation up to isomorphism, including its monodromy."
    ],
    "idea": [
      "The [unitary correspondence](#X128694N00001) gives the starting point. The splitting of the group separates a compact factor from a central real line. On an irreducible summand the compact factor preserves a positive Hermitian form. The line acts by scalars whose absolute values are \\(e^{xt}\\) for a real \\(x\\). Removing this [real twist](#X059451N00008) makes the summand unitary.",
      "Apply the unitary correspondence to each summand and restore the twists by powers of the norm. The [character calculation](#X128759N00012) adds their traces and identifies the traces of Frobenius powers with the power sums of the Satake parameters. Strong multiplicity one recovers the isobaric sum from these data outside a finite set. The [local comparison](#X128762N00004) then identifies the Weil action and the nilpotent operator at the exceptional places as well."
    ],
    "links": [
      [
        "15.1.2",
        "X059451N00008",
        "Removing the real twist from an irreducible representation"
      ],
      [
        "15.1.1",
        "X128617N00006",
        "Unitary parameters and conjugacy classes"
      ],
      [
        "15.1.2",
        "X128759N00012",
        "Characters of isobaric sums and the Frobenius criterion"
      ],
      [
        "15.1.2",
        "X129286N00001",
        "Splittings and the comparison of compact factors"
      ]
    ]
  },
  "G009": {
    "section": "15.2.1",
    "title": "How local parameters determine a global lift",
    "lead": "A holomorphic representation of the \\(L\\)-group sends isobaric families over several extensions to one isomorphism class over the base field.",
    "conclusion": [
      "Fix a number field \\(F\\), local Langlands data satisfying the correspondence axioms, and a finite list of extensions \\(E_i/F\\). Start with an isobaric family \\(\\psi_i\\) of rank \\(n_i\\) over each \\(E_i\\). A holomorphic representation \\(r\\) of the associated complex \\(L\\)-group in \\(\\mathrm{GL}_m(\\mathbf C)\\) gives a lift of rank \\(m\\) over \\(F\\). Among isobaric families, the finite local test outside finitely many places determines this lift, including its parameters at ramified places and at infinity.",
      "For example, ordinary induction and tensor induction from a single extension \\(E/F\\) of degree \\(d\\) have the following ranks for the same rank \\(n\\) input.",
      "=\\(\\operatorname{rank}(\\operatorname{Ind}\\psi)=nd,\\qquad \\operatorname{rank}(\\operatorname{Asai}^{+}\\psi)=n^d.\\)",
      "For algebraic inputs, composing the attached adic homomorphism with \\(r\\) after changing coefficients gives the adic representation corresponding to the lift."
    ],
    "idea": [
      "Choose compatible copies of the fields inside one algebraic closure. The [chart construction](#X128987N00003) identifies the embedding indices in the \\(L\\)-group with Galois cosets. On these models, separate the real norm twists from the unitary constituents. The [block theorem](#X128585N00008) gives a common output for every such decomposition.",
      "At a finite place, the [local construction](#X128777N00010) corrects the Weil action by the half norm on a diagonal torus and recovers monodromy from the upper unipotent subgroup. Thus the model output realizes the full local conditions. At infinity the [embedding comparison](#X128991N00009) supplies the corresponding intertwiners.",
      "Finally compare this output with any isobaric candidate passing the local test almost everywhere. At each good place the two intertwiners identify their Weil–Deligne parameters. [Multiplicity one](#X128465N00013) turns these local isomorphisms into an isomorphism of the full families."
    ],
    "links": [
      [
        "15.1.2",
        "X128585N00008",
        "Independence of the splitting into unitary blocks"
      ],
      [
        "15.1.2",
        "X129050N00008",
        "Recognition of holomorphic lifts at almost all places"
      ],
      [
        "15.1.2",
        "X129109N00001",
        "Adic attachment and composition of representations"
      ],
      [
        "15.1.2",
        "X129160N00013",
        "The two signs of quadratic tensor induction"
      ]
    ]
  },
  "G010": {
    "section": "15.2.1",
    "title": "From Frobenius eigenvalues to automorphic representations",
    "lead": "Frobenius eigenvalues determine the isobaric family of a geometric representation, but extensions can raise the ranks of powers of monodromy.",
    "conclusion": [
      "Fix local Langlands data satisfying the correspondence axioms, a number field \\(F\\) and an identification \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Let \\(\\rho\\) be a continuous representation of \\(G_F=\\operatorname{Gal}(\\overline F/F)\\), unramified outside finitely many places and de Rham above \\(\\ell\\). Its geometric Frobenius eigenvalues, transported by \\(\\iota\\), determine a unique algebraic isobaric family \\(\\psi\\) up to isomorphism by matching at almost all places.",
      "At every finite place \\(v\\) the Weil traces agree. Extensions between irreducible pieces can still affect monodromy. For any Weil–Deligne realization \\(V\\) of \\(\\rho\\) at \\(v\\), the monodromy operators satisfy",
      "=\\(\\operatorname{rank}N_{\\psi,v}^{\\,k}\\leq\\operatorname{rank}N_V^{\\,k}\\qquad(k\\geq0).\\)",
      "Equality throughout characterizes agreement after Frobenius semisimplification. Irreducible geometric representations have integral weight. For smooth projective \\(X/F\\), every subquotient of \\(H^i_{\\mathrm{\\acute et}}(X_{\\overline F},\\overline{\\mathbb Q}_\\ell)\\otimes\\chi_\\ell^{-m}\\) is geometric of weight \\(i+2m\\), where \\(\\chi_\\ell\\) is the cyclotomic character."
    ],
    "idea": [
      "The [number field comparison](#X128723N00014) transports reciprocity from a copy of \\(F\\) inside \\(\\overline{\\mathbb Q}\\). To see what matching detects, filter \\(\\rho\\) by irreducible pieces. Characteristic polynomials multiply along the filtration, so uniqueness identifies the isobaric family with the [sum of the families of the pieces](#X129219N00005).",
      "[Exactness for Weil–Deligne realizations](#X129162N00004) gives a filtration at each finite place. Passing to its graded pieces preserves traces but can lower the ranks of powers of monodromy. The [local parameter comparison](#X129191N00013) shows that equality of all these ranks suffices to identify the Frobenius semisimplification. The resulting local parameters admit an [automorphic realization](#X129184N00002) even when they differ from the isobaric ones."
    ],
    "links": [
      [
        "15.1.1",
        "X128391N00001",
        "Isobaric reciprocity and uniqueness"
      ],
      [
        "15.1.2",
        "X129081N00006",
        "Local compatibility and Hodge–Tate weights"
      ],
      [
        "15.1.2",
        "X129191N00013",
        "Monodromy ranks and Frobenius semisimplification"
      ],
      [
        "15.1.1",
        "X128833N00004",
        "Tate twists and cohomological subquotients"
      ]
    ]
  },
  "G011": {
    "section": "15.2.1",
    "title": "From poles of automorphic lifts to the Sato–Tate law",
    "lead": "Imaginary powers of the norm account for poles and explain why natural and logarithmic Frobenius averages can differ.",
    "conclusion": [
      "Fix a number field and local Langlands data satisfying the correspondence axioms. Take a Langlands group satisfying the global axioms. For a unitary lift of isobaric sums with global parameter \\(\\phi\\) and lifting representation \\(r\\), let \\(m(t)\\) be the multiplicity of the norm character of exponent \\(-it\\) in \\(r\\circ\\phi\\). The meromorphic completion \\(\\Lambda\\) has",
      "=\\(\\operatorname{ord}_{it}\\Lambda=\\operatorname{ord}_{1+it}\\Lambda=-m(t).\\)",
      "These are all possible poles. Its zeros lie on \\(\\operatorname{Re}s=1/2\\). For a holomorphic lift with a single real exponent \\(y\\), the zero line of the entire completion shifts to \\(\\operatorname{Re}s=1/2-y\\).",
      "Finite families of unitary parameters have joint logarithmic Haar distribution. Natural averages over primes ordered by norm give Haar distribution precisely when the joint image has no character pulling back to a nontrivial imaginary power of the norm. The comparison includes the normalized Frobenius eigenvalues of geometric Galois representations and the cohomology of smooth projective varieties."
    ],
    "idea": [
      "The [unitary lift theorem](#X128929N00004) identifies the local factors with those of an isobaric sum. A norm character contributes a pair of poles and a prime sum term of frequency \\(t\\). In the [logarithmic average](#X072956N00010) only the frequency zero survives. Its multiplicity is the dimension of the fixed space, exactly the Haar integral of the character.",
      "Applying this calculation to representations of the [joint image](#X128613N00009) tests all continuous class functions by character approximation. To compare compact groups, one [adjoins a finite Galois quotient](#X128700N00010) as a unitary summand. The [component field](#X128697N00013) records the disconnected part of the image. The comparison matches conjugacy classes, with a single global conjugating matrix under an additional rigidity hypothesis."
    ],
    "links": [
      [
        "15.1.2",
        "X129066N00003",
        "Real exponents and shifted zero lines"
      ],
      [
        "15.1.2",
        "X128929N00004",
        "Norm characters, orders and prime sums"
      ],
      [
        "15.1.1",
        "X128613N00009",
        "Logarithmic and natural Frobenius averages"
      ],
      [
        "15.1.1",
        "X128701N00011",
        "Comparison of compact groups over the component field"
      ]
    ]
  },
  "G012": {
    "section": "15.2.1",
    "title": "From Hecke eigenvalues to Galois representations",
    "lead": "The Satake parameters of an \\(L\\)-algebraic isobaric sum determine a unique semisimple geometric Galois representation up to conjugacy.",
    "conclusion": [
      "Fix a number field \\(F\\), a prime \\(\\ell\\) and an isomorphism \\(\\iota:\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\). In the reciprocity theory developed here, an \\(L\\)-algebraic isobaric sum \\(A\\) on \\(\\mathrm{GL}_r\\) determines a geometric semisimple representation \\(\\rho\\) of the absolute Galois group of \\(F\\), unique up to conjugacy. At almost every finite place \\(v\\), its defining relation is",
      "=\\(\\operatorname{Sat}_v(A)=\\iota\\bigl(\\operatorname{Spec}\\rho(\\operatorname{Frob}_v^{-1})\\bigr).\\)",
      "Here \\(\\operatorname{Frob}_v\\) is arithmetic Frobenius and both sides count eigenvalues with multiplicity. Geometric means continuous, unramified outside finitely many places and de Rham above \\(\\ell\\).",
      "Conversely every geometric semisimple representation arises this way. Irreducibility corresponds to cuspidality. Even at the exceptional places, the complex Weil–Deligne representation, including its monodromy operator, is independent of \\(\\ell\\)."
    ],
    "idea": [
      "Start with [reciprocity for cuspidal forms](#X128370N00004). An isobaric sum lists its cuspidal constituents with multiplicity. Taking the direct sum of their Galois representations multiplies characteristic polynomials, so their roots combine into precisely the required [Satake multiset](#X105359N00011).",
      "Two matches have equal traces on Frobenius elements. Density and continuity extend this equality to the whole Galois group, where [Brauer–Nesbitt](#X070243N00012) identifies the semisimple representations. In the opposite direction, [strong multiplicity one](#X105359N00010) recovers the cuspidal constituents.",
      "The key to [independence of the prime](#X105627N00006) is that every realization has the same local parameter. Frobenius semisimplicity makes this parameter determine the full Weil–Deligne representation up to isomorphism."
    ],
    "links": [
      [
        "15.1.1",
        "X128634N00007",
        "Reciprocity over an arbitrary number field"
      ],
      [
        "15.1.1",
        "X100065N00015",
        "Direct sums of Fontaine parameters above the coefficient prime"
      ],
      [
        "10.2.1",
        "X101595N00001",
        "Iwahori fixed vectors and semistability"
      ],
      [
        "15.1.2",
        "X129320N00001",
        "Fields of definition and arithmetic criteria for algebraicity"
      ]
    ]
  },
  "G013": {
    "section": "15.2.1",
    "title": "From Frobenius polynomials to de Rham periods",
    "lead": "A common integral system of pure inverse Frobenius polynomials forces de Rham periods for a continuous semisimple representation.",
    "conclusion": [
      "Let \\(\\rho\\) be a continuous semisimple representation of the absolute Galois group of a number field \\(F\\) over \\(\\overline{\\mathbb Q}_\\ell\\). Suppose that outside a finite set it is unramified and its inverse Frobenius polynomials come from a single number field \\(E\\) via an embedding \\(j\\). For an arithmetic Frobenius \\(g_v\\) and residue size \\(q_v\\), require",
      "=\\(\\det(T-\\rho(g_v^{-1}))=j(P_v),\\qquad P_v\\in\\mathcal O_E[T].\\)",
      "Suppose every complex realization of \\(P_v\\) has all roots of modulus \\(q_v^{w/2}\\) for one nonnegative integer \\(w\\). Then \\(\\rho\\) is de Rham at every embedding into \\(\\overline{\\mathbb Q}_\\ell\\), even above primes excluded from the Frobenius test.",
      "The theorem also characterizes geometric semisimple representations through compatible systems and automorphic parameters. For a prescribed integral weight, it records exactly how a Tate twist changes the arithmetic test."
    ],
    "idea": [
      "The proof passes from the polynomial data to integral matrix representations and studies their local action by left multiplication. Failure of admissibility would give [local identities](#X046177N00003) with quantitative divisibility bounds. In the [global comparison](#X092079N00030), these bounds and the sizes allowed by the Frobenius weights force a quantity growing at a positive linear rate to have sublinear growth.",
      "Admissibility gives [period matrices](#X092686N00002). Passing to the semisimple representation shows that invariant tensors span after extension to the de Rham period ring. The [fixed field comparison](#X128514N00015) then treats irreducible constituents separately, allowing each its own twist. Multiplication of their characteristic polynomials corresponds to combining their automorphic parameters in an isobaric sum."
    ],
    "links": [
      [
        "3.2.11",
        "X092079N00030",
        "Local admissibility from global size estimates"
      ],
      [
        "3.2.3",
        "X092686N00003",
        "Spanning by invariant period tensors"
      ],
      [
        "15.1.1",
        "X128514N00015",
        "Compatible systems and arithmetic twists"
      ],
      [
        "15.1.2",
        "X128976N00008",
        "Transport of the criteria to arbitrary number fields"
      ]
    ]
  },
  "G014": {
    "section": "15.2.1",
    "title": "Weight and monodromy at every finite place",
    "lead": "In smooth proper cohomology, powers of monodromy pair Frobenius weights equally far above and below the cohomological degree.",
    "conclusion": [
      "At a place of bad reduction, Frobenius on the local Weil–Deligne representation of \\(H^i\\) can have several weights. For residue cardinality \\(q\\), let \\(V_a\\) collect the generalized eigenspaces whose eigenvalues have absolute value \\(q^{a/2}\\) under every complex embedding. These spaces span the representation, and the nilpotent monodromy operator \\(N\\) gives isomorphisms",
      "=\\(N^j:V_{i+j}\\xrightarrow{\\ \\sim\\ }V_{i-j}\\qquad(j\\geq0).\\)",
      "The symmetry holds for smooth proper schemes over number fields and \\(p\\)-adic fields, including when the coefficient prime equals the residue characteristic. For a geometric Galois representation of pure weight \\(w\\), the center is \\(w\\). In positive rank, it suffices for uniqueness and existence of the weight that the representation be irreducible or that inverse Frobenius roots have equal absolute value at infinitely many places under one embedding."
    ],
    "idea": [
      "A [cohomological retraction](#X062918N00002) realizes smooth proper cohomology as a summand of smooth projective cohomology. For coefficient prime \\(\\ell\\) different from the residue characteristic \\(p\\), the projector commutes with an inertia operator \\(\\exp N\\). A [finite logarithm](#X063441N00001) recovers \\(N\\), so its powers respect the summand. When \\(\\ell=p\\), [period comparison](#X104495N00007) carries the splitting to the local parameters.",
      "For continuous arithmetic representations that are de Rham or semisimple, the weight spaces also require integral eigenvalues. At a place above \\(\\ell\\), choose a [companion representation](#X128473N00009) with a different coefficient prime. Its Frobenius roots are integral by [weight–monodromy away from that prime](#X092709N00001). The two representations have the same local parameter after comparison over \\(\\mathbb C\\), so integrality carries back."
    ],
    "links": [
      [
        "10.2.1",
        "X003815N00002",
        "Purity of a Frobenius and monodromy pair"
      ],
      [
        "10.2.2",
        "X092709N00001",
        "Integral weights away from the coefficient prime"
      ],
      [
        "15.1.1",
        "X128473N00011",
        "Arithmetic purity by changing the coefficient prime"
      ],
      [
        "15.1.2",
        "X129187N00004",
        "Transport to arbitrary number fields"
      ]
    ]
  },
  "G015": {
    "section": "15.2.1",
    "title": "Recognizing Artin representations by their weights",
    "lead": "For a continuous \\(\\ell\\)-adic representation ramified at finitely many primes, zero Hodge–Tate weights at every embedding characterize finite image.",
    "conclusion": [
      "Let \\(F\\) be a number field and \\(\\rho\\) a continuous representation of its absolute Galois group on \\(\\overline{\\mathbb Q}_\\ell^n\\). Suppose \\(\\rho\\) is unramified outside finitely many primes. Writing \\(0^n\\) for the multiset of \\(n\\) zeros, the criterion is",
      "=\\(\\#\\operatorname{im}\\rho<\\infty\\quad\\Longleftrightarrow\\quad\\operatorname{HT}_e(\\rho)=0^n\\quad\\text{for every }e\\colon\\overline F\\hookrightarrow\\overline{\\mathbb Q}_\\ell.\\)",
      "For a semisimple geometric representation matching an isobaric family, these conditions also characterize a unitary sum of Artin type. Its archimedean Weil parameters are trivial on complex scalars. At an unramified place its Satake parameters are the eigenvalues of inverse Frobenius. One integer \\(M>0\\) works at every finite place, even at ramified places, where the roots entering the local Euler factors are still \\(M\\)-th roots of unity."
    ],
    "idea": [
      "The [local Sen criterion](#X128537N00009) uses weight zero bases at all coefficient embeddings to show that an open subgroup of inertia acts trivially. Conversely, finite inertia becomes trivial after a finite extension. The resulting unramified representation is crystalline, and descent gives the de Rham condition with all graded dimensions concentrated in degree zero.",
      "Finite ramification makes the [global trace argument](#X069567N00002) possible. Conductor bounds give finitely many traces for auxiliary representations. Constancy of traces near the identity forces unipotent action on an open subgroup. Ruling out additive characters of the relevant quotient then makes this action trivial, even without semisimplicity. Now changing coefficients to \\(\\mathbb C\\) preserves continuity because the representation factors through a finite quotient.",
      "The [comparison of realizations](#X128560N00007) identifies this complex representation with the Artin sum. Its finite image has an exponent \\(M\\). Every Frobenius operator, including its restriction to inertia invariants, has \\(M\\)-th power equal to the identity, giving [the uniform bound on orders](#X101605N00025)."
    ],
    "links": [
      [
        "15.1.2",
        "X128537N00009",
        "Sen’s criterion for finite inertia"
      ],
      [
        "10.2.2",
        "X069567N00002",
        "From trace bounds to an open kernel"
      ],
      [
        "15.1.1",
        "X128560N00007",
        "Comparison of complex and adic representations"
      ],
      [
        "15.1.1",
        "X101605N00025",
        "One exponent for every Euler factor"
      ]
    ]
  },
  "G016": {
    "section": "15.2.1",
    "title": "Recognizing abelian varieties from weight one",
    "lead": "A simple abelian variety and a character of its endomorphism centre determine both a Tate constituent and a cuspidal form.",
    "conclusion": [
      "Over a number field \\(K\\), consider a continuous semisimple \\(\\overline{\\mathbb Q}_\\ell\\) representation of the absolute Galois group. Suppose that outside finitely many places it is unramified and its Frobenius polynomials have integral coefficients in a single number field, with all conjugate roots of modulus \\(\\sqrt{q_v}\\). Here \\(q_v\\) is the residue field size. Such representations are exactly the finite sums of Tate constituents of pairs \\((A,\\varphi)\\), unique up to permutation and isogeny of pairs. The character \\(\\varphi\\) selects the eigenspace in the Tate module of \\(A\\). An irreducible representation qualifies precisely when its dual is geometric, pure of weight one and has Hodge–Tate weights in \\(\\{0,1\\}\\).",
      "For complex \\(\\varphi\\), these pairs correspond to cuspidal forms with infinitesimal characters in \\(\\{-1/2,1/2\\}\\), identified by their Satake parameters almost everywhere. Let \\(E\\) be the field generated by the values of \\(\\varphi\\). If \\(n\\) is the rank of the form and \\(d\\) the multiplicity of its constituent in the corresponding central eigenspace, then",
      "=\\(2\\dim A=nd[E:\\mathbb Q].\\)"
    ],
    "idea": [
      "The [endomorphism theorem](#X061980N00005) identifies the operators commuting with Galois on a Tate module. After choosing a central character, the resulting matrix algebra explains why the [whole eigenspace](#X011522N00005) consists of copies of one irreducible representation. Traces of Frobenius powers recover [common characteristic polynomials](#X011521N00013) across coefficient primes.",
      "The converse uses the [two-adic realisation theorem](#X126578N00003). For a compatible system, summing over coefficient embeddings and restricting scalars gives a rational \\(2\\)-adic model with integral traces bounded by \\(C\\sqrt{q_v}\\) almost everywhere. The theorem splits this model into a finite-image part and a part whose repeated sum is a Tate module. Weight one rules out a nonzero finite-image summand. For irreducible geometric representations with Hodge–Tate weights in \\(\\{0,1\\}\\) but no purity assumption, [symmetry of the weights](#X128432N00003) also allows finite image, possibly after a cyclotomic twist."
    ],
    "links": [
      [
        "11.9.6",
        "X061980N00005",
        "Endomorphisms and semisimplicity of Tate modules"
      ],
      [
        "11.11.4",
        "X126578N00003",
        "From small integral traces to abelian varieties"
      ],
      [
        "15.1.1",
        "X125580N00002",
        "The correspondence at finite and infinite places"
      ],
      [
        "11.11.4",
        "X128432N00003",
        "The three possibilities for Hodge–Tate weights zero and one"
      ]
    ]
  },
  "G017": {
    "section": "15.2.1",
    "title": "From point counts to cohomological \\(L\\)-functions",
    "lead": "Point counts over finite extensions separate the cohomological degrees because the sizes of Frobenius eigenvalues distinguish the weights.",
    "conclusion": [
      "Let \\(X\\) be smooth and projective of relative dimension \\(d\\) over a number field. At a place \\(v\\) of good reduction, write \\(q_v\\) for the residue field size. In degree \\(i\\) one monic integral polynomial describes geometric Frobenius for every coefficient prime away from \\(v\\). Its complex roots have modulus \\(q_v^{i/2}\\). For \\(m\\ge1\\) their power sums count points on the special fiber of a good model.",
      "=\\(\\#X_v(\\mathbb F_{q_v^m})=\\sum_{i=0}^{2d}(-1)^i\\sum_{P_{i,v}(\\alpha)=0}\\alpha^m.\\)",
      "Roots are counted with multiplicity. In the stated local correspondence, the degree \\(i\\) system has an automorphic description. Its completion satisfies a functional equation about \\((i+1)/2\\), and every zero lies on that vertical line. The theorem also treats smooth proper schemes, images of projectors and the pure pieces of cohomology for open varieties."
    ],
    "idea": [
      "The [Weil system](#X128572N00021) records why point counts suffice. The distinct absolute values separate the cohomological degrees in the alternating sum. For a correspondence, the [trace formula](#X070928N00017) and [separation by weight](#X070931N00006) recover traces in each degree. An idempotent then selects a summand whose traces are those of the projected action.",
      "For a smooth proper scheme a projective modification supplies a [cohomological retraction](#X128696N00002). The splitting passes to Galois representations. Additivity and excision control the alternating traces, so the [argument for summands](#X129148N00001) can recover the individual Frobenius polynomials. For open varieties the weight filtration separates the pure systems before one compares their automorphic constituents."
    ],
    "links": [
      [
        "15.1.1",
        "X106351N00004",
        "Cohomological Euler factors and the functional equation"
      ],
      [
        "15.1.1",
        "X070931N00006",
        "Recovering traces by separating weights"
      ],
      [
        "15.1.1",
        "X129148N00001",
        "Passing from projective to proper cohomology"
      ],
      [
        "15.1.2",
        "X129250N00001",
        "Weight filtrations and cuspidal constituents"
      ]
    ]
  },
  "G018": {
    "section": "15.2.1",
    "title": "Rational points and the arithmetic of surface groups",
    "lead": "Sections recover rational points, while the representations attached to finite covers help recognize the curve itself.",
    "conclusion": [
      "Let \\(C\\) be a smooth proper geometrically connected curve of genus \\(g\\ge 2\\) over a number field \\(K\\). Write \\(G_K\\) for the absolute Galois group and \\(\\Delta\\) for the geometric fundamental group. At any geometric base point the section theorem gives",
      "=\\(C(K)\\simeq\\{\\text{continuous sections of }\\pi_1(C)\\to G_K\\}/\\Delta\\text{-conjugacy}.\\)",
      "For a hyperbolic open curve, rational points account for precisely the noncuspidal classes. In the birational version, valid in every genus, each section fixes a unique valuation ring centred at a closed point, which is rational.",
      "Now take any prime \\(p\\) and a profinite extension of \\(G_K\\) with closed pro-\\(p\\) surface kernel of genus \\(g\\ge 2\\) and empty cusp data. The extension comes from a curve exactly when every \\(p\\)-adic layer satisfies the weight-one Weil condition. For \\(p\\ge 4g-1\\), normalized towers of eigenforms classify curves with a prescribed full symplectic similitude action on homology and cyclotomic multiplier."
    ],
    "idea": [
      "A section acts on the fibres of every finite étale cover. The [function field argument](#X028839N00003) uses good reduction at almost all places to obtain local points. Introducing one puncture brings the resulting extension within reach of [local-to-global reciprocity](#X129477N00002). The decomposition group of the puncture records the point.",
      "To recognize an extension, one studies the linear actions on the homology of covers after filling the cusps. The [reciprocity law](#X129478N00002) compares these layers with Jacobians and weight-one forms. In the tower problem each step retains one more derived quotient of the surface group. The [limit theorem for forms](#X129481N00004) detects which actions occur, and [reconstruction from the limit](#X033204N00001) identifies the curve up to isomorphism."
    ],
    "links": [
      [
        "14.4.4",
        "X129480N00001",
        "Rational points and conjugacy classes of sections"
      ],
      [
        "14.4.4",
        "X129485N00002",
        "Interior sections and rational cusps"
      ],
      [
        "14.2.3",
        "X129494N00003",
        "The closed pro-\\(p\\) reciprocity test"
      ],
      [
        "14.2.3",
        "X129488N00001",
        "Curves classified by normalized towers"
      ]
    ]
  },
  "G019": {
    "section": "15.2.1",
    "title": "From \\(p\\)-curvature to horizontal sections",
    "lead": "An integrable connection becomes trivial on a finite étale cover precisely when its \\(p\\)-curvatures vanish at all sufficiently large primes.",
    "conclusion": [
      "Let \\(X\\) be a smooth integral scheme over a field of characteristic zero and let \\(\\nabla\\) be an integrable connection on a vector bundle. Choose a basis on a nonempty affine open and a smooth model of definition. For derivations preserving the model, compare two ways of differentiating in characteristic \\(p\\).",
      "=\\(\\psi_p(D)=\\nabla_D^p-\\nabla_{D'},\\qquad D'\\equiv D^p\\pmod p.\\)",
      "Vanishing means that the matrix on the chosen basis is zero modulo \\(p\\) for every such pair. The test is independent of the choices. Over a function field, consider the group preserving every subspace stable under the induced connection in sums, duals and tensor products of the given space and the unit. This generic differential Galois group has the smallest Lie algebra among algebraic subgroups whose Lie algebras contain the curvatures in this reduction sense."
    ],
    "idea": [
      "On the line, repeated differentiation gives polynomial matrices after clearing denominators. The [number-field criterion](#X106339N00001) turns divisibility of the matrix at index \\(p\\) into algebraicity of formal solutions. In the irreducible case, controlling the ratios of Frobenius eigenvalues gives torsion of bounded exponent at arbitrarily large primes. A [trace relation](#X016096N00002) then forces algebraicity. Specialization extends the criterion to more general constants.",
      "The [induction on coordinates](#X020609N00004) first solves in one direction. Integrability makes the remaining equations descend in that frame to the constants of the first derivation. Repetition gives a horizontal basis over an algebraic extension. The [normalization argument](#X018397N00015) extends generic solutions to a finite étale cover.",
      "For the [minimality assertion](#X018399N00018), one tests a proposed algebraic subgroup by a line in a tensor construction. On a suitable subconnection the curvatures act by scalars. They therefore act by zero on endomorphisms, bringing the vanishing criterion back into play."
    ],
    "links": [
      [
        "12.5.4",
        "X106108N00002",
        "Frobenius eigenvalues and the equation on the line"
      ],
      [
        "12.5.3",
        "X020609N00004",
        "Horizontal bases one coordinate at a time"
      ],
      [
        "12.5.3",
        "X018397N00015",
        "Extending solutions by normalization"
      ],
      [
        "12.5.3",
        "X018399N00018",
        "The Lie algebra of the generic group"
      ]
    ]
  },
  "G020": {
    "section": "15.2.1",
    "title": "Ramanujan bounds in two normalizations",
    "lead": "This second formulation of the Ramanujan–Selberg theorem gives the same local Hecke bounds and lower bounds for spherical Laplace eigenvalues.",
    "conclusion": [
      "A Hecke eigenvalue depends on how we normalize the operator. Let \\(q_v\\) denote the residue cardinality at a finite place of a number field. For a spherical component of a unitary cuspidal representation of \\(\\mathrm{GL}_n\\), the bound for the first block operator in the book is",
      "=\\(\\lvert c_1\\rvert\\le n q_v^{(n-1)/2}.\\)",
      "At a real place the corresponding statement for a spherical Maass cusp form of rank two gives Laplace eigenvalue at least \\(1/4\\). These are two instances of [the full Ramanujan–Selberg assertion](#X129495N00003), recorded a second time here under the shorter name Ramanujan."
    ],
    "idea": [
      "At a finite place divide \\(c_1\\) by \\(q_v^{(n-1)/2}\\). The result is the sum of \\(n\\) complex numbers of modulus one. Replacing this sum by an elementary symmetric function gives the [other block bounds](#X128611N00003).",
      "At a real place temperedness makes the spherical exponents purely imaginary. In the [Casimir formula](#X128964N00016) their squares therefore have the sign that raises the eigenvalue above the constant term or leaves it unchanged. This explains why an upper bound on absolute values at finite places appears beside a lower bound for the Laplacian."
    ],
    "links": [
      [
        "15.1.1",
        "X128611N00003",
        "Normalization of the Hecke operators"
      ],
      [
        "15.1.2",
        "X128964N00016",
        "The archimedean Casimir"
      ],
      [
        "15.2.1",
        "X129495N00003",
        "All ranks, weights and places"
      ]
    ]
  },
  "G021": {
    "section": "15.2.1",
    "title": "Why the central line depends on the weight",
    "lead": "Trace growth, automorphic reciprocity and point counts give three ways to approach the zeros of a pure system.",
    "conclusion": [
      "Frobenius eigenvalues of weight \\(w\\) have complex absolute value \\(q_v^{w/2}\\) at a good place \\(v\\). For the corresponding pure systems in the book, the zeros of the completed function with poles cleared satisfy",
      "=\\(\\operatorname{Re}s=\\tfrac12+\\tfrac w2.\\)",
      "Thus the critical line for degree \\(i\\) in smooth projective cohomology has real part \\((i+1)/2\\). A bound on integral traces, a de Rham representation and a variety give three different starting points. Each comes with its own hypotheses."
    ],
    "idea": [
      "The [trace criterion](#X129495N00006) extracts the largest weight from the optimal growth exponent on a set of density one. Its conclusion concerns the pure pieces separately. One cannot assign the largest weight to every factor.",
      "For a geometric representation the [reciprocity theorem](#X129495N00010) identifies the matching isobaric family. For cohomology the [point count theorem](#X129495N00017) separates the degrees by the sizes of Frobenius eigenvalues. In each pure degree dividing those eigenvalues by \\(q_v^{w/2}\\) amounts to translating the variable of the original function by \\(w/2\\). The normalized central line then has real part \\(1/2\\)."
    ],
    "links": [
      [
        "15.1.1",
        "X009217N00021",
        "Weight bounds from traces"
      ],
      [
        "15.1.1",
        "X128391N00001",
        "The matching isobaric family"
      ],
      [
        "15.1.1",
        "X106351N00004",
        "The functional equation in a single degree"
      ]
    ]
  },
  "G022": {
    "section": "15.2.1",
    "title": "Automorphy of cohomology and its summands",
    "lead": "Starting with a variety gives both a Galois representation and a way to compute its good Euler factors by counting points.",
    "conclusion": [
      "Let \\(X\\) be smooth and projective over a number field \\(F\\). Fix a prime \\(\\ell\\) and a comparison of \\(\\overline{\\mathbb Q}_\\ell\\) with \\(\\mathbb C\\). In the local correspondence of the book, geometric Frobenius on degree \\(i\\) cohomology determines the matching isobaric family up to isomorphism. A projector isolates a summand and its own Euler factors.",
      "The result combines a criterion for geometric representations with a separate comparison for smooth proper schemes. At bad places, matching characteristic polynomials alone need not determine the monodromy of an extension."
    ],
    "idea": [
      "For a representation, the [reciprocity argument](#X129495N00010) compares Frobenius polynomials with the parameters of an isobaric sum. Along a filtration characteristic polynomials multiply, which explains the appearance of the semisimple constituents.",
      "For a variety, the [geometric comparison](#X129495N00017) first obtains the polynomials by separating the weights in the trace formula. Inserting a projector replaces a trace on the whole space by a trace on its image. A [retraction from a projective modification](#X128696N00002) then allows the argument for summands to apply in the proper case as well."
    ],
    "links": [
      [
        "15.1.2",
        "X129219N00005",
        "Passage to irreducible constituents"
      ],
      [
        "15.1.1",
        "X070928N00017",
        "Traces with a correspondence"
      ],
      [
        "15.1.1",
        "X128696N00002",
        "Cohomology as a direct summand"
      ]
    ]
  },
  "G023": {
    "section": "15.2.1",
    "title": "Zeros, poles and the distribution of Frobenius",
    "lead": "A norm character can affect both the order of a completed function and the limiting average of a character over primes.",
    "conclusion": [
      "For a unitary automorphic lift in the given local correspondence, the zeros of the completion lie on the central line. If the norm character of exponent \\(-it\\) has multiplicity \\(m(t)\\) in the lifted parameter, the meromorphic function has order \\(-m(t)\\) at \\(it\\) and \\(1+it\\).",
      "For joint unitary parameters of a Langlands group satisfying the stated axioms, logarithmic prime averages give Haar measure. Natural averages require an additional test for nontrivial imaginary powers of the norm."
    ],
    "idea": [
      "The [standard and pair calculation](#X129495N00004) first separates cuspidal summands. Multiplying local factors adds orders of vanishing. A polar contribution has negative sign, so cancellation must be taken into account before counting zeros.",
      "The [lift and distribution theorem](#X129495N00011) uses the same norm characters in prime sums. A term of nonzero frequency disappears under logarithmic averaging. At frequency zero the multiplicity is the dimension of a space of invariants, which is the Haar integral of the character. Testing characters jointly recovers the distribution of conjugacy classes."
    ],
    "links": [
      [
        "15.1.2",
        "X128803N00029",
        "Orders of products at possible poles"
      ],
      [
        "15.1.2",
        "X128929N00004",
        "Characters in the prime sum"
      ],
      [
        "15.1.1",
        "X128613N00009",
        "When natural averages converge to Haar measure"
      ]
    ]
  },
  "G024": {
    "section": "15.2.1",
    "title": "Two ways to recognize finite monodromy",
    "lead": "The Laplace eigenvalue \\(1/4\\) in rank two and vanishing Hodge–Tate weights give distinct tests for Artin representations.",
    "conclusion": [
      "For a weight-zero Maass cusp eigenform over \\(\\mathbb Q\\) with eigenvalue \\(1/4\\), the book associates an even irreducible complex representation with finite image. At primes away from the level its trace is the normalized Hecke eigenvalue.",
      "For a continuous \\(\\ell\\)-adic representation of a number field unramified outside finitely many primes, the second criterion asks that the Hodge–Tate weights at every embedding exist and all be zero. Under these hypotheses it characterizes finite image in arbitrary rank."
    ],
    "idea": [
      "In [the Maass correspondence](#X129495N00007) the special eigenvalue forces both archimedean exponents to vanish. One then compares Hecke and Frobenius polynomials. The two coefficients in rank two determine the trace and determinant, including at a prescribed prime away from the level.",
      "In [the weight criterion](#X129495N00015) the local argument instead gives an open subgroup of inertia acting trivially. The [global trace argument](#X069567N00002) supplies the open kernel needed to conclude that the image is finite. These are separate deductions. Neither test requires applying the other to an arbitrary representation."
    ],
    "links": [
      [
        "5.2.1",
        "X103283N00003",
        "Local polynomials of a Maass eigenform"
      ],
      [
        "15.1.2",
        "X128537N00009",
        "Weight zero and inertia"
      ],
      [
        "10.2.2",
        "X069567N00002",
        "The global finite quotient"
      ]
    ]
  },
  "G025": {
    "section": "15.2.2",
    "title": "Counting point classes by zeros of an \\(L\\)-function",
    "lead": "The multiplicity of a representation in a space of point classes is bounded by an order of vanishing.",
    "conclusion": [
      "Consider the curve \\(y^2=x^3-x\\) in the setting of a theta datum and a cover by a Lie flow. Its rational points give classes in a Hilbert space \\(H\\). For an irreducible unitary parameter \\(\\pi\\) with frequency \\(t\\), let \\(m_H(\\pi)\\) count independent copies in \\(H\\). The completed function attached to the phase representation satisfies",
      "=\\(m_H(\\pi)\\leq\\operatorname{ord}_{s=1/2-it}L(s,\\pi_0).\\)",
      "In characteristic zero, under the additional hard flag condition on projections and Gaussian estimates, equality holds. The distinction matters even when one asks only whether an individual representation occurs."
    ],
    "idea": [
      "The [point construction](#X040625N00012) counts copies by tuples transforming under the flow. On the analytic side a [Frobenius family](#X040625N00009) specifies an order attached to the same parameter. The forward direction of the [point theorem](#X081731N00002) bounds the dimension of the space of these tuples by that order.",
      "Obtaining enough points is a separate problem. The [reverse implication](#X081731N00001) uses the extra flag estimates to give the missing multiplicities. The duality statement compares the alternating pairing of point classes with volumes computed from simultaneous rational approximations."
    ],
    "links": [
      [
        "5.5.3",
        "X040625N00012",
        "How to count copies of a representation"
      ],
      [
        "5.5.3",
        "X040625N00021",
        "The pairing on point classes"
      ],
      [
        "5.5.3",
        "X081731N00002",
        "The two directions of the multiplicity theorem"
      ]
    ]
  },
  "G026": {
    "section": "15.2.2",
    "title": "What is a shtuka over \\(\\mathbb Z\\)?",
    "lead": "A shtuka on a representation algebra is a family of filtrations that controls Frobenius and its action by conjugation at changing scales.",
    "conclusion": [
      "Fix a number field \\(K\\), a prime \\(\\ell\\) and a representation \\(\\rho\\) of \\(G_K\\) over \\(\\mathbb Q_\\ell\\). Put \\(A=\\mathbb Z_\\ell[\\rho(G_K)]\\). On a system of places \\(W\\), the data are flags",
      "=\\(Z(r;n,t)\\in\\operatorname{Flag}_W(A/\\ell^n A).\\)",
      "Each flag is a decreasing real filtration. The integer \\(n\\) sets the precision, \\(t\\) selects the level and \\(r\\) is the scale. The [seven conditions](#X047635N00006) relate lattices, changes of scale, Frobenius, multiplication and trace duality. For instance, at residue characteristic \\(p\\), conjugation by \\(\\rho(F)\\) compares scale \\(ps\\) with scale \\(s\\) for a Frobenius lift \\(F\\).",
      "For nonzero continuous semisimple representations unramified outside finitely many places, integral Frobenius traces bounded by \\(C(\\mathrm N v)^\\theta\\) outside a finite set, with \\(\\theta\\geq0\\), suffice for existence on one common \\(W\\)."
    ],
    "idea": [
      "Begin with a [scalar flag](#X047183N00005) and spread it along selected Frobenius directions. A [weighted average of flags](#X047633N00016) gives a way to combine these directions. The central difficulty is to get one family satisfying the bounds simultaneously for every positive sequence of scales.",
      "[Theorem D](#X051286N00002) gives this family under the hypotheses on the system of places. The [common system theorem](#X106106N00002) supplies a single choice of the underlying system that works for all the representations in question. The further assertions about crossing measures apply to every base."
    ],
    "links": [
      [
        "11.4.4",
        "X047635N00006",
        "The seven defining conditions"
      ],
      [
        "11.6.3",
        "X047633N00019",
        "Flags on the representation algebra"
      ],
      [
        "11.6.3",
        "X051286N00002",
        "From integral traces to a shtuka"
      ],
      [
        "11.11.4",
        "X106106N00002",
        "Simultaneous existence on a common system"
      ]
    ]
  },
  "G027": {
    "section": "15.2.2",
    "title": "What the three period rings detect",
    "lead": "Monodromy distinguishes crystalline periods inside semistable periods, while the de Rham ring supplies a filtration.",
    "conclusion": [
      "Take a finite extension \\(K\\) of \\(\\mathbb Q_p\\) and a continuous representation \\(V\\) of its absolute Galois group with coefficients in \\(\\overline{\\mathbb Q}_p\\). One obtains three spaces of periods by taking invariants after extending scalars to Fontaine’s rings. A first comparison is",
      "=\\(D_{\\mathrm{cris}}(V)=\\ker\\bigl(N:D_{\\mathrm{st}}(V)\\to D_{\\mathrm{st}}(V)\\bigr).\\)",
      "The semistable periods map into the de Rham periods. The dimensions of the invariant spaces give the corresponding admissibility tests. For de Rham representations, the graded pieces of the filtration recover the Hodge–Tate multiplicities in the convention of the book."
    ],
    "idea": [
      "The [divided power envelope](#X053988N00007) allows the divided powers of elements killed by Fontaine’s map. Complete it and invert the period \\(t\\) to obtain the crystalline ring. The semistable ring adjoins one variable \\(u\\). The [operator formulas](#X055281N00025) give \\(N=-d/du\\), whose kernel consists precisely of the constants in \\(u\\). Taking invariants preserves this kernel.",
      "The [embedding into the de Rham ring](#X053991N00030) places all three constructions in a common space. The [comparison of functors](#X104154N00005) then identifies the induced filtration and the maps between the invariants."
    ],
    "links": [
      [
        "15.1.1",
        "X053988N00007",
        "The divided power envelope"
      ],
      [
        "15.1.1",
        "X055281N00025",
        "Frobenius and monodromy"
      ],
      [
        "15.1.1",
        "X104154N00005",
        "The comparison for representations"
      ]
    ]
  },
  "G028": {
    "section": "15.2.3",
    "title": "What shapes can spherical parameters have?",
    "lead": "In the spherical spectrum of a split group, the absolute values along coroots encode an \\(\\mathfrak{sl}_2\\)-triple.",
    "conclusion": [
      "Fix a split model over a number field and a finite place with residue cardinality \\(q\\). A spherical parameter belongs to the spectrum if its Hecke eigenvalues can be approximated simultaneously by invariant unit vectors in the adelic quotient, for each finite family of Hecke operators. On each simple coroot the parameter then has the form",
      "=\\(z_i=u_iq^{d_i/2},\\qquad \\lvert u_i\\rvert=1.\\)",
      "The integers \\(d_i\\) arise together as eigenvalues of the neutral element of an \\(\\mathfrak{sl}_2\\)-triple on simple root vectors in the dual Lie algebra. In central directions the parameter has modulus one. Every parameter with all coordinates of modulus one belongs to the spectrum."
    ],
    "idea": [
      "The [reduction to higher rank](#X041984N00001) isolates the Chevalley case where every simple root has a nonzero pairing with another simple coroot. Here [base change](#X046509N00005) supplies the transfer required in the [trace estimate](#X059305N00002). The resulting constraint on absolute values descends to the coroot coordinates of the split model.",
      "For the converse on the unitary locus one first obtains an invariant measure. The [spectral inclusion](#X047643N00001) then constructs the required simultaneous approximations. This direction assumes unit modulus on every coordinate, a stronger hypothesis than the displayed shape alone."
    ],
    "links": [
      [
        "5.3.3",
        "X008785N00014",
        "The spherical spectrum"
      ],
      [
        "5.3.3",
        "X059305N00002",
        "The trace estimate and Arthur form"
      ],
      [
        "15.1.2",
        "X047643N00001",
        "Inclusion of the unitary locus"
      ]
    ]
  },
  "G029": {
    "section": "15.2.3",
    "title": "Temperedness beyond the spherical spectrum",
    "lead": "A generic irreducible unitary representation with an Iwahori fixed vector is tempered under the stated automorphic weak containment hypothesis.",
    "conclusion": [
      "Let \\(E\\) be a number field, \\(v\\) a finite place and \\(G\\) one of the split or Chevalley models of the book. Consider an irreducible unitary representation \\(\\pi\\) of \\(G(E_v)\\) weakly contained in the action on the adelic quotient with its prescribed invariant measure. Assume that \\(\\pi\\) has a nonzero Iwahori fixed vector and admits a Whittaker functional nonzero on smooth vectors for a character nontrivial on each simple root group.",
      "Then \\(\\pi\\) is weakly contained in the local regular representation. Its diagonal coefficients can be approximated uniformly on compact sets by finite sums of diagonal coefficients on \\(L^2(G(E_v))\\)."
    ],
    "idea": [
      "Spherical eigenvalues alone cannot test this assertion because an Iwahori fixed vector need not be fixed by the full integral subgroup. The starting point is a [ramified Hecke bound](#X060139N00017) for the higher rank Chevalley models. The [decay argument](#X049027N00008) extends the estimates to the entire Chevalley family.",
      "The [criterion for temperedness](#X045991N00019) uses this decay together with genericity and the fixed vector. For a split model, the [cover argument](#X045991N00018) transfers the decay of its Chevalley cover to the required approximation of matrix coefficients on the split group."
    ],
    "links": [
      [
        "5.3.3",
        "X011112N00006",
        "The genericity condition"
      ],
      [
        "5.3.3",
        "X060139N00017",
        "Ramified Hecke operators"
      ],
      [
        "5.3.3",
        "X049027N00008",
        "Decay on the Chevalley cover"
      ],
      [
        "5.3.3",
        "X045991N00019",
        "From decay to temperedness"
      ]
    ]
  },
  "S001": {
    "title": "From Frobenius traces to shtukas",
    "lead": "For semisimple Galois representations, bounds on integral Frobenius traces yield a single shtuka controlling Frobenius vectors at every positive scale.",
    "links": [
      [
        "11.4.4",
        "X047635N00007",
        "Trace hypotheses and the existence assertion"
      ],
      [
        "11.6.3",
        "X051286N00002",
        "Construction of the shtuka in Theorem D"
      ]
    ]
  },
  "S002": {
    "title": "Scalar flags and reduction of residue modules",
    "lead": "At level \\(t\\), the scalar flag records the remainder and quotient of a residue representative upon division by \\(L^t\\).",
    "links": [
      [
        "11.4.3",
        "X047183N00005",
        "The two scalar partitions with weights \\(-1\\) and \\(0\\)"
      ],
      [
        "11.4.3",
        "X047183N00017",
        "The lattice condition at a given level"
      ]
    ]
  },
  "S003": {
    "title": "Spreading the scalar flag along Frobenius directions",
    "lead": "A frame selects Frobenius directions, and a weighted Harder–Narasimhan average spreads the scalar flag along them.",
    "links": [
      [
        "11.6.3",
        "X047633N00016",
        "The normalized average of marked flags"
      ],
      [
        "11.6.3",
        "X047633N00019",
        "Transport of the resulting flags to the representation algebra"
      ]
    ]
  },
  "S004": {
    "title": "Bounds on linear maps in a fibre",
    "lead": "A bound \\(a\\) requires the induced shear to preserve the direct sum up to equivalence at every admissible pair of levels.",
    "links": [
      [
        "11.4.3",
        "X047183N00011",
        "The shear criterion for a morphism"
      ],
      [
        "11.4.3",
        "X047183N00015",
        "The level ratio and the bound \\(-a\\)"
      ]
    ]
  },
  "S005": {
    "title": "A common place system and theorems for arbitrary bases",
    "lead": "One place system supports scaling, shtukas, integral spanning and positivity, while the measure and thin filter conclusions hold for every base.",
    "links": [
      [
        "11.11.4",
        "X106106N00002",
        "Simultaneous existence for a single heighted place system"
      ],
      [
        "15.2.2",
        "X128940N00002",
        "The measure theorem and nontriviality of the thin filter for every base"
      ]
    ]
  },
  "A001": {
    "title": "Modular valuations and rank modules",
    "lead": "The two matrix operations preserve total valuation, and rank modules require metric completeness and normalized endpoint values in every finite shape.",
    "links": [
      [
        "5.1.5",
        "X015720N00001",
        "The modular identity for a premodule"
      ],
      [
        "5.1.5",
        "X020276N00019",
        "Completeness and normalization in a rank module"
      ]
    ]
  },
  "A002": {
    "title": "Adelic Gaussian models over number fields",
    "lead": "The construction equips a variance-normalized Gaussian model with equivariant local lattices and a degree invariant under local permutations.",
    "links": [
      [
        "5.1.5",
        "X040429N00001",
        "Local lattices and degree in an adelic model"
      ],
      [
        "5.1.5",
        "X047000N00002",
        "Existence of an adelic model over a number field"
      ]
    ]
  },
  "A003": {
    "title": "Reduction and the truncated local index",
    "lead": "At level one the local index equals the distance between the reduction of an image and the image of the reduction.",
    "links": [
      [
        "5.1.5",
        "X034649N00010",
        "The truncated index as a difference of valuations"
      ],
      [
        "5.1.5",
        "X041237N00005",
        "The distance formula at level one"
      ]
    ]
  },
  "A004": {
    "title": "Prime weights and Hadamard size",
    "lead": "Prime weights use the field degree \\([K:\\mathbb{Q}]\\), while row \\(j\\) contributes \\(\\log(1+\\sum_k\\operatorname{house}(a_{jk}))\\) to the Hadamard size.",
    "links": [
      [
        "1.7.3",
        "X020166N00001",
        "Normalized logarithmic norm of a prime ideal"
      ],
      [
        "1.7.3",
        "X013198N00002",
        "Hadamard size of an integral matrix"
      ]
    ]
  },
  "A005": {
    "title": "The height inequality for intersection with a kernel",
    "lead": "The original height and matrix size together bound the height of the kernel intersection plus a weighted sum of local indices.",
    "links": [
      [
        "5.1.5",
        "X039585N00001",
        "The kernel inequality for a subspace height"
      ],
      [
        "5.1.5",
        "X039585N00010",
        "Passage from truncated to full local indices"
      ]
    ]
  },
  "A006": {
    "title": "The contribution of a residue distance to the global index",
    "lead": "At level one each reduction distance enters the global index with the normalized logarithmic norm of its prime as weight.",
    "links": [
      [
        "5.1.5",
        "X041237N00005",
        "The unweighted local distance"
      ],
      [
        "5.1.5",
        "X037792N00003",
        "The weighted sum over a finite set of primes"
      ]
    ]
  },
  "A007": {
    "title": "Uniformity in the prime set and truncation level",
    "lead": "The global index increases weakly with the prime set and truncation level, while the kernel inequality gives a uniform upper bound.",
    "links": [
      [
        "5.1.5",
        "X037792N00005",
        "Monotonicity in both parameters"
      ],
      [
        "5.1.5",
        "X039585N00001",
        "The height bound for every finite prime set and level"
      ]
    ]
  },
  "W001": {
    "title": "Weight spaces of a Frobenius matrix",
    "lead": "The part of weight \\(m\\) combines generalized eigenspaces for eigenvalues whose squared absolute value is \\(Q^m\\) under every complex embedding.",
    "links": [
      [
        "10.2.1",
        "X003815N00001",
        "The absolute value test for weight \\(m\\)"
      ],
      [
        "10.2.1",
        "X009128N00001",
        "Independence of weight spaces given a complex embedding and \\(Q\\geq 2\\)"
      ]
    ]
  },
  "W002": {
    "title": "Local purity and the degree of Frobenius",
    "lead": "For each Frobenius element \\(\\Phi\\) of positive degree \\(j\\), local purity requires a nilpotent operator \\(N\\) satisfying \\(N\\rho(\\Phi)=p^j\\rho(\\Phi)N\\).",
    "links": [
      [
        "10.2.1",
        "X003808N00004",
        "The residue action of \\(\\Phi^{-1}\\) in degree \\(j\\)"
      ],
      [
        "10.2.1",
        "X006720N00001",
        "Monodromy and the local purity condition"
      ]
    ]
  },
  "W003": {
    "title": "Symmetry about the central weight",
    "lead": "Purity requires all integer weight shifts to span and \\(N^i\\) to map \\(V_{w+i}\\) bijectively onto \\(V_{w-i}\\) for every \\(i\\geq 0\\).",
    "links": [
      [
        "10.2.1",
        "X003815N00001",
        "The weight spaces \\(V_m\\)"
      ],
      [
        "10.2.1",
        "X003815N00002",
        "Spanning and the bijections induced by monodromy"
      ]
    ]
  },
  "W004": {
    "title": "Weight–monodromy over a \\(p\\)-adic field",
    "lead": "For smooth proper varieties, purity in degree \\(i\\) has weight \\(i\\) and uses a Weil–Deligne realization when \\(\\ell=p\\).",
    "links": [
      [
        "15.1.1",
        "X055822N00002",
        "Local purity of cohomology for \\(\\ell\\ne p\\)"
      ],
      [
        "15.1.1",
        "X055822N00003",
        "Purity and potential semistability for \\(\\ell=p\\)"
      ]
    ]
  }
};
