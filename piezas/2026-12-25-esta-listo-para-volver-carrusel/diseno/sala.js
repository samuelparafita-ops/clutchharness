// Sala de readaptación de noche: suelo oscuro con brillo y líneas, pared con tiras de luz, camilla y balón. Todo generado aquí.
import {T} from './jugador.js';
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export function sala(){
 const g=new T.Group(),std=o=>new T.MeshStandardMaterial(o),caja=(w,h,d,m,x,y,z,p=g)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const goma=lienzo(512,512,(c,w,h)=>{c.fillStyle='#2b2c31';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=rnd();c.fillStyle=v>.93?'rgba(255,110,80,.35)':v>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.22)';c.fillRect(rnd()*w,rnd()*h,2+rnd()*2,2+rnd()*2)}});goma.wrapS=goma.wrapT=T.RepeatWrapping;goma.repeat.set(40,12);
 const suelo=new T.Mesh(new T.PlaneGeometry(80,24),std({map:goma,roughness:.55,metalness:.1}));suelo.rotation.x=-Math.PI/2;suelo.position.z=4;suelo.receiveShadow=true;g.add(suelo);
 // calles: blancas y una naranja
 for(const [z,c] of[[-1.15,'#d8d8d8'],[.75,'#ff5a3a'],[2.6,'#d8d8d8']]){const m=new T.Mesh(new T.PlaneGeometry(80,.06),std({color:c,roughness:.6}));m.rotation.x=-Math.PI/2;m.position.set(0,.006,z);m.receiveShadow=true;g.add(m)}
 for(let x=-39;x<40;x+=1){const m=new T.Mesh(new T.PlaneGeometry(.04,x%5?.18:.42),std({color:'#cfcfcf'}));m.rotation.x=-Math.PI/2;m.position.set(x,.007,-1.15+(x%5?.12:.24));g.add(m)}
 const pared=std({color:'#30333d',roughness:.9});caja(80,7,.3,pared,0,3.5,-4.6);caja(80,.9,.12,std({color:'#17181d',roughness:.6}),0,.45,-4.38);
 // tiras de luz inclinadas y paneles entre ellas
 const roja=new T.MeshBasicMaterial({color:new T.Color(3.2,.62,.30)}),blanca=new T.MeshBasicMaterial({color:new T.Color(1.9,2.0,2.3)});
 for(let i=-10;i<=10;i++){const x=i*3.6,t=caja(.07,2.0,.05,i%2?roja:blanca,x,1.95,-4.40);t.rotation.z=-.30;t.castShadow=false;caja(1.9,2.6,.06,std({color:'#262932',roughness:.7}),x+1.8,2.6,-4.42)}
 // material del fondo: mancuerneros, balones y discos
 const neg=std({color:'#0d0e11',roughness:.5}),nar=std({color:'#d8452c',roughness:.6}),gri=std({color:'#8d929c',roughness:.35,metalness:.6});
 for(const x0 of[-26,-13,-4.4,6.2,17,28]){for(const y of[.42,.86]){caja(2.1,.06,.42,neg,x0,y,-3.95);for(let k=0;k<6;k++){const p=new T.Group();p.position.set(x0-.85+k*.34,y+.12,-3.95);for(const z of[-.13,.13]){const d=new T.Mesh(new T.CylinderGeometry(.085,.085,.10,6),k%3==1?nar:neg);d.rotation.x=Math.PI/2;d.position.z=z;d.castShadow=true;p.add(d)}const b=new T.Mesh(new T.CylinderGeometry(.016,.016,.2,8),gri);b.rotation.x=Math.PI/2;p.add(b);g.add(p)}}for(const x of[-1.02,1.02])caja(.06,1.0,.42,neg,x0+x,.5,-3.95)}
 for(const [x,r,c] of[[4.3,.24,'#59606e'],[10.4,.36,'#d8452c'],[-18,.34,'#59606e'],[22,.36,'#d8452c']]){const b=new T.Mesh(new T.SphereGeometry(r,32,20),std({color:c,roughness:.4}));b.position.set(x,r,-3.6);b.castShadow=true;g.add(b)}
 // camilla
 const cam=new T.Group(),cu=std({color:'#16171b',roughness:.45});const co=caja(2.05,.10,.70,cu,0,.70,0,cam);caja(2.0,.05,.62,gri,0,.62,0,cam);for(const x of[-.75,.75]){caja(.07,.60,.07,gri,x,.31,0,cam);caja(.10,.05,.62,gri,x,.03,0,cam)}g.add(cam);
 // balón
 const tb=lienzo(512,256,(c,w,h)=>{c.fillStyle='#f2f2f2';c.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.fillStyle=(i+j)%3?'#1a1a1a':'#ff5a3a';c.beginPath();for(let k=0;k<5;k++)c.lineTo(64+i*128+(j%2)*64+32*Math.cos(k*1.2566),42+j*86+20*Math.sin(k*1.2566));c.fill()}});
 const balon=new T.Mesh(new T.SphereGeometry(.11,32,20),std({map:tb,roughness:.4}));balon.castShadow=true;g.add(balon);
 // conos
 const conos=new T.Group();for(let i=-10;i<=10;i++){const c=new T.Mesh(new T.ConeGeometry(.10,.24,20),nar);c.position.set(i*2.4,.12,-1.75);c.castShadow=true;conos.add(c)}g.add(conos);
 return Object.assign(g,{camilla:cam,balon,conos})}
