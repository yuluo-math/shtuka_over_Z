'use strict';
// Concepts, arguments and theorem parts for the Main Results.
const proofMaps = {
  "G001": [
    {
      "id": "weil",
      "kind": "concept",
      "label": "Weil groups and monodromy",
      "text": "Let \\(F\\) be a number field. At a finite place \\(v\\) of residue cardinality \\(q_v\\), geometric Frobenius \\(\\Phi_v\\) has degree \\(-1\\) in the Weil group \\(W_v\\). A Weil–Deligne pair consists of a smooth Weil representation \\(D\\) and a nilpotent operator \\(N\\) with \\(D(g)N=q_v^{\\deg g}ND(g)\\).",
      "from": [],
      "refs": [
        "X128445N00002"
      ],
      "parts": []
    },
    {
      "id": "sums",
      "kind": "concept",
      "label": "Isobaric sums",
      "text": "An isobaric sum over \\(F\\) is a multiset of cuspidal representations of \\(\\mathrm{GL}_{n_j}(\\mathbf A_F)\\) with \\(n_j>0\\). Its parameters are local direct sums. At a place where the summands are spherical, their Satake multisets combine with multiplicity.",
      "from": [],
      "refs": [
        "X128727N00001"
      ],
      "parts": []
    },
    {
      "id": "periods",
      "kind": "concept",
      "label": "Local Galois periods",
      "text": "Fix a prime \\(\\ell\\) and put \\(E=\\overline{\\mathbf Q}_\\ell\\). For a continuous representation of \\(G_K\\) on an \\(E\\)-space \\(V\\), with \\(K/\\mathbf Q_\\ell\\) finite in \\(E\\), the periods for a ring \\(B\\) are \\((V\\otimes_{\\mathbf Q_\\ell}B)^{G_K}\\). The comparison concerns two constructions of semistable periods inside de Rham periods.",
      "from": [],
      "refs": [
        "X104496N00001"
      ],
      "parts": []
    },
    {
      "id": "local",
      "kind": "claim",
      "label": "Local reciprocity and Langlands",
      "text": "The reciprocity map \\(a_v\\) from \\(W_v\\) to \\(F_v^\\times\\) satisfies \\(|a_v(g)|_v=q_v^{\\deg g}\\). The local correspondence pairs smooth irreducible complex representations of \\(\\mathrm{GL}_n(F_v)\\) with Frobenius-semisimple pairs of dimension \\(n\\), up to isomorphism. The central character \\(\\omega\\) satisfies \\(\\det D=\\omega\\circ a_v\\).",
      "from": [
        "weil"
      ],
      "refs": [
        "X069592N00008"
      ],
      "parts": [
        1,
        2
      ]
    },
    {
      "id": "tensor",
      "kind": "step",
      "label": "Compare restricted tensor products",
      "text": "Choose common reference vectors spanning the spherical lines at almost all places. Extend a separately linear map on tuples differing from these vectors at only finitely many places by zero on all other tuples. Changing one coordinate preserves the finiteness condition, so the ordinary tensor product construction applies.",
      "from": [
        "sums"
      ],
      "refs": [
        "X099555N00002"
      ],
      "parts": []
    },
    {
      "id": "cancel",
      "kind": "step",
      "label": "Cancel common cuspidal summands",
      "text": "Transport both sums to a model \\(k\\subseteq\\overline{\\mathbf Q}\\) of \\(F\\). The local correspondence and the comparison of cusp forms turn equality of almost all finite parameters into equality of almost all Satake multisets. Cancel the common summands with multiplicity, leaving disjoint multisets whose Satake data still agree almost everywhere, so the common constituent theorem forces both to be empty.",
      "from": [
        "weil",
        "sums"
      ],
      "refs": [
        "X128576N00001",
        "X128573N00020",
        "X065419N00004"
      ],
      "parts": []
    },
    {
      "id": "unique",
      "kind": "claim",
      "label": "Strong multiplicity one",
      "text": "All local components together determine an irreducible automorphic representation. For two isobaric sums of equal rank, agreement of the parameters at almost all finite places already determines the same cuspidal summands with multiplicities, including their data at infinity. No bound on the real exponents is required.",
      "from": [
        "tensor",
        "cancel"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "factors",
      "kind": "step",
      "label": "Multiply the local factors",
      "text": "For a unitary cuspidal summand, compare the local roots and conductor in the descriptions by forms and by representations. Multiplication over summands combines the multisets of Euler roots, adds conductor exponents and multiplies root numbers.",
      "from": [
        "sums",
        "weil"
      ],
      "refs": [
        "X128466N00001"
      ],
      "parts": []
    },
    {
      "id": "poles",
      "kind": "step",
      "label": "Count the poles",
      "text": "For a unitary sum of positive rank, cross-multiply the two completed products with their respective pole factors on \\(\\Re s>1\\) and continue the identity. At \\(1+it\\) both entire functions are nonzero, so the orders of the two pole factors there coincide. This determines the multiplicity of each real \\(t\\).",
      "from": [
        "factors"
      ],
      "refs": [
        "X128575N00005"
      ],
      "parts": []
    },
    {
      "id": "unitary",
      "kind": "claim",
      "label": "Conductors and completed products",
      "text": "For a unitary cusp the conductor exponent at \\(v\\) is the least \\(d\\ge0\\) admitting a nonzero \\(K_1(\\mathfrak p_v^d)\\)-fixed vector. For a unitary sum of positive rank the pole at \\(1+it\\) has multiplicity equal to that of \\(|\\,\\cdot\\,|^{-it}\\) among the summands. The completed product with conductor power and pole factors is entire with all zeros on \\(\\Re s=1/2\\).",
      "from": [
        "poles",
        "factors"
      ],
      "refs": [
        "X077527N00010"
      ],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "artin",
      "kind": "claim",
      "label": "Artin factors",
      "text": "A continuous complex representation \\(r\\) of the absolute Galois group \\(G_F\\) gives local pairs with zero monodromy. For arithmetic Frobenius \\(g_v\\) the inverse factor is \\(\\det(1-q_v^{-s}r^\\vee(g_v)\\mid(r^\\vee)^{I_v})\\), where \\(I_v\\) denotes inertia. The completed products have meromorphic continuation and a functional equation relating \\(r\\) to its dual.",
      "from": [
        "weil"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "transfer",
      "kind": "claim",
      "label": "Base change and induction",
      "text": "Let \\(L/F\\) be finite. For a unitary sum spherical at \\(v\\), base change raises each Satake root to the residue degree \\(f_w\\) at \\(w\\mid v\\). If \\(v\\) is unramified in \\(L\\) and the unitary sum over \\(L\\) is spherical at all \\(w\\mid v\\), induction collects all \\(f_w\\)th roots of every Satake root at \\(w\\).",
      "from": [
        "sums",
        "weil"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "images",
      "kind": "step",
      "label": "Compare semistable invariants",
      "text": "Embed both semistable rings in \\(B_{\\mathrm{dR}}\\). Frobenius carries each image into the other and is bijective on each invariant period space, by the isocrystal structure on one side and injectivity in finite dimension on the other. Taking Frobenius preimages gives both inclusions of the invariant images.",
      "from": [
        "periods"
      ],
      "refs": [
        "X104153N00001",
        "X064552N00018"
      ],
      "parts": []
    },
    {
      "id": "restriction",
      "kind": "step",
      "label": "Transport local restrictions",
      "text": "For an embedding \\(e\\) of \\(\\overline F\\) into \\(E\\), compare the de Rham filtrations over \\(K=\\mathbf Q_\\ell(e(F))\\) and hence their graded dimensions. Changing the prolongation of a place conjugates the local restriction and transforms Frobenius and monodromy by a single change of basis.",
      "from": [
        "weil",
        "periods"
      ],
      "refs": [
        "X128728N00001",
        "X129133N00001"
      ],
      "parts": []
    },
    {
      "id": "criterion",
      "kind": "claim",
      "label": "The de Rham criterion",
      "text": "The two descriptions of semistable periods agree, with monodromy given in the auxiliary ring by \\(-\\partial_X\\). A continuous rank-\\(r\\) representation of \\(G_F\\) is de Rham exactly when every restriction along \\(e\\colon\\overline F\\hookrightarrow E\\) has de Rham period space of dimension \\(r\\dim_{\\mathbf Q_\\ell}\\mathbf Q_\\ell(e(F))\\) over \\(E\\). Equivalently, local pairs exist at every finite place.",
      "from": [
        "images",
        "restriction"
      ],
      "refs": [],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "weight",
      "kind": "claim",
      "label": "Purity of Fontaine pairs",
      "text": "Suppose a geometric representation has geometric Frobenius eigenvalues of modulus \\(q_v^{w/2}\\) for every lift at infinitely many places under one identification \\(E\\simeq\\mathbf C\\), with \\(w\\in\\mathbf Z\\). Simultaneous conjugation preserves the weight spaces and the isomorphisms induced by powers of monodromy. Thus purity of weight \\(w\\) for the local pairs carries over to Fontaine pairs along every embedding above \\(\\ell\\).",
      "from": [
        "images",
        "restriction"
      ],
      "refs": [
        "X128728N00003"
      ],
      "parts": [
        10
      ]
    },
    {
      "id": "cohomology",
      "kind": "claim",
      "label": "Cohomology at good reduction",
      "text": "For a smooth projective variety of pure dimension over a number field, the weight–monodromy and Hodge comparison theorems give purity of weight \\(i\\) and the Hodge numbers in degree \\(i\\). At a good place \\(v\\mid\\ell\\) the representation is crystalline, so the Fontaine identity gives the common good reduction polynomial as the characteristic polynomial of \\(\\varphi^f\\) on each embedding component of semistable periods, where \\(q_v=\\ell^f\\).",
      "from": [
        "images"
      ],
      "refs": [
        "X128728N00002"
      ],
      "parts": [
        11
      ]
    },
    {
      "id": "reciprocity",
      "kind": "claim",
      "label": "Reciprocity for algebraic cusps",
      "text": "After fixing \\(E\\simeq\\mathbf C\\), the matching theorems pair \\(L\\)-algebraic cusps of positive rank with irreducible geometric representations by equality of Satake and geometric Frobenius multisets almost everywhere. For a matching pair, local compatibility above \\(\\ell\\) identifies sphericity with crystallinity and Iwahori sphericity with semistability.",
      "from": [
        "images",
        "sums"
      ],
      "refs": [
        "X128728N00002"
      ],
      "parts": [
        12
      ]
    }
  ],
  "G002": [
    {
      "id": "satake",
      "kind": "concept",
      "label": "Hecke eigenvalues",
      "text": "For a number field \\(K\\) and a rank \\(n\\ge1\\) cusp eigenform on \\(\\mathrm{GL}_n(\\mathbf A_K)\\), the spherical Hecke eigenvalues off a finite set \\(S\\) are \\(q_v^{j(n-j)/2}e_j(a_f(v))\\). Here \\(q_v\\) is the residue cardinality and \\(e_j\\) is the \\(j\\)th elementary symmetric function of the Satake multiset \\(a_f(v)\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "labels",
      "kind": "concept",
      "label": "Labelled Frobenius elements",
      "text": "For a number field \\(K\\), a labelling of a theta cover gives an open subgroup \\(H\\) of index \\([K:\\mathbf Q]\\) in the flow group \\(Z\\). A labelled Frobenius at \\(v\\mid p\\) is \\(u_v=F^{[\\kappa(v):\\mathbf F_p]}\\in H\\) of prime idèle class \\([v]\\), where \\(F\\) is a cover Frobenius of position \\(\\log p\\).",
      "from": [],
      "refs": [
        "X043224N00003",
        "X040569N00002"
      ],
      "parts": []
    },
    {
      "id": "datum",
      "kind": "concept",
      "label": "The field subgroup",
      "text": "A Langlands datum \\(D\\) has a group \\(Z_D\\) with Galois projection \\(\\gamma_D\\). For a field model \\(\\sigma:k\\simeq K\\) of a number field \\(K\\) with \\(k\\subset\\overline{\\mathbf Q}\\), put \\(L_k=\\gamma_D^{-1}(\\operatorname{Gal}(\\overline{\\mathbf Q}/k))\\). Its unramified trace test uses Weil degree \\(-m\\) for the \\(m\\)th power sum.",
      "from": [],
      "refs": [
        "X009173N00020"
      ],
      "parts": []
    },
    {
      "id": "identify",
      "kind": "step",
      "label": "Identify the flow group",
      "text": "For an absolute cover in an equipped large world, the cover identification theorem gives an infinite place map and a compatible datum with \\(b:Z_D\\simeq Z\\). The real coordinate of the splitting \\(Z_D\\simeq\\mathbf R\\times C\\) records position, and the compact factor \\(C\\) carries the Galois projection.",
      "from": [
        "labels",
        "datum"
      ],
      "refs": [
        "X124045N00002",
        "X041311N00005"
      ],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Transport the dual action",
      "text": "For any cover with an everywhere compatible Langlands datum and isomorphism \\(b\\), choose the prime embeddings before the labelling and field model. Then conjugation gives \\(\\theta:L_k\\simeq H\\) by \\(\\theta(z)=b(yzy^{-1})\\) for some \\(y\\in Z_D\\). For a unitary action \\(\\rho\\) of \\(H\\), setting \\(r(z)={}^{t}\\rho(\\theta(z)^{-1})\\) reverses the Frobenius convention and carries direct sums of unitary actions to unions of Satake multisets.",
      "from": [
        "labels",
        "datum"
      ],
      "refs": [
        "X123503N00005",
        "X128935N00004"
      ],
      "parts": []
    },
    {
      "id": "models",
      "kind": "claim",
      "label": "Cusp vectors over field models",
      "text": "Every number field has a model and eigenforms in every positive rank. For each model, matching the Satake multisets almost everywhere assigns a unique unitary cusp to the eigenform, and every unitary cusp occurs. Over the embedded field the spherical match holds everywhere off \\(S\\).",
      "from": [
        "satake",
        "datum"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "local",
      "kind": "claim",
      "label": "Unitary parameters and operations",
      "text": "For any datum satisfying the Langlands laws, unitary isobaric sums over \\(k\\) correspond to continuous unitary actions of \\(L_k\\) up to unitary conjugacy, without a splitting hypothesis. Local restrictions recover the archimedean parameters and Frobenius semisimple Weil–Deligne pairs. The correspondence respects sums, duals, weak tensor products and field operations, and Artin type is equivalent to finite image.",
      "from": [
        "datum"
      ],
      "refs": [
        "X128445N00005"
      ],
      "parts": [
        5,
        6
      ]
    },
    {
      "id": "flow",
      "kind": "claim",
      "label": "Compatible data on covers",
      "text": "Equipped large worlds with absolute covers exist. Every such cover admits an infinite place map, and each such map admits a compatible split datum with Galois kernel the identity component. After each fixed continuous map to a compact Hausdorff group with no small subgroups, the degree-one and cover Frobenius classes agree almost everywhere.",
      "from": [
        "identify"
      ],
      "refs": [
        "X042662N00001"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "realize",
      "kind": "claim",
      "label": "Eigenforms on absolute covers",
      "text": "Each absolute cover in an equipped large world admits labellings over \\(K\\). For every labelling and every rank \\(n\\ge1\\) cusp eigenform, some continuous irreducible \\(\\rho:H\\to U(n)\\) has eigenvalue multiset \\(a_f(v)\\) on every labelled Frobenius at almost every \\(v\\), where such elements exist.",
      "from": [
        "satake",
        "identify"
      ],
      "refs": [
        "X123503N00005"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "dual",
      "kind": "claim",
      "label": "Local traces on labelled subgroups",
      "text": "For the compatible choices, unitary actions of \\(H\\) up to unitary conjugacy pair with unitary sums over \\(k\\) by the inverse transpose formula. Matching a Satake system almost everywhere gives the finite and archimedean trace identities. On any cover these local restriction conditions for a rank \\(n\\ge1\\) eigenform and a unitary action of the same rank yield an attached single constituent matching at every \\(v\\notin S\\).",
      "from": [
        "satake",
        "transport"
      ],
      "refs": [
        "X123503N00004",
        "X123764N00002"
      ],
      "parts": [
        7,
        8
      ]
    },
    {
      "id": "twist",
      "kind": "step",
      "label": "Measure the norm twist",
      "text": "For the dual comparison with \\(Z_D\\simeq\\mathbf R\\times C\\) and \\(C\\) compact, let \\(P\\) be the real coordinate. Testing the unitary characters \\(e^{itP}\\) at \\(t=1,\\sqrt2\\) forces \\(P(\\theta^{-1}(u_v^{-1}))=-\\log q_v\\) almost everywhere, since the two characters of \\(\\mathbf R\\) have trivial common kernel. A real norm twist by \\(x\\) thus multiplies the \\(m\\)th trace by \\(q_v^{-mx}\\).",
      "from": [
        "transport"
      ],
      "refs": [
        "X128876N00020"
      ],
      "parts": []
    },
    {
      "id": "recover",
      "kind": "step",
      "label": "Recover the Satake multiset",
      "text": "Add the power sums of the twisted unitary constituents. The zeroth power gives the rank, and Newton’s identities recover the eigenvalues with multiplicity. Conversely, evaluating two matching systems at a labelled Frobenius almost everywhere identifies their Satake multisets, so strong multiplicity one identifies the sums.",
      "from": [
        "twist",
        "satake"
      ],
      "refs": [
        "X128876N00021"
      ],
      "parts": []
    },
    {
      "id": "sums",
      "kind": "claim",
      "label": "Arbitrary isobaric sums",
      "text": "For each compatible comparison with the normalized real and compact splitting, arbitrary isobaric sums over \\(k\\) correspond to conjugacy classes of continuous semisimple complex representations of \\(H\\). The dimension is the total rank, one constituent means irreducibility, and unitarizability means every constituent is unitary.",
      "from": [
        "recover"
      ],
      "refs": [],
      "parts": [
        9
      ]
    },
    {
      "id": "cusps",
      "kind": "claim",
      "label": "Cusps and irreducible actions",
      "text": "For every labelling of an absolute cover in an equipped large world and every \\(n\\ge1\\), cuspidal representations of \\(\\mathrm{GL}_n(\\mathbf A_K)\\) correspond to conjugacy classes of continuous irreducible \\(H\\to\\mathrm{GL}_n(\\mathbf C)\\) by the Satake test. Unitarity corresponds to unitarizability. For every \\(n\\ge1\\) and \\(x\\in\\mathbf R\\) a cusp exists with central character of modulus \\(\\lvert\\cdot\\rvert_{\\mathbf A_K}^{nx}\\).",
      "from": [
        "identify",
        "recover"
      ],
      "refs": [
        "X128974N00003"
      ],
      "parts": [
        2
      ]
    }
  ],
  "G003": [
    {
      "id": "cusp",
      "kind": "concept",
      "label": "Adelic cusp forms",
      "text": "Let \\(F\\) be a number field and \\(n\\ge1\\). On \\(\\mathrm{GL}_n(\\mathbb A_F)\\) the cusp condition kills every proper maximal parabolic constant term. A unitary cuspidal representation has unitary central character. Over \\(F=k\\subset\\overline{\\mathbb Q}\\) a cusp eigenform has Satake data at almost every finite place.",
      "from": [],
      "refs": [
        "X128467N00015"
      ],
      "parts": []
    },
    {
      "id": "classical",
      "kind": "concept",
      "label": "Classical cusp forms",
      "text": "Consider congruence cusp forms on \\(\\mathrm{GL}_n(F_\\infty)\\) with \\(F_\\infty=\\prod_{w\\mid\\infty}F_w\\). In rank two one lifts functions from upper half-planes and hyperbolic three-spaces with one integral weight \\(k_w\\) at each real place.",
      "from": [],
      "refs": [
        "X128529N00011",
        "X128529N00021"
      ],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Compare field models",
      "text": "Choose \\(k\\subset\\overline{\\mathbb Q}\\) isomorphic to \\(F\\). Matching the unitary cuspidal representation with its model over \\(k\\) transports the tempered parameter family from the fixed-field theorem and preserves the spherical Satake multisets.",
      "from": [
        "cusp"
      ],
      "refs": [
        "X128370N00006",
        "X128636N00002"
      ],
      "parts": []
    },
    {
      "id": "finite",
      "kind": "step",
      "label": "Test finite components",
      "text": "For a spherical vector divide the block Hecke eigenvalue by \\(q_v^{i(n-i)/2}\\). The result is a sum of \\(\\binom ni\\) products of unit-modulus Satake parameters. At ramified places use the criterion equating almost square integrability of smooth coefficients modulo the centre with bounds on the unnormalized Jacquet exponents.",
      "from": [
        "cusp"
      ],
      "refs": [
        "X128611N00003",
        "X128547N00010",
        "X128611N00004"
      ],
      "parts": []
    },
    {
      "id": "dual",
      "kind": "step",
      "label": "Dualize the Galois representation",
      "text": "For \\(k\\subset\\overline{\\mathbb Q}\\) and a continuous complex representation \\(r\\) of \\(\\operatorname{Gal}(\\overline k/k)\\) choose a unitary model of its dual. At an unramified place the dual evaluated on inverse Frobenius is conjugate to the transpose of \\(r\\) on arithmetic Frobenius, so their characteristic polynomials agree.",
      "from": [],
      "refs": [
        "X128544N00011"
      ],
      "parts": []
    },
    {
      "id": "pairing",
      "kind": "step",
      "label": "Compare Petersson coefficients",
      "text": "Extend the intertwiners on finite vectors to the unitary realization. For two such extensions \\(S,S'\\) from the same irreducible archimedean representation, Schur’s lemma makes \\((S')^*S\\) scalar. The Petersson pairing therefore recovers its matrix coefficients up to one scalar.",
      "from": [
        "cusp"
      ],
      "refs": [
        "X076024N00009"
      ],
      "parts": []
    },
    {
      "id": "pieces",
      "kind": "step",
      "label": "Decompose the congruence form",
      "text": "Write a congruence cusp form as a finite sum of restrictions of unitary cuspidal vectors sharing its compact symmetries and eigenvalue equations. For a nonzero form one can retain a nonzero summand with those properties.",
      "from": [
        "cusp",
        "classical"
      ],
      "refs": [
        "X128654N00010"
      ],
      "parts": []
    },
    {
      "id": "casimir",
      "kind": "step",
      "label": "Evaluate the Casimir",
      "text": "Put \\(C_n=(n^3-n)/12\\). With the prescribed spherical invariance each infinitesimal exponent \\(z\\) is purely imaginary, so the Casimir value \\(\\sum_z z^2-C_n\\) is at most \\(-C_n\\). The real Laplacian takes minus half this value and the complex Laplacian takes the negative sum for the two conjugate embeddings.",
      "from": [
        "pieces"
      ],
      "refs": [
        "X128964N00016",
        "X128654N00014"
      ],
      "parts": []
    },
    {
      "id": "lower",
      "kind": "step",
      "label": "Lower the real weight",
      "text": "Reflect to start at \\(|k_w|\\) and lower by two while preserving \\(\\mu_w\\). For a weight \\(m\\) vector \\(u\\) with zero central derivative the squared norm of its lowering is \\((4\\mu_w+m^2-2m)\\|u\\|^2\\). Reaching weight one gives \\(\\mu_w\\ge1/4\\) by positivity and weight zero uses the spherical estimate.",
      "from": [
        "pieces",
        "casimir"
      ],
      "refs": [
        "X128753N00019",
        "X128654N00015"
      ],
      "parts": []
    },
    {
      "id": "level",
      "kind": "step",
      "label": "Descend vectors of fixed level",
      "text": "Choose finite idele representatives of fractional ideals. Evaluation on the corresponding cosets passes between level vectors and ideal-indexed families, identifying the unramified Hecke action with the family operator normalized by \\(q_v^{-1/2}\\).",
      "from": [
        "classical",
        "cusp"
      ],
      "refs": [
        "X128750N00012",
        "X128529N00028"
      ],
      "parts": []
    },
    {
      "id": "tempered",
      "kind": "claim",
      "label": "Temperedness everywhere",
      "text": "For any compatible local Langlands data, every unitary cuspidal representation and every matching parameter family are tempered at all places. Each spherical Satake parameter has modulus one. Haar measures on the local special linear groups exist even in rank zero.",
      "from": [
        "cusp",
        "transport"
      ],
      "refs": [
        "X009186N00072"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "bounds",
      "kind": "claim",
      "label": "Eigenforms and finite bounds",
      "text": "Over \\(k\\subset\\overline{\\mathbb Q}\\) the almost-everywhere Satake data of a cusp eigenform determine its unitary cuspidal representation. For any spherical cusp form even one block equation gives \\(|c_i|\\le\\binom ni q_v^{i(n-i)/2}\\). The smooth coefficient criterion applies also at ramified places.",
      "from": [
        "cusp",
        "finite"
      ],
      "refs": [
        "X128467N00015"
      ],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "artin",
      "kind": "claim",
      "label": "Artin comparison",
      "text": "Over \\(k\\subset\\overline{\\mathbb Q}\\) each unitary Artin model corresponds to a unique unitary isobaric sum. The arithmetic Frobenius polynomial of the original \\(r\\) agrees with the Satake polynomial at every spherical place.",
      "from": [
        "dual"
      ],
      "refs": [
        "X128467N00014"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "infinity",
      "kind": "claim",
      "label": "Archimedean components",
      "text": "At a real or complex place the Weil parameter determines the irreducible unitary representation. The component of a unitary cuspidal representation is unique up to unitary equivalence and satisfies all eight temperedness tests.",
      "from": [
        "cusp",
        "pairing"
      ],
      "refs": [
        "X071555N00015",
        "X071555N00017"
      ],
      "parts": [
        5,
        6
      ]
    },
    {
      "id": "rational",
      "kind": "claim",
      "label": "Classical rational cases",
      "text": "For the classical real congruence problem the Laplace bound is \\((n^3-n)/24\\). In rank two over \\(\\mathbb Q\\), scaling by \\(y^{m/2}\\) identifies holomorphic cusp forms of weight \\(m\\ge1\\) with weight \\(m\\) Maass cusp forms of eigenvalue \\(m(2-m)/4\\), compatibly with normalized Hecke operators.",
      "from": [
        "classical"
      ],
      "refs": [
        "X002813N00106",
        "X128529N00045"
      ],
      "parts": [
        7,
        11
      ]
    },
    {
      "id": "laplace",
      "kind": "claim",
      "label": "Congruence spectral bounds",
      "text": "For a nonzero congruence cusp form fixed on the right by \\(\\mathrm{SO}(n)\\) or \\(\\mathrm U(n)\\) at the place in question, any local Laplace eigenvalue is real and at least \\(C_n/2\\) or \\(2C_n\\) respectively. Here \\(C_n=(n^3-n)/12\\). With invariance everywhere, add the bounds over all places at infinity.",
      "from": [
        "casimir"
      ],
      "refs": [
        "X128654N00014"
      ],
      "parts": [
        8
      ]
    },
    {
      "id": "exceptions",
      "kind": "claim",
      "label": "Exceptional Maass eigenvalues",
      "text": "A nonzero rank-two Maass cusp form has \\(\\mu_w\\ge1\\) at a complex place. At a real place any eigenvalue below \\(1/4\\) equals \\(\\ell(2-\\ell)/4\\) for an integer \\(2\\le\\ell\\le|k_w|\\) of the same parity as \\(k_w\\).",
      "from": [
        "lower",
        "casimir"
      ],
      "refs": [
        "X128654N00015"
      ],
      "parts": [
        9
      ]
    },
    {
      "id": "families",
      "kind": "claim",
      "label": "Hecke eigenfamilies",
      "text": "At fixed level, character, weight and spectrum the families span a finite-dimensional space generated by simultaneous eigenfamilies away from the level. Every nonzero eigenfamily has a unique attached unitary cuspidal representation and a unique adelization in it. The Satake roots away from the level have modulus one.",
      "from": [
        "level",
        "transport"
      ],
      "refs": [
        "X128529N00027",
        "X128529N00030"
      ],
      "parts": [
        10
      ]
    }
  ],
  "G004": [
    {
      "id": "sums",
      "kind": "concept",
      "label": "Cuspidal sums",
      "text": "Let \\(A\\) be a finite multiset of cuspidal representations of general linear groups over the adèles of a number field \\(F\\). A term of rank \\(m\\) has central exponent \\(x\\) when its central character has modulus \\(|b|^{mx}\\) on idèles \\(b\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "pairs",
      "kind": "concept",
      "label": "Tensor parameters",
      "text": "For sums \\(A,B\\), a Rankin–Selberg product should realize the tensor product of their local parameters at every place. Write \\(\\pi[z]=\\pi\\otimes|\\det|^z\\) for a complex norm twist.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "poles",
      "kind": "concept",
      "label": "Polar parameters",
      "text": "For a sum \\(A\\) let \\(P_A\\) list \\(z\\) with the multiplicity of the character \\(|\\cdot|^{-z}\\). Clearing poles of the all-place product means multiplying by \\(\\prod_{z\\in P_A}(s-z)(s-1-z)\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "twist",
      "kind": "step",
      "label": "Translate the unitary completion",
      "text": "The analytic input already places zeros of the unitary completion on \\(\\operatorname{Re}s=1/2\\). A real twist by \\(x\\) replaces \\(s\\) by \\(s+x\\), and removing the nonvanishing conductor power preserves the translated zeros.",
      "from": [
        "sums"
      ],
      "refs": [
        "X083121N00011"
      ],
      "parts": []
    },
    {
      "id": "pair-test",
      "kind": "step",
      "label": "Count twisted dual pairs",
      "text": "For unitary inputs compare the Rankin–Selberg completion with that of the sum realizing the tensor parameters. Nonvanishing on \\(\\operatorname{Re}s=1\\) after clearing poles identifies the multiplicity at \\(it\\) with the number of pairs satisfying \\(\\pi'[it]=\\pi^\\vee\\).",
      "from": [
        "pairs",
        "poles",
        "twist"
      ],
      "refs": [
        "X083121N00013"
      ],
      "parts": []
    },
    {
      "id": "multiply",
      "kind": "step",
      "label": "Multiply the completions",
      "text": "For parts with individual real exponents, multiply the local factors on their common half-plane of convergence. The polar polynomials multiply as well, so continuation gives the product identity for the entire functions, with conductors and global epsilon factors multiplying over the parts.",
      "from": [
        "twist",
        "poles"
      ],
      "refs": [
        "X128910N00005"
      ],
      "parts": []
    },
    {
      "id": "order",
      "kind": "step",
      "label": "Isolate one exponent",
      "text": "At \\(s\\) only the terms of exponent \\(1/2-\\operatorname{Re}s\\) contribute to the zero order of the entire product. Passing back to the meromorphic product subtracts the multiplicities of \\(s\\) and \\(s-1\\) in the polar multiset.",
      "from": [
        "poles",
        "multiply"
      ],
      "refs": [
        "X128803N00024",
        "X128803N00029"
      ],
      "parts": []
    },
    {
      "id": "decay",
      "kind": "step",
      "label": "Force infinitely many zeros",
      "text": "For a nonempty part of one exponent, rapid decay on vertical strips and the growth bound of order at most one rule out finitely many zeros. Otherwise removing a polynomial would leave the exponential of a linear function, incompatible with decay in both imaginary directions.",
      "from": [
        "sums"
      ],
      "refs": [
        "X004007N00005"
      ],
      "parts": []
    },
    {
      "id": "zeta",
      "kind": "step",
      "label": "Reflect the zeta function",
      "text": "The trivial Hecke character over \\(\\mathbb Q\\) gives the zeta series. Its critical-line assertion excludes zeros to the right of \\(1/2\\) away from the pole, and reflection of the completion gives the other bound after removing the trivial zeros.",
      "from": [
        "sums"
      ],
      "refs": [
        "X026133N00003"
      ],
      "parts": []
    },
    {
      "id": "parameters",
      "kind": "claim",
      "label": "Isobaric presentations",
      "text": "Each cuspidal term has a unique central exponent. For compatible local Langlands data, the family of a sum determines its terms and admits an isobaric presentation with a given set of allowed exponents precisely when the set contains all their exponents.",
      "from": [
        "sums"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "product",
      "kind": "claim",
      "label": "Rankin–Selberg factors",
      "text": "The unique product sum has pairwise sums of exponents, and its polar multiplicities count twisted dual pairs. For every finite place and continuous nontrivial additive character the local factors of a cuspidal pair agree with the tensor parameter and its dual.",
      "from": [
        "pairs",
        "pair-test"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "lines",
      "kind": "claim",
      "label": "Zero lines and duality",
      "text": "After clearing poles, the completed functions are entire of order at most one. The possible zero lines are \\(\\operatorname{Re}s=1/2-x\\) for a standard term and \\(\\operatorname{Re}s=1/2-x-y\\) for a pair. The functional equation pairs \\(s\\) and \\(1-s\\) with the dual family and includes the factor \\(C_A^{1/2-s}\\) for the global conductor \\(C_A\\).",
      "from": [
        "multiply",
        "pair-test"
      ],
      "refs": [],
      "parts": [
        3,
        4
      ]
    },
    {
      "id": "cancellation",
      "kind": "claim",
      "label": "Zeros after cancellation",
      "text": "Every exponent line retains infinitely many zeros of the meromorphic completion. A polar contribution can cancel a zero, but all predicted poles retain full order if no two exponents differ by \\(1/2\\).",
      "from": [
        "order",
        "decay"
      ],
      "refs": [],
      "parts": [
        5
      ]
    },
    {
      "id": "adjoint",
      "kind": "claim",
      "label": "Cuspidality of a product",
      "text": "For nonempty sums \\(A,B\\) remove a single trivial character from each of \\(A\\boxtimes A^\\vee\\) and \\(B\\boxtimes B^\\vee\\). The product \\(A\\boxtimes B\\) is cuspidal exactly when both inputs are singletons and the two remaining adjoint sums have no common term.",
      "from": [
        "pairs"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "rh",
      "kind": "claim",
      "label": "Classical Riemann hypothesis",
      "text": "Every zero of \\(\\zeta(s)\\) with \\(s\\ne1\\) outside the negative even integers lies on \\(\\operatorname{Re}s=1/2\\).",
      "from": [
        "zeta"
      ],
      "refs": [],
      "parts": [
        7
      ]
    }
  ],
  "G005": [
    {
      "id": "families",
      "kind": "concept",
      "label": "Isobaric sums",
      "text": "For number fields \\(K/F\\), a sum over \\(F\\) is a multiset of cuspidal representations of groups \\(\\mathrm{GL}_{n_i}(\\mathbf A_F)\\). Its local family is the direct sum of their Weil–Deligne and archimedean Weil parameters for the chosen local correspondence.",
      "from": [],
      "refs": [
        "X009186N00072"
      ],
      "parts": []
    },
    {
      "id": "parameters",
      "kind": "concept",
      "label": "Langlands group parameters",
      "text": "In a field model inside \\(\\overline{\\mathbf Q}\\), write \\(H_F\\) and \\(H_K\\) for the subgroups of a Langlands datum above the two absolute Galois groups. Compatibility of a unitary representation with a sum is tested by the local traces.",
      "from": [],
      "refs": [
        "X009173N00021"
      ],
      "parts": []
    },
    {
      "id": "orbits",
      "kind": "concept",
      "label": "Galois orbits",
      "text": "For Galois \\(K/F\\) let \\(G=\\operatorname{Gal}(K/F)\\) act by conjugation on cusps over \\(K\\). Write \\(O_\\pi\\) for the orbit of \\(\\pi\\). Descent asks whether a prescribed sum over \\(K\\) is the base change of a sum over \\(F\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "restrict",
      "kind": "step",
      "label": "Restrict and induce characters",
      "text": "Base change \\(R\\) restricts a compatible representation from \\(H_F\\) to \\(H_K\\). For induction \\(I\\), sum the character over the fixed cosets of each group element. Comparing local traces identifies the corresponding restriction and direct sums of local inductions.",
      "from": [
        "families",
        "parameters"
      ],
      "refs": [
        "X128438N00001",
        "X011069N00016",
        "X011069N00017"
      ],
      "parts": []
    },
    {
      "id": "artin",
      "kind": "step",
      "label": "Count the invariant vectors",
      "text": "The model Artin correspondence identifies irreducible complex Galois representations with cusps of Artin type. For a continuous \\(r\\) the multiplicity of the trivial constituent is \\(b=\\dim r^{\\Gamma_F}\\), so the pole multiset consists of \\(b\\) copies of zero.",
      "from": [
        "families",
        "parameters"
      ],
      "refs": [
        "X128395N00001",
        "X128635N00010"
      ],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Transport from field models",
      "text": "Choose compatible copies of \\(F\\) and \\(K\\) inside \\(\\overline{\\mathbf Q}\\). The comparison of local parameters carries the transfer relations, the Galois families and the completed factors back to the given fields for every admissible choice of local data.",
      "from": [
        "restrict",
        "artin"
      ],
      "refs": [
        "X128727N00001",
        "X128635N00012"
      ],
      "parts": []
    },
    {
      "id": "reciprocity",
      "kind": "step",
      "label": "Compare constituent counts",
      "text": "The finite projection formula relates the tensor parameters of \\((RA,B)\\) and \\((A,IB)\\) by induction. For unitary sums, comparison of pole multiplicities after dualizing gives \\(\\langle RA,B\\rangle=\\langle A,IB\\rangle\\), counting equal constituent pairs.",
      "from": [
        "restrict"
      ],
      "refs": [
        "X084278N00009"
      ],
      "parts": []
    },
    {
      "id": "stabilizer",
      "kind": "step",
      "label": "Pass to the stabilizer",
      "text": "Let \\(M=K^{\\operatorname{Stab}_G(\\pi)}\\). Induction from \\(M\\) to \\(F\\) bijects descents of \\(m\\pi\\) to \\(M\\) with descents of \\(m\\sum_{\\pi'\\in O_\\pi}\\pi'\\) to \\(F\\), preserving length. A second fibre bijection uses tensoring by a cusp whose base change stays cuspidal.",
      "from": [
        "orbits"
      ],
      "refs": [
        "X128997N00027"
      ],
      "parts": []
    },
    {
      "id": "twist",
      "kind": "step",
      "label": "Twist an invariant cusp",
      "text": "For \\(G\\)-invariant \\(\\pi\\), choose an invariant finite character \\(\\chi\\) such that \\(\\pi\\otimes\\chi=R\\tau\\) for a cusp \\(\\tau\\). Evaluating \\(\\chi^{-1}\\) on \\(s_gs_hs_{gh}^{-1}\\) for Galois lifts \\(s_g\\) gives a cocycle for the obstruction.",
      "from": [
        "orbits",
        "parameters"
      ],
      "refs": [
        "X129020N00001",
        "X129000N00025"
      ],
      "parts": []
    },
    {
      "id": "projective",
      "kind": "step",
      "label": "Recover the projective action",
      "text": "The tensor bijection reduces \\(m\\pi\\) to \\(m\\) copies of \\(\\chi^{-1}\\). The Galois lifts act on this multiplicity space by matrices satisfying \\(P_gP_h=c(g,h)P_{gh}\\). Every class is realized by a finite invariant character, so one twist can cancel any common class.",
      "from": [
        "stabilizer",
        "twist"
      ],
      "refs": [
        "X129000N00023",
        "X129057N00001",
        "X129000N00025"
      ],
      "parts": []
    },
    {
      "id": "transfer",
      "kind": "claim",
      "label": "Transfers and local factors",
      "text": "For any \\(K/F\\), restriction preserves rank and induction multiplies it by \\([K:F]\\). Both preserve each prescribed set of isobaric exponents. On field models the Satake tests suffice almost everywhere, and the exact induction formulas include local epsilon corrections.",
      "from": [
        "transport",
        "restrict"
      ],
      "refs": [
        "X077530N00008"
      ],
      "parts": [
        1,
        3
      ]
    },
    {
      "id": "artin-result",
      "kind": "claim",
      "label": "Strong Artin correspondence",
      "text": "Continuous complex representations of \\(\\Gamma_F\\) give precisely the unitary isobaric families trivial on \\(\\mathbf C^\\times\\) at infinity. Cuspidality detects irreducibility. In positive rank the completion cleared by \\((s(s-1))^b\\) has all zeros on \\(\\Re s=1/2\\).",
      "from": [
        "transport",
        "artin"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "cuspidal",
      "kind": "claim",
      "label": "Transfer and cuspidality",
      "text": "On models the global parameters for unitary sums give the induced character and the tempered unitary lifts. A transfer of a unitary sum is cuspidal precisely when its source is a singleton occurring once after transfer back.",
      "from": [
        "restrict",
        "reciprocity"
      ],
      "refs": [],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "extension",
      "kind": "claim",
      "label": "Descent by parameter extension",
      "text": "A unitary sum descends exactly when its compatible unitary parameter extends continuously and unitarily. For arbitrary model sums the complex extension criterion uses a compact splitting. Given a matching geometric semisimple \\(\\ell\\)-adic representation, descent is equivalent to extension to \\(\\Gamma_F\\), and any such extension is geometric and semisimple.",
      "from": [
        "parameters",
        "families"
      ],
      "refs": [
        "X106350N00012",
        "X078308N00035"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "fibres",
      "kind": "claim",
      "label": "Cyclic descent and fibres",
      "text": "For cyclic \\(K/F\\), invariance suffices for descent and invariance under quotient characters characterizes induction. For Galois \\(K/F\\), each cuspidal base change is a multiple of one orbit, and descent of sums reduces to descent over the stabilizer fields.",
      "from": [
        "stabilizer",
        "reciprocity"
      ],
      "refs": [],
      "parts": [
        7,
        8
      ]
    },
    {
      "id": "obstruction",
      "kind": "claim",
      "label": "The obstruction to descent",
      "text": "For invariant \\(\\pi\\), descent of \\(m\\pi\\) is equivalent to a projective action of dimension \\(m\\) with class \\(o(\\pi)\\in H^2(G,\\mathbf C^\\times)\\). A multiplicity-free sum of invariant cusps admits a common finite invariant twist giving descent exactly when their classes agree.",
      "from": [
        "projective"
      ],
      "refs": [],
      "parts": [
        9
      ]
    }
  ],
  "G006": [
    {
      "id": "trace",
      "kind": "concept",
      "label": "Arithmetic Frobenius traces",
      "text": "Take a continuous finitely ramified representation \\(\\rho\\) of \\(G_F\\) over \\(\\overline{\\mathbb Q}_\\ell\\) for a number field \\(F\\). A trace exponent \\(\\theta\\) requires integer traces for every lift of arithmetic Frobenius \\(g_v\\) bounded in absolute value by \\(Cq_v^\\theta\\) on a set of natural density one, with \\(q_v\\) the residue cardinality. Call \\(\\rho\\) integral if such a \\(\\theta\\) exists.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "inverse",
      "kind": "concept",
      "label": "Inverse Frobenius polynomials",
      "text": "Suppose outside a finite set that \\(\\rho\\) is unramified and the characteristic polynomials of \\(\\rho(g_v^{-1})\\) have coefficients in the integers of one number field. Require all conjugate roots to have modulus \\(q_v^{w/2}\\) for a fixed nonnegative integer \\(w\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "geometric",
      "kind": "concept",
      "label": "Geometric representations",
      "text": "For a continuous finitely ramified representation over \\(\\overline{\\mathbb Q}_\\ell\\), geometricity requires the de Rham condition above \\(\\ell\\). For a fixed coefficient isomorphism to \\(\\mathbb C\\), the purity test of integral weight \\(w\\) uses inverse Frobenius eigenvalues of modulus \\(q_v^{w/2}\\) at infinitely many places, for every lift.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "weights",
      "kind": "step",
      "label": "Recover the individual weights",
      "text": "For a representation with a trace exponent, restriction of scalars gives a \\(\\mathbb Q_\\ell\\)-model with characteristic polynomials equal to a fixed positive power of the original ones. On this model the arithmetic estimates control each root at good places despite cancellation in the trace. Conversely summing root moduli bounds the trace.",
      "from": [
        "trace"
      ],
      "refs": [
        "X009214N00018",
        "X009217N00021"
      ],
      "parts": []
    },
    {
      "id": "partial",
      "kind": "step",
      "label": "Separate the highest weight",
      "text": "Multiply the partial functions of the constituents of an integral representation with highest weight \\(W\\). All lower zero lines lie at or to the left of \\(W/2\\), and only the cyclotomic character power \\(\\chi_\\ell^{\\lfloor W/2\\rfloor}\\) can contribute a pole farther right.",
      "from": [
        "weights"
      ],
      "refs": [
        "X009218N00017"
      ],
      "parts": []
    },
    {
      "id": "pure",
      "kind": "step",
      "label": "Multiply one weight",
      "text": "For a weight-\\(w\\) piece of an integral representation, the completed factors of a composition series all reflect about the same center \\((w+1)/2\\). Multiplication adds their gamma degrees and their cyclotomic multiplicities.",
      "from": [
        "trace"
      ],
      "refs": [
        "X011547N00026"
      ],
      "parts": []
    },
    {
      "id": "local",
      "kind": "step",
      "label": "Recover ramified factors",
      "text": "Induction to \\(\\mathbb Q\\) and comparison of power sums identify the factors on inertia invariants over every rational prime away from \\(\\ell\\). After normalization the missing roots have modulus at most one, so restoring the finitely many omitted factors preserves the zero restriction on \\(\\operatorname{Re}z>0\\). The functional equation reflects it across \\(1/2\\).",
      "from": [
        "inverse"
      ],
      "refs": [
        "X100569N00006",
        "X101105N00003"
      ],
      "parts": []
    },
    {
      "id": "dual",
      "kind": "step",
      "label": "Compare opposite weights",
      "text": "For pure geometric \\(\\rho\\) the dual has weight \\(-w\\) and matches the contragredient sum. Writing \\(z=s-w/2\\) gives \\(1-z=1-s-(-w)/2\\), so removing the conductor powers yields the factor \\(C^{(w+1)/2-s}\\) in the dual equation.",
      "from": [
        "geometric"
      ],
      "refs": [
        "X128443N00001"
      ],
      "parts": []
    },
    {
      "id": "companion",
      "kind": "step",
      "label": "Identify the common family",
      "text": "For geometric companions of a pure representation, equal inverse Frobenius eigenvalues almost everywhere determine the same automorphic family. The comparison with Serre factors and the dual equation then gives common local and global data.",
      "from": [
        "dual"
      ],
      "refs": [
        "X129065N00009"
      ],
      "parts": []
    },
    {
      "id": "polynomials",
      "kind": "claim",
      "label": "Frobenius and composition factors",
      "text": "Arithmetic Frobenius on inertia coinvariants has a choice-independent characteristic polynomial at every finite place. Composition series exist, and the multiplicity of each nonnegative cyclotomic power is independent of the series.",
      "from": [
        "trace"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "largest",
      "kind": "claim",
      "label": "The least trace exponent",
      "text": "For an integral representation the irreducible factors have nonnegative integer weights and Weil integer roots at good places. In positive rank the least trace exponent is half the largest weight.",
      "from": [
        "weights"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "half-plane",
      "kind": "claim",
      "label": "Partial products and prime sums",
      "text": "For least exponent \\(W/2\\) or a piece of weight \\(W\\), the partial product with an admissible omission set has a holomorphic numerator on \\(\\operatorname{Re}s>W/2\\) with zeros only on \\(\\operatorname{Re}s=(W+1)/2\\). For the whole representation at its least exponent the cyclotomic multiplicity also gives the main term of the trace prime sum.",
      "from": [
        "partial"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "completion",
      "kind": "claim",
      "label": "Unique pure completion",
      "text": "For a weight-\\(w\\) piece of an integral representation, a fixed coefficient embedding and an admissible omission set, the corrected completion after clearing poles is entire of order at most one. Its zeros lie on \\(\\operatorname{Re}s=(w+1)/2\\), and the finite correction is unique as a function on \\(\\operatorname{Re}s>w/2\\).",
      "from": [
        "pure"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "normalized",
      "kind": "claim",
      "label": "Inertia invariants and reflection",
      "text": "Under the inverse Frobenius polynomial hypothesis, the product in \\(z=s-w/2\\) away from \\(\\ell\\) uses inertia invariants even at ramified places. With a suitable factor at \\(\\ell\\), gamma factors, conductor power and pole polynomial it extends to an entire function with zeros only on \\(\\operatorname{Re}z=1/2\\).",
      "from": [
        "local"
      ],
      "refs": [],
      "parts": [
        5
      ]
    },
    {
      "id": "automorphic",
      "kind": "claim",
      "label": "Geometric purity and automorphy",
      "text": "For compatible local Langlands data, a pure geometric representation of rank \\(r\\) matches a unique isobaric parameter family of rank \\(r\\) up to isomorphism. Its inverse local \\(L\\)-factors agree with the automorphic ones, and the epsilon factors agree for additive characters of scale one. Its normalized finite \\(L\\)-function is a Selberg class series of degree \\(r[F:\\mathbb Q]\\).",
      "from": [
        "geometric"
      ],
      "refs": [],
      "parts": [
        6,
        8
      ]
    },
    {
      "id": "equation",
      "kind": "claim",
      "label": "Serre functional equation",
      "text": "After clearing poles, a geometric representation of weight \\(w\\) and its dual satisfy \\(\\Lambda_\\rho(s)=\\eta C^{(w+1)/2-s}\\Lambda_{\\rho^\\vee}(1-s)\\) with \\(|\\eta|=1\\). Their zeros lie on \\(\\operatorname{Re}s=(1+w)/2\\) and \\(\\operatorname{Re}s=(1-w)/2\\), respectively. For semisimple geometric representations the equations of the pure constituents multiply.",
      "from": [
        "dual"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "criterion",
      "kind": "claim",
      "label": "Arithmeticity by constituents",
      "text": "A continuous finitely ramified representation is arithmetic exactly when all its irreducible constituents are geometric, equivalently when it is an integral summand in the trace sense. For semisimple representations these conditions imply geometricity.",
      "from": [
        "trace",
        "geometric"
      ],
      "refs": [],
      "parts": [
        9
      ]
    },
    {
      "id": "systems",
      "kind": "claim",
      "label": "Companions across primes",
      "text": "Every pure geometric representation has semisimple geometric companions at all coefficient primes, and every geometric companion shares its Serre factors and dual equation. Integral summands also admit systems of possibly different weights, with continuous semisimple companions unique up to conjugacy for fixed coefficient identifications.",
      "from": [
        "companion",
        "trace"
      ],
      "refs": [],
      "parts": [
        10
      ]
    }
  ],
  "G007": [
    {
      "id": "classical",
      "kind": "concept",
      "label": "Classical Hecke data",
      "text": "Over \\(\\mathbb Q\\) take weight-zero Maass cusp forms on \\(\\Gamma_0(N)\\) with character \\(\\chi\\) and the Hecke operators normalized by \\(1/\\sqrt n\\). The newform comparison also includes holomorphic cusp forms of weight \\(w+1\\ge1\\) with the corresponding unitary normalization.",
      "from": [],
      "refs": [
        "X010904N00012"
      ],
      "parts": []
    },
    {
      "id": "adelic",
      "kind": "concept",
      "label": "Adelic Satake pairs",
      "text": "Over a number field \\(F\\), take a bounded continuous cusp eigenform on \\(\\mathrm{GL}_2(F)\\backslash\\mathrm{GL}_2(\\mathbb A_F)\\) with unitary central character \\(\\omega\\) and principal congruence level \\(K(\\mathfrak n)\\). At \\(v\\nmid\\mathfrak n\\) the normalized Hecke eigenvalue is \\(\\alpha_v+\\beta_v\\) and \\(\\alpha_v\\beta_v=\\omega(\\varpi_v)\\).",
      "from": [],
      "refs": [
        "X003520N00004"
      ],
      "parts": []
    },
    {
      "id": "families",
      "kind": "concept",
      "label": "Classical families over number fields",
      "text": "Index the forms by nonzero fractional ideals of \\(F\\) and prescribe integral weights \\(k_w\\) at the real places. The slash action and the relations between components describe adelization with \\(K_1(\\mathfrak n)\\) fixing the last row modulo \\(\\mathfrak n\\).",
      "from": [],
      "refs": [
        "X128529N00017",
        "X128529N00026"
      ],
      "parts": []
    },
    {
      "id": "newform",
      "kind": "step",
      "label": "Identify the normalized newform",
      "text": "For a classical eigenform of level \\(N\\), the lower-level decomposition gives a normalized newform \\(g\\) of level \\(M\\mid N\\) whose dilates span a space containing the form. Comparing the two adelizations identifies their Hecke polynomials at every \\(p\\nmid N\\).",
      "from": [
        "classical",
        "adelic"
      ],
      "refs": [
        "X084277N00012"
      ],
      "parts": []
    },
    {
      "id": "almost",
      "kind": "step",
      "label": "Match almost all primes",
      "text": "Suppose the archimedean translates are \\(C^2\\) near the identity and the central and Casimir eigenvalues are \\(0\\) and \\(-1/2\\) at each embedding. These are the exponent equations for \\(\\{0,0\\}\\). The Artin comparison supplies a finite-image \\(r\\) whose arithmetic Frobenius polynomials agree with the Satake polynomials almost everywhere.",
      "from": [
        "adelic"
      ],
      "refs": [
        "X006371N00005",
        "X106033N00003"
      ],
      "parts": []
    },
    {
      "id": "average",
      "kind": "step",
      "label": "Average the Frobenius coset",
      "text": "Fix \\(v\\nmid\\mathfrak n\\) and put \\(d=\\#\\operatorname{im}r\\). Enlarge the finite Galois extension to contain a primitive root of order \\(q_v^{2d}-1\\). For the average \\(A\\) of the matrices over the arithmetic Frobenius coset the trace identities \\(\\operatorname{tr}(A^j)=\\alpha_v^j+\\beta_v^j\\) for \\(j=1,2\\) give \\(\\det A=\\alpha_v\\beta_v\\ne0\\).",
      "from": [
        "almost"
      ],
      "refs": [
        "X102877N00009"
      ],
      "parts": []
    },
    {
      "id": "newvector",
      "kind": "step",
      "label": "Descend the newvector",
      "text": "For an irreducible \\(r\\colon G_F\\to\\mathrm{GL}_2(\\mathbb C)\\) and a weight with \\(\\det r(c_w)=(-1)^{k_w}\\), compare the conductor of the associated cuspidal representation with the Artin exponents. At exact conductor the newvector dimension formula gives one line in that weight, and linear descent preserves proportionality.",
      "from": [
        "adelic",
        "families"
      ],
      "refs": [
        "X129158N00001"
      ],
      "parts": []
    },
    {
      "id": "quarter",
      "kind": "claim",
      "label": "Even Artin representations",
      "text": "At Laplace eigenvalue \\(1/4\\) the normalized Maass source gives an even irreducible Artin representation with polynomial \\(X^2-a_pX+\\chi(p)\\) at every \\(p\\nmid N\\). Conversely, scalar complex conjugation excludes the holomorphic weight-one case. The theorem also gives cyclotomic integrality for individual Hecke eigenvalues.",
      "from": [
        "newform"
      ],
      "refs": [
        "X084276N00011"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "spectrum",
      "kind": "claim",
      "label": "Spectrum and multiplicities",
      "text": "The lift to \\(\\mathrm{GL}_2(\\mathbb R)\\) identifies the Maass eigenvalue \\(1/4+t^2\\) with exponents \\(\\{it,-it\\}\\) and intertwines Hecke operators. The theorem gives the newform decomposition, Fourier coefficient identities and the multiplicity \\(\\tau(N/M)\\) for a Maass system of conductor \\(M\\mid N\\) with compatible determinant.",
      "from": [
        "classical"
      ],
      "refs": [
        "X013116N00018"
      ],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "completion",
      "kind": "claim",
      "label": "Completions and symmetric powers",
      "text": "A normalized source of level \\(M\\) has a tempered cuspidal representation on \\(\\mathrm{GL}_2(\\mathbb A_{\\mathbb Q})\\) with conductor \\(M\\) and an entire completion whose zeros have real part \\(1/2\\). For squarefree \\(M\\) and trivial character each positive symmetric power has a single constituent and the same zero condition. Zero exponents give finite Artin data.",
      "from": [
        "classical"
      ],
      "refs": [
        "X010904N00036",
        "X010904N00007"
      ],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "everywhere",
      "kind": "claim",
      "label": "Matching at every good prime",
      "text": "Since the Frobenius coset average satisfies \\(Ar(h)=A\\) for inertia elements \\(h\\), invertibility forces trivial inertia and every Frobenius lift has matrix \\(A\\) in the finite realization. The match is irreducible and unique up to conjugacy. Conversely every continuous irreducible \\(r\\colon G_F\\to\\mathrm{GL}_2(\\mathbb C)\\) occurs with zero exponents and level supported exactly at its ramified places.",
      "from": [
        "average"
      ],
      "refs": [
        "X103283N00003",
        "X128913N00003"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "dual",
      "kind": "claim",
      "label": "Duality and central characters",
      "text": "For every admissible choice of local data the parameters of the matching cuspidal representation realize \\(r^\\vee\\), since the Hecke polynomial here uses arithmetic Frobenius on \\(r\\). The central character corresponds to \\(\\det r\\) in this convention, with \\(\\det r(c_w)=\\omega(-1_w)\\) at real places.",
      "from": [
        "adelic"
      ],
      "refs": [
        "X037768N00005",
        "X009186N00072"
      ],
      "parts": [
        7
      ]
    },
    {
      "id": "laplacian",
      "kind": "claim",
      "label": "Laplacians and family eigenforms",
      "text": "The group lift gives the Laplace bounds, including the exceptional real weights. Each simultaneous family eigenform away from the level has a unique attached unitary cuspidal representation and a unique adelization in it. Over \\(\\mathbb Q\\) the components recover the classical formulas by scaling with ideal norms.",
      "from": [
        "families"
      ],
      "refs": [],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "least",
      "kind": "claim",
      "label": "Real signs and least level",
      "text": "The matching Laplace eigenvalues are \\(1/4\\) at real places and \\(1\\) at complex places. At each compatible weight the least family level is the Artin conductor and the eigenline is unique. Equality of the level and conductor exponents even at one ramified prime determines its Hecke eigenvalue from Frobenius on inertia invariants.",
      "from": [
        "newvector"
      ],
      "refs": [],
      "parts": [
        10
      ]
    }
  ],
  "G008": [
    {
      "id": "sums",
      "kind": "concept",
      "label": "Isobaric sums",
      "text": "Over a number field \\(K\\), take a finite multiset of cuspidal representations of \\(\\mathrm{GL}_{n_i}(\\mathbf A_K)\\), allowing real norm twists. The rank is \\(\\sum_i n_i\\), and at a common spherical place \\(v\\) the Satake multisets combine by union, with multiplicities.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "datum",
      "kind": "concept",
      "label": "The field subgroup",
      "text": "For \\(K\\subset\\overline{\\mathbf Q}\\) and a Langlands datum \\(D\\) satisfying the Langlands laws, put \\(L_K=\\gamma_D^{-1}(\\operatorname{Gal}(\\overline{\\mathbf Q}/K))\\). In the split case \\(Z_D\\simeq\\mathbf R\\times G\\) with \\(G\\) compact and metrizable, and the real coordinate \\(h\\) at local degree \\(a\\) over \\(v\\) is \\(a\\log q_v\\), where \\(q_v\\) is the residue cardinality.",
      "from": [],
      "refs": [
        "X009173N00020"
      ],
      "parts": []
    },
    {
      "id": "galois",
      "kind": "concept",
      "label": "Frobenius and inertia",
      "text": "For a finite Galois extension \\(N/K\\) and a prime \\(Q\\) above \\(v\\), let \\(C_j(Q)\\) consist of the elements of \\(\\Delta=\\operatorname{Gal}(N/K)\\) inducing \\(x\\mapsto x^{q_v^j}\\) modulo \\(Q\\). Thus \\(C_0(Q)\\) is inertia and \\(C_1(Q)\\) consists of arithmetic Frobenius lifts.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "labels",
      "kind": "concept",
      "label": "Labelled covers",
      "text": "In an equipped large linear world with theta data, a labelling of a cover over \\(K\\) specifies an open subgroup \\(U\\) of the flow group of index \\([K:\\mathbf Q]\\) and an idèle class map. A labelled Frobenius at \\(v\\) is a residue-degree power of a Frobenius in the flow lying in \\(U\\) with the prescribed prime class.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "unitary",
      "kind": "step",
      "label": "Match unitary constituents",
      "text": "For every datum satisfying the laws, unitary sums of rank \\(n\\) correspond to continuous \\(U(n)\\)-representations of \\(L_K\\) up to unitary conjugacy. This identifies unitary cuspidal constituents with irreducible classes before any real twists are introduced.",
      "from": [
        "sums",
        "datum"
      ],
      "refs": [
        "X128694N00001",
        "X128617N00006"
      ],
      "parts": []
    },
    {
      "id": "untwist",
      "kind": "step",
      "label": "Remove the real twist",
      "text": "On an irreducible summand for split \\(D\\), the compact kernel of \\(h\\) preserves a positive Hermitian form. The central real line acts by scalars of modulus \\(e^{xt}\\) for some real \\(x\\). Twisting by \\(e^{-xh}\\) makes the summand unitary.",
      "from": [
        "datum"
      ],
      "refs": [
        "X059451N00008"
      ],
      "parts": []
    },
    {
      "id": "traces",
      "kind": "step",
      "label": "Recover the global sum",
      "text": "Restore the norm twists on the matched summands and add traces. Degree \\(-m\\) contributes the factor \\(q_v^{-mx}\\) for a twist of exponent \\(x\\). The power sums for all \\(m\\ge0\\) recover the Satake multisets almost everywhere, so strong multiplicity one determines the isobaric sum.",
      "from": [
        "unitary",
        "untwist"
      ],
      "refs": [
        "X128759N00012"
      ],
      "parts": []
    },
    {
      "id": "local",
      "kind": "step",
      "label": "Recover local monodromy",
      "text": "At each finite place, retain the real shifts in the blocks \\(\\tau|\\cdot|^x\\otimes\\operatorname{Sym}^j\\) on \\(W_{K_v}\\times\\mathrm{SU}(2)\\). The diagonal norm twist and the raising operator in the symmetric power recover the Frobenius semisimple Weil–Deligne parameter, including monodromy at exceptional places.",
      "from": [
        "unitary",
        "untwist"
      ],
      "refs": [
        "X128762N00004"
      ],
      "parts": []
    },
    {
      "id": "cusps",
      "kind": "claim",
      "label": "Cuspidality detects irreducibility",
      "text": "Split data exist. For every such datum the rank \\(n\\) sums correspond to conjugacy classes of continuous semisimple \\(n\\)-dimensional parameters of \\(L_K\\), with the prescribed restrictions at every place. A single constituent means irreducibility, and all constituents are unitary exactly when the parameter is unitarizable.",
      "from": [
        "traces",
        "local"
      ],
      "refs": [
        "X128588N00006"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "operations",
      "kind": "claim",
      "label": "Operations and parameter families",
      "text": "The split correspondence and its unitary counterpart carry addition, duality and weak tensor products to the corresponding representation operations. For embedded fields \\(K\\subseteq E\\), base change corresponds to restriction to \\(L_E\\) and automorphic induction to induction from \\(L_E\\). For split data and any admissible local correspondence, isobaric families over an abstract number field match semisimple classes in every embedded field model.",
      "from": [
        "sums",
        "datum"
      ],
      "refs": [
        "X128445N00005"
      ],
      "parts": [
        2
      ]
    },
    {
      "id": "adelic",
      "kind": "claim",
      "label": "Adelic components and lifts",
      "text": "Unitary cuspidal representations have well-defined local components and simultaneous newforms. Unitary sums are determined by their roots almost everywhere, and continuous unitary representations of products of unitary groups give unique lifts of cuspidal inputs. The extension laws include tensor induction and both Asai signs for quadratic extensions.",
      "from": [
        "sums"
      ],
      "refs": [
        "X006095N00050"
      ],
      "parts": [
        3,
        6
      ]
    },
    {
      "id": "compact",
      "kind": "claim",
      "label": "Comparing compact factors",
      "text": "For two split data, or two split adelic models over \\(\\mathbf Q\\), matching unitary traces on all Frobenius powers almost everywhere pairs conjugacy classes of the compact factors. The comparison identifies the connected Galois kernels and yields isomorphisms of the specified quotients, unique up to conjugation from the first kernel.",
      "from": [
        "datum"
      ],
      "refs": [
        "X129286N00001",
        "X013114N00040"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "weil",
      "kind": "claim",
      "label": "Weil and Artin parameters",
      "text": "The Weil model exists and is unique up to isomorphism preserving the Galois and Artin maps. Unitary representations of a finite Galois group or of the Weil field subgroup \\(W_K\\) give unique unitary sums by the eigenvalue and inertia tests. Irreducibility is equivalent to cuspidality.",
      "from": [
        "galois",
        "sums"
      ],
      "refs": [
        "X010914N00039"
      ],
      "parts": [
        5,
        7
      ]
    },
    {
      "id": "eigenforms",
      "kind": "claim",
      "label": "Eigenforms on absolute covers",
      "text": "Every absolute cover in the equipped setting admits labels. For every labelling and every positive rank, cusp eigenforms modulo almost everywhere Satake equality correspond to irreducible unitary representations of \\(U\\) modulo unitary conjugacy. Normalization is equivalent to triviality on the real flow.",
      "from": [
        "labels",
        "sums"
      ],
      "refs": [],
      "parts": [
        8
      ]
    },
    {
      "id": "transfer",
      "kind": "claim",
      "label": "Transfer and prime averages",
      "text": "For a finite list of cusp eigenforms and a finite Galois extension, each labelling of an absolute cover gives joint parameters \\(\\phi\\) on \\(U\\). For every such \\(\\phi\\) and continuous complex representation \\(R\\) of the product with the Galois factor, transfer has one constituent exactly when \\(R\\phi\\) is irreducible, and the incomplete Euler product has order \\(-\\dim\\operatorname{Fix}(R\\phi)\\) at \\(1\\). For normalized inputs the image of \\(\\phi\\) is compact and Frobenius images equidistribute there.",
      "from": [
        "labels",
        "galois"
      ],
      "refs": [],
      "parts": [
        9,
        10
      ]
    },
    {
      "id": "cycles",
      "kind": "claim",
      "label": "Permuted factors and Weil lifts",
      "text": "For unitary sums over \\(E_i\\), take finite \\(\\Delta\\)-sets \\(X_i\\) mapping equivariantly to embeddings \\(E_i\\hookrightarrow N\\). At spherical inputs, cycle traces determine classes over Frobenius lifts in \\((\\prod_i U(n_i)^{X_i})\\rtimes\\Delta\\), where \\(n_i\\) are the input ranks. Unitary representations of this group and its Weil form give unique lifts by the eigenvalue and inertia test, and for the Weil form a single subgroup surjecting onto \\(W_K\\) detects cuspidality by irreducibility on restriction.",
      "from": [
        "sums",
        "galois"
      ],
      "refs": [
        "X010908N00015",
        "X010914N00029"
      ],
      "parts": [
        11,
        12
      ]
    }
  ],
  "G009": [
    {
      "id": "dual",
      "kind": "concept",
      "label": "Dual groups and embeddings",
      "text": "For extensions \\(E_i/F\\) of number fields, the inputs are isobaric families on \\(\\prod_i\\mathrm{GL}_{n_i}(\\mathbf A_{E_i})\\). The absolute Galois group \\(\\Gamma_F\\) permutes the embedding indices of \\(\\widehat G=\\prod_{i,t:E_i\\hookrightarrow_F\\bar F}\\mathrm{GL}_{n_i}(\\mathbf C)\\) in the semidirect product \\(\\widehat G\\rtimes\\Gamma_F\\).",
      "from": [],
      "refs": [
        "X128465N00004",
        "X009186N00072"
      ],
      "parts": []
    },
    {
      "id": "sections",
      "kind": "concept",
      "label": "Adic sections",
      "text": "Fix a prime \\(\\ell\\) and \\(\\iota\\colon\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\). An admissible section of the adic \\(L\\)-group projects to the identity of \\(\\Gamma_F\\). Pairing means geometricity and Frobenius matching via \\(\\iota\\) almost everywhere, and attachment requires semisimple matching on each entry.",
      "from": [],
      "refs": [
        "X129016N00005"
      ],
      "parts": []
    },
    {
      "id": "weil",
      "kind": "concept",
      "label": "Global and Weil parameters",
      "text": "For a Langlands datum let \\(D_F\\) be the subgroup over \\(\\Gamma_F\\). In the Weil formulation the right factor of the \\(L\\)-group is \\(W_F\\), acting on the dual group through \\(\\Gamma_F\\). A compatible map \\(D_F\\to W_F\\) prescribes the Weil component of a global parameter.",
      "from": [],
      "refs": [
        "X128540N00028"
      ],
      "parts": []
    },
    {
      "id": "blocks",
      "kind": "step",
      "label": "Split into unitary blocks",
      "text": "Choose field models in \\(\\overline{\\mathbf Q}\\) identifying embeddings with Galois cosets. Separate real norm twists from unitary constituents. Reassembling the twisted blocks by a block diagonal embedding gives conjugate finite parameters and a common lifted multiset for all splittings.",
      "from": [
        "dual"
      ],
      "refs": [
        "X128987N00003",
        "X128585N00008",
        "X129015N00014"
      ],
      "parts": []
    },
    {
      "id": "local",
      "kind": "step",
      "label": "Recover local parameters",
      "text": "Extend the compact \\(\\mathrm{SU}(2)\\) action algebraically. Evaluation on the half-norm diagonal corrects the finite Weil action, and evaluation on the upper unipotent gives \\(e^{zN_v}\\). The comparison at infinite embeddings supplies the archimedean intertwiners.",
      "from": [
        "blocks"
      ],
      "refs": [
        "X128777N00010",
        "X128991N00009",
        "X128776N00009"
      ],
      "parts": []
    },
    {
      "id": "recognition",
      "kind": "step",
      "label": "Apply multiplicity one",
      "text": "At almost every finite place, compare a candidate with the constructed lift using the two intertwiners. Differentiating the identity for monodromy exponentials at zero identifies the monodromies. Multiplicity one then identifies the isobaric families at every place.",
      "from": [
        "local"
      ],
      "refs": [
        "X128465N00013",
        "X129050N00008"
      ],
      "parts": []
    },
    {
      "id": "satake",
      "kind": "step",
      "label": "Compose on Satake elements",
      "text": "An \\(L\\)-homomorphism \\(u\\) over \\(\\Gamma_F\\) sends a good Satake element \\(b\\) to \\(u(b)\\). Postcomposition by \\(r'\\) therefore evaluates \\(r'(u(b))\\). A factorization of its characteristic polynomial gives the multiset union of the roots and hence the corresponding sum of lifts.",
      "from": [
        "blocks"
      ],
      "refs": [
        "X129015N00016"
      ],
      "parts": []
    },
    {
      "id": "entries",
      "kind": "step",
      "label": "Evaluate on stabilizers",
      "text": "Evaluation at the distinguished embeddings gives representations of \\(\\Gamma_{E_i}\\). Entrywise reciprocity identifies attachments with algebraic inputs. For paired data an attachment to the same tuple semisimplifies every composite with a holomorphic representation.",
      "from": [
        "dual",
        "sections"
      ],
      "refs": [
        "X129109N00001",
        "X128520N00004",
        "X129016N00006"
      ],
      "parts": []
    },
    {
      "id": "compare-weil",
      "kind": "step",
      "label": "Keep the Weil component",
      "text": "In the comparison between fields and their models, use the same twisted blocks for the dual component and keep the compatible local Weil map as right component. This identifies the lift of a continuous semisimple representation holomorphic on \\(\\widehat G\\) with the model output.",
      "from": [
        "blocks",
        "weil"
      ],
      "refs": [
        "X129228N00005"
      ],
      "parts": []
    },
    {
      "id": "realise",
      "kind": "step",
      "label": "Descend the corrected twists",
      "text": "For type \\(A_0\\), correcting the twists makes their adic matrices continuous on the Weil subgroup by diagonalization near the identity. The connected kernel of \\(W_F\\to\\Gamma_F\\) then acts trivially because the adic field is totally disconnected. The corrected representation factors through the adic \\(L\\)-group.",
      "from": [
        "weil",
        "sections"
      ],
      "refs": [
        "X129261N00001"
      ],
      "parts": []
    },
    {
      "id": "density",
      "kind": "step",
      "label": "Compare on dense Frobenius images",
      "text": "Degree \\(-1\\) local Weil elements above any cofinite set of finite places have dense images in \\(\\Gamma_F\\) as the local embeddings vary. For each fixed dual element, continuity extends equality of characteristic polynomials to every Galois element. Semisimplicity gives conjugacy.",
      "from": [
        "weil",
        "sections"
      ],
      "refs": [
        "X129172N00001"
      ],
      "parts": []
    },
    {
      "id": "lifting",
      "kind": "claim",
      "label": "Holomorphic lifts and transfers",
      "text": "Every continuous representation of \\(\\widehat G\\rtimes\\Gamma_F\\) in \\(\\mathrm{GL}_m(\\mathbf C)\\) holomorphic on \\(\\widehat G\\) gives one isobaric class of rank \\(m\\) over \\(F\\). Transfers by \\(L\\)-homomorphisms between such products compose and are already determined by the finite tests almost everywhere.",
      "from": [
        "recognition",
        "satake"
      ],
      "refs": [],
      "parts": [
        1,
        2
      ]
    },
    {
      "id": "operations",
      "kind": "claim",
      "label": "Branching, induction and signs",
      "text": "Lifts respect sums, tensors and duals, with twists governed by multidegrees. For rank \\(n\\) over an extension of degree \\(d\\), ordinary and tensor induction have ranks \\(nd\\) and \\(n^d\\). The negative Asai sign is included for \\(d=2\\), with character tests for the signed squares and Asai lifts of cusps.",
      "from": [
        "satake",
        "recognition"
      ],
      "refs": [
        "X129160N00013",
        "X077530N00023"
      ],
      "parts": [
        3,
        4,
        5
      ]
    },
    {
      "id": "attachment",
      "kind": "claim",
      "label": "Adic reciprocity and weights",
      "text": "For attached inputs, coefficient transport followed by composition realizes the lift or transfer. The local formulas compare Weil actions and monodromy, and integral cocharacters recover the adic weights. Pure entry weights \\(w_i\\) give weight \\(\\sum_i d_iw_i\\) for multidegree \\((d_i)\\).",
      "from": [
        "entries"
      ],
      "refs": [],
      "parts": [
        6,
        7
      ]
    },
    {
      "id": "factors",
      "kind": "claim",
      "label": "Serre factors and completions",
      "text": "On field models corresponding pairs have equal finite inverse \\(L\\)-factors and epsilon factors. At constant exact weight \\(w\\), the completion with poles cleared has zeros on \\(\\Re s=(w+1)/2\\). For semisimple geometric input the factors multiply over the pure pieces.",
      "from": [
        "sections"
      ],
      "refs": [
        "X076790N00009"
      ],
      "parts": [
        8
      ]
    },
    {
      "id": "global",
      "kind": "claim",
      "label": "Global parameters and auxiliary groups",
      "text": "For a Langlands datum with compact splitting, the tuple has a global parameter unique up to dual conjugacy. Composition characterizes the lifts and transfers. A compatible homomorphism from \\(D_F\\) to an auxiliary group over \\(\\Gamma_F\\) gives the analogous construction for extensions of unitary representations.",
      "from": [
        "dual",
        "weil"
      ],
      "refs": [],
      "parts": [
        9
      ]
    },
    {
      "id": "weil-lifts",
      "kind": "claim",
      "label": "Weil lifts and exponents",
      "text": "Continuous semisimple representations of \\(\\widehat G\\rtimes W_F\\) holomorphic on \\(\\widehat G\\) admit unique isobaric lifts. For cuspidal pieces of exponents \\(y_j\\), the cleared completions multiply and all zeros lie on the lines \\(\\Re s=1/2-y_j\\).",
      "from": [
        "compare-weil"
      ],
      "refs": [
        "X128491N00007"
      ],
      "parts": [
        10
      ]
    },
    {
      "id": "adic-weil",
      "kind": "claim",
      "label": "Adic realization of Weil lifts",
      "text": "With attached inputs a Weil lift has an adic correspondent exactly for type \\(A_0\\), meaning integral powers of \\(z,\\bar z\\) in every infinite trace on the Weil factor. The semisimple realization of the Weil representation on the adic \\(L\\)-group is unique up to conjugacy.",
      "from": [
        "realise",
        "density"
      ],
      "refs": [],
      "parts": [
        11
      ]
    }
  ],
  "G010": [
    {
      "id": "geometric",
      "kind": "concept",
      "label": "Geometric Galois representations",
      "text": "Let \\(F\\) be a number field and fix \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). A geometric \\(\\rho:G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) is continuous, unramified almost everywhere and de Rham above \\(\\ell\\). Extensions are allowed.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "matching",
      "kind": "concept",
      "label": "Matching at good places",
      "text": "Use local Langlands data for general linear groups. A family for \\(\\mathrm{GL}_r(\\mathbb A_F)\\) matches \\(\\rho\\) when it is unramified almost everywhere and its Frobenius roots there are the \\(\\iota\\)-images of the inverse arithmetic Frobenius roots of \\(\\rho\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "weight",
      "kind": "concept",
      "label": "Purity in one weight",
      "text": "For an integer \\(w\\), purity asks that at infinitely many finite places \\(v\\) every inverse Frobenius root have absolute value \\(q_v^{w/2}\\) under \\(\\iota\\), for all primes and lifts above \\(v\\). Here \\(q_v\\) is the residue cardinality.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Transport the cuspidal sum",
      "text": "Choose a model \\(k\\simeq F\\) inside \\(\\overline{\\mathbb Q}\\) and transport \\(\\rho\\) along an identification of algebraic closures. Carry the matching algebraic sum of cusp forms back to \\(F\\). Uniqueness of the isobaric match on the model identifies the resulting family \\(\\psi\\).",
      "from": [
        "geometric",
        "matching"
      ],
      "refs": [
        "X128723N00014",
        "X128391N00001"
      ],
      "parts": []
    },
    {
      "id": "filtration",
      "kind": "step",
      "label": "Filter the local representations",
      "text": "Choose an invariant filtration of \\(\\rho\\) with irreducible quotients. Geometricity passes to each quotient, and at every finite place exactness gives a filtration of the Weil–Deligne pair \\((D,N)\\) preserved by both operators.",
      "from": [
        "geometric"
      ],
      "refs": [
        "X129162N00004"
      ],
      "parts": []
    },
    {
      "id": "compatibility",
      "kind": "step",
      "label": "Compare local parameters",
      "text": "For a geometric match, transport the finite Weil traces and the archimedean characters through a number field model. In the semisimple case Frobenius semisimplicity identifies the whole finite pair with its parameter. For pure representations, monodromy pairs the spaces of opposite weight about the center.",
      "from": [
        "geometric",
        "matching"
      ],
      "refs": [
        "X129081N00006"
      ],
      "parts": []
    },
    {
      "id": "graded",
      "kind": "step",
      "label": "Identify the graded sum",
      "text": "The characteristic polynomial of \\(\\rho(g)\\) is the product of those on the graded pieces for every \\(g\\in G_F\\). Consequently their matching sums have the required Frobenius roots almost everywhere. Uniqueness identifies the sum of their finite parameters with \\(\\psi_v\\) at every finite \\(v\\).",
      "from": [
        "filtration",
        "transport"
      ],
      "refs": [
        "X129219N00005"
      ],
      "parts": []
    },
    {
      "id": "ranks",
      "kind": "step",
      "label": "Compare monodromy ranks",
      "text": "In a basis adapted to the filtration, \\(N^j\\) is block triangular. Combining maximal nonzero minors of its diagonal blocks bounds the graded rank by the original rank. The two parameters agree after Frobenius semisimplification exactly when all these ranks coincide.",
      "from": [
        "graded",
        "compatibility"
      ],
      "refs": [
        "X129191N00013"
      ],
      "parts": []
    },
    {
      "id": "realize",
      "kind": "step",
      "label": "Realize the local choices",
      "text": "Use the Frobenius semisimplifications at finite places and keep the archimedean parameters of \\(\\psi\\). The local order relation from the filtration and agreement almost everywhere allow these choices to be realized by an automorphic constituent of parabolic induction.",
      "from": [
        "graded",
        "compatibility"
      ],
      "refs": [
        "X129184N00002"
      ],
      "parts": []
    },
    {
      "id": "factors",
      "kind": "step",
      "label": "Identify the Serre factors",
      "text": "For geometric \\(\\rho\\) pure of weight \\(w\\), compare the Euler and epsilon factors with the automorphic factors on a number field model. The pole multiplicity is zero for odd \\(w\\) and counts the composition factors \\(\\chi_\\ell^{-j}\\) when \\(w=2j\\).",
      "from": [
        "geometric",
        "weight"
      ],
      "refs": [
        "X128723N00013"
      ],
      "parts": []
    },
    {
      "id": "twist",
      "kind": "step",
      "label": "Track inverse Frobenius roots",
      "text": "In degree \\(i\\) of smooth projective cohomology, twisting by \\(\\chi_\\ell^{-t}\\) multiplies inverse Frobenius roots at good places away from \\(\\ell\\) by \\(q_v^t\\). The absolute value condition passes to subquotients because their roots occur among those of the twist.",
      "from": [
        "weight"
      ],
      "refs": [
        "X128833N00004"
      ],
      "parts": []
    },
    {
      "id": "family",
      "kind": "claim",
      "label": "The unique isobaric match",
      "text": "Every geometric \\(\\rho\\) has a unique matching isobaric family up to isomorphism. It is algebraic with half-integral central exponents, and irreducible \\(\\rho\\) is pure of integral weight.",
      "from": [
        "transport",
        "compatibility"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "finite",
      "kind": "claim",
      "label": "Monodromy and fixed vectors",
      "text": "Weil traces agree and the ranks of powers of monodromy for \\(\\psi_v\\) can only decrease from those of \\((D,N)\\). Iwahori invariants detect semistability. For semisimple or pure \\(\\rho\\), sphericality of the isobaric match detects unramifiedness away from \\(\\ell\\) and crystallinity above it.",
      "from": [
        "ranks",
        "compatibility"
      ],
      "refs": [],
      "parts": [
        2,
        5
      ]
    },
    {
      "id": "infinity",
      "kind": "claim",
      "label": "Weights and real conjugation",
      "text": "The characters \\(z^{-p_i}\\bar z^{-q_i}\\) give the Hodge–Tate multisets \\(p_i\\) and \\(q_i\\) at conjugate embeddings. At a real place the Weil generator corresponds to complex conjugation with factors \\(\\mathrm i^{-p_i-q_i}\\) in a common basis.",
      "from": [
        "compatibility"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "extensions",
      "kind": "claim",
      "label": "Automorphy for extensions",
      "text": "A unique family \\(\\phi_\\rho\\) retains monodromy after Frobenius semisimplification and has an automorphic realization. It may differ from the isobaric family \\(\\psi\\). Among representations admitting parameters, the matches are precisely the constituents of induction from cuspidal tuples with parameter sum \\(\\psi\\).",
      "from": [
        "realize",
        "ranks"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "completion",
      "kind": "claim",
      "label": "The pure \\(L\\)-function",
      "text": "In weight \\(w\\) the unique Serre factors yield the Artin conductor and a completion centered at \\(1/2\\) after shifting by \\(w/2\\). With the prescribed pole factors the completion is entire and all its zeros lie on the critical line. The Euler product over finite places gives a Selberg class series of degree \\(r[F:\\mathbb Q]\\) satisfying the Lindelöf bound.",
      "from": [
        "factors"
      ],
      "refs": [],
      "parts": [
        6,
        7,
        8
      ]
    },
    {
      "id": "cohomology",
      "kind": "claim",
      "label": "Weights of cohomological subquotients",
      "text": "For smooth projective \\(X/F\\), every subquotient of \\(\\chi_\\ell^{-t}H^i_{\\mathrm{\\acute et}}(X_{\\bar F},\\overline{\\mathbb Q}_\\ell)\\) is geometric and pure of weight \\(i+2t\\) for every integer \\(t\\) and every \\(\\iota\\).",
      "from": [
        "twist"
      ],
      "refs": [],
      "parts": [
        9
      ]
    }
  ],
  "G011": [
    {
      "id": "forms",
      "kind": "concept",
      "label": "Two forms of the \\(L\\)-group",
      "text": "For \\(H=\\prod_i\\operatorname{Res}_{E_i/F}\\mathrm{GL}_{n_i}\\) over a number field \\(F\\), the dual \\(\\widehat H\\) has a factor \\(\\mathrm{GL}_{n_i}(\\mathbb C)\\) for each \\(F\\)-embedding \\(E_i\\hookrightarrow_F\\bar F\\). The Galois and Weil forms use the permutation action of \\(G_F\\) and its pullback to \\(W_F\\).",
      "from": [],
      "refs": [
        "X009186N00072",
        "X128801N00001"
      ],
      "parts": []
    },
    {
      "id": "unitary",
      "kind": "concept",
      "label": "Unitary input parameters",
      "text": "For unitary isobaric inputs use \\(\\widehat H_u=\\prod_{i,t}U(n_i)\\) in the two semidirect products. Over a model field \\(k\\), a global parameter \\(\\phi\\) for the Galois form lifts the Galois projection of \\(L_k\\) and recovers the input parameters locally.",
      "from": [],
      "refs": [
        "X077530N00018"
      ],
      "parts": []
    },
    {
      "id": "joint",
      "kind": "concept",
      "label": "Joint unitary image",
      "text": "For a Langlands datum satisfying the global axioms, put \\(L_k\\) equal to the inverse image of \\(G_k\\) under its Galois projection. For a finite tuple of continuous \\(\\rho_j:L_k\\to U(n_j)\\), write \\(\\rho=(\\rho_j)_j\\) and \\(\\Gamma=\\overline{\\rho(L_k)}\\) and let \\(g_v\\) denote the image of a local Frobenius element of degree \\(-1\\).",
      "from": [],
      "refs": [
        "X009173N00020"
      ],
      "parts": []
    },
    {
      "id": "fiber",
      "kind": "concept",
      "label": "Cyclotomic fiber",
      "text": "Let \\(R:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) be geometric and \\(\\iota\\) a coefficient embedding into \\(\\mathbb C\\). Take the Zariski closure of \\((\\iota R,\\iota\\chi_\\ell)\\) with the cyclotomic character, then its fiber at scalar \\(1\\) inside \\(\\mathrm{GL}_n(\\mathbb C)\\).",
      "from": [],
      "refs": [
        "X003914N00010"
      ],
      "parts": []
    },
    {
      "id": "twists",
      "kind": "step",
      "label": "Separate the real twists",
      "text": "Transport the isobaric inputs to a common model and split them into unitary blocks with real twists. Repeat each exponent \\(x\\) by the block rank. Evaluating the Galois-form representation on the corresponding diagonal entries \\(e^{zx}\\) identifies the output exponential sum by its trace.",
      "from": [
        "forms"
      ],
      "refs": [
        "X129066N00003"
      ],
      "parts": []
    },
    {
      "id": "orders",
      "kind": "step",
      "label": "Count norm characters",
      "text": "For a continuous unitary \\(r\\) on the unitary Galois form, count \\(\\nu_{-it}=|\\cdot|^{-it}\\) in \\(r\\circ\\phi\\) with multiplicity \\(m(t)\\). The unitary lift has precisely that many such summands. Their polar terms at \\(it\\) and \\(1+it\\) cannot cancel against zeros on the critical line.",
      "from": [
        "unitary"
      ],
      "refs": [
        "X128929N00004"
      ],
      "parts": []
    },
    {
      "id": "summation",
      "kind": "step",
      "label": "Isolate frequency zero",
      "text": "Suppose the weighted prime sum has main terms \\(m(t)X^{1+it}/(1+it)\\) for finitely many real \\(t\\), with error \\(O(\\sqrt X\\log^2 X)\\). Partial summation with weight \\(1/q_v\\) gives \\(m(0)\\log X+O(1)\\) because each integral of \\(x^{it-1}\\) from \\(1\\) to \\(X\\) stays bounded for \\(t\\ne0\\).",
      "from": [],
      "refs": [
        "X072956N00010"
      ],
      "parts": []
    },
    {
      "id": "characters",
      "kind": "step",
      "label": "Test the joint image",
      "text": "Apply the prime estimates to characters of finite-dimensional continuous unitary representations of \\(\\Gamma\\). The zero frequency is the fixed dimension, hence the Haar integral of the character. Character approximation gives the logarithmic law, while a character pulling back to \\(\\nu_{-it}\\) with \\(t\\ne0\\) retains an oscillation proportional to \\(X^{it}\\) in the ordinary mean.",
      "from": [
        "joint",
        "summation"
      ],
      "refs": [
        "X128613N00009"
      ],
      "parts": []
    },
    {
      "id": "field",
      "kind": "step",
      "label": "Identify the component field",
      "text": "For one unitary parameter, quotient \\(\\Gamma\\) by the closed subgroup generated by the images of the conjugates of the archimedean \\(\\mathbb C^\\times\\). The Artin criterion gives finite image for every finite-dimensional unitary representation of the quotient. The quotient is finite and identifies by Galois restriction with \\(\\operatorname{Gal}(L/k)\\), with kernel \\(\\Gamma^\\circ\\) in \\(\\Gamma\\).",
      "from": [
        "joint"
      ],
      "refs": [
        "X128697N00013"
      ],
      "parts": []
    },
    {
      "id": "artin",
      "kind": "step",
      "label": "Adjoin an Artin summand",
      "text": "For a geometric match over \\(k\\) and a coefficient isomorphism, enlarge the representation by a faithful unitary representation of \\(\\operatorname{Gal}(L/k)\\) transported back to the adic coefficients. The sum stays geometric and its phase multiset records the additional finite representation together with the original phases.",
      "from": [
        "field",
        "fiber"
      ],
      "refs": [
        "X128700N00010"
      ],
      "parts": []
    },
    {
      "id": "parameters",
      "kind": "claim",
      "label": "Local and global parameters",
      "text": "Weil data and compatible local maps exist. With a Langlands datum split into log norm and compact factors, composition with the global parameter characterizes lifts, using a compatible Weil refinement in the Weil case. Given an attached adic section, the Weil lift has a semisimple geometric match exactly for type \\(A_0\\).",
      "from": [
        "forms"
      ],
      "refs": [
        "X128801N00011"
      ],
      "parts": [
        1,
        5
      ]
    },
    {
      "id": "lines",
      "kind": "claim",
      "label": "Lifts and zero lines",
      "text": "A continuous representation holomorphic on \\(\\widehat H\\), also semisimple in the Weil case, gives a unique isobaric lift up to isomorphism. After clearing the norm-character poles, the completion is entire of order at most one and every zero lies on \\(\\operatorname{Re}s=1/2-y\\) for a constituent exponent \\(y\\).",
      "from": [
        "twists"
      ],
      "refs": [],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "conductor",
      "kind": "claim",
      "label": "Unitary local factors",
      "text": "A continuous unitary representation of either form with unitary dual coordinates gives one list of local constituents independent of the choices. Their conductor is \\(|\\operatorname{disc}F|^m\\prod_v q_v^{a_v}\\), with Artin exponents \\(a_v\\). The conductor-normalized entire completion has a root number of modulus one.",
      "from": [
        "unitary"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "frequencies",
      "kind": "claim",
      "label": "Poles and prime sums",
      "text": "For the unitary Galois-form lift, the order at each of \\(it\\) and \\(1+it\\) is \\(-m(t)\\). The same multiplicity weights \\(X^{1+it}/(1+it)\\) in the prime sum of Frobenius traces, and the logarithmic mean is \\(m(0)\\).",
      "from": [
        "orders",
        "summation"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "equidistribution",
      "kind": "claim",
      "label": "Two Frobenius averages",
      "text": "Unitary isobaric families correspond to continuous unitary parameters up to conjugation. For a finite tuple the logarithmic average always gives Haar measure. Equal weights give Haar measure exactly when no character of the joint image pulls back to a nonzero imaginary norm power.",
      "from": [
        "characters"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "classification",
      "kind": "claim",
      "label": "Cuspidal image criteria",
      "text": "For a cuspidal coordinate of an untwisted tuple, finite absolute trace range is equivalent to a finite quotient by the center. Trace density, eigenvalue ratios and determinant twists test special unitary containment and invariant forms. In rank two the finite projective cases and the infinite-range lacunary case have explicit triangle laws.",
      "from": [
        "joint"
      ],
      "refs": [],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "phases",
      "kind": "claim",
      "label": "Satake phases and cohomology",
      "text": "For an algebraic isobaric family, Satake phases give a unique normalized unitary family up to isomorphism. For a geometric match, its closed parameter image and each maximal compact of the cyclotomic fiber give identical Haar distributions of characteristic polynomials. For smooth projective \\(X/F\\) one such family in each degree governs the phases for every cohomology realization.",
      "from": [
        "fiber",
        "joint"
      ],
      "refs": [],
      "parts": [
        10,
        11
      ]
    },
    {
      "id": "comparison",
      "kind": "claim",
      "label": "Class comparison and rigidity",
      "text": "For a geometric match, cyclic inverse images of the component quotient are conjugate compatibly on the identity component, giving a class correspondence preserving characters and Haar integrals. Two Langlands data for a common family or finite tuple admit the same comparison. Rigidity for a single image, or triviality of the first joint central isogeny kernel for tuples, permits one conjugation.",
      "from": [
        "artin",
        "joint"
      ],
      "refs": [
        "X128791N00005",
        "X128701N00011"
      ],
      "parts": [
        12
      ]
    }
  ],
  "G012": [
    {
      "id": "pairs",
      "kind": "concept",
      "label": "Matching Frobenius roots",
      "text": "Fix a number field \\(F\\), a prime \\(\\ell\\) and \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). A family on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) matches a representation of \\(G_F\\) when almost everywhere it is unramified and its eigenvalue multiset agrees via \\(\\iota\\) with the inverse arithmetic Frobenius multiset.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "sums",
      "kind": "concept",
      "label": "Two algebraicity conventions",
      "text": "Over a number field \\(k\\subset\\overline{\\mathbb Q}\\), let \\(A\\) be a multiset of cuspidal forms of total rank \\(n\\). Its infinitesimal exponents at every embedding must lie in \\(\\mathbb Z\\) for \\(L\\)-algebraicity and in \\(\\mathbb Z+(n-1)/2\\) for \\(C\\)-algebraicity.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "local",
      "kind": "concept",
      "label": "Geometric representations",
      "text": "A geometric \\(\\rho:G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) is continuous, unramified almost everywhere and de Rham above \\(\\ell\\). The local objects to compare are the Weil action \\(D\\) and monodromy \\(N\\) at finite places and the Hodge–Tate weights at embeddings.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "direct",
      "kind": "step",
      "label": "Assemble the cuspidal matches",
      "text": "Cuspidal reciprocity supplies an irreducible geometric representation for each member of an \\(L\\)-algebraic sum. Taking their direct sum multiplies the characteristic polynomials. Their roots therefore combine with multiplicity into \\(\\operatorname{Sat}_v(A)\\) almost everywhere.",
      "from": [
        "sums",
        "pairs"
      ],
      "refs": [
        "X128370N00004",
        "X105359N00011"
      ],
      "parts": []
    },
    {
      "id": "unique",
      "kind": "step",
      "label": "Recover both sides",
      "text": "For two continuous semisimple matches of one family, equality of Frobenius traces extends by density and continuity to all of \\(G_F\\). Brauer–Nesbitt gives conjugacy. In the opposite direction strong multiplicity one recovers the cuspidal multiset from the Satake data.",
      "from": [
        "pairs"
      ],
      "refs": [
        "X070243N00012",
        "X105359N00010"
      ],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Pass to arbitrary fields",
      "text": "Choose \\(k\\simeq F\\) and lift this isomorphism to the algebraic closures. Transport preserves geometricity, algebraicity and matching, so the two directions of reciprocity and their uniqueness statements pass from sums over \\(k\\) to isobaric families over \\(F\\).",
      "from": [
        "direct",
        "unique"
      ],
      "refs": [
        "X128634N00007"
      ],
      "parts": []
    },
    {
      "id": "exact",
      "kind": "step",
      "label": "Compare full Weil–Deligne pairs",
      "text": "Above \\(\\ell\\) the Fontaine construction respects the decomposition into summands. For two geometric semisimple matches of one sum, exact local comparison gives the same parameter at every finite place. Frobenius semisimplicity then identifies the two complex pairs including monodromy.",
      "from": [
        "direct",
        "local"
      ],
      "refs": [
        "X100065N00015",
        "X105627N00006"
      ],
      "parts": []
    },
    {
      "id": "monodromy",
      "kind": "step",
      "label": "Measure the effect of extensions",
      "text": "Passing from a filtered pair to its graded pieces can lower the rank of \\(N^j\\). The local parameter order compares these ranks via the dimensions of successive truncations of the blocks. Equality for every \\(j\\) characterizes agreement after Frobenius semisimplification.",
      "from": [
        "local",
        "pairs"
      ],
      "refs": [
        "X129191N00013"
      ],
      "parts": []
    },
    {
      "id": "vectors",
      "kind": "step",
      "label": "Test for semistability",
      "text": "For a positive-rank irreducible geometric match with a cusp form, the local correspondence relates Iwahori invariants to unipotent inertia away from \\(\\ell\\) and to the spanning condition on semistable periods above \\(\\ell\\).",
      "from": [
        "local",
        "pairs"
      ],
      "refs": [
        "X101595N00001"
      ],
      "parts": []
    },
    {
      "id": "traces",
      "kind": "step",
      "label": "Combine the coefficient embeddings",
      "text": "Reciprocity supplies realizations of an \\(L\\)-algebraic sum, and a Tate twist clears the allowed denominators in one weight. For the converse in mixed weights take realizations over every embedding of the coefficient field into \\(\\overline{\\mathbb Q}_\\ell\\). Dualizing, twisting and adding makes the Frobenius trace a rational integer almost everywhere, allowing the arithmetic criterion to recover geometricity.",
      "from": [
        "sums",
        "direct"
      ],
      "refs": [
        "X129320N00001",
        "X128788N00006"
      ],
      "parts": []
    },
    {
      "id": "equidistribution",
      "kind": "step",
      "label": "Use the compact image",
      "text": "For a unitary sum, equidistribution extends a closed countable constraint on almost all Satake traces to the whole compact image. The trace is then constant on connected archimedean subgroups, forcing the infinitesimal exponents to vanish.",
      "from": [
        "sums"
      ],
      "refs": [
        "X128598N00006"
      ],
      "parts": []
    },
    {
      "id": "reciprocity",
      "kind": "claim",
      "label": "Isobaric reciprocity",
      "text": "Algebraic isobaric families correspond to geometric semisimple representations, with cuspidality equivalent to irreducibility. Over each number field model the constituent comparisons recover characteristic polynomials, Hodge–Tate multisets and the real conjugation traces.",
      "from": [
        "transport"
      ],
      "refs": [],
      "parts": [
        1,
        2
      ]
    },
    {
      "id": "places",
      "kind": "claim",
      "label": "Local realizations and weights",
      "text": "For a continuous \\(\\rho\\), de Rhamness is equivalent to the existence of Weil–Deligne pairs at every finite place. For a geometric match, the archimedean characters \\(z^{-p_i}\\bar z^{-q_i}\\) give the Hodge–Tate weights at conjugate embeddings and determine the comparison with complex conjugation.",
      "from": [
        "local",
        "pairs"
      ],
      "refs": [],
      "parts": [
        3,
        5
      ]
    },
    {
      "id": "independence",
      "kind": "claim",
      "label": "Independence of the prime",
      "text": "For a fixed isobaric family or sum, all geometric semisimple matches yield isomorphic complex Weil–Deligne pairs at each finite place, for arbitrary primes and comparison isomorphisms. Pure geometric matches also satisfy weight–monodromy.",
      "from": [
        "exact",
        "transport"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "extensions",
      "kind": "claim",
      "label": "Monodromy of extensions",
      "text": "In a geometric match the isobaric monodromy ranks are bounded by those of the local Galois pairs. The latter give an automorphic family after Frobenius semisimplification, with unchanged infinite parameters. At a place the two parameters agree precisely when the ranks of all powers of monodromy coincide.",
      "from": [
        "monodromy"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "fixed",
      "kind": "claim",
      "label": "Iwahori and spherical vectors",
      "text": "For any geometric match, Iwahori invariants detect semistability. For the realization retaining monodromy, maximal compact invariants detect unramifiedness away from \\(\\ell\\) and crystallinity above it.",
      "from": [
        "vectors"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "rationality",
      "kind": "claim",
      "label": "Conjugates and rationality fields",
      "text": "For a geometric match the finite Weil traces generate a totally real or CM number field. For nonempty \\(C\\)-algebraic \\(A\\), the Hecke field of \\(A[(1-n)/2]\\) is the rationality field of the finite part of \\(A\\). The normalized local and archimedean parameters of a positive-rank \\(C\\)-algebraic cusp form have a common weight.",
      "from": [
        "sums",
        "pairs"
      ],
      "refs": [],
      "parts": [
        8,
        9,
        10,
        11
      ]
    },
    {
      "id": "criteria",
      "kind": "claim",
      "label": "Arithmetic tests for algebraicity",
      "text": "In one weight, the Weil root conditions and one continuous semisimple match of finite ramification characterize \\(L\\)-algebraicity with that weight. The mixed-weight criterion for \\(L\\)-algebraicity requires the trace bounds and such a match for each coefficient embedding. For unitary sums, Artin type is equivalent to the traces lying almost everywhere in a closed countable subset of \\(\\mathbb C\\).",
      "from": [
        "traces",
        "equidistribution"
      ],
      "refs": [],
      "parts": [
        12
      ]
    }
  ],
  "G013": [
    {
      "id": "galois",
      "kind": "concept",
      "label": "Semisimple Galois representations",
      "text": "For a number field \\(F\\) and a prime \\(\\ell\\), take a continuous semisimple \\(\\rho:G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) and put \\(C_\\rho(s)=\\det(TI-\\rho(s))\\). Geometricity means finite ramification and the de Rham property at every place above \\(\\ell\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "arithmetic",
      "kind": "concept",
      "label": "Integral Frobenius data",
      "text": "Write \\(g_v\\) for arithmetic Frobenius at a place of norm \\(q_v\\). Arithmeticity of weight \\(u\\in\\mathbb Z_{\\ge0}\\) requires unramifiedness almost everywhere and \\(C_\\rho(g_v^{-1})=j(P_v)\\) with \\(P_v\\in\\mathcal O_E[T]\\) for one number field \\(E\\) and embedding \\(j:E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\). At these places all roots under every complex embedding have modulus \\(q_v^{u/2}\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "isobaric",
      "kind": "concept",
      "label": "Isobaric matching",
      "text": "Over \\(k\\subset\\overline{\\mathbb Q}\\) compare inverse Frobenius roots via \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\) with the union of Hecke multisets of cuspidal forms on \\(\\mathrm{GL}_{n_\\pi}(\\mathbb A_k)\\) almost everywhere. For an \\(L\\)-algebraic sum each summand has integral infinitesimal exponents at every embedding.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "global",
      "kind": "step",
      "label": "Compare displaced pairings",
      "text": "For the integral forms obtained after induction to \\(G_{\\mathbb Q}\\), suppose the left action on the matrix lattice fails local admissibility. Local identities give divisibility estimates at levels \\(mk\\) with displacement \\(\\lfloor\\epsilon mk\\rfloor\\) for \\(m,\\epsilon>0\\). After accounting for the Frobenius weight, comparison of the two pairings would bound \\(\\epsilon m(\\log\\ell)k\\) by \\(o(k)\\), a contradiction.",
      "from": [],
      "refs": [
        "X046177N00003",
        "X092079N00030"
      ],
      "parts": []
    },
    {
      "id": "periods",
      "kind": "step",
      "label": "Descend invariant vectors",
      "text": "Admissibility supplies period matrices for the integral forms. Evaluation at the identity on the induced representation carries admissible vectors back to \\(G_F\\), and semisimplicity gives spanning by invariant tensors.",
      "from": [
        "arithmetic",
        "galois",
        "global"
      ],
      "refs": [
        "X092686N00002",
        "X092686N00003"
      ],
      "parts": []
    },
    {
      "id": "derham",
      "kind": "claim",
      "label": "De Rham periods",
      "text": "If \\(\\rho\\) is arithmetic of one nonnegative integral weight, it is de Rham at every place over \\(\\ell\\). This includes places omitted from the Frobenius test.",
      "from": [
        "periods"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "reciprocity",
      "kind": "step",
      "label": "Compare isobaric constituents",
      "text": "Isobaric reciprocity gives exact local comparisons for geometric representations over \\(k\\). Conversely a matching \\(L\\)-algebraic sum gives a geometric representation, and uniqueness identifies it with the given semisimple one. A geometric companion with equal Frobenius polynomials transfers its match by equality of root multisets.",
      "from": [
        "galois",
        "isobaric"
      ],
      "refs": [
        "X128514N00015"
      ],
      "parts": []
    },
    {
      "id": "twists",
      "kind": "step",
      "label": "Clear Satake denominators",
      "text": "For a pure geometric representation one common twist by \\(\\chi_\\ell^{-m}\\) multiplies inverse Frobenius roots by \\(q_v^m\\) and clears the denominators. Conversely an arithmetic twist gives de Rham periods, and twisting back preserves geometricity. For a general geometric representation the proof applies this argument separately to the irreducible constituents.",
      "from": [
        "periods",
        "reciprocity"
      ],
      "refs": [
        "X128514N00015"
      ],
      "parts": []
    },
    {
      "id": "trace",
      "kind": "step",
      "label": "Dualize Frobenius matching",
      "text": "The identity \\(C_{\\rho^\\vee}(g^{-1})=C_\\rho(g)\\) converts a direct Frobenius match with shifted cuspidals to an inverse match for the dual. Reciprocity for the shifted sums and uniqueness of the matching semisimple representation transfer the trace witnesses.",
      "from": [
        "galois",
        "isobaric"
      ],
      "refs": [
        "X128413N00010"
      ],
      "parts": []
    },
    {
      "id": "six",
      "kind": "claim",
      "label": "Six geometricity criteria",
      "text": "Over a number field \\(k\\subset\\overline{\\mathbb Q}\\), geometricity is equivalent to each of five conditions. These are an \\(L\\)-algebraic match, exact comparison at all places, membership in a compatible system for every coefficient prime, existence of a geometric companion, and factorization into irreducibles with separate arithmetic twists. The companion prime may equal \\(\\ell\\).",
      "from": [
        "twists",
        "reciprocity"
      ],
      "refs": [],
      "parts": [
        3,
        4,
        5
      ]
    },
    {
      "id": "witness",
      "kind": "claim",
      "label": "Direct Frobenius criterion",
      "text": "Over \\(k\\), geometricity is equivalent to the direct polynomial and trace conditions. They require direct polynomials almost everywhere for \\(\\rho\\) and a continuous \\(\\mathbb Q_\\ell\\)-representation \\(V\\) with \\(\\operatorname{tr}V=\\operatorname{tr}\\rho+\\operatorname{tr}U\\) and \\(q_v^m\\operatorname{tr}V(g_v)\\in\\mathbb Z\\) of absolute value at most \\(q_v^b\\) almost everywhere for fixed integers \\(m,b\\ge0\\). The auxiliary \\(\\overline{\\mathbb Q}_\\ell\\)-representation \\(U\\) need not be continuous.",
      "from": [
        "trace"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Transport across field models",
      "text": "Extend an isomorphism \\(k\\simeq F\\) to the algebraic closures. Conjugation transports inertia and Frobenius lifts, preserves norms and cyclotomic twists, and carries the trace and compatible system criteria between the two descriptions.",
      "from": [
        "twists",
        "trace"
      ],
      "refs": [
        "X128976N00008"
      ],
      "parts": []
    },
    {
      "id": "pure",
      "kind": "claim",
      "label": "Purity after one twist",
      "text": "With compatible local Langlands data, geometricity and purity at \\(\\iota\\) of integral weight \\(w\\) are equivalent to arithmeticity of \\(\\chi_\\ell^{-m}\\rho\\) of weight \\(w+2m\\ge0\\) for some integer \\(m\\ge0\\). Purity tests squared root moduli \\(q_v^w\\) at infinitely many places.",
      "from": [
        "transport"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "eight",
      "kind": "claim",
      "label": "Eight criteria over \\(F\\)",
      "text": "With compatible local Artin maps, epsilon factors and local Langlands correspondences for general linear groups, eight tests for geometricity agree over \\(F\\). Exact comparison on one model is equivalent to the existence of one parameter family giving compatible comparisons on every model.",
      "from": [
        "transport"
      ],
      "refs": [],
      "parts": [
        7
      ]
    }
  ],
  "G014": [
    {
      "id": "pair",
      "kind": "concept",
      "label": "Paired weight spaces",
      "text": "For a Frobenius matrix \\(B\\) over \\(\\overline{\\mathbb Q}_\\ell\\), let \\(V_a\\) collect generalized eigenspaces of modulus \\(q^{a/2}\\) under every complex embedding. Purity of weight \\(w\\) requires these spaces to span and \\(N^j:V_{w+j}\\to V_{w-j}\\) to be bijective for every \\(j\\ge0\\). Integral purity uses only algebraic integer eigenvalues with this modulus at every conjugate.",
      "from": [],
      "refs": [
        "X003815N00002"
      ],
      "parts": []
    },
    {
      "id": "split",
      "kind": "step",
      "label": "Split off proper cohomology",
      "text": "For smooth proper \\(X/K\\) in characteristic zero, one smooth projective \\(Y/K\\) of the same dimension gives Galois-equivariant maps \\(H^i(X_{\\overline K})\\to H^i(Y_{\\overline K})\\to H^i(X_{\\overline K})\\) with composite the identity, for all \\(i,\\ell\\). Thus every realization of \\(X\\) is a summand of a projective realization. Apply projective weight–monodromy to this ambient realization before restricting the weight isomorphisms to the summand.",
      "from": [],
      "refs": [
        "X128696N00002",
        "X062918N00002"
      ],
      "parts": []
    },
    {
      "id": "log",
      "kind": "step",
      "label": "Recover monodromy from inertia",
      "text": "For \\(\\ell\\ne p\\) the Galois-equivariant projector commutes with Frobenius and with the inertia operator \\(\\exp N\\). Taking its finite logarithm gives commutation with \\(N\\), so both \\(N^j\\) and the inverse on the paired spaces restrict to the summand.",
      "from": [
        "pair",
        "split"
      ],
      "refs": [
        "X063441N00001"
      ],
      "parts": []
    },
    {
      "id": "periods",
      "kind": "step",
      "label": "Split the period spaces",
      "text": "For \\(\\ell=p\\) the retraction passes to semistable periods. The splitting respects Frobenius and monodromy, so semistability on a given open subgroup and purity for every attached pair pass to the summand.",
      "from": [
        "pair",
        "split"
      ],
      "refs": [
        "X104495N00007"
      ],
      "parts": []
    },
    {
      "id": "padic",
      "kind": "claim",
      "label": "Cohomology over \\(p\\)-adic fields",
      "text": "For smooth proper \\(X/K\\) with \\(K/\\mathbb Q_p\\) finite, realizations exist in every degree \\(i\\) and have weight \\(i\\) for all positive geometric Frobenius degrees. For \\(\\ell=p\\) they are de Rham and potentially semistable, with purity on their Weil–Deligne pairs.",
      "from": [
        "log",
        "periods"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "global",
      "kind": "concept",
      "label": "Geometric representations",
      "text": "Over a number field \\(F\\), a geometric \\(\\rho:G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) is continuous, finitely ramified and de Rham above \\(\\ell\\). Global purity for \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\) asks for modulus \\(q_v^{w/2}\\) at infinitely many \\(v\\) for every eigenvalue of \\(\\rho(g^{-1})\\) and every arithmetic Frobenius lift \\(g\\) at every prime over \\(v\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Compare local realizations",
      "text": "Pass through a model of \\(F\\) inside \\(\\overline{\\mathbb Q}\\). Away from \\(\\ell\\), the relation \\(NB=q_vBN\\) makes \\(B\\exp(cN)\\) conjugate to \\(B\\) by \\(\\exp(cN/(q_v-1))\\), fixing \\(N\\). Above \\(\\ell\\), period comparison gives simultaneous conjugacy along embeddings, so the weight spaces and monodromy isomorphisms transport.",
      "from": [
        "pair"
      ],
      "refs": [
        "X128637N00001",
        "X129187N00004"
      ],
      "parts": []
    },
    {
      "id": "number",
      "kind": "claim",
      "label": "Cohomology over number fields",
      "text": "For smooth proper \\(X/F\\) over a number field, realizations of \\(H^i\\) exist and are geometric and locally pure of weight \\(i\\) at every finite place. Over the fixed closure the period assertion at each embedding above \\(\\ell\\) holds in every positive geometric Frobenius degree.",
      "from": [
        "split",
        "periods",
        "transport"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "local",
      "kind": "claim",
      "label": "Purity and semisimplicity",
      "text": "For geometric \\(\\rho\\), purity of weight \\(w\\) at one comparison implies local purity of weight \\(w\\) at every finite place. Independently, if \\(\\rho\\) is geometric and semisimple, each local Frobenius matrix is semisimple.",
      "from": [
        "global",
        "transport"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "derham",
      "kind": "step",
      "label": "Recover the de Rham condition",
      "text": "Suppose \\(\\rho\\) is continuous and arithmetic of weight \\(u\\ge0\\), with common integral Frobenius polynomials over a number field outside finitely many places and root modulus \\(q_v^{u/2}\\) at every complex embedding. In the semisimple case the arithmetic de Rham theorem supplies the de Rham hypothesis, so both alternatives give geometricity.",
      "from": [
        "global"
      ],
      "refs": [
        "X128343N00011"
      ],
      "parts": []
    },
    {
      "id": "companion",
      "kind": "step",
      "label": "Change the coefficient prime",
      "text": "Arithmeticity gives global purity, so the pure Weil–Deligne comparison gives local purity. It remains to prove integrality. At a fixed \\(v\\), choose a coefficient prime \\(\\ell_1\\) away from \\(v\\). A geometric companion matching the same isobaric sum inherits the arithmetic polynomials after coefficient comparison. Its Frobenius roots at \\(v\\) are integral by weight–monodromy away from \\(\\ell_1\\), and equality of parameter power sums identifies the two root multisets over \\(\\mathbb C\\).",
      "from": [
        "derham"
      ],
      "refs": [
        "X128473N00009",
        "X092709N00001",
        "X128473N00011"
      ],
      "parts": []
    },
    {
      "id": "integral",
      "kind": "claim",
      "label": "Integral purity everywhere",
      "text": "A continuous arithmetic representation of weight \\(u\\) which is de Rham above \\(\\ell\\) or semisimple has integral purity of weight \\(u\\) at every finite place, including the exceptional ones. This also holds at every prolongation in the fixed closure.",
      "from": [
        "companion",
        "transport"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "twist",
      "kind": "step",
      "label": "Find a pure twist",
      "text": "Let \\(\\rho\\) be geometric of positive rank and either irreducible or have equal inverse Frobenius moduli under one embedding for all lifts at infinitely many places. A single twist \\(\\chi_\\ell^{-t}\\rho\\) is locally pure of some weight \\(u\\) everywhere. Where inertia is trivial away from \\(\\ell\\), \\(N=0\\) leaves only the central weight, giving global weight \\(w=u-2t\\) for \\(\\rho\\) at every comparison.",
      "from": [
        "global",
        "pair"
      ],
      "refs": [
        "X128343N00014"
      ],
      "parts": []
    },
    {
      "id": "match",
      "kind": "step",
      "label": "Compare constituent weights",
      "text": "Pure automorphy gives an exactly compatible isobaric sum with constant constituent weight \\(w\\). Positive rank supplies a constituent whose weight must also equal any other proposed global weight at the same comparison, even for disjoint infinite sets of places.",
      "from": [
        "twist"
      ],
      "refs": [
        "X128422N00001",
        "X128514N00007"
      ],
      "parts": []
    },
    {
      "id": "clear",
      "kind": "step",
      "label": "Clear the Satake denominators",
      "text": "Each constituent \\(\\pi\\) has an exponent \\(t_\\pi\\ge0\\) clearing its Satake denominators almost everywhere. Taking \\(m=|w|+\\sum_\\pi t_\\pi\\) makes \\(\\chi_\\ell^{-m}\\rho\\) arithmetic of weight \\(w+2m\\). Integral purity of this twist then controls the roots at exceptional places as well.",
      "from": [
        "match",
        "companion"
      ],
      "refs": [
        "X128514N00010",
        "X128473N00011"
      ],
      "parts": []
    },
    {
      "id": "weight",
      "kind": "claim",
      "label": "Unique weight and twist",
      "text": "For positive-rank geometric \\(\\rho\\) under irreducibility or the equal-modulus condition, a unique global weight \\(w\\) works for every comparison. One \\(m\\ge0\\) gives an arithmetic twist of weight \\(w+2m\\) and makes every local \\(q_v^m\\alpha\\) integral for each Frobenius eigenvalue \\(\\alpha\\).",
      "from": [
        "clear",
        "transport"
      ],
      "refs": [],
      "parts": [
        5
      ]
    },
    {
      "id": "automorphic",
      "kind": "claim",
      "label": "Exact automorphic realization",
      "text": "Over the fixed closure, let \\(\\rho\\) be geometric of positive rank and either irreducible or satisfying the equal-modulus condition. For each comparison there is a unique matching \\(L\\)-algebraic sum. Its constituents have irreducible realizations, are unitary and tempered after the weight twist, and recover all characteristic polynomials with multiplicities.",
      "from": [
        "match"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "serre",
      "kind": "claim",
      "label": "Serre factors and completion",
      "text": "For positive-rank geometric \\(\\rho\\) under irreducibility or the equal-modulus condition, the fixed closure comparison gives unique Serre factors. With the polar factors included, the completion is entire, satisfies the functional equation about \\((w+1)/2\\) and has every zero on \\(\\operatorname{Re}s=(w+1)/2\\).",
      "from": [
        "match"
      ],
      "refs": [],
      "parts": [
        7
      ]
    }
  ],
  "G015": [
    {
      "id": "weights",
      "kind": "concept",
      "label": "Zero Hodge–Tate weights",
      "text": "For a number field \\(F\\), let \\(\\rho:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) be continuous. At \\(e:\\overline F\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\), the assertion \\(\\operatorname{HT}_e(\\rho)=0^{[n]}\\) means that a basis of \\(\\mathbb C_\\ell^n\\) is fixed near the identity by the semilinear action \\(x\\mapsto\\rho(s)h(x)\\) with \\(he=es\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "sen",
      "kind": "step",
      "label": "Apply Sen after restricting scalars",
      "text": "Restrict scalars from a finite coefficient field to \\(\\mathbb Q_\\ell\\) and combine the weight-zero bases of the conjugate blocks on one open subgroup. Sen’s theorem makes inertia trivial on a further open subgroup. Conversely, finite inertia becomes trivial over a finite extension, where the unramified representation is crystalline of weight zero, and de Rhamness descends.",
      "from": [
        "weights"
      ],
      "refs": [
        "X128537N00009",
        "X128792N00010"
      ],
      "parts": []
    },
    {
      "id": "local",
      "kind": "claim",
      "label": "Four tests above \\(\\ell\\)",
      "text": "For continuous \\(\\rho\\), finite inertia images above \\(\\ell\\), zero signed weights for every \\(e\\), and zero local weights at every embedding of every local realization are equivalent. They are also equivalent to de Rhamness with the identity component concentrated in graded degree zero of dimension \\(n\\). Ramification elsewhere is unrestricted.",
      "from": [
        "sen"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "kernel",
      "kind": "step",
      "label": "Force an open kernel",
      "text": "With finite ramification and finite inertia images above \\(\\ell\\), conductor bounds and Frobenius density give finitely many traces for auxiliary representations. Near the identity trace constancy forces unipotence. Successive translation differences of matrix coefficients reduce to vanishing of continuous additive characters on the relevant open quotient, giving an open kernel even for extensions.",
      "from": [
        "sen"
      ],
      "refs": [
        "X069567N00002"
      ],
      "parts": []
    },
    {
      "id": "finite",
      "kind": "claim",
      "label": "Finite Galois image",
      "text": "A continuous \\(\\rho\\) has finite image exactly when it is finitely ramified and all its Hodge–Tate weights at every embedding are zero. Finite ramification and finite inertia images above \\(\\ell\\) therefore suffice, and semisimplicity follows.",
      "from": [
        "sen",
        "kernel"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "normalization",
      "kind": "concept",
      "label": "Local parameter conventions",
      "text": "At a finite place \\(v\\) of a number field \\(F\\subset\\overline{\\mathbb Q}\\) compare smooth representations of \\(\\mathrm{GL}_m(F_v)\\) with Weil–Deligne parameters. The normalization involves the local Artin map, Weil reciprocity, an additive character and an additive Haar measure.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "localdata",
      "kind": "claim",
      "label": "Reciprocity and local constants",
      "text": "The chosen Artin map sends uniformizers to arithmetic Frobenius, while Weil reciprocity uses the inverse class. The chosen constants satisfy Deligne’s laws, and the local Langlands bijections respect twists, duals, generic pair factors and the ordered segment description.",
      "from": [
        "normalization"
      ],
      "refs": [],
      "parts": [
        3,
        4
      ]
    },
    {
      "id": "artin",
      "kind": "concept",
      "label": "Artin actions and sums",
      "text": "For \\(F\\subset\\overline{\\mathbb Q}\\) an Artin action is a unitary complex representation of \\(G_F\\) through a finite Galois quotient. A unitary isobaric sum of Artin type consists of unitary cuspidal terms with every infinitesimal exponent zero, allowing the empty sum in rank zero.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "projection",
      "kind": "step",
      "label": "Pull back the Artin action",
      "text": "Pullback along the Galois projection of the global parameter group gives a parameter for the sum associated with an Artin action. Conversely, the cuspidal Artin type criterion makes the constituents factor through finite Galois quotients. Their direct sum recovers the action and the matching local factors.",
      "from": [
        "artin"
      ],
      "refs": [
        "X101605N00023"
      ],
      "parts": []
    },
    {
      "id": "exponent",
      "kind": "step",
      "label": "Bound all local orders",
      "text": "Take the exponent \\(M\\) of the finite image of the corresponding Artin action \\(r\\). At unramified places the spectrum of \\(r(g^{-1})\\) for arithmetic Frobenius \\(g\\) gives the Satake multiset. Even at ramified places Frobenius on inertia invariants has eigenvalues of order dividing \\(M\\).",
      "from": [
        "projection"
      ],
      "refs": [
        "X101605N00025"
      ],
      "parts": []
    },
    {
      "id": "complex",
      "kind": "claim",
      "label": "Artin correspondence and Euler factors",
      "text": "Over the fixed closure Artin actions up to isomorphism correspond bijectively to unitary sums of Artin type, with irreducibility equivalent to cuspidality. All terms are spherical precisely at places with trivial inertia action. One exponent works for every Satake value and every inverse Euler factor, including at ramified places.",
      "from": [
        "projection",
        "exponent"
      ],
      "refs": [],
      "parts": [
        5,
        6
      ]
    },
    {
      "id": "poles",
      "kind": "step",
      "label": "Count the trivial constituents",
      "text": "For an Artin action \\(r\\) on \\(\\mathbb C^n\\), the multiplicity of the trivial constituent is \\(b=\\dim(\\mathbb C^n)^{G_F}\\). The automorphic completion with poles therefore contributes \\((s(s-1))^b\\). Local comparisons identify the gamma shifts and conductor exponents.",
      "from": [
        "projection"
      ],
      "refs": [
        "X101605N00024"
      ],
      "parts": []
    },
    {
      "id": "analytic",
      "kind": "claim",
      "label": "Completed Artin function",
      "text": "For every Artin action the completed function with the polar factors included is entire, satisfies \\(\\Lambda(s)=\\eta\\overline{\\Lambda(1-\\bar s)}\\) and has every zero on \\(\\operatorname{Re}s=1/2\\). The numerator after removing the pole at \\(1\\) from the finite Euler product is entire and nonvanishing for \\(\\operatorname{Re}s>1/2\\).",
      "from": [
        "poles"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "coefficients",
      "kind": "step",
      "label": "Compare complex and adic realizations",
      "text": "On a finite quotient entrywise change of coefficients preserves continuity, and uniqueness of a semisimple match identifies the adic realization. Conversely, zero weights give each constituent of weight \\(w\\) the pairs \\((w,-w/2)\\) at every embedding. Conjugation reverses the first coordinate, so \\(w=0\\) and the constituent is unitary of Artin type.",
      "from": [
        "projection",
        "weights"
      ],
      "refs": [
        "X128560N00007"
      ],
      "parts": []
    },
    {
      "id": "prescribed",
      "kind": "claim",
      "label": "Comparison for a prescribed sum",
      "text": "For any fixed sum over the number field model, complex correspondence of continuous \\(r\\) is equivalent to adic correspondence of \\(\\iota^{-1}r\\) for \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). For a corresponding adic representation, unitary Artin type, complex realization, finite image and zero weights are equivalent. For an arbitrary continuous representation one quantifies over the sums and adds finite ramification to the weight test.",
      "from": [
        "coefficients",
        "kernel"
      ],
      "refs": [],
      "parts": [
        8
      ]
    },
    {
      "id": "transport",
      "kind": "step",
      "label": "Transport the local parameters",
      "text": "Identify the number field and its closure with a model inside \\(\\overline{\\mathbb Q}\\). The comparisons preserve inertia, residue sizes, inverse Frobenius and local factors. Changing coefficients commutes with precomposition on Galois groups, and the isomorphism of closures carries the weight test through all embeddings.",
      "from": [
        "exponent",
        "coefficients"
      ],
      "refs": [
        "X129213N00001"
      ],
      "parts": []
    },
    {
      "id": "families",
      "kind": "claim",
      "label": "Arbitrary number fields",
      "text": "For any compatible local Langlands data, sums realizing continuous complex actions satisfy the inertia and Satake criteria, while unitary sums of Artin type admit a uniform exponent. Continuous complex actions give geometric semisimple adic actions, and realization of an isobaric family is equivalent to matching after this change of coefficients. For a matching geometric semisimple action, Artin type with zero shifts, complex realization, finite image and zero weights are equivalent.",
      "from": [
        "transport"
      ],
      "refs": [],
      "parts": [
        9,
        10
      ]
    }
  ],
  "G016": [
    {
      "id": "pairs",
      "kind": "concept",
      "label": "Pairs and Tate constituents",
      "text": "Over a number field \\(K\\), pair a nonzero simple abelian variety \\(A\\) with a unital ring map \\(\\varphi\\) from the centre of \\(\\operatorname{End}_K(A)\\) into \\(\\mathbf C\\) or \\(\\overline{\\mathbf Q}_\\ell\\). For \\(\\ell\\)-adic coefficients a constituent is an irreducible continuous \\(G_K\\)-representation \\(t\\) with \\((V_\\ell A\\otimes\\overline{\\mathbf Q}_\\ell)_\\varphi\\simeq t^{\\oplus d}\\) for some \\(d>0\\).",
      "from": [],
      "refs": [
        "X004010N00013",
        "X004010N00027"
      ],
      "parts": []
    },
    {
      "id": "weil",
      "kind": "concept",
      "label": "Weil weight one",
      "text": "At almost all finite \\(v\\), require trivial inertia and a characteristic polynomial of arithmetic Frobenius over the integers of one number field. Every root under every complex embedding must have modulus \\(\\sqrt{q_v}\\), where \\(q_v\\) is the residue cardinality.",
      "from": [],
      "refs": [
        "X006800N00001"
      ],
      "parts": []
    },
    {
      "id": "forms",
      "kind": "concept",
      "label": "Scaled Satake parameters",
      "text": "Consider cusp forms on \\(\\mathrm{GL}_n(\\mathbf A_K)\\) with infinitesimal characters supported on \\(\\{\\pm1/2\\}\\) at every embedding. To match a complex pair, compare \\(\\sqrt{q_v}\\) times the Satake parameters with Frobenius eigenvalues of its Tate constituents almost everywhere, for every prime and coefficient embedding.",
      "from": [],
      "refs": [
        "X004010N00028"
      ],
      "parts": []
    },
    {
      "id": "geometric",
      "kind": "concept",
      "label": "Cohomological weights",
      "text": "A geometric \\(\\overline{\\mathbf Q}_\\ell\\)-representation of \\(G_K\\) is continuous, finitely ramified and de Rham. Purity of weight one for a chosen identification with \\(\\mathbf C\\) tests the modulus \\(\\sqrt{q_v}\\) on every eigenvalue of inverse arithmetic Frobenius at infinitely many \\(v\\). The cyclotomic character has Hodge–Tate weight \\(-1\\).",
      "from": [],
      "refs": [
        "X128572N00013"
      ],
      "parts": []
    },
    {
      "id": "split",
      "kind": "step",
      "label": "Split the central eigenspace",
      "text": "Faltings identifies the Galois commutant with the rational endomorphisms after scalar extension. In the matrix algebra at a central embedding, matrix units split the eigenspace into isomorphic semisimple summands with scalar commutant, hence irreducible. Traces of powers of Frobenius then give common characteristic polynomials across coefficient primes.",
      "from": [
        "pairs"
      ],
      "refs": [
        "X061980N00005",
        "X011522N00005",
        "X011521N00013"
      ],
      "parts": []
    },
    {
      "id": "model",
      "kind": "step",
      "label": "Construct a two-adic model",
      "text": "For a compatible Weil system, sum over coefficient embeddings and restrict scalars to get a rational \\(2\\)-adic model with integral traces bounded by \\(C\\sqrt{q_v}\\) almost everywhere. The realisation theorem splits off a finite-image part and realises a positive number of copies of the complement as a Tate module. A Frobenius power would fix the finite-image part, so the modulus \\(\\sqrt{q_v}>1\\) forces it to vanish.",
      "from": [
        "weil"
      ],
      "refs": [
        "X011536N00012",
        "X126578N00003"
      ],
      "parts": []
    },
    {
      "id": "symmetry",
      "kind": "step",
      "label": "Pair conjugate weights",
      "text": "For an irreducible geometric representation over a number field \\(k\\subset\\overline{\\mathbf Q}\\), weight symmetry pairs \\(a\\) with \\(w-a\\) at a conjugate embedding. If all weights are in \\(\\{0,1\\}\\), then \\(w\\in\\{0,1,2\\}\\). The extremes reduce to weight zero, twisting by \\(\\chi_\\ell\\) for \\(w=2\\), while \\(w=1\\) gives purity and allows the constituent criterion on the dual.",
      "from": [
        "geometric"
      ],
      "refs": [
        "X128432N00003",
        "X128584N00011"
      ],
      "parts": []
    },
    {
      "id": "conjugates",
      "kind": "step",
      "label": "Sum the conjugate parameters",
      "text": "Suppose a complex pair of index \\(d\\) over \\(k\\subset\\overline{\\mathbf Q}\\) matches a unitary cuspidal representation \\(\\pi\\) and put \\(E=\\mathbf Q(\\varphi)\\). The full local parameter of the modular realisation of \\(A\\) is the sum over embeddings of \\(E\\) of \\(d\\) copies of the conjugate parameters of \\(\\pi\\otimes|\\det|^{-1/2}\\). Artin exponents add and inverse local factors multiply.",
      "from": [
        "pairs",
        "forms"
      ],
      "refs": [
        "X128584N00009"
      ],
      "parts": []
    },
    {
      "id": "separate",
      "kind": "step",
      "label": "Distinguish the simple pairs",
      "text": "Frobenius density identifies semisimple constituents with the same polynomials almost everywhere. The isogeny criterion turns an intertwiner into an isogeny respecting the centre. Decompose the compatible systems into sums on both sides and use uniqueness to match a single pair with a single Satake class.",
      "from": [
        "split",
        "model",
        "forms"
      ],
      "refs": [
        "X011530N00012",
        "X125580N00002"
      ],
      "parts": []
    },
    {
      "id": "dual",
      "kind": "step",
      "label": "Decompose the dual",
      "text": "For an arbitrary \\(\\ell\\), take the isobaric decomposition matching the dual of a continuous semisimple representation of Weil weight one. Replace each cuspidal term, after unitary normalisation, by the corresponding pair and choose a constituent at \\(\\ell\\). Uniqueness of the semisimple match identifies the original representation with the sum after dualising back.",
      "from": [
        "separate"
      ],
      "refs": [
        "X128435N00015"
      ],
      "parts": []
    },
    {
      "id": "classification",
      "kind": "claim",
      "label": "Galois classification",
      "text": "Rational Tate modules exist, are semisimple and have rank \\(2\\dim A\\). Continuous \\(\\overline{\\mathbf Q}_\\ell\\)-representations of \\(G_K\\) are semisimple of Weil weight one exactly when they are finite sums of Tate constituents. The list of pairs is unique up to permutation and isogeny.",
      "from": [
        "dual",
        "split"
      ],
      "refs": [
        "X006799N00014"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "classes",
      "kind": "claim",
      "label": "Isogeny and Satake classes",
      "text": "Complex pairs up to isogeny correspond bijectively to the indicated Satake classes. The field \\(E\\) generated by the values of \\(\\varphi\\) is totally real or CM. The rank \\(n\\) and multiplicity \\(d\\) satisfy \\(d\\mid n\\) and \\(2\\dim A=nd[E:\\mathbf Q]\\).",
      "from": [
        "separate"
      ],
      "refs": [
        "X006800N00008"
      ],
      "parts": [
        2
      ]
    },
    {
      "id": "cohomology",
      "kind": "claim",
      "label": "Recognition in first cohomology",
      "text": "For any admissible local Langlands data, first étale cohomology of an abelian variety has the dual Tate action. An irreducible representation occurs in degree one as a subquotient for a smooth projective variety exactly when it is geometric, pure of weight one and has Hodge–Tate weights in \\(\\{0,1\\}\\) at every embedding. One can then take a simple abelian variety.",
      "from": [
        "pairs",
        "geometric"
      ],
      "refs": [
        "X128749N00006",
        "X128749N00009"
      ],
      "parts": [
        3
      ]
    },
    {
      "id": "families",
      "kind": "claim",
      "label": "Cuspidal parameter families",
      "text": "For any admissible local Langlands data, the representing families are precisely the cuspidal ones of central exponent \\(-1/2\\) with archimedean labels satisfying \\(u+l/2\\in\\{0,-1\\}\\). Such families exist over every \\(K\\) and are unique up to isomorphism for a given Satake class. Over \\(k\\subset\\overline{\\mathbf Q}\\) the unscaled Satake class gives a unique unitary cuspidal representation.",
      "from": [
        "forms"
      ],
      "refs": [
        "X009186N00072",
        "X128749N00010",
        "X128689N00006",
        "X078221N00016"
      ],
      "parts": [
        4,
        7
      ]
    },
    {
      "id": "modularity",
      "kind": "claim",
      "label": "Modularity and reduction",
      "text": "For any admissible local Langlands data, the dual constituents of a pair matching a cusp form share weight one factors over \\(E=\\mathbf Q(\\varphi)\\). Every abelian variety \\(A/K\\) has a rank \\(2\\dim A\\) isobaric family with rational factors realising first cohomology. Good reduction is equivalent to an unramified parameter and potentially good reduction to vanishing monodromy.",
      "from": [
        "geometric",
        "forms"
      ],
      "refs": [
        "X128689N00003",
        "X128632N00003",
        "X128749N00003"
      ],
      "parts": [
        5,
        6
      ]
    },
    {
      "id": "local",
      "kind": "claim",
      "label": "Local factors and completion",
      "text": "Over a number field \\(k\\subset\\overline{\\mathbf Q}\\), dual constituents of a matching pair have Weil–Deligne compatibility at every finite place, and the full Artin exponent is \\(d[E:\\mathbf Q]\\) times that of \\(\\pi_v\\). For every abelian variety over \\(k\\), the inertia determinants for \\(v\\nmid\\ell\\) give integral local polynomials. The Hasse–Weil completion is entire, has zeros only on \\(\\Re s=1\\) and satisfies a functional equation relating \\(s\\) and \\(2-s\\).",
      "from": [
        "conjugates"
      ],
      "refs": [
        "X078221N00010",
        "X078221N00011",
        "X078221N00013"
      ],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "alternatives",
      "kind": "claim",
      "label": "Three possibilities without purity",
      "text": "Let \\(r\\) be an irreducible geometric \\(\\overline{\\mathbf Q}_\\ell\\)-representation of \\(G_k\\) for a number field \\(k\\subset\\overline{\\mathbf Q}\\) with all Hodge–Tate weights in \\(\\{0,1\\}\\). Then \\(r\\) has finite image, \\(\\chi_\\ell r\\) has finite image, or \\(r\\) is the dual of a Tate constituent of a pair over \\(k\\).",
      "from": [
        "symmetry"
      ],
      "refs": [
        "X078221N00015"
      ],
      "parts": [
        10
      ]
    }
  ],
  "G017": [
    {
      "id": "fields",
      "kind": "concept",
      "label": "Field models and reciprocity",
      "text": "Write \\(G_F=\\operatorname{Gal}(\\overline F/F)\\) for a number field \\(F\\). An isomorphism \\(k\\simeq F\\) with \\(k\\subseteq\\overline{\\mathbb Q}\\) and an extension to algebraic closures transport Galois actions. Over \\(F\\) take any compatible Artin maps, epsilon factors and local Langlands correspondence.",
      "from": [],
      "refs": [
        "X009186N00072"
      ],
      "parts": []
    },
    {
      "id": "weil",
      "kind": "concept",
      "label": "Frobenius and point counts",
      "text": "For smooth projective \\(X/F\\) let \\(\\Phi_v\\) be geometric Frobenius at a good place with residue size \\(q_v\\). A Weil system records the polynomials \\(P_{i,v}\\) of \\(\\Phi_v\\) on geometric \\(H^i_\\ell(X)\\) for \\(v\\nmid\\ell\\). The point counts over extensions of degree \\(m\\) are the alternating sums of the \\(m\\)th powers of their roots.",
      "from": [],
      "refs": [
        "X128572N00021"
      ],
      "parts": []
    },
    {
      "id": "spans",
      "kind": "concept",
      "label": "Correspondences and projectors",
      "text": "A span \\(X\\xleftarrow{f}Z\\xrightarrow{b}Y\\) with pure middle scheme of dimension \\(\\dim Y-a\\) acts by \\(b_*f^*\\) and shifts degree by \\(2a\\). For a projector \\(p\\) commuting with \\(g\\) on a finite-dimensional space, \\(\\operatorname{tr}(pg)=\\operatorname{tr}(g\\mid\\operatorname{im}p)\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "pairs",
      "kind": "concept",
      "label": "Extension by zero",
      "text": "For separated finite-type \\(X/F\\) and an open immersion \\(j:U\\hookrightarrow X\\), form \\(H^i_\\ell(X,U)\\) from the inverse limit of \\(H^i_{\\mathrm{\\acute et}}(X_{\\overline F},j_!\\mathbb Z/\\ell^n)\\) by inverting \\(\\ell\\). This retains the pullback action at each finite level.",
      "from": [],
      "refs": [
        "X129250N00001"
      ],
      "parts": []
    },
    {
      "id": "normal",
      "kind": "claim",
      "label": "Local comparison laws",
      "text": "Over number field models the reciprocity laws use Deligne’s normalization of local constants. The chosen cuspidal components satisfy the twisting and Satake laws, and unitary isobaric sums are tempered. Étale cohomology satisfies the Weil cohomology axioms.",
      "from": [
        "fields"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "factors",
      "kind": "step",
      "label": "Match the Euler factors",
      "text": "For smooth projective \\(X\\) choose \\(\\ell\\) away from the place \\(v\\) being tested. The Serre factor on inertia invariants agrees with the automorphic factor, giving the Satake roots of \\(P_{i,v}\\) at good places. For a full degree, rationality of the finite factors turns the conjugate functional equation into reflection with sign \\(\\pm1\\).",
      "from": [
        "fields",
        "weil"
      ],
      "refs": [
        "X106351N00004",
        "X128632N00004"
      ],
      "parts": []
    },
    {
      "id": "separate",
      "kind": "step",
      "label": "Separate traces by weight",
      "text": "At good \\(v\\) where the correspondence \\(T\\) with finite étale second leg extends, the Lefschetz formula gives common alternating traces of \\(T\\Phi_v^m\\) for each \\(\\ell\\) away from \\(v\\) and all sufficiently large \\(m\\). Roots in degree \\(i\\) have modulus \\(q_v^{i/2}\\), so the degree polynomials are pairwise coprime and have nonzero constant terms. Polynomial interpolation isolates each degree’s trace for every \\(m\\geq0\\).",
      "from": [
        "weil",
        "spans"
      ],
      "refs": [
        "X070928N00017",
        "X070931N00006"
      ],
      "parts": []
    },
    {
      "id": "retract",
      "kind": "step",
      "label": "Split a projective modification",
      "text": "For smooth proper \\(X\\) in characteristic zero a smooth projective \\(Y\\) of the same dimension supplies equivariant maps \\(H^i_\\ell(X)\\xrightarrow{s} H^i_\\ell(Y)\\xrightarrow{t}H^i_\\ell(X)\\) with \\(ts=1\\). Over a number field model the modification construction realizes the projector \\(st\\) and the lifted proper correspondences algebraically.",
      "from": [
        "spans"
      ],
      "refs": [
        "X128696N00002",
        "X129251N00001"
      ],
      "parts": []
    },
    {
      "id": "summand",
      "kind": "step",
      "label": "Recover the proper factors",
      "text": "The direct summand description transfers geometricity and purity. Additivity, excision and reduction to smooth projective pieces control the alternating Frobenius traces. Separating the weights recovers the degree polynomials needed for the smooth proper comparison.",
      "from": [
        "retract",
        "weil"
      ],
      "refs": [
        "X129148N00001"
      ],
      "parts": []
    },
    {
      "id": "filtration",
      "kind": "step",
      "label": "Transport the weight filtration",
      "text": "Pass to a number field model where the relative cohomology has a filtration with motivic graded pieces. The comparison along the Galois group isomorphism preserves purity, so uniqueness on the model identifies the same filtration for every \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). The construction also supplies matrix realizations in every degree.",
      "from": [
        "fields",
        "pairs"
      ],
      "refs": [
        "X129201N00001",
        "X129250N00001"
      ],
      "parts": []
    },
    {
      "id": "characters",
      "kind": "step",
      "label": "Compare constituent characters",
      "text": "Use the matrix realizations and bound the characters of the pair by sums of characters from twisted smooth projective cohomology. Expand both bounds and the signed Euler identity in one list of irreducibles. Character independence determines the alternating multiplicities, and for a projected image one compares Frobenius traces with the complex coefficient embedding fixed.",
      "from": [
        "filtration",
        "spans"
      ],
      "refs": [
        "X129156N00004",
        "X129214N00006"
      ],
      "parts": []
    },
    {
      "id": "reduction",
      "kind": "claim",
      "label": "Good reduction and ranks",
      "text": "For smooth projective \\(X/F\\), common integral Frobenius polynomials at good places give the point counts and the degree ranks agree with the Betti numbers. For smooth proper \\(X/F\\) a single finite set of bad places suffices for all degrees and primes. Outside it the local parameters are unramified and realizations above \\(\\ell\\) are crystalline.",
      "from": [
        "factors",
        "summand"
      ],
      "refs": [],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "twists",
      "kind": "claim",
      "label": "Twists and critical lines",
      "text": "For smooth proper \\(X/F\\), twisting degree \\(i\\) by \\(\\chi_\\ell^{-t}\\) gives weight \\(w=i+2t\\). Every subquotient has a matching algebraic isobaric family with local compatibility and a completed \\(L\\)-function whose zeros lie on \\(\\Re s=(w+1)/2\\). For the whole twisted degree one can choose the sign \\(\\pm1\\) in the reflection equation.",
      "from": [
        "fields",
        "summand"
      ],
      "refs": [
        "X129251N00001"
      ],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "trace",
      "kind": "claim",
      "label": "Traces and numerical equivalence",
      "text": "Trace duality characterizes pushforward, and compositions admit simultaneous rational formulas. Over number fields, individual endocorrespondences of shift zero have rational traces independent of \\(\\ell\\). For projective correspondences with number field coefficients in a fixed degree, numerical triviality in one realization forces nilpotence in all, and a projector modulo numerical triviality admits a simultaneous correction.",
      "from": [
        "separate",
        "retract"
      ],
      "refs": [
        "X129251N00001"
      ],
      "parts": [
        6,
        7
      ]
    },
    {
      "id": "projectors",
      "kind": "claim",
      "label": "Summands and Sato–Tate",
      "text": "For smooth projective \\(X/F\\), fix a degree in which a combination of projective correspondences over a number field \\(E\\) acts idempotently in one realization. Wherever it acts idempotently, its images in each fixed twist have common Frobenius polynomials over \\(E\\) almost everywhere and common automorphic data for each \\(E\\hookrightarrow\\mathbb C\\). The normalized Frobenius classes satisfy Sato–Tate, also for the specified endomorphism projectors on smooth proper schemes.",
      "from": [
        "spans",
        "separate",
        "retract"
      ],
      "refs": [
        "X129251N00001"
      ],
      "parts": [
        8
      ]
    },
    {
      "id": "tensors",
      "kind": "claim",
      "label": "Motives and tensor products",
      "text": "For \\(k\\subseteq\\overline{\\mathbb Q}\\) and characteristic-zero coefficients, projective homological motives form a rigid symmetric tensor category. Over number fields, smooth proper motives are retracts through projective modifications. When both fields are number fields, Künneth adds weights and the automorphic assignment for each complex coefficient embedding satisfies \\(A_w(M\\otimes N)=\\sum_a A_a(M)\\boxtimes A_{w-a}(N)\\).",
      "from": [
        "spans",
        "retract"
      ],
      "refs": [],
      "parts": [
        9,
        10
      ]
    },
    {
      "id": "pure",
      "kind": "claim",
      "label": "Pure quotients of open pairs",
      "text": "Proper compactifications exist equivariantly for finite group actions, and for proper \\(X\\) the pair computes compactly supported cohomology of \\(U\\). The unique filtration by weights is independent of the comparison isomorphism. Each graded quotient gives a pure system with a dual functional equation and geometric semisimple companions at all coefficient primes.",
      "from": [
        "filtration"
      ],
      "refs": [
        "X129274N00001"
      ],
      "parts": [
        11
      ]
    },
    {
      "id": "euler",
      "kind": "claim",
      "label": "Alternating multiplicities",
      "text": "For each nonnegative integer \\(d\\geq\\dim U\\), finitely many motivic cuspidal systems suffice in all degrees. Their multiplicities \\(\\mu_{ia}\\) satisfy the Hodge and weight bounds, and \\(\\sum_{i=0}^{2d}(-1)^i\\mu_{ia}\\) is independent of \\(\\ell,\\iota\\). For proper \\(X\\) and idempotents supported on finite-order maps preserving \\(U\\), the sum for the image may depend on the complex coefficient embedding.",
      "from": [
        "characters"
      ],
      "refs": [
        "X129274N00001"
      ],
      "parts": [
        12
      ]
    }
  ],
  "G018": [
    {
      "id": "curves",
      "kind": "concept",
      "label": "Arithmetic fundamental groups",
      "text": "Let \\(U\\) be a smooth geometrically connected curve of type \\((g,n)\\) over a number field \\(K\\), with \\(n\\) points missing from its geometric completion of genus \\(g\\). Write \\(G_K=\\operatorname{Gal}(\\bar K/K)\\) and \\(\\Delta_U=\\ker(\\pi_1(U)\\to G_K)\\). A section is a continuous homomorphic splitting, considered up to conjugation by \\(\\Delta_U\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "layers",
      "kind": "concept",
      "label": "Homology of covers",
      "text": "Consider an extension \\(E\\) of \\(G_K\\) by a profinite surface group \\(\\Delta\\) with prescribed cusp inertia. For open \\(R\\le E\\), put \\(D=R\\cap\\Delta\\). The \\(\\ell\\)-adic layer records conjugation on the homology of \\(D\\) after killing the cusp inertia, over the field corresponding to the image of \\(R\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "surface",
      "kind": "concept",
      "label": "Geometrically pro-\\(p\\) extensions",
      "text": "Over a number field \\(K\\), pass to the maximal pro-\\(p\\) quotient of the geometric kernel, retaining \\(G_K\\). For a proper curve of genus \\(g\\) the new kernel is a closed pro-\\(p\\) surface group \\(P\\). Its closed derived series starts with \\(P^{(0)}=P\\) and has \\(P^{(k+1)}=\\overline{[P^{(k)},P^{(k)}]}\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "puncture",
      "kind": "step",
      "label": "Add one puncture",
      "text": "For a proper curve of genus \\(g\\ge2\\), the section gives fixed places locally at almost all primes of good reduction. Specialization produces an extension of type \\((h,1)\\) with \\(h\\ge2\\) mapping onto the original group. The section elements lift to the normalizer of one cusp inertia group, and the extension has local models almost everywhere and finitely ramified layers.",
      "from": [
        "curves"
      ],
      "refs": [
        "X028839N00003"
      ],
      "parts": []
    },
    {
      "id": "descent",
      "kind": "step",
      "label": "Recover a global model",
      "text": "For a hyperbolic profinite extension, assume local realizations on a set of natural density one and finite ramification of every layer at one prime. Good reduction gives common integral Frobenius polynomials on a density-one set at each level. The comparison with Tate modules and the passage to other primes allow reconstruction of a global curve.",
      "from": [
        "layers"
      ],
      "refs": [
        "X129477N00002"
      ],
      "parts": []
    },
    {
      "id": "jacobians",
      "kind": "step",
      "label": "Compare with Jacobians",
      "text": "For an extension realized by a curve, fill the cusps of the finite étale cover corresponding to each level. Its Jacobian has rational Tate modules isomorphic to the layers. Their common Frobenius polynomials give a single tuple of weight-one forms at that level for all primes and comparisons.",
      "from": [
        "layers",
        "curves"
      ],
      "refs": [
        "X129478N00002"
      ],
      "parts": []
    },
    {
      "id": "fixed",
      "kind": "step",
      "label": "Restrict the fixed place",
      "text": "Apply local-to-global reciprocity to the once-punctured extension. The homomorphism theorem embeds the maximal unramified extension of the original function field into the extension allowing ramification at the new cusp. The cusp place restricts to the unique place fixed by the section, and uniqueness makes these places compatible through finite covers.",
      "from": [
        "puncture",
        "descent"
      ],
      "refs": [
        "X028839N00003",
        "X129480N00001",
        "X129485N00002"
      ],
      "parts": []
    },
    {
      "id": "points",
      "kind": "claim",
      "label": "Points and sections",
      "text": "For \\(2g+n>2\\), interior \\(K\\)-points correspond bijectively to noncuspidal section classes. Each remaining section has a unique rational cusp as centre, so for proper curves of genus at least two every section class comes from a unique point. The birational statement gives a unique fixed valuation with rational centre in every genus.",
      "from": [
        "fixed"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "recognition",
      "kind": "claim",
      "label": "Global profinite reciprocity",
      "text": "For hyperbolic profinite extensions over number fields, realization with the given cusps is equivalent to every layer at every prime being Weil, and also to every layer being automorphic. The curve is unique up to \\(K\\)-isomorphism. Local realizations at all but finitely many places suffice without an extra ramification hypothesis.",
      "from": [
        "jacobians",
        "descent"
      ],
      "refs": [],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "nodes",
      "kind": "claim",
      "label": "Weights and stable graphs",
      "text": "Allow all additive forms after erasing the cusps. Over finite extensions of \\(\\mathbf Q_p\\) for odd \\(p\\), in closed profinite type \\((g,0)\\) with \\(g\\ge2\\), weights zero and one spanning at every level and weight one occurring somewhere characterize curves or stable graphs with edges. Over number fields, under \\(H\\) and \\(H_p,B_p\\) for one odd \\(p\\), a hyperbolic extension with its original cusps is realizable exactly when it admits no nodal decomposition.",
      "from": [
        "layers"
      ],
      "refs": [],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "analytic",
      "kind": "claim",
      "label": "Entireness and transfer",
      "text": "For a hyperbolic profinite extension over a number field, fix an admissible prime \\(p\\) and a comparison. Realization is equivalent to entireness of the completed \\(L\\)-functions of all \\(p\\)-adic layers. Permutation determinants of the transfer in the completed group ring recover the local numerators almost everywhere after removing the elementary factors.",
      "from": [
        "layers"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "tripod",
      "kind": "claim",
      "label": "Restriction to the tripod",
      "text": "The admissible outer automorphisms of a hyperbolic profinite surface group map by a split surjection to \\(\\widehat{\\mathrm{GT}}\\) through the thrice-punctured sphere. Pullback along the Ihara action defines the curve \\(L\\)-group. Over characteristic-zero fields, hyperbolic curves with rational cusps give parameters lifting that action.",
      "from": [
        "curves"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "evaluations",
      "kind": "claim",
      "label": "Evaluation lines",
      "text": "For \\(g\\ge2\\) and sufficiently large weight, bounded functionals on forms on marked curves split into summands indexed by abstract function fields. For a continuous outer action of \\(G_K\\) on \\(P\\) with \\(K\\subset\\overline{\\mathbf Q}\\) a number field, simultaneous invariants on markings and constants form a \\(K\\)-line precisely for curve actions and vanish otherwise.",
      "from": [
        "surface"
      ],
      "refs": [],
      "parts": [
        8
      ]
    },
    {
      "id": "prorec",
      "kind": "claim",
      "label": "Geometrically pro-\\(p\\) reciprocity",
      "text": "For every prime \\(p\\), including \\(2\\), a hyperbolic geometrically pro-\\(p\\) extension over a number field is realizable with its prescribed cusps exactly when it is unramified almost everywhere and locally realizable at every place above \\(p\\). Equivalently, every \\(p\\)-adic layer is Weil, or every such layer is automorphic. For the closed surface test take empty cusp data.",
      "from": [
        "surface",
        "layers"
      ],
      "refs": [
        "X129494N00003"
      ],
      "parts": [
        9
      ]
    },
    {
      "id": "stages",
      "kind": "claim",
      "label": "Derived stages and traces",
      "text": "For any profinite \\(G\\), a compatible chain of extensions by \\(P/P^{(k)}\\) has a unique limit up to isomorphism respecting the projections. For \\(g\\ge2\\) and \\(p\\ge4g-1\\), suppose the given homology action contains \\(\\operatorname{Sp}_{2g}(\\mathbf Z_p)\\). Integral trace families determine the next lift up to isomorphism, with unimodularity and exact matching at the first stage and matching up to generic twists thereafter.",
      "from": [
        "surface"
      ],
      "refs": [],
      "parts": [
        10,
        11
      ]
    },
    {
      "id": "limit",
      "kind": "step",
      "label": "Pass to the limit",
      "text": "Take \\(g\\ge2\\), \\(p\\ge4g-1\\) and an action \\(\\rho:G_K\\to\\operatorname{GSp}_{2g}(\\mathbf Z_p)\\) with cyclotomic multiplier and image containing \\(\\operatorname{Sp}_{2g}(\\mathbf Z_p)\\). The lifting theorems compare form traces with homology traces along successive derived quotients. Exact matching in a normalized tower gives a limit over \\(\\rho\\) with a unimodular first projection and Weil layers at \\(p\\).",
      "from": [
        "surface",
        "layers"
      ],
      "refs": [
        "X129481N00004"
      ],
      "parts": []
    },
    {
      "id": "towers",
      "kind": "claim",
      "label": "Curves from normalized towers",
      "text": "For \\(g\\ge2\\), \\(p\\ge4g-1\\), a full cyclotomic action \\(\\rho\\) and a fixed comparison, closed pro-\\(p\\) reciprocity recovers a proper curve from the normalized limit. Conversely, each geometric pro-\\(p\\) curve quotient over \\(\\rho\\) gives such a tower. Uniqueness and comparison of limits identify normalized tower classes with \\(K\\)-isomorphism classes of these curves.",
      "from": [
        "limit"
      ],
      "refs": [
        "X033204N00001",
        "X129488N00001"
      ],
      "parts": [
        12
      ]
    },
    {
      "id": "asymmetry",
      "kind": "claim",
      "label": "Removal of character twists",
      "text": "For \\(g\\ge3\\), \\(p\\ge4g-1\\) and a full action of \\(G_K\\) with cyclotomic multiplier, asymmetry at the second stage forces exact matching throughout a form tower. For a fixed comparison these asymmetric towers classify proper curves admitting asymmetric geometric pro-\\(p\\) realizations over the given action.",
      "from": [
        "surface"
      ],
      "refs": [],
      "parts": [
        13
      ]
    }
  ],
  "G019": [
    {
      "id": "frobenius",
      "kind": "step",
      "label": "Compare Frobenius eigenvalues",
      "text": "For \\(qy'=Ay\\) over a number field write \\(q^my^{(m)}=B_my\\), with \\(B_0=I\\) and \\(B_{m+1}=qB_m'-mq'B_m+B_mA\\). Under divisibility of \\(B_p\\) by \\(p\\) at all large primes, reduce to systems with independent fundamental matrix entries over the polynomial ring. A common power identifies Frobenius eigenvalues at periodic points with those at the base point, giving bounded torsion at arbitrarily large suitable primes and a trace relation forcing algebraicity.",
      "from": [],
      "refs": [
        "X106339N00001",
        "X106108N00002",
        "X029575N00004",
        "X016096N00002"
      ],
      "parts": []
    },
    {
      "id": "companion",
      "kind": "step",
      "label": "Pass to companion systems",
      "text": "For a scalar equation of order \\(r>0\\) with leading coefficient \\(q\\), the columns \\((y,y',\\ldots,y^{(r-1)})^t\\) give the companion system. Modulo \\(p\\), polynomial solutions with nonzero Wronskian give a matrix \\(Y\\) of nonzero determinant. The identity \\(q^pY^{(p)}=B_pY\\) forces \\(B_p=0\\) in the reduction.",
      "from": [],
      "refs": [
        "X011416N00007"
      ],
      "parts": []
    },
    {
      "id": "model",
      "kind": "concept",
      "label": "Curvature on a model",
      "text": "For an integrable connection over a characteristic-zero field \\(k\\), choose a frame and a smooth model of definition \\(B\\) over a finitely generated \\(\\mathbb Z\\)-subalgebra of \\(k\\). For each large prime \\(p\\), compare \\(\\nabla_D^p\\) and \\(\\nabla_{D'}\\) modulo \\(pB\\) on the frame whenever the derivations preserve \\(B\\) and \\(D^p\\equiv D'\\) there.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "tensor",
      "kind": "concept",
      "label": "Tensor stabilizers",
      "text": "On a vector space \\(V\\) over \\(L\\), form sums, duals and tensor products of \\(V\\) and \\(L\\). The generic group preserves every subspace stable under the induced connection, after arbitrary scalar extension. For any algebraic subgroup, its Lie algebra is tested using dual numbers over \\(L\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "specialize",
      "kind": "step",
      "label": "Specialize the constants",
      "text": "Specialization transports the series criterion over \\(\\mathbb Q\\) to algebraically closed constants of characteristic zero. Once algebraic solution columns give a matrix of nonzero determinant, every formal solution is a constant linear combination of its columns.",
      "from": [
        "frobenius"
      ],
      "refs": [
        "X020611N00019"
      ],
      "parts": []
    },
    {
      "id": "frames",
      "kind": "step",
      "label": "Compare coordinate tests",
      "text": "Over a field \\(L\\) essentially of finite type over \\(k\\), changing basis from \\(e\\) to \\(eP\\) conjugates the target subspace to \\(P^{-1}\\mathfrak hP\\). The tests on powers in transcendence coordinates transfer to every prescribed model of definition for all sufficiently large primes.",
      "from": [
        "model"
      ],
      "refs": [
        "X020610N00003",
        "X020610N00007"
      ],
      "parts": []
    },
    {
      "id": "group",
      "kind": "step",
      "label": "Construct the generic group",
      "text": "The simultaneous stabilizer conditions define an algebraic subgroup \\(G\\). Testing them on \\(I+\\epsilon N\\) with \\(\\epsilon^2=0\\) gives the infinitesimal stabilizers. Compatibility of curvature with tensor operations places the curvatures in \\(\\operatorname{Lie}G\\).",
      "from": [
        "tensor",
        "model"
      ],
      "refs": [
        "X013678N00028"
      ],
      "parts": []
    },
    {
      "id": "coordinate",
      "kind": "step",
      "label": "Solve one direction first",
      "text": "For commuting \\(D_i+A_i\\) in dual transcendence coordinates, solve the first equation in an algebraic closure using the series criterion. Integrability makes the other equations descend to the constants of \\(D_1\\) in this frame. Induction produces a horizontal basis, and the iterated product rule gives the converse curvature test.",
      "from": [
        "specialize",
        "model"
      ],
      "refs": [
        "X020609N00004",
        "X011392N00020"
      ],
      "parts": []
    },
    {
      "id": "cover",
      "kind": "step",
      "label": "Normalize the base",
      "text": "Normalize the smooth integral scheme \\(X\\) in the field generated by a generic fundamental matrix. Local integrality and extension of base derivations give a finite étale cover to which the trivialization extends. Conversely, a horizontal trivialization on such a cover gives a generic fundamental matrix and vanishing on a model.",
      "from": [
        "coordinate",
        "model"
      ],
      "refs": [
        "X016076N00024",
        "X018397N00015",
        "X018403N00021"
      ],
      "parts": []
    },
    {
      "id": "minimal",
      "kind": "step",
      "label": "Test a stabilizing line",
      "text": "For a candidate subgroup \\(H\\) whose Lie algebra contains the curvatures, express membership in \\(\\operatorname{Lie}H\\) by preservation of a line in a tensor construction. A subconnection containing this line has scalar curvatures, so its endomorphisms have zero curvature. Horizontal endomorphisms span after algebraic extension, forcing \\(\\operatorname{Lie}G\\) to act by scalars there and preserve the line.",
      "from": [
        "coordinate",
        "group"
      ],
      "refs": [
        "X011394N00039",
        "X018399N00018"
      ],
      "parts": []
    },
    {
      "id": "integral",
      "kind": "claim",
      "label": "Integral differential equations",
      "text": "Over a number field, divisibility of \\(B_p\\) by \\(p\\) for all large primes gives algebraic formal solutions and a fundamental matrix over a finite extension of \\(k(x)\\). Polynomial solution matrices of nonzero determinant modulo almost all maximal ideals also give the latter conclusion. For scalar integral equations, independent reduced solutions over \\(\\mathbb F_p[x^p]\\) or a nonzero Wronskian suffice for algebraicity in characteristic zero.",
      "from": [
        "frobenius",
        "companion"
      ],
      "refs": [],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "series",
      "kind": "claim",
      "label": "Algebraicity at every center",
      "text": "Let \\(0\\ne q\\in k[x]\\) and \\(A\\in M_r(k[x])\\). If every coefficient of \\(B_p\\) lies in \\(pR\\) for all large primes and a single finitely generated \\(\\mathbb Z\\)-subalgebra \\(R\\subseteq k\\), each component of a formal solution at any center over any extension \\(K/k\\) is algebraic over \\(K[t]\\), even at a zero of \\(q\\).",
      "from": [
        "specialize"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "independent",
      "kind": "claim",
      "label": "Independence of choices",
      "text": "Each frame on a nonempty affine trivializing open admits a model of definition and gives the same vanishing test on every such model. Over a function field the same independence holds for containment in a linear subspace after conjugating it under change of basis.",
      "from": [
        "frames"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "linear",
      "kind": "claim",
      "label": "Linearity over every field",
      "text": "For an algebraic subgroup \\(H\\subseteq\\mathrm{GL}_{n,L}\\), the matrices \\(N\\) with \\(I+\\epsilon N\\in H(L[\\epsilon]/(\\epsilon^2))\\) form an \\(L\\)-linear subspace. This holds even in positive characteristic.",
      "from": [
        "tensor"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "fields",
      "kind": "claim",
      "label": "Horizontal bases over extensions",
      "text": "Over \\(L/k\\) essentially of finite type, the function field vanishing test for an integrable system is equivalent to a horizontal basis after finite extension. In dual transcendence coordinates it suffices that each \\((D_i+A_i)^p\\) vanish on the standard columns in the stated reduction sense.",
      "from": [
        "coordinate"
      ],
      "refs": [],
      "parts": [
        5,
        6
      ]
    },
    {
      "id": "trivial",
      "kind": "claim",
      "label": "Finite étale triviality",
      "text": "For a finite locally free sheaf with integrable connection on a smooth integral \\(k\\)-scheme \\(X\\), vanishing on one nonempty framed affine open is equivalent to a horizontal trivialization on a finite étale surjection to \\(X\\).",
      "from": [
        "cover"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "katz",
      "kind": "claim",
      "label": "Minimal algebraic Lie algebra",
      "text": "Over a characteristic-zero function field essentially of finite type, \\(\\operatorname{Lie}G\\) contains the curvatures in the reduction sense. It lies in every algebraic Lie algebra containing them in that sense.",
      "from": [
        "group",
        "minimal"
      ],
      "refs": [],
      "parts": [
        4
      ]
    }
  ],
  "G020": [
    {
      "id": "scope",
      "kind": "concept",
      "label": "Fields and representations",
      "text": "Write \\(G=\\mathrm{GL}_n(\\mathbb A_F)\\) for a number field \\(F\\) and \\(n\\ge1\\). The adelic eigenform comparison uses a number field \\(k\\subset\\overline{\\mathbb Q}\\). The general temperedness assertion allows every \\(F\\) and every compatible choice of local Langlands data.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "alias",
      "kind": "step",
      "label": "Apply the full theorem",
      "text": "The shorter name Ramanujan refers to the very same assertion as Ramanujan–Selberg. Apply its six clauses together, keeping all the hypotheses and normalizations, including the separate measure assertion in rank zero.",
      "from": [
        "scope"
      ],
      "refs": [
        "X129495N00003"
      ],
      "parts": []
    },
    {
      "id": "spherical",
      "kind": "concept",
      "label": "Spherical Hecke sums",
      "text": "At a finite place \\(v\\) put \\(K_v=\\mathrm{GL}_n(\\mathcal O_v)\\). For a uniformizer \\(\\varpi\\), the block operator sums right translations over \\(K_v\\operatorname{diag}(\\varpi I_i,I_{n-i})K_v/K_v\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "spectrum",
      "kind": "concept",
      "label": "Archimedean invariance",
      "text": "At a real place impose right \\(\\mathrm{SO}(n)\\)-invariance and at a complex place right \\(\\mathrm U(n)\\)-invariance. Set \\(C_n=(n^3-n)/12\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "sums",
      "kind": "step",
      "label": "Bound elementary symmetric functions",
      "text": "For a spherical local vector with Satake multiset \\(A_v\\) the normalized eigenvalue is \\(e_i(A_v)\\). When all parameters have modulus one, the triangle inequality bounds this sum of \\(\\binom ni\\) products by \\(\\binom ni\\).",
      "from": [
        "spherical"
      ],
      "refs": [
        "X128611N00003"
      ],
      "parts": []
    },
    {
      "id": "squares",
      "kind": "step",
      "label": "Use the Casimir formula",
      "text": "The spherical infinitesimal exponents are purely imaginary, so \\(\\sum_z z^2-C_n\\le-C_n\\). The real Laplacian contributes minus half the Casimir and the complex Laplacian contributes minus the sum of the two conjugate Casimirs.",
      "from": [
        "spectrum"
      ],
      "refs": [
        "X128964N00016"
      ],
      "parts": []
    },
    {
      "id": "parameters",
      "kind": "claim",
      "label": "Temperedness at every place",
      "text": "Each unitary cuspidal representation of \\(G\\) and every matching parameter family are tempered. Finite real twists vanish and archimedean radial exponents are purely imaginary.",
      "from": [
        "alias"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "finite",
      "kind": "claim",
      "label": "Eigenforms and Artin models",
      "text": "The eigenform correspondence over \\(k\\) includes coefficient criteria, ramified bounds and the comparison with unitary models of dual Galois representations. One block equation on a right \\(K_v\\)-invariant cusp form gives \\(|c_i|\\le\\binom ni q_v^{i(n-i)/2}\\), hence \\(|c_1|\\le n q_v^{(n-1)/2}\\).",
      "from": [
        "alias",
        "sums"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "arch",
      "kind": "claim",
      "label": "Components at infinity",
      "text": "At each archimedean place the local Weil classification and the eight equivalent temperedness tests hold. Each unitary cuspidal representation has a unique local component up to unitary equivalence with the corresponding Petersson realization.",
      "from": [
        "alias"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "real",
      "kind": "claim",
      "label": "Classical real spectrum",
      "text": "For a smooth bounded nonzero classical cusp form of principal congruence level on \\(\\mathrm{GL}_n(\\mathbb R)\\) invariant under right orthogonal similitudes, any infinitesimal character has purely imaginary entries. Any Laplace eigenvalue is real and at least \\((n^3-n)/24\\).",
      "from": [
        "alias"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "haar",
      "kind": "claim",
      "label": "Haar measures",
      "text": "At every finite place the group \\(\\mathrm{SL}_n(F_v)\\) admits a Haar measure. The same holds for \\(\\mathrm{SL}_n(\\mathbb R)\\) and \\(\\mathrm{SL}_n(\\mathbb C)\\), and all three assertions include \\(n=0\\).",
      "from": [
        "alias"
      ],
      "refs": [],
      "parts": [
        5
      ]
    },
    {
      "id": "congruence",
      "kind": "claim",
      "label": "Congruence and weight bounds",
      "text": "For nonzero congruence cusp forms with the local invariance above, Laplace eigenvalues are at least \\(C_n/2\\) at real places and \\(2C_n\\) at complex places. In rank two a real weight \\(k\\) permits eigenvalues below \\(1/4\\) only of the form \\(\\ell(2-\\ell)/4\\) for integers \\(2\\le\\ell\\le|k|\\) with \\(\\ell\\equiv k\\pmod2\\).",
      "from": [
        "alias",
        "squares"
      ],
      "refs": [],
      "parts": [
        6
      ]
    }
  ],
  "G021": [
    {
      "id": "traces",
      "kind": "concept",
      "label": "Arithmetic Frobenius traces",
      "text": "For a number field \\(F\\) take a continuous finitely ramified representation of \\(G_F\\) over \\(\\overline{\\mathbb Q}_\\ell\\). An integral representation has integer traces of every arithmetic Frobenius lift \\(g_v\\), bounded in absolute value by \\(Cq_v^\\theta\\) on a common set of natural density one ordered by norm.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "inverse",
      "kind": "concept",
      "label": "Geometric Frobenius polynomials",
      "text": "Independently, suppose a continuous representation is unramified outside a finite set. Outside that set the characteristic polynomials of \\(g_v^{-1}\\) have coefficients in \\(\\mathcal O_E\\) for one number field \\(E\\), and every root has modulus \\(q_v^{w/2}\\) under all complex embeddings for fixed \\(w\\in\\mathbb Z_{\\ge0}\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "geometric",
      "kind": "concept",
      "label": "Geometric Galois representations",
      "text": "Over any number field \\(F\\), a geometric \\(\\rho\\colon G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) is continuous, finitely ramified and de Rham above \\(\\ell\\). Fix any compatible local Langlands data and \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Purity of weight \\(w\\in\\mathbb Z\\) tests the modulus \\(q_v^{w/2}\\) of every geometric Frobenius root via \\(\\iota\\) at infinitely many places for every lift.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "schemes",
      "kind": "concept",
      "label": "Cohomology over number fields",
      "text": "For a smooth proper scheme over a number field, write \\(H^i_\\ell\\) for geometric étale cohomology with \\(\\mathbb Q_\\ell\\) coefficients. More generally an open immersion \\(j\\colon U\\hookrightarrow X\\) into a separated scheme of finite type gives cohomology with coefficients \\(j_!\\mathbb Q_\\ell\\). These inputs are independent of the representations in the trace and reciprocity assertions.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "weights",
      "kind": "step",
      "label": "Separate the arithmetic weights",
      "text": "Apply the integral trace criterion to a composition series. Each factor has a nonnegative integral weight \\(w_j\\), and the sum of all factors of any fixed weight has integral characteristic polynomial at good places. In positive rank the largest weight \\(W=\\max_j w_j\\) determines the least trace exponent.",
      "from": [
        "traces"
      ],
      "refs": [
        "X129495N00006",
        "X009217N00021"
      ],
      "parts": []
    },
    {
      "id": "match",
      "kind": "step",
      "label": "Match unramified parameters",
      "text": "Apply Galois to automorphic reciprocity. Compare the spectrum of \\(\\iota\\rho(g_v^{-1})\\) with the parameter at a Weil element of degree \\(-1\\) almost everywhere. For pure \\(\\rho\\) of weight \\(w\\), twisting the cuspidal terms by \\(|\\det|^{w/2}\\) makes them unitary tempered.",
      "from": [
        "geometric"
      ],
      "refs": [
        "X129495N00010",
        "X128391N00001"
      ],
      "parts": []
    },
    {
      "id": "degree",
      "kind": "step",
      "label": "Read the cohomological weight",
      "text": "The cohomological theorem gives weight \\(i\\) and common local factors in degree \\(i\\) for smooth proper schemes. In the projective case the same Weil system supplies the analytic data for all coefficient comparisons. Twisting by \\(\\chi_\\ell^{-t}\\) multiplies unramified geometric Frobenius roots away from \\(\\ell\\) by \\(q_v^t\\).",
      "from": [
        "schemes"
      ],
      "refs": [
        "X129495N00017",
        "X106351N00004"
      ],
      "parts": []
    },
    {
      "id": "translate",
      "kind": "step",
      "label": "Normalize a pure factor",
      "text": "For a pure geometric representation of weight \\(w\\) put \\(z=s-w/2\\). Each good Euler denominator becomes \\(1-\\alpha q_v^{-s}=1-(q_v^{-w/2}\\alpha)q_v^{-z}\\) with \\(|q_v^{-w/2}\\alpha|=1\\). The normalized completion in the reciprocity theorem has zero line \\(\\Re z=1/2\\).",
      "from": [
        "match"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": []
    },
    {
      "id": "partial",
      "kind": "claim",
      "label": "The extremal half-plane",
      "text": "For an integral representation of positive rank the least exponent is \\(W/2\\). Omit a finite set containing every place that is not good and remove the pole factor prescribed by the multiplicity of \\(\\chi_\\ell^{\\lfloor W/2\\rfloor}\\). The numerator has zeros in \\(\\Re s>W/2\\) only on \\(\\Re s=(W+1)/2\\), with the corresponding zero count and prime sum estimate.",
      "from": [
        "weights"
      ],
      "refs": [
        "X129495N00006"
      ],
      "parts": [
        1,
        2
      ]
    },
    {
      "id": "piece",
      "kind": "claim",
      "label": "One arithmetic weight",
      "text": "Suppose every composition factor of \\(U\\) occurs in the integral representation with the same weight \\(w\\). After omitting also the places of ramification of \\(U\\), the prescribed scale, correction and gamma data give a unique entire completion of order at most one with reflection and zeros only on \\(\\Re s=(w+1)/2\\).",
      "from": [
        "weights"
      ],
      "refs": [
        "X129495N00006"
      ],
      "parts": [
        3
      ]
    },
    {
      "id": "invariants",
      "kind": "claim",
      "label": "Completion from inertia invariants",
      "text": "Under the integral geometric Frobenius polynomial hypothesis use the actual inertia invariants away from \\(\\ell\\) and a finite correction at \\(\\ell\\). After removing Tate poles the completion in \\(z=s-w/2\\) is entire with zeros only on \\(\\Re z=1/2\\), even without semisimplicity.",
      "from": [
        "inverse"
      ],
      "refs": [
        "X129495N00006"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "companions",
      "kind": "claim",
      "label": "Arithmeticity and companions",
      "text": "For continuous finitely ramified \\(U\\), geometricity of every irreducible factor is equivalent to arithmeticity. Equivalently, after a nonnegative cyclotomic twist its trace plus an auxiliary trace equals the trace of an integral representation. Such arithmetic \\(U\\) have semisimple geometric companions at every coefficient prime, and zeros of the product of pure completions lie on the respective weight lines.",
      "from": [
        "traces"
      ],
      "refs": [
        "X129495N00006"
      ],
      "parts": [
        7
      ]
    },
    {
      "id": "isobaric",
      "kind": "claim",
      "label": "An algebraic isobaric family",
      "text": "The matching isobaric family on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) is unique up to isomorphism. Each irreducible constituent is pure and matches a cuspidal family. The full comparison includes the realization retaining monodromy, filtrations, fixed vector criteria and archimedean data.",
      "from": [
        "match"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": [
        5
      ]
    },
    {
      "id": "serre",
      "kind": "claim",
      "label": "The Serre zero line",
      "text": "For pure geometric \\(\\rho\\) of weight \\(w\\), the entire completion with Tate poles removed has zeros only on \\(\\Re s=(w+1)/2\\). Its reflection uses the Artin conductor, and the equation omitting the conductor power relates \\(\\rho\\) at \\(s\\) to \\(\\rho^\\vee\\) at \\(1-s\\).",
      "from": [
        "translate"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "twists",
      "kind": "claim",
      "label": "Twists and summands",
      "text": "Every subquotient of \\(H^i_\\ell\\) twisted by \\(\\chi_\\ell^{-t}\\) has weight \\(i+2t\\) and zero line \\(\\Re s=(i+1)/2+t\\). The whole twisted degree admits a signed reflection. The specified projector images share their comparison wherever the action is idempotent at fixed complex coefficient embedding, and motivic tensor products add weights.",
      "from": [
        "degree"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        8,
        9
      ]
    },
    {
      "id": "mixed",
      "kind": "claim",
      "label": "Pure graded pieces",
      "text": "Cohomology with coefficients \\(j_!\\mathbb Q_\\ell\\) has a unique weight filtration independent of \\(\\iota\\). Its graded pieces have pure automorphic systems, the corresponding zero lines and semisimple companions. A finite list of cuspidal systems accounts for all degrees with the stated bounds and alternating multiplicities.",
      "from": [
        "schemes"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        10
      ]
    }
  ],
  "G022": [
    {
      "id": "galois",
      "kind": "concept",
      "label": "Geometric representations",
      "text": "For a number field \\(F\\) take a continuous finitely ramified \\(\\rho\\colon G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) de Rham above \\(\\ell\\). Fix any compatible local Langlands data and an isomorphism \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Allow rank zero and extensions between constituents.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "schemes",
      "kind": "concept",
      "label": "Geometric cohomology",
      "text": "Independently choose a number field \\(F\\) and consider geometric étale cohomology \\(H^i_\\ell(X)\\) of smooth proper \\(X/F\\) with \\(\\mathbb Q_\\ell\\) coefficients. For an open immersion \\(j\\colon U\\hookrightarrow X\\) with \\(X/F\\) separated of finite type use coefficients \\(j_!\\mathbb Q_\\ell\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "motives",
      "kind": "concept",
      "label": "Projectors and twists",
      "text": "For a smooth projective \\(X\\) over a subfield \\(k\\subseteq\\overline{\\mathbb Q}\\) and characteristic-zero coefficients \\(E\\), consider a homological motive \\((X,p,t)\\) with algebraic projector \\(p\\) and twist \\(t\\in\\mathbb Z\\). In a Galois realization the twist multiplies the action by \\(\\chi_\\ell^{-t}\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "match",
      "kind": "step",
      "label": "Compare Frobenius spectra",
      "text": "Apply Galois to automorphic reciprocity to \\(\\rho\\) and its geometric graded pieces. Matching compares the spectrum of geometric Frobenius via \\(\\iota\\) with the unramified parameter at every Weil element of degree \\(-1\\) almost everywhere.",
      "from": [
        "galois"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": []
    },
    {
      "id": "filtration",
      "kind": "step",
      "label": "Pass to graded pieces",
      "text": "For every \\(g\\in G_F\\), a basis adapted to a stable filtration makes \\(\\rho(g)\\) block triangular, so its characteristic polynomial is the product of those of the graded pieces. The local sum comparison identifies the corresponding isobaric parameters at every finite place. Off-diagonal blocks of monodromy can increase the ranks of its powers.",
      "from": [
        "match"
      ],
      "refs": [
        "X129219N00005",
        "X129495N00010"
      ],
      "parts": []
    },
    {
      "id": "retract",
      "kind": "step",
      "label": "Split a projective modification",
      "text": "For smooth proper \\(X/F\\) a smooth projective modification gives Galois-equivariant pullback \\(s\\) and pushforward \\(t\\) with \\(ts=1\\). The idempotent \\(st\\) realizes \\(H^i_\\ell(X)\\) as a summand of projective cohomology, using one projective source for all degrees and primes.",
      "from": [
        "schemes"
      ],
      "refs": [
        "X128696N00002",
        "X129495N00017"
      ],
      "parts": []
    },
    {
      "id": "traces",
      "kind": "step",
      "label": "Compute the image trace",
      "text": "If \\(p\\) is a projector commuting with geometric Frobenius \\(\\Phi_v\\), then \\(\\operatorname{tr}(\\Phi_v^m\\mid\\operatorname{im}p)=\\operatorname{tr}(p\\Phi_v^m)\\). The cohomological theorem compares the composite traces for correspondences almost everywhere away from \\(\\ell\\). In the smooth projective case with finite étale second arrow and an integral extension at \\(v\\), incidence counts give the alternating traces for sufficiently large powers.",
      "from": [
        "schemes"
      ],
      "refs": [
        "X129495N00017",
        "X070928N00017"
      ],
      "parts": []
    },
    {
      "id": "kunneth",
      "kind": "step",
      "label": "Add weights by Künneth",
      "text": "For motives over number fields with number field coefficients, take the cohomological comparison for their projector images at a fixed complex coefficient embedding. Künneth realizes the tensor product by external cup product. Multiplying geometric Frobenius eigenvalues of weights \\(a\\) and \\(b\\) gives weight \\(a+b\\).",
      "from": [
        "motives",
        "traces"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": []
    },
    {
      "id": "isobaric",
      "kind": "claim",
      "label": "The unique isobaric match",
      "text": "An algebraic isobaric family \\(\\psi\\) on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) matches \\(\\rho\\) uniquely up to isomorphism. Every irreducible constituent is geometric, pure of integral weight and matched by a cuspidal family. For pure \\(\\rho\\) of weight \\(w\\) all central exponents can be taken equal to \\(-w/2\\).",
      "from": [
        "match"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "monodromy",
      "kind": "claim",
      "label": "Monodromy and local compatibility",
      "text": "For attached Weil–Deligne data \\((D,N)\\) and \\(\\psi_v=(D_v,N_v)\\), the Weil characters agree via \\(\\iota\\) and \\(\\operatorname{rank}N_v^j\\le\\operatorname{rank}N^j\\) for \\(j\\ge0\\). Equality for every \\(j\\) characterizes agreement after Frobenius semisimplification. A separate automorphic realization retains \\(N\\), and the comparison includes filtrations, fixed vector criteria and Hodge–Tate weights.",
      "from": [
        "filtration"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "pure",
      "kind": "claim",
      "label": "Pure Serre factors",
      "text": "Suppose all geometric Frobenius roots have modulus \\(q_v^{w/2}\\) via \\(\\iota\\) for every lift at infinitely many places, for one \\(w\\in\\mathbb Z\\). The Serre factors agree with the automorphic ones. The entire completion with Tate poles removed satisfies reflection and has zeros only on \\(\\Re s=(w+1)/2\\).",
      "from": [
        "match"
      ],
      "refs": [
        "X129495N00010"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "degrees",
      "kind": "claim",
      "label": "Smooth proper degrees",
      "text": "For smooth proper \\(X/F\\) the ranks in each degree are independent of \\(\\ell\\), and the isobaric parameters and local factors agree even at bad places. Every subquotient of the twist of degree \\(i\\) by \\(t\\) is geometric and pure of weight \\(i+2t\\). Irreducible subquotients recur at all coefficient primes.",
      "from": [
        "retract"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        5
      ]
    },
    {
      "id": "summands",
      "kind": "claim",
      "label": "Compatible projector images",
      "text": "Over a number field \\(k\\subseteq\\overline{\\mathbb Q}\\) take an \\(E\\)-linear combination of the specified proper correspondences on smooth proper \\(X/k\\), with \\(E\\) a number field. Idempotence in degree \\(i\\) for one pair \\((\\ell,\\jmath)\\) suffices for a common comparison wherever idempotent in that degree with fixed twist and fixed \\(\\iota\\circ\\jmath\\) for \\(\\jmath\\colon E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\). Idempotents of \\(E[\\operatorname{End}_F(X)]\\) act idempotently in all realizations for smooth proper \\(X/F\\).",
      "from": [
        "traces"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "category",
      "kind": "claim",
      "label": "Homological motives",
      "text": "For any \\(k\\subseteq\\overline{\\mathbb Q}\\) and characteristic-zero field \\(E\\), the projective homological motives form an idempotent complete rigid symmetric \\(E\\)-linear tensor category. Over number fields smooth proper schemes also give objects by the projective retraction.",
      "from": [
        "motives",
        "retract"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        7
      ]
    },
    {
      "id": "tensor",
      "kind": "claim",
      "label": "Automorphic tensor products",
      "text": "For number fields \\(k,E\\) and each complex embedding of \\(E\\), the unique finitely supported isobaric sums by weight satisfy \\(A_w(M\\otimes N)=\\sum_a A_a(M)\\boxtimes A_{w-a}(N)\\). Duality reverses weights and a twist by \\(t\\) adds \\(2t\\).",
      "from": [
        "kunneth"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        8
      ]
    },
    {
      "id": "open",
      "kind": "claim",
      "label": "Weights for open subschemes",
      "text": "Cohomology with coefficients \\(j_!\\mathbb Q_\\ell\\) has a unique weight filtration independent of \\(\\iota\\), with pure automorphic systems and semisimple companions on the graded pieces. A common finite list of cuspidal systems gives alternating multiplicities independent of \\(\\ell,\\iota\\). For the specified equivariant projector images on proper \\(X\\) these multiplicities may depend on the complex coefficient embedding.",
      "from": [
        "schemes"
      ],
      "refs": [
        "X129495N00017"
      ],
      "parts": [
        9
      ]
    }
  ],
  "G023": [
    {
      "id": "sums",
      "kind": "concept",
      "label": "Cuspidal constituents",
      "text": "Over a number field \\(F\\), take finite multisets \\(A,B\\) of complex cuspidal representations of general linear groups over \\(\\mathbb A_F\\), allowing repetitions and empty sums. Write \\(x\\) for the real exponent making \\(\\pi\\otimes|\\det|^{-x}\\) unitary. The polar multiset \\(P_A\\) counts \\(z\\) once per occurrence of \\(\\nu_{-z}=|\\cdot|^{-z}\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "source",
      "kind": "concept",
      "label": "Restrictions of scalars",
      "text": "Take isobaric inputs of ranks \\(n_i\\) over finitely many extensions \\(E_i/F\\). In \\(\\widehat H=\\prod_{i,t}\\mathrm{GL}_{n_i}(\\mathbb C)\\), the Galois group \\(G_F\\) permutes the embeddings \\(t:E_i\\hookrightarrow_F\\bar F\\), as does the Weil group \\(W_F\\) through \\(G_F\\). Write \\(\\widehat H_u\\) for the product of the corresponding unitary groups.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "joint",
      "kind": "concept",
      "label": "Closed joint image",
      "text": "For a Langlands datum satisfying the global axioms, take a finite tuple of continuous unitary parameters over \\(F\\). Let \\(\\Gamma\\) be the closure of the joint image and \\(g_v\\) the joint class of a degree \\(-1\\) Frobenius at a finite place \\(v\\) of residue cardinality \\(q_v\\).",
      "from": [],
      "refs": [
        "X009173N00020"
      ],
      "parts": []
    },
    {
      "id": "geometric",
      "kind": "concept",
      "label": "Geometric \\(\\ell\\)-adic representations",
      "text": "A representation of \\(G_F\\) over \\(\\overline{\\mathbb Q}_\\ell\\) is geometric if it is continuous, finitely ramified and de Rham above \\(\\ell\\). Matching an automorphic family via a coefficient isomorphism means equality of Frobenius spectra at almost every finite place.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "shift",
      "kind": "step",
      "label": "Shift the unitary factors",
      "text": "In the standard and pair theorem a constituent of real exponent \\(x\\) translates the unitary variable to \\(s+x\\). Tensoring two such factors adds their exponents. Multiplication of the completed factors adds their meromorphic orders.",
      "from": [
        "sums"
      ],
      "refs": [
        "X129495N00004"
      ],
      "parts": []
    },
    {
      "id": "orders",
      "kind": "step",
      "label": "Separate zeros from poles",
      "text": "For \\(x=1/2-\\operatorname{Re}s\\) only the exponent-\\(x\\) part \\(A_x\\) contributes to the zero order after clearing poles. The order of \\(\\Lambda_A\\) at \\(s\\) is the order for \\(A_x\\) minus the multiplicities of \\(s\\) and \\(s-1\\) in \\(P_A\\).",
      "from": [
        "shift"
      ],
      "refs": [
        "X128803N00029"
      ],
      "parts": []
    },
    {
      "id": "norms",
      "kind": "step",
      "label": "Identify the norm characters",
      "text": "For a global parameter \\(\\phi\\) realizing unitary inputs and a continuous \\(r:\\widehat H_u\\rtimes G_F\\to U(m)\\), the lift and distribution theorem counts \\(\\nu_{-it}\\) in \\(r\\circ\\phi\\) with multiplicity \\(m(t)\\). Its value \\(q_v^{it}\\) on geometric Frobenius yields the term \\(m(t)X^{1+it}/(1+it)\\) in the prime sum weighted by \\(\\log q_v\\).",
      "from": [
        "source"
      ],
      "refs": [
        "X129495N00011",
        "X128929N00004"
      ],
      "parts": []
    },
    {
      "id": "average",
      "kind": "step",
      "label": "Average the characters",
      "text": "For a finite-dimensional continuous unitary representation of \\(\\Gamma\\), compose with the joint parameter and apply the prime sum for the corresponding unitary family. Partial summation eliminates nonzero frequencies, leaving the dimension of the fixed space, which is the Haar integral of the character. Character approximation gives the law for continuous class functions.",
      "from": [
        "joint"
      ],
      "refs": [
        "X128613N00009"
      ],
      "parts": []
    },
    {
      "id": "product",
      "kind": "claim",
      "label": "Rankin–Selberg products",
      "text": "For compatible local Langlands data an isobaric family determines its sum. A unique sum \\(A\\boxtimes B\\) realizes the tensor parameters at every place, with exponents \\(U_A+U_B\\). The finite Rankin–Selberg factors of each cuspidal pair agree with the tensor factors for every continuous nontrivial additive character.",
      "from": [
        "sums"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "completion",
      "kind": "claim",
      "label": "Continuation and reflection",
      "text": "Including the archimedean factors, multiply \\(\\Lambda_A(s)\\) by \\(\\prod_{z\\in P_A}(s-z)(s-1-z)\\). The resulting entire function has order at most one and reflects to the dual at \\(1-s\\) with multiplier \\(W_A C_A^{1/2-s}\\), where \\(C_A\\) is the conductor.",
      "from": [
        "shift"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "zeros",
      "kind": "claim",
      "label": "Zero lines and cancellation",
      "text": "Each exponent \\(x\\) gives infinitely many zeros on \\(\\operatorname{Re}s=1/2-x\\), and cancellation of a predicted pole requires exponents differing by \\(1/2\\). The standard and pair theorem also gives the cuspidality test for tensor products and the classical Riemann hypothesis for \\(\\zeta(s)\\).",
      "from": [
        "orders",
        "sums"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "lift",
      "kind": "claim",
      "label": "Lifts and their exponents",
      "text": "A continuous representation of \\(\\widehat H\\rtimes G_F\\) or \\(\\widehat H\\rtimes W_F\\), holomorphic on \\(\\widehat H\\) and semisimple in the Weil case, gives a unique isobaric lift up to isomorphism. Its local parameters include monodromy. In the Galois form the trace on the diagonal blocks recovers the output exponents. In the Weil form use the eigenvalue moduli of \\(r(b(\\lambda(w)),w)\\), including the Weil coordinate.",
      "from": [
        "source"
      ],
      "refs": [],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "adic",
      "kind": "claim",
      "label": "Geometric Weil lifts",
      "text": "Suppose a matching semisimple geometric input section is given via \\(\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). The Weil lift has a semisimple geometric match precisely for type \\(A_0\\), meaning that its defining representation has archimedean trace a sum of characters \\(z^a\\bar z^b\\) with \\(a,b\\in\\mathbb Z\\).",
      "from": [
        "source",
        "geometric"
      ],
      "refs": [],
      "parts": [
        6
      ]
    },
    {
      "id": "poles",
      "kind": "claim",
      "label": "Poles of unitary lifts",
      "text": "For the output \\(Y\\), the orders at \\(it\\) and \\(1+it\\) both equal \\(-m(t)\\) and there are no other poles. All zeros lie on \\(\\operatorname{Re}s=1/2\\). The weighted prime sum of the lifted traces has error \\(O(\\sqrt X\\log^2 X)\\) after subtracting the norm character terms.",
      "from": [
        "norms"
      ],
      "refs": [],
      "parts": [
        7
      ]
    },
    {
      "id": "haar",
      "kind": "claim",
      "label": "Joint Sato–Tate law",
      "text": "The classes \\(g_v\\) for \\(q_v\\le X\\) have Haar distribution with weights \\((\\log q_v)/(q_v\\log X)\\). Equal weights give the same law exactly when no continuous character of \\(\\Gamma\\) pulls back to \\(\\nu_{-it}\\) for \\(t\\ne0\\). Under this condition the classification criteria apply to each cuspidal projection.",
      "from": [
        "average"
      ],
      "refs": [
        "X013115N00037"
      ],
      "parts": [
        8
      ]
    },
    {
      "id": "comparison",
      "kind": "claim",
      "label": "Comparison of Langlands data",
      "text": "For the same tuple, two Langlands data give a common component field and a bijection of conjugacy classes preserving characters, Haar integrals and Frobenius almost everywhere. One global conjugation suffices for a rigid individual image or a joint image with trivial central isogeny kernel.",
      "from": [
        "joint"
      ],
      "refs": [
        "X128791N00005",
        "X128623N00002"
      ],
      "parts": [
        9
      ]
    },
    {
      "id": "phases",
      "kind": "claim",
      "label": "Geometric Frobenius phases",
      "text": "After any coefficient embedding into \\(\\mathbb C\\), pair the geometric representation with the cyclotomic character and take the fiber at \\(1\\) in the Zariski closure. Frobenius phases have the equal-weight Haar law in every maximal compact subgroup of this fiber. This includes degree \\(i\\) étale cohomology of smooth projective varieties of pure dimension, with weight \\(i\\).",
      "from": [
        "geometric"
      ],
      "refs": [],
      "parts": [
        10
      ]
    }
  ],
  "G024": [
    {
      "id": "maass",
      "kind": "concept",
      "label": "Rank two Hecke data",
      "text": "Over a number field \\(F\\), the normalized Hecke polynomials of a cuspidal \\(\\mathrm{GL}_2\\) eigenform are compared with arithmetic Frobenius on \\(r\\colon G_F\\to\\mathrm{GL}_2(\\mathbb C)\\). At each prime away from the level the desired polynomial is \\((X-\\alpha_v)(X-\\beta_v)\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "artin",
      "kind": "concept",
      "label": "Isobaric sums of Artin type",
      "text": "For any \\(n\\ge0\\), a unitary isobaric sum on \\(\\mathrm{GL}_n(\\mathbb A_F)\\) has Artin type if its archimedean Weil parameters are trivial on \\(\\mathbb C^\\times\\). Its Satake data are compared with inverse arithmetic Frobenius on a complex Artin representation \\(R\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "adic",
      "kind": "concept",
      "label": "Continuous \\(\\ell\\)-adic representations",
      "text": "Let \\(\\rho\\colon G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) be continuous. The zero-weight condition requires \\(n\\) Hodge–Tate weights, all zero, at every embedding \\(\\overline F\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "exponents",
      "kind": "step",
      "label": "Read the infinitesimal exponents",
      "text": "At a real place with weight zero and vanishing infinitesimal central character, the Laplace eigenvalue \\(1/4+t^2\\) corresponds to exponents \\(\\{it,-it\\}\\). In the classical family comparison the exponents vanish at every embedding exactly for Laplace eigenvalues \\(1/4\\) at real places and \\(1\\) at complex places.",
      "from": [
        "maass"
      ],
      "refs": [
        "X129495N00007"
      ],
      "parts": []
    },
    {
      "id": "coset",
      "kind": "step",
      "label": "Recover the Frobenius polynomial",
      "text": "Starting from agreement almost everywhere at zero exponents, average the finite representation over a Frobenius coset at a prescribed good place. The first two power sums give \\(\\operatorname{tr}A=\\alpha_v+\\beta_v\\) and \\(\\det A=\\alpha_v\\beta_v\\ne0\\) for this average \\(A\\). Right multiplication by inertia preserves the average, so inertia acts trivially.",
      "from": [
        "exponents"
      ],
      "refs": [
        "X103283N00003"
      ],
      "parts": []
    },
    {
      "id": "sen",
      "kind": "step",
      "label": "Pass to finite inertia",
      "text": "Apply the local Sen criterion to all coefficient embeddings. The weight-zero bases give an open subgroup of inertia acting trivially at every prime above \\(\\ell\\). Conversely finite inertia image gives an unramified restriction after a finite local extension.",
      "from": [
        "adic"
      ],
      "refs": [
        "X128537N00009"
      ],
      "parts": []
    },
    {
      "id": "kernel",
      "kind": "step",
      "label": "Find an open kernel",
      "text": "Assume also that \\(\\rho\\) is unramified outside finitely many primes. The global trace argument applied to the normal core of \\(\\ker\\rho\\) in \\(G_{\\mathbb Q}\\) makes the matrix coefficients invariant under an open subgroup. Thus \\(\\ker\\rho\\) is open, and compactness gives finite index.",
      "from": [
        "sen"
      ],
      "refs": [
        "X069567N00002"
      ],
      "parts": []
    },
    {
      "id": "joint",
      "kind": "claim",
      "label": "The two component theorems",
      "text": "The joint assertion is the conjunction of the rank two Maass theorem and the arbitrary-rank Artin and weight-zero theorem, with their original hypotheses and converses. Their Frobenius conventions agree for \\(R=r^\\vee\\), since \\(r^\\vee(g_v^{-1})={}^{t}r(g_v)\\).",
      "from": [
        "maass",
        "artin",
        "adic"
      ],
      "refs": [
        "X129495N00007",
        "X129495N00015"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "rational",
      "kind": "claim",
      "label": "Even representations over \\(\\mathbb Q\\)",
      "text": "At eigenvalue \\(1/4\\) a weight-zero Maass cusp eigenform on \\(\\Gamma_0(N)\\) with character \\(\\chi\\) gives an even irreducible Artin representation, with polynomial \\(X^2-a_pX+\\chi(p)\\) for \\(p\\nmid N\\). Every such representation arises from a unique normalized newform.",
      "from": [
        "exponents"
      ],
      "refs": [
        "X129495N00007"
      ],
      "parts": [
        2
      ]
    },
    {
      "id": "ramification",
      "kind": "claim",
      "label": "Matching and least level",
      "text": "The zero exponent equations give an irreducible finite-image match everywhere off the principal congruence level, with the converse for smooth compact-finite eigenforms. For classical Hecke eigenfamilies attached to a fixed irreducible \\(r\\) and a fixed compatible weight, the least \\(K_1\\) level is the Artin conductor and the matching eigenfamilies there span one line.",
      "from": [
        "coset"
      ],
      "refs": [
        "X129495N00007"
      ],
      "parts": [
        3
      ]
    },
    {
      "id": "complex",
      "kind": "claim",
      "label": "The complex Artin correspondence",
      "text": "Over number subfields of \\(\\overline{\\mathbb Q}\\) the Artin representations up to conjugacy correspond to unitary sums of Artin type. Finite parameters have zero monodromy and agree even at ramified places. The completion after removal of its poles is entire with all zeros on \\(\\Re s=1/2\\).",
      "from": [
        "artin"
      ],
      "refs": [
        "X129495N00015"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "finite",
      "kind": "claim",
      "label": "The finite image criterion",
      "text": "In every rank, finite image is equivalent to finite ramification together with zero Hodge–Tate weights at every embedding. Semisimplicity is a consequence. The equivalence of zero weights with finite inertia image above \\(\\ell\\) holds without finite ramification.",
      "from": [
        "kernel",
        "sen"
      ],
      "refs": [
        "X129495N00015"
      ],
      "parts": [
        5
      ]
    },
    {
      "id": "comparison",
      "kind": "claim",
      "label": "Change of coefficients",
      "text": "Fix \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). For a geometric semisimple \\(\\rho\\) matching an isobaric family by inverse Frobenius spectra almost everywhere, finite image is equivalent to a unitary realization of Artin type and to a corresponding continuous complex \\(R=\\iota\\rho\\).",
      "from": [
        "artin",
        "adic"
      ],
      "refs": [
        "X129495N00015"
      ],
      "parts": [
        6
      ]
    }
  ],
  "G025": [
    {
      "id": "theta",
      "kind": "concept",
      "label": "Large theta models",
      "text": "A large linear model \\(L\\) distinguishes bundles in finite powers of an abelian group \\(M\\) and permits simultaneous lifts through extensions. Its theta datum gives a family \\(\\Theta(t)\\) of bundles with height and congruence bounds at the prime divisors.",
      "from": [],
      "refs": [
        "X011158N00019",
        "X018143N00002",
        "X030850N00008"
      ],
      "parts": []
    },
    {
      "id": "elliptic",
      "kind": "concept",
      "label": "The elliptic line",
      "text": "Over an algebraically closed field \\(k\\) of characteristic different from two, use \\((1,x,x^2,y)\\) on \\(y^2=x^3-x\\) and \\((0,0,1,0)\\) at infinity to define the line \\(\\lambda\\). With compatible scalars, a point \\(P\\) pulls bundles on this curve back to subobjects in powers of \\(M\\).",
      "from": [],
      "refs": [
        "X018259N00003",
        "X018259N00010",
        "X018259N00011"
      ],
      "parts": []
    },
    {
      "id": "flow",
      "kind": "concept",
      "label": "Lie flow covers",
      "text": "Equip the large model with compatible scalars, sheaves and places. A Lie flow \\(Z\\) with position \\(a\\), compact kernel \\(K\\) and central splitting \\(b\\) acts on a cover field by translating \\(\\Theta(t)\\) to \\(\\Theta(t+a(z))\\). Rational points have all pullbacks in this field and \\(P\\lambda\\) a bundle.",
      "from": [],
      "refs": [
        "X013464N00010",
        "X015814N00021",
        "X003290N00001",
        "X003290N00037",
        "X030850N00011"
      ],
      "parts": []
    },
    {
      "id": "orders",
      "kind": "step",
      "label": "Compare Frobenius families",
      "text": "At all but finitely many primes, the two Frobenius elements from any two such families are conjugate to periods at a common unramified place. Their positions both equal \\(\\log p\\), so the periods agree. The remaining Euler factors are nonvanishing at \\(1/2-it\\), leaving the vanishing order unchanged.",
      "from": [
        "flow"
      ],
      "refs": [
        "X046615N00003",
        "X040625N00008",
        "X040625N00009",
        "X003360N00003"
      ],
      "parts": []
    },
    {
      "id": "realize",
      "kind": "step",
      "label": "Realize the cover",
      "text": "A slope-preserving extension realizes the cover by a curve with a spectrum. For an irreducible unitary representation \\(\\rho\\) of \\(K\\) and \\(t\\in\\mathbf R\\), the spectral multiplicity at \\((\\operatorname{tr}\\rho,t)\\) is the order at \\(1/2-it\\) for the Euler factors of \\(z\\mapsto\\rho(b(-a(z))z)\\).",
      "from": [
        "theta",
        "flow",
        "orders"
      ],
      "refs": [
        "X050484N00002",
        "X040625N00010"
      ],
      "parts": []
    },
    {
      "id": "compare",
      "kind": "step",
      "label": "Transfer the curve pairing",
      "text": "For any Hilbert space \\(H\\) of point classes, approximation by commuting pairs gives a dense image for the comparison isometry into the space of the realizing curve. Completeness makes this isometry onto. Its inverse transports the curve pairing to \\(H\\), where sharp approximations give the mixed section volume formula.",
      "from": [
        "elliptic",
        "realize"
      ],
      "refs": [
        "X040625N00002",
        "X053888N00002",
        "X053886N00005",
        "X040625N00011",
        "X040625N00018"
      ],
      "parts": []
    },
    {
      "id": "separate",
      "kind": "step",
      "label": "Separate the supports",
      "text": "For a realizing curve with sites \\(A\\), reserve disjoint countable sets outside \\(A\\) for the entries of a tuple. Moving sharp approximations there preserves classes and heights. A single permutation moves the union of these sets and \\(A\\) off itself.",
      "from": [
        "flow"
      ],
      "refs": [
        "X041400N00001",
        "X082506N00002"
      ],
      "parts": []
    },
    {
      "id": "vectors",
      "kind": "step",
      "label": "Construct isotropic classes",
      "text": "In characteristic zero the hard flag estimates produce isotropic data at each positive spectral multiplicity. Passing to point classes gives enough independent vectors for the prescribed character and frequency or for the conjugate character and opposite frequency.",
      "from": [
        "theta",
        "flow"
      ],
      "refs": [
        "X024431N00001",
        "X024431N00002",
        "X081042N00006",
        "X055167N00003"
      ],
      "parts": []
    },
    {
      "id": "example",
      "kind": "step",
      "label": "Build a torsion-free model",
      "text": "A separate construction gives a large theta model satisfying the hard flag estimates with torsion-free \\(M\\). This forces characteristic zero for the scalar field, and the real translation flow gives a cover with the theta field itself.",
      "from": [
        "theta"
      ],
      "refs": [
        "X053090N00002"
      ],
      "parts": []
    },
    {
      "id": "scalars",
      "kind": "claim",
      "label": "Existence of scalars",
      "text": "If \\(2v\\ne0\\) for some \\(v\\in M\\), a large theta model admits scalars over a ground field \\(k\\) with a chosen \\(i_k^2=-1\\). Each scalar graph is a bundle of height zero fixed by all site permutations.",
      "from": [
        "theta"
      ],
      "refs": [
        "X040625N00023",
        "X081731N00002"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "presentations",
      "kind": "claim",
      "label": "Presentations of addition",
      "text": "Every bundle \\(B\\) on the elliptic curve, including \\(\\lambda\\), admits a presentation. A fixed matrix tests membership in \\(B(p+q)\\) by the sum of the column and row conditions from two auxiliary bundles at \\(p\\) and \\(q\\).",
      "from": [
        "elliptic"
      ],
      "refs": [
        "X018259N00013",
        "X041401N00001",
        "X082506N00002"
      ],
      "parts": [
        2
      ]
    },
    {
      "id": "rational",
      "kind": "claim",
      "label": "Rational points and sums",
      "text": "The line \\(P\\lambda\\) determines \\(P\\). Commuting additive endomorphisms satisfying \\(y^2=x^3-x\\) give rational points when their graphs are bundles in the cover field. Rational points with lines supported on disjoint sets of sites have a unique rational sum, and turns, site permutations and translations preserve rationality.",
      "from": [
        "elliptic",
        "flow"
      ],
      "refs": [
        "X015828N00007",
        "X081731N00002"
      ],
      "parts": [
        3
      ]
    },
    {
      "id": "height",
      "kind": "claim",
      "label": "Heights and point classes",
      "text": "The canonical height limit exists for rational points. Their classes in a complex Hilbert space add for independent sums, with height cross term \\(2\\operatorname{Re}\\langle c(P),c(Q)\\rangle\\). Translation acts by \\(T_z=e^{a(z)/2}U_z\\) for a unitary right action \\(U\\), and classes with commuting coordinates span densely in every such space.",
      "from": [
        "elliptic",
        "flow",
        "compare"
      ],
      "refs": [
        "X040625N00002",
        "X081731N00002"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "bounds",
      "kind": "claim",
      "label": "Spectral multiplicity bounds",
      "text": "The cup product estimate bounds the dimension of the space of tuples \\(U_zv_j=\\sum_l\\pi(z)_{jl}v_l\\) by the unique order \\(m(\\pi)\\) for \\(\\pi(z)=e^{ita(z)}\\rho(b(-a(z))z)\\). Their entries span densely as \\(\\pi\\) varies. The trivial representation of \\(K\\) yields the completed zeta bound for the \\(T_z\\) eigenspaces.",
      "from": [
        "realize",
        "compare"
      ],
      "refs": [
        "X040625N00012",
        "X047128N00009"
      ],
      "parts": [
        5
      ]
    },
    {
      "id": "sharp",
      "kind": "claim",
      "label": "Simultaneous sharp approximation",
      "text": "A realizing curve exists. For every such curve one choice of sites and permutation works for all finite tuples, with pairwise independent lines at every stage. For each entry \\(u\\) the approximants satisfy \\(c(P_r)\\to u\\) and \\(\\operatorname{ht}(P_r\\lambda)/2\\to\\lVert u\\rVert^2\\) along the fixed free ultrafilter.",
      "from": [
        "realize",
        "separate"
      ],
      "refs": [
        "X040625N00010",
        "X082506N00002"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "duality",
      "kind": "claim",
      "label": "Volume and duality",
      "text": "The mixed section rank limit determines an alternating cup form up to phase. It has the form \\(\\omega(u,v)=\\langle Ju,v\\rangle\\) for an antilinear contraction commuting with \\(U\\). On \\(H_\\pi+H_{\\pi'}\\) for conjugate characters with both multiplicities equal to \\(m(\\pi)\\), \\(J\\) preserves norms and \\(J^2=-I\\), with positive order forcing sign \\(+1\\).",
      "from": [
        "compare"
      ],
      "refs": [
        "X040625N00018",
        "X040625N00021"
      ],
      "parts": [
        7,
        8
      ]
    },
    {
      "id": "equality",
      "kind": "claim",
      "label": "Equality and an example",
      "text": "In characteristic zero under the hard flag condition the cup argument yields equality for both conjugate characters and for the zeta bound. Density extends \\(J^2=-I\\) to all of \\(H\\), making \\(J\\) antiunitary. A model satisfying these hypotheses exists with cover field equal to the theta field.",
      "from": [
        "realize",
        "vectors",
        "compare",
        "example"
      ],
      "refs": [
        "X047128N00011",
        "X081731N00001",
        "X041406N00003"
      ],
      "parts": [
        9
      ]
    }
  ],
  "G026": [
    {
      "id": "representation",
      "kind": "concept",
      "label": "Galois representation",
      "text": "Let \\(K\\) be a number field and \\(G_K=\\operatorname{Gal}(\\overline K/K)\\). Fix a continuous semisimple action \\(\\rho\\) of \\(G_K\\) on a nonzero finite-dimensional \\(\\mathbb Q_\\ell\\)-space \\(V\\), unramified almost everywhere. Outside a finite set require each arithmetic Frobenius trace to be an integer of absolute value at most \\(C(\\mathrm N v)^\\theta\\), with \\(\\theta\\ge0\\).",
      "from": [],
      "refs": [
        "X003603N00008",
        "X003603N00006"
      ],
      "parts": []
    },
    {
      "id": "flags",
      "kind": "concept",
      "label": "Flags and local fibres",
      "text": "A flag on a finite nonempty set is a decreasing real filtration in its ranked lattice. The ranks are the tails of a probability law with finite second moment. At a place one can reduce a flag to a prescribed depth. This gives a local test for comparing families of flags on the quotients \\(A/\\ell^n A\\).",
      "from": [],
      "refs": [
        "X046172N00007",
        "X047183N00009",
        "X047183N00020"
      ],
      "parts": []
    },
    {
      "id": "system",
      "kind": "concept",
      "label": "Places with heights",
      "text": "A system \\(W\\) supplies places \\(\\omega\\), heights on flags and reduction maps. In residue characteristic \\(p\\) it assigns to \\(\\omega\\) a Frobenius \\(F_\\omega\\) acting on residues by the \\(p\\)th power. The existence problem asks for a single \\(W\\) on which all the constructions can be made.",
      "from": [],
      "refs": [
        "X046666N00009",
        "X046666N00003"
      ],
      "parts": []
    },
    {
      "id": "base",
      "kind": "concept",
      "label": "A base and its curve",
      "text": "A base \\(B\\) includes a theta datum, an extension by a flow and a realized curve. The crossing and thinness statements concern this curve for every base. They do not require the particular base chosen to realize the common system of places.",
      "from": [],
      "refs": [
        "X055227N00002",
        "X033542N00001",
        "X032237N00003"
      ],
      "parts": []
    },
    {
      "id": "order",
      "kind": "step",
      "label": "An integral order",
      "text": "Form the algebra \\(A=\\mathbb Z_\\ell[\\rho(G_K)]\\) inside \\(\\operatorname{End}_{\\mathbb Q_\\ell}(V)\\). Under the trace and ramification hypotheses it is finite free over \\(\\mathbb Z_\\ell\\), and the ordinary trace restricts to \\(\\tau:A\\to\\mathbb Z_\\ell\\). The constant family defined by this representation satisfies the smallness condition used in the flag comparison.",
      "from": [
        "representation"
      ],
      "refs": [
        "X051286N00001",
        "X047633N00022"
      ],
      "parts": []
    },
    {
      "id": "shtuka",
      "kind": "concept",
      "label": "Seven shtuka conditions",
      "text": "A shtuka on the representation algebra \\(A\\) assigns a flag \\(Z(s;n,t)\\) on \\(A/\\ell^n A\\) to each scale \\(s\\), precision \\(n\\) and level \\(t\\). For every positive sequence of scales these flags must form a low lattice and be generically invariant under rescaling by multipliers of exact size zero. At compatible places they must be lattices at every depth, with Frobenius conjugation and its inverse of bound zero between scales \\(p^js\\) and \\(s\\) at depth \\(s\\). The prime test requires Frobenius bound \\(\\theta a\\) for primes of size at most \\(a\\), which determines the low lattice generically, and requires unit bound zero, additive product bounds and duality of bounds under the trace pairing.",
      "from": [
        "representation",
        "flags"
      ],
      "refs": [
        "X047635N00006",
        "X047183N00023",
        "X047635N00005"
      ],
      "parts": []
    },
    {
      "id": "places",
      "kind": "step",
      "label": "Realize the places",
      "text": "Construct a base \\(B\\) of the theory of abelian motives and choose a conull set of sites on its prime divisors. Realizing a system \\(W\\) there gives a measure on places, heights of flags, Harder–Narasimhan averages of simple families and reductions. The construction supplies the scaling laws and counting estimates on this same \\(W\\).",
      "from": [
        "system"
      ],
      "refs": [
        "X105619N00001",
        "X058507N00001",
        "X051961N00001"
      ],
      "parts": []
    },
    {
      "id": "count",
      "kind": "step",
      "label": "Count bounded maps",
      "text": "For weighted digit data over finite adic quotients, choose scales and average the marked flags. The counting theorem bounds the total logarithmic cost of restricting the image of \\(1\\) to sets that guarantee the required morphisms of flags. The integral Lang argument and the construction of periods both use this estimate.",
      "from": [
        "flags"
      ],
      "refs": [
        "X051277N00001"
      ],
      "parts": []
    },
    {
      "id": "profiles",
      "kind": "step",
      "label": "Thin profiles",
      "text": "For any base \\(B\\), the square of its realized curve is wide. At every positive tolerance this gives a diagonal profile \\(\\alpha\\) with \\(n\\,m(\\alpha)=1\\) for some positive integer \\(n\\), so the thin filter is nontrivial.",
      "from": [
        "base"
      ],
      "refs": [
        "X043166N00005",
        "X032237N00012",
        "X032237N00013"
      ],
      "parts": []
    },
    {
      "id": "crossing",
      "kind": "step",
      "label": "Local crossings",
      "text": "For the curve of any base, choose a measurable kernel \\(v\\mapsto\\kappa_v\\) that is Radon away from the identity at every place. Almost everywhere the kernel satisfies the local laws, including the formula expressing the crossing length of disjointly supported tests as an integral against \\(\\kappa_v\\).",
      "from": [
        "base"
      ],
      "refs": [
        "X047519N00013",
        "X044947N00007"
      ],
      "parts": []
    },
    {
      "id": "average",
      "kind": "step",
      "label": "Average Frobenius flags",
      "text": "The scalar flag on \\(\\mathbb Z/\\ell^n\\mathbb Z\\) gives weights \\(-1,0\\) to the remainder and quotient upon division by \\(\\ell^t\\). Transport it along \\(u\\mapsto u\\rho(F_v)\\) for selected Frobenius elements in the prime window and normalize the weights proportional to \\(\\log p/p\\). Multiply each transported flag by its weight, \\(s\\) and \\(\\operatorname{rank}_{\\mathbb Z_\\ell} A\\), take the Harder–Narasimhan average on \\(W\\) and divide by \\(s\\) for \\(s>0\\).",
      "from": [
        "order",
        "places"
      ],
      "refs": [
        "X047183N00005",
        "X047633N00016",
        "X047633N00019"
      ],
      "parts": []
    },
    {
      "id": "scale",
      "kind": "claim",
      "label": "Horizontal scaling",
      "text": "Let \\(H\\) be open normal in \\(G_{\\mathbb Q}\\) and contain inertia outside a finite set \\(S\\). Take \\(H\\)-invariant height-zero flags and an \\(H\\)-invariant locally constant probability weight supported over finitely many primes \\(q\\ge5\\) outside \\(S\\cup\\{p\\}\\), where \\(p\\ge5\\) lies outside \\(S\\). At every \\(\\omega\\) above \\(p\\), for \\(s>0\\) and \\(\\sigma\\in G_{\\mathbb Q}\\), the horizontal average satisfies \\(\\operatorname{red}_{\\omega,0}Y(ps,F_\\omega^{-1}\\sigma)=\\operatorname{red}_{\\omega,0}Y(s,\\sigma)\\).",
      "from": [
        "places"
      ],
      "refs": [
        "X047184N00008",
        "X047184N00014"
      ],
      "parts": [
        3
      ]
    },
    {
      "id": "span",
      "kind": "step",
      "label": "Stabilize generators",
      "text": "For a small family at good places, assume eventual surjectivity of \\(g_i\\), commutation of its kernel with Frobenius, closedness at scale one and the stipulated equality of kernel intersections through one period. Counting gives independent lists at positive radii, with lengths bounded by the rank of the algebra. Choose a radius of maximal length and compare dimensions at larger radii to retain that one list throughout.",
      "from": [
        "places",
        "count"
      ],
      "refs": [
        "X051960N00009",
        "X047631N00008",
        "X048124N00003"
      ],
      "parts": []
    },
    {
      "id": "periods",
      "kind": "step",
      "label": "Construct periods",
      "text": "For motives at the prime two, the averaging laws on \\(W\\) and the counting estimate produce a vector used in the sign argument. The resulting periods give periodicity and a sign implication when wildness is excluded.",
      "from": [
        "places",
        "count"
      ],
      "refs": [
        "X055230N00001"
      ],
      "parts": []
    },
    {
      "id": "cover",
      "kind": "step",
      "label": "A common cover",
      "text": "For each motive at the prime two, the realization of \\(W\\) on the sites of \\(B\\) supplies a cover. It carries a real form for the given motive and a full form for an auxiliary motive.",
      "from": [
        "places"
      ],
      "refs": [
        "X061560N00002",
        "X048646N00001"
      ],
      "parts": []
    },
    {
      "id": "curves",
      "kind": "claim",
      "label": "Crossings and thinness",
      "text": "For every base the thin filter is nontrivial, and the measurable crossing kernel satisfies the local laws almost everywhere. In particular, for a nonnegative continuous compactly supported test \\(P\\) away from the identity, \\(\\operatorname{len}_v(\\alpha,P)/m(\\alpha)\\) tends along the thin filter to \\(\\int P\\,d\\kappa_v\\).",
      "from": [
        "profiles",
        "crossing"
      ],
      "refs": [
        "X032237N00003",
        "X044947N00008",
        "X044947N00007"
      ],
      "parts": [
        6
      ]
    },
    {
      "id": "compare",
      "kind": "step",
      "label": "Check the seven conditions",
      "text": "The comparison laws for the averaged flags apply to the small constant family on \\(A\\). A compatible lift in \\(G_K\\) identifies the place Frobenius with the one used by this family, so the local conjugations agree and the estimates outside exceptional sets give the required prime tests.",
      "from": [
        "average",
        "shtuka"
      ],
      "refs": [
        "X051286N00002",
        "X047635N00004"
      ],
      "parts": []
    },
    {
      "id": "sign",
      "kind": "step",
      "label": "Determine the sign",
      "text": "Apply the period theorem to the auxiliary motive first. Its full form and the unit inclusion rule out wildness, so the periods of the original motive give the sign implication. The anchored probability measure then yields places where the required constancy and the sign implication hold together.",
      "from": [
        "periods",
        "cover"
      ],
      "refs": [
        "X051963N00006",
        "X047181N00005"
      ],
      "parts": []
    },
    {
      "id": "existence",
      "kind": "claim",
      "label": "A shtuka on the order",
      "text": "For each representation satisfying the trace and ramification hypotheses, a single family \\(Z(r;n,t)\\in\\operatorname{Flag}_W(A/\\ell^nA)\\) works with the ordinary trace \\(\\tau\\). Choose it before the index and the positive sequence of scales, so all seven conditions hold for every such choice.",
      "from": [
        "compare"
      ],
      "refs": [
        "X047635N00007",
        "X047635N00006"
      ],
      "parts": [
        2
      ]
    },
    {
      "id": "lang",
      "kind": "claim",
      "label": "Integral Lang theorem",
      "text": "Under the kernel hypotheses, the same finite list \\(x_j\\) of weights \\(\\tau_j\\) works for every real radius \\(T\\). Every element of \\(B_O(T)\\cap\\ker\\widehat g\\) has a unique expression \\(\\sum_j c_jx_j\\) with \\(c_j\\in B_R(T-\\tau_j)\\), and one precision detects vanishing of \\(\\widehat g\\) on each ball.",
      "from": [
        "span"
      ],
      "refs": [
        "X048655N00001",
        "X048124N00004"
      ],
      "parts": [
        4
      ]
    },
    {
      "id": "joint",
      "kind": "claim",
      "label": "One system of places",
      "text": "The same base, sites, realized system \\(W\\) and noise groups support horizontal scaling, shtuka existence, integral Lang and positivity simultaneously. In particular \\(W\\) is fixed before the number field \\(K\\), prime \\(\\ell\\) and representation \\(\\rho\\) are chosen.",
      "from": [
        "compare",
        "places",
        "span",
        "sign"
      ],
      "refs": [
        "X106106N00001",
        "X106106N00002",
        "X047631N00003"
      ],
      "parts": [
        1
      ]
    },
    {
      "id": "positive",
      "kind": "claim",
      "label": "Positivity at two",
      "text": "For a motive at the prime two, let \\(x_i\\) eventually commute with the fixed Frobenius image and satisfy the anchored bound zero after conjugation outside sets of vanishing measure. If integers \\(q_i\\) of size at most zero agree with \\(\\tau(x_i^*x_i)\\) eventually modulo \\(2^{n_i}\\) for every modulus \\(n\\), then \\(q_i\\ge0\\) eventually.",
      "from": [
        "sign"
      ],
      "refs": [
        "X048646N00002",
        "X048646N00003"
      ],
      "parts": [
        5
      ]
    }
  ],
  "G027": [
    {
      "id": "theta",
      "kind": "concept",
      "label": "Fontaine’s map",
      "text": "Fix a prime \\(p\\), let \\(E=\\overline{\\mathbb Q}_p\\) and \\(C=\\widehat E\\). Fontaine’s map \\(\\theta:A_{\\inf}=W(\\mathcal O_C^\\flat)\\to\\mathcal O_C\\) sends a Teichmüller lift \\([e]\\) to \\(e^\\sharp\\). The crystalline construction uses divided powers of \\(\\ker\\theta\\), while the de Rham construction completes after inverting \\(p\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "vectors",
      "kind": "concept",
      "label": "Invariant period spaces",
      "text": "For finite \\(K/\\mathbb Q_p\\) in \\(E\\) and continuous \\(\\rho:G_K\\to\\mathrm{GL}_n(E)\\), take \\(D_B=((E\\otimes_{\\mathbb Z_p}B)^n)^{G_K}\\) for the diagonal action. Write \\(d=[K:\\mathbb Q_p]\\) and \\(f=[K_0:\\mathbb Q_p]\\) for the degree and residue degree.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "envelope",
      "kind": "step",
      "label": "Adjoin divided powers",
      "text": "Adjoin \\(x^m/m!\\) in \\(A_{\\inf}[1/p]\\) for \\(x\\in\\ker\\theta\\) and \\(m\\ge0\\). A morphism preserving divided powers must send each generator to the corresponding divided power of the image of \\(x\\). The divided power product and sum laws make the prescribed extension multiplicative and compatible with divided powers.",
      "from": [
        "theta"
      ],
      "refs": [
        "X053988N00007"
      ],
      "parts": []
    },
    {
      "id": "operators",
      "kind": "step",
      "label": "Differentiate the polynomial variable",
      "text": "In \\(B_{\\mathrm{st}}=B_{\\mathrm{cris}}[u]\\), put \\(N=-d/du\\) and \\(\\varphi(u)=pu\\). Applying the operators to monomials gives \\(N\\varphi=p\\varphi N\\). Termwise integration makes \\(N\\) surjective and its kernel consists exactly of the constants in \\(u\\).",
      "from": [],
      "refs": [
        "X055281N00025"
      ],
      "parts": []
    },
    {
      "id": "embedding",
      "kind": "step",
      "label": "Embed semistable periods",
      "text": "The comparison uses injectivity of the crystalline map as input. Embedding the polynomial coefficients into the localized maximal period ring and evaluating \\(u\\) at the logarithm of \\([p^\\flat]/p\\) gives an injection into \\(B_{\\mathrm{dR}}\\).",
      "from": [
        "theta",
        "operators"
      ],
      "refs": [
        "X053991N00030"
      ],
      "parts": []
    },
    {
      "id": "extension",
      "kind": "step",
      "label": "Find a splitting field",
      "text": "For a de Rham representation the monodromy theorem produces a period basis fixed by an open subgroup. Passing to an open normal subgroup inside it and inside \\(G_K\\) gives a finite normal extension \\(L/K\\) over which the representation is semistable.",
      "from": [
        "vectors"
      ],
      "refs": [
        "X103773N00011"
      ],
      "parts": []
    },
    {
      "id": "basis",
      "kind": "step",
      "label": "Compare invariant bases",
      "text": "The ring comparisons, de Rham descent and monodromy give the dimension bounds and characterize equality by an invertible matrix of invariant columns. Comparing such bases after extension of the period ring also identifies the induced filtration in the de Rham case.",
      "from": [
        "embedding",
        "extension"
      ],
      "refs": [
        "X104154N00005"
      ],
      "parts": []
    },
    {
      "id": "envelope-claim",
      "kind": "claim",
      "label": "Universal crystalline thickening",
      "text": "The divided power envelope has a \\(p\\)-adically complete version \\(A_{\\mathrm{cris}}\\) mapping onto \\(\\mathcal O_C\\). It is initial among \\(p\\)-adically complete rings surjecting onto \\(\\mathcal O_C\\) with divided powers on the kernel.",
      "from": [
        "envelope"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "rings",
      "kind": "claim",
      "label": "Three period rings",
      "text": "The period \\(t\\) satisfies \\(\\varphi(t)=pt\\) and \\(g(t)=\\chi(g)t\\). Inverting \\(t\\) gives \\(B_{\\mathrm{cris}}\\), the kernel of monodromy in \\(B_{\\mathrm{st}}\\). The equivariant embedding \\(B_{\\mathrm{st}}\\hookrightarrow B_{\\mathrm{dR}}\\) places these rings inside the filtered field with \\(\\mathrm{Fil}^i=t^iB_{\\mathrm{dR}}^+\\).",
      "from": [
        "embedding",
        "operators"
      ],
      "refs": [],
      "parts": [
        2,
        3
      ]
    },
    {
      "id": "constants",
      "kind": "claim",
      "label": "Fixed rings and Frobenius",
      "text": "For finite \\(K/\\mathbb Q_p\\) the fixed rings of \\(B_{\\mathrm{dR}}\\) and \\(B_{\\mathrm{st}}\\) identify with \\(K\\) and its maximal unramified subfield \\(K_0\\), respectively. The fundamental exact sequence identifies \\(B_{\\mathrm{cris}}^{\\varphi=1}/\\mathbb Q_p\\) with \\(B_{\\mathrm{dR}}/\\mathrm{Fil}^0\\).",
      "from": [
        "theta",
        "vectors"
      ],
      "refs": [],
      "parts": [
        4,
        5
      ]
    },
    {
      "id": "dimensions",
      "kind": "claim",
      "label": "Admissibility and dimensions",
      "text": "Crystalline periods form the kernel of \\(N\\) on semistable periods. The dimension tests for crystalline, semistable and de Rham representations are \\(nf\\), \\(nf\\) and \\(nd\\), respectively, and are invariant under extension of coefficients. A representation is de Rham exactly when it is potentially semistable.",
      "from": [
        "operators",
        "basis"
      ],
      "refs": [],
      "parts": [
        6,
        7
      ]
    },
    {
      "id": "weil",
      "kind": "step",
      "label": "Descend the Weil action",
      "text": "Over a splitting field, express monodromy and the action corrected by powers of Frobenius in a basis of semistable periods. Comparing two such bases conjugates the monodromy matrix and the action of all elements of \\(G_K\\) having a degree by the same matrix.",
      "from": [
        "basis"
      ],
      "refs": [
        "X055283N00022"
      ],
      "parts": []
    },
    {
      "id": "parameter",
      "kind": "claim",
      "label": "Weil–Deligne parameters",
      "text": "An attached Weil–Deligne pair exists precisely when \\(\\rho\\) is de Rham. For such a pair, semistability is equivalent to trivial inertia, and crystallinity is equivalent to trivial inertia together with vanishing monodromy.",
      "from": [
        "weil"
      ],
      "refs": [],
      "parts": [
        8
      ]
    },
    {
      "id": "weights",
      "kind": "claim",
      "label": "Hodge–Tate multiplicities",
      "text": "For de Rham \\(\\rho\\), each embedding component of \\(D_{\\mathrm{dR}}\\) has dimension \\(n\\). Its graded dimension in degree \\(i\\) counts weight \\(i\\), using the corresponding invariants over \\(C\\) after twisting by \\(\\chi^i\\).",
      "from": [
        "basis"
      ],
      "refs": [],
      "parts": [
        9
      ]
    },
    {
      "id": "determinant",
      "kind": "step",
      "label": "Compare determinants and filtrations",
      "text": "For semistable \\(\\rho\\) and a subobject \\(M\\) of \\(D_{\\mathrm{st}}\\), choose bases adapted to the filtration on \\(KM\\) and on all de Rham invariants. Comparing minors of the period matrices bounds the Frobenius determinant on \\(M\\) in terms of the graded dimensions of \\(KM\\).",
      "from": [
        "basis"
      ],
      "refs": [
        "X054640N00029"
      ],
      "parts": []
    },
    {
      "id": "matrix",
      "kind": "step",
      "label": "Recover the coefficient matrix",
      "text": "Given compatible maps on semistable and filtered de Rham periods, apply the first map to the columns of an invariant basis \\(V\\) to form \\(Y\\). The entries of \\(YV^{-1}\\) are fixed by Frobenius, killed by monodromy and in filtration degree at least zero. The fundamental exact sequence then puts them in \\(E\\).",
      "from": [
        "basis"
      ],
      "refs": [
        "X055282N00008"
      ],
      "parts": []
    },
    {
      "id": "faithful",
      "kind": "claim",
      "label": "Weak admissibility and full faithfulness",
      "text": "For semistable \\(\\rho\\), each subobject satisfies \\(|\\det(\\varphi|_M)|_p^d\\le p^{-f h(KM)}\\), where \\(h\\) is the sum of filtration indices counted with multiplicities. Equality holds for \\(D_{\\mathrm{st}}\\). Between semistable representations, compatible period maps respecting Frobenius, monodromy and filtration arise from a unique \\(G_K\\)-equivariant linear map.",
      "from": [
        "determinant",
        "matrix"
      ],
      "refs": [],
      "parts": [
        10
      ]
    }
  ],
  "G028": [
    {
      "id": "models",
      "kind": "concept",
      "label": "Two integral matrix models",
      "text": "Let \\(A\\) be a Cartan matrix of finite type. The Chevalley model uses the rows of \\(A\\) as simple roots and the coordinate vectors as simple coroots. The split model allows any \\(\\alpha_i,\\alpha_i^\\vee\\in\\mathbb Z^J\\) with \\(\\alpha_i\\cdot\\alpha_j^\\vee=A_{ij}\\) and includes diagonal torus generators alongside the root exponentials.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "spectrum",
      "kind": "concept",
      "label": "Spherical Hecke spectrum",
      "text": "Fix a number field \\(E\\) and a finite place \\(v\\) of residue cardinality \\(q\\). A spectral parameter \\(g\\) has a plane wave whose Hecke eigenvalues can be approximated simultaneously on each finite set of operators by \\(K_v\\)-fixed unit vectors on \\(X=G(\\mathbb A_E)/G(E)\\). The invariant measure is a probability measure for Chevalley models and \\(\\sigma\\)-finite for split models.",
      "from": [],
      "refs": [
        "X008785N00014"
      ],
      "parts": []
    },
    {
      "id": "dual",
      "kind": "concept",
      "label": "Dual Lie algebra",
      "text": "The transpose \\(A^{\\mathsf T}\\) determines the relations for the simple generators \\(e_i,f_i\\) in a finite-dimensional complex Lie algebra. The elements \\([e_i,f_i]\\) form a basis of its Cartan subalgebra, with \\([[e_j,f_j],e_i]=A_{ji}e_i\\).",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "change",
      "kind": "step",
      "label": "Raise parameters by residue degrees",
      "text": "For a Chevalley model, base change along suitable extensions of sufficiently large degree takes a spectral parameter \\(g\\) at \\(v\\) to \\(g^{f(w/v)}\\) at \\(w\\) above \\(v\\). The exponent is the residue degree, acting on every coordinate.",
      "from": [
        "models",
        "spectrum"
      ],
      "refs": [
        "X046509N00005"
      ],
      "parts": []
    },
    {
      "id": "trace",
      "kind": "step",
      "label": "Apply the trace bound",
      "text": "Suppose each row of \\(A\\) has a nonzero off-diagonal entry. For these Chevalley models, the trace estimate together with base change forces the phases and the powers of \\(\\sqrt q\\) to satisfy the Arthur relations in the dual Lie algebra.",
      "from": [
        "change",
        "dual"
      ],
      "refs": [
        "X059305N00002"
      ],
      "parts": []
    },
    {
      "id": "levi",
      "kind": "step",
      "label": "Descend through Levi subgroups",
      "text": "Embed any finite Cartan matrix in one satisfying the row condition. Inducing spectral parameters from a Levi subgroup gives the Arthur assertion for the original Chevalley model. For a split model its Chevalley cover receives the parameter \\((g^{\\alpha_i^\\vee})_i\\).",
      "from": [
        "trace"
      ],
      "refs": [
        "X041984N00001"
      ],
      "parts": []
    },
    {
      "id": "translation",
      "kind": "step",
      "label": "Test a central translation",
      "text": "For a split model, let \\(\\mu\\) pair to zero with all the simple roots. The torus element of cocharacter \\(\\mu\\) at a uniformizer is central, so the Hecke sum reduces to a single unitary translation. Its plane wave eigenvalue is \\(g^\\mu\\).",
      "from": [
        "models",
        "spectrum"
      ],
      "refs": [
        "X041984N00001",
        "X008785N00014"
      ],
      "parts": []
    },
    {
      "id": "cells",
      "kind": "step",
      "label": "Compare Hecke cell counts",
      "text": "For a split model and a parameter with unit modulus on each coordinate, compare the sizes of translated Hecke cells with the squared absolute values of the plane wave. Given a nonzero invariant \\(\\sigma\\)-finite measure on \\(X\\), this comparison produces simultaneous approximate eigenvectors.",
      "from": [
        "spectrum"
      ],
      "refs": [
        "X047643N00001"
      ],
      "parts": []
    },
    {
      "id": "arthur",
      "kind": "claim",
      "label": "Arthur form on coroots",
      "text": "For each spectral \\(g\\) in either model and every choice of dual Lie data, \\(z_i=g^{\\alpha_i^\\vee}=u_iq^{d_i/2}\\) with \\(|u_i|=1\\) and \\(d_i\\in\\mathbb Z\\). A single \\(\\mathfrak{sl}_2\\)-triple with \\(h\\) in the Cartan subalgebra gives \\([h,e_i]=d_ie_i\\), and one automorphism fixing the triple scales \\(e_i,f_i\\) by \\(u_i,u_i^{-1}\\). The zero triple is allowed.",
      "from": [
        "levi"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "central",
      "kind": "claim",
      "label": "Unitary central parameters",
      "text": "For a split spectral parameter \\(g\\), the approximate eigenvector inequality gives \\(\\bigl\\lvert |g^\\mu|-1\\bigr\\rvert\\leq\\varepsilon\\) for every \\(\\varepsilon>0\\). Hence \\(|g^\\mu|=1\\) whenever \\(\\alpha_i\\cdot\\mu=0\\) for all \\(i\\).",
      "from": [
        "translation"
      ],
      "refs": [],
      "parts": [
        2
      ]
    },
    {
      "id": "unitary",
      "kind": "claim",
      "label": "The full unitary locus",
      "text": "Every parameter \\(g\\) with \\(|g_j|=1\\) for each coordinate belongs to the spherical spectrum at every finite place of every number field. For Chevalley models one induces from the empty root system, while for split models one uses the cell comparison with a nonzero invariant measure.",
      "from": [
        "cells",
        "models"
      ],
      "refs": [],
      "parts": [
        3
      ]
    },
    {
      "id": "existence",
      "kind": "claim",
      "label": "Models and dual generators",
      "text": "Every \\(A\\) of finite type admits a Chevalley model, and the standard construction for \\(A^{\\mathsf T}\\) supplies the dual Lie algebra data. Every compatible split datum also admits an integral matrix model of some finite size.",
      "from": [
        "models",
        "dual"
      ],
      "refs": [],
      "parts": [
        4
      ]
    },
    {
      "id": "linear",
      "kind": "claim",
      "label": "General linear groups",
      "text": "For each \\(r\\geq0\\) take the standard weights in \\(r+1\\) coordinates, adjacent differences as roots and coroots, and \\(E_{i,i+1},E_{i+1,i}\\) as raising and lowering matrices. This split model gives \\(\\mathrm{GL}_{r+1}(k)\\) over every field \\(k\\).",
      "from": [
        "models"
      ],
      "refs": [],
      "parts": [
        5
      ]
    },
    {
      "id": "measure",
      "kind": "claim",
      "label": "Invariant measures on split quotients",
      "text": "For every split model over every number field \\(E\\), the space \\(G(\\mathbb A_E)/G(E)\\) admits a nonzero \\(\\sigma\\)-finite Borel measure invariant under \\(G(\\mathbb A_E)\\).",
      "from": [
        "spectrum"
      ],
      "refs": [],
      "parts": [
        6
      ]
    }
  ],
  "G029": [
    {
      "id": "quotient",
      "kind": "concept",
      "label": "Adelic weak containment",
      "text": "Let \\(G\\) be a Chevalley or split matrix model over a number field \\(E\\) and \\(v\\) a finite place. For \\(\\Gamma=G(E_v)\\) consider an irreducible unitary representation \\(\\pi\\) weakly contained in the local action on \\(L^2(G(\\mathbb A_E)/G(E),m)\\). Its diagonal coefficients are uniformly approximable on compact sets by finite sums of diagonal coefficients of this action.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "generic",
      "kind": "concept",
      "label": "Whittaker functional",
      "text": "Genericity requires a complex linear functional \\(W\\) nonzero on some vector with open stabilizer. For every smooth \\(f\\) and upper unipotent \\(u\\) with simple root coordinates \\(c_i\\), it satisfies \\(W(\\pi(u)f)=\\bigl(\\prod_i\\psi_i(c_i)\\bigr)W(f)\\), where every additive character \\(\\psi_i\\) of \\(E_v\\) is nontrivial.",
      "from": [],
      "refs": [
        "X011112N00006"
      ],
      "parts": []
    },
    {
      "id": "iwahori",
      "kind": "concept",
      "label": "Iwahori fixed vector",
      "text": "Assume that one nonzero vector is fixed by all integral \\(k\\) satisfying the Iwahori condition. For each entry nonzero modulo the maximal ideal, the weight difference \\(\\lambda_a-\\lambda_b\\) must be a sum of simple roots, possibly empty.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "sign",
      "kind": "concept",
      "label": "Hecke signs",
      "text": "On a Chevalley group consider Iwahori fixed vectors \\(\\xi\\) for which the Hecke sum of each finite simple reflection acts by \\(-1\\). The decay estimate concerns precisely these vectors.",
      "from": [],
      "refs": [],
      "parts": []
    },
    {
      "id": "bound",
      "kind": "step",
      "label": "Bound ramified Hecke coefficients",
      "text": "Begin with Chevalley models in which every Cartan row has a nonzero off-diagonal entry. At fixed residue characteristic and affine Weyl position, the ramified bound controls coefficients of sign vectors in the ultrapower of the adelic action for large residue cardinality and sufficiently deep ramification. It imposes a dimension bound on the Iwahori fixed subspace in the span of their translates.",
      "from": [
        "sign"
      ],
      "refs": [
        "X060139N00017"
      ],
      "parts": []
    },
    {
      "id": "decay",
      "kind": "step",
      "label": "Pass to every Chevalley model",
      "text": "Embed the Cartan matrix into one with no isolated vertex and pass to a Levi subgroup. For every Chevalley model at every finite place, the local adelic action \\(R\\) then satisfies \\(|\\langle\\xi,R(g)\\xi\\rangle|\\leq C(1+\\ell)^N q^{-\\ell/2}\\|\\xi\\|^2\\) on the indicated vectors. Here \\(q\\) is the residue cardinality and \\(\\ell\\) is the affine Weyl length of the Iwahori double coset of \\(g\\).",
      "from": [
        "bound"
      ],
      "refs": [
        "X049027N00008"
      ],
      "parts": []
    },
    {
      "id": "vector",
      "kind": "step",
      "label": "Find the Hecke signs",
      "text": "Use the identity cover for a Chevalley model and a Chevalley cover for a split model. Irreducibility, genericity and the nonzero Iwahori fixed vector yield an automorphism of the cover for which the pulled-back action of \\(\\pi\\) has a nonzero smooth vector with all the required Hecke signs.",
      "from": [
        "quotient",
        "generic",
        "iwahori",
        "sign"
      ],
      "refs": [
        "X045991N00019"
      ],
      "parts": []
    },
    {
      "id": "transfer",
      "kind": "step",
      "label": "Transfer decay to a coefficient",
      "text": "Suppose the adelic action pulled back to the cover has the required decay after the automorphism. Weak containment then gives a nonzero vector in the span of translates of the sign vector whose coefficient has this decay on the cover. Smoothness gives a compact open subgroup of \\(\\Gamma\\) fixing this vector.",
      "from": [
        "vector"
      ],
      "refs": [
        "X045991N00019"
      ],
      "parts": []
    },
    {
      "id": "regular",
      "kind": "step",
      "label": "Compare with regular coefficients",
      "text": "Normalize Haar measure so the compact open subgroup has volume one. Its indicator is a diagonal coefficient of the left regular representation. Double coset growth and the decay bound give weak containment of the chosen coefficient in that representation, and irreducibility extends the approximation to every vector.",
      "from": [
        "transfer"
      ],
      "refs": [
        "X045991N00019"
      ],
      "parts": []
    },
    {
      "id": "cover",
      "kind": "step",
      "label": "Transfer decay through the cover",
      "text": "For a split model with any invariant \\(\\sigma\\)-finite measure \\(m\\), the comparison on fibres transfers the Chevalley estimate to the cover acting on the split quotient. The estimate survives the automorphisms used to obtain the Hecke signs.",
      "from": [
        "decay"
      ],
      "refs": [
        "X045991N00018"
      ],
      "parts": []
    },
    {
      "id": "chevalley",
      "kind": "claim",
      "label": "Temperedness for Chevalley models",
      "text": "For a Chevalley model the decay estimate applies through the identity cover with any adelically invariant probability measure. Every irreducible generic unitary representation \\(\\pi\\) weakly contained in this action and having a nonzero Iwahori fixed vector is weakly contained in the left regular representation of \\(\\Gamma\\), hence tempered.",
      "from": [
        "decay",
        "regular"
      ],
      "refs": [],
      "parts": [
        1
      ]
    },
    {
      "id": "split",
      "kind": "claim",
      "label": "Temperedness for split models",
      "text": "For a split model the same conclusion holds with any adelically invariant \\(\\sigma\\)-finite measure. An irreducible generic unitary representation \\(\\pi\\) of \\(\\Gamma\\) with a nonzero Iwahori fixed vector is tempered whenever it is weakly contained in this local action on the adelic quotient.",
      "from": [
        "cover",
        "regular"
      ],
      "refs": [],
      "parts": [
        2
      ]
    }
  ]
};
