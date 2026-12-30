// Motor de dibujo 2D del reel: cámara, luz de contorno, manos, personas, tanques de agua y ambiente. Todo es función del tiempo, sin estado.
const W=1080,H=1920,OR='#FF6049',OR1='#FF3734',OR2='#FF8F4C',PL='#DDE3EA';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)},eo=u=>1-(1-cl(u))**3,eb=u=>{u=cl(u);return 1+2.4*(u-1)**3+1.4*(u-1)**2};
const ru=(t,a,d)=>ss((t-a)/d),rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ruido=(t,s=0)=>Math.sin(t*1.3+s)*.5+Math.sin(t*2.17+s*1.7)*.3+Math.sin(t*3.71+s*2.3)*.2;
let g; // contexto actual
const hex=c=>(c.length==4?c="#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:0,[1,3,5]).map(i=>parseInt(c.slice(i,i+2),16)),rgba=(c,a)=>`rgba(${hex(c)},${a})`,mc=(a,b,u)=>{const A=hex(a),B=hex(b);return '#'+A.map((x,i)=>Math.round(mix(x,B[i],cl(u))).toString(16).padStart(2,'0')).join('')};
const lin=(x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,c])=>q.addColorStop(o,c));return q},rad=(x,y,r,...s)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,c])=>q.addColorStop(o,c));return q};
const luz=(x,y,r,c,a=1,ey=1)=>{if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,ey);g.fillStyle=rad(0,0,r,[0,rgba(c,a)],[.35,rgba(c,a*.42)],[.7,rgba(c,a*.1)],[1,rgba(c,0)]);g.fillRect(-r,-r,2*r,2*r);g.restore()};
const cam=(x,y,z,rot=0,p=1)=>{g.setTransform(1,0,0,1,0,0);g.translate(540,1010);g.rotate(rot*p);const k=1+(z-1)*p;g.scale(k,k);g.translate(-540-(x-540)*p,-1010-(y-1010)*p)};
// curva suave por puntos
const curva=(P,cerrada=true,k=.5)=>{const p=new Path2D(),n=P.length,q=i=>cerrada?P[(i+n)%n]:P[cl(i,0,n-1)];p.moveTo(...P[0]);for(let i=0;i<(cerrada?n:n-1);i++){const a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);p.bezierCurveTo(b[0]+(c[0]-a[0])*k/3,b[1]+(c[1]-a[1])*k/3,c[0]-(d[0]-b[0])*k/3,c[1]-(d[1]-b[1])*k/3,c[0],c[1])}if(cerrada)p.closePath();return p};
// miembro: eje suavizado con anchos variables y puntas redondas
const miembro=(P,A)=>{const n=10,E=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<n+(i==P.length-2);j++){const u=j/n,q=k=>P[cl(k,0,P.length-1)],[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)],h=k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3);const s=u*u*(3-2*u);E.push([h(0),h(1),mix(A[i],A[i+1],s)])}
 const L=[],R=[],m=E.length;for(let i=0;i<m;i++){const a=E[Math.max(0,i-1)],b=E[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,w=E[i][2];L.push([E[i][0]+nx*w,E[i][1]+ny*w]);R.push([E[i][0]-nx*w,E[i][1]-ny*w])}
 const p=new Path2D(),f=E[m-1],z=E[0],af=Math.atan2(L[m-1][1]-f[1],L[m-1][0]-f[0]),az=Math.atan2(R[0][1]-z[1],R[0][0]-z[0]);L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.arc(f[0],f[1],f[2],af,af-Math.PI,true);R.reverse().forEach(q=>p.lineTo(...q));p.arc(z[0],z[1],z[2],az,az-Math.PI,true);p.closePath();return p};
// forma con luz de contorno y sombra de corte duro: LUZ=[dx,dy] apunta hacia la luz
let LUZ=[7,-5],BORDE=PL;
const forma=(p,c,o={})=>{const [lx,ly]=o.luz||LUZ,k=o.g??1,cs=o.s||mc(c,'#05070b',.52);g.save();g.lineJoin='round';if(o.tinta!==0){g.strokeStyle='#040508';g.lineWidth=(o.tinta||5);g.stroke(p)}
 g.fillStyle=o.b||BORDE;g.fill(p);g.clip(p);g.translate(-lx*k,-ly*k);g.fillStyle=c;g.fill(p);g.translate(-lx*k*(o.d||2.2),-ly*k*(o.d||2.2));g.fillStyle=cs;g.fill(p);g.restore()};
