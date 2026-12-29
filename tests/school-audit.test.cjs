const {test}=require('node:test'),assert=require('node:assert/strict');
const core=require('../school-core.js'),P=require('../progress.js'),content=require('../learning-content.js');
test('editor book slots correspond to valid backend publication payloads',()=>{
 assert.equal(core.bookKeys.length,8);assert.ok(Object.isFrozen(core.bookKeys));
 for(const key of core.bookKeys){const b=content.books.find(b=>b.id===key);assert.ok(b);assert.equal(core.valid('book',key,{title:b.title,pages:b.pages}),true);}
});
test('publication validation handles cyclic and malformed drafts without crashing',()=>{
 const p={title:'Draft'};p.self=p;assert.equal(core.valid('book','greetings',p),false);
 for(const p of [null,[],0,'hello',{title:'Draft',pages:[null]}])assert.equal(core.valid('book','greetings',p),false);
});
