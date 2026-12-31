'use strict';
// Only transform the text of the reading edition, including dynamically opened
// notes. We leave the Lean viewer, metadata, paths and search input untouched.
const Typeset=(()=>{
  const rendered=new Map(),seen=new WeakSet(),queued=new WeakSet();
  const ignore='.pm-kind,.pm-choose>summary,.pm-turn,.pm-tools,.pm-note-bar,.pm-key,.theorem-index>summary,.part-number,.book-status,.entry-kind,.book-tools,.chapter-turn span,.book-foot,.step-links a>span:not(.tex-math),.book-step h2>span:first-child,.chapter-row a>span:first-child,pre,code,script,style,textarea,input,select,button:not(.rail-toggle,[data-part],.pm-node,.pm-neighbor),kbd,svg,math,noscript,.tex-math,.tex-copy,.eyebrow,.origin,.out,.lineno,.section-anchor,.viewer,.source-box,.num,.tag-id,.arrow,.type,.statistics,.pagination,.list-tools,.list-status,.code-tools,.result-byline,.result-foot,.module-row .right,.hit-part,.reference-label small,.pair,.locator,.breadcrumbs,.source-list,.links small,.book-count,.reader-pages';
  const scopes='.proof-graph,.citation-head>strong,.shtuka-contents a,.volume-aim,.chapter-aim p,.problem-line>a,.guide-links a,.survey-opening,.survey-intro,.rail-name,.chapter-row a,.book-sections,.chapter-turn a,article,.note-body,.argument,.formula,.overview,.preview,.step-reading,.note-hit,#hits a>span,.related-notes,.result>summary,.book h2,.rail-title>a,.rail-branch ol a,.head nav a,.brand,.subdirs a,.highlights a,.backlinks a,aside a,.standfirst,.pagehead p,.reference-label a,h1,h2,h3,h4,h5';
  const branchSelector='button.rail-toggle,button.pm-node,button.pm-neighbor,button[data-part],div,p,li,article,section,blockquote,ol,ul,details,summary,aside,nav,mark,a,span,b,strong,em,h1,h2,h3,h4,h5';
  const avoid='article small,.guide-links a>span:first-child,.shtuka-contents a>span:first-child,.rail-title>a>.rail-num,.rail-branch ol a>span:not(.rail-name),aside a>span,.book h2 .num,.subdirs a span,.preview .hint,.source-caption,.hint,.related,.pager,.highlights .eyebrow';
  function escape(s){
    return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }
  function html(part){
    const key=(part.display?'D':'I')+part.tex;
    if(!rendered.has(key)){
      if(rendered.size>=1400)rendered.delete(rendered.keys().next().value);
      const visual=MathText.visual(part);
      rendered.set(key,katex.renderToString(visual,MathText.options(part)));
    }
    return rendered.get(key);
  }
  function equation(part){
    const wrap=document.createElement('span');
    const latex=MathText.plainTex(part);
    wrap.className='tex-math '+(part.display?'tex-display':latex.length>32?'tex-inline tex-long':'tex-inline');
    wrap.dataset.tex=latex;
    try{
      wrap.innerHTML=html(part);
      if(part.refs.length){
        // Only URLs already attached to a citation in the original document
        // are restored. The TeX source contains no destinations supplied by
        // the book, and arbitrary TeX HTML commands are never trusted.
        const links=part.refs.map(ref=>{
          const template=document.createElement('template');
          template.innerHTML=ref.open+'</a>';
          return template.content.firstElementChild;
        });
        for(const a of wrap.querySelectorAll('[href^="#texref"]')){
          const original=links[Number(a.getAttribute('href').slice(7))];
          a.removeAttribute('href');
          if(!original)continue;
          const href=original.getAttribute('href')||'';
          if(!/^(?:#[A-Za-z0-9.-]+|https:\/\/github\.com\/)/.test(href))continue;
          a.setAttribute('href',href);
          if(a.tagName==='A'){
            for(const name of ['target','rel','title','aria-label','data-direct'])if(original.hasAttribute(name))a.setAttribute(name,original.getAttribute(name));
          }else a.setAttribute('tabindex','-1');
        }
      }
      const annotation=wrap.querySelector('annotation[encoding="application/x-tex"]');
      if(annotation)annotation.textContent=latex;
    }catch{
      // Never drop an unrecognized expression or replace it with guessed
      // mathematics. The validation script treats this path as a failure.
      wrap.classList.add('tex-fallback');
      wrap.innerHTML=part.raw;
    }
    return wrap;
  }
  // Stop at the innermost reading surface. A source note opened inside the
  // survey still needs the converter for its Unicode and HTML notation.
  function authoredSurvey(el){
    return !!el.closest('article,.citation,.result>summary,.proof-graph')?.matches('.survey-text,.result>summary,.pm-note,.proof-graph');
  }
  function allowed(node,display){
    if(node.nodeType===3)return true;
    if(node.nodeType!==1||node.matches(ignore)||node.matches(avoid))return false;
    if(node.matches('.math-implicit,.math-coercion,.math-explicit'))return true;
    if(node.matches('sup,sub,i'))return !node.querySelector('code,.tex-math');
    if(node.tagName!=='A'||node.hasAttribute('class')||node.querySelector('span,div,small,code,svg')||authoredSurvey(node))return false;
    const label=node.textContent;
    return display||(!/\s/.test(label)&&(MathText.opNames.has(label)||/^[A-Za-z]$/.test(label)||/[^A-Za-z0-9 ._:,!?'-]/u.test(label)||!!node.querySelector('i,sub,sup')));
  }
  function submit(parent,run,display){
    if(!run.length)return;
    const raw=run.map(n=>n.nodeType===3?escape(n.data):n.outerHTML).join('')
      .replace(/<span class="math-(?:coercion|implicit|explicit)"[^>]*>([^<>]*)<\/span>/g,'$1');
    if(!raw.trim())return;
    const explicit=authoredSurvey(parent);
    const parts=MathText.plan(raw,display,explicit);
    if(!parts.some(p=>p.tex))return;
    const fragment=document.createDocumentFragment();
    const proseBlock=!display&&parent.matches('p')&&!parent.closest('.hint,.pair,.locator,.book-review,.backlinks');
    if(proseBlock)MathText.inProse(parts);
    for(const [i,item] of parts.entries()){
      if(item.tex){
        if(!proseBlock||!item.display){
          const math=equation(item),next=parts[i+1];
          // Keep a following comma or full stop with a short formula. The
          // punctuation stays outside the LaTeX and its MathML annotation.
          if(explicit&&proseBlock&&!math.classList.contains('tex-long')&&next&&!next.tex&&/^[,.;:!?]/.test(next.raw)){
            const phrase=document.createElement('span');
            phrase.className='tex-punctuated';
            phrase.append(math,next.raw[0]);
            next.raw=next.raw.slice(1);
            fragment.append(phrase);
          }else fragment.append(math);
          continue;
        }
        const block=document.createElement('span');
        block.className='formula separate-line';
        block.append(equation(item));
        copyControl(block);
        fragment.append(block);
      }
      else{
        const template=document.createElement('template');
        template.innerHTML=item.raw;
        fragment.append(template.content);
      }
    }
    for(const n of fragment.childNodes)seen.add(n);
    run[0].before(fragment);
    for(const n of run)n.remove();
  }
  function copyControl(parent){
    if(!parent.matches('.formula')||parent.querySelector('.tex-copy')||!parent.querySelector('.tex-display'))return;
    const button=document.createElement('button');
    button.className='tex-copy';button.type='button';
    button.textContent='Copy LaTeX';
    button.setAttribute('aria-label','Copy LaTeX');
    button.title='Copy LaTeX';
    button.onclick=async()=>{
      const text=Array.from(parent.querySelectorAll('.tex-display'),el=>el.dataset.tex).join(' ');
      try{
        await navigator.clipboard.writeText(text);
        button.textContent='Copied';button.dataset.copied='';button.setAttribute('aria-label','Copied');
      }catch{
        const input=document.createElement('textarea');
        input.className='tex-raw';input.readOnly=true;input.value=text;
        button.before(input);input.focus();input.select();
        input.onblur=()=>input.remove();
      }
      setTimeout(()=>{delete button.dataset.copied;button.textContent='Copy LaTeX';button.setAttribute('aria-label','Copy LaTeX')},1500);
    };
    parent.append(button);
  }
  function typeset(parent){
    queued.delete(parent);
    if(!parent.isConnected||parent.closest(ignore))return;
    const display=parent.matches('.formula');
    const group=[];
    function flush(){
      if(group.length)submit(parent,group.splice(0),display);
    }
    for(const n of Array.from(parent.childNodes)){
      if(seen.has(n)){flush();continue}
      if(allowed(n,display)){seen.add(n);group.push(n)}
      else flush();
    }
    flush();if(display)copyControl(parent);
  }
  // A chapter can have thousands of lines. Delay typesetting far-offscreen
  // paragraphs and unopened disclosures, including those created after search.
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(items=>{
    for(const item of items)if(item.isIntersecting){
      observer.unobserve(item.target);typeset(item.target);
    }
  },{rootMargin:'1100px 0px'}):null;
  function schedule(el){
    if(queued.has(el))return;
    queued.add(el);
    if(observer)observer.observe(el);else typeset(el);
  }
  function scan(root){
    if(!root?.isConnected||root.nodeType!==1||root.closest(ignore+','+avoid))return;
    const local=root.closest(scopes);
    if(!local&&!root.querySelector(scopes))return;
    const queue=(parent,inside)=>{
      if(parent.matches(ignore+','+avoid)||seen.has(parent))return;
      inside=inside||parent.matches(scopes);
      const display=parent.matches('.formula');
      for(const n of Array.from(parent.childNodes)){
        if(seen.has(n))continue;
        if(inside&&allowed(n,display)){
          if(n.nodeType!==3||n.data.trim())schedule(parent);
        }else if(n.nodeType===1&&n.matches(branchSelector))queue(n,inside);
      }
    };
    queue(root,!!local);
  }
  function install(){
    if(typeof katex==='undefined'||typeof MutationObserver!=='function')return;
    const targets=[document.getElementById('main'),document.getElementById('hits'),document.getElementById('book-rail'),document.querySelector('.mast')].filter(Boolean);
    const changes=new MutationObserver(records=>{
      const pending=new Set();
      for(const rec of records){
        if(rec.target.closest(ignore))continue;
        for(const n of rec.addedNodes){
          if(seen.has(n)||!n.isConnected)continue;
          if(n.nodeType===1&&n.matches(ignore))continue;
          if(n.nodeType===3||n.nodeType===1&&n.matches('sup,sub,i'))pending.add(rec.target);
          else if(n.nodeType===1)pending.add(n);
        }
      }
      for(const root of pending)scan(root);
    });
    for(const target of targets){
      changes.observe(target,{childList:true,subtree:true});
      scan(target);
    }
    window.addEventListener('beforeprint',()=>{
      for(const el of document.querySelectorAll(scopes+','+branchSelector))if(queued.has(el))typeset(el);
    });
  }
  return {install};
})();
Typeset.install();
