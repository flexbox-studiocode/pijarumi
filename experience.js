(() => {
  'use strict';
  const $=s=>document.querySelector(s),toggle=$('#sidebar-toggle');
  let compact=false;try{compact=localStorage.getItem('pijarumi-club-nav')==='compact';}catch{}
  function navigation(){document.documentElement.dataset.clubNav=compact?'compact':'full';toggle.setAttribute('aria-expanded',String(!compact));toggle.setAttribute('aria-label',compact?'Perluas navigasi desktop':'Ringkas navigasi desktop');}
  toggle.addEventListener('click',()=>{compact=!compact;try{localStorage.setItem('pijarumi-club-nav',compact?'compact':'full');}catch{}navigation();});
  document.querySelectorAll('.sidebar .nav-item').forEach(button=>{const label=button.textContent.trim();button.setAttribute('aria-label',label);button.setAttribute('title',label);});
  navigation();
  
  function overview(){
    const account=window.pijarumi.getAccount(),summary=window.PijarumiProgress.summary(window.pijarumi.getLedger());
    const d=new Date(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    $('#club-lessons-count').textContent=summary.completed.length+' / '+window.pijarumi.getLessons().length;
    $('#club-daily-status').textContent=(Number(summary.days[day])||0)+' XP';
    let saved=null;try{saved=JSON.parse(localStorage.getItem(window.PijarumiAdventureCore.keyFor(account))||'null');}catch{}
    const progress=window.PijarumiAdventureCore.summary(saved,window.PijarumiAdventureContent);$('#club-adventure-count').textContent=progress.completed+' / '+progress.total;
  }
  window.addEventListener('pijarumi:progress',overview);window.addEventListener('pijarumi:adventure',overview);window.addEventListener('hashchange',overview);overview();
  const reading=$('#club-reading-size');let large=false;try{large=localStorage.getItem('pijarumi-club-reading')==='large';}catch{}
  function readingSize(){document.documentElement.dataset.clubReading=large?'large':'normal';reading.setAttribute('aria-pressed',String(large));reading.setAttribute('aria-label',large?'Kembalikan ukuran teks petualangan':'Perbesar teks petualangan');}
  reading.addEventListener('click',()=>{large=!large;try{localStorage.setItem('pijarumi-club-reading',large?'large':'normal');}catch{}readingSize();});readingSize();
  function route(){document.documentElement.dataset.clubPage=location.hash.slice(1)||'belajar';}window.addEventListener('hashchange',route);route();
  // EXPERIENCE_FEATURES
})();
