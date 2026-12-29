const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const progress=require('../progress.js'),art=require('../mascots.js');
function setup(){
 const elements=new Map(),keys={};
 const el=selector=>{if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',style:{},dataset:{},events:{},disabled:false,classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],replaceChildren(){},append(){},setAttribute(){},addEventListener(n,fn){this.events[n]=fn;},showModal(){this.open=true;},close(){this.open=false;this.events.close?.();}});return elements.get(selector);};
 // Keep scoring isolated from real browser storage and make repeat-result writes visible.
 let writes=0;
 const api={...progress,load:()=>({events:[]}),save(){writes++;}};
 const context={JSON,Date,Math,Number,Set,Map,setTimeout,clearTimeout,PijarumiProgress:api,CustomEvent:function(type){this.type=type;},location:{hash:''},document:{querySelector:el,querySelectorAll:()=>[],createElement:()=>el('day'),addEventListener(n,fn){keys[n]=fn;}},window:{PijarumiMascots:art,addEventListener(){},dispatchEvent(){},scrollTo(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),context);
 return {el,api:context.window.pijarumi,writes:()=>writes,start(){el('#continue-button').events.click();},choose(index){keys.keydown({key:String(index+1),target:{closest:()=>false},preventDefault(){}});},check(){el('#check-answer').events.click();}};
}
test('Lumi feedback follows checked answers and question transitions without altering scoring',()=>{
 const f=setup();f.start();assert.match(f.el('#quiz-content').innerHTML,/data-lumi-outcome="ready"/);
 f.choose(1);f.check();assert.equal(f.el('#quiz-lumi').dataset.lumiOutcome,'correct');assert.match(f.el('#feedback').textContent,/Betul/);
 f.check();assert.match(f.el('#quiz-content').innerHTML,/data-lumi-outcome="ready"/);
 f.choose(1);f.check();assert.equal(f.el('#quiz-lumi').dataset.lumiOutcome,'retry');assert.match(f.el('#feedback').textContent,/Belum tepat/);
 f.check();for(const answer of [2,3,1]){f.choose(answer);f.check();f.check();}
 assert.match(f.el('#quiz-content').innerHTML,/data-lumi-outcome="complete"/);assert.match(f.el('#quiz-content').innerHTML,/character-lumi/);assert.match(f.el('#quiz-content').innerHTML,/4 \/ 5/);
 assert.equal(progress.summary(f.api.getLedger()).xp,25);assert.equal(f.writes(),1);
 f.check();assert.equal(f.el('#lesson-dialog').open,false);assert.equal(f.writes(),1);
});
test('finishing a retry attempt still celebrates effort while preserving unlock rules',()=>{
 const f=setup();f.start();for(const answer of [0,1,0,0,0]){f.choose(answer);f.check();assert.equal(f.el('#quiz-lumi').dataset.lumiOutcome,'retry');f.check();}
 assert.match(f.el('#quiz-content').innerHTML,/data-lumi-outcome="complete"/);assert.match(f.el('#quiz-content').innerHTML,/Terus mencoba/);assert.equal(progress.summary(f.api.getLedger()).completed.length,0);assert.equal(f.writes(),1);
});
