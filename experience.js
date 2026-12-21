(() => {
  'use strict';
  const $=s=>document.querySelector(s),toggle=$('#sidebar-toggle');
  let compact=false;try{compact=localStorage.getItem('pijarumi-club-nav')==='compact';}catch{}
  function navigation(){document.documentElement.dataset.clubNav=compact?'compact':'full';toggle.setAttribute('aria-expanded',String(!compact));toggle.setAttribute('aria-label',compact?'Perluas navigasi desktop':'Ringkas navigasi desktop');}
  toggle.addEventListener('click',()=>{compact=!compact;try{localStorage.setItem('pijarumi-club-nav',compact?'compact':'full');}catch{}navigation();});
  document.querySelectorAll('.sidebar .nav-item').forEach(button=>{const label=button.textContent.trim();button.setAttribute('aria-label',label);button.setAttribute('title',label);});
  navigation();
  // EXPERIENCE_FEATURES
})();
