(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.pijarumiMotion==='reduce';
  document.addEventListener('click',event=>{if(!event.isTrusted||reduced())return;const button=event.target instanceof Element?event.target.closest('button'):null;if(!button||button.matches(':disabled,[aria-disabled="true"]'))return;button.classList.remove('native-tap');requestAnimationFrame(()=>button.classList.add('native-tap'));},true);
  document.addEventListener('animationend',event=>{if(event.animationName==='native-tap')event.target.classList.remove('native-tap');});
  const body=$('#adventure-body');
  if(body)new MutationObserver(()=>{const prose=body.querySelector('.adventure-prose');if(!prose||prose.dataset.chunked)return;prose.dataset.chunked='true';const parts=prose.textContent.split(/\n\s*\n/).filter(Boolean);if(parts.length<2)return;prose.textContent=parts[0];let anchor=prose;
    for(const part of parts.slice(1)){const details=document.createElement('details');details.className='native-reading-part';const summary=document.createElement('summary'),p=document.createElement('p'),colon=part.indexOf(':');summary.textContent=colon>0&&colon<100?part.slice(0,colon):'Penjelasan berikutnya';p.textContent=colon>0&&colon<100?part.slice(colon+1).trim():part;details.append(summary,p);anchor.after(details);anchor=details;}
  }).observe(body,{childList:true,subtree:true});
  function catalogue(){const content=window.PijarumiAdventureContent,library=window.PijarumiContent;if(!content||!library)return;$('#native-book-count').textContent=library.books.length+' buku · contoh & suara';$('#native-activity-count').textContent=window.PijarumiAdventureCore.items(content).length+' kegiatan · SD sampai kuliah';}
  window.addEventListener('pijarumi:content',catalogue);catalogue();
  // Reading a book may jump directly to its assessed module, without changing account state.
  document.addEventListener('pijarumi:practice',event=>{const item=window.PijarumiAdventureContent.lessons.find(l=>l.id===event.detail?.id);if(!item)return;location.hash='petualangan';window.dispatchEvent(new CustomEvent('pijarumi:open-practice',{detail:{id:item.id}}));});
})();
