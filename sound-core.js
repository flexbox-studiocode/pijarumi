(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PijarumiSoundCore=factory();})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  function clean(raw){return {effects:raw?.effects!==false,music:raw?.music===true,volume:typeof raw?.volume==='number'&&Number.isFinite(raw.volume)?Math.max(0,Math.min(.4,raw.volume)):.12};}
  function create({audio,storage,onChange=()=>{},now=()=>Date.now()}){
    const key='pijarumi-sound-v2';let settings;try{settings=clean(JSON.parse(storage.getItem(key)));}catch{settings=clean(null);}
    let music=null,pool=[],position=0,lastTap=-Infinity,gesture=false,visible=true,speech=false,playing=false,starting=false,revision=0,error='',musicFailed=false,effectsFailed=false;
    const state=()=>({...settings,playing,error});
    const emit=()=>onChange(state());
    const save=()=>{try{storage.setItem(key,JSON.stringify(settings));}catch{}};
    const allowed=()=>gesture&&visible&&!speech&&settings.music&&!musicFailed;
    function pause(){revision++;starting=false;music?.pause();playing=false;emit();}
    function getMusic(){if(!music){music=audio('audio/lumi-loop.mp3');music.loop=true;music.preload='none';music.volume=settings.volume;music.addEventListener('error',()=>{musicFailed=true;error='Musik belum tersedia. Kamu tetap bisa belajar.';pause();});}return music;}
    async function resume(){if(!allowed()||playing||starting)return;const track=getMusic(),token=++revision;starting=true;
      try{await track.play();if(token!==revision)return;if(!allowed()){pause();return;}playing=true;error='';emit();}
      catch{if(token===revision){playing=false;error='Ketuk Musik untuk memulai pemutaran.';emit();}}
      finally{if(token===revision)starting=false;}
    }
    function tap(){if(!settings.effects||!visible||effectsFailed)return;const time=now();if(time-lastTap<65)return;lastTap=time;
      if(!pool.length)pool=Array.from({length:3},()=>{const a=audio('audio/tap.mp3');a.preload='none';a.volume=.22;return a;});
      const cue=pool[position++%pool.length];try{cue.currentTime=0;Promise.resolve(cue.play()).catch(()=>{effectsFailed=true;error='Bunyi tombol belum tersedia.';emit();});}catch{effectsFailed=true;error='Bunyi tombol belum tersedia.';emit();}
    }
    return {state,tap,interact(){gesture=true;resume();},setMusic(value){settings.music=value===true;musicFailed=false;error='';save();if(!settings.music)pause();else{emit();resume();}},setEffects(value){settings.effects=value===true;effectsFailed=false;error='';save();emit();},setVolume(value){if(typeof value!=='number'||!Number.isFinite(value))return;settings.volume=Math.max(0,Math.min(.4,value));if(music)music.volume=settings.volume;save();emit();},setVisible(value){visible=value===true;if(!visible){for(const a of pool)a.pause();pause();}else resume();},setSpeech(value){speech=value===true;if(speech)pause();else resume();},stop(){gesture=false;pause();}};
  }
  return {clean,create};
});
