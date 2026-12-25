// Edificio abierto por delante, con una fase de la recuperación en cada planta, y el salón con la tele. Todo generado aquí.
import {T} from './jugador.js';
export const H=2.9,AN=2.55;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.85,...o});
export function edificio(){
 const g=new T.Group(),P=[];
 const caja=(p,x,y,z,w,h,d,m,ry=0)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const cil=(p,x,y,z,r,h,m,rx=0,rz=0,r2=r)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r,h,28),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const madera=lienzo(1024,512,(c,w,h)=>{for(let i=0;i<8;i++){for(let x=-rnd()*300;x<w;x+=330){const v=150+rnd()*36;c.fillStyle=`rgb(${v+30},${v-8},${v-58})`;c.fillRect(x,i*64,328,62)}}c.globalAlpha=.10;for(let i=0;i<900;i++){c.fillStyle=rnd()>.5?'#fff':'#3a1e08';c.fillRect(rnd()*w,rnd()*h,60+rnd()*160,1)}});
 const goma=lienzo(512,512,(c,w,h)=>{c.fillStyle='#2b2d33';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=`rgba(${rnd()>.9?'255,96,73':'190,195,205'},${.10+rnd()*.25})`;c.fillRect(rnd()*w,rnd()*h,2,2)}});
 const rotulo=(n,t,col)=>{const m=new T.Mesh(new T.PlaneGeometry(2.35,.65),new T.MeshStandardMaterial({transparent:true,roughness:.9,map:lienzo(1300,360,(c,w,h)=>{c.fillStyle=col;c.textBaseline='middle';c.font='330px ID';c.fillText(n,10,h/2+16);const a=c.measureText(n).width+50;c.font='76px ID';c.globalAlpha=.75;c.fillText('FASE',a,92);c.globalAlpha=1;c.font='168px ID';c.letterSpacing='-6px';c.fillText(t,a-4,226)})}));return m};
 const cfg=[['#33507d','#2a3344'],['#d9e4dc','#c9b08a'],['#e9b98c','#c9a47a'],['#3b3f4a','#26282e'],[null,null]];
 for(let k=0;k<5;k++){const p=new T.Group();p.position.y=k*H;g.add(p);P.push(p);const [mu]=cfg[k];
  const sue=k==3?M('#fff',{map:goma}):k==0?M('#8e9bb0',{roughness:.4}):M('#fff',{map:madera,roughness:.6});
  caja(p,0,-.06,-1.6,AN*2,.12,3.2,sue);caja(p,0,-.13,-1.55,AN*2+.24,.16,3.34,M('#eceae4')); // forjado
  if(mu){caja(p,0,H/2,-3.24,AN*2,H,.08,M(mu));for(const s of[-1,1])caja(p,s*(AN+.06),H/2,-1.6,.12,H,3.28,M(k==3?'#454a57':mu));caja(p,0,.06,-3.18,AN*2,.12,.05,M('#f4f2ec'));
   const l=new T.PointLight(k==0?'#6f9dff':'#ffe2b8',k==0?6:11,6,1.6);l.position.set(0,H-.35,-1.0);p.add(l);p.luz=l;p.luz0=l.intensity}
  p.userData.mats=[]}
 P.forEach((p,k)=>{if(k==1||k==2||k==3){const r=rotulo(k,['','DOBLAR','ANDAR','FUERZA'][k],k==3?'#ff6a4d':k==1?'#1f5f55':'#8c3b1c');r.position.set(-.28,2.44,-3.19);p.add(r)}});
 // 0 · habitación de noche
 {const p=P[0],bl=M('#e6ecf5',{roughness:.7}),me=M('#9aa6b8',{metalness:.7,roughness:.3});caja(p,.15,.42,-1.55,2.15,.10,.96,me);caja(p,.15,.56,-1.55,2.1,.18,.92,bl);const al=caja(p,-.70,.70,-1.55,.42,.13,.62,M('#ffffff'));al.rotation.z=.12;caja(p,-.97,.72,-1.55,.05,.7,.96,me);caja(p,1.25,.60,-1.55,.05,.42,.96,me);for(const x of[-.85,1.15])for(const z of[-1.95,-1.15])cil(p,x,.2,z,.03,.4,me);
  p.cojin=caja(p,.72,.735,-1.46,.62,.20,.36,M('#cfd9ea'));
  // ventana con luna
  const v=new T.Mesh(new T.PlaneGeometry(1.25,1.25),new T.MeshBasicMaterial({map:lienzo(512,512,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);G.addColorStop(0,'#0b1a3e');G.addColorStop(1,'#26467f');c.fillStyle=G;c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,255,${rnd()})`;c.fillRect(rnd()*w,rnd()*h*.7,2.5,2.5)}c.shadowColor='#cfe0ff';c.shadowBlur=60;c.fillStyle='#f3f6ff';c.beginPath();c.arc(350,150,54,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#0a1430';for(let x=0;x<w;x+=64)c.fillRect(x,h-40-rnd()*110,60,200)})}));v.position.set(.55,1.95,-3.18);p.add(v);const fr=M('#dfe6f2');for(const[x,y,w,h]of[[0,.64,1.36,.06],[0,-.64,1.36,.06],[-.65,0,.06,1.3],[.65,0,.06,1.3],[0,0,.04,1.25]])caja(p,.55+x,1.95+y,-3.15,w,h,.05,fr);
  cil(p,-1.45,1.0,-2.1,.018,2.0,me);cil(p,-1.45,.03,-2.1,.2,.05,me);const s=caja(p,-1.35,1.85,-2.1,.16,.26,.05,M('#dff1ff',{transparent:true,opacity:.75}));
  p.silla=new T.Group();const as=M('#4a5f86');caja(p.silla,0,.43,0,.46,.06,.46,as);caja(p.silla,0,.75,-.24,.46,.5,.05,as);for(const x of[-.2,.2])for(const z of[-.2,.2])cil(p.silla,x,.21,z,.018,.42,me);p.add(p.silla)}
 // 1 · camilla
 {const p=P[1],me=M('#c9ced6',{metalness:.6,roughness:.35});caja(p,.1,.69,-1.35,2.1,.12,.72,M('#e4573f',{roughness:.55}));caja(p,.1,.60,-1.35,2.0,.06,.62,M('#f4f1ea'));for(const x of[-.75,.95])for(const z of[-1.62,-1.08])cil(p,x,.29,z,.035,.58,me);caja(p,-.72,.79,-1.35,.42,.09,.5,M('#fff'));
  const pl=(x,z)=>{cil(p,x,.17,z,.17,.34,M('#c4704a'),0,0,.21);for(let i=0;i<13;i++){const h=new T.Mesh(new T.SphereGeometry(.12,10,8),M(i%2?'#3f7d4a':'#57985c'));h.scale.set(.42,2.2,.16);const a=i*2.4;h.position.set(x+Math.sin(a)*.13,.62+.06*(i%4),z+Math.cos(a)*.13);h.rotation.set(Math.cos(a)*.5,a,-Math.sin(a)*.5);h.castShadow=true;p.add(h)}};pl(2.1,-2.75);P.planta=pl;
  const es=M('#b98b5c');caja(p,1.75,1.55,-3.05,1.1,.05,.28,es);[['#e9f0ee',.2],['#e4573f',.16],['#2f6f86',.24],['#f0c75a',.14]].forEach(([c,h],i)=>cil(p,1.4+i*.23,1.58+h/2,-3.05,.075,h,M(c)));
  // rodillo y balón
  const b=new T.Mesh(new T.SphereGeometry(.30,32,24),M('#3e8fb0',{roughness:.45}));b.position.set(-2.05,.30,-2.6);b.castShadow=true;p.add(b)}
 // 2 · barras paralelas
 {const p=P[2],me=M('#f3efe8',{metalness:.2,roughness:.4}),b=M('#8c5a32',{roughness:.5});for(const z of[-1.75,-1.0]){cil(p,0,.94,z,.024,4.2,b,0,Math.PI/2);for(const x of[-1.75,0,1.75]){cil(p,x,.47,z,.026,.94,me);caja(p,x,.02,z,.3,.04,.12,me)}}
  caja(p,0,.012,-1.38,4.2,.02,.52,M('#cf5b3c'));for(let i=0;i<7;i++)caja(p,-1.8+i*.6,.026,-1.38,.03,.006,.5,M('#ffe8d4'));
  // espejo
  caja(p,1.45,1.35,-3.19,1.5,1.9,.03,M('#fff4e2'));caja(p,1.45,1.35,-3.17,1.4,1.8,.02,M('#b9d2dc',{metalness:.9,roughness:.12}))}
 // 3 · gimnasio
 {const p=P[3],me=M('#8b919c',{metalness:.8,roughness:.3}),ne=M('#15171b',{roughness:.6});for(const x of[-.72,.72]){caja(p,x,.98,-2.0,.09,1.96,.09,ne);caja(p,x,.05,-1.6,.09,.09,1.2,ne)}caja(p,0,1.92,-2.0,1.5,.09,.09,ne);
  p.barra=new T.Group();cil(p.barra,0,0,0,.016,2.1,me,0,Math.PI/2);for(const s of[-1,1]){cil(p.barra,s*.80,0,0,.225,.05,M('#e8452f',{roughness:.5}),0,Math.PI/2);cil(p.barra,s*.86,0,0,.225,.05,M('#e8452f',{roughness:.5}),0,Math.PI/2);cil(p.barra,s*.92,0,0,.17,.04,M('#f2c33c'),0,Math.PI/2)}p.add(p.barra);
  for(let r=0;r<2;r++){caja(p,1.85,.35+r*.42,-2.8,1.15,.05,.3,ne);for(let i=0;i<4;i++){const x=1.45+i*.27,y=.46+r*.42;cil(p,x,y,-2.8,.018,.26,me,Math.PI/2);for(const z of[-2.9,-2.7])cil(p,x,y,z,.07+r*.012,.07,ne,Math.PI/2)}}for(const x of[1.3,2.4])caja(p,x,.45,-2.8,.05,.9,.3,ne);
  const kb=(x,z,c,s)=>{const b=new T.Mesh(new T.SphereGeometry(.12*s,20,16),M(c));b.position.set(x,.12*s,z);b.castShadow=true;p.add(b);const a=new T.Mesh(new T.TorusGeometry(.075*s,.016,10,24),ne);a.position.set(x,.25*s,z);p.add(a)};kb(-2.1,-2.2,'#e8452f',1);kb(-1.8,-2.5,'#f2c33c',.9)}
 // 4 · terraza con la cinta de correr
 {const p=P[4],ne=M('#22252c',{roughness:.5}),me=M('#c9ced6',{metalness:.6,roughness:.35});p.cinta=new T.Group();p.cinta.position.set(-.35,0,-1.35);p.add(p.cinta);const c=p.cinta;caja(c,0,.09,0,2.0,.16,.80,ne);p.lona=lienzo(256,64,(x,w,h)=>{x.fillStyle='#17191e';x.fillRect(0,0,w,h);x.fillStyle='#343842';for(let i=0;i<w;i+=32)x.fillRect(i,0,3,h)});p.lona.wrapS=T.RepeatWrapping;p.lona.repeat.set(3,1);const lo=new T.Mesh(new T.PlaneGeometry(1.9,.56),M('#fff',{map:p.lona}));lo.rotation.x=-Math.PI/2;lo.position.y=.176;lo.receiveShadow=true;c.add(lo);for(const z of[-.36,.36])caja(c,0,.185,z,1.96,.03,.07,me);
  for(const z of[-.37,.37]){const b=cil(c,.98,.72,z,.025,1.15,me,0,-.12);caja(c,.80,1.12,z,.5,.04,.05,ne)}caja(c,1.07,1.30,0,.06,.24,.78,ne);const pa=caja(c,1.03,1.32,0,.02,.16,.4,new T.MeshBasicMaterial({color:'#5fe0a0'}));
  const ba=M('#f3f1ea');for(let x=-AN+.05;x<=AN;x+=.30)cil(p,x,.46,-3.1,.014,.92,ba);caja(p,0,.94,-3.1,AN*2+.1,.05,.07,M('#b98b5c'));P.planta2=1;
  const r=rotulo('4','CORRER','#ffffff');r.material.emissive=new T.Color('#fff');r.material.emissiveMap=r.material.map;r.material.emissiveIntensity=.55;r.position.set(-.28,2.52,-3.05);p.add(r);p.rot=r;
  for(const x of[-2.3,2.3])cil(p,x,1.72,-3.1,.022,3.44,ne);for(let i=0;i<=22;i++){const u=i/22,x=-2.3+4.6*u,y=3.42-.30*Math.sin(Math.PI*u);const b=new T.Mesh(new T.SphereGeometry(.035,10,8),new T.MeshBasicMaterial({color:'#ffd98c'}));b.position.set(x,y,-3.1);p.add(b)}
  // maceta de la terraza
  cil(p,2.15,.2,-2.6,.19,.4,M('#e8e3d8'),0,0,.23);for(let i=0;i<16;i++){const h=new T.Mesh(new T.SphereGeometry(.12,10,8),M(i%2?'#3f7d4a':'#6aa65c'));h.scale.set(.3,2.8,.14);const a=i*2.4;h.position.set(2.15+Math.sin(a)*.14,.74+.05*(i%4),-2.6+Math.cos(a)*.14);h.rotation.set(Math.cos(a)*.6,a,-Math.sin(a)*.6);h.castShadow=true;p.add(h)}}
 // suelo de la calle
 const ca=new T.Mesh(new T.PlaneGeometry(120,60),M('#39414f'));ca.rotation.x=-Math.PI/2;ca.position.y=-.22;ca.receiveShadow=true;g.add(ca);
 // ciudad de fondo
 const ci=new T.Group();g.add(ci);const ven=lienzo(256,512,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);for(let y=14;y<h-10;y+=26)for(let x=12;x<w-12;x+=26)if(rnd()>.80){c.fillStyle=`rgba(255,${190+rnd()*50},120,${.15+rnd()*.5})`;c.fillRect(x,y,13,15)}});const mc=new T.MeshStandardMaterial({color:'#59657c',roughness:1,emissive:'#fff',emissiveMap:ven,emissiveIntensity:1});g.mc=mc;
 for(let i=0;i<34;i++){const w=3+rnd()*4,h=Math.abs(-46+i*2.8)<11?4+rnd()*4:6+rnd()*17,o=new T.Mesh(new T.BoxGeometry(w,h,4),mc);o.position.set(-46+i*2.8,h/2-.3,-24-rnd()*22);ci.add(o)}
 g.P=P;return g}
// cielo: una esfera con degradado que va de la noche al atardecer
export function cielo(){const u={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()}};const m=new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,c;void main(){float h=normalize(p).y*2.2+.12;vec3 k=mix(a,b,smoothstep(.0,.32,h));k=mix(k,c,smoothstep(.28,.95,h));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}'});const o=new T.Mesh(new T.SphereGeometry(150,32,24),m);o.u=u;const E=[[0,'#26365f','#101c40','#060b1e'],[1,'#ffc6a0','#8fb4dd','#3f74b8'],[2,'#e9f2f7','#9ccbee','#4f97d8'],[3,'#ffe0b0','#9cc3dc','#5a94c8'],[4,'#ffb067','#f08a66','#5a5a9c'],[5,'#1c2a52','#0e1838','#050916']].map(([k,...c])=>[k,c.map(x=>new T.Color(x))]);
 o.hora=h=>{h=Math.max(0,Math.min(5,h));const i=Math.min(4,Math.floor(h)),f=h-i;['a','b','c'].forEach((k,j)=>u[k].value.copy(E[i][1][j]).lerp(E[i+1][1][j],f))};return o}
// salón: tele grande que pinta la final (otra escena) y luz que cambia con ella
export function salon(tex){const g=new T.Group();const c=(x,y,z,w,h,d,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 c(0,-.05,0,9,.1,9,M('#5a4030',{roughness:.7}));c(0,1.6,-3.0,9,3.4,.1,M('#2b3a4a'));c(-3.2,1.6,0,.1,3.4,9,M('#2b3a4a'));c(3.2,1.6,0,.1,3.4,9,M('#2b3a4a'));c(0,1.6,4.2,9,3.4,.1,M('#33404e'));
 c(0,1.62,-2.90,2.72,1.58,.08,M('#0b0c0f',{roughness:.3}));const p=new T.Mesh(new T.PlaneGeometry(2.6,1.46),new T.MeshBasicMaterial({map:tex,toneMapped:false}));p.position.set(0,1.62,-2.85);g.add(p);
 c(0,.28,-2.72,3.0,.5,.44,M('#7a5236'));c(1.9,.7,2.9,.9,.08,.4,M('#7a5236'));
 for(const [x,y,w,h,k] of[[-1.5,1.75,.62,.8,'#e4573f'],[-.75,1.95,.5,.5,'#f0c75a'],[1.35,1.8,.8,.6,'#5fa3a0']]){c(x,y,4.13,w,h,.04,M('#eee8dc'));c(x,y,4.11,w-.12,h-.12,.04,M(k))}
 c(-2.2,.9,3.4,.03,1.8,.03,M('#c9a86a'));const la=new T.Mesh(new T.CylinderGeometry(.16,.28,.34,24,1,true),new T.MeshStandardMaterial({color:'#ffe7bd',emissive:'#ffb862',emissiveIntensity:1,side:T.DoubleSide}));la.position.set(-2.2,1.9,3.4);g.add(la);
 const tv=new T.PointLight('#8fd0ff',9,9,1.3);tv.position.set(0,1.6,-2.3);tv.castShadow=true;tv.shadow.mapSize.set(1024,1024);tv.shadow.bias=-.002;tv.shadow.radius=4;const lam=new T.PointLight('#ffb870',7,8,1.5);lam.position.set(-1.7,2.1,2.6);g.add(tv,lam);Object.assign(g,{tv,lam,la});return g}
