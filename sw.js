const CACHE = 'pijarumi-shell-v32';
const FILES = ['./','./index.html','./style.css','./refresh.css','./polish.css','./explore.css','./school.css','./finish.css','./adventure.css','./mobile-polish.css','./redesign.css','./native-app.css','./mobile-life.css','./login-mobile.css','./cinema.css','./photographic.css','./image-credits.html','./images/library.webp','./images/pencils.webp','./images/rabbit.webp','./images/lion.webp','./images/grasshopper.webp','./images/classroom.webp','./images/globe.webp','./images/food.webp','./fable-content.js','./cinema-core.js','./cinema.js','./login-companion.js','./mascot-life.js','./sound-core.js','./sound.js','./native-ui.js','./fonts/nunito-sans-latin.woff2','./experience.js','./adventure-content.js','./adventure-core.js','./mascots.js','./adventure.js','./school-core.js','./school.js','./curriculum-content.js','./learning-content.js','./play-core.js','./explore.js','./app.js','./pwa.js','./progress.js','./auth.js','./auth.css','./config.js','./cloud.bundle.js','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('pijarumi-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  // Auth, database traffic, and third-party resources are never stored in the app-shell cache.
  if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
  const scope=new URL(self.registration.scope).pathname;
  if(!url.pathname.startsWith(scope))return;
  const relative='./'+url.pathname.slice(scope.length);
  if(relative==='./config.js'){
    event.respondWith(fetch(event.request).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(event.request,response.clone()).catch(()=>{});}return response;}).catch(()=>caches.match(event.request,{ignoreSearch:true})));return;
  }
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(()=>caches.match('./index.html')));return;
  }
  if(['./audio/lumi-loop.mp3','./audio/tap.mp3'].includes(relative)){
    if(event.request.headers?.has('range'))return;
    event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.status===200){const saved=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,saved)).catch(()=>{}));}return response;})));return;
  }
  if(!FILES.includes(relative))return;
  event.respondWith(caches.match(event.request,{ignoreSearch:true}).then(cached=>cached||fetch(event.request)));
});
