'use strict';
// Setups, theorem statements, proof ideas and reading locations for the permanent tags.
const survey = {
  "G001": {
    "section": "15.2.1",
    "title": "Local Langlands, automorphic representations of \\(\\mathrm{GL}_n\\) and \\(\\ell\\)-adic periods",
    "lead": "For \\(\\mathrm{GL}_n(\\mathbf A_F)\\) over a number field \\(F\\), local parameters determine automorphic representations, and almost all finite parameters determine isobaric sums. The comparison with \\(\\ell\\)-adic Galois representations includes the places above \\(\\ell\\) and the weights of smooth projective cohomology.",
    "setup": [
      "Let \\(F\\) be any number field. Write \\(\\mathbf A_F\\) for its adèle ring, \\(G_F=\\operatorname{Gal}(\\overline F/F)\\) for its absolute Galois group and \\(\\mathbf A_F^\\times/F^\\times\\) for its idèle class group. A model of \\(F\\) consists of a subfield \\(k\\subseteq\\overline{\\mathbf Q}\\) and an isomorphism \\(\\sigma\\colon k\\simeq F\\). A choice of extension of \\(\\sigma\\) to the algebraic closures allows one to transport Galois representations by conjugation. For an extension of number fields the models are called compatible if the inclusions commute with the chosen isomorphisms.",
      "At a finite place \\(v\\), let \\(F_v\\) be the completion, \\(\\mathcal O_v\\) its integer ring, \\(\\mathfrak p_v\\) its maximal ideal and \\(q_v\\) its residue cardinality. A choice of prime above \\(v\\) fixes the decomposition group and its inertia subgroup \\(I_v\\). We use the Weil group \\(W_v\\) with degree measured by powers of the arithmetic Frobenius on residues. Thus a geometric Frobenius lift \\(\\Phi_v\\) has degree \\(-1\\). Write \\(\\nu^s(w)=q_v^{s\\deg w}\\) for \\(s\\in\\mathbf C\\). The phrase “almost all places” means all but finitely many.",
      "A Weil–Deligne pair \\((D,N)\\) on a finite-dimensional space consists of a Weil representation with open kernel and a nilpotent endomorphism satisfying",
      "=\\(D(w)N=q_v^{\\deg w}ND(w).\\)",
      "For the complex local correspondence the operators \\(D(w)\\) are required to be semisimple. Isomorphisms of pairs intertwine both operators. A parameter family \\(\\phi\\) of rank \\(n\\) consists of such a complex pair \\(\\phi_v\\) at each finite place and an \\(n\\)-dimensional complex representation \\(\\phi_\\tau\\) of the archimedean Weil group for each embedding \\(\\tau\\colon F\\hookrightarrow\\mathbf C\\). At a complex embedding the group is \\(\\mathbf C^\\times\\). At a real embedding it also has the coset \\(j\\mathbf C^\\times\\), where \\(j^2=-1\\) and \\(jz=\\bar z j\\). Families are compared up to isomorphism at every place and embedding.",
      "An automorphic representation of \\(\\mathrm{GL}_n(\\mathbf A_F)\\) is taken here to be an irreducible subquotient \\(V/W\\) of complex automorphic forms, with the finite adelic action and the compact group and Lie algebra actions at infinity. At a finite place, spherical means having a nonzero \\(\\mathrm{GL}_n(\\mathcal O_v)\\)-fixed vector. Satake parameters are counted with multiplicities. An irreducible representation of \\(\\mathrm{GL}_n(F_v)\\) is generic for \\(\\psi\\) if it admits a nonzero Whittaker model for the character obtained by applying \\(\\psi\\) to the sum of the first superdiagonal entries. A cuspidal representation has real exponent \\(x\\) if twisting by \\(|\\det|^{-x}\\) makes it unitary. An isobaric sum \\(A\\) is a finite multiset of positive-rank cuspidal summands. Its rank is the sum of their ranks, and it is unitary if every summand is unitary. An \\(L\\)-algebraic sum has integral infinitesimal exponents at every embedding on every summand.",
      "For analytic statements, the completed Euler product includes the archimedean factors. We write the conductor power separately. Write \\(\\Gamma_{\\mathbf R}(s)=\\pi^{-s/2}\\Gamma(s/2)\\) and \\(\\Gamma_{\\mathbf C}(s)=2(2\\pi)^{-s}\\Gamma(s)\\). The global epsilon factor is the product of the local epsilon factors. For a finite multiset \\(T\\) of real numbers put",
      "=\\(p_T(s)=\\prod_{t\\in T}(s-\\mathrm i t)(s-1-\\mathrm i t).\\)",
      "For the Galois comparisons, \\(\\ell\\) is any rational prime, \\(E=\\overline{\\mathbf Q}_\\ell\\) and \\(\\chi_{\\mathrm{cyc}}\\) is the \\(\\ell\\)-adic cyclotomic character. A geometric representation of \\(G_F\\) is a continuous representation over \\(E\\), unramified outside finitely many places and de Rham above \\(\\ell\\). For a finite extension \\(K/\\mathbf Q_\\ell\\) in \\(E\\) write \\(K_0\\) for its maximal unramified subfield. For a representation \\(\\rho\\) of \\(G_K\\) on \\(E^r\\) write \\(D_{\\mathrm{dR}}(\\rho),D_{\\mathrm{cris}}(\\rho),D_{\\mathrm{st}}(\\rho)\\) for the invariant spaces after tensoring with the respective period rings over \\(\\mathbf Q_\\ell\\). The subscript \\(1\\) on a period space indicates the component for the inclusion of the scalar field into \\(E\\).",
      "For an embedding \\(e\\colon\\overline F\\hookrightarrow E\\) the signed Hodge–Tate weights are denoted by \\(h_e\\), with the convention that \\(\\chi_{\\mathrm{cyc}}^{-1}\\) has weight one. For \\(g\\in G_K\\) write \\(j>0\\) for the inverse residue degree when \\(g^{-1}\\) acts by \\(z\\mapsto z^{\\ell^j}\\) on the residue field of \\(E\\). For a Frobenius operator with residue cardinality or positive power \\(Q\\) let \\(V_m\\) be the sum of generalized eigenspaces with eigenvalues of modulus \\(Q^{m/2}\\) under every complex embedding. Purity of weight \\(w\\) for a pair of Frobenius and monodromy operators means that the \\(V_m\\) for \\(m\\in\\mathbf Z\\) span and that monodromy induces isomorphisms",
      "=\\(N^a\\colon V_{w+a}\\xrightarrow{\\ \\sim\\ }V_{w-a}\\qquad(a\\ge0).\\)"
    ],
    "parts": [
      {
        "title": "Completions, Weil groups and reciprocity",
        "statement": [
          "Models exist for every number field, compatibly for finite extensions. Each \\(\\sigma\\) extends to an isomorphism of algebraic closures, inducing an isomorphism of Galois groups. Finite places correspond by contraction and admit compatible isomorphisms of completions. As \\(F,v\\) vary, the completions realize every \\(\\mathbf Q_p\\) and every finite extension of any field so realized. For \\(w\\) above \\(v\\) one can choose an embedding of completions extending the given inclusion of number fields and a compatible identification of algebraic closures. Every Weil element upstairs then has a unique image downstairs.",
          "The Weil group is dense in the decomposition group. Degree is well defined and additive with kernel \\(I_v\\). The elements of degree one are exactly the arithmetic Frobenius lifts, and geometric lifts exist. Changing the prime above \\(v\\) conjugates the group and preserves degree. With compatible primes, the upstairs Weil group is the intersection of the downstairs group with the upstairs Galois group. For residue degree \\(f\\) one has",
          "=\\(q_w=q_v^f,\\qquad \\deg_v(g)=f\\deg_w(g)\\quad(g\\in W_w),\\qquad [W_v:W_w]=f[I_v:I_w].\\)",
          "For inclusions of totally real models the inertia index is the ramification index and the Weil group index is the local degree.",
          "There is a unique family of surjections \\(a_v\\colon W_v\\to F_v^\\times\\) satisfying \\(|a_v(g)|_v=q_v^{\\deg g}\\) and the following norm criterion. An element \\(g\\) fixes a finite abelian extension of \\(F_v\\) pointwise if and only if \\(a_v(g)\\) is a norm from that extension. These maps commute with conjugation and carry restriction to norm. The one-dimensional smooth Weil characters are exactly the pullbacks of continuous complex characters of \\(F_v^\\times\\).",
          "The local and global Artin maps exist uniquely. In the [Deligne normalization](#X069592N00008) the local Artin map sends \\(a_v(g)\\) to the inverse class of \\(g\\) and uniformizers to arithmetic Frobenius classes. The global map agrees with the local maps at finite places, sends negative real elements to the class of complex conjugation and is trivial on positive real and complex factors. For a finite abelian extension \\(L/F\\) it induces the isomorphism",
          "=\\(\\mathbf A_F^\\times/\\bigl(F^\\times N_{L/F}\\mathbf A_L^\\times\\bigr)\\simeq\\operatorname{Gal}(L/F).\\)",
          "Every continuous homomorphism of \\(G_F\\) to a Hausdorff abelian topological group gives a continuous idèle class character by inverse reciprocity. Its value on the local idèle of \\(a_v(g)\\) is the original value at \\(g\\). Conversely every idèle class character with open kernel of finite index comes from a Galois character factoring through a finite extension.",
          "At every real embedding of \\(F\\) there exist an extension to \\(\\overline F\\), a corresponding complex conjugation in \\(G_F\\) and the element \\(j\\) in the archimedean Weil group. In every Galois extension of \\(F\\), including an infinite one, one can choose a prime above any finite \\(v\\) and an arithmetic Frobenius lift there."
        ]
      },
      {
        "title": "The local correspondence and its normalizations",
        "statement": [
          "For every nontrivial continuous additive character \\(\\psi\\) of \\(F_v\\) one can choose a self-dual Haar measure, a uniformizer and Haar measures on the maximal compact subgroups. The self-dual volume of \\(\\mathcal O_v\\) is \\(q_v^{-n(\\psi)/2}\\), where \\(\\psi\\) is trivial on \\(\\mathfrak p_v^{-b}\\) exactly for \\(b\\le n(\\psi)\\). The standard character, trivial on \\(\\mathcal O_v\\) and given on \\(x\\in F\\) integral away from \\(v\\) by \\(\\exp(-2\\pi\\mathrm i\\operatorname{Tr}_{F/\\mathbf Q}x)\\), is unique. Standard characters respect trace and have level zero almost everywhere.",
          "There exist epsilon constants on traces of Weil representations and a local correspondence for the maps \\(a_v\\) above. The constants are nonzero and multiplicative on sums of traces. They respect induction of virtual characters of dimension zero with the additive character pulled back by trace. Their rank-one normalization uses the functional equation against the trivial character. In Deligne’s formulation they are invariant under change of prime by conjugation, and scaling the Haar measure by \\(b>0\\) multiplies a rank-\\(n\\) constant by \\(b^n\\). Twisting the trace by \\(\\nu^s\\) multiplies the constant by \\(A^s\\) for some \\(A>0\\). An unramified parameter with an additive character of level zero has epsilon factor one.",
          "For each \\(n\\) there is a bijection of isomorphism classes between smooth irreducible complex representations of \\(\\mathrm{GL}_n(F_v)\\) and complex Weil–Deligne pairs of dimension \\(n\\) as above. Every such representation has a continuous central character \\(\\omega\\), and its pair satisfies \\(\\det D=\\omega\\circ a_v\\). Twists by continuous characters of the determinant correspond to twists by their pullbacks along \\(a_v\\). Contragredients correspond to dual pairs with monodromy \\(-N^t\\).",
          "In positive rank a representation is supercuspidal exactly when \\(D\\) is irreducible. For a supercuspidal segment with exponents \\(j-b/2\\), \\(0\\le j\\le b\\), the quotient of the normalized induction gives the special block generated under \\(N\\) from the twist by \\(-b/2\\). Langlands quotients of essentially discrete blocks in nonincreasing order of exponent give direct sums.",
          "For two smooth irreducible representations of positive ranks, generic for the chosen \\(\\psi\\), Rankin–Selberg factors exist. Suppose \\(\\sigma,\\tau\\) of ranks \\(n\\ge m>0\\) are generic for every nontrivial continuous additive character. Let \\((D,N)\\) act on the tensor product \\(V\\) of their parameter spaces and put \\(H=V^{I_v}\\), \\(H_0=H\\cap\\ker N\\), \\(T=q_v^{-s}D(\\Phi_v)\\). The inverse local factor and epsilon factor are",
          "=\\(L_v(V,s)^{-1}=\\det(1-T\\mid H_0),\\qquad \\varepsilon_v(V,s)=\\varepsilon_v(\\psi,\\nu^s\\operatorname{tr}D)\\frac{\\det(-T\\mid H)}{\\det(-T\\mid H_0)}.\\)",
          "The dual inverse factor uses the dual pair. In the functional equation for the Whittaker integrals the multiplier is \\(\\omega_\\tau(-1)^{n-1}\\varepsilon_v(V,s)\\).",
          "The epsilon constants are unique on these traces, and the correspondence is unique up to isomorphism. On positive-rank supercuspidals it suffices to require irreducibility of the parameter, the rank-one determinant rule and the factor identities against smaller positive-rank supercuspidals. Degree-one field identifications respect the constants and correspondence. The chosen correspondence on field models is equivariant under compatible conjugations.",
          "The [parameter rules](#X128445N00002) decompose every smooth Weil character uniquely as a sum of real norm twists of bounded irreducible characters. Each bounded irreducible character is the restriction of a finite-image decomposition group character times an imaginary norm twist. The rules give character decompositions for products, compatible conjugate restrictions and inductions, and inversion for dual characters. Frobenius semisimplification preserves the parameter, which records dimension, character and local factors and classifies the semisimplified pairs. A special unramified twist corresponds to a single block based on an unramified character. Direct sums add parameters and tensor products obey Clebsch–Gordan."
        ]
      },
      {
        "title": "Local components and strong multiplicity one",
        "statement": [
          "Every automorphic representation \\(V/W\\) of \\(\\mathrm{GL}_n(\\mathbf A_F)\\) is admissible and admits local components \\(\\pi_v\\), smooth irreducible representations at finite places and irreducible \\((\\mathfrak g_v,K_v)\\)-modules at infinity. Reference vectors \\(e_v\\) can be chosen to span the nonzero spherical lines at almost all finite places. For every such choice [Flath’s factorization](#X099555N00002) gives an isomorphism respecting the finite adelic action and both actions at infinity,",
          "=\\(V/W\\simeq\\bigotimes_v'(\\pi_v,e_v).\\)",
          "Conversely a product realization recovers the local components. For any family of complex vector spaces with reference vectors, the restricted tensor product represents separately linear maps on tuples equal to the reference vectors outside a finite set.",
          "For every choice of local data satisfying the correspondence laws, an automorphic representation admits a parameter family, unique up to isomorphism. A collection of components belongs to the representation exactly when it has that family of parameters. The global isomorphism class, the local isomorphism classes at all places and the full family of parameters thus determine one another.",
          "For \\(n>0\\) passage to finite vectors identifies cuspidal representations over \\(F\\) with the cuspidal spaces of forms over any model \\(k\\). The identification respects changes of model, unitarity, central Hecke characters, local components, duality and determinant twists. The central character is unique. A Hecke character \\(\\chi\\) restricts along each local idèle embedding, and its twist multiplies forms by \\(\\chi(\\det g)\\). A norm twist uses \\(|\\det g|^z\\) for \\(z\\in\\mathbf C\\). The contragredient is obtained by pullback under inverse transpose followed by conjugation by the antidiagonal permutation matrix. Almost all finite components are spherical. At each finite place sphericity is equivalent to the existence of Hecke data, whose Satake multiset agrees with that of the local parameter.",
          "Each isobaric sum \\(A\\) determines a family \\(\\phi\\) of the same rank, obtained by taking direct sums of the local parameters. The family determines \\(A\\) uniquely. It comes from a single cuspidal representation exactly when \\(A\\) has length one. For every \\(U\\subseteq\\mathbf R\\), presentation by summands with exponents in \\(U\\) is equivalent to the automorphic description by a quotient of the induction of such summands in nonincreasing order of exponent, with that same family. Sums of unitary cusps are tempered at every place.",
          "For two isobaric families of equal rank, without any restriction on the real exponents, one has",
          "=\\(\\phi_v\\simeq\\phi'_v\\quad\\text{at almost all finite places}\\quad\\Longrightarrow\\quad\\phi\\simeq\\phi'\\quad\\text{at every place}.\\)"
        ]
      },
      {
        "title": "Unitary cusp forms, local conductors and oldforms",
        "statement": [
          "In the [unitary description](#X077527N00010) over a model \\(k\\), the quotient of \\(\\mathrm{GL}_n(\\mathbf A_k)\\) by rational points and the center admits a unique invariant probability measure for \\(n>0\\). Each form belongs to the family it generates, and that family contains an eigenform. If the generator is an eigenform, every member generates the same family. The correlations of cuspidal vectors with their translates are matrix coefficients of irreducible continuous unitary Hilbert representations.",
          "Equality of Satake multisets almost everywhere gives a bijection between unitary sums in this description and unitary sums of cuspidal representations over \\(k\\). It matches the summands with multiplicity. Finite vectors, local constituents, ranks, infinitesimal characters, conductors and Satake data agree. Allowing an individual real norm shift on each summand extends the bijection to arbitrary sums and preserves their finite Euler polynomials and \\(L\\)-algebraicity.",
          "For a unitary cusp of rank \\(n>0\\), each finite component is admissible and admits an invariant inner product. Its matrix coefficients determine the multiset \\(B_v\\) of Euler roots, the conductor exponent \\(d_v\\) and the root number \\(w_v\\). Almost everywhere \\(d_v=0\\) and \\(w_v=1\\). The cusp admits a simultaneous newform. For \\(l\\ge0\\) one has \\(d_v\\le l\\) exactly when there is a nonzero vector fixed by the subgroup of \\(\\mathrm{GL}_n(\\mathcal O_v)\\) whose last row is congruent to the last row of the identity modulo \\(\\mathfrak p_v^l\\). For every \\(j\\ge0\\) the subspace of level \\(d_v+j\\) in the span of local translates of a vector of level \\(d_v\\) arising from such a form has dimension",
          "=\\(\\binom{n-1+j}{n-1}.\\)",
          "At every finite or infinite place \\(v\\) the correlation of a cuspidal vector with its local translates belongs to \\(L^p(\\mathrm{SL}_n(k_v))\\) for every \\(p>2\\). The unramified Euler roots have modulus one. Each finite Euler root has modulus \\(q_v^{-j/2}\\) for some integer \\(j\\ge0\\), and the archimedean exponents have half-integral real parts."
        ]
      },
      {
        "title": "Euler products, functional equations and prime sums",
        "statement": [
          "For every \\(c\\in F^\\times\\) there are auxiliary choices of geometric Frobenius lifts, embedding representatives of all infinite places and continuous additive characters \\(\\psi_v\\) at finite places, trivial on \\(\\mathcal O_v\\) almost everywhere, with",
          "=\\(\\prod_{v\\nmid\\infty}\\psi_v(x)=\\exp\\!\\left(-2\\pi\\mathrm i\\operatorname{Tr}_{F/\\mathbf Q}(cx)\\right)\\qquad(x\\in F).\\)",
          "Every parameter family admits a dual and any two admit a tensor product. For families arising from isobaric sums these operations agree respectively with contragredients and the tensor rules for finite, real and complex parameters. For any local correspondence data as above, the inverse local factors of a family \\(\\phi\\) represented by \\(A\\) agree with those of \\(A\\) for every auxiliary choice. Its local epsilon factors agree for \\(c=1\\), including at infinity.",
          "A complex parameter \\((m,z)\\) contributes \\(\\Gamma_{\\mathbf C}(s+z+|m|/2)^{-1}\\) and, for \\(c=1\\), the phase \\(\\mathrm i^{|m|}\\). With the same choice, a character at a real place of parity \\(\\delta\\) contributes \\(\\Gamma_{\\mathbf R}(s+z+\\delta)^{-1}\\) and \\(\\mathrm i^\\delta\\), while a two-dimensional block of index \\(m>0\\) contributes \\(\\Gamma_{\\mathbf C}(s+z+m/2)^{-1}\\) and \\(\\mathrm i^{m+1}\\).",
          "For a unitary sum \\(A\\) of rank \\(n\\), the Euler roots \\(B_v\\) are the multiset union of the roots of its summands, the conductor exponents add and the root numbers multiply. Its conductor exponent \\(d_v=d_v(\\phi)\\) is the Artin exponent of the finite pair \\((D,N)\\) on \\(V\\), equal to the Artin exponent of \\(D\\) plus \\(\\dim V^{I_v}-\\dim(V^{I_v}\\cap\\ker N)\\). Writing \\(r_v=q_v^{n(\\psi_v)}\\) for the standard additive character, one has",
          "=\\(L_v(A,s)^{-1}=\\prod_{\\alpha\\in B_v}(1-\\alpha q_v^{-s}),\\qquad \\varepsilon_v(A,s)=w_v(q_v^{d_v}r_v^n)^{1/2-s}.\\)",
          "The dual uses the conjugate roots. The global epsilon factor is independent of the auxiliary choices and equals \\(\\varepsilon(A,s)\\). The conductor and the multiset of pole parameters are",
          "=\\(C_A=|\\operatorname{disc}F|^n\\prod_{v\\nmid\\infty}q_v^{d_v(\\phi)},\\qquad \\operatorname{mult}_{T_A}(t)=\\operatorname{mult}_A(|\\,\\cdot\\,|^{-it}).\\)",
          "If \\(n>0\\), then \\(T_A\\) is the unique finite real multiset \\(T\\) with the following property for every auxiliary choice and every dual family. On \\(\\Re s>1\\) multiply the completed Euler product by \\(p_T(s)\\) and the dual product by \\(p_T(1-s)\\). The resulting functions \\(\\mathcal E,\\mathcal E^\\vee\\) extend to entire functions bounded on closed vertical strips. Almost all finite epsilon factors are one, and",
          "=\\(\\mathcal E(s)=\\varepsilon(A,s)\\mathcal E^\\vee(1-s),\\qquad \\mathcal E(s)\\ne0\\quad\\text{if }\\Re s\\le0\\ \\text{or }\\Re s\\ge1.\\)",
          "In the unitary description the completed Euler product multiplied by \\(C_A^{s/2}p_{T_A}(s)\\) gives an entire completion of order at most one. Every such completion has the gamma shifts and pole parameters of \\(A\\), central multiplier \\(\\varepsilon(A,1/2)\\) and all zeros on \\(\\Re s=1/2\\). For every choice of coefficients \\(b_v\\) equal to the sums of the Satake parameters almost everywhere, one has as \\(x\\to\\infty\\)",
          "=\\(\\sum_{q_v\\le x} b_v\\log q_v=\\sum_{t\\in T_A}\\frac{x^{1+it}}{1+it}+O(\\sqrt{x}\\log^2 x).\\)"
        ]
      },
      {
        "title": "Artin factors for complex Galois representations",
        "statement": [
          "Every continuous representation \\(r\\colon G_F\\to\\mathrm{GL}_n(\\mathbf C)\\) transports, after conjugation, to a continuous finite-image unitary representation over a model \\(k\\). Conversely every such representation over \\(k\\) transports back. A parameter family attached to \\(r\\) exists. This means that its finite pairs have zero monodromy and Weil action obtained by restricting \\(r\\), while the real signs come from complex conjugation and the complex parameters are trivial. For a family represented by \\(A\\), attachment to \\(r\\) is equivalent to the Artin correspondence for \\(A\\) and the transported representation.",
          "For every such family and every choice of dual family and auxiliary data, almost all conductor exponents vanish and almost all local epsilon factors are one. For each finite prime \\(v\\) and every choice of prime and arithmetic Frobenius lift \\(g_v\\) above it, the inverse factor is",
          "=\\(\\det\\!\\left(1-q_v^{-s}r^\\vee(g_v)\\mid (r^\\vee)^{I_v}\\right).\\)",
          "The completed products continue meromorphically from \\(\\Re s>1\\) and satisfy the meromorphic identity",
          "=\\(\\Lambda(s)=W C^{1/2-s}\\Lambda^\\vee(1-s),\\qquad |W|=1.\\)",
          "Here \\(C\\) is \\(|\\operatorname{disc} F|^n\\prod_{v\\nmid\\infty}q_v^{d_v(\\phi)}\\) for the attached family \\(\\phi\\), and the multiplier equals its global epsilon factor for every choice. On \\(\\Re s\\ge1\\) the order of \\(\\Lambda\\) is zero except possibly at \\(1\\)."
        ]
      },
      {
        "title": "Unitary lifts, base change and induction",
        "statement": [
          "For unitary sums the trivial representation has Satake multiset \\(\\{1\\}\\), duality conjugates the roots and tensor products take all pairwise products. For a unitary cusp the symmetric and exterior powers take products indexed by weakly increasing and strictly increasing tuples, respectively. These rules hold wherever the inputs are spherical.",
          "For every finite list of unitary cusps of ranks \\(n_i\\) and every continuous finite-dimensional unitary representation \\(r\\) of \\(U=\\prod_i\\mathrm U(n_i)\\) there is a unique unitary sum with the induced Satake rule. At a place where the inputs have Satake multisets equal to the spectra of \\(u_i\\in\\mathrm U(n_i)\\), the output has the spectrum of \\(r((u_i)_i)\\). The local characters of the inputs and output are the traces in the coordinate representations and in \\(r\\) of a common homomorphism to \\(U\\), from \\(W_v\\times\\mathrm{SU}(2)\\) at each finite prime and from \\(\\mathbf C^\\times\\) at each embedding. At a real embedding the latter map \\(l\\) admits an element \\(J\\in U\\) giving the traces on the second coset, with",
          "=\\(J^2=l(-1),\\qquad Jl(z)=l(\\bar z)J.\\)",
          "Let \\(K/F\\) be a finite extension of degree \\(d\\). For isobaric sums over compatible models, restriction of represented families is equivalent to base change of the sums. Induction of families from rank \\(n\\) over \\(K\\) to rank \\(nd\\) over \\(F\\) is equivalent to induction of the sums. The finite conditions use restriction and induction of Weil–Deligne pairs over all completions above a place. At infinity induction sums the coinduced representations over the places above the given place.",
          "For unitary sums, base change raises spherical roots to the residue degree \\(f_w\\) at each \\(w\\mid v\\). If the extension and all input components above \\(v\\) are unramified, induction collects all \\(f_w\\)th roots of each root at \\(w\\). For inclusions of field models, the full character identities use restriction and sums over embeddings with the primes and arguments conjugated accordingly. Base change of a unitary cusp \\(\\pi\\) stays cuspidal exactly when every common constituent of the induced trivial character and \\(\\pi\\otimes\\pi^\\vee\\) is trivial.",
          "Tensor induction of a unitary sum of rank \\(n\\) over \\(K\\) gives a unitary sum of rank \\(n^d\\) over \\(F\\). It is spherical when the extension and all inputs above \\(v\\) are unramified. In that case its Euler roots \\(B_v^\\otimes\\) satisfy, with \\(p_j(B)=\\sum_{\\alpha\\in B}\\alpha^j\\) and \\(j\\ge0\\),",
          "=\\(p_j(B_v^{\\otimes})=\\prod_{w\\mid v}p_{j/g_w}(B_w)^{g_w},\\qquad g_w=\\gcd(j,f_w).\\)",
          "A quadratic inclusion of models admits a generator of its Galois group, a lift of that generator to the absolute Galois group of the smaller field and the associated quadratic Hecke character. In any quadratic extension both signs of Asai induction exist for a unitary sum of rank \\(n\\), each of rank \\(n^2\\). For spherical inputs at the places above \\(v\\), the split rule is tensor product. At an inert place take the signed roots and both square roots of each exterior-square root. At a ramified place the Euler roots are the exterior-square roots, augmented for the positive sign by the squares of the input roots."
        ]
      },
      {
        "title": "Comparison of the crystalline and semistable period rings",
        "statement": [
          "For every \\(\\ell\\) the Gauss ring \\(B_{\\max}\\) is complete with multiplicative norm and invertible \\(\\ell\\). Write \\(A_{\\inf}\\) for the Witt vectors of the tilted integer ring of the completed algebraic closure of \\(\\mathbf Q_\\ell\\) and \\(\\iota_b\\) for its map to \\(B_{\\max}\\). Its image is bounded by one and becomes dense on inverting \\(\\ell\\). For a Teichmüller representative \\([s]\\) with untilt \\(s^\\sharp\\), and any \\(a\\in A_{\\inf}\\),",
          "=\\(\\|\\iota_b([s]+\\ell a)\\|=\\max\\{\\|s^\\sharp\\|,\\|\\ell\\|^{3/2}\\|\\iota_b(a)\\|\\}.\\)",
          "There is a [period ring comparison](#X104496N00001) between the constructions from the integer rings of \\(E\\) and of its completion. It identifies the tilts equivariantly and preserves the kernel of Fontaine’s map \\(\\theta\\) on Witt vectors. The isomorphism of de Rham rings respects the Galois actions, scalar and Witt vector maps, positive subrings, filtrations and images of \\(A_{\\mathrm{cris}}, B_{\\mathrm{cris}}, B_{\\mathrm{st}}\\).",
          "Let \\(i\\colon B_{\\mathrm{st}}\\to B_{\\mathrm{dR}}\\) be the ordinary semistable map. The auxiliary semistable ring \\(B'_{\\mathrm{st}}\\) formed using \\(B_{\\max}\\) embeds equivariantly into \\(B_{\\mathrm{dR}}\\) by a map \\(j\\) respecting the coefficient maps and taking its variable \\(X\\) to a logarithm of \\([\\ell^\\flat]/\\ell\\). Write \\(\\varphi,\\varphi'\\) for the respective Frobenius operators. There are ring maps \\(\\alpha\\colon B'_{\\mathrm{st}}\\to B_{\\mathrm{st}}\\) and \\(\\beta\\colon B_{\\mathrm{st}}\\to B'_{\\mathrm{st}}\\) with",
          "=\\(i\\alpha=j\\varphi',\\qquad j\\beta=i\\varphi.\\)",
          "On their common image the Frobenius and monodromy comparisons are",
          "=\\(ix=jy\\quad\\Longrightarrow\\quad i\\varphi x=j\\varphi'y,\\qquad iNx=-j(\\partial_X y).\\)",
          "After extending scalars from \\(\\mathbf Q_\\ell\\) to \\(E\\), injectivity of the auxiliary map, equivariance and both identities on the intersection persist. The semistable invariant spaces of every local representation have equal images in de Rham periods."
        ]
      },
      {
        "title": "Local restrictions and the de Rham criterion",
        "statement": [
          "For every prime \\(\\ell\\) there exist field isomorphisms \\(\\iota\\colon E\\simeq\\mathbf C\\). For any such \\(\\iota\\), embeddings \\(e\\colon\\overline F\\hookrightarrow E\\) exist inducing any prescribed complex embedding of \\(F\\) by composition with \\(\\iota\\).",
          "Let \\(R\\colon G_F\\to\\mathrm{GL}_r(E)\\) be continuous. For each \\(e\\) put \\(K=\\mathbf Q_\\ell(e(F))\\). The subgroup fixing \\(e(F)\\) is \\(G_K\\). A continuous local representation \\(\\rho\\) exists, characterized by \\(\\rho(g)=R(s)\\) whenever \\(ge=es\\). The global de Rham condition holds exactly when every \\(e\\) satisfies",
          "=\\(\\dim_E D_{\\mathrm{dR}}(\\rho)=r[K:\\mathbf Q_\\ell].\\)",
          "Nonnegative weights require in addition containment of the invariant periods in filtration zero for every \\(e\\). For any de Rham restriction the signed weight multiset \\(h_e\\) is characterized by",
          "=\\(\\operatorname{mult}_{h_e}(a)=\\dim_E\\operatorname{gr}^a D_{\\mathrm{dR},1}(\\rho)\\qquad(a\\in\\mathbf Z).\\)",
          "The same counts characterize a multiset of nonnegative Tate weights if all negative graded pieces vanish. Crystallinity and semistability are equivalent respectively to \\(\\dim_E D_{\\mathrm{cris}}(\\rho)=r[K_0:\\mathbf Q_\\ell]\\) and \\(\\dim_E D_{\\mathrm{st}}(\\rho)=r[K_0:\\mathbf Q_\\ell]\\). These tests agree under every change of field model and every compatible identification of algebraic closures.",
          "At every finite \\(v\\) the restriction \\(R_v\\) exists and is continuous and unique up to conjugation. Away from \\(\\ell\\) it admits a Grothendieck pair, with some continuous nonzero additive inertia character \\(t\\) and geometric Frobenius lift \\(\\Phi_v\\) satisfying",
          "=\\(R_v(\\Phi_v^a s)=D(\\Phi_v^a s)\\exp(t(s)N)\\qquad(a\\in\\mathbf Z,\\ s\\in I_v).\\)",
          "Above \\(\\ell\\) a Fontaine pair exists exactly for a de Rham restriction. There is an isomorphism \\(\\overline{F_v}\\simeq E\\) continuous on \\(F_v\\). The test is independent of this choice and agrees with restriction along \\(e\\) inducing the chosen absolute prime. Over a finite normal extension where the representation becomes semistable, a basis map \\(b\\) onto an embedding component of semistable periods intertwines monodromy and satisfies",
          "=\\(\\varphi^j g(b y)=\\varphi^i b(D(g)y)\\quad\\text{when }(gz)^{\\ell^j}=z^{\\ell^i}\\ \\text{on residues}.\\)",
          "Thus \\(R\\) is de Rham exactly when pairs exist at every finite place. Wherever they exist they are unique up to isomorphism, with a common change of basis for both operators under change of model. Semistability, interpreted away from \\(\\ell\\) as unipotent inertia, means \\(D|_{I_v}=1\\). Adding \\(N=0\\) gives unramifiedness away from \\(\\ell\\) and crystallinity above it."
        ]
      },
      {
        "title": "Frobenius weights and monodromy",
        "statement": [
          "Every finite-dimensional group representation over a field admits a composition series. In characteristic zero the multiplicity of a one-dimensional character is independent of the series. For a representation of \\(G_k\\) on \\(E^r\\) the Tate multiplicity is zero at odd weights and counts \\(\\chi_{\\mathrm{cyc}}^{-j}\\) at weight \\(2j\\), also for negative \\(j\\).",
          "For every finite extension of \\(\\mathbf Q_\\ell\\) there is a Galois element whose inverse acts on the residue field of the algebraic closure by the \\(\\ell^j\\) power for some \\(j>0\\). For a continuous \\(R\\colon G_k\\to\\mathrm{GL}_r(E)\\), suppose that Weil–Deligne pairs exist at every absolute finite prime and that for every pair and degree \\(-1\\) lift the condition \\(C(D(\\Phi),N,q_v)\\) holds, where \\(C\\) is invariant under simultaneous conjugation of the two operators.",
          "Then for every \\(e\\colon\\overline{\\mathbf Q}\\hookrightarrow E\\) the local restriction is de Rham and admits a Fontaine pair. Write \\(K=\\mathbf Q_\\ell(e(k))\\) and \\(f=[K_0:\\mathbf Q_\\ell]\\). Elements \\(g\\in G_K\\) of inverse residue degree \\(f\\) exist, and \\(C(D(g),N,\\ell^f)\\) holds for every such element and every Fontaine pair.",
          "The following assertions concern all these embeddings \\(e\\) and all elements of inverse residue degree \\(f\\), with \\(Q=\\ell^f\\). Suppose first that \\(R\\) is geometric. Fix \\(w\\in\\mathbf Z\\) and a single \\(\\iota\\colon E\\simeq\\mathbf C\\). If at infinitely many \\(v\\) every geometric Frobenius lift above \\(v\\) has all eigenvalues of modulus \\(q_v^{w/2}\\) under \\(\\iota\\), all the Fontaine pairs along every \\(e\\) are pure of weight \\(w\\).",
          "If \\(R\\) is geometric and semisimple, each such Frobenius operator is semisimple. Finally, let \\(R\\) be semisimple and let \\(w\\) be a nonnegative integer. Suppose that outside finitely many places \\(R\\) is unramified and its geometric Frobenius polynomials have algebraic integer coefficients in a single number field embedded in \\(E\\), with root moduli \\(q_v^{w/2}\\) under every complex embedding of that field. Then the restrictions along every \\(e\\) are de Rham, admit Fontaine pairs and have the same purity of weight \\(w\\)."
        ]
      },
      {
        "title": "Smooth projective cohomology and good reduction",
        "statement": [
          "Over a finite extension of \\(\\mathbf Q_\\ell\\), a smooth projective variety of pure dimension \\(d\\) has a Galois realization of its degree-\\(i\\) étale cohomology with coefficients in \\(E\\) for each \\(i\\). For a smooth proper variety of pure dimension \\(d\\), every such realization is de Rham, potentially semistable and weakly admissible over each splitting field. It has a Fontaine pair, and purity of weight \\(i\\) holds for every such pair and every Frobenius lift of positive inverse residue degree \\(j\\), with \\(Q=\\ell^j\\).",
          "Let \\(X\\) be a smooth projective variety of pure dimension \\(d\\) over \\(k\\). There are closed projective models over \\(\\mathcal O_k\\), and \\(X\\) admits a smooth projective model over the localization at almost every finite place. There are integers \\(b_i\\ge0\\) and polynomials \\(P_{i,v}\\in\\mathbf Z[T]\\) independent of \\(\\ell\\) with the following properties. Galois realizations of degree-\\(i\\) étale cohomology exist for every \\(\\ell\\). Every such realization is continuous of rank \\(b_i\\), with \\(b_i=0\\) for \\(i>2d\\). For good \\(v\\nmid\\ell\\) it is unramified and \\(P_{i,v}\\) is its geometric Frobenius polynomial.",
          "At every good \\(v\\) the polynomial \\(P_{i,v}\\) is monic of degree \\(b_i\\). Its complex roots have modulus \\(q_v^{i/2}\\) and correspond with multiplicities to those of \\(P_{2d-i,v}\\) by \\(\\alpha\\mapsto q_v^d/\\alpha\\). For a smooth projective model at \\(v\\) with special fiber \\(X_v\\) one has for every \\(m\\ge1\\)",
          "=\\(\\#X_v(\\mathbf F_{q_v^m})=\\sum_{i=0}^{2d}(-1)^i\\sum_{P_{i,v}(\\alpha)=0}\\alpha^m.\\)",
          "For each integral model this holds outside a finite set, and the count equals the alternating trace of \\(\\Phi_v^m\\) for every choice of the prime and Frobenius lift and every coefficient prime different from the residue characteristic.",
          "Every local restriction of the degree-\\(i\\) realization along \\(e\\colon\\overline{\\mathbf Q}\\hookrightarrow E\\) has the purity and potential semistability properties above. On each embedding component the graded dimensions of the de Rham filtration agree with the Hodge numbers for any projective embedding of \\(X\\) and any complex embedding of \\(k\\). For good \\(v\\mid\\ell\\) every restriction above \\(v\\) is crystalline. With \\(K=\\mathbf Q_\\ell(e(k))\\) and \\(f=[K_0:\\mathbf Q_\\ell]\\) one has \\(q_v=\\ell^f\\), and \\(\\varphi^f\\) has characteristic polynomial \\(P_{i,v}\\) on every embedding component of the semistable periods."
        ]
      },
      {
        "title": "Reciprocity for algebraic cuspidal representations",
        "statement": [
          "Fix a model \\(k\\), an identification of its algebraic closure with \\(\\overline{\\mathbf Q}\\), a prime \\(\\ell\\) and a field isomorphism \\(\\iota\\colon E\\simeq\\mathbf C\\). For \\(r>0\\) a cusp \\(\\pi\\) on \\(\\mathrm{GL}_r(\\mathbf A_k)\\) matches a representation \\(R\\colon G_k\\to\\mathrm{GL}_r(E)\\) if, at almost all finite places, \\(\\pi\\) has Satake multiset equal under \\(\\iota\\) to the geometric Frobenius roots of \\(R\\) for every choice of prime and lift.",
          "Each \\(L\\)-algebraic cusp matches an irreducible geometric representation, and each irreducible geometric representation matches an \\(L\\)-algebraic cusp. Two cusps matching the same representation coincide. If \\(R\\) is irreducible geometric and matches \\(\\pi\\), a continuous representation of the same rank matches \\(\\pi\\) if and only if it is conjugate to \\(R\\).",
          "For every matching pair with \\(R\\) irreducible geometric, \\(\\pi=\\pi_0|\\det|^{m-u/2}\\) for a tempered unitary cusp \\(\\pi_0\\) and integers \\(m,u\\ge0\\). At every finite place the Weil–Deligne pairs of \\(R\\chi_{\\mathrm{cyc}}^{-m}\\) give the parameters of \\(\\pi_0\\) after shift by \\(u/2\\). The parameters of \\(\\pi_0\\) at infinity are \\((u-2a,0)\\) with multiplicities given by the Hodge–Tate weights \\(a\\) of the twist, \\(0\\le a\\le u\\). At every real place the trace of any corresponding complex conjugation on the twist, transported by \\(\\iota\\), is \\(\\mathrm i^u\\) times the parameter trace of the quaternionic element \\(j\\) for \\(\\pi_0\\).",
          "For the original pair there is a common \\(w\\in\\mathbf Z\\) such that for every embedding \\(e\\colon\\overline{\\mathbf Q}\\hookrightarrow E\\) the parameter at \\(\\iota e|_k\\) satisfies",
          "=\\(\\operatorname{par}_{\\iota e}(\\pi)=\\{(w-2a,-w/2)\\mid a\\in h_e\\},\\qquad \\#h_e=r.\\)",
          "For every \\(v\\mid\\ell\\) and every \\(e\\) inducing \\(v\\), sphericity of \\(\\pi_v\\) is equivalent to crystallinity of the restriction, and Iwahori sphericity to semistability. Embeddings inducing each chosen absolute prime above \\(v\\) exist. For these embeddings every Fontaine pair is Frobenius-semisimple and gives the local parameter after applying \\(\\iota\\).",
          "For arbitrary rank, suppose a semisimple geometric \\(R\\) and an \\(L\\)-algebraic sum \\(A\\) already [correspond](#X078308N00035). This assumes agreement of the Satake and Frobenius multisets almost everywhere, exact compatibility for some constituent weights, and Frobenius-semisimple matching of the pairs at every finite place. If \\(A=Y|\\det|^{-w/2}\\) with \\(Y\\) unitary and \\(w\\in\\mathbf Z\\), the [exact comparison](#X068959N00006) holds with constant weight \\(w\\). Ranks and finite parameters agree. For each \\(e\\) the unique weight multiset splits among the constituents by the displayed formula. At each real place the trace of complex conjugation under \\(\\iota\\) equals \\(\\mathrm i^w\\) times the sum of their parameter traces of \\(j\\).",
          "Each constituent admits a matching irreducible Galois summand with the same local comparisons. Away from \\(\\ell\\) the constituent is spherical exactly when its summand is unramified. Above \\(\\ell\\) the corresponding test is crystallinity. At spherical places the Frobenius roots agree with the Satake parameters. The characteristic polynomials of these summands, counted with multiplicity, multiply to that of \\(R\\) at every Galois element."
        ]
      }
    ],
    "idea": [
      "Start with the [local correspondence and comparison theorems](#X128576N00001). Choose a model \\(k\\) of \\(F\\) and use the [comparison of cusp forms](#X128573N00020) on each summand. On spherical components the Satake multiset depends only on the parameter. Thus agreement outside a finite set gives equal Satake multisets for the two sums at almost all places of \\(k\\). The [strong multiplicity one argument](#X065419N00004) cancels their common summands. If either remainder were nonempty, equality of the remaining Satake data would force another common summand. Hence the lists coincide with multiplicities, including their archimedean data.",
      "The [restricted tensor product](#X099555N00002) recovers an irreducible global representation from its constituents. On tuples differing from the reference vectors in finitely many places, separate linearity suffices because changing one coordinate preserves that condition. Extend a separately linear map by zero on the other tuples and apply the ordinary tensor product construction. A common set of spherical vectors then allows two global realizations to be compared through the same product.",
      "For [unitary sums](#X128466N00001) the comparison on singletons determines the local roots and conductors. Multiplication of local factors gives the factors of the sum. To recover the poles in the [global comparison](#X128575N00005), cross-multiply the two completed expressions on \\(\\Re s>1\\) and continue the resulting identity. At \\(1+it\\) the cleared functions are nonzero, so the orders on the two sides count the same number of copies of \\(t\\).",
      "For periods, use the [common embedding](#X104153N00001) into \\(B_{\\mathrm{dR}}\\). Each semistable ring maps into the other after applying Frobenius. On the auxiliary invariant space Frobenius is injective and the inclusion into de Rham periods gives finite dimension. On ordinary semistable invariants the isocrystal structure gives bijectivity. Taking a Frobenius preimage on either side and using equivariance gives both inclusions of the [invariant images](#X064552N00018). The identities on their intersection then identify the two monodromy operators.",
      "The [comparison over number fields](#X128728N00001) transports the filtration and its graded dimensions. Changing the prolongation of a place conjugates the [local restriction](#X129133N00001) and both operators of its pair. This explains the conjugation hypothesis in the [transfer of weights](#X128728N00003). The [applications to cohomology and reciprocity](#X128728N00002) use weight–monodromy, the Hodge comparison and the matching theorems as separate inputs. At good reduction above \\(\\ell\\) the local representation is crystalline, so the Fontaine identity on invariant periods identifies \\(\\varphi^f\\) with the operator giving the good-place polynomial."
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
    "title": "Cusp eigenforms for general linear groups on labelled covers",
    "lead": "For every number field \\(K\\) and \\(n\\ge1\\), a cusp eigenform on \\(\\mathrm{GL}_n(\\mathbf A_K)\\) gives an irreducible unitary representation of the subgroup specified by each labelling of an absolute cover in the theta model.",
    "setup": [
      "Let \\(K\\) be a number field with adèle ring \\(\\mathbf A_K\\). Write \\(q_v=\\#\\kappa(v)\\) for the residue cardinality at a finite place \\(v\\), and \\(f_v=[\\kappa(v):\\mathbf F_p]\\) when \\(v\\mid p\\). Almost everywhere means outside a finite set of finite places.",
      "For \\(n\\ge1\\) a cusp eigenform \\(f=(\\phi,S,\\alpha)\\) consists of a nonzero bounded continuous complex function on \\(\\mathrm{GL}_n(K)\\backslash\\mathrm{GL}_n(\\mathbf A_K)\\), a finite set \\(S\\) of finite places and parameters \\(\\alpha_1(v),\\ldots,\\alpha_n(v)\\). All constant terms of \\(\\phi\\) along proper standard two-block parabolics vanish. At \\(v\\notin S\\) the function is right invariant under \\(\\mathrm{GL}_n(\\mathcal O_v)\\). For any uniformizer \\(\\varpi_v\\), the Hecke operator \\(T_{v,j}\\) sums over the cosets of the double coset of \\(\\operatorname{diag}(\\varpi_v I_j,I_{n-j})\\). With \\(e_j\\) the elementary symmetric polynomial, the normalization is",
      "=\\(T_{v,j}\\phi=q_v^{j(n-j)/2}e_j(\\alpha_1(v),\\ldots,\\alpha_n(v))\\phi,\\qquad 1\\le j\\le n.\\)",
      "Write \\(a_f(v)\\) for the multiset of these parameters. A field model means an isomorphism \\(\\sigma:k\\simeq K\\) with \\(k\\) a number field in \\(\\overline{\\mathbf Q}\\). An isobaric sum \\(A\\) over \\(k\\) is a finite multiset of cuspidal representations of groups \\(\\mathrm{GL}_d(\\mathbf A_k)\\). Its rank is the sum of their ranks. It is unitary if every constituent is unitary. Let \\(a_A^\\sigma(v)\\) be the multiset union of their Satake parameters at the place corresponding to \\(v\\).",
      "In the theta model, let \\(N\\) denote a cover of a theta structure on a linear world, with flow group \\(Z\\) and additive position map \\(\\operatorname{pos}:Z\\to\\mathbf R\\). The cover is absolute if its field is a closure of the theta field. A [cover Frobenius](#X040569N00002) over a rational prime \\(p\\) is an element of position \\(\\log p\\) in the period subgroup of a cover point whose period positions form \\((\\log p)\\mathbf Z\\).",
      "A labelling \\(\\Lambda\\) over \\(K\\) specifies an open subgroup \\(H\\subseteq Z\\) of index \\([K:\\mathbf Q]\\) and a continuous homomorphism from \\(H\\) to the idèle classes of \\(K\\) modulo finite local units. For almost all rational primes \\(p\\), every cover Frobenius \\(F\\) at \\(p\\) must act on \\(Z/H\\) with cycles indexed by \\(v\\mid p\\) of lengths \\(f_v\\). One can choose representatives \\(g_vH\\) whose return elements \\(g_v^{-1}F^{f_v}g_v\\) have the prime idèle classes \\([v]\\). A labelled Frobenius at \\(v\\) is an element \\(u_v\\in H\\) of class \\([v]\\) equal to the \\(f_v\\)th power of a cover Frobenius at \\(p\\).",
      "All group representations below are continuous and complex. Say that \\(\\rho:H\\to\\mathrm{GL}_n(\\mathbf C)\\) matches a system \\(a\\) of multisets if at almost every \\(v\\) each labelled Frobenius \\(u_v\\) has eigenvalue multiset \\(a(v)\\) under \\(\\rho\\). Existence of the elements \\(u_v\\) is a separate condition. Irreducibility requires positive dimension and no nonzero proper invariant subspace. Semisimplicity means that every invariant subspace has an invariant complement.",
      "The [Langlands data](#X009173N00020) of this theory have a topological group \\(Z_D\\), a Galois projection \\(\\gamma_D:Z_D\\to\\operatorname{Gal}(\\overline{\\mathbf Q}/\\mathbf Q)\\), chosen primes \\(\\mathfrak P_p\\) over \\(p\\), local Weil and \\(\\mathrm{SU}(2)\\) maps, a complex scalar map \\(\\iota_D\\) and a real Weil generator \\(J_D\\). For an embedding \\(\\varepsilon:K\\hookrightarrow\\overline{\\mathbf Q}\\) write \\(L_\\varepsilon\\) for the subgroup whose Galois images fix \\(\\varepsilon(K)\\) pointwise. For the inclusion of \\(k\\) write \\(L_k\\). A unitary action \\(r\\) on the field subgroup is attached to a unitary sum when their unramified data agree almost everywhere. At a place with Satake multiset \\(a(v)\\) the unramified equations are",
      "=\\(\\operatorname{tr}r(g)=\\sum_{\\lambda\\in a(v)}\\lambda^m\\qquad(m\\ge0)\\)",
      "for every local element \\(g\\) of Weil degree \\(-m\\) relative to \\(q_v\\), with arbitrary \\(\\mathrm{SU}(2)\\) component. The degree sign is opposite to the positive position convention for cover Frobenius."
    ],
    "parts": [
      {
        "title": "Eigenforms on absolute covers",
        "statement": [
          "For every theta structure in an [equipped](#X042662N00001) large linear world, every absolute cover admits labellings over every number field \\(K\\). For each labelling, labelled Frobenius elements exist at almost every finite place. For every eigenform \\(f\\) of rank \\(n\\ge1\\) there is an irreducible \\(\\rho:H\\to U(n)\\) matching \\(a_f\\). Thus at almost every \\(v\\) every labelled Frobenius satisfies",
          "=\\(\\det(TI_n-\\rho(u_v))=\\prod_{j=1}^n(T-\\alpha_j(v)).\\)"
        ]
      },
      {
        "title": "Cuspidal representations with arbitrary central exponent",
        "statement": [
          "For every \\(K\\), every \\(n\\ge1\\) and every \\(x\\in\\mathbf R\\) there is a cuspidal representation of \\(\\mathrm{GL}_n(\\mathbf A_K)\\) whose central character has modulus \\(\\lvert\\cdot\\rvert_{\\mathbf A_K}^{nx}\\).",
          "For each labelling of an absolute cover in an equipped large world, cuspidal representations of \\(\\mathrm{GL}_n(\\mathbf A_K)\\) correspond bijectively to conjugacy classes of irreducible \\(\\rho:H\\to\\mathrm{GL}_n(\\mathbf C)\\). For a cusp \\(\\pi\\) the conjugates of its \\(\\rho\\) are exactly the semisimple representations matching a Satake family of \\(\\pi\\) almost everywhere. Conversely each irreducible \\(\\rho\\) matches a unique cusp. The cusp is unitary exactly when one change of basis makes the whole image of \\(\\rho\\) unitary."
        ]
      },
      {
        "title": "Field models and cusp vectors",
        "statement": [
          "Every \\(K\\) admits a field model and has eigenforms in every positive rank. For every model \\(\\sigma:k\\simeq K\\) each eigenform \\(f\\) determines a unique unitary cusp \\(\\pi\\) over \\(k\\) by \\(a_{\\{\\pi\\}}^\\sigma(v)=a_f(v)\\) almost everywhere. Every unitary cusp over \\(k\\) occurs for an eigenform over \\(K\\) of its rank.",
          "Over \\(k\\) itself the ordered and multiset Hecke tests agree for every function and place. The cusp condition with a central character implies the cusp condition used here. A matching unitary cusp has rank \\(n\\) and is spherical with the prescribed parameters at every \\(v\\notin S\\). If \\(\\phi\\) satisfies the cusp condition with central character, matching a unitary cusp is equivalent to membership of \\(\\phi\\) in its space under every adelic model identification. Conversely each unitary cusp spherical off a given finite \\(S\\) admits such an eigenform with exceptional set exactly \\(S\\)."
        ]
      },
      {
        "title": "A Langlands datum for the flow group",
        "statement": [
          "Equipped large worlds with a theta structure and an absolute cover exist. Each such cover admits an infinite place map \\(W_{\\mathbf R}\\to Z\\) preserving position, with a simultaneous choice of Frobenius at every rational prime satisfying the [completion conditions](#X041311N00005) for all finite-dimensional unitary representations of \\(Z\\).",
          "For every such map there exist a datum \\(D\\) satisfying the Langlands laws and a topological isomorphism \\(b:Z_D\\simeq Z\\) compatible with all local parameters and all labellings. The group \\(Z_D\\) splits as \\(\\mathbf R\\times C\\) with \\(C\\) compact metrizable. The real coordinate is \\(m\\log p\\) on degree \\(m\\) local elements at \\(p\\), \\(\\log\\lvert z\\rvert^2\\) on complex scalars and zero on \\(J_D\\). The Galois kernel is the identity component. Under \\(b\\) the finite degree normalization gives the flow position, \\(\\iota_D(z)\\) corresponds to the image of \\(\\bar z\\) under the infinite place map, and \\(J_D\\) corresponds to the quaternionic generator \\(j\\).",
          "For each continuous homomorphism from \\(Z\\) to a compact Hausdorff group with no small subgroups, outside a finite set of primes depending on the homomorphism the degree-zero local elements map to the identity and the degree-one elements give the conjugacy class of every cover Frobenius. For every identity neighbourhood \\(U\\) in the absolute Galois group, at almost every rational prime \\(p\\) each cover Frobenius \\(F\\) admits a Galois Frobenius \\(\\tau\\) with \\(\\tau^{-1}\\gamma_D(b^{-1}F)\\in U\\)."
        ]
      },
      {
        "title": "Unitary parameters at every place",
        "statement": [
          "For any datum \\(D\\) satisfying the Langlands laws, without any splitting hypothesis, unitary sums over \\(k\\) of rank \\(n\\ge0\\) correspond bijectively to unitary conjugacy classes of \\(r:L_k\\to U(n)\\). The correspondence is characterized by attachment, equivalently by the local parameters at all places. Unitary conjugacy agrees with invertible intertwining. A single constituent corresponds precisely to irreducibility.",
          "The local maps realize every prime and embedding. At finite places they lift the Weil projection and are continuous over inertia. The conjugated complex scalar subgroup projects trivially to Galois and the conjugated \\(J_D\\) belongs to \\(L_k\\) precisely at a real embedding. With the fixed local reciprocity and [normalization laws](#X128445N00005), unitary sums are tempered at all places. At infinity the restrictions recover the complex characters and, at real places, the one-dimensional characters and two-dimensional induced blocks.",
          "At each finite place the action of the Weil group times \\(\\mathrm{SU}(2)\\) has blocks \\(\\tau\\otimes\\operatorname{Sym}^j\\) for the prescribed irreducible Weil factors. A Weil–Deligne realization exists. The realizations are precisely the Frobenius semisimple pairs with the prescribed finite parameter. Write \\(\\lvert w\\rvert=q_v^{\\deg w}\\) in this convention. On such a block the Weil action and monodromy are",
          "=\\(\\tau(w)\\otimes\\operatorname{Sym}^j\\!\\begin{pmatrix}\\lvert w\\rvert^{1/2}&0\\\\0&\\lvert w\\rvert^{-1/2}\\end{pmatrix},\\qquad I\\otimes d\\operatorname{Sym}^j\\!\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}.\\)"
        ]
      },
      {
        "title": "Operations and the Artin criterion",
        "statement": [
          "For the unitary correspondence of any such datum the sum, dual and unique unitary weak tensor product correspond to direct sum, inverse transpose and tensor product. For extensions of model fields, base change corresponds to restriction and automorphic induction to induction. Lifts of the field embeddings exist and any such choice gives the induction formula. Field isomorphisms lift to \\(Z_D\\), and transport of cusps corresponds to conjugation by these lifts.",
          "The rank-one bijection with unitary Hecke characters preserves products and local reciprocity. Twists give scalar multiplication and the determinant gives the central character. A unitary sum corresponds to a specified Artin representation exactly when its parameter is isomorphic to the pullback along \\(\\gamma_D\\). Artin type is equivalent to finite image, to triviality on every conjugate of the complex scalar subgroup, and to factorization through an Artin representation.",
          "For two such data, common unramified multisets almost everywhere characterize equality of the corresponding unitary sums. Equal sums give isomorphic local restrictions at coinciding primes and embeddings."
        ]
      },
      {
        "title": "The dual comparison on a labelled subgroup",
        "statement": [
          "For any cover \\(N\\), suppose \\(D\\) satisfies the Langlands laws and \\(b:Z_D\\simeq Z\\) satisfies the [compatibility at every place](#X123503N00005). This includes the comparison constructed for an absolute cover above. One can choose embeddings \\(i_p:\\overline{\\mathbf Q}\\hookrightarrow\\overline{\\mathbf Q}_p\\) simultaneously for all rational primes so that an algebraic integer \\(a\\) lies in \\(\\mathfrak P_p\\) exactly when \\(\\lvert i_p(a)\\rvert_p<1\\). For every \\(K\\), every labelling over \\(K\\) and every model \\(\\sigma:k\\simeq K\\), there is then a \\(y\\in Z_D\\) giving a topological isomorphism",
          "=\\(\\theta:L_k=\\gamma_D^{-1}\\bigl(\\operatorname{Gal}(\\overline{\\mathbf Q}/k)\\bigr)\\xrightarrow{\\sim}H,\\qquad \\theta(z)=b(yzy^{-1}).\\)",
          "With these choices every \\(\\rho:H\\to U(n)\\) pairs with a unique unitary sum \\(A\\) over \\(k\\), and each such sum determines one unitary conjugacy class in its rank. A pair matches exactly when the labelled eigenvalues agree with \\(a_A^\\sigma\\) almost everywhere. Equivalently, a parameter of \\(A\\) is given by",
          "=\\(r(z)={}^{t}\\rho\\bigl(\\theta(z)^{-1}\\bigr).\\)",
          "A singleton corresponds exactly to an irreducible action. For \\(f\\) corresponding to \\(\\pi\\) there is a rank \\(n\\) action paired with \\(\\{\\pi\\}\\), and in any dimension matching \\(a_f\\) is equivalent to pairing with that singleton."
        ]
      },
      {
        "title": "Finite and archimedean trace identities",
        "statement": [
          "For the same choices of \\(i_p\\) and \\(y\\), put \\(\\varepsilon=\\gamma_D(y)\\circ\\mathrm{inc}_k\\circ\\sigma^{-1}\\), where \\(\\mathrm{inc}_k\\) denotes inclusion. If a unitary \\(\\rho\\) matches a system \\(a\\), the [local trace identities](#X123503N00004) hold at every finite and infinite place for every compatible reciprocity family. A finite reciprocity family exists, and archimedean families exist over each \\(K\\).",
          "Explicitly, for each \\(x\\in Z_D\\) write \\(\\delta=\\gamma_D(x)\\). Take a local Weil element \\(w\\) at \\(p\\), a unit quaternion with image \\(c\\in\\mathrm{SU}(2)\\) and a Galois element \\(\\tau\\) fixing \\(\\varepsilon(K)\\) pointwise with \\(i_p\\delta\\tau=w\\,i_p\\delta\\). Write \\(w_p\\) and \\(s_p\\) for the datum’s Weil and \\(\\mathrm{SU}(2)\\) maps at the chosen prime above \\(p\\). The element \\(x^{-1}w_p(\\delta\\tau\\delta^{-1})s_p(c)x\\) maps under \\(b\\) into \\(H\\). The trace of \\(\\rho\\) there equals the finite reciprocity character for \\(a\\) at \\(i_p\\delta\\varepsilon\\), evaluated on the given Weil element and quaternion.",
          "At the complex embedding determined by \\(\\delta\\varepsilon\\) and the complex embedding of the datum, each \\(x^{-1}\\iota_D(u)x\\) for \\(u\\in\\mathbf C^\\times\\) maps under \\(b\\) into \\(H\\) and gives the archimedean trace at \\(\\bar u\\). When \\(x^{-1}J_Dx\\in L_\\varepsilon\\), the elements \\(x^{-1}J_D\\iota_D(u)x\\) likewise give the traces at \\(j\\bar u\\).",
          "A unitary isobaric sum over \\(K\\) realizes \\(a\\) almost everywhere. The dual action \\(z\\mapsto\\overline{\\rho(bz)}\\), extended by zero when \\(bz\\notin H\\), is attached to every such sum and satisfies the unramified equations wherever that sum has Satake parameters.",
          "More generally, take any cover, datum, topological group isomorphism, labelling and embeddings. If the [local restriction conditions](#X123764N00002) just described hold for a unitary action of rank \\(n\\ge1\\) and the parameter system of an eigenform of that rank, there is an attached one-constituent sum with the prescribed Satake parameters and unramified equations at every \\(v\\notin S\\)."
        ]
      },
      {
        "title": "Semisimple parameters for arbitrary sums",
        "statement": [
          "For any cover with a compatible datum and isomorphism as in the dual comparison, suppose in addition that \\(D\\) admits the real and compact splitting with the indicated normalizations. For every choice of model, labelling, \\(y\\) and embeddings giving the unitary comparison and the local restrictions, the inverse transpose formula extends the pairing to arbitrary isobaric sums over \\(k\\) and semisimple representations \\(\\rho:H\\to\\mathrm{GL}_n(\\mathbf C)\\) up to conjugacy.",
          "Each semisimple action has a unique paired sum. Each sum determines a unique conjugacy class in its rank. The pairing is equivalent to semisimplicity together with matching \\(a_A^\\sigma\\) almost everywhere. The dimension is the sum of the constituent ranks, irreducibility means a single constituent, and the sum has only unitary constituents exactly when one change of basis makes \\(\\rho\\) unitary."
        ]
      }
    ],
    "idea": [
      "The [cover identification](#X124045N00002) realizes the labelled subgroup as a conjugate of the subgroup fixing \\(k\\). Passing to the inverse transpose accounts for the Frobenius convention. In the [unitary correspondence](#X128935N00004) direct sums yield unions of Satake multisets. A single cuspidal constituent therefore gives an irreducible action.",
      "Write each general constituent as a real norm twist of a unitary one. The [power sum calculation](#X128876N00020) tracks the twist on every power of Frobenius. The traces determine all the eigenvalues with multiplicity, and [agreement almost everywhere](#X128876N00021) determines the isobaric sum by strong multiplicity one. The local parameters then supply the comparison at the remaining places."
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
    "title": "Ramanujan and Selberg bounds for \\(\\mathrm{GL}_n\\) over number fields",
    "lead": "Every unitary cuspidal representation of \\(\\mathrm{GL}_n(\\mathbb A_F)\\) over a number field \\(F\\) is tempered at every place, for every \\(n\\ge1\\). The theorem also gives Hecke bounds, Laplace bounds and the weight exceptions for rank two.",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\mathbb A_F\\) its adeles, \\(n\\ge1\\) and \\(G=\\mathrm{GL}_n(\\mathbb A_F)\\). Write \\(Z\\) for the centre, \\(Y=G/(\\mathrm{GL}_n(F)Z)\\) and \\(F_\\infty=\\prod_{w\\mid\\infty}F_w\\). All functions and representations are complex. For a place \\(v\\) write \\(j_v\\) for the inclusion of the local factor. In the restricted product model a finite vector is one whose translates under the standard maximal compact subgroup of the adelic group span a finite-dimensional space.",
      "In the adelic function model, a cusp form is a nonzero continuous bounded function on \\(G\\), left invariant under \\(\\mathrm{GL}_n(F)\\), transforming by a character under \\(Z\\), with vanishing constant terms for every proper maximal parabolic. In the standard upper block of size \\(i\\times(n-i)\\) this means that the average of \\(\\phi(u_i(x)g)\\) over \\(x\\) modulo the lattice of matrices over \\(F\\) is zero for each \\(g\\), where \\(u_i(x)\\) is upper unipotent with off-diagonal block \\(x\\). An eigenform has Satake parameters at almost every finite place.",
      "In the smooth automorphic realization of a unitary cuspidal representation, vectors are cuspidal, have open finite adelic stabilizer and are smooth and compact finite at infinity. Unitarity requires a unitary central character. A matching family consists of local Weil–Deligne parameters at the finite places for the given local correspondence and archimedean Weil representations at the embeddings whose standard modules admit nonzero maps to the given representation. A radial exponent \\(s\\) means the exponent in a character \\((z/|z|)^\\ell |z|^{2s}\\) on \\(\\mathbb C^\\times\\).",
      "For an invariant probability \\(\\nu\\) on \\(Y\\), the Petersson coefficient of two functions of the same unitary central character is given, whenever the integral exists, by",
      "=\\(P_{f,f'}(g)=\\int_Y f(\\tilde y^{-1}g)\\overline{f'(\\tilde y^{-1})}\\,d\\nu(y),\\)",
      "where \\(\\tilde y\\) represents \\(y\\). Almost square integrability on a group means membership in \\(L^p\\) for every real \\(p>2\\) and every Haar measure. Modulo the centre we require the absolute value to descend to \\(\\mathrm{PGL}_n\\), the existence of Haar measure there and the same integrability on the quotient.",
      "At a finite place \\(v\\) write \\(\\mathcal O_v\\) for the valuation ring, \\(\\mathfrak p_v\\) for the corresponding prime of \\(F\\), \\(q_v\\) for the residue cardinality and \\(\\varpi\\) for any uniformizer. Put \\(K_v=\\mathrm{GL}_n(\\mathcal O_v)\\) and \\(t_i=\\operatorname{diag}(\\varpi I_i,I_{n-i})\\). Write \\(R\\) for right translation. Our normalization of a Satake multiset \\(A_v\\) of size \\(n\\) on a nonzero \\(K_v\\)-fixed vector \\(f\\) is",
      "=\\(T_{v,i}f=\\sum_{h\\in K_vt_iK_v/K_v}R(j_v(h))f=q_v^{i(n-i)/2}e_i(A_v)f,\\qquad 0\\le i\\le n,\\)",
      "for every \\(\\varpi\\), with \\(e_i\\) the elementary symmetric polynomial. The sum uses one representative of each coset \\(hK_v\\). A representation is spherical at \\(v\\) when it has a nonzero \\(K_v\\)-fixed vector.",
      "At an embedding \\(\\tau:F\\hookrightarrow\\mathbb C\\) over \\(w\\), put \\(E=\\mathbb R\\) or \\(\\mathbb C\\) according as \\(\\tau\\) is real or complex, and \\(K=\\mathrm O(n)\\) or \\(\\mathrm U(n)\\) respectively. An identification \\(F_w\\simeq E\\) in the complex case must be continuous and extend \\(\\tau\\). For a local matrix \\(X\\), differentiate right translation by \\(\\exp(tX)\\) at \\(t=0\\). Denote this derivative by \\(D_{ab}\\) for \\(X=E_{ab}\\) and by \\(D'_{ab}\\) for \\(X=iE_{ab}\\) at complex places, with \\(D'_{ab}=0\\) at real places. Put \\(B_{ab}=(D_{ab}-iD'_{ab})/[E:\\mathbb R]\\). Our Casimir, [place Laplacian](#X128529N00004) and constant are",
      "=\\(\\Omega_\\tau=\\sum_{a,b}B_{ab}B_{ba},\\qquad \\Delta_w=-\\frac12\\sum_{a,b}(D_{ab}D_{ba}-D'_{ab}D'_{ba}),\\qquad C_n=\\frac{n^3-n}{12}.\\)",
      "An infinitesimal character \\(L\\) is a multiset of \\(n\\) complex numbers. In the chosen embedding its Capelli eigenvalue is \\(\\prod_{z\\in L}(u+z)\\) for every \\(u\\in\\mathbb C\\), using the column determinant of \\((B_{ab}+\\delta_{ab}(u+(n+1)/2-b))\\) with columns multiplied in order from \\(1\\) to \\(n\\). At a real place the invariance used for the spectral bounds is right \\(\\mathrm{SO}(n)\\)-invariance. At a complex place it is right \\(\\mathrm U(n)\\)-invariance."
    ],
    "parts": [
      {
        "title": "Temperedness at every place",
        "statement": [
          "For every choice of [compatible local Langlands data](#X009186N00072), consisting of Artin maps, epsilon factors and local correspondences, and for every \\(F\\), each unitary cuspidal representation \\(\\pi\\) of \\(G\\) is tempered. At each \\(v\\) some nonzero vector \\(f\\) in its automorphic realization has \\(P_{f,f}\\circ j_v\\) almost square integrable on \\(\\mathrm{SL}_n(F_v)\\) for an invariant probability on \\(Y\\). Every matching parameter family is tempered. Its finite Weil–Deligne parameters are sums of essentially discrete blocks of exponent zero. Its archimedean parameters have radial exponents of real part zero. Every member of every spherical Satake multiset of \\(\\pi\\) has modulus one.",
          "Haar measures exist on \\(\\mathrm{SL}_n(F_v)\\) at each finite place and on \\(\\mathrm{SL}_n(\\mathbb R)\\) and \\(\\mathrm{SL}_n(\\mathbb C)\\). This measure assertion also holds for \\(n=0\\)."
        ]
      },
      {
        "title": "Adelic eigenforms and the cuspidal spectrum",
        "statement": [
          "For the [adelic eigenform assertions](#X128467N00015) take \\(F=k\\subset\\overline{\\mathbb Q}\\). The place projections give a topological group isomorphism between the adelic and restricted product models. There is a unique invariant probability on \\(Y\\). Membership of an adelic function in a representation in the product model is understood through every such identification.",
          "Each cusp form agrees with some unitary cuspidal representation in every specified Satake multiset, block unipotent eigenvalue and infinitesimal character. An eigenform belongs to a unique unitary cuspidal representation, which agrees with it in this sense. Among unitary cuspidal representations of all positive ranks, equality with its Satake data almost everywhere is equivalent to having rank \\(n\\) and containing the form.",
          "Conversely every unitary cuspidal representation has a nonzero space of finite vectors, and each nonzero finite vector gives a cusp eigenform. One can choose an eigenform in the representation realizing all its spherical Satake data and infinitesimal characters simultaneously.",
          "For each unitary cuspidal representation, all its bounded vectors belong to the cuspidal \\(L^2\\) space for a common unitary idele class character. For any two functions in a cuspidal \\(L^2\\) space with the same unitary character, the Petersson integral converges absolutely at every \\(g\\) and its restriction to every local factor is almost square integrable modulo the centre."
        ]
      },
      {
        "title": "Finite components, Jacquet modules and Hecke bounds",
        "statement": [
          "Suppose \\(F=k\\subset\\overline{\\mathbb Q}\\) and \\(v\\) is finite. For every smooth irreducible unitarizable representation of \\(\\mathrm{GL}_n(k_v)\\), almost square integrability modulo the centre of all smooth coefficients is equivalent to the following condition. For each \\(0<i<n\\) and every \\(\\varpi\\), every eigenvalue \\(d\\) of \\(t_i\\) on the unnormalized Jacquet module, the quotient by the span of differences \\(u_i(x)y-y\\), satisfies",
          "=\\(|d|q_v^{i(n-i)/2}\\le1.\\)",
          "For a representation generic for the chosen additive character these conditions are also equivalent to vanishing of all real twists in its local parameter. Every component at \\(v\\) of a unitary cuspidal representation is admissible, unitarizable and generic for this character and satisfies these equivalent conditions. Even in the ramified case its standard factor has the form",
          "=\\(L_v(s,\\pi)^{-1}=\\prod_{\\beta\\in B_v}(1-\\beta q_v^{-s}),\\qquad |\\beta|=q_v^{-j_\\beta/2},\\qquad j_\\beta\\in\\mathbb Z_{\\ge0}.\\)",
          "For such a component, an eigenvalue of \\(\\sum_x u_i(x)t_i\\) on a nonzero vector fixed by the integral block unipotents has absolute value at most \\(q_v^{i(n-i)/2}\\) for \\(0<i<n\\). Here \\(x\\) runs through representatives of the residue matrices of size \\(i\\times(n-i)\\). For a cusp form the corresponding block unipotent eigenvalue condition includes an open local stabilizer.",
          "For any right \\(K_v\\)-invariant adelic cusp form, a single equation \\(T_{v,i}f=c_i f\\) for one uniformizer and one \\(0\\le i\\le n\\) already implies",
          "=\\(|c_i|\\le\\binom ni q_v^{i(n-i)/2}.\\)"
        ]
      },
      {
        "title": "Artin representations and spherical polynomials",
        "statement": [
          "For \\(k\\subset\\overline{\\mathbb Q}\\) there exist identifications of \\(\\overline{\\mathbb Q}\\) with an algebraic closure \\(\\overline k\\) over \\(k\\). For each identification the [Artin comparison](#X128467N00014) realizes the dual of every continuous \\(r:\\operatorname{Gal}(\\overline k/k)\\to\\mathrm{GL}_n(\\mathbb C)\\) as a unitary Artin representation of \\(\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\), trivial on an open subgroup. Every such model arises this way.",
          "Each such unitary model corresponds to exactly one unitary isobaric sum. Among unitary sums \\(A\\), the correspondence is characterized by unramifiedness of \\(r\\) and the following arithmetic Frobenius identity at almost all finite places, where \\(A_v\\) is the union of the constituents’ Satake multisets.",
          "=\\(\\det(XI-r(\\mathrm{Frob}_v))=\\prod_{\\alpha\\in A_v}(X-\\alpha).\\)",
          "For the corresponding sum, both unramifiedness and the identity hold at every place where all the constituents are spherical."
        ]
      },
      {
        "title": "Archimedean representations and their parameters",
        "statement": [
          "For every number field \\(F\\) there exist unitary cuspidal representations in each positive rank. At each embedding \\(\\tau\\) there exist identifications of the completion with \\(E\\) as specified above. For every such choice the following local assertions hold.",
          "Let \\(\\sigma\\) be an irreducible strongly continuous unitary representation of \\(\\mathrm{GL}_n(E)\\) on a nonzero complex Hilbert space. Its \\(K\\)-finite vectors form a dense irreducible admissible Harish–Chandra module. They are stable under the differentiated action, which is real linear in the Lie algebra argument, respects brackets and is compatible with conjugation by \\(K\\). The centre acts by scalars. There is a unique archimedean Weil parameter up to isomorphism, and it determines the unitary equivalence class of \\(\\sigma\\). The module is the Langlands quotient of each corresponding standard module, and for a tempered parameter it is isomorphic to the standard module itself.",
          "For \\(\\sigma\\) and its parameter the [eight tests for temperedness](#X071555N00015) are equivalent. The parameter tests are purely imaginary radial exponents in an ordered weight basis and uniform boundedness of the Weil action. A third test asks for a standard module of some parameter with purely imaginary radial exponents to realize the \\(K\\)-finite vectors isomorphically.",
          "Three coefficient tests ask respectively for a nonzero vector with almost square integrable diagonal coefficient on \\(\\mathrm{SL}_n(E)\\), for one nonzero coefficient almost square integrable modulo the centre, and for every coefficient to be almost square integrable modulo the centre. The last two tests are domination of each \\(K\\)-finite coefficient by a constant multiple of Harish–Chandra’s \\(\\Xi\\), and weak containment on \\(\\mathrm{SL}_n(E)\\) in the regular representation. The latter means that the operator norm of convolution in the regular representation bounds the norm of the integrated action for every integrable function.",
          "The function \\(\\Xi\\) is obtained by averaging the normalized spherical vector of the principal series of the trivial characters over left translations by \\(K\\) with probability Haar measure. It is almost square integrable modulo the centre. Weak containment occurs in every positive rank and fails for some local representations in every rank \\(n\\ge2\\)."
        ]
      },
      {
        "title": "Petersson realization and the archimedean spectrum",
        "statement": [
          "For every \\(F\\), \\(\\tau\\) and permitted identification \\(F_w\\simeq E\\), each unitary cuspidal \\(\\pi\\) has an [archimedean component](#X071555N00017) \\(\\sigma\\), unique up to unitary equivalence. A local irreducible unitary representation is equivalent to it precisely when the images of its finite vectors under all compact and Lie algebra intertwiners span the automorphic vector space of \\(\\pi\\). The local and global representations receive nonzero intertwining maps from precisely the same local function modules and have exactly the same parameters at \\(\\tau\\). Each such parameter satisfies all eight tests with \\(\\sigma\\).",
          "The quotient \\(Y\\) has a unique invariant probability. For each pair of the above intertwiners \\(T,T'\\) from \\(\\sigma\\) there exists a single \\(c\\in\\mathbb C\\) such that for all \\(K\\)-finite \\(u,v\\) and all \\(g\\in\\mathrm{GL}_n(E)\\),",
          "=\\(P_{Tu,T'v}(j_w(g))=c\\langle v,\\sigma(g)u\\rangle.\\)",
          "Here the first slot is conjugate linear. If \\(T=T'\\) and \\(c=0\\), the map vanishes on the finite vectors.",
          "For \\(F=k\\subset\\overline{\\mathbb Q}\\) and a unitary cuspidal representation in the product model, each entry \\(z\\) of its infinitesimal character \\(L\\) satisfies \\(2\\operatorname{Re}z\\in\\mathbb Z\\). On finite vectors the Casimir at the chosen embedding has eigenvalue",
          "=\\(\\sum_{z\\in L}z^2-C_n.\\)",
          "If a nonzero such vector has the prescribed right invariance at \\(w\\), then all \\(z\\) are purely imaginary and \\(-\\Omega_\\tau\\) has real eigenvalue at least \\(C_n\\). At a real place this gives an eigenvalue at least \\(C_n/2\\) for \\(\\Delta_w\\). Pure imaginarity also holds for any adelic cusp form with that invariance and a specified infinitesimal character at the embedding."
        ]
      },
      {
        "title": "Classical real cusp forms",
        "statement": [
          "In the [classical real assertion](#X002813N00106), let \\(N\\ge1\\) and let \\(\\phi\\) be a smooth bounded nonzero function on \\(\\mathrm{GL}_n(\\mathbb R)\\). Require left invariance by the principal subgroup of level \\(N\\) in \\(\\mathrm{SL}_n(\\mathbb Z)\\) and right invariance by orthogonal similitudes. For every \\(\\gamma\\in\\mathrm{SL}_n(\\mathbb Z)\\), \\(0<i<n\\) and \\(g\\in\\mathrm{GL}_n(\\mathbb R)\\) require",
          "=\\(\\int_{[0,N]^{i(n-i)}}\\phi(\\gamma u_i(x)g)\\,dx=0.\\)",
          "If \\(\\phi\\) has infinitesimal character \\(L\\), then every entry of \\(L\\) is purely imaginary. Independently, if \\(\\phi\\) is an eigenfunction of \\(-\\frac12\\sum_{a,b}D_{ab}D_{ba}\\), its eigenvalue is real and at least \\(C_n/2\\)."
        ]
      },
      {
        "title": "Congruence cusp forms over a number field",
        "statement": [
          "On \\(\\mathrm{GL}_n(F_\\infty)\\) consider [congruence cusp forms](#X128529N00011). Require smoothness, finiteness under the maximal compact group, polynomial growth in the matrix and its inverse, and a finite-dimensional span under iterates of \\(\\Delta_{\\mathrm{tot}}=\\sum_{w\\mid\\infty}\\Delta_w\\). Require left invariance under the principal congruence subgroup of \\(\\mathrm{SL}_n(\\mathcal O_F)\\) at some positive integer level and a unitary central character of finite order on the global units. For each \\(\\gamma\\in\\mathrm{GL}_n(F)\\), \\(0<i<n\\) and \\(g\\), the function \\(x\\mapsto\\phi(\\gamma u_i(x)g)\\) must be periodic under a positive integral multiple of the integer lattice and have mean zero over a period cell.",
          "These forms are precisely the functions satisfying the stated central character condition in the complex span of restrictions of unitary cuspidal vectors to the infinite factor. Every such restriction is a congruence cusp form, some restriction from each representation is nonzero, and all congruence cusp forms are bounded.",
          "For a nonzero congruence cusp form, every specified infinitesimal character has \\(2\\operatorname{Re}z\\in\\mathbb Z\\) for each entry \\(z\\). Under the prescribed right invariance at \\(w\\) all those entries at \\(w\\) are purely imaginary. With this local invariance, any eigenvalue of \\(\\Delta_w\\) is real and satisfies the corresponding local bound below. If the invariance holds everywhere, any eigenvalue of \\(\\Delta_{\\mathrm{tot}}\\) is real and satisfies the total bound. Here \\(r_1,r_2\\) count the real and complex places.",
          "=\\(\\lambda_{\\mathbb R}\\ge C_n/2,\\qquad \\lambda_{\\mathbb C}\\ge2C_n,\\qquad \\lambda_{\\mathrm{tot}}\\ge(r_1+4r_2)C_n/2.\\)"
        ]
      },
      {
        "title": "Rank two and the exceptional eigenvalues",
        "statement": [
          "Take \\(n=2\\) and integers \\(k_w\\) at the real places. Use the product of upper half-planes and hyperbolic three-spaces, with coordinates \\((x_w,y_w)\\) in \\(F_w\\times\\mathbb R_{>0}\\). For \\(g\\) with rows \\((a,b)\\) and \\((c,d)\\) the local action sends \\((x,y)\\) to",
          "=\\(\\left(\\frac{(ax+b)\\overline{(cx+d)}+a\\bar c y^2}{D},\\frac{|\\det g|y}{D}\\right),\\qquad D=|cx+d|^2+|c|^2y^2.\\)",
          "The [weight slash action](#X128529N00017) evaluates \\(f\\) at the transformed point and multiplies by the product at real places of \\(((cz+d)/|cz+d|)^{-k_w}\\), with bottom row \\((c,d)\\) and \\(z=x_w+iy_w\\). The identity acts trivially. For every \\(g\\) and every \\(h\\) with positive determinant at each real place, \\(h\\) preserves the upper domain and \\((f\\vert_k g)\\vert_k h=f\\vert_k(gh)\\) there.",
          "A [Maass cusp form](#X128529N00021) of weight \\(k\\) and spectrum \\((\\mu_w)\\) is zero off this domain and smooth on it. It has principal congruence invariance under the slash action at some positive integer level, polynomial growth in the coordinates and inverse heights, and zero periodic means after every change of cusp by \\(\\mathrm{SL}_2(F)\\). Its place operators have eigenvalues \\(\\mu_w\\). At a real place and at a complex place with \\(x_w=x+ix'\\) these operators are respectively",
          "=\\(-y^2(\\partial_x^2+\\partial_y^2)+ik_wy\\partial_x,\\qquad -y^2(\\partial_x^2+\\partial_{x'}^2+\\partial_y^2)+y\\partial_y.\\)",
          "For a function extended by zero off the upper domain, this condition is equivalent to its lift \\(g\\mapsto(f\\vert_k g)(0,1)\\) on the positive components, zero elsewhere, being a congruence cusp form with \\(\\Delta_w\\)-eigenvalue \\(\\mu_w\\) at every \\(w\\). Every such Maass form is bounded. For a nonzero form all \\(\\mu_w\\) are real. At complex places \\(\\mu_w\\ge1\\). At a real place either \\(\\mu_w\\ge1/4\\) or",
          "=\\(\\mu_w=\\ell(2-\\ell)/4,\\qquad \\ell\\in\\mathbb Z,\\qquad 2\\le\\ell\\le|k_w|,\\qquad \\ell\\equiv k_w\\pmod 2.\\)",
          "If \\(\\mu_w=k_w(2-k_w)/4\\) at a real place, then \\(y_w^{-k_w/2}f\\) is holomorphic in that variable."
        ]
      },
      {
        "title": "Hecke eigenfamilies and adelization",
        "statement": [
          "In rank two fix a nonzero integral level \\(\\mathfrak n\\), a multiplicative ideal character \\(\\chi\\) vanishing on the primes dividing \\(\\mathfrak n\\), weights \\(k\\) and eigenvalues \\(\\mu_w\\). Consider [families indexed by fractional ideals](#X128529N00027) of Maass cusp forms \\(f_{\\mathfrak a}\\) with these weights and eigenvalues, for all nonzero fractional ideals \\(\\mathfrak a\\). For every integral ideal \\(\\mathfrak c\\), nonzero fractional ideals \\(\\mathfrak a,\\mathfrak b\\) and \\(\\gamma\\in\\mathrm{GL}_2(F)\\) of positive determinant at each real place, impose \\(\\chi(\\mathfrak c)(f_{\\mathfrak a}\\vert_k\\gamma)=f_{\\mathfrak b}\\) whenever",
          "=\\(\\gamma\\in\\mathfrak c\\begin{pmatrix}\\mathfrak a/\\mathfrak b&\\mathfrak a\\\\ \\mathfrak n/\\mathfrak b&\\mathcal O_F\\end{pmatrix},\\qquad \\gamma_{22}\\equiv1\\bmod\\mathfrak n,\\qquad (\\det\\gamma)=\\mathfrak c^2\\mathfrak a/\\mathfrak b.\\)",
          "For \\(\\mathfrak p=\\mathfrak p_v\\) use the normalized [Hecke operator](#X128529N00028)",
          "=\\((T_v f)_{\\mathfrak a}(x,y)=q_v^{-1/2}\\left(\\sum_{\\beta\\in\\mathfrak a/\\mathfrak a\\mathfrak p}f_{\\mathfrak a\\mathfrak p}(x+\\beta,y)+\\chi(\\mathfrak p)f_{\\mathfrak a/\\mathfrak p}(x,y)\\right).\\)",
          "These families form a finite-dimensional space spanned by simultaneous eigenfamilies away from \\(\\mathfrak n\\). Every integral weight vector occurs in a nonzero eigenfamily for some choice of level, character and spectrum.",
          "Every nonzero fractional ideal \\(\\mathfrak a\\) has finite idele representatives \\(t\\) with \\(v(t_v)=v(\\mathfrak a)\\) at all finite places. An [adelization](#X128529N00030) is fixed at \\(v\\) by matrices in \\(K_v\\) whose last row is congruent to \\((0,1)\\) modulo \\(\\mathfrak n\\mathcal O_v\\). On the element with positive infinite part \\(g\\) and finite part \\(\\operatorname{diag}(t,1)\\), its value is the lift of \\(f_{\\mathfrak a}\\) at \\(g\\) for every such representative.",
          "Each nonzero eigenfamily with eigenvalues \\(b_v\\) away from \\(\\mathfrak n\\) has exactly one attached unitary cuspidal representation and exactly one adelization in that representation. At every \\(v\\) away from the level the Satake parameters are the roots of \\(X^2-b_vX+\\chi(\\mathfrak p_v)\\), both of modulus one. Conversely, suppose a family of functions vanishing off the upper domain admits a nonzero adelization of the given level and weight in a unitary cuspidal representation. Then it is an eigenfamily for some character, spectrum and Hecke eigenvalues, with that representation attached."
        ]
      },
      {
        "title": "Rational levels and holomorphic forms",
        "statement": [
          "[Over the rationals](#X128529N00045), take \\(N\\ge1\\) and a Dirichlet character \\(\\chi\\) modulo \\(N\\). A weight \\(k\\) Maass cusp form for \\(\\Gamma_0(N)\\) transforms by \\(\\chi(d)((cz+d)/|cz+d|)^k\\), has the real weight \\(k\\) eigenvalue equation above, has polynomial growth at each cusp and has zero constant terms after all integral special linear changes of cusp. The construction",
          "=\\(f_{\\mathfrak a}(z)=f(z/\\mathrm N\\mathfrak a)\\)",
          "on the upper half-plane, extended by zero, identifies these forms of prescribed eigenvalue with the families of level \\((N)\\), character \\(\\chi\\circ\\mathrm N\\), weight \\(k\\) and the same eigenvalue. It detects the zero function and intertwines the Hecke operators at every prime. It gives the usual weight zero convention when \\(k=0\\). Every nonzero family of this level arises in this way for some Dirichlet character, with the ideal character agreeing with \\(\\chi\\circ\\mathrm N\\) on all nonzero ideals.",
          "For \\(m\\ge1\\), the map \\(g\\mapsto y^{m/2}g\\) identifies holomorphic cusp forms of weight \\(m\\) and character \\(\\chi\\) with Maass cusp forms of weight \\(m\\), character \\(\\chi\\) and eigenvalue \\(m(2-m)/4\\). It intertwines the normalized Hecke operators at every positive index."
        ]
      }
    ],
    "idea": [
      "The [comparison of parameter families](#X128636N00002) transports the [temperedness theorem in the fixed field model](#X128370N00006) to the given number field. On a spherical vector, the normalized block Hecke eigenvalue is \\(e_i(A_v)\\). Its \\(\\binom ni\\) summands each have modulus one, giving the [Hecke bound](#X128611N00003). The [local coefficient criterion](#X128547N00010) uses the exponents of Jacquet modules to handle ramified components.",
      "For the Artin comparison the unitary model is dual to \\(r\\), so its spectrum on inverse Frobenius equals the [arithmetic Frobenius spectrum](#X128544N00011) of \\(r\\). At infinity the [Petersson realization](#X076024N00009) identifies local coefficients with the corresponding global integrals up to a scalar.",
      "For a congruence form the [decomposition into cuspidal vectors](#X128654N00010) preserves its compact symmetries and eigenvalue equations. Purely imaginary spherical exponents have nonpositive squares. The [Casimir calculation](#X128964N00016) gives the real Laplacian as minus one half of the Casimir and the complex Laplacian as minus the sum for two conjugate embeddings. This gives the factor of four in the lower bounds.",
      "At a real place in rank two, reflection permits starting at weight \\(\\lvert k_w\\rvert\\). Lowering by two preserves the eigenvalue. If lowering kills a nonzero vector at weight \\(\\ell\\ge2\\), the [squared norm identity](#X128753N00019) gives \\(4\\mu_w+\\ell^2-2\\ell=0\\). Otherwise weight zero or one gives the lower bound \\(1/4\\). The [Hecke comparison](#X128750N00012) passes between ideal families and adelic vectors of the prescribed level."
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
    "title": "The Riemann hypothesis for standard and Rankin–Selberg \\(L\\)-functions of \\(\\mathrm{GL}_n\\)",
    "lead": "For isobaric sums on general linear groups over any number field, a real norm twist shifts the critical line and the shifts add in Rankin–Selberg products. The result also includes the classical Riemann hypothesis for \\(\\zeta(s)\\).",
    "setup": [
      "Let \\(F\\) be a number field with adèle ring \\(\\mathbb A_F\\), absolute discriminant \\(|D_F|\\) and finite residue cardinalities \\(q_v\\). A sum \\(A\\) is a finite multiset of complex cuspidal automorphic representations \\(\\pi\\) of \\(\\mathrm{GL}_m(\\mathbb A_F)\\) with \\(m\\ge1\\) allowed to vary. Its rank is the sum of the ranks. Count all terms with multiplicity and allow the empty sum. Write \\(A^\\vee\\) for the sum of the contragredients.",
      "Use the adelic norm and put \\(\\pi[z]=\\pi\\otimes|\\det|^z\\) and \\(\\nu_z=|\\cdot|^{-z}\\) for \\(z\\in\\mathbb C\\). Apply twists to sums term by term. A real number \\(x\\) is a central exponent of \\(\\pi\\) if every central idèle \\(b\\) acts by a scalar of modulus \\(|b|^{mx}\\). Write \\(x_\\pi\\) for this exponent when it exists uniquely. Unitarity here means that the central character has modulus one, term by term for sums. Let \\(U_A\\) be the set of central exponents occurring in \\(A\\) and \\(A_x\\) its part of exponent \\(x\\).",
      "For the formulation in local parameters, take any Artin maps, epsilon factors and local correspondences satisfying the local Langlands conditions. A family for \\(A\\) is a direct sum of the corresponding Weil–Deligne parameters at each finite place and Weil parameters at infinity. An isobaric presentation with exponents in \\(U\\subseteq\\mathbb R\\) also requires a matching irreducible quotient of the induced representation, with the cuspidal terms arranged in nonincreasing order of exponent. A number field model is an isomorphism \\(k\\simeq F\\) with \\(k\\subset\\overline{\\mathbb Q}\\).",
      "For every compatible choice of global additive character, Frobenius lifts of degree \\(-1\\) and representatives of the archimedean places, write \\(L_f(A,s)\\) for the standard Euler product over finite places and \\(G_A(s)\\) for the inverse archimedean factor. Where the products converge, \\(\\Lambda_A(s)\\) includes all places, with no conductor power. Use the tensor parameters of two families for their Rankin–Selberg product.",
      "Let \\(P_A\\) contain each \\(z\\in\\mathbb C\\) as often as \\(\\nu_z\\) occurs in \\(A\\). In the representation formulation this character is tested by the singleton Satake multiset \\(\\{q_v^z\\}\\) at almost every finite place. Define",
      "=\\(D_A(s)=\\prod_{z\\in P_A}(s-z),\\qquad Q_A(s)=D_A(s)D_A(s-1),\\)",
      "=\\(H_A=\\{s\\in\\mathbb C:\\operatorname{Re}s>1-x\\text{ for every }x\\in U_A\\}.\\)",
      "Write \\(o_A(s)\\) for the order at \\(s\\) of a meromorphic continuation of \\(\\Lambda_A\\) whenever that order is defined independently of choices. Use positive orders for zeros and negative orders for poles. An entire function \\(f\\) has order at most one here if \\(|f(s)|\\le K_\\delta\\exp(|s|^{1+\\delta})\\) for each \\(\\delta>0\\) and a suitable constant \\(K_\\delta\\)."
    ],
    "parts": [
      {
        "title": "Central exponents and isobaric parameters",
        "statement": [
          "Every cuspidal \\(\\pi\\) has a unique central exponent \\(x_\\pi\\), equivalently the unique real \\(x\\) for which \\(\\pi[-x]\\) is unitary. For every \\(z\\) the character \\(\\nu_z\\) exists and has exponent \\(-\\operatorname{Re}z\\). The set \\(U_A\\) is finite and agrees at each finite place in a number field model with the set of exponent coordinates of the parameter. Duality takes the local duals, negates \\(U_A\\) and sends \\(P_A\\) to \\(-P_A\\) with multiplicities.",
          "Every sum admits a corresponding family of its total rank, unique up to isomorphism. Every unrestricted isobaric family determines a unique sum. A family for \\(A\\) admits an isobaric presentation with exponents in \\(U\\) exactly when \\(U_A\\subseteq U\\). Under every number field model there is a bijection of model cuspidal forms with the cuspidal representations over \\(F\\) identifying the sums through their parameters. The global epsilon factors and conductors agree under this identification."
        ]
      },
      {
        "title": "Rankin–Selberg products and local factors",
        "statement": [
          "For any \\(A,B\\) a unique isobaric sum \\(Y=A\\boxtimes B\\) of rank \\(\\operatorname{rank}(A)\\operatorname{rank}(B)\\) realizes the tensor parameters at every finite, real and complex place. Agreement at almost all finite places already determines \\(Y\\). Its dual realizes the product for \\(A^\\vee,B^\\vee\\). Each pair \\((\\pi,\\pi')\\) of exponents \\(x,y\\) gives an isobaric tensor family with allowed set \\(\\{x+y\\}\\). In particular \\(U_Y=U_A+U_B\\), and a product of unitary sums is unitary.",
          "The multiplicity of \\(z\\) in \\(P_Y\\) equals the number of pairs \\((\\pi,\\pi')\\in A\\times B\\) with \\(\\pi'[z]=\\pi^\\vee\\). Equivalently, at almost all finite places the Satake multisets are related by \\(\\alpha\\mapsto q_v^z/\\alpha\\). For every \\(\\pi,z\\) such a cuspidal partner exists, of the same rank and of exponent \\(-x_\\pi-\\operatorname{Re}z\\).",
          "At each finite place the standard additive character is continuous and nontrivial. For any continuous nontrivial additive character and any cuspidal pair the local Rankin–Selberg factors exist. For every such triple the two polynomials evaluated at \\(q_v^{-s}\\) are the inverse local \\(L\\)-factors of the tensor parameter and its dual. The third factor is the tensor epsilon factor for the chosen character."
        ]
      },
      {
        "title": "Entire continuations and the zero lines",
        "statement": [
          "For any sum \\(A\\) and every compatible auxiliary choice the Euler products converge on \\(H_A\\) and \\(G_A\\) is nonzero there. The functions initially given there by",
          "=\\(f_A(s)=D_A(s-1)L_f(A,s),\\qquad \\Xi_A(s)=Q_A(s)\\Lambda_A(s)\\)",
          "extend uniquely to entire functions of order at most one. They satisfy \\(\\Xi_A G_A=D_A f_A\\) everywhere. On each closed vertical strip \\(f_A\\) grows at most polynomially and \\(\\Xi_A\\) is bounded. For nonempty \\(A\\) the order of \\(\\Xi_A\\) is exactly one and \\(s^N\\Xi_A(s)\\) is bounded on the strip for every integer \\(N\\ge0\\).",
          "Every zero of \\(\\Xi_A\\) has real part \\(1/2-x\\) for some \\(x\\in U_A\\). For \\(Y=A\\boxtimes B\\) these real parts are thus \\(1/2-(x+y)\\) with \\(x\\in U_A\\) and \\(y\\in U_B\\). For nonempty unitary sums and their products every zero lies on \\(\\operatorname{Re}s=1/2\\), and the entire function is nonzero on \\(\\operatorname{Re}s\\le0\\) and \\(\\operatorname{Re}s\\ge1\\)."
        ]
      },
      {
        "title": "Conductors, epsilon factors and duality",
        "statement": [
          "Every finite parameter admits a Frobenius-semisimple Weil–Deligne representative. Every representative of the given rank yields the prescribed inverse local factor, standard local epsilon factor and Artin exponent \\(a_v\\). Almost everywhere \\(a_v=0\\) and the local epsilon factor equals \\(1\\). For every dual family the functional equation is",
          "=\\(\\Xi_A(s)=\\epsilon_A(s)\\Xi_{A^\\vee}(1-s),\\qquad \\epsilon_A(s)=W_A C_A^{1/2-s},\\)",
          "=\\(C_A=|D_F|^{\\operatorname{rank}A}\\prod_{v\\ \\mathrm{finite}}q_v^{a_v}>0.\\)",
          "The global epsilon factor is the product of the local ones including infinity. The nonzero constant \\(W_A\\) is independent of the auxiliary choices. The inverse local factors, global epsilon factors, conductors and both entire functions multiply over summands and, for a pair, over pairs of summands. In particular",
          "=\\(|W_A|=\\prod_{\\pi\\in A}C_\\pi^{-x_\\pi},\\qquad |W_{A\\boxtimes B}|=\\prod_{(\\pi,\\pi')\\in A\\times B} C_{\\pi\\boxtimes\\pi'}^{-(x_\\pi+x_{\\pi'})}.\\)",
          "For a unitary sum \\(A_0\\) the polar parameters are purely imaginary. If \\(A=A_0[x]\\) with real \\(x\\), its polar parameters are those of \\(A_0\\) translated by \\(-x\\) and \\(\\epsilon_A(s)=\\eta C_A^{1/2-s-x}\\) with \\(|\\eta|=1\\)."
        ]
      },
      {
        "title": "Meromorphic orders and cancellation",
        "statement": [
          "A meromorphic continuation of the all-place product exists, given by \\(\\Xi_A/Q_A\\). All such continuations have the same order \\(o_A(s)\\) at each point, independent of auxiliary choices. These orders add over the terms of \\(A\\), satisfy \\(o_{A^\\vee}(1-s)=o_A(s)\\) and obey \\(o_{A[x]}(s)=o_A(s+x)\\) for real \\(x\\). Put \\(p_A(s)=\\operatorname{mult}_{P_A}(s)+\\operatorname{mult}_{P_A}(s-1)\\). Then",
          "=\\(o_A(s)=o_{A_{1/2-\\operatorname{Re}s}}(s)-p_A(s),\\qquad o_{A_{1/2-\\operatorname{Re}s}}(s)\\ge0.\\)",
          "The line \\(\\operatorname{Re}s=1/2-x\\) contains a zero of \\(\\Lambda_A\\) exactly when \\(x\\in U_A\\), in which case it contains infinitely many. If no two exponents differ by \\(1/2\\), then \\(p_A(s)>0\\) implies \\(o_A(s)=-p_A(s)\\). For every \\(s\\) the character \\(\\nu_{s-1}\\) alone has order \\(-1\\) there. For every cuspidal \\(\\pi\\) there are infinitely many \\(s\\) with \\(o_{\\{\\pi,\\nu_{s-1}\\}}(s)\\ge0\\)."
        ]
      },
      {
        "title": "Product multiplicities and cuspidality",
        "statement": [
          "Let \\(\\langle A,B\\rangle\\) count pairs of equal terms in \\(A\\times B\\). For \\(Y=A\\boxtimes B\\) and every sum \\(C\\) one has",
          "=\\(\\langle Y,C\\rangle=\\langle A,C\\boxtimes B^\\vee\\rangle,\\qquad o_Y(1)=-\\langle A,B^\\vee\\rangle\\quad\\text{if }Y\\text{ is unitary}.\\)",
          "Every sum has a unique dual. For nonempty \\(A,B\\) there are unique adjoint sums \\(X,Z\\) obtained by removing one trivial character from \\(A\\boxtimes A^\\vee,B\\boxtimes B^\\vee\\), respectively. The product \\(Y\\) is cuspidal exactly when both inputs are singletons and \\(X,Z\\) have no common constituent. For singleton inputs \\(o_{X\\boxtimes Z}(1)=1-\\langle Y,Y\\rangle\\), so cuspidality is equivalent to this order being nonnegative."
        ]
      },
      {
        "title": "The classical Riemann hypothesis",
        "statement": [
          "If \\(\\zeta(s)=0\\), \\(s\\ne1\\) and \\(s\\) is outside the negative even integers, then \\(\\operatorname{Re}s=1/2\\)."
        ]
      }
    ],
    "idea": [
      "The analytic input for the [unitary completion](#X083121N00011) includes the critical-line assertion. Twisting by \\(x\\) shifts the argument to \\(s+x\\), and removing the conductor power preserves the zero set. For a pair the twists add. The [product formula](#X128910N00005) multiplies local factors in the common half-plane of convergence and extends the identity to the entire functions after clearing poles.",
      "The [order calculation](#X128803N00024) isolates the summands whose zero line passes through \\(s\\). Division by the polar polynomial then subtracts the two indicated multiplicities. For a nonempty part, [the finite-zero argument](#X004007N00005) would give a polynomial times the exponential of a linear function if there were only finitely many zeros. This contradicts rapid decay up and down the imaginary axis. Removing finitely many possible cancellations leaves infinitely many zeros.",
      "Over \\(\\mathbb Q\\) the [trivial Hecke character](#X026133N00003) gives the zeta series. Its zero exclusion to the right of \\(1/2\\) and reflection of the completion give the classical assertion after accounting for the gamma poles."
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
    "title": "Base change, induction and the strong Artin conjecture for \\(\\mathrm{GL}_n\\)",
    "lead": "Over number fields, restriction and induction of local parameters give isobaric transfers for general linear groups. The theorem also characterizes complex Artin representations among unitary sums and computes the obstruction to Galois descent of a cuspidal representation.",
    "setup": [
      "Let \\(K/F\\) be any extension of number fields with specified embedding \\(F\\hookrightarrow K\\), and put \\(d=[K:F]\\). For a number field \\(L\\), write \\(\\mathbf A_L\\) for the adeles, \\(\\Gamma_L=\\operatorname{Gal}(\\bar L/L)\\) and \\(\\nu_L=|\\det|_{\\mathbf A_L}\\). A field model is a subfield of \\(\\overline{\\mathbf Q}\\) equipped with an isomorphism to \\(L\\). Models of a tower respect the given inclusions.",
      "Use any [local data](#X009186N00072) satisfying the Artin map, epsilon factor and local Langlands axioms. A rank \\(n\\) family over \\(L\\) consists of complex Weil–Deligne parameters at the finite places and Weil representations at embeddings into \\(\\mathbf C\\). Compare families by local isomorphism at every place, including infinity. At a finite place \\(v\\) of residue cardinality \\(q_v\\), geometric Frobenius has degree \\(-1\\). At infinity the pair \\((l,u)\\in\\mathbf Z\\times\\mathbf C\\) denotes the character \\(z\\mapsto(z/|z|)^l|z|^{2u}\\) of \\(\\mathbf C^\\times\\). A family is algebraic if every occurring pair satisfies \\(u+l/2\\in\\mathbf Z\\) at each embedding.",
      "A sum over \\(L\\) is a finite multiset of complex cuspidal automorphic representations of \\(\\mathrm{GL}_{n_i}(\\mathbf A_L)\\) with \\(n_i>0\\). Its rank is \\(\\sum_i n_i\\), its length counts constituents with multiplicity, and \\([A:\\pi]\\) denotes a multiplicity. A single cusp stands for its singleton. The empty sum has rank and length zero. Call a sum unitary if all its constituents are unitary. Write \\(A\\) for sums over \\(F\\) and \\(B\\) for sums over \\(K\\).",
      "A family represents a sum if it is locally the direct sum of its constituents' parameters. For \\(U\\subseteq\\mathbf R\\) call a family isobaric with exponents in \\(U\\) if it represents a sum with central exponents \\(x_i\\in U\\), ordered nonincreasingly, and is the parameter family of an automorphic quotient of the associated induced representation. The absolute central character of a rank \\(n_i\\) constituent at a scalar idele \\(z\\) is \\(|z|_{\\mathbf A_L}^{n_ix_i}\\). Without a bound on exponents take \\(U=\\mathbf R\\).",
      "[Base change](#X011069N00016) \\(R=R_{K/F}\\) is prescribed by restriction of Weil–Deligne parameters at every \\(w\\mid v\\) and of Weil representations at infinity. [Automorphic induction](#X011069N00017) \\(I=I_{K/F}\\) is prescribed by the direct sum of local inductions over \\(w\\mid v\\), including induction from complex to real Weil groups. These relations use every compatible choice of local embeddings. A descent of \\(B\\) is a sum \\(A\\) with \\(RA=B\\). The product \\(\\boxtimes\\) denotes the operation prescribed by tensoring the local parameters.",
      "At an unramified finite place let \\(S_v(A)\\) be the Satake multiset and \\(P_v(A,T)=\\prod_{\\alpha\\in S_v(A)}(1-\\alpha T)\\). Almost everywhere means outside a finite set of finite places. For a unitary sum the real pole label \\(t\\) counts copies of \\(\\nu_L^{-it}\\), with the corresponding pair of factors \\((s-it)(s-1-it)\\) used to clear the poles."
    ],
    "parts": [
      {
        "title": "Isobaric sums and their transfers",
        "statement": [
          "Every sum admits a family of its rank, unique up to local isomorphism. A family is isobaric exactly when it represents a unique sum. Exponent zero is equivalent to unitarity of that sum. For every field model, its cuspidal forms correspond bijectively to the cuspidal representations over the given field, with the same families after transport. For two sums over the same field there is a unique sum realizing their local tensor product.",
          "For every \\(n\\ge0\\) and \\(U\\subseteq\\mathbf R\\), each isobaric family of rank \\(n\\) over \\(F\\) with exponents in \\(U\\) admits restriction to \\(K\\), and each such family over \\(K\\) admits induction to \\(F\\). Every family satisfying the respective local relations is isobaric with exponents in \\(U\\). Both maps on sums exist uniquely, with",
          "=\\(\\operatorname{rk}(RA)=\\operatorname{rk}A,\\qquad \\operatorname{rk}(IB)=d\\operatorname{rk}B.\\)",
          "Base change along \\(g\\in\\operatorname{Aut}_F K\\) gives a unique conjugate \\(B^g\\) of unchanged length. Every \\(RA\\) is invariant under these automorphisms and is unitary exactly when \\(A\\) is. If \\(RA\\) is algebraic, so is \\(A\\). For a unitary sum either transfer is cuspidal precisely when the source is a singleton and occurs with multiplicity one after applying the reverse transfer."
        ]
      },
      {
        "title": "Complex Artin representations and their completed functions",
        "statement": [
          "For each \\(n\\ge0\\) and each continuous \\(r\\colon\\Gamma_F\\to\\mathrm{GL}_n(\\mathbf C)\\) there is a family obtained by restriction of \\(r\\) to the local Weil groups at every place, with finite monodromy operator zero. Every such family is unitary isobaric and is cuspidal precisely when \\(r\\) is irreducible. A second continuous representation gives this family exactly when conjugate to \\(r\\). A unitary isobaric family arises in this way exactly when \\(\\mathbf C^\\times\\) acts trivially at every infinite place.",
          "Suppose \\(n>0\\) and put \\(b=\\dim_{\\mathbf C}(\\mathbf C^n)^{\\Gamma_F}\\). Choose degree \\(-1\\) Frobenius lifts, embeddings representing the infinite places and local additive characters forming a global character trivial on \\(F\\), with the prescribed trace normalization at infinity. For every such choice, multiplying the completed Euler product for \\(\\Re s>1\\) by \\((s(s-1))^b\\) gives an entire continuation \\(E_r\\) of order at most one, bounded on closed vertical strips of finite width, with all zeros on \\(\\Re s=1/2\\). For any dual family the corresponding completion satisfies",
          "=\\(E_r(s)=W C^{1/2-s}E_{r^\\vee}(1-s),\\qquad |W|=1,\\qquad C=|D_F|^n\\prod_v q_v^{a_v}.\\)",
          "Here \\(D_F\\) is the discriminant and \\(a_v\\) the finite conductor exponent. Almost all \\(a_v\\) vanish and almost all local epsilon functions are one. The product of the epsilon functions over all places is \\(W C^{1/2-s}\\), independent of the auxiliary choices."
        ]
      },
      {
        "title": "Satake parameters and induction of local factors",
        "statement": [
          "For models \\(F\\subseteq K\\subset\\overline{\\mathbf Q}\\) the distinguished finite correspondence respects transport under compatible local field isomorphisms. At real embeddings one restricts the real parameter to \\(\\mathbf C^\\times\\). At complex embeddings conjugation changes \\((l,u)\\) to \\((-l,u)\\). With \\(f_w=f(w/v)\\) the residue degree, the respective identities almost everywhere already characterize \\(R\\) and \\(I\\).",
          "=\\(S_w(RA)=\\{\\alpha^{f_w}:\\alpha\\in S_v(A)\\},\\qquad P_v(IB,T)=\\prod_{w\\mid v}P_w(B,T^{f_w}).\\)",
          "For \\(n=\\operatorname{rk}B\\), the finite factors at every \\(v\\) satisfy the induction formulas with [local constants](#X077530N00008) \\(\\lambda_{w/v}\\).",
          "=\\(L_v(IB,s)^{-1}=\\prod_{w\\mid v}L_w(B,s)^{-1},\\qquad \\varepsilon_v(IB,s)=\\prod_{w\\mid v}\\bigl(\\lambda_{w/v}^{n}\\varepsilon_w(B,s)\\bigr).\\)",
          "The archimedean shifts and inverse factors of \\(IB\\) agree with those of \\(B\\), while \\(\\varepsilon_\\infty(IB)=i^{hn}\\varepsilon_\\infty(B)\\) for \\(h\\) complex places of \\(K\\) above real places of \\(F\\). For unitary \\(B\\) the conductor, global epsilon function, pole multiset and entire completion with the poles cleared are unchanged."
        ]
      },
      {
        "title": "Projection, reciprocity and the cuspidality test",
        "statement": [
          "For models \\(F\\subseteq K\\subset\\overline{\\mathbf Q}\\) the finite tensor parameter for \\((A,IB)\\) is induced from the tensor parameter for \\((RA,B)\\). Any two unitary sums over one field have a weak tensor product, prescribed by pairwise Satake products almost everywhere. For unitary \\(A,B\\) induction carries every such product for \\((RA,B)\\) to the product for \\((A,IB)\\). For each real \\(t\\) the two counts of ordered constituent pairs \\((\\pi,\\pi')\\) satisfying \\(\\pi'\\nu^{it}=\\pi^\\vee\\) agree. Writing \\(\\langle X,Y\\rangle\\) for the number of equal constituent pairs with multiplicities,",
          "=\\(\\langle A,IB\\rangle=\\langle RA,B\\rangle.\\)",
          "Conjugates exist along all isomorphisms of field models. For a unitary cusp \\(\\pi\\) over \\(K\\), \\(I\\pi\\) is cuspidal precisely when, for every nonidentity \\(F\\)-embedding \\(\\sigma\\colon K\\hookrightarrow\\overline{\\mathbf Q}\\), the base changes to \\(K\\,\\sigma K\\) of \\(\\pi\\) and any corresponding conjugate on \\(\\sigma K\\) have no common constituent."
        ]
      },
      {
        "title": "Transfer on the Langlands group",
        "statement": [
          "A [Langlands datum](#X009173N00021) exists. For each such datum and compatible models \\(F\\subseteq K\\subset\\overline{\\mathbf Q}\\) let \\(H_F,H_K\\) be the inverse images of \\(\\Gamma_F,\\Gamma_K\\) under the Galois projection of its group. For compatible continuous unitary representations of these subgroups, meaning representations giving the prescribed local traces of the tempered sums, \\(R\\) is characterized by restriction and \\(I\\) by the induced character.",
          "For every finite list of model extensions \\(E_j/F\\) and unitary sums of ranks \\(n_j\\) over \\(E_j\\), there exist local parameters and a global homomorphism over \\(\\Gamma_F\\) realizing those entries,",
          "=\\(\\phi\\colon H_F\\longrightarrow\\left(\\prod_{j,\\,t:E_j\\hookrightarrow_F\\overline{\\mathbf Q}}\\mathrm U(n_j)\\right)\\rtimes\\Gamma_F.\\)",
          "Here \\(\\Gamma_F\\) permutes the embeddings. The global parameter is unique up to conjugacy by the unitary factors. Each continuous homomorphism \\(r\\) of this semidirect product to \\(\\mathrm U(m)\\) gives a unique unitary lift, tempered everywhere, with local constituent lists independent of all choices. For every \\(\\phi\\), the composite \\(r\\circ\\phi\\) realizes the lift. Irreducibility of the composite is equivalent to cuspidality, and the contragredient gives the dual lift. For each real \\(t\\) there exists a unique unitary norm character on \\(H_F\\) with local values \\(q_v^{-it\\deg(w)}\\). Its simultaneous eigenspace in \\(r\\circ\\phi\\) has dimension equal to the multiplicity of \\(t\\) in the pole multiset."
        ]
      },
      {
        "title": "Descent by extension of parameters",
        "statement": [
          "For arbitrary \\(K/F\\), choose compatible field models and a Langlands datum. Denote the subgroups over \\(\\Gamma_F,\\Gamma_K\\) by \\(H_F,H_K\\). If \\(B\\) is unitary and has a compatible unitary model representation of \\(H_K\\), descent of \\(B\\) is equivalent to continuous unitary extension of that representation to \\(H_F\\). On fixed models, suppose the Langlands datum admits the prescribed splitting \\(\\mathbf R\\times C\\) by logarithmic norm, with \\(C\\) compact metrizable Hausdorff. For any sum \\(B\\) with a continuous semisimple complex parameter on \\(H_K\\), descent is then equivalent to a continuous extension to \\(H_F\\). Every such extension parametrizes a descent.",
          "Maps \\(u\\colon\\Gamma_K\\to\\Gamma_F\\) induced by identifications \\(\\bar F\\simeq\\bar K\\) extending \\(F\\hookrightarrow K\\) exist. For any such \\(u\\), prime \\(\\ell\\) and field isomorphism \\(\\iota\\colon\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\), let \\(\\tau\\colon\\Gamma_K\\to\\mathrm{GL}_n(\\overline{\\mathbf Q}_\\ell)\\) be semisimple and geometric, meaning continuous, finitely ramified and de Rham. Suppose its inverse arithmetic Frobenius eigenvalues agree via \\(\\iota\\) with those of a family of \\(B\\) almost everywhere. Then",
          "=\\(B\\text{ descends}\\quad\\Longleftrightarrow\\quad \\exists\\,\\rho\\colon\\Gamma_F\\to\\mathrm{GL}_n(\\overline{\\mathbf Q}_\\ell),\\qquad \\rho\\circ u=\\tau.\\)",
          "Here \\(\\rho\\) need only be a group homomorphism. Every extension is geometric and semisimple, and any sum matching it has base change \\(B\\). The extension criterion and the geometricity and semisimplicity conclusions hold on field models with the [exact correspondence](#X078308N00035) in place of matching, including its conditions on local parameters, weights, real signs and constituents."
        ]
      },
      {
        "title": "Galois and cyclic extensions",
        "statement": [
          "Suppose \\(K/F\\) is Galois with group \\(G\\). For unitary \\(B\\) on models, \\(RIB=\\sum_{g\\in G}B^g\\), and \\(IB\\) is cuspidal precisely when \\(B\\) is a cusp with trivial stabilizer.",
          "Suppose further that \\(G\\) is cyclic. For arbitrary sums, \\(B\\) descends exactly when invariant, and \\(A\\) is induced exactly when fixed by twisting by every character of \\(G\\) viewed as a rank-one Artin constituent. In each test a unitary cuspidal target admits a unitary cuspidal source whenever the test holds.",
          "In the model, cyclic data exist for each specified cyclic quotient of \\(\\Gamma_F\\) with kernel \\(\\Gamma_K\\). In the two invariance tests it suffices to use a generator of \\(G\\) and a faithful character \\(\\eta\\), respectively. For unitary \\(A\\) one has",
          "=\\(IRA=\\sum_{j=0}^{d-1}A\\otimes\\eta^j.\\)",
          "Thus \\(RA\\) is cuspidal precisely when \\(A\\) is cuspidal and has no self-twist by \\(\\eta^j\\) with \\(0<j<d\\). Two unitary cusps have the same base change exactly when they differ by a power of \\(\\eta\\)."
        ]
      },
      {
        "title": "Orbits and fibres of Galois base change",
        "statement": [
          "Suppose \\(K/F\\) is Galois with group \\(G\\). Every cusp \\(\\pi\\) over \\(K\\) occurs in the base change of some cusp over \\(F\\). For any cusp \\(\\tau\\) over \\(F\\) write \\(m=[R\\tau:\\pi]\\) and \\(O_\\pi\\) for the orbit of \\(\\pi\\). Then \\(m=[I\\pi:\\tau]\\) and",
          "=\\(m>0\\ \\Longrightarrow\\ \\left(R\\tau=m\\sum_{\\pi'\\in O_\\pi}\\pi'\\quad\\text{and}\\quad m^2|O_\\pi|\\le d\\right).\\)",
          "The length of \\(R\\tau\\) divides \\(d\\). If \\(R\\tau=\\pi\\), then \\(\\tau\\boxtimes\\xi\\) is cuspidal for every cuspidal Artin constituent \\(\\xi\\) trivial over \\(K\\). These products give precisely the cusps whose base change contains \\(\\pi\\), each for a unique \\(\\xi\\). The base change of \\(\\tau\\boxtimes\\xi\\) equals \\(\\pi\\) precisely when \\(\\operatorname{rk}\\xi=1\\). In the model triviality means \\(R\\xi\\) is \\(\\operatorname{rk}\\xi\\) copies of the trivial character.",
          "Base change is additive. The stabilizer of \\(\\pi\\) fixes a unique corresponding intermediate field \\(M\\), with \\([M:F]=|O_\\pi|\\). The cusp \\(\\pi\\) is invariant over \\(M\\). For every \\(m\\ge0\\), induction from \\(M\\) to \\(F\\) bijects the descents of \\(m\\pi\\) to \\(M\\) with the descents of \\(m\\sum_{\\pi'\\in O_\\pi}\\pi'\\) to \\(F\\), preserving length. Hence \\(B\\) descends exactly when invariant and each \\([B:\\pi]\\pi\\) descends to its stabilizer field.",
          "If \\(R\\tau=\\pi_0\\) and \\(\\pi_0\\boxtimes\\chi=\\pi\\) for cusps with \\(\\chi\\) invariant of any rank, tensoring by \\(\\tau\\) similarly gives a length-preserving bijection from the descents of \\(m\\chi\\) to those of \\(m\\pi\\) over \\(F\\)."
        ]
      },
      {
        "title": "Finite twists and the obstruction class",
        "statement": [
          "Let \\(K/F\\) be Galois with group \\(G\\). Each invariant cusp becomes a base change after twisting by an invariant finite-order character. Its source can be taken cuspidal of the same rank and unitary for unitary input. One can choose finite characters \\(\\chi_\\pi\\) simultaneously for all cusps with \\(\\chi_{\\pi^g}=\\chi_\\pi^g\\) so that replacing each constituent \\(\\pi\\) by \\(\\pi\\boxtimes\\chi_\\pi\\) makes every invariant sum descend. Conversely, if a twist of \\(B\\) by one invariant rank-one character descends, \\(B\\) is invariant.",
          "There is a function \\(o\\) on cusps over \\(K\\) with values in \\(H^2(G,\\mathbf C^\\times)\\) for the trivial action, with the following properties on invariant cusps. It adds under cuspidal tensor products, which remain invariant. Every class occurs on a finite invariant character \\(\\chi\\). For such a character its class is represented by \\((g,h)\\mapsto\\chi(s_gs_hs_{gh}^{-1})\\), using the associated Galois character and lifts \\(s_g\\in\\operatorname{Gal}(\\bar K/F)\\).",
          "For every invariant cusp \\(\\pi\\) and integer \\(m\\ge0\\), \\(m\\pi\\) descends precisely when there are matrices and a scalar two-cocycle satisfying",
          "=\\(P_g\\in\\mathrm{GL}_m(\\mathbf C),\\quad P_gP_h=c(g,h)P_{gh},\\qquad [c]=o(\\pi).\\)",
          "A cuspidal source exists exactly when the projective action can be chosen irreducible. Thus \\(\\pi\\) descends exactly when \\(o(\\pi)=0\\). A multiplicity-free sum of invariant cusps admits one common finite invariant twist giving descent exactly when all their classes agree."
        ]
      }
    ],
    "idea": [
      "The [number field comparison](#X128727N00001) transports the transfer and Artin assertions from subfields of \\(\\overline{\\mathbf Q}\\). There the [Artin correspondence](#X128395N00001) identifies irreducibles with cusps of Artin type. [Counting trivial constituents](#X128635N00010) gives the dimension of invariants and hence the exponent of the pole polynomial.",
      "On the Langlands group, base change restricts a representation and induction sums its character over conjugates. [Frobenius reciprocity](#X084278N00009) compares the two constituent counts for unitary sums. [Clifford theory](#X128997N00027) reduces an entire orbit to copies of one member over its stabilizer field.",
      "First [twist an invariant cusp into a base change](#X129020N00001) by a finite invariant character. Evaluating its inverse on the multiplication defect of Galois lifts gives the obstruction cocycle. The [multiplicity space](#X129000N00023) carries the corresponding projective action. Since [every class occurs](#X129057N00001) on a character, a common twist cancels a common class. Conversely, descent of a multiplicity-free sum of invariant members forces each member to descend separately."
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
    "title": "Purity and the Riemann hypothesis for \\(\\ell\\)-adic Galois representations over number fields",
    "lead": "For \\(\\ell\\)-adic representations of \\(G_F\\) over a number field \\(F\\), the growth of integral Frobenius traces detects the largest weight. The theorem locates zeros of partial products in a half-plane and of pure completions on the whole plane.",
    "setup": [
      "Let \\(F\\) be a number field, \\(G_F=\\operatorname{Gal}(\\overline F/F)\\) and \\(\\ell\\) a rational prime. Unless otherwise stated, a representation is a continuous homomorphism \\(G_F\\to\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\) of finite rank, unramified outside finitely many places. Write \\(\\chi_\\ell\\) for the cyclotomic character. At a finite place \\(v\\) of norm \\(q_v\\) use \\(g_v\\) for a lift of arithmetic Frobenius \\(x\\mapsto x^{q_v}\\). The geometric Frobenius convention uses \\(g_v^{-1}\\). Duality relates them by",
      "=\\(\\rho^\\vee(g_v^{-1})=\\rho(g_v)^{\\mathsf t}.\\)",
      "Call \\(\\theta\\in\\mathbb R\\) a trace exponent of \\(\\rho\\) if there is a real constant \\(C\\) such that, at a set of places of natural density one ordered by norm, every lift has trace \\(a_v\\in\\mathbb Z\\) with \\(|a_v|\\le Cq_v^\\theta\\). Call \\(\\rho\\) integral if some trace exponent exists. A place is good for \\(\\rho\\) if its residue characteristic \\(p\\) differs from \\(\\ell\\), does not divide \\(\\operatorname{disc}F\\), and \\(\\rho\\) is unramified at every place above \\(p\\).",
      "A Weil integer of weight \\(w\\) at \\(v\\) is an algebraic integer all of whose complex conjugates have modulus \\(q_v^{w/2}\\). A weight-\\(w\\) piece \\(U\\) of \\(\\rho\\), with \\(w\\in\\mathbb Z_{\\ge0}\\), is a representation each of whose irreducible constituents occurs in \\(\\rho\\) and has only Weil integers of weight \\(w\\) as arithmetic Frobenius eigenvalues at every good place of \\(\\rho\\). A finite set \\(S\\) is admissible for \\((\\rho,U)\\) if every \\(v\\notin S\\) is good for \\(\\rho\\) and unramified for \\(U\\).",
      "In the trace convention write \\(P_v(U)\\) for the characteristic polynomial of \\(g_v\\) on the inertia coinvariants of \\(U\\). For a field embedding \\(\\iota\\colon\\overline{\\mathbb Q}_\\ell\\hookrightarrow\\mathbb C\\) write the partial product, wherever convergent, as",
      "=\\(L^S(U,\\iota,s)=\\prod_{v\\notin S}\\prod_{\\alpha\\in\\operatorname{Roots}(\\iota P_v(U))}(1-\\alpha q_v^{-s})^{-1}.\\)",
      "Always count roots with multiplicity. In a completion of weight \\(w\\) the normalized variable is \\(z=s-w/2\\). Use \\(\\Gamma_{\\mathbb R}(z)=\\pi^{-z/2}\\Gamma(z/2)\\) and \\(\\Gamma_{\\mathbb C}(z)=2(2\\pi)^{-z}\\Gamma(z)\\). Order at most one for an entire function \\(f\\) means \\(|f(s)|\\le C_\\delta\\exp(|s|^{1+\\delta})\\) for every \\(\\delta>0\\) and a suitable \\(C_\\delta\\).",
      "Call a continuous finitely ramified representation geometric if it is de Rham at every embedding \\(\\overline F\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\). For the geometric assertions and companions take \\(\\iota\\) to be an isomorphism. Purity of weight \\(w\\in\\mathbb Z\\) in this convention requires that at infinitely many finite places every eigenvalue \\(\\alpha\\) of \\(\\rho(g_v^{-1})\\), for every lift, satisfy \\(|\\iota\\alpha|^2=q_v^w\\). Companions have equal rank over the same \\(F\\) and identical inverse Frobenius eigenvalue multisets almost everywhere under the chosen coefficient isomorphisms.",
      "Assertions involving automorphic parameters apply to every choice of compatible local Artin maps, epsilon factors and Langlands correspondences. A number field model is an identification of \\(F\\) with a subfield of \\(\\overline{\\mathbb Q}\\) together with an extension to the algebraic closures.",
      "For inverse Frobenius at integral weight \\(w\\), the Tate multiplicity is zero for odd \\(w\\) and counts composition factors \\(\\chi_\\ell^{-j}\\) for \\(w=2j\\). An integral summand \\(U\\) is a representation with \\(\\operatorname{tr}V=\\chi_\\ell^a\\operatorname{tr}U+\\operatorname{tr}U'\\) on \\(G_F\\) for some integer \\(a\\ge0\\), integral representation \\(V\\) and auxiliary group representation \\(U'\\)."
    ],
    "parts": [
      {
        "title": "Frobenius polynomials and composition series",
        "statement": [
          "Coefficient embeddings into \\(\\mathbb C\\) exist, and every finite place admits Frobenius lifts. All but finitely many places are good for a given representation. The polynomial \\(P_v(U)\\) exists at every finite place, is independent of the prime above \\(v\\) and the lift, and at unramified places equals the full characteristic polynomial.",
          "Finite direct sums and composition series exist. For every series the irreducible subquotients are precisely its factors up to isomorphism. For \\(j\\ge0\\) the multiplicity of \\(\\chi_\\ell^j\\) is independent of the series, and this rank-one character has trace exponent \\(j\\)."
        ]
      },
      {
        "title": "Weights detected by integral traces",
        "statement": [
          "For integral \\(\\rho\\) and any composition series, the factors \\(T_i\\) have weights \\(w_i\\in\\mathbb Z_{\\ge0}\\). At every good place the eigenvalues of \\(T_i(g_v)\\) are Weil integers of weight \\(w_i\\). The factor polynomials there have coefficients in the integers of one number field \\(E\\subset\\overline{\\mathbb Q}_\\ell\\). For each \\(i\\) and each embedding \\(E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\), the conjugated polynomials agree with those of a single factor \\(T_j\\) simultaneously at all good places.",
          "At these places the polynomials of \\(\\rho\\) and of the direct sum of all factors of any one weight have integer coefficients. The latter sum is unramified there and is a piece of that weight. In positive rank",
          "=\\(\\min\\{\\theta:\\theta\\text{ is a trace exponent of }\\rho\\}=\\frac12\\max_i w_i.\\)",
          "More generally, let \\(E\\) be any number field. Suppose representations indexed by \\(\\mu\\colon E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\) have arithmetic Frobenius traces \\(\\mu(a_v)\\) on a common density-one set, where \\(a_v\\in\\mathcal O_E\\) and \\(|\\tau(a_v)|\\le Cq_v^\\theta\\) for every complex embedding \\(\\tau\\). Their direct sum has trace exponent \\(\\theta\\), and each constituent of each summand is a constituent and a piece of some weight of the sum."
        ]
      },
      {
        "title": "Partial products and the prime sum",
        "statement": [
          "If \\(\\rho\\) has trace exponent \\(\\theta\\) and \\(S\\) is admissible for \\((\\rho,\\rho)\\), then for every \\(\\iota\\) the product \\(L^S(\\rho,\\iota,s)\\) converges on \\(\\operatorname{Re}s>1+\\theta\\) and extends meromorphically to \\(\\mathbb C\\).",
          "Fix \\(W\\in\\mathbb Z_{\\ge0}\\). Take \\(U=\\rho\\) if \\(W/2\\) is its least trace exponent, or let \\(U\\) be a weight-\\(W\\) piece of an integral \\(\\rho\\). Put \\(h=\\lfloor W/2\\rfloor\\) and let \\(m\\) count the factors \\(\\chi_\\ell^h\\) in \\(U\\). For every admissible \\(S\\) and every \\(\\iota\\) the product converges on \\(\\operatorname{Re}s>1+W/2\\). There is a function \\(f\\) holomorphic on \\(\\operatorname{Re}s>W/2\\) such that",
          "=\\(L^S(U,\\iota,s)=\\frac{f(s)}{(s-h-1)^m}\\qquad(\\operatorname{Re}s>1+W/2).\\)",
          "Every zero of \\(f\\) in its half-plane has real part \\((W+1)/2\\). For real \\(t\\), the number of zeros there with ordinates in \\([t-1,t+1]\\), counted with multiplicity, is \\(O_f(\\log(2+|t|))\\). For even \\(W\\) one has \\(f(h+1)\\ne0\\). For an odd-weight piece \\(m=0\\). For either choice of \\(U\\), if \\(S\\) is any finite set containing the places over \\(\\ell\\), the product defined sufficiently far to the right extends meromorphically to \\(\\operatorname{Re}s>W/2\\) and all its zeros there lie on the same line.",
          "When \\(U=\\rho\\) and \\(W/2\\) is its least trace exponent, one \\(f\\) for each admissible \\(S\\) works for all \\(\\iota\\). The integer traces at good places satisfy",
          "=\\(\\sum_{\\substack{v\\ \\mathrm{good}\\\\q_v\\le x}}a_v\\log q_v=\\frac{mx^{h+1}}{h+1}+O\\bigl(x^{(W+1)/2}\\log^2 x\\bigr).\\)"
        ]
      },
      {
        "title": "Completion and uniqueness for a weight piece",
        "statement": [
          "Let \\(U\\) be a weight-\\(w\\) piece of rank \\(d\\) of an integral \\(\\rho\\). Fix \\(\\iota\\) and an admissible \\(S\\). Let \\(m\\) count the factors \\(\\chi_\\ell^{\\lfloor w/2\\rfloor}\\) in \\(U\\). There is an entire completion of order at most one, given for \\(\\operatorname{Re}z>1\\) by",
          "=\\(\\xi(s)=[z(z-1)]^m Q^s\\Gamma_{\\mathbb R}(z)^a\\Gamma_{\\mathbb R}(z+1)^b\\prod_{h\\in H}\\Gamma_{\\mathbb C}(s-h)\\,R(s)L^S(U,\\iota,s).\\)",
          "Here \\(Q>0\\), \\(a,b\\) are nonnegative integers and \\(H\\) is a multiset of integers \\(0\\le h<w/2\\). One has \\(a+b+2|H|=d[F:\\mathbb Q]\\) and \\(a=b=0\\) for odd \\(w\\). The finite correction \\(R\\) is a quotient of finite products of \\(1-\\alpha p^{-s}\\) for rational primes \\(p\\) with \\(|\\alpha|\\le p^{w/2}\\). For some \\(|\\eta|=1\\),",
          "=\\(\\xi(s)=\\eta\\,\\overline{\\xi(w+1-\\bar s)},\\qquad \\xi(s)=0\\ \\Longrightarrow\\ \\operatorname{Re}s=(w+1)/2.\\)",
          "The data \\(a,b,H,Q,\\eta,\\xi\\) are unique, as is \\(R\\) as a function on \\(\\operatorname{Re}z>0\\). If \\(P_v(U)\\) lies in \\(\\mathbb Z[X]\\) for all \\(v\\notin S\\), then \\(\\eta=\\pm1\\) and \\(\\xi(s)=\\eta\\xi(w+1-s)\\).",
          "Consider any meromorphic completion on \\(\\mathbb C\\) without the pole polynomial, with positive scale, real gamma factors \\(\\Gamma_{\\mathbb R}(z+\\mu)\\) with \\(\\operatorname{Re}\\mu>-1/2\\) and correction bounds \\(|\\alpha|<p^{(w+1)/2}\\). If it satisfies the conjugate reflection outside a discrete set, it has the same scale and root number and agrees in its correction on \\(\\operatorname{Re}z\\ge1/2\\). Its shift multiset consists of \\(a\\) zeros, \\(b\\) ones and the pair \\(w/2-h,w/2-h+1\\) for each \\(h\\in H\\)."
        ]
      },
      {
        "title": "Inverse Frobenius on inertia invariants",
        "statement": [
          "Fix a number field \\(E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\), a coefficient embedding \\(\\iota\\) and \\(w\\in\\mathbb Z_{\\ge0}\\). Suppose a continuous rank-\\(r\\) representation is unramified outside a finite set and, outside that set, the characteristic polynomials of \\(g_v^{-1}\\) come from \\(\\mathcal O_E[X]\\) with all roots of modulus \\(q_v^{w/2}\\) under every complex embedding. This assertion requires no semisimplicity.",
          "At every finite place the characteristic polynomial of inverse Frobenius on inertia invariants is independent of the choices. Let \\(\\alpha_v\\) run through its roots under \\(\\iota\\). The normalized product",
          "=\\(L^{(\\ell)}(z)=\\prod_{v\\nmid\\ell}\\prod_{\\alpha_v}(1-\\alpha_v q_v^{-w/2-z})^{-1}\\)",
          "converges for \\(\\operatorname{Re}z>1\\), including the factors at ramified places away from \\(\\ell\\). There exist a positive integer \\(N\\), multisets \\(M\\) of nonnegative integers and \\(B\\) of complex numbers, and a unit complex number \\(\\epsilon\\) such that",
          "=\\(\\Xi(z)=[z(z-1)]^m N^{z/2}\\prod_{k\\in M}\\Gamma_{\\mathbb R}(z+k/2)\\prod_{\\beta\\in B}(1-\\beta\\ell^{-z})^{-1}L^{(\\ell)}(z)\\)",
          "extends to an entire function satisfying \\(\\Xi(z)=\\epsilon\\,\\overline{\\Xi(1-\\bar z)}\\) with zeros only on \\(\\operatorname{Re}z=1/2\\). Here \\(m=0\\) for odd \\(w\\), while for \\(w=2j\\) it counts \\(\\chi_\\ell^{-j}\\) in every composition series. One has \\(|B|\\le r[F:\\mathbb Q]=|M|\\), \\(|\\beta|\\le1\\) and \\(k\\le w+2\\) with \\(k\\equiv w\\bmod 2\\). The factor at \\(\\ell\\) is given by the existence of \\(B\\) without a prescribed Galois formula."
        ]
      },
      {
        "title": "Pure geometric representations and local compatibility",
        "statement": [
          "Let \\(\\rho\\) be geometric of rank \\(r\\), pure of weight \\(w\\in\\mathbb Z\\) for the coefficient isomorphism \\(\\iota\\). There is a unique isobaric parameter family up to isomorphism matching its inverse Frobenius eigenvalues almost everywhere. The family is algebraic of rank \\(r\\), with exponents \\(-w/2\\). It comes from a cuspidal representation of \\(\\mathrm{GL}_r(\\mathbb A_F)\\) exactly when \\(\\rho\\) is irreducible. Its cuspidal terms become unitary tempered after twisting by \\(|\\det|^{w/2}\\). The dual is geometric of weight \\(-w\\) and matches the contragredient. Its sum in a number field model is unique even among sums agreeing at almost all places or satisfying exact compatibility for some assignment of weights.",
          "In every number field model the cuspidal terms have irreducible Galois realizations whose characteristic polynomials multiply to that of \\(\\rho\\) at every group element. For each term sphericality corresponds to unramifiedness away from \\(\\ell\\) and crystallinity above \\(\\ell\\), with matching Satake roots. At every finite place Weil–Deligne realizations exist. In every compatible local model their complexifications after Frobenius semisimplification agree with the automorphic parameter. For any Frobenius of degree \\(-1\\) the weight spaces span and the monodromy operator induces bijections",
          "=\\(N^i\\colon V_{w+i}\\longrightarrow V_{w-i}\\qquad(i\\ge0).\\)",
          "The Serre factors are unique. At finite places they are the factors of these Weil–Deligne realizations. Away from \\(\\ell\\) the local polynomial uses inverse Frobenius on inertia invariants. The inverse local \\(L\\)-factors agree with the automorphic ones for every auxiliary choice, and the epsilon factors agree when the additive character has scale one.",
          "The uniquely determined Hodge–Tate weights \\(a\\) partition among the cuspidal terms, giving archimedean parameters \\((w-2a,-w/2)\\). Conjugate embeddings pair \\(a\\) with \\(w-a\\). At a real place the conjugation trace is \\(\\mathrm i^w\\) times the sum of the parameter traces at the Weil element \\(j\\). The two middle multiplicities sum to the number of weights \\(2a=w\\). Adding the number of weights \\(2a<w\\) to each gives the eigenspace dimensions for signs \\(\\pm(-1)^{\\lfloor w/2\\rfloor}\\)."
        ]
      },
      {
        "title": "Serre factors and the dual functional equation",
        "statement": [
          "On each number field model the designated local reciprocity maps satisfy the correspondence and transport laws. The normalization uses Deligne constants, inverse Artin reciprocity on Weil elements, the standard additive character \\(\\psi_v\\) and self-dual measures giving the integer ring volume \\(q_v^{-n(\\psi_v)/2}\\) for additive conductor exponent \\(n(\\psi_v)\\). Each cuspidal term has the prescribed finite and archimedean components. Twisting multiplies forms by the determinant norm power, and the adelic outer involution realizes contragredients. A norm character spans its line. The character \\(|\\cdot|^{-it}\\) is unitary for real \\(t\\), and its multiplicity in an isobaric sum counts the pole parameter \\(t\\).",
          "For geometric \\(\\rho\\) pure of weight \\(w\\in\\mathbb Z\\), let \\(L_\\rho(s)\\) be the product of all finite Serre factors and \\(\\Gamma_\\rho(s)\\) the archimedean product. Set \\(m=0\\) for odd \\(w\\) and let \\(m\\) be the multiplicity of \\(\\chi_\\ell^{-j}\\) for \\(w=2j\\). With \\(z=s-w/2\\), the function initially given on \\(\\operatorname{Re}z>1\\) by",
          "=\\(\\Lambda_\\rho(s)=[z(z-1)]^m\\Gamma_\\rho(s)L_\\rho(s)\\)",
          "extends to an entire function. The dual uses weight \\(-w\\) and the same \\(m\\). Their equations and zero restrictions are",
          "=\\(\\Lambda_\\rho(s)=\\epsilon_\\rho(s)\\Lambda_{\\rho^\\vee}(1-s),\\qquad \\epsilon_\\rho(s)=\\eta C^{(w+1)/2-s},\\)",
          "=\\(\\Lambda_\\rho(s)=0\\ \\Longrightarrow\\ \\operatorname{Re}s=(1+w)/2,\\qquad \\Lambda_{\\rho^\\vee}(s)=0\\ \\Longrightarrow\\ \\operatorname{Re}s=(1-w)/2.\\)",
          "Here \\(|\\eta|=1\\) and \\(\\epsilon_\\rho\\) is the product of the archimedean and finite epsilon factors, almost all finite ones being \\(1\\). In every model the conductor is \\(C=|\\operatorname{disc}F|^r\\prod_{v\\ \\mathrm{finite}}q_v^{a_v}\\) with local Artin exponents including monodromy. This conductor identity holds for any Serre completion, even with other permitted pole shifts.",
          "For semisimple geometric \\(\\rho\\) there are pure irreducible geometric factors \\(\\rho_j\\) of weights \\(w_j\\) whose characteristic polynomials multiply to that of \\(\\rho\\) at every group element. The equations, inverse local factors and epsilon factors multiply for \\(\\rho\\) and its dual. The Euler products hold where \\(\\operatorname{Re}s>1+w_j/2\\) for every \\(j\\), and on the dual side where \\(\\operatorname{Re}s>1-w_j/2\\) for every \\(j\\). Every zero of \\(\\prod_j\\Lambda_{\\rho_j}(s)\\) has real part \\((1+w_j)/2\\) for some \\(j\\)."
        ]
      },
      {
        "title": "The normalized geometric series",
        "statement": [
          "Let \\(\\rho\\) be geometric of rank \\(r\\) and pure of weight \\(w\\). Write \\(z=s-w/2\\), let \\(m\\) be the Tate multiplicity, and put \\(\\Lambda_\\rho(s)=[z(z-1)]^m\\Gamma_\\rho(s)L_\\rho(s)\\) using its Serre factors. With Artin conductor \\(C\\) and root number \\(\\eta\\), the normalized completion satisfies",
          "=\\(\\mathcal X(z)=C^{z/2}\\Lambda_\\rho(z+w/2)=\\eta\\,\\overline{\\mathcal X(1-\\bar z)}.\\)",
          "Its zeros lie on \\(\\operatorname{Re}z=1/2\\). Every normalized completion of \\(L_\\rho(z+w/2)\\) with pole polynomial \\([z(z-1)]^m\\) has order at most one and, in positive rank, decays faster than any inverse power in closed vertical strips. Its \\(r[F:\\mathbb Q]\\) real gamma factors have shifts \\(\\mu\\) with nonnegative real part.",
          "The product \\(L_\\rho(z+w/2)\\) for \\(\\operatorname{Re}z>1\\) gives a Selberg class series of degree \\(r[F:\\mathbb Q]\\) and conductor \\(C\\) with gamma pairs \\((1/2,\\mu/2)\\). Its numerator \\((z-1)^m L_\\rho(z+w/2)\\) extends to an entire function of order at most one, polynomially bounded in vertical strips and nonzero for \\(\\operatorname{Re}z>1/2\\). Its only possible zeros are on the critical line or at gamma poles. For every \\(\\delta>0\\) one has",
          "=\\(L_\\rho(z+w/2)=O_\\delta(|\\operatorname{Im}z|^\\delta)\\qquad(\\operatorname{Re}z\\ge1/2,\\ |\\operatorname{Im}z|\\to\\infty).\\)"
        ]
      },
      {
        "title": "Arithmeticity and integral summands",
        "statement": [
          "For any continuous finitely ramified representation \\(U\\), all its irreducible constituents are geometric exactly when \\(U\\) is an integral summand.",
          "Equivalently, \\(U\\) is arithmetic. It is unramified almost everywhere and its trace plus an auxiliary trace equals that of a continuous finitely ramified \\(\\mathbb Q_\\ell\\)-representation whose arithmetic Frobenius traces multiplied by \\(q_v^b\\) are integers of absolute value at most \\(q_v^c\\) almost everywhere for fixed integers \\(b,c\\ge0\\). The auxiliary representations need only be group representations. Integrality or geometricity suffices for the equivalent conditions, which imply geometricity for semisimple \\(U\\).",
          "On any number field model arithmeticity is equivalent to geometricity for every continuous semisimple \\(U\\). Fix any coefficient isomorphism. If an algebraic sum of real norm twists has the same Satake multisets almost everywhere as an isobaric sum \\(A\\), matching \\(U\\) with the shifted sum by arithmetic Frobenius is equivalent to matching \\(U^\\vee\\) with \\(A\\) by inverse Frobenius."
        ]
      },
      {
        "title": "Companions at all coefficient primes",
        "statement": [
          "Fix \\(\\iota\\) and compatible local Langlands data. For an integral summand \\(U\\), every coefficient prime \\(\\ell_1\\) and isomorphism \\(\\overline{\\mathbb Q}_{\\ell_1}\\simeq\\mathbb C\\) give a continuous semisimple companion unique up to conjugacy. The characteristic polynomials of \\(U\\) at every group element factor according to a system of pure irreducible constituents. The companions are geometric and share this system with its product equations and finite factors for both the representation and its dual. Any two such companions have isomorphic complex Weil–Deligne realizations at every place in every common model. A pure geometric \\(\\rho\\) admits a semisimple geometric companion for every coefficient prime and isomorphism. Every geometric companion shares its parameters, Serre factors and dual equation.",
          "For integral \\(\\rho\\) the polynomials \\(P_v(\\rho)\\) lie in \\(\\mathbb Z[X]\\) at every unramified \\(v\\nmid\\ell\\). At each \\(\\ell_1\\) a single semisimple geometric companion works for all coefficient isomorphisms simultaneously. It has exactly the same trace exponents and, wherever \\(\\rho\\) is unramified away from both primes, is unramified with the same polynomial.",
          "Every irreducible constituent of an integral \\(\\rho\\) is a piece of some weight. A weight-\\(w\\) piece \\(U\\) has Weil integer roots of weight \\(w\\) at every \\(v\\nmid\\ell\\) where \\(U\\) is unramified. If \\(U\\) is semisimple or de Rham it is geometric. For each coefficient isomorphism its dual then belongs to a pure system of weight \\(w\\) whose finite Serre factors at those places are the arithmetic Euler factors of \\(U\\)."
        ]
      }
    ],
    "idea": [
      "The [restriction of scalars construction](#X009214N00018) for an integral representation produces a rational \\(\\ell\\)-adic model whose characteristic polynomials are a fixed positive power of those of \\(\\rho\\). On this model the [weight argument](#X009217N00021) bounds each Frobenius root using the density-one trace hypothesis. Conversely, summing the moduli of the roots gives the bound with exponent half the largest weight.",
      "Multiplying the [partial functions](#X009218N00017) explains the open half-plane for a mixed representation. Every lower weight has its zero line at or to the left of \\(W/2\\). Only the cyclotomic power \\(\\chi_\\ell^{\\lfloor W/2\\rfloor}\\) can contribute a pole to the right. For a single weight the [constituent completions](#X011547N00026) multiply with the same center.",
      "For inverse Frobenius, induction to \\(\\mathbb Q\\) and [comparison of power sums](#X100569N00006) identify the factors over each rational prime away from \\(\\ell\\). The normalized missing factors have parameters of modulus at most one, so restoring them introduces no zeros or poles on \\(\\operatorname{Re}z>0\\). The [functional equation](#X101105N00003) reflects the resulting zero restriction across the center.",
      "For geometric representations the [dual equation](#X128443N00001) pairs opposite weights. Since \\(1-z=1-s-(-w)/2\\), removing the conductor powers gives the argument \\(1-s\\) on the dual side. The same inverse Frobenius roots almost everywhere determine the same automorphic family for [geometric companions of a pure representation](#X129065N00009)."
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
    "title": "Maass forms on \\(\\Gamma_0(N)\\) and the Artin correspondence for \\(\\mathrm{GL}_2\\)",
    "lead": "Over \\(\\mathbb Q\\), weight-zero Maass cusp eigenforms of eigenvalue \\(1/4\\) on \\(\\Gamma_0(N)\\) give even irreducible Artin representations. Over any number field \\(F\\), the correspondence for \\(\\mathrm{GL}_2(\\mathbb A_F)\\) includes a converse, real signs and the least classical level.",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\mathbb A_F\\) its adèle ring and \\(G_F=\\operatorname{Gal}(\\overline F/F)\\). Write \\(r\\) for a continuous representation \\(G_F\\to\\mathrm{GL}_2(\\mathbb C)\\). At a finite place \\(v\\) of norm \\(q_v\\), let \\(g_v\\) lift arithmetic Frobenius \\(x\\mapsto x^{q_v}\\) at a prime over \\(v\\). Saying that \\(r\\) has polynomial \\(P_v\\) means that inertia acts trivially and \\(\\det(XI-r(g_v))=P_v(X)\\) for every such prime and lift. Agreement almost everywhere allows finitely many exceptional finite places.",
      "Over \\(\\mathbb Q\\) fix a positive integer \\(N\\) and a Dirichlet character \\(\\chi\\) modulo \\(N\\). Write \\(\\Gamma_0(N)\\) for the matrices \\(\\gamma=\\left(\\begin{smallmatrix}a&b\\\\c&d\\end{smallmatrix}\\right)\\in\\mathrm{SL}_2(\\mathbb Z)\\) with \\(N\\mid c\\), and \\(\\Gamma_1(N)\\) for those also satisfying \\(d\\equiv1\\bmod N\\). A weight-zero Maass cusp form is a smooth Laplace eigenfunction on the upper half-plane with \\(f(\\gamma z)=\\chi(d)f(z)\\) on \\(\\Gamma_0(N)\\), polynomial growth and zero constant term at every cusp. Thus \\(\\int_0^N f(\\gamma(z+u))\\,du=0\\) for \\(\\gamma\\in\\mathrm{SL}_2(\\mathbb Z)\\). For \\(z=x+iy\\) and \\(n>0\\) use",
      "=\\(\\Delta_0=-y^2(\\partial_x^2+\\partial_y^2),\\qquad T_n f(z)=\\frac1{\\sqrt n}\\sum_{\\substack{ad=n\\\\a,d>0}}\\chi(a)\\sum_{j=0}^{d-1} f\\left(\\frac{az+j}{d}\\right).\\)",
      "Also consider holomorphic cusp forms of integral weight \\(k=w+1\\ge1\\) on \\(\\Gamma_1(N)\\), transforming by \\(\\chi(d)(cz+d)^k\\) on \\(\\Gamma_0(N)\\), with [unitarily normalized operators](#X010904N00012). Put \\(k=0\\) in the Maass case. An eigenform of either kind is nonzero and satisfies \\(T_p f=a_p f\\) at every \\(p\\nmid N\\). A newform is an eigenform orthogonal for the Petersson pairing to all dilates from strictly lower levels.",
      "Write \\(g\\) for a newform of level \\(M\\) and character \\(\\psi\\). The normalization requires first Fourier coefficient one. In the Maass case of eigenvalue \\(1/4+t^2\\) the radial function at frequency \\(n\\ne0\\) is \\(W_t(|n|y)\\), where",
      "=\\(W_t(y)=\\sqrt y\\int_{\\mathbb R}e^{-2\\pi y\\cosh u}\\cos(tu)\\,du.\\)",
      "For \\(n>0\\) let \\(b_n\\) be \\(\\sqrt n\\) times the coefficient of the mode \\(W_t(ny)e^{2\\pi inx}\\) in the Maass case and \\(n^{-w/2}\\) times the coefficient of \\(e^{2\\pi inz}\\) in the holomorphic case. Put \\(b_0=0\\) and let \\(B_p\\) be the multiset of nonzero roots of \\(X^2-b_pX+\\psi(p)\\). Use \\((-1)^e\\) for the reflection sign, taking \\(e\\in\\{0,1\\}\\) and \\(e=0\\) in the holomorphic case. Let \\(\\tau\\) count positive divisors, and write \\(\\zeta_D\\) for a primitive \\(D\\)th root of unity.",
      "Over arbitrary \\(F\\) fix a nonzero integral ideal \\(\\mathfrak n\\subseteq\\mathcal O_F\\). In \\(\\mathrm{GL}_2(\\widehat{\\mathcal O}_F)\\) let \\(K(\\mathfrak n)\\) impose congruence of the entire matrix to the identity modulo \\(\\mathfrak n\\), and let \\(K_1(\\mathfrak n)\\) impose only the last row \\((0,1)\\) modulo \\(\\mathfrak n\\). An [adelic eigenform](#X003520N00004) is a nonzero bounded continuous cusp function \\(\\phi\\) on \\(\\mathrm{GL}_2(F)\\backslash\\mathrm{GL}_2(\\mathbb A_F)\\) with unitary central character \\(\\omega\\), right invariant by \\(K(\\mathfrak n)\\). For every \\(v\\nmid\\mathfrak n\\) the Hecke sum divided by \\(\\sqrt{q_v}\\) acts by \\(\\alpha_v+\\beta_v\\) with \\(\\alpha_v\\beta_v=\\omega(\\varpi_v)\\) for every local uniformizer \\(\\varpi_v\\). A match is a representation \\(r\\) having polynomial \\((X-\\alpha_v)(X-\\beta_v)\\) at every such \\(v\\).",
      "At an embedding \\(F\\hookrightarrow\\mathbb C\\) the [exponent equations](#X006371N00005) for \\((s,t)\\) require twice continuous differentiability at the identity in the archimedean coordinates of every translate, with central and Casimir eigenvalues \\(s+t\\) and \\(s^2+t^2-1/2\\). Compact finiteness means that the translates under the maximal compact subgroup at infinity span a finite-dimensional space.",
      "For the classical description over \\(F\\), give the real places integer weights \\(k_w\\). Use smooth functions on the product of upper half-planes at real places and hyperbolic upper half-spaces at complex places, extended by zero outside this domain. Apply the [slash action](#X128529N00017) with inverse weight phases at real places. Require invariance under some principal \\(\\Gamma(L)\\subset\\mathrm{SL}_2(\\mathcal O_F)\\) for an integer \\(L>0\\), polynomial growth in the coordinates and inverse heights, periodicity and zero mean at every rational cusp. At real and complex places respectively let \\(\\mu_w\\) be the eigenvalue for",
      "=\\(-y^2(\\partial_x^2+\\partial_y^2)+ik_w y\\partial_x,\\qquad -y^2(\\partial_x^2+\\partial_{x'}^2+\\partial_y^2)+y\\partial_y.\\)",
      "A classical family \\(f=(f_{\\mathfrak a})\\) consists of such forms indexed by nonzero fractional ideals, of common weight \\(k\\) and eigenvalues \\(\\mu\\). At level \\(\\mathfrak n\\) take a multiplicative character \\(\\chi\\) of integral ideals vanishing at the level primes. Require \\(\\chi(\\mathfrak c)f_{\\mathfrak a}|_k\\gamma=f_{\\mathfrak b}\\) for each integral ideal \\(\\mathfrak c\\) and all [linking matrices](#X128529N00026) \\(\\gamma\\in\\mathrm{GL}_2(F)\\) of totally positive determinant generating \\(\\mathfrak c^2\\mathfrak a/\\mathfrak b\\), with lower right entry \\(1\\) modulo \\(\\mathfrak n\\) and entries in",
      "=\\(\\mathfrak c\\begin{pmatrix}\\mathfrak a/\\mathfrak b&\\mathfrak a\\\\ \\mathfrak n/\\mathfrak b&\\mathcal O_F\\end{pmatrix}.\\)",
      "A family eigenform is nonzero and satisfies \\(T_v f=b_v f\\) away from \\(\\mathfrak n\\), where at every finite place",
      "=\\(\\sqrt{q_v}(T_v f)_{\\mathfrak a}(x,y)=\\sum_{u\\in\\mathfrak a/\\mathfrak a v} f_{\\mathfrak a v}(x+u,y)+\\chi(v)f_{\\mathfrak a/v}(x,y).\\)"
    ],
    "parts": [
      {
        "title": "The eigenvalue \\(1/4\\) over \\(\\mathbb Q\\)",
        "statement": [
          "Let \\(f\\) be a weight-zero Maass eigenform of level \\(N\\), character \\(\\chi\\) and eigenvalue \\(1/4\\). There is an irreducible finite-image \\(r\\) unramified away from \\(N\\) with",
          "=\\(\\det(XI-r(g_p))=X^2-a_pX+\\chi(p)\\qquad(p\\nmid N).\\)",
          "A representation has these polynomials almost everywhere if and only if it is conjugate to \\(r\\). For \\(\\sigma(\\zeta_N)=\\zeta_N^u\\) one has \\(\\det r(\\sigma)=\\chi(u)\\). For some \\(e\\in\\{0,1\\}\\),",
          "=\\(f(-\\bar z)=(-1)^e f(z),\\qquad r(c)=(-1)^e I\\quad\\text{for every complex conjugation }c.\\)",
          "Conversely every even irreducible \\(r\\), meaning \\(\\det r(c)=1\\) at all complex conjugations, arises from a normalized Maass newform of eigenvalue \\(1/4\\). Its level and normalized function are unique even among normalized newforms of both kinds agreeing almost everywhere. Such examples exist.",
          "At \\(1/4\\) one may replace polynomial growth by boundedness. For each nonzero Maass cusp form at this eigenvalue there is an integer \\(D>0\\) such that whenever \\(T_p f=af\\) for any prime \\(p\\), one has \\(a\\in\\mathbb Z[\\zeta_D]\\). At \\(p\\mid N\\) also \\(a=0\\) or \\(a^D=1\\). If \\(f\\) is a simultaneous eigenvector of all \\(T_n\\), \\(n>0\\), every eigenvalue belongs to the same ring and is algebraic over \\(\\mathbb Q\\)."
        ]
      },
      {
        "title": "The real group and the Hecke operators",
        "statement": [
          "The lift \\(Lf(g)=f(g\\cdot i)\\) on \\(\\mathrm{GL}_2(\\mathbb R)\\) identifies the weight-zero classical and group cusp eigenspaces, with unique descent. Every nonzero weight-zero Maass cusp form has eigenvalue \\(1/4+t^2\\) for some real \\(t\\), infinitesimal exponents \\(\\{it,-it\\}\\) and a unique Fourier expansion with bounded coefficients and zero constant term. The pair is \\(\\{0,0\\}\\) exactly at \\(1/4\\).",
          "The lift intertwines the Hecke operators, including the determinant operators. At each good prime the eigenform condition corresponds to the group prime-power equations generated by \\((1-a_p Z+\\chi(p)Z^2)^{-1}\\). On the full space, for \\(p\\) prime and \\(n>0\\),",
          "=\\(T_pT_n=T_{pn}+\\mathbf 1_{p\\mid n}\\chi(p)T_{n/p},\\)",
          "with the last term omitted when \\(p\\nmid n\\)."
        ]
      },
      {
        "title": "Newforms, coefficients and multiplicities",
        "statement": [
          "Every newform of either kind can be normalized by scaling. Every eigenform \\(f\\) over \\(\\mathbb Q\\) comes from a normalized newform \\(g\\) of the same kind at some \\(M\\mid N\\) with character \\(\\psi\\) inducing \\(\\chi\\). One has \\(b_1=1\\) and \\(T_p g=b_pg\\) at every prime. The form \\(f\\) lies in the span of \\(g(dz)\\) with \\(Md\\mid N\\), has the same reflection parity as \\(g\\) and satisfies \\(a_p=b_p\\) at all \\(p\\nmid N\\). Reflection here is the identity in the holomorphic case. Agreement of the character and prime eigenvalues almost everywhere determines \\(M,g\\) uniquely across the two kinds.",
          "In the Maass case \\(T_n g=b_n g\\) for all \\(n>0\\), and \\(T_n f=b_n f\\) for \\((n,N)=1\\). The coefficients for the modes \\(n,-n\\) of \\(g\\) are \\(b_n/\\sqrt n\\) and \\((-1)^e b_n/\\sqrt n\\), where \\((-1)^e\\) is the reflection sign. Moreover",
          "=\\(b_m b_n=\\sum_{d\\mid\\gcd(m,n)}\\psi(d)b_{mn/d^2},\\qquad |b_n|\\le\\tau(n)\\quad(m,n>0).\\)",
          "At fixed \\(t\\) the [Maass systems](#X013116N00018) with exponents \\(\\{it,-it\\}\\) are exactly the data of conductor \\(M\\), parity \\(e\\) and multisets \\(B_p\\) arising from these normalized Maass newforms. Each multiset has at most two entries, exactly two if and only if \\(p\\nmid M\\). The space of group forms of those exponents at level \\(N\\) and character \\(\\chi\\) prescribing \\(B_p\\) almost everywhere has dimension \\(\\tau(N/M)\\) if \\(M\\mid N\\) and \\(\\prod_{z\\in B_p}z=\\chi(p)\\) almost everywhere, and zero otherwise. Its vectors have parity \\(e\\). At \\(p\\nmid N/M\\) their prime-power eigenvalues are generated by \\(\\prod_{z\\in B_p}(1-zZ)^{-1}\\), with prime eigenvalue \\(\\sum_{z\\in B_p}z\\)."
        ]
      },
      {
        "title": "Adelization and completion over \\(\\mathbb Q\\)",
        "statement": [
          "For every eigenform \\(f\\) of either kind with normalized source \\(g\\) of level \\(M\\), a \\(K_1(N)\\)-invariant adelization exists. Every such lift belongs to the unique [unitary cuspidal representation](#X010904N00036) of \\(\\mathrm{GL}_2(\\mathbb A_{\\mathbb Q})\\) attached to \\(g\\). Its good Satake data almost everywhere determine its singleton among unitary isobaric sums, also under transport to any copy of \\(\\mathbb Q\\) in \\(\\overline{\\mathbb Q}\\). It is tempered at every place, with exponents \\(\\{\\pm it\\}\\) in the Maass case and \\(\\{\\pm w/2\\}\\) in the holomorphic case. Each finite parameter has a Weil–Deligne realization, and every realization at \\(p\\) has conductor exponent \\(\\operatorname{ord}_p M\\).",
          "The product of the finite root numbers is a constant \\(\\eta\\) of modulus one satisfying",
          "=\\(g(-1/(Mz))=\\eta(\\sqrt M z)^k\\overline{g(-\\bar z)}.\\)",
          "Take \\(H=\\{e+it,e-it\\}\\) in the Maass case and \\(H=\\{w/2,w/2+1\\}\\) with \\(e=0\\) in the holomorphic case. Writing \\(\\Gamma_{\\mathbb R}(s)=\\pi^{-s/2}\\Gamma(s/2)\\), the local factors and completion for \\(\\Re s>1\\) are",
          "=\\(L(s)=\\prod_p(1-b_pp^{-s}+\\psi(p)p^{-2s})^{-1},\\qquad \\Lambda(s)=M^{s/2}\\prod_{h\\in H}\\Gamma_{\\mathbb R}(s+h)L(s).\\)",
          "In the Maass case \\(L(s)=\\sum_{n\\ge1}b_n n^{-s}\\) absolutely there. In both cases \\(\\Lambda\\) extends to an entire function with all zeros on \\(\\Re s=1/2\\). Every completion of the singleton has the indicated shifts. With \\(\\epsilon=i^k(-1)^e\\eta\\), almost all finite epsilon factors are identically one, and",
          "=\\(\\Lambda(s)=\\epsilon\\,\\overline{\\Lambda(1-\\bar s)},\\qquad \\epsilon_\\infty\\prod_p\\epsilon_p(s)=\\epsilon M^{1/2-s}.\\)"
        ]
      },
      {
        "title": "Symmetric powers and the two cases of zero exponents",
        "statement": [
          "For the representation of a normalized newform \\(g\\) of either kind, the symmetric power of each degree \\(m\\ge1\\) has conductor dividing \\(M^m\\). If \\(M\\) is squarefree and \\(\\psi\\) trivial it has a single constituent and conductor exactly \\(M^m\\). At every \\(p\\) its roots are the degree \\(m\\) symmetric products of \\(B_p\\) and its local root number is \\((-\\sqrt p\\,b_p)^m\\) at \\(p\\mid M\\), one elsewhere. The completion with the [shifts](#X010904N00007) \\(H_m\\) is entire and all its zeros have real part \\(1/2\\). With \\(\\eta\\) the Fricke constant of \\(g\\), its functional equation has sign",
          "=\\(i^{\\left\\lfloor\\Re\\left(\\sum_{h\\in H_m}h\\right)\\right\\rfloor}\\eta^m.\\)",
          "For \\(t=0\\) in the Maass case or \\(w=0\\) in the holomorphic case, without a squarefree or character restriction, every \\(b_p\\) is an algebraic integer and all members of all \\(B_p\\) are roots of unity of one common exponent. There is a faithful irreducible representation \\(R\\) of a finite Galois quotient with conductor \\(M\\), arithmetic Frobenius spectra \\(B_p\\) on inertia invariants and conjugation trace \\(2(-1)^e\\) or \\(0\\) respectively. For every such \\(R\\) the finite parameter character at a Weil element mapping to \\(\\sigma\\) equals \\(\\operatorname{tr}R(\\sigma^{-1})\\). At infinity it equals \\(2\\) on complex units and the conjugation trace on the other coset."
        ]
      },
      {
        "title": "Adelic eigenforms over number fields",
        "statement": [
          "A finite-level cusp function on \\(\\mathrm{GL}_2(\\mathbb A_F)\\) with Satake pairs outside a finite set \\(S\\) of finite places gives an adelic eigenform with level supported exactly on \\(S\\). For every adelic eigenform \\(\\phi\\) the pairs almost everywhere determine a unique unitary cuspidal representation \\(\\pi\\) with those pairs at every place off the level. The function belongs to the space generated by each nonzero vector of \\(\\pi\\), in the sense of mean-square approximation by linear combinations of translates modulo the center. It belongs to the smooth compact-finite vector space of \\(\\pi\\) precisely when smooth and compact-finite. Conversely every unitary cuspidal \\(\\pi\\) supplies an eigenform with exceptional set exactly its nonspherical places.",
          "For smooth functions the exponent equations at an embedding express infinitesimal character \\(\\{s,t\\}\\). If an adelic eigenform satisfies the equations for \\((0,0)\\) at every embedding, a match exists. Whenever a match exists, all matches are irreducible of finite image and form one conjugacy class. Every exponent pair occurring on a smooth such form vanishes. If the form is smooth and compact-finite it satisfies the zero equations everywhere. Conversely every irreducible \\(r\\) admits a matching eigenform with zero exponents and level supported exactly at its ramified places. Such eigenforms exist over every \\(F\\)."
        ]
      },
      {
        "title": "Local parameters and the central character",
        "statement": [
          "At finite places the chosen [local correspondence](#X037768N00005) for general linear groups in all ranks induces dimension-preserving bijections between isomorphism classes of smooth irreducible representations and Weil–Deligne parameters. It respects transport of fields and places, reindexing, local class field theory, twists, duals, central characters, generic pair factors, supercuspidals, segments and Langlands quotients.",
          "For an adelic eigenform with representation \\(\\pi\\), the condition that \\(r\\) match its Satake pairs away from the level is equivalent to the following parameter relation. For every [admissible choice of local data](#X009186N00072) the parameters of \\(\\pi\\) have Galois realization \\(r^\\vee(\\sigma)={}^{t}r(\\sigma^{-1})\\). The central character corresponds in the same convention to \\(\\det r\\). In particular, for every conjugation above a real place \\(w\\),",
          "=\\(\\det r(c_w)=\\omega(-1_w).\\)",
          "Over a number subfield of \\(\\overline{\\mathbb Q}\\) the same comparison holds after identifying algebraic closures. The dual Artin representation determines a unique isobaric datum. For irreducible \\(r\\) this datum consists of a single cuspidal representation, and an eigenform matches \\(r\\) precisely when it belongs to that representation."
        ]
      },
      {
        "title": "Classical Laplacians and the range of eigenvalues",
        "statement": [
          "On the product of upper half-planes and upper half-spaces the identity acts trivially. If \\(h\\) has totally positive determinant it preserves the domain and \\((f|_k g)|_k h=f|_k(gh)\\) there. On the positive determinant components take the lift \\(g\\mapsto(f|_k g)(0,1)\\), extended by zero on the others. For a function extended by zero off the domain, the classical cusp and Laplace conditions are equivalent to the group cusp condition and the corresponding group Laplace equations on its lift.",
          "All these forms are bounded. For a nonzero form the \\(\\mu_w\\) are real, at least \\(1\\) at a complex place and at least \\(1/4\\) at a real place except for the values",
          "=\\(\\mu_w=l(2-l)/4,\\qquad l\\in\\mathbb Z,\\quad 2\\le l\\le |k_w|,\\quad l\\equiv k_w\\pmod 2.\\)",
          "At a real place with \\(\\mu_w=k_w(2-k_w)/4\\), division by \\(y_w^{k_w/2}\\) gives a function holomorphic in that variable."
        ]
      },
      {
        "title": "Families, Hecke eigenforms and descent to \\(\\mathbb Q\\)",
        "statement": [
          "Every nonzero fractional ideal \\(\\mathfrak a\\) is represented by a finite idèle \\(t\\) with valuations \\(\\operatorname{ord}_v\\mathfrak a\\). For fixed \\(\\mathfrak n,\\chi,k,\\mu\\) for which the zero family satisfies the conditions, the space of families is finite dimensional and spanned by eigenforms. Each family eigenform has a unique attached unitary cuspidal representation \\(\\pi\\) and a unique adelization in it. The adelization is fixed by \\(K_1(\\mathfrak n)\\) and on the finite component \\(\\operatorname{diag}(t,1)\\) agrees with the positive determinant lift of \\(f_{\\mathfrak a}\\) for every such \\(t\\). At each \\(v\\nmid\\mathfrak n\\) the Satake parameters of \\(\\pi\\) are the roots of \\(X^2-b_vX+\\chi(v)\\), both of modulus one.",
          "Conversely, fix a nonzero level and weight data, and take a family of functions vanishing off the domain. If a nonzero vector of a unitary cuspidal representation adelizes this family, some \\(\\chi,\\mu,b\\) make it an eigenform attached to that representation.",
          "Over \\(\\mathbb Q\\) the weight \\(k\\) conditions on \\(\\Gamma_0(N)\\) with phase \\(((cz+d)/|cz+d|)^k\\) are equivalent to the family conditions at \\((N)\\) for",
          "=\\(f_{\\mathfrak a}(z)=f(z/\\mathrm N\\mathfrak a),\\qquad \\chi_{\\mathrm{ideal}}=\\chi\\circ\\mathrm N.\\)",
          "This correspondence detects zero, intertwines the prime Hecke operators and recovers every nonzero family, with character agreement on nonzero ideals. Weight zero gives the original Maass conditions. For \\(k\\ge1\\) multiplication by \\(y^{k/2}\\) identifies holomorphic cusp forms of weight \\(k\\) with weight \\(k\\) Maass forms of eigenvalue \\(k(2-k)/4\\) and intertwines the prime formulas at every positive integer argument."
        ]
      },
      {
        "title": "Artin representations, signs and least level",
        "statement": [
          "A family eigenform admits an \\(r\\) having polynomial \\(X^2-b_vX+\\chi(v)\\) at every \\(v\\nmid\\mathfrak n\\) if and only if",
          "=\\(\\mu_w=\\mu_w^0=[F_w:\\mathbb R]^2/4=\\begin{cases}1/4&\\text{at a real place},\\\\1&\\text{at a complex place}\\end{cases}.\\)",
          "Agreement almost everywhere already forces these eigenvalues and determines \\(r\\) up to conjugacy. It is irreducible of finite image and the parameters of the attached representation realize its dual. For any nonzero family at \\(\\mu^0\\) all individual good Hecke eigenvalues on that family belong to one cyclotomic integer ring.",
          "An irreducible \\(r\\) occurs at a prescribed weight exactly when \\(\\det r(c_w)=(-1)^{k_w}\\) for every conjugation above every real \\(w\\). Its level may be chosen with support exactly its ramified set. Examples exist for every weight. If \\(k_w=0\\) then \\(r(c_w)=\\epsilon_w I\\) with \\(\\epsilon_w\\in\\{1,-1\\}\\) and for every \\(t\\in F^\\times\\) negative just at \\(w\\),",
          "=\\(f_{(t)\\mathfrak a}|_k\\operatorname{diag}(t,1)=\\epsilon_w f_{\\mathfrak a}.\\)",
          "Such \\(t\\) and \\(c_w\\) exist at each real place. For each irreducible \\(r\\) one can choose a finite Galois quotient realizing \\(r\\) on \\(V=\\mathbb C^2\\) and local data \\(a_v,B_v\\) independent of the weight. At every prime over \\(v\\), with lower ramification groups \\(I_j\\) and any arithmetic Frobenius lift, these are",
          "=\\(a_v=\\sum_{j\\ge0}\\frac{|I_j|}{|I_0|}\\big(2-\\dim V^{I_j}\\big),\\qquad B_v=\\operatorname{Spec}\\big(r(g_v)|_{V^{I_0}}\\big).\\)",
          "Every matching family eigenform has \\(\\operatorname{ord}_v\\mathfrak n\\ge a_v\\). Equality at a single place implies \\(T_v f=(\\sum_{z\\in B_v}z)f\\) there, including at ramified places. For every compatible weight there exists an eigenform at the least level \\(\\prod_v v^{a_v}\\). At that level and weight all matching eigenforms are proportional, even allowing different character and eigenvalue data."
        ]
      }
    ],
    "idea": [
      "The group Laplacian identifies the eigenvalue \\(1/4\\) with the pair of zero exponents. Over \\(\\mathbb Q\\) the [newform decomposition](#X084277N00012) isolates one normalized source. Its finite Galois representation has the required polynomials at all good primes. Conversely an even irreducible representation has scalar complex conjugation, excluding the trace zero of the holomorphic weight-one case.",
      "For adelic forms over \\(F\\) the [Artin comparison](#X106033N00003) first gives agreement almost everywhere. To recover a prescribed good \\(v\\), enlarge the finite Galois extension to contain a primitive root of order \\(q_v^{2d}-1\\), where \\(d\\) is the image order. Let \\(A\\) be the average of the matrices over the arithmetic Frobenius coset. The [local trace calculation](#X102877N00009) gives \\(\\operatorname{tr}A=\\alpha_v+\\beta_v\\) and \\(\\operatorname{tr}(A^2)=\\alpha_v^2+\\beta_v^2\\). Thus \\(\\det A=\\alpha_v\\beta_v\\ne0\\). Since \\(Ar(h)=A\\) for inertia elements \\(h\\), inertia acts trivially.",
      "The [conductor theorem](#X129158N00001) compares each local level with the Artin exponent. At the least level the newvector dimension formula gives one line in each compatible weight, which descends to the classical family."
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
    "title": "Cuspidality for general linear groups and irreducibility in the Langlands group model",
    "lead": "For every number field \\(K\\) and \\(n\\ge1\\), the model with a real line and a compact factor pairs cuspidal representations of \\(\\mathrm{GL}_n(\\mathbf A_K)\\) with conjugacy classes of continuous irreducible \\(n\\)-dimensional complex representations of its Langlands group over \\(K\\).",
    "setup": [
      "Let \\(K\\) be a number field, \\(\\mathbf A_K\\) its adèle ring and \\(q_v=\\#\\kappa(v)\\) at a finite place \\(v\\). Almost everywhere means outside a finite set of finite places. All multisets retain multiplicities. Write \\(p_j(a)=\\sum_{\\alpha\\in a}\\alpha^j\\) for \\(j\\ge0\\), with \\(p_0(a)=\\#a\\).",
      "An isobaric sum \\(A\\) over \\(K\\) is a finite multiset of cuspidal representations of \\(\\mathrm{GL}_{n_i}(\\mathbf A_K)\\), allowing real powers of the idelic norm as twists. Its rank is \\(\\sum_i n_i\\). A unitary sum has only unitary constituents. Local roots are combined by multiset union. Write \\(A_v\\) for the resulting roots and \\(a_v(A)=A_v\\) for the Satake multiset when the conductor exponent at \\(v\\) is zero. We call such data spherical. A Satake matrix is any matrix conjugate to a diagonal matrix with the prescribed roots.",
      "Fix an algebraic closure \\(\\overline{\\mathbf Q}\\) and write \\(G_K=\\operatorname{Gal}(\\overline{\\mathbf Q}/K)\\) after choosing an embedding of \\(K\\). A [Langlands datum](#X009173N00020) \\(D\\) specifies a topological group \\(Z_D\\), a continuous surjective Galois projection \\(\\gamma_D\\) to \\(G_{\\mathbf Q}\\), local maps at the rational primes and a map at infinity. Write",
      "=\\(L_K=\\gamma_D^{-1}(G_K).\\)",
      "The finite maps use a prime of \\(\\overline{\\mathbf Q}\\) over \\(p\\), its Weil group and a commuting \\(\\mathrm{SU}(2)\\) factor. Conjugation in \\(Z_D\\) transports these choices to other primes. At infinity one uses an embedding into \\(\\mathbf C\\), complex scalars \\(\\iota(z)\\) and a generator \\(j\\) with \\(j^2=\\iota(-1)\\) and \\(j\\iota(z)j^{-1}=\\iota(\\bar z)\\). For the parameter correspondences, the datum must satisfy the Langlands laws over every embedded number field. These impose unitary attachment in both directions, determination of characters by unramified data, the local factor and completion conditions, the Artin criterion and separation of embeddings by a rank-one form.",
      "In this convention \\(w\\in W_{K_v}\\) of degree \\(a\\) acts on residues by the \\(a\\)th power of arithmetic Frobenius and has norm \\(q_v^a\\). The test for the \\(m\\)th power sum uses degree \\(-m\\). A datum is called split here if it admits a topological group decomposition \\(Z_D\\simeq\\mathbf R\\times G\\) with \\(G\\) compact and metrizable, whose real coordinate is \\(a\\log p\\) on elements of degree \\(a\\) over the rational prime \\(p\\), \\(\\log|z|^2\\) on \\(\\iota(z)\\) and zero on \\(j\\).",
      "For a finite Galois extension \\(N/K\\) write \\(\\Delta=\\operatorname{Gal}(N/K)\\). At \\(Q\\mid v\\) in \\(N\\), put",
      "=\\(C_j(Q)=\\{\\sigma\\in\\Delta\\mid \\sigma x\\equiv x^{q_v^j}\\pmod Q\\text{ for all }x\\in\\mathcal O_N\\}.\\)",
      "Thus \\(C_0(Q)\\) is inertia and \\(C_1(Q)\\) consists of lifts of arithmetic Frobenius. In the adelic and Galois formulations below this arithmetic convention is used. A unitary representation is continuous unless a more specific continuity hypothesis is given."
    ],
    "parts": [
      {
        "title": "Cuspidality and local parameters",
        "statement": [
          "There exists a split datum satisfying the Langlands laws. For every such \\(D\\), every embedded \\(K\\) and every \\(n\\ge0\\), the [correspondence](#X128588N00006) is a bijection",
          "=\\(\\{A\\mid\\operatorname{rank}A=n\\}\\ \\longleftrightarrow\\ \\{\\rho\\colon L_K\\to\\mathrm{GL}_n(\\mathbf C)\\text{ continuous and semisimple}\\}/\\text{conjugacy}.\\)",
          "The empty sum corresponds to dimension zero. A single constituent corresponds exactly to irreducibility, and a unitary sum exactly to a unitarizable parameter. For semisimple \\(\\rho\\), the test for a match is that at almost every \\(v\\), for every \\(m\\ge0\\) and every local element \\(g\\) over \\(v\\) of degree \\(-m\\), with arbitrary \\(\\mathrm{SU}(2)\\) component, one has",
          "=\\(\\operatorname{tr}\\rho(g)=p_m(a_v(A)).\\)",
          "Equivalently, the restrictions at every place realize the local parameters of \\(A\\). At a finite place the blocks on \\(W_{K_v}\\times\\mathrm{SU}(2)\\) are \\(\\tau_i|\\cdot|^{x_i}\\otimes\\operatorname{Sym}^{j_i}\\) with the prescribed irreducible Weil factors, real shifts \\(x_i\\) and integers \\(j_i\\ge0\\). The attached Weil–Deligne representations exist and are precisely the Frobenius semisimple realizations of that local parameter. On a block \\(\\sigma\\otimes\\operatorname{Sym}^j\\), the Weil action and monodromy are respectively",
          "=\\(\\sigma(w)\\otimes\\operatorname{Sym}^j\\!\\begin{pmatrix}|w|^{1/2}&0\\\\0&|w|^{-1/2}\\end{pmatrix},\\qquad I\\otimes d\\operatorname{Sym}^j\\!\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}.\\)",
          "At a complex place one obtains the specified characters of \\(\\mathbf C^\\times\\). At a real place one obtains the one-dimensional characters and two-dimensional induced blocks of \\(W_{\\mathbf R}\\) with their prescribed modulus twists.",
          "For every datum satisfying the Langlands laws, whether or not a splitting is given, the unitary sums of rank \\(n\\) correspond to \\(U(n)\\)-representations modulo unitary conjugacy. In this setting the same tests and Weil–Deligne assertion hold with zero real shifts. Unitary conjugacy is equivalent to invertible intertwining. The local maps cover all primes and embeddings. Finite maps lift the Weil projection and are continuous over inertia. Complex scalars project trivially to Galois, and the transported generator \\(j\\) belongs to \\(L_K\\) exactly at real embeddings.",
          "Across two such data, unitary parameters correspond to the same sum exactly when the power sum tests have common multisets almost everywhere. Equal sums give isomorphic restrictions at coincident primes and embeddings. For a matching pair, Artin type, meaning zero archimedean exponents on every constituent, is equivalent separately to finite image, to triviality on every conjugate of \\(\\iota(\\mathbf C^\\times)\\) and to factorization through an Artin representation of \\(G_K\\). A specified Artin representation corresponds to the sum precisely when its pullback is isomorphic to the parameter."
        ]
      },
      {
        "title": "Operations and families over arbitrary number fields",
        "statement": [
          "In both correspondences, isobaric addition, duality and the unique weak tensor product correspond to direct sum, contragredient and tensor product. For embedded fields \\(K\\subseteq E\\), base change corresponds to restriction from \\(L_K\\) to \\(L_E\\) and automorphic induction to induction from \\(L_E\\). For a parameter \\(\\tau\\) on \\(L_E\\) the induction matrix at \\(z\\in L_K\\) has blocks \\(\\tau(y_a^{-1}zy_b)\\), with \\(\\tau\\) extended by zero outside \\(L_E\\). The indices are embeddings of \\(E\\) over \\(K\\) and the \\(y_a\\) are arbitrary lifts of their Galois representatives. For any field isomorphism, a lift \\(x\\) of its action exists in \\(Z_D\\), and transport of cuspidal representations corresponds to replacing \\(\\rho(z)\\) by \\(\\rho(x^{-1}zx)\\).",
          "The rank-one bijection with Hecke characters respects multiplication and local reciprocity. A twist multiplies the parameter by the corresponding scalar character, and the determinant represents the central character. With the [normalizations of local reciprocity](#X128445N00005), unitary sums are tempered at finite and infinite places.",
          "Every embedding of an abstract number field \\(F\\) in \\(\\overline{\\mathbf Q}\\) has the form \\(\\operatorname{inc}_K\\circ\\sigma^{-1}\\) for an embedded field \\(K\\) and an isomorphism \\(\\sigma\\colon K\\simeq F\\). Its field subgroup is \\(L_K\\). For every such model, every split \\(D\\) and every admissible local correspondence datum \\((a,\\varepsilon,\\operatorname{rec})\\), a rank \\(n\\) family of local parameters over \\(F\\) arises from a continuous representation of \\(L_K\\) exactly when it is isobaric. A representation occurs exactly when semisimple. Each matching family determines one conjugacy class, and each such class determines one family up to isomorphism. Realization by a cuspidal representation via \\(\\operatorname{rec}\\) is equivalent to irreducibility. Realization with all real shifts zero is equivalent to unitarizability."
        ]
      },
      {
        "title": "Adelic cusp forms and local invariants",
        "statement": [
          "In the [adelic formulation](#X006095N00050) the cuspidal representations are unitary. For \\(n>0\\), let \\(G=\\mathrm{GL}_n(\\mathbf A_K)\\) and \\(Z\\) be its center. There is a unique invariant probability \\(\\mu\\) on \\(G/(\\mathrm{GL}_n(K)Z)\\). Every cusp form belongs to the space it generates and that space contains a Hecke eigenform. If the original form is an eigenform, each cusp form in its generated space generates that same space.",
          "For every vector \\(f\\) of a cuspidal representation there are a strongly continuous irreducible unitary representation \\(U\\) of \\(G\\) on a Hilbert space and a vector \\(\\xi\\) such that, using representatives of quotient classes,",
          "=\\(\\langle\\xi,U(g)\\xi\\rangle=\\int f(y^{-1}g)\\overline{f(y^{-1})}\\,d\\mu(y).\\)",
          "At each finite place there is a unique local component up to equivalence. It is smooth, admissible and unitarizable. Its coefficient integrals determine the local roots, the conjugate roots for inverse coefficients, the conductor exponent and the root number. The last two equal \\(0\\) and \\(1\\) almost everywhere. Satake data occur precisely at conductor exponent zero, and the infinitesimal character is determined at each embedding.",
          "There is a simultaneous newform. For any vector of minimal level at \\(v\\), the subspace of its local translates satisfying the level condition at increment \\(j\\ge0\\) has dimension \\(\\binom{n-1+j}{n-1}\\). Equality of roots almost everywhere determines a unitary isobaric sum.",
          "The adelic and isobaric descriptions agree constituent by constituent, including their local invariants, completions, lifts and prime sums. Every adelic group model admits an identification with a datum preserving the Galois and local maps, using conjugate complex arguments at infinity. If the model satisfies its laws over every number field, the identified datum satisfies the Langlands laws. For every identification \\(\\theta\\), the field subgroups correspond. The two sums agree exactly when their parameters \\(r\\) in the adelic model and \\(\\rho\\) in the datum model satisfy \\(\\rho(\\theta z)\\simeq{}^t r(z^{-1})\\) as matrix families on the field subgroup. For matching sums the local characters are complex conjugates. A splitting of the adelic model gives the splitting property of the datum. One can choose a pair of models with these comparisons and the local, analytic and transfer laws simultaneously over all number fields."
        ]
      },
      {
        "title": "Comparison of compact factors",
        "statement": [
          "For any datum satisfying the Langlands laws, the splitting property is equivalent to the existence of a real and compact metrizable product decomposition with the finite degree normalization and Galois projection through the compact factor. The [uniqueness assertion](#X129286N00001) applies to any two such decompositions, possibly of different data. Use as Frobenius sets the compact projections of degree \\(-1\\) local elements over each rational prime, up to conjugacy. The same assertions hold for two split [adelic models over the rationals](#X013114N00040) with their rational Frobenius sets and induced Galois projections.",
          "For compact factors \\(G,G'\\), pair characters of unitary representations if at almost every prime they agree on every nonnegative power of every pair of Frobenius elements. Relate \\(g,g'\\) if all paired characters agree on their corresponding powers. This gives a closed matching in both directions, inducing a bijection of conjugacy classes and respecting powers. It matches characters in both directions, preserves dimensions and irreducibility, gives equal probability Haar integrals for matching continuous functions and identifies topological abelianizations. After any continuous homomorphism from \\(G'\\) to a group with no small subgroups, the matched Frobenius classes agree almost everywhere with the images of the prescribed Frobenius classes.",
          "Both Galois projections are surjective with connected kernels. A stronger closed matching over \\(G_{\\mathbf Q}\\) respects powers and simultaneous conjugation by pairs with the same projection. It matches characters on inverse images of open Galois subgroups and contains the graph of a topological isomorphism of the kernels. For each \\(g\\in G\\) a subgroup of \\(G\\times G'\\) inside this matching contains both the graph and some pair above \\(g\\). Unitary representations with paired traces have conjugate images on the inverse images of each cyclic subgroup of \\(G_{\\mathbf Q}\\).",
          "Put \\(H=\\overline{[G^\\circ,G^\\circ]}\\) and let \\(M\\) range over the maximal proper closed normal subgroups of \\(H\\). Define",
          "=\\(F(G)=Z(G^\\circ)\\cap H\\cap\\bigcap_M\\overline{[H,M]}.\\)",
          "The quotients by the centers of the respective Galois kernels are topologically isomorphic, as are the quotients by the normal subgroups \\(F(G),F(G')\\). Each identification respects Galois projection and the Frobenius test above and is unique up to precomposition by conjugation by an element of the first Galois kernel. The groups \\(F(G),F(G')\\) are trivial simultaneously."
        ]
      },
      {
        "title": "Weil groups and reciprocity",
        "statement": [
          "Every embedding of number fields extends uniquely to a continuous adelic ring map preserving the infinite idempotent. The idèle modulus descends to the idèle class group. Its continuous circle characters correspond bijectively to the unitary cuspidal representations of rank one. Such a character is spherical at \\(v\\) exactly when it kills the local units, and then its root is its value at a uniformizer.",
          "A [Weil group model](#X010914N00039) \\(W\\) exists and is unique up to topological isomorphism preserving the Galois and Artin maps. It projects onto \\(G_{\\mathbf Q}\\). For every embedding of \\(K\\), the inverse image \\(W_K\\) of \\(G_K\\) has a proper surjective Artin map onto the idèle classes with kernel the closure of its commutator subgroup. For every finite abelian extension \\(N/K\\), embedding of \\(N\\) and prime \\(Q\\mid v\\), an element of \\(W_K\\) whose Artin class is the local class of a uniformizer at \\(v\\) acts on \\(N\\) by an element of \\(C_1(Q)\\).",
          "For every \\(p\\)-adic embedding of \\(\\overline{\\mathbf Q}\\) there is a finite local map lifting the Galois action. In its arithmetic convention, for each integer \\(d\\ge0\\) the Artin classes obtained in \\(W_K\\) at degree \\(d\\) are precisely the local classes of elements of absolute value \\(p^{-d}\\) at the induced place. For every complex embedding there is a real Weil map preserving logarithmic norm and inducing the identity on the complex scalar subgroup and complex conjugation on the other coset in the embedded Galois action.",
          "For every Langlands datum satisfying the laws, every embedded \\(K\\) and every such Weil model, a continuous homomorphism \\(L_K\\to W_K\\) compatible with Galois projection and the finite and infinite local maps exists exactly when there is a continuous multiplicative function \\(L_K\\to\\mathbf C\\) restricting to the norm at every finite place. For split data there is a surjective compatible homomorphism."
        ]
      },
      {
        "title": "Unitary lifts and change of field",
        "statement": [
          "For any finite list of adelic cuspidal representations of ranks \\(n_i\\) and continuous homomorphism \\(\\prod_i U(n_i)\\to U(m)\\) there is a unique unitary isobaric lift. At every common spherical place its Satake multiset is the spectrum obtained by applying the homomorphism to matrices with the given spectra. The trivial lift has root \\(1\\) everywhere. Duality conjugates roots, tensor products take pairwise products, and symmetric and exterior powers take products indexed by multisets and subsets of the appropriate size.",
          "For any extension of number fields \\(E/K\\) and \\(w\\mid v\\), set \\(f_w=[\\kappa(w):\\kappa(v)]\\). Base change of a spherical input at \\(v\\) is spherical at \\(w\\) with roots raised to the power \\(f_w\\). If every \\(w\\mid v\\) is unramified over \\(v\\) and a unitary sum \\(P\\) over \\(E\\) is spherical at each \\(w\\), its induction is spherical at \\(v\\) and takes the union of the \\(f_w\\)th roots of all elements of \\(P_w\\). The induction formula for local roots of a rank-one input holds at every place, including ramified places.",
          "For every unitary isobaric sum \\(P\\) over \\(E\\) there is a tensor induction \\(Q\\) of rank \\(\\operatorname{rank}(P)^{[E:K]}\\), spherical under the same unramified hypotheses and satisfying",
          "=\\(p_j(Q_v)=\\prod_{w\\mid v}p_{j/g_w}(P_w)^{g_w},\\qquad g_w=\\gcd(j,f_w),\\quad j\\ge0.\\)",
          "For quadratic \\(E/K\\), each sign \\(\\delta=\\pm1\\) gives an Asai lift of rank \\(\\operatorname{rank}(P)^2\\). Assume the input is spherical at every place above \\(v\\). At a split prime the lift is spherical with pairwise products from the two places. At an inert prime it is spherical with roots \\(\\delta\\alpha\\) for \\(\\alpha\\in P_w\\) together with both square roots of each exterior-square product. At a ramified prime its local roots are the exterior-square products augmented by the squares \\(\\alpha^2\\) for \\(\\delta=1\\).",
          "For every \\(E/K\\) the base change of a cusp \\(\\pi\\) remains cuspidal exactly when every constituent common to the induction of the unit and \\(\\pi\\otimes\\pi^\\vee\\) is the unit."
        ]
      },
      {
        "title": "Artin and Weil representations",
        "statement": [
          "For every finite Galois extension \\(N/K\\) a unitary representation \\(r\\) of \\(\\Delta\\) gives a unique unitary isobaric sum \\(P\\) of the same rank. It is cuspidal exactly when \\(r\\) is irreducible, and all its exponents at infinity are zero. For \\(Q\\mid v\\), it is spherical with multiset \\(a\\) exactly when \\(r\\) kills \\(C_0(Q)\\) and every element of \\(C_1(Q)\\) acts with spectrum \\(a\\). At all finite places, including ramified ones,",
          "=\\(\\#C_j(Q)\\,p_j(P_v)=\\sum_{\\sigma\\in C_j(Q)}\\operatorname{tr}r(\\sigma)\\qquad(j>0).\\)",
          "For \\(u\\in\\mathbf R\\), the number of constituents of \\(P\\) with roots \\(\\{q_v^{iu}\\}\\) almost everywhere, counted with multiplicity, is \\(\\dim r^\\Delta\\) at \\(u=0\\) and zero otherwise.",
          "For any Weil model and embedding of \\(K\\), each unitary representation of \\(W_K\\) likewise gives a unique sum of the same rank, cuspidal exactly for irreducible representations. At each finite place and each compatible \\(p\\)-adic embedding the spherical test requires triviality on local inertia and the indicated spectrum on local Frobenius elements. Here local elements of modulus \\(c^{-1}\\) have, in every embedded field they fix, Artin class represented at the induced place by a local element of absolute value \\(c^{-1}\\). Use \\(c=1\\) for inertia and \\(c=q_v\\) for Frobenius over \\(v\\)."
        ]
      },
      {
        "title": "Eigenforms and labelled covers",
        "statement": [
          "For every \\(n\\ge1\\) each adelic cusp eigenform over \\(K\\) gives a unique unitary cuspidal representation by agreement of Satake multisets almost everywhere. Every such representation occurs. A system \\(\\alpha=(\\alpha_v)\\) of finite multisets is weakly automorphic if off one finite set it is a finite multiset union of cuspidal systems with roots of modulus one. Equivalently, it agrees almost everywhere with the union of the Satake systems of a finite list of unitary cuspidal representations.",
          "Consider any large linear world with theta structure \\(\\Theta\\), equipped with the all-fields matrix data at some scale, the prescribed readings and the separation property for neutral subobjects. A labelling of a cover by a flow \\(Z\\) over \\(K\\) specifies an open subgroup \\(U\\subseteq Z\\) of index \\([K:\\mathbf Q]\\) and a continuous class map. At almost all rational primes the Frobenius cycles on \\(Z/U\\) correspond to the primes above them with lengths the residue degrees. A labelled Frobenius at \\(v\\) is the corresponding residue-degree power of a Frobenius in the flow, in \\(U\\) with the required prime class.",
          "In each such world \\(\\alpha\\) is weakly automorphic exactly when some flow, cover of \\(\\Theta\\) and labelling admit a finite-dimensional unitary representation of \\(U\\) with spectrum \\(\\alpha_v\\) on every labelled Frobenius at almost every \\(v\\). Every absolute cover, whose field is a closure of the theta field, admits labels. For every labelling of such a cover, labelled Frobenius elements exist almost everywhere. In every positive rank the spectral test gives a bijection between eigenforms modulo almost everywhere Satake equality and irreducible unitary representations of \\(U\\) modulo unitary conjugacy.",
          "Every positive rank eigenform has Satake matrices off its exceptional set. There is a normalized eigenform with parameters obtained at every \\(v\\) by multiplying by \\(q_v^{it}\\) for some single \\(t\\in\\mathbf R\\). Normalization means invariance under positive real scalar idèles at infinity with finite component one. For a matching irreducible representation it is equivalent to trivial action along the real flow."
        ]
      },
      {
        "title": "Complex transfers and Euler products",
        "statement": [
          "Let \\(\\pi_i\\) be a finite list of cusp eigenforms over \\(K\\) of ranks \\(n_i\\ge1\\). Put \\(B_{\\mathbf C}=\\prod_i\\mathrm{GL}_{n_i}(\\mathbf C)\\). For every continuous complex representation \\(R\\colon B_{\\mathbf C}\\to\\mathrm{GL}_m(\\mathbf C)\\) there is a multiset of cusp eigenforms of total rank \\(m\\) whose Satake multisets together give the spectrum of \\(R(c_v)\\) at almost every \\(v\\) for every tuple \\(c_v\\) of Satake matrices there.",
          "One may use \\(B_{\\mathbf C}\\times\\Delta\\) for any finite Galois \\(N/K\\), adjoining to the matrices an arithmetic Frobenius in \\(C_1(Q)\\) for some \\(Q\\mid v\\). In the adelic unitary formulation with cuspidal inputs the transferred isobaric sum is unique. For each finite \\(S\\) containing all eigenform exceptions, or with all adelic inputs spherical off \\(S\\) in that formulation, and every compatible choice of classes \\(c_v\\) outside \\(S\\), the Euler product",
          "=\\(L^S(s)=\\prod_{v\\notin S}\\det(I-q_v^{-s}R(c_v))^{-1}\\qquad(\\Re s>1)\\)",
          "converges and continues meromorphically to \\(\\mathbf C\\). It is analytic for \\(\\Re s>0\\) away from \\(\\Re s=1\\), and all its zeros in that half-plane lie on \\(\\Re s=1/2\\).",
          "For every labelling of an absolute cover in the equipped setting above, joint parameters \\(\\phi\\colon U\\to B_{\\mathbf C}\\times\\Delta\\) exist. These are continuous homomorphisms unitary in all matrix coordinates and carrying every labelled Frobenius to a compatible tuple almost everywhere. For every such \\(\\phi\\) and every \\(R\\) of the enlarged group, an eigenform transfer exists and each such transfer has one constituent exactly when \\(R\\phi\\) is irreducible. For any \\(S,c_v\\) as above for these eigenforms,",
          "=\\(\\operatorname{ord}_{s=1}L^S(s)=-\\dim(\\mathbf C^m)^{R\\phi(U)}.\\)",
          "There is a meromorphic completion with local multisets \\(\\beta_v\\) of size \\(m\\) agreeing with the transferred spectra almost everywhere, \\([K:\\mathbf Q]m\\) real gamma factors and positive integral conductor \\(D_0\\). For \\(\\Re s>2\\) it is given by",
          "=\\(\\Xi(s)=D_0^{s/2}\\prod_{\\mu}\\Gamma_{\\mathbf R}(s+\\mu)\\prod_v\\prod_{\\alpha\\in\\beta_v}(1-\\alpha q_v^{-s})^{-1}.\\)",
          "For some constant \\(\\varepsilon\\), the identity \\(\\Xi(s)=\\varepsilon\\overline{\\Xi(1-\\bar s)}\\) holds off a discrete set. Every zero of \\(\\Xi\\) has real part \\(1/2\\)."
        ]
      },
      {
        "title": "Frobenius averages and mixed moments",
        "statement": [
          "If all input eigenforms are normalized, the image of each joint parameter \\(\\phi\\) is compact. For any choice of Frobenius images there almost everywhere, averages over \\(q_v\\le X\\) of continuous class functions converge to their probability Haar integrals. For the traces \\(a_v\\) of any continuous finite-dimensional complex representation of the image, with fixed dimension \\(d\\), one has",
          "=\\(\\sum_{q_v\\le X}a_v\\log q_v=dX+O(\\sqrt X\\log^2 X).\\)",
          "Every normalized rank \\(n\\) cusp eigenform also has a compact Sato–Tate subgroup \\(T\\subseteq U(n)\\). Averages of continuous symmetric tests of its Satake parameters converge to the probability Haar averages on \\(T\\). If \\(t_v\\) is the sum of the parameters, the displayed estimate holds for \\(a_v=t_v^j\\overline{t_v}^{\\,l}\\) for all \\(j,l\\ge0\\), with",
          "=\\(d=\\dim\\operatorname{Hom}_T\\bigl((\\mathbf C^n)^{\\otimes j},(\\mathbf C^n)^{\\otimes l}\\bigr).\\)"
        ]
      },
      {
        "title": "Lifts with permuted factors",
        "statement": [
          "Fix \\(N/K\\) finite Galois as above. For finitely many number fields \\(E_i\\) take unitary isobaric sums \\(P_i\\) of ranks \\(n_i\\) and finite \\(\\Delta\\)-sets \\(X_i\\) with equivariant maps \\(x\\mapsto e_{i,x}\\) to embeddings \\(E_i\\hookrightarrow N\\). Put \\(B=\\prod_i U(n_i)^{X_i}\\) and \\(J=B\\rtimes\\Delta\\), with \\(\\Delta\\) permuting the coordinates. For \\(Q\\mid v\\) let \\(v_{i,x}\\) be the prime below \\(Q\\) via \\(e_{i,x}\\), of norm \\(q_{i,x}\\).",
          "Assume all inputs are spherical at these primes. For every \\(j\\ge0\\) and \\(\\sigma\\in C_j(Q)\\) there is \\(G_\\sigma\\in J\\) above \\(\\sigma\\) satisfying the [cycle trace conditions](#X010908N00015). For \\(h,e\\ge0\\) with \\(\\sigma^h x=x\\) and \\(q_v^{jh}=q_{i,x}^e\\) they require",
          "=\\(\\operatorname{tr}\\bigl((G_\\sigma^h)_{i,x}\\bigr)=p_e\\bigl((P_i)_{v_{i,x}}\\bigr).\\)",
          "For fixed \\(\\sigma\\) all solutions are conjugate. Taking a \\(k\\)th power gives a solution for \\(jk\\) and \\(\\sigma^k\\). For almost every \\(v\\), all the inputs are spherical at these primes and \\(C_0(Q)\\) is trivial for every \\(Q\\mid v\\).",
          "Every unitary representation \\(r\\) of \\(J\\) continuous on \\(B\\) gives a unique unitary sum \\(Y\\) over \\(K\\) of the same rank. At primes with spherical inputs, \\(Y\\) is spherical with multiset \\(a\\) exactly when \\(r\\) kills \\(C_0(Q)\\) in the Galois factor and \\(r(G_\\sigma)\\) has spectrum \\(a\\) for \\(\\sigma\\in C_1(Q)\\). For every choice of representatives as above,",
          "=\\(\\#C_j(Q)\\,p_j(Y_v)=\\sum_{\\sigma\\in C_j(Q)}\\operatorname{tr}r(G_\\sigma)\\qquad(j>0).\\)",
          "For every embedding \\(\\tau\\colon N\\hookrightarrow\\mathbf C\\) and \\(\\zeta\\in\\mathbf C\\), apply \\(z\\mapsto\\exp(\\bar z\\zeta-z\\bar\\zeta)\\) to the input exponents at \\(\\tau e_{i,x}\\). There is an element of \\(B\\) with these spectra whose image under \\(r\\) has the spectrum obtained by the same operation on the exponents of \\(Y\\) at \\(\\tau|_K\\).",
          "There exist a compact subgroup \\(\\Gamma\\subseteq J\\), a continuous one-parameter subgroup \\(z(t)\\) centralizing \\(\\Gamma\\), and \\(g_v\\in\\Gamma\\) simultaneously for every such \\(r\\). The weighted prime estimate above holds for \\(\\operatorname{tr}r(g_v)\\) with \\(d\\) the \\(\\Gamma\\)-fixed dimension. The spectrum of \\(r(z(\\log q_v)g_v)\\) gives \\(Y_v\\) almost everywhere. For every \\(u\\in\\mathbf R\\) the multiplicity of constituents with roots \\(\\{q_v^{iu}\\}\\) almost everywhere is the dimension of the \\(e^{iut}\\) weight space of \\(z(t)\\) on the \\(\\Gamma\\)-fixed space."
        ]
      },
      {
        "title": "Lifts from the Weil form",
        "statement": [
          "With the same inputs, choose an embedding \\(N\\hookrightarrow\\overline{\\mathbf Q}\\) and any Weil model \\(W\\). The [Weil form](#X010914N00029) consists of pairs in \\(J\\times W_K\\) inducing the same action on \\(N\\). For every compatible \\(p\\)-adic embedding and prime \\(Q\\mid v\\) with spherical inputs, there are Satake elements of this form. Their first component satisfies the cycle conditions for \\(j=1\\), and the Weil component is local of modulus \\(q_v^{-1}\\). Inertia uses trivial \\(B\\)-component and local Weil modulus one.",
          "Every continuous unitary representation of the Weil form gives a unique unitary sum of the same rank by the spherical test of matching eigenvalues on these Satake elements and triviality on inertia. There is one subgroup projecting onto \\(W_K\\) such that for every such representation the lift is cuspidal exactly when the restriction to that subgroup is irreducible.",
          "For any continuous complex representation of the Weil form, its spectra on all elements are finite multiset unions of spectra of unitary representations scaled by real powers of the Weil modulus. An isobaric sum allowing real shifts realizes the same eigenvalue and inertia test and has the prescribed dimension."
        ]
      }
    ],
    "idea": [
      "The [unitary correspondence](#X128694N00001) is the starting point. The splitting separates a compact factor from a central real line. On each irreducible summand the compact part preserves a positive Hermitian form. The line acts by scalars of modulus \\(e^{xt}\\) for a real \\(x\\). Removing this [real twist](#X059451N00008) makes the summand unitary.",
      "Restore the twists after matching the unitary summands. The [character calculation](#X128759N00012) adds their traces, and the negative Weil degree gives the factor \\(q_v^{-mx}\\) in the \\(m\\)th power sum. Strong multiplicity one recovers the sum from agreement almost everywhere. The [local comparison](#X128762N00004) identifies the Weil action and monodromy also at exceptional places."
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
    "title": "Functoriality for products of restrictions of scalars of \\(\\mathrm{GL}_n\\)",
    "lead": "For number fields \\(E_i/F\\), holomorphic \\(L\\)-homomorphisms transfer isobaric families on \\(\\prod_i\\mathrm{GL}_{n_i}(\\mathbf A_{E_i})\\) to families on another such product. Representations of the \\(L\\)-group give lifts to \\(\\mathrm{GL}_m(\\mathbf A_F)\\), with a separate criterion for \\(\\ell\\)-adic realization in the Weil formulation.",
    "setup": [
      "Let \\(F\\) be a number field with algebraic closure \\(\\bar F\\), \\(\\Gamma_F=\\operatorname{Gal}(\\bar F/F)\\) and adele ring \\(\\mathbf A_F\\). Use any [local data](#X009186N00072) satisfying the Artin map, epsilon factor and local Langlands axioms. Fix any finite list of number field extensions \\(E_i/F\\), ranks \\(n_i\\ge0\\) and a tuple \\(\\psi=(\\psi_i)\\) of [isobaric families](#X128465N00004) over \\(E_i\\) of these ranks. The group in question is \\(G=\\prod_i\\operatorname{Res}_{E_i/F}\\mathrm{GL}_{n_i}\\), with \\(G(\\mathbf A_F)=\\prod_i\\mathrm{GL}_{n_i}(\\mathbf A_{E_i})\\). For a coefficient field \\(R\\) use",
      "=\\(\\widehat G_R=\\prod_i\\prod_{t:E_i\\hookrightarrow_F\\bar F}\\mathrm{GL}_{n_i}(R),\\qquad {}^LG_R=\\widehat G_R\\rtimes\\Gamma_F,\\qquad (g\\cdot b)_{i,t}=b_{i,g^{-1}t}.\\)",
      "Omit \\(R\\) for complex coefficients. Write \\(\\widehat U\\) for the product obtained by replacing the complex factors by \\(\\mathrm U(n_i)\\). Dual conjugation means conjugation by an element of the dual group with trivial Galois coordinate. Call \\(r\\colon{}^LG\\to\\mathrm{GL}_m(\\mathbf C)\\) holomorphic if it is continuous on the full group and holomorphic on \\(\\widehat G\\). An \\(L\\)-homomorphism \\(u\\colon{}^LG\\to{}^LG'\\) to the group for a second list over \\(F\\) is continuous, induces the identity on \\(\\Gamma_F\\) and is holomorphic on \\(\\widehat G\\).",
      "A rank \\(n\\) family over a number field \\(L\\) consists of complex Weil–Deligne parameters at finite places and complex Weil representations at embeddings \\(L\\hookrightarrow\\mathbf C\\). An isobaric family is locally the direct sum of the parameters of complex cuspidal automorphic representations of \\(\\mathrm{GL}_{d}(\\mathbf A_L)\\) of total rank \\(n\\), ordered by decreasing central exponent, with an automorphic quotient of the induced representation realizing the family. Compare families by isomorphism at every place. A cusp is a single cuspidal constituent. The empty sum has rank zero.",
      "Use \\(A,B\\) for individual isobaric families, \\(\\nu=|\\det|\\) for the adelic norm and \\(\\boxplus\\) for isobaric sum. A constituent has real exponent \\(x\\) if its twist by \\(\\nu^{-x}\\) is unitary. A family has exponent \\(x\\) if all its constituents do. At infinity \\((l,u)\\) denotes \\(z\\mapsto(z/|z|)^l|z|^{2u}\\) on \\(\\mathbf C^\\times\\). Algebraicity means \\(u+l/2\\in\\mathbf Z\\) for every such weight, equivalently integral powers of \\(z\\) and \\(\\bar z\\). A complex pole parameter \\(z\\) records a constituent \\(\\nu^{-z}\\) and contributes \\((s-z)(s-1-z)\\) to the clearing polynomial. At exponent zero the real pole label \\(\\tau\\) means \\(z=i\\tau\\).",
      "At finite places a geometric Frobenius has degree \\(-1\\) in the Weil group. Almost everywhere means outside a finite set of finite places. The [parameters](#X128776N00009) at a finite place \\(v\\) of \\(F\\) are pairs \\((l_v,N_v)\\) over the local Weil action for an embedding \\(\\bar F\\hookrightarrow\\overline{F_v}\\) above \\(v\\). Here \\(l_v\\colon W_{F_v}\\to{}^LG\\) projects to the prescribed Galois element and \\(N_v\\) is a tuple of monodromy matrices. The adjoint action of \\(l_v(w)\\) multiplies \\(N_v\\) by \\(q_v^{\\deg w}\\) for residue cardinality \\(q_v\\). On the stabilizer of each embedding \\(t\\) the corresponding component must realize the entry at the associated place of \\(E_i\\). At infinity use the analogous condition on Weil representations.",
      "A field model identifies \\(F\\) and the \\(E_i\\) with compatible subfields of \\(\\overline{\\mathbf Q}\\) and identifies the algebraic closures. On models the families are described by multisets of cuspidal forms. A Langlands datum has a group over the absolute Galois group with local maps for comparing parameters. Write \\(D_F\\) for the subgroup over \\(\\Gamma_F\\). A compact splitting means a topological decomposition of the datum's group as \\(\\mathbf R\\times C\\) with \\(C\\) compact metrizable Hausdorff, whose real coordinate is the prescribed logarithmic norm.",
      "In the adic assertions fix any prime \\(\\ell\\), a field isomorphism \\(\\iota\\colon\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\) and identifications \\(\\overline{E_i}\\simeq_F\\bar F\\). A geometric representation over \\(\\overline{\\mathbf Q}_\\ell\\) is continuous, finitely ramified and de Rham. A representation and an isobaric family are paired if the representation is geometric and its inverse arithmetic Frobenius eigenvalues agree via \\(\\iota\\) with those of the family almost everywhere. Correspondence further requires semisimplicity. The purity test for integral weight \\(w\\) asks that at infinitely many finite places all these Frobenius roots, for every choice of lift, have squared absolute value \\(q_v^w\\).",
      "An admissible \\(\\rho\\colon\\Gamma_F\\to{}^LG_{\\overline{\\mathbf Q}_\\ell}\\) is a homomorphic section of the projection. Its entry \\(\\rho_i\\) on \\(\\Gamma_{E_i}\\) is the dual coordinate at the distinguished embedding of \\(E_i\\) evaluated on its stabilizer. Call \\(\\rho\\) attached to \\(\\psi\\) if each entry corresponds to \\(\\psi_i\\). In composites \\(r_\\iota\\rho=\\iota^{-1}r(\\iota\\rho)\\) and \\(u_\\iota\\rho=\\iota^{-1}u(\\iota\\rho)\\) change only the matrix coefficients."
    ],
    "parts": [
      {
        "title": "Holomorphic representations and local parameters",
        "statement": [
          "A representation \\(r\\colon{}^LG\\to\\mathrm{GL}_m(\\mathbf C)\\) is holomorphic exactly when its Galois restriction has open kernel and its matrix coefficients on the dual group are polynomials in matrix entries and inverse matrix entries. Such an \\(r\\) is unitarizable on \\(\\widehat U\\rtimes\\Gamma_F\\). Every continuous unitary representation there extends uniquely to a holomorphic representation.",
          "For each finite place \\(v\\) there exist embeddings of \\(\\bar F\\) above \\(v\\), and for each such embedding the parameters \\((l_v,N_v)\\) exist and are unique up to simultaneous dual conjugacy. Every infinite embedding extends to \\(\\bar F\\). For each extension the corresponding parameter \\(l_\\infty\\) exists and is unique up to dual conjugacy.",
          "For every holomorphic \\(r\\) there is one isobaric class \\(\\chi=r_*\\psi\\) of rank \\(m\\) over \\(F\\) with \\(\\chi_\\infty\\simeq r\\circ l_\\infty\\) at every infinite embedding and the following finite compatibility. At each \\(v\\), for every choice of local parameter, one invertible matrix \\(X\\) intertwines both the Weil actions and the monodromy exponentials for all \\(w\\in W_{F_v}\\) and \\(z\\in\\mathbf C\\).",
          "=\\(\\chi_v(w)X=Xr(l_v(w)),\\qquad e^{zN_{\\chi,v}}X=Xr(e^{zN_v},1).\\)",
          "Among isobaric candidates these finite conditions almost everywhere suffice. There is an equivalent Satake test. A Satake element \\(b\\) lies over a degree \\(-1\\) Frobenius \\(\\Phi\\), and the entry polynomials of \\(b^f\\) agree with those of the corresponding local Frobenius at each place of residue degree \\(f\\) mapping to \\(\\Phi^f\\). The elements \\(l_v(\\Phi)\\) satisfy this test. Almost everywhere every such \\(b\\) gives the output polynomial under \\(r\\). Conversely one matching choice of \\(b\\) and Frobenius at each of almost all places suffices."
        ]
      },
      {
        "title": "Transfers and their composition",
        "statement": [
          "Among homomorphisms over the identity of \\(\\Gamma_F\\), the \\(L\\)-homomorphisms are exactly those for which pullback preserves holomorphic representations. It suffices to test the induced standard representations of the target factors. These maps are closed under composition.",
          "For each \\(L\\)-homomorphism \\(u\\) there is a unique transfer \\(u_*\\psi\\) up to entrywise isomorphism. Its parameters are \\(u\\circ l_\\infty\\) at infinity and \\((u\\circ l_v,N'_v)\\) at finite places, with \\(u(e^{zN_v},1)=(e^{zN'_v},1)\\). The almost everywhere and Satake tests hold with \\(b\\mapsto u(b)\\). For a further \\(L\\)-homomorphism \\(v\\) and holomorphic representation \\(r'\\) of the target,",
          "=\\((v\\circ u)_*\\psi=v_*(u_*\\psi),\\qquad (r'\\circ u)_*\\psi=r'_*(u_*\\psi).\\)",
          "The graph \\(a\\mapsto(r(a),\\operatorname{pr}_\\Gamma a)\\) realizes a lift as a transfer. Maps into products act componentwise. Selecting entries, restricting along field embeddings and applying algebraic representations give the corresponding transfers. If \\(F\\subseteq K\\subseteq E_i\\) for every \\(i\\), a holomorphic representation over \\(K\\) admits a Shapiro map to the \\(L\\)-group of \\(\\operatorname{Res}_{K/F}\\mathrm{GL}_m\\). Its transfer is the lift over \\(K\\), and postcomposition with the induced standard representation induces that lift to \\(F\\).",
          "For each \\(p\\) grouping blocks of ranks \\(d_b\\) by \\(p(b)=i\\), a block diagonal embedding \\(\\beta\\) exists exactly when \\(\\sum_{p(b)=i}d_b=n_i\\) for every \\(i\\). It is an injective \\(L\\)-homomorphism and transfers by isobaric sum. This includes the identity embedding. Every tuple admits a presentation by cuspidal blocks.",
          "Compatible [field identifications](#X129015N00014) exist and preserve holomorphicity, ordinary and tensor induction, transfers, lifts and adic attachment. On models each entry can be split as \\(\\boxplus_{p(b)=i} f_b\\nu^{x_b}\\) with \\(f_b\\) unitary and \\(x_b\\) real. All splittings yield conjugate finite parameters and the same lifted multiset. Equality of outputs is detected by conjugacy of transferred local maps almost everywhere and implies local conjugacy everywhere for compatible embeddings. For unitary inputs with zero twists one may equivalently test conjugacy of the composed global parameters for a common Langlands datum."
        ]
      },
      {
        "title": "Operations, exponents and character twists",
        "statement": [
          "Finite sums, duals, tensor products and twists by characters exist uniquely up to isomorphism. Lifts respect identities, direct sums, tensors, dual representations and further algebraic lifts. For a single general linear group they also commute with base change and dualizing the input. Sums multiply inverse local factors and, for auxiliary scalar \\(1\\), local epsilon factors. Exponent-zero families have unique additive pole multisets, empty in rank zero. Duality negates exponents. A twist by \\(\\nu^x\\) adds \\(x\\) and replaces \\(s\\) by \\(s+x\\) in the inverse factors. Pairwise products of Frobenius roots almost everywhere characterize tensors, and single exponents add.",
          "For inputs of exponents \\(x_i\\) put \\(c_x(z)=((e^{zx_i}I)_{i,t},1)\\). If \\(r(c_x(z))=e^{zy}I\\) for every \\(z\\), the lift has exponent \\(y\\). Such a \\(y\\) exists for irreducible \\(r\\). Likewise \\(u(c_x(z))=c_y(z)\\) gives the respective transferred exponents. In the model the trace at the distinguished embedding of each target entry of \\(u(c_x(z))\\) is the sum of \\(e^{zy}\\) over its exponents \\(y\\), repeated by rank. The unitary pieces with their real twists have the shifted functional equations and zero lines, and the full entry and its dual admit continuations related by the epsilon factor under \\(s\\mapsto1-s\\).",
          "Every holomorphic \\(r\\) splits at the level of characteristic polynomials into pieces \\(r_j\\) of integral multidegree \\((d_{ji})_i\\), on which simultaneous scalars act by \\(\\prod_i z_i^{d_{ji}}\\). For characters \\(\\xi_i\\) of \\(F\\) with base changes \\(\\eta_i\\) to \\(E_i\\),",
          "=\\(r_*((\\psi_i\\otimes\\eta_i)_i)=\\mathop{\\boxplus}_j\\left((r_j)_*\\psi\\otimes\\prod_i\\xi_i^{d_{ji}}\\right).\\)",
          "For twists by complex norm powers \\(z_i\\) the exponent of the twist on piece \\(j\\) is \\(\\sum_i d_{ji}z_i\\). A transfer preserves scalar matrices exactly when a compatible \\(L\\)-homomorphism on the rank-one groups exists. It then transfers character twists by that map.",
          "Branching on block diagonal subgroups gives sums of tensor products of lifts. For \\(P=\\operatorname{Sym}\\) or \\(\\bigwedge\\) the roots of \\(P^h\\) are products indexed respectively by multisets or subsets of \\(h\\) indices. For \\(h\\ge0\\),",
          "=\\(P^h(A\\boxplus B)=\\mathop{\\boxplus}_{j=0}^h P^j(A)\\otimes P^{h-j}(B).\\)",
          "For positive rank, \\(A\\otimes A^\\vee=\\mathbf1\\boxplus\\operatorname{Ad}A\\). The adjoint roots are the pairwise ratios with one \\(1\\) removed. The adjoint of a sum of two positive ranks is the sum of their adjoints, one trivial term and the two cross terms \\(A\\otimes B^\\vee\\) and \\(B\\otimes A^\\vee\\). For unitary \\(A\\) of positive rank, cuspidality is equivalent to absence of \\(0\\) from its adjoint pole multiset."
        ]
      },
      {
        "title": "Ordinary and tensor induction",
        "statement": [
          "Let \\(K/F\\) have degree \\(d\\) and let \\(B\\) be an isobaric family of rank \\(n\\) over \\(K\\). The induced standard representation gives ordinary induction. The tensor permutation representation gives \\(\\operatorname{As}^e B\\), with \\(e=+1\\) in every degree and also \\(e=-1\\) when \\(d=2\\). Their ranks are",
          "=\\(\\operatorname{rk}\\operatorname{Ind}B=nd,\\qquad\\operatorname{rk}\\operatorname{As}^e B=n^d.\\)",
          "The first trace sums the entry traces at fixed embeddings. The second multiplies traces of the cycle-length powers over cycles, with factor \\(e\\) on the nonidentity quadratic coset. The same formula describes the local characters with the place conjugated to the cycle representative. Tensor induction becomes the product of conjugate base changes over a normal overfield. It respects duals, multiplies signs on tensors, sends a character twist to a twist by its positive tensor induction and sends a real norm twist \\(x\\) to \\(dx\\). Moving an input by a field automorphism preserves exponent bounds and cuspidality.",
          "The [model transfer laws](#X077530N00023) give the Satake and Langlands character tests for restriction and induction, the finite tensor projection formula and Frobenius reciprocity for unitary sums. Induction multiplies finite inverse factors and local epsilon factors with the local lambda correction to power \\(n\\). It preserves gamma factors and changes the infinite epsilon factor by \\(i^{nc}\\) for \\(c\\) complex places over real places. For unitary input conductor, pole multiset, completed function and global epsilon factor agree.",
          "Either transfer of a unitary sum is cuspidal exactly for a cusp occurring once after transfer back. For induction the equivalent test is disjointness from every nonidentity embedding conjugate after base change to the compositum. In the Galois case, restriction of induction sums the conjugates and induction of a unitary cusp is cuspidal precisely for trivial stabilizer. For a cyclic extension, induction after restriction sums the twists by quotient characters. A unitary cusp retains cuspidality under restriction exactly when its twist stabilizer is trivial. The fibres on unitary cusps are twist orbits. Invariance under a generator upstairs or a faithful quotient character downstairs detects descent or induction from a unitary cusp, respectively."
        ]
      },
      {
        "title": "Signed squares and quadratic Asai lifts",
        "statement": [
          "Take a quadratic extension \\(K/F\\) with nontrivial automorphism \\(\\theta\\) and a unitary isobaric family \\(B\\) over \\(K\\). Put \\(Z=B\\otimes B^\\theta\\). The two Asai lifts differ by the quadratic character and satisfy",
          "=\\(\\operatorname{Res}\\operatorname{As}^{\\pm}B=Z,\\qquad \\operatorname{Ind}Z=\\operatorname{As}^+B\\boxplus\\operatorname{As}^-B.\\)",
          "The inverse factors of \\(Z\\), multiplied over places above each finite place and at infinity, and its global epsilon factor are the respective products for the two signs. Pole multisets add. For any isobaric family \\(A\\) over \\(F\\), the signed squares \\(S^+A=\\operatorname{Sym}^2 A\\) and \\(S^-A=\\bigwedge^2 A\\) sum to \\(A\\otimes A\\), with products of local inverse and epsilon factors in the model normalization.",
          "For a unitary cusp the total multiplicity at real pole label \\(\\tau\\) across signs is one if \\(A=A^\\vee\\nu^{-i\\tau}\\) for squares or \\(B^\\theta=B^\\vee\\nu^{-i\\tau}\\) for Asai, and zero otherwise. A zero pole label for the alternating square forces even rank. If the \\((l,0)\\) weight space has odd dimension at a real embedding for squares, or a complex embedding over a real one for Asai, occurrence of pole label zero forces \\(e=(-1)^l\\).",
          "For cuspidal \\(A\\) a rank-one isobaric family \\(\\eta\\) over \\(F\\) occurs in at most one square and occurs in one precisely when \\(A\\simeq A^\\vee\\otimes\\eta\\). For either a square of a cusp over \\(F\\) or a quadratic Asai lift of a cusp over \\(K\\), let \\(\\sigma\\) and \\(\\mu\\) be adic representations corresponding to the input and to \\(\\eta\\), respectively. Occurrence of \\(\\eta\\) for sign \\(e\\) is then equivalent to the existence of an invertible matrix \\(J\\) satisfying",
          "=\\(\\sigma(g)^tJ\\sigma(sgs^{-1})=\\mu(g)J,\\qquad \\mu(s)J^t=eJ\\sigma(s^2).\\)",
          "Use \\(s=1\\) and \\(g\\in\\Gamma_F\\) for squares. For Asai identify \\(\\Gamma_K\\) with its image in \\(\\Gamma_F\\), take \\(s\\in\\Gamma_F\\setminus\\Gamma_K\\) and let \\(g\\) range over \\(\\Gamma_K\\). For squares a Tate multiplier of power \\(a\\) tests the constituent \\(\\nu^{-a}\\), equivalently pole label zero after twisting to exponent zero by \\(\\nu^a\\). For a unitary cusp with a compatible Langlands parameter, the same form test with trivial multiplier and the corresponding coset representative detects pole label zero."
        ]
      },
      {
        "title": "Adic attachment and semisimplification",
        "statement": [
          "Every tuple of entry representations \\(\\rho_i\\) arises from an admissible section. Each section has uniquely determined entries. Continuity of the dual component is equivalent to continuity of all entries, and two sections are dual conjugate exactly when their entries are pairwise isomorphic.",
          "[Adic reciprocity](#X128520N00004) identifies geometric semisimple representations up to isomorphism with algebraic isobaric families up to local isomorphism, and irreducibility with cuspidal realization. An attachment to \\(\\psi\\) exists exactly when every \\(\\psi_i\\) is algebraic. A section admits an attachment precisely when all entries are geometric semisimple, equivalently when all \\(r_\\iota\\rho\\) are geometric semisimple as \\(r\\) ranges over holomorphic representations. Each side determines the other up to the stated equivalences.",
          "For attached data \\(r_\\iota\\rho\\) corresponds exactly to the lift by \\(r\\), and \\(u_\\iota\\rho\\) is attached exactly to the transfer by \\(u\\). Each block splitting of attached inputs admits attachments to the twisted blocks which recover \\(\\rho\\) up to conjugacy under \\(\\beta\\).",
          "For [pairings](#X129016N00005) drop semisimplicity both in entrywise matching and in the geometric test on all composites. The family remains unique up to isomorphism, the lift and transfer criteria remain valid and replacing \\(\\rho\\) by any attachment to that family semisimplifies every composite. Subquotients pair with summands. Pairing respects sums, tensors, duals, character twists, restriction, induction and algebraic composition. A geometric representation with the product characteristic polynomial gives the same sum rule."
        ]
      },
      {
        "title": "Local adic comparison and weights",
        "statement": [
          "For an attached \\(\\rho\\), at almost every finite place \\(N_v=0\\) and a single dual conjugation identifies the full \\(l_v\\) with \\(\\iota\\rho\\) on the Galois projection. For a paired \\(\\rho\\) the dual part is trivial on degree zero and gives Satake elements in degree \\(-1\\) almost everywhere. At every \\(v\\nmid\\ell\\) and for every compatible embedding, an attachment admits choices of \\(l_v,N_v\\), a degree \\(-1\\) Frobenius \\(\\Phi\\) and a nonzero continuous additive inertia character \\(t\\) into \\(\\overline{\\mathbf Q}_\\ell\\) such that for all \\(k\\in\\mathbf Z\\) and inertia elements \\(g\\),",
          "=\\(\\iota\\rho(\\operatorname{pr}_\\Gamma l_v(\\Phi^kg))=l_v(\\Phi^kg)(e^{\\iota(t(g))N_v},1).\\)",
          "For an attachment and an embedding \\(\\bar F\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\), use \\(\\iota\\) to obtain the infinite embedding. Its parameter can be written \\(l(z)=(\\lambda(z)\\mu(\\bar z),1)\\) on \\(\\mathbf C^\\times\\) with simultaneously diagonalizable integral cocharacters. The weight multiset \\(H\\) of \\(r_\\iota\\rho\\) at the adic embedding is characterized by",
          "=\\(\\sum_{h\\in H}z^h=\\operatorname{tr}r(\\lambda(z^{-1}),1)\\qquad(z\\in\\mathbf C^\\times).\\)",
          "At a real place the image of complex conjugation is dual conjugate to \\((\\lambda(i)\\mu(i),1)l(j)\\) for the quaternionic generator \\(j\\). In block coordinates it is the image under \\(\\beta\\) of the compact parameter at \\(j\\) multiplied by \\(c_x(\\pi i)\\), up to dual conjugacy.",
          "Weights of corresponding representations exist uniquely at each embedding. They concatenate for sums, add pairwise for tensors, negate for duals and shift by the weight of a twisting character. Restriction retains weights and induction concatenates them over extending embeddings. A Tate twist \\(a\\) adds \\(a\\) and twists the family by \\(\\nu^{-a}\\). Signed tensor induction corresponds to the Asai lift, with weights all sums of one weight per embedding, counted with multiplicity. For a single algebraic lift the output weights \\(H\\) from input weights \\(a_p\\) satisfy \\(\\sum_{h\\in H}z^h=\\operatorname{tr}r(\\operatorname{diag}_p z^{a_p})\\).",
          "Semisimplification preserves weights and purity. For corresponding pairs pure weight \\(w\\) is equivalent to exponent \\(-w/2\\). Multidegree \\((d_i)\\) carries pure entry weights \\(w_i\\) to \\(\\sum_i d_iw_i\\). Signed tensor induction from a degree \\(d\\) extension multiplies pure weight by \\(d\\). In an attached model splitting, \\(r(\\beta(c_x(z)))=e^{-zw/2}I\\) for every \\(z\\) and a fixed integer \\(w\\) gives exact weight \\(w\\), including agreement of finite parameters and the prescribed archimedean weights and signs. Such a \\(w\\) exists if \\(r\\circ\\beta\\) is irreducible.",
          "For geometric representations with the indicated Weil–Deligne realizations, local comparison respects isomorphisms, sums, tensors, duals, character twists, restriction, subquotients and induction both away from and above \\(\\ell\\). Tensor monodromy is \\(N\\otimes1+1\\otimes N'\\), dual monodromy is \\(-N^t\\) and character twists preserve it. A subquotient comes from a surjection on a stable subspace intertwining both operators. Induced parameters sum the local inductions, with the Weil translates of the intertwining images spanning. For algebraic composites the simultaneous comparison of Weil actions and exponentiated monodromy holds away from \\(\\ell\\) and above \\(\\ell\\) for semisimple input. For attached tuples it holds wherever the composite realization is given."
        ]
      },
      {
        "title": "Serre factors and functional equations",
        "statement": [
          "On field models the [finite factors](#X076790N00009) of corresponding pairs agree with the automorphic inverse \\(L\\)-factors and epsilon factors, including for algebraic composites and signed tensor inductions. Pure geometric input admits an exact match and a dual of opposite weight. Under an algebraic representation of degree \\(d\\), exact weight \\(w\\) gives exact weight \\(dw\\). Twisting the input by \\(\\nu^{w/2}\\) before lifting gives the unitary normalization of the output.",
          "For an exact pair of constant integral weight \\(w\\) the Serre factors and dual factors are unique, with matching gamma and epsilon factors. The multiplicity \\(m_0\\) of \\(\\nu^{-w/2}\\) vanishes for odd \\(w\\) and equals the Tate multiplicity of power \\(w/2\\) for even \\(w\\). The completion cleared by \\(((s-w/2)(s-w/2-1))^{m_0}\\) is entire, with all zeros on \\(\\Re s=(w+1)/2\\). For Artin conductor \\(C\\) it satisfies",
          "=\\(\\Lambda(s)=\\eta C^{(w+1)/2-s}\\Lambda^\\vee(1-s),\\qquad |\\eta|=1.\\)",
          "For semisimple geometric input the characteristic polynomials factor into those of pure irreducible pieces of weights \\(w_j\\). The factors and completions multiply with Euler products on the common right half-planes. The zeros of the product lie on the lines \\(\\Re s=(w_j+1)/2\\)."
        ]
      },
      {
        "title": "Global parameters and auxiliary groups",
        "statement": [
          "For any Langlands datum with compact splitting on a compatible model, global parameters \\(\\phi\\colon D_F\\to{}^LG\\) over \\(\\Gamma_F\\) realizing the entries exist and are unique up to dual conjugacy. They can be taken in the unitary form exactly for exponent-zero inputs. Composition with \\(u\\) and \\(r\\) characterizes transfer and lift, respectively. For a general linear global parameter irreducibility is equivalent to cuspidal realization. The multiplicity of a complex pole parameter \\(z\\) equals the simultaneous eigenspace dimension for the unique norm character \\(\\nu^{-z}\\) with the prescribed local values.",
          "Let \\(H\\) be a topological group equipped with a homomorphism to \\(\\Gamma_F\\) and let \\(w\\colon D_F\\to H\\) be a continuous homomorphism over \\(\\Gamma_F\\). Each continuous unitary representation of \\(\\widehat U\\rtimes H\\) extends uniquely to a continuous representation \\(r\\) of \\(\\widehat G\\rtimes H\\) holomorphic in the dual variable. For every global \\(\\phi\\) the map",
          "=\\(z\\longmapsto r(\\phi(z)_{\\widehat G},w(z))\\)",
          "parametrizes the same unique isobaric class. It is cuspidally realizable exactly for an irreducible parameter. Exponent-zero inputs give exponent zero and a pole multiset. For unitary inputs on fixed models the unitary formulation works for every Langlands datum, with a unique compatible unitary sum and all zeros of the cleared completion on \\(\\Re s=1/2\\)."
        ]
      },
      {
        "title": "The Weil group and its lifts",
        "statement": [
          "Weil data exist. The resulting projection \\(\\operatorname{gal}\\colon W_F\\twoheadrightarrow\\Gamma_F\\) is independent of the choice up to topological isomorphism respecting the projection and Artin maps on stabilizers. Compatible local maps \\(\\alpha_v\\) exist, and the continuous additive logarithmic norm \\(L\\) pulls back to \\(\\deg(w)\\log q_v\\) at finite places and \\(2\\log\\lVert w\\rVert\\) at infinity. Each Weil datum occurs as a [Langlands quotient](#X128540N00028), giving surjective compatible maps on field groups. A Langlands datum with compact splitting and compatible Weil maps for all model fields also exists.",
          "Let \\(W_F\\) act through \\(\\Gamma_F\\). Every continuous semisimple \\(r\\colon\\widehat G\\rtimes W_F\\to\\mathrm{GL}_m(\\mathbf C)\\) holomorphic in the dual variable again has a unique isobaric lift. At every place use the dual component of \\(l_v\\) with \\(\\alpha_v\\) as right component for every compatible map. Almost everywhere recognition, duality, algebraic postcomposition and unique extension from the unitary form hold. A compatible Weil map on \\(D_F\\) gives a global Weil parameter with this right component, and the composite with \\(r\\) parametrizes the lift. Pullback recovers the Galois formulation. Continuous idele class twists preserve this class of representations.",
          "On models the trace condition on twisted unitary blocks gives a unique output even for continuous representations of the complex Weil form. The unitary version has unique local constituent lists, and its Artin, gamma and Deligne epsilon factors give the completed function with zeros on \\(\\Re s=1/2\\). Irreducible representations become unitarizable on the unitary form after a real norm twist.",
          "In the field formulation, let \\(\\xi_{ip}\\) and \\(y_q\\) list the input and output exponents repeated by rank. For every \\(w\\in W_F\\) the following multisets agree.",
          "=\\(\\bigl\\{|\\lambda|:\\lambda\\in\\operatorname{Spec}r((\\operatorname{diag}_p e^{L(w)\\xi_{ip}})_{i,t},w)\\bigr\\}=\\{e^{L(w)y_q}\\}_q.\\)",
          "Single input exponents give one output exponent for irreducible \\(r\\). Unitary inputs give exponent \\(y\\) when \\(\\nu^{-y}r\\) is unitarizable on the unitary form. The [mixed functional equation](#X128491N00007) multiplies conductors, inverse factors, epsilon factors and pole-cleared completions of the cuspidal pieces. The completions are entire of order at most one, satisfy \\(\\Lambda(s)=\\varepsilon(s)\\Lambda^\\vee(1-s)\\) and have all zeros on the lines \\(\\Re s=1/2-y_q\\). A single exponent \\(y\\) gives root constant of modulus \\(C^{-y}\\) for conductor \\(C\\)."
        ]
      },
      {
        "title": "Adic realization of Weil lifts",
        "statement": [
          "Let \\(r\\) be a continuous semisimple representation of \\(\\widehat G\\rtimes W_F\\) in \\(\\mathrm{GL}_m(\\mathbf C)\\) holomorphic on the dual group. Say that \\(r\\) has type \\(A_0\\) if at each compatible infinite map the trace of \\(r(1,\\alpha_\\infty(z))\\) on \\(\\mathbf C^\\times\\) is a sum of \\(m\\) monomials \\(z^p\\bar z^q\\) with integral powers. For attached inputs, the Weil lift admits a corresponding adic representation exactly for type \\(A_0\\).",
          "For every \\(r\\) of type \\(A_0\\) there is a semisimple representation \\(R\\colon{}^LG_{\\overline{\\mathbf Q}_\\ell}\\to\\mathrm{GL}_m(\\overline{\\mathbf Q}_\\ell)\\) continuous on \\(\\Gamma_F\\) and unique up to conjugacy with the following property. At almost every finite place, for every compatible local map \\(\\alpha_v\\), every \\(w\\in W_{F_v}\\) and every \\(b\\in\\widehat G_{\\overline{\\mathbf Q}_\\ell}\\),",
          "=\\(\\operatorname{charpol}\\bigl(\\iota R(b,\\operatorname{gal}\\alpha_v(w))\\bigr)=\\operatorname{charpol}\\bigl(r(\\iota b,\\alpha_v(w))\\bigr).\\)",
          "Here \\(\\operatorname{gal}\\) is the projection \\(W_F\\to\\Gamma_F\\). For an attachment \\(\\rho\\), the composite \\(R\\circ\\rho\\) corresponds exactly to the Weil lift. A geometric semisimple candidate can be tested using only its degree \\(-1\\) Frobenius polynomials almost everywhere against the right side with \\(b\\) the dual component of \\(\\rho(\\operatorname{gal}\\alpha_v(w))\\). Holomorphic representations pulled back from the Galois form have type \\(A_0\\) and exponent zero, with coefficient transport as their realization."
        ]
      }
    ],
    "idea": [
      "Choose compatible models in \\(\\overline{\\mathbf Q}\\). The [chart construction](#X128987N00003) identifies embeddings with Galois cosets. Separate real norm twists from the unitary constituents. The [block theorem](#X128585N00008) gives a common output for every such splitting.",
      "At finite places the [local construction](#X128777N00010) extends the compact \\(\\mathrm{SU}(2)\\) action algebraically. The diagonal torus evaluated at the half norm corrects the Weil action, and the upper unipotent gives exponentiated monodromy. The [archimedean comparison](#X128991N00009) supplies the remaining intertwiners. Comparing two solutions outside a finite set intertwines the Weil actions and, by differentiation, the monodromy operators. [Multiplicity one](#X128465N00013) then identifies the families.",
      "[Transfer](#X129015N00016) follows the local parameters through the homomorphism. At a good place successive applications evaluate the same Satake element as the composite. Factoring characteristic polynomials gives the branching laws. On the adic side evaluation on the stabilizers reduces attachment to entrywise reciprocity. [Semisimplification](#X129016N00006) supplies the version for pairings.",
      "The [Weil comparison](#X129228N00005) keeps the local Weil maps as right components when passing between field models. For type \\(A_0\\) the [adic construction](#X129261N00001) realizes the twists on an open subgroup. The connected kernel of the Weil projection acts trivially on the adic side. Equality of characteristic polynomials on a [dense set](#X129172N00001) and semisimplicity give uniqueness up to conjugacy."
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
    "title": "From geometric Galois representations to automorphy on \\(\\mathrm{GL}_r(\\mathbb A_F)\\)",
    "lead": "Over a number field \\(F\\), every geometric \\(\\ell\\)-adic representation of \\(G_F\\) determines an algebraic isobaric family on \\(\\mathrm{GL}_r(\\mathbb A_F)\\). A possibly different automorphic realization retains the monodromy of extensions after Frobenius semisimplification.",
    "setup": [
      "Let \\(F\\) be a number field with ring of adeles \\(\\mathbb A_F\\) and absolute Galois group \\(G_F=\\operatorname{Gal}(\\overline F/F)\\). Let \\(\\ell\\) be a prime, put \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\), and fix a field isomorphism \\(\\iota:E_\\ell\\xrightarrow{\\sim}\\mathbb C\\). Allow any integer \\(r\\ge0\\). We consider a geometric representation",
      "=\\(\\rho:G_F\\longrightarrow\\mathrm{GL}_r(E_\\ell).\\)",
      "Geometric means continuous, unramified outside a finite set of places and de Rham at every place above \\(\\ell\\). We allow extensions between irreducible constituents. Semisimplicity means that every invariant subspace has an invariant complement. Irreducibility requires positive rank and no nonzero proper invariant subspace. The cyclotomic character is \\(\\chi_\\ell\\), and the semilinear character \\(\\chi_\\ell^{-a}\\) has Hodge–Tate weight \\(a\\).",
      "At a finite place \\(v\\), let \\(q_v\\) be the residue cardinality and \\(I_v\\) the inertia subgroup of the Weil group \\(W_{F_v}\\). An arithmetic Frobenius lift \\(g\\) at a prime of \\(\\bar F\\) over \\(v\\) acts on residues by \\(x\\mapsto x^{q_v}\\). We use Weil elements \\(\\Phi\\) of degree \\(-1\\), corresponding to inverse Frobenius. We call \\(\\rho\\) pure of weight \\(w\\in\\mathbb Z\\) if at infinitely many \\(v\\), for every prime above \\(v\\) and every such lift \\(g\\), the eigenvalues of \\(\\rho(g^{-1})\\) all have absolute value \\(q_v^{w/2}\\) under \\(\\iota\\).",
      "Use any system of Artin maps, epsilon factors and local correspondences satisfying the local Langlands axioms. The Artin map sends a Weil element of degree \\(d\\) to an element of absolute value \\(q_v^d\\). The correspondence respects central characters, twists, duals, local factors of generic pairs, supercuspidals, segments and Langlands quotients.",
      "A parameter family for \\(\\mathrm{GL}_r(\\mathbb A_F)\\) has a complex Weil–Deligne parameter \\(\\psi_v=(D_v,N_v)\\) at each finite place and a Weil parameter \\(\\psi_\\tau\\) at each embedding \\(\\tau:F\\hookrightarrow\\mathbb C\\), with the conjugation law at infinity. Families are compared up to isomorphism at every place. A family is isobaric if it is a sum, place by place, of parameters of cuspidal representations of total rank \\(r\\) and is realized by an automorphic quotient of their normalized parabolic induction in nonincreasing order of central exponents. A central exponent \\(x\\) in rank \\(n\\) means the central character has absolute value \\(\\lvert\\cdot\\rvert^{nx}\\). Algebraicity means that every character \\((z/\\lvert z\\rvert)^l\\lvert z\\rvert^{2u}\\) of \\(\\mathbb C^\\times\\) occurring at infinity has \\(u+l/2\\in\\mathbb Z\\).",
      "A family matches \\(\\rho\\) if at almost every finite \\(v\\) it is unramified, meaning \\(D_v(I_v)=1\\) and \\(N_v=0\\), and for every \\(\\Phi\\) and \\(g\\) as above its eigenvalue multisets satisfy",
      "=\\(\\operatorname{Spec}D_v(\\Phi)=\\iota\\bigl(\\operatorname{Spec}\\rho(g^{-1})\\bigr).\\)",
      "Write \\(\\psi\\) for any matching isobaric family when one is given. A local restriction \\(R_v\\) of \\(\\rho\\) uses a choice of embedding \\(\\bar F\\hookrightarrow\\overline{F_v}\\) over \\(F\\). An attached Weil–Deligne pair \\(V=(D,N)\\) over \\(E_\\ell\\) is understood in the sense of Grothendieck away from \\(\\ell\\) and of Fontaine above \\(\\ell\\). Its smooth Weil action and nilpotent operator satisfy \\(D(x)N=q_v^{\\deg x}ND(x)\\). In \\((\\iota V)^{\\mathrm{F\\text{-}ss}}\\) one keeps monodromy and replaces \\(\\iota D(x)\\) by \\(\\iota D(x)u^{\\deg x}\\), up to simultaneous conjugation, with \\(u\\) unipotent commuting with \\(\\iota D(\\Phi)\\) for some degree \\(-1\\) element \\(\\Phi\\) so that Frobenius acts semisimply."
    ],
    "parts": [
      {
        "title": "The isobaric family of a geometric representation",
        "statement": [
          "For every \\(\\rho\\) there is a unique matching isobaric family \\(\\psi\\) up to isomorphism. It is algebraic and admits a cuspidal presentation with half-integral central exponents. If \\(\\rho\\) is irreducible, it is pure of some integral weight.",
          "If \\(\\rho\\) is pure of weight \\(w\\), the exponents can all be taken equal to \\(-w/2\\). In this case \\(\\psi\\) is the family of a cuspidal representation exactly when \\(\\rho\\) is irreducible, and the dual of \\(\\rho\\) is geometric and pure of weight \\(-w\\)."
        ]
      },
      {
        "title": "Weil traces, monodromy and purity",
        "statement": [
          "At every finite place \\(v\\) there exists a Weil–Deligne pair attached to a local restriction of \\(\\rho\\). For every such pair \\(V=(D,N)\\) one has",
          "=\\(\\iota(\\operatorname{tr}D(x))=\\operatorname{tr}D_v(x)\\quad(x\\in W_{F_v}),\\qquad\\operatorname{rank}N_v^j\\le\\operatorname{rank}N^j\\quad(j\\ge0).\\)",
          "Equality for every \\(j\\) is equivalent to \\((\\iota V)^{\\mathrm{F\\text{-}ss}}\\simeq\\psi_v\\). It holds if \\(\\psi_v\\) is the parameter of a generic irreducible representation of \\(\\mathrm{GL}_r(F_v)\\). It holds at all finite places if \\(\\psi\\) has a presentation with exponents in \\(\\{-w/2,-(w+1)/2\\}\\) for a single \\(w\\in\\mathbb Z\\). For semisimple \\(\\rho\\) one has the stronger \\(\\iota V\\simeq\\psi_v\\).",
          "If \\(\\rho\\) is pure of weight \\(w\\), Frobenius semisimplification gives \\(\\psi_v\\) at every \\(v\\). For each degree \\(-1\\) element \\(\\Phi\\), let \\(V_a\\) be the sum of generalized eigenspaces of \\(D(\\Phi)\\) with eigenvalues of absolute value \\(q_v^{a/2}\\) under every complex embedding. Then",
          "=\\(V=\\bigoplus_{a\\in\\mathbb Z}V_a,\\qquad N^j:V_{w+j}\\xrightarrow{\\sim}V_{w-j}\\quad(j\\ge0).\\)"
        ]
      },
      {
        "title": "Hodge–Tate weights and complex conjugation",
        "statement": [
          "At each \\(\\tau:F\\hookrightarrow\\mathbb C\\) there is a basis \\(b_i\\) for \\(\\psi_\\tau\\) in which \\(\\mathbb C^\\times\\) acts by the characters \\(z^{-p_i}\\bar z^{-q_i}\\) with \\(p_i,q_i\\in\\mathbb Z\\). In any such basis the Hodge–Tate multiset at \\(e:\\bar F\\hookrightarrow E_\\ell\\) is \\(\\{p_i\\}_i\\) if \\(\\iota e\\) extends \\(\\tau\\), and \\(\\{q_i\\}_i\\) if it extends \\(\\bar\\tau\\). For \\(\\rho\\) pure of weight \\(w\\), each \\(p_i+q_i=w\\).",
          "If \\(\\tau\\) is real, let \\(c\\) be any complex conjugation arising from an extension of \\(\\tau\\) to \\(\\bar F\\), and let \\(J=\\mathbf j\\) in the real Weil group. For each such choice and basis there is a single \\(X\\in\\mathrm{GL}_r(\\mathbb C)\\) satisfying",
          "=\\(\\iota(\\rho(c))Xb_i=\\mathrm i^{-p_i-q_i}X\\psi_\\tau(J)b_i\\qquad\\text{for all }i.\\)"
        ]
      },
      {
        "title": "Automorphic realizations and extensions",
        "statement": [
          "There is a unique family \\(\\phi_\\rho\\) up to isomorphism with finite parameters \\((\\iota V)^{\\mathrm{F\\text{-}ss}}\\) for every attached \\(V\\) and infinite parameters those of \\(\\psi\\). It matches \\(\\rho\\). For each of \\(\\phi_\\rho\\) and \\(\\psi\\) there is an automorphic representation with that family, unique up to equivalence among representations admitting parameters.",
          "An automorphic representation with family \\(\\eta\\) matches \\(\\rho\\) precisely when it is a constituent of induction from some cuspidal tuple whose parameter sum is \\(\\psi\\). Its finite Weil traces then agree with those of \\(\\psi\\).",
          "There exists a composition series for \\(\\rho\\) whose irreducible quotients are semisimple and pure of integral weights, each matching a cuspidal family with the finite and archimedean comparisons above. For any invariant filtration the graded pieces are geometric. Every attached \\(V\\) has a filtration stable under \\(D\\) and \\(N\\) whose graded pieces realize the corresponding local restrictions. If one takes matching isobaric families for the graded pieces of \\(\\rho\\), their parameters at each finite \\(v\\) sum to \\(\\psi_v\\)."
        ]
      },
      {
        "title": "Iwahori and maximal compact invariants",
        "statement": [
          "For each local restriction \\(R_v\\), semistability means unipotent inertia away from \\(\\ell\\) and semistability in every local realization above \\(\\ell\\). Write \\(C_v\\) for unramifiedness away from \\(\\ell\\) and crystallinity in every local realization above \\(\\ell\\). For any matching automorphic representation with local component \\(\\pi_v\\), semistability of \\(R_v\\) is equivalent both to \\(D_v(I_v)=1\\) and to nonzero Iwahori invariants of \\(\\pi_v\\).",
          "Put \\(K_v=\\mathrm{GL}_r(\\mathcal O_{F_v})\\). For the representation with family \\(\\phi_\\rho\\), nonzero \\(K_v\\)-invariants are equivalent to \\(C_v\\). For the isobaric realization \\(C_v\\) suffices. If \\(\\rho\\) is semisimple or pure, \\(C_v\\) is also necessary for that realization and is equivalent to \\(\\psi_v\\) being unramified.",
          "For any matching component \\(\\pi_v\\), any pair \\((D,N)\\) attached to \\(R_v\\) and any \\(\\Phi\\) of degree \\(-1\\), the component is spherical with Satake multiset \\(B\\) exactly when \\(\\pi_v^{K_v}\\ne0\\) and \\(B=\\iota(\\operatorname{Spec}D(\\Phi))\\)."
        ]
      },
      {
        "title": "Serre factors and field models in one weight",
        "statement": [
          "Suppose \\(\\rho\\) is pure of weight \\(w\\). There is a unique system of Serre factors for \\(\\rho\\). Its finite inverse Euler factors \\(P_v(s)\\) and epsilon factors \\(\\varepsilon_v(s)\\) come from the attached Weil–Deligne pairs. They agree with the automorphic factors of \\(\\psi\\) for every compatible choice of Frobenius lifts, additive characters and archimedean embeddings, with the global scalar of the additive character required to be \\(1\\) for the epsilon comparison. In particular, for every degree \\(-1\\) element \\(\\Phi\\),",
          "=\\(P_v(s)=\\det\\!\\left(1-q_v^{-s}D_v(\\Phi)\\,\\middle|\\,(\\ker N_v)^{I_v}\\right).\\)",
          "Away from \\(\\ell\\) the inverse Euler factor is the determinant of \\(1-q_v^{-s}\\iota(\\rho(g^{-1}))\\) on the transported inertia invariants.",
          "Write \\(H_\\tau\\) for the Hodge–Tate multiset over \\(\\tau\\). Then \\(H_{\\bar\\tau}=w-H_\\tau\\). At a real place the middle multiplicities \\(d^+,d^-\\) sum to the number of \\(a\\in H_\\tau\\) with \\(2a=w\\). Adding the number with \\(2a<w\\) to each gives the dimensions of the eigenspaces of complex conjugation for the signs \\(\\pm(-1)^{\\lfloor w/2\\rfloor}\\), respectively.",
          "These identifications hold on every number field model \\(k\\simeq F\\) with \\(k\\subset\\overline{\\mathbb Q}\\) and every compatible transport of algebraic closures and local fields. There is a cuspidal sum on that model representing \\(\\psi\\). Each member becomes unitary and tempered after twisting by \\(\\lvert\\det\\rvert^{w/2}\\). The members have irreducible Galois realizations satisfying the local comparisons, including the unramified and crystalline tests. Their characteristic polynomials multiply to that of \\(\\rho\\) at every Galois element. Their Hodge–Tate multisets add, with each weight \\(b\\) contributing the archimedean pair \\((w-2b,-w/2)\\). Every transported local pair admits Frobenius semisimplification and each such semisimplification gives the corresponding local parameter."
        ]
      },
      {
        "title": "The completed \\(L\\)-function and its conductor",
        "statement": [
          "For \\(\\rho\\) pure of weight \\(w\\) use its Serre factors. Set \\(m=0\\) for odd \\(w\\). If \\(w=2j\\), let \\(m\\) be the multiplicity of \\(\\chi_\\ell^{-j}\\) among the composition factors of \\(\\rho\\). Define",
          "=\\(L(z)=\\prod_{v\\ \\mathrm{finite}}P_v(z+w/2)^{-1}\\qquad(\\operatorname{Re}z>1).\\)",
          "Write \\(H_\\tau\\) for the Hodge–Tate multiset over \\(\\tau\\) and \\(d^\\pm\\) for the middle multiplicities of the Serre factors. Let \\(\\Gamma_\\infty(s)\\) and \\(\\varepsilon_\\infty\\) be the products of the following archimedean factors. At a real place the two factors are respectively",
          "=\\(\\begin{aligned}\\Gamma_v(s)&=\\Gamma_{\\mathbb R}(s-w/2)^{d^+}\\Gamma_{\\mathbb R}(s-w/2+1)^{d^-}\\prod_{\\substack{a\\in H_\\tau\\\\2a<w}}\\Gamma_{\\mathbb C}(s-a),\\\\ \\varepsilon_v&=\\mathrm i^{d^-}\\prod_{\\substack{a\\in H_\\tau\\\\2a<w}}\\mathrm i^{w-2a+1}.\\end{aligned}\\)",
          "At a complex place each \\(a\\in H_\\tau\\) contributes \\(\\Gamma_{\\mathbb C}(s-\\min(a,w-a))\\) and \\(\\mathrm i^{\\lvert w-2a\\rvert}\\), respectively.",
          "There are \\(C>0\\), a root number \\(\\eta\\) of modulus one and an entire function \\(\\Lambda\\) with all zeros on \\(\\operatorname{Re}z=1/2\\) such that",
          "=\\(\\begin{aligned}\\Lambda(z)&=C^{z/2}[z(z-1)]^m\\Gamma_\\infty(z+w/2)L(z)&&(\\operatorname{Re}z>1),\\\\ \\Lambda(z)&=\\eta\\,\\overline{\\Lambda(1-\\bar z)}&& (z\\in\\mathbb C).\\end{aligned}\\)",
          "Every such completion has the Artin conductor below, with local exponents \\(a_v\\) zero almost everywhere. For a local pair \\((D,N)\\) on \\(V\\), the exponent \\(a_v\\) is the Artin exponent of \\(D\\) plus \\(\\dim V^{I_v}-\\dim(\\ker N)^{I_v}\\). The root number is determined by the epsilon factors, almost all finite ones identically \\(1\\).",
          "=\\(C=\\lvert\\operatorname{disc}F\\rvert^r\\prod_{v\\ \\mathrm{finite}} q_v^{a_v},\\qquad \\eta C^{(w+1)/2-s}=\\varepsilon_\\infty\\prod_{v\\ \\mathrm{finite}}\\varepsilon_v(s).\\)"
        ]
      },
      {
        "title": "Growth, the Lindelöf bound and the Selberg class",
        "statement": [
          "For \\(\\rho\\) pure of weight \\(w\\), let \\(L(z)\\) be the Euler product shifted by \\(w/2\\) and \\(m\\) the Tate multiplicity used in its completion. Then every normalized completion with these pole factors has order at most one and \\(r[F:\\mathbb Q]\\) shifts of \\(\\Gamma_{\\mathbb R}\\) with nonnegative real parts. In positive rank it decays faster than every inverse power on closed vertical strips.",
          "The function \\((z-1)^mL(z)\\) extends to an entire function of order at most one with polynomial growth in closed vertical strips and no zeros for \\(\\operatorname{Re}z>1/2\\). For every \\(\\delta>0\\) one has, uniformly at large height,",
          "=\\(L(z)\\ll_\\delta\\lvert\\operatorname{Im}z\\rvert^\\delta\\qquad(\\operatorname{Re}z\\ge1/2).\\)",
          "The Euler product is a Selberg class Dirichlet series of degree \\(r[F:\\mathbb Q]\\) with pole multiplicity \\(m\\) and conductor \\(C\\). Each shift \\(\\mu\\) of \\(\\Gamma_{\\mathbb R}\\) contributes the Selberg pair \\((1/2,\\mu/2)\\). Every zero of \\((z-1)^mL(z)\\) lies on the critical line or at a gamma pole."
        ]
      },
      {
        "title": "Tate twists of smooth projective cohomology",
        "statement": [
          "Let \\(X/F\\) be smooth projective of relative dimension \\(d\\), let \\(i\\ge0\\) and let \\(H\\) be any Galois realization of \\(H^i_{\\mathrm{\\acute et}}(X_{\\bar F},\\mathbb Q_\\ell)\\) extended to \\(E_\\ell\\). For every \\(t\\in\\mathbb Z\\) the twist \\(\\chi_\\ell^{-t}H\\) exists. Every subquotient of every such twist is geometric and pure of weight \\(i+2t\\) for every comparison isomorphism \\(\\iota\\)."
        ]
      }
    ],
    "idea": [
      "The [number field comparison](#X128723N00014) transports reciprocity from a copy of \\(F\\) inside \\(\\overline{\\mathbb Q}\\). Filter \\(\\rho\\) by irreducible pieces. Characteristic polynomials multiply along the filtration, so uniqueness identifies the finite parameters of the isobaric family with the [sum of those of the pieces](#X129219N00005).",
      "[Exactness for Weil–Deligne realizations](#X129162N00004) gives a filtration at each finite place. Passing to its graded pieces preserves traces. Each nonzero minor on a diagonal block of a power of monodromy contributes to a block triangular minor, so its rank on the graded sum cannot exceed the original rank. The [local parameter comparison](#X129191N00013) shows that equality of all these ranks suffices to identify the Frobenius semisimplification. The resulting local parameters admit an [automorphic realization](#X129184N00002).",
      "In one weight the comparisons identify the Euler and epsilon factors with the automorphic factors. The [pure representation theorem](#X128723N00013) gives the completion with the Tate multiplicity. For cohomology the twist multiplies inverse Frobenius roots by \\(q_v^t\\), raising the weight by \\(2t\\). The same absolute value condition passes to every [subquotient](#X128833N00004)."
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
    "title": "Zeros of lifts for general linear groups and the joint Sato–Tate law",
    "lead": "For lifts from products of \\(\\mathrm{GL}_{n_i}(\\mathbb A_{E_i})\\) to \\(\\mathrm{GL}_m(\\mathbb A_F)\\) over number fields, real exponents determine the zero lines. Imaginary norm characters control poles and the distinction between logarithmic and natural Frobenius averages.",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\bar F\\) an algebraic closure and \\(G_F=\\operatorname{Gal}(\\bar F/F)\\). For a finite place \\(v\\), write \\(q_v\\) for the cardinality of its residue field. Arithmetic Frobenius acts on residues by \\(x\\mapsto x^{q_v}\\). We use geometric Frobenius, its inverse, of Weil degree \\(-1\\). Almost everywhere means outside a finite set of finite places. All multisets retain multiplicities.",
      "Use any Artin maps, epsilon factors and local correspondences satisfying the [local Langlands axioms](#X009186N00072). Write \\(\\nu_z=|\\cdot|^z\\) for the norm character, also used on general linear groups via the determinant. Thus \\(\\nu_z\\) takes the value \\(q_v^{-z}\\) at geometric Frobenius. In an isobaric sum a cuspidal summand of rank \\(d\\) has real exponent \\(x\\) if its central character has modulus \\(|\\cdot|^{dx}\\). Its contribution to the exponent list is \\(d\\) copies of \\(x\\). A unitary sum has unitary summands. A sum is normalized if each summand is fixed by every central element that acts by the same positive real scalar at all infinite places and by the identity at finite places.",
      "Take a finite tuple of number field extensions \\(E_i/F\\). For each \\(i\\) let \\(A_i\\) be an isobaric sum of complex cuspidal automorphic representations of general linear groups over \\(\\mathbb A_{E_i}\\), of total rank \\(n_i\\). Allow arbitrary real exponents and the empty sum. The associated family consists of the direct sums of the local Weil–Deligne parameters at finite places and of Weil representations at infinity. Isomorphism of families means isomorphism at each place. A Frobenius spectrum for a family gives the eigenvalues at every degree \\(-1\\) element almost everywhere, where the finite parameter is unramified.",
      "The source group \\(H\\), its complex dual and the unitary subgroup of the dual are",
      "=\\(H=\\prod_i\\operatorname{Res}_{E_i/F}\\mathrm{GL}_{n_i},\\qquad \\widehat H=\\prod_{i,t}\\mathrm{GL}_{n_i}(\\mathbb C),\\qquad \\widehat H_u=\\prod_{i,t}U(n_i),\\)",
      "where \\(t\\) runs through the \\(F\\)-embeddings \\(E_i\\hookrightarrow\\bar F\\). The action of \\(G_F\\) permutes the embedding indices. We consider the Galois form \\(\\widehat H\\rtimes G_F\\) of the \\(L\\)-group and, for a Weil datum, its Weil form \\(\\widehat H\\rtimes W_F\\) with action through the projection to \\(G_F\\). A representation \\(r\\) of either form will mean a continuous homomorphism into \\(\\mathrm{GL}_m(\\mathbb C)\\) holomorphic on \\(\\widehat H\\), with semisimplicity also required in the Weil case.",
      "A field model is a number field \\(k\\subset\\overline{\\mathbb Q}\\) with an isomorphism \\(\\sigma:k\\simeq F\\). A compatible identification \\(J:\\overline{\\mathbb Q}\\simeq\\bar F\\) extends \\(\\sigma\\). For a datum satisfying the [global Langlands axioms](#X009173N00020), write \\(L_k\\) for the inverse image of \\(\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\) under its Galois projection. Its local maps have source \\(W_{k_v}\\times\\mathrm{SU}(2)\\) at finite places and the archimedean Weil groups at infinity. The splitting used below means a topological group decomposition of the ambient group as a product of \\(\\mathbb R\\) and a compact metrizable group, with the first projection given by the additive log norm.",
      "For a prime \\(\\ell\\) call \\(R:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) geometric if it is continuous, unramified outside finitely many places and de Rham above \\(\\ell\\). For a coefficient isomorphism \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\), matching an isobaric family means equality almost everywhere of its Frobenius spectrum and the spectrum of \\(\\iota R\\) at geometric Frobenius, for every choice of prime and lift there."
    ],
    "parts": [
      {
        "title": "Weil groups and local parameters",
        "statement": [
          "Weil data and identifications \\(J:\\overline{\\mathbb Q}\\simeq\\bar F\\) exist. Given any such choices, the [global Weil group](#X128801N00001) \\(W_F\\) consists of pairs whose Weil and Galois actions agree under \\(J\\). Its projection to \\(G_F\\) is surjective. It carries a continuous additive log norm \\(\\lambda\\) and admits local maps compatible with the Galois projections and the Artin classes. At finite places and on the complex subgroup at infinity, respectively, these satisfy",
          "=\\(\\lambda(\\mu_v(w))=\\deg(w)\\log q_v,\\qquad \\lambda(\\mu_\\infty(z))=2\\log|z|.\\)",
          "The real Weil element \\(j\\) has log norm zero. Changing the choices gives a topological group isomorphism preserving the projection and, for every finite extension and embedding fixed by the projected element, the associated idèle class.",
          "At each finite place there is an embedding \\(\\bar F\\hookrightarrow\\overline{F_v}\\) over \\(F\\). For any such embedding the inputs admit a simultaneous local parameter \\((l_v,N_v)\\) into the Galois form, lifting the local Galois action. On the stabilizer of an embedding \\(t\\), the corresponding entry recovers the input Weil–Deligne parameter at the induced place of \\(E_i\\). At every embedding \\(\\bar F\\hookrightarrow\\mathbb C\\) there is a corresponding archimedean parameter. In the Weil form one uses the same dual coordinates with a compatible local Weil map in the second coordinate. For fixed local maps the parameters are determined up to conjugation by the dual group."
        ]
      },
      {
        "title": "Lifts and their real exponents",
        "statement": [
          "Every \\(r\\) as in the setup has an isobaric lift \\(Y\\) on \\(\\mathrm{GL}_m(\\mathbb A_F)\\), unique up to isomorphism. At every place its parameter is the composite with \\(r\\). At a finite place the same change of basis identifies the Weil actions and identifies \\(\\exp(zN_{Y,v})\\) with \\(r(\\exp(zN_v),1)\\) for every complex \\(z\\). In the Weil form it suffices to test the lifting condition at almost all finite places among isobaric families. Dual parameters correspond exactly to lifting by the contragredient. Pullback from the Galois form leaves the lift unchanged, and subsequent lifting by an algebraic representation of \\(\\mathrm{GL}_m\\) agrees with composition.",
          "Exponent lists exist for every isobaric family. Let \\(\\xi_i\\) be the input lists and \\(\\eta\\) the output list. Put \\(D_\\xi(z)_{i,t}=\\operatorname{diag}_b(e^{z\\xi_{ib}})\\). In the Galois form one has, for all \\(z\\in\\mathbb C\\),",
          "=\\(\\operatorname{tr}r(D_\\xi(z),1)=\\sum_b e^{z\\eta_b}.\\)",
          "In the Weil form, for every \\(w\\in W_F\\) the corresponding multiset identity is",
          "=\\(\\bigl\\{|\\alpha|:\\alpha\\in\\operatorname{Spec}r(D_\\xi(\\lambda(w)),w)\\bigr\\}=\\bigl\\{e^{\\lambda(w)\\eta_b}:1\\le b\\le m\\bigr\\}.\\)",
          "Suppose each \\(A_i\\) has only exponent \\(x_i\\). An irreducible \\(r\\) gives an output with a single exponent. For the Galois form write \\(c_x(z)=((e^{zx_i}I_{n_i})_{i,t},1)\\). Whenever \\(r(c_x(z))=e^{zy}I_m\\) for every \\(z\\), the output has exponent \\(y\\). For irreducible \\(r\\) such a real \\(y\\) exists for every real vector \\(x\\).",
          "Unitary inputs have exponent zero and give exponent zero in the Galois form. For the Weil form call \\(y\\) an exponent of \\(r\\) if \\((a,w)\\mapsto e^{-y\\lambda(w)}r(a,w)\\) on \\(\\widehat H_u\\rtimes W_F\\) is unitary in some fixed basis. With unitary inputs any such \\(y\\) is an output exponent, and one exists for irreducible \\(r\\)."
        ]
      },
      {
        "title": "Entire completion and zero lines",
        "statement": [
          "For a lift in either form write \\(Y=\\boxplus_j\\pi_j\\) with real exponents \\(y_j\\) and conductors \\(C_j\\). Form the multiset \\(P\\) by entering \\(z\\) once for each summand \\(\\nu_{-z}\\), equivalently a summand with Satake spectrum \\(\\{q_v^z\\}\\) almost everywhere. Such a summand has exponent \\(-\\operatorname{Re}z\\). For every compatible choice of local factors let \\(\\Lambda_Y\\) denote the Euler product including the archimedean factors, without a conductor power. In the region \\(\\operatorname{Re}s>1-y_j\\) for every \\(j\\), set",
          "=\\(\\Xi_Y(s)=\\Lambda_Y(s)\\prod_{z\\in P}(s-z)(s-1-z).\\)",
          "This function extends to an entire function of order at most one, bounded on closed vertical strips. For every dual family the corresponding pole list is \\(-P\\), and",
          "=\\(\\Xi_Y(s)=W C^{1/2-s}\\Xi_{Y^\\vee}(1-s),\\qquad C=\\prod_j C_j,\\qquad |W|=\\prod_j C_j^{-y_j}.\\)",
          "The \\(C_j\\) are positive, and \\(W\\) is independent of the auxiliary choices. Every zero of \\(\\Xi_Y\\) has real part \\(1/2-y_j\\) for some \\(j\\). These conclusions apply separately to each summand. The inverse local factors, global epsilon factors and entire functions multiply over the summands. Almost all local epsilon factors are one and almost all conductor exponents vanish."
        ]
      },
      {
        "title": "Unitary lifts and the conductor",
        "statement": [
          "For unitary inputs over a field model with all extensions in \\(\\overline{\\mathbb Q}\\), take any continuous homomorphism to \\(U(m)\\) from \\(\\widehat H_u\\rtimes G_F\\) or \\(\\widehat H_u\\rtimes W_F\\). In the Weil case it has a unique semisimple extension holomorphic on \\(\\widehat H\\). The class of complex Weil-form representations is closed under duality and twisting by continuous complex idèle class characters via the Artin map.",
          "The local correspondences on field models are compatible with transport by isomorphisms of completions carrying the chosen primes. There are simultaneous parameters with unitary dual coordinates on \\(W_{F_v}\\times\\mathrm{SU}(2)\\) and on the archimedean Weil groups. At finite places the dual coordinates are continuous on inertia times \\(\\mathrm{SU}(2)\\). At infinity the continuous complex subgroup parameters admit the required real Weil element at every real place. With the second coordinates fixed, the parameters are unique up to conjugation by the unitary dual group. Composition gives one list of finite, real and complex constituents independent of the choices. There is a unitary output \\(Y\\) of rank \\(m\\) realizing them, determined already by the finite parameters almost everywhere. Pullback from the Galois form gives the same output.",
          "Each inertia-invariant constituent with geometric Frobenius eigenvalue \\(\\alpha\\) of modulus one and \\(\\mathrm{SU}(2)\\) type \\(\\operatorname{Sym}^h\\) contributes \\(1-\\alpha q_v^{-s-h/2}\\) to the inverse Euler factor. The archimedean factor is a product of \\(\\Gamma_{\\mathbb R}(s+\\mu)\\) with \\(\\operatorname{Re}\\mu\\ge0\\), where \\(\\Gamma_{\\mathbb R}(s)=\\pi^{-s/2}\\Gamma(s/2)\\). The conductor and global epsilon factor satisfy",
          "=\\(C=|\\operatorname{disc}F|^m\\prod_{v\\text{ finite}}q_v^{a_v},\\qquad \\varepsilon_\\infty\\prod_{v\\text{ finite}}\\varepsilon_v(s)=W C^{1/2-s},\\qquad |W|=1.\\)",
          "Frobenius-semisimple Weil–Deligne realizations exist at each finite place. Every such realization gives the same Artin conductor exponent \\(a_v\\), inverse Euler factor and local epsilon factor. With \\(P\\) as in the completion above, the function \\(\\mathcal E(s)=C^{s/2}\\Xi_Y(s)\\) is entire with all zeros on the critical line and satisfies",
          "=\\(\\mathcal E(s)=W\\overline{\\mathcal E(1-\\bar s)}.\\)"
        ]
      },
      {
        "title": "Global parameters and the adic criterion",
        "statement": [
          "For every Weil datum there is a Langlands datum with the splitting in the setup and compatible continuous homomorphisms \\(L_k\\to W_k\\) for every model field \\(k\\). These maps intertwine the Galois projections and local maps. Models and compatible identifications of closures exist, including simultaneous models for the extensions \\(E_i/F\\). On transporting to such a model, a lift agrees with the construction that separates the input summands into unitary blocks and restores the real twist of each block of exponent \\(x\\) by \\(e^{x\\lambda(w)}\\).",
          "For any Langlands datum with this splitting, any model and any compatible \\(J\\), there exists a global parameter \\(\\phi:L_k\\to\\widehat H\\rtimes G_F\\), unique up to \\(\\widehat H\\)-conjugacy. Its projection is the given Galois action via \\(J\\). On each embedding stabilizer its corresponding entry is a parameter for that input, recovering its local parameters at all places. An isobaric family is the Galois-form lift exactly when \\(r\\circ\\phi\\) is its parameter. For each candidate output and each compatible map \\(L_k\\to W_k\\) there exists a refinement \\(\\Phi\\) of \\(\\phi\\) with that Weil coordinate giving the same equivalence for every Weil-form \\(r\\).",
          "On \\(L_k\\) the local norm prescriptions determine a unique continuous character \\(\\nu_z\\) for every \\(z\\in\\mathbb C\\), given by \\(g\\mapsto\\exp(z\\lambda(\\Phi(g)_{W_F}))\\) for each refinement. A general linear parameter \\(\\rho\\) for an isobaric family is irreducible exactly when that family is cuspidal. The multiplicity of \\(z\\) in its completion list \\(P\\) is the dimension of the simultaneous \\(\\nu_{-z}\\) eigenspace of \\(\\rho\\).",
          "Fix any prime \\(\\ell\\), any coefficient isomorphism \\(\\iota\\) and identifications \\(\\overline{E_i}\\simeq\\bar F\\) over \\(F\\). Suppose a homomorphic section \\(R\\) of the projection of the \\(\\overline{\\mathbb Q}_\\ell\\)-valued Galois form to \\(G_F\\) is attached to the inputs. This requires its entries on the corresponding embedding stabilizers to be semisimple geometric representations matching the \\(A_i\\). The Weil lift has a semisimple geometric match exactly when \\(r\\) is of type \\(A_0\\) in the [archimedean sense](#X128801N00011). For each archimedean Weil map \\(\\mu\\) there must be integers \\(p_b,q_b\\) such that",
          "=\\(\\operatorname{tr}r(1,\\mu(z))=\\sum_{b=1}^m z^{p_b}\\bar z^{q_b}\\qquad(z\\in\\mathbb C^\\times).\\)",
          "Pullbacks of Galois-form representations have this type and exponent zero. For a semisimple geometric \\(\\tau:G_F\\to\\mathrm{GL}_m(\\overline{\\mathbb Q}_\\ell)\\), matching the lift is equivalent to the following test. Almost everywhere, for every compatible local Weil map \\(\\mu\\) and every \\(w\\) of degree \\(-1\\), writing \\(g\\) for the projection of \\(\\mu(w)\\) to \\(G_F\\), one has",
          "=\\(\\det(T-\\iota\\tau(g))=\\det\\!\\left(T-r\\big(\\iota R(g)_{\\widehat H},\\mu(w)\\big)\\right).\\)"
        ]
      },
      {
        "title": "Poles, frequencies and the weighted prime sum",
        "statement": [
          "Let \\(k\\subset\\overline{\\mathbb Q}\\) be any model field. Write \\(G_k=\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\). Realize the input extensions over \\(k\\) in \\(\\overline{\\mathbb Q}\\) and suppose the inputs are unitary. Take any Langlands datum satisfying the global axioms and any [global parameter](#X077530N00018) \\(\\phi:L_k\\to\\widehat H_u\\rtimes G_k\\) with the given Galois projection and local parameters for these inputs. For a continuous \\(r:\\widehat H_u\\rtimes G_k\\to U(m)\\) put",
          "=\\(m(t)=\\dim\\{v:r(\\phi(g))v=\\nu_{-it}(g)v\\text{ for all }g\\in L_k\\}\\qquad(t\\in\\mathbb R).\\)",
          "Only finitely many \\(m(t)\\) are nonzero. The Euler product with archimedean factors admits meromorphic continuation from \\(\\operatorname{Re}s>1\\). Every such continuation satisfies",
          "=\\(\\operatorname{ord}_{it}\\Lambda_Y=\\operatorname{ord}_{1+it}\\Lambda_Y=-m(t).\\)",
          "There are no other poles. Every zero has real part \\(1/2\\), and there are infinitely many zeros if \\(m>0\\). The multiplicity \\(m(0)\\) is the fixed dimension. The pole list is empty when \\(m=0\\) or when \\(m>1\\) and \\(r\\circ\\phi\\) is irreducible.",
          "For any simultaneous local parameters \\(l_v\\) and any degree \\(-1\\) elements \\(w_v\\) let \\(a_v=\\operatorname{tr}r(l_v(w_v,1))\\). Then",
          "=\\(\\sum_{q_v\\le X}a_v\\log q_v=\\sum_{t:m(t)>0}m(t)\\frac{X^{1+it}}{1+it}+O(\\sqrt X\\log^2 X),\\)",
          "and \\(\\frac1{\\log X}\\sum_{q_v\\le X}a_v\\log(q_v)/q_v\\) tends to \\(m(0)\\).",
          "For the same inputs shifted by real exponents \\(x_i\\), take a complex Galois-form representation \\(r\\) and regard \\(\\phi\\) as taking values in that form. For \\(y\\in\\mathbb R\\) put",
          "=\\(V_y=\\bigcap_{z\\in\\mathbb C}\\ker\\bigl(r(c_x(z))-e^{zy}I_m\\bigr).\\)",
          "The summands of exponent \\(y\\) in the complex lift have total rank \\(\\dim V_y\\). For every real \\(t\\) the multiplicity of \\(\\nu_{y-it}\\) is the dimension of the simultaneous \\(\\nu_{-it}\\) eigenspace of \\(r\\circ\\phi\\) inside \\(V_y\\)."
        ]
      },
      {
        "title": "Unitary parameters and the joint distribution",
        "statement": [
          "For any Langlands datum satisfying the global axioms and any model \\(k\\simeq F\\), unitary isobaric families over \\(F\\) of rank \\(n\\) up to isomorphism correspond bijectively to continuous homomorphisms \\(\\rho:L_k\\to U(n)\\) up to conjugacy. Parameters correspond at every place, and for a unitary family agreement of unramified data almost everywhere suffices. Cuspidality is equivalent to irreducibility.",
          "For a finite tuple \\((\\rho_j)\\) let \\(\\rho=(\\rho_j)\\) and \\(\\Gamma=\\overline{\\rho(L_k)}\\subseteq\\prod_jU(n_j)\\). This compact group projects onto each individual closed image. At every finite place local Frobenius elements of degree \\(-1\\) exist. For any choices of these elements, write \\(g_v\\) for their images under \\(\\rho\\). Each coordinate has its prescribed Frobenius spectrum almost everywhere and at every place where all the corresponding summands have Satake data, with the multiset union of those data as spectrum.",
          "For every continuous class function \\(f:\\Gamma\\to\\mathbb C\\) and Haar probability measure \\(\\mu\\),",
          "=\\(\\lim_{X\\to\\infty}\\frac1{\\log X}\\sum_{q_v\\le X}f(g_v)\\frac{\\log q_v}{q_v}=\\int_\\Gamma f\\,d\\mu.\\)",
          "Every continuous finite-dimensional unitary representation \\(u\\) of \\(\\Gamma\\) gives a unitary family with parameter \\(u\\circ\\rho\\). Its character values \\(\\operatorname{tr}u(g_v)\\) satisfy the weighted prime sum above with frequencies given by the norm characters in \\(u\\circ\\rho\\). The multiplicity at zero is the dimension of its fixed space. For positive rank its completed function satisfies the unitary functional equation and zero statement with this frequency list.",
          "Call \\(\\rho\\) untwisted if no continuous one-dimensional character of \\(\\Gamma\\) pulls back along \\(\\rho\\) to \\(\\nu_{-it}\\) for \\(t\\ne0\\). The natural law",
          "=\\(\\lim_{X\\to\\infty}\\frac{\\sum_{q_v\\le X}f(g_v)}{\\#\\{v:q_v\\le X\\}}=\\int_\\Gamma f\\,d\\mu\\)",
          "holds for every such \\(f\\) exactly when \\(\\rho\\) is untwisted. The same condition is equivalent to the natural law together with",
          "=\\(\\sum_{q_v\\le X}\\operatorname{tr}u(g_v)\\log q_v=X\\dim V_u^\\Gamma+O(\\sqrt X\\log^2 X)\\)",
          "for every continuous finite-dimensional complex representation \\(u\\) of \\(\\Gamma\\) on \\(V_u\\). These assertions include single parameters.",
          "Normalization implies unitarity. A tuple of normalized families is jointly untwisted. Every isobaric family admits a Frobenius spectrum. For a unitary cusp form, every twist by \\(|\\det|^{it}\\) is cuspidal and multiplies that spectrum by \\(q_v^{-it}\\) almost everywhere. There is a unique real \\(t\\) giving a normalized twist. It is zero if some fixed positive power of the Satake determinant is one almost everywhere or if all Satake values are algebraic almost everywhere."
        ]
      },
      {
        "title": "Cuspidal coordinates and invariant forms",
        "statement": [
          "Consider a finite untwisted tuple, including the case of one parameter. For a cuspidal coordinate \\(i\\) of rank \\(d\\), write \\(H_i\\) for its closed image, \\(b_v\\) for the spectrum of \\(g_{v,i}\\) and \\(u_v=\\sum_{\\alpha\\in b_v}\\alpha\\). Let \\(Z_0\\) denote the condition that the places with \\(u_v=0\\) have natural density zero, using equal weights as above.",
          "The defining action of \\(H_i\\) is irreducible. Its quotient by its center is finite exactly when \\(|u_v|\\) has finite range. The inclusion \\(\\mathrm{SU}(d)\\subseteq H_i\\) holds exactly when \\(Z_0\\) holds and, at infinitely many \\(v\\), the following condition holds. Write \\(b_v=(\\alpha_1,\\ldots,\\alpha_d)\\) with multiplicity. The ratios \\(\\alpha_j/\\alpha_k\\) indexed by ordered pairs \\((j,k)\\) with \\(j\\ne k\\) must be pairwise distinct. Under \\(Z_0\\), one element of \\(H_i\\) with such a spectrum already suffices for the inclusion.",
          "If \\(Z_0\\) fails and \\(|u_v|\\) has infinite range, prime rank implies the monomial case. In some orthonormal basis \\(H_i\\) permutes the coordinate lines and contains the determinant-one diagonal torus. For \\(d=3\\) under \\(Z_0\\), either \\(H_i\\) contains \\(\\mathrm{SU}(3)\\) or it preserves a symmetric unitary matrix up to scalar and contains all its determinant-one unitary isometries.",
          "For integral \\(k_j\\) put \\(\\delta(g)=\\prod_j\\det(g_j)^{k_j}\\). If \\(u_v=\\bar u_v\\delta(g_v)\\) almost everywhere, there exist a unitary matrix \\(B\\) and a sign \\(\\epsilon\\in\\{1,-1\\}\\) with",
          "=\\(B^{\\mathsf T}=\\epsilon B,\\qquad g_i^{\\mathsf T}Bg_i=\\delta(g)B\\quad(g\\in\\Gamma),\\qquad \\operatorname{mean}_v\\frac{\\sum_{\\alpha\\in b_v}\\alpha^2}{\\delta(g_v)}=\\epsilon.\\)",
          "Here and below the mean is natural. If also \\(d\\ge3\\), the range of \\(|u_v|\\) is infinite and \\(\\operatorname{mean}_v|u_v|^4=3\\), then \\(H_i\\) contains all unitary isometries of \\(B\\) for \\(\\epsilon=-1\\) and all determinant-one unitary isometries for \\(\\epsilon=1\\).",
          "The same containment holds for any symmetric or alternating unitary matrix \\(B\\) preserved by \\(H_i\\) up to scalars under the following two conditions. First, \\(Z_0\\) holds. Second, some \\(s\\in H_i\\) with \\(s^{\\mathsf T}Bs=cB\\) has simple spectrum in which",
          "=\\(\\alpha\\ne\\beta,\\quad \\alpha\\delta'=\\gamma\\beta\\quad\\Longrightarrow\\quad (\\alpha,\\beta)=(\\gamma,\\delta')\\ \\text{or}\\ \\alpha\\delta'=c.\\)"
        ]
      },
      {
        "title": "Rank two and the triangle law",
        "statement": [
          "For an untwisted cuspidal parameter of rank two let \\(H_i,u_v,Z_0\\) have the preceding meanings. Under \\(Z_0\\) the image contains \\(\\mathrm{SU}(2)\\). Suppose the infinitesimal weights \\(u+l/2\\) at some embedding are distinct, with \\(u\\) the archimedean exponent and \\(l\\) the angular index. A self-twist by a nontrivial unitary Hecke character then gives the monomial case, and its absence gives \\(\\mathrm{SU}(2)\\) containment. If the infinitesimal character is scalar at every embedding, the projective image is finite.",
          "The finite possibilities for \\(H_i/Z(H_i)\\) are the dihedral groups of order \\(2r\\) with \\(r\\ge2\\), and \\(A_4,S_4,A_5\\). Associate to these groups the pairs \\((p,r)=(2,r),(3,3),(3,4),(3,5)\\) respectively. If \\(|u_v|\\) has infinite range and \\(Z_0\\) fails, use \\((2,0)\\). In each of these cases every continuous \\(h:\\mathbb R\\to\\mathbb C\\) satisfies",
          "=\\(\\operatorname{mean}_v h(|u_v|)=\\tfrac12\\big(M_2(h)+M_p(h)+M_r(h)-h(2)\\big),\\)",
          "where \\(M_e(h)\\) is the average of \\(h(|1+\\zeta|)\\) on the \\(e\\)th roots of unity for \\(e>0\\) and on the unit circle with Haar probability for \\(e=0\\).",
          "For a jointly untwisted finite tuple of rank-two cuspidal parameters, assume each has nonscalar infinitesimal character and no nontrivial self-twist. If no two coordinates are related by a character twist, the joint image closure contains the product of the \\(\\mathrm{SU}(2)\\) factors."
        ]
      },
      {
        "title": "The cyclotomic fiber and algebraic families",
        "statement": [
          "Fix a prime \\(\\ell\\), a geometric \\(R:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) and any coefficient embedding \\(\\iota:\\overline{\\mathbb Q}_\\ell\\hookrightarrow\\mathbb C\\). For the cyclotomic character \\(\\chi_\\ell\\), form the [cyclotomic fiber](#X003914N00010)",
          "=\\(G^1=\\{g\\in\\mathrm{GL}_n(\\mathbb C):(g,1)\\in\\overline{\\{(\\iota R(s),\\iota\\chi_\\ell(s)):s\\in G_F\\}}^{\\,\\mathrm{Zar}}\\}.\\)",
          "Maximal compact subgroups \\(K\\) of \\(G^1\\) exist and are conjugate inside \\(G^1\\). In each such \\(K\\) there is a naturally Haar-equidistributed system of conjugacy classes. For every unramified \\(v\\nmid\\ell\\) and every geometric Frobenius lift, its class is obtained from the corresponding complex matrix by replacing its action on each generalized \\(\\alpha\\)-eigenspace by the scalar \\(\\alpha/|\\alpha|\\) and conjugating into \\(K\\) by an element of \\(G^1\\). This determines one \\(K\\)-class independently of the choices.",
          "Call an isobaric family algebraic if \\(u+l/2\\in\\mathbb Z\\) for each archimedean exponent \\(u\\) and angular index \\(l\\). Taking the phases of its Satake eigenvalues almost everywhere gives a unique unitary family up to isomorphism. This unitary family is normalized and has the same rank. Its parameter image closure satisfies the natural law.",
          "Coefficient isomorphisms \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\) exist. For every such \\(\\iota\\), every algebraic isobaric family has a geometric match and every geometric representation has a matching algebraic family. For a matching pair, the image closure of the unitary parameter just described and any \\(K\\) have the same set of characteristic polynomials, and Haar probability on each induces the same distribution of their coefficients."
        ]
      },
      {
        "title": "Cohomology and point counts",
        "statement": [
          "Let \\(X/F\\) be smooth projective of pure dimension \\(d\\). There are integers \\(b_i\\ge0\\) and polynomials \\(P_{i,v}\\in\\mathbb Z[T]\\) common to all coefficient primes. For every \\(\\ell\\) and every \\(i\\ge0\\) a realization of degree-\\(i\\) étale cohomology exists. Every such realization is continuous of rank \\(b_i\\), has weight \\(i\\) and satisfies the preceding natural law in its maximal compact group for every coefficient embedding. One has \\(b_i=0\\) for \\(i>2d\\).",
          "There is good reduction almost everywhere. At each good place \\(v\\), the polynomial \\(P_{i,v}\\) is monic of degree \\(b_i\\) and is the unramified geometric Frobenius characteristic polynomial for every realization with \\(v\\nmid\\ell\\). Its complex roots have modulus \\(q_v^{i/2}\\), and those in degree \\(2d-i\\) are obtained by \\(\\alpha\\mapsto q_v^d/\\alpha\\) for \\(0\\le i\\le2d\\).",
          "For every smooth projective model at a good place and every residue extension of degree \\(a\\ge1\\), the special fiber satisfies",
          "=\\(\\#X_v(\\mathbb F_{q_v^a})=\\sum_{i=0}^{2d}(-1)^i\\sum_{P_{i,v}(\\alpha)=0}\\alpha^a.\\)",
          "An integral projective model exists. For every such model this identity holds at almost every place for all residue extensions there. Equivalently, for every \\(\\ell\\) away from the residue characteristic the right hand side is the alternating sum of traces of the \\(a\\)th power of geometric Frobenius on the cohomology realizations.",
          "In each degree a single normalized unitary family of rank \\(b_i\\) realizes the phases of the roots almost everywhere. For every choice of its parameter, every prime and coefficient isomorphism, the closed parameter image gives the same characteristic polynomial law as the maximal compact group for every corresponding cohomology realization."
        ]
      },
      {
        "title": "Component fields, comparison and rigidity",
        "statement": [
          "Take any Langlands datum satisfying the global axioms and a unitary parameter \\(\\rho:L_k\\to U(n)\\) over a model of \\(F\\). Choose an identification of closures compatible with the model. For \\(\\Gamma=\\overline{\\rho(L_k)}\\) there exists a finite Galois extension \\(L/F\\) inside \\(\\bar F\\) and a surjection",
          "=\\(q:\\Gamma\\longrightarrow\\operatorname{Gal}(L/F),\\qquad \\ker q=\\Gamma^\\circ.\\)",
          "On the image of \\(L_k\\) this is restriction to \\(L\\) of the projected Galois action transported to \\(\\bar F\\). This requirement determines the component field. The identity component is generated topologically by the images of the conjugates of the archimedean \\(\\mathbb C^\\times\\). Changing the field model with the Langlands datum fixed leaves the component field unchanged for a common family. The model embeddings are related by the projected action of an element of the ambient Langlands group. For every such element, conjugation on the source transports corresponding parameters up to isomorphism. Even for an arbitrary tuple of common families the two closed joint images are conjugate in the product of the unitary groups.",
          "Suppose \\(\\rho\\) realizes the unitary part of a family matching a geometric \\(R\\) via a coefficient isomorphism \\(\\iota\\). For every maximal compact \\(K\\) of the cyclotomic fiber there is a surjection \\(p:K\\to\\operatorname{Gal}(L/F)\\) with kernel \\(K^\\circ\\). For \\(x\\in K\\) the equality \\(p(x)=s\\) holds precisely when",
          "=\\(\\bigl(x,1\\bigr)\\in\\overline{\\{(\\iota R(g),\\iota\\chi_\\ell(g)):g\\in G_F,\\ g|_L=s\\}}^{\\,\\mathrm{Zar}}.\\)",
          "There is a bijection from conjugacy classes of \\(K\\) to those of \\(\\Gamma\\) matching all Frobenius choices almost everywhere. Pullback preserves and reflects continuity of class functions and the property of being the character of a continuous finite-dimensional unitary representation, and preserves Haar integrals of continuous class functions. Over each cyclic subgroup of \\(\\operatorname{Gal}(L/F)\\), conjugation by one matrix in \\(\\mathrm{GL}_n(\\mathbb C)\\) carries the full inverse image on one side onto that on the other, respecting both projections and inducing this class correspondence. These conjugations agree on the identity component.",
          "For [two Langlands data](#X128791N00005) and any compatible field models and identifications of closures, the images attached to the same unitary family or finite tuple admit a common component field and the same comparison of conjugacy classes, Haar integrals and Frobenius classes. The cyclic conjugations now lie in the unitary group or the product of the unitary groups, and untwistedness is equivalent on both sides.",
          "For a closed image \\(\\Gamma\\) let \\(D=\\overline{[\\Gamma^\\circ,\\Gamma^\\circ]}\\). Its central isogeny kernel is",
          "=\\(Z(\\Gamma^\\circ)\\cap D\\cap\\bigcap_M\\overline{[D,M]},\\)",
          "where \\(M\\) runs through the maximal proper closed normal subgroups of \\(D\\). For an individual image, rigidity means that this kernel is trivial or that the defining representation is irreducible and either primitive or of rank \\(n<2p^3\\) for every prime \\(p\\) with \\(p^2\\mid n\\). Primitive excludes a nontrivial direct sum decomposition permuted by the group. Each of the following suffices for rigidity of an individual image. All its cuspidal summands have squarefree rank, or its family is cuspidal and satisfies the rank bound, or its identity component is abelian.",
          "For a rigid individual image the comparison with \\(K\\) can be realized by one conjugation on the whole group. For the comparison of two Langlands data one conjugation likewise suffices if the first individual image is rigid, or in the tuple case if the first joint image has trivial central isogeny kernel."
        ]
      }
    ],
    "idea": [
      "The [exponent calculation](#X129066N00003) keeps track of real twists when passing from the inputs to a lift. In the [unitary case](#X128929N00004), a constituent \\(\\nu_{-it}\\) contributes a pair of poles at \\(it,1+it\\) and a term of frequency \\(t\\) to the prime sum. Partial summation gives the [logarithmic average](#X072956N00010). Each nonzero frequency contributes a bounded oscillatory integral before division by \\(\\log X\\).",
      "The frequency zero contributes the dimension of the invariant space, the Haar integral of the character. Testing representations of the [joint image](#X128613N00009) then gives the logarithmic law by character approximation. A nontrivial imaginary norm power obstructs natural equidistribution because its prime average retains a term proportional to \\(X^{it}\\).",
      "The [component field](#X128697N00013) measures the part of the image remaining after quotienting by the connected subgroup generated at infinity. One [adjoins a faithful representation of its finite Galois group](#X128700N00010) to retain this information when comparing compact images. The [comparison over cyclic subgroups](#X128701N00011) gives a class correspondence. Rigidity permits a single conjugation on the whole group."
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
    "title": "From algebraic isobaric families on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) to Galois representations",
    "lead": "For every number field \\(F\\), algebraic isobaric families on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) correspond to semisimple geometric \\(\\ell\\)-adic representations of \\(G_F\\). For a fixed family the complex Weil–Deligne representations, including monodromy, are independent of \\(\\ell\\).",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\mathbb A_F\\) its adeles and \\(G_F=\\operatorname{Gal}(\\bar F/F)\\). We allow every rank \\(r\\ge0\\), every prime \\(\\ell\\) and every field isomorphism \\(\\iota:E_\\ell\\xrightarrow{\\sim}\\mathbb C\\) with \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\). For the formulation over \\(F\\) take any Artin maps, epsilon factors and local correspondences satisfying the local Langlands axioms, including compatibility with central characters, twists, duality, factors of generic pairs, supercuspidals, segments and Langlands quotients.",
      "At a finite place \\(v\\), write \\(q_v\\) for the residue cardinality and \\(I_v\\) for inertia in the Weil group \\(W_{F_v}\\). A Weil element \\(x\\) has Artin image of absolute value \\(q_v^{\\deg x}\\). Write \\(\\Phi\\) for an element of degree \\(-1\\). A Weil–Deligne pair \\((D,N)\\) consists of a smooth Weil action and a nilpotent endomorphism with",
      "=\\(D(x)N=q_v^{\\deg x}ND(x)\\qquad(x\\in W_{F_v}).\\)",
      "For \\(\\mathrm{GL}_r(\\mathbb A_F)\\) a family \\(\\psi\\) consists of complex parameters \\(\\psi_v=(D_v,N_v)\\) at the finite places and archimedean Weil parameters \\(\\psi_\\tau\\) for embeddings \\(\\tau:F\\hookrightarrow\\mathbb C\\), with the conjugation law at infinity. Compare families up to isomorphism at every place. A family is isobaric if it is a sum of parameters of cuspidal representations of total rank \\(r\\), realized by an automorphic quotient of their normalized parabolic induction in nonincreasing order of central exponents. A central exponent \\(x\\) in rank \\(n\\) means the central character has absolute value \\(\\lvert\\cdot\\rvert^{nx}\\).",
      "An archimedean pair \\((l,u)\\) denotes the character \\((z/\\lvert z\\rvert)^l\\lvert z\\rvert^{2u}\\) on \\(\\mathbb C^\\times\\). At each embedding take all such pairs in the restriction of the parameter. The infinitesimal exponents are \\(u+l/2\\). A family is algebraic if these exponents are integers at every embedding.",
      "Consider \\(\\rho:G_F\\to\\mathrm{GL}_r(E_\\ell)\\) up to conjugation. It is geometric if continuous, unramified outside finitely many places and de Rham at all places above \\(\\ell\\). It is semisimple if every invariant subspace has an invariant complement, and irreducible if \\(r>0\\) and there is no nonzero proper invariant subspace. The cyclotomic character \\(\\chi_\\ell\\) gives the convention that \\(\\chi_\\ell^{-a}\\) has Hodge–Tate weight \\(a\\).",
      "The family \\(\\psi\\) matches \\(\\rho\\) if, outside a finite set of \\(v\\), \\(D_v(I_v)=1\\), \\(N_v=0\\) and",
      "=\\(\\operatorname{Spec}D_v(\\Phi)=\\iota\\bigl(\\operatorname{Spec}\\rho(g^{-1})\\bigr).\\)",
      "The spectra are multisets. The equality is required for every \\(\\Phi\\) of degree \\(-1\\) and every arithmetic Frobenius lift \\(g\\) acting by \\(x\\mapsto x^{q_v}\\) on residues at any prime above \\(v\\). A geometric match below means such a pair with \\(\\rho\\) geometric and \\(\\psi\\) isobaric. Semisimplicity will be specified when needed.",
      "There is also a formulation over a number field \\(k\\subset\\overline{\\mathbb Q}\\). Write \\(A\\) for a finite multiset of cuspidal forms \\(\\pi\\) on \\(\\mathrm{GL}_{n_\\pi}(\\mathbb A_k)\\) with \\(n_\\pi>0\\). This is an isobaric sum of rank \\(n=\\sum_{\\pi\\in A}n_\\pi\\). Unless a positive rank is required the empty sum is allowed. At a place where all members are spherical let \\(\\operatorname{Sat}_v(A)\\) be the multiset union of their Hecke parameters. Matching a sum means equality of this multiset with the transported inverse Frobenius roots almost everywhere. A sum represents a family over \\(F\\) along \\(k\\simeq F\\) if the transported parameters agree at every place.",
      "A sum is \\(L\\)-algebraic if all infinitesimal exponents of each member at every embedding are integral. It is \\(C\\)-algebraic if they lie in \\(\\mathbb Z+(n-1)/2\\). We use the same definitions for a single form in its own rank. Write \\(\\pi[t]=\\pi\\otimes\\lvert\\det\\rvert^t\\) and twist sums member by member. The Hecke field is generated over \\(\\mathbb Q\\) by the elementary symmetric functions of the Satake multisets at all spherical places. Write \\(\\gamma\\) for any element of \\(\\operatorname{Aut}(\\mathbb C)\\)."
    ],
    "parts": [
      {
        "title": "Reciprocity and uniqueness",
        "statement": [
          "For each prime \\(\\ell\\) there exists a field isomorphism \\(E_\\ell\\simeq\\mathbb C\\). For each choice of \\(\\iota\\), every algebraic isobaric family on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) has a geometric semisimple match. Conversely every geometric semisimple \\(\\rho\\) has an isobaric match, and every such match is algebraic. In these pairs \\(\\rho\\) is irreducible exactly when \\(\\psi\\) is the family of a cuspidal representation.",
          "For any \\(\\rho\\) matching an isobaric family \\(\\psi\\), a second isobaric family matches it precisely when isomorphic to \\(\\psi\\). For two continuous semisimple representations \\(\\rho,\\rho'\\) with \\(\\rho\\) matching \\(\\psi\\), the second matches \\(\\psi\\) precisely when a single matrix conjugates \\(\\rho\\) to \\(\\rho'\\) on all of \\(G_F\\).",
          "Over \\(k\\) every \\(L\\)-algebraic sum \\(A\\) has a geometric semisimple match of its rank. Conversely every geometric semisimple representation of \\(G_k\\) has an \\(L\\)-algebraic sum matching it. In such a match irreducibility is equivalent to \\(A\\) being a singleton. Any match determines the multiset \\(A\\) and its rank uniquely, and the same uniqueness up to conjugacy holds for continuous semisimple matches."
        ]
      },
      {
        "title": "Transport of fields and comparison of constituents",
        "statement": [
          "Over \\(k\\) the chosen finite components and real and complex parameters realize those of the respective cuspidal forms. The chosen local correspondence satisfies the local classification and is natural under compatible transports of places and completions.",
          "Every isomorphism \\(k\\simeq F\\) admits transports of the absolute Galois groups induced by extensions to algebraic closures, and there exist \\(k\\)-identifications \\(\\overline{\\mathbb Q}\\simeq\\bar k\\). For every such choice and every sum \\(A\\) representing \\(\\psi\\), the two descriptions agree on geometricity, algebraicity and matching. In a geometric semisimple match, the Weil–Deligne pairs after \\(\\iota\\) agree with the transported finite parameters in every compatible local field model.",
          "In detail, for every geometric semisimple match over \\(k\\) and every identification of closures, write \\(R\\) for the representation on \\(\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\). There are integers \\(w_\\pi\\) for which \\(\\pi[w_\\pi/2]\\) is unitary and tempered for every member of \\(A\\). At every embedding \\(e:\\overline{\\mathbb Q}\\hookrightarrow E_\\ell\\) the Hodge–Tate multiset is unique and decomposes as",
          "=\\(\\mathrm{HT}_e(R)=\\bigsqcup_{\\pi\\in A}H_{\\pi,e},\\qquad \\operatorname{par}_{\\iota e|_k}(\\pi)=\\{(w_\\pi-2b,-w_\\pi/2):b\\in H_{\\pi,e}\\}.\\)",
          "Here \\(\\operatorname{par}\\) denotes the multiset of archimedean pairs. At each real place \\(u\\), for every corresponding complex conjugation \\(c\\) and the real Weil generator \\(J=\\mathbf j\\),",
          "=\\(\\iota(\\operatorname{tr} R(c))=\\sum_{\\pi\\in A}\\mathrm i^{w_\\pi}\\operatorname{tr}\\bigl(\\operatorname{par}_{\\mathbb R,u}(\\pi)(J)\\bigr).\\)",
          "Each member admits an irreducible realization with these local comparisons and the unramified and crystalline fixed-vector tests. Their characteristic polynomials multiply to that of \\(R\\) at every Galois element, counting repetitions in \\(A\\)."
        ]
      },
      {
        "title": "Local restrictions and Weil–Deligne realizations",
        "statement": [
          "For any continuous \\(\\rho\\) and finite place \\(v\\) the restrictions \\(R_v\\) to \\(G_{F_v}\\) obtained from embeddings \\(\\bar F\\hookrightarrow\\overline{F_v}\\) over \\(F\\) exist, are continuous and are conjugate. Every \\(v\\) admits degree \\(-1\\) elements. Away from \\(\\ell\\), each restriction admits a Weil–Deligne pair \\((D,N)\\) over \\(E_\\ell\\) attached in the following sense. For some \\(\\Phi\\) of degree \\(-1\\) and continuous nonzero additive character \\(t:I_v\\to E_\\ell\\),",
          "=\\(R_v(\\Phi^a h)=D(\\Phi^a h)\\exp(t(h)N)\\qquad(a\\in\\mathbb Z,\\ h\\in I_v).\\)",
          "Above \\(\\ell\\) one can identify \\(\\overline{F_v}\\) with \\(E_\\ell\\) continuously on \\(F_v\\). In every such realization, the local representation is de Rham if and only if it admits an attached Fontaine pair. Attachment of any given pair is independent of the realization. Thus global de Rhamness is equivalent to existence of attached pairs at every finite place.",
          "Any two attached pairs at the same place are isomorphic over \\(E_\\ell\\). Existence and the pairs themselves are compatible with transport to any model \\(k\\simeq F\\), with a simultaneous change of basis for monodromy and all corresponding Weil elements.",
          "For a restriction \\(R_v\\), semistability means unipotent inertia away from \\(\\ell\\) and semistability in every local realization above \\(\\ell\\). Write \\(C_v\\) for unramifiedness away from \\(\\ell\\) and crystallinity in every local realization above \\(\\ell\\). For any attached pair one has",
          "=\\(R_v\\text{ semistable}\\iff D(I_v)=1,\\qquad C_v\\iff R_v\\text{ semistable and }N=0.\\)"
        ]
      },
      {
        "title": "Finite parameters and independence of the prime",
        "statement": [
          "For every geometric match, \\(\\psi\\) admits a presentation with half-integral central exponents. At every finite place the attached pairs exist and each \\(V=(D,N)\\) satisfies",
          "=\\(\\iota(\\operatorname{tr}D(x))=\\operatorname{tr}D_v(x)\\qquad(x\\in W_{F_v}).\\)",
          "If \\(\\rho\\) is semisimple, the pairs are Frobenius semisimple and \\(\\iota V\\simeq\\psi_v\\). In particular, for any two geometric semisimple matches of the same family or the same sum, at arbitrary coefficient primes and with arbitrary comparison isomorphisms, all attached pairs become isomorphic over \\(\\mathbb C\\) at every finite place, including their monodromy.",
          "Suppose \\(\\rho\\) in a geometric match is pure of weight \\(w\\in\\mathbb Z\\). This means that at infinitely many \\(v\\) all eigenvalues of \\(\\rho(g^{-1})\\) have absolute value \\(q_v^{w/2}\\) under \\(\\iota\\), for every prime and lift over \\(v\\). Then \\((\\iota V)^{\\mathrm{F\\text{-}ss}}\\simeq\\psi_v\\). Frobenius semisimplification keeps the monodromy and replaces \\(\\iota D(x)\\) by \\(\\iota D(x)u^{\\deg x}\\) up to simultaneous conjugation, where \\(u\\) is unipotent, commutes with \\(\\iota D(\\Phi)\\) for some \\(\\Phi\\) of degree \\(-1\\) and makes Frobenius semisimple.",
          "For each such pure match and every \\(\\Phi\\) of degree \\(-1\\), let \\(V_a\\) be the sum of generalized eigenspaces of \\(D(\\Phi)\\) whose eigenvalues have absolute value \\(q_v^{a/2}\\) under every complex embedding. The weight–monodromy assertions are",
          "=\\(V=\\bigoplus_{a\\in\\mathbb Z}V_a,\\qquad N^j:V_{w+j}\\xrightarrow{\\sim}V_{w-j}\\quad(j\\ge0).\\)"
        ]
      },
      {
        "title": "Archimedean parameters and Hodge–Tate weights",
        "statement": [
          "Every \\(\\tau:F\\hookrightarrow\\mathbb C\\) lifts through \\(\\iota\\) to \\(e:\\bar F\\hookrightarrow E_\\ell\\). For every continuous \\(\\rho\\) and de Rham realization at \\(e\\), the Hodge–Tate multiplicity at \\(a\\) is the dimension of \\(\\operatorname{gr}^a\\) on the identity embedding part of the de Rham periods.",
          "For a geometric match there is a basis \\(b_i\\) of \\(\\psi_\\tau\\) with characters \\(z^{-p_i}\\bar z^{-q_i}\\) for integers \\(p_i,q_i\\). For every such basis, the \\(p_i\\) give the Hodge–Tate multiset if \\(\\iota e\\) extends \\(\\tau\\), and the \\(q_i\\) give it if \\(\\iota e\\) extends \\(\\bar\\tau\\). If \\(\\rho\\) is pure of weight \\(w\\), then \\(p_i+q_i=w\\).",
          "At a real embedding \\(\\tau\\) there exist an extension to \\(\\bar F\\), a corresponding conjugation \\(c\\) and a Weil element \\(J=\\mathbf j\\). In a geometric match, for every such choice and basis, one matrix \\(X\\in\\mathrm{GL}_r(\\mathbb C)\\) satisfies",
          "=\\(\\iota(\\rho(c))Xb_i=\\mathrm i^{-p_i-q_i}X\\psi_\\tau(J)b_i\\qquad\\text{for all }i.\\)"
        ]
      },
      {
        "title": "Automorphic constituents and the monodromy of extensions",
        "statement": [
          "For any geometric match there is a unique family \\(\\phi_\\rho\\) up to isomorphism whose finite parameters are the Frobenius semisimplifications of all attached pairs after \\(\\iota\\) and whose infinite parameters are those of \\(\\psi\\). It also matches \\(\\rho\\). Each of \\(\\phi_\\rho,\\psi\\) determines an automorphic realization uniquely up to equivalence among representations admitting parameters.",
          "An automorphic representation with family \\(\\eta\\) matches \\(\\rho\\) precisely when it is a constituent of induction from a cuspidal tuple with parameter sum \\(\\psi\\). Its finite Weil traces then agree with those of \\(\\psi\\).",
          "There is a composition series with irreducible semisimple quotients pure of integral weights, each matching a cuspidal family with the local comparisons above. For every invariant filtration of \\(\\rho\\) the graded pieces are geometric, each attached pair has a corresponding filtration stable under both operators and the parameters of matching isobaric families of the pieces sum to \\(\\psi_v\\) at every finite \\(v\\).",
          "For each attached \\(V=(D,N)\\) at \\(v\\),",
          "=\\(\\operatorname{rank}N_v^j\\le\\operatorname{rank}N^j\\qquad(j\\ge0).\\)",
          "Equality for all \\(j\\) is equivalent to \\(\\phi_{\\rho,v}\\simeq\\psi_v\\) and holds whenever a generic irreducible local representation has parameter \\(\\psi_v\\). Globally \\(\\phi_\\rho\\simeq\\psi\\) if \\(\\rho\\) is semisimple or if the exponents in a presentation of \\(\\psi\\) all belong to \\(\\{-w/2,-(w+1)/2\\}\\) for some integer \\(w\\)."
        ]
      },
      {
        "title": "Fixed vectors and Frobenius eigenvalues",
        "statement": [
          "For a geometric match, any matching automorphic component at \\(v\\) has nonzero Iwahori invariants exactly when the local restriction \\(R_v\\) is semistable, equivalently \\(D_v(I_v)=1\\). Write \\(K_v=\\mathrm{GL}_r(\\mathcal O_{F_v})\\). For the realization of \\(\\phi_\\rho\\), nonzero \\(K_v\\)-invariants are equivalent to \\(C_v\\), the unramified or crystalline condition. For the isobaric realization \\(C_v\\) suffices. If \\(\\rho\\) is semisimple or pure, \\(C_v\\) is necessary as well and is equivalent to \\(\\psi_v\\) being unramified.",
          "For any matching component, being spherical with Satake multiset \\(B\\) is equivalent to having nonzero \\(K_v\\)-invariants and \\(B=\\iota(\\operatorname{Spec}D(\\Phi))\\) for an arbitrary attached pair and degree \\(-1\\) element.",
          "For every positive-rank irreducible geometric match with a cusp form over \\(k\\), the Iwahori and spherical tests hold for every prime over \\(v\\) away from \\(\\ell\\) and every embedding inducing \\(v\\) above \\(\\ell\\). Above \\(\\ell\\) semistability requires that invariant periods span over the semistable period ring, and crystallinity requires spanning by invariant periods killed by monodromy.",
          "In this cuspidal case, if Iwahori invariants are nonzero, the cuspidal support consists of characters \\(\\lvert\\cdot\\rvert^z\\). Their values \\(q_v^{-z}\\) give the multiset of inverse Frobenius roots for every lift away from \\(\\ell\\), and of degree \\(-1\\) eigenvalues for every Fontaine pair above \\(\\ell\\), after applying \\(\\iota\\). In the spherical case these formulas give the Hecke multiset."
        ]
      },
      {
        "title": "Trace fields and conjugation of \\(L\\)-algebraic forms",
        "statement": [
          "For any geometric match define the trace field",
          "=\\(T_\\psi=\\mathbb Q\\bigl(\\operatorname{tr}D_v(x):v\\text{ finite},\\ x\\in W_{F_v}\\bigr).\\)",
          "It is a totally real or CM number field, unchanged by omitting finitely many places, and equals the Hecke field of any corresponding sum \\(A\\). For each \\(\\gamma\\), fixing \\(T_\\psi\\) pointwise, preserving every finite \\(\\psi_v\\) up to isomorphism and matching \\(\\rho\\) to \\(\\psi\\) via \\(\\gamma\\iota\\) are equivalent. For each matching automorphic realization all its finite parameters have models over a single number field. At its unramified places \\(T_\\psi\\) suffices.",
          "For every positive-rank \\(L\\)-algebraic cusp form over \\(k\\) and every \\(\\gamma\\) there is a unique conjugate determined by the conjugated Hecke multisets almost everywhere. The conjugate is \\(L\\)-algebraic, has the conjugated Hecke multiset at every Hecke place and has unchanged archimedean pairs when \\(e\\) is replaced by \\(\\gamma e\\). For some common nonnegative integral shift at all finite places, the original and conjugate parameters are the shifts of those of a Weil–Deligne pair and its \\(\\gamma\\)-conjugate, respectively.",
          "The Hecke field is a totally real or CM number field and its pointwise fixers are exactly the stabilizer of the form. For some \\(w\\in\\mathbb Z\\) the archimedean second coordinates are all \\(-w/2\\) and every conjugate of every Hecke root has absolute value \\(q_v^{w/2}\\). A single integer \\(m\\ge0\\) makes \\(q_v^m\\) times each root integral almost everywhere. Archimedean pairs agree at embeddings that agree on every totally real or CM subfield of \\(k\\)."
        ]
      },
      {
        "title": "Tate normalization and fields of definition",
        "statement": [
          "For a smooth irreducible representation \\(\\pi\\) of \\(\\mathrm{GL}_n(k_v)\\) with \\(n>0\\), the Tate-normalized parameter is the ordinary parameter of \\(\\pi[(1-n)/2]\\), obtained by shifting the original parameter by \\((1-n)/2\\). It admits a Weil–Deligne representative. For every \\(\\gamma\\) conjugates of \\(\\pi\\) exist and are smooth irreducible. For any representative \\(V\\) of the normalized parameter and any smooth irreducible \\(\\pi'\\), the normalized parameter of \\(\\pi'\\) is that of \\(\\gamma V\\) exactly when there is a \\(\\gamma\\)-semilinear intertwining isomorphism from \\(\\pi\\) to \\(\\pi'\\).",
          "The rationality field is the fixed field of the stabilizer under this conjugation. A model over a subfield of \\(\\mathbb C\\) means a basis in which every action matrix has entries in that field. Every generic \\(\\pi\\) has a model over its rationality field. In any rank, for a smooth irreducible representation of \\(\\mathrm{GL}_n(k_v)\\) or \\(\\mathrm{GL}_n(\\mathbb A_{k,f})\\), the spans of any two such bases over the same subfield differ by a nonzero complex scalar."
        ]
      },
      {
        "title": "Components and conjugation of \\(C\\)-algebraic sums",
        "statement": [
          "For every nonempty sum \\(A\\) of rank \\(n\\) put \\(L(A)=A[(1-n)/2]\\). This twist is invertible. The sum is \\(C\\)-algebraic exactly when \\(L(A)\\) is \\(L\\)-algebraic, equivalently when every member \\(\\pi[(n_\\pi-n)/2]\\) is \\(C\\)-algebraic in its own rank.",
          "At each finite \\(v\\) there is a unique component of \\(A\\) up to isomorphism under the local correspondence. Its Tate-normalized parameter is the finite parameter of \\(L(A)\\). The finite adelic part exists and is the unique smooth irreducible class admitting nonzero intertwiners from each local component. These choices and the Hecke field agree with those of the cusp form for a singleton. The sum is spherical almost everywhere. At each \\(v\\) sphericity agrees for \\(A\\), \\(L(A)\\) and the component of \\(A\\). In this case the component has Hecke multiset \\(\\operatorname{Sat}_v(A)\\).",
          "If \\(A\\) is \\(C\\)-algebraic, each \\(\\gamma\\) gives a \\(C\\)-algebraic conjugate of the same rank, determined by conjugacy of components almost everywhere. Conjugacy holds for all components and the finite part. The archimedean pairs agree at transported embeddings and the Satake multisets are conjugate after applying \\(L\\). Members pair with multiplicity under conjugation after their respective rank adjustments \\(\\pi[(n_\\pi-n)/2]\\). Each adjusted member satisfies the rationality and purity assertions for \\(C\\)-algebraic cusp forms.",
          "The Hecke field of \\(L(A)\\) is a totally real or CM number field equal to the rationality field of the finite part of \\(A\\) and to the compositum of its local rationality fields. Its pointwise fixers are precisely the stabilizer of \\(A\\) and also the stabilizer of the finite part. The finite part and every local component admit models over their respective rationality fields."
        ]
      },
      {
        "title": "Real parameters and purity for a \\(C\\)-algebraic cusp form",
        "statement": [
          "For a \\(C\\)-algebraic cusp form \\(Q\\) of rank \\(n>0\\) over \\(k\\), let \\(Q'\\) be its conjugate by \\(\\gamma\\) and put \\(L(Q)=Q[(1-n)/2]\\). Conjugation preserves the infinitesimal exponents at transported embeddings and the trace of \\(J=\\mathbf j\\) at each real place. At a real embedding \\(e\\) this trace and the complex parameter of \\(Q\\) at \\(\\gamma^{-1}e\\) determine the real parameter of \\(Q'\\). The normalized forms \\(L(Q)\\) and \\(L(Q')\\) satisfy the \\(L\\)-algebraic conjugation rules.",
          "For some \\(w\\in\\mathbb Z\\), every archimedean pair of \\(L(Q)\\) and every finite Tate-normalized block of \\(Q\\) has second coordinate \\(-w/2\\). At each finite \\(v\\), every Weil–Deligne pair representing the normalized parameter satisfies weight–monodromy of weight \\(w\\) for every degree \\(-1\\) element. Thus the integral weight spaces span, and \\(N^j\\) identifies weights \\(w+j\\) and \\(w-j\\) for all \\(j\\ge0\\)."
        ]
      },
      {
        "title": "Arithmetic criteria for algebraicity and Artin type",
        "statement": [
          "Let \\(A\\) be any sum over \\(k\\), allowing the empty sum. For these criteria a realization for \\(\\iota\\) means a continuous semisimple Galois representation with finite ramification matching \\(A\\) via \\(\\iota\\). No de Rham assumption is imposed.",
          "Fix \\(\\ell,\\iota\\) and \\(w\\in\\mathbb Z\\). The sum is \\(L\\)-algebraic with all archimedean second coordinates \\(-w/2\\) if and only if it has a realization for \\(\\iota\\) and satisfies the following root condition. There are a number field \\(E\\subset\\mathbb C\\) and \\(m\\in\\mathbb N\\) such that, almost everywhere, all elementary symmetric functions of \\(\\operatorname{Sat}_v(A)\\) belong to \\(E\\) and each root \\(z\\) satisfies",
          "=\\(q_v^m z\\text{ integral over }\\mathbb Z,\\qquad \\lvert\\gamma z\\rvert=q_v^{w/2}\\quad(\\gamma\\in\\operatorname{Aut}(\\mathbb C)).\\)",
          "For a singleton, \\(L\\)-algebraicity alone is equivalent to existence of a realization for \\(\\iota\\) and this root condition for some \\(w\\).",
          "For arbitrary weights and fixed \\(\\ell\\), put \\(t_v=\\sum_{z\\in\\operatorname{Sat}_v(A)}z\\). The sum is \\(L\\)-algebraic if and only if there exist a number field \\(E\\subset\\mathbb C\\) and \\(m,b\\in\\mathbb N\\) satisfying both a trace condition and a realization condition. Almost everywhere one must have",
          "=\\(t_v\\in E,\\qquad q_v^m t_v\\text{ integral over }\\mathbb Z,\\qquad\\lvert\\gamma t_v\\rvert\\le q_v^b\\quad(\\gamma\\in\\operatorname{Aut}(\\mathbb C)).\\)",
          "For every embedding \\(j:E\\hookrightarrow E_\\ell\\) there must exist a comparison isomorphism \\(\\iota\\) with \\(\\iota j=\\mathrm{id}_E\\) and a realization for that \\(\\iota\\).",
          "Finally suppose all members of \\(A\\) are unitary. Artin type means that all their infinitesimal exponents vanish. It implies \\(L\\)-algebraicity and is equivalent to each of three conditions on the traces \\(t_v\\) outside a finite set. The first requires algebraic integers in one number field with uniformly bounded conjugates. The second requires membership in a single finite set, and the third membership in a single closed countable subset of \\(\\mathbb C\\)."
        ]
      }
    ],
    "idea": [
      "Start with [reciprocity for cuspidal forms](#X128370N00004). Taking the direct sum of the Galois representations of the constituents multiplies their characteristic polynomials, so their roots combine into the required [Satake multiset](#X105359N00011).",
      "Two matches have equal traces on Frobenius elements. Density and continuity extend this equality to the whole Galois group, where [Brauer–Nesbitt](#X070243N00012) identifies the semisimple representations. In the opposite direction, [strong multiplicity one](#X105359N00010) recovers the cuspidal constituents.",
      "For [independence of the prime](#X105627N00006), exact comparison gives the same local parameter for each geometric semisimple match. Frobenius semisimplicity makes the parameter determine the full Weil–Deligne representation up to isomorphism. For extensions, the [monodromy comparison](#X129191N00013) measures the loss on passing to the graded pieces.",
      "The [arithmetic converses](#X129320N00001) use different tests. A Tate twist clears denominators in a single weight. For mixed weights one combines the realizations over all embeddings of the coefficient field, so the [sum of traces is a rational integer](#X128788N00006) after twisting and dualizing. In the unitary case [equidistribution](#X128598N00006) forces a closed countable set of traces to contain the trace on the entire compact image. On a connected archimedean subgroup this trace must then be constant."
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
    "title": "Frobenius criteria for geometric \\(\\ell\\)-adic representations of number fields",
    "lead": "For continuous semisimple representations of \\(G_F\\) in \\(\\mathrm{GL}_r(\\overline{\\mathbb Q}_\\ell)\\), integral inverse Frobenius polynomials of one pure weight imply the de Rham property. Geometricity also admits criteria in terms of isobaric automorphic representations, compatible systems and traces.",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\bar F\\) an algebraic closure and \\(G_F=\\operatorname{Gal}(\\bar F/F)\\). For a prime \\(\\ell\\) put \\(L_\\ell=\\overline{\\mathbb Q}_\\ell\\) and let \\(\\chi_\\ell\\) be the cyclotomic character. Let \\(\\rho:G_F\\to\\mathrm{GL}_r(L_\\ell)\\) be continuous and semisimple, so every invariant subspace has an invariant complement. The rank \\(r\\) may be zero. For any representation \\(\\tau\\) write \\(C_\\tau(s)=\\det(TI-\\tau(s))\\).",
      "At a finite place \\(v\\) with residue cardinality \\(q_v\\), let \\(g_v\\) be an arithmetic Frobenius lift. Its action on residues at the chosen prime of \\(\\bar F\\) above \\(v\\) is \\(x\\mapsto x^{q_v}\\). Statements about Frobenius apply to every prime above \\(v\\) and every such lift. Almost everywhere means outside finitely many finite places. The direct polynomial is \\(C_\\tau(g_v)\\) and the inverse polynomial is \\(C_\\tau(g_v^{-1})\\). To have a direct polynomial at \\(v\\) means that inertia acts trivially and the polynomial is independent of all choices.",
      "Call \\(\\tau\\) arithmetic of weight \\(u\\in\\mathbb Z_{\\ge0}\\) if there exist a number field \\(E\\), an embedding \\(j:E\\hookrightarrow L_\\ell\\) and a finite set \\(S\\) such that for each \\(v\\notin S\\) the representation is unramified and one polynomial \\(P_v\\in\\mathcal O_E[T]\\) satisfies",
      "=\\(C_\\tau(g_v^{-1})=j(P_v),\\qquad |\\alpha|=q_v^{u/2}\\quad\\text{for every }e:E\\hookrightarrow\\mathbb C\\text{ and every root }\\alpha\\text{ of }e(P_v).\\)",
      "In comparisons with complex coefficients take any field isomorphism \\(\\iota:L_\\ell\\simeq\\mathbb C\\), applied coefficientwise to polynomials. For \\(w\\in\\mathbb Z\\), the purity test at \\(\\iota\\) asks that at infinitely many \\(v\\) all roots of \\(\\iota C_\\tau(g_v^{-1})\\) have squared modulus \\(q_v^w\\). Write \\(\\tau[m]=\\chi_\\ell^{-m}\\tau\\). A representation is geometric if it is continuous, unramified outside finitely many places and de Rham at every place over its coefficient prime.",
      "For a number field \\(k\\subset\\overline{\\mathbb Q}\\) write \\(\\Gamma_k=\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\) and choose any \\(k\\)-isomorphism \\(c:\\overline{\\mathbb Q}\\simeq\\bar k\\). When \\(F=k\\), put \\(R(s)=\\rho(csc^{-1})\\) for \\(s\\in\\Gamma_k\\). An isobaric sum \\(A\\) over \\(k\\) is a finite multiset of cuspidal forms \\(\\pi\\) on \\(\\mathrm{GL}_{n_\\pi}(\\mathbb A_k)\\) with \\(n_\\pi>0\\). Count every occurrence in sums, products and unions of multisets. The sum is \\(L\\)-algebraic if each infinitesimal exponent of every summand at each embedding into \\(\\mathbb C\\) is integral. It matches \\(\\rho\\) if almost everywhere all summands have Hecke multisets whose union equals the roots of \\(\\iota C_\\rho(g_v^{-1})\\) with multiplicity."
    ],
    "parts": [
      {
        "title": "From integral Frobenius polynomials to de Rham periods",
        "statement": [
          "If \\(\\rho\\) is arithmetic of some weight \\(u\\ge0\\), it is de Rham at every place over \\(\\ell\\), including the places in \\(S\\). More precisely, for each embedding \\(a:\\bar F\\hookrightarrow L_\\ell\\), let \\(D_a\\) consist of the tensors in \\(B_{\\mathrm{dR}}\\otimes_{\\mathbb Q_\\ell}L_\\ell^r\\) fixed by every \\(\\phi\\otimes\\rho(s)\\) described below. Then",
          "=\\(\\operatorname{span}_{B_{\\mathrm{dR}}}D_a=B_{\\mathrm{dR}}\\otimes_{\\mathbb Q_\\ell}L_\\ell^r.\\)",
          "Here \\(s\\in G_F\\) and \\(h\\in\\operatorname{Gal}(L_\\ell/\\mathbb Q_\\ell)\\) range over all pairs with \\(a s=h a\\). The endomorphism \\(\\phi\\) ranges over all \\(\\mathbb Q_\\ell\\)-algebra lifts of \\(h\\) to Fontaine’s ring \\(B_{\\mathrm{dR}}\\) that induce its prescribed action on the image of \\(A_{\\inf}\\) and preserve the image of \\(\\mathrm{Fil}^1 B_{\\mathrm{dR}}^+\\)."
        ]
      },
      {
        "title": "Purity and a common Tate twist",
        "statement": [
          "For every \\(w\\in\\mathbb Z\\) one has",
          "=\\(\\begin{aligned}&\\rho\\text{ is geometric and pure of weight }w\\text{ at }\\iota\\\\ &\\quad\\Longleftrightarrow\\quad\\exists m\\in\\mathbb Z_{\\ge0},\\quad w+2m\\ge0,\\quad\\rho[m]\\text{ is arithmetic of weight }w+2m.\\end{aligned}\\)",
          "This holds for every \\(F\\) and every compatible choice of local Artin maps, epsilon factors and local Langlands correspondences for general linear groups. When \\(F=k\\subset\\overline{\\mathbb Q}\\), the assertion with purity tested on \\(R\\) in \\(\\Gamma_k\\) holds for each \\(c\\) without choosing such local data. The right side tests all complex embeddings of a single coefficient field after one twist of the whole representation."
        ]
      },
      {
        "title": "Six criteria over a field in a fixed algebraic closure",
        "statement": [
          "Let \\(F=k\\subset\\overline{\\mathbb Q}\\). For every \\(c\\) and \\(\\iota\\) the following six conditions are equivalent, without any choice of local Langlands correspondence.",
          "(i) The representation \\(\\rho\\) is geometric.",
          "(ii) An \\(L\\)-algebraic isobaric sum over \\(k\\) matches \\(\\rho\\).",
          "(iii) The representation \\(R\\) admits the exact local comparison with some isobaric sum of rank \\(r\\) and integer weights on its summands, as specified below.",
          "(iv) A single compatible system of rank \\(r\\) over \\(k\\), in the sense specified below, contains \\(\\rho\\) for \\((c,\\iota)\\) and has a member for \\((c,\\iota')\\) for every prime \\(\\ell'\\) and every field isomorphism \\(\\iota':L_{\\ell'}\\simeq\\mathbb C\\).",
          "(v) For some prime \\(\\ell'\\) and isomorphism \\(\\iota':L_{\\ell'}\\simeq\\mathbb C\\) there exists a geometric \\(\\rho':G_k\\to\\mathrm{GL}_r(L_{\\ell'})\\) such that \\(\\iota C_\\rho(g_v^{-1})=\\iota' C_{\\rho'}(g_v^{-1})\\) almost everywhere. The prime \\(\\ell'\\) may equal \\(\\ell\\).",
          "(vi) There is a finite list of continuous irreducible representations \\(\\tau_j\\) of \\(G_k\\) of positive ranks over \\(L_\\ell\\) such that",
          "=\\(C_\\rho(s)=\\prod_j C_{\\tau_j}(s)\\qquad(s\\in G_k).\\)",
          "For each \\(j\\) there must be integers \\(w_j,m_j\\) with \\(m_j\\ge0\\), \\(w_j+2m_j\\ge0\\) and \\(\\tau_j[m_j]\\) arithmetic of weight \\(w_j+2m_j\\). Both weight and twist may vary with \\(j\\). The list may be empty in rank zero."
        ]
      },
      {
        "title": "Exact comparison at finite and infinite places",
        "statement": [
          "For \\(F=k\\subset\\overline{\\mathbb Q}\\), geometricity of \\(\\rho\\) is equivalent to the existence in (iii) of a sum \\(A\\) and weights \\(t_\\pi\\in\\mathbb Z\\) satisfying all the following requirements. The ranks sum to \\(r\\) and every \\(\\pi\\otimes|\\det|^{t_\\pi/2}\\) is unitary and tempered. At each finite place a Weil–Deligne representation attached to \\(R\\) exists, using Fontaine’s construction above \\(\\ell\\). Every such representation has, via \\(\\iota\\), the finite parameter of \\(A\\).",
          "At each embedding \\(a:\\overline{\\mathbb Q}\\hookrightarrow L_\\ell\\) there is a unique Hodge–Tate multiset \\(H_a(R)\\). Weight \\(b\\) corresponds to the character \\(\\chi_\\ell^{-b}\\) on a basis vector for the local semilinear action near the identity over \\(\\mathbb C_\\ell\\). There must be multisets \\(H_{\\pi,a}\\) such that",
          "=\\(H_a(R)=\\bigsqcup_{\\pi\\in A}H_{\\pi,a},\\qquad \\operatorname{par}_{(\\iota a)|_k}(\\pi)=\\big\\{(t_\\pi-2b,-t_\\pi/2)\\mid b\\in H_{\\pi,a}\\big\\}.\\)",
          "For every complex conjugation \\(z\\) over a real place \\(v\\), the trace is given by",
          "=\\(\\iota(\\operatorname{tr}R(z))=\\sum_{\\pi\\in A}\\mathrm i^{t_\\pi}\\sum_{\\lambda\\in\\operatorname{par}_{\\mathbb R}(\\pi,v)}\\operatorname{tr}_J(\\lambda).\\)",
          "Here \\(\\operatorname{tr}_J\\) equals \\(1\\) on even characters, \\(-1\\) on odd characters and \\(0\\) on two-dimensional labels.",
          "There must also be irreducible representations \\(R_\\pi\\) of \\(\\Gamma_k\\) over \\(L_\\ell\\) of ranks \\(n_\\pi\\) satisfying these comparisons individually, with \\(C_R(s)=\\prod_{\\pi\\in A}C_{R_\\pi}(s)\\) for every \\(s\\in\\Gamma_k\\). Away from \\(\\ell\\), \\(\\pi_v\\) is spherical exactly when \\(R_\\pi\\) is unramified. At \\(v\\mid\\ell\\), for each embedding above \\(v\\), sphericity is equivalent to crystallinity at that embedding. At every spherical place the Hecke multiset equals the inverse Frobenius roots via \\(\\iota\\), using every degree \\(-1\\) Frobenius in every attached Fontaine representation above \\(\\ell\\)."
        ]
      },
      {
        "title": "A compatible system for every coefficient prime",
        "statement": [
          "For \\(F=k\\subset\\overline{\\mathbb Q}\\), geometricity of \\(\\rho\\) is equivalent to the existence of a rank \\(r\\) system containing \\(\\rho\\) for \\((c,\\iota)\\) and having a member for \\((c,\\iota')\\) for each prime \\(\\ell'\\) and each isomorphism \\(\\iota':L_{\\ell'}\\simeq\\mathbb C\\). The following data are common to all members. There are a totally real or CM number field \\(E_0\\subset\\mathbb C\\), a finite set \\(S_0\\) of finite places, polynomials \\(D_v\\in\\mathbb C[T]\\) and Frobenius-semisimple complex Weil–Deligne representations \\(W_v\\) of rank \\(r\\) at all finite places. The representation \\(W_v\\) is unramified exactly when \\(v\\notin S_0\\). At each such \\(v\\), every degree \\(-1\\) Frobenius in \\(W_v\\) has polynomial \\(D_v\\in E_0[T]\\). The system also specifies integer multisets \\(H_\\sigma\\) at embeddings \\(\\sigma:k\\hookrightarrow\\mathbb C\\) and traces \\(s_v\\) at real places.",
          "Each member \\(\\rho':G_k\\to\\mathrm{GL}_r(L_{\\ell'})\\) for \\((c,\\iota')\\) is geometric and semisimple and has \\(\\iota' C_{\\rho'}(g_v^{-1})=D_v\\) almost everywhere. Its attached Weil–Deligne representations exist at every finite place and all become isomorphic via \\(\\iota'\\) to \\(W_v\\). Away from \\(\\ell'\\), trivial inertia is equivalent to \\(v\\notin S_0\\), and the polynomial equality holds at every such good place. Above \\(\\ell'\\), crystallinity at each given embedding over \\(v\\) is equivalent to \\(v\\notin S_0\\).",
          "Writing \\(R'(s)=\\rho'(csc^{-1})\\), its unique weight multiset at every \\(a:\\overline{\\mathbb Q}\\hookrightarrow L_{\\ell'}\\) is \\(H_{(\\iota'a)|_k}\\), and \\(\\iota'(\\operatorname{tr} R'(z))=s_v\\) for every conjugation \\(z\\) above a real place \\(v\\). These requirements include the original member \\(\\rho\\) for \\((c,\\iota)\\)."
        ]
      },
      {
        "title": "Direct Frobenius traces and the contragredient",
        "statement": [
          "For \\(F=k\\subset\\overline{\\mathbb Q}\\), geometricity is also equivalent to the following trace condition, which makes sense over any \\(F\\). Both \\(\\rho\\) and some continuous finite-dimensional \\(\\mathbb Q_\\ell\\)-representation \\(V\\) of \\(G_F\\) must have direct polynomials almost everywhere. For some finite-dimensional \\(L_\\ell\\)-representation \\(U\\) of \\(G_F\\), with no continuity required, and some integers \\(m,b\\ge0\\), one must have",
          "=\\(\\begin{aligned}\\operatorname{tr}V(s)&=\\operatorname{tr}\\rho(s)+\\operatorname{tr}U(s)&& (s\\in G_F),\\\\q_v^m\\operatorname{tr}V(g_v)&=a_v\\in\\mathbb Z,\\quad |a_v|\\le q_v^b&&\\text{almost everywhere}.\\end{aligned}\\)",
          "Over \\(k\\), take any finite multiset of shifted cuspidals \\((\\pi,t)\\) with \\(t\\in\\mathbb R\\). Assume \\(z+t\\in\\mathbb Z\\) for every infinitesimal exponent \\(z\\) of \\(\\pi\\) at every embedding. Suppose an isobaric sum \\(A\\) has almost everywhere the union of the shifted roots \\(q_v^{-t}\\alpha\\), where \\(\\alpha\\) runs through the local roots for \\(\\pi_v\\). Then \\(\\rho\\) has direct polynomials with precisely these roots via \\(\\iota\\) almost everywhere if and only if \\(\\rho^\\vee\\) matches \\(A\\) by the inverse Frobenius convention."
        ]
      },
      {
        "title": "Eight criteria over an arbitrary number field",
        "statement": [
          "Fix any compatible local Artin maps, epsilon factors and local Langlands correspondences for general linear groups. A model of \\(F\\) is an isomorphism \\(\\sigma:k\\simeq F\\) with \\(k\\subset\\overline{\\mathbb Q}\\). An extension of \\(\\sigma\\) to \\(\\overline{\\mathbb Q}\\simeq\\bar F\\) induces \\(\\theta:\\Gamma_k\\simeq G_F\\) by conjugation. An extension to \\(\\bar k\\simeq\\bar F\\) induces \\(\\eta:G_k\\simeq G_F\\) in the same way. For every \\(F,\\ell,\\iota,\\rho\\) as above the following eight conditions are equivalent.",
          "(1) The representation \\(\\rho\\) is geometric.",
          "(2) There exists a rank \\(r\\) isobaric parameter family \\(\\psi\\) for \\(\\mathrm{GL}_r(\\mathbb A_F)\\). Its finite and archimedean components are sums of the parameters of cuspidal representations. Allow all real central exponents. The representation induced from the summands in nonincreasing order of exponent has an irreducible quotient realizing \\(\\psi\\). At each embedding every occurring archimedean label \\((l,u)\\) satisfies \\(u+l/2\\in\\mathbb Z\\). Almost everywhere \\(\\psi_v\\) is unramified and the roots for every degree \\(-1\\) Frobenius equal those of \\(\\iota C_\\rho(g_v^{-1})\\).",
          "(3) For some \\(\\sigma,\\theta\\), the representation \\(\\rho\\circ\\theta\\) has the exact comparison of (iii) with some sum \\(A\\) and weights.",
          "(4) There is one rank \\(r\\) family \\(\\psi\\) over \\(F\\) such that for every \\(\\sigma,\\theta\\) some sum \\(A\\) over \\(k\\) realizes all its finite and archimedean parameters and gives (iii) for \\(\\rho\\circ\\theta\\). At every finite place and in every compatible local field model, each attached Weil–Deligne representation becomes isomorphic via \\(\\iota\\) to the transported component of \\(\\psi\\).",
          "(5) For every \\(\\sigma,\\eta,c\\) there is a system as in (iv) containing \\(\\rho\\circ\\eta\\) for \\((c,\\iota)\\) and, for every \\(\\ell',\\iota'\\), a member \\(\\rho'\\circ\\eta\\) for \\((c,\\iota')\\) with \\(\\rho'\\) defined on \\(G_F\\).",
          "(6) The geometric companion criterion (v) holds over \\(F\\).",
          "(7) The characteristic polynomial factorization with separate arithmetic twists in (vi) holds over \\(F\\).",
          "(8) The direct Frobenius trace condition holds over \\(F\\)."
        ]
      }
    ],
    "idea": [
      "After induction to the absolute Galois group of \\(\\mathbb Q\\), the argument studies left multiplication on integral matrix lattices. If this action were inadmissible, [local identities](#X046177N00003) would impose divisibility estimates at levels \\(mk\\). In the [global comparison](#X092079N00030), displacing the level by \\(\\lfloor\\epsilon mk\\rfloor\\) leaves a positive term \\(\\epsilon m(\\log\\ell)k\\) after accounting for the Frobenius weight. The estimates would bound it by \\(o(k)\\).",
      "The resulting [period matrices](#X092686N00002) give invariant vectors for each simple constituent. Evaluation at the identity returns to \\(G_F\\), and semisimplicity gives [spanning by invariant tensors](#X092686N00003). For a prescribed pure weight, one common twist clears the denominators of the Satake roots. For a general geometric representation the [comparison over a fixed field](#X128514N00015) applies this argument to each irreducible constituent separately.",
      "The identity \\(C_{\\rho^\\vee}(g^{-1})=C_\\rho(g)\\) explains the dual in the [trace comparison](#X128413N00010). Transporting the polynomials, inertia actions and cyclotomic characters along isomorphisms of algebraic closures gives the [criteria over arbitrary number fields](#X128976N00008)."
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
    "title": "Weight–monodromy for smooth proper cohomology and \\(\\ell\\)-adic Galois representations",
    "lead": "For smooth proper schemes over number fields and \\(p\\)-adic fields, monodromy pairs Frobenius weights symmetrically about the cohomological degree, including for \\(\\ell=p\\). Over number fields the result also treats geometric representations of \\(G_F\\) and integral Frobenius eigenvalues.",
    "setup": [
      "Let \\(\\ell\\) be a prime, put \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\) and write \\(G_K=\\operatorname{Gal}(\\overline K/K)\\). For a scheme \\(X/K\\) and \\(i\\ge 0\\), a cohomological realization is a representation \\(\\rho:G_K\\to\\mathrm{GL}_r(E_\\ell)\\) obtained by writing the pullback action on \\(H^i_{\\mathrm{\\acute et}}(X_{\\overline K},\\mathbb Q_\\ell)\\) in a finite \\(\\mathbb Q_\\ell\\)-basis and extending the matrices to \\(E_\\ell\\). Smooth proper of dimension \\(d\\) means that the structure morphism is smooth of relative dimension \\(d\\) and proper.",
      "For a matrix \\(B\\) on \\(E_\\ell^r\\) and a prime power \\(q\\), let \\(V_a\\) be the sum of the generalized eigenspaces for eigenvalues \\(\\alpha\\) with \\(|e(\\alpha)|=q^{a/2}\\) for every field embedding \\(e:E_\\ell\\hookrightarrow\\mathbb C\\). A pair of endomorphisms \\((B,N)\\) is pure of weight \\(w\\in\\mathbb Z\\) for \\(q\\) if",
      "=\\(\\sum_{a\\in\\mathbb Z}V_a=E_\\ell^r,\\qquad N^j:V_{w+j}\\xrightarrow{\\ \\sim\\ }V_{w-j}\\quad(j\\ge0).\\)",
      "The integral version uses only eigenvalues integral over \\(\\mathbb Z\\) whose conjugates over \\(\\mathbb Q\\) all have the indicated absolute value, in both the spanning and the isomorphism assertions.",
      "For a finite extension \\(K/\\mathbb Q_p\\) inside \\(E_p\\), use \\(\\overline K=E_p\\). Say that \\(h\\in G_K\\) has geometric Frobenius degree \\(a>0\\) relative to \\(\\mathbb F_p\\) if \\(h^{-1}\\) induces \\(x\\mapsto x^{p^a}\\) on residues.",
      "Over a number field \\(F\\), consider \\(\\rho:G_F\\to\\mathrm{GL}_r(E_\\ell)\\). Write \\(q_v=\\#\\kappa(v)\\) for the residue cardinality at a finite place \\(v\\). For a prime \\(\\mathfrak P\\) of \\(\\overline F\\) over \\(v\\), let \\(g\\) denote a lift of arithmetic Frobenius at \\(\\mathfrak P\\), inducing the \\(q_v\\)-power map. We use the inverse \\(g^{-1}\\) for geometric Frobenius.",
      "Call \\(\\rho\\) geometric if it is continuous, unramified outside finitely many places and de Rham above \\(\\ell\\). For a field isomorphism \\(\\iota:E_\\ell\\simeq\\mathbb C\\), global purity of weight \\(w\\in\\mathbb Z\\) means that at infinitely many \\(v\\), for every \\(\\mathfrak P,g\\) over \\(v\\) and every eigenvalue \\(\\alpha\\) of \\(\\rho(g^{-1})\\), one has \\(|\\iota(\\alpha)|=q_v^{w/2}\\). The weaker condition of equal absolute values asks for one field embedding \\(E_\\ell\\hookrightarrow\\mathbb C\\) and infinitely many \\(v\\) at which, for each \\(\\mathfrak P,g\\), all eigenvalues of \\(\\rho(g^{-1})\\) have the same absolute value under this embedding.",
      "Call \\(\\rho\\) arithmetic of weight \\(u\\in\\mathbb Z_{\\ge0}\\) if there are a number field \\(E\\), an embedding \\(j:E\\hookrightarrow E_\\ell\\), a finite set \\(S\\) of finite places of \\(F\\) and polynomials \\(P_v\\in\\mathcal O_E[T]\\) for \\(v\\notin S\\) with the following properties. At every \\(v\\notin S\\) the representation is unramified, and for all \\(\\mathfrak P,g\\) over \\(v\\) one has",
      "=\\(\\det(TI-\\rho(g^{-1}))=j(P_v)(T).\\)",
      "Under each embedding \\(E\\hookrightarrow\\mathbb C\\) every root of \\(P_v\\) has absolute value \\(q_v^{u/2}\\).",
      "For a property of triples \\((B,N,q)\\), the assertion that it holds locally at every finite place includes the following existence and compatibility requirements.",
      "At \\(v\\nmid\\ell\\), for each \\(\\mathfrak P\\) a lift \\(g\\) must exist. There must be one nilpotent \\(N\\) for that \\(\\mathfrak P\\) such that for every lift \\(g\\), the matrix \\(B=\\rho(g^{-1})\\) satisfies \\(NB=q_vBN\\) and the property holds for \\((B,N,q_v)\\). Inertia sufficiently near the identity must act by matrices \\(\\exp(cN)\\), \\(c\\in E_\\ell\\), and some inertia element must act by such a matrix with \\(c\\ne0\\).",
      "Above \\(\\ell\\), take every \\(e:\\overline F\\hookrightarrow E_\\ell\\) and set \\(K=\\mathbb Q_\\ell(e(F))\\), a finite extension of residue degree \\(f\\). A local realization is any function \\(L:G_{\\mathbb Q_\\ell}\\to\\mathrm{GL}_r(E_\\ell)\\) with \\(L(h)=\\rho(s)\\) whenever \\(he=es\\) for \\(s\\in G_F\\). For each such \\(L\\) the restriction to \\(G_K\\) must be a continuous de Rham representation. A Fontaine Weil–Deligne pair \\((D,N)\\) obtained from semistable periods over a finite normal splitting extension and an element \\(h\\in G_K\\) of geometric Frobenius degree \\(f\\) must exist. The property must hold for every such pair and every such \\(h\\), with \\(B=D(h)\\) and \\(q_v=\\ell^f\\) at the place selected by \\(e\\).",
      "When \\(F\\subset\\overline{\\mathbb Q}\\) we also use the fixed closure \\(\\overline{\\mathbb Q}\\), transporting representations by an arbitrary identification \\(\\overline{\\mathbb Q}\\simeq_F\\overline F\\). The condition at every prolongation requires, at each prime over each finite \\(v\\), both an attached Weil–Deligne pair \\((D,N)\\) and a Weil element \\(\\Phi\\) of degree \\(-1\\). The pair comes from inertia away from \\(\\ell\\) and Fontaine’s construction above \\(\\ell\\). The property must hold for \\((D(\\Phi),N,q_v)\\) for all these choices. Where a single prolongation is specified, we use the chosen prime over \\(v\\)."
    ],
    "parts": [
      {
        "title": "Smooth proper cohomology over \\(p\\)-adic fields",
        "statement": [
          "Over any field a smooth projective scheme of relative dimension \\(d\\) is smooth proper of dimension \\(d\\). Let \\(K/\\mathbb Q_p\\) be finite and \\(X/K\\) smooth proper of dimension \\(d\\). In every degree \\(i\\ge0\\) and for every \\(\\ell\\) there is a cohomological realization. The following conclusions hold for each such \\(\\rho\\).",
          "For \\(\\ell\\ne p\\) take any \\(h\\in G_K\\) of geometric Frobenius degree \\(a>0\\). With \\(q=p^a\\) and \\(B=\\rho(h)\\) there is a nilpotent \\(N\\) such that \\(NB=qBN\\) and \\((B,N)\\) is pure of weight \\(i\\) for \\(q\\). Some inertia element acts as \\(\\exp N\\) and each inertia element sufficiently near the identity acts as \\(\\exp(cN)\\) for some \\(c\\in E_\\ell\\).",
          "For \\(\\ell=p\\) there exists a function \\(L\\) on \\(G_{\\mathbb Q_p}\\) extending \\(\\rho\\). For every such extension only the restriction to \\(G_K\\) is required to be a representation. It is de Rham and becomes semistable on an open subgroup of \\(G_K\\). A Weil–Deligne pair \\((D,N)\\) obtained from semistable periods exists. For every such pair and every \\(h\\in G_K\\) of geometric Frobenius degree \\(a>0\\), the matrix \\(B=D(h)\\) satisfies \\(NB=p^aBN\\) and \\((B,N)\\) is pure of weight \\(i\\) for \\(p^a\\)."
        ]
      },
      {
        "title": "Smooth proper cohomology over number fields",
        "statement": [
          "Let \\(X/F\\) be smooth proper of dimension \\(d\\) over a number field. For every prime \\(\\ell\\) and \\(i\\ge0\\) there exists a cohomological realization. Every such realization is geometric and locally pure of weight \\(i\\) at every finite place.",
          "For \\(F\\subset\\overline{\\mathbb Q}\\) realizations also exist over the fixed closure. For each realization, attached pairs exist at the chosen prolongation of each \\(v\\) and give purity of weight \\(i\\) for every Weil element of degree \\(-1\\). The representation is de Rham under every identification of the closures. At each embedding \\(\\overline{\\mathbb Q}\\hookrightarrow E_\\ell\\) the local representation is de Rham and admits a Weil–Deligne pair from semistable periods. All such pairs satisfy the relation and purity assertion for \\(\\ell=p\\) in every positive geometric Frobenius degree."
        ]
      },
      {
        "title": "Local purity and Frobenius semisimplicity",
        "statement": [
          "Let \\(\\rho\\) be geometric over a number field \\(F\\). Global purity of weight \\(w\\) for one \\(\\iota\\) implies local purity of weight \\(w\\) at every finite place. If \\(\\rho\\) is semisimple, semisimplicity of \\(B\\) holds locally at every finite place without any purity assumption."
        ]
      },
      {
        "title": "Integral weights at exceptional places",
        "statement": [
          "Suppose \\(\\rho\\) is continuous and arithmetic of weight \\(u\\ge0\\). If \\(\\rho\\) is de Rham above \\(\\ell\\) or semisimple, integral purity of weight \\(u\\) holds locally at every finite place, including those in \\(S\\). For \\(F\\subset\\overline{\\mathbb Q}\\) integral purity also holds at every prolongation in the fixed closure."
        ]
      },
      {
        "title": "Unique weight and arithmetic twist",
        "statement": [
          "Let \\(\\rho\\) be geometric of rank \\(r>0\\) over a number field. Suppose it is irreducible or satisfies the condition of equal absolute values. There are \\(w\\in\\mathbb Z\\) and \\(m\\in\\mathbb Z_{\\ge0}\\) such that for every \\(\\iota\\) global purity of weight \\(w'\\) holds exactly when \\(w'=w\\). Writing \\(\\chi_\\ell\\) for the cyclotomic character, we have",
          "=\\(w+2m\\ge0,\\qquad \\chi_\\ell^{-m}\\rho\\ \\text{is arithmetic of weight }w+2m.\\)",
          "At every finite place the same \\(m\\) makes \\(q_v^m\\alpha\\) integral over \\(\\mathbb Z\\) for every eigenvalue \\(\\alpha\\) of the local matrix \\(B\\).",
          "For \\(F\\subset\\overline{\\mathbb Q}\\) the integers may be chosen so that purity of weight \\(w'\\) at every prolongation in the fixed closure holds exactly when \\(w'=w\\). The same integrality bound holds at every prolongation, as does semisimplicity of \\(B\\) if \\(\\rho\\) is semisimple."
        ]
      },
      {
        "title": "Automorphic realization and its constituents",
        "statement": [
          "Let \\(F\\subset\\overline{\\mathbb Q}\\) and let \\(\\rho\\) be geometric of rank \\(r>0\\), irreducible or satisfying the condition of equal absolute values. Let \\(w\\) be its unique global weight. For each \\(\\iota\\) there is an \\(L\\)-algebraic isobaric sum \\(A\\) on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) matching \\(\\rho\\). Thus \\(A\\) is a multiset of cuspidal representations \\(\\pi\\) on \\(\\mathrm{GL}_{r_\\pi}(\\mathbb A_F)\\) with \\(\\sum_{\\pi\\in A}r_\\pi=r\\) and integral infinitesimal exponents at every embedding. At almost every finite \\(v\\) all terms are spherical and the union of their Satake multisets is the spectrum of \\(\\rho(g^{-1})\\) after \\(\\iota\\) for all \\(\\mathfrak P,g\\) over \\(v\\).",
          "The sum is unique among sums matching almost everywhere or satisfying exact compatibility for any assignment of integer weights to their constituents. For \\(A\\) exact compatibility holds with the common weight \\(w\\), as follows.",
          "Each term becomes unitary and tempered on twisting by \\(|\\det|^{w/2}\\). At each finite \\(v\\) attached pairs exist at the chosen prolongation and all have parameter equal after \\(\\iota\\) to that of \\(A\\). At each \\(e:\\overline{\\mathbb Q}\\hookrightarrow E_\\ell\\) the unique Hodge–Tate multiset splits over the terms. Each weight \\(b\\) contributes the pair \\((w-2b,-w/2)\\) to the parameter of its term at \\(\\iota e|_F\\). At a real place the trace of complex conjugation after \\(\\iota\\) is \\(\\mathrm i^w\\) times the trace of the parameter of \\(A\\) at the real Weil element \\(j\\) above conjugation.",
          "Each \\(\\pi\\) admits an irreducible realization \\(\\rho_\\pi\\) with these finite and archimedean comparisons. For \\(v\\nmid\\ell\\) and every prime over \\(v\\), the representation \\(\\pi_v\\) is spherical precisely when \\(\\rho_\\pi\\) is unramified there. For \\(v\\mid\\ell\\) and each embedding above \\(v\\), the criterion is crystallinity at that embedding. At a spherical place there are Hecke parameters whose Satake multiset equals, after \\(\\iota\\), the spectrum of \\(\\rho_\\pi(g^{-1})\\) for every lift away from \\(\\ell\\), or of \\(D(\\Phi)\\) for every Fontaine pair and every \\(\\Phi\\) of degree \\(-1\\) above \\(\\ell\\). Counting all multiplicities, for every \\(s\\in G_F\\) one has",
          "=\\(\\det(TI-\\rho(s))=\\prod_{\\pi\\in A}\\det(TI-\\rho_\\pi(s)).\\)"
        ]
      },
      {
        "title": "Serre factors and the completed \\(L\\)-function",
        "statement": [
          "Let \\(F\\subset\\overline{\\mathbb Q}\\) and let \\(\\rho\\) be geometric of rank \\(r>0\\), irreducible or satisfying the condition of equal absolute values. For each \\(\\iota\\) and the unique global weight \\(w\\) there is a unique system of Serre factors. At every finite \\(v\\) the parameters of all attached pairs at the chosen prolongation give the same inverse Euler factor \\(L_v(s)^{-1}\\) and epsilon factor \\(\\epsilon_v(s)\\) after \\(\\iota\\). For \\(v\\nmid\\ell\\) the characteristic polynomial of \\(\\rho(g^{-1})\\) on inertia invariants is independent of \\(\\mathfrak P,g\\) over \\(v\\). Its roots \\(\\alpha\\) with multiplicity give",
          "=\\(L_v(s)^{-1}=\\prod_\\alpha(1-\\iota(\\alpha)q_v^{-s}).\\)",
          "The Hodge multiset at \\(\\iota e|_F\\) is the Hodge–Tate multiset at \\(e\\) for every \\(e:\\overline{\\mathbb Q}\\hookrightarrow E_\\ell\\). Hodge multisets at conjugate embeddings correspond by \\(b\\mapsto w-b\\). At a real place the middle multiplicities \\(d_+,d_-\\) sum to the number of weights with \\(2b=w\\). They are the dimensions of the \\((-1)^{\\lfloor w/2\\rfloor}\\) and opposite eigenspaces of any complex conjugation there, respectively, each reduced by the number of weights with \\(2b<w\\).",
          "Let \\(\\Gamma_{\\mathbb R}(s)=\\pi^{-s/2}\\Gamma(s/2)\\) and \\(\\Gamma_{\\mathbb C}(s)=2(2\\pi)^{-s}\\Gamma(s)\\). Form \\(\\Gamma_\\infty(s)\\) and \\(\\epsilon_\\infty\\) by multiplying the following local contributions. At a real place they are",
          "=\\(\\Gamma_{\\mathbb R}(s-w/2)^{d_+}\\Gamma_{\\mathbb R}(s-w/2+1)^{d_-}\\prod_{2b<w}\\Gamma_{\\mathbb C}(s-b),\\qquad \\mathrm i^{d_-}\\prod_{2b<w}\\mathrm i^{w-2b+1}.\\)",
          "At a complex place take one of its embeddings and use all its Hodge weights with multiplicities. The contributions are",
          "=\\(\\prod_b\\Gamma_{\\mathbb C}(s-\\min(b,w-b)),\\qquad\\prod_b\\mathrm i^{|w-2b|}.\\)",
          "Put \\(z=s-w/2\\). There exist a finite multiset \\(T\\) of real numbers, \\(C>0\\), \\(|\\eta|=1\\) and an entire function \\(\\Lambda\\) such that for \\(\\operatorname{Re}z>1\\) the product converges and",
          "=\\(\\Lambda(s)=C^{z/2}\\Gamma_\\infty(s)\\prod_{v\\ \\mathrm{finite}}L_v(s)\\prod_{t\\in T}(z-\\mathrm it)(z-1-\\mathrm it).\\)",
          "The shifted gamma factor is a product of \\(\\Gamma_{\\mathbb R}(z+\\mu)\\) with \\(\\operatorname{Re}\\mu\\ge0\\). Almost all finite \\(\\epsilon_v\\) are identically one. All zeros of \\(\\Lambda\\) satisfy \\(\\operatorname{Re}s=(w+1)/2\\), and",
          "=\\(\\Lambda(s)=\\eta\\,\\overline{\\Lambda(w+1-\\bar s)},\\qquad \\eta C^{(w+1)/2-s}=\\epsilon_\\infty\\prod_{v\\ \\mathrm{finite}}\\epsilon_v(s).\\)"
        ]
      }
    ],
    "idea": [
      "The argument starts with projective weight–monodromy. A [cohomological retraction](#X128696N00002) makes smooth proper cohomology a [Galois-stable summand](#X062918N00002) of smooth projective cohomology. For \\(\\ell\\ne p\\) its projector commutes with the inertia operator \\(\\exp N\\), hence with \\(N\\) by the [finite logarithm](#X063441N00001). Restricting \\(N^j\\) and its inverse on the paired weight spaces proves the symmetry for the summand. When \\(\\ell=p\\), [period comparison](#X104495N00007) transports the retraction to Frobenius and monodromy.",
      "For an arithmetic representation the [de Rham theorem](#X128343N00011) treats the semisimple alternative. To test integrality at any \\(v\\), choose another coefficient prime away from \\(v\\). The [companion representation](#X128473N00009) attached to the same isobaric sum inherits the arithmetic polynomials after coefficient comparison. Its roots are integral by [weight–monodromy away from that prime](#X092709N00001). The two local parameters give identical power sums and hence identical root multisets over \\(\\mathbb C\\).",
      "For the positive-rank geometric case, the [geometric weight theorem](#X128343N00014) first supplies a pure twist. At unramified places away from \\(\\ell\\) \\(N=0\\) forces all weights to lie at the center. The [automorphic comparison](#X128422N00001) identifies the weight on each constituent, proving [uniqueness](#X128514N00007) even for two possibly disjoint infinite sets of primes. A [further twist](#X128514N00010) clears denominators, so the arithmetic case gives the uniform integrality bound.",
      "On transport to an arbitrary number field, an inertia correction replaces \\(B\\) by \\(B\\exp(cN)\\). The relation \\(NB=q_vBN\\) makes this a conjugation by \\(\\exp(cN/(q_v-1))\\), fixing \\(N\\). Above \\(\\ell\\) the [period comparison along embeddings](#X128637N00001) gives simultaneous conjugacy in different period bases."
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
    "title": "Finite image, Artin representations and the correspondence for \\(\\mathrm{GL}_n\\)",
    "lead": "Over any number field \\(F\\), finite ramification and zero Hodge–Tate weights characterize continuous \\(\\ell\\)-adic representations of finite image. Their complex realizations correspond to unitary isobaric sums of Artin type on \\(\\mathrm{GL}_n(\\mathbb A_F)\\), with a critical-line assertion for the completed \\(L\\)-functions.",
    "setup": [
      "Let \\(F\\) be a number field, \\(G_F=\\operatorname{Gal}(\\overline F/F)\\), \\(\\ell\\) a prime and \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\), with completion \\(\\mathbb C_\\ell\\). Allow \\(n\\ge0\\). At each finite place \\(v\\) put \\(q_v=\\#\\kappa(v)\\). For each prime \\(\\mathfrak P\\) of \\(\\overline F\\) over \\(v\\), write \\(I_{\\mathfrak P}\\) for inertia and \\(g\\) for any lift of arithmetic Frobenius, acting on residues by \\(x\\mapsto x^{q_v}\\). The Satake comparison uses \\(g^{-1}\\).",
      "An \\(\\ell\\)-adic representation \\(\\rho:G_F\\to\\mathrm{GL}_n(E_\\ell)\\) is finitely ramified if inertia acts trivially at all primes outside a finite set of finite places of \\(F\\). It is geometric if it is continuous, finitely ramified and de Rham above \\(\\ell\\). For an embedding \\(e:\\overline F\\hookrightarrow E_\\ell\\) set \\(K=\\mathbb Q_\\ell(e(F))\\). A local realization at \\(e\\) is a function \\(L:G_{\\mathbb Q_\\ell}\\to\\mathrm{GL}_n(E_\\ell)\\) with \\(L(h)=\\rho(s)\\) whenever \\(s\\in G_F\\) and \\(he=es\\). We use its restriction to \\(G_K\\) for local Hodge theory.",
      "The notation \\(\\operatorname{HT}_e(\\rho)=\\{a_1,\\ldots,a_n\\}\\) for signed Hodge–Tate weights means that there is a basis \\(x_1,\\ldots,x_n\\) of \\(\\mathbb C_\\ell^n\\) such that for every \\(h\\in G_{\\mathbb Q_\\ell}\\) sufficiently near the identity there exists \\(s\\in G_F\\) satisfying",
      "=\\(he=es,\\qquad \\rho(s)h(x_j)=\\chi_\\ell(h)^{-a_j}x_j\\quad(1\\le j\\le n).\\)",
      "Here \\(\\chi_\\ell\\) denotes the cyclotomic character and \\(h\\) acts on each coordinate. In particular \\(\\operatorname{HT}_e(\\rho)=0^{[n]}\\) asks for a basis fixed by this semilinear action. We write \\(a^{[n]}\\) for \\(n\\) copies of \\(a\\).",
      "For the complex correspondence in a fixed closure take \\(F\\subset\\overline{\\mathbb Q}\\) and use \\(G_F=\\operatorname{Gal}(\\overline{\\mathbb Q}/F)\\). An Artin representation is a unitary complex representation \\(r:G_F\\to\\mathrm{GL}_n(\\mathbb C)\\) factoring through a finite Galois quotient. Over an arbitrary closure we allow transport to this model and a change of basis. For a field isomorphism \\(\\iota:E_\\ell\\simeq\\mathbb C\\), let \\(r_\\ell\\) be obtained by applying \\(\\iota^{-1}\\) entrywise.",
      "An isobaric sum \\(A\\) of rank \\(n\\) is a finite multiset of cuspidal automorphic representations \\(\\pi\\) of \\(\\mathrm{GL}_{n_\\pi}(\\mathbb A_F)\\), where \\(n_\\pi>0\\) and \\(\\sum_{\\pi\\in A}n_\\pi=n\\). Rank zero allows the empty sum. A sum is unitary if each term is unitary. In the fixed closure model, Artin type means that all infinitesimal exponents of every term are zero at every embedding. The finite and archimedean parameters of a sum are the direct sums of the constituent parameters.",
      "For arbitrary \\(F\\) and a given local Langlands correspondence, an isobaric family \\(\\Psi\\) consists of the local parameters of a cuspidal multiset, allowing arbitrary real norm twists. Artin type for a family means that \\(\\mathbb C^\\times\\) acts trivially at infinity. A family or sum matches \\(\\rho\\) via \\(\\iota\\) if at almost all finite places the Satake multiset agrees with the spectrum of \\(\\rho(g^{-1})\\) after \\(\\iota\\) for every \\(\\mathfrak P,g\\) there.",
      "Say that \\(\\Psi\\) realizes a continuous complex representation \\(r\\) if at each finite \\(v\\) its monodromy is zero and, for every embedding \\(\\overline F\\hookrightarrow\\overline{F_v}\\) over \\(F\\), its Weil action intertwines with the restriction of \\(r\\). At infinity one likewise requires an intertwiner for every \\(\\theta:\\overline F\\hookrightarrow\\mathbb C\\). A Weil element \\(u\\) corresponds to \\(s\\in G_F\\) when, in the quaternions,",
      "=\\(u\\theta(y)u^{-1}=\\theta(sy)\\qquad (y\\in\\overline F).\\)"
    ],
    "parts": [
      {
        "title": "Local criteria above \\(\\ell\\)",
        "statement": [
          "Let \\(\\rho:G_F\\to\\mathrm{GL}_n(E_\\ell)\\) be continuous, with arbitrary ramification away from \\(\\ell\\). Embeddings \\(e:\\overline F\\hookrightarrow E_\\ell\\) exist, and each admits a local realization. The following conditions are equivalent.",
          "(i) At every prime of \\(\\overline F\\) over \\(\\ell\\) the image of inertia is finite.",
          "(ii) For every \\(e\\) one has \\(\\operatorname{HT}_e(\\rho)=0^{[n]}\\).",
          "(iii) For every \\(e\\) and every local realization all the local Hodge–Tate multisets are \\(0^{[n]}\\), for every embedding of \\(K\\) into \\(E_\\ell\\) over \\(\\mathbb Q_\\ell\\).",
          "(iv) The representation is de Rham above \\(\\ell\\). For every \\(e\\) and every local realization, the identity embedding component of \\(D_{\\mathrm{dR}}(L)\\) has graded dimension \\(n\\) in degree zero and zero in every other degree."
        ]
      },
      {
        "title": "Finite image",
        "statement": [
          "For every continuous \\(\\rho:G_F\\to\\mathrm{GL}_n(E_\\ell)\\) one has",
          "=\\(|\\rho(G_F)|<\\infty\\quad\\Longleftrightarrow\\quad \\rho\\text{ is finitely ramified and }\\operatorname{HT}_e(\\rho)=0^{[n]}\\text{ for every }e.\\)",
          "In particular, finite ramification together with finite inertia images at every prime above \\(\\ell\\) suffices. Every such finite-image representation is semisimple. The criterion requires no semisimplicity hypothesis."
        ]
      },
      {
        "title": "Local reciprocity and Deligne constants",
        "statement": [
          "In the fixed closure model the chosen local Artin map at each finite \\(v\\) sends uniformizers to arithmetic Frobenius and induces the reciprocity isomorphism modulo norms for each finite abelian local extension. Applying it to the Weil reciprocity image of \\(u\\) gives the inverse class of \\(u\\) in the abelianized decomposition group. Weil degrees agree with the powers of residue Frobenius and the chosen Weil Frobenius is inverse to arithmetic Frobenius.",
          "The standard additive character \\(\\psi_v\\) is continuous, nontrivial and trivial on \\(\\mathcal O_v\\). For \\(a\\in F\\) integral away from \\(v\\) it satisfies",
          "=\\(\\psi_v(a)=\\exp\\!\\bigl(-2\\pi\\mathrm i\\operatorname{Tr}_{F/\\mathbb Q}(a)\\bigr).\\)",
          "The chosen additive Haar measure gives \\(\\mathcal O_v\\) mass \\(q_v^{-n(\\psi_v)/2}\\), where \\(n(\\psi_v)\\) is the largest \\(j\\) such that \\(\\psi_v\\) is trivial on \\(\\mathfrak p_v^{-j}\\). For any continuous nontrivial additive character and Haar measure, Deligne’s local constants are nonzero, invariant under conjugacy and multiplicative for direct sums. They scale by \\(c^m\\) under measure scaling by \\(c>0\\) in dimension \\(m\\), satisfy induction in virtual dimension zero for trace-compatible characters and obey Tate’s formula in dimension one."
        ]
      },
      {
        "title": "Local Langlands parameters",
        "statement": [
          "In the fixed closure model the chosen local Langlands maps for \\(\\mathrm{GL}_m(F_v)\\) at finite places give dimension-preserving bijections between isomorphism classes of irreducible smooth representations and Weil–Deligne parameters. They respect reindexing and transport between conjugate local fields. In rank one the map uses Weil reciprocity. A twist through the determinant tensors the parameter with the associated character. Central characters correspond to determinants and contragredients to duals.",
          "Let two irreducible smooth representations of positive ranks be generic for the same nontrivial continuous additive character. Whenever the inverse \\(L\\)-factors of the pair and its dual and the pair epsilon factor are given, they equal the inverse \\(L\\)-factors of the tensor parameter and its dual and the epsilon factor of the tensor parameter, respectively.",
          "In positive rank the supercuspidals correspond precisely to single blocks of length one. The segment quotient of \\(d\\) copies of such a block with the negative half-sum twists gives one block of length \\(d\\). If no earlier segment precedes a later one in the Zelevinsky order, an irreducible quotient of normalized induction from single blocks has their multiset as parameter."
        ]
      },
      {
        "title": "Complex Artin correspondence",
        "statement": [
          "For \\(F\\subset\\overline{\\mathbb Q}\\) the chosen finite components and archimedean parameters are realized by the corresponding cusp forms. The Artin representations up to isomorphism correspond bijectively to the unitary isobaric sums of Artin type, preserving rank. A sum consists of one term precisely for an irreducible representation. Agreement of finite parameters almost everywhere determines the sum even among all unitary sums.",
          "For a corresponding pair \\((r,A)\\) the parameter of \\(A\\) at every finite \\(v\\), for each choice of prime over \\(v\\), is the restriction of \\(r\\) to the Weil group with monodromy zero. The inverse Euler factors and the epsilon factors on both sides agree. At a complex place the parameter is trivial of dimension \\(n\\). At a real place \\(w\\) complex conjugations \\(c_w\\) exist, and the parameter consists of \\(p_w\\) trivial and \\(m_w\\) sign characters, where \\(p_w,m_w\\) are the dimensions of the \\(+1,-1\\) eigenspaces of \\(r(c_w)\\) for any such conjugation.",
          "In particular a unitary cuspidal representation of rank two with exponents \\(\\{0,0\\}\\) everywhere at infinity corresponds to an irreducible Artin representation. At each real place \\(w\\) the two real characters coincide if \\(\\det r(c_w)=1\\), and one is trivial and the other sign if \\(\\det r(c_w)=-1\\)."
        ]
      },
      {
        "title": "Spherical places and roots of unity",
        "statement": [
          "Let \\((r,A)\\) correspond over the fixed closure. All terms of \\(A\\) are spherical at almost every finite place. At each \\(v\\) they are all spherical exactly when \\(r(I_{\\mathfrak P})=1\\). In that case each term has Hecke parameters and the union of the Satake multisets with multiplicities is the spectrum of \\(r(g^{-1})\\).",
          "For each unitary sum \\(A\\) of Artin type one integer \\(M>0\\) works at all places. Every Satake value at a spherical place is an \\(M\\)-th root of unity. At each finite \\(v\\), including ramified places, there is a multiset \\(B_v\\) of \\(M\\)-th roots of unity such that",
          "=\\(P_v(s)=L_v(A,s)^{-1}=\\prod_{\\alpha\\in B_v}(1-\\alpha q_v^{-s}).\\)"
        ]
      },
      {
        "title": "Artin conductors and the completed \\(L\\)-function",
        "statement": [
          "Let \\(r\\) be any Artin representation in the fixed closure model. Set \\(b=\\dim(\\mathbb C^n)^{G_F}\\), let \\(P_v(s)\\) be its inverse Euler factor and use \\(p_w,m_w\\) for its real signatures. There are nonnegative integral Artin conductor exponents \\(a_v\\) of finite support. At each \\(v\\) there exists a finite Galois extension of \\(F\\) on which the corresponding inertia action becomes trivial. The Artin character formula gives \\(a_v\\) over every such extension. Put",
          "=\\(C=|\\operatorname{disc}F|^n\\prod_{v\\ \\mathrm{finite}}q_v^{a_v},\\qquad \\mu=\\bigsqcup_{w\\ \\mathrm{real}}(0^{[p_w]}\\sqcup1^{[m_w]})\\sqcup\\bigsqcup_{w\\ \\mathrm{complex}}(0^{[n]}\\sqcup1^{[n]}).\\)",
          "Write \\(\\Gamma_{\\mathbb R}(s)=\\pi^{-s/2}\\Gamma(s/2)\\). There exist entire functions \\(f,\\Lambda\\) and a constant \\(\\eta\\) of modulus one such that for \\(\\operatorname{Re}s>1\\) the product converges and",
          "=\\(\\prod_{v\\ \\mathrm{finite}}P_v(s)^{-1}=\\frac{f(s)}{(s-1)^b}=\\frac{\\Lambda(s)}{C^{s/2}(s(s-1))^b\\prod_{\\alpha\\in\\mu}\\Gamma_{\\mathbb R}(s+\\alpha)}.\\)",
          "On each closed vertical strip \\(f\\) has polynomial growth, and \\(f\\) is nonzero for \\(\\operatorname{Re}s>1/2\\). Every zero of \\(\\Lambda\\) lies on \\(\\operatorname{Re}s=1/2\\). All but finitely many finite epsilon factors are identically one, and",
          "=\\(\\Lambda(s)=\\eta\\,\\overline{\\Lambda(1-\\bar s)},\\qquad \\eta C^{1/2-s}=\\prod_{w\\ \\mathrm{real}}\\mathrm i^{m_w}\\prod_{v\\ \\mathrm{finite}}\\epsilon_v(s).\\)"
        ]
      },
      {
        "title": "Comparison with a prescribed sum",
        "statement": [
          "For \\(F\\subset\\overline{\\mathbb Q}\\) there exist identifications \\(\\overline{\\mathbb Q}\\simeq_F\\overline F\\), embeddings \\(\\overline{\\mathbb Q}\\hookrightarrow E_\\ell\\) and isomorphisms \\(\\iota:E_\\ell\\simeq\\mathbb C\\). For any such choices, any sum \\(A\\) and any continuous complex \\(r\\) on \\(\\operatorname{Gal}(\\overline F/F)\\), complex correspondence with \\(A\\) up to change of basis and identification of closures is equivalent to \\(\\ell\\)-adic correspondence of \\(r_\\ell\\) with \\(A\\).",
          "Here \\(\\ell\\)-adic correspondence requires a geometric semisimple representation, \\(L\\)-algebraicity of \\(A\\) (integral infinitesimal exponents), matching almost everywhere and, at each finite place, existence of attached Weil–Deligne pairs, all Frobenius-semisimple and giving the prescribed parameter after \\(\\iota\\). It includes exact compatibility for some integer weights on the constituents, with Hodge–Tate and real sign comparisons, and factorization of every characteristic polynomial into those of the corresponding irreducible realizations.",
          "For any \\(\\rho\\) corresponding to \\(A\\) in this \\(\\ell\\)-adic sense the following are equivalent.",
          "(i) The sum \\(A\\) is unitary of Artin type.",
          "(ii) One has \\(\\rho=r_\\ell\\) for a complex representation \\(r\\) corresponding to \\(A\\).",
          "(iii) The image of \\(\\rho\\) is finite.",
          "(iv) After transport to the fixed closure the Hodge–Tate multiset of \\(\\rho\\) is \\(0^{[n]}\\) at every embedding.",
          "For arbitrary continuous \\(\\rho\\) the same equivalence holds if (i) asks for the existence of a unitary sum of Artin type corresponding to \\(\\rho\\) in the \\(\\ell\\)-adic sense, (ii) asks for the existence of both \\(r\\) and its corresponding sum, and (iv) requires finite ramification as well as zero weights."
        ]
      },
      {
        "title": "Local comparisons over arbitrary number fields",
        "statement": [
          "Let \\(F\\) be any number field and take any compatible local Artin maps, epsilon factors and Langlands correspondences. If the family of a sum \\(A\\) realizes a continuous complex \\(r\\), then for each \\(v\\) and \\(\\mathfrak P\\) all terms admit Satake parameters precisely when \\(r(I_{\\mathfrak P})=1\\). For every choice of these parameters their multiset union is the spectrum of \\(r(g^{-1})\\) for every lift \\(g\\).",
          "If a unitary sum gives a family \\(\\Psi\\) of Artin type, one integer \\(M>0\\) bounds the orders in the sense that \\(\\alpha^M=1\\) for every value in every such choice of Satake parameters at every finite place. At each finite \\(v\\) there is a multiset \\(B_v\\) of \\(M\\)-th roots of unity such that for every auxiliary choice defining the inverse local factor one has",
          "=\\(L_v(\\Psi,s)^{-1}=\\prod_{\\alpha\\in B_v}(1-\\alpha q_v^{-s}).\\)"
        ]
      },
      {
        "title": "Change of coefficients over arbitrary number fields",
        "statement": [
          "Let \\(F\\) be any number field with any compatible local Artin maps, epsilon factors and Langlands correspondences. Fix \\(\\iota:E_\\ell\\simeq\\mathbb C\\). Every continuous complex \\(r\\) gives a geometric semisimple \\(r_\\ell\\). An isobaric family \\(\\Psi\\) realizes \\(r\\) exactly when it matches \\(r_\\ell\\) via \\(\\iota\\).",
          "For any geometric semisimple \\(\\rho\\) matching an isobaric family \\(\\Psi\\) via \\(\\iota\\), the following are equivalent.",
          "(i) The family is of Artin type and admits a presentation with zero real shifts.",
          "(ii) There exists a continuous complex \\(r\\) realized by \\(\\Psi\\) with \\(\\rho=r_\\ell\\).",
          "(iii) The image of \\(\\rho\\) is finite.",
          "(iv) One has \\(\\operatorname{HT}_e(\\rho)=0^{[n]}\\) for every \\(e\\)."
        ]
      }
    ],
    "idea": [
      "The [local Sen criterion](#X128537N00009) combines bases of weight zero at all coefficient embeddings after restriction of scalars to \\(\\mathbb Q_\\ell\\). It gives trivial inertia on an open subgroup. Conversely, finite inertia becomes trivial over a finite extension. The unramified restriction is crystalline of weight zero and the de Rham condition descends. Comparing the local and global inertia groups gives [the four equivalent conditions](#X128792N00010).",
      "Finite ramification enters the [global trace argument](#X069567N00002). Conductor bounds and Frobenius density yield finite sets of traces for auxiliary representations. Near the identity, trace constancy forces unipotence. To handle extensions between constituents, the open kernel argument applies this to translation on spaces of matrix coefficients. Successive translation differences reduce the question to continuous additive characters of the relevant open quotient, which vanish. Thus the kernel is open even without semisimplicity.",
      "The [complex correspondence](#X101605N00023) uses the global parameter group. Pullback along its Galois projection gives the sum associated to an Artin representation. Conversely the cuspidal Artin type criterion gives factorization through a finite Galois quotient. The exponent of the image bounds the orders of Frobenius eigenvalues also on inertia invariants, giving [one exponent at all places](#X101605N00025). In the [completion theorem](#X101605N00024), the trivial constituent occurs \\(b\\) times, accounting for the two polar factors.",
      "Changing coefficients on a finite quotient preserves continuity. The [comparison of realizations](#X128560N00007) upgrades matching almost everywhere to the full correspondence. In the reverse direction, when all Hodge–Tate weights are zero, a constituent of weight \\(w\\) has archimedean pairs \\((w,-w/2)\\) at every embedding. Conjugation changes the first coordinate to \\(-w\\), forcing \\(w=0\\). This yields unitarity and Artin type. The [transport to arbitrary number fields](#X129213N00001) preserves the inertia tests and the inverse Frobenius convention."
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
    "title": "Tate modules and cuspidal representations of \\(\\mathrm{GL}_n\\) of weight one",
    "lead": "Over a number field \\(K\\), simple abelian varieties with a character of the endomorphism centre classify irreducible \\(\\ell\\)-adic representations of \\(G_K\\) of Weil weight one and cusp forms on \\(\\mathrm{GL}_n(\\mathbb A_K)\\) with infinitesimal characters supported on \\(\\{\\pm 1/2\\}\\).",
    "setup": [
      "Let \\(K\\) be a number field, \\(\\overline K\\) an algebraic closure, \\(G_K=\\operatorname{Gal}(\\overline K/K)\\) and \\(\\mathbf A_K\\) the adèle ring. At a finite place \\(v\\) write \\(q_v\\) for the residue cardinality, \\(I_v\\) for inertia and \\(F_v\\) for a lift of the \\(q_v\\)-power map. The local Galois conditions are imposed for every choice of prime above \\(v\\) and every such lift. Almost everywhere means outside a finite set of finite places.",
      "For a prime \\(\\ell\\), a rational Tate module \\(V_\\ell A\\) of an abelian variety \\(A/K\\) is given in coordinates by a finite-dimensional \\(\\mathbf Q_\\ell\\)-representation \\(\\rho\\) of \\(G_K\\) and an equivariant additive map \\(p_A\\) onto \\(A[\\ell^\\infty]\\bigl(\\overline K\\bigr)\\) with kernel the standard \\(\\mathbf Z_\\ell\\)-lattice. We use \\(F_v\\) on Tate modules and \\(F_v^{-1}\\) on their duals. Write \\(H^1_\\ell(X)=H^1_{\\mathrm{et}}(X_{\\overline K},\\mathbf Q_\\ell)\\) and take subquotients after extending scalars to \\(\\overline{\\mathbf Q}_\\ell\\).",
      "A [pair](#X004010N00013) \\(P=(A,\\varphi)\\) consists of a nonzero abelian variety simple over \\(K\\) and a unital ring map from the centre of \\(\\operatorname{End}_K(A)\\) into \\(\\overline{\\mathbf Q}_\\ell\\) or \\(\\mathbf C\\). An isogeny of pairs is a \\(K\\)-isogeny \\(u\\colon A\\to A'\\) satisfying \\(\\varphi(e)=\\varphi'(e')\\) whenever \\(ue=e'u\\) for central endomorphisms. For a complex pair put \\(E=\\mathbf Q(\\varphi(e)\\mid e\\text{ central})\\). When \\(E\\) is a number field, the index of \\(P\\) means a positive integer \\(d\\) satisfying \\(\\operatorname{rank}_{\\mathbf Z}\\operatorname{End}_K(A)=d^2[E:\\mathbf Q]\\).",
      "A [Tate constituent](#X004010N00027) of an \\(\\ell\\)-adic pair is a continuous irreducible \\(\\overline{\\mathbf Q}_\\ell\\)-representation \\(t\\) of \\(G_K\\) for which, with some Tate coordinates and multiplicity \\(d>0\\),",
      "=\\(\\big(V_\\ell A\\otimes_{\\mathbf Q_\\ell}\\overline{\\mathbf Q}_\\ell\\big)_\\varphi\\simeq t^{\\oplus d}.\\)",
      "The subscript means the simultaneous eigenspace where every operator inducing a central endomorphism \\(e\\) on torsion acts by \\(\\varphi(e)\\). A representation \\(t\\) is [Weil of weight one](#X006800N00001) if there is one number field \\(M\\subset\\overline{\\mathbf Q}_\\ell\\) such that, at almost every \\(v\\), inertia acts trivially, \\(\\det(X-t(F_v))\\) lies in \\(\\mathcal O_M[X]\\) and every root under every complex embedding of \\(M\\) has modulus \\(\\sqrt{q_v}\\).",
      "On the cohomological side, geometric means continuous, unramified almost everywhere and de Rham. Given a field isomorphism \\(\\iota\\colon\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\), the [purity condition](#X128572N00013) of weight one on \\(R\\) asks that at infinitely many \\(v\\) every eigenvalue of \\(R(F_v^{-1})\\) have modulus \\(\\sqrt{q_v}\\) under \\(\\iota\\). Hodge–Tate weights use the convention that the cyclotomic character \\(\\chi_\\ell\\) has weight \\(-1\\).",
      "Consider complex cusp forms \\(f\\) on \\(\\mathrm{GL}_n(\\mathbf A_K)\\), \\(n>0\\), with Satake multisets \\(\\alpha_v\\) almost everywhere and infinitesimal character multisets \\(l_\\tau\\) supported on \\(\\{\\pm1/2\\}\\) at each embedding \\(\\tau\\colon K\\hookrightarrow\\mathbf C\\). Write \\(m_\\tau\\) for the multiplicity of \\(-1/2\\) in \\(l_\\tau\\). Forms are in the same Satake class when their multisets \\(\\alpha_v\\) agree almost everywhere. Put",
      "=\\(P_v(X)=\\prod_{\\alpha\\in\\alpha_v}(X-\\sqrt{q_v}\\,\\alpha).\\)",
      "To [characterise the match](#X004010N00028) of \\(P\\) with \\(f\\), require polynomials over \\(E\\) equal to \\(P_v\\) almost everywhere and, for each \\(\\ell\\) and \\(\\lambda\\colon E\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\), a constituent for \\(\\lambda\\varphi\\) unramified with these Frobenius polynomials under \\(\\lambda\\) almost everywhere. This last exceptional set may depend on \\(\\ell\\) and \\(\\lambda\\).",
      "The assertions over arbitrary \\(K\\) concerning first cohomology and parameter families hold for any [system of Artin maps, epsilon factors and local Langlands correspondences](#X009186N00072) satisfying the local correspondence axioms. A rank \\(n\\) family \\(\\Psi\\) specifies finite Weil–Deligne parameters and archimedean Weil parameters for \\(\\mathrm{GL}_n\\). An isobaric family is a direct sum of cuspidal families. It represents \\(f\\) if almost everywhere it is unramified and each Weil element of degree \\(-1\\) has eigenvalue multiset \\(\\sqrt{q_v}\\,\\alpha_v\\). Family isomorphism means isomorphism at every finite place and every archimedean embedding.",
      "A model of \\(K\\) is an isomorphism \\(k\\simeq K\\) with \\(k\\) a number field inside \\(\\overline{\\mathbf Q}\\). Galois representations are transported by an extension to the algebraic closures. In assertions over a fixed \\(k\\subset\\overline{\\mathbf Q}\\), write \\(H\\) for any full dual Tate module after extension of scalars and transport to \\(\\operatorname{Gal}(\\overline{\\mathbf Q}/k)\\). For a unitary cuspidal representation \\(\\pi\\) of \\(\\mathrm{GL}_n(\\mathbf A_k)\\) write \\(\\pi^{\\mathrm m}=\\pi\\otimes|\\det|^{-1/2}\\). Say that \\(\\pi\\) matches a complex pair if it has the indicated infinitesimal characters and its Satake multisets match the pair by the same test as for \\(f\\)."
    ],
    "parts": [
      {
        "title": "Tate modules and the Galois classification",
        "statement": [
          "For every abelian variety \\(A/K\\) of dimension \\(g\\) and every prime \\(\\ell\\), [rational Tate modules](#X006799N00014) exist. They have rank \\(2g\\), are semisimple and have Galois commutant equal to the \\(\\mathbf Q_\\ell\\)-span of the operators induced by \\(K\\)-endomorphisms. One can choose integral matrices of size \\(2g\\) for all these endomorphisms, simultaneously realising their actions in suitable continuous Tate modules for every \\(\\ell\\).",
          "Every \\(\\ell\\)-adic pair has a constituent. A continuous finite-dimensional \\(\\overline{\\mathbf Q}_\\ell\\)-representation of \\(G_K\\) is a finite direct sum of Tate constituents of pairs if and only if it is semisimple and Weil of weight one. Its list of pairs, with repetitions, is unique up to permutation and isogeny."
        ]
      },
      {
        "title": "Isogeny classes, Satake classes and multiplicities",
        "statement": [
          "Isogeny is an equivalence relation on complex pairs over \\(K\\). Matching gives a bijective [correspondence](#X006800N00008) of these isogeny classes with the Satake classes of the cusp forms \\(f\\) described above. Whenever \\((A,\\varphi)\\) matches \\(f\\), there is one finite exceptional set outside which \\(P_v\\in E[X]\\) and, for every \\(\\ell\\) with \\(v\\nmid\\ell\\) and every \\(\\lambda\\colon E\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\), all constituents for \\(\\lambda\\varphi\\) are unramified with polynomial \\(\\lambda P_v\\).",
          "The field \\(E\\) is a totally real or CM number field. A subfield of \\(\\mathbf C\\) contains \\(E\\) precisely when it contains \\(\\sqrt{q_v}\\sum_{\\alpha\\in\\alpha_v}\\alpha\\) almost everywhere. Every complex pair has an index \\(d>0\\), so",
          "=\\(\\operatorname{rank}_{\\mathbf Z}\\operatorname{End}_K(A)=d^2[E:\\mathbf Q].\\)",
          "For any matching form of rank \\(n\\) all the indicated constituents have dimension \\(n\\) and multiplicity \\(d\\). With \\(A_\\tau\\) denoting base change along \\(\\tau\\), one has",
          "=\\(d\\mid n,\\qquad 2\\dim A=nd[E:\\mathbf Q],\\qquad\\dim_{\\mathbf C}\\operatorname{Lie}(A_\\tau)_\\varphi=d\\,m_\\tau.\\)",
          "Replacing \\(\\varphi\\) by its complex conjugate inverts the Satake parameters almost everywhere. Each real embedding of \\(K\\) extends to an embedding of \\(\\overline K\\) realising some \\(c\\in G_K\\) as complex conjugation. If \\(K\\) has a real place then \\(2d\\mid n\\) and \\(\\operatorname{tr}t(c)=0\\) for every complex conjugation \\(c\\) and every such constituent \\(t\\)."
        ]
      },
      {
        "title": "First cohomology and Hodge–Tate weights",
        "statement": [
          "For each \\(\\ell\\) one can choose [bases of first étale cohomology](#X128749N00006) simultaneously for all abelian varieties \\(A/K\\) and all Tate coordinates. For \\(\\sigma\\in G_K\\) the matrix on \\(H^1_\\ell(A)\\) is \\(\\rho(\\sigma^{-1})^\\top\\). For every homomorphism \\(u\\colon A\\to B\\) over \\(K\\) and Tate coordinates on both varieties there is a matrix \\(M\\) over \\(\\mathbf Q_\\ell\\) satisfying",
          "=\\(p_B(Mx)=u(p_A(x))\\quad\\text{for all }x,\\qquad [u^*\\colon H^1_\\ell(B)\\to H^1_\\ell(A)]=M^\\top.\\)",
          "For every \\(\\ell,\\iota\\) an irreducible representation \\(R\\) of \\(G_K\\) over \\(\\overline{\\mathbf Q}_\\ell\\) occurs as a subquotient of \\(H^1_\\ell(X)\\) for some smooth projective variety over \\(K\\), with no restriction on its dimension, if and only if one can take \\(X\\) to be a simple abelian variety over \\(K\\). [Equivalently](#X128749N00009), \\(R\\) is geometric, pure of weight one for \\(\\iota\\) and has Hodge–Tate weights in \\(\\{0,1\\}\\) at every embedding. A continuous irreducible \\(t\\) is a Tate constituent if and only if its dual \\(R=t^\\vee\\) satisfies this combined criterion."
        ]
      },
      {
        "title": "Cuspidal families and archimedean parameters",
        "statement": [
          "Every cusp form \\(f\\) with the indicated infinitesimal characters has a representing family \\(\\Psi\\) of its rank. [Precisely the families that occur](#X128749N00010) are those of cuspidal representations of \\(\\mathrm{GL}_n(\\mathbf A_K)\\) whose central character has modulus \\(|\\cdot|^{-n/2}\\) and whose nonzero archimedean weight spaces at every \\(\\tau\\) have labels \\((l,u)\\) satisfying",
          "=\\(u+l/2\\in\\{0,-1\\}.\\)",
          "At least one such family exists over each \\(K\\). Whenever \\(\\Psi\\) represents \\(f\\), their ranks agree. Among isobaric families of that rank, the families representing \\(f\\) are exactly those isomorphic to \\(\\Psi\\). The forms represented by \\(\\Psi\\) are exactly those in the Satake class of \\(f\\). For each \\(\\tau\\) the dimensions of the weight spaces labelled \\((1,-1/2)\\) and \\((-1,-1/2)\\) are the multiplicities of \\(1/2\\) and \\(-1/2\\), respectively, in \\(l_\\tau\\).",
          "Every complex pair determines such a [cuspidal family](#X128689N00006), unique up to isomorphism in its rank, and [every such family arises](#X128689N00008). The pairs determining a given family constitute a single isogeny class. If \\(\\Psi\\) represents \\(f\\), a pair belongs to \\(\\Psi\\) exactly when it matches \\(f\\)."
        ]
      },
      {
        "title": "Local factors and Galois comparison",
        "statement": [
          "For any complex pair \\((A,\\varphi)\\) matching a form \\(f\\) of rank \\(n\\) and any family \\(\\Psi\\) representing \\(f\\), the [relation with the pair](#X128689N00003) gives a single system of [weight one factors](#X128689N00001) over \\(E\\). For every \\(\\ell,\\iota\\), constituents for \\(\\iota^{-1}\\varphi\\) exist. All have rank \\(n\\) and multiplicity equal to the index of the pair. Their duals satisfy the comparison below with these factors.",
          "For any abelian variety \\(A/K\\), one has the same conclusions on factors and comparison for a rank \\(n=2\\dim A\\) isobaric family \\(\\Psi\\), with coefficient field \\(\\mathbf Q\\) in place of \\(E\\). The Galois representations in this case are all realisations of \\(H^1_\\ell(A)\\) after scalar extension, for every \\(\\ell,\\iota\\).",
          "The factors are those of an algebraic isobaric family of central exponent \\(-1/2\\) and pole multiplicity zero. They include the prescribed epsilon factors and Hodge types in \\(\\{0,1\\}\\). The gamma factor is \\(\\Gamma_{\\mathbf C}(s)^m\\) with \\(2m=n[K:\\mathbf Q]\\). Each inverse finite factor is a polynomial over the indicated coefficient field in \\(q_v^{-s}\\) of the form",
          "=\\(\\prod_\\beta(1-\\beta q_v^{-s}),\\qquad \\beta\\text{ an algebraic integer},\\qquad |\\beta|^2\\in\\{1,q_v\\}.\\)",
          "For the shift \\(s\\mapsto s+1/2\\), the [analytic conclusions](#X128572N00016) include entire continuation of order at most one for the finite part and the completion. The completion decays rapidly in vertical strips in positive rank and all its zeros lie on \\(\\Re s=1/2\\). The finite part satisfies the Lindelöf bound, is nonzero for \\(\\Re s>1/2\\) and belongs to the Selberg class with degree \\(n[K:\\mathbf Q]\\) and the same gamma and conductor data.",
          "In the [Galois comparison](#X128632N00003), the representation is geometric and pure of weight one for \\(\\iota\\). Its Frobenius eigenvalues under \\(\\iota\\) agree almost everywhere with those of an isobaric family of the same rank exactly when that family is isomorphic to \\(\\Psi\\). Irreducibility is equivalent to cuspidality of \\(\\Psi\\). The given factors are its unique Serre factors and the Tate multiplicity is zero.",
          "For every model \\(k\\simeq K\\) and every compatible identification of the closures, the transported representation admits an isobaric match with [local compatibility](#X128632N00002). This includes agreement of finite parameters after Frobenius semisimplification, weight–monodromy purity at every finite place and equality of the Artin conductor with the conductor of the completion."
        ]
      },
      {
        "title": "Modularity and reduction of arbitrary abelian varieties",
        "statement": [
          "Every abelian variety \\(A/K\\) of dimension \\(g\\) is smooth projective and admits an [isobaric family](#X128749N00003) \\(\\Psi\\) of rank \\(2g\\) with weight one factors over \\(\\mathbf Q\\), pole multiplicity zero and Hodge multiset \\(0^g,1^g\\) at every embedding. Its conductor-normalised completion satisfies \\(\\Lambda_0(s)=\\pm\\Lambda_0(2-s)\\) with a fixed sign.",
          "For every \\(\\ell,\\iota\\), each full dual Tate module after scalar extension realises \\(H^1_\\ell(A)\\) and matches \\(\\Psi\\). It is its own semisimplification. Every semisimplification and every first cohomology realisation satisfies the full Galois comparison for \\(\\Psi\\) and its weight one factors. For every field model and identification of closures, each such cohomology realisation admits a compatible isobaric sum for every \\(\\iota\\), with the transported Weil–Deligne representations themselves isomorphic to the finite parameters.",
          "The [cohomological factors](#X128632N00004) in degree one have pole multiplicity zero. They give integral local polynomials, with the prescribed Frobenius roots at good places. For every projective embedding they give the Hodge decomposition with first Betti number \\(2g\\) and the indicated Hodge multiset. These assertions are compatible with transport to each field model.",
          "At every finite \\(v\\), good reduction of \\(A\\) in the abelian scheme sense is equivalent both to the existence of a smooth projective model of relative dimension \\(g\\) over \\(\\mathcal O_{K,v}\\) and to unramifiedness of \\(\\Psi_v\\). Good reduction after a finite extension at some place over \\(v\\) is equivalent to vanishing of the monodromy operator \\(N_v\\). For every first cohomology realisation on every model, good reduction is equivalent to trivial inertia if \\(v\\nmid\\ell\\) and to crystallinity at each embedding above \\(v\\) if \\(v\\mid\\ell\\).",
          "Both parameter criteria for reduction hold also for every family attached to a complex pair on \\(A\\). In that case, the dual of every Tate constituent of \\(A\\) for any central character is a subquotient of every first cohomology realisation of \\(A\\) over the same coefficients."
        ]
      },
      {
        "title": "Unitary representations over a fixed field model",
        "statement": [
          "Let \\(k\\) be any number field in \\(\\overline{\\mathbf Q}\\). Each Satake class of the forms \\(f\\) over \\(k\\) determines a unique unitary cuspidal representation \\(\\pi\\) of \\(\\mathrm{GL}_n(\\mathbf A_k)\\) by agreement of Satake parameters almost everywhere. Precisely the unitary cuspidal representations with infinitesimal characters supported on \\(\\{\\pm1/2\\}\\) occur. Rank, infinitesimal characters and matching with complex pairs are preserved. Every complex pair over \\(k\\) matches a unique such \\(\\pi\\).",
          "The [comparison choices](#X078221N00016) exist. One may identify \\(\\overline{\\mathbf Q}\\) over \\(k\\) with an algebraic closure of \\(k\\) and choose a prime and Frobenius lift over each finite \\(v\\). For each \\(\\ell\\) there are field isomorphisms \\(j\\colon\\mathbf C\\simeq\\overline{\\mathbf Q}_\\ell\\). Every composite \\(j\\tau\\) with \\(\\tau\\colon k\\hookrightarrow\\mathbf C\\) extends to \\(\\overline{\\mathbf Q}\\). Embeddings \\(\\overline{\\mathbf Q}\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\) inducing \\(v\\) exist precisely for \\(v\\mid\\ell\\).",
          "For each complex pair \\((A,\\varphi)\\) over \\(k\\) and each prime \\(\\ell\\), embeddings \\(\\lambda\\colon E\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\) exist. Every \\(\\lambda\\) extends to such a \\(j\\) and there is a Tate constituent for \\(\\lambda\\varphi\\) with multiplicity equal to the index of the pair."
        ]
      },
      {
        "title": "Compatibility at every finite place",
        "statement": [
          "Let \\(k\\subset\\overline{\\mathbf Q}\\) be a number field and let the complex pair \\((A,\\varphi)\\) of index \\(d\\) match the unitary cuspidal representation \\(\\pi\\) of rank \\(n\\) over \\(k\\). For every prime \\(\\ell\\), embedding \\(\\lambda\\colon E\\hookrightarrow\\overline{\\mathbf Q}_\\ell\\) and identification of closures over \\(k\\), let \\(R\\) denote the transported dual of any constituent for \\(\\lambda\\varphi\\). It is de Rham of rank \\(n\\) with weights \\(0^{n-m_\\tau},1^{m_\\tau}\\) at every extension of \\(j\\tau\\) for any \\(j\\colon\\mathbf C\\simeq\\overline{\\mathbf Q}_\\ell\\) extending \\(\\lambda\\). Here \\(m_\\tau\\) is computed from \\(\\pi\\).",
          "At [every finite place](#X078221N00010) \\(v\\) there is a polynomial \\(B_v\\in\\mathcal O_E[T]\\), independent of these choices, such that",
          "=\\(L_v(\\pi^{\\mathrm m},s)^{-1}=B_v(q_v^{-s}),\\qquad\\lambda B_v(T)=\\det(1-T R(F_v^{-1})\\mid R^{I_v})\\quad(v\\nmid\\ell).\\)",
          "When \\(\\pi_v\\) is spherical, the scaled Satake polynomial \\(P_v\\) formed from its actual Satake parameters lies in \\(\\mathcal O_E[X]\\) and gives the unramified polynomial of \\(R\\) under \\(\\lambda\\) whenever \\(v\\nmid\\ell\\). At all finite places, including \\(v\\mid\\ell\\), the [Weil–Deligne representation](#X078221N00011) of \\(R\\) exists and agrees via each such \\(j\\) with the Frobenius semisimple parameter of \\(\\pi^{\\mathrm m}_v\\). Conjugating \\(\\varphi\\) by any automorphism of \\(\\mathbf C\\) preserves the rank of the matching representation and conjugates its motivic parameters.",
          "For either \\(R\\) or any full dual Tate module \\(H\\) of \\(A\\), sphericity of \\(\\pi_v\\) is equivalent to trivial inertia if \\(v\\nmid\\ell\\), and to crystallinity at each embedding over \\(v\\) if \\(v\\mid\\ell\\). The corresponding tests for a nonzero Iwahori fixed vector are unipotent inertia and semistability, respectively. If \\(a_v\\) is the Artin exponent of \\(\\pi_v\\), the exponent of every \\(H\\) is \\(d[E:\\mathbf Q]a_v\\), independently of coefficient identification."
        ]
      },
      {
        "title": "The completed Hasse–Weil product",
        "statement": [
          "For any number field \\(k\\subset\\overline{\\mathbf Q}\\) and any abelian variety \\(A/k\\) of dimension \\(g\\), there are [integral polynomials](#X078221N00013) \\(Q_v\\in\\mathbf Z[T]\\) and an isobaric sum \\(\\Pi\\) of rank \\(2g\\) over \\(k\\). For every finite \\(v\\), all \\(s\\in\\mathbf C\\) and all full dual Tate modules \\(H\\), one has",
          "=\\(L_v(\\Pi,s)^{-1}=Q_v(q_v^{-s}),\\qquad Q_v(T)=\\det(1-T H(F_v^{-1})\\mid H^{I_v})\\quad(v\\nmid\\ell).\\)",
          "If \\(A\\) underlies a complex pair \\((A,\\varphi)\\) of index \\(d\\), let \\(\\pi_\\psi\\) match \\((A,\\psi\\varphi)\\) for each embedding \\(\\psi\\colon E\\hookrightarrow\\mathbf C\\). For any choice of integral polynomials giving these inertia determinants, at every finite \\(v\\) and for all \\(s\\),",
          "=\\(Q_v(q_v^{-s})=\\prod_{\\psi\\colon E\\hookrightarrow\\mathbf C}L_v(\\pi_\\psi^{\\mathrm m},s)^{-d}.\\)",
          "For arbitrary \\(A\\) the full dual Tate modules have common Artin exponents \\(f_v\\) with finite support. Put \\(\\mathfrak f=\\prod_v\\mathfrak p_v^{f_v}\\), where \\(\\mathfrak p_v\\) denotes the prime ideal of \\(v\\). The product",
          "=\\(\\Lambda(s)=\\Gamma_{\\mathbf C}(s)^{g[k:\\mathbf Q]}\\prod_v Q_v(q_v^{-s})^{-1},\\qquad \\Re s>3/2,\\)",
          "extends to an entire function with all zeros on \\(\\Re s=1\\). For a fixed \\(w=\\pm1\\) it satisfies",
          "=\\(\\Lambda(s)=w\\big(N\\mathfrak f\\,|\\operatorname{disc}k|^{2g}\\big)^{1-s}\\Lambda(2-s).\\)"
        ]
      },
      {
        "title": "The alternatives without purity",
        "statement": [
          "For any number field \\(k\\subset\\overline{\\mathbf Q}\\), prime \\(\\ell\\) and identification of algebraic closures over \\(k\\), consider an irreducible geometric \\(\\overline{\\mathbf Q}_\\ell\\)-representation \\(r\\) of \\(G_k\\). Suppose that its transported representation has all Hodge–Tate weights in \\(\\{0,1\\}\\) at every embedding. Then, [without assuming purity](#X078221N00015), at least one of three conclusions holds. The image of \\(r\\) is finite, the image of \\(\\chi_\\ell r\\) is finite, or \\(r=t^\\vee\\) for a Tate constituent \\(t\\) of an \\(\\ell\\)-adic pair over \\(k\\)."
        ]
      }
    ],
    "idea": [
      "The [endomorphism theorem](#X061980N00005) identifies the commutant of Galois on a Tate module. For a simple abelian variety the rational endomorphism algebra splits over a chosen central embedding as a matrix algebra. Its diagonal matrix units split the [central eigenspace](#X011522N00005) into isomorphic summands. Each has scalar commutant and is semisimple, hence irreducible. Traces of Frobenius powers recover [common characteristic polynomials](#X011521N00013) across coefficient primes.",
      "For the converse, summing the realisations of a compatible Weil system over coefficient embeddings and restricting scalars gives a [rational two-adic model](#X011536N00012) with integral traces bounded by \\(C\\sqrt{q_v}\\) almost everywhere. The [two-adic realisation theorem](#X126578N00003) splits off a finite-image part and realises a positive number of copies of the complement in a Tate module. A power of Frobenius would fix a finite-image summand, whereas every eigenvalue has complex modulus \\(\\sqrt{q_v}>1\\). Thus the whole model embeds.",
      "Frobenius density and the [isogeny criterion](#X011530N00012) distinguish the simple pairs. Uniqueness of decomposition on both sides turns the correspondence of sums into one of individual pairs and forms. At any \\(\\ell\\), [isobaric decomposition of the dual](#X128435N00015) recovers the constituents. The [full local parameter](#X128584N00009) contains \\(d\\) copies of each conjugate motivic parameter, giving the conductor and Euler product formulas.",
      "Without purity, [symmetry of weights](#X128432N00003) pairs \\(a\\) with \\(w-a\\) at a conjugate embedding. Since both are zero or one, \\(w\\) is \\(0\\), \\(1\\) or \\(2\\). The extreme cases reduce to finite image, twisting by \\(\\chi_\\ell\\) when \\(w=2\\). The middle case gives purity of weight one, so [applying the constituent criterion to the dual](#X128584N00011) gives the final alternative."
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
    "title": "Hasse–Weil \\(L\\)-functions, automorphy and tensor products of homological motives",
    "lead": "Over a number field \\(F\\), smooth proper cohomology and specified projector images give automorphic systems on general linear groups over \\(\\mathbb A_F\\). Each pure system has a functional equation and a critical line. For open schemes the comparison proceeds by weights.",
    "setup": [
      "Let \\(F\\) be any number field, \\(\\overline F\\) an algebraic closure and \\(G_F=\\operatorname{Gal}(\\overline F/F)\\). A model of the field is a number field \\(k\\subseteq\\overline{\\mathbb Q}\\) with an isomorphism \\(\\sigma:k\\simeq F\\). An extension of \\(\\sigma\\) to algebraic closures identifies \\(G_k=\\operatorname{Gal}(\\overline{\\mathbb Q}/k)\\) with \\(G_F\\). Where indicated, the geometric and categorical assertions also allow arbitrary subfields \\(k\\subseteq\\overline{\\mathbb Q}\\).",
      "For every rational prime \\(\\ell\\) and integer \\(i\\geq0\\) write \\(H^i_\\ell(X)=H^i_{\\mathrm{\\acute et}}(X_{\\overline F},\\mathbb Q_\\ell)\\). Use matrix realizations over \\(\\overline{\\mathbb Q}_\\ell\\) and field isomorphisms \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\) for comparison. A twist by \\(t\\in\\mathbb Z\\) multiplies the Galois action by \\(\\chi_\\ell^{-t}\\), with \\(\\chi_\\ell\\) the cyclotomic character. A representation is geometric if it is continuous, ramified at only finitely many places and de Rham at places above \\(\\ell\\).",
      "At a finite place \\(v\\) put \\(q_v=\\#\\kappa(v)\\). Use geometric Frobenius \\(\\Phi_v\\), the inverse of a lift of \\(x\\mapsto x^{q_v}\\) at a prime above \\(v\\). This convention gives degree \\(-1\\) on the Weil group. Frobenius assertions apply to every such prime and lift. In the filtration criterion, a realization is pure of weight \\(w\\in\\mathbb Z\\) relative to \\(\\iota\\) if at infinitely many \\(v\\) every eigenvalue \\(\\alpha\\) of \\(\\Phi_v\\) satisfies \\(|\\iota(\\alpha)|=q_v^{w/2}\\). Companions are representations whose complex Frobenius eigenvalue multisets agree at almost all \\(v\\) under the respective comparisons.",
      "A smooth projective scheme of relative dimension \\(d\\) is smooth of that dimension and admits a closed immersion into projective space over the base. In the smooth proper case require properness in place of a projective embedding. Good reduction at \\(v\\) in either class means that \\(X\\) is the generic fiber of a model in the same class and relative dimension over \\(\\mathcal O_{F,v}\\).",
      "In comparisons over \\(F\\), take any [local Langlands data](#X009186N00072) satisfying the axioms for the Artin maps, epsilon factors and correspondence. Write \\(\\psi\\) for a family of local parameters. An isobaric family of rank \\(r\\) comes from the sum of the parameters of cuspidal representations \\(\\pi_j\\) of \\(\\mathrm{GL}_{r_j}(\\mathbb A_F)\\), where \\(\\sum_jr_j=r\\). The empty sum is allowed. Algebraicity requires the archimedean characters on \\(\\mathbb C^\\times\\) to have the form \\(z^{-p}\\bar z^{-q}\\) with \\(p,q\\in\\mathbb Z\\). Matching means equality of the combined Satake multiset and the complex geometric Frobenius roots at almost all places.",
      "Write \\(D_v(s)\\) for the inverse finite \\(L\\)-factor, \\(\\Gamma_D(s)\\) for the archimedean gamma product, and \\(L_f(s)=\\prod_{v\\text{ finite}}D_v(s)^{-1}\\) in its half-plane of convergence. For weight \\(w\\) use \\(z=s-w/2\\). The Tate multiplicity \\(h\\) is zero for odd \\(w\\) and otherwise counts the occurrences of \\(\\chi_\\ell^{-w/2}\\) in a composition series of the realization.",
      "For correspondences, a pure scheme of dimension \\(e\\) is projective or proper, as specified, with a dense open smooth of relative dimension \\(e\\). A correspondence of shift \\(a\\in\\mathbb Z\\) from \\(X\\) to \\(Y\\) is a span \\(X\\xleftarrow{f}Z\\xrightarrow{b}Y\\) with \\(Z\\) pure of dimension \\(\\dim Y-a\\). Write \\(T=b_*f^*\\) for the action in cohomology, of degree \\(2a\\). For a coefficient field \\(E\\), a finite \\(E\\)-linear combination \\(u\\) and an embedding \\(j:E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\), write \\(u_{\\ell,j}\\) for the combination of actions with coefficients mapped by \\(j\\)."
    ],
    "parts": [
      {
        "title": "Local normalizations and field models",
        "statement": [
          "The chosen correspondence over number fields \\(k\\subseteq\\overline{\\mathbb Q}\\) satisfies the local and global reciprocity laws, with local constants in Deligne’s normalization. It is unique under the prescribed axioms. The Weil–Deligne parameter rules hold for sums, duals and tensor products, and attachment away from \\(\\ell\\) is unique up to isomorphism. Cuspidal representations have the specified finite, real and complex components. Twisting by a Hecke character acts through the determinant. The finite components are spherical almost everywhere, and at spherical places the Hecke, Satake and parameter descriptions give the same multiset.",
          "Unitary isobaric sums are tempered at finite and infinite places. Finite-dimensional representations admit composition series, with well-defined character multiplicities in characteristic zero. The Tate multiplicities agree with the corresponding norm-power counts in the pole formula. Étale cohomology is a Weil cohomology for every \\(\\ell\\).",
          "The comparisons over \\(F\\) hold for every admissible choice of local data and transport to every field model under every extension to algebraic closures."
        ]
      },
      {
        "title": "Smooth projective varieties and point counts",
        "statement": [
          "Let \\(X/F\\) be smooth projective of relative dimension \\(d\\). Projective good reduction holds almost everywhere. In every degree \\(i\\), matrix realizations exist for all \\(\\ell\\), are continuous and have a common rank \\(b_i\\), with \\(b_i=0\\) for \\(i>2d\\). For each good \\(v\\) there is a monic polynomial \\(P_{i,v}\\in\\mathbb Z[T]\\) of degree \\(b_i\\). For all \\(\\ell\\) with \\(v\\nmid\\ell\\) the realizations are unramified at \\(v\\) with characteristic polynomial \\(P_{i,v}\\) at \\(\\Phi_v\\). Its complex root multiset \\(B_{i,v}\\) satisfies",
          "=\\(|\\alpha|=q_v^{i/2}\\quad(\\alpha\\in B_{i,v}),\\qquad B_{2d-i,v}=\\{q_v^d/\\alpha:\\alpha\\in B_{i,v}\\}\\quad(0\\leq i\\leq2d).\\)",
          "For the special fiber \\(Y_v\\) of every such local model and every \\(m\\geq1\\),",
          "=\\(\\#Y_v(\\mathbb F_{q_v^m})=\\sum_{i=0}^{2d}(-1)^i\\sum_{\\alpha\\in B_{i,v}}\\alpha^m.\\)",
          "There exists a closed model in projective space over \\(\\mathcal O_F\\). For each such model, outside a finite set the same count holds for every finite extension of the residue field and equals \\(\\sum_{i=0}^{2d}(-1)^i\\operatorname{tr}(\\Phi_v^m\\mid H^i_\\ell(X))\\) whenever \\(v\\nmid\\ell\\). For every complex embedding of \\(F\\) and every projective embedding of \\(X\\), the Hodge decomposition in degree \\(i\\) has Betti number \\(b_i\\) and Hodge types equal to those of the archimedean factors."
        ]
      },
      {
        "title": "Smooth proper cohomology and its local factors",
        "statement": [
          "Let \\(X/F\\) be smooth proper of relative dimension \\(d\\). Projective good reduction implies proper good reduction. Under every field identification as above smooth properness persists, and both good reduction and the property of realizing cohomology are preserved and reflected. In every degree \\(i\\) there are realizations for all \\(\\ell\\), of a common rank \\(b_i\\) vanishing for \\(i>2d\\).",
          "There is a single finite set \\(S\\) consisting only of places without proper good reduction, valid in all degrees. For each \\(i\\) and \\(v\\notin S\\) there is a monic \\(P_{i,v}\\in\\mathbb Z[T]\\) of degree \\(b_i\\) whose roots have modulus \\(q_v^{i/2}\\). It gives the unramified characteristic polynomial at \\(\\Phi_v\\) for all \\(\\ell\\) with \\(v\\nmid\\ell\\). At every \\(v\\notin S\\) the Weil–Deligne representations are unramified with this same Frobenius polynomial, the automorphic constituents are spherical with these combined Satake roots, and every realization with \\(v\\mid\\ell\\) is crystalline at every embedding inducing \\(v\\). These statements hold on each field model with the same transported set and polynomials. For the chosen correspondence over \\(k\\) one also obtains the assertions degree by degree with exceptions confined to bad places.",
          "For each degree of smooth projective or smooth proper cohomology the inverse local factors have the following form at every finite \\(v\\), including exceptional places. There exists a monic \\(Q_v\\in\\mathbb Z[T]\\) such that, counting roots with multiplicity,",
          "=\\(D_v(s)=\\prod_{Q_v(\\alpha)=0}(1-\\alpha q_v^{-s}),\\qquad |\\alpha|^2=q_v^j\\quad\\text{for some }0\\leq j\\leq i.\\)",
          "The integer \\(j\\) can depend on \\(\\alpha\\). One has \\(Q_v=P_{i,v}\\) outside \\(S\\) in the proper case and at every projectively good place in the projective case. The finite Weil characters are rational and the Frobenius-semisimple parameters are invariant up to isomorphism under field automorphisms of \\(\\mathbb C\\)."
        ]
      },
      {
        "title": "Automorphy of twisted cohomology and its subquotients",
        "statement": [
          "For every smooth projective or smooth proper \\(X/F\\) and each \\(i\\), there is a common [automorphic description](#X128632N00004) of \\(H^i_\\ell(X)\\) of rank \\(b_i\\) and weight \\(i\\). More generally, for each fixed twist \\(t\\) the twisted cohomology admits realizations at every \\(\\ell\\) and a common comparison of weight \\(w=i+2t\\) for all \\(\\ell,\\iota\\). Every subquotient of any such realization, with \\(\\iota\\) fixed, also has a comparison at this weight. Each irreducible subquotient occurs with the same data as an irreducible subquotient of every other realization of that twisted degree for every prime and comparison isomorphism.",
          "In each comparison of rank \\(r\\) and weight \\(w\\) the representation is geometric and pure. There is an algebraic isobaric family \\(\\psi\\) of rank \\(r\\), unique up to isomorphism among matching isobaric families. Each \\(\\pi_j\\otimes|\\det|^{w/2}\\) is unitary and tempered. The family is cuspidal exactly when the Galois representation is irreducible. On every field model the cuspidal terms correspond to irreducible constituents with the unramified and crystalline comparisons at spherical places. Their characteristic polynomials multiply to that of the realization for every Galois element.",
          "At every finite place, including those over \\(\\ell\\), attached Weil–Deligne representations exist and agree with \\(\\psi_v\\) after extension by \\(\\iota\\) and Frobenius semisimplification. For every \\(j\\geq0\\) monodromy \\(N^j\\) identifies the Frobenius spaces of weights \\(w+j\\) and \\(w-j\\). The Hodge–Tate indices and real conjugation signs give the archimedean parameters, with \\(p+q=w\\). The unique Serre factors agree with the automorphic factors, comparing epsilon factors at additive scale one. For \\(v\\nmid\\ell\\) the inverse factor is",
          "=\\(D_v(s)=\\det\\!\\left(1-q_v^{-s}\\iota(\\Phi_v)\\mid V^{I_v}\\otimes_{\\iota}\\mathbb C\\right),\\)",
          "where \\(V\\) is the realization, \\(I_v\\) is inertia and \\(\\iota(\\Phi_v)\\) denotes the scalar extension of the Frobenius operator on its invariants."
        ]
      },
      {
        "title": "Functional equation and zeros",
        "statement": [
          "For a degree of smooth proper cohomology over \\(F\\), any integral twist or any subquotient of that twist, let \\(r\\) be its rank and \\(w=i+2t\\) its weight, taking \\(t=0\\) in the untwisted case. Then the finite Euler product converges for \\(\\Re z>1\\). There are an Artin conductor \\(C>0\\), a root number \\(\\eta\\) of modulus one and an entire completion given there by",
          "=\\(\\Lambda(s)=C^{z/2}[z(z-1)]^h\\Gamma_D(s)L_f(s),\\qquad z=s-w/2.\\)",
          "It satisfies",
          "=\\(\\Lambda(s)=\\eta\\,\\overline{\\Lambda(w+1-\\bar s)},\\qquad \\Lambda(s)=0\\ \\Longrightarrow\\ \\Re s=(w+1)/2.\\)",
          "Almost all finite epsilon factors are trivial, and the product including the infinite places is \\(\\eta C^{(w+1)/2-s}\\). Every such completion has the Artin conductor of the realization. For the entire cohomology group in degree \\(i\\), with any fixed integral twist \\(t\\), one can choose the completion with",
          "=\\(\\eta\\in\\{1,-1\\},\\qquad \\Lambda(s)=\\eta\\Lambda(i+2t+1-s).\\)",
          "The completion has order at most one and for \\(r>0\\) decays faster than any inverse power on closed vertical strips. The gamma product has \\(r[F:\\mathbb Q]\\) factors \\(\\Gamma_{\\mathbb R}(z+\\mu)\\) with \\(\\Re\\mu\\geq0\\). The finite Euler product in \\(z\\) is a Selberg class series of this degree and pole order \\(h\\), with conductor \\(C\\), gamma pairs \\((1/2,\\mu/2)\\) and the Riemann hypothesis in this normalization. Its numerator \\((z-1)^hL_f(z+w/2)\\) is entire of order at most one, polynomially bounded on strips and nonzero in \\(\\Re z>1/2\\). For each \\(\\delta>0\\),",
          "=\\(L_f(z+w/2)=O_\\delta(|\\Im z|^\\delta)\\qquad(\\Re z\\geq1/2,\\ |\\Im z|\\to\\infty).\\)"
        ]
      },
      {
        "title": "Trace, duality and composition of correspondences",
        "statement": [
          "Over an algebraically closed field of characteristic different from \\(\\ell\\), the space \\(H^{2d}_\\ell(\\mathbb P^d)\\) is one-dimensional. On an integral projective \\(d\\)-fold \\(Z\\) smooth on a dense open there is a unique trace isomorphism to this line satisfying",
          "=\\(\\operatorname{Tr}_Z(\\varphi^*x)=m x\\)",
          "for every \\(\\varphi:Z\\to\\mathbb P^d\\) finite étale of degree \\(m\\) over a nonempty open. For general projectively pure \\(Z\\) the trace is the sum of the traces on the finitely many reduced irreducible components after restriction. Over \\(\\overline{\\mathbb Q}\\) the trace of a proper pure scheme is characterized by pullback to any projectively pure modification, an isomorphism over a dense open with dense inverse image. It agrees with the projective trace.",
          "Over \\(\\overline{\\mathbb Q}\\) cup products are associative, unital and graded commutative, and pullbacks preserve products and units. Compatible systems of hyperplane classes exist and are unique up to a common scale. Relative to such a choice, integration is the coefficient of the top hyperplane power in the trace. For smooth proper targets \\(Y\\) of dimension \\(d\\) the trace pairing in complementary degrees is perfect. For \\(b:Z\\to Y\\) with \\(Z\\) pure of dimension \\(e\\), pushforward in degrees \\(i\\mapsto i'=i+2d-2e\\geq0\\) is uniquely characterized by",
          "=\\(\\int_Y b_*x\\smile y=\\int_Z x\\smile b^*y,\\qquad \\deg x=i,\\quad \\deg y=2d-i'.\\)",
          "When \\(e=d\\) this is the Gysin map. For smooth projective \\(Z,Y\\) of the same dimension and finite étale \\(b\\) the action agrees with the finite étale trace. The span \\((f,b)=(u,1)\\) gives pullback by \\(u\\).",
          "For every \\(k\\subseteq\\overline{\\mathbb Q}\\), extension to \\(\\overline{\\mathbb Q}\\) preserves purity in either sense and preserves smooth projective and smooth proper schemes in their given relative dimensions. Integral proper schemes of dimension \\(d\\) over \\(k\\) are properly pure, and integral closed subschemes of products of smooth projective varieties are projectively pure in their dimension. For smooth projective \\(X/F\\) the pairing and Gysin assertions hold on geometric fibers, and every integral closed \\(d\\)-fold in \\(X\\times_F X\\) for \\(d=\\dim X\\) defines a projective correspondence.",
          "For smooth projective \\(X,Y\\) over such a \\(k\\), or smooth proper \\(X,Y\\) over a number field \\(k\\), the action of each correspondence in the respective class satisfies",
          "=\\(g_Y T=\\chi_\\ell(g)^{-a}Tg_X\\qquad(g\\in G_k).\\)",
          "Composites are rational linear combinations of correspondences of the summed shift, simultaneously for all \\(\\ell\\) and all hyperplane systems. For projective endocorrespondences of shift zero the combination works in every degree."
        ]
      },
      {
        "title": "Rational traces and correction of projectors",
        "statement": [
          "Let \\(k\\subseteq\\overline{\\mathbb Q}\\) be a number field and let \\(X/k\\) be smooth projective or smooth proper of dimension \\(d\\). Take a shift-zero endocorrespondence \\(T\\) of the respective kind. In each degree it commutes with Galois and has rational trace independent of \\(\\ell\\). At almost every \\(v\\), for every \\(m\\geq0\\), the trace of \\(T\\Phi_v^m\\) is rational and independent of \\(\\ell\\) with \\(v\\nmid\\ell\\). The ordinary trace and equivariance assertions also hold for projective correspondences on smooth projective schemes over arbitrary \\(F\\).",
          "If \\(X/k\\) is smooth projective, let \\(u\\) be a finite linear combination of projective endocorrespondences of shift zero over a number field \\(E\\). In fixed degree \\(i\\) one polynomial in \\(E[T]\\) gives the characteristic polynomial of \\(u_{\\ell,j}\\) through every \\(j\\). Call an action numerically trivial in this degree if its product with the action of each such individual correspondence has trace zero. Numerical triviality for one \\((\\ell,j)\\) implies numerical triviality and nilpotence for all \\((\\ell,j)\\).",
          "If \\(u_{\\ell,j}^2-u_{\\ell,j}\\) is numerically trivial for one pair, there is a single corrected combination \\(u'\\) acting idempotently for every pair in that degree. The difference from \\(u\\) is numerically trivial everywhere and the two actions coincide wherever \\(u\\) already acted idempotently. The corrected images have the automorphic comparison for every integral twist."
        ]
      },
      {
        "title": "Automorphic systems of summands and Sato–Tate",
        "statement": [
          "Fix number fields \\(k\\subseteq\\overline{\\mathbb Q}\\) and \\(E\\). Let \\(X/k\\) be smooth projective or smooth proper, and \\(u\\) a finite \\(E\\)-linear combination of shift-zero endocorrespondences of the corresponding kind. Suppose \\(u_{\\ell,j}\\) acts idempotently in degree \\(i\\) for at least one pair \\((\\ell,j)\\). Fix \\(t\\in\\mathbb Z\\). For every pair where the action in this degree is idempotent, its image twisted by \\(t\\) admits a Galois realization. All such realizations have the same rank. For almost all \\(v\\) a single polynomial \\(P_v\\in E[T]\\) gives the unramified characteristic polynomial at \\(\\Phi_v\\) through \\(j\\) whenever \\(v\\nmid\\ell\\). Under every embedding \\(\\tau:E\\hookrightarrow\\mathbb C\\) the roots of \\(P_v\\) have modulus \\(q_v^{w/2}\\) with \\(w=i+2t\\).",
          "Identifications of the algebraic closures over \\(k\\) exist, as do embeddings of \\(E\\) into \\(\\mathbb C\\) and into every \\(\\overline{\\mathbb Q}_\\ell\\). For each \\(j,\\tau\\) there is an \\(\\iota\\) with \\(\\iota j=\\tau\\). For each \\(\\tau\\) there are common algebraic isobaric parameters, factors and a completion of weight \\(w\\) valid for all compatible realizations. They give geometricity, Satake matching, the constituent and local comparisons with weight–monodromy, the Serre factors, Tate multiplicity and Artin conductor. Cuspidality is equivalent to irreducibility. The completion has the functional equation and critical line above, and the finite numerator is entire, polynomially bounded on strips and nonzero to the right of that line. At every finite place the Weil characters and inverse Euler polynomials are defined over \\(\\tau(E)\\), and automorphisms fixing \\(\\tau(E)\\) preserve the Frobenius-semisimple parameters up to isomorphism.",
          "For smooth proper \\(X\\) over \\(k\\) or over an arbitrary number field \\(F\\), an idempotent of the monoid algebra \\(E[\\operatorname{End}(X)]\\) of endomorphisms over the base field acts idempotently by pullback in all degrees and all realizations. Its images have the summand comparison in all degrees and twists. For a combination supported on endomorphisms each having only finitely many powers, idempotence of its action once in degree \\(i\\) suffices for the conclusion in that degree wherever it acts idempotently.",
          "Over arbitrary \\(F\\), these endomorphism assertions and the assertion for combinations of projective correspondences on smooth projective \\(X/F\\) include the full analytic comparison. The Satake roots are the roots of \\(\\tau(P_v)\\) almost everywhere. For every realization \\(\\rho\\) of such a summand and every embedding \\(\\overline{\\mathbb Q}_\\ell\\hookrightarrow\\mathbb C\\), form the complex Zariski closure of the image of \\((\\rho,\\chi_\\ell)\\) and take the group at cyclotomic coordinate one. Its maximal compact subgroups exist and are conjugate in this group. In each such subgroup the normalized geometric Frobenius classes at unramified places away from \\(\\ell\\) are equidistributed in order of increasing norm for Haar probability measure against continuous class functions. Normalization acts by \\(\\alpha/|\\alpha|\\) on the generalized eigenspace of \\(\\alpha\\)."
        ]
      },
      {
        "title": "Homological motives and tensor products",
        "statement": [
          "Let \\(k\\) be any subfield of \\(\\overline{\\mathbb Q}\\) and \\(E\\) any characteristic-zero field. A coefficient choice consists of \\(\\ell\\), an embedding \\(j:E\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\) and a compatible hyperplane system. Call a family of actions algebraic of shift \\(a\\) when one finite \\(E\\)-linear combination of projective correspondences of that shift realizes it for every coefficient choice.",
          "The objects \\((X,p,t)\\), with \\(X/k\\) smooth projective, \\(p\\) an algebraic projector of shift zero and \\(t\\in\\mathbb Z\\), form an idempotent complete rigid symmetric \\(E\\)-linear tensor category with finite biproducts. Maps to \\((Y,q,u)\\) are exactly the algebraic families \\(T\\) of shift \\(t-u\\) with \\(qTp=T\\). Identities are the projectors, composition is componentwise and scalar multiplication uses \\(j\\). Every coefficient choice gives an additive monoidal Galois realization on the finite-dimensional twisted projector images, acting on maps by restriction.",
          "External cup product gives the Künneth isomorphism over \\(\\overline{\\mathbb Q}\\) for smooth projective factors. For projectively pure factors dimensions add, purity persists and integrals of external products multiply. Tensor products use the product scheme and external cup product, add the twists and interchange classes in degrees \\(i,j\\) with sign \\((-1)^{ij}\\). The dual uses the adjoint projector and twist \\(-t-\\dim X\\), with evaluation by integration. The unit \\(\\mathbf1\\) is the motive of a point, with endomorphism ring \\(E\\) when a coefficient choice exists. Tensoring with \\(\\mathbf1(t)\\) effects the twist \\(t\\). Pullback is contravariantly functorial, disjoint unions give biproducts, including the unions of any two varieties of equal dimension, and \\(h(\\mathbb P^1)\\simeq\\mathbf1\\oplus\\mathbf1(1)\\).",
          "If \\(k\\) is a number field, every smooth proper \\(X/k\\) also has a motive \\(h(X)\\) realizing its cohomology. Smooth projective modifications of the same dimension exist. For each such modification pullback is split by pushforward, the resulting projector is algebraic and proper correspondences lift to algebraic maps between modifications. Maps \\(h(X)\\to h(Y)(-a)\\) are precisely the families given by finite \\(E\\)-linear combinations of proper correspondences of shift \\(a\\). Pullbacks are realized, products give tensor products and \\(h(X)(-\\dim X)\\) is dual to \\(h(X)\\)."
        ]
      },
      {
        "title": "Automorphic tensor products by weight",
        "statement": [
          "For number fields \\(k\\subseteq\\overline{\\mathbb Q}\\) and \\(E\\) and every \\(\\tau:E\\hookrightarrow\\mathbb C\\) there is a unique assignment of isobaric sums \\(A_w(M)\\) indexed by \\(w\\in\\mathbb Z\\) to the homological motives \\(M\\) just described, with finite support in \\(w\\) for each \\(M\\). For \\(M=(X,p,t)\\) each degree of \\(p\\) is a projector with the summand comparison, and degree \\(i\\) contributes at weight \\(i+2t\\). Each weight has common automorphic factors and a completion, with realizations at every coefficient choice and Galois comparison for every realization compatible with \\(\\tau\\).",
          "The assignment respects isomorphisms and biproducts. It satisfies \\(A_w(M^\\vee)=A_{-w}(M)^\\vee\\) for dual pairs and takes \\(A_w(M)\\) under twist \\(t\\) to its norm twist by \\(-t\\) in weight \\(w+2t\\). With \\(\\boxtimes\\) denoting automorphic tensor product, one has",
          "=\\(A_w(M\\otimes N)=\\sum_{a\\in\\mathbb Z}A_a(M)\\boxtimes A_{w-a}(N).\\)"
        ]
      },
      {
        "title": "Open pairs and weight filtrations",
        "statement": [
          "Let \\(X/F\\) be separated of finite type and \\(j_U:U\\hookrightarrow X\\) open. Form cohomology by extension by zero on the geometric fiber,",
          "=\\(H^i_\\ell(X,U)=\\mathbb Q_\\ell\\otimes_{\\mathbb Z_\\ell}\\varprojlim_n H^i_{\\mathrm{\\acute et}}\\bigl(X_{\\overline F},j_{U!}\\mathbb Z/\\ell^n\\bigr).\\)",
          "For \\(\\gamma:Y\\to X\\), an open \\(V\\subseteq Y\\) containing \\(\\gamma^{-1}U\\) and an étale \\(\\mathbb Z_\\ell\\)-sheaf on \\(X\\), the natural map from the pullback of the subsheaf extended by zero from \\(U\\) to the full pullback factors uniquely through its subsheaf extended by zero from \\(V\\). Galois acts by levelwise pullback over the identity on \\(X\\) and the given automorphism on \\(\\overline F\\). For \\(U=X\\) this gives ordinary cohomology. Every separated finite-type scheme over \\(F\\) has a proper compactification, equivariantly for any finite group action. For proper \\(X\\) the displayed space gives compactly supported cohomology of \\(U\\), independent of the compactification up to Galois-equivariant isomorphism.",
          "All degrees have geometric realizations for every \\(\\ell\\). Outside one finite set valid for all degrees and primes, inertia acts trivially whenever \\(v\\nmid\\ell\\). Each degree carries a bounded increasing Galois-stable weight filtration independent of \\(\\iota\\), uniquely characterized for each \\(\\iota\\) by purity of \\(W_w/W_{w-1}\\) in weight \\(w\\).",
          "Every realization of this quotient belongs to a pure system of weight \\(w\\) with the automorphic and analytic comparison, and a functional equation with its dual on every field model. In this last equation use completions without the conductor power \\(C^{z/2}\\), retaining the gamma and pole-removing factors. With \\(\\varepsilon(s)\\) the product of the epsilon factors and the dual of weight \\(-w\\), the equation is",
          "=\\(\\Lambda_0(s)=\\varepsilon(s)\\Lambda_0^\\vee(1-s).\\)",
          "For every prime and comparison isomorphism there is a geometric semisimple companion. Every geometric companion belongs to the same system."
        ]
      },
      {
        "title": "Cuspidal constituents and alternating multiplicities",
        "statement": [
          "For a separated finite-type \\(X/F\\) and an open \\(U\\subseteq X\\), the dimension of \\(U\\) has a nonnegative integral upper bound. For every such \\(d\\) there are finitely many cuspidal systems \\(Z_a\\) and integers \\(e_a\\) fixed before choosing \\(\\ell,\\iota\\). Each system has the pure arithmetic and analytic comparison with a cuspidal family, and every realization of that system is a subquotient of a fixed nonnegative twist of a fixed degree of smooth projective cohomology.",
          "For every \\(\\ell,\\iota\\) there are pairwise inequivalent irreducible realizations \\(\\tau_a\\) of the \\(Z_a\\) and nonnegative integers \\(\\mu_{ia}\\) such that for every realization \\(\\rho_i\\) of \\(H^i_\\ell(X,U)\\) and every \\(g\\in G_F\\),",
          "=\\(\\det(T-\\rho_i(g))=\\prod_a\\det(T-\\tau_a(g))^{\\mu_{ia}},\\qquad \\sum_{i=0}^{2d}(-1)^i\\mu_{ia}=e_a.\\)",
          "Whenever \\(\\mu_{ia}>0\\), every Hodge index \\(p\\) at every embedding and the weight \\(w\\) of \\(Z_a\\) satisfy",
          "=\\(\\max(0,i-d)\\leq p\\leq\\min(i,d),\\qquad \\max(0,2i-2d)\\leq w\\leq\\min(2i,2d).\\)",
          "Moreover \\(w\\leq i\\) for proper \\(X\\) and \\(w\\geq i\\) for smooth \\(X\\) with \\(U=X\\).",
          "For proper \\(X\\) and a finite-order \\(F\\)-endomorphism \\(u\\) with \\(u^{-1}U=U\\), the levelwise pullback commutes with Galois on cohomology. At almost every \\(v\\), for every lift \\(\\Phi_v\\) and every \\(m\\geq0\\), there is an \\(A_{u,v,\\Phi_v,m}\\in\\mathbb Q\\) such that for all \\(\\ell\\) with \\(v\\nmid\\ell\\)",
          "=\\(\\sum_{i=0}^{2d}(-1)^i\\operatorname{tr}(u^*\\Phi_v^m\\mid H^i_\\ell(X,U))=A_{u,v,\\Phi_v,m}.\\)",
          "For proper \\(X\\), let \\(E\\) be a number field and take an idempotent in \\(E[\\operatorname{End}_F(X)]\\) supported on such maps. Its actions are idempotent in every degree and its images have matrix realizations over \\(\\overline{\\mathbb Q}_\\ell\\). The same assertions on constituents, factorization and bounds hold for the images, with a common finite list for all \\(\\ell,\\iota,j\\). The alternating multiplicities may now depend on the composed embedding \\(\\iota j:E\\hookrightarrow\\mathbb C\\)."
        ]
      }
    ],
    "idea": [
      "In the [Weil system](#X128572N00021), all point counts give the alternating power sums of the Frobenius roots. These nonzero roots have different absolute values in different degrees. The [trace formula with a correspondence](#X070928N00017) and [separation by weight](#X070931N00006) likewise recover each degree’s trace. Inserting a projector computes the trace on its image. Compatibility of pure Galois representations with automorphic parameters then provides the [local factors and completion](#X106351N00004).",
      "For smooth proper schemes a projective modification supplies a [cohomological retraction](#X128696N00002). Additivity and excision compare alternating traces. The [argument for summands](#X129148N00001) recovers the individual Frobenius polynomials, while the [proper correspondence theorem](#X129251N00001) realizes the projector and the maps between retracts. The tensor rule follows by adding weights in Künneth and matching tensor parameters.",
      "For an open pair, [strictness of the weight filtration](#X129201N00001) separates the pure quotients. The [constituent calculation](#X129156N00004) expresses their characters in terms of a common list from projective cohomology. Independence of irreducible characters applied to the alternating trace gives the integers \\(e_a\\). For a projected image the [same calculation](#X129214N00006) keeps the embedding of the coefficients fixed."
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
      ],
      [
        "15.1.2",
        "X129251N00001",
        "Proper correspondences and projective modifications"
      ],
      [
        "15.1.2",
        "X129274N00001",
        "Open pairs and equivariant compactifications"
      ]
    ]
  },
  "G018": {
    "section": "15.2.1",
    "title": "Sections of arithmetic fundamental groups and reciprocity for hyperbolic curves",
    "lead": "Over number fields, geometric conjugacy classes of sections of \\(\\pi_1(C)\\to G_K\\) recover rational points on proper curves of genus at least two. Separate reciprocity laws recognize profinite and geometrically pro-\\(p\\) curve groups, and towers of eigenforms classify curves with prescribed homology action.",
    "setup": [
      "Let \\(K\\) be a number field unless a different base is specified, and write \\(G_F=\\operatorname{Gal}(\\bar F/F)\\) for an absolute Galois group. Curves are smooth, separated, quasi-compact and geometrically connected of relative dimension one. The type \\((g,n)\\) of an open curve \\(U\\subseteq C\\) refers to the genus of its smooth proper completion \\(C\\) and the number of missing geometric points. The genus is the dimension of the space of regular differentials on \\(C\\).",
      "At a geometric point \\(\\xi\\), write \\(\\pi_1(U,\\xi)\\) for the étale fundamental group acting on finite étale fibres, and \\(\\Delta_U=\\pi_1(U_{\\bar K},\\xi)\\) for its geometric group. A section means a continuous homomorphic splitting of the map to \\(G_K\\) given by constant covers. Geometric conjugacy is conjugacy by \\(\\Delta_U\\). A decomposition group at a closed point of \\(C\\) is obtained by transporting a valuation stabilizer from the geometric generic fibre. A section is cuspidal if its image lies in such a group at a missing point.",
      "To ask which groups arise from curves, consider a profinite extension \\(X\\) equipped with a family of cusp subgroups. Write \\(S_{g,n}\\) for the profinite completion of the surface presentation.",
      "=\\(1\\longrightarrow\\Delta\\longrightarrow E\\xrightarrow{\\pi}G_K\\longrightarrow1,\\qquad S_{g,n}=\\left\\langle a_i,b_i,c_j\\ \\middle|\\ \\prod_{i=1}^g[a_i,b_i]\\prod_{j=1}^n c_j=1\\right\\rangle^{\\!\\wedge}.\\)",
      "Type \\((g,n)\\) for \\(X\\) requires an identification \\(\\Delta\\simeq S_{g,n}\\) under which the given cusp groups are exactly the \\(\\Delta\\)-conjugates of \\(\\overline{\\langle c_j\\rangle}\\). Their elements are called cuspidal. Hyperbolicity requires \\(2g+n>2\\) and stability of their union under conjugation by \\(E\\). A realization identifies the arithmetic fundamental group of a curve with \\(E\\) over \\(G_K\\), carrying cuspidal inertia onto the prescribed family. Realization over a field extension uses pullback along restriction of Galois groups for a compatible embedding of algebraic closures.",
      "A level over a number field consists of an open subgroup \\(R\\le E\\), a finite extension \\(L/K\\) and a compatible identification \\(\\pi(R)\\simeq G_L\\) by a choice of algebraic closures. Put \\(D=R\\cap\\Delta\\) and let \\(\\bar r\\) denote the image of \\(r\\in R\\) in \\(G_L\\). An \\(\\ell\\)-adic layer is a continuous representation \\(V:G_L\\to\\mathrm{GL}_d(\\mathbf Q_\\ell)\\) with a column \\(b\\) of basis functions for the continuous additive maps \\(D\\to\\mathbf Q_\\ell\\) vanishing on cuspidal elements, such that",
      "=\\(b(rxr^{-1})=V(\\bar r)b(x)\\qquad(r\\in R,\\ x\\in D,\\ \\bar r\\in G_L).\\)",
      "At a finite place \\(w\\) of \\(L\\) use arithmetic Frobenius and write \\(Nw\\) for the residue cardinality. A comparison at \\(\\ell\\) is a field isomorphism \\(\\iota:\\overline{\\mathbf Q}_\\ell\\simeq\\mathbf C\\). Call \\(V\\) Weil if it has the same characteristic polynomials on all elements as a semisimple \\(\\overline{\\mathbf Q}_\\ell\\)-representation unramified almost everywhere whose Frobenius polynomials, outside a finite set, belong to \\(\\mathcal O_M[T]\\) for one number field \\(M\\subset\\overline{\\mathbf Q}_\\ell\\) and have roots of modulus \\(\\sqrt{Nw}\\) under every complex embedding.",
      "A weight-one form here is a cuspidal form on \\(\\mathrm{GL}_r(\\mathbf A_L)\\) with infinitesimal parameters in \\(\\{\\pm1/2\\}\\) at every embedding. Call \\(V\\) automorphic if, via some comparison, its Frobenius eigenvalues almost everywhere are \\(\\sqrt{Nw}\\) times the Satake parameters of a finite tuple of these forms, counted with multiplicity.",
      "For an embedding \\(\\bar L\\hookrightarrow\\mathbf C_\\ell\\) the weight \\(i\\) part is spanned over \\(\\mathbf C_\\ell\\) by the vectors satisfying \\(V(\\sigma)\\sigma(x)=\\chi_\\ell(\\sigma)^i x\\) for the corresponding local Galois action, with \\(\\chi_\\ell\\) the cyclotomic character. At a finite place \\(v\\) of \\(K\\), write \\(W_v\\) if for every prime \\(\\ell\\), level, nonzero layer and embedding above \\(v\\), the parts of weights zero and one are both nonzero and together span \\(\\mathbf C_\\ell^d\\).",
      "A prime \\(p\\) is admissible for \\(X\\) if it is odd, \\(W_v\\) holds on a set of Dirichlet density one and at every \\(v\\mid p\\), and each \\(p\\)-adic layer is finitely ramified, meaning unramified outside a finite set of places of its own field.",
      "In the geometrically pro-\\(p\\) version, take the same surface presentation in the category of pro-\\(p\\) groups. A realization replaces \\(\\Delta_U\\) by its maximal pro-\\(p\\) quotient, killing the intersection of its open normal subgroups of \\(p\\)-power index while retaining \\(G_K\\). In particular the closed pro-\\(p\\) surface group of genus \\(g\\) is the pro-\\(p\\) completion \\(P\\) of the presentation with \\(n=0\\).",
      "For any profinite \\(G\\), prime \\(p\\) and closed pro-\\(p\\) surface group \\(P\\) of genus \\(g\\), define \\(P^{(0)}=P\\) and \\(P^{(k+1)}=\\overline{[P^{(k)},P^{(k)}]}\\). A stage \\(E_k\\) is an extension of \\(G\\) by \\(D_k\\simeq P/P^{(k)}\\) for \\(k\\ge1\\). A lift is a surjection \\(E_{k+1}\\twoheadrightarrow E_k\\) over \\(G\\). A limit is an extension of \\(G\\) by \\(P\\) with compatible surjections onto all stages in the chain.",
      "Call a continuous representation \\(\\rho:G\\to\\operatorname{GSp}_{2g}(\\mathbf Z_p)\\) full if its image contains \\(\\operatorname{Sp}_{2g}(\\mathbf Z_p)\\). Write \\(\\mu\\) for the multiplier. An extension lies over \\(\\rho\\) if its kernel surjects continuously and equivariantly onto the underlying module of \\(\\rho\\)."
    ],
    "parts": [
      {
        "title": "Sections of proper and open curves",
        "statement": [
          "Let \\(C/K\\) be proper of genus \\(g\\) and \\(U\\subseteq C\\) a nonempty integral open curve with \\(2g+n>2\\), allowing \\(U=C\\). Geometric base points exist, and at every such \\(\\xi\\) the action on constant covers gives an exact sequence of profinite groups",
          "=\\(1\\longrightarrow\\Delta_U\\longrightarrow\\pi_1^{\\mathrm{\\acute et}}(U,\\xi)\\xrightarrow{\\pi}G_K\\longrightarrow1,\\qquad\\Delta_U=\\pi_1^{\\mathrm{\\acute et}}(U_{\\bar K},\\xi).\\)",
          "Geometric conjugacy is an equivalence relation on sections. A point \\(x\\in U(K)\\) gives a section by transporting the Galois action on its finite étale fibres along a path from \\(\\bar x\\) to \\(\\xi\\) over the identity on constants. The class is independent of the path. For \\(U=C\\) and \\(g\\ge2\\) this gives a bijection",
          "=\\(C(K)\\xrightarrow{\\sim}\\{s\\in\\operatorname{Hom}_{\\mathrm{cont}}(G_K,\\pi_1^{\\mathrm{\\acute et}}(C,\\xi)):\\pi\\circ s=\\operatorname{id}_{G_K}\\}/\\Delta_C\\text{-conjugacy}.\\)",
          "Every number field admits a proper curve of genus at least two. For general \\(U\\) as above each section singles out a unique pair \\((z,D_z)\\) of a closed point of \\(C\\) and a decomposition subgroup at \\(z\\) containing its image. The centre \\(z\\) is rational. For \\(z\\in U(K)\\) such containment is equivalent to being a section of \\(z\\). Thus \\(U(K)\\) maps bijectively to the noncuspidal classes. Every remaining section lies over a unique rational cusp and comes from no interior point. Every rational cusp supports a section.",
          "The [birational statement](#X129485N00003) holds for every integral proper curve \\(C/K\\) as above, in any genus. For any \\(K\\)-embedding \\(\\bar K\\hookrightarrow\\overline{K(C)}\\), restriction \\(G_{K(C)}\\twoheadrightarrow G_K\\) is continuous and surjective. Each continuous section fixes a unique valuation ring of \\(\\overline{K(C)}\\) having closed centre on \\(C\\). Its centre is rational, and every rational point occurs for some section."
        ]
      },
      {
        "title": "Curve realizations and the homology of covers",
        "statement": [
          "Over a number field each curve has a geometric point and a smooth proper completion with finitely many missing geometric points. Every geometric base point gives an extension \\(X\\). For any identification with a curve and any completion, \\(X\\) has exactly the type of the completion with its boundary, and is hyperbolic exactly when \\(2g+n>2\\). A hyperbolic \\(X\\) determines its realization up to \\(K\\)-isomorphism. For each hyperbolic type some number field admits both realizable and nonrealizable extensions.",
          "For hyperbolic \\(X\\) every open subgroup gives a level, and each level admits layers at every prime. Each finite place \\(v\\) of \\(K\\) is induced by an embedding \\(\\bar K\\hookrightarrow\\mathbf C_\\ell\\) for some \\(\\ell\\). There is also a level with a nonzero layer and an embedding of \\(\\bar L\\) inducing \\(v\\).",
          "For a realization, every level is represented by a finite étale cover with constants \\(L\\) and stabilizer \\(R\\) at a compatible lift of the base point. Every proper curve has a Jacobian, universal for maps from its square to abelian varieties trivial on the diagonal, with Tate modules at every prime. Each layer of a cover is equivariantly isomorphic to the rational Tate module of the Jacobian of its completion.",
          "For any number field \\(L\\), prime \\(\\ell\\), continuous \\(V:G_L\\to\\mathrm{GL}_d(\\mathbf Q_\\ell)\\) and comparison \\(\\iota\\), the [de Rham criterion](#X129481N00006) identifies the Weil condition with a factorization over \\(\\overline{\\mathbf Q}_\\ell\\)",
          "=\\(\\det(T-V(\\sigma))=\\prod_i\\det(T-t_i(\\sigma))\\qquad(\\sigma\\in G_L).\\)",
          "The \\(t_i\\) must form one finite list of continuous irreducible representations whose duals are unramified almost everywhere, de Rham above \\(\\ell\\), pure of weight one for \\(\\iota\\) and have Hodge–Tate weights in \\(\\{0,1\\}\\) at every embedding."
        ]
      },
      {
        "title": "Global reciprocity for profinite surface groups",
        "statement": [
          "For a hyperbolic profinite extension \\(X\\) over a number field \\(K\\), the following five conditions are equivalent.",
          "(i) \\(X\\) has a realization over \\(K\\).",
          "(ii) There are realizations over \\(K_v\\) on a set of natural density one, and for some prime \\(p\\) each \\(p\\)-adic layer is finitely ramified.",
          "(iii) For some admissible \\(p\\) no \\(p\\)-adic layer has a nonzero finite-image subquotient over \\(\\overline{\\mathbf Q}_p\\).",
          "(iv) Every layer at every prime is Weil.",
          "(v) Every layer at every prime is automorphic.",
          "It even suffices that for a set of rational primes \\(\\ell\\) of Dirichlet density one, every open subgroup contain a level subgroup admitting a Weil or automorphic \\(\\ell\\)-adic layer.",
          "If \\(X\\) has a realization, it has local realizations and satisfies \\(W_v\\) at every finite place. At every prime all layers are finitely ramified without nonzero finite-image subquotients after extension of scalars. For each level one tuple of forms works for all primes and comparisons. Outside a fixed finite set of \\(w\\) at that level the layers with \\(\\ell\\) different from the residue characteristic are unramified and share a monic integral Frobenius polynomial with all complex roots of modulus \\(\\sqrt{Nw}\\).",
          "Realizability is also equivalent to each of two tests with no separate finite ramification hypothesis. The first asks for realizations over \\(K_v\\) for all but finitely many \\(v\\). The second asks for \\(W_v\\) for all but finitely many \\(v\\) and one prime \\(\\ell\\) such that no \\(\\ell\\)-adic layer has a nonzero invariant linear functional."
        ]
      },
      {
        "title": "Forgetting the cusps and detecting nodes",
        "statement": [
          "Over a number field compute the layers again with the cusp family erased, allowing all continuous additive forms on \\(D\\). Write \\(H_p\\) for spanning by the parts of weights zero and one at every level and every embedding \\(\\bar L\\hookrightarrow\\mathbf C_p\\), \\(B_p\\) for occurrence of weight one at some level and embedding, and \\(H\\) for \\(H_p\\) at all but finitely many primes.",
          "In type \\((g,n)\\) with \\(2g+n>2\\), the levels with cusps erased exist over every open subgroup and admit layers at all primes. Realization with the specified cusp data implies \\(H_p\\) and \\(B_p\\) for every odd \\(p\\).",
          "Given only a surface presentation of \\(\\Delta\\) with \\(2g+n>2\\), there exists a choice of cusp groups giving a global realization if and only if \\(H\\) holds and some choice of cusp groups gives a realization over a finite extension of a single \\(K_v\\).",
          "Suppose \\(X\\) is hyperbolic, \\(H\\) holds and \\(H_p,B_p\\) hold for one odd \\(p\\). With the original cusps, realization is equivalent to absence of a [nodal decomposition](#X129484N00004). Such a decomposition cuts \\(\\Delta\\) into hyperbolic surface groups along at least one edge, with the given cusps as legs and opposite boundary loops glued inversely up to conjugacy. It is invariant under \\(E\\), and the vertex normalizers are realized over finite extensions of \\(K\\) with the incident flags as cusps. Equivalently, realization means that no nonidentity noncuspidal \\(y\\in\\Delta\\) generates a closed procyclic subgroup with finite \\(E\\)-orbit up to \\(\\Delta\\)-conjugacy."
        ]
      },
      {
        "title": "The local weight criterion and stable graphs",
        "statement": [
          "For the [local law](#X122689N00001) take \\(p\\) odd, \\(K/\\mathbf Q_p\\) finite, \\(g\\ge2\\) and \\(X\\) of profinite type \\((g,0)\\). Fix any \\(\\mathbf Q_p\\)-embedding \\(\\iota:\\bar K\\hookrightarrow\\mathbf C_p\\). At each open \\(R\\le E\\), consider the continuous additive forms \\(R\\cap\\Delta\\to\\mathbf C_p\\). The weight \\(i\\) part is spanned by forms satisfying",
          "=\\(f(rxr^{-1})=\\chi_p(\\pi r)^i\\sigma(f(x))\\qquad(r\\in R,\\ x\\in R\\cap\\Delta)\\)",
          "for every continuous field automorphism \\(\\sigma\\) of \\(\\mathbf C_p\\) inducing \\(\\pi r\\) via \\(\\iota\\).",
          "Weights zero and one span at every \\(R\\), with weight one occurring at some \\(R\\), exactly when both weights occur and span at every \\(R\\). This characterizes the disjoint alternatives of realization by a curve and realization by a stable graph of curves of genus \\(g\\). The graph must have an edge. Its opposite boundary loops are glued inversely up to conjugacy and its vertices are realized by curves over a finite Galois extension corresponding to the subgroup fixing the flags. Graph examples exist for each such \\(K,p,g\\)."
        ]
      },
      {
        "title": "Entireness and the transfer in the completed group ring",
        "statement": [
          "Let \\(X\\) be hyperbolic and profinite over a number field \\(K\\). Fix an admissible prime \\(p\\) and a comparison \\(\\iota\\). Realization is equivalent to [entireness](#X129483N00001) of the completed \\(L\\)-functions of all \\(p\\)-adic layers. For a layer \\(V\\) on \\(G_L\\) use Serre factors, including the gamma factors, for irreducibles \\(r_i\\) satisfying",
          "=\\(\\det(T-V(\\sigma))=\\prod_i\\det(T-r_i(\\sigma^{-1}))\\qquad(\\sigma\\in G_L).\\)",
          "Equivalently, require every layer at \\(p\\) to have an entire partial \\(L\\)-function or, more weakly, one analytic on a neighbourhood of \\(\\{\\Re s>2\\}\\cup\\{2\\}\\). A partial function agrees on some right half-plane with",
          "=\\(\\prod_{w\\notin S}\\iota(Q_w)((Nw)^{-s})^{-1},\\qquad Q_w(T)=\\det(1-TV(\\operatorname{Frob}_w)),\\)",
          "for a finite set \\(S\\) containing the ramified places. Existence of one admissible prime and comparison giving entire completions characterizes realization. For curves there are entire completions at every prime and comparison with each constituent satisfying the weight-one Hasse–Weil condition.",
          "For every prime \\(\\ell\\), every ordering of the finite places and arbitrary \\(\\phi_v\\in G_K\\) the ordered product \\(\\prod_v(1-[\\phi_v]T_v)^{-1}\\) has a unique transfer along the completed group ring projection. This is the alternating class of a lift to a finite free resolution in degrees zero through two,",
          "=\\(x\\in K_1\\!\\left(\\mathbf Z_\\ell[[E]][[T_v:v\\text{ finite}]]\\right).\\)",
          "For \\(\\phi_v=\\pi(e_v)\\) and any representation \\(\\eta\\) of a finite quotient of \\(E\\) over a finite extension of \\(\\mathbf Q_\\ell\\), its [determinant value](#X116949N00002) is",
          "=\\(\\operatorname{Det}_\\eta(x)=\\prod_v\\frac{Q_{v,1}(T_v)}{Q_{v,0}(T_v)Q_{v,2}(T_v)}.\\)",
          "Here \\(Q_{v,i}\\) is the reverse characteristic polynomial on continuous \\(H^i(\\Delta,\\eta)\\) of the operator induced by \\(f\\mapsto(f\\circ\\operatorname{Ad}(e_v))\\eta(e_v)\\) on right equivariant homogeneous cochains.",
          "Frobenius choices exist at every \\(v\\). There is a continuous \\(\\varepsilon:G_K\\to\\mathbf Z_\\ell^\\times\\), cyclotomic for curves, giving the following formula for every ordering and every Frobenius choice. The permutation value on \\(E/R\\) is an Euler product with constant terms one. For a layer at this level, almost every local factor is the product over \\(w\\mid v\\) of",
          "=\\(\\det(1-TV(\\bar r))\\frac{\\prod_O(1-(qT)^{|O|})}{(1-T)(1-qT)}.\\)",
          "Here \\(T=T_v^{f(w/v)}\\) uses the residue degree, \\(r\\in R\\) is a lift of Frobenius at \\(w\\), \\(q=\\varepsilon(\\pi r)\\) and \\(O\\) runs over the \\(r\\)-orbits on cusp groups modulo \\(D\\)-conjugacy.",
          "For every such \\(\\varepsilon\\) and every finitely ramified layer, removing the elementary factors following the determinant gives the unique numerator \\(\\prod_{w\\mid v}Q_w(T_v^{f(w/v)})\\) almost everywhere. For odd \\(\\ell=p\\) and any comparison, realization is equivalent to admissibility together with either partial-function test at every level using these [recovered numerators](#X129491N00001) at \\(T_v=(Nv)^{-s}\\). The same two equivalences hold when one uses the cyclotomic character for the elementary factors."
        ]
      },
      {
        "title": "Tripod restriction and the curve \\(L\\)-group",
        "statement": [
          "Fix \\(2g+n>2\\). For \\(N\\ge n\\), write \\(B_N\\) for the profinite completion of the group of automorphisms of the discrete \\(N\\)-punctured surface group preserving each peripheral loop up to conjugacy and acting by inner automorphisms after filling the extra punctures. The configuration fibre \\(S_{g,N}\\to B_N\\) is injective with trivial centralizer and forgetting a point gives exact sequences",
          "=\\(1\\longrightarrow S_{g,N+1}\\longrightarrow B_{N+1}\\longrightarrow B_N\\longrightarrow1.\\)",
          "The [parameter group](#X116792N00001) \\(A_{g,n}\\) is the closed subgroup of the profinite group \\(\\operatorname{Out}(S_{g,n})\\) consisting of classes with a representative lifting to every \\(S_{g,N}\\) compatibly with filling. Lifts preserve each peripheral subgroup up to conjugacy and extend to \\(B_N\\) on the fibre. Lifts of the identity act on the fibre by conjugation in \\(B_N\\). One additional puncture suffices to test admissibility downstairs.",
          "Restriction to the tripod \\(S_{0,3}\\) formed using two additional punctures gives a continuous split surjection",
          "=\\(t:A_{g,n}\\twoheadrightarrow\\widehat{\\mathrm{GT}}=A_{0,3}.\\)",
          "Here \\(\\widehat{\\mathrm{GT}}\\) consists of the outer actions of Drinfeld pairs, each determining its pair uniquely. On the tripod \\(t\\) is the identity. An automorphism one puncture upstairs is admissible with prescribed tripod value exactly when it lifts an admissible automorphism downstairs of that value. The dual group \\(\\ker t\\) contains the closure of the pure mapping classes, with equality in genus zero.",
          "For every characteristic-zero field \\(K\\) there are embeddings \\(\\theta:\\overline{\\mathbf Q}\\hookrightarrow\\bar K\\) of the algebraic numbers in \\(\\mathbf C\\). For each \\(\\theta\\), the continuous Ihara action \\(i_\\theta:G_K\\to\\widehat{\\mathrm{GT}}\\) has kernel the pointwise stabilizer of \\(\\theta(\\overline{\\mathbf Q})\\). The curve \\(L\\)-group is the closed fibre product giving the split exact sequence",
          "=\\(1\\longrightarrow\\ker t\\longrightarrow A_{g,n}\\times_{\\widehat{\\mathrm{GT}}}G_K\\longrightarrow G_K\\longrightarrow1.\\)",
          "Over such \\(K\\) every curve has a geometric point and smooth proper completion, and every base point gives an extension whose type and hyperbolicity agree with the geometric ones. For a realization of hyperbolic type with rational cusps, each cusp subgroup is stable up to geometric conjugacy. The outer action gives a continuous parameter \\(\\rho:G_K\\to A_{g,n}\\) with \\(t\\circ\\rho=i_\\theta\\). This applies to each identification for a curve with rational missing points, in particular to a proper curve of genus at least two. After a finite extension splitting the boundary the assertion applies to every hyperbolic curve without changing type. Over \\(\\mathbf Q\\), both [the Ihara map](#X116950N00001) and projection of the fibre product to \\(A_{g,n}\\) are topological isomorphisms."
        ]
      },
      {
        "title": "Evaluation lines and multiplicity one",
        "statement": [
          "For every \\(g\\ge2\\) and prime \\(p\\) there exist curves of genus \\(g\\) over \\(\\overline{\\mathbf Q}\\) and closed pro-\\(p\\) surface groups \\(P\\) of genus \\(g\\). Fix any such \\(P\\). Every such curve admits a marking by an unramified \\(P\\)-cover of function fields and a frame of its holomorphic quadratic differentials.",
          "Consider forms on marked curves with frames, regular in families at some finite level, bounded at every complex embedding and satisfying \\(f(q)=\\det(M)^k f(Mq)\\) under a change of frame. For all sufficiently large weights \\(k\\) these conditions persist under linear combinations and the sup norms are finite also at every nonarchimedean embedding. Forms and linear functionals have unique translates under simultaneous changes of marking and constants.",
          "The [bounded dual](#X127761N00001) consists precisely of the functionals of finite height. Boundedness means a uniform norm bound across embeddings and bound one outside finitely many rational primes. Over \\(\\overline{\\mathbf Q}\\) the bounded dual is the algebraic direct sum",
          "=\\(\\bigoplus_{[F]}V_{[F]},\\qquad V_{[F]}=\\operatorname{span}\\{\\operatorname{ev}_{Y,q}:F(Y)\\simeq F\\}.\\)",
          "The index uses abstract isomorphism classes of function fields. Isomorphic marked curves give the same evaluation line and pairwise nonisomorphic marked curves give linearly independent evaluations. Translations take evaluations to evaluations and realize any prescribed function field isomorphism.",
          "Each summand is nonzero, stable and indecomposable. Its [equivariant endomorphism ring](#X127879N00001) is the field of moduli of a representative, a number field acting by scalars on the evaluations of that representative. Equivariant maps into bounded functionals stay in that summand, hence maps to distinct summands vanish. For any number field \\(K\\subset\\overline{\\mathbf Q}\\) and continuous outer action of \\(G_K\\) on \\(P\\), the bounded functionals fixed under the simultaneous action on markings and constants form a \\(K\\)-line exactly when the action comes from a curve, and vanish otherwise."
        ]
      },
      {
        "title": "Recognition of geometrically pro-\\(p\\) groups",
        "statement": [
          "Fix a prime \\(p\\) and a number field \\(K\\). Call \\(X\\) unramified at \\(v\\) if every lift to \\(E\\) of inertia at \\(v\\) acts on \\(\\Delta\\) by an inner automorphism. Suppose first that \\(\\Delta\\) is a closed pro-\\(p\\) surface group of genus \\(g\\ge2\\). Disregarding any cusp data, realization by a proper curve is equivalent to unramifiedness almost everywhere together with a proper local realization at every \\(v\\mid p\\), using some compatible embedding of algebraic closures at each \\(v\\). For every such \\(K,p,g\\) there are realizations and everywhere unramified extensions without a realization. For odd \\(p\\) proper realizations are unique up to isomorphism.",
          "Now impose hyperbolic pro-\\(p\\) type \\((g,n)\\) with the specified cusp groups. The [same local criterion](#X129264N00001), with the prescribed cusp inertia at every place over \\(p\\), is equivalent to global realization with those cusps. For every \\(p\\), including \\(2\\), this is equivalent both to every \\(p\\)-adic layer being Weil and to every \\(p\\)-adic layer being automorphic. For a closed surface kernel the layer criteria for proper realization take empty cusp data.",
          "The resulting curve is unique up to \\(K\\)-isomorphism. For any two specified based identifications respecting the cusps there is a [unique isomorphism](#X116786N00001) respecting them after a change of base point over the identity on constants. For every \\(p\\) and hyperbolic type there is a common number field admitting both realizations and everywhere unramified extensions without a realization."
        ]
      },
      {
        "title": "Extensions through the closed derived series",
        "statement": [
          "For every prime \\(p\\), genus \\(g\\) and profinite \\(G\\), every extension of \\(G\\) by \\(P\\) admits compatible projections to a chain of stages \\(E_k\\), and each chain has a limit unique up to isomorphism respecting the projections. For \\(g\\ge2\\), extensions by \\(P\\) and extensions by \\(D_k\\) for \\(k\\ge2\\) correspond to continuous outer actions up to conjugacy.",
          "For every \\(p\\) and \\(g\\ge2\\) there exist \\(G\\) and full \\(\\rho\\) admitting an extension by \\(P\\) over \\(\\rho\\) and a liftable stage over \\(\\rho\\) for every \\(k\\ge1\\)."
        ]
      },
      {
        "title": "Reconstruction of a lift from homology traces",
        "statement": [
          "Suppose \\(g\\ge2\\), \\(p\\ge4g-1\\), \\(G\\) profinite, \\(\\rho:G\\to\\operatorname{GSp}_{2g}(\\mathbf Z_p)\\) full with multiplier \\(\\mu\\), and \\(E_k\\) a stage over \\(\\rho\\). Write \\(D=D_k\\), \\(\\bar e\\) for the projection of \\(e\\in E_k\\) to \\(G\\), and primes on groups for closed commutators.",
          "For \\(N\\triangleleft E_k\\) open in \\(D\\), let \\(h_N(e)\\) be the homology trace of conjugation, computed by precomposition on continuous additive forms on \\(N\\) over \\(\\overline{\\mathbf Q}_p\\). A lift gives traces \\(V_N(e)\\) by taking the homology of the inverse image of \\(N\\) and evaluating at a lift of \\(e\\). These traces form an integral family in the following sense.",
          "Each \\(V_N\\) is the trace of a continuous \\(\\overline{\\mathbf Q}_p\\)-representation factoring through \\(E_k/N\\). Passage to larger \\(N\\) takes invariants, \\(V_D=\\operatorname{tr}\\rho\\) pulled back to \\(E_k\\), and if \\(k\\ge2\\) then \\(V_N=h_N\\) for \\(D'\\subseteq N\\). For \\(x\\in D\\) and \\(e\\in E_k\\) one has",
          "=\\(V_N(x)=2+(2g-2)[D:N]\\mathbf1_N(x),\\qquad V_N(e)\\in1+\\mu(\\bar e)+|C_{D/N}(eN)|\\mathbf Z_p.\\)",
          "For \\(U\\le D\\) open with \\(D^{(k-1)}\\subseteq U\\), take a character \\(\\chi\\) of \\(U\\) with open kernel. Its component is obtained by averaging \\(V_N\\) against \\(\\chi^{-1}\\) on \\(U/N\\), taking \\(N\\) to be the normal core in \\(E_k\\) of \\(\\ker\\chi\\), and restricting to the stabilizer of \\(\\chi\\). A property holds generically if it holds whenever \\(\\chi\\) is nontrivial on every element of a suitable finite subset of \\(U\\) disjoint from \\(U'\\).",
          "At \\(k=1\\), call a family unimodular if there is a continuous splitting along which each nontrivial character component for \\(U=D\\) is a representation trace on the corresponding stabilizer in \\(G\\) with determinant \\(\\mu^{g-1}\\). Every unimodular integral family gives a [unique lift](#X034059N00002) up to isomorphism over \\(E_1\\) realizing its traces exactly. On the full stabilizers in \\(E_1\\) these nontrivial components have irreducible traces of degree \\(2g-2\\).",
          "At \\(k\\ge2\\) every integral family determines a [unique lift up to isomorphism](#X040829N00005) over \\(E_k\\) by matching up to generic twists. This means that for each \\(U\\) as above the generic character components agree up to a continuous character on the stabilizer. Those components have irreducible traces of degree \\((2g-2)[D:U]\\)."
        ]
      },
      {
        "title": "Eigenforms, normalized towers and proper curves",
        "statement": [
          "Take \\(K\\) a number field, \\(G=G_K\\), \\(g\\ge2\\), \\(p\\ge4g-1\\) and \\(\\rho:G_K\\to\\operatorname{GSp}_{2g}(\\mathbf Z_p)\\) full with multiplier \\(\\chi_p\\). Fix a comparison \\(\\iota:\\overline{\\mathbf Q}_p\\simeq\\mathbf C\\). The tower tests always take empty cusp data.",
          "At a stage \\(E_k\\) over \\(\\rho\\) use one Artin type for each orbit of irreducible finite deck representations of \\(D=D_k\\). A type \\(\\theta\\) extends its representation to its stabilizer with finite image. The corresponding list of weight-one forms is over the field fixed by the projected stabilizer. For nontrivial deck type the ranks sum to \\((2g-2)\\dim\\theta\\).",
          "For \\(N\\triangleleft E_k\\) open in \\(D\\), sum over types trivial on \\(N\\) and cosets of their stabilizers. The trace uses the conjugated Artin character, extended by zero, times the Hecke trace of the list at the corresponding conjugated prime \\(w\\), multiplied by \\(\\sqrt{Nw}\\) and transported by \\(\\iota^{-1}\\). The eigenform tests impose the base trace, the abelian-cover traces from stage two on and the integrality congruence above with \\(1+Nv\\) at Frobenius. Each test is required to hold at all Frobenius lifts over almost all \\(v\\). Stage one also requires a common splitting trivializing the types on the intersection of their domains with its image, and Satake product one almost everywhere for each list of nontrivial type.",
          "Each eigenform determines a unique lift up to isomorphism. Its traces at Frobenius match an integral family generically twisted from the lift traces, with exact matching also required at stage one. Lists attached to types containing a generic character up to conjugacy have length one, as do the lists for every nontrivial type at stage one. Conversely a lift admits exact matching if and only if its \\(p\\)-adic layers at open subgroups containing the transition kernel are Weil, with unimodularity of the lift family required in addition at stage one.",
          "A tower starts over \\(\\rho\\), has an eigenform at each stage matching the next lift up to twist, and preserves the form traces under pullback. First stages of any two such towers are isomorphic. A stage isomorphism preserving the form traces lifts to an isomorphism of the next stages commuting with descent. Every tower has a limit over \\(\\rho\\) matching its forms up to twist.",
          "A tower is normalized when all the matches are exact. The limits of normalized towers are precisely the extensions by \\(P\\) over \\(\\rho\\) with a first projection giving a unimodular family and all \\(p\\)-adic layers Weil. Two normalized towers admit compatible stage isomorphisms preserving form traces exactly when their limits are isomorphic over \\(G_K\\).",
          "Every profinite curve extension of type \\((g,0)\\) in this range has a quotient over \\(G_K\\) with geometric kernel \\(P\\), and each such quotient over \\(\\rho\\) occurs as a normalized limit. A tower produces a proper curve when its limit is the geometrically pro-\\(p\\) fundamental group of the curve. Every normalized tower produces a curve with realization over \\(\\rho\\), every such curve occurs, and two normalized towers are isomorphic precisely when their curves are \\(K\\)-isomorphic.",
          "For every \\(K\\) and \\(g\\ge2\\), a full representation under such a curve quotient necessarily has cyclotomic multiplier at any prime. Full examples exist over each \\(K\\) for \\(p\\ge5\\). For \\(p\\ge4g-1\\) comparisons exist and there is a full cyclotomic \\(\\rho\\) admitting normalized towers for every comparison."
        ]
      },
      {
        "title": "Asymmetry and removal of character twists",
        "statement": [
          "Suppose \\(g\\ge3\\) and \\(p\\ge4g-1\\). For an extension \\(\\pi:E\\to G\\) with kernel \\(D\\) over a full \\(\\rho\\), asymmetry means that for every \\(1\\ne m\\in\\mathbf Z_p^\\times\\) there are \\(N\\triangleleft E\\) open in \\(D\\) with \\(D'\\subseteq N\\), an integer \\(j\\ge0\\) congruent to \\(m\\) modulo \\(d=[D:N]\\), \\(x\\in D\\) and \\(u\\) in the closed commutator of \\(\\ker(\\rho\\circ\\pi)\\) such that the homology traces \\(h_N\\) satisfy",
          "=\\(\\left|\\frac{h_N(x^ju)-h_N(xu)}d\\right|_p=1.\\)",
          "For any profinite \\(G\\), assume \\(\\mu\\) takes a value of infinite order, the first stage of a chain lies over \\(\\rho\\) and its second stage is asymmetric. Take integral families on its stages that are generic twists of the corresponding lift families and agree under pullback. If each trace comes from a representation having some element with no root of unity as eigenvalue, the families equal the lift families exactly. For every \\(p,g\\) in this range there exist such \\(G,\\rho\\), chains and families, as well as an asymmetric extension by \\(P\\) over that \\(\\rho\\) with the same nonzero weight property for its homology traces.",
          "For a number field \\(K\\), set \\(G=G_K\\) and fix a comparison and a full \\(\\rho\\) with cyclotomic multiplier. A form tower is asymmetric when its second stage is. This is equivalent to asymmetry of any limit. Such a tower is normalized and matches exactly for every compatible system of limit projections. Every subgroup normal in the limit and open in its geometric kernel is the inverse image of one of the same kind at some finite stage.",
          "Asymmetric towers have as limits precisely the asymmetric extensions by \\(P\\) over \\(\\rho\\) with a unimodular first projection and Weil layers. Isomorphism of these towers is equivalent to isomorphism of their limits. They classify exactly the [asymmetric curves](#X129493N00001), namely the proper curves admitting an asymmetric geometric pro-\\(p\\) realization over \\(\\rho\\), with existence in both directions and the same isomorphism criterion.",
          "If a profinite curve extension of type \\((g,0)\\) has an asymmetric quotient over \\(\\rho\\), there is a tower limiting to that quotient. It is isomorphic to every tower for the same comparison and \\(\\rho\\) whose limit is any quotient of that curve extension. Over a finite extension of each given number field one can realize such an asymmetric quotient for some full cyclotomic action. One can also choose the extension field and action so that asymmetric towers exist for every comparison."
        ]
      }
    ],
    "idea": [
      "The [function field argument](#X028839N00003) first obtains local fixed places at almost all primes of good reduction. One adds a puncture so that the lifted section normalizes its inertia. The resulting local realizations and finite ramification allow [local-to-global reciprocity](#X129477N00002) to recover a punctured curve. The homomorphism theorem transports the fixed place back to the original function field. Uniqueness gives compatibility through finite covers and hence the open and birational statements.",
      "To recognize a curve, one studies the homology of covers after filling their cusps. The [reciprocity law](#X129478N00002) compares the resulting layers with Jacobians and weight-one forms. In the tower problem the [limit theorem for forms](#X129481N00004) uses the successive derived quotients of a closed surface group. Exact traces give Weil layers in the limit. The [reconstruction from the limit](#X033204N00001) uses closed pro-\\(p\\) reciprocity and uniqueness to identify the proper curve."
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
    "title": "The Grothendieck–Katz \\(p\\)-curvature criterion and the generic differential Galois group",
    "lead": "On a smooth integral scheme over a characteristic-zero field, an integrable connection becomes trivial on a finite étale cover exactly when its \\(p\\)-curvatures vanish for all large primes. Over function fields the curvatures determine the generic differential Galois Lie algebra.",
    "setup": [
      "Let \\(k\\) be a field of characteristic zero. For a commutative \\(k\\)-algebra \\(S\\) and an \\(S\\)-module \\(M\\), an integrable \\(k\\)-connection assigns to each \\(k\\)-derivation \\(D\\) of \\(S\\) an additive operator \\(\\nabla_D\\) on \\(M\\), \\(S\\)-linearly in \\(D\\), such that",
      "=\\(\\nabla_D(fm)=D(f)m+f\\nabla_Dm,\\qquad [\\nabla_D,\\nabla_E]=\\nabla_{[D,E]}.\\)",
      "For a finite locally free sheaf \\(\\mathcal E\\) on a smooth integral \\(k\\)-scheme \\(X\\), use these operators on every affine open \\(U\\), with \\(S=\\mathcal O_X(U)\\) and \\(M=\\mathcal E(U)\\). The operators on nested affine opens must commute with restriction whenever the derivations agree under restriction on functions.",
      "In a basis \\(e=(e_1,\\ldots,e_n)\\) of a free module, write \\(\\nabla_D=D+A_e(D)\\) on column vectors. A model of \\(S\\) consists of a finitely generated \\(\\mathbb Z\\)-subalgebra \\(R\\subseteq k\\) and a smooth \\(R\\)-subalgebra \\(B\\subseteq S\\) such that \\(k\\otimes_R B\\to S\\) is injective and each \\(a\\in S\\) satisfies \\(sa\\in k[B]\\) for some \\(s\\in k[B]\\cap S^\\times\\). It is a model of definition in \\(e\\) if \\(A_e(D)\\in M_n(B)\\) for every \\(D\\) preserving \\(B\\).",
      "For \\(\\mathfrak h\\subseteq M_n(S)\\) the curvature test on this model is as follows. For every sufficiently large rational prime \\(p\\) and every pair of \\(k\\)-derivations \\(D,D'\\) preserving \\(B\\) with \\(D^p(f)-D'(f)\\in pB\\) for all \\(f\\in B\\), there must exist \\(N\\in\\mathfrak h\\) with",
      "=\\(\\bigl([\\nabla_D^p e_j-\\nabla_{D'}e_j]_e\\bigr)_{j=1}^n-N\\in M_n(pB).\\)",
      "The brackets give the columns and powers denote iteration. We say the \\(p\\)-curvatures lie in \\(\\mathfrak h\\) if the test holds on some model of definition. Vanishing means \\(\\mathfrak h=\\{0\\}\\). For a bundle, vanishing requires this condition in some frame on some nonempty affine open.",
      "In the function field assertions \\(L/k\\) is a field extension essentially of finite type. For a sequence \\((c_p)\\) in \\(L\\) write \\(c_p\\equiv0\\) if there is one finitely generated \\(\\mathbb Z\\)-subalgebra \\(R_0\\subseteq L\\) for which \\(c_p\\in pR_0\\) at every sufficiently large prime. Here \\(R_0\\) and the threshold may depend on the sequence."
    ],
    "parts": [
      {
        "title": "Finite étale triviality",
        "statement": [
          "For every \\(X,\\mathcal E,\\nabla\\) as above, the \\(p\\)-curvatures vanish if and only if there are a finite étale surjection \\(\\pi:Y\\to X\\) and a horizontal isomorphism \\(\\phi:\\pi^*\\mathcal E\\simeq\\mathcal O_Y^n\\). Horizontality means that for each affine open \\(U\\subseteq X\\), each \\(k\\)-derivation \\(D\\) on \\(U\\), each \\(\\mathbb Z\\)-derivation \\(\\delta\\) on \\(\\mathcal O_Y(\\pi^{-1}U)\\) extending \\(D\\) and each \\(m\\in\\mathcal E(U)\\),",
          "=\\(\\phi_i(\\pi^*\\nabla_Dm)=\\delta\\bigl(\\phi_i(\\pi^*m)\\bigr)\\qquad(1\\le i\\le n).\\)"
        ]
      },
      {
        "title": "Independence of the open set, frame and model",
        "statement": [
          "On every nonempty affine open on which \\(\\mathcal E\\) is free, every frame admits a model of definition. On each such model the test with \\(\\mathfrak h=\\{0\\}\\) is equivalent to vanishing on \\(X\\).",
          "For an integrable connection on an \\(n\\)-dimensional \\(L\\)-space \\(V\\), let \\(e,e'=eP\\) be any two bases. A model of definition in \\(e'\\) exists. For every \\(L\\)-linear subspace \\(\\mathfrak h\\subseteq M_n(L)\\), containment of the \\(p\\)-curvatures in \\(\\mathfrak h\\) in \\(e\\) is equivalent to the test for \\(P^{-1}\\mathfrak hP\\) in \\(e'\\) on any prescribed model of definition in that basis."
        ]
      },
      {
        "title": "Algebraic Lie algebras",
        "statement": [
          "Over any field \\(L\\), including fields of positive characteristic, let \\(H\\subseteq\\mathrm{GL}_{n,L}\\) be a subgroup defined on all commutative \\(L\\)-algebras by polynomial equations in the matrix entries. Then the following set is an \\(L\\)-linear subspace of \\(M_n(L)\\).",
          "=\\(\\operatorname{Lie}H=\\{N\\in M_n(L):I+\\epsilon N\\in H(L[\\epsilon]/(\\epsilon^2))\\}.\\)"
        ]
      },
      {
        "title": "The generic differential Galois group",
        "statement": [
          "Return to the function field \\(L/k\\) and an integrable connection on \\(V\\) in a basis \\(e\\). There exists an algebraic subgroup \\(G\\subseteq\\mathrm{GL}_{n,L}\\) characterized by the following stabilizers. Let \\(c\\) run through the constructions from \\(L\\) and \\(V\\) by finite direct sums, duals and tensor products. Write \\(dc\\) for the infinitesimal action. For each commutative \\(L\\)-algebra \\(T\\), a matrix \\(g\\in\\mathrm{GL}_n(T)\\) belongs to \\(G(T)\\) exactly when \\(c(g)\\) preserves \\(T\\otimes_L W\\) for every such \\(c\\) and every \\(L\\)-subspace \\(W\\subseteq c(V)\\) stable under all operators \\(D+dc(A_e(D))\\).",
          "The \\(p\\)-curvatures lie in \\(\\operatorname{Lie}G\\). For every algebraic subgroup \\(H\\subseteq\\mathrm{GL}_{n,L}\\) whose Lie algebra contains the \\(p\\)-curvatures in the same reduction sense, one has \\(\\operatorname{Lie}G\\subseteq\\operatorname{Lie}H\\)."
        ]
      },
      {
        "title": "Horizontal bases over finite field extensions",
        "statement": [
          "Take \\(F_j\\in M_n(L)\\) and \\(g_j\\in L\\) for \\(1\\le j\\le m\\). For every map \\(D:L\\to L\\) put",
          "=\\(T_D(v)=D(v)+\\sum_{j=1}^m D(g_j)F_jv,\\)",
          "where \\(D\\) acts entrywise. Suppose the operators for \\(k\\)-derivations give an integrable connection. Then \\((T_D^pv-T_{D^p}v)_a\\equiv0\\) for every \\(k\\)-derivation \\(D\\), every \\(v\\in L^n\\) and every coordinate \\(a\\) if and only if there is a finite field extension \\(M/L\\) such that \\(M^n\\) is spanned over \\(M\\) by the solutions of",
          "=\\(dv+\\sum_{j=1}^m F_jv\\,dg_j=0\\qquad\\text{in }(\\Omega^1_{M/k})^n.\\)",
          "In \\(T_{D^p}\\) the map \\(D^p\\) is the \\(p\\)-fold iterate on \\(L\\)."
        ]
      },
      {
        "title": "A test in transcendence coordinates",
        "statement": [
          "Let \\(x_1,\\ldots,x_d\\) be a transcendence basis of \\(L/k\\), and let \\(D_i\\) be \\(k\\)-derivations with \\(D_ix_j=\\delta_{ij}\\). Suppose \\(A_i\\in M_n(L)\\) satisfy",
          "=\\(D_iA_j+A_iA_j=D_jA_i+A_jA_i\\qquad(1\\le i,j\\le d).\\)",
          "If \\(((D_i+A_i)^p e_b)_a\\equiv0\\) for all \\(i,a,b\\), where \\(e_b\\) are the standard columns, then over some finite extension \\(M/L\\) the solutions of \\(dv+\\sum_i A_i v\\,dx_i=0\\) span \\(M^n\\)."
        ]
      },
      {
        "title": "Formal solutions on the affine line",
        "statement": [
          "Let \\(0\\ne q\\in k[x]\\) and \\(A\\in M_r(k[x])\\). Define polynomial matrices by",
          "=\\(B_0=I,\\qquad B_{m+1}=qB_m'-mq'B_m+B_mA.\\)",
          "Suppose a single finitely generated \\(\\mathbb Z\\)-subalgebra \\(R\\subseteq k\\) satisfies \\(B_p\\in M_r(pR[x])\\) for every sufficiently large prime \\(p\\). For every field extension \\(K/k\\), every \\(a\\in K\\) and every formal solution \\(y\\in K[[t]]^r\\) of",
          "=\\(q(a+t)y'=A(a+t)y,\\)",
          "each component of \\(y\\) is algebraic over \\(K[t]\\). This includes centers with \\(q(a)=0\\)."
        ]
      },
      {
        "title": "Integral systems over number fields",
        "statement": [
          "Let \\(k\\) be a number field, \\(0\\ne q\\in\\mathcal O_k[x]\\) and \\(A\\in M_r(\\mathcal O_k[x])\\). If every coefficient of every entry of \\(B_p\\) is divisible by \\(p\\) in \\(\\mathcal O_k\\) for all sufficiently large rational primes \\(p\\), the formal solutions above are algebraic for all \\(K/k\\) and all centers. There also exist a finite extension \\(F/k(x)\\), a \\(k\\)-derivation \\(D\\) of \\(F\\) and \\(Y\\in\\mathrm{GL}_r(F)\\) such that",
          "=\\(Dx=1,\\qquad qDY=AY.\\)",
          "The same fundamental matrix conclusion holds if, for all but finitely many maximal ideals \\(\\mathfrak p\\) of \\(\\mathcal O_k\\), the equation \\(\\bar qY_{\\mathfrak p}'=\\bar A Y_{\\mathfrak p}\\) has a solution \\(Y_{\\mathfrak p}\\in M_r((\\mathcal O_k/\\mathfrak p)[x])\\) with nonzero determinant."
        ]
      },
      {
        "title": "Scalar equations with integral coefficients",
        "statement": [
          "Take \\(a_0,\\ldots,a_r\\in\\mathbb Z[x]\\) with \\(a_r\\ne0\\). Suppose that for every sufficiently large prime \\(p\\) the reduction of \\(\\sum_{i=0}^r a_i y^{(i)}=0\\) has \\(r\\) solutions in \\(\\mathbb F_p[x]\\) which are linearly independent over \\(\\mathbb F_p[x^p]\\) or have nonzero Wronskian. Then for every characteristic-zero field \\(K\\) and every \\(s\\in K\\), each formal solution \\(y\\in K[[t]]\\) of",
          "=\\(\\sum_{i=0}^r a_i(s+t)y^{(i)}=0\\)",
          "is algebraic over \\(K[t]\\). At order zero the only solution is zero."
        ]
      }
    ],
    "idea": [
      "The recurrence on the line comes from \\(q^m y^{(m)}=B_my\\). In the proof of the [number-field criterion](#X106339N00001), one reduces to systems whose normalized fundamental matrix has linearly independent entries over the polynomial ring. In that case the Frobenius eigenvalue comparisons give a [common exponent](#X029575N00004) for their ratios between periodic points and the base point. At arbitrarily large suitable primes this yields torsion of bounded exponent in the reductions, and a [trace relation](#X016096N00002) forces algebraicity. A reduced polynomial solution matrix with nonzero determinant forces \\(\\bar B_p=0\\) since its \\(p\\)th derivative vanishes. The scalar equation gives such a matrix via the [companion system](#X011416N00007).",
      "[Specialization](#X020611N00019) extends the power series argument to algebraically closed constants of characteristic zero. The [induction on coordinates](#X020609N00004) solves in one direction first. Integrability makes the remaining equations descend in this frame to the constants of the first derivation. Repeating gives a horizontal basis over a finite extension. In the converse direction the iterated product rule on horizontal vectors gives the [function field test](#X011392N00020). Comparing the coordinate tests under [changes of basis](#X020610N00003) and on [different models](#X020610N00007) gives the independence assertions.",
      "For a bundle, normalize \\(X\\) in the field generated by a generic fundamental matrix. Its entries are integral locally, and base derivations lift to the resulting finite algebra, giving [étaleness](#X016076N00024). The [normalization argument](#X018397N00015) then extends the trivialization. Conversely, a horizontal trivialization on a finite étale cover gives a fundamental matrix at the generic point and hence [vanishing on a model](#X018403N00021).",
      "For the [generic group](#X013678N00028), compatibility of curvature with tensor constructions gives containment in its Lie algebra. For [minimality](#X018399N00018), express membership in the Lie algebra of a proposed subgroup as preservation of a line in a tensor construction. A [subconnection containing this line](#X011394N00039) has scalar curvatures. On its endomorphisms the curvatures therefore vanish. Horizontal endomorphisms then span after algebraic extension, forcing the generic Lie algebra to act on the subconnection by scalars and thus to preserve the line."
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
    "title": "Ramanujan for \\(\\mathrm{GL}_n\\) over number fields",
    "lead": "The shorter name Ramanujan denotes the entire Ramanujan–Selberg theorem for \\(\\mathrm{GL}_n(\\mathbb A_F)\\), every number field \\(F\\) and every positive rank \\(n\\), including its local and classical assertions.",
    "setup": [
      "Let \\(F\\) be a number field, \\(n\\ge1\\), \\(G=\\mathrm{GL}_n(\\mathbb A_F)\\) and \\(Z\\) its centre. Use complex representations and functions. A Petersson coefficient pairs a right translate with a second vector of the same unitary central character, integrating on \\(G/(\\mathrm{GL}_n(F)Z)\\) with invariant probability and inverse coset representatives. Almost square integrability means membership in \\(L^p\\) for every real \\(p>2\\) and every Haar measure. Modulo the centre this is required of the descended absolute value.",
      "At a finite place \\(v\\), put \\(K_v=\\mathrm{GL}_n(\\mathcal O_v)\\) and write \\(q_v\\) for the residue cardinality. For a uniformizer \\(\\varpi\\) let \\(t_i=\\operatorname{diag}(\\varpi I_i,I_{n-i})\\). The Hecke operator \\(T_{v,i}\\) is the unnormalized sum of right translations over \\(K_vt_iK_v/K_v\\). The Satake convention gives eigenvalue \\(q_v^{i(n-i)/2}e_i(A_v)\\) for a multiset \\(A_v\\) of size \\(n\\), with \\(e_i\\) the elementary symmetric polynomial.",
      "At infinity write \\(F_\\infty=\\prod_{w\\mid\\infty}F_w\\), \\(C_n=(n^3-n)/12\\). Let \\(D_{ab}\\) denote the derivative of right translation by \\(\\exp(tE_{ab})\\) at zero, and \\(D'_{ab}\\) the corresponding derivative for \\(iE_{ab}\\) at a complex place, zero at a real place. Use the place Laplacian",
      "=\\(\\Delta_w=-\\frac12\\sum_{a,b}(D_{ab}D_{ba}-D'_{ab}D'_{ba}).\\)",
      "The name Ramanujan here denotes [the full Ramanujan–Selberg assertion](#X129495N00003). The six clauses below have exactly the domains, hypotheses, auxiliary conclusions and normalizations of that theorem, including the distinction between an arbitrary number field \\(F\\) and a subfield \\(k\\subset\\overline{\\mathbb Q}\\) in the eigenform comparison."
    ],
    "parts": [
      {
        "title": "Unitary cuspidal representations and their parameters",
        "statement": [
          "For every compatible system of local Artin maps, epsilon factors and Langlands correspondences, every unitary cuspidal representation of \\(G\\) and every matching parameter family are tempered at all places. Locally some nonzero vector has diagonal Petersson coefficient almost square integrable on \\(\\mathrm{SL}_n(F_v)\\). The real twists of the finite parameters vanish, the radial exponents at infinity are purely imaginary, and all spherical Satake parameters have modulus one."
        ]
      },
      {
        "title": "Eigenforms, local coefficients and Artin models",
        "statement": [
          "For \\(F=k\\subset\\overline{\\mathbb Q}\\) the adelic and restricted product realizations agree. A bounded continuous nonzero cusp form with central character and Satake data almost everywhere belongs to a unique unitary cuspidal representation determined by those data among all ranks. Every unitary cuspidal representation admits a finite vector realizing its spherical and infinitesimal data simultaneously. Petersson coefficients of two cuspidal \\(L^2\\) functions with the same unitary character converge absolutely and are locally almost square integrable modulo the centre.",
          "For a smooth irreducible unitarizable finite local representation the condition that all smooth coefficients be almost square integrable modulo the centre is equivalent to \\(|d|q_v^{i(n-i)/2}\\le1\\) for every eigenvalue \\(d\\) of \\(t_i\\) on the unnormalized upper block Jacquet module, every uniformizer and \\(0<i<n\\). For generic representations this is also equivalent to zero real parameter twists. Cuspidal components satisfy these criteria, including at ramified places, where their inverse standard factors are products of \\(1-\\beta q_v^{-s}\\) with \\(|\\beta|=q_v^{-j/2}\\) for integers \\(j\\ge0\\). On vectors fixed by the integral upper block unipotents, the sum of their residue representatives followed by \\(t_i\\) has eigenvalues of modulus at most \\(q_v^{i(n-i)/2}\\).",
          "On a right \\(K_v\\)-invariant adelic cusp form, even a single equation \\(T_{v,i}f=c_i f\\) gives \\(|c_i|\\le\\binom ni q_v^{i(n-i)/2}\\). In particular the first block satisfies",
          "=\\(|c_1|\\le n q_v^{(n-1)/2}.\\)",
          "The Artin comparison identifies unitary Artin models with duals of continuous complex Galois representations after identifying algebraic closures over \\(k\\). The corresponding unitary isobaric sum is determined by the arithmetic Frobenius polynomials of the original representation almost everywhere, and the comparison holds at every spherical place."
        ]
      },
      {
        "title": "Archimedean parameters and components",
        "statement": [
          "For every \\(F\\) and positive rank, unitary cuspidal representations exist. For every embedding at infinity the local classification for \\(\\mathrm{GL}_n(\\mathbb R)\\) or \\(\\mathrm{GL}_n(\\mathbb C)\\) holds with its Weil parameter and Langlands quotient descriptions. The eight tests for temperedness agree. Each global unitary cuspidal representation has a unique archimedean component up to unitary equivalence, with the Petersson realization and matching parameters, and it satisfies all eight tests."
        ]
      },
      {
        "title": "The classical real bound",
        "statement": [
          "On \\(\\mathrm{GL}_n(\\mathbb R)\\) let \\(f\\) be smooth, bounded, nonzero, left invariant by a principal congruence subgroup of level \\(N\\ge1\\) in \\(\\mathrm{SL}_n(\\mathbb Z)\\), right invariant by orthogonal similitudes and cuspidal at every integral special linear change of cusp. Every specified infinitesimal character has purely imaginary entries. Any Laplace eigenvalue is real and at least \\(C_n/2\\)."
        ]
      },
      {
        "title": "Haar measures",
        "statement": [
          "The groups \\(\\mathrm{SL}_n(F_v)\\) at finite places and the groups \\(\\mathrm{SL}_n(\\mathbb R)\\) and \\(\\mathrm{SL}_n(\\mathbb C)\\) admit Haar measures, including in rank zero."
        ]
      },
      {
        "title": "Congruence bounds and rank two",
        "statement": [
          "A function on \\(\\mathrm{GL}_n(F_\\infty)\\) is a congruence cusp form exactly when it lies in the span of restrictions of unitary cuspidal vectors and itself transforms by a unitary central character of finite order on global units. Every such function is bounded. For a nonzero form right invariant by \\(\\mathrm{SO}(n)\\) at a real place or \\(\\mathrm U(n)\\) at a complex place, any eigenvalue at that place is real and satisfies",
          "=\\(\\lambda_{\\mathbb R}\\ge\\frac{n^3-n}{24},\\qquad \\lambda_{\\mathbb C}\\ge\\frac{n^3-n}{6}.\\)",
          "With these invariances everywhere the total Laplace eigenvalue, if specified, is real and at least \\((r_1+4r_2)C_n/2\\), where \\(r_1,r_2\\) count real and complex places.",
          "For a nonzero rank-two Maass cusp form, the complex threshold is \\(1\\). At a real place of integral weight \\(k\\), the only possible eigenvalues below \\(1/4\\) are",
          "=\\(\\ell(2-\\ell)/4,\\qquad \\ell\\in\\mathbb Z,\\qquad 2\\le\\ell\\le|k|,\\qquad \\ell\\equiv k\\pmod2.\\)",
          "The rank-two Maass lifting, holomorphicity criterion, Hecke eigenfamily and adelization correspondences, existence for each integral weight and rational specializations all hold with the same normalizations."
        ]
      }
    ],
    "idea": [
      "Apply [the six assertions together](#X129495N00003) to the same data. For instance, the first block eigenvalue in the spherical case is \\(q_v^{(n-1)/2}\\) times the sum of \\(n\\) Satake parameters of modulus one. The triangle inequality gives the displayed bound. Elementary symmetric functions give the [other block bounds](#X128611N00003).",
      "At a real spherical place the exponents \\(z\\) are purely imaginary. In the [Casimir formula](#X128964N00016), the contribution \\(-\\frac12\\sum_z z^2\\) is therefore nonnegative. At a complex place both conjugate embeddings contribute. The local estimates and the proof of the full theorem are unchanged."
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
    "title": "The Riemann hypothesis by weight for Galois representations and cohomology over number fields",
    "lead": "For \\(G_F\\) over a number field \\(F\\), this result joins integral trace bounds, reciprocity for \\(\\mathrm{GL}_r(\\mathbb A_F)\\) and the Hasse–Weil theorem. A pure completion of weight \\(w\\) has zero line \\(\\Re s=(w+1)/2\\).",
    "setup": [
      "Let \\(F\\) be a number field, \\(G_F=\\operatorname{Gal}(\\overline F/F)\\) and \\(\\mathbb A_F\\) its ring of adeles. For a prime \\(\\ell\\) write \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\) and let \\(\\chi_\\ell\\) be the cyclotomic character. At each finite place \\(v\\) write \\(q_v=\\#\\kappa(v)\\) and \\(I_v\\) for inertia at a chosen prime above \\(v\\). An arithmetic Frobenius lift \\(g_v\\) acts on residues by \\(x\\mapsto x^{q_v}\\). Write \\(\\Phi_v=g_v^{-1}\\) for geometric Frobenius.",
      "Consider continuous finite-dimensional representations over \\(E_\\ell\\) unramified outside a finite set. A trace exponent of \\(\\rho\\) is a real number \\(\\theta\\) for which there is a set of places of natural density one in norm order where every lift gives an integer \\(a_v=\\operatorname{tr}\\rho(g_v)\\) with \\(|a_v|\\le Cq_v^\\theta\\) for one constant \\(C\\). Call \\(\\rho\\) integral if it has a trace exponent. A good place for \\(\\rho\\) lies over a prime \\(p\\ne\\ell\\) unramified in \\(F\\) with \\(\\rho\\) unramified everywhere over \\(p\\).",
      "For this trace convention let \\(L^S(U,s)\\) be the Euler product outside a finite set \\(S\\) of the factors \\((1-\\alpha q_v^{-s})^{-1}\\) over eigenvalues of \\(g_v\\) on inertia coinvariants \\(U_{I_v}\\), counted with multiplicity via an embedding \\(E_\\ell\\hookrightarrow\\mathbb C\\). The geometric convention instead uses \\(\\Phi_v\\) on inertia invariants away from \\(\\ell\\). On the full spaces the two conventions are related by",
      "=\\(\\rho^\\vee(\\Phi_v)=\\rho(g_v)^{\\mathsf t}.\\)",
      "A geometric representation \\(\\rho\\colon G_F\\to\\mathrm{GL}_r(E_\\ell)\\) is continuous, unramified outside a finite set and de Rham at every place above \\(\\ell\\). Allow \\(r=0\\) and arbitrary extensions between constituents subject to these conditions. For a field isomorphism \\(\\iota\\colon E_\\ell\\xrightarrow{\\sim}\\mathbb C\\), purity of weight \\(w\\in\\mathbb Z\\) means that at infinitely many finite places all eigenvalues of \\(\\rho(\\Phi_v)\\) have modulus \\(q_v^{w/2}\\) under \\(\\iota\\), for every lift.",
      "Fix any compatible Artin maps, epsilon factors and local Langlands correspondences. An isobaric family \\(\\psi\\) on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) is the sum, place by place, of the parameters of cuspidal representations of \\(\\mathrm{GL}_{r_j}(\\mathbb A_F)\\) with \\(\\sum_j r_j=r\\). The empty sum is allowed. A term of exponent \\(x\\) becomes unitary upon twisting by \\(|\\det|^{-x}\\). Algebraicity means that its archimedean characters on \\(\\mathbb C^\\times\\) have the form \\(z^{-p}\\bar z^{-q}\\) with \\(p,q\\in\\mathbb Z\\).",
      "Write \\(H^i_\\ell(X)=H^i_{\\mathrm{\\acute et}}(X_{\\overline F},\\mathbb Q_\\ell)\\) for geometric étale cohomology in degree \\(i\\ge0\\) and extend scalars to \\(E_\\ell\\) for comparing representations. A twist by \\(t\\in\\mathbb Z\\) multiplies the action by \\(\\chi_\\ell^{-t}\\), of Hodge–Tate weight \\(t\\). Good reduction of a smooth proper scheme of relative dimension \\(d\\) means a smooth proper model of that relative dimension over \\(\\mathcal O_{F,v}\\). For projective good reduction require a smooth projective model.",
      "The trace, reciprocity and cohomological assertions have independent quantifiers. In particular their fields, coefficient primes and representations need not coincide."
    ],
    "parts": [
      {
        "title": "The least trace exponent",
        "statement": [
          "The full assertion of [purity and the Riemann hypothesis](#X129495N00006) holds. For integral \\(\\rho\\) every composition factor \\(T_j\\) has a weight \\(w_j\\in\\mathbb Z_{\\ge0}\\). At every good place the eigenvalues of \\(T_j(g_v)\\) are algebraic integers of modulus \\(q_v^{w_j/2}\\) under every complex embedding. The characteristic polynomials of \\(\\rho(g_v)\\) and of the sum of its factors of each fixed weight belong to \\(\\mathbb Z[T]\\). For positive rank put \\(W=\\max_j w_j\\). Then",
          "=\\(\\min\\{\\theta\\mid\\theta\\text{ is a trace exponent of }\\rho\\}=\\frac W2.\\)"
        ]
      },
      {
        "title": "Partial products and sums of traces",
        "statement": [
          "For an integral \\(\\rho\\) of positive rank take any finite \\(S\\) containing all places that are not good. Put \\(a=\\lfloor W/2\\rfloor\\) and let \\(m\\) count the composition factors \\(\\chi_\\ell^a\\) of \\(\\rho\\). The Euler product converges on \\(\\Re s>1+W/2\\) and continues meromorphically to the plane. The function",
          "=\\(f(s)=(s-a-1)^m L^S(\\rho,s)\\)",
          "extends holomorphically to \\(\\Re s>W/2\\). Every zero there has real part \\((W+1)/2\\). In that half-plane the number of zeros counted with multiplicity at ordinates in \\([y-1,y+1]\\) is \\(O_f(\\log(2+|y|))\\). For the arithmetic traces at good places,",
          "=\\(\\sum_{\\substack{v\\ \\mathrm{good}\\\\q_v\\le x}}a_v\\log q_v=\\frac{m x^{a+1}}{a+1}+O\\!\\left(x^{(W+1)/2}\\log^2 x\\right).\\)"
        ]
      },
      {
        "title": "Completion of a single weight",
        "statement": [
          "Let \\(U\\) have rank \\(d\\) and suppose each of its composition factors occurs in an integral \\(\\rho\\) with the same weight \\(w\\). Let \\(S\\) contain the places that are not good for \\(\\rho\\) and those where \\(U\\) ramifies. Write \\(z=s-w/2\\) and let \\(m\\) count the factors \\(\\chi_\\ell^{\\lfloor w/2\\rfloor}\\) of \\(U\\), so \\(m=0\\) for odd \\(w\\). The function given on \\(\\Re z>1\\) by",
          "=\\(\\xi(s)=[z(z-1)]^m Q^s\\Gamma_{\\mathbb R}(z)^a\\Gamma_{\\mathbb R}(z+1)^b\\prod_{h\\in H}\\Gamma_{\\mathbb C}(s-h)\\,R(s)L^S(U,s)\\)",
          "has a unique choice of the following data giving an entire completion of order at most one with the reflection and zero condition below. The scale \\(Q\\) is positive, \\(a,b\\) are nonnegative integers, both zero for odd \\(w\\), and \\(H\\) is a multiset of integers \\(0\\le h<w/2\\) with \\(a+b+2|H|=d[F:\\mathbb Q]\\). The correction \\(R\\) is a quotient of finite products of \\(1-\\alpha p^{-s}\\) with \\(|\\alpha|\\le p^{w/2}\\) for rational primes \\(p\\), unique as a function on \\(\\Re z>0\\). For the root number \\(\\eta\\) of modulus one,",
          "=\\(\\xi(s)=\\eta\\,\\overline{\\xi(w+1-\\bar s)},\\qquad\\xi(s)=0\\ \\Longrightarrow\\ \\Re s=\\frac{w+1}{2}.\\)"
        ]
      },
      {
        "title": "Integral geometric Frobenius polynomials",
        "statement": [
          "Independently let \\(U\\) have rank \\(r\\) and be unramified outside a finite set of places. Suppose that at every remaining place the polynomial of \\(\\Phi_v\\) has coefficients in \\(\\mathcal O_E\\) for a fixed number field \\(E\\hookrightarrow E_\\ell\\), and that all its roots have modulus \\(q_v^{w/2}\\) under every complex embedding for a fixed \\(w\\in\\mathbb Z_{\\ge0}\\). No semisimplicity is required.",
          "For \\(v\\nmid\\ell\\) take the eigenvalues \\(\\alpha_v\\) on \\(U^{I_v}\\) of \\(\\Phi_v\\) via a coefficient embedding, including at ramified places. Set \\(h=0\\) for odd \\(w\\) and otherwise let \\(h\\) count the factors \\(\\chi_\\ell^{-w/2}\\). In the translated variable \\(z=s-w/2\\) there is an entire completion given for \\(\\Re z>1\\) by",
          "=\\(\\Xi(z)=[z(z-1)]^h N^{z/2}\\prod_{k\\in M}\\Gamma_{\\mathbb R}(z+k/2)\\prod_{\\beta\\in B}(1-\\beta\\ell^{-z})^{-1}\\prod_{v\\nmid\\ell}\\prod_{\\alpha_v}(1-\\alpha_v q_v^{-w/2-z})^{-1}.\\)",
          "Here \\(N\\) is a positive integer, \\(|B|\\le r[F:\\mathbb Q]=|M|\\), \\(|\\beta|\\le1\\), and the integers \\(k\\) satisfy \\(0\\le k\\le w+2\\) and \\(k\\equiv w\\bmod 2\\). For some \\(|\\epsilon|=1\\) the completion satisfies \\(\\Xi(z)=\\epsilon\\,\\overline{\\Xi(1-\\bar z)}\\) and all zeros have \\(\\Re z=1/2\\)."
        ]
      },
      {
        "title": "Reciprocity for geometric representations",
        "statement": [
          "For every geometric \\(\\rho\\) the full assertion of [Galois to automorphic reciprocity](#X129495N00010) holds. There is a unique matching isobaric family \\(\\psi\\) up to isomorphism. It is algebraic and determined by equality of the unramified Frobenius polynomials almost everywhere, using degree \\(-1\\) on the Weil side and \\(\\iota\\rho(\\Phi_v)\\) on the Galois side. Every irreducible constituent is geometric, pure of integral weight and matched by a cuspidal family. For pure \\(\\rho\\) of weight \\(w\\) all exponents can be taken equal to \\(-w/2\\).",
          "Invariant filtrations induce filtrations on the Weil–Deligne realizations with the prescribed local data on the graded pieces. A separate automorphic realization keeps monodromy through Frobenius semisimplification at every finite place and has the same archimedean parameters as \\(\\psi\\). These record Hodge–Tate weights and the signs of complex conjugation at real places.",
          "For every matching component, nonzero Iwahori invariants are equivalent to semistability, meaning unipotent inertia away from \\(\\ell\\) and semistability above \\(\\ell\\). For the realization retaining monodromy, sphericality is equivalent to unramifiedness away from \\(\\ell\\) or crystallinity above it."
        ]
      },
      {
        "title": "Serre factors and the zero line",
        "statement": [
          "For a pure geometric \\(\\rho\\) of weight \\(w\\), the dual is geometric of weight \\(-w\\) and matches the contragredient. The unique Serre factors agree with the automorphic ones, with epsilon factors compared at additive scale one. Write \\(L_f(s)\\) for the product of the finite factors, using \\(\\Phi_v\\) on inertia invariants away from \\(\\ell\\), and \\(\\Gamma_\\infty(s)\\) for the archimedean product. The conductor is \\(C=|\\operatorname{disc} F|^r\\prod_v q_v^{a_v}\\) with local Artin exponents \\(a_v\\) including monodromy.",
          "Put \\(z=s-w/2\\). For odd \\(w\\) put \\(h=0\\), and for even \\(w\\) let \\(h\\) be the multiplicity of \\(\\chi_\\ell^{-w/2}\\) in a composition series. The completion defined initially by",
          "=\\(\\Lambda_w(s)=C^{z/2}[z(z-1)]^h\\Gamma_\\infty(s)L_f(s)\\qquad(\\Re z>1)\\)",
          "extends to an entire function of order at most one. For a root number \\(\\eta\\) of modulus one it satisfies",
          "=\\(\\Lambda_w(s)=\\eta\\,\\overline{\\Lambda_w(w+1-\\bar s)},\\qquad\\Lambda_w(s)=0\\ \\Longrightarrow\\ \\Re s=\\frac{w+1}{2}.\\)",
          "Omitting the conductor power, write \\(\\Lambda^0_\\rho(s)=C^{-z/2}\\Lambda_w(s)\\) and use the corresponding convention for the dual. Then",
          "=\\(\\Lambda^0_\\rho(s)=\\eta C^{(w+1)/2-s}\\Lambda^0_{\\rho^\\vee}(1-s).\\)"
        ]
      },
      {
        "title": "Arithmeticity and companions",
        "statement": [
          "For a continuous finitely ramified \\(U\\), arithmeticity is equivalent to geometricity of all its irreducible factors. Arithmeticity means that \\(\\operatorname{tr}U+\\operatorname{tr}U'=\\operatorname{tr}V\\) for an auxiliary representation \\(U'\\) and a continuous finitely ramified \\(\\mathbb Q_\\ell\\)-representation \\(V\\) for which \\(q_v^b\\operatorname{tr}V(g_v)\\) is integral of absolute value at most \\(q_v^c\\) almost everywhere, for fixed integers \\(b,c\\ge0\\). Equivalently, there are \\(a\\in\\mathbb Z_{\\ge0}\\), an auxiliary representation \\(U''\\) and an integral \\(T\\) with",
          "=\\(\\chi_\\ell^a\\operatorname{tr}U+\\operatorname{tr}U''=\\operatorname{tr}T.\\)",
          "The auxiliary representations need only be group representations. For every arithmetic \\(U\\) there are semisimple geometric companions at every coefficient prime and comparison isomorphism, unique up to isomorphism and matching geometric Frobenius spectra almost everywhere. For the systems of pure constituents of weights \\(w_j\\),",
          "=\\(\\prod_j\\Lambda_{w_j}(s)=0\\quad\\Longrightarrow\\quad\\Re s\\in\\left\\{\\frac{w_j+1}{2}\\,\\middle|\\,j\\right\\}.\\)"
        ]
      },
      {
        "title": "Smooth proper cohomology and its twists",
        "statement": [
          "Independently, [the cohomological theorem](#X129495N00017) holds in full. For smooth proper \\(X/F\\) of relative dimension \\(d\\), degree \\(i\\) has weight \\(i\\) and common isobaric parameters and local factors at every place. Good reduction holds almost everywhere. Outside one finite set the polynomial of \\(\\Phi_v\\) is integral and independent of \\(\\ell\\) for \\(v\\nmid\\ell\\). For every smooth projective model at a place of projective good reduction, its special fiber \\(Y_v\\) satisfies",
          "=\\(\\#Y_v(\\mathbb F_{q_v^m})=\\sum_{i=0}^{2d}(-1)^i\\operatorname{tr}\\!\\left(\\Phi_v^m\\mid H^i_\\ell(X)\\right)\\qquad(m\\ge1,\\ v\\nmid\\ell).\\)",
          "Every subquotient of the twist of \\(H^i_\\ell(X)\\) by \\(t\\) is geometric of weight \\(i+2t\\) with zero line \\(\\Re s=(i+1)/2+t\\). The whole twisted degree admits a signed reflection \\(\\Lambda(s)=\\pm\\Lambda(i+2t+1-s)\\)."
        ]
      },
      {
        "title": "Projectors and tensor products",
        "statement": [
          "For number fields \\(k\\subseteq\\overline{\\mathbb Q}\\) and \\(E\\), let \\(X/k\\) be smooth proper of dimension \\(d\\). Consider an \\(E\\)-linear combination of actions \\(b_*a^*\\) for \\(X\\xleftarrow{a}Z\\xrightarrow{b}X\\) with \\(Z\\) proper and smooth of dimension \\(d\\) on a dense open. If the degree \\(i\\) action is idempotent for one \\(\\ell\\) and one embedding \\(\\jmath\\colon E\\hookrightarrow E_\\ell\\), its images wherever it is idempotent share the comparison in weight \\(i+2t\\) after twisting by \\(t\\), for fixed \\(\\iota\\circ\\jmath\\). Over arbitrary \\(F\\) this holds for projective correspondences on smooth projective schemes and for idempotents in \\(E[\\operatorname{End}_F(X)]\\) on smooth proper schemes.",
          "The comparison includes geometric base change. For homological motives over number fields with number field coefficients and fixed complex coefficient embedding, the unique isobaric sums by weight respect tensor products. With \\(\\boxtimes\\) the automorphic tensor product,",
          "=\\(A_w(M\\otimes N)=\\sum_{a\\in\\mathbb Z}A_a(M)\\boxtimes A_{w-a}(N).\\)"
        ]
      },
      {
        "title": "Weight filtration for an open subscheme",
        "statement": [
          "For an open immersion \\(j\\colon U\\hookrightarrow X\\) with \\(X/F\\) separated of finite type, the geometric cohomology with coefficients \\(j_!\\mathbb Q_\\ell\\) extended by zero has a unique weight filtration independent of \\(\\iota\\). This gives ordinary cohomology for \\(U=X\\) and compactly supported cohomology of \\(U\\) for proper \\(X\\). The graded pieces have pure automorphic systems, the functional equations and zero lines of their respective weights, and semisimple geometric companions at every prime.",
          "For any integer \\(d\\ge0\\) bounding \\(\\dim U\\), a common finite list of cuspidal systems accounts for the constituents in all degrees. If system \\(a\\) of weight \\(w\\) occurs with multiplicity \\(\\mu_{ia}>0\\) in degree \\(i\\), its Hodge indices \\(p\\) and its weight satisfy",
          "=\\(\\max(0,i-d)\\le p\\le\\min(i,d),\\qquad\\max(0,2i-2d)\\le w\\le\\min(2i,2d).\\)",
          "Moreover \\(w\\le i\\) for proper \\(X\\) and \\(w\\ge i\\) for smooth \\(X\\) with \\(U=X\\). For each system \\(a\\) the sum \\(\\sum_{i=0}^{2d}(-1)^i\\mu_{ia}\\) is independent of \\(\\ell,\\iota\\). For proper \\(X\\) the constituent and bound assertions extend to images of idempotents in \\(E[\\operatorname{End}_F(X)]\\) supported on finite-order maps \\(f\\) with \\(f^{-1}U=U\\), for a number field \\(E\\). The alternating multiplicities may then depend on \\(\\iota\\circ\\jmath\\) for the coefficient embedding \\(\\jmath\\colon E\\hookrightarrow E_\\ell\\)."
        ]
      }
    ],
    "idea": [
      "The [trace criterion](#X129495N00006) gives an extremal exponent for the whole representation. It locates zeros of a partial product in a half-plane. The equation on the whole plane for a completed pure piece uses that piece’s own weight.",
      "Independently, [reciprocity](#X129495N00010) supplies the pure comparison when the representation is geometric and pure. At a good place a root \\(\\alpha\\) contributes",
      "=\\(1-\\alpha q_v^{-s}=1-(q_v^{-w/2}\\alpha)q_v^{-z}.\\)",
      "The normalized root has modulus one. The line \\(\\Re z=1/2\\) of the normalized completion becomes \\(\\Re s=(w+1)/2\\). The [cohomological theorem](#X129495N00017) supplies the weight and factors in each degree and for the specified summands. Taking the three assertions together retains all their original quantifiers."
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
    "title": "Automorphy of geometric Galois representations and homological motives for \\(\\mathrm{GL}_r\\)",
    "lead": "Over any number field \\(F\\), a geometric \\(\\ell\\)-adic representation of \\(G_F\\) determines an isobaric family on \\(\\mathrm{GL}_r(\\mathbb A_F)\\). For homological motives with number field coefficients, the automorphic sums are indexed by weight and respect tensor products.",
    "setup": [
      "Let \\(F\\) be a number field, \\(G_F=\\operatorname{Gal}(\\overline F/F)\\) and \\(\\mathbb A_F\\) its ring of adeles. For a prime \\(\\ell\\) write \\(E_\\ell=\\overline{\\mathbb Q}_\\ell\\) and let \\(\\chi_\\ell\\) be the cyclotomic character. At each finite place \\(v\\) write \\(q_v=\\#\\kappa(v)\\) and \\(I_v\\) for inertia at a chosen prime above \\(v\\). An arithmetic Frobenius lift \\(g_v\\) acts on residues by \\(x\\mapsto x^{q_v}\\). Write \\(\\Phi_v=g_v^{-1}\\) for geometric Frobenius.",
      "A geometric representation \\(\\rho\\colon G_F\\to\\mathrm{GL}_r(E_\\ell)\\) is continuous, unramified outside a finite set and de Rham at every place above \\(\\ell\\). Allow \\(r=0\\) and arbitrary extensions between constituents subject to these conditions. For a field isomorphism \\(\\iota\\colon E_\\ell\\xrightarrow{\\sim}\\mathbb C\\), purity of weight \\(w\\in\\mathbb Z\\) means that at infinitely many finite places all eigenvalues of \\(\\rho(\\Phi_v)\\) have modulus \\(q_v^{w/2}\\) under \\(\\iota\\), for every lift.",
      "Fix any compatible Artin maps, epsilon factors and local Langlands correspondences. An isobaric family \\(\\psi\\) on \\(\\mathrm{GL}_r(\\mathbb A_F)\\) is the sum, place by place, of the parameters of cuspidal representations of \\(\\mathrm{GL}_{r_j}(\\mathbb A_F)\\) with \\(\\sum_j r_j=r\\). The empty sum is allowed. A term of exponent \\(x\\) becomes unitary upon twisting by \\(|\\det|^{-x}\\). Algebraicity means that its archimedean characters on \\(\\mathbb C^\\times\\) have the form \\(z^{-p}\\bar z^{-q}\\) with \\(p,q\\in\\mathbb Z\\).",
      "A family matches \\(\\rho\\) if it is unramified at almost every finite place \\(v\\) and, there, for every Weil element \\(\\Phi\\) of degree \\(-1\\) and every geometric Frobenius lift \\(\\Phi_v\\), one has",
      "=\\(\\det(T-\\psi_v(\\Phi))=\\iota\\bigl(\\det(T-\\rho(\\Phi_v))\\bigr).\\)",
      "Write \\(H^i_\\ell(X)=H^i_{\\mathrm{\\acute et}}(X_{\\overline F},\\mathbb Q_\\ell)\\) for geometric étale cohomology in degree \\(i\\ge0\\) and extend scalars to \\(E_\\ell\\) for comparing representations. A twist by \\(t\\in\\mathbb Z\\) multiplies the action by \\(\\chi_\\ell^{-t}\\), of Hodge–Tate weight \\(t\\). Good reduction of a smooth proper scheme of relative dimension \\(d\\) means a smooth proper model of that relative dimension over \\(\\mathcal O_{F,v}\\). For projective good reduction require a smooth projective model.",
      "In statements about projectors take a number field \\(E\\) and embeddings \\(\\jmath\\colon E\\hookrightarrow E_\\ell\\) and \\(\\tau\\colon E\\hookrightarrow\\mathbb C\\). A comparison over \\(\\tau\\) uses \\(\\iota\\circ\\jmath=\\tau\\). The Galois and cohomological assertions quantify over their data independently."
    ],
    "parts": [
      {
        "title": "The isobaric match",
        "statement": [
          "For every geometric \\(\\rho\\) one has [the entire Galois to automorphic comparison](#X129495N00010). There is a unique matching isobaric family \\(\\psi\\) up to isomorphism. It is algebraic and admits a presentation with half-integral central exponents. The matching automorphic representations are precisely the constituents of normalized parabolic inductions from cuspidal tuples with parameter sum \\(\\psi\\).",
          "Each irreducible constituent of \\(\\rho\\) is geometric, pure of an integral weight and matched by a cuspidal family. For pure \\(\\rho\\) of weight \\(w\\) all exponents can be taken equal to \\(-w/2\\), and \\(\\psi\\) is cuspidal exactly when \\(\\rho\\) is irreducible."
        ]
      },
      {
        "title": "Local comparison and monodromy",
        "statement": [
          "At every finite place \\(v\\) the restriction of \\(\\rho\\) admits Weil–Deligne data \\((D,N)\\), in Grothendieck’s sense away from \\(\\ell\\) and Fontaine’s above it. For any such data write \\(\\psi_v=(D_v,N_v)\\). Then",
          "=\\(\\operatorname{tr}D_v(x)=\\iota(\\operatorname{tr}D(x))\\quad(x\\in W_{F_v}),\\qquad\\operatorname{rank}N_v^j\\le\\operatorname{rank}N^j\\quad(j\\ge0).\\)",
          "Equality for every \\(j\\) is equivalent to \\(\\psi_v\\simeq(\\iota D,\\iota N)^{\\mathrm{F\\text{-}ss}}\\), where Frobenius semisimplification retains monodromy. Equality holds if \\(\\psi_v\\) corresponds to a generic irreducible local representation. It holds at every \\(v\\) if all exponents in some presentation lie in \\(\\{-w/2,-(w+1)/2\\}\\) for one \\(w\\in\\mathbb Z\\). For semisimple \\(\\rho\\) the parameters already agree before Frobenius semisimplification.",
          "There is also an automorphic realization with finite parameters \\((\\iota D,\\iota N)^{\\mathrm{F\\text{-}ss}}\\) and the same infinite parameters as \\(\\psi\\). For pure \\(\\rho\\) of weight \\(w\\), the generalized eigenspaces of \\(D(\\Phi)\\) of integral weights span the space. Writing \\(V_a\\) for the sum for eigenvalues of modulus \\(q_v^{a/2}\\) under every complex embedding, one has",
          "=\\(N^j\\colon V_{w+j}\\xrightarrow{\\sim}V_{w-j}\\qquad(j\\ge0).\\)"
        ]
      },
      {
        "title": "Filtrations, fixed vectors and Hodge–Tate weights",
        "statement": [
          "Every \\(G_F\\)-invariant filtration of \\(\\rho\\) has geometric graded pieces. Each \\((D,N)\\) admits a stable filtration realizing their local data on its graded pieces. Their matching isobaric parameters sum to \\(\\psi_v\\) at every finite place.",
          "For every matching automorphic representation its component at \\(v\\) has nonzero Iwahori invariants exactly when the local Galois representation is semistable, meaning unipotent inertia away from \\(\\ell\\) and semistability above \\(\\ell\\). For the realization retaining monodromy, nonzero \\(\\mathrm{GL}_r(\\mathcal O_{F_v})\\)-invariants are equivalent to unramifiedness away from \\(\\ell\\) or crystallinity above it. This condition suffices for sphericality of the isobaric match and is necessary if \\(\\rho\\) is pure or semisimple.",
          "At each embedding \\(\\sigma\\colon F\\hookrightarrow\\mathbb C\\), the indices \\(p\\) and \\(q\\) of \\(z^{-p}\\bar z^{-q}\\) record the Hodge–Tate multisets at \\(\\sigma\\) and \\(\\bar\\sigma\\) via \\(\\iota\\). For pure \\(\\rho\\) one has \\(p+q=w\\). At a real embedding choose the quaternionic generator \\(J\\) of the real Weil group and a corresponding complex conjugation \\(c\\). For any character basis \\(b_i\\) with indices \\((p_i,q_i)\\) there is \\(B\\in\\mathrm{GL}_r(\\mathbb C)\\) with",
          "=\\(\\iota(\\rho(c))Bb_i=\\mathrm i^{-p_i-q_i}B\\psi_\\sigma(J)b_i\\qquad\\text{for all }i.\\)"
        ]
      },
      {
        "title": "Serre factors and the zero line",
        "statement": [
          "For a pure geometric \\(\\rho\\) of weight \\(w\\), the dual is geometric of weight \\(-w\\) and matches the contragredient. The unique Serre factors agree with the automorphic ones, with epsilon factors compared at additive scale one. Write \\(L_f(s)\\) for the product of the finite factors, using \\(\\Phi_v\\) on inertia invariants away from \\(\\ell\\), and \\(\\Gamma_\\infty(s)\\) for the archimedean product. The conductor is \\(C=|\\operatorname{disc} F|^r\\prod_v q_v^{a_v}\\) with local Artin exponents \\(a_v\\) including monodromy.",
          "Put \\(z=s-w/2\\). For odd \\(w\\) put \\(h=0\\), and for even \\(w\\) let \\(h\\) be the multiplicity of \\(\\chi_\\ell^{-w/2}\\) in a composition series. The completion defined initially by",
          "=\\(\\Lambda_w(s)=C^{z/2}[z(z-1)]^h\\Gamma_\\infty(s)L_f(s)\\qquad(\\Re z>1)\\)",
          "extends to an entire function of order at most one. For a root number \\(\\eta\\) of modulus one it satisfies",
          "=\\(\\Lambda_w(s)=\\eta\\,\\overline{\\Lambda_w(w+1-\\bar s)},\\qquad\\Lambda_w(s)=0\\ \\Longrightarrow\\ \\Re s=\\frac{w+1}{2}.\\)",
          "Omitting the conductor power, write \\(\\Lambda^0_\\rho(s)=C^{-z/2}\\Lambda_w(s)\\) and use the corresponding convention for the dual. Then",
          "=\\(\\Lambda^0_\\rho(s)=\\eta C^{(w+1)/2-s}\\Lambda^0_{\\rho^\\vee}(1-s).\\)"
        ]
      },
      {
        "title": "Smooth proper cohomology",
        "statement": [
          "Independently, [the entire cohomological theorem](#X129495N00017) holds. For smooth proper \\(X/F\\) of relative dimension \\(d\\), the ranks of \\(H^i_\\ell(X)\\) are independent of \\(\\ell\\) and vanish for \\(i>2d\\). Outside one finite set of places without good reduction the representations are unramified away from \\(\\ell\\) and crystalline above it. The polynomial of \\(\\Phi_v\\) for \\(v\\nmid\\ell\\) is integral, independent of \\(\\ell\\), and has root multiset \\(B_{i,v}\\) of weight \\(i\\). For the special fiber \\(Y_v\\) of any smooth projective model at a place of projective good reduction one has",
          "=\\(\\#Y_v(\\mathbb F_{q_v^m})=\\sum_{i=0}^{2d}(-1)^i\\sum_{\\alpha\\in B_{i,v}}\\alpha^m\\qquad(m\\ge1).\\)",
          "Each degree has common isobaric parameters and factors, even at bad places. Every subquotient of the twist of degree \\(i\\) by \\(t\\) is geometric and pure of weight \\(i+2t\\), with the corresponding local comparisons and completed function. Each irreducible subquotient occurs with the same data at every coefficient prime and comparison isomorphism."
        ]
      },
      {
        "title": "Correspondences and projector images",
        "statement": [
          "Let \\(k\\subseteq\\overline{\\mathbb Q}\\) be a number field and \\(X/k\\) smooth proper of dimension \\(d\\). A correspondence \\(X\\xleftarrow{a}Z\\xrightarrow{b}X\\) with \\(Z\\) proper and smooth of dimension \\(d\\) on a dense open acts by \\(b_*a^*\\). The action commutes with Galois and has rational trace independent of \\(\\ell\\), also after composition with \\(\\Phi_v^m\\) almost everywhere for \\(v\\nmid\\ell\\) and every \\(m\\ge0\\).",
          "For an \\(E\\)-linear combination, assume its action in degree \\(i\\) is idempotent for one pair \\((\\ell,\\jmath)\\). Wherever it acts idempotently in that degree, the images with any fixed twist \\(t\\) share a rank and Frobenius polynomials in \\(E[T]\\) almost everywhere. For each \\(\\tau\\) all comparisons over \\(\\tau\\) give common parameters, local factors and completion of weight \\(i+2t\\).",
          "Over arbitrary \\(F\\) this holds for projective correspondences on smooth projective \\(X/F\\). On any smooth proper \\(X/F\\) idempotents of \\(E[\\operatorname{End}_F(X)]\\) act idempotently in all degrees and realizations and give the same summand comparison. In these cases the Sato–Tate laws give Haar equidistribution of normalized Frobenius classes in a maximal compact subgroup of the algebraic monodromy group at cyclotomic coordinate one.",
          "For projective correspondences over \\(k\\), if \\(u^2-u\\) has trace zero after multiplication by every correspondence in one realization in degree \\(i\\), \\(u\\) can be corrected by such a numerically trivial action to a projector in every realization in that degree, unchanged wherever already idempotent."
        ]
      },
      {
        "title": "Homological motives",
        "statement": [
          "For this categorical assertion allow any subfield \\(k\\subseteq\\overline{\\mathbb Q}\\) and any characteristic-zero field \\(E\\). Homological motives \\((X,p,t)\\) built from smooth projective schemes, algebraic projectors and integral twists form an idempotent complete rigid symmetric \\(E\\)-linear tensor category. Morphisms to \\((Y,q,u)\\) are families of actions \\(T\\) of one \\(E\\)-linear combination of correspondences of shift \\(t-u\\) satisfying \\(qTp=T\\). A shift \\(a\\) changes cohomological degree by \\(2a\\).",
          "Smooth projective schemes retain their relative dimension under geometric base change. The proper trace over \\(\\overline{\\mathbb Q}\\) is characterized by projective modifications, and cup product gives perfect duality on smooth proper schemes. Pushforward is adjoint to pullback. For number fields \\(k\\) smooth proper schemes also have motives, since pullback to a smooth projective modification splits by pushforward."
        ]
      },
      {
        "title": "Automorphic sums by weight",
        "statement": [
          "For number fields \\(k,E\\) and each \\(\\tau\\colon E\\hookrightarrow\\mathbb C\\) there is a unique assignment \\(M\\mapsto(A_w(M))_{w\\in\\mathbb Z}\\) of finitely supported isobaric sums giving the projector comparisons over \\(\\tau\\). It respects sums and isomorphisms. Duality takes contragredients and reverses weights. A twist by \\(t\\) applies the norm twist \\(-t\\) and raises the weight by \\(2t\\). With \\(\\boxtimes\\) the automorphic tensor product,",
          "=\\(A_w(M\\otimes N)=\\sum_{a\\in\\mathbb Z}A_a(M)\\boxtimes A_{w-a}(N).\\)"
        ]
      },
      {
        "title": "Weight filtration for an open subscheme",
        "statement": [
          "For an open immersion \\(j\\colon U\\hookrightarrow X\\) with \\(X/F\\) separated of finite type, the geometric cohomology with coefficients \\(j_!\\mathbb Q_\\ell\\) extended by zero has a unique weight filtration independent of \\(\\iota\\). This gives ordinary cohomology for \\(U=X\\) and compactly supported cohomology of \\(U\\) for proper \\(X\\). The graded pieces have pure automorphic systems, the functional equations and zero lines of their respective weights, and semisimple geometric companions at every prime.",
          "For any integer \\(d\\ge0\\) bounding \\(\\dim U\\), a common finite list of cuspidal systems accounts for the constituents in all degrees. If system \\(a\\) of weight \\(w\\) occurs with multiplicity \\(\\mu_{ia}>0\\) in degree \\(i\\), its Hodge indices \\(p\\) and its weight satisfy",
          "=\\(\\max(0,i-d)\\le p\\le\\min(i,d),\\qquad\\max(0,2i-2d)\\le w\\le\\min(2i,2d).\\)",
          "Moreover \\(w\\le i\\) for proper \\(X\\) and \\(w\\ge i\\) for smooth \\(X\\) with \\(U=X\\). For each system \\(a\\) the sum \\(\\sum_{i=0}^{2d}(-1)^i\\mu_{ia}\\) is independent of \\(\\ell,\\iota\\). For proper \\(X\\) the constituent and bound assertions extend to images of idempotents in \\(E[\\operatorname{End}_F(X)]\\) supported on finite-order maps \\(f\\) with \\(f^{-1}U=U\\), for a number field \\(E\\). The alternating multiplicities may then depend on \\(\\iota\\circ\\jmath\\) for the coefficient embedding \\(\\jmath\\colon E\\hookrightarrow E_\\ell\\)."
        ]
      }
    ],
    "idea": [
      "Apply [reciprocity](#X129495N00010) to the given representation. In a Galois-stable filtration, characteristic polynomials multiply. The [local sum comparison](#X129219N00005) identifies the isobaric parameters of the graded pieces with the summands of \\(\\psi_v\\). The off-diagonal blocks can contribute to the ranks of powers of monodromy, which explains the separate comparison retaining \\(N\\).",
      "Apply [the cohomological theorem](#X129495N00017) to its own geometric inputs. A projector commuting with Frobenius replaces the trace on its image by the trace of the composite on the whole space. A [retraction from a projective modification](#X128696N00002) realizes smooth proper cohomology in this way. Künneth adds the weights of a tensor product, giving the displayed sum. The two conclusions together require no choice of a variety realizing an arbitrary input \\(\\rho\\)."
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
    "title": "Standard, Rankin–Selberg and lifted \\(L\\)-functions for general linear groups",
    "lead": "Over any number field \\(F\\) the combined result covers standard and Rankin–Selberg \\(L\\)-functions on \\(\\mathrm{GL}_n(\\mathbb A_F)\\), lifts from products of restrictions of scalars of general linear groups, the classical zeta function and joint Sato–Tate laws.",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\mathbb A_F\\) its adèle ring, \\(G_F=\\operatorname{Gal}(\\bar F/F)\\) and \\(q_v\\) the residue cardinality at a finite place \\(v\\). Use any Artin maps, epsilon factors and local correspondences satisfying the local Langlands axioms. In formulations over \\(k\\subset\\overline{\\mathbb Q}\\) use the specified local parameters and transport along \\(k\\simeq F\\). Almost everywhere means outside finitely many places. Use geometric Frobenius of degree \\(-1\\), so that \\(\\nu_z=|\\cdot|^z\\) takes the value \\(q_v^{-z}\\) there. The same character is denoted by \\(\\nu_{-z}\\) in the statement on standard and Rankin–Selberg functions.",
      "For the [standard and pair theorem](#X129495N00004), let \\(A,B\\) be finite multisets of complex cuspidal automorphic representations of \\(\\mathrm{GL}_d(\\mathbb A_F)\\), with \\(d\\ge1\\) allowed to vary. Write \\(\\boxplus\\) for multiset addition, sum the constituent ranks to obtain the rank, and count all repetitions. Allow the empty sum. Write \\(\\pi[z]=\\pi\\otimes|\\det|^z\\) and apply twists to sums termwise. A real exponent \\(x\\) of \\(\\pi\\) means that \\(\\pi[-x]\\) is unitary. Write \\(U_A\\) for the set of exponents and \\(A_x\\) for the part of exponent \\(x\\).",
      "Let \\(P_A\\) contain \\(z\\) once for each occurrence of \\(\\nu_{-z}\\) in \\(A\\). Define",
      "=\\(D_A(s)=\\prod_{z\\in P_A}(s-z),\\qquad H_A=\\{s\\in\\mathbb C:\\operatorname{Re}s>1-x\\text{ for all }x\\in U_A\\}.\\)",
      "Write \\(L_f(A,s)\\) for the Euler product over finite places and \\(\\Lambda_A(s)\\) for the product including the archimedean factors, with no conductor power. Use the same notation for their continuations when defined. Positive meromorphic orders count zeros and negative orders count poles.",
      "For the [theorem on lifts and Sato–Tate distribution](#X129495N00011), take a finite tuple of extensions of number fields \\(E_i/F\\) and isobaric sums \\(A_i\\) of ranks \\(n_i\\) over \\(E_i\\). The dual group of \\(\\prod_i\\operatorname{Res}_{E_i/F}\\mathrm{GL}_{n_i}\\) and its compact form are",
      "=\\(\\widehat H=\\prod_i\\prod_{t:E_i\\hookrightarrow_F\\bar F}\\mathrm{GL}_{n_i}(\\mathbb C),\\qquad \\widehat H_u=\\prod_{i,t}U(n_i).\\)",
      "Use the action permuting the embeddings, either by \\(G_F\\) or by the global Weil group \\(W_F\\) through \\(G_F\\). Write \\(\\lambda\\) for the log norm on \\(W_F\\), equal locally to \\(\\deg(w)\\log q_v\\) at finite places and to \\(2\\log|z|\\) on \\(\\mathbb C^\\times\\) at infinity. In statements about global parameters take a datum satisfying the [global Langlands axioms](#X009173N00020) and write \\(L_k\\) for the inverse image of \\(G_k\\) in its Langlands group. A parameter realizing the inputs has the prescribed Galois projection and represents each \\(A_i\\) on the corresponding embedding stabilizer."
    ],
    "parts": [
      {
        "title": "Isobaric sums and Rankin–Selberg products",
        "statement": [
          "Each \\(\\pi\\) has a unique real exponent \\(x_\\pi\\). The modulus of its central character on an idèle \\(b\\) is \\(|b|^{d x_\\pi}\\). Each sum determines an isobaric family of local parameters up to isomorphism by taking direct sums at every place, and each such family determines a unique sum. The exponent coordinates of the finite parameter at each place recover \\(U_A\\). The unique dual \\(A^\\vee\\) takes local duals, with \\(U_{A^\\vee}=-U_A\\) and \\(P_{A^\\vee}=-P_A\\).",
          "There exists a unique \\(Y=A\\boxtimes B\\) of product rank with tensor parameters at all places. Agreement at almost all finite places suffices to determine it. Duality commutes with the product and \\(U_Y=U_A+U_B\\). At every finite place the standard additive character is continuous and nontrivial. For every continuous nontrivial additive character the Rankin–Selberg factors of every cuspidal pair exist. Their two polynomials evaluated at \\(q_v^{-s}\\) give the inverse local factors of the tensor parameter and its dual. Their epsilon factor is that of the tensor parameter.",
          "The multiplicity of \\(z\\) in \\(P_Y\\) counts pairs \\((\\pi,\\pi')\\in A\\times B\\) with \\(\\pi'[z]=\\pi^\\vee\\). For each \\(\\pi\\) and \\(z\\) such a cuspidal partner exists in the same rank and has exponent \\(-x_\\pi-\\operatorname{Re}z\\)."
        ]
      },
      {
        "title": "Continuation, conductor and functional equation",
        "statement": [
          "The Euler products converge on \\(H_A\\). The functions",
          "=\\(f_A(s)=D_A(s-1)L_f(A,s),\\qquad \\Xi_A(s)=D_A(s)D_A(s-1)\\Lambda_A(s)\\)",
          "extend uniquely to entire functions of order at most one. On closed vertical strips \\(f_A\\) has polynomial growth and \\(\\Xi_A\\) is bounded. If \\(A\\) is nonempty, \\(\\Xi_A\\) has order one and decays faster than every inverse power on such strips.",
          "With \\(a_v\\) the Artin conductor exponent of the finite Weil–Deligne parameter, one has",
          "=\\(C_A=|\\operatorname{disc}F|^{\\operatorname{rank}A}\\prod_{v\\ \\mathrm{finite}}q_v^{a_v},\\qquad \\Xi_A(s)=W_A C_A^{1/2-s}\\Xi_{A^\\vee}(1-s).\\)",
          "Almost everywhere \\(a_v=0\\) and the local epsilon factor is one. The product of local epsilon factors including infinity is \\(W_A C_A^{1/2-s}\\), independent of the auxiliary choices, with \\(|W_A|=\\prod_{\\pi\\in A}C_\\pi^{-x_\\pi}\\). Local factors, positive conductors, global epsilon factors and entire continuations multiply over the constituents and, for \\(Y\\), over pairs of constituents."
        ]
      },
      {
        "title": "Zeros, poles and cuspidality",
        "statement": [
          "Every zero of \\(\\Xi_A\\) lies on \\(\\operatorname{Re}s=1/2-x\\) for some \\(x\\in U_A\\). Precisely these lines contain zeros of \\(\\Lambda_A\\), infinitely many on each. The orders \\(o_A(s)=\\operatorname{ord}_s\\Lambda_A\\) are independent of choices and additive in \\(A\\). They satisfy \\(o_{A^\\vee}(1-s)=o_A(s)\\) and \\(o_{A[u]}(s)=o_A(s+u)\\) for \\(u\\in\\mathbb R\\). For \\(x=1/2-\\operatorname{Re}s\\),",
          "=\\(o_A(s)=o_{A_x}(s)-\\operatorname{mult}_{P_A}(s)-\\operatorname{mult}_{P_A}(s-1),\\qquad o_{A_x}(s)\\ge0.\\)",
          "If no two exponents differ by \\(1/2\\), every predicted pole has full multiplicity. For each cuspidal \\(\\pi\\) there are infinitely many \\(s\\) at which adjoining \\(\\nu_{1-s}\\) gives nonnegative order although this character alone has order \\(-1\\) at \\(s\\).",
          "Let \\(\\langle A,B\\rangle\\) count equal constituent pairs. For every sum \\(C\\) one has \\(\\langle Y,C\\rangle=\\langle A,C\\boxtimes B^\\vee\\rangle\\), and \\(o_Y(1)=-\\langle A,B^\\vee\\rangle\\) when \\(Y\\) is unitary. For nonempty \\(A,B\\), removing one trivial character from \\(A\\boxtimes A^\\vee\\) and \\(B\\boxtimes B^\\vee\\) gives well-defined sums \\(X,Z\\). Then \\(Y\\) is cuspidal precisely when both inputs are singletons and \\(X,Z\\) have disjoint supports. For singletons \\(o_{X\\boxtimes Z}(1)=1-\\langle Y,Y\\rangle\\), and cuspidality of \\(Y\\) is equivalent to nonnegativity of this order.",
          "For the classical zeta function, if \\(\\zeta(s)=0\\), \\(s\\ne1\\) and \\(s\\) is not a negative even integer, then \\(\\operatorname{Re}s=1/2\\)."
        ]
      },
      {
        "title": "Lifts through the Galois and Weil groups",
        "statement": [
          "For every continuous representation \\(r\\) of \\(\\widehat H\\rtimes G_F\\) or \\(\\widehat H\\rtimes W_F\\) into \\(\\mathrm{GL}_m(\\mathbb C)\\) holomorphic on \\(\\widehat H\\), assumed semisimple in the Weil case, there is an isobaric lift \\(Y\\) over \\(F\\), unique up to isomorphism. Its parameters at all places are the composites with \\(r\\), including monodromy. The lift has the preceding completion, functional equation and zero lines with its own exponents. It respects duality, pullback from the Galois form to the Weil form and subsequent algebraic representations of \\(\\mathrm{GL}_m\\).",
          "Weil data exist. Each admits a Langlands datum splitting into a real log norm factor and a compact metrizable group, with compatible maps \\(L_k\\to W_k\\) for every \\(k\\). For any datum with such a splitting and any compatible identifications of the field and its algebraic closure, the inputs admit a global parameter into \\(\\widehat H\\rtimes G_F\\), unique up to dual group conjugacy. Composition with \\(r\\) characterizes the Galois lift. For a compatible map to the Weil group and each candidate output, the parameter admits a refinement into \\(\\widehat H\\rtimes W_F\\) giving the same criterion for Weil lifts.",
          "For unitary inputs one may use any continuous representation of \\(\\widehat H_u\\rtimes G_F\\) or \\(\\widehat H_u\\rtimes W_F\\) into \\(U(m)\\). The output is unitary and determined by the finite parameters almost everywhere. In the Weil case the representation extends uniquely to a semisimple representation holomorphic on \\(\\widehat H\\)."
        ]
      },
      {
        "title": "Exponents and norm multiplicities of lifts",
        "statement": [
          "Repeat each constituent exponent according to its rank to obtain lists \\(\\xi_i\\) for the inputs and \\(\\eta\\) for the output. Write \\(b(z)\\) for the tuple whose \\((i,t)\\) block is \\(\\operatorname{diag}_a(e^{z\\xi_{ia}})\\). For the Galois form,",
          "=\\(\\operatorname{tr}r(b(z),1)=\\sum_a e^{z\\eta_a}\\qquad(z\\in\\mathbb C).\\)",
          "For the Weil form, the absolute values of the eigenvalues of \\(r(b(\\lambda(w)),w)\\) are the multiset of \\(e^{\\lambda(w)\\eta_a}\\). If each input has just one exponent, an irreducible \\(r\\) gives a single output exponent.",
          "More precisely, start with unitary inputs realized by \\(\\phi:L_k\\to\\widehat H_u\\rtimes G_F\\) and twist the \\(i\\)th input by \\(|\\det|^{x_i}\\) for \\(x_i\\in\\mathbb R\\). For the complex Galois representation \\(r\\), put \\(c_x(z)=((e^{zx_i}I_{n_i})_{i,t},1)\\). Let \\(V_y\\) be the subspace on which every \\(r(c_x(z))\\) acts by \\(e^{zy}\\). The part of exponent \\(y\\) in the lift has rank \\(\\dim V_y\\). The multiplicity of \\(\\nu_{y-it}\\) is the dimension of the \\(\\nu_{-it}\\) eigenspace of \\(r\\circ\\phi\\) inside \\(V_y\\)."
        ]
      },
      {
        "title": "The geometric criterion for a Weil lift",
        "statement": [
          "Call an \\(\\ell\\)-adic representation geometric if it is continuous, finitely ramified and de Rham above \\(\\ell\\). Fix \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\). Suppose a section \\(R\\) of the \\(\\ell\\)-adic \\(L\\)-group over \\(G_F\\) has semisimple geometric stabilizer entries matching the inputs at geometric Frobenius almost everywhere via \\(\\iota\\).",
          "The Weil lift admits a semisimple geometric match precisely when \\(r\\) has type \\(A_0\\). This means that for each archimedean Weil map \\(\\mu\\) there are integers \\(p_b,q_b\\) such that",
          "=\\(\\operatorname{tr}r(1,\\mu(z))=\\sum_{b=1}^m z^{p_b}\\bar z^{q_b}\\qquad(z\\in\\mathbb C^\\times).\\)",
          "Pullbacks from the Galois form have this type. A semisimple geometric \\(\\tau\\) matches the lift precisely when, almost everywhere, for each local Weil map \\(\\mu\\) and degree \\(-1\\) element \\(w\\) projecting via \\(\\mu\\) to \\(g\\in G_F\\),",
          "=\\(\\det(T-\\iota\\tau(g))=\\det\\!\\left(T-r\\bigl(\\iota R(g)_{\\widehat H},\\mu(w)\\bigr)\\right).\\)"
        ]
      },
      {
        "title": "Poles and the prime sum for a unitary lift",
        "statement": [
          "Take any global parameter \\(\\phi:L_k\\to\\widehat H_u\\rtimes G_F\\) realizing unitary inputs and any continuous \\(r:\\widehat H_u\\rtimes G_F\\to U(m)\\). Let \\(m(t)\\) be the multiplicity of \\(\\nu_{-it}\\) in \\(r\\circ\\phi\\). This character takes the value \\(q_v^{it}\\) at geometric Frobenius. For the output \\(Y\\),",
          "=\\(\\operatorname{ord}_{it}\\Lambda_Y=\\operatorname{ord}_{1+it}\\Lambda_Y=-m(t)\\qquad(t\\in\\mathbb R).\\)",
          "These exhaust the poles. The zeros lie on \\(\\operatorname{Re}s=1/2\\) and are infinite in number when \\(m>0\\). An irreducible composite of dimension greater than one gives no poles.",
          "For each finite \\(v\\) choose a local parameter \\(l_v\\) and a Weil element \\(w_v\\) of degree \\(-1\\). Put \\(a_v=\\operatorname{tr}r(l_v(w_v,1))\\), with identity in the \\(\\mathrm{SU}(2)\\) factor. Then",
          "=\\(\\sum_{q_v\\le X}a_v\\log q_v=\\sum_{t:m(t)>0}m(t)\\frac{X^{1+it}}{1+it}+O(\\sqrt X\\log^2 X).\\)"
        ]
      },
      {
        "title": "Joint Frobenius distributions",
        "statement": [
          "Let \\(\\Gamma\\) be the closure of the joint image of any finite tuple of continuous unitary parameters of \\(L_k\\), with Haar probability \\(\\mu\\). For any choices of degree \\(-1\\) Frobenius elements, let \\(g_v\\) denote their joint images. For every continuous class function \\(f\\),",
          "=\\(\\lim_{X\\to\\infty}\\frac1{\\log X}\\sum_{q_v\\le X}f(g_v)\\frac{\\log q_v}{q_v}=\\int_\\Gamma f\\,d\\mu.\\)",
          "The equal-weight averages over \\(q_v\\le X\\) give the same Haar law exactly when no continuous character \\(\\Gamma\\to U(1)\\) pulls back to \\(\\nu_{-it}\\) with \\(t\\ne0\\). It suffices that each constituent be fixed by the diagonal copy of the positive reals in the center, acting by the same scalar at all infinite places and by the identity elsewhere. Each unitary cusp form admits a unique twist by \\(|\\det|^{it}\\), \\(t\\in\\mathbb R\\), with this normalization.",
          "When the character test holds, the [classification criteria](#X013115N00037) apply to each cuspidal projection. In particular, for a rank-two cuspidal parameter with distinct infinitesimal weights at some embedding, a nontrivial self-twist by a unitary Hecke character gives a monomial image. In a unitary basis the image then permutes the coordinate lines and contains the determinant-one diagonal torus. In the absence of such a twist the image contains \\(\\mathrm{SU}(2)\\)."
        ]
      },
      {
        "title": "Comparison of closed images",
        "statement": [
          "For the same family or tuple, the [comparison between Langlands data](#X128791N00005) identifies the component groups of the two closed images with \\(\\operatorname{Gal}(L/F)\\) for one finite Galois extension \\(L/F\\), via restriction of the Galois projections. There is a bijection on conjugacy classes preserving continuous class functions, characters, Haar integrals and Frobenius almost everywhere. The character test is invariant. Over each cyclic subgroup of the component group the comparison is given by conjugation, and all these conjugations agree on the identity component.",
          "For the first image \\(\\Gamma\\) put \\(D=\\overline{[\\Gamma^\\circ,\\Gamma^\\circ]}\\). Its central isogeny kernel is",
          "=\\(Z(\\Gamma^\\circ)\\cap D\\cap\\bigcap_M\\overline{[D,M]},\\)",
          "where \\(M\\) runs over maximal proper closed normal subgroups of \\(D\\). Triviality of this kernel suffices for a single conjugation on the entire joint image. [Rigidity](#X128623N00002) suffices for an individual image. This holds if the kernel is trivial or the defining representation is irreducible and either primitive or of rank \\(n<2p^3\\) for every prime \\(p\\) with \\(p^2\\mid n\\). Primitive means there is no nontrivial direct sum decomposition permuted by the group."
        ]
      },
      {
        "title": "Geometric Frobenius and cohomology",
        "statement": [
          "For any prime \\(\\ell\\), geometric \\(R:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) and coefficient embedding \\(\\iota\\) into \\(\\mathbb C\\), take the fiber at \\(1\\) of the second projection of the Zariski closure of \\((\\iota R,\\iota\\chi_\\ell)\\), where \\(\\chi_\\ell\\) is cyclotomic. In every maximal compact subgroup of this fiber the phases of geometric Frobenius at unramified \\(v\\nmid\\ell\\) have the equal-weight Haar law. Here one replaces each eigenvalue \\(\\alpha\\) by \\(\\alpha/|\\alpha|\\) acting by scalars on its generalized eigenspace and conjugates into the compact subgroup.",
          "For each coefficient isomorphism, every geometric representation matches an algebraic isobaric sum and conversely. Matching means equality of Frobenius and Satake spectra almost everywhere after transport. Algebraicity means that each archimedean exponent \\(u\\) and its angular index \\(l\\) satisfy \\(u+l/2\\in\\mathbb Z\\). The Satake phases determine a normalized unitary family. Its closed parameter image and the maximal compact subgroup give the same characteristic polynomials with the same Haar distributions.",
          "This applies to degree \\(i\\) étale cohomology of every smooth projective variety of pure dimension over \\(F\\). At good places away from \\(\\ell\\) the geometric Frobenius polynomials are monic, integral and independent of \\(\\ell\\), with roots of modulus \\(q_v^{i/2}\\). The phase law in each degree is common to all realizations."
        ]
      }
    ],
    "idea": [
      "The [standard and pair theorem](#X129495N00004) shifts the variable by the real exponent of each constituent. Tensoring adds these shifts. Multiplication adds the meromorphic orders, so a pole can cancel a zero only when the corresponding exponents differ by \\(1/2\\).",
      "The [lift and distribution theorem](#X129495N00011) identifies norm characters in the lifted parameter. In the logarithmic prime average a nonzero frequency contributes zero in the limit. The multiplicity at frequency zero is the dimension of the invariant space, which equals the Haar integral of the character. Testing the characters of the joint image gives the law for continuous class functions. These two theorems give the two assertions together."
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
    "title": "Artin representations from Maass forms on \\(\\mathrm{GL}_2\\) and zero Hodge–Tate weights in all ranks",
    "lead": "This joint statement combines the Maass correspondence for \\(\\mathrm{GL}_2(\\mathbb A_F)\\) with the Artin correspondence for \\(\\mathrm{GL}_n(\\mathbb A_F)\\) and the finite-image criterion for continuous \\(\\ell\\)-adic representations of \\(G_F\\), over any number field \\(F\\).",
    "setup": [
      "Let \\(F\\) be a number field, \\(\\mathbb A_F\\) its adèle ring and \\(G_F=\\operatorname{Gal}(\\overline F/F)\\). At a finite place \\(v\\) of norm \\(q_v\\), let \\(I_v\\) denote inertia at a chosen prime above \\(v\\) and let \\(g_v\\) lift arithmetic Frobenius \\(x\\mapsto x^{q_v}\\). Use the local Artin map sending a uniformizer to the arithmetic Frobenius class. At a real place \\(w\\) let \\(c_w\\) denote complex conjugation above \\(w\\).",
      "In rank two, a match for normalized Hecke data \\(\\{\\alpha_v,\\beta_v\\}\\) away from a level \\(\\mathfrak n\\) means a continuous \\(r:G_F\\to\\mathrm{GL}_2(\\mathbb C)\\) unramified at every \\(v\\nmid\\mathfrak n\\) with \\(\\det(XI-r(g_v))=(X-\\alpha_v)(X-\\beta_v)\\). The eigenvalue of the Hecke sum divided by \\(\\sqrt{q_v}\\) is \\(\\alpha_v+\\beta_v\\), with product \\(\\alpha_v\\beta_v\\) given by the central character at a local uniformizer. In \\(\\mathrm{GL}_2(\\widehat{\\mathcal O}_F)\\), principal level \\(K(\\mathfrak n)\\) imposes congruence of the whole matrix to the identity and \\(K_1(\\mathfrak n)\\) imposes only the last row \\((0,1)\\) modulo the nonzero ideal \\(\\mathfrak n\\).",
      "Independently take any rank \\(n\\ge0\\). An Artin representation is a continuous complex representation \\(R\\) of \\(G_F\\) of finite image. A unitary isobaric sum on \\(\\mathrm{GL}_n(\\mathbb A_F)\\) is a multiset of unitary cuspidal representations of general linear groups with ranks adding to \\(n\\). It is of Artin type if the archimedean Weil parameters are trivial on \\(\\mathbb C^\\times\\), equivalently if all infinitesimal exponents vanish at every embedding.",
      "Fix a rational prime \\(\\ell\\) and let \\(\\rho:G_F\\to\\mathrm{GL}_n(\\overline{\\mathbb Q}_\\ell)\\) be continuous. Finitely ramified means unramified outside finitely many finite places. Geometric means continuous, finitely ramified and de Rham. For an embedding \\(e:\\overline F\\hookrightarrow\\overline{\\mathbb Q}_\\ell\\), write \\(\\mathrm{HT}_e(\\rho)\\) for the signed Hodge–Tate weights when they exist, and \\(0^{[n]}\\) for the multiset of \\(n\\) zeros. The coefficient comparison uses a field isomorphism \\(\\iota:\\overline{\\mathbb Q}_\\ell\\simeq\\mathbb C\\) acting entrywise."
    ],
    "parts": [
      {
        "title": "The two correspondences",
        "statement": [
          "The [rank two theorem](#X129495N00007) and the [Artin and weight-zero theorem](#X129495N00015) hold together, each with its full hypotheses, converses and local and global comparisons. The rank \\(n\\) and the prime \\(\\ell\\) in the second assertion are independent of the Maass data in the first. In the first correspondence arithmetic Frobenius acts on \\(r\\). The second uses inverse Frobenius on \\(R\\). The two conventions agree in rank two on putting \\(R=r^\\vee\\), since",
          "=\\(r^\\vee(g_v^{-1})={}^{t}r(g_v).\\)"
        ]
      },
      {
        "title": "Maass forms over \\(\\mathbb Q\\)",
        "statement": [
          "Let \\(N\\) be a positive integer and let \\(\\chi\\) be a Dirichlet character modulo \\(N\\). Suppose \\(f\\) is a nonzero weight-zero Maass cusp form on \\(\\Gamma_0(N)\\subset\\mathrm{SL}_2(\\mathbb Z)\\) with character \\(\\chi\\), eigenvalue \\(1/4\\) for \\(-y^2(\\partial_x^2+\\partial_y^2)\\) and normalized Hecke eigenvalues \\(a_p\\) for \\(p\\nmid N\\). Then a unique conjugacy class of even irreducible finite-image \\(r:G_{\\mathbb Q}\\to\\mathrm{GL}_2(\\mathbb C)\\) is unramified away from \\(N\\) with",
          "=\\(\\det(XI-r(g_p))=X^2-a_pX+\\chi(p)\\qquad(p\\nmid N).\\)",
          "Complex conjugation acts by the scalar reflection sign of \\(f\\). Conversely every even irreducible \\(r\\), meaning \\(\\det r(c)=1\\) for each complex conjugation, arises from a unique normalized Maass newform. The rank two conclusion includes the decomposition into dilates of this newform, cyclotomic integrality of the Hecke eigenvalues, the local factors at every prime and the assertions on completed \\(L\\)-functions."
        ]
      },
      {
        "title": "Adelic and classical forms over \\(F\\)",
        "statement": [
          "Let \\(\\phi\\) be a nonzero bounded continuous cusp function on \\(\\mathrm{GL}_2(F)\\backslash\\mathrm{GL}_2(\\mathbb A_F)\\) with unitary central character, principal congruence level \\(K(\\mathfrak n)\\) and normalized Satake pairs off \\(\\mathfrak n\\). Assume that the archimedean translates of \\(\\phi\\) are of class \\(C^2\\) near the identity and that at every embedding the central and Casimir operators have eigenvalues \\(0\\) and \\(-1/2\\), respectively. These are the equations for two zero exponents. Then a match exists at all places off the level. Such a match is irreducible of finite image and unique up to conjugacy. For smooth eigenforms whose translates by a maximal compact subgroup at infinity span a finite-dimensional space the converse holds.",
          "Now take a nonzero classical family indexed by nonzero fractional ideals. Suppose it is a simultaneous Hecke eigenfamily away from \\(\\mathfrak n\\) and admits an adelization fixed by \\(K_1(\\mathfrak n)\\). The matching criterion is Laplace eigenvalue \\(1/4\\) at every real place and \\(1\\) at every complex place. Each continuous irreducible \\(r:G_F\\to\\mathrm{GL}_2(\\mathbb C)\\) occurs precisely in the integral real weights satisfying \\(\\det r(c_w)=(-1)^{k_w}\\) at every real place. Its Artin conductor gives the least family level, at which the matching eigenfamilies of any such fixed weight span one line."
        ]
      },
      {
        "title": "Artin type in arbitrary rank",
        "statement": [
          "For a number subfield \\(F\\) of \\(\\overline{\\mathbb Q}\\), conjugacy classes of Artin representations \\(R:G_F\\to\\mathrm{GL}_n(\\mathbb C)\\) correspond bijectively to unitary isobaric sums of Artin type of rank \\(n\\). The sum is a singleton precisely for irreducible \\(R\\). At every finite place the parameters agree with the local restriction of \\(R\\) and have zero monodromy, including at ramified places. All constituents are spherical at \\(v\\) exactly when \\(R\\) is unramified there, and then the combined Satake multiset is the spectrum of \\(R(g_v^{-1})\\). At real places the multiplicities of trivial and sign characters are the dimensions of the \\(+1\\) and \\(-1\\) eigenspaces of \\(R(c_w)\\), respectively.",
          "Local \\(L\\)- and epsilon factors agree. The finite Euler roots, including those on inertia invariants, are roots of unity of one common exponent. Put \\(b=\\dim(\\mathbb C^n)^{G_F}\\) and let \\(a_v\\) be the Artin conductor exponents. The Euler product over finite places converges for \\(\\Re s>1\\) and continues as \\(L(s)=f(s)/(s-1)^b\\), with \\(f\\) entire, of polynomial growth in vertical strips and nonvanishing on \\(\\Re s>1/2\\). If \\(L_\\infty\\) denotes the product of the archimedean factors, put",
          "=\\(C=|\\operatorname{disc} F|^n\\prod_v q_v^{a_v},\\qquad \\Lambda(s)=(s(s-1))^b C^{s/2}L_\\infty(s)L(s).\\)",
          "Then \\(\\Lambda\\) is entire with all zeros on \\(\\Re s=1/2\\) and satisfies \\(\\Lambda(s)=\\eta\\,\\overline{\\Lambda(1-\\bar s)}\\) with \\(|\\eta|=1\\)."
        ]
      },
      {
        "title": "Finite inertia and finite image",
        "statement": [
          "For every number field \\(F\\) and every continuous \\(\\rho\\) as above, without assuming semisimplicity, one has",
          "=\\(\\#\\rho(G_F)<\\infty\\quad\\Longleftrightarrow\\quad\\rho\\text{ is finitely ramified and }\\mathrm{HT}_e(\\rho)=0^{[n]}\\text{ for all }e.\\)",
          "Finite image implies semisimplicity. The weight condition requires existence of all \\(n\\) weights at every embedding. Even without finite ramification it is equivalent to finite inertia image at every prime above \\(\\ell\\). It is also equivalent to vanishing weights for every local realization at every coefficient embedding, and to being de Rham with the identity-embedding part of the associated graded of dimension \\(n\\) in degree zero and zero in every other degree for every such realization."
        ]
      },
      {
        "title": "Comparison of complex and \\(\\ell\\)-adic realizations",
        "statement": [
          "For any number field \\(F\\) and continuous complex \\(R\\), the representation \\(\\iota^{-1}R\\) is geometric and semisimple. Let a geometric semisimple \\(\\rho\\) match an isobaric parameter family, allowing real shifts, by agreement of inverse Frobenius spectra almost everywhere via \\(\\iota\\). Then finite image of \\(\\rho\\), zero Hodge–Tate weights everywhere, a unitary realization of Artin type for the family and the existence of a corresponding continuous complex \\(R=\\iota\\rho\\) are equivalent.",
          "Over number subfields of \\(\\overline{\\mathbb Q}\\), complex and \\(\\ell\\)-adic correspondence agree for every prescribed isobaric sum after identification of the algebraic closures. For arbitrary continuous \\(\\rho\\) in this model, existence of a corresponding unitary Artin type sum is itself equivalent to finite image."
        ]
      }
    ],
    "idea": [
      "The joint statement pairs two results. In [the Maass correspondence](#X129495N00007) the spectral equations at the indicated eigenvalues force the two exponents to vanish. At a prescribed good place the first two power sums of the Frobenius coset average recover its trace and determinant. Invertibility then forces trivial inertia.",
      "In [the weight criterion](#X129495N00015) the local calculation produces an open subgroup of inertia acting trivially above \\(\\ell\\). Under finite ramification the [global trace argument](#X069567N00002) yields an open kernel. This argument applies in arbitrary rank independently of the rank two spectral calculation."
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
    "title": "Lie flow multiplicities and zeros in the theta model of \\(y^2=x^3-x\\)",
    "lead": "For a Lie flow covering a theta datum, orders of vanishing bound the multiplicities of irreducible unitary representations in the Hilbert space of point classes. Equality holds in characteristic zero under an additional hypothesis on flags.",
    "setup": [
      "A [linear model](#X011158N00019) \\(L\\) has an underlying abelian group \\(M\\) and distinguished subgroups of each finite power \\(M^I\\), called subobjects. Write \\(r\\) for their rank, normalized by \\(r(M)=1\\). The metric is \\(d(X,Y)=r(X+Y)-r(X\\cap Y)\\). The model specifies bundles among the subobjects, their heights, and volumes with divisor labels on the coordinates. A neutral subobject is a bundle of height zero.",
      "The sites form a copy of \\(\\mathbf R\\). A subobject is supported on \\(S\\) if it is fixed by every permutation fixing some specified countable subset of \\(S\\) pointwise. Two subobjects are independent if they admit disjoint supports. A field of subobjects is a closed class containing the full powers and stable under finite intersections, images and inverse images by integer matrices, and site permutations. The [largeness axioms](#X018143N00002) require approximation of site permutations by additive automorphisms with neutral graphs and simultaneous lifting of countably many subobjects and divisors through a common model in slope-preserving extensions.",
      "A [theta datum](#X030850N00008) \\(\\Theta\\) consists of pairwise disjoint effective divisors \\(\\Delta_p\\) of degree one indexed by rational primes and a nonconstant uniformly continuous family of one-coordinate bundles \\(\\Theta(t)\\) for \\(t\\in\\mathbf R\\). There are constants \\(C,B\\) with \\(\\operatorname{ht}(\\Theta(t))\\le Ce^t\\) and the following property. For every \\(h>0\\), outside a finite set of primes depending on \\(h\\), the local distance satisfies",
      "=\\(\\operatorname{dist}_{h e^t(\\log p)\\Delta_p}\\bigl(\\Theta(t+j\\log p),\\Theta(t)\\bigr)\\le Bh\\qquad(t\\in\\mathbf R,\\ j\\in\\mathbf Z_{\\ge1}).\\)",
      "Here \\(\\operatorname{dist}_V(X,Y)\\) is twice the length at \\(V\\) of addition on \\(X\\times Y\\), divided by the degree of \\(V\\), minus \\(r(X)+r(Y)\\). That length is the negative volume of the graph of addition with input labels \\(0\\) and output labels \\(-V\\). The theta field is generated by the neutral subobjects and all \\(\\Theta(t)\\).",
      "A ground field \\(k\\) is algebraically closed of characteristic different from two, with a chosen \\(i_k\\) satisfying \\(i_k^2=-1\\). A compatible action of [scalars](#X018259N00003) makes \\(M\\) a \\(k\\)-module in which the graph of multiplication by each scalar is neutral and supported on the empty set.",
      "On the elliptic curve \\(E\\colon y^2=x^3-x\\) over \\(k\\), write \\(\\lambda(p)\\) for the line spanned by \\((1,x,x^2,y)\\) at an affine point \\(p\\) and by \\((0,0,1,0)\\) at infinity. A [bundle](#X018259N00010) on \\(E\\) is a family \\(B(p)\\subseteq k^I\\) of linear subspaces of constant dimension on \\(E(k)\\), for finite \\(I\\), cut out by a matrix of homogeneous forms of one degree in these four coordinates. For subgroups \\(X,Y\\) of powers of an abelian group, let \\(D(X,Y)\\) be the sum of the arrays with columns in \\(X\\) and those with rows in \\(Y\\). A [presentation](#X018259N00013) of \\(B\\) consists of two bundles \\(B_1,B_2\\) and a fixed \\(k\\)-matrix \\(f\\) with",
      "=\\(v\\in B(p+q)\\quad\\Longleftrightarrow\\quad fv\\in D(B_1(p),B_2(q))\\qquad(p,q\\in E(k),\\ v\\in k^I).\\)",
      "For the assertions about rational points and spectra, take any large \\(L\\) with compatible \\(k\\)-scalars, [sheaves](#X013464N00010), [places](#X015814N00021) and a theta datum. Let \\(Z\\) be a [flow](#X003290N00001), a group with a proper bi-invariant metric and a \\(1\\)-Lipschitz homomorphism \\(a\\colon Z\\to\\mathbf R\\) with compact kernel \\(K\\) and an isometric central splitting \\(b\\). Impose the [Lie condition](#X003290N00037) that some identity neighbourhood contains no nontrivial subgroup. Fix a [cover](#X030850N00011) \\(N\\) by \\(Z\\). Its field \\(\\mathcal F\\) extends the theta field and carries a continuous right action fixing the neutral subobjects and taking \\(\\Theta(t)\\) to \\(\\Theta(t+a(z))\\) under \\(z\\). The action of \\(K\\) is faithful and its fixed field is the theta field.",
      "A [point](#X018259N00011) \\(P\\) assigns to each bundle \\(B\\) on \\(E\\) a subobject \\(PB\\subseteq M^I\\). This pullback preserves the full one-coordinate space, products, and matrix images and kernels whenever the corresponding families are bundles. It assigns zero to every family that fails the bundle condition. A point is rational if all its pullbacks belong to \\(\\mathcal F\\) and \\(P\\lambda\\) is a bundle of \\(L\\).",
      "For the spectral parameters, take \\(n>0\\), a continuous irreducible unitary representation \\(\\rho\\colon K\\to U(n)\\) and \\(t\\in\\mathbf R\\). Put",
      "=\\(\\pi_0(z)=\\rho\\bigl(b(-a(z))z\\bigr),\\qquad \\pi(z)=e^{ita(z)}\\pi_0(z).\\)",
      "A period at a place \\(v\\) is a member of \\(Z\\) whose action leaves the specialization at \\(v\\) of every member of \\(\\mathcal F\\) unchanged. A [Frobenius family](#X040625N00008) \\((F_p)_{p\\in\\mathbf N}\\) in \\(Z\\) has \\(a(F_p)=\\log p\\) for every index, with \\(\\log 0=0\\) by convention. As \\(p\\) runs through the primes, the measure of places where \\(F_p\\) is conjugate to no period must tend to zero, with respect to the measure of density \\(\\operatorname{ord}_v(\\Delta_p)\\) on the places.",
      "For such a family, an [admissible function](#X003360N00003) \\(F\\) for \\(\\pi_0\\) is holomorphic on \\(\\operatorname{Re}s>0\\) with zeros there only on \\(\\operatorname{Re}s=1/2\\). For some \\(p_0,r\\in\\mathbf N\\) it satisfies",
      "=\\(\\frac{F(s)}{(s-1)^r}=\\prod_{\\substack{p\\ge p_0\\\\p\\ \\mathrm{prime}}}\\det(I-p^{-s}\\pi_0(F_p))^{-1}\\qquad(\\operatorname{Re}s>1).\\)",
      "Its completion on \\(\\operatorname{Re}s>0\\) has the form \\(\\Lambda(s)=s^rQ^sG_\\infty(s)\\bigl(\\prod_{p<p_0}G_p(s)\\bigr)F(s)\\), with the product over primes, \\(Q>0\\) and the following factors for a single measurable \\(\\alpha\\colon\\mathbf R\\to\\mathbf C\\) bounded in modulus by \\(n\\).",
      "=\\(\\begin{aligned}G_\\infty(s)&=\\exp\\int_0^\\infty \\alpha(x)\\frac{(s-1)e^{-x}+(e^{-sx}-e^{-x})/x}{1-e^{-2x}}\\,dx,\\\\ G_p(s)&=\\exp\\sum_{j\\ge1}\\frac{\\alpha(j\\log p)}{j}p^{-js}.\\end{aligned}\\)",
      "The completion must extend to an entire function of order at most one satisfying \\(\\Lambda(s)=\\eta\\overline{\\Lambda(1-\\bar s)}\\) for some \\(|\\eta|=1\\)."
    ],
    "parts": [
      {
        "title": "Existence of scalars",
        "statement": [
          "If a large model \\(L\\) admits a theta datum and \\(2v\\ne0\\) for some \\(v\\in M\\), then there exist a ground field \\(k\\) and a compatible [action of scalars](#X040625N00023) on \\(M\\). This assertion requires neither sheaves nor places."
        ]
      },
      {
        "title": "Presentations for addition on the elliptic curve",
        "statement": [
          "Over every ground field \\(k\\), each bundle \\(B\\) on \\(E\\) admits a presentation, and so does the family \\(\\lambda\\). This holds independently of the choice of a linear model."
        ]
      },
      {
        "title": "Rational points and partial addition",
        "statement": [
          "For every cover in the stated setting, each point \\(P\\) is determined by \\(P\\lambda\\). Let \\(x,y\\) be commuting additive endomorphisms of \\(M\\) satisfying \\(y^2=x^3-x\\). If their graphs are bundles belonging to \\(\\mathcal F\\), there exists a rational point with",
          "=\\(P\\lambda=\\{(v,xv,x^2v,yv)\\mid v\\in M\\}.\\)",
          "For rational points \\(P,Q\\) with [independent lines](#X015828N00007) \\(P\\lambda,Q\\lambda\\), there is a unique rational sum \\(R=P+Q\\). It is characterized by the requirement that for every bundle \\(B\\) on a finite coordinate set \\(I\\) and every presentation \\((B_1,B_2,f)\\) of \\(B\\),",
          "=\\(v\\in RB\\quad\\Longleftrightarrow\\quad fv\\in D(PB_1,QB_2)\\qquad(v\\in M^I).\\)",
          "The turn induced by \\((x,y)\\mapsto(-x,i_k y)\\), every site permutation and every translation by \\(z\\in Z\\) carry rational points to rational points. On the line of a point the turn sends \\((v_0,v_1,v_2,v_3)\\) to \\((v_0,-v_1,v_2,i_kv_3)\\), and the other two operations act by the corresponding permutation or cover action."
        ]
      },
      {
        "title": "Canonical heights and point classes",
        "statement": [
          "Every rational point has a canonical height given by the convergent limit",
          "=\\(\\widehat h(P)=\\lim_{r\\to\\infty}\\frac{\\operatorname{ht}(P([2^r]^*\\lambda))}{2\\cdot4^r},\\)",
          "where \\([2^r]\\) denotes multiplication on \\(E\\). There exists a [complex Hilbert space](#X040625N00002) \\(H\\) with a class \\(c(P)\\) for each point and a strongly continuous unitary right action \\(U\\) of \\(Z\\). The rational classes span a dense subspace. For rational summands with independent lines,",
          "=\\(\\begin{aligned}c(P+Q)&=c(P)+c(Q),\\\\ \\widehat h(P+Q)&=\\widehat h(P)+\\widehat h(Q)+2\\operatorname{Re}\\langle c(P),c(Q)\\rangle.\\end{aligned}\\)",
          "On rational classes the turn acts by \\(i\\), site permutations act trivially and translation acts by \\(T_z=e^{a(z)/2}U_z\\), with \\(U_{zz'}=U_{z'}U_z\\). In every such space the classes of rational points with commuting coordinates satisfying the curve equation already span a dense subspace."
        ]
      },
      {
        "title": "Spectral multiplicities and orders of vanishing",
        "statement": [
          "For every such \\(H\\) let \\(m_H(\\pi)\\) be the complex dimension of the space of tuples \\((v_j)_{j=1}^n\\in H^n\\) satisfying",
          "=\\(U_zv_j=\\sum_l\\pi(z)_{jl}v_l\\qquad(z\\in Z,\\ 1\\le j\\le n).\\)",
          "Write \\(H_\\pi\\) for the span of all entries of these tuples. The sum of the \\(H_\\pi\\) is dense in \\(H\\). For each \\(\\pi\\) there exists a unique nonnegative integer \\(m(\\pi)\\) realized as the order at \\(1/2-it\\) of an admissible \\(F\\) for some Frobenius family. For every \\(\\pi\\) and every \\(s\\in\\mathbf C\\),",
          "=\\(\\begin{aligned}m_H(\\pi)&\\le m(\\pi),\\\\ \\dim_{\\mathbf C}\\{v\\in H:T_zv=e^{sa(z)}v\\ \\forall z\\in Z\\}&\\le\\operatorname{ord}^{\\mathbf N}_s\\Lambda_{\\mathbf Q}.\\end{aligned}\\)",
          "The last term is the zero multiplicity of the completed Riemann zeta function, taken as zero away from its zeros."
        ]
      },
      {
        "title": "Realization of the cover and simultaneous approximation",
        "statement": [
          "There exists a [curve realizing the cover](#X040625N00010) in a slope-preserving extension \\(\\varphi\\colon L\\to L'\\) with sheaves, places and a \\(k\\)-module structure respecting the scalar graphs. A family \\(A_z\\) of one-coordinate subobjects generates \\(\\mathcal F\\) with the neutral subobjects and satisfies \\(A_z\\cdot u=A_{zu}\\). The curve has family \\(\\varphi(A_z)\\), a class of constants admitting the site permutation approximations and containing the images of all neutral subobjects, and spaces of sections \\(\\Gamma_w\\) with a countable set of sites \\(A\\).",
          "For every such \\(H\\), each \\(u\\in H\\) admits a sharp approximation by rational points \\(P_r\\). This means that along the specified free ultrafilter on \\(\\mathbf N\\),",
          "=\\(c(P_r)\\longrightarrow u,\\qquad \\tfrac12\\operatorname{ht}(P_r\\lambda)\\longrightarrow\\lVert u\\rVert^2.\\)",
          "For every realizing curve there are a countable \\(S\\supseteq A\\) and a site permutation \\(g\\) with \\(S\\cap gS=\\varnothing\\) that work for all finite tuples in \\(H\\). Each tuple admits componentwise sharp approximations whose lines are supported on \\(S\\setminus A\\) and pairwise independent at every stage."
        ]
      },
      {
        "title": "The cup form and the volume identity",
        "statement": [
          "In each such \\(H\\) there exist an alternating complex bilinear form \\(\\omega\\) and a sign \\(\\varepsilon=\\pm1\\) satisfying the following [volume identity](#X040625N00018). Take any realizing curve, any presentation \\((B_1,B_2,f)\\) of \\(\\lambda\\), any countable \\(S\\supseteq A\\) and permutation \\(g\\) with \\(S\\cap gS=\\varnothing\\). Let \\(P_{r,j},Q_{r,j}\\) be any sharp approximations to tuples \\(u,v\\in H^n\\). Require the approximating lines to be supported on \\(S\\setminus A\\) with pairwise independent lines within each tuple at each stage.",
          "For widths \\(w,w'\\in\\mathbf N\\) the [mixed sections](#X040625N00011) are arrays over the ambient group of \\(L'\\) with two width indices and \\(n\\) further indices of size four. Holding all but the \\(j\\)th of these last indices fixed, apply \\(f\\) in that index. For every such slice the resulting array must belong to",
          "=\\(D\\bigl(\\Gamma_w(\\operatorname{sh}(\\varphi(P_{r,j}B_1))),\\ g\\Gamma_{w'}(\\operatorname{sh}(\\varphi(Q_{r,j}B_2)))\\bigr),\\)",
          "where \\(\\operatorname{sh}\\) denotes the associated sheaf and the two widths index the respective factors. For all sufficiently large \\(w,w'\\) these sets are subobjects at every stage \\(r\\). For each fixed such pair of widths, their ranks tend along the ultrafilter to",
          "=\\(\\begin{aligned}&\\left(w-2\\sum_j\\lVert u_j\\rVert^2\\right)\\left(w'-2\\sum_j\\lVert v_j\\rVert^2\\right)\\\\&\\quad-4\\sum_{j,l}\\operatorname{Re}\\!\\left(\\langle u_j,u_l\\rangle\\langle v_l,v_j\\rangle+\\varepsilon\\overline{\\omega(u_j,u_l)}\\,\\omega(v_j,v_l)\\right).\\end{aligned}\\)"
        ]
      },
      {
        "title": "Duality on conjugate representations",
        "statement": [
          "Any two such cup forms differ by a scalar of modulus one, even if their signs differ. Each satisfies",
          "=\\(\\omega(T_z u,T_z v)=e^{a(z)}\\omega(u,v),\\qquad \\omega(u,v)=\\langle Ju,v\\rangle\\)",
          "for an antilinear contraction \\(J\\) commuting with \\(U\\), with the inner product linear in its second entry. If \\(\\pi,\\pi'\\) have conjugate characters and \\(m_H(\\pi)=m_H(\\pi')=m(\\pi)\\), then \\(J\\) preserves norms and \\(J^2=-I\\) on \\(H_\\pi+H_{\\pi'}\\). If also \\(m(\\pi)>0\\), then \\(\\varepsilon=1\\)."
        ]
      },
      {
        "title": "Equality in characteristic zero and existence of a model",
        "statement": [
          "Suppose \\(\\operatorname{char}k=0\\) and \\(L\\) satisfies the [hard flag condition](#X024431N00002). This requires one \\(C>0\\) for all sufficiently large \\(n\\) in the following [projection and Gaussian estimates](#X024431N00001). For each such \\(n\\) there must be \\(R\\ge n\\), neutral one-coordinate bundles \\(H_\\sigma\\) indexed by permutations of \\(R\\) letters with \\(\\sum_\\sigma r(H_\\sigma)=1\\), additive maps \\(p_\\sigma\\colon M\\to H_\\sigma\\) summing to the identity, and a decreasing flag \\(F(u)\\) of neutral one-coordinate bundles with finite range and levels in \\([0,1]\\).",
          "The law of a flag has upper tails \\(r(F(u))\\) on \\([u,\\infty)\\). The joint law of two flags has upper quadrant masses \\(r(F(u)\\cap G(v))\\). Write \\(\\langle F,G\\rangle\\) and \\(d_2(F,G)^2\\) for the integrals of \\(xy\\) and \\((x-y)^2\\) against this law. On arrays indexed by bit strings \\(b\\) of length \\(R\\), put \\((Tx)_b=\\sum_\\sigma p_\\sigma(x_{b\\circ\\sigma})\\). Every pair of flags with \\(A_0(u)=F(u)^{2^R}=T^{-1}B_0(u)\\) for all \\(u\\) must satisfy \\(d_2(A_0,B_0)/\\sqrt{2^R}\\le C/\\sqrt n\\). In addition, require",
          "=\\(\\sum_{\\sigma(i)=j}p_\\sigma(x)\\in F(u-C/\\sqrt R)\\quad(x\\in F(u),\\ 1\\le i,j\\le R).\\)",
          "Put \\(\\Phi(f)(u)=\\sum_{f(\\sigma)\\ge u}H_\\sigma\\). With independent standard real Gaussian variables \\(\\xi_{ia},\\xi'_{ia}\\) and \\(f(\\sigma)=R^{-1/2}\\sum_{i=1}^R\\sum_{a=1}^n\\xi_{ia}\\xi'_{\\sigma(i)a}\\) one further requires",
          "=\\(\\mathbf E\\bigl[-\\langle F,\\Phi(f)\\rangle-\\langle F,\\Phi(-f)\\rangle\\bigr]\\ge\\sqrt n/C.\\)",
          "Under these hypotheses both spectral multiplicity bounds are equalities in every such \\(H\\), and every cup form is represented by an antiunitary \\(J\\) satisfying \\(J^2=-I\\) on all of \\(H\\). A [model with these properties](#X041406N00003) exists in characteristic zero with the cover field equal to the theta field."
        ]
      }
    ],
    "idea": [
      "The [point theorem](#X081731N00002) relates two ways of counting. On the analytic side, the elements of two Frobenius families are [conjugate at almost every prime](#X046615N00003). The finitely many differing Euler factors do not change the [order at the chosen frequency](#X040625N00009). A [realization of the cover](#X050484N00002) identifies these orders with spectral multiplicities.",
      "On the geometric side, [copies](#X040625N00012) are tuples of point classes. Approximation by [commuting pairs](#X053888N00002) gives a dense image for the comparison isometry, hence surjectivity by completeness. This transfers the [cup product](#X053886N00005) to \\(H\\). Its [multiplicity estimate](#X047128N00009) gives the upper bound. Specializing to the trivial representation of \\(K\\) gives the zeta bound.",
      "For the [reverse implication](#X081731N00001), the extra flag hypothesis enters the [construction of isotropic classes](#X081042N00006). These supply [enough independent vectors](#X055167N00003) at every positive order, up to conjugation. The [cup product argument](#X047128N00011) then gives equality for both conjugate characters. Density extends \\(J^2=-I\\) to all of \\(H\\). A [separate construction](#X053090N00002) supplies the example.",
      "For [simultaneous approximation](#X041400N00001), reserve disjoint countable sets of sites outside \\(A\\) for the entries of a tuple. Permuting supports onto them preserves both classes and heights. Together with the [bundle presentations](#X041401N00001) this gives the [last assertion](#X082506N00002)."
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
    "title": "Shtukas over \\(\\mathbb Z\\) for \\(\\ell\\)-adic Galois representations",
    "lead": "One system of places supports shtukas for all continuous semisimple \\(\\rho:G_K\\to\\mathrm{GL}_n(\\mathbb Q_\\ell)\\) of positive rank, unramified almost everywhere, with polynomially bounded integral Frobenius traces outside a finite set. It works for every number field \\(K\\) and prime \\(\\ell\\).",
    "setup": [
      "For a number field \\(K\\) write \\(G_K=\\operatorname{Gal}(\\overline K/K)\\) and identify \\(\\overline K\\) with \\(\\overline{\\mathbb Q}\\) over \\(\\mathbb Q\\) to regard \\(G_K\\) as a subgroup of \\(G_{\\mathbb Q}\\). At a finite place \\(v\\) of \\(K\\) put \\(\\mathrm N v=\\#\\kappa(v)\\). An [arithmetic Frobenius lift](#X003603N00006) at \\(v\\) acts on residues at some prime above \\(v\\) by \\(x\\mapsto x^{\\mathrm N v}\\).",
      "For a prime \\(\\ell\\) and a continuous representation \\(\\rho\\) of \\(G_K\\) on a finite-dimensional \\(\\mathbb Q_\\ell\\)-space \\(V\\), let \\(A=\\mathbb Z_\\ell[\\rho(G_K)]\\subseteq\\operatorname{End}_{\\mathbb Q_\\ell}(V)\\). In this setting a shtuka over \\(\\mathbb Z\\) assigns a flag to the finite quotient \\(A/\\ell^n A\\) at each scale \\(s\\), precision \\(n\\) and level \\(t\\). Its defining feature is a comparison of flags at scales \\(ps\\) and \\(s\\) by conjugation with the image of a Frobenius above \\(p\\). The second part of the theorem states all seven conditions. To make this comparison precise, we first describe the places and the meaning of equality of flags.",
      "A [system of places with heights](#X046666N00009) \\(W\\) has a measured space of places \\(\\omega\\) with characteristic \\(p_\\omega\\) equal to zero or a rational prime and an anchor \\(h_\\omega\\in G_{\\mathbb Q}\\). The joint law is counting measure on these characteristics times Haar probability on \\(G_{\\mathbb Q}\\). For each prime \\(p\\) use a base place of \\(\\overline{\\mathbb Q}\\) above \\(p\\) and a Frobenius \\(F_p\\) there. At characteristic \\(p\\) the [Frobenius of the place](#X046666N00003) is \\(F_\\omega=h_\\omega F_p h_\\omega^{-1}\\). The selected Frobenii at places of \\(\\overline{\\mathbb Q}\\) act by the \\(p\\)th power on residues above \\(p\\).",
      "To a finite nonempty set \\(\\Omega\\), \\(W\\) assigns a complete ranked lattice with a height function. A [flag](#X046172N00007) on \\(\\Omega\\) is a decreasing real filtration in this lattice whose ranks are the tails of a probability law with finite second moment. Its height is the integral of the heights of its steps. Flags admit direct sums, transport by bijections, reductions \\(\\operatorname{red}_{\\omega,\\Delta}\\) at real depth \\(\\Delta\\), and a Harder–Narasimhan operation for averaging families over the places of \\(\\overline{\\mathbb Q}\\).",
      "We compare flags along an [index set](#X003696N00001) \\(I\\) with an ultrafilter \\(\\mathcal U\\) and real numbers \\(U_i\\geq1\\) tending to infinity along \\(\\mathcal U\\). All limits and eventual assertions for indexed families use this ultrafilter. A sequence \\(x_i\\) has size at most \\(a\\) if for every \\(b>a\\) one eventually has \\(\\lvert x_i\\rvert\\le e^{bU_i}\\). It is moderate if it has some finite size bound. Exact size \\(a\\) means eventual positivity and \\(\\log(x_i)/U_i\\to a\\). A modulus is a sequence of natural numbers \\(n_i=O(U_i)\\). Inequalities between levels and precisions are pointwise.",
      "[Equality of flags](#X047183N00009) in the generic fibre means that their distances divided by \\(\\sqrt{U_i}\\) tend to zero. In the [local fibre](#X047183N00020) \\(\\phi_{\\omega,\\Delta}\\) of sequences of places \\(\\omega_i\\) and depths \\(\\Delta_i\\), first reduce at \\(\\omega_i\\) to depth \\(c\\Delta_i\\). For every \\(\\epsilon>0\\) and all sufficiently small \\(c>0\\), the resulting normalized distances must eventually be at most \\(\\epsilon\\). An additive map \\(f\\) is a morphism between two flags in a fibre when the shear \\((x,y)\\mapsto(x,y+f(x))\\) preserves their direct sum in this sense.",
      "For the coefficient ring \\(R=\\mathbb Z_\\ell\\) put \\(L=\\ell\\). The same conventions will apply over a commutative [adic ring](#X003696N00013) \\(R\\) without integer torsion, complete for a squarefree integer \\(L>1\\), with specified reductions \\(R/L^nR\\simeq\\mathbb Z/L^n\\mathbb Z\\). For an \\(R\\)-module \\(M\\) consider flags on \\(M/L^nM\\) indexed by precision \\(n\\) and level \\(t\\). The scalar flags on \\(R/L^nR\\) use the remainder and quotient upon division of the standard representative by \\(L^t\\), with weights \\(-1,0\\) respectively.",
      "A family of linear maps has [bound](#X047183N00015) \\(a\\) in a fibre if the maps modulo \\(L^{n_i}\\) are morphisms from level \\(t\\) to level \\(t'\\) for every modulus \\(n\\) and \\(t,t'\\le n\\) such that \\(L^{t_i-t'_i}\\) has size at most \\(-a\\). A [vector](#X047183N00016) \\(x=(x_i)\\) has bound \\(a\\) when the maps \\(u\\mapsto ux_i\\) from the scalar flags have that bound.",
      "A [lattice](#X047183N00017) in a fibre is a family of flags satisfying the [box condition](#X047183N00014) relative to the kernel of reduction from precision \\(n\\) to \\(t\\) for every modulus \\(n\\) and level \\(t\\le n\\). This condition pairs the flag \\(Y\\) with the flag \\(\\Lambda\\) of the quotient by that kernel and requires, in the fibre pairing,",
      "=\\(\\langle Y,Y\\rangle+2\\langle Y,\\Lambda\\rangle+\\langle\\Lambda,\\Lambda\\rangle=0.\\)",
      "Here \\(Y\\) must be a state. The underlying groups are finite with moderate cardinalities, and the flag means divided by \\(\\sqrt{U_i}\\) tend to zero. For every \\(\\epsilon>0\\) some \\(b>0\\) makes clipping to \\([-b\\sqrt{U_i},b\\sqrt{U_i}]\\) change the flags by distance at most \\(\\epsilon\\sqrt{U_i}\\) eventually. If \\(H_r\\) is the flag of the full coordinate with weight \\(r\\), the identity maps \\(Y\\to Y\\), \\(0\\to Y\\) and \\(Y\\to H_{-b'}\\) for some \\(b'>0\\) must be morphisms. The pairings of \\(Y\\) with \\(H_1\\) and \\(H_{-1}\\) sum to zero. The fibre pairing uses flag pairings divided by \\(U_i\\), taking the indexed limit first and, in a local fibre, then letting the depth multiplier \\(c\\) decrease to zero.",
      "The lattice also requires that reduction to any lower precision \\(n'\\) with \\(t\\le n'\\le n\\) be a morphism at level \\(t\\), and that multiplication by an integer sequence of size at most \\(a\\) have bound \\(a\\) for each real \\(a\\).",
      "For \\(\\rho\\) as above a prime \\(p\\) is [good](#X047635N00003) when \\(p>3\\), \\(p\\nmid\\operatorname{disc}K\\) and \\(\\rho\\) is unramified at every place above \\(p\\). A [compatible pair](#X047635N00004) \\((\\omega,F)\\) consists of places \\(\\omega_i\\) of \\(W\\) of moderate, eventually good characteristics \\(p_i\\) and elements \\(F_i\\in G_K\\) whose images in \\(G_{\\mathbb Q}\\) eventually equal \\(F_{\\omega_i}\\).",
      "The [prime test](#X047635N00005) for a property of \\((a,\\omega,F)\\) ranges over every real \\(a\\) and every eventually good prime sequence \\(p_i\\) of size at most \\(a\\). For each such choice one may discard sets \\(E_i\\) of places above \\(p_i\\) with measures tending to zero. The property must hold for every sequence eventually lying above \\(p_i\\) outside \\(E_i\\) and every compatible choice of \\(F_i\\)."
    ],
    "parts": [
      {
        "title": "A common system of places",
        "statement": [
          "There exist [noise groups](#X047631N00003) for all fibres, a [base](#X055227N00002) \\(B\\) in the model of abelian motives with its theta datum, extension by a flow and realized curve, a conull set of [sites](#X044430N00020) for the prime divisors of its zones, and a system \\(W\\) [realized on these sites](#X051961N00001). The realization preserves heights and reductions. It intertwines Harder–Narasimhan averages for families invariant under a common open subgroup of \\(G_{\\mathbb Q}\\) and supported over finitely many rational places. The places of \\(W\\) are a measure-preserving image of the product of the sites with \\(G_{\\mathbb Q}\\).",
          "The noise groups associate subgroups to flags in a fibre. For flags satisfying the state conditions, morphisms are precisely the maps carrying the source subgroup into the target subgroup, and ranks give dimensions of images.",
          "The [joint assertion](#X106106N00001) is that one choice of these data works simultaneously for the shtuka, scaling, integral Lang and positivity assertions below. In particular \\(W\\) can be chosen before \\(K\\), \\(\\ell\\) and \\(\\rho\\)."
        ]
      },
      {
        "title": "Existence of a shtuka on the representation algebra",
        "statement": [
          "For this \\(W\\), let \\(K\\) be any number field, \\(\\ell\\) any prime and \\(V\\) any nonzero finite-dimensional \\(\\mathbb Q_\\ell\\)-vector space with its compatible \\(\\mathbb Z_\\ell\\)-action. Suppose the [continuous representation](#X003603N00008) \\(\\rho:G_K\\to\\operatorname{GL}_{\\mathbb Q_\\ell}(V)\\) is semisimple and unramified outside finitely many places. Continuity means continuity of every matrix coefficient. Let \\(C,\\theta\\in\\mathbb R\\) with \\(\\theta\\ge0\\). Assume that at all but finitely many finite places \\(v\\) of \\(K\\) every arithmetic Frobenius lift \\(F_v\\) satisfies",
          "=\\({\\operatorname{Tr}_V\\rho(F_v)=a_v\\in\\mathbb Z},\\allowbreak\\qquad {\\lvert a_v\\rvert\\le C(\\mathrm N v)^\\theta}.\\)",
          "Then the ordinary trace on \\(V\\) restricts to a \\(\\mathbb Z_\\ell\\)-linear form \\(\\tau:A\\to\\mathbb Z_\\ell\\). The [existence theorem](#X047635N00007) gives a single family",
          "=\\(Z(r;n,t)\\in\\operatorname{Flag}_W(A/\\ell^n A),\\qquad r\\in\\mathbb R,\\quad n,t\\in\\mathbb N.\\)",
          "For every index \\(I\\) and every sequence of scales \\(s_i>0\\), write \\(Z_s=(Z(s_i;\\cdot,\\cdot))_i\\). This family satisfies the following [seven conditions](#X047635N00006).",
          "First, \\(Z_s\\) is a [low lattice](#X047183N00023) at \\(s\\). It is a lattice in the generic fibre, and for every modulus \\(n\\), level \\(t\\le n\\) and multiplier \\(m\\) of exact size zero, its flags at \\((n,t)\\) admit generically equal representatives of height eventually at most \\(s_i\\sqrt{U_i}/m_i\\).",
          "Second, \\(Z_{ms}\\) and \\(Z_s\\) agree in the generic fibre at every such \\(m,n,t\\).",
          "Third, for every compatible pair \\((\\omega,F)\\) and every real depth sequence \\(\\Delta\\), \\(Z_s\\) is a lattice in \\(\\phi_{\\omega,\\Delta}\\).",
          "Fourth, for each compatible pair and every sequence \\(j_i\\in\\mathbb N\\), put \\(s'_i=p_i^{j_i}s_i\\) with \\(p_i=p_{\\omega_i}\\). In \\(\\phi_{\\omega,s}\\) both the following map and its inverse have bound zero.",
          "=\\(Z_{s'}\\longrightarrow Z_s,\\qquad x_i\\longmapsto\\rho(F_i^{j_i})\\,x_i\\,\\rho(F_i^{j_i})^{-1}.\\)",
          "Fifth, under the prime test with size bound \\(a\\), the vector \\((\\rho(F_i))_i\\) has bound \\(\\theta a\\) in \\(Z_s\\) in the fibre \\(\\phi_{\\omega,s}\\).",
          "Sixth, if \\(Y\\) is any low lattice at \\(s\\) satisfying the fifth condition in place of \\(Z_s\\), then \\(Y\\) and \\(Z_s\\) agree generically at every modulus \\(n\\) and level \\(t\\le n\\).",
          "Seventh, under the prime test in \\(\\phi_{\\omega,s}\\), the unit has bound zero and the product of two vectors of bounds \\(b,b'\\) has bound \\(b+b'\\). For each real \\(b\\) a vector \\((x_i)\\) has bound \\(b\\) exactly when \\(y\\mapsto\\tau(yx_i)\\) has bound \\(b\\) from \\(Z_s\\) to the scalar flags."
        ]
      },
      {
        "title": "Scaling of horizontal averages",
        "statement": [
          "For the same \\(W\\), let \\(H\\) be an open normal subgroup of \\(G_{\\mathbb Q}\\) containing inertia outside a finite set \\(S\\) of rational primes, and let \\(p\\ge5\\) be a prime outside \\(S\\). On the places of \\(\\overline{\\mathbb Q}\\) take a nonnegative locally constant weight \\(w\\) of integral one and a family \\(D\\) of height-zero flags on a common finite nonempty set. Both must be \\(H\\)-invariant. The weight is supported over finitely many primes \\(q\\ge5\\) outside \\(S\\cup\\{p\\}\\). The measure uses counting measure on rational places and Haar probability on their Galois orbits.",
          "For \\(s>0\\) and \\(\\sigma\\in G_{\\mathbb Q}\\) form the [horizontal average](#X047184N00008)",
          "=\\(Y(s,\\sigma)=s^{-1}\\operatorname{HN}_W\\big(v\\mapsto s\\,w(\\sigma^{-1}v)D(\\sigma^{-1}v)\\big).\\)",
          "At every place \\(\\omega\\) of \\(W\\) of characteristic \\(p\\), the [scaling](#X047184N00014) identity holds for all such \\(s,\\sigma\\).",
          "=\\(\\operatorname{red}_{\\omega,0}Y(ps,F_\\omega^{-1}\\sigma)=\\operatorname{red}_{\\omega,0}Y(s,\\sigma).\\)"
        ]
      },
      {
        "title": "The integral Lang theorem",
        "statement": [
          "For the same \\(W\\), the [integral Lang theorem](#X048655N00001) holds for every index \\(I\\) and every adic ring \\(R\\) as above. Let \\(O\\) be a nonzero finite free \\(R\\)-algebra with an \\(R\\)-linear trace \\(\\tau\\) such that \\(\\tau(xy)=\\tau(yx)\\) and \\(\\tau(xy)=0\\) for all \\(y\\) implies \\(x=0\\). Take continuous representations \\(\\rho_i:G_i\\to O^\\times\\) of open subgroups \\(G_i\\subseteq G_{\\mathbb Q}\\). For each \\(i\\) fix a finite set \\(S_i\\) containing \\(2,3\\) such that all inertia groups outside \\(S_i\\) lie in \\(G_i\\) and act trivially.",
          "Require a [small family](#X047633N00022). Eventually the subgroup indices are uniformly bounded and for some fixed \\(e\\in\\mathbb N\\) there are \\(\\operatorname{rank}_R O\\) image elements whose span contains \\(L^e O\\). The sums \\(\\sum_{p\\in S_i}\\log p\\) grow at most polynomially in \\(U_i\\). For some fixed \\(b\\in\\mathbb N\\), eventually every selected Frobenius \\(F\\in G_i\\) at a place of \\(\\overline{\\mathbb Q}\\) over a prime \\(p\\ge b\\) outside \\(S_i\\) satisfies",
          "=\\(m\\,\\tau(\\rho_i(F))=u,\\qquad m,u\\in\\mathbb Z,\\quad 0<\\lvert m\\rvert\\le p^b,\\quad \\lvert u\\rvert\\le p^b,\\)",
          "where \\(m,u\\) may depend on \\(i\\) and the place. Use the [flags](#X047633N00019) \\(Z_s\\) of this family on \\(O\\), formed at scales \\(s_i\\) by spreading the scalar flags along Frobenius images. Take [good places](#X047633N00027) \\(\\omega_i\\) with moderate characteristics \\(p_i\\) such that eventually \\(p_i\\) is prime outside \\(S_i\\) and \\(F_{\\omega_i}\\in G_i\\). Work in \\(\\phi_{\\omega,0}\\).",
          "Let \\(g_i:O\\to Q\\) be linear maps to a finite free \\(R\\)-module. Assume that eventually \\(g_i\\) is surjective and every element of \\(\\ker g_i\\) commutes with \\(\\rho_i(F_{\\omega_i})\\). Assume \\(g\\) is [closed](#X047631N00008) at scale one. Thus there are a lattice on a finite free module \\(P\\), a bounded family \\(f_i:O\\to P\\) from \\(Z_1\\) to that lattice, linear maps \\(h_i:Q\\to P\\) and \\(k_i:P\\to Q\\), and integers \\(m_i\\) with \\(\\lvert m_i\\rvert\\) of fixed exact size. For every modulus \\(n\\) one eventually has",
          "=\\(f_i\\equiv h_i g_i,\\qquad m_i g_i\\equiv k_i f_i\\pmod{L^{n_i}}.\\)",
          "Finally denote by \\(K_s(n,t)\\) the [intersection of the flag subgroup and the kernel of the reduced map](#X048124N00003) at scale \\(s\\), precision \\(n\\) and level \\(t\\). For each \\(T>0\\) assume there is a threshold \\(\\nu_0\\) such that \\(K_s(n,t)=K_1(n,t)\\) whenever \\(t\\le n\\), \\(L^{t_i}\\) has exact size \\(T\\), \\(L^{n_i}\\) has exact size \\(\\nu\\ge\\nu_0\\) and the scale sequence satisfies both \\(s_i\\ge1\\) for every \\(i\\) and \\(s_i\\le p_i\\) eventually.",
          "Write \\(\\widehat O\\) for the [inverse limit](#X047631N00015) of the noise groups of \\(O/L^{n_i}O\\) over the moduli \\(n\\), and similarly for \\(\\widehat R,\\widehat Q\\). For \\(T\\in\\mathbb R\\) the [ball](#X047631N00020) \\(B_O(T)\\) consists of elements whose projections lie in the scale-one flag subgroups at every modulus \\(n\\) and level \\(t\\le n\\) for which \\(L^{t_i}\\) has exact size \\(\\max(T,0)\\). Define \\(B_R(T)\\) by the scalar flags.",
          "Then there is a single [finite family](#X048124N00004) \\(x_j=(x_{j,i})_i\\) of sequences in \\(O\\) with real bounds \\(\\tau_j\\) in \\(Z_1\\), satisfying \\(g_i(x_{j,i})=0\\) eventually for each \\(j\\). It works at every real radius \\(T\\). For the map \\(\\widehat g:\\widehat O\\to\\widehat Q\\) induced by \\(g\\), each \\(y\\in B_O(T)\\cap\\ker\\widehat g\\) admits a unique expression",
          "=\\(y=\\sum_j c_j x_j,\\qquad c_j\\in B_R(T-\\tau_j),\\)",
          "where \\(c_j x_j\\) denotes the image of \\(c_j\\) under the map induced by \\(u\\mapsto ux_{j,i}\\). There is no nonzero relation with coefficients in any one scalar ball. If a combination with moderate integer coefficient sequences vanishes eventually modulo \\(L^{n_i}\\) for each modulus \\(n\\), all its coefficients are eventually zero. For each \\(T\\) there is a modulus \\(n\\) such that vanishing of the projection of \\(\\widehat g(y)\\) at \\(n\\) implies \\(\\widehat g(y)=0\\) for all \\(y\\in B_O(T)\\)."
        ]
      },
      {
        "title": "Positivity of fixed families at the prime two",
        "statement": [
          "For the same \\(W\\), the [positivity assertion](#X048646N00003) applies to the following [motives at the prime two](#X048646N00001). Take \\(R=\\mathbb Z_2\\) and a representation \\(\\rho:G\\to O^\\times\\) of an open subgroup of \\(G_{\\mathbb Q}\\), with excluded set \\(S\\) and trace \\(\\tau\\), satisfying the smallness assumptions of the integral Lang theorem as a constant family for every index. Require that \\(\\tau\\) be the matrix trace under a \\(\\mathbb Z_2\\)-algebra map \\(O\\to M_d(\\mathbb Q_2)\\) for some \\(d\\). Let \\(x\\mapsto x^*\\) be a trace-preserving \\(\\mathbb Z_2\\)-linear anti-involution on \\(O\\).",
          "Assume \\(\\rho(g)\\rho(g)^*\\) is scalar for every \\(g\\in G\\) and equals \\(p^2\\,1_O\\) for every selected Frobenius \\(g\\in G\\) above a prime \\(p\\notin S\\). For some fixed \\(C\\), whenever also \\(p\\ge C\\) the trace \\(\\tau(\\rho(g))\\) must be an integer of absolute value at most \\(Cp\\).",
          "Fix any index \\(I\\), any prime \\(p\\notin S\\) and any anchor \\(h\\in G_{\\mathbb Q}\\) for which \\(F=hF_ph^{-1}\\in G\\). The [changes of anchor](#X047181N00004) are \\(u_\\omega=h_\\omega h^{-1}\\). The [anchored measure](#X047181N00005) is the measure above \\(p\\) restricted to \\(u_\\omega\\in G\\) and multiplied by \\([G_{\\mathbb Q}:G]\\).",
          "Suppose \\(x_i\\in O\\) eventually commute with \\(\\rho(F)\\). Assume there are sets \\(E_i\\) of anchored measure tending to zero with the following property. For every sequence \\(\\omega_i\\) eventually above \\(p\\) with \\(u_{\\omega_i}\\in G\\) and \\(\\omega_i\\notin E_i\\), the vectors \\(\\rho(u_{\\omega_i})x_i\\rho(u_{\\omega_i})^{-1}\\) have bound zero in \\(\\phi_{\\omega,0}\\) at scale one. Let \\(q_i\\) be integers of size at most zero such that for each modulus \\(n\\) one eventually has",
          "=\\(\\tau(x_i^*x_i)\\equiv q_i\\pmod{2^{n_i}}.\\)",
          "Then \\(q_i\\ge0\\) eventually. This is [positivity for fixed families](#X048646N00002)."
        ]
      },
      {
        "title": "Thin profiles and crossing measures for every base",
        "statement": [
          "Let \\(B\\) now be any base of the theory. Write \\(c\\) for the curve in its [realization](#X033542N00001), \\(Z\\) for the flow group of \\(c\\), \\(e(z)=\\exp(\\operatorname{pos}z)\\) and \\(m(D)=\\int_Z D(z)\\,dz\\) for Haar mass.",
          "The [thin filter](#X032237N00003) of the square of \\(c\\) is nontrivial. Its basic sets consist of the [diagonal profiles](#X032237N00002) at tolerance \\(\\delta>0\\). Thus for every \\(\\delta>0\\) there exists a continuous compactly supported \\(\\alpha:Z\\to[0,\\delta]\\) supported within distance \\(\\delta\\) of \\(1\\), with \\(\\alpha(1)>0\\), \\(\\alpha(z)=e(z)^{-1}\\alpha(z^{-1})\\) and square defect bounded above by \\(\\delta\\,m(\\alpha)\\) at every pair of nonnegative widths.",
          "The [crossing kernel](#X044947N00008) \\(v\\mapsto\\kappa_v\\) on the places of \\(c\\) is measurable. Every \\(\\kappa_v\\) is [Radon away from the identity](#X015841N00007), meaning that it is a countable sum of finite measures, has zero mass at \\(1\\) and is finite on compact sets avoiding \\(1\\).",
          "For almost every \\(v\\) the following [local crossing laws](#X044947N00007) hold. Off the identity the support of \\(\\kappa_v\\) coincides with the stabilizer of \\(v\\), and inversion carries \\(\\kappa_v\\) to the measure \\(e(z)^{-1}\\,d\\kappa_v(z)\\). For any nonnegative continuous compactly supported functions \\(D,P\\) on \\(Z\\) with disjoint supports, the crossing tail of \\(D,P\\) vanishes at some depth. Its integral over positive depths, the crossing length, satisfies",
          "=\\(\\operatorname{len}_v(D,P)=\\int_Z\\left(\\int_Z e(\\sigma)D(\\sigma)P(\\sigma z)\\,d\\sigma\\right)d\\kappa_v(z).\\)",
          "For every such test \\(P\\) supported away from \\(1\\), along the thin filter one has",
          "=\\(\\frac{\\operatorname{len}_v(\\alpha,P)}{m(\\alpha)}\\longrightarrow\\int_Z P(z)\\,d\\kappa_v(z).\\)",
          "Finally take any such \\(P\\) and any nonnegative continuous compactly supported \\(D\\), allowing the supports to meet. Let \\(C\\) be nonnegative, bounded, lower semicontinuous and compactly supported. Suppose that for each \\(x\\in\\operatorname{supp}D\\) and \\(y\\in\\operatorname{supp}P\\) there exists \\(\\epsilon>0\\) for which the [graph box function](#X044947N00005) of \\(c\\) vanishes at",
          "=\\(\\big(C(xy)-\\epsilon,\\ D(x)+\\epsilon,\\ P(y)/e(x)+\\epsilon\\big).\\)",
          "Then the crossing tail of \\(D,C\\) equals \\(m(D)\\) at every depth \\(0\\le a<\\int_Z P\\,d\\kappa_v\\)."
        ]
      }
    ],
    "idea": [
      "The [base construction](#X105619N00001) and the [realization of the place system](#X058507N00001) give scaling and counting estimates on the same \\(W\\). The trace hypotheses yield a [finite free order with trace](#X051286N00001). Starting from a [scalar flag](#X047183N00005), use selected Frobenius images to map it into the representation algebra. A [weighted average of flags](#X047633N00016) combines the resulting directions, with weights proportional to \\(\\log p/p\\) in a prime window. [Theorem D](#X051286N00002) verifies the seven conditions for this one construction at every positive sequence of scales.",
      "The [counting theorem](#X051277N00001) enters both the [integral Lang argument](#X051960N00009) and the [existence of periods](#X055230N00001). The periods together with the [covering property](#X061560N00002) imply [positivity](#X051963N00006). This proves the [common system theorem](#X106106N00002).",
      "For an arbitrary base, the [crossing measure theorem](#X047519N00013) gives the local laws. The curve square [is wide](#X043166N00005), so there are arbitrarily thin [diagonal profiles](#X032237N00012) whose mass is the reciprocal of a positive integer. This gives [nontriviality of the filter](#X032237N00013)."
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
    "title": "Fontaine’s period rings and semistable Galois representations over \\(p\\)-adic fields",
    "lead": "For each finite extension \\(K/\\mathbb Q_p\\), Fontaine’s rings detect crystalline, semistable and de Rham representations of \\(G_K\\) over \\(\\overline{\\mathbb Q}_p\\). The comparison recovers Weil–Deligne parameters and Hodge–Tate weights, and gives weak admissibility and full faithfulness in the semistable case.",
    "setup": [
      "Fix a prime \\(p\\). Let \\(E=\\overline{\\mathbb Q}_p\\), \\(C=\\widehat E\\), \\(G=\\operatorname{Gal}(E/\\mathbb Q_p)\\) and \\(\\chi:G\\to\\mathbb Z_p^\\times\\) the cyclotomic character. Write \\(\\mathcal O_C^\\flat\\) for the inverse limit of \\(\\mathcal O_C/p\\) under Frobenius, \\(e^\\sharp\\) for the untilt of \\(e\\), and \\([e]\\) for its Teichmüller lift. Let \\(A_{\\inf}=W(\\mathcal O_C^\\flat)\\) with Witt vector Frobenius \\(\\varphi\\), its natural \\(G\\)-action and Fontaine’s map \\(\\theta:A_{\\inf}\\to\\mathcal O_C\\) sending \\([e]\\) to \\(e^\\sharp\\).",
      "Use the following notation for the subalgebra generated by divided powers and its \\(p\\)-adic completion.",
      "=\\(A_{\\mathrm{cris}}^0=A_{\\inf}\\big[x^m/m!\\mid x\\in\\ker\\theta,\\ m\\ge0\\big]\\subset A_{\\inf}[1/p],\\qquad A_{\\mathrm{cris}}=\\widehat{A_{\\mathrm{cris}}^0}_p.\\)",
      "Define \\(B_{\\mathrm{cris}}\\) by localizing \\(A_{\\mathrm{cris}}\\) at the elements \\([e]-1\\) with \\(e^\\sharp=1\\) and \\(e\\ne1\\). Put \\(B_{\\mathrm{st}}=B_{\\mathrm{cris}}[u]\\). Let \\(B_{\\mathrm{dR}}^+\\) be the completion of \\(A_{\\inf}[1/p]\\) at the kernel of \\(\\theta:A_{\\inf}[1/p]\\to C\\), and let \\(B_{\\mathrm{dR}}\\) be its localization obtained by inverting the images of generators of that kernel.",
      "An element \\(g\\in G\\) has degree \\((a,b)\\), with \\(a,b\\) nonnegative integers, if \\(\\overline{g(x)}^{p^b}=\\bar x^{p^a}\\) for every integral \\(x\\in E\\). Write \\(I\\) for the inertia subgroup of degree \\((0,0)\\). For any \\(\\mathbb Q_p\\subseteq K\\subseteq E\\) put \\(G_K=\\operatorname{Gal}(E/K)\\) and \\(K_0=K\\cap E^I\\).",
      "In the assertions about representations, take \\(K/\\mathbb Q_p\\) finite, \\(d=[K:\\mathbb Q_p]\\), \\(f=[K_0:\\mathbb Q_p]\\) and any continuous \\(\\rho:G_K\\to\\mathrm{GL}_n(E)\\) with \\(n\\ge0\\). For each of the three period rings \\(B\\) use the diagonal action and write",
      "=\\(V_B=(E\\otimes_{\\mathbb Z_p}B)^n,\\qquad g\\cdot v=\\rho(g)(1\\otimes g)v,\\qquad D_B=V_B^{G_K}.\\)",
      "Denote these invariant spaces by \\(D_{\\mathrm{cris}},D_{\\mathrm{st}},D_{\\mathrm{dR}}\\). By definition \\(\\rho\\) is crystalline, semistable or de Rham when the corresponding dimension over \\(E\\) equals \\(nf\\), \\(nf\\) or \\(nd\\), respectively. For a finite extension \\(L/K\\) in \\(E\\), a subscript \\(L\\) means that invariants are taken under \\(G_L\\). A splitting field for \\(\\rho\\) means such an \\(L\\) normal over \\(K\\) on which \\(\\rho\\) becomes semistable."
    ],
    "parts": [
      {
        "title": "The divided power envelope and its completion",
        "statement": [
          "The kernel of the extended \\(\\theta\\) on \\(A_{\\mathrm{cris}}^0\\) admits divided powers with the following universal property. For every commutative ring \\(R\\) with a divided power ideal \\(J\\) and every ring map \\(A_{\\inf}\\to R\\) sending \\(\\ker\\theta\\) into \\(J\\), there exists a unique divided power morphism \\(A_{\\mathrm{cris}}^0\\to R\\) extending that map.",
          "The ring \\(A_{\\mathrm{cris}}\\) is \\(p\\)-adically complete and the image of its map to \\(C\\) is exactly \\(\\mathcal O_C\\). Its kernel admits divided powers such that every surjection \\(R\\to\\mathcal O_C\\) from a \\(p\\)-adically complete commutative ring with divided powers on the kernel receives a unique divided power morphism from \\(A_{\\mathrm{cris}}\\) over \\(\\mathcal O_C\\). Two endomorphisms of \\(A_{\\mathrm{cris}}\\) agreeing on \\(A_{\\inf}\\) coincide."
        ]
      },
      {
        "title": "The period, Frobenius and monodromy",
        "statement": [
          "For each \\(e\\in\\mathcal O_C^\\flat\\) with \\(e^\\sharp=1\\), the partial sums of the logarithm series in \\([e]-1\\) converge to a unique element \\(\\log[e]\\in A_{\\mathrm{cris}}\\). There exist elements \\(\\epsilon,p^\\flat\\in\\mathcal O_C^\\flat\\) with \\(\\epsilon^\\sharp\\) a primitive \\(p\\)th root of unity and \\((p^\\flat)^\\sharp=p\\). For each \\(g\\in G\\) the relation \\(g(p^\\flat)=\\kappa(g)p^\\flat\\) determines \\(\\kappa(g)\\) uniquely. For these choices the period \\(t\\) satisfies",
          "=\\(t=\\log[\\epsilon^p],\\qquad\\varphi(t)=pt,\\qquad g(t)=\\chi(g)t,\\qquad B_{\\mathrm{cris}}=A_{\\mathrm{cris}}[1/t].\\)",
          "In particular \\(p\\) is invertible in \\(B_{\\mathrm{cris}}\\). The following formulas extend the action of \\(G\\) and Frobenius to \\(B_{\\mathrm{st}}\\) and define its monodromy operator.",
          "=\\(g(u)=u+\\log[\\kappa(g)],\\qquad\\varphi(u)=pu,\\qquad N=-\\frac{d}{du}.\\)",
          "The action commutes with both operators, \\(\\varphi\\) is injective, and \\(N\\varphi=p\\varphi N\\). The following sequence is exact.",
          "=\\(0\\longrightarrow B_{\\mathrm{cris}}\\longrightarrow B_{\\mathrm{st}}\\xrightarrow{N}B_{\\mathrm{st}}\\longrightarrow0.\\)"
        ]
      },
      {
        "title": "Comparison with the de Rham ring",
        "statement": [
          "The ring \\(B_{\\mathrm{dR}}^+\\) is a complete discrete valuation ring with fraction field \\(B_{\\mathrm{dR}}\\). Its residue map onto \\(C\\) extends \\(\\theta\\), and its maximal ideal is generated by the image of \\(t\\). Write \\(\\mathrm{Fil}^i B_{\\mathrm{dR}}=t^iB_{\\mathrm{dR}}^+\\) for \\(i\\in\\mathbb Z\\). The inclusion \\(E\\hookrightarrow C\\) has a unique \\(\\mathbb Z_p\\)-algebra lift \\(s:E\\to B_{\\mathrm{dR}}^+\\). The induced action of \\(G\\) on \\(B_{\\mathrm{dR}}\\) makes \\(s\\) equivariant.",
          "There are compatible injections \\(A_{\\mathrm{cris}}\\hookrightarrow B_{\\mathrm{dR}}^+\\) and \\(B_{\\mathrm{cris}}\\hookrightarrow B_{\\mathrm{st}}\\xrightarrow{j}B_{\\mathrm{dR}}\\). The map \\(j\\) is equivariant and is the unique ring map satisfying the following three requirements. It agrees with the natural map on \\(A_{\\inf}\\). For every \\(z\\in A_{\\mathrm{cris}}\\) and every \\(m\\ge0\\), the image \\(j(z)\\) is congruent to the image of some element of \\(A_{\\mathrm{cris}}^0\\) modulo \\(\\mathrm{Fil}^m B_{\\mathrm{dR}}\\). For \\(p(1+x)=[p^\\flat]\\) it satisfies",
          "=\\(j(u)\\equiv\\sum_{a=1}^m(-1)^{a-1}x^a/a\\pmod{\\mathrm{Fil}^{m+1}B_{\\mathrm{dR}}}\\qquad(m\\ge0).\\)"
        ]
      },
      {
        "title": "Crystalline Frobenius and the fundamental exact sequence",
        "statement": [
          "Put \\(J=(p,\\ker\\theta)\\). The map from \\(A_{\\inf}\\) to its \\(J\\)-adic completion with coefficients \\(\\mathbb Z_p\\) is bijective. Write \\(A_{\\max}\\) for the \\(p\\)-adic completion of the subalgebra of \\(A_{\\inf}[1/p]\\) generated over \\(A_{\\inf}\\) by \\(x/p\\) for \\(x\\in J\\). There is an injection \\(c:A_{\\mathrm{cris}}\\to A_{\\max}\\) and a ring map \\(\\psi:A_{\\max}\\to A_{\\mathrm{cris}}\\) with",
          "=\\(\\psi c=\\varphi,\\qquad c\\psi=\\varphi_{\\max},\\)",
          "where \\(\\varphi_{\\max}\\) is the induced Frobenius. Identifying constants via \\(s\\) and \\(j\\), the following sequence is exact.",
          "=\\(0\\longrightarrow\\mathbb Q_p\\longrightarrow B_{\\mathrm{cris}}^{\\varphi=1}\\xrightarrow{\\,j\\bmod\\mathrm{Fil}^0\\,}B_{\\mathrm{dR}}/\\mathrm{Fil}^0 B_{\\mathrm{dR}}\\longrightarrow0.\\)"
        ]
      },
      {
        "title": "Algebraic constants and fixed rings",
        "statement": [
          "Elements \\(g\\in G\\) of degree \\((1,0)\\) exist. For every such \\(g\\), if \\(j(x)=s(a)\\) for \\(x\\in B_{\\mathrm{st}}\\) and \\(a\\in E\\), then \\(j(\\varphi x)=s(g a)\\). For any intermediate field \\(K\\), even of infinite degree, a finite family in \\(K\\) linearly independent over \\(K_0\\) remains linearly independent over \\(j(B_{\\mathrm{st}})\\) after applying \\(s\\).",
          "For \\(K/\\mathbb Q_p\\) finite the fixed rings satisfy",
          "=\\(B_{\\mathrm{dR}}^{G_K}=s(K),\\qquad j(B_{\\mathrm{st}}^{G_K})=s(K_0)\\subseteq j(B_{\\mathrm{cris}}).\\)",
          "For such \\(K\\), if \\(x,y\\in B_{\\mathrm{st}}\\), \\(y\\ne0\\) and \\(g(x)y=xg(y)\\) for every \\(g\\in G_K\\), then \\(x=cy\\) for some \\(c\\in B_{\\mathrm{st}}^{G_K}\\). Every nonzero \\(x\\in B_{\\mathrm{st}}\\) with \\(g(x)\\in\\mathbb Q_p x\\) for all \\(g\\in G_K\\) is a unit."
        ]
      },
      {
        "title": "Dimensions and comparison of invariant spaces",
        "statement": [
          "The comparison maps on \\(V_B\\) are injective, and all three \\(D_B\\) are finite-dimensional over \\(E\\). For \\(M\\subseteq D_{\\mathrm{st}}\\) write \\(KM\\) for the \\(E\\)-span of \\((1\\otimes s(a))j(x)\\) with \\(a\\in K\\), \\(x\\in M\\), applying \\(j\\) on the period factor. Then",
          "=\\(\\begin{aligned}D_{\\mathrm{cris}}&=\\ker(N|_{D_{\\mathrm{st}}}),&\\dim_E D_{\\mathrm{st}}&\\le nf,\\\\ KD_{\\mathrm{st}}&\\subseteq D_{\\mathrm{dR}},&\\dim_E D_{\\mathrm{dR}}&\\le nd.\\end{aligned}\\)",
          "Call an \\(E\\)-subspace \\(M\\subseteq D_{\\mathrm{st}}\\) a subobject if it is stable under \\(\\varphi,N\\) and multiplication by \\(1\\otimes c\\) for all \\(c\\in B_{\\mathrm{st}}\\) with \\(j(c)\\in s(K)\\). Every such subobject satisfies",
          "=\\(f\\dim_E KM=d\\dim_E M.\\)",
          "The whole \\(D_{\\mathrm{st}}\\) is a subobject, with bijective Frobenius and nilpotent monodromy. On \\(V_{B_{\\mathrm{st}}}\\) Frobenius is injective and \\(N\\varphi=p\\varphi N\\)."
        ]
      },
      {
        "title": "Admissibility, coefficient fields and potential semistability",
        "statement": [
          "For each of the three rings \\(B\\), the corresponding dimension condition on \\(\\rho\\) is equivalent both to the invariants spanning \\(V_B\\) over \\(E\\otimes_{\\mathbb Z_p}B\\) and to the existence of an invertible matrix over this algebra whose columns are invariant. If the matrices of \\(\\rho\\) on \\(G_K\\) are obtained from matrices over a field \\(E'\\) by a \\(\\mathbb Z_p\\)-algebra embedding \\(E'\\hookrightarrow E\\), each of the three dimension tests gives the same answer over \\(E'\\) as over \\(E\\).",
          "Crystallinity is equivalent to semistability with \\(N=0\\) on \\(D_{\\mathrm{st}}\\). Semistability is equivalent to being de Rham with \\(KD_{\\mathrm{st}}=D_{\\mathrm{dR}}\\). The de Rham condition is equivalent to the existence of a splitting field \\(L/K\\), and also to the spanning equality",
          "=\\(\\operatorname{span}_{E\\otimes_{\\mathbb Z_p}B_{\\mathrm{st}}}\\left(\\sum_{K\\subseteq L\\subseteq E,\\ [L:K]<\\infty}D_{\\mathrm{st},L}\\right)=V_{B_{\\mathrm{st}}}.\\)"
        ]
      },
      {
        "title": "Weil–Deligne data and descent",
        "statement": [
          "For a splitting field \\(L\\) and \\(\\tau\\in G\\) let \\(D_{\\mathrm{st},L,\\tau}\\) be the part of \\(D_{\\mathrm{st},L}\\) where second-factor constants from \\(L_0\\) act through \\(\\tau\\). Call a function \\(r:G\\to M_n(E)\\) and a matrix \\(T\\in M_n(E)\\) attached to \\(\\rho\\) if, for some such \\(L,\\tau\\), an \\(E\\)-linear isomorphism \\(b:E^n\\to D_{\\mathrm{st},L,\\tau}\\) satisfies",
          "=\\(Nb=bT,\\qquad\\varphi^j(g\\cdot b)=\\varphi^i(b)r(g)\\quad(g\\in G_K\\text{ of degree }(i,j)).\\)",
          "An attached pair exists exactly when \\(\\rho\\) is de Rham. For a given pair, attachment is equivalent to the same equations for an invertible matrix over \\(E\\otimes_{\\mathbb Z_p} B_{\\mathrm{st}}\\) fixed under the diagonal action of some open subgroup of \\(G_K\\). Each attached pair admits the indicated isomorphism \\(b\\) for every splitting field and every \\(\\tau\\in G\\).",
          "Any two attached pairs are simultaneously conjugate by one element of \\(\\mathrm{GL}_n(E)\\) on \\(T\\) and all \\(r(g)\\) for \\(g\\in G_K\\) having a degree. The matrix \\(T\\) is nilpotent and \\(r\\) is trivial on inertia near the identity. If \\(g,h\\in G_K\\) have degrees and \\(g\\) has degree \\((i,j)\\), then",
          "=\\(r(gh)=r(g)r(h),\\qquad p^i T r(g)=p^j r(g)T.\\)",
          "For any attached pair, \\(\\rho\\) is semistable exactly when \\(r|_{I\\cap G_K}=1\\), and crystalline exactly when this holds and \\(T=0\\)."
        ]
      },
      {
        "title": "The de Rham filtration and Hodge–Tate weights",
        "statement": [
          "Suppose \\(\\rho\\) is de Rham. Give \\(V_{B_{\\mathrm{dR}}}\\) the tensor filtration from \\(B_{\\mathrm{dR}}\\) and its subspaces the induced filtration. For each \\(\\tau\\in G\\) the part \\(D_{\\mathrm{dR},\\tau}\\) where second-factor constants from \\(K\\) act through \\(\\tau\\) has dimension \\(n\\). It has a unique multiset of \\(n\\) Hodge–Tate weights. The multiplicity of \\(i\\) equals \\(\\dim_E\\operatorname{gr}^i D_{\\mathrm{dR},\\tau}\\) and also the dimension over \\(E\\) of the \\(\\tau\\)-component of the \\(G_K\\)-invariants in \\((E\\otimes_{\\mathbb Q_p}C)^n\\) with diagonal action twisted by \\(\\chi^i\\).",
          "For every \\(i\\in\\mathbb Z\\) the filtered invariants generate the full tensor filtration,",
          "=\\(\\mathrm{Fil}^i V_{B_{\\mathrm{dR}}}=\\operatorname{span}_E\\{(1\\otimes c)x\\mid a\\in\\mathbb Z,\\ c\\in\\mathrm{Fil}^{i-a} B_{\\mathrm{dR}},\\ x\\in\\mathrm{Fil}^aD_{\\mathrm{dR}}\\}.\\)"
        ]
      },
      {
        "title": "Weak admissibility and full faithfulness",
        "statement": [
          "Suppose \\(\\rho\\) is semistable. For a filtered subspace \\(U\\subseteq D_{\\mathrm{dR}}\\) put \\(h(U)=\\sum_i i\\dim_E\\operatorname{gr}^i U\\). For every subobject \\(M\\subseteq D_{\\mathrm{st}}\\) the following inequality holds, with equality for the whole space.",
          "=\\(|\\det(\\varphi|_M)|_p^{\\,d}\\le p^{-f h(KM)}.\\)",
          "Let \\(\\rho':G_K\\to\\mathrm{GL}_{n'}(E)\\) be any other continuous semistable representation. Take \\(E\\)-linear maps \\(u:D_{\\mathrm{st}}\\to D'_{\\mathrm{st}}\\) and \\(v:D_{\\mathrm{dR}}\\to D'_{\\mathrm{dR}}\\) with \\(u\\) commuting with \\(\\varphi,N\\) and \\(v\\) preserving the filtration. Suppose moreover that",
          "=\\(v\\big((1\\otimes s(a))j(x)\\big)=(1\\otimes s(a))j(u(x))\\qquad(a\\in K,\\ x\\in D_{\\mathrm{st}}).\\)",
          "There is a unique \\(G_K\\)-equivariant \\(E\\)-linear map from \\(\\rho\\) to \\(\\rho'\\) inducing \\(u\\) on semistable periods."
        ]
      }
    ],
    "idea": [
      "The [divided power envelope](#X053988N00007) gives the integral crystalline construction. After completion and inversion of \\(t\\), adjoining \\(u\\) makes monodromy the negative derivative. Its kernel consists of constants, so the [operator formulas](#X055281N00025) identify the crystalline invariants inside the semistable ones. The [embedding into the de Rham ring](#X053991N00030) then allows both sets of periods to be compared with the filtration.",
      "The [monodromy theorem](#X103773N00011) supplies a finite extension over which a de Rham representation becomes semistable. A basis of invariant periods over that extension gives the [Weil–Deligne comparison](#X055283N00022). For [weak admissibility](#X054640N00029) the proof compares minors of period matrices with those of bases adapted to the filtration.",
      "For [full faithfulness](#X055282N00008), take a matrix \\(V\\) of invariant columns and apply the map on periods to its columns to obtain \\(Y\\). The entries of \\(YV^{-1}\\) are fixed by Frobenius, killed by monodromy and lie in filtration degree at least zero. The fundamental exact sequence reduces those entries to the coefficient field. These arguments give the [comparison of functors](#X104154N00005)."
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
    "title": "Arthur parameters in the spherical spectrum of split reductive groups",
    "lead": "At each finite place of a number field, spherical Hecke parameters for the split and Chevalley matrix models have Arthur form on simple coroots. Every parameter of coordinatewise modulus one occurs in this approximate spectrum.",
    "setup": [
      "Let \\(A=(A_{ij})_{i,j\\in I}\\) be a Cartan matrix of finite type, with \\(I\\) finite. A split datum consists of a finite coordinate set \\(J\\) and simple roots and coroots \\(\\alpha_i,\\alpha_i^\\vee\\in\\mathbb Z^J\\) with",
      "=\\(\\alpha_i\\cdot\\alpha_j^\\vee=A_{ij}\\qquad(i,j\\in I).\\)",
      "For the Chevalley datum take \\(J=I\\), the rows of \\(A\\) as simple roots and the standard coordinate vectors as simple coroots.",
      "An integral matrix model of size \\(n\\) has weights \\(\\lambda_1,\\ldots,\\lambda_n\\) generating the lattice \\(\\mathbb Z^J\\). It has raising and lowering matrices \\(X_i,Y_i\\in M_n(\\mathbb Z)\\) for each \\(i\\in I\\). A nonzero entry in position \\((a,b)\\) requires \\(\\lambda_a-\\lambda_b=\\alpha_i\\) for \\(X_i\\) and \\(\\lambda_a-\\lambda_b=-\\alpha_i\\) for \\(Y_i\\). The commutators and adjoints must satisfy",
      "=\\([X_i,Y_j]=\\delta_{ij}\\operatorname{diag}_a(\\lambda_a\\cdot\\alpha_i^\\vee),\\qquad X_i^{\\mathsf T}B=BY_i\\)",
      "for a common positive definite integral form \\(B\\). For \\(D=X_i\\) or \\(Y_i\\) all divided powers \\(D^r/r!\\) must be integral. Thus for any commutative ring \\(R\\) and \\(c\\in R\\) we can form",
      "=\\(\\exp(cD)=\\sum_{0\\le r<n}c^r\\frac{D^r}{r!}\\)",
      "by first taking divided powers over \\(\\mathbb Z\\) and then mapping the entries into \\(R\\).",
      "In a Chevalley model we use the Chevalley datum and let \\(G(R)\\subseteq\\mathrm{GL}_n(R)\\) be the subgroup generated by the matrices \\(\\exp(cX_i),\\exp(cY_i)\\). In a split model we use the given split datum and include as additional generators the diagonal matrices \\(\\operatorname{diag}_a(t^{\\lambda_a})\\) for \\(t\\in(R^\\times)^J\\), where \\(t^\\mu=\\prod_{j\\in J}t_j^{\\mu_j}\\) for \\(\\mu\\in\\mathbb Z^J\\).",
      "For either model, let \\(E\\) be a number field, \\(v\\) a finite place, \\(E_v\\) the completion and \\(\\mathcal O_v\\) its valuation ring. Write \\(\\mathbb A_E\\) for the adèle ring of \\(E\\) and put",
      "=\\(\\Gamma=G(E_v),\\qquad K_v=\\operatorname{im}\\bigl(G(\\mathcal O_v)\\to\\Gamma\\bigr),\\qquad X=G(\\mathbb A_E)/G(E).\\)",
      "We embed \\(G(E)\\) diagonally. The local group \\(\\Gamma\\) acts on \\(X\\) by left translation through its embedding at \\(v\\), with identity components elsewhere.",
      "Write \\(q\\) for the residue cardinality at \\(v\\). Call \\(u\\in\\Gamma\\) upper unipotent if for every nonzero entry \\((u-1)_{ab}\\) the difference \\(\\lambda_a-\\lambda_b\\) is a nonempty sum of simple roots. For \\(g\\in(\\mathbb C^\\times)^J\\), a plane wave of parameter \\(g\\) is a function \\(F\\colon\\Gamma\\to\\mathbb C\\) satisfying the following formula. For every upper unipotent \\(u\\), cocharacter \\(\\mu\\in\\mathbb Z^J\\), uniformizer \\(\\varpi\\) of \\(E_v\\) and \\(k\\in K_v\\), one requires",
      "=\\(F\\bigl(u\\operatorname{diag}_a(\\varpi^{\\lambda_a\\cdot\\mu})k\\bigr)=\\begin{cases}\\displaystyle\\prod_{i\\in I}(g_i/q)^{\\mu_i}&\\text{Chevalley},\\\\[4pt]g^\\mu q^{-\\sum_{i\\in I}\\rho_i(\\alpha_i\\cdot\\mu)}&\\text{split}.\\end{cases}\\)",
      "In the split case there must be a single real row \\(\\rho\\) satisfying \\(\\rho A=(1,\\ldots,1)\\) for which the formula holds throughout.",
      "For \\(x\\in\\Gamma\\), take one representative \\(y\\) of each coset \\(yK_v\\) in \\(K_vxK_v\\). The Hecke operator on \\(K_v\\)-invariant functions on \\(X\\) and its proposed eigenvalue are",
      "=\\(T_x\\phi(\\omega)=\\sum_y\\phi(y^{-1}\\omega),\\qquad\\lambda_F(x)=\\sum_yF(y).\\)",
      "A parameter \\(g\\) belongs to the spherical spectrum at \\(v\\) if there exist a plane wave \\(F\\) of parameter \\(g\\) and a \\(G(\\mathbb A_E)\\)-invariant Borel measure \\(m\\) on \\(X\\) satisfying the following approximation condition. Require \\(m\\) to be a probability measure for a Chevalley model and \\(\\sigma\\)-finite for a split model. For every finite \\(S\\subseteq\\Gamma\\) and every \\(\\varepsilon>0\\) there must be a measurable function \\(\\phi\\colon X\\to\\mathbb C\\), invariant under \\(K_v\\) at every point, such that",
      "=\\(\\lVert\\phi\\rVert_{L^2(m)}=1,\\qquad \\lVert T_x\\phi-\\lambda_F(x)\\phi\\rVert_{L^2(m)}<\\varepsilon\\quad(x\\in S).\\)",
      "To describe the parameters, we use Lie algebra data for the transposed Cartan matrix \\(A^{\\mathsf T}\\). These consist of a finite-dimensional complex Lie algebra \\(\\mathfrak g\\) generated by elements \\(e_i,f_i\\) and a Cartan subalgebra \\(\\mathfrak h\\) with commuting basis \\(h_i=[e_i,f_i]\\). Our convention for the transpose is",
      "=\\([e_i,f_j]=0\\quad(i\\ne j),\\qquad [h_j,e_i]=A_{ji}e_i,\\qquad [h_j,f_i]=-A_{ji}f_i.\\)"
    ],
    "parts": [
      {
        "title": "Arthur form on the simple coroots",
        "statement": [
          "For any model of either kind and any \\(E,v\\), let \\(g\\) belong to the spherical spectrum. Set \\(z_i=g^{\\alpha_i^\\vee}\\), so that \\(z_i=g_i\\) in the Chevalley case. For every choice of Lie algebra data for \\(A^{\\mathsf T}\\) there are a complex Lie automorphism \\(s\\) of \\(\\mathfrak g\\), numbers \\(u_i\\in\\mathbb C\\) of modulus one, integers \\(d_i\\) and elements \\(h\\in\\mathfrak h\\), \\(e,f\\in\\mathfrak g\\) satisfying",
          "=\\(\\begin{aligned}z_i&=u_iq^{d_i/2},&[h,e_i]&=d_ie_i,\\\\s(e_i)&=u_ie_i,&s(f_i)&=u_i^{-1}f_i,\\\\{}[h,e]&=2e,&[h,f]&=-2f,\\\\{}[e,f]&=h,&(s(e),s(f))&=(e,f).\\end{aligned}\\)",
          "Thus all the exponents arise from a single \\(h\\), and the automorphism giving the phases fixes the entire \\(\\mathfrak{sl}_2\\)-triple. The relations allow \\(h=e=f=0\\)."
        ]
      },
      {
        "title": "Unit modulus in central directions",
        "statement": [
          "For every split model and every \\(E,v\\), each parameter \\(g\\) in the spherical spectrum satisfies",
          "=\\(\\lvert g^\\mu\\rvert=1\\qquad\\text{for all }\\mu\\in\\mathbb Z^J\\text{ with }\\alpha_i\\cdot\\mu=0\\text{ for all }i\\in I.\\)"
        ]
      },
      {
        "title": "Inclusion of the unitary locus",
        "statement": [
          "For every Chevalley or split model, every number field \\(E\\) and every finite place \\(v\\), a parameter \\(g\\in(\\mathbb C^\\times)^J\\) belongs to the spherical spectrum whenever \\(\\lvert g_j\\rvert=1\\) for every \\(j\\in J\\). This gives a sufficient condition for membership. The Arthur form is a necessary condition on the full spectrum."
        ]
      },
      {
        "title": "Existence of models and dual Lie algebras",
        "statement": [
          "Every finite-type Cartan matrix \\(A\\) admits a Chevalley model of some finite size and Lie algebra data for \\(A^{\\mathsf T}\\). For every split datum with pairing matrix \\(A\\) there exists a split model of some finite size."
        ]
      },
      {
        "title": "The general linear groups",
        "statement": [
          "For each integer \\(r\\geq0\\) there is a split model of size \\(r+1\\) with \\(r\\) simple roots. Write \\(\\epsilon_a\\) for the standard coordinate vectors of \\(\\mathbb Z^{r+1}\\) and \\(E_{ab}\\) for the matrix units. The model has weights \\(\\lambda_a=\\epsilon_a\\) and",
          "=\\(\\alpha_i=\\alpha_i^\\vee=\\epsilon_i-\\epsilon_{i+1},\\qquad X_i=E_{i,i+1},\\qquad Y_i=E_{i+1,i}\\quad(1\\leq i\\leq r).\\)",
          "For every field \\(k\\) this model gives \\(G(k)=\\mathrm{GL}_{r+1}(k)\\)."
        ]
      },
      {
        "title": "Invariant measures on split quotients",
        "statement": [
          "For every split model and every number field \\(E\\), the adelic quotient \\(X\\) admits a nonzero \\(\\sigma\\)-finite \\(G(\\mathbb A_E)\\)-invariant Borel measure."
        ]
      }
    ],
    "idea": [
      "The [reduction to higher rank](#X041984N00001) embeds the Cartan matrix in one with a nonzero off-diagonal entry in each row and then uses induction from a Levi subgroup. For these larger Chevalley models [base change](#X046509N00005) transports spectral parameters to powers indexed by residue degrees in suitable extensions. The [trace bound](#X059305N00002) then forces the common Lie algebra relations for the phases and exponents.",
      "For a split model, passage to a Chevalley cover sends \\(g\\) to \\((g^{\\alpha_i^\\vee})_i\\). In a central direction the double coset consists of a single coset, so its operator is unitary. Applying the approximation inequality to that operator gives \\(\\bigl\\lvert\\lvert g^\\mu\\rvert-1\\bigr\\rvert\\leq\\varepsilon\\) for every \\(\\varepsilon>0\\).",
      "The standard Chevalley construction for the transposed matrix supplies the dual Lie algebra data. For the unitary locus, induction from the empty root system gives the Chevalley assertion. In the split case, with a nonzero invariant measure, the [spectral inclusion argument](#X047643N00001) compares cell counts with the absolute values of the plane wave to produce simultaneous approximate eigenvectors."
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
    "title": "Temperedness for generic Iwahori-spherical representations of split groups",
    "lead": "Let \\(G\\) be a split or Chevalley matrix model and \\(v\\) a finite place of a number field \\(E\\). Generic irreducible unitary representations of \\(G(E_v)\\) weakly contained in the adelic quotient action are tempered if they have an Iwahori fixed vector.",
    "setup": [
      "Let \\(A=(A_{ij})_{i,j\\in I}\\) be a Cartan matrix of finite type, with \\(I\\) finite. A split datum consists of a finite coordinate set \\(J\\) and simple roots and coroots \\(\\alpha_i,\\alpha_i^\\vee\\in\\mathbb Z^J\\) with",
      "=\\(\\alpha_i\\cdot\\alpha_j^\\vee=A_{ij}\\qquad(i,j\\in I).\\)",
      "For the Chevalley datum take \\(J=I\\), the rows of \\(A\\) as simple roots and the standard coordinate vectors as simple coroots.",
      "An integral matrix model of size \\(n\\) has weights \\(\\lambda_1,\\ldots,\\lambda_n\\) generating the lattice \\(\\mathbb Z^J\\). It has raising and lowering matrices \\(X_i,Y_i\\in M_n(\\mathbb Z)\\) for each \\(i\\in I\\). A nonzero entry in position \\((a,b)\\) requires \\(\\lambda_a-\\lambda_b=\\alpha_i\\) for \\(X_i\\) and \\(\\lambda_a-\\lambda_b=-\\alpha_i\\) for \\(Y_i\\). The commutators and adjoints must satisfy",
      "=\\([X_i,Y_j]=\\delta_{ij}\\operatorname{diag}_a(\\lambda_a\\cdot\\alpha_i^\\vee),\\qquad X_i^{\\mathsf T}B=BY_i\\)",
      "for a common positive definite integral form \\(B\\). For \\(D=X_i\\) or \\(Y_i\\) all divided powers \\(D^r/r!\\) must be integral. Thus for any commutative ring \\(R\\) and \\(c\\in R\\) we can form",
      "=\\(\\exp(cD)=\\sum_{0\\le r<n}c^r\\frac{D^r}{r!}\\)",
      "by first taking divided powers over \\(\\mathbb Z\\) and then mapping the entries into \\(R\\).",
      "In a Chevalley model we use the Chevalley datum and let \\(G(R)\\subseteq\\mathrm{GL}_n(R)\\) be the subgroup generated by the matrices \\(\\exp(cX_i),\\exp(cY_i)\\). In a split model we use the given split datum and include as additional generators the diagonal matrices \\(\\operatorname{diag}_a(t^{\\lambda_a})\\) for \\(t\\in(R^\\times)^J\\), where \\(t^\\mu=\\prod_{j\\in J}t_j^{\\mu_j}\\) for \\(\\mu\\in\\mathbb Z^J\\).",
      "For either model, let \\(E\\) be a number field, \\(v\\) a finite place, \\(E_v\\) the completion and \\(\\mathcal O_v\\) its valuation ring. Write \\(\\mathbb A_E\\) for the adèle ring of \\(E\\) and put",
      "=\\(\\Gamma=G(E_v),\\qquad K_v=\\operatorname{im}\\bigl(G(\\mathcal O_v)\\to\\Gamma\\bigr),\\qquad X=G(\\mathbb A_E)/G(E).\\)",
      "We embed \\(G(E)\\) diagonally. The local group \\(\\Gamma\\) acts on \\(X\\) by left translation through its embedding at \\(v\\), with identity components elsewhere.",
      "Let \\(\\pi\\colon\\Gamma\\to U(\\mathcal H)\\) be a homomorphism into the unitary group of a complex Hilbert space. Call \\(\\pi\\) irreducible if its only closed invariant complex subspaces are \\(0\\) and \\(\\mathcal H\\). A vector is smooth if its stabilizer is open in \\(\\Gamma\\).",
      "We specify the Iwahori subgroup \\(I_v\\subseteq K_v\\) using the weights. A matrix \\(k\\in K_v\\) belongs to \\(I_v\\) if for every \\(a,b\\) one has",
      "=\\(\\lvert k_{ab}\\rvert_v<1\\quad\\text{or}\\quad\\lambda_a-\\lambda_b\\in\\sum_{i\\in I}\\mathbb N\\alpha_i.\\)",
      "Here the first condition means the entry lies in the maximal ideal of \\(\\mathcal O_v\\). The sum of simple roots in the second condition may be empty. An Iwahori fixed vector is a vector fixed by every \\(k\\in I_v\\).",
      "For the genericity condition we use upper unipotent elements \\(u\\in\\Gamma\\). This means that for each nonzero entry \\((u-1)_{ab}\\) the difference \\(\\lambda_a-\\lambda_b\\) is a nonempty sum of simple roots. A tuple \\(c\\in E_v^I\\) gives the simple root coordinates of \\(u\\) if",
      "=\\(u_{ab}=c_i(X_i)_{ab}\\qquad\\text{whenever }\\lambda_a=\\lambda_b+\\alpha_i.\\)",
      "Call \\(\\pi\\) generic if there are nontrivial additive characters \\(\\psi_i\\colon(E_v,+)\\to\\mathbb C^\\times\\) for all \\(i\\in I\\) and a complex linear functional \\(W\\colon\\mathcal H\\to\\mathbb C\\) nonzero on some smooth vector, such that",
      "=\\(W(\\pi(u)f)=\\left(\\prod_{i\\in I}\\psi_i(c_i)\\right)W(f)\\)",
      "for every smooth vector \\(f\\), every upper unipotent \\(u\\) and every tuple \\(c\\) giving its simple root coordinates. No separate continuity hypothesis is imposed on \\(\\pi\\), \\(W\\) or the characters \\(\\psi_i\\).",
      "For a measure space \\((Y,\\nu)\\) with a measure-preserving action of \\(\\Gamma\\), we say that \\(\\pi\\) is weakly contained in the action on \\(L^2(Y,\\nu)\\) if every diagonal coefficient of \\(\\pi\\) can be approximated on compact sets by finite sums of diagonal coefficients of that action. Precisely, for every \\(f\\in\\mathcal H\\), compact \\(Q\\subseteq\\Gamma\\) and \\(\\varepsilon>0\\) there must be a finite family \\(\\phi_j\\in L^2(Y,\\nu)\\) with",
      "=\\(\\left\\lvert\\langle f,\\pi(g)f\\rangle-\\sum_j\\int_Y\\overline{\\phi_j(y)}\\phi_j(g^{-1}y)\\,d\\nu(y)\\right\\rvert<\\varepsilon\\qquad(g\\in Q).\\)",
      "We apply this condition first to \\(Y=X\\) with an adelically invariant Borel measure \\(m\\). We call \\(\\pi\\) tempered if there exists a Borel Haar measure \\(\\nu\\) on \\(\\Gamma\\) such that the same condition holds for \\(Y=\\Gamma\\) with the action by left multiplication. This is weak containment in the left regular representation."
    ],
    "parts": [
      {
        "title": "Chevalley models with invariant probability measure",
        "statement": [
          "Let \\(G\\) be any Chevalley model and \\(m\\) any \\(G(\\mathbb A_E)\\)-invariant Borel probability measure on \\(X\\). Suppose \\(\\pi\\) is irreducible and generic, is weakly contained in the local action on \\(L^2(X,m)\\) and has a nonzero Iwahori fixed vector. Then \\(\\pi\\) is tempered."
        ]
      },
      {
        "title": "Split models with a \\(\\sigma\\)-finite invariant measure",
        "statement": [
          "Let \\(G\\) be any split model and \\(m\\) any \\(\\sigma\\)-finite \\(G(\\mathbb A_E)\\)-invariant Borel measure on \\(X\\). Suppose \\(\\pi\\) is an irreducible generic unitary representation of \\(G(E_v)\\) with a nonzero Iwahori fixed vector. If \\(\\pi\\) is weakly contained in the local action on \\(L^2(X,m)\\), then \\(\\pi\\) is tempered. The total mass of \\(X\\) need not be finite."
        ]
      }
    ],
    "idea": [
      "The [ramified Hecke bound](#X060139N00017) applies to Chevalley models in which every row of \\(A\\) has a nonzero off-diagonal entry. By embedding \\(A\\) into a larger Cartan matrix of this kind and passing through a Levi subgroup, the [decay argument](#X049027N00008) reaches every Chevalley model.",
      "Write \\(R\\) for the local action on \\(L^2\\) of the Chevalley adelic quotient and \\(q\\) for the residue cardinality. Consider Iwahori fixed vectors \\(\\xi\\) on which the Hecke sum for each finite simple reflection acts by \\(-1\\). For such vectors, with \\(\\ell\\) the length of the affine Weyl group element indexing the Iwahori double coset of \\(g\\), the estimate is",
      "=\\(\\lvert\\langle\\xi,R(g)\\xi\\rangle\\rvert\\le C(1+\\ell)^N q^{-\\ell/2}\\lVert\\xi\\rVert^2.\\)",
      "The [criterion for temperedness](#X045991N00019) uses the identity cover for a Chevalley model. For a split model the [cover argument](#X045991N00018) first transfers the estimate to the action of a Chevalley cover on \\(L^2(X,m)\\) for the given \\(\\sigma\\)-finite measure.",
      "By irreducibility, genericity and the Iwahori hypothesis, one can choose an automorphism of the cover so that the resulting action has a nonzero smooth vector with the required Hecke signs. Weak containment passes the decay estimate to a nonzero vector in the span of its translates. This vector is fixed by a compact open subgroup. The growth estimate for cosets then gives weak containment of its diagonal coefficient in the regular representation, and irreducibility extends the approximation to every vector."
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
