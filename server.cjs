const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT) || 5187;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const publicFiles = new Set(['index.html','style.css','refresh.css','auth.css','polish.css','explore.css','school.css','finish.css','adventure.css','mobile-polish.css','redesign.css','native-app.css','mobile-life.css','login-mobile.css','login-companion.js','mascot-life.js','sound-core.js','sound.js','native-ui.js','curriculum-content.js','fonts/nunito-sans-latin.woff2','audio/lumi-loop.mp3','audio/tap.mp3','experience.js','adventure-content.js','adventure-core.js','mascots.js','adventure.js','school-core.js','school.js','learning-content.js','play-core.js','explore.js','app.js','progress.js','pwa.js','auth.js','config.js','cloud.bundle.js','sw.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png']);
function createServer(){return http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end('Method not allowed');return;}
  let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end('Bad request');return;}
  const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return;}
  if(!publicFiles.has(path.relative(root,file).split(path.sep).join('/'))){res.writeHead(404).end('Not found');return;}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end('Not found');return;}res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-cache','Content-Length':data.length});res.end(req.method==='HEAD'?undefined:data);});
});}
module.exports={createServer};
if(require.main===module)createServer().listen(port,'127.0.0.1',()=>console.log(`Pijarumi siap: http://127.0.0.1:${port}`));
