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
