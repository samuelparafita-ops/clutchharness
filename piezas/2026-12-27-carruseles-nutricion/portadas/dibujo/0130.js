// En la banda, con el balón en los pies y una sombra que no quiere entrar
// la sombra se dibuja una sola vez: con el filtro en cada fotograma el vídeo tardaba más de siete minutos
let SM;const sombraMiedo=()=>{if(SM)return;const o=g,c=document.createElement('canvas');c.width=1080;c.height=1920;g=c.getContext('2d');persona(540,1146,1.23,{r:JUG,cara:CJ,...POSE.quieto(0),bF:[[4,-200],[80,-190],[160,-172]],bB:[[16,-200],[90,-206],[176,-190]]});g=o;SM=document.createElement('canvas');SM.width=1080;SM.height=1920;const q=SM.getContext('2d');q.filter='brightness(.16) blur(2px)';q.drawImage(c,0,0)};
const P={dur:8,tit:['Su rodilla está lista.'],caja:'¿Y su cabeza?',tc:0,tinte:'#101325',alto:370,
escena(t){sala('#41507f','#141a33',1540,'#2d6a4a');plano(1.03+.03*ss(t/7),540,1040);
 for(let i=0;i<60;i++){g.fillStyle=['#5a6896','#6b78a6','#4b5887'][i%3];g.beginPath();g.arc(20+(i%20)*56+(Math.floor(i/20)%2)*28,1190+Math.floor(i/20)*62+5*Math.sin(t*4+i*2),24,0,7);g.fill()}g.fillStyle='#1c2444';g.fillRect(-50,1372,1200,168);
 for(const x of [180,900]){luz(x,830,300,'#E9F0FF',.55)}
 g.fillStyle='#fff';g.save();g.globalAlpha=.9;g.beginPath();g.moveTo(560,1540);g.lineTo(584,1540);g.lineTo(700,1900);g.lineTo(650,1900);g.fill();g.restore();
 // sombra enorme que tira de él hacia atrás
 const X=360,p={...POSE.quieto(t)};sombraMiedo();g.save();g.globalAlpha=.8+.08*Math.sin(t*1.6);g.drawImage(SM,X-170-12*Math.sin(t*1.1)-540,0);g.restore();
 const paso=.5-.5*Math.cos(t*1.57),k=paso>.5?(paso-.5)*2:0;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(410,1590,170,18,0,0,7);g.fill();
 persona(400,1194,1.1,{r:{top:'#FF6A3C',pan:'#F4F6F8',zap:'#FFE08A',corto:1},cara:{piel:'#A8694A',pelo:'#17110E',rizos:1,boca:1,pest:(t%2.7)<.15?1:0},piel:'#A8694A',...p,cab:[24,-298+3*Math.sin(t*2)],pB:[[2,8],[22+40*k,165-10*k],[8+70*k,330-36*k]]});
 luz(382,1194+165*1.1,120,'#5FD08A',.55+.2*Math.sin(t*2));
 g.save();g.translate(760,1556);g.rotate(.1*Math.sin(t));forma(caja(-44,-44,88,88,44),'#F4F6F8',{tinta:6});g.fillStyle='#1b222a';g.beginPath();for(let i=0;i<5;i++)g.lineTo(Math.cos(i*1.2566-1.57)*18,Math.sin(i*1.2566-1.57)*18);g.fill();for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566-1.57);g.beginPath();g.arc(40,0,11,1.57,4.71);g.fill();g.restore()}g.restore()}};
