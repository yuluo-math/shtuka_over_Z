'use strict';
(()=>{
  if(!document.createElement)return;
  const $=id=>document.getElementById(id),root=document.documentElement;
  const toggle=$('reading-toggle'),panel=$('reading-settings'),control=toggle.parentElement;
  const size=$('text-size'),down=$('font-down'),up=$('font-up');
  const spacing=$('line-spacing'),width=$('line-width');
  const storageKey='handbook:reading-v1';
  let scale=100;
  function apply(save=true){
    root.style.setProperty('--text-scale',scale/100);
    root.dataset.leading=spacing.value;
    root.dataset.measure=width.value;
    size.value=scale+'%';
    down.disabled=scale===80;
    up.disabled=scale===160;
    if(save)try{
      localStorage.setItem(storageKey,JSON.stringify({scale,spacing:spacing.value,width:width.value}));
    }catch{} // Private reading still works without persistent storage.
  }
  function restore(prefs){
    scale=Number.isInteger(prefs?.scale)&&prefs.scale>=80&&prefs.scale<=160&&prefs.scale%10===0?prefs.scale:100;
    for(const [select,value] of [[width,prefs?.width],[spacing,prefs?.spacing]]){
      select.value=Array.from(select.options).some(x=>x.value===value)?value:'normal';
    }
    apply(false);
  }
  function show(open,focus=false){
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    if(focus)toggle.focus({preventScroll:true});
  }
  let saved;
  try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
  restore(saved);
  toggle.onclick=()=>show(panel.hidden);
  $('reading-close').onclick=()=>show(false,true);
  for(const [button,step] of [[down,-10],[up,10]])button.onclick=()=>{
    scale=Math.max(80,Math.min(160,scale+step));
    apply();
    if(button.disabled)(button===up?down:up).focus({preventScroll:true});
  };
  spacing.onchange=width.onchange=()=>apply();
  $('reset-reading').onclick=()=>{restore();apply()};
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!panel.hidden){event.preventDefault();show(false,true)}
  });
  function outside(event){
    if(!panel.hidden&&!control.contains(event.target))show(false);
  }
  document.addEventListener('click',outside);
  document.addEventListener('focusin',outside);
  window.addEventListener('hashchange',()=>show(false));
})();
