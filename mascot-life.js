(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.PijarumiMascotLife=api;api.mount(root.document,root);}})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  function mount(doc,win){
    const actors=new Set(),visible=new Set(),reactions=new Map(),frames=new Map();
    const media=win.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced=()=>media.matches||doc.documentElement.dataset.pijarumiMotion==='reduce';
    const eligible=el=>el.matches?.('.character-art')&&!el.closest('.adventure-card,.cast-member')&&el.closest('.hero-art,.companion-stage,.adventure-home,.reader-character,.dialogue-stage,.story-scene,.login-companion');
    function sync(){const dialogs=[...doc.querySelectorAll('dialog[open]')],top=dialogs[dialogs.length-1];const allowed=!doc.hidden&&!reduced();for(const el of actors)el.dataset.alive=String(allowed&&visible.has(el)&&el.isConnected&&(!top||top.contains(el)));}
    const observer=win.IntersectionObserver?new win.IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting&&entry.intersectionRatio>0)visible.add(entry.target);else visible.delete(entry.target);}sync();},{threshold:[0,.15]}):null;
    function add(el){if(!eligible(el)||actors.has(el))return;actors.add(el);el.dataset.alive='false';observer?.observe(el);}
    function scan(node){if(node.nodeType!==1)return;add(node);node.querySelectorAll?.('.character-art').forEach(add);}
    doc.querySelectorAll('.character-art').forEach(add);
    const changes=new win.MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes||[])scan(node);for(const el of actors){if(!el.isConnected){observer?.unobserve(el);actors.delete(el);visible.delete(el);}}sync();});
    changes.observe(doc.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
    const preferences=new win.MutationObserver(sync);preferences.observe(doc.documentElement,{attributes:true,attributeFilter:['data-pijarumi-motion']});
    function react(event){const button=event.target.closest?.('#hero-greet,#adventure-greet,#adventure-heading-greet,#login-greet');if(!button||reduced())return;win.clearTimeout(reactions.get(button));if(frames.has(button))win.cancelAnimationFrame(frames.get(button));button.classList.remove('is-waving');frames.set(button,win.requestAnimationFrame(()=>{frames.delete(button);if(!doc.hidden){button.classList.add('is-waving');reactions.set(button,win.setTimeout(()=>{button.classList.remove('is-waving');reactions.delete(button);},1000));}}));}
    doc.addEventListener('visibilitychange',sync);doc.addEventListener('click',react);win.addEventListener('hashchange',sync);media.addEventListener?.('change',sync);sync();
    return {sync,destroy(){observer?.disconnect();changes.disconnect();preferences.disconnect();doc.removeEventListener('visibilitychange',sync);doc.removeEventListener('click',react);win.removeEventListener('hashchange',sync);media.removeEventListener?.('change',sync);for(const id of frames.values())win.cancelAnimationFrame(id);for(const id of reactions.values())win.clearTimeout(id);for(const el of actors)el.dataset.alive='false';actors.clear();visible.clear();frames.clear();reactions.clear();}};
  }
  return {mount};
});
