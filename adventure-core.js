(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PijarumiAdventureCore=factory();})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  const collections={lesson:'lessons',dialogue:'dialogues',story:'stories'};
  const items=(content)=>Object.entries(collections).flatMap(([type,key])=>content[key].map(item=>({...item,type,key:type+':'+item.id})));
  const keyFor=account=>'pijarumi-adventure-v1:'+encodeURIComponent(account);
  function clean(raw,content){
    const result={scores:{}};if(!raw||typeof raw!=='object')return result;
    for(const item of items(content)){const score=raw.scores?.[item.key];if(Number.isInteger(score)&&score>=0&&score<=item.questions.length)result.scores[item.key]=score;}
    return result;
  }
  const passed=(score,total)=>Number.isInteger(total)&&total>0&&Number.isInteger(score)&&score<=total&&score>=Math.ceil(total*2/3);
  function record(state,type,id,score,content){
    const next=clean(state,content),item=items(content).find(item=>item.type===type&&item.id===id);
    if(item&&Number.isInteger(score)&&score>=0&&score<=item.questions.length)next.scores[item.key]=Math.max(next.scores[item.key]??0,score);
    return next;
  }
  function summary(state,content){
    const safe=clean(state,content),all=items(content);
    const ranks=content.levels.map(level=>{const activities=all.filter(item=>item.level===level.id);const completed=activities.filter(item=>passed(safe.scores[item.key],item.questions.length)).length;return {...level,completed,total:activities.length,done:activities.length>0&&completed===activities.length};});
    const current=Math.max(0,ranks.findIndex(rank=>!rank.done));
    const allDone=ranks.every(rank=>rank.done);
    const next=all.find(item=>item.level===ranks[allDone?ranks.length-1:current].id&&!passed(safe.scores[item.key],item.questions.length))||all[0];
    return {ranks,current:allDone?ranks.length-1:current,allDone,completed:ranks.reduce((n,r)=>n+r.completed,0),total:all.length,next};
  }
  return {items,keyFor,clean,passed,record,summary};
});
