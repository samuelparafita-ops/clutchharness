// Empujando cuesta arriba un cubo enorme hecho de Excel
const P={dur:8,tit:['Dejar el Excel','da pereza.'],caja:'Son cuatro pasos.',tc:0,tinte:'#33200a',alto:470,
escena(t){tela('#ffc46b','#d9662c',620,900,1200);g.fillStyle='#ffe3a6';g.beginPath();g.arc(840,960,120,0,7);g.fill();plano(1.02);
 g.fillStyle='#a84a26';g.beginPath();g.moveTo(-300,1500);g.quadraticCurveTo(250,1180,700,1330);g.lineTo(1500,1180);g.lineTo(1500,2100);g.lineTo(-300,2100);g.fill();
 g.fillStyle='#6b2a1c';g.beginPath();g.moveTo(-300,1700);g.lineTo(1500,1390);g.lineTo(1500,2200);g.lineTo(-300,2200);g.fill();
 const a=Math.atan2(-310,1800),em=(t%2)/2,av=eo(em/.45)*34*(em<.45?1:1-ss((em-.45)/.55)),L=x=>1700+(x+300)*Math.tan(a);
 g.save();g.translate(700+av,L(700+av));g.rotate(a);const s=430;forma(caja(-s/2,-s,s,s,18),'#1F7A48',{tinta:9});g.save();g.clip(caja(-s/2,-s,s,s,18));g.fillStyle='#e9f3ed';g.fillRect(-s/2,-s+92,s,s);g.fillStyle='#1F7A48';for(let i=1;i<6;i++)g.fillRect(-s/2,-s+92+i*68,s,4);for(let i=1;i<4;i++)g.fillRect(-s/2+i*108,-s+92,4,s);for(let i=0;i<20;i++)if(rnd(i)>.35){g.fillStyle=rnd(i+9)>.8?'#E5402F':'#8fb09d';g.fill(caja(-s/2+18+(i%4)*108,-s+118+Math.floor(i/4)*68,40+34*rnd(i+3),18,5))}g.restore();letra('PACIENTES_v7_final',-s/2+22,-s+60,SEMI(36),'#fff',1,'left');g.restore();
 const px=335+av,py=L(px)-352;persona(px,py+14,1.04,{r:{...FIS,top:'#274b6d',raya:'#a7c9e8'},cara:{...CF,boca:2+2*Math.sin(t*6),ceja:1},cad:[-30,20],cuello:[52,-196],cab:[92,-248+3*Math.sin(t*6)],pF:[[-30,26],[40,160],[-16,318]],pB:[[-30,26],[-90,170],[-150,340]],bF:[[46,-160],[96,-110],[160,-128]],bB:[[54,-164],[106,-150],[164,-176]]});
 for(let i=0;i<3;i++){const v=(t*1.1+i/3)%1;g.save();g.globalAlpha=1-v;g.fillStyle='#fff';gota(px+40-70*v,py-300-60*v+i*14,11);g.fill();g.restore()}}};
