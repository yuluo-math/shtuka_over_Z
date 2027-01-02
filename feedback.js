// The form lives outside the replaceable reader. Keep unfinished comments in
// this tab only and associate them with the page on which they were written.
const ReaderFeedback=(()=>{
  const form=document.getElementById('feedback-form');
  if(!form?.elements)return {page(){}};
  const get=name=>document.getElementById('feedback-'+name);
  const topic=get('topic'), reference=get('reference'), comment=get('comment');
  const status=get('status'), manual=get('manual'), report=get('report'), copy=get('copy');
  const drafts=new Map();
  const site='https://yuluo-math.github.io/shtuka_over_Z/';
  let current='',version=0;
  // Without JavaScript the native form still sends a short title and body.
  topic.removeAttribute('name');
  comment.removeAttribute('name');
  function field(name){
    const input=document.createElement('input');
    input.type='hidden';
    input.name=name;
    form.append(input);
    return input;
  }
  const title=field('title'),body=field('body');
  copy.hidden=false;
  function changed(){
    version++;
    status.textContent='';
    comment.setCustomValidity('');
    manual.hidden=true;
    title.value=body.value=report.value='';
  }
  function page(id,caption){
    if(current===id)return;
    if(current){
      if(reference.value||comment.value||topic.selectedIndex>0){
        drafts.set(current,[topic.selectedIndex,reference.value,comment.value]);
      }else drafts.delete(current);
    }
    current=id;
    [topic.selectedIndex,reference.value,comment.value]=drafts.get(id)||[0,'',''];
    get('page').textContent=caption||id;
    changed();
  }
  function prepare(){
    const text=comment.value.trim(), ref=reference.value.trim();
    if(!text){
      comment.setCustomValidity('Please describe the issue or suggestion.');
      comment.reportValidity();
      return false;
    }
    const address=/^[a-zA-Z0-9._-]{1,120}$/.test(current)?current:'home';
    const tag=/^(?:X\d{6}N\d{5}(?:F\d+)?|E\d{6}L\d{6}|G\d{3})$/i.test(ref)?ref.toUpperCase():'';
    title.value='[Feedback] '+topic.value+' · '+(ref||address);
    const lines=[text,'','Page: '+site+'#'+address];
    if(ref)lines.push('Passage: '+(tag?site+'#'+tag:ref));
    body.value=lines.join('\n');
    return true;
  }
  function showReport(message){
    report.value=title.value+'\n\n'+body.value;
    manual.querySelector('a').href=form.action+'?'+new URLSearchParams({title:title.value});
    manual.hidden=false;
    report.focus();
    report.select();
    status.textContent=message;
  }
  form.addEventListener('input',changed);
  form.addEventListener('submit',event=>{
    if(!prepare()){event.preventDefault();return}
    const params=new URLSearchParams({title:title.value,body:body.value});
    // Count the encoded form, including multibyte text, before opening a URL.
    if(form.action.length+params.toString().length>6000){
      event.preventDefault();
      showReport('This report is long. Copy it below and paste it into a new issue.');
    }
  });
  copy.addEventListener('click',async()=>{
    if(!prepare())return;
    const when=version;
    try{
      await navigator.clipboard.writeText(title.value+'\n\n'+body.value);
      if(when===version)status.textContent='Report copied.';
    }catch{
      if(when===version)showReport('Copy the selected report manually.');
    }
  });
  return {page};
})();
