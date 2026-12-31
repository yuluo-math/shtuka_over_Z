'use strict';
// Convert the edition's mathematical alphabet, HTML scripts and short formulas
// to TeX. This module only reads mathematical prose. Lean stays byte-for-byte
// unchanged. Editors may also enter explicit \( ... \) or \[ ... \] formulas.
const MathText=(()=>{
  const opNames=new Set(('GL SL PGL PSL GSp Sp SO SU O U GU GO Aut Gal Galg End Hom Isom Spec Proj Pic Div Mat Gr Mv MvPolynomial '+
    'Ext Tor Tate Frob Fr Weil Rep Ind Res Norm Tr tr id Id rk rank deg ht dim codim length vol dist diam ord val ker coker im Im Re '+
    'det dets gcd lcm max min inf sup arg exp log ln sin cos cot tan arctan arcsin sinh cosh tanh lim liminf limsup colim '+
    'supp Stab Ann Span span Cl Frac Int disc rad abs rec inv res vol card mult diag conj mod lcm lcmFinset Nat finrank '+
    'GLn Lie Ad ad Sym Symm SymmetricPower Jac Pol Divisor SLn Endo pr fst snd eval div divp GLp MvQ PF Dirac Map Loc Sel '+
    'FrobFibre Trace ncard Set prod Ideal Submodule Subgroup Fin IsUnit ExtClass Mod Sigma Lp NatDegree').split(/\s+/));
  const contextNames=new Set('Weil Tate Trace rank Lie Norm length disc span Map Ext Dirac Int degree prod Rep Set Sym Ideal Subgroup Submodule Fin Ind Sel Height End Spec div diag Hodge'.split(' '));
  const plainWords=new Set(('if when for every some and all of the in then or an to by with from over as on no at it that are is be so hold holds '+
    'there exists such where each any for whenever almost everywhere eventually family into only otherwise on given which '+
    'finite positive integer natural real integers primes prime place places all but such that sufficiently large '+
    'has have does iff whose since maps map continuous linear point points rank degree small almost away implies implies '+
    'except along condition independent depending sufficiently constant equals every sufficiently large through common '+
    'positive negative nonzero above below the to zero one system all its for which any there two free action fixes '+
    'this some sum acts bounded on strictly lies divides less than greater isomorphic close up also mod modulo via same').split(/\s+/));
  const texControls=Object.create(null);
  function controls(spec){
    for(const token of spec.split(/\s+/).filter(Boolean)){
      const c=String.fromCodePoint(token.codePointAt(0));
      texControls[c]='\\'+token.slice(c.length);
    }
  }
  controls(`αalpha βbeta γgamma δdelta εvarepsilon ϵepsilon ζzeta ηeta θtheta ϑvartheta ιiota κkappa ϰvarkappa λlambda μmu νnu ξxi πpi ϖvarpi ρrho ϱvarrho σsigma ςvarsigma τtau υupsilon φvarphi ϕphi χchi ψpsi ωomega
    ΓGamma ΔDelta ΘTheta ΛLambda ΞXi ΠPi ΣSigma ΥUpsilon ΦPhi ΨPsi ΩOmega ℓell ℏhbar ℵaleph ℘wp ∂partial ∇nabla ∞infty ∅varnothing
    ↦mapsto →to ←leftarrow ↔leftrightarrow ⇒Rightarrow ⇐Leftarrow ⇔Leftrightarrow ⟺Longleftrightarrow ⟹Longrightarrow ⟸Longleftarrow
    ⟶longrightarrow ⟵longleftarrow ⟷longleftrightarrow ⟼longmapsto ↪hookrightarrow ↩hookleftarrow ↣rightarrowtail ↠twoheadrightarrow ⇢dashrightarrow ↑uparrow ↓downarrow ↕updownarrow ⇑Uparrow ⇓Downarrow ↗nearrow ↘searrow ↖nwarrow ↙swarrow ↝rightsquigarrow
    ≤le ≥ge ≠ne ∣mid ∤nmid ∥parallel ≡equiv ≅cong ≈approx ≍asymp ≃simeq ∼sim ≪ll ≫gg ≺prec ≻succ ≼preceq ≽succeq ≲lesssim ≳gtrsim ≰nleq ≱ngeq ∝propto
    ∈in ∉notin ∋ni ⊆subseteq ⊇supseteq ⊂subset ⊃supset ⊈nsubseteq ⊉nsupseteq ⊊subsetneq ⊋supsetneq ⊑sqsubseteq ⊒sqsupseteq
    ∀forall ∃exists ∄nexists ¬neg ∨vee ∧wedge ⋁bigvee ⋀bigwedge ⊤top ⊥bot ⟂perp ⊢vdash ⊣dashv ⊨models
    ⊓sqcap ⊔sqcup ∩cap ∪cup ∖setminus ∐coprod ⋃bigcup ⋂bigcap ⨆bigsqcup ∏prod ∑sum ∫int ∮oint ∬iint ∭iiint ∯oiint ∰oiiint ⨀bigodot ⨄biguplus ⨂bigotimes ⨁bigoplus
    ±pm ∓mp ·cdot ⋅cdot ×times ÷div ∘circ ∗ast ⋆star ★star ∔dotplus ⊞boxplus ⊠boxtimes ⊕oplus ⊖ominus ⊗otimes ⊙odot ⋊rtimes ⋉ltimes ⋈bowtie
    ⟨langle ⟩rangle ⌊lfloor ⌋rfloor ⌈lceil ⌉rceil ‖Vert †dagger ‡ddagger ♯sharp ♭flat …ldots ⋯cdots ⋮vdots ⋱ddots ∙bullet •bullet
    ◇diamond ⋄diamond ∠angle ∴therefore ∵because ⊛circledast ⊚circledcirc ⊎uplus`);
  Object.assign(texControls,{
    '−':'-','∸':'\\mathbin{\\dot-}','∶':'\\colon','∷':'\\mathrel{::}','≔':'\\mathrel{:=}','≟':'\\mathrel{\\overset{?}{=}}','≢':'\\not\\equiv','∥':'\\Vert',
    '⊄':'\\not\\subset','⊅':'\\not\\supset','⨅':'\\mathop{\\Large\\sqcap}','⟦':'[\\![','⟧':']\\!]','⟪':'\\langle\\!\\langle','⟫':'\\rangle\\!\\rangle',
    '⦃':'\\{\\!\\{','⦄':'\\}\\!\\}','∛':'\\sqrt[3]{}','∜':'\\sqrt[4]{}',
    '½':'\\frac{1}{2}','¼':'\\frac{1}{4}','¾':'\\frac{3}{4}','⅓':'\\frac{1}{3}','⅔':'\\frac{2}{3}',
    'ℕ':'\\mathbb{N}','ℤ':'\\mathbb{Z}','ℚ':'\\mathbb{Q}','ℂ':'\\mathbb{C}','ℝ':'\\mathbb{R}','ℙ':'\\mathbb{P}','ℍ':'\\mathbb{H}',
    'ℬ':'\\mathcal{B}','ℰ':'\\mathcal{E}','ℱ':'\\mathcal{F}','ℋ':'\\mathcal{H}','ℐ':'\\mathcal{I}','ℒ':'\\mathcal{L}','ℳ':'\\mathcal{M}','ℛ':'\\mathcal{R}',
    'ℭ':'\\mathfrak{C}','ℌ':'\\mathfrak{H}','ℑ':'\\mathfrak{I}','ℜ':'\\mathfrak{R}','ℨ':'\\mathfrak{Z}',
    'ο':'o','Α':'A','Β':'B','Ε':'E','Ζ':'Z','Η':'H','Ι':'I','Κ':'K','Μ':'M','Ν':'N','Ο':'O','Ρ':'P','Τ':'T','Χ':'X',
    '{':'\\{','}':'\\}','\\':'\\backslash','%':'\\%','#':'\\#','$':'\\$','&':'\\&','_':'\\_','^':'\\wedge','~':'\\sim',
    '∃!':'\\exists!','≪':'\\ll','≫':'\\gg','⩿':'\\mathrel{\\text{⩿}}','▸':'\\triangleright','←':'\\leftarrow'
  });
  const has=(o,k)=>Object.hasOwn(o,k);
  const superchars='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻᴬᴮᴰᴱᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᴿᵀᵁⱽᵂᵅᵝᵞᵟᵋᶿᵠᵡ⁎';
  const subchars='₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ';
  const primes={'′':1,'″':2,'‴':3,"'":1,'⁗':4};
  const accents={'\u0300':'grave','\u0301':'acute','\u0302':'hat','\u0303':'tilde','\u0304':'bar','\u0305':'overline','\u0306':'breve','\u0307':'dot','\u0308':'ddot','\u030a':'mathring','\u030c':'check','\u20d7':'vec','\u0332':'underline'};
  const grouped={'(':')','{':'}','[':']','⌊':'⌋','⌈':'⌉','⟨':'⟩','⟪':'⟫','⟦':'⟧'};
  const pairing=new Set(Object.values(grouped));
  const numberRE=/^\d+(?:\.\d+)?/;
  const htmlText=s=>s.replace(/&(amp|lt|gt|quot|apos|#39|emsp|ensp|nbsp|thinsp);/g,(_,x)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'",emsp:'\u2003',ensp:'\u2002',nbsp:'\u00a0',thinsp:'\u2009'}[x]));
  function textCommand(s){
    return '\\text{'+s.replace(/([{}$%&#_\\^~])/g,c=>c==='\\'?'\\textbackslash{}':c==='~'?'\\textasciitilde{}':c==='^'?'\\textasciicircum{}':'\\'+c)+'}';
  }
  function glyph(v){
    if(has(texControls,v))return texControls[v];
    if(v==='𝚤')return '\\imath';
    if('↤∌∹≕≘≙≚≛≝≞⦵⩴'.includes(v))return v;
    if(/^[A-Za-z0-9,.:;!?+=*/|<>()\[\]\-]+$/.test(v))return v;
    const cp=v.codePointAt(0);
    if(cp>=0x1d400&&cp<=0x1d7ff){
      const letter=v.normalize('NFKD');
      if(/^[a-zA-Z0-9]$/.test(letter)){
        const style=cp>=0x1d49c&&cp<=0x1d503?'mathcal':cp>=0x1d538&&cp<=0x1d56b?'mathbb':
          cp>=0x1d504&&cp<=0x1d59f?'mathfrak':cp>=0x1d434&&cp<=0x1d467?'mathit':'mathbf';
        return '\\'+style+'{'+letter+'}';
      }
    }
    const split=Array.from(v.normalize('NFD'));
    if(split.length===2&&has(accents,split[1]))return '\\'+accents[split[1]]+'{'+glyph(split[0])+'}';
    return textCommand(v);
  }
  function word(v,kind){
    if(v.length===1)return glyph(v);
    if(/^(?:sin|cos|tan|cot|log|ln|exp|det|lim|limsup|liminf|min|max|inf|sup|dim|ker|gcd|hom|arg|deg|arctan|sinh|cosh|tanh)$/.test(v))return '\\'+v;
    if(opNames.has(v))return '\\operatorname{'+v+'}';
    if(kind==='product')return v;
    if(kind==='phrase'||plainWords.has(v))return textCommand(v);
    if((v.length<=2&&!/[A-Z][a-z]/.test(v)))return v;
    return '\\mathrm{'+v+'}';
  }
  const alphabetRE=/[\p{L}\p{M}]/u;
  const mathRE=/[\u0370-\u03ff\u2100-\u214f\u2190-\u22ff\u27c0-\u27ff\u2900-\u2aff\u{1d400}-\u{1d7ff}]/u;
  const textRE=/^[a-zA-Z]+/;
  const at=(s,k)=>String.fromCodePoint(s.codePointAt(k)??0);
  // Separating tokenization from grouping keeps a field label such as G026
  // intact while allowing a genuinely mathematical product such as 2πr.
  function tokenize(source){
    let i=0;
    const all=[];
    const stack=[];
    let out=all;
    function push(type,v,raw=v){out.push({type,v,raw})}
    while(i<source.length){
      const pos=i,c=at(source,i);
      const rest=source.slice(i);
      let m;
      if(c==='<'&&(m=/^<(sub|sup|i|a)(?:\s[^<>]*)?>/i.exec(rest))){
        stack.push({tag:m[1].toLowerCase(),open:m[0],out,pos});
        out=[];i+=m[0].length;continue;
      }
      if(c==='<'&&(m=/^<\/(sub|sup|i|a)>/i.exec(rest))&&stack.at(-1)?.tag===m[1].toLowerCase()){
        const h=stack.pop(),children=out;
        out=h.out;i+=m[0].length;
        out.push({type:h.tag==='i'?'variable':h.tag==='a'?'link':'script',v:h.tag==='sub'?'_':h.tag==='sup'?'^':h.tag,children,open:h.open,raw:source.slice(h.pos,i)});continue;
      }
      // A dollar sign in a source-derived proof can be Lean application.
      // Reserve explicit TeX delimiters for the editor's mathematical prose.
      if(c==='\\'&&(m=/^(?:\\\(([^<>]*?)\\\)|\\\[([^<>]*?)\\\])/.exec(rest))){
        out.push({type:'latex',v:htmlText(m[1]??m[2]),display:m[2]!=null,raw:m[0]});
        i+=m[0].length;continue;
      }
      if(c==='&'&&(m=/^&(?:amp|lt|gt|quot|apos|#39|emsp|ensp|nbsp|thinsp);/.exec(rest))){
        const x=htmlText(m[0]);push(/\s/.test(x)?'space':has(primes,x)?'prime':'op',x,m[0]);i+=m[0].length;continue;
      }
      if((m=/^\s+/.exec(rest))){push('space',m[0]);i+=m[0].length;continue}
      if((m=/^(?:[A-Z]\d{3}(?![\w])|X\d{6}N\d{5}(?:F\d+)?|E\d{6}L\d{6}|U\d{6}[A-Z]+\w*)\b/.exec(rest))){push('literal',m[0]);i+=m[0].length;continue}
      if((m=/^(?:[a-zA-Z]*[\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u017f][a-zA-Z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u017f]+|[a-zA-Z]+[\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u017f][a-zA-Z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u017f]*|(?:i\.e|e\.g)\.)/.exec(rest))){
        push('literal',m[0]);i+=m[0].length;continue;
      }
      if((m=textRE.exec(rest))){push('word',m[0]);i+=m[0].length;continue}
      if((m=numberRE.exec(rest))){push('number',m[0]);i+=m[0].length;continue}
      if(superchars.includes(c)||subchars.includes(c)){
        const chars=superchars.includes(c)?superchars:subchars;
        do{i+=at(source,i).length}while(i<source.length&&chars.includes(at(source,i)));
        const raw=source.slice(pos,i);
        out.push({type:'script',v:chars===superchars?'^':'_',raw,children:tokenize(raw.normalize('NFKD').replaceAll('⁎','∗'))});
        continue;
      }
      i+=c.length;
      if(has(primes,c))push('prime',c);
      else if(has(accents,c))push('accent',c);
      else if(has(grouped,c))push('open',c);
      else if(pairing.has(c))push('close',c);
      else if(c==='√'||c==='∛'||c==='∜')push('root',c);
      else if('.,:;?!'.includes(c))push('punct',c);
      else if('+-*/=<>|#_^~'.includes(c))push('op',c);
      else if(has(texControls,c)||mathRE.test(c)||/^[a-zA-Z]\p{M}$/u.test(c.normalize('NFD')))push('glyph',c);
      else push('literal',c);
    }
    if(stack.length)return [{type:'literal',v:source,raw:source}];
    return all;
  }

  const binders=/^(?:on|bounds?|let|write|choose|denote|set|fix|put|define|take|given|call|using|each|every|all|some|any|for|of|where|as|by|such|pair|element|constant|scalar|integer|field|points?|vector|family|parameter|matrix|map|value|number|index|degree|power|exponent|class|with|case|base|group|lattice|subspace|variable|space|point)$/i;
  const nonNames=/^(?:and|or|of|to|if|so|by|in|on|at|is|an|be|for|as|all|its|the|it|any|has|not|one|we|each|then|such|given|have|that|this|with|over|from|thus|into|there|let|put|set|fix|write|call|both|take|when|are|per|no|a|such|since|as|use|now|let|every|other|also|either|only|nor|after|before|some|equal|therefore|holds|obtain|respect|where|hence|than|on|via|apply|with|which|any|next|indeed|can|case|either|two|theorem|lemma|proof|step|part|chapter|section|condition|volume|lines?|formula|definition|result)$/i;
  const articleAfter=/^(?:is|be|was|are|on|would|may|can|such|so|to|as|then|and|or|with|where|over|equals|has|lies|belongs|maps|denotes|gives|satisfies|if|by|in|at|for|from|into|hence|does|will|itself|also|its|above|below|means|remains|inside|of|respectively|varies|acts|along|occurs|depends|exactly|which|whenever|when|divides|represents|takes|defined|determines|holds|supplies|comes|makes|provides|preserves|implies|forces|yields)$/i;
  function classify(ts,display){
    let left,positions=[];
    for(let i=0;i<ts.length;i++){
      const t=ts[i];
      if(t.type==='space')continue;
      positions.push(i);
      if(t.type==='latex')t.math=true;
      else if(display)t.math=true;
      else if(t.type==='word'||t.type==='literal')t.math=false;
      else if(t.type==='punct'||t.type==='open'||t.type==='close')t.math=false;
      else if(t.type==='op')t.math=!['-','+','*','/','|','#','_','^','~','&'].includes(t.v);
      else if(t.type==='glyph')t.math=!['·','…','•','↗','↓','↑'].includes(t.v);
      else t.math=true;
      if(t.type==='number'&&left&&/^(?:section|chapter|module|lemma|volume|part|theorem|line|lines|case|step|proposition|corollary|page|example|condition|equation|appendix|item|definition|result|index|field|§)$/i.test(left.v))t.math=false;
      left=t;
    }
    if(display){for(const t of ts)t.math=true;return}
    for(let j=0;j<positions.length;j++){
      const i=positions[j],t=ts[i],{v,type}=t;
      const l=ts[positions[j-1]],r=ts[positions[j+1]],prev=l?.v||'',next=r?.v||'';
      const glue=ts[i+1]&&ts[i+1].type!=='space',before=ts[i-1]&&ts[i-1].type!=='space';
      if(type==='word'){
        if(v.length===1){
          if((prev==='’'||prev==="'")&&v==='s'&&before){t.math=false;continue}
          t.math=true;
          if(v==='a'||v==='A'){
            const beforeSymbol=['op','open','glyph'].includes(l?.type);
            const aLetter=glue&&['op','script','prime','accent','open','close','glyph','number'].includes(r?.type);
            const noun=['word','glyph','link','variable','number'].includes(r?.type)&&!articleAfter.test(next);
            t.math=!!(aLetter||!r||!noun||beforeSymbol);
            if(noun&&!aLetter&&l?.type==='glyph'&&!/[∈≠=<>≤≥×→↦∃∀∑∫∏∧∨⊂⊆∈∣]|[+−∗/]/.test(prev))t.math=false;
            if(!l&&!aLetter&&noun)t.math=false;
            if(l&&/^(?:is|for|in|to|from|has|as|of|on|with|when|if|then|also|over|gives|by|take|have|choose|fix|get|such|exists|any|be)$/i.test(prev)&&noun&&!aLetter)t.math=false;
            if(r?.type==='glyph'&&!/^[\p{L}\p{M}]+$/u.test(next)&&!['…','•','↗','↓'].includes(next))t.math=true;
            if(glue&&next==='-'&&!beforeSymbol&&v==='a'&&/^\d/.test(ts[i+2]?.v||''))t.math=false;
          }
          if(v==='I'&&/^(?:will|mean|have|take|use|we|am|shall)$/i.test(next))t.math=false;
          if(/^(?:theorem|lemma|part|appendix|volume|section|proof|step|case|chapter|condition|conjecture|hypothesis|assertion|statement|property|type|letter|clause|proposition|example)$/i.test(prev)&&!['script','accent','prime'].includes(r?.type)&&!['op','glyph'].includes(r?.type))t.math=false;
        }else{
          const f=glue&&r&&(r.type==='script'||r.type==='prime'||r.type==='accent'||r.type==='open'&&next!=='{'||r.type==='number'||next==='_');
          const b=before&&l&&(l.type==='script'||l.type==='accent'||l.type==='prime'||l.type==='number'||l.type==='glyph'||prev==='_');
          const marked=/[a-z][A-Z][a-z]/.test(v)||/^(?:[A-Za-z][A-Za-z])$/.test(v)&&/^[a-z]+$/.test(v)&&!nonNames.test(v)&&!plainWords.has(v);
          const product=v.length<4&&!nonNames.test(v)&&!/^(?:pro|non|off|low|cut|pre|the|out|via|per|st|th|nd|rd|bit|two|one|de|la|le|let|ad|its|any|and|new|do|use|it|had|no|now|all|not|can|up|set|see|end|odd|van|von|mod|add|big|log|bad|top|far|few|sea|etc|sum|but|has|was|yet|nay|nor)$/i.test(v)&&!plainWords.has(v)&&!opNames.has(v)&&
            (l?.type==='op'&&prev!=='-'||r?.type==='op'&&next!=='-'||[prev,next].some(c=>/[∈≃⊕×∘≤≥≠↦⊂⊆∼±≅∑∫∏∣⊗∩∪∧∨]/.test(c))||b||f||marked&&binders.test(prev));
          t.math=!!(f||b||product||marked&&!nonNames.test(v)&&/[a-z][A-Z]/.test(v)||
            opNames.has(v)&&(!contextNames.has(v)&&!plainWords.has(v)||r?.type==='op'&&next!=='-'||l?.type==='op'&&prev!=='-'||/[∶∈≤≥≅]/.test(next)));
          if(v==='mod'&&l?.math&&(r?.math||next.length===1))t.math=true;
          if(t.math&&product)t.product=true;
          if(prev==='.'&&before&&ts[i-2]?.math)t.math=true;
          if(glue&&next==='.'&&ts[i+2]?.type==='word')t.math=true;
          if((prev==='-'||next==='-')&&!f&&!b&&!opNames.has(v)&&!product)t.math=false;
          if(prev==='-'&&/^([a-z]{2,}|[A-Z][a-z]+)$/.test(v)&&!f&&!b)t.math=false;
          if(nonNames.test(v)&&!f&&!b)t.math=false;
          if(/^(?:is|of|the|an|if|to|in|at|by|and|or|as|be|on|from|for|every|with|but|no|so|all|its)$/.test(v)&&!glue)t.math=false;
        }
      }else if(type==='prime'&&(v==="'"||v==='′')&&!before)t.math=false;
    }
    // Brackets, separators and binary operations belong to the surrounding
    // formula only when adjacent words are mathematical too.
    for(let j=0;j<positions.length;j++){
      const i=positions[j],t=ts[i],l=ts[positions[j-1]],r=ts[positions[j+1]];
      if(t.type==='open')t.math=!!(r?.math||r?.type==='open'||r?.type==='close'||r?.type==='root'||r?.type==='op'&&ts[positions[j+2]]?.math);
      if(t.type==='close')t.math=!!(l?.math||l?.type==='close'||l?.type==='op');
      if(t.type==='op'&&!t.math){
        if(t.v==='-'&&l?.type==='word'&&!l.math&&ts[i-1]===l)t.math=false;
        else if(t.v==='|')t.math=true;
        else if(t.v==='#')t.math=!!r?.math;
        else if(['+','-','~'].includes(t.v))t.math=!!r?.math||r?.type==='open';
        else t.math=!!(l?.math&&r?.math);
      }
      if(t.type==='glyph'&&['·','…','•','↑','↓'].includes(t.v))t.math=!!(l?.math&&(r?.math||r?.type==='open'));
      if(t.type==='punct'){
        if(t.v==='.')t.math=!!(l?.math&&r?.math&&ts[i+1]===r&&ts[i-1]===l);
        else if(t.v==='!')t.math=!!(l?.math&&ts[i-1]===l);
        else if(t.v===','||t.v===':'||t.v===';')t.math=!!(l?.math&&(r?.math||r?.type==='open'));
      }
    }
    for(let i=1;i<ts.length-1;i++)if(ts[i].type==='space')ts[i].math=ts[i-1].math&&ts[i+1].math;
  }
  function expression(parts,refs=[],depth=0){
    if(depth>48)return textCommand(parts.map(t=>t.v).join(''));
    const seq=[],append=(tex,item)=>seq.push({tex,item,sub:false,sup:false});
    function recurse(items){return expression(items,refs,depth+1)}
    function script(which,tex){
      if(!seq.length||seq.at(-1).item.type==='space')append('{}',{type:'base'});
      const base=seq.at(-1),k=which==='_'?'sub':'sup';
      if(base[k]){base.tex='{'+base.tex+'}';base.sub=false;base.sup=false}
      base.tex+=which+'{'+tex+'}';base[k]=true;
    }
    for(let j=0;j<parts.length;j++){
      const t=parts[j],l=parts[j-1],r=parts[j+1],{type,v}=t;
      if(type==='space'){
        const gap=/\u2003|\s{3,}/.test(v)?'\\quad':/\u2002/.test(v)?'\\enspace':/\u2009/.test(v)?'\\,':'';
        const separate=l&&r&&['word','link','variable','glyph','number','close','script','prime'].includes(l.type)&&
          ['word','link','variable','number'].includes(r.type)&&!(l.type==='glyph'&&/^[≤≠∶≥×→↦∈∉∑∫∏∧∨⊂⊆⊕⊗∘−·∪∩]$/.test(l.v));
        if(gap||separate)append(gap||'\\,',t);
        continue;
      }
      if(type==='accent'){
        if(seq.length)seq.at(-1).tex='\\'+accents[v]+'{'+seq.at(-1).tex+'}';
        else append(glyph(v),t);
        continue;
      }
      if(type==='script'){script(v,recurse(t.children));continue}
      if(type==='prime'){
        let n=primes[v];while(parts[j+1]?.type==='prime')n+=primes[parts[++j].v];
        script('^','\\prime '.repeat(n).trim());continue;
      }
      if(type==='link'){
        const label=recurse(t.children);
        const idx=refs.push({open:t.open,label,raw:t.raw})-1;
        append('\\href{#texref'+idx+'}{'+label+'}',t);continue;
      }
      if(type==='variable'){append('{'+recurse(t.children)+'}',t);continue}
      if(type==='latex'){append(v,t);continue}
      if(type==='root'&&r){
        let stop=j+2;
        if(r.type==='open'){
          let n=1;
          while(stop<parts.length&&n){
            if(parts[stop].v===r.v)n++;
            if(parts[stop].v===grouped[r.v])n--;
            stop++;
          }
          if(n)stop=j+2;
        }
        while(['prime','script','accent'].includes(parts[stop]?.type))stop++;
        const arg=parts.slice(j+1,stop);
        append('\\sqrt'+(v==='∛'?'[3]':v==='∜'?'[4]':'')+'{'+recurse(arg)+'}',t);
        j=stop-1;continue;
      }
      if(type==='number'&&r?.v==='/'&&parts[j+2]?.type==='number'&&parts[j+3]?.v!=='/'&&l?.v!=='/'){
        append('\\frac{'+v+'}{'+parts[j+2].v+'}',t);j+=2;continue;
      }
      if((v==='^'||v==='_')&&r&&r.type!=='space'){
        let stop=j+2;
        if(r.type==='open'&&(r.v==='('||r.v==='{')){
          let n=1;
          while(stop<parts.length&&n){
            if(parts[stop].v===r.v)n++;
            if(parts[stop].v===grouped[r.v])n--;
            stop++;
          }
          if(!n){script(v,recurse(parts.slice(j+2,stop-1)));j=stop-1;continue}
        }
        script(v,recurse([r]));j++;continue;
      }
      if(type==='word'){
        if(l?.v==='.'&&v.length>1){append('\\mathrm{'+v+'}',t);continue}
        const short=v.length<=3&&((/^(?:it|is|in|at|as|or|to|of)$/.test(v)&&
          (parts.length===1||r?.type==='script'||l?.type==='glyph'||l?.type==='number'||l?.type==='open'))||
          /^[a-z]{2,3}$/.test(v)&&!opNames.has(v)&&!plainWords.has(v)&&!nonNames.test(v)&&
            !/^(?:abs|aux|avg|pre|rec|ord|vol|all|sum|tot|sgn|eig|key|cut|raw|fin|low|max|min|inv|out|sep|nil|exc|con|top|geo|inf|ind|res|inj|alg|bad|red|can|ram|odd|new|len|pos|neg)$/.test(v));
        append(word(v,short||t.product?'product':plainWords.has(v)&&!opNames.has(v)?'phrase':'word'),t);
        continue;
      }
      append(type==='literal'?textCommand(v):glyph(v),t);
    }
    return seq.map(x=>x.tex).join(' ');
  }
  function plan(html,display=false,explicitOnly=false){
    const ts=tokenize(html),result=[];
    // Survey authors delimit every expression. Inferring additional symbols
    // here would turn articles, possessives and punctuation into formulas.
    if(explicitOnly){
      for(const t of ts)t.math=t.type==='latex';
    }else classify(ts,display);
    let k=0;
    while(k<ts.length){
      const start=k,math=!!ts[k].math;
      do{k++}while(k<ts.length&&!!ts[k].math===math&&ts[k].type!=='latex'&&ts[start].type!=='latex');
      const tokens=ts.slice(start,k),raw=tokens.map(t=>t.raw).join('');
      if(!math||!raw.trim()){result.push({raw});continue}
      const refs=[],tex=expression(tokens,refs);
      if(tex)result.push({raw,tex,refs,display:!!(display||ts[start].display)});
      else result.push({raw});
    }
    return result;
  }
  // Use a separate line for a substantial relation in running prose.
  // Count visible symbols, not the length of the TeX command names.
  function inProse(parts){
    for(const [j,p] of parts.entries()){
      if(!p.tex)continue;
      if(!p.display){
        const text=plainTex(p).replace(/\\(?:operatorname|text|mathrm|mathbb|left|right|big[lr]?|Big[lr]?)\b/g,'');
        if(!/[=<>]|\\(?:leq?|geq?|iff|implies|simeq|equiv|cong|subseteq|longrightarrow|xrightarrow)\b/.test(text))continue;
        const symbols=text.replace(/\\[a-zA-Z]+/g,'x').replace(/[{}\s_^]/g,'');
        if(symbols.length<34&&!(symbols.length>=24&&/\\(?:sum|prod|int|lim|frac|begin)\b/.test(text)))continue;
      }
      p.display=true;
      const rest=parts[j+1];
      const punctuation=rest&&!rest.tex?/^[,.;:!?](?=\s|$)/.exec(rest.raw)?.[0]:'';
      if(punctuation){
        p.tex+=punctuation;p.raw+=punctuation;
        rest.raw=rest.raw.slice(1);
      }
    }
    return parts;
  }
  // Mathematical links use transient local tokens. No URL or command supplied
  // by prose can grant arbitrary HTML access to the TeX parser.
  function options(part){
    return {displayMode:part.display,output:'htmlAndMathml',strict:'ignore',throwOnError:true,
      maxSize:20,maxExpand:1500,
      trust:ctx=>ctx.command==='\\href'&&/^#texref\d+$/.test(ctx.url)&&Number(ctx.url.slice(7))<part.refs.length};
  }
  function plainTex(part){
    let tex=part.tex;
    for(let i=part.refs.length-1;i>=0;i--){
      const ref=part.refs[i];
      tex=tex.replaceAll('\\href{#texref'+i+'}{'+ref.label+'}',ref.label);
    }
    return tex;
  }
  // Give long displays a line break between clauses, including in authored
  // mathematics. Preserve groups, alignment, delimiters and the copy source.
  function visual(part){
    if(part.display&&part.tex.length>32&&/\\(?:qquad|quad)\b/.test(part.tex)
        &&!/\\(?:begin|end|left|right|nobreak|allowbreak)\b|\\\\/.test(part.tex)){
      let depth=0;
      return part.tex.replace(/\\[{}]|[{}]|\\(?:qquad|quad)\b/g,token=>{
        if(token==='{')depth++;
        else if(token==='}')depth--;
        else if(!depth&&token.startsWith('\\q'))return token+'\\allowbreak ';
        return token;
      });
    }
    if(!part.display&&part.tex.length<=45||/^(\\\(|\\\[|\$)/.test(part.raw))return part.tex;
    return part.tex.replace(/(,|\\quad\b|\\enspace\b) +/g,'$1 \\allowbreak ');
  }
  return {plan,inProse,options,plainTex,tokenize,opNames,texControls,visual};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=MathText;
