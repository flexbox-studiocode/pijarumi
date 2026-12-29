(() => {
  'use strict';
  const $=selector=>document.querySelector(selector),host=$('#login-companion'),art=$('#login-lumi-art'),note=$('#login-lumi-note'),button=$('#login-greet'),content=$('#auth-content');
  if(!host||!art||!note||!button||!content||!window.PijarumiMascots)return;
  art.innerHTML=window.PijarumiMascots.render('lumi');host.hidden=false;
  const messages={login:'Hai, aku Lumi. Yuk, lanjut belajar!',signup:'Mulai dari satu langkah. Aku temani.',reset:'Kita bantu kamu kembali belajar.',recovery:'Satu langkah lagi untuk kembali.',verify:'Cek tautan di emailmu, lalu kita mulai.'};
  const greetings=['Sedikit belajar hari ini juga berarti.','Mulai dari yang paling mudah, yuk.','Aku siap menemanimu belajar.'];let greeting=0;
  function update(){const mode=content.getAttribute('data-auth-mode');note.textContent=content.getAttribute('data-auth-entry-role')==='teacher'&&['login','signup'].includes(mode)?'Siap bantu kelasmu belajar!':messages[mode]||messages.login;}
  button.addEventListener('click',()=>{note.textContent=greetings[greeting++%greetings.length];});
  const observer=new MutationObserver(update);observer.observe(content,{attributes:true,attributeFilter:['data-auth-mode','data-auth-entry-role']});update();
})();
