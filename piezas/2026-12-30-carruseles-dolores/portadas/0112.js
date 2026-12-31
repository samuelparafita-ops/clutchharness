// Habla sin parar, el calendario pasa de enero a marzo y las palabras se borran
const MES=['ENE','FEB','MAR'],DI=['me duele al bajar','desde octubre','un 6','antes corría','la derecha'];
const P={dur:8,tit:['Hoy te lo cuenta todo.'],caja:'¿Y en marzo?',tc:0,tinte:'#2b1330',alto:390,z:92,
escena(t){sala('#a5568f','#3d1a45',1600,'#5b2a62');plano(1.02);
 const f=(t%8)/8*3,k=Math.min(2,Math.floor(f)),u=ss((f%1-.82)/.18)*(k<2);
 const hojaM=(m)=>{g.fillStyle='#FBF7EC';g.fill(caja(-130,0,260,270,16));g.fillStyle='#E5402F';g.fill(caja(-130,0,260,74,16));letra(MES[m],0,54,TIT(50),'#fff');letra(['12','12','12'][m],0,210,TIT(140),'#2b2030')};
 g.save();g.translate(860,770);if(k<2){hojaM(k+1)}g.save();g.globalAlpha=1-u;g.rotate(-.5*u);g.translate(0,240*u);hojaM(k);g.restore();g.restore();
 forma(caja(170,1445,300,40,16),'#d9c7e6',{tinta:6});g.fillStyle='#2b1330';g.fill(caja(190,1485,22,115,4));g.fill(caja(428,1485,22,115,4));
 persona(310,1398,1.06,{r:{top:'#35B6A6',pan:'#26323a',zap:'#fff',corto:1},piel:'#E0AE8B',cara:{piel:'#E0AE8B',pelo:'#6b3a1e',boca:3+3*Math.sin(t*13)},...POSE.sentado(t),bF:[[10,-198],[66,-120],[134,-150+20*Math.sin(t*5)]],bB:[[20,-198],[80,-120],[150,-120+20*Math.sin(t*5+2)]]});
 DI.slice(1).forEach((s,i)=>{const v=(t*.2+i*.27)%1,x=mix(600,860,eo(v)),y=1104+i*66,a=cl(v*9)*(1-ss((v-.45)/.4));if(a<=.01)return;g.save();g.translate(x,y);g.globalAlpha=a;g.font=TIT(40);const w=g.measureText(s).width+44;g.fillStyle='#fff';g.fill(caja(-w/2,-40,w,58,20));letra(s,0,4,TIT(40),'#3d1a45');g.restore()});
 // libreta en blanco
 g.save();g.translate(850,1420);g.rotate(-.05);forma(caja(-150,-100,300,200,12),'#FBF7EC',{tinta:6});for(let i=0;i<4;i++){g.fillStyle='#cfc6d6';g.fillRect(-120,-55+i*40,240,4)}g.fillStyle='#8d7a99';for(let i=0;i<7;i++){g.beginPath();g.arc(-120+i*40,-98,9,0,7);g.fill()}g.restore()}};
