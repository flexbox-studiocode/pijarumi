const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createServer}=require('../server.cjs');let server,base;
before(async()=>{server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;});
after(async()=>{await new Promise(r=>server.close(r));});
test('real HTTP root and HEAD agree on type, length and a body-free response',async()=>{
 const get=await fetch(base+'/'),head=await fetch(base+'/',{method:'HEAD'}),text=await get.text();
 assert.equal(get.status,200);assert.match(text,/Pijarumi/);assert.equal(head.headers.get('content-length'),String(Buffer.byteLength(text)));assert.equal(await head.text(),'');assert.equal(head.headers.get('content-type'),get.headers.get('content-type'));
});
test('non-read methods cannot masquerade as a successful static request',async()=>{
 for(const method of ['POST','PUT','DELETE','PATCH']){const r=await fetch(base+'/index.html',{method});assert.equal(r.status,405);assert.equal(r.headers.get('allow'),'GET, HEAD');}
});
test('audio range requests return exactly the requested bytes',async()=>{
 const data=fs.readFileSync(path.join(__dirname,'../audio/tap.mp3'));
 for(const [range,start,end] of [['bytes=0-19',0,19],['bytes=20-',20,data.length-1],['bytes=-12',data.length-12,data.length-1]]){
  const r=await fetch(base+'/audio/tap.mp3',{headers:{Range:range}});assert.equal(r.status,206);assert.equal(r.headers.get('content-range'),`bytes ${start}-${end}/${data.length}`);assert.deepEqual(Buffer.from(await r.arrayBuffer()),data.subarray(start,end+1));
 }
});
test('invalid and unsatisfiable ranges return 416 without the full track',async()=>{
 for(const range of ['bytes=999999999-','bytes=10-2','bytes=-0','bytes=','bytes=1-2,4-5','bytes=NaN-10']){
 const r=await fetch(base+'/audio/tap.mp3',{headers:{Range:range}});assert.equal(r.status,416,range);assert.match(r.headers.get('content-range'),/^bytes \*\/\d+$/);assert.equal((await r.arrayBuffer()).byteLength,0);
 }
});
test('private source, environment files and malformed URL escapes are unavailable',async()=>{
 for(const file of ['/.env','/.git/config','/package.json','/server.cjs','/tests/progress.test.cjs','/node_modules/@supabase/supabase-js/package.json'])assert.equal((await fetch(base+file)).status,404,file);
 assert.equal((await fetch(base+'/%ZZ')).status,400);assert.equal((await fetch(base+'/config.js')).headers.get('x-content-type-options'),'nosniff');
});

test('photographs are served byte-for-byte as WebP within the mobile asset budget',async()=>{
 let total=0;
 for(const name of ['library','pencils','rabbit','lion','grasshopper','classroom','globe','food']){
  const file='/images/'+name+'.webp',data=fs.readFileSync(path.join(__dirname,'..',file));total+=data.length;
  const r=await fetch(base+file);assert.equal(r.status,200,file);assert.equal(r.headers.get('content-type'),'image/webp');assert.deepEqual(Buffer.from(await r.arrayBuffer()),data);
 }
 assert.ok(total<600000,'all eight photos must stay below 600 KB');
 const credits=await fetch(base+'/image-credits.html');assert.equal(credits.status,200);assert.match(await credits.text(),/pexels.com\/license/);
});