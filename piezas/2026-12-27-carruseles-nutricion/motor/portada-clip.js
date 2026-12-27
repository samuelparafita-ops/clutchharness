// Portada con un clip real debajo del titular.
// node motor/portada-clip.js ID clip.mp4 salida.mp4 [segundo inicial] [duración] [escala] [desplazamiento vertical]
// Escala: píxeles de salida por píxel del clip. Lo que falte a los lados se rellena con el mismo clip desenfocado.
// Si la portada lleva `cred`, se escribe encima del logo: de quién es el clip. Sin clip, solo guarda la capa del titular en /tmp/w/capa-ID.png.
const {chromium}=require('playwright'),{execFileSync:x}=require('child_process'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..'),pz=path.resolve(__dirname,'..'),[,,id,clip,sal,ini='0',dur='8',esc='1.875',dy='0']=process.argv,capa=`/tmp/w/capa-${id}.png`;
const mime={html:'text/html',js:'text/javascript',png:'image/png',otf:'font/otf',ttf:'font/ttf'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));
await p.goto(`http://localhost:${srv.address().port}/${path.relative(root,pz)}/motor/portada.html?${id}`);await p.waitForFunction('window.ok');
const u=await p.evaluate(()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);titular(P.dur-.05);const c=document.createElement('canvas');c.width=1080;c.height=1350;c.getContext('2d').drawImage(cv,0,-330);return c.toDataURL('image/png')});
fs.writeFileSync(capa,Buffer.from(u.split(',')[1],'base64'));// bordes difuminados, para que el clip se funda con el fondo
const m=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=576;c.height=1024;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,576,1024);for(const [x0,y0,x1,y1] of [[0,0,30,0],[576,0,546,0],[0,0,0,110]]){const d=q.createLinearGradient(x0,y0,x1,y1);d.addColorStop(0,'#000');d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(0,0,576,1024)}return c.toDataURL('image/png')});
fs.writeFileSync('/tmp/w/borde.png',Buffer.from(m.split(',')[1],'base64'));await b.close();srv.close();
if(clip)x('ffmpeg',['-y','-loglevel','error','-ss',ini,'-t',dur,'-i',clip,'-i',capa,'-loop','1','-t',dur,'-i','/tmp/w/borde.png','-filter_complex',`[0:v]fps=30,split[a][b];[a]scale=108:135:force_original_aspect_ratio=increase,crop=108:135,gblur=6,scale=1080:1350,eq=brightness=-.18[f];[b]scale=iw*${esc}:-2:flags=lanczos,unsharp=5:5:.5,format=yuva420p[c0];[2:v]fps=30,format=gray[m0];[m0][c0]scale2ref[m][c1];[c1][m]alphamerge[c];[f][c]overlay=(W-w)/2:${dy}[v];[v][1:v]overlay=0:0,setsar=1,format=yuv420p`,'-an','-c:v','libx264','-preset','medium','-crf','20','-maxrate','6M','-bufsize','6M','-movflags','+faststart',sal],{stdio:'inherit'});
if(clip)x('ffmpeg',['-y','-loglevel','error','-ss',String(dur-.1),'-i',sal,'-frames:v','1',sal.replace('.mp4','-portada-fija.png')])})();
