const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function harness(saved={}){
 const nodes={},handlers={},store=new Map(Object.entries(saved));
 function node(id){return nodes[id]||=( {textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,f){this[k]=f;}});}
 const root={dataset:{}},document={documentElement:root,querySelector:node,querySelectorAll:()=>[]};
 let account='first',completed=[0],xp=12;
 const window={pijarumi:{getAccount:()=>account,getLedger:()=>({}),getLessons:()=>[1,2,3,4,5]},PijarumiProgress:{summary:()=>({completed,days:{[new Date().getFullYear()+'-'+String(new Date().getMonth()+1).padStart(2,'0')+'-'+String(new Date().getDate()).padStart(2,'0')]:xp}})},PijarumiAdventureCore:{keyFor:a=>'adventure:'+a,summary:s=>({completed:s?.completed||0,total:30})},PijarumiAdventureContent:{},addEventListener:(k,f)=>{(handlers[k]||=[]).push(f);}};
 const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
 vm.runInNewContext(fs.readFileSync(require.resolve('../experience.js'),'utf8'),{document,window,localStorage,Date,location:{hash:'#belajar'}});
 return{nodes,root,store,switchAccount(){account='second';completed=[];xp=0;for(const f of handlers['pijarumi:progress'])f();}};
}
test('desktop navigation and reader size restore persisted preferences and toggle accessible state',()=>{
 const h=harness({'pijarumi-club-nav':'compact','pijarumi-club-reading':'large'});
 assert.equal(h.root.dataset.clubNav,'compact');assert.equal(h.nodes['#sidebar-toggle'].attrs['aria-expanded'],'false');
 h.nodes['#sidebar-toggle'].click();assert.equal(h.store.get('pijarumi-club-nav'),'full');assert.equal(h.nodes['#sidebar-toggle'].attrs['aria-expanded'],'true');
 assert.equal(h.nodes['#club-reading-size'].attrs['aria-pressed'],'true');h.nodes['#club-reading-size'].click();assert.equal(h.root.dataset.clubReading,'normal');assert.equal(h.store.get('pijarumi-club-reading'),'normal');
});
test('dashboard overview refreshes all progress for the current account instead of retaining the previous learner',()=>{
 const h=harness({'adventure:first':JSON.stringify({completed:7}),'adventure:second':JSON.stringify({completed:2})});
 assert.equal(h.nodes['#club-lessons-count'].textContent,'1 / 5');assert.equal(h.nodes['#club-daily-status'].textContent,'12 XP');assert.equal(h.nodes['#club-adventure-count'].textContent,'7 / 30');
 h.switchAccount();assert.equal(h.nodes['#club-lessons-count'].textContent,'0 / 5');assert.equal(h.nodes['#club-daily-status'].textContent,'0 XP');assert.equal(h.nodes['#club-adventure-count'].textContent,'2 / 30');
});
