const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function worker(options={}){
  const listeners={},cached=[],writes=[];let network=true;
  const cache={addAll:async files=>cached.push(...files),put:async(...args)=>{if(options.cacheFailure)throw Error('QuotaExceeded');writes.push(args);}};
  const context={URL,Promise,fetch:async()=>{if(!network)throw new Error('offline');return options.response||{ok:true,status:200,clone:()=>({})};},caches:{open:async()=>cache,keys:async()=>[],match:async file=>options.cacheMiss?undefined:file==='./index.html'?'offline-shell':'cached-asset',delete:async()=>true},self:{location:{origin:'https://example.com'},registration:{scope:'https://example.com/pijarumi/'},skipWaiting:async()=>{},clients:{claim:async()=>{}},addEventListener:(name,listener)=>{listeners[name]=listener;}}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),context);
  return {listeners,cached,writes,offline:()=>{network=false;}};
}
test('manifest works under a GitHub Pages subpath and has real app icons',()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  assert.equal(manifest.scope,'./');assert.equal(manifest.display,'standalone');
  assert.ok(manifest.start_url.startsWith('./'));
  for(const size of [192,512]){
    const icon=manifest.icons.find(icon=>icon.sizes===`${size}x${size}`&&icon.purpose==='any');assert.ok(icon);
    const png=fs.readFileSync(path.join(root,new URL(icon.src,'https://example.com/').pathname));assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);
  }
  assert.ok(manifest.icons.some(icon=>icon.purpose==='maskable'));
});
test('every precached app-shell resource exists in the deployment output',async()=>{
  const w=worker();let installation;
  w.listeners.install({waitUntil:p=>{installation=p;}});await installation;
  for(const file of w.cached){assert.ok(fs.existsSync(path.join(root,'dist',file==='./'?'index.html':file)),`Missing ${file}`);}
});
test('service worker never intercepts Supabase auth/database or non-GET requests',()=>{
  const w=worker();let intercepted=false;
  for(const request of [{url:'https://project.supabase.co/auth/v1/token',method:'POST'},{url:'https://project.supabase.co/rest/v1/pijarumi_events',method:'GET'},{url:'https://example.com/pijarumi/account',method:'POST'}]){
    w.listeners.fetch({request,respondWith:()=>{intercepted=true;}});
  }
  assert.equal(intercepted,false);
});
test('installed-app navigation falls back to the offline shell',async()=>{
  const w=worker();w.offline();let response;
  w.listeners.fetch({request:{url:'https://example.com/pijarumi/?source=installed',method:'GET',mode:'navigate'},respondWith:p=>{response=p;}});
  assert.equal(await response,'offline-shell');
});

test('worker ignores same-origin pages outside its registered application scope',()=>{
 const w=worker();let intercepted=false;w.listeners.fetch({request:{url:'https://example.com/another-app/',method:'GET',mode:'navigate'},respondWith:()=>{intercepted=true;}});assert.equal(intercepted,false);
});
test('full storage cannot replace a successful configuration response with an old cache',async()=>{
 const response={ok:true,status:200,clone:()=>({})},w=worker({cacheFailure:true,response});let result;
 w.listeners.fetch({request:{url:'https://example.com/pijarumi/config.js',method:'GET'},respondWith:p=>{result=p;}});assert.equal(await result,response);
});
test('partial audio responses are returned but never saved as a complete offline track',async()=>{
 const response={ok:true,status:206,clone:()=>({})},w=worker({cacheMiss:true,response});let result;
 w.listeners.fetch({request:{url:'https://example.com/pijarumi/audio/tap.mp3',method:'GET',headers:new Headers()},respondWith:p=>{result=p;},waitUntil:p=>p});assert.equal(await result,response);assert.equal(w.writes.length,0);
});
