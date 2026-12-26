// textos que se salen o rozan el borde. Desde la carpeta de un reel con tiempos.js: node ../../motor/bordes.js [paso en s]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..'),dir=process.cwd(),mime={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',otf:'font/otf',ttf:'font/ttf'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
srv.listen(0,async()=>{const b=await chromium.launch({}),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('console',m=>/falta/.test(m.text())&&console.log(m.text()));p.on('pageerror',e=>console.log(e.message));
 await p.goto(`http://localhost:${srv.address().port}/${path.relative(root,dir)}/reel.html`);await p.waitForFunction('window.ok',null,{timeout:30000});
 const r=await p.evaluate(paso=>{const R={};let T=0;const P=CanvasRenderingContext2D.prototype,f=P.fillText;
  P.fillText=function(s,x,y,...z){if(this.canvas===cv&&this.globalAlpha>.6&&String(s).trim()){const m=this.measureText(s),t=this.getTransform(),q=[[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent],[x+m.actualBoundingBoxRight,y+m.actualBoundingBoxDescent]].map(([a,b])=>[t.a*a+t.c*b+t.e,t.b*a+t.d*b+t.f]),X=q.map(v=>v[0]),Y=q.map(v=>v[1]),e=[Math.min(...X),Math.min(...Y),1080-Math.max(...X),1920-Math.max(...Y)].map(Math.round);
   if(Math.min(...e)<34&&e[0]<1060&&e[1]<1900&&e[2]<1060&&e[3]<1900){const o=R[s]||=[0,T,T,e];o[0]++;o[2]=T;if(Math.min(...e)<Math.min(...o[3]))o[3]=e}}return f.call(this,s,x,y,...z)};
  for(T=0;T<D;T+=paso)seek(T);return R},+process.argv[2]||.5);
 for(const k in r)if(r[k][0]>1)console.log(`  «${k}» ${r[k][1].toFixed(1)}-${r[k][2].toFixed(1)}s  izq,arr,der,aba ${r[k][3]}`);await b.close();srv.close()});
