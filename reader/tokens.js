'use strict';
// Shared by the offline indexer and the browser, including non-Latin names.
const WordSearch=(()=>{
  function words(text){
    return text.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu)||[];
  }
  function bucket(term,n){
    let h=0;
    for(let p=0;p<term.length;p++)h=(Math.imul(h,31)+term.charCodeAt(p))>>>0;
    return h%n;
  }
  return {words,bucket};
})();
