const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT) || 5187;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.webp':'image/webp'};
const publicFiles = new Set(['index.html','style.css','refresh.css','auth.css','polish.css','explore.css','school.css','finish.css','adventure.css','mobile-polish.css','redesign.css','native-app.css','mobile-life.css','login-mobile.css','cinema.css','photographic.css','image-credits.html','images/library.webp','images/pencils.webp','images/rabbit.webp','images/lion.webp','images/grasshopper.webp','images/classroom.webp','images/globe.webp','images/food.webp','fable-content.js','cinema-core.js','cinema.js','login-companion.js','mascot-life.js','sound-core.js','sound.js','native-ui.js','curriculum-content.js','fonts/nunito-sans-latin.woff2','audio/lumi-loop.mp3','audio/tap.mp3','experience.js','adventure-content.js','adventure-core.js','mascots.js','adventure.js','school-core.js','school.js','learning-content.js','play-core.js','explore.js','app.js','progress.js','pwa.js','auth.js','config.js','cloud.bundle.js','sw.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png']);
function createServer(){return http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end('Method not allowed');return;}
  let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end('Bad request');return;}
  const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return;}
  if(!publicFiles.has(path.relative(root,file).split(path.sep).join('/'))){res.writeHead(404).end('Not found');return;}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end('Not found');return;}const headers={'Content-Type':types[path.extname(file)],'Cache-Control':'no-cache','Content-Length':data.length,'Accept-Ranges':'bytes'};
    if(req.method==='GET'&&req.headers.range){
      const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      let start=0,end=data.length-1;
      if(match&&(match[1]||match[2])){
        if(match[1]){start=Number(match[1]);if(match[2])end=Math.min(Number(match[2]),end);}
        else start=Math.max(0,data.length-Number(match[2]));
      }else start=NaN;
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=data.length){res.writeHead(416,{'Content-Range':'bytes */'+data.length}).end();return;}
      headers['Content-Range']='bytes '+start+'-'+end+'/'+data.length;headers['Content-Length']=end-start+1;
      res.writeHead(206,headers).end(data.subarray(start,end+1));return;
    }
    res.writeHead(200,headers);res.end(req.method==='HEAD'?undefined:data);});
});}
module.exports={createServer};
if(require.main===module)createServer().listen(port,'127.0.0.1',()=>console.log(`Pijarumi siap: http://127.0.0.1:${port}`));
