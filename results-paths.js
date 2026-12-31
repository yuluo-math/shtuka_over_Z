'use strict';
// Columns set the reading order. Each row is [key, earlier inputs, short title].
// Only explicit inputs yield edges. A step may condense several local steps,
// whose full list and citations remain available in the node reader.
// Final G-to-G edges come from the checked proof terms, never from proximity.
const resultPaths=[
  ['Cusp forms, spectral bounds and zeros',[
    [
      ['G003.classical','','Classical cusp forms'],
      ['G003.cusp','','Adelic cusp forms'],
      ['G004.sums','','Cuspidal sums'],
      ['G011.forms','','Parameters of a lift'],
      ['G011.unitary','','Unitary parameters'],
      ['G011.joint','','Joint unitary image']
    ],[
      ['G003.pieces','G003.classical G003.cusp','Cuspidal decomposition'],
      ['G003.finite','G003.cusp','Local Hecke bounds'],
      ['X128636N00002','G003.cusp G004.sums','Comparison over a field model'],
      ['G004.twist','G004.sums','Translation by a real twist'],
      ['G011.orders','G011.unitary','Norm characters and poles'],
      ['G011.summation','G011.joint','Mean of the prime sum']
    ],[
      ['G003.casimir','G003.pieces','The Casimir formula'],
      ['G004.order','G004.twist','Cancellation of poles'],
      ['X129004N00007','G004.twist','Zeros of isobaric sums'],
      ['G011.twists','G011.forms','Real exponents of a lift'],
      ['G011.characters','G011.joint G011.summation','Character averages']
    ],[
      ['G003','G003.casimir G003.finite X128636N00002'],
      ['G004','X128636N00002 G004.order X129004N00007'],
      ['G011','G011.twists X129004N00007 G011.orders G011.characters']
    ],[['G020'],['G023']]
  ]],
  ['Frobenius, reciprocity and the cohomology of varieties',[
    [
      ['G013.arithmetic','','Integral Frobenius data'],
      ['G013.galois','','Semisimple representations'],
      ['G013.isobaric','','Isobaric matching'],
      ['G006.trace','','Frobenius traces'],
      ['G006.geometric','','Geometric representations'],
      ['G010.matching','','Matching at good places'],
      ['G017.weil','','Point counts'],
      ['G017.spans','','Correspondences and projectors'],
      ['G014.pair','','Paired weight spaces'],
      ['G012.pairs','','Matching Frobenius roots']
    ],[
      ['G013.global','G013.arithmetic G013.galois','Displaced pairings'],
      ['G006.weights','G006.trace','Weights from trace bounds'],
      ['G010.factors','G006.geometric','Local Serre factors'],
      ['G010.transport','G006.geometric G010.matching','Isobaric reciprocity'],
      ['G017.factors','G017.weil','Euler factors by degree'],
      ['G017.separate','G017.weil G017.spans','Traces by weight'],
      ['X128696N00002','G017.spans','Projective retraction'],
      ['G012.direct','G012.pairs','Cuspidal matches']
    ],[
      ['G013.periods','G013.global G013.galois','Descent of periods'],
      ['G013.trace','G013.galois G013.isobaric','Arithmeticity and duality'],
      ['G006.partial','G006.weights','The highest weight'],
      ['X129024N00002','G010.factors','Pure representation comparison'],
      ['G010.graded','G010.transport','The graded sum'],
      ['G017.summand','X128696N00002 G017.weil','Factors on a summand'],
      ['G014.log','G014.pair X128696N00002','Restriction of monodromy'],
      ['G014.periods','G014.pair X128696N00002','Splitting the periods'],
      ['X129191N00013','G012.pairs','Monodromy ranks'],
      ['G012.transport','G012.direct','Transport between field models']
    ],[
      ['G006','G013.trace G006.partial X129024N00002'],
      ['G010','X129024N00002 G010.graded X129191N00013'],
      ['G017','G017.factors G017.separate G017.summand'],
      ['G014','G014.log G014.periods'],
      ['G012','X129191N00013 G012.transport']
    ],[['G013','G013.periods'],['G021'],['G022']]
  ]],
  ['Maass forms and representations of finite image',[
    [
      ['G007.classical','','Classical Hecke data'],
      ['G007.adelic','','Adelic Satake pairs'],
      ['G015.weights','','Zero Hodge–Tate weights']
    ],[
      ['G007.newform','G007.classical G007.adelic','Normalized newform'],
      ['G007.almost','G007.adelic','Artin matching at good primes'],
      ['G015.sen','G015.weights','Sen’s inertia criterion']
    ],[
      ['G007.average','G007.almost','Frobenius averaging'],
      ['G015.kernel','G015.sen','An open kernel']
    ],[
      ['G007','G007.newform G007.average'],
      ['G015','G015.kernel']
    ],[['G024']]
  ]],
  ['Places, shtukas and abelian varieties',[
    [
      ['G026.representation','','Galois representation'],
      ['G026.flags','','Flags and local fibres'],
      ['G026.system','','Places with heights'],
      ['G016.weil','','Weil weight one'],
      ['G016.pairs','','Tate constituents']
    ],[
      ['G026.order','G026.representation','The integral order'],
      ['G026.shtuka','G026.flags G026.representation','Seven shtuka conditions'],
      ['G026.count','G026.flags','Counting bounded maps'],
      ['X058507N00001','G026.system','Places with scaling and counting'],
      ['G016.split','G016.pairs','Central eigenspaces']
    ],[
      ['G026.average','G026.order X058507N00001','Average of Frobenius flags'],
      ['G026.periods','G026.count X058507N00001','Existence of periods'],
      ['G026.cover','X058507N00001','A common cover'],
      ['G016.model','X058507N00001 G016.weil','Two-adic Tate realization']
    ],[
      ['G026.compare','G026.shtuka G026.average','Theorem D'],
      ['G026.sign','G026.periods G026.cover','Positivity at two'],
      ['G016.separate','G016.split G016.model','Separation of simple pairs']
    ],[
      ['G026','G026.compare G026.sign'],
      ['G016','G016.separate']
    ]
  ]],
  ['Local parameters, base change and functoriality',[
    [
      ['G001.sums','','Isobaric sums'],
      ['G001.weil','','Weil groups and monodromy'],
      ['G005.parameters','','Langlands parameters'],
      ['G008.datum','','The field subgroup'],
      ['G009.dual','','Dual groups and embeddings']
    ],[
      ['G001.factors','G001.sums G001.weil','Local factors of a sum'],
      ['G005.restrict','G001.sums G005.parameters','Restriction and induction'],
      ['G008.unitary','G001.sums G008.datum','Unitary correspondence'],
      ['G008.untwist','G008.datum','Removal of real twists'],
      ['G009.blocks','G009.dual','Unitary blocks']
    ],[
      ['G001.poles','G001.factors','Pole multiplicities'],
      ['G005.reciprocity','G005.restrict','Frobenius reciprocity'],
      ['G008.traces','G008.unitary G008.untwist','Recovery from traces'],
      ['G008.local','G008.unitary G008.untwist','Local monodromy'],
      ['G009.local','G009.blocks','Local parameters of a lift'],
      ['G009.satake','G009.blocks','Composition on Satake classes']
    ],[
      ['G001','G001.poles'],
      ['G005','G005.reciprocity'],
      ['G008','G008.traces G008.local'],
      ['G009.recognition','G009.local','Multiplicity one']
    ],[['G009','G009.recognition G009.satake']]
  ]],
  ['Spherical and Iwahori spectra of split groups',[
    [
      ['G028.spectrum','','Spherical spectrum'],
      ['G028.dual','','Dual Lie algebra'],
      ['G028.models','','Integral group models'],
      ['G029.quotient','','Weak containment'],
      ['G029.sign','','Signs of Hecke operators'],
      ['G029.generic','','Whittaker functional'],
      ['G029.iwahori','','Iwahori fixed vector']
    ],[
      ['G028.change','G028.spectrum G028.models','Change of residue degree'],
      ['X041281N00002','G028.models','Embedding of Cartan matrices'],
      ['G029.bound','G029.sign','Ramified Hecke bounds'],
      ['G029.vector','G029.quotient G029.iwahori G029.generic G029.sign','A vector of prescribed sign']
    ],[
      ['G028.trace','G028.change G028.dual','Spherical trace bound'],
      ['G029.decay','G029.bound X041281N00002','Decay on Chevalley models'],
      ['G029.transfer','G029.vector G029.quotient','Transfer under weak containment']
    ],[
      ['G028.levi','G028.trace X041281N00002','Descent along a Levi'],
      ['G029.cover','G029.decay','Passage through the cover'],
      ['G029.regular','G029.transfer G029.decay','Regular coefficients']
    ],[
      ['G028','G028.levi'],['G029','G029.cover G029.regular']
    ]
  ]],
  ['Period rings, covers and the theta model',[
    [
      ['G027.theta','','Fontaine’s map'],
      ['G027.vectors','','Invariant periods'],
      ['G002.labels','','Labelled Frobenius elements'],
      ['G002.datum','','The field subgroup'],
      ['G002.satake','','Hecke eigenvalues'],
      ['G025.theta','','Theta models'],
      ['G025.flow','','Lie flow covers'],
      ['G025.elliptic','','The elliptic line']
    ],[
      ['G027.operators','G027.theta','Monodromy and Frobenius'],
      ['G027.extension','G027.vectors','A splitting field'],
      ['G002.identify','G002.labels G002.datum','Identification of the flow group'],
      ['G002.transport','G002.labels G002.datum','Transport of the dual action'],
      ['G025.orders','G025.flow','Frobenius families']
    ],[
      ['G027.embedding','G027.theta G027.operators','Semistable periods'],
      ['G002.twist','G002.transport','The norm twist'],
      ['G025.realize','G025.orders G025.theta G025.flow','Realization of the cover']
    ],[
      ['G027.basis','G027.embedding G027.extension','Comparison of invariant bases'],
      ['G002.recover','G002.twist G002.satake','The Satake multiset'],
      ['G025.compare','G025.realize G025.elliptic','Transfer of the curve pairing']
    ],[
      ['G027','G027.basis'],['G002','G002.identify G002.recover'],['G025','G025.compare']
    ]
  ]],
  ['Curves and differential equations',[
    [
      ['G018.curves','','Arithmetic fundamental groups'],
      ['G018.layers','','Homology of covers'],
      ['G019.model','','Curvature after reduction']
    ],[
      ['G018.puncture','G018.curves','Lifting at a new cusp'],
      ['G018.descent','G018.layers','A global model'],
      ['G019.frobenius','G019.model','Frobenius eigenvalues']
    ],[
      ['G018.fixed','G018.descent G018.puncture','Restriction of the fixed place'],
      ['G019.specialize','G019.frobenius','Specialization of constants']
    ],[
      ['G018','G018.fixed'],
      ['G019.coordinate','G019.specialize G019.model','Coordinate induction']
    ],[['G019','G019.coordinate']]
  ]]
];
