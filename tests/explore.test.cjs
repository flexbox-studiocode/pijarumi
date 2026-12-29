const {test}=require('node:test'),assert=require('node:assert/strict');
const play=require('../play-core.js'),content=require('../learning-content.js');
test('matching rejects self-pairs and repeated matched cards without increasing attempts',()=>{const state=play.createMatch([['Hello','Halo'],['Water','Air']],()=>0);assert.equal(play.pick(state,'0-en'),'selected');assert.equal(play.pick(state,'0-en'),'ignored');assert.equal(state.attempts,0);assert.equal(play.pick(state,'0-id'),'match');assert.equal(play.pick(state,'0-id'),'ignored');assert.equal(state.attempts,1);assert.equal(play.pick(state,'missing'),'ignored');assert.equal(play.pick(state,'1-id'),'selected');assert.equal(play.pick(state,'1-en'),'complete');assert.equal(state.matched.length,4);assert.equal(state.attempts,2);});
test('a wrong pair can be retried immediately, including either previously selected card',()=>{const state=play.createMatch([['Hello','Halo'],['Water','Air']]);play.pick(state,'0-en');assert.equal(play.pick(state,'1-id'),'mismatch');assert.equal(state.matched.length,0);assert.equal(play.pick(state,'0-en'),'selected');assert.deepEqual(state.selected,['0-en']);assert.equal(play.pick(state,'0-id'),'match');assert.equal(state.attempts,2);});
test('sentence builder requires the entire sentence in the correct order',()=>{const expected=['I','am','a','student.'];assert.equal(play.sentenceCorrect(expected,['I','am']),false);assert.equal(play.sentenceCorrect(expected,['am','I','a','student.']),false);assert.equal(play.sentenceCorrect(expected,['I','am','a','student.','student.']),false);assert.equal(play.sentenceCorrect(expected,[...expected]),true);const tokens=expected.map((word,id)=>({word,id}));const shuffled=play.shuffle(tokens,()=>0);assert.deepEqual(tokens.map(t=>t.id),[0,1,2,3]);assert.deepEqual(shuffled.map(t=>t.id).sort(),[0,1,2,3]);});
test('all graded books and five game topics contain usable examples and unambiguous matching pairs',()=>{assert.equal(content.books.length,32);assert.equal(new Set(content.books.map(b=>b.id)).size,32);for(const book of content.books){assert.equal(book.pages.length,3);assert.ok(book.stage||content.topics[book.topic]);for(const page of book.pages){assert.ok(page.title&&page.text&&page.tip);assert.ok(page.examples.length>=3);for(const pair of page.examples)assert.ok(pair[0]&&pair[1]);}}for(const topic of content.topics){assert.equal(topic.pairs.length,4);assert.equal(new Set(topic.pairs.flat()).size,8);assert.equal(topic.sentences.length,3);for(const sentence of topic.sentences)assert.ok(sentence.words.length>=2&&sentence.meaning);}});

