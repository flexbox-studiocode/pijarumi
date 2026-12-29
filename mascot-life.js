(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.PijarumiMascotLife=api;api.mount(root.document,root);}})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  function mount(doc,win){
    const actors=new Set(),visible=new Set(),reactions=new Map(),frames=new Map(),turns=new WeakMap();
    const media=win.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced=()=>media.matches||doc.documentElement.dataset.pijarumiMotion==='reduce';
    const eligible=el=>el.matches?.('.character-art')&&!el.closest('.adventure-card,.cast-member')&&el.closest('.hero-art,.companion-stage,.adventure-home,.reader-character,.dialogue-stage,.story-scene,.login-companion,.quiz-companion,.adventure-feedback,.adventure-result,.result');
    function clearReaction(button){win.clearTimeout(reactions.get(button));if(frames.has(button))win.cancelAnimationFrame(frames.get(button));reactions.delete(button);frames.delete(button);button.classList.remove('is-waving','is-curious');delete button.dataset.lumiReaction;}
    function sync(){const dialogs=[...doc.querySelectorAll('dialog[open]')],top=dialogs[dialogs.length-1];const allowed=!doc.hidden&&!reduced();for(const el of actors)el.dataset.alive=String(allowed&&visible.has(el)&&el.isConnected&&(!top||top.contains(el)));for(const button of new Set([...reactions.keys(),...frames.keys()])){const actor=button.querySelector('.character-art');if(!allowed||!button.isConnected||actor?.dataset.alive!=='true')clearReaction(button);}}
    const observer=win.IntersectionObserver?new win.IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting&&entry.intersectionRatio>0)visible.add(entry.target);else visible.delete(entry.target);}sync();},{threshold:[0,.15]}):null;
    function add(el){if(!eligible(el)||actors.has(el))return;actors.add(el);el.dataset.alive='false';observer?.observe(el);}
    function scan(node){if(node.nodeType!==1)return;add(node);node.querySelectorAll?.('.character-art').forEach(add);}
    doc.querySelectorAll('.character-art').forEach(add);
    const changes=new win.MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes||[])scan(node);for(const el of actors){if(!el.isConnected){observer?.unobserve(el);actors.delete(el);visible.delete(el);}}sync();});
    changes.observe(doc.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
    const preferences=new win.MutationObserver(sync);preferences.observe(doc.documentElement,{attributes:true,attributeFilter:['data-pijarumi-motion']});
    function react(event){
      const button=event.target.closest?.('#hero-greet,#adventure-greet,#adventure-heading-greet,#login-greet');
      if(!button||reduced()||doc.hidden||!button.isConnected||button.querySelector('.character-art')?.dataset.alive!=='true')return;
      clearReaction(button);const turn=turns.get(button)||0,mood=turn%2?'curious':'wave';turns.set(button,turn+1);
      frames.set(button,win.requestAnimationFrame(()=>{frames.delete(button);if(doc.hidden||reduced()||!button.isConnected)return;button.dataset.lumiReaction=mood;button.classList.add(mood==='wave'?'is-waving':'is-curious');reactions.set(button,win.setTimeout(()=>clearReaction(button),1400));}));
    }
    doc.addEventListener('visibilitychange',sync);doc.addEventListener('click',react);win.addEventListener('hashchange',sync);media.addEventListener?.('change',sync);sync();
    return {sync,destroy(){observer?.disconnect();changes.disconnect();preferences.disconnect();doc.removeEventListener('visibilitychange',sync);doc.removeEventListener('click',react);win.removeEventListener('hashchange',sync);media.removeEventListener?.('change',sync);for(const button of new Set([...reactions.keys(),...frames.keys()]))clearReaction(button);for(const el of actors)el.dataset.alive='false';actors.clear();visible.clear();frames.clear();reactions.clear();}};
  }
  return {mount};
});