const linea=(P,c,w=4,a=1)=>{g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(curva(P,false));g.restore()};
const caja=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const letra=(s,x,y,f,c,a=1,al='center')=>{g.save();g.globalAlpha*=a;g.font=f;g.textAlign=al;g.fillStyle=c;g.fillText(s,x,y);g.restore()};
const TIT=z=>`${z}px InterD`,MONO=z=>`${z}px Mono`,SEMI=z=>`${z}px InterS`;

// mano vista por el dorso, dedos hacia abajo. o: c (0 abierta, 1 cerrada), ab (apertura), dolor 0-1, piel
const mano=(x,y,e,o={})=>{const c=o.c||0,ab=o.ab??1,piel=mc(o.piel||'#B9795A',OR1,(o.dolor||0)*.42),b=o.dolor?mc(BORDE,OR2,o.dolor):BORDE,op={b,tinta:5};g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(e*(o.esp?-1:1),e);
 const D=[[-62,92,-.17,[54,42,32],19],[-22,108,-.05,[64,48,34],21],[20,106,.07,[60,45,33],20],[58,88,.21,[46,34,27],17]];
 forma(miembro([[2,-(o.largo||420)],[2,-420],[0,-190],[0,-20],[0,30]],[78,74,60,44,58]),piel,op); // antebrazo y muñeca
 const T=[[-52,8],[-92,mix(48,44,c)],[mix(-120,-96,c),mix(92,86,c)],[mix(-128,-66,c),mix(134,112,c)]];forma(miembro(T,[30,27,22,15]),piel,op); // pulgar
 for(const [dx,dy,an,L,w] of D){let a=an*ab,px=dx,py=dy-26;const P=[[px,py]];L.forEach((l,i)=>{const f=1-c*(i?.62:.3);a+=c*(i?-.0:.0);px+=Math.sin(a)*l*f;py+=Math.cos(a)*l*f;P.push([px,py])});forma(miembro(P,[w+2,w+1,w-1,w-5]),piel,op);
  const q=P[3];g.save();g.translate(q[0],q[1]-4);g.rotate(-a);g.globalAlpha=.55*(1-c);g.fillStyle=mc(piel,'#ffffff',.45);g.beginPath();g.ellipse(0,0,w*.5,w*.66,0,0,7);g.fill();g.restore();
  linea([[P[1][0]-w*.55,P[1][1]-2],[P[1][0],P[1][1]+3],[P[1][0]+w*.55,P[1][1]-2]],'#05070b',3.4,.42);linea([[P[2][0]-w*.45,P[2][1]],[P[2][0]+w*.45,P[2][1]]],'#05070b',3,.35)}
 forma(curva([[-46,-14],[-78,34],[-80,84],[-58,106],[-20,122],[20,120],[56,104],[76,72],[62,10],[42,-22]]),piel,op);
 for(const [dx,dy] of D)linea([[dx-10,dy-20],[dx,dy-13],[dx+10,dy-20]],'#05070b',3.4,.4);[[-28,.1],[4,0],[34,-.1]].forEach(([dx,k])=>linea([[dx*.55,-10],[dx,60]],'#05070b',3,.16));g.restore()};

