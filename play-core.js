(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PijarumiPlay=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  function shuffle(items,rng=Math.random){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
  function createMatch(pairs,rng=Math.random){return {cards:shuffle(pairs.flatMap(([en,id],pair)=>[{id:`${pair}-en`,pair,language:'en',text:en},{id:`${pair}-id`,pair,language:'id',text:id}]),rng),selected:[],matched:[],attempts:0,mismatch:false};}
  function pick(state,id){
    const card=state.cards.find(c=>c.id===id);
    if(!card||state.matched.includes(id))return 'ignored';
    if(state.mismatch){state.selected=[];state.mismatch=false;}
    if(state.selected.includes(id))return 'ignored';
    state.selected.push(id);
    if(state.selected.length<2)return 'selected';
    state.attempts++;
    const [a,b]=state.selected.map(key=>state.cards.find(c=>c.id===key));
    if(a.pair===b.pair&&a.language!==b.language){state.matched.push(...state.selected);state.selected=[];return state.matched.length===state.cards.length?'complete':'match';}
    state.mismatch=true;return 'mismatch';
  }
  function sentenceCorrect(expected,answer){return expected.length===answer.length&&expected.every((word,i)=>word===answer[i]);}
  return {shuffle,createMatch,pick,sentenceCorrect};
});
