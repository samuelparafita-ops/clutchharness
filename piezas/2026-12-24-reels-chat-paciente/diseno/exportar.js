// node exportar.js <0|1> [t1,t2,...]  · con tiempos saca fotogramas; sin ellos, el vídeo mudo. Necesita shots/ con las capturas de la app.
const {chromium}=require('playwright'),{spawn}=require('child_process');
(async()=>{const n=+process.argv[2],st=process.argv[3];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+__dirname+'/reel.html');await p.evaluate(n=>load(n),n);
if(st)for(const t of st.split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`st_${n}_${t.padStart(4,'0')}.jpg`,type:'jpeg',quality:85})}
else{const f=Math.round(await p.evaluate(()=>D)*30);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`mudo_${n}.mp4`],{stdio:['pipe',1,2]});
for(let i=0;i<f;i++){await p.evaluate(t=>seek(t),i/30);const j=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})()
