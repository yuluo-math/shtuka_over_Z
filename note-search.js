'use strict';
const noteFilter={text:'',volume:'',part:'',page:1};
let indexedNotes;
const noteFold=value=>norm(value.replace(/[\x01-\x03]/g,'')).toLowerCase().replace(/\s+/g,' ');
function noteTerms(value){
  return [...new Set((value.match(/"[^"]*"|“[^”]*”|[^\s]+/gu)||[])
    .map(v=>noteFold(v.replace(/^["“]|["”]$/gu,''))).filter(Boolean))];
}
async function englishIndex(){
  if(indexedNotes)return indexedNotes;
  const [rows]=await Promise.all([dataFile('english.pack'),inventory()]);
  indexedNotes=rows.map(([id,div,name,body,proof])=>{
    const [i,title,kind]=edition.notes[id],url=canonical(id);
    const volume=allDivisions.get(div)?.v.number||0;
    const meta=noteFold([id,url,i,kind,name,title].join(' '));
    return {id,url,i,title,kind,name,volume,body,proof,meta,s:noteFold(body),p:noteFold(proof)};
  });
  return indexedNotes;
}
function noteMatches(row,words,part='',volume=''){
  if(volume&&String(row.volume)!==volume)return false;
  if(part==='argument')return !!row.p&&words.every(w=>row.p.includes(w));
  if(part==='body')return words.every(w=>row.s.includes(w));
  if(part==='name')return words.every(w=>row.meta.includes(w));
  return words.every(w=>row.meta.includes(w)||row.s.includes(w)||row.p.includes(w));
}

// Map normalized letters back to the exact displayed spelling before highlighting.
// Do this for the visible page only, including non-BMP maths and combining marks.
function formattedSlice(source,start,end){
  // Slices and highlights can both cross superscript and subscript boundaries.
  // Reopen each span at the cut so that the resulting markup stays balanced.
  if(!/[\x01-\x03]/.test(source))return esc(source.slice(start,end));
  const stack=[];
  const change=c=>{
    if(c==='\x03')return stack.length?'</'+stack.pop()+'>':'';
    const tag=c==='\x01'?'sub':'sup';stack.push(tag);return '<'+tag+'>';
  };
  for(const c of source.slice(0,start).match(/[\x01-\x03]/g)||[])change(c);
  const prefix=stack.map(t=>'<'+t+'>').join('');
  const middle=esc(source.slice(start,end)).replace(/[\x01-\x03]/g,change);
  return prefix+middle+stack.reverse().map(t=>'</'+t+'>').join('');
}
function noteQuote(value,terms,limit=195){
  if(!value)return '';
  let fold='',offsets=[];
  for(let from=0;from<value.length;){
    const c=String.fromCodePoint(value.codePointAt(from));
    const u=c.toLowerCase().normalize('NFKD').toLowerCase().replace(/[\x01-\x03\u0300-\u036f]/g,'').replace(/[_./\s-]/g,' ');
    if(u!==' '||!fold.endsWith(' ')){
      fold+=u;
      for(let j=0;j<u.length;j++)offsets.push(from);
    }
    from+=c.length;
  }
  offsets.push(value.length);
  const hits=terms.map(w=>[fold.indexOf(w),w.length]).filter(([at])=>at>=0).sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  const first=hits[0]?.[0]||0;
  let a=Math.min(Math.max(0,fold.length-limit),Math.max(0,first-Math.floor(limit/3)));
  let b=Math.min(fold.length,Math.max(a+limit,first+Math.min(2*limit,hits[0]?.[1]||0)));
  if(a>0&&fold.indexOf(' ',a)>=a&&fold.indexOf(' ',a)<first)a=fold.indexOf(' ',a)+1;
  if(b<fold.length&&fold.lastIndexOf(' ',b)>Math.max(first+(hits[0]?.[1]||0),a+limit*.75))b=fold.lastIndexOf(' ',b);
  let html=a?'…':'',cursor=offsets[a];
  for(const [start,len] of hits){
    if(start<a||start>=b||offsets[start]<cursor)continue;
    html+=formattedSlice(value,cursor,offsets[start]);
    let finish=Math.min(b,start+len);
    while(finish<b&&offsets[finish]===offsets[finish-1])finish++;
    cursor=offsets[finish];
    html+='<mark>'+formattedSlice(value,offsets[start],cursor)+'</mark>';
  }
  return html+formattedSlice(value,cursor,offsets[b])+(b<fold.length?'…':'');
}
function matchedPassage(r,terms,part='',limit){
  const arg=part==='argument'||(!part&&r.proof&&terms.filter(w=>r.p.includes(w)).length>terms.filter(w=>r.s.includes(w)).length);
  const label=arg?(['Theorem','Lemma','Proposition','Corollary'].includes(r.kind)?'Proof':'Argument'):r.kind;
  return `<span class="hit-part">${esc(label)}</span> ${noteQuote(arg?r.proof:r.body,terms,limit)}`;
}
const sourceVolume=r=>r.volume?'Vol. '+roman[r.volume]:'Challenge';
async function quickNoteSearch(query,valid,from,size,panel,info){
  const all=await englishIndex();
  if(!valid())return;
  const words=noteTerms(query),found=all.filter(r=>noteMatches(r,words));
  const more=found.length>from+size;
  info.textContent=found.length?units(found.length,'expository note')+' · '+number(from+1)+'–'+number(Math.min(found.length,from+size)):'No matching expository notes';
  const rows=found.slice(from,from+size).map(r=>`<a class="quick-note" href="#${r.url}">
    <span>${esc(r.title)}<span class="note-hit">${matchedPassage(r,words,'',120)}</span></span>
    <small>${sourceVolume(r)}<br>${r.id}</small></a>`);
  panel.innerHTML=rows.join('')+((more||from)?`<div class="pagination">${from?'<button type="button" data-move="-1">← Previous</button>':''}${more?'<button type="button" data-move="1">Next →</button>':''}</div>`:'')+
    '<a href="#find-notes" data-full-search>Filter English text by volume or proof →</a>';
  panel.querySelector('[data-full-search]').onclick=()=>Object.assign(noteFilter,{text:query,part:'',volume:'',page:1});
  panel.scrollTop=0;
}
async function notePreview(node){
  if(!node.open||node.dataset.fetched)return;
  const id=node.dataset.notePreview,box=node.querySelector('.preview');
  node.dataset.fetched='true';
  try{
    const [i]=edition.notes[id];
    const [entries,solutions]=await Promise.all([noteData(i),i===2911?dataFile('parallel-notes.pack'):null]);
    const e=entries.find(item=>item.id===id);
    const proof=Book.proofPanel(e.proof,argumentHeading(e))+inlineSolution(solutions?.[Number(canonical(id).slice(8))]);
    box.innerHTML=`<div class="note-body">${e.body}</div>`+
      Book.entryBar(proof,'',entryRef(canonical(id),'Open the complete entry and source →'));
  }catch(error){
    delete node.dataset.fetched;
    box.textContent='Could not load this note. Reopen it to retry.';
  }
}
async function findNotesPage(){
  const rows=await englishIndex();
  const title='Search English text';
  const subtitle=`Search the statements and arguments of ${units(rows.length,'individual expository note')}. Put a phrase in quotation marks to find it in order. Use the full-text index to include automatic drafts.`;
  const byVolume=new Map();
  for(const row of rows)byVolume.set(row.volume,(byVolume.get(row.volume)||0)+1);
  const volumeOptions=[...volumes.map(v=>[v.number,roman[v.number]+' · '+v.title]),[0,'Challenge']].filter(([n])=>byVolume.has(n));
  const filters=`<select data-region aria-label="Text to search"><option value="">All text</option><option value="body">Statements and definitions</option><option value="argument">Proofs and constructions</option><option value="name">Titles, names and tags</option></select>
    <select data-book aria-label="Source volume"><option value="">All volumes</option>${volumeOptions.map(([n,name])=>`<option value="${n}">${esc(name)} (${number(byVolume.get(n))})</option>`).join('')}</select>`;
  return {title,view:'tags',body:crumb([entryRef('main-results','Main Results'),entryRef('notes','Mathematical notes')])+pageHead('Expository notes',title,subtitle)+
    `<p class="locator">${entryRef('full-text','Search the full text')} ${entryRef('challenge','All Challenge pairs')} ${entryRef('shtuka-files','Shtukas directory')} ${entryRef('notes','Browse by file')}</p>
     <section id="note-search">${listQuery('Try “integral trace” or a theorem name…',filters)}</section>`,
    bind(){
      const box=$('#note-search'),book=box.querySelector('[data-book]'),part=box.querySelector('[data-region]'),search=box.querySelector('[data-filter]');
      book.value=noteFilter.volume;part.value=noteFilter.part;search.value=noteFilter.text;
      let terms=[];
      bindList(box,{rows,noun:'note',filters:[book,part],size:18,startPage:noteFilter.page,
        terms:value=>(terms=noteTerms(value)),
        onPage:page=>Object.assign(noteFilter,{volume:book.value,part:part.value,text:search.value,page}),
        matches:(r,q)=>noteMatches(r,q,part.value,book.value),
        html:r=>`<article class="note-result"><small>${sourceVolume(r)} · ${esc(r.id)} · ${esc(r.name)}</small>
          <h2>${entryRef(r.url,r.title)}</h2>
          <p class="note-hit">${matchedPassage(r,terms,part.value)}</p>
          <details data-note-preview="${r.id}"><summary>Read here</summary><div class="preview" aria-live="polite">Opening the note…</div></details></article>`});
      box.addEventListener('toggle',e=>{
        if(e.target.dataset.notePreview)notePreview(e.target);
      },true);
    }};
}
