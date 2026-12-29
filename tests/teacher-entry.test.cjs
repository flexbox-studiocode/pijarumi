const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const content=require('../learning-content.js'),core=require('../school-core.js'),progress=require('../progress.js');
async function school({entry,teacher,error=false}){
 const nodes=new Map();const el=s=>{if(!nodes.has(s))nodes.set(s,{value:s==='#content-kind'?'book':s==='#content-choice'?'greetings':'',innerHTML:'',textContent:'',hidden:false,disabled:false,classList:{toggle(){}},events:{},querySelectorAll:()=>[],replaceChildren(){this.innerHTML='';},reset(){},addEventListener(n,f){this.events[n]=f;}});return nodes.get(s);};
 const adminButton=el('admin-navigation');
 const q=()=>({select(){return this;},eq(){return this;},order(){return this;},range:async()=>({data:[],error:null}),maybeSingle:async()=>({data:teacher?{user_id:'a'}:null,error:error?{code:'42501'}:null}),then(resolve,reject){return Promise.resolve({data:[],error:null}).then(resolve,reject);}});
 const lesson={title:'Hello',subtitle:'Sapaan',questions:Array.from({length:5},()=>({word:'Hello',meaning:'Halo',options:['Halo','Pagi','Malam','Sore']}))};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../school.js'),'utf8'),{console,JSON,CustomEvent:function(){},document:{querySelector:el,querySelectorAll:s=>s==='[data-school-admin]'?[adminButton]:[]},localStorage:{getItem:()=>null,setItem(){}},window:{PijarumiContent:structuredClone(content),PijarumiSchoolCore:core,PijarumiProgress:progress,pijarumi:{getLessons:()=>Array.from({length:5},()=>structuredClone(lesson)),setLessons(){}},pijarumiAuth:{getClient:()=>({from:q}),getUser:()=>({id:'a',email_confirmed_at:'yes',user_metadata:{role:'admin'}}),getEntryRole:()=>entry},addEventListener(){},dispatchEvent(){}},URL,Blob,setTimeout});
 await new Promise(r=>setTimeout(r,10));return {el,adminButton};
}
test('only server-approved teachers in teacher mode see the administrator workspace',async()=>{
 for(const [entry,teacher,allowed] of [['teacher',true,true],['teacher',false,false],['student',false,false],['student',true,false]]){const a=await school({entry,teacher});assert.equal(a.el('#admin-workspace').hidden,!allowed);assert.equal(a.adminButton.hidden,!allowed);assert.equal(a.el('#admin-denied').hidden,allowed);}
});
test('a role lookup failure keeps teacher administration hidden',async()=>{const a=await school({entry:'teacher',teacher:true,error:true});assert.equal(a.el('#admin-workspace').hidden,true);assert.equal(a.adminButton.hidden,true);});
