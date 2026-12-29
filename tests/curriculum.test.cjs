const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const curriculum=require('../curriculum-content.js'),core=require('../adventure-core.js');
test('deferred browser scripts expose graded books and assessed modules without CommonJS',()=>{
  const context=vm.createContext({});
  for(const file of ['curriculum-content.js','learning-content.js','fable-content.js','adventure-content.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context);
  const books=context.PijarumiContent.books,content=context.PijarumiAdventureContent;
  assert.equal(books.length,32);assert.equal(content.lessons.length,42);
  assert.equal(core.items(content).reduce((sum,item)=>sum+item.questions.length,0),213);
  assert.equal(new Set(books.map(b=>b.id)).size,books.length);
  for(const stage of curriculum.stages){
    const graded=books.filter(b=>b.stage===stage.stage);assert.equal(graded.length,4);
    for(const book of graded){const lesson=content.lessons.find(l=>l.id===book.id);assert.equal(lesson.level,stage.level);assert.equal(lesson.questions.length,5);assert.equal(book.category,stage.stage);}
  }
  const old={scores:{'lesson:hello':2,'lesson:identity':3}};
  assert.deepEqual(core.clean(old,content),old);
});
test('built page loads the shared course before consumers and caches it for offline reading',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
  const course=html.indexOf('src="curriculum-content.js"');
  assert.ok(course>=0&&course<html.indexOf('src="learning-content.js"')&&course<html.indexOf('src="adventure-content.js"'));
  assert.equal(fs.readFileSync(path.join(__dirname,'../dist/curriculum-content.js'),'utf8'),fs.readFileSync(path.join(__dirname,'../curriculum-content.js'),'utf8'));
  assert.ok(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8').includes("'./curriculum-content.js'"));
});