// tanque de cristal con agua helada. (x,y)=centro del borde de arriba. dentro() dibuja lo que va metido
const tanque=(x,y,w,h,t,dentro,o={})=>{const ey=w*.085,ny=y+h*.17,L=x-w/2,R=x+w/2,B=y+h,r=w*.09,sem=o.s||0,Fr=o.frio??1;
 const cuerpo=(y0,m=0)=>{const p=new Path2D();p.moveTo(L+m,y0);p.lineTo(L+m,B-r);p.quadraticCurveTo(L+m,B-m,L+r,B-m);p.lineTo(R-r,B-m);p.quadraticCurveTo(R-m,B-m,R-m,B-r);p.lineTo(R-m,y0);p.ellipse(x,y0,w/2-m,ey,0,0,Math.PI,false);p.closePath();return p};
 g.save();g.fillStyle=rad(x,B+8,w*.8,[0,'rgba(0,0,0,.75)'],[.6,'rgba(0,0,0,.35)'],[1,'rgba(0,0,0,0)']);g.save();g.translate(0,(B+8)*.82);g.scale(1,.18);g.fillRect(x-w,B+8-w,2*w,2*w);g.restore();
 // cristal trasero
 g.strokeStyle='rgba(221,227,234,.35)';g.lineWidth=4;g.beginPath();g.ellipse(x,y,w/2,ey,0,Math.PI,0);g.stroke();
 const agua=new Path2D();agua.moveTo(L+7,ny);agua.lineTo(L+7,B-r);agua.quadraticCurveTo(L+7,B-7,L+r,B-7);agua.lineTo(R-r,B-7);agua.quadraticCurveTo(R-7,B-7,R-7,B-r);agua.lineTo(R-7,ny);agua.ellipse(x,ny,w/2-7,ey*.94,0,0,Math.PI,true);agua.closePath();
 g.fillStyle=lin(0,ny,0,B,[0,mc('#2F7F96','#5b6b74',1-Fr)],[.45,mc('#15495C','#323f47',1-Fr)],[1,mc('#071C27','#10161b',1-Fr)]);g.fill(agua);
 g.fillStyle=lin(0,ny-ey,0,ny+ey,[0,mc('#1C5669','#3b474e',1-Fr)],[1,mc('#7FC4D4','#96a5ad',1-Fr)]);g.beginPath();g.ellipse(x,ny,w/2-7,ey*.94,0,0,7);g.fill();
 // cáusticas
 g.save();g.clip(agua);g.globalCompositeOperation='lighter';for(let k=0;k<7;k++){const P=[];for(let i=0;i<=8;i++){const yy=ny+ey+(h*.8)*i/8;P.push([L+w*(k+.5)/7+Math.sin(t*1.1+k*2+i*.9)*w*.045+Math.sin(t*.7+i*1.7+k)*w*.03,yy])}linea(P,'#9ADBE8',w*.007,.10+.06*Math.sin(t*1.7+k*3))}
 for(let k=0;k<4;k++)luz(x+Math.sin(t*.5+k*1.9)*w*.3,ny+h*.1+k*h*.12,w*.28,'#4FB2C8',.10);g.restore();
 // hielo de detrás
 const hielo=(i,xx,yy,s,a)=>{g.save();g.translate(xx,yy+Math.sin(t*1.6+i*2)*s*.07);g.rotate(Math.sin(t*.9+i)*.09+(rnd(i+sem)-.5)*.7);g.globalAlpha=a;forma(caja(-s/2,-s/2,s,s*.86,s*.2),'#7DB4C4',{b:'#DDF2F8',s:'#2F6A7D',tinta:0,g:s/70,d:1.6});g.globalAlpha=a*.5;linea([[-s*.3,s*.18],[-s*.08,-.06*s],[s*.02,-s*.3]],'#ffffff',s*.035,.5);linea([[-s*.08,-.06*s],[s*.2,s*.05]],'#ffffff',s*.03,.4);g.restore()};
 for(let i=0;i<5;i++)hielo(i,L+w*(.13+.185*i),ny-ey*.35,w*(.105+.03*rnd(i+sem)),.85);
 if(dentro)for(const k of [0,1]){g.save();const dn=new Path2D();if(k)g.clip(agua);else{dn.rect(L-w,y-h*6,w*3,h*6+(ny-y)+ey*.55);g.clip(dn)}if(k){g.translate(w*.006*Math.sin(t*2.3),0)}dentro();g.restore()}
 // velo de agua por delante, burbujas
 g.save();g.clip(agua);g.fillStyle=lin(0,ny,0,B,[0,'rgba(64,150,172,.16)'],[1,'rgba(8,34,46,.42)']);g.fillRect(L,ny-ey,w,h);for(let i=0;i<16;i++){const v=(t*(.16+.2*rnd(i+sem))+rnd(i*3+sem))%1,bx=L+w*(.08+.84*rnd(i*7+sem))+Math.sin(t*3+i)*5,by=B-14-v*(h*.8),br=w*(.004+.008*rnd(i*5));g.globalAlpha=.55*(1-v*.4);g.strokeStyle='#CFF3FA';g.lineWidth=2.4;g.beginPath();g.arc(bx,by,br,0,7);g.stroke()}g.restore();
 // ondas alrededor de lo que entra y hielo de delante
 if(dentro)for(let k=0;k<3;k++){const v=(t*.55+k/3)%1;g.globalAlpha=(1-v)*.5;g.strokeStyle='#DDF6FB';g.lineWidth=3;g.beginPath();g.ellipse(x+(o.dx||0),ny+ey*.18,w*(.1+.24*v),ey*(.2+.55*v),0,0,7);g.stroke()}g.globalAlpha=1;
 for(let i=5;i<9;i++)hielo(i,L+w*[.1,.27,.77,.92][i-5],ny+ey*.62,w*(.12+.035*rnd(i+sem)),.96);
 // cristal delantero
 const cu=cuerpo(y);g.lineWidth=5;g.strokeStyle='rgba(221,227,234,.62)';g.stroke(cu);g.beginPath();g.ellipse(x,y,w/2,ey,0,0,7);g.lineWidth=7;g.strokeStyle='rgba(236,241,246,.88)';g.stroke();
 g.fillStyle=lin(L,0,L+w*.13,0,[0,'rgba(255,255,255,.26)'],[1,'rgba(255,255,255,0)']);g.fill(caja(L+w*.045,y+ey+18,w*.05,h*.62,w*.025));g.fillStyle='rgba(255,255,255,.10)';g.fill(caja(R-w*.075,y+ey+30,w*.025,h*.5,w*.0125));
 // vaho
 for(let k=0;k<6;k++){const v=(t*.13+k/6)%1;luz(x+w*(rnd(k+sem)-.5)*.8+Math.sin(t+k)*20,ny-v*h*.55,w*.24,'#9FC7D2',.10*Math.sin(v*Math.PI)*Fr,.6)}g.restore()};

