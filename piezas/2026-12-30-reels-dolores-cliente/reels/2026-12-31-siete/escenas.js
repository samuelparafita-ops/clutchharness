// El siete del lunes · un móvil enorme, azul noche; mensajes que entierran el aviso; al final, los avisos de verdad
const AZ='#1d2f5c',AZ2='#070b18',VI='#6C7BFF',RO='#FF3734',BL='#F3F5FA',GL='#2A3A66';
const PAC={r:{...JUG,top:'#5B6CF0',pan:'#1c2333'},cara:{piel:'#B97F5A',pelo:'#1c1310',rizos:1}};
const globo=(x,y,w,h,c,u=1,mio=0,f=null)=>{if(u<=0)return;const e=eb(u);g.save();g.translate(x,y);g.scale(e,e);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=26;g.shadowOffsetY=8;g.fillStyle=c;const p=new Path2D();p.roundRect(-w/2,-h/2,w,h,38);if(mio){p.moveTo(w/2-40,h/2-6);p.lineTo(w/2+24,h/2+10);p.lineTo(w/2-8,h/2-54)}else{p.moveTo(-w/2+40,h/2-6);p.lineTo(-w/2-24,h/2+10);p.lineTo(-w/2+8,h/2-54)}g.fill(p);g.shadowColor='transparent';f&&f();g.restore()};
const onda=(w,n,s,c)=>{for(let i=0;i<n;i++){const h=14+rnd(s*31+i)*52;g.fillStyle=c;g.fill(caja(-w/2+i*w/n,-h/2,w/n*.55,h,5))}};
const audio=(x,y,s,u=1)=>globo(x,y,640,124,GL,u,0,()=>{g.fillStyle='#fff';g.beginPath();g.moveTo(-268,-28);g.lineTo(-220,0);g.lineTo(-268,28);g.fill();g.save();g.translate(20,0);onda(400,30,s,'#AEBBEF');g.restore();letra(['2:14','3:40','1:58','4:12','0:47','5:03'][s%6],270,14,MONO(34),'#AEBBEF')});
const meme=(x,y,u=1)=>globo(x,y,480,360,GL,u,0,()=>{g.fillStyle='#FFD44D';g.fill(caja(-216,-156,432,312,24));g.fillStyle='#1a1a1a';g.beginPath();g.arc(-70,-50,20,0,7);g.arc(70,-50,20,0,7);g.fill();g.beginPath();g.arc(0,0,86,0,Math.PI);g.closePath();g.fill();letra('JAJAJA',0,136,TIT(58),'#1a1a1a')});
const comida=(x,y,u=1)=>globo(x,y,480,360,GL,u,0,()=>{g.fillStyle='#3d2a1c';g.fill(caja(-216,-156,432,312,24));g.fillStyle='#fff';g.beginPath();g.arc(0,0,134,0,7);g.fill();g.fillStyle='#E6E9EF';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-26,-12,58,48,.3,0,7);g.fill();g.fillStyle='#FFB020';g.beginPath();g.arc(-26,-14,22,0,7);g.fill();for(let i=0;i<3;i++){g.fillStyle='#5BAA4A';g.beginPath();g.ellipse(46+i*8,-36+i*36,30,17,i,0,7);g.fill()}});
const siete=(x,y,e,p=0,u=1)=>{luz(x,y,520*e,RO,.35*p);g.save();g.translate(x,y);g.scale(e,e);globo(0,0,660,300,'#fff',u,0,()=>{letra('Hoy me',-290,-34,SEMI(70),'#1d2438',1,'left');letra('duele un',-290,58,SEMI(70),'#1d2438',1,'left');letra('7',170,100,TIT(280),RO)});g.restore()};
const movil=(x,y,w,h,f)=>{g.save();g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=90;g.shadowOffsetY=30;g.fillStyle='#05070d';g.fill(caja(x-w/2-22,y-h/2-22,w+44,h+44,92));g.shadowColor='transparent';g.lineWidth=5;g.strokeStyle='rgba(200,212,255,.55)';g.stroke(caja(x-w/2-22,y-h/2-22,w+44,h+44,92));g.save();g.clip(caja(x-w/2,y-h/2,w,h,72));g.fillStyle=lin(0,y-h/2,0,y+h/2,[0,'#141d38'],[1,'#0c1224']);g.fillRect(x-w/2,y-h/2,w,h);f();g.restore();g.restore()};
const dia=(x,y,s,c,u,z=74)=>{if(u<=0)return;const e=eb(u);g.save();g.translate(x,y);g.scale(e,e);g.font=TIT(z);const w=g.measureText(s).width+70;g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=26;g.fillStyle=c;g.fill(caja(-w/2,-z*.78,w,z*1.5,26));g.shadowColor='transparent';letra(s,0,z*.32,TIT(z),'#fff');g.restore()};
const tapa=(c,y=500)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=lin(0,0,0,y,[0,rgba(c,1)],[.86,rgba(c,.96)],[1,rgba(c,0)]);g.fillRect(0,0,W,y)};
const noche=(a=AZ,x=540,y=950)=>{tela(a,AZ2,x,y,1300)};
function FONDO_FIN(t){noche();g.save();g.globalAlpha*=.3;for(let i=0;i<8;i++)audio(i%2?330:760,560+i*140,i);g.restore()}
let PORT=0;
function escenas(){
 const sie=at('r1','siete')-.35,tu=at('r1','Y')-.15,jue=at('r1','jueves')-.25,r2=A('r2')-.15,doc=at('r2','doce')-.25,mem=at('r2','meme')-.3,com=at('r2','comida')-.45,r3=A('r3')-.15,mar=at('r3','martes')-.2,mie=at('r3','miércoles')-.25,r4=A('r4')-.15,que=at('r4','queja')-.25,esc=at('r4','Se')-.1,avi=at('r4','avisa')-.2,una=at('r4','una')-.1,r5=A('r5')-.15,qui=at('r5','quién')-.4,dol=at('r5','dolor')-.45,car=at('r5','carga')-.5,noc=at('r5','no',0),con=at('r5','contesta')-.6,r6=A('r6')-.12,r7=A('r7')-.15;
 // 1 · llega el aviso el lunes y se hunde hasta el jueves
 const E1=t=>{const a=PORT?0:ss((t-tu)/.5),h=PORT?0:ss((t-tu-.1)/1.5);noche();cam(540,mix(970,1010,a),mix(1.12,1,a)+.012*t,mix(-.025,.01,a));movil(540,1090,800,1080,()=>{
   const y0=mix(1020,1700,h);for(let i=0;i<9;i++){const y=y0-330-i*158;if(y>380&&h>0)audio(500,y,i,1)}
   siete(540,y0,1,1-h);});
  PORT||dia(540,610,'LUNES','#4657D8',PORT?1:1-ss((t-jue+.1)/.12));dia(540,610,'JUEVES',RO,PORT?0:(t-jue)/.3)};
 // 2 · la torre de mensajes: la cámara baja hasta encontrarlo
 const E2=t=>{const l=t-r2,P=[[r2,800],[doc,1180],[mem,1900],[com,2330],[r3-.75,2790]];let y=P[0][1];for(let i=1;i<P.length;i++)y=mix(y,P[i][1],ss((t-P[i][0]+.15)/(i==1?1.1:.5)));noche('#20346b');g.save();cam(540,y+0,1.02+.01*l,.012*Math.sin(t*1.4));
  for(let i=0;i<8;i++)audio(i%2?590:490,560+i*150,i);meme(420,1880);comida(660,2290);for(let i=0;i<2;i++)audio(500,2560+i*0,i+3);siete(540,2830,1,.6+.4*Math.sin(t*9));g.restore();tapa('#0b1226');
  const n=Math.round(mix(1,12,cl((t-doc+.1)/.8)));if(t>doc-.1&&t<mem)dia(800,1560,n+' audios',RO,(t-doc+.1)/.25,66)};
 // 3 · y mientras tanto entrena
 const E3=t=>{const l=t-r3,d=t>mie?1:0,v=d?t-mie:t-mar,n=t<mar?7:d?9:8;noche('#253a7a',540,1000);cam(540,1010,1.06+.03*l,-.012+.02*l);for(let i=0;i<12;i++){const x=((i*260-t*900)%3120+3120)%3120-900;g.fillStyle='rgba(170,185,255,.09)';g.fill(caja(x,640+rnd(i)*700,300,8,4))}suelo(1480,'#0b1124');for(let i=0;i<8;i++){const x=((i*300-t*760)%2400+2400)%2400-600;g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x,1540,150,10)}
  foco(420,420,820,1200,'#C9D3FF',.2);const f=t*10.5;persona(400,1120,1.12,{...PAC,...POSE.corre(f),cara:{...PAC.cara,boca:2,pest:Math.sin(t*3)>.7?1:0}});luz(430,1300,190+20*(n-7),RO,.8+.2*(n-7)+.3*Math.sin(t*9));
  g.save();g.translate(810,960);const e=1+.35*(1-eo(v/.35))*(t>mar?1:0)+.1*(n-7);g.scale(e,e);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;g.fillStyle='#fff';g.fill(caja(-130,-120,260,240,40));g.shadowColor='transparent';letra('Dolor',0,-58,SEMI(42),'#5b6380');letra(''+n,0,92,TIT(170),RO);g.restore();
  dia(740,650,'MARTES','#4657D8',t>mie?0:(t-mar)/.25,70);dia(710,650,'MIÉRCOLES',RO,(t-mie)/.25,70)};
 // 4 · veinte pacientes: uno grita, otro avisa una vez y se apaga
 const E4=t=>{const l=t-r4,z=ss((t-esc)/.6),q=ss((t-que)/.3)*(1-ss((t-esc)/.3)),ap=ss((t-una-.35)/.6);noche('#1b2b58',540,1000);cam(mix(540,745,z),mix(1010,1130,z),mix(1,1.55,z)+.012*l,0);
  for(let i=0;i<20;i++){const c=i%5,f=Math.floor(i/5),x=170+c*185,y=690+f*245,u=PORT?1:cl((l-i*.035)/.25),G=i==6,S=i==13;if(u<=0)continue;g.save();g.globalAlpha=cl(u*2)*(S?1-.8*ap:G?1-.65*z:1-.7*z);const s=.37*eb(u);if(S&&z>0)luz(x,y,190,'#FFD9BF',.7*z*(1-ap));
   const o=G&&q>0?POSE.brazosArriba(t):POSE.quieto(t+i);if(S){const m=ss((t-avi)/.3)*(1-ap);o.bF=[[4,-200],[mix(20,50,m),mix(-92,-290,m)],[mix(12,54,m),mix(18,-420,m)]]}
   persona(x,y,s,{r:{...JUG,top:G?OR:S?'#fff':['#5B6CF0','#4657D8','#8290E8'][i%3],pan:'#1c2333'},cara:{piel:['#C98F6C','#8f5a3e','#E0AC8A'][i%3],pelo:['#1c1310','#5a3a22','#3a2a20'][(i*2)%3],boca:G&&q>0?4:0},...o});g.restore()}
  if(q>0){globo(530,800,430,150,OR,q,0,()=>letra('¡Me duele!',0,22,TIT(68),'#fff'))}
  const m=ss((t-avi)/.25)*(1-ap);if(m>0){g.save();g.globalAlpha=1-ap;globo(850,985,190,92,'#fff',m,0,()=>letra('un 7…',0,17,TIT(48),RO));g.restore()}
  if(z>0){g.save();g.beginPath();tapa('#0a1120',mix(1,500,z));g.restore()}};
 // 5 · la portada de verdad: a quién mirar primero
 const E5=t=>{const K=1000/2544,ox=40,oy=1010-1552*K/2,c0=(a,b,w,h)=>[ox+(a+w/2)*K,oy+(b+h/2)*K],B={d:[757,192,322,295],c:[402,192,322,295],n:[1111,192,322,295]},a=c0(1288,520,1207,1030);
  const PT=[[r5,540,1010,1.0],[qui,a[0]-6,a[1]-10,2.0],[dol,...c0(...B.d),4.3],[car,...c0(...B.c),4.3],[con,...c0(...B.n),4.3]];let c=PT[0].slice(1);for(let i=1;i<PT.length;i++){const u=ss((t-PT[i][0])/.42);if(u>0)c=c.map((v,j)=>mix(v,PT[i][j+1],u))}
  tela('#2a1a14','#070606',540,1000,1200);luz(540,1000,900,OR1,.14);cam(c[0],c[1],c[2]+.012*(t-r5),0);card('inicio',540,1010,1000,(t-r5)/.4,{m:0});
  const R=(b,q)=>{if(q<=0)return;g.save();g.globalAlpha=q;g.shadowColor=OR1;g.shadowBlur=30;g.strokeStyle=OR;g.lineWidth=3.5;g.stroke(caja(ox+b[0]*K-3,oy+b[1]*K-3,b[2]*K+6,b[3]*K+6,8));g.restore()},f=(x,y)=>ss((t-x-.2)/.2)*(1-ss((t-y)/.2));R([1288,520,1207,1030],f(qui,dol));R(B.d,f(dol,car));R(B.c,f(car,con));R(B.n,ss((t-con-.2)/.2));tapa('#0b0807',mix(1,500,ss((t-qui)/.4)))};
 return [[0,E1],[r2,E2],[r3,E3],[r4,E4],[r5,E5],[r6,LOGO],[r7,FIN]]}
function portada(){PORT=1;seek(.6);PORT=0;g.setTransform(1,0,0,1,0,0);g.fillStyle=lin(0,0,0,700,[0,'rgba(6,9,20,1)'],[.8,'rgba(6,9,20,.97)'],[1,'rgba(6,9,20,0)']);g.fillRect(0,0,W,700);g.letterSpacing='-3px';letra('Te avisó el lunes.',540,340,TIT(104),'#fff');const s='Lo lees el jueves';g.font=TIT(112);const w=g.measureText(s).width;g.fillStyle=lin(540-w/2,0,540+w/2,0,[0,OR1],[1,OR2]);g.fill(caja(540-w/2-28,390,w+56,156,24));letra(s,540,508,TIT(112),'#fff')}
