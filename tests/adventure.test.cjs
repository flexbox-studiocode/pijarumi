const {test}=require('node:test'),assert=require('node:assert/strict');
const core=require('../adventure-core.js'),content=require('../adventure-content.js');
test('adventure catalogue has six coherent ranks and original assessed activities',()=>{
  assert.equal(content.levels.length,6);assert.equal(content.lessons.length,42);assert.equal(content.dialogues.length,6);assert.equal(content.stories.length,9);
  const ids=new Set();for(const item of core.items(content)){assert.ok(!ids.has(item.key));ids.add(item.key);assert.ok(content.levels.some(l=>l.id===item.level));assert.ok(item.questions.length>=2);for(const q of item.questions){assert.equal(new Set(q.options).size,q.options.length);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.ok(q.prompt&&q.why);}}
  for(const level of content.levels){assert.equal(content.lessons.filter(l=>l.level===level.id).length,7);assert.equal(content.dialogues.filter(l=>l.level===level.id).length,1);assert.equal(content.stories.filter(l=>l.level===level.id).length,level.id==='amateur'?3:level.id==='rookie'?2:1);}
  for(const scene of content.dialogues)for(const line of scene.lines){assert.ok(content.characters.some(c=>c.id===line.who));assert.ok(line.en&&line.id);}
});
test('rank progress rejects forged ids and out of range results and keeps the best legitimate score',()=>{
  let state=core.clean({scores:{'lesson:hello':999,'story:unknown':3,'lesson:identity':-1}},content);assert.deepEqual(state,{scores:{}});
  state=core.record(state,'lesson','hello',2,content);state=core.record(state,'lesson','hello',1,content);assert.equal(state.scores['lesson:hello'],2);assert.equal(core.passed(2,3),true);assert.equal(core.passed(1,3),false);
  assert.deepEqual(core.record(state,'lesson','unknown',3,content),state);assert.deepEqual(core.record(state,'lesson','hello',3.5,content),state);
});
test('later rank results never skip unfinished earlier ranks',()=>{
  let state={scores:{}};for(const item of core.items(content).filter(i=>i.level==='legend'))state=core.record(state,item.type,item.id,item.questions.length,content);
  assert.equal(core.summary(state,content).current,0);assert.equal(core.summary(state,content).next.id,'hello');
  for(const item of core.items(content))state=core.record(state,item.type,item.id,item.questions.length,content);
  const result=core.summary(state,content);assert.equal(result.allDone,true);assert.equal(result.completed,57);
});
test('account keys remain isolated even with delimiters and malformed records cannot count twice',()=>{
  assert.notEqual(core.keyFor('alice'),core.keyFor('bob'));assert.notEqual(core.keyFor('a:b'),core.keyFor('a%3Ab'));
  assert.deepEqual(core.clean(null,content),{scores:{}});const state={scores:{'lesson:hello':2}};assert.equal(core.summary(state,content).completed,1);assert.equal(core.summary(state,content).total,57);
});


const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function adventureHarness(options={}){
  const elements=new Map(),events={},storage=new Map();let account='alice';
  storage.set(core.keyFor('alice'),JSON.stringify({scores:{'lesson:hello':2}}));
  const element=selector=>{if(!elements.has(selector))elements.set(selector,{textContent:'',innerHTML:'',dataset:{},events:{},open:false,attributes:{},classList:{remove(){},add(){}},querySelector(){return null;},querySelectorAll(){return[];},addEventListener(name,fn){const previous=this.events[name];this.events[name]=previous?(event)=>{previous(event);fn(event);}:fn;},setAttribute(name,value){this.attributes[name]=value;},focus(){},replaceChildren(){this.innerHTML='';},showModal(){this.open=true;},close(){if(this.open){this.open=false;this.events.close?.();}}});return elements.get(selector);};
  const context={document:{querySelector:element,querySelectorAll:()=>[],documentElement:{dataset:{}},addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},location:{hash:'#petualangan'},window:{PijarumiAdventureContent:content,PijarumiAdventureCore:core,PijarumiMascots:{render:()=>'<svg></svg>'},pijarumi:{getAccount:()=>account,notify(){}},matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener:(name,fn)=>{events[name]=fn;}}};

  const voices=[],notices=[];
  context.window.pijarumi.notify=message=>notices.push(message);
  if(options.speech){context.SpeechSynthesisUtterance=function(text){this.text=text;};context.window.speechSynthesis={speak:voice=>voices.push(voice),cancel(){}};}
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../adventure.js'),'utf8'),context);

  return {element,storage,voices,notices,openPractice(id){events['pijarumi:open-practice']({detail:{id}});},switchAccount(next){account=next;events['pijarumi:progress']();}};
}
test('changing account closes the adventure, clears previous content and restores only that account progress',()=>{
  const app=adventureHarness();assert.equal(app.element('#adventure-overview').textContent,'1 dari 57 latihan tuntas');
  app.element('#adventure-next').events.click({currentTarget:{}});assert.equal(app.element('#adventure-dialog').open,true);assert.ok(app.element('#adventure-body').innerHTML.includes('Lumi'));
  app.switchAccount('bob');assert.equal(app.element('#adventure-dialog').open,false);assert.equal(app.element('#adventure-body').innerHTML,'');assert.equal(app.element('#adventure-overview').textContent,'0 dari 57 latihan tuntas');
  app.switchAccount('alice');assert.equal(app.element('#adventure-overview').textContent,'1 dari 57 latihan tuntas');
});
test('all advanced stories include bilingual passages and evidence-backed answer explanations',()=>{
  for(const story of content.stories){assert.equal(story.paragraphs.length,3);for(const p of story.paragraphs)assert.ok(p.en.length>35&&p.id.length>35);assert.ok(story.moral.length>20);assert.equal(story.vocabulary.length,3);}
  for(const lesson of content.lessons){assert.equal(lesson.examples.length,3);assert.ok(lesson.goal&&lesson.rule&&lesson.challenge);}
});


