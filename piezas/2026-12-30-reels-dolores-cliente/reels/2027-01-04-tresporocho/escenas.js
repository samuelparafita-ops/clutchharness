// Tres por ocho · gimnasio en amarillo y grafito, pizarra infinita y una barra con demasiados kilos
const GY='#3a3420',GY2='#0c0b07',AM='#FFC531',RO='#FF3734',PZ='#1f2a26';
const PRO={r:{...FIS,top:'#2b2f36',pan:'#1b1d22',raya:'#FFC531'},cara:{piel:'#8f5a3e',pelo:'#17100d',rizos:1}},ELLA={r:{...JUG,top:'#FFC531',pan:'#24262c',raya:'#fff3cc'},cara:{piel:'#E0AC8A',pelo:'#6b3a1e',mono:1}};
const sala=(a=GY,x=540,y=1000)=>tela(a,GY2,x,y,1300);
const tapa=(c,y=500)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=lin(0,0,0,y,[0,rgba(c,1)],[.86,rgba(c,.95)],[1,rgba(c,0)]);g.fillRect(0,0,W,y)};
const FR='Sentadilla búlgara 3x8',TZ=z=>'italic '+SEMI(z);
const renglon=(x,y,n,z,a=1,c='#eef2ea')=>{g.save();g.globalAlpha*=a;g.font=TZ(z);g.textAlign='left';g.fillStyle=c;const s=FR.slice(0,Math.floor(n));g.fillText(s,x,y);const w=g.measureText(s).width;g.restore();return x+w};
const tiza=(x,y)=>{g.save();g.translate(x,y);g.rotate(-.5);forma(caja(-10,-70,24,90,8),'#fff',{tinta:4});g.restore();mano(x+95,y+20,.8,{rot:2.4,c:.75,piel:'#8f5a3e',largo:1400})};
const disco=(x,y,r,c)=>{forma(caja(x-20,y-r,40,2*r,14),c,{tinta:6})};
// barra vista de frente, kg reparte los discos
const barra=(x,y,e,kg,fl=0)=>{g.save();g.translate(x,y);g.scale(e,e);linea([[-520,14*fl],[-260,2*fl],[0,-4*fl],[260,2*fl],[520,14*fl]],'#c9ced6',20);const D=kg>=90?[[150,'#d8332f'],[150,'#d8332f'],[120,'#2f6fd0'],[90,'#3aa35b']]:[[110,'#3aa35b'],[70,'#dfe3e8']];for(const k of [-1,1])D.forEach(([r,c],i)=>disco(k*(330+i*46),6*fl,r,c));g.restore()};
const hoja=(x,y,e,r,n,kg,o={})=>{g.save();g.translate(x,y);g.rotate(r);g.scale(e,e);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle='#fffdf5';g.fill(caja(-230,-330,460,660,18));g.shadowColor='transparent';g.fillStyle=o.c||AM;g.fill(caja(-230,-330,460,96,[18,18,0,0]));letra(n,0,-264,TIT(54),'#22201a');['Sentadilla','Peso muerto','Hip thrust'].forEach((s,i)=>{const y=-160+i*150;letra(s,-190,y,SEMI(40),'#4b4a44',1,'left');letra('3x8',-190,y+62,MONO(50),'#22201a',1,'left');const on=i==0&&o.mal;if(on){g.fillStyle=RO;g.globalAlpha=o.mal;g.fill(caja(10,y+8,196,76,16));g.globalAlpha=1}letra([kg,kg-10,kg+10][i]+' kg',196,y+62,MONO(46),on&&o.mal>.5?'#fff':'#22201a',1,'right')});g.restore()};
function FONDO_FIN(t){sala();g.save();g.globalAlpha*=.4;for(let i=0;i<9;i++)renglon(60+(i%2)*60,560+i*120,40,72,.7,AM);g.restore()}
let PORT=0;
function escenas(){
 const tre=at('r1','tres')-.2,mas=at('r1','más')-.2,nom=at('r1','nombre')-.55,r2=A('r2')-.15,peg=at('r2','pegas')-.25,olv=at('r2','olvida')-.35,kil=at('r2','kilos')-.35,r3=A('r3')-.15,cua=at('r3','cuarenta')-.3,bar=at('r3','barra')-.35,nov=at('r3','noventa')-.3,r4=A('r4')-.15,pla=at('r4','plantilla')-.55,gua=at('r4','ejercicios')-.3,cbi=at('r4','cambia')-.55,r5=A('r5')-.12,r6=A('r6')-.15;
 // 1 · la pizarra infinita y, en una esquina, su nombre
 const E1=t=>{const z=PORT?1:ss((t-mas)/1.1),q=PORT?0:ss((t-nom)/.4),n=PORT?99:t<tre?mix(6,19,cl((t+.1)/tre)):mix(19,23,cl((t-tre)/.35));sala();g.save();const k=mix(1,.42,z);g.translate(540,1000);g.scale(k*(1+.02*Math.sin(t)),k);g.rotate(-.02);g.translate(-540,-1000);g.fillStyle=PZ;g.fillRect(-1400,-900,3900,3900);luz(300,900,1200,'#7fa08f',.16);
  const x=renglon(40,1010,n,96);if(z>0){for(let i=-9;i<14;i++)for(let j=-1;j<2;j++){if(!i&&!j)continue;const d=Math.abs(i)*.05+Math.abs(j)*.12,u=PORT?1:cl((t-mas-d)/.15);if(u>0)renglon(40+j*1180+(i%2)*50,1010+i*150,99,96,(.95-.03*Math.abs(i))*u)}}
  if(z<.5&&!PORT)tiza(Math.min(x+12,1050),980);g.restore();
  if(q>0){g.save();g.translate(540,1120);g.rotate(.03);g.scale(eb(q),eb(q));g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=50;g.fillStyle=AM;g.fill(caja(-330,-130,660,260,30));g.shadowColor='transparent';letra('Tu nombre',0,-30,SEMI(56),'#5b4a10');letra('2 veces',0,80,TIT(110),'#22201a');g.restore()}if(z>0)tapa('#0d1210',mix(1,520,z))};
 // 2 · copiar y pegar
 const E2=t=>{const v=ss((t-peg)/.4),o=ss((t-kil)/.25),z=ss((t-olv)/.5);sala('#4a3f1c');cam_(mix(540,770,z),mix(1010,960,z),mix(1,1.5,z)+.01*(t-r2));hoja(300,1050,.95,-.05,'Luis',90);hoja(mix(300,785,v),mix(1050,1050,v)-160*Math.sin(v*3.14),.95,mix(-.05,.05,v),v>.6?'Ana':'Luis',90,{c:v>.6?'#ff9f7a':AM,mal:o});if(t<peg)chapa('Copiar',300,1440,60,'#fff',(t-at('r2','copias')+.2)/.2,'#2f6fd0','#a9c8ff');else if(z<.3)chapa('Pegar',785,1440,60,'#fff',(t-peg)/.2,'#2f6fd0','#a9c8ff');if(z>0)tapa('#1a160a',mix(1,480,z))};
 // 3 · ella y la barra del otro
 const E3=t=>{const l=t-r3,b=eo((t-bar)/.4),q=ss((t-nov)/.3);sala('#4c3b1e');cam(540,mix(1010,1060,b),mix(1.12,1.0,b)+.012*l,t>bar+.3&&t<bar+.6?.008*Math.sin(t*70):0);foco(540,330,1100,1300,'#FFE9B0',.22);suelo(1530,'#15120a');
  persona(300,1200,1.05,{...ELLA,...POSE.quieto(t),cara:{...ELLA.cara,rot:mix(-.05,.2,b),boca:b>.5?6:0}});persona(905,1200,1.0,{esp:1,...PRO,...POSE.quieto(t+1),bF:b>.5?[[4,-200],[62,-160],[34,-262]]:POSE.quieto(t).bF,cara:{...PRO.cara,boca:b>.5?3:0}});
  if(b>0)barra(560,1440-(1-b)*900,.82,90,1);chapa('40 kg',300,700,92,'#22201a',(t-cua)/.25,AM,'#fff');chapa('90 kg',690,1130,120,'#fff',(t-nov)/.25,RO,'#ff9a90')};
 // 4 · plantilla, ejercicios y solo lo que cambia
 const E4=t=>{const s=ss((t-gua)/.35),e=ss((t-cbi)/.4);tela('#2c2716','#080704',540,1010,1200);cam_(540,1010,1+.01*(t-r4));
  if(s<1||e>0){const q=e>0?e:1-s,z=e;g.save();g.globalAlpha=q;const w=mix(1000,1500,z),K=w/1100,X=mix(540,210,z),Y=1000;card('sesion',X,Y,w,(t-r4)/.4,{m:0,dy:e>0?0:170});if(z>0){const v=(t-cbi-.4)/.25,cx=X-w/2,cy=Y-250*K;if(v>0){g.save();g.shadowColor=OR1;g.shadowBlur=26;g.strokeStyle=OR;g.lineWidth=7;g.globalAlpha=cl(v);g.stroke(caja(cx+690*K,cy+411*K,64*K,34*K,10));g.restore();letra('45',cx+722*K,cy+435*K,SEMI(17*K),'#fff',cl(v*2-1))}}g.restore()}
  if(s>0&&e<1){g.save();g.globalAlpha=s*(1-e);const K=1500/2544;card('ej',700,1090,1500,(t-gua)/.35,{m:0});g.restore()}if(e>0||s>0)tapa('#0b0a06',mix(1,500,Math.max(e,s)))};
 return [[0,E1],[r2,E2],[r3,E3],[r4,E4],[r5,LOGO],[r6,FIN]]}
const cam_=(x,y,z)=>cam(x,y,z,0);
function portada(){PORT=1;seek(.6);PORT=0;g.setTransform(1,0,0,1,0,0);g.fillStyle=lin(0,0,0,760,[0,'rgba(9,13,11,1)'],[.8,'rgba(9,13,11,.96)'],[1,'rgba(9,13,11,0)']);g.fillRect(0,0,W,760);persona(540,1290,1.25,{...PRO,...POSE.quieto(0),bF:[[4,-200],[62,-160],[34,-262]],cara:{...PRO.cara,boca:3}});g.letterSpacing='-3px';letra('Sentadilla, 3x8.',540,330,TIT(118),'#fff');const s='Otra vez.';g.font=TIT(130);const w=g.measureText(s).width;g.fillStyle=lin(540-w/2,0,540+w/2,0,[0,OR1],[1,OR2]);g.fill(caja(540-w/2-30,390,w+60,172,24));letra(s,540,520,TIT(130),'#fff')}
