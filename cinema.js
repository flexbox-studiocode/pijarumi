(() => {
 'use strict';
 const films=window.PijarumiFables?.films,core=window.PijarumiCinemaCore;
 if(!films||!core)return;
 const $=s=>document.querySelector(s),escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const dialog=$('#cinema-dialog'),stage=$('#cinema-stage');
 const coverPhoto={'hare-tortoise':'rabbit','lion-mouse':'lion','ant-grasshopper':'grasshopper'};
 const eye='<g fill="#303d32"><circle cx="85" cy="85" r="4"/><circle cx="111" cy="85" r="4"/><path d="M90 101q8 8 16 0" fill="none" stroke="#303d32" stroke-width="3" stroke-linecap="round"/></g>';
 function animal(id){
  if(id==='hare'||id==='tortoise')return window.PijarumiMascots.render(id==='hare'?'nara':'bimo');
  const body=id==='lion'?'<ellipse fill="#c89343" cx="98" cy="143" rx="45" ry="34"/><path d="M57 157q-35-12-30-37" fill="none" stroke="#c89343" stroke-width="9" stroke-linecap="round"/><circle fill="#a96937" cx="98" cy="83" r="57"/><circle fill="#e8bf6c" cx="98" cy="85" r="39"/><circle fill="#f5dca0" cx="98" cy="103" r="16"/>':id==='mouse'?'<ellipse fill="#c6c8d6" cx="98" cy="144" rx="34" ry="30"/><circle fill="#bec3d2" cx="60" cy="57" r="26"/><circle fill="#bec3d2" cx="135" cy="57" r="26"/><circle fill="#efc5cd" cx="60" cy="57" r="16"/><circle fill="#efc5cd" cx="135" cy="57" r="16"/><circle fill="#d9dce5" cx="98" cy="88" r="43"/><path d="M130 155q55 10 37-24" fill="none" stroke="#c6a4be" stroke-width="5"/>':id==='ant'?'<g stroke="#7f577c" stroke-width="5" fill="none" stroke-linecap="round"><path d="m76 127-34 22m37-8-25 29m62-43 35 22m-36-8 26 29M85 55 72 35m39 20 14-20"/></g><ellipse fill="#a46c98" cx="98" cy="150" rx="29" ry="27"/><ellipse fill="#ac79a1" cx="98" cy="118" rx="23" ry="23"/><circle fill="#c893b7" cx="98" cy="80" r="35"/>':'<g stroke="#6c9a60" stroke-width="7" fill="none" stroke-linecap="round"><path d="m77 136-30 30 42-9m30-20 34 29-35-9M85 55 71 29m39 25 16-26"/></g><ellipse fill="#a3c981" cx="98" cy="137" rx="43" ry="25"/><path fill="#76ad70" d="m68 120 75 18-53 13Z"/><circle fill="#c3df9b" cx="98" cy="80" r="34"/>';
  return '<svg class="cinema-animal" viewBox="0 0 200 210" aria-hidden="true"><ellipse cx="98" cy="185" rx="45" ry="7" fill="#244132" opacity=".1"/><g class="cinema-animal-body">'+body+eye+'</g></svg>';
 }
 const scenery='<svg class="cinema-landscape" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="cinema-sky" width="800" height="450"/><circle cx="660" cy="74" r="35" fill="#f9e7a1"/><g fill="#fff" opacity=".7"><ellipse cx="155" cy="69" rx="65" ry="18"/><ellipse cx="207" cy="53" rx="45" ry="22"/><ellipse cx="484" cy="88" rx="72" ry="16"/></g><path fill="#c2d6a5" d="M0 225q160-130 322 12 235-171 478-29v242H0Z"/><path class="cinema-ground" d="M0 319q245-94 453 5 209-70 347-6v132H0Z"/><path fill="#e7d9af" d="M305 450q40-100 260-140l52 10q-228 56-211 130Z"/><g class="cinema-tree"><path stroke="#a68058" stroke-width="23" d="M119 321V159"/><ellipse cx="118" cy="146" rx="78" ry="78" fill="#86af78"/><ellipse cx="71" cy="187" rx="49" ry="58" fill="#8fbf81"/><ellipse cx="169" cy="186" rx="50" ry="58" fill="#99c68b"/></g><g fill="#f5d778"><circle cx="45" cy="385" r="5"/><circle cx="731" cy="365" r="5"/><circle cx="698" cy="399" r="5"/></g></svg>';
 const props={start:'<path d="M50 280V170m0 0h100l-20 30H50" stroke="#ae7659" fill="#eeb4a2" stroke-width="7"/>',finish:'<path d="M714 333V165m0 0h-100l20 32h80" stroke="#947058" fill="#f8e5a1" stroke-width="7"/><path d="m684 324 65 20m-75-8 65 20" stroke="#fff" stroke-width="6"/>',net:'<path d="M410 170h190l20 145H390Z" fill="#e6dfbf" fill-opacity=".25" stroke="#9e896e" stroke-width="6"/><path d="m410 190 190 100m-198-55 205 56m-180-120 130 145m-94-145 90 145m-41-145 46 145m-55-145-130 145m94-145-90 145" stroke="#9e896e" stroke-width="4"/>','loose-net':'<path d="m400 307 45-20 30 29 35-28 35 29 60-30" fill="none" stroke="#aa977b" stroke-width="6"/>',store:'<path d="M100 330V203h136v127Z" fill="#d5ad80"/><path d="m80 205 89-65 87 65" fill="#ad7857"/><path d="M150 330V250h48v80" fill="#8b654d"/><g fill="#ead58c"><ellipse cx="282" cy="326" rx="25" ry="15"/><ellipse cx="322" cy="335" rx="24" ry="14"/></g>',seeds:'<g fill="#d7b86d"><ellipse cx="280" cy="359" rx="10" ry="6"/><ellipse cx="325" cy="340" rx="10" ry="6"/><ellipse cx="380" cy="366" rx="10" ry="6"/></g>',snow:'<g fill="#fff" opacity=".8"><circle cx="145" cy="140" r="5"/><circle cx="316" cy="76" r="5"/><circle cx="602" cy="185" r="4"/><circle cx="721" cy="120" r="5"/><path d="M0 392q270-50 450 5 201-37 350-5v58H0Z"/></g>',flowers:'<g fill="#efb3b1"><circle cx="215" cy="355" r="7"/><circle cx="611" cy="374" r="7"/><circle cx="492" cy="400" r="7"/></g>',sleep:'<text x="220" y="160" fill="#70846c" font-size="30" font-family="sans-serif">z z</text>',path:''};
 $('#cinema-grid').innerHTML=films.map(f=>'<article class="fable-card '+f.color+'"><button type="button" class="fable-cover" data-watch-fable="'+f.id+'" aria-label="Tonton '+escape(f.title)+'"><img class="fable-photo" src="images/'+coverPhoto[f.id]+'.webp" width="900" height="675" alt="" loading="lazy" decoding="async"><span class="fable-play" aria-hidden="true">▶</span><span class="fable-duration">'+Math.ceil(f.scenes.reduce((n,s)=>n+s.duration,0)/1000)+' detik · 5 adegan</span></button><div class="fable-copy"><small>FABEL · '+escape(f.tag)+'</small><h2>'+escape(f.title)+'</h2><p lang="en">'+escape(f.englishTitle)+'</p><div><button type="button" class="primary" data-watch-fable="'+f.id+'">Tonton film</button><button type="button" class="text-button" data-read-fable="'+f.id+'">Baca & latihan</button></div></div></article>').join('');
 let active=null,player=null,voiceEpoch=0,voiceTimer=null,opener=null,narration='speechSynthesis' in window,language='id',translated=true,lastScene=-1,actorAnimations=[];
 function stopVoice(){voiceEpoch++;clearTimeout(voiceTimer);voiceTimer=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();window.pijarumiSound?.setSpeech(false);}
 function speakScene(scene){
  stopVoice();if(!narration||!player||player.state().status!=='playing')return;
  const token=voiceEpoch,text=scene[language],voice=new SpeechSynthesisUtterance(text);voice.lang=language==='id'?'id-ID':'en-GB';voice.rate=.84;
  player.hold(true);window.pijarumiSound?.setSpeech(true);
  function done(error){if(token!==voiceEpoch)return;clearTimeout(voiceTimer);voiceTimer=null;window.pijarumiSound?.setSpeech(false);if(error&&!['canceled','interrupted'].includes(error))$('#cinema-notice').textContent='Narasi belum tersedia. Film dan teks tetap bisa diikuti.';player?.hold(false);}
  voice.onend=()=>done();voice.onerror=e=>done(e.error);
  voiceTimer=setTimeout(()=>{if(token!==voiceEpoch)return;stopVoice();$('#cinema-notice').textContent='Narasi dijeda. Kamu tetap bisa mengikuti teks cerita.';player?.hold(false);},Math.min(45000,Math.max(22000,text.split(/\s+/).length*1200)));
  try{window.speechSynthesis.speak(voice);}catch{done('unavailable');}
 }
 function showScene(state){
  if(!active)return;const scene=active.scenes[state.index];
  if(lastScene===state.index){if(state.status==='playing')speakScene(scene);return;}
  const oldPositions=new Map([...stage.querySelectorAll('[data-cinema-actor]')].map(actor=>[actor,actor.style.transform||'translate(50%,80%)']));
  actorAnimations.forEach(a=>a.cancel());actorAnimations=[];
  stage.dataset.location=scene.location;stage.dataset.mood=scene.mood;
  $('#cinema-props').innerHTML=props[scene.prop]||'';
  for(const actor of stage.querySelectorAll('[data-cinema-actor]')){const point=scene.actors[actor.dataset.cinemaActor]||[50,80];const target='translate('+point[0]+'%,'+point[1]+'%)';actor.style.transform=target;
   const reduced=document.documentElement.dataset.pijarumiMotion==='reduce'||(!document.documentElement.dataset.pijarumiMotion&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
   if(lastScene>=0&&state.status==='playing'&&!reduced&&actor.animate)actorAnimations.push(actor.animate([{transform:oldPositions.get(actor)},{transform:target}],{duration:3500,easing:'ease-in-out',fill:'none'}));}
  $('#cinema-english').textContent=scene.en;$('#cinema-indonesian').textContent=scene.id;$('#cinema-indonesian').hidden=!translated;
  $('#cinema-scene-name').textContent='Adegan '+(state.index+1)+' dari '+state.total;$('#cinema-seek').value=String(state.index);
  lastScene=state.index;if(state.status==='playing')speakScene(scene);else stopVoice();
 }
 function update(state){
  if(!active)return;actorAnimations.forEach(a=>{if(state.status==='playing'&&a.playState!=='running')a.play();else if(state.status!=='playing'&&a.playState!=='paused')a.pause();});stage.dataset.playing=String(state.status==='playing');$('#cinema-progress').value=state.progress;
  $('#cinema-toggle').textContent=state.status==='playing'?'Jeda':state.status==='ended'?'Putar lagi':'Putar film';$('#cinema-toggle').setAttribute('aria-label',state.status==='playing'?'Jeda film':'Putar film');
  $('#cinema-prev').disabled=state.index===0;$('#cinema-next').disabled=state.index===state.total-1;$('#cinema-ending').hidden=state.status!=='ended';
  if(state.status==='ended')stopVoice();
 }
 function openFilm(id,button){
  const film=films.find(f=>f.id===id);if(!film)return;player?.destroy();stopVoice();active=film;opener=button;lastScene=-1;
  $('#cinema-title').textContent=film.title;$('#cinema-moral').textContent=film.moral;$('#cinema-notice').textContent='';$('#cinema-seek').max=String(film.scenes.length-1);
  stage.innerHTML=scenery+'<div class="cinema-actors">'+film.cast.map(id=>'<div class="cinema-actor" data-cinema-actor="'+id+'"><div class="cinema-character">'+animal(id)+'</div></div>').join('')+'</div><svg id="cinema-props" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true"></svg>';
  player=core.create({durations:film.scenes.map(s=>s.duration),onChange:update,onScene:showScene});showScene(player.state());update(player.state());if(!dialog.open)dialog.showModal();
 }
 document.addEventListener('click',event=>{const watch=event.target.closest('[data-watch-fable]'),read=event.target.closest('[data-read-fable]');if(watch)openFilm(watch.dataset.watchFable,watch);if(read)readStory(read.dataset.readFable);});
 function readStory(id){if(dialog.open)dialog.close();location.hash='petualangan';window.dispatchEvent(new CustomEvent('pijarumi:open-story',{detail:{id:'fable-'+id}}));}
 $('#cinema-toggle').addEventListener('click',()=>{if(!player)return;if(player.state().status==='playing'){player.pause();stopVoice();}else player.play();});
 const seek=index=>{if(!player)return;stopVoice();player.seek(index);};
 $('#cinema-prev').addEventListener('click',()=>{if(player)seek(player.state().index-1);});$('#cinema-next').addEventListener('click',()=>{if(player)seek(player.state().index+1);});
 $('#cinema-seek').addEventListener('input',event=>seek(Number(event.target.value)));
 $('#cinema-close').addEventListener('click',()=>dialog.close());
 $('#cinema-read').addEventListener('click',()=>{if(active)readStory(active.id);});
 $('#cinema-translation').addEventListener('click',()=>{translated=!translated;$('#cinema-translation').setAttribute('aria-pressed',String(translated));$('#cinema-indonesian').hidden=!translated;});
 $('#cinema-narration').disabled=!narration;$('#cinema-narration').setAttribute('aria-pressed',String(narration));
 $('#cinema-narration').addEventListener('click',()=>{narration=!narration;$('#cinema-narration').setAttribute('aria-pressed',String(narration));stopVoice();if(narration&&active&&player?.state().status==='playing')speakScene(active.scenes[player.state().index]);else player?.hold(false);});
 $('#cinema-language').addEventListener('change',event=>{language=event.target.value==='en'?'en':'id';stopVoice();if(active&&player?.state().status==='playing')speakScene(active.scenes[player.state().index]);});
 $('#cinema-fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(dialog.requestFullscreen)await dialog.requestFullscreen();else dialog.classList.toggle('cinema-expanded');}catch{$('#cinema-notice').textContent='Layar penuh belum tersedia di browser ini.';}});
 dialog.addEventListener('close',()=>{player?.destroy();player=null;active=null;stopVoice();actorAnimations.forEach(a=>a.cancel());actorAnimations=[];stage.replaceChildren();if(document.fullscreenElement===dialog)document.exitFullscreen?.().catch(()=>{});opener?.focus?.();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&player){player.pause();stopVoice();}});
 window.addEventListener('pijarumi:auth',()=>{if(!window.pijarumiAuth?.getUser()&&dialog.open)dialog.close();});
})();
