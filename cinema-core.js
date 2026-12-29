(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PijarumiCinemaCore=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 'use strict';
 function create({durations,now=()=>Date.now(),schedule=setTimeout,cancel=clearTimeout,onChange=()=>{},onScene=()=>{}}){
  if(!Array.isArray(durations)||!durations.length||!durations.every(n=>Number.isFinite(n)&&n>=1000&&n<=120000))throw Error('Invalid film timing');
  let index=0,elapsed=0,started=0,status='paused',timer=null,held=false,destroyed=false;
  const state=()=>({index,elapsed,status,held,total:durations.length,duration:durations[index],progress:(durations.slice(0,index).reduce((a,b)=>a+b,0)+elapsed)/durations.reduce((a,b)=>a+b,0)});
  const clear=()=>{if(timer!==null)cancel(timer);timer=null;};
  const emit=()=>onChange(state());
  function scene(){onScene(state());emit();}
  function advance(){clear();held=false;if(index===durations.length-1){elapsed=durations[index];status='ended';emit();return;}index++;elapsed=0;started=now();scene();if(status==='playing')tick();}
  function tick(){clear();if(destroyed||status!=='playing')return;elapsed=Math.min(durations[index],Math.max(0,now()-started));if(elapsed>=durations[index]&&!held){advance();return;}emit();timer=schedule(tick,150);}
  return {state,play(){if(destroyed||status==='playing')return;if(status==='ended'){index=0;elapsed=0;}status='playing';started=now()-elapsed;scene();tick();},pause(){if(destroyed)return;if(status==='playing')elapsed=Math.min(durations[index],Math.max(0,now()-started));status=status==='ended'?'ended':'paused';held=false;clear();emit();},seek(next){if(destroyed||!Number.isInteger(next)||next<0||next>=durations.length)return;clear();index=next;elapsed=0;held=false;if(status==='ended')status='paused';started=now();scene();if(status==='playing')tick();},hold(value){if(destroyed)return;held=value===true;if(!held&&status==='playing'&&elapsed>=durations[index])advance();else emit();},destroy(){clear();destroyed=true;status='paused';held=false;}};
 }
 return {create};
});