// cabeza de perfil mirando a la derecha, alto ~100, centro (0,0)
const PERFIL=[[-8,-52],[18,-50],[34,-36],[38,-18],[37,-9],[41,0],[50,12],[47,17],[40,19],[42,26],[40,31],[41,36],[37,46],[26,51],[10,46],[-2,38],[-6,60],[-40,60],[-38,28],[-47,8],[-49,-18],[-38,-41]];
const cabeza=(x,y,e,o={})=>{const piel=o.piel||'#B9795A',pelo=o.pelo||'#1B1512';g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(e,e);const G={g:.55,tinta:3};if(o.melena)forma(curva([[-6,-58],[-50,-50],[-70,-8],[-80,50],[-86,104],[-48,122],[-22,96],[-14,40],[-6,-10]],true,.9),pelo,{...G,tinta:4,b:mc(pelo,'#cfd8e2',.5)});if(o.mono)forma(curva([[-40,-26],[-70,-34],[-94,-8],[-84,24],[-54,30],[-38,8]],true,1),pelo,{...G,tinta:4,b:mc(pelo,'#cfd8e2',.5)});forma(curva(PERFIL,true,1),piel,G);
 if(o.barba)forma(curva([[-6,18],[4,24],[20,24],[33,23],[43,24],[43,36],[40,50],[27,57],[8,52],[-8,38]],true,1),pelo,{...G,b:mc(pelo,'#aab4bf',.45),tinta:0});
 const R=o.rizos?[[-10,-60],[8,-64],[26,-58],[38,-46],[36,-34],[22,-38],[8,-34],[-4,-28],[-8,-12],[-14,-4],[-22,2],[-34,8],[-48,10],[-56,-6],[-58,-24],[-50,-42],[-34,-56]]:[[-12,-60],[14,-61],[34,-51],[41,-38],[30,-37],[12,-36],[-2,-30],[-7,-16],[-9,2],[-16,6],[-20,16],[-36,26],[-48,16],[-53,-8],[-50,-32],[-36,-50]];
 forma(curva(R,true,1),pelo,{...G,b:mc(pelo,'#cfd8e2',.62)});if(o.rizos)for(let i=0;i<9;i++)linea([[-44+i*9,-30-10*Math.sin(i)],[-39+i*9,-38-10*Math.sin(i)],[-34+i*9,-31-10*Math.sin(i)]],'#4a3b33',2.4,.7);
 forma(curva([[-14,-6],[-5,-9],[0,0],[-4,11],[-11,14],[-16,6]],true,1),piel,{g:.35,tinta:2.4});
 linea([[22,-12],[31,-15],[36,-12]],'#120d0b',3.6);const pz=o.pest||0;if(pz<.5){g.fillStyle='#F2F4F6';g.beginPath();g.ellipse(29,-4,5.4,3.6,0,0,7);g.fill();g.fillStyle='#120d0b';g.beginPath();g.arc(31,-4,3,0,7);g.fill()}linea([[23,-5],[29,pz<.5?-8:-2],[35,-5]],'#120d0b',2.8);
 const bo=o.boca||0;linea([[30,29-bo],[36,30-bo*1.4],[41,29-bo]],'#3a1d17',2.6);if(bo>1){g.fillStyle='#2a0f0c';g.beginPath();g.ellipse(36,30,5,bo,0,0,7);g.fill()}g.restore()};
