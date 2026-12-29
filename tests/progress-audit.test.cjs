const {test}=require('node:test'),assert=require('node:assert/strict'),P=require('../progress.js');
const id='C04B54A2-7207-411E-8D38-EC9D3B95D322';
const event=(day='2028-02-29')=>({id,kind:'attempt',lesson:0,score:5,day});
test('calendar validation accepts leap days and rejects impossible months and days',()=>{
 for(const day of ['2027-02-29','2028-02-30','2028-04-31','2028-00-01','2028-13-01'])assert.equal(P.cleanEvent(event(day)),null);
 assert.equal(P.summary({events:[event()]}).xp,30);
});
test('cloud UUID casing cannot award the same attempt twice',()=>{
 const e=event();assert.equal(P.summary(P.merge({events:[e,{...e,id:id.toLowerCase()}]})).xp,30);
 assert.equal(P.cleanEvent({...e,id:{toString:()=>id}}),null);
});
test('legacy migration remains visible when saving is refused',()=>{
 const storage={getItem:k=>k==='pijarumi-progress-v1'?JSON.stringify({xp:25,completed:[0],days:{}}):null,setItem(){throw Error('QuotaExceeded');}};
 assert.equal(P.summary(P.load('guest',storage)).xp,25);
 assert.equal(P.summary(P.load('another',storage)).xp,0);
});