function requestVoice(app){
  app.element('#adventure-next').events.click({currentTarget:{}});
  app.element('#adventure-next-step').events.click();
  const button={dataset:{adventureSpeak:'Hello, Nara!'},hasAttribute:name=>name==='data-adventure-speak'};
  app.element('#adventure-body').events.click({target:{closest:selector=>selector==='button'?button:null}});
}
test('speech animates only the active session and late audio callbacks cannot revive a closed reader',()=>{
  const app=adventureHarness({speech:true});requestVoice(app);assert.equal(app.voices.length,1);
  app.voices[0].onstart();assert.equal(app.element('#adventure-dialog').attributes['data-speaking'],'true');assert.equal(app.element('#adventure-stop-speech').hidden,false);
  app.switchAccount('bob');assert.equal(app.element('#adventure-dialog').attributes['data-speaking'],'false');assert.equal(app.element('#adventure-stop-speech').hidden,true);
  app.voices[0].onstart();assert.equal(app.element('#adventure-dialog').attributes['data-speaking'],'false');app.voices[0].onerror({error:'interrupted'});assert.equal(app.notices.length,0);
});
test('stop speech clears the speaking pose and unavailable audio leaves reading usable',()=>{
  const app=adventureHarness({speech:true});requestVoice(app);app.voices[0].onstart();app.element('#adventure-stop-speech').events.click();assert.equal(app.element('#adventure-stop-speech').hidden,true);assert.equal(app.element('#adventure-dialog').attributes['data-speaking'],'false');
  const silent=adventureHarness();requestVoice(silent);assert.equal(silent.voices.length,0);assert.equal(silent.element('#adventure-dialog').open,true);assert.ok(silent.notices[0].includes('Teks tetap bisa dibaca'));
});

test('graded book practice opens the matching advanced lesson and ignores unknown ids',()=>{const app=adventureHarness();app.openPractice('uni-data');assert.equal(app.element('#adventure-dialog').open,true);assert.equal(app.element('#adventure-title').textContent,'Kuliah · Membaca data dan membatasi klaim');assert.ok(app.element('#adventure-body').innerHTML.includes('40%'));app.openPractice('missing');assert.equal(app.element('#adventure-title').textContent,'Kuliah · Membaca data dan membatasi klaim');});

test('passing decisions reject impossible totals and out-of-range scores',()=>{
 for(const [score,total] of [[999,3],[1,0],[0,0],[2,-1],[3,2.5],[NaN,3]])assert.equal(core.passed(score,total),false);
 assert.equal(core.passed(2,3),true);assert.equal(core.passed(3,5),false);assert.equal(core.passed(4,5),true);
});

test('adventure answers show encouraging Lumi outcomes and celebrate completed practice',()=>{
 const app=adventureHarness();app.openPractice('hello');
 for(let i=0;i<3;i++)app.element('#adventure-next-step').events.click();
 const click=(attribute,value)=>app.element('#adventure-body').events.click({target:{closest:()=>({dataset:{adventureAnswer:String(value)},hasAttribute:name=>name===attribute})}});
 const questions=content.lessons.find(l=>l.id==='hello').questions;
 questions.forEach((q,i)=>{
  const correct=i!==1;click('data-adventure-answer',correct?q.answer:(q.answer+1)%q.options.length);
  assert.ok(app.element('#adventure-feedback').innerHTML.includes('data-lumi-outcome="'+(correct?'correct':'retry')+'"'));
  click('data-next-question');
 });
 assert.match(app.element('#adventure-body').innerHTML,/data-lumi-outcome="complete"/);
 assert.equal(JSON.parse(app.storage.get(core.keyFor('alice'))).scores['lesson:hello'],2);
});
