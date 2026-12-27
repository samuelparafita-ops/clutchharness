// node motor/exportar.js NN [fotos t1,t2 | video | png | todo] [carpeta de salida]. Portada en vídeo + diapositivas 2 a 6.
const {chromium}=require('playwright'),{spawn}=require('child_process'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..'),pz=path.resolve(__dirname,'..'),[,,id,que='todo',a4,a5]=process.argv,C=require('../contenido.js').find(c=>c.id==id),sal=path.resolve(que=='fotos'?a5||'/tmp/w/out':a4||'/tmp/w/out',C.carpeta);
const mime={html:'text/html',js:'text/javascript',png:'image/png',otf:'font/otf',ttf:'font/ttf',webp:'image/webp',jpg:'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,r));fs.mkdirSync(sal,{recursive:true});const base=`http://localhost:${srv.address().port}/${path.relative(root,pz)}/motor/`,b=await chromium.launch();
const log=p=>{p.on('pageerror',e=>console.log(id,e.message));p.on('console',m=>m.type()=='error'&&console.log(id,m.text()))};
const port=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});log(p);await p.goto(base+'portada.html?'+id);await p.waitForFunction('window.ok',null,{timeout:20000});return p};
const clip={x:0,y:330,width:1080,height:1350};
if(que=='fotos'){const p=await port();for(const t of a4.split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`${sal}/f_${t.padStart(4,'0')}.jpg`,type:'jpeg',quality:80,clip})}}
if(que=='video'||que=='todo'){const p=await port(),n=Math.round(await p.evaluate(()=>P.dur)*30);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','crop=1080:1350:0:330,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20','-maxrate','6M','-bufsize','6M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart',`${sal}/${C.slug}-01.mp4`],{stdio:['pipe',1,2]});
 for(let i=0;i<n;i++){const j=await p.evaluate(t=>{seek(t);return cv.toDataURL('image/jpeg',.94)},i/30);if(!ff.stdin.write(Buffer.from(j.slice(23),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));
 await p.evaluate(()=>seek(P.dur-.05));await p.screenshot({path:`${sal}/${C.slug}-01-portada-fija.png`,clip})}
if(que=='png'||que=='todo'){const q=await port();await q.evaluate(()=>seek(P.fin??P.dur-.05,1));const f=await q.screenshot({type:'jpeg',quality:92,clip});
 // escenas: fotogramas de la portada, sin titular, para las diapositivas que llevan imagen
 const esc={};for(const d of C.dias)for(const[k,x]of d.v)if(k=='escena')for(const e of x){await q.evaluate(t=>seek(t,1),e.t);esc[e.t]='data:image/jpeg;base64,'+(await q.screenshot({type:'jpeg',quality:92})).toString('base64')}
 const p=await b.newPage({viewport:{width:1080,height:1400}});log(p);await p.goto(base+'carrusel.html?'+id);await p.evaluate(([u,e])=>{window.ESC=e;window.pinta(u)},['data:image/jpeg;base64,'+f.toString('base64'),esc]);await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');
 for(const m of await p.evaluate(()=>[...document.querySelectorAll('.s')].flatMap((s,i)=>{const c=s.querySelector('.cu');return c&&c.scrollHeight>c.clientHeight+2?['se sale '+(i+2)+' por '+(c.scrollHeight-c.clientHeight)]:[]})))console.log(id,m);
 let i=2;for(const s of await p.$$('.s'))await s.screenshot({path:`${sal}/${C.slug}-0${i++}.png`})}
await b.close();srv.close()})();
