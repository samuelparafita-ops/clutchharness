// Estadio de noche: césped con briznas, líneas, vallas led con texto, grada, focos y portería. Todo generado aquí.
import {T} from './jugador.js';
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export function estadio(){
 const g=new T.Group();
 const cesped=lienzo(1024,1024,(c,w,h)=>{c.fillStyle='#1d5424';c.fillRect(0,0,w,h);c.fillStyle='#246630';c.fillRect(0,0,w,h/2);for(let i=0;i<60000;i++){const v=rnd();c.fillStyle=v>.5?`rgba(130,190,90,${.05+rnd()*.10})`:`rgba(0,15,0,${.06+rnd()*.12})`;c.fillRect(rnd()*w,rnd()*h,1.5,3+rnd()*6)}});
 cesped.wrapS=cesped.wrapT=T.RepeatWrapping;cesped.repeat.set(14,14);
 const suelo=new T.Mesh(new T.PlaneGeometry(140,140),new T.MeshStandardMaterial({map:cesped,roughness:.95}));suelo.rotation.x=-Math.PI/2;suelo.receiveShadow=true;g.add(suelo);
 const lin=new T.Group(),ml=new T.MeshStandardMaterial({color:'#dfe6df',roughness:.9});const L=(x,z,w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),ml);m.rotation.x=-Math.PI/2;m.position.set(x,.008,z);m.receiveShadow=true;lin.add(m)};
 L(6.4,0,.12,110);for(const z of[-38,-22,-5.6,10.9,27.4])L(-13,z,39,.12);L(-13,44,60,.12);L(-9.2,27.5+8.2,.12,16.5);L(-32,27.5+8.2,.12,16.5);L(-20,33,.24,.24);g.add(lin);
 // briznas: dos capas (una tupida cerca y otra abierta lejos) fijas en el campo; se repiten alrededor de «centro» y se funden con el suelo antes de acabar
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([-.004,0,0,.004,0,0,.002,.034,.006],3));bg.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));
 const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),br=new T.Group(),centro={value:new T.Vector2()};
 for(const [R,NB,esc,i0] of[[4.6,95000,1,.45],[13,170000,1.7,.30]]){const m=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide});m.customProgramCacheKey=()=>'brizna'+R;
  m.onBeforeCompile=h=>{h.uniforms.cc=centro;const f=`vec4 brizna(vec4 p,out float d){p=instanceMatrix*p;vec2 b=instanceMatrix[3].xz,w=mod(b-cc+${R.toFixed(1)},${(2*R).toFixed(1)})-${R.toFixed(1)}+cc;d=length(w-cc)/${R.toFixed(1)};float k=1.-smoothstep(${i0},.98,d+.22*sin(b.x*3.1+b.y*1.7)*sin(b.y*2.3));p.xz+=w-b;p.y=p.y*k-.012*(1.-k);return p;}`;
   h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nuniform vec2 cc;').replace('void main() {',f+'\nvoid main() {').replace('#include <project_vertex>','float dB;vec4 pB=brizna(vec4(transformed,1.),dB);vec4 mvPosition=viewMatrix*pB;gl_Position=projectionMatrix*mvPosition;').replace('#include <worldpos_vertex>','vec4 worldPosition=pB;').replace('#include <defaultnormal_vertex>','vec3 transformedNormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);');
   h.fragmentShader=h.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal),nonPerturbedNormal=normal;')};
  const x=new T.InstancedMesh(bg,m,NB);for(let i=0;i<NB;i++){e.set((rnd()-.5)*.7,rnd()*6.28,(rnd()-.5)*.7);q.setFromEuler(e);const k=(.6+rnd()*.9);M.compose(new T.Vector3((rnd()*2-1)*R,0,(rnd()*2-1)*R),q,new T.Vector3(k*esc,k,k*esc));x.setMatrixAt(i,M);x.setColorAt(i,new T.Color().setHSL(.335+rnd()*.035,.52,.115+rnd()*.115))}x.receiveShadow=true;x.frustumCulled=false;br.add(x)}g.add(br);
 // grada
 const punto=lienzo(32,32,c=>{c.fillStyle='#fff';c.beginPath();c.ellipse(16,9,6,7,0,0,7);c.fill();c.beginPath();c.ellipse(16,26,12,11,0,0,7);c.fill()});
 const N=110000,pp=new Float32Array(N*3),pc=new Float32Array(N*3);const pal=[[.05,.10,.42],[.45,.02,.10],[.75,.55,.08],[.5,.5,.55],[.10,.10,.13],[.55,.36,.28]];
 for(let i=0;i<N;i++){const u=rnd(),fila=Math.floor(rnd()*34),d=fila*.78+(fila>16?3:0),y=1.7+fila*.52+(fila>16?2.2:0);let x,z;const s=rnd();if(s<.62){x=(s<.31?-46:13)+(s<.31?-d:d);z=(u-.5)*130}else{x=-17+(u-.5)*76;z=(s<.81?1:-1)*(51+d)}
  pp.set([x+(rnd()-.5)*.3,y+rnd()*.25,z+(rnd()-.5)*.3],i*3);const c=pal[Math.floor(Math.pow(rnd(),1.4)*6)],b=(.5+rnd()*.9)*(rnd()>.996?5:1);pc.set(c.map(v=>v*b),i*3)}
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(pp,3));gg.setAttribute('color',new T.BufferAttribute(pc,3));const grada=new T.Points(gg,new T.PointsMaterial({size:.5,map:punto,alphaTest:.5,vertexColors:true,fog:true}));g.add(grada);
 const muros=new T.Group();g.add(muros);const mg=new T.MeshStandardMaterial({color:'#0b0e18',roughness:1,side:T.DoubleSide});for(const [x,z,ry] of[[29,0,0],[-62,0,0],[-17,67,Math.PI/2],[-17,-67,Math.PI/2]]){const m=new T.Mesh(new T.PlaneGeometry(150,40),mg);m.position.set(x,9.5,z);m.rotation.order='YXZ';m.rotation.y=(ry?0:Math.PI/2);m.rotation.x=(x>0&&!ry||z<0?1:-1)*0;muros.add(m)}
 // vallas led
 const cache={};const led=(txt,col='#ffffff',fondo='#0a1d6b')=>cache[txt+col+fondo]??=lienzo(2048,128,(c,w,h)=>{const G=c.createLinearGradient(0,0,w,0);G.addColorStop(0,fondo);G.addColorStop(.5,'#6d0a26');G.addColorStop(1,fondo);c.fillStyle=G;c.fillRect(0,0,w,h);c.fillStyle=col;c.font='92px ID';c.textBaseline='middle';c.textAlign='center';c.fillText(txt,w/2,h/2+6);c.fillStyle='rgba(0,0,0,.20)';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1)});
 const vallas=[];const V=(x,z,ry,len)=>{const m=new T.Mesh(new T.PlaneGeometry(len,1.0),new T.MeshBasicMaterial({color:'#c8c8c8'}));m.position.set(x,.52,z);m.rotation.y=ry;m.userData.len=len;g.add(m);vallas.push(m)};
 V(9.4,0,-Math.PI/2,112);V(-17,48.5,Math.PI,54);V(-43,0,Math.PI/2,112);
 const pon=(txt,off=0,col,fondo)=>{for(const m of vallas){const t0=led(txt,col,fondo);if(m.material.map!==m.userData[t0.uuid]){let t=m.userData[t0.uuid];if(!t){t=t0.clone();t.wrapS=T.RepeatWrapping;t.repeat.set(m.userData.len/16,1);t.needsUpdate=true;m.userData[t0.uuid]=t}m.material.map=t;m.material.needsUpdate=true}m.material.map.offset.x=off}};
 // focos
 const tf=lienzo(256,256,(c)=>{const G=c.createRadialGradient(128,128,2,128,128,126);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.10,'rgba(235,242,255,.8)');G.addColorStop(.35,'rgba(160,190,255,.16)');G.addColorStop(1,'rgba(120,150,255,0)');c.fillStyle=G;c.fillRect(0,0,256,256)});
 const focos=new T.Group();for(const [x,z] of[[27,-40],[27,-12],[27,16],[27,44],[-58,-30],[-58,0],[-58,30],[-36,64],[-14,64],[8,64],[-20,-64],[8,-64]])for(let k=0;k<3;k++){const m=new T.Sprite(new T.SpriteMaterial({map:tf,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(x,23,z+k*1.5);m.scale.setScalar(k==1?15:6);focos.add(m)}g.add(focos);
 // portería en z=44, centrada en x=-20.6
 const P=new T.Group(),mp=new T.MeshStandardMaterial({color:'#f4f6f8',roughness:.35});const T_=(a,b)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),m=new T.Mesh(new T.CylinderGeometry(.06,.06,A.distanceTo(B),12),mp);m.position.copy(A).lerp(B,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());m.castShadow=true;P.add(m)};
 T_([-3.66,0,0],[-3.66,2.44,0]);T_([3.66,0,0],[3.66,2.44,0]);T_([-3.72,2.44,0],[3.72,2.44,0]);
 const red=[];const D=2;const pz=(u,v,b)=>{const x=-3.66+7.32*u;let y=2.44*v,z=D-(v>.5?(v-.5)*1.2:0);if(b){const d=Math.hypot(x-b.x,y-b.y);z+=b.a*Math.exp(-d*d*1.6)}return[x,y,z]};
 const rg=new T.BufferGeometry(),nx=56,ny=20;const llena=b=>{const o=[];for(let i=0;i<=nx;i++)for(let j=0;j<ny;j++)o.push(...pz(i/nx,j/ny,b),...pz(i/nx,(j+1)/ny,b));for(let j=0;j<=ny;j++)for(let i=0;i<nx;i++)o.push(...pz(i/nx,j/ny,b),...pz((i+1)/nx,j/ny,b));for(let i=0;i<=nx;i++)o.push(-3.66+7.32*i/nx,2.44,0,...pz(i/nx,1,b));for(const s of[-3.66,3.66])for(let j=0;j<=ny;j++)o.push(s,2.44*j/ny,0,...pz(s<0?0:1,j/ny,b));rg.setAttribute('position',new T.Float32BufferAttribute(o,3))};llena();
 P.add(new T.LineSegments(rg,new T.LineBasicMaterial({color:'#dfe6f2',transparent:true,opacity:.55})));P.position.set(0,0,44);g.add(P);P.userData.llena=llena;
 // balón
 const tb=lienzo(512,256,(c,w,h)=>{c.fillStyle='#f5f5f5';c.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.fillStyle=(i+j)%2?'#e0362c':'#1b2f8f';c.beginPath();c.ellipse(64+i*128+(j%2)*64,42+j*86,34,18,.5,0,7);c.fill()}});
 const balon=new T.Mesh(new T.SphereGeometry(.11,32,20),new T.MeshStandardMaterial({map:tb,roughness:.35}));balon.castShadow=true;g.add(balon);
 // parque al atardecer para el paciente: árboles, camino y sol
 const parque=new T.Group(),tron=new T.MeshStandardMaterial({color:'#5a3c26',roughness:1});const hj=[];
 for(let i=0;i<44;i++){const a=rnd()*6.283,d=15+rnd()*34,x=Math.cos(a)*d,z=8+Math.sin(a)*d,k=1+rnd()*.9;const t=new T.Mesh(new T.CylinderGeometry(.10*k,.19*k,3*k,9),tron);t.position.set(x,1.5*k,z);t.castShadow=true;parque.add(t);const tono=rnd();
  for(let j=0;j<46;j++){const u=rnd()*6.283,v=Math.acos(2*rnd()-1),r=1.55*k*Math.cbrt(.35+.65*rnd());hj.push([x+Math.sin(v)*Math.cos(u)*r,(4.1)*k+Math.cos(v)*r*.85,z+Math.sin(v)*Math.sin(u)*r,(.34+rnd()*.34)*k,tono,Math.cos(v)])}}
 const hg=new T.IcosahedronGeometry(1,2),hp=hg.attributes.position,hn=hg.attributes.normal;for(let i=0;i<hp.count;i++){const x=hp.getX(i),y=hp.getY(i),z=hp.getZ(i),l=Math.hypot(x,y,z),f=1+.16*Math.sin(x*7+y*5)*Math.sin(z*8-y*4);hn.setXYZ(i,x/l,y/l,z/l);hp.setXYZ(i,x*f,y*f,z*f)}
 const hojas=new T.InstancedMesh(hg,new T.MeshStandardMaterial({color:'#fff',roughness:.95}),hj.length);hj.forEach(([x,y,z,k,tn,al],i)=>{q.setFromEuler(e.set(rnd()*6,rnd()*6,rnd()*6));hojas.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q,new T.Vector3(k,k*.8,k)));hojas.setColorAt(i,new T.Color().setHSL(.20+tn*.10,.50,.17+.09*al+rnd()*.05))});hojas.frustumCulled=false;parque.add(hojas);
 const cielo=lienzo(16,1024,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);[[0,'#4f7fc4'],[.22,'#8fb0d8'],[.42,'#f3cfa6'],[.52,'#ffdcae'],[1,'#ffdcae']].forEach(x=>G.addColorStop(...x));c.fillStyle=G;c.fillRect(0,0,w,h)});
 const cam_=new T.Mesh(new T.PlaneGeometry(2.6,120),new T.MeshStandardMaterial({color:'#b79a78',roughness:1}));cam_.rotation.x=-Math.PI/2;cam_.position.set(3.6,.012,0);cam_.receiveShadow=true;parque.add(cam_);const sol=new T.Sprite(new T.SpriteMaterial({map:tf,color:'#ffd9a0',blending:T.AdditiveBlending,depthWrite:false,fog:false}));sol.scale.setScalar(60);sol.position.set(55,13,20);parque.add(sol);parque.visible=false;g.add(parque);
 return Object.assign(g,{centro,cielo,muros,parque,suelo,lin,briznas:br,grada,vallas,pon,focos,porteria:P,balon,cesped})}