const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
function libraryApp(initial={},options={}){
  const elements=new Map(),events={},storage=new Map(Object.entries(initial));let account='guest';
  const el=selector=>{if(!elements.has(selector))elements.set(selector,{value:'',textContent:'',innerHTML:'',open:false,events:{},classList:{toggle(){return true;}},addEventListener(name,fn){this.events[name]=fn;},setAttribute(){},focus(){},showModal(){this.open=true;},close(){if(this.open){this.open=false;this.events.close?.();}}});return elements.get(selector);};
  const gameButtons=['match','sentence'].map(type=>({dataset:{game:type},addEventListener(name,fn){this[name]=fn;}}));
  const context={console,document:{querySelector:el,querySelectorAll:s=>s==='[data-game]'?gameButtons:[]},localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},location:{hash:''},window:{PijarumiContent:options.content||content,PijarumiPlay:play,pijarumi:{getAccount:()=>account,notify(){}},addEventListener(name,fn){events[name]=fn;}}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../explore.js'),'utf8'),context);
  return {el,storage,events,openGame(type='sentence'){gameButtons.find(b=>b.dataset.game===type).click();},gameAction(action){el('#game-content').events.click({target:{closest:selector=>selector==='[data-game-action]'?{dataset:{gameAction:action}}:null}});},openBook(id){el('#book-grid').events.click({target:{closest:selector=>selector==='[data-book]'?{dataset:{book:id}}:null}});},switchAccount(id){account=id;events['pijarumi:progress']();}};
}
test('reading progress stays separate between accounts and survives returning to the same account',()=>{
  const app=libraryApp();app.openBook('greetings');app.el('#reader-next').events.click();assert.equal(app.el('#reader-position').textContent,'2 / 3');app.switchAccount('alice');assert.equal(app.el('#reader-dialog').open,false);assert.equal(app.el('#books-read-count').textContent,'0 dari 32 buku selesai');app.openBook('greetings');assert.equal(app.el('#reader-position').textContent,'1 / 3');app.el('#reader-next').events.click();app.el('#reader-next').events.click();assert.equal(app.el('#books-read-count').textContent,'0 dari 32 buku selesai');app.el('#reader-next').events.click();assert.equal(app.el('#books-read-count').textContent,'1 dari 32 buku selesai');app.switchAccount('guest');app.openBook('greetings');assert.equal(app.el('#reader-position').textContent,'2 / 3');assert.equal(app.el('#books-read-count').textContent,'0 dari 32 buku selesai');
});
test('malformed reading data cannot point to missing pages or inflate the completed book count',()=>{
  const app=libraryApp({'pijarumi-library-v1:guest':JSON.stringify({positions:{greetings:999},completed:['greetings','greetings','not-a-book'],wins:-4})});app.openBook('greetings');assert.equal(app.el('#reader-position').textContent,'1 / 3');assert.equal(app.el('#books-read-count').textContent,'1 dari 32 buku selesai');assert.equal(app.el('#games-won-count').textContent,'0 ronde selesai di perangkat ini');
});

test('a university book opens through the real reader and saves page progress',()=>{
  const app=libraryApp();app.openBook('uni-data');
  assert.equal(app.el('#reader-dialog').open,true);
  assert.equal(app.el('#reader-title').textContent,'Persen dan poin persentase');
  assert.ok(app.el('#reader-body').innerHTML.includes('25%'));
  app.el('#reader-next').events.click();
  assert.equal(app.el('#reader-title').textContent,'Hubungan bukan otomatis sebab');
  const saved=JSON.parse(app.storage.get('pijarumi-library-v1:guest'));
  assert.equal(saved.positions['uni-data'],1);
});

test('reader continues with its open edition while the catalogue receives an update',()=>{
 const catalogue=structuredClone(content),a=libraryApp({}, {content:catalogue});a.openBook('greetings');const original=catalogue.books[0].pages[1].title;catalogue.books[0].pages[1].title='Updated heading';a.el('#reader-next').events.click();assert.equal(a.el('#reader-title').textContent,original);a.el('#reader-dialog').close();a.openBook('greetings');assert.equal(a.el('#reader-title').textContent,'Updated heading');
});

test('invalid topic selections still open a working matching game',()=>{
 for(const value of ['-1','999','not-a-topic','1.5']){const a=libraryApp();a.el('#game-topic').value=value;a.openGame('match');assert.match(a.el('#game-content').innerHTML,/match-board/);assert.match(a.el('#game-content').innerHTML,/0 \/ 4 pasangan/);}
});

test('matching and sentence counters adapt to shorter lesson packs',()=>{
 const catalogue=structuredClone(content);catalogue.topics[0].pairs.length=2;catalogue.topics[0].sentences.length=1;
 const a=libraryApp({}, {content:catalogue});a.openGame('match');assert.match(a.el('#game-content').innerHTML,/0 \/ 2 pasangan/);a.el('#game-dialog').close();a.openGame();assert.match(a.el('#game-content').innerHTML,/Kalimat 1 \/ 1/);
});
