const {test}=require('node:test'),assert=require('node:assert/strict');
const core=require('../adventure-core.js'),content=require('../adventure-content.js');
test('adventure catalogue has six coherent ranks and original assessed activities',()=>{
  assert.equal(content.levels.length,6);assert.equal(content.lessons.length,18);assert.equal(content.dialogues.length,6);assert.equal(content.stories.length,6);
  const ids=new Set();for(const item of core.items(content)){assert.ok(!ids.has(item.key));ids.add(item.key);assert.ok(content.levels.some(l=>l.id===item.level));assert.ok(item.questions.length>=2);for(const q of item.questions){assert.equal(new Set(q.options).size,q.options.length);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.ok(q.prompt&&q.why);}}
  for(const level of content.levels){assert.equal(content.lessons.filter(l=>l.level===level.id).length,3);assert.equal(content.dialogues.filter(l=>l.level===level.id).length,1);assert.equal(content.stories.filter(l=>l.level===level.id).length,1);}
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
  const result=core.summary(state,content);assert.equal(result.allDone,true);assert.equal(result.completed,30);
});
test('account keys remain isolated even with delimiters and malformed records cannot count twice',()=>{
  assert.notEqual(core.keyFor('alice'),core.keyFor('bob'));assert.notEqual(core.keyFor('a:b'),core.keyFor('a%3Ab'));
  assert.deepEqual(core.clean(null,content),{scores:{}});const state={scores:{'lesson:hello':2}};assert.equal(core.summary(state,content).completed,1);assert.equal(core.summary(state,content).total,30);
});
