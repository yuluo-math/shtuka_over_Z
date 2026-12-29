'use strict';
// The frozen file inventory supplies header starts. These helpers recover lexical
// context and the components of a declaration. They do not execute Lean.
const LeanText=(()=>{
  const pairs={'(':')','[':']','{':'}','⦃':'⦄','⟨':'⟩','⟦':'⟧','⟪':'⟫','«':'»'};
  const right=new Set(Object.values(pairs));
  const member=(a,b)=>Object.prototype.hasOwnProperty.call(a,b);
  const letter=/[\p{L}\p{M}\p{N}_'₀-₉]/u;
  const names=/[\p{L}_][\p{L}\p{N}\p{M}_'₀-₉]*/gu;
  const tier=raw=>(raw.match(/^[ \t]*/)||[''])[0].length;
  const white=raw=>raw.replace(/\s+/gu,' ').trim();
  function comments(source){
    let state='code',out='',a=0,nesting=0;
    for(let i=0;i<source.length;i++){
      const c=source[i],next=source[i+1];
      if(state==='line'){
        if(c==='\n'){out+='\n';state='code';a=i+1}
        continue;
      }
      if(state==='block'){
        if(c==='/'&&next==='-'){i++;nesting++}
        else if(c==='-'&&next==='/'){
          i++;if(--nesting===0){state='code';a=i+1}
        }else if(c==='\n')out+='\n';
        continue;
      }
      if(state==='string'){if(c==='\\')i++;else if(c==='"')state='code';continue}
      if(state==='quoted'){if(c==='»')state='code';continue}
      if(c==='«'){state='quoted';continue}
      if(c==='"'){state='string';continue}
      if((c==='/'||c==='-')&&next==='-'){
        out+=source.slice(a,i)+(c==='/'?' ':'');nesting=1;state=c==='/'?'block':'line';i++;
      }
    }
    return out+((state==='line'||state==='block')?'':source.slice(a));
  }
  function quotedEnd(s,i){
    const c=s[i];
    if(c==='«'){const j=s.indexOf('»',i+1);return j<0?i:j}
    if(c==='"'){
      for(let j=i+1;j<s.length;j++){
        if(s[j]==='\\')j++;
        else if(s[j]==='"')return j;
      }
    }
    if(c==="'"&&s[i+2]==="'"&&!letter.test(s[i-1]||''))return i+2;
    return i;
  }
  function matchPair(s,start=0){
    if(!member(pairs,s[start]))return -1;
    const stack=[pairs[s[start]]];
    for(let j=start+1;j<s.length;j++){
      const c=s[j];
      if(c==='"'||c==='«'||c==="'"){j=quotedEnd(s,j);continue}
      if(c===stack.at(-1)){
        stack.pop();if(!stack.length)return j;
      }else if(member(pairs,c))stack.push(pairs[c]);
    }
    return -1;
  }
  function walk(text,cb,start=0){
    const stack=[];
    for(let i=start;i<text.length;i++){
      const c=text[i];
      if(c==='"'||c==='«'||c==="'"){i=quotedEnd(text,i);continue}
      if(!stack.length&&cb(text,i,c))return i;
      if(c===stack.at(-1))stack.pop();
      else if(member(pairs,c))stack.push(pairs[c]);
    }
    return -1;
  }
  function word(s,i,w){
    return s.startsWith(w,i)&&!letter.test(s[i-1]||'')&&s[i-1]!=='.'&&!letter.test(s[i+w.length]||'');
  }
  function split(text,token){
    const cuts=[];let a=0;
    walk(text,(s,i)=>{if(s.startsWith(token,i)){cuts.push(s.slice(a,i).trim());a=i+token.length}});
    cuts.push(text.slice(a).trim());
    return cuts;
  }
  function stripAttrs(str){
    let s=str.trim();
    for(let j=0;j<100&&s.startsWith('@[');j++){
      const end=matchPair(s,1);
      if(end<0)break;
      s=s.slice(end+1).trimStart();
    }
    return s;
  }
  function typeColon(s,i,c){
    return c===':'&&s[i+1]!=='='&&s[i+1]!==':'&&s[i-1]!==':'&&s[i+1]!=='>'&&s[i+1]!=='ₘ';
  }
  function binders(raw){
    const groups=[];let pos=0;
    while(pos<raw.length){
      while(/\s/u.test(raw[pos]))pos++;
      if(!'([{⦃'.includes(raw[pos]))break;
      const start=pos,end=matchPair(raw,pos);
      if(end<0)break;
      const value=raw.slice(pos+1,end).trim();
      const colon=walk(value,typeColon);
      const classLike=raw[pos]==='[';
      const names=colon<0?(classLike?[]:value.split(/\s+/)):value.slice(0,colon).trim().split(/\s+/);
      let type=colon<0?(classLike?value:''):value.slice(colon+1).trim();
      const init=walk(type,(s,i)=>s.startsWith(':=',i));
      let defaultValue='';
      if(init>=0){defaultValue=type.slice(init+2).trim();type=type.slice(0,init).trim()}
      groups.push({names,type,defaultValue,raw:raw.slice(start,end+1),classLike,implicit:raw[start]!=='('});
      pos=end+1;
    }
    return {groups,rest:raw.slice(pos).trim()};
  }
  function separate(s){
    // Skip assignments belonging to local lets in a dependent type.
    let locals=0,sep='',at=walk(s,(t,i,c)=>{
      if(c==='l'||c==='h'||c==='s'){
        if(['let','letI','letI\'','have','haveI','suffices'].some(w=>word(t,i,w)))locals++;
      }
      if(c===':'&&t[i+1]==='='){
        if(locals){locals--;return false}
        sep=':=';return true;
      }
      if(c==='w'&&word(t,i,'where')){sep='where';return true}
      if(c==='|'&&t[i+1]!=='|'&&(!i||/\s/.test(t[i-1]))&&/\s/.test(t[i+1])){
        const head=t.slice(i+1,i+401).split('=>')[0];
        if(head.length+2<=400&&t.startsWith('=>',i+head.length+1)&&
          !/\b(?:fun|match|let|with)\b|[:]=|[\n|]/.test(head)){
          sep='equations';return true;
        }
      }
    });
    return at<0?{head:s.trim(),value:'',sep:''}:{head:s.slice(0,at).trim(),value:s.slice(at+(sep==='equations'?0:sep.length)).trimEnd(),sep};
  }
  function cutAux(s){
    const parts=[];
    let body=s;
    const where=walk(s,(x,i,c)=>c==='w'&&word(x,i,'where')&&/^[ \t]*$/.test(x.slice(x.lastIndexOf('\n',i)+1,i)));
    if(where>=0){parts.push(s.slice(where+5).trimEnd());body=s.slice(0,where).trimEnd()}
    return {body,parts};
  }
  function splitBlock(raw,mode='fields'){
    // Respect layout, including nested tactic blocks and indented type continuations.
    const ls=raw.replace(/^\s*\n/,'').split('\n');
    const nonempty=ls.map((l,i)=>l.trim()?i:-1).filter(i=>i>=0);
    if(!nonempty.length)return [];
    let n=tier(ls[nonempty[0]]);
    if(nonempty.length>1&&n<=1)n=Math.min(...nonempty.slice(1).map(i=>tier(ls[i])));
    const rows=[];let piece=[],depth=0;
    for(const r of ls){
      if(!r.trim())continue;
      const t=r.trim(),d=tier(r);
      if(piece.length&&d<=n&&!depth&&(mode!=='variants'||t.startsWith('|'))&&!/^(?:[→∧∨↔=+*]|:|:=)/.test(t)&&
        !/(?:[:=]|→|↔|∧|∨)\s*$/.test(piece.at(-1))&&
        !(mode==='fields'&&t.startsWith('|')&&!piece[0].trim().startsWith('|'))&&
        !/^@\[[^\n]*\]$/.test(piece.join('\n').trim())){
        rows.push(piece.join('\n').trim());piece=[];
      }
      piece.push(r);
      for(let j=0;j<r.length;j++){
        const c=r[j];
        if(c==='"'||c==='«'||c==="'"){j=quotedEnd(r,j);continue}
        if(member(pairs,c))depth++;
        else if(right.has(c))depth=Math.max(0,depth-1);
      }
    }
    if(piece.length)rows.push(piece.join('\n').trim());
    return rows;
  }
  function fieldParts(raw){
    let s=stripAttrs(raw).replace(/^(?:private\s+|protected\s+|public\s+|noncomputable\s+|override\s+)+/,'').trim();
    const grouped='([{⦃'.includes(s[0])&&matchPair(s,0)===s.length-1;
    const wasClass=grouped&&s.startsWith('[');
    if(grouped){
      const b=binders(s).groups[0];
      return {name:b.names.join(' '),type:b.type,groups:[],value:b.defaultValue,sep:b.defaultValue?':=':'',wasClass,raw,grouped:true};
    }
    s=s.replace(/^\|\s*/,'');
    const name=s.match(/^(?:«[^»]+»|[^\s()[\]⦃⦄{}:,=])+/u)?.[0]||'';
    const bindings=binders(s.slice(name.length).trimStart());
    const {head,value,sep}=separate(bindings.rest);
    const colon=walk(head,typeColon);
    const loose=(colon<0?head:head.slice(0,colon)).trim();
    if(loose){
      // Assignment syntax allows bare parameters after the field name.
      const words=loose.split(/\s+/);
      if(words.every(v=>/^[\p{L}_][\p{L}\p{M}\p{N}_']*$/u.test(v)))
        bindings.groups.push({names:words,type:'',raw:loose,defaultValue:'',classLike:false,implicit:false});
    }
    const type=colon<0?(bindings.groups.some(g=>g.raw===loose)?'':head.trim()):head.slice(colon+1).trim();
    return {name,type,groups:bindings.groups,value:value.trim(),sep,wasClass,raw};
  }
  // Only free occurrences refer back to section variables. A definition can
  // quantify over K and ρ again, even in a section that already contains them.
  function freeNames(text,found=new Set(),bound=new Set(),level=0){
    if(!text||level>54)return found;
    const add=s=>{
      for(const match of s.matchAll(names)){
        const i=match.index,token=match[0];
        if(i&&s[i-1]==='.'||bound.has(token))continue;
        if(/^\s*:=/.test(s.slice(i+token.length,i+token.length+14)))continue;
        found.add(token);
      }
    };
    if(!/[∀∃λ∑∏∫⨆⨅⋃⋂⨁⨂]|\{[^{}]*(?:\||\/\/)|\b(?:fun|letI?|haveI?|obtain|r?intro|rcases)\b/.test(text)){add(text);return found}
    let from=0;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(c==='"'||c==='«'){i=quotedEnd(text,i);continue}
      if(member(pairs,c)){
        const end=matchPair(text,i);
        if(end<0)continue;
        add(text.slice(from,i));
        const inner=text.slice(i+1,end);
        const set=c==='{'&&inner.match(/^\s*([\p{L}_][\p{L}\p{N}\p{M}'_]*)(?:\s*:\s*([^|{}]+?))?\s*(?:\||\/\/)/u);
        if(set){
          if(set[2])freeNames(set[2],found,bound,level+1);
          const child=new Set(bound);child.add(set[1]);
          freeNames(inner.slice(set[0].length),found,child,level+1);
        }else freeNames(inner,found,bound,level+1);
        from=end+1;i=end;
        continue;
      }
      // Recover names bound by a local definition or by destructuring.
      // Check its type and the assigned value in the enclosing context first.
      if('hlori'.includes(c)&&(!i||/\s|[;·(]/.test(text[i-1]))){
        const head=/^(letI?|haveI?|obtain|r?intro|rcases)\s+/.exec(text.slice(i,i+33));
        if(head){
          const cmd=head[1],offset=i+head[0].length,rest=text.slice(offset);
          const patternOnly=['intro','rintro','rcases'].includes(cmd);
          const indent=tier(text.slice(text.lastIndexOf('\n',i)+1,i));
          const stop=walk(rest,(s,k,ch)=>ch===';'||ch==='\n'&&
            (patternOnly||!s.slice(k+1).trim()||tier(s.slice(k+1))<=indent)&&!/(?:=>|:=| by)\s*$/.test(s.slice(0,k)));
          const part=rest.slice(0,stop<0?rest.length:stop);
          const eq=patternOnly?part.length:walk(part,(s,k,ch)=>ch===':'&&s[k+1]==='=');
          if(eq>=0){
            const cut=cmd==='rcases'?part.indexOf(' with '):-1;
            const lhs=part.slice(cut<0?0:cut+6,eq).trim();
            const pat=patternOnly?lhs:lhs.startsWith('⟨')?lhs.slice(0,matchPair(lhs,0)+1):lhs.match(names)?.[0]||'';
            if(pat&&(cmd!=='rcases'||cut>=0)&&!lhs.startsWith(':')){
              add(text.slice(from,i));
              if(cut>=0)freeNames(part.slice(0,cut),found,bound,level+1);
              if(!patternOnly){
                const params=binders(lhs.slice(pat.length).trimStart());
                const right=new Set(bound);
                for(const g of params.groups){
                  freeNames(g.type,found,right,level+1);g.names.forEach(n=>right.add(n));
                }
                const colon=walk(params.rest,typeColon);
                if(colon>=0){
                  for(const x of params.rest.slice(0,colon).match(names)||[])right.add(x);
                  freeNames(params.rest.slice(colon+1),found,right,level+1);
                }
                freeNames(part.slice(eq+2),found,right,level+1);
              }
              const child=new Set(bound);
              for(const n of pat.match(names)||[])if(n!=='rfl')child.add(n);
              if(stop>=0)freeNames(rest.slice(stop+1),found,child,level+1);
              return found;
            }
          }
        }
      }
      const big='∑∏∫⨆⨅⋃⋂⨁⨂'.includes(c);
      const quant=big||c==='∀'||c==='∃',lambda=c==='λ'||c==='f'&&word(text,i,'fun');
      if(!quant&&!lambda)continue;
      const start=i+(c==='f'?3:1);
      const local=text.slice(start).replace(/^[!'ᶠᵐᵉᶜᵇ⁻]/,'').trimStart();
      const stop=walk(local,(s,k,t)=>quant?t===',':t==='↦'||t==='='&&s[k+1]==='>');
      if(stop<0)continue;
      add(text.slice(from,i));
      const child=new Set(bound);
      const {groups,rest}=binders(local.slice(0,stop));
      for(const g of groups){
        freeNames(g.type,found,child,level+1);
        freeNames(g.defaultValue,found,child,level+1);
        g.names.forEach(n=>child.add(n));
      }
      if(rest){
        const match=rest.match(/^([\p{L}\p{M}\p{N}_₀-₉' ]+?)(?=\s*(?::|∈|∉|≤|≥|>|<|≠|=|\bin\b|$))/u);
        if(match){
          freeNames(rest.slice(match[0].length),found,child,level+1);
          match[1].trim().split(/\s+/).forEach(n=>child.add(n));
        }else freeNames(rest,found,child,level+1);
      }
      const restBody=local.slice(stop+(local[stop]==='='?2:1));
      const end=big?walk(restBody,(s,k,x)=>'≤≥≠=∧∨↔→,;'.includes(x)||x==='+'&&/\s/.test(s[k-1]||'')||x==='-'&&/\s/.test(s[k-1]||'')||x==='e'&&word(s,k,'else')):-1;
      freeNames(end<0?restBody:restBody.slice(0,end),found,child,level+1);
      if(end>=0)freeNames(restBody.slice(end+1),found,bound,level+1);
      return found;
    }
    add(text.slice(from));return found;
  }
  function variablesFor(scope,groups,type,value,kind,fields){
    if(!scope.variables.length)return [];
    const direct=new Set(groups.flatMap(g=>g.names));
    // A nested section may introduce new objects named P, S or H. Its
    // assumptions apply to the new objects. Keep the outer names available
    // again when that section ends, without repeating them in this context.
    const visible=[],hidden=new Set(direct);
    for(let j=scope.variables.length-1;j>=0;j--){
      const g=scope.variables[j],keep=g.names.filter(k=>!hidden.has(k));
      if(keep.length||!g.names.length){
        if(!g.classLike||!(g.type.match(names)||[]).some(k=>hidden.has(k)))
          visible.push(keep.length===g.names.length?g:{...g,names:keep});
      }
      for(const k of g.names)if(k!=='_')hidden.add(k);
    }
    visible.reverse();
    const needed=freeNames(type);
    for(const g of groups){freeNames(g.type,needed);freeNames(g.defaultValue,needed)}
    if(!['theorem','lemma','axiom','example'].includes(kind)){
      if(fields.length){
        const parts=new Set(direct);
        for(const field of fields){
          const hidden=new Set(parts);
          for(const group of field.groups){
            freeNames(group.type,needed,hidden);
            group.names.forEach(key=>hidden.add(key));
          }
          freeNames(field.type,needed,hidden);
          freeNames(field.value,needed,hidden);
          for(const key of field.name.split(/\s+/))parts.add(key);
        }
      }else freeNames(value,needed);
    }
    for(const k of direct)needed.delete(k);
    for(const k of scope.include)needed.add(k);
    for(const k of scope.omit)needed.delete(k);
    for(const b of groups)if(!b.type)b.names.forEach(k=>needed.add(k));
    const vars=new Set(visible.flatMap(g=>g.names));
    const chosen=new Set();
    for(let pass=0;pass<12;pass++){
      let changed=false;
      for(let j=visible.length-1;j>=0;j--){
        const b=visible[j];
        if(chosen.has(j)||b.names.some(k=>scope.omit.has(k)))continue;
        const depends=(b.type.match(names)||[]).filter(k=>vars.has(k));
        const asked=b.names.some(k=>needed.has(k));
        if(asked||(b.classLike&&depends.length&&depends.every(k=>needed.has(k)))||(b.classLike&&!depends.length&&!b.names.length)){
          chosen.add(j);changed=true;depends.forEach(k=>needed.add(k));
        }
      }
      if(!changed)break;
    }
    const selected=[];
    for(const j of [...chosen].sort((a,b)=>a-b)){
      const b=visible[j];
      if(!b.type)continue;
      const n=b.classLike?b.names:b.names.filter(k=>needed.has(k)&&!direct.has(k));
      if(!b.classLike&&!n.length)continue;
      selected.push({...b,names:n});
    }
    return selected;
  }
  function unprefix(command,kind,name){
    const pattern=kind==='class inductive'?'class\\s+inductive':kind;
    const re=new RegExp('(?:^|\\s)('+pattern+')(?=\\s|$)','u');
    const m=re.exec(command);
    if(!m)return {prefix:'',rest:command.trim(),rawName:name,missing:true};
    const prefix=command.slice(0,m.index).trim();
    let rest=command.slice(m.index+m[0].length).trimStart();
    if(kind==='instance'&&rest.startsWith('(priority')){
      const e=matchPair(rest);if(e>=0)rest=rest.slice(e+1).trimStart();
    }
    let rawName=name;
    if(kind==='alias'&&rest.startsWith('⟨')){const e=matchPair(rest);if(e>=0)rawName=rest.slice(0,e+1)}
    if(rawName&&rest.startsWith(rawName))rest=rest.slice(rawName.length).trimStart();
    if(rest.startsWith('.{')){
      const end=matchPair(rest,1);if(end!==-1)rest=rest.slice(end+1).trimStart();
    }
    return {prefix,rest,rawName,missing:false};
  }
  function parseEntry(raw,kind,name,scope){
    const {prefix,rest,rawName,missing}=unprefix(raw,kind,name);
    const {groups,rest:tail}=binders(rest);
    for(const g of groups){
      if(!g.type&&g.names.length===1){
        const old=scope.variables.findLast(x=>x.names.includes(g.names[0])&&x.type);
        if(old)g.type=old.type;
      }
    }
    const cut=separate(tail);
    let aliasSource='',type=cut.head.replace(/^:\s*/,'').trim(),value=cut.value,sep=cut.sep;
    if(kind==='alias'){aliasSource=value.trim()||type;type=''}
    const isRecord=kind==='class'||kind==='structure';
    const isInductive=kind==='inductive'||kind==='class inductive';
    let parents='';
    if(isRecord){
      const e=walk(type,(s,i,c)=>c==='e'&&word(s,i,'extends'));
      if(e>=0){parents=type.slice(e+7).trim();type=type.slice(0,e).trim()}
    }
    const block=isRecord||isInductive||sep==='where';
    if(!sep&&isInductive&&type.includes('|')){
      const i=type.indexOf('|');value=type.slice(i);type=type.slice(0,i).trim();sep='where';
    }
    const fields=block?splitBlock(value,isInductive?'variants':'fields').flatMap(row=>{
      // A list of short fields such as k followed by k₀ can occupy one line.
      // Preserve the sequencing operators in proofs and in local definitions.
      if(isInductive){
        // An enumeration can put all its constructors on one line. Only
        // split a run of plain names, keeping bars in a result type intact.
        if(/^(?:\|\s*[\p{L}_][\p{L}\p{M}\p{N}_'′]*\s*){2,}$/u.test(row))
          return row.split('|').slice(1).map(part=>'| '+part.trim());
        return [row];
      }
      if(!row.includes(';'))return [row];
      const result=[];
      let text=row,hit;
      while((hit=/^([\p{L}_][\p{L}\p{M}\p{N}_'′]*)\s*;\s*/u.exec(text))){
        result.push(hit[1]);text=text.slice(hit[0].length);
      }
      if(text)result.push(text);
      return result;
    }).flatMap(raw=>{
      const b=binders(raw);
      if(!b.rest&&b.groups.length>1)return b.groups.map(g=>fieldParts(g.raw));
      const f=fieldParts(raw);
      // A structure literal may fill a field from a variable with the same name.
      if(!isRecord&&!isInductive&&f.name&&f.raw===f.name&&!f.type&&!f.value){
        f.value=f.name;f.pun=true;
      }
      return [f];
    }):[];
    const extra=scope.once.join('\n')+'\n'+prefix;
    const guard=extra.match(/\bif_missing\s+([^\s=]+)\s*=>/)?.[1]||'';
    const oneScope={...scope,include:new Set(scope.include),omit:new Set(scope.omit)};
    for(const [,op,keys] of extra.matchAll(/\b(include|omit)\s+([^;\n]+?)\s+in\b/g)){
      for(const key of keys.split(/\s+/)){
        oneScope[op].add(key);oneScope[op==='include'?'omit':'include'].delete(key);
      }
    }
    const context=variablesFor(oneScope,groups,type+' '+parents,value,kind,fields);
    const local=extra.matchAll(/\bvariable\s+([^;\n]+?)\s+in\b/g);
    for(const m of local){
      const tmp=binders(m[1]);
      for(const item of tmp.groups)if(item.type)context.push(item);
    }
    const ns=scope.namespace.filter(Boolean).join('.');
    const qualified=name.startsWith('_root_.')?name.slice(7):ns&&name?ns+'.'+name:name;
    const aux=!block&&value.includes('where')?cutAux(value):{body:value,parts:[]};
    const extraOpens=[];
    for(const [,s] of extra.matchAll(/(?:^|\n)\s*open\s+(.+?)\s+in\b/gu))extraOpens.push(...openedNames(s));
    return {name,qualified,namespace:ns,opened:extraOpens.length?[...scope.opened,...extraOpens]:scope.opened,kind,rawName,prefix,guard,groups,type,parents,sep,fields,context,
      value:aux.body.trim(),helpers:aux.parts,aliasSource,missing,isRecord,isInductive,block};
  }
  function openedNames(s){
    if(/^\s*scoped\b/.test(s))return [];
    const names=s.split(/\s+(?:hiding|renaming|in)\b|\(/u)[0].replaceAll('"','').trim().split(/\s+/);
    return names.filter(n=>/^[\p{L}_][\p{L}\p{M}\p{N}_'.]*$/u.test(n));
  }
  const directive=/^(?:(?:private|public|noncomputable|meta|protected|local|scoped|nonrec|partial|unsafe)\s+)*(p2m_\w+|irreducible_def|unseal|seal|grind_pattern|notation3|later_mathlib|newer_import|namespace|section|end|variable|variables|include|omit|open|set_option|attribute|initialize|universe|universes|export|notation|syntax|macro(?:_rules)?|elab(?:_rules)?|infixl?|infixr|prefix|postfix|deriving|example|new_file|run_cmd|#\w+|if_missing|suppress_compilation|register_option|mutual|declare_syntax_cat|alias|theorem|def|abbrev|instance|lemma|class|structure|opaque|axiom|inductive)(?=\s|$|:)/u;
  function parse(m,source,kinds){
    const lines=comments(source).split(/\r?\n/);
    const items=[],index=new Map(),examples=[],reexports=[];
    let lastItem=null;
    for(let j=0;j<m.headers.length;j++){
      const n=m.headers[j][0]-1;
      if(!index.has(n))index.set(n,[]);
      index.get(n).push(j);
    }
    const scope={variables:[],namespace:[],opened:[],omit:new Set(),include:new Set(),once:[]};
    const frames=[];
    function push(s){
      frames.push({v:scope.variables.length,inc:scope.include,omit:scope.omit,opened:scope.opened});
      scope.namespace.push(s);
      scope.include=new Set(scope.include);scope.omit=new Set(scope.omit);
    }
    function pop(){
      const old=frames.pop();if(!old)return;
      scope.variables.length=old.v;scope.namespace.pop();scope.opened=old.opened;scope.omit=old.omit;scope.include=old.inc;
    }
    const boundary=new Set();
    for(let i=0;i<lines.length;i++){
      if(index.has(i)){boundary.add(i);continue}
      const l=lines[i].trimStart();
      if(!l)continue;
      const t=stripAttrs(l);
      if(tier(lines[i])===0&&(directive.test(t)||l.startsWith('@['))||/^(?:namespace|section|end|variable|include|omit|deriving)\b/.test(t)&&tier(lines[i])<=2)boundary.add(i);
    }
    const steps=[...boundary];steps.push(lines.length);
    for(let z=0;z<steps.length-1;z++){
      const n=steps[z],stop=steps[z+1];
      const raw=lines.slice(n,stop).join('\n').trimEnd();
      if(index.has(n)){
        let end=stop;while(end>n&&!lines[end-1].trim())end--;
        for(const j of index.get(n)){
          const [ln,k,name]=m.headers[j];
          const e=parseEntry(raw,kinds[k],name,scope);
          items[j]=lastItem={...e,ln,end,ordinal:j+1,raw};
        }
        scope.once=[];
      }else{
        const command=stripAttrs(raw),hit=directive.exec(command),op=hit?.[1];
        const payload=hit?command.slice(hit[0].length).trim():'';
        const line=payload.split('\n')[0].trim();
        if(op==='example'||op==='irreducible_def'){
          let end=stop;while(end>n&&!lines[end-1].trim())end--;
          const name=op==='example'?'':(payload.match(/^(?:«[^»]+»|[^\s()[\]{}⦃⦄:]+)/u)?.[0]||'');
          const entry=parseEntry(raw,op,name,scope);
          examples.push(lastItem={...entry,ln:n+1,end,ordinal:m.headers.length+examples.length+1,raw});
          scope.once=[];
        }else if(op==='export'){
          const m=/^(\S+)\s*\(([^()]+)\)/u.exec(payload);
          if(m)reexports.push({line:n+1,scope:scope.namespace.filter(Boolean).join('.'),
            opened:scope.opened,origin:m[1],names:m[2].trim().split(/\s+/)});
        }else if(op==='namespace'){for(const bit of line.split(/\s+/)[0].split('.'))push(bit)}
        else if(op==='section'||op==='mutual')push('');
        else if(op==='end'){const n=line?line.split(/\s+/)[0].split('.').length:1;for(let j=0;j<n;j++)pop()}
        else if(op==='variable'||op==='variables'){
          const group=binders(payload);
          if(group.rest==='in')scope.once.push(command);
          else scope.variables.push(...group.groups.filter(b=>b.type));
        }else if(op==='open'||op==='p2m_open'){
          if(/\bin\s*$/.test(payload))scope.once.push(command);
          else scope.opened=[...new Set([...scope.opened,...openedNames(payload)])];
        }else if(op==='new_file'){
          scope.opened=[];scope.once=[];
        }else if(op==='include'||op==='omit'){
          if(/\bin\s*$/.test(payload))scope.once.push(command);
          else for(const k of payload.split(/\s+/)){
            scope[op].add(k);scope[op==='include'?'omit':'include'].delete(k);
          }
        }else if(op==='if_missing'||raw.includes('@['))scope.once.push(raw);
        else if(op==='deriving'&&lastItem)lastItem.deriving=line;
      }
    }
    return {items,examples,reexports};
  }
  // For bare applications, a proposition and a data structure require
  // different English. Use an explicit codomain before guessing by spelling.
  function resultSort(e){
    if(!e||e.kind==='instance'||e.kind==='example'||e.kind==='alias'||e.kind==='lemma'||e.kind==='theorem')return 0;
    if(e.type==='Prop')return 1;
    if(e.isRecord||/^(?:Type|Sort)(?:[ .{*]|$)/.test(e.type)&&!e.type.includes('→'))return -1;
    return 0;
  }
  return {parse,parseEntry,freeNames,resultSort,binders,walk,word,split,matchPair,splitBlock,fieldParts,separate,white,comments,stripAttrs};
})();
