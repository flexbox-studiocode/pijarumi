const {test}=require('node:test'),assert=require('node:assert/strict');
const {mount}=require('../mascot-life.js'),art=require('../mascots.js');
function setup({intersection=true}={}){
 const events={},windowEvents={},observers=[],mutations=[];const media={matches:false,addEventListener:(n,fn)=>events.media=fn,removeEventListener(){}};
 const actor=(catalogue=false)=>({nodeType:1,dataset:{},isConnected:true,matches:s=>s==='.character-art',closest:s=>s==='.adventure-card,.cast-member'?(catalogue?{}:null):{},querySelectorAll:()=>[]});
 const hero=actor(),card=actor(true);let modal=null;
 const doc={hidden:false,body:{},documentElement:{dataset:{pijarumiMotion:'full'}},querySelectorAll:s=>s==='dialog[open]'?(modal?[modal]:[]):[hero,card],addEventListener:(n,fn)=>events[n]=fn,removeEventListener(){}};
 const win={matchMedia:()=>media,MutationObserver:class{constructor(fn){this.callback=fn;mutations.push(this);}observe(){}disconnect(){this.disconnected=true;}},addEventListener:(n,fn)=>windowEvents[n]=fn,removeEventListener(){},clearTimeout(){},cancelAnimationFrame(){}};
 if(intersection)win.IntersectionObserver=class{constructor(fn){this.callback=fn;this.nodes=[];observers.push(this);}observe(n){this.nodes.push(n);}unobserve(n){this.nodes=this.nodes.filter(x=>x!==n);}disconnect(){this.disconnected=true;}};
 const frames=new Map(),timers=new Map(),classes=new Set();let seq=0;
 win.requestAnimationFrame=fn=>{frames.set(++seq,fn);return seq;};win.cancelAnimationFrame=id=>frames.delete(id);
 win.setTimeout=fn=>{timers.set(++seq,fn);return seq;};win.clearTimeout=id=>timers.delete(id);
 const button={dataset:{},isConnected:true,querySelector:()=>hero,classList:{add:c=>classes.add(c),remove:(...cs)=>cs.forEach(c=>classes.delete(c))}};
 const life=mount(doc,win);return {hero,card,doc,media,events,observers,mutations,life,button,classes,frames,timers,
 click(){events.click({target:{closest:()=>button}});},flush(){const queued=[...frames.values()];frames.clear();queued.forEach(fn=>fn());},finish(){[...timers.values()].forEach(fn=>fn());},intersect(visible){observers[0].callback([{target:hero,isIntersecting:visible,intersectionRatio:visible?1:0}]);},modal(value){modal=value;life.sync();}};
}
test('only visible priority companions animate; catalogue artwork is never observed',()=>{const f=setup();assert.equal(f.hero.dataset.alive,'false');assert.deepEqual(f.observers[0].nodes,[f.hero]);assert.equal(f.card.dataset.alive,undefined);f.intersect(true);assert.equal(f.hero.dataset.alive,'true');f.intersect(false);assert.equal(f.hero.dataset.alive,'false');});
test('background pages and open dialogs pause covered companions',()=>{const f=setup();f.intersect(true);f.doc.hidden=true;f.events.visibilitychange();assert.equal(f.hero.dataset.alive,'false');f.doc.hidden=false;f.events.visibilitychange();assert.equal(f.hero.dataset.alive,'true');f.modal({contains:()=>false});assert.equal(f.hero.dataset.alive,'false');f.modal({contains:()=>true});assert.equal(f.hero.dataset.alive,'true');});
test('system and in-app reduced motion override visibility',()=>{const f=setup();f.intersect(true);f.media.matches=true;f.events.media();assert.equal(f.hero.dataset.alive,'false');f.media.matches=false;f.doc.documentElement.dataset.pijarumiMotion='reduce';f.mutations[1].callback([]);assert.equal(f.hero.dataset.alive,'false');});
test('removing a companion releases the intersection subscription',()=>{const f=setup();f.intersect(true);f.hero.isConnected=false;f.mutations[0].callback([{addedNodes:[]}]);assert.equal(f.observers[0].nodes.length,0);});
test('older browsers remain static and teardown releases every observer',()=>{const f=setup({intersection:false});assert.equal(f.hero.dataset.alive,'false');f.life.destroy();assert.ok(f.mutations.every(x=>x.disconnected));});
test('SVG artwork keeps isolated wing/antenna groups and rejects untrusted character identifiers',()=>{const lumi=art.render('lumi');assert.match(lumi,/mascot-wing-left/);assert.match(lumi,/mascot-wing-right/);assert.match(lumi,/mascot-antennae/);assert.match(art.render('nara'),/character-nara/);assert.match(art.render('bimo'),/character-bimo/);assert.ok(!art.render('\" onclick=\"alert(1)').includes('onclick'));assert.match(art.render('lumi','thinking'),/data-mood="thinking"/);});

test('touch reactions alternate wave and curious, finish cleanly and never queue duplicate frames',()=>{
 const f=setup();f.intersect(true);f.click();f.flush();assert.equal(f.button.dataset.lumiReaction,'wave');assert.ok(f.classes.has('is-waving'));assert.equal(f.timers.size,1);
 f.finish();assert.equal(f.button.dataset.lumiReaction,undefined);assert.equal(f.classes.size,0);assert.equal(f.timers.size,0);
 f.click();f.flush();assert.equal(f.button.dataset.lumiReaction,'curious');assert.ok(f.classes.has('is-curious'));
 f.click();f.click();assert.equal(f.frames.size,1);assert.equal(f.timers.size,0);f.flush();assert.equal(f.timers.size,1);
});
test('hidden, covered, offscreen and reduced-motion companions cancel current gestures immediately',()=>{
 for(const pause of [f=>{f.doc.hidden=true;f.events.visibilitychange();},f=>f.modal({contains:()=>false}),f=>f.intersect(false),f=>{f.media.matches=true;f.events.media();}]){
  const f=setup();f.intersect(true);f.click();f.flush();pause(f);assert.equal(f.classes.size,0);assert.equal(f.timers.size,0);assert.equal(f.button.dataset.lumiReaction,undefined);f.click();assert.equal(f.frames.size,0);
 }
});
test('pending and active gestures are released during teardown and preference changes',()=>{
 const f=setup();f.intersect(true);f.click();f.life.destroy();assert.equal(f.frames.size,0);assert.equal(f.classes.size,0);
 const g=setup();g.intersect(true);g.click();g.flush();g.doc.documentElement.dataset.pijarumiMotion='reduce';g.mutations[1].callback([]);assert.equal(g.classes.size,0);assert.equal(g.timers.size,0);
});