// persona de lado mirando a la derecha. Puntos en su sistema: cadera, pecho, cuello, cabeza, brazos y piernas [hombro/cadera, codo/rodilla, muñeca/tobillo]
const persona=(x,y,e,p)=>{const r=p.r,piel=p.piel||'#B9795A',G={tinta:5};g.save();g.translate(x,y);g.scale(e*(p.esp?-1:1),e);const L0=LUZ;if(p.esp)LUZ=[-LUZ[0],LUZ[1]];
 const osc=c=>mc(c,'#05070b',.4),pierna=(q,dn)=>{const c=dn?osc(r.pan):r.pan,cp=dn?osc(piel):piel,[a,k,t]=q;if(r.corto){forma(miembro([k,[mix(k[0],t[0],.35)-5,mix(k[1],t[1],.35)],t],[29,30,17]),cp,G);forma(miembro([a,[mix(a[0],k[0],.5),mix(a[1],k[1],.5)-3],[mix(a[0],k[0],.92),mix(a[1],k[1],.92)]],[50,46,38]),c,G)}else{forma(miembro([a,k,[mix(k[0],t[0],.5)-4,mix(k[1],t[1],.5)],t],[50,37,31,23]),c,G)}
  const f=q[3]||0;g.save();g.translate(...t);g.rotate(f);forma(curva([[-24,-14],[14,-16],[34,4],[66,14],[72,30],[-26,30],[-30,8]],true,1),dn?osc(r.zap):r.zap,G);if(!r.descalzo){g.fillStyle=dn?'#8b9299':'#E8ECF0';g.fill(caja(-29,26,102,9,4));}g.restore()};
 const brazo=(q,dn)=>{const c=dn?osc(r.top):r.top,cp=dn?osc(piel):piel,[a,k,t]=q;if(!q.sin)mano2(t,k,cp,q.puno);if(r.larga)forma(miembro([a,k,[mix(k[0],t[0],.94),mix(k[1],t[1],.94)]],[33,26,19]),c,G);else{forma(miembro([[mix(a[0],k[0],.35),mix(a[1],k[1],.35)],k,t],[24,21,14]),cp,G);forma(miembro([a,[mix(a[0],k[0],.62),mix(a[1],k[1],.62)]],[35,31]),c,G)}};
 const mano2=(t,k,c,pu)=>{const a=Math.atan2(t[1]-k[1],t[0]-k[0]);g.save();g.translate(...t);g.rotate(a);forma(miembro([[0,0],[22,0]],[14,19]),c,G);if(!pu){forma(miembro([[28,-4],[56,2]],[13,8]),c,{tinta:4});forma(miembro([[12,-12],[36,-22]],[9,6]),c,{tinta:4})}g.restore()};
 if(p.solo){brazo(p.bF);LUZ=L0;g.restore();return}
 if(p.pB)pierna(p.pB,1);if(p.bB)brazo(p.bB,1);
 forma(miembro([p.cuello,[p.cab[0]-10,p.cab[1]+18]],[27,25]),piel,G);
 if(p.pF)pierna(p.pF);
 const c=p.cad,k=p.cuello,m=[mix(c[0],k[0],.52)-(p.enc||0),mix(c[1],k[1],.52)];forma(miembro([c,m,[mix(m[0],k[0],.62)-2,mix(m[1],k[1],.62)],[k[0]-3,k[1]+20]],[54,55,60,32]),r.top,{tinta:5,d:3});
 if(r.larga)forma(miembro([[k[0]-6,k[1]+14],[k[0]+10,k[1]-4]],[29,27]),r.top,G);if(r.raya)linea([[k[0]+16,k[1]+30],[m[0]+42,m[1]-20],[c[0]+44,c[1]-10]],r.raya,4,.7);
 cabeza(p.cab[0],p.cab[1],p.ce||1.12,p.cara);if(p.bF&&!p.sinB)brazo(p.bF);LUZ=L0;g.restore()};
