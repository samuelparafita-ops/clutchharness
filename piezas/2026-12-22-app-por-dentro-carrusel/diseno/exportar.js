const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const n=+process.argv[2],st=process.argv[3];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/carrusel.html');await p.evaluate(n=>load(n),n);
if(st){for(const t of st.split(',')){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`st_${n}_${t}.jpg`,type:'jpeg',quality:85})}}
else{const D=await p.evaluate(()=>D),f=D*30;const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-shortest','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:a','aac','-movflags','+faststart',`out_${n+1}.mp4`],{stdio:['pipe',1,2]});
for(let i=0;i<f;i++){await p.evaluate(t=>seek(t),i/30);const j=await p.screenshot({type:'jpeg',quality:97});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})()
