// La silla de la sala de espera se queda vacía
const P={dur:8,tit:['Primero cambió la cita.'],caja:'Luego no volvió.',tc:3.4,tinte:'#121019',alto:380,
escena(t){sala('#6b5f86','#221d30',1590,'#37304a');plano(1.0+.05*ss(t/7),540,1010+30*ss(t/7));ventana(90,790,260,300,'#c9b8e8');
 // reloj de pared
 g.save();g.translate(960,810);g.scale(.72,.72);g.fillStyle='#F4F1FA';g.beginPath();g.arc(0,0,96,0,7);g.fill();g.strokeStyle='#1c1828';g.lineWidth=12;g.stroke();for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.fillStyle='#1c1828';g.fillRect(-3,-82,6,14);g.restore()}g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(0,0);g.lineTo(44*Math.sin(t*.35-1),-44*Math.cos(t*.35-1));g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.lineTo(70*Math.sin(t*4.2),-70*Math.cos(t*4.2));g.stroke();g.restore();
 const silla=(x,c)=>{g.fillStyle='#1c1828';g.fill(caja(x-96,1450,18,140,4));g.fill(caja(x+78,1450,18,140,4));forma(caja(x-112,1180,36,280,16),c,{tinta:6});forma(caja(x-112,1420,220,46,18),c,{tinta:6})};
 const va=ss((t-2.4)/.9);silla(250,'#8476a8');silla(560,'#FF7A4A');silla(870,'#8476a8');
 g.save();g.globalAlpha=1-va;const de={r:{top:'#2E7D6B',pan:'#26323a',zap:'#fff',corto:1},cara:{piel:'#C98F6C',pelo:'#2b1d14'},piel:'#C98F6C'};persona(530,1396,1,{...de,...POSE.sentado(t),bF:[[10,-198],[60,-110],[130,-96]],bB:[[20,-198],[70,-110],[140,-100]]});g.restore();
 if(va>.5){foco(560,300,520,1300,'#FFD9BF',.35*(va-.5)*2)}
 bocadillo(t<3.4?'¿Podemos cambiarlo?':'…',590,935+6*Math.sin(t*2),t<3.4?52:80,t<3.4?1-ss((t-2.9)/.4):0,{d:-1})}};
