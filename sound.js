(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const dialog=document.createElement('dialog');dialog.id='sound-dialog';dialog.className='native-sound-dialog';dialog.setAttribute('aria-labelledby','sound-title');
  dialog.innerHTML='<header><div><span class="section-kicker">SESUAI SUASANAMU</span><h2 id="sound-title">Suara & musik</h2></div><button type="button" class="round-close" aria-label="Tutup pengaturan suara">×</button></header><div class="native-sound-row"><span>Bunyi tombol<small>Sentuhan kecil saat memilih</small></span><button type="button" id="sound-effects" aria-pressed="true">Aktif</button></div><div class="native-sound-row"><span>Musik santai<small>Instrumental orisinal Pijarumi</small></span><button type="button" id="sound-music" aria-pressed="false">Nonaktif</button></div><label class="native-volume" for="sound-volume">Volume musik<input id="sound-volume" type="range" min="0" max="40" step="1" value="12"></label><p id="sound-status" role="status">Aktifkan musik kalau kamu ingin ditemani.</p>';
  document.body.append(dialog);
  const effects=$('#sound-effects'),music=$('#sound-music'),volume=$('#sound-volume'),status=$('#sound-status');
  let trigger=null;
  function render(state){effects.setAttribute('aria-pressed',String(state.effects));effects.textContent=state.effects?'Aktif':'Nonaktif';music.setAttribute('aria-pressed',String(state.music));music.textContent=state.music?'Aktif':'Nonaktif';volume.value=String(Math.round(state.volume*100));status.textContent=state.error||(state.music?(state.playing?'Musik sedang menemanimu.':'Musik dijeda saat suara pembelajaran diputar.'):'Aktifkan musik kalau kamu ingin ditemani.');document.querySelectorAll('[data-sound-settings]').forEach(b=>{b.dataset.playing=String(state.playing);b.setAttribute('aria-expanded',String(dialog.open));});}
  const safeStorage={getItem(key){return localStorage.getItem(key);},setItem(key,value){localStorage.setItem(key,value);}};
  const controller=window.PijarumiSoundCore.create({audio:src=>new Audio(src),storage:safeStorage,onChange:render,now:()=>performance.now()});
  window.pijarumiSound=controller;
  document.querySelectorAll('[data-sound-settings]').forEach(button=>button.addEventListener('click',()=>{trigger=button;dialog.showModal();render(controller.state());}));
  dialog.querySelector('.round-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{render(controller.state());trigger?.focus();});
  effects.addEventListener('click',()=>{controller.setEffects(!controller.state().effects);if(controller.state().effects)controller.tap();});
  music.addEventListener('click',()=>controller.setMusic(!controller.state().music));
  volume.addEventListener('input',()=>controller.setVolume(Number(volume.value)/100));
  document.addEventListener('visibilitychange',()=>controller.setVisible(!document.hidden));
  const speechSelector='[data-pronounce],[data-speak],[data-adventure-speak],.sound-button,.listen-example';
  let speechTimer=null;
  function awaitSpeech(){clearTimeout(speechTimer);controller.setSpeech(true);let seen=false,waiting=0;
    function check(){const speaking=Boolean(window.speechSynthesis?.speaking||window.speechSynthesis?.pending);seen=seen||speaking;if(speaking||(!seen&&waiting++<5)){speechTimer=setTimeout(check,150);return;}speechTimer=null;controller.setSpeech(false);}speechTimer=setTimeout(check,150);
  }
  document.addEventListener('click',event=>{if(!event.isTrusted)return;const target=event.target instanceof Element?event.target.closest('button,a[href],summary,input[type="checkbox"],input[type="radio"]'):null;if(!target||target.matches(':disabled,[aria-disabled="true"]'))return;
    if(target.closest(speechSelector))awaitSpeech();
    controller.interact();if(target!==effects)controller.tap();
  },true);
  // Hide/show is independent of authentication; no automatic login or mail is involved.
  controller.setVisible(!document.hidden);render(controller.state());
})();
