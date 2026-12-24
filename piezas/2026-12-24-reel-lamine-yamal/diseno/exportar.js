// node exportar.js foto t1,t2…  |  node exportar.js video [procesos]  · necesita tiempos.js (audio.py), lib/ y shots/ (ver texto.md)
const {chromium}=require('playwright'),{spawn,execSync}=require('child_process'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..'),mime={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const abre=async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));p.on('console',m=>/falta/.test(m.text())&&console.log(m.text()));
 await p.goto(`http://localhost:${srv.address().port}/${path.relative(root,__dirname)}/reel.html`);await p.waitForFunction('window.ok',null,{timeout:180000});return [b,p]};
const parte=async(k,a,z)=>{const [b,p]=await abre();const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`partes/${k}.mp4`],{stdio:['pipe',1,2]});
 for(let i=a;i<z;i++){await p.evaluate(t=>seek(t),i/30);if(!ff.stdin.write(await p.screenshot({type:'jpeg',quality:94})))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()};
(async()=>{await new Promise(r=>srv.listen(0,r));fs.mkdirSync('partes',{recursive:true});
if(process.argv[2]=='foto'){const [b,p]=await abre();for(const t of process.argv[3].split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`st_${t.padStart(5,'0')}.jpg`,type:'jpeg',quality:85})}await b.close()}
else{const n=+process.argv[3]||3;const [b,p]=await abre(),f=Math.round(await p.evaluate(()=>D)*30);await b.close();await Promise.all([...Array(n)].map((_,k)=>parte(k,Math.round(f*k/n),Math.round(f*(k+1)/n))));
 fs.writeFileSync('partes/l.txt',[...Array(n)].map((_,k)=>`file '${k}.mp4'`).join('\n'));execSync('ffmpeg -y -loglevel error -f concat -safe 0 -i partes/l.txt -c copy mudo.mp4')}
srv.close()})()
