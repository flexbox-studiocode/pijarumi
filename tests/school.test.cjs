const {test}=require('node:test'),assert=require('node:assert/strict');
const core=require('../school-core.js'),content=require('../learning-content.js'),progress=require('../progress.js');
test('book and lesson publication reject HTML, malformed pages, wrong answer sets, and invalid slots',()=>{
 const book={title:content.books[0].title,pages:structuredClone(content.books[0].pages)};
 assert.equal(core.valid('book','greetings',book),true);assert.equal(core.valid('book','missing',book),false);
 book.pages[0].title='<img onerror=alert(1)>';assert.equal(core.valid('book','greetings',book),false);
 book.pages[0]=null;assert.equal(core.valid('book','greetings',book),false);
 const q={word:'Hello',meaning:'Halo',options:['Halo','Pagi','Malam','Sore']},lesson={title:'Hello',subtitle:'Sapaan',questions:Array.from({length:5},()=>structuredClone(q))};
 assert.equal(core.valid('lesson','0',lesson),true);assert.equal(core.valid('lesson','5',lesson),false);
 lesson.questions[0].meaning='Tidak ada';assert.equal(core.valid('lesson','0',lesson),false);
 lesson.questions[0]=structuredClone(q);lesson.questions[0].options[1]='Halo';assert.equal(core.valid('lesson','0',lesson),false);
 lesson.questions[0]=null;assert.equal(core.valid('lesson','0',lesson),false);
});
test('teacher roster aggregates only the matching learner and preserves a no-progress learner',()=>{
 const id='c04b54a2-7207-411e-8d38-ec9d3b95d322';const rows=core.roster([{user_id:'a',display_name:'Ani'},{user_id:'b',display_name:'Budi'}],[{user_id:'a',id,payload:{id,kind:'attempt',lesson:0,score:5,day:'2026-12-13'}},{user_id:'outside',id:'210ac9c2-3d87-483e-8c1b-9012bcd8d466',payload:{kind:'attempt',lesson:2,score:5,day:'2026-12-13'}}],progress.summary);
 assert.equal(rows[0].completed,1);assert.equal(rows[0].xp,30);assert.equal(rows[0].attempts,1);assert.equal(rows[1].xp,0);assert.equal(rows[1].lastDay,'Belum belajar');
});
test('CSV exports neutralize spreadsheet formulas and escape commas and quotes',()=>{
 const names=['=1+1','   =1+1','@SUM(1)','-1+2','\n=1+1','Nama, "murid"'];
 const csv=core.csv(names.map(display_name=>({display_name,completed:0,xp:0,attempts:0,lastDay:'Belum belajar'})));
 assert.ok(csv.startsWith('\ufeff'));for(const name of names.slice(0,5))assert.ok(csv.includes('"\''+name+'"'));assert.ok(csv.includes('"Nama, ""murid"""'));
});

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('published lesson changes wait for the current quiz to close',()=>{
 const elements=new Map();const element=selector=>{if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',style:{},dataset:{},events:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],replaceChildren(){},append(){},setAttribute(){},removeAttribute(){},addEventListener(name,fn){this.events[name]=fn;},showModal(){this.open=true;},close(){this.open=false;this.events.close?.();}});return elements.get(selector);};
 const context={console,JSON,Date,Math,Number,Set,Map,setTimeout,clearTimeout,PijarumiProgress:progress,CustomEvent:function(type){this.type=type;},location:{hash:''},document:{querySelector:element,querySelectorAll:()=>[],createElement:()=>element('day'),addEventListener(){}},window:{PijarumiSchoolCore:core,addEventListener(){},dispatchEvent(){},scrollTo(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),context);
 const api=context.window.pijarumi,original=api.getLessons(),changed=api.getLessons();changed[0].title='Sapaan baru';element('#continue-button').events.click();api.setLessons(changed);assert.equal(api.getLessons()[0].title,original[0].title);element('#lesson-dialog').close();assert.equal(api.getLessons()[0].title,'Sapaan baru');changed[0].questions[0].word='<script>';api.setLessons(changed);assert.notEqual(api.getLessons()[0].questions[0].word,'<script>');
});
test('switching away from a teacher clears private classroom data from the interface',async()=>{
 const elements=new Map(),listeners={};let actor={id:'teacher',email_confirmed_at:'2026-12-13'};
 const el=selector=>{if(!elements.has(selector))elements.set(selector,{value:selector==='#content-kind'?'book':selector==='#content-choice'?'greetings':'',innerHTML:'',textContent:'',hidden:false,disabled:false,events:{},classList:{toggle(){}},replaceChildren(){this.innerHTML='';this.textContent='';},reset(){},querySelectorAll:()=>[],addEventListener(name,fn){this.events[name]=fn;}});return elements.get(selector);};
 function query(table){const q={filters:[],select(){return this;},eq(k,v){this.filters.push([k,v]);return this;},order(){return this;},range(){return this;},async maybeSingle(){return {data:actor.id==='teacher'?{user_id:'teacher'}:null,error:null};},then(resolve,reject){let data=table==='pijarumi_classes'&&actor.id==='teacher'?[{id:'class-a',title:'Private teacher class',join_code:'A1B2C3D4E5F6',archived:false}]:[];return Promise.resolve({data,error:null}).then(resolve,reject);}};return q;}
 const sample={title:'Hello',subtitle:'Sapaan',questions:Array.from({length:5},()=>({word:'Hello',meaning:'Halo',options:['Halo','Pagi','Malam','Sore']}))};
 const context={console,JSON,CustomEvent:function(type){this.type=type;},localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:el,querySelectorAll:()=>[]},window:{PijarumiContent:structuredClone(content),PijarumiSchoolCore:core,PijarumiProgress:progress,pijarumi:{getLessons:()=>Array.from({length:5},()=>structuredClone(sample)),setLessons(){}},pijarumiAuth:{getClient:()=>({from:query}),getUser:()=>actor},addEventListener(name,fn){listeners[name]=fn;},dispatchEvent(){}},setTimeout,URL,Blob};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../school.js'),'utf8'),context);await new Promise(resolve=>setTimeout(resolve,10));assert.match(el('#teacher-class-list').innerHTML,/Private teacher class/);el('#roster-body').innerHTML='Private learner name';el('#class-code').textContent='A1B2C3D4E5F6';actor={id:'student',email_confirmed_at:'2026-12-13'};await listeners['pijarumi:auth']();assert.equal(el('#admin-workspace').hidden,true);assert.equal(el('#teacher-class-list').innerHTML,'');assert.equal(el('#roster-body').innerHTML,'');assert.equal(el('#class-code').textContent,'');
});

test('edited lesson text is escaped in HTML attributes and word tiles',()=>{
 const elements=new Map();const el=selector=>{if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',style:{},dataset:{},events:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],replaceChildren(){},append(){},setAttribute(){},removeAttribute(){},addEventListener(name,fn){this.events[name]=fn;},showModal(){},close(){this.events.close?.();}});return elements.get(selector);};
 const context={console,JSON,Date,Math,Number,Set,Map,setTimeout,clearTimeout,PijarumiProgress:progress,CustomEvent:function(){},location:{hash:''},document:{querySelector:el,querySelectorAll:()=>[],createElement:()=>el('day'),addEventListener(){}},window:{PijarumiSchoolCore:core,addEventListener(){},dispatchEvent(){},scrollTo(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),context);const next=context.window.pijarumi.getLessons();next[0].title='Hello "teacher"';next[0].questions[0].word='Hello" onfocus="alert(1)';context.window.pijarumi.setLessons(next);el('#continue-button').events.click();assert.match(el('#quiz-content').innerHTML,/Hello&amp;quot;|Hello&quot;/);assert.ok(!el('#quiz-content').innerHTML.includes('aria-label="Dengarkan Hello" onfocus="'));assert.ok(el('#lesson-path').innerHTML.includes('Hello &quot;teacher&quot;'));
});