const JUG={top:'#3B4450',pan:'#232A33',zap:'#59636F',corto:1,raya:PL},FIS={top:'#4A515B',pan:'#22272F',zap:'#8E979F',larga:1,raya:'#AEB7C1'};
const CJ={piel:'#A8694A',pelo:'#17110E',rizos:1},CF={piel:'#BE8263',pelo:'#1D1613',barba:1};

// ambiente
const polvo=(t,n=40,c='#C9D6E0',a=.35,s=0)=>{for(let i=0;i<n;i++){const v=(t*(.02+.03*rnd(i+s))+rnd(i*3+s))%1,x=rnd(i*7+s)*1300-110+Math.sin(t*.6+i)*30,y=2000-v*2100;g.globalAlpha=a*Math.sin(v*Math.PI)*(.4+.6*rnd(i));g.fillStyle=c;g.beginPath();g.arc(x,y,1.5+3.5*rnd(i*11+s)**3,0,7);g.fill()}g.globalAlpha=1};
const foco=(x,y,w,h,c,a)=>{g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin(0,y,0,y+h,[0,rgba(c,a)],[.7,rgba(c,a*.25)],[1,rgba(c,0)]);for(let k=0;k<4;k++){const m=k*w*.05;g.beginPath();g.moveTo(x-26+k*5,y);g.lineTo(x+26-k*5,y);g.lineTo(x+w/2-m,y+h);g.lineTo(x-w/2+m,y+h);g.globalAlpha=.34;g.fill()}g.restore()};
const gota=(x,y,r)=>{g.beginPath();g.moveTo(x,y-r*1.7);g.quadraticCurveTo(x+r,y-r*.3,x+r,y+r*.1);g.arc(x,y+r*.1,r,0,Math.PI);g.quadraticCurveTo(x-r,y-r*.3,x,y-r*1.7);g.fill()};
let GR;const acabado=(cv,t,o={})=>{g.setTransform(1,0,0,1,0,0);
 // resplandor: copia pequeña, solo lo claro, desenfocada
 const q=acabado.q||(acabado.q=new OffscreenCanvas(270,480)),h=q.getContext('2d');h.globalCompositeOperation='source-over';h.filter='none';h.drawImage(cv,0,0,270,480);h.globalCompositeOperation='multiply';h.drawImage(cv,0,0,270,480);h.drawImage(cv,0,0,270,480);const q2=acabado.q2||(acabado.q2=new OffscreenCanvas(270,480)),h2=q2.getContext('2d');h2.filter='blur(9px)';h2.globalCompositeOperation='copy';h2.drawImage(q,0,0);
 g.globalCompositeOperation='lighter';g.globalAlpha=o.brillo??.55;g.drawImage(q2,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.fillStyle=rad(540,960,1240,[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,.04)'],[1,'rgba(0,0,0,.46)']);g.fillRect(0,0,W,H);
 if(!GR){GR=new OffscreenCanvas(360,360);const k=GR.getContext('2d'),d=k.createImageData(360,360);for(let i=0;i<360*360;i++){const v=rnd(i)*255;d.data.set([v,v,v,15],i*4)}k.putImageData(d,0,0)}
 g.globalCompositeOperation='overlay';const f=Math.floor(t*15);for(let x=-Math.floor(rnd(f)*360);x<W;x+=360)for(let y=-Math.floor(rnd(f+9)*360);y<H;y+=360)g.drawImage(GR,x,y);g.globalCompositeOperation='source-over'};
