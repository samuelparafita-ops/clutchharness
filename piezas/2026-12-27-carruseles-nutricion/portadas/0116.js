// La consulta de noche: se va la luz de la calle y sigue tecleando
const P={dur:8,tit:['Tu último paciente','se fue a las ocho.'],caja:'¿Y tú?',tc:0,tinte:'#0a0f1a',alto:460,
escena(t){const n=cl(t/7);sala(mc('#3f5f86','#16233a',n),mc('#1a2c47','#070c17',n),1590,'#111a29');plano(1.03+.02*n);ventana(80,800,330,330,mc('#E08A5A','#0b1230',ss(t/3)));
 luz(700,1230,520,'#9CC8FF',.2);const mi=Math.round(mix(0,155,n)),hh=20+Math.floor(mi/60),mm=mi%60;
 forma(caja(640,820,330,130,24),'#0e141f',{tinta:6});letra(hh+':'+String(mm).padStart(2,'0'),805,912,MONO(82),'#FF6049');luz(805,885,220,'#FF6049',.2);
 // silla y persona sentada
 g.fillStyle='#1d2836';g.fill(caja(210,1190,40,330,14));g.fill(caja(210,1430,260,36,14));g.fillStyle='#2d3b4d';g.fill(caja(320,1460,26,130,6));
 persona(330,1390,1.05,{r:FIS,cara:{...CF,pest:(t%2.6)<.2?1:0},...POSE.sentado(t),cuello:[30,-226],cab:[60,-284+4*Math.sin(t*1.5)],bF:[[24,-190],[80,-104],[208,-76+6*Math.sin(t*17)]],bB:[[34,-190],[96,-104],[224,-80+6*Math.sin(t*19+2)]]});
 // mesa, portátil y pilas de papel
 forma(caja(480,1330,560,34,10),'#7a5438',{tinta:6});g.fillStyle='#4a3222';g.fill(caja(520,1364,26,226,4));g.fill(caja(980,1364,26,226,4));
 g.save();g.translate(640,1326);forma(caja(-90,-12,190,14,6),'#9aa5b0',{tinta:4});g.save();g.translate(98,-10);g.rotate(.22);forma(caja(-8,-160,14,160,6),'#9aa5b0',{tinta:4});g.restore();g.restore();luz(660,1230,190,'#CFE6FF',.4);
 const k=Math.floor(1+n*8);for(let i=0;i<k;i++){g.save();g.translate(900+8*Math.sin(i*2.1),1322-i*20);g.rotate(.03*Math.sin(i*3));forma(caja(-95,-18,190,18,4),'#F0E9D8',{tinta:3});g.restore()}}};
