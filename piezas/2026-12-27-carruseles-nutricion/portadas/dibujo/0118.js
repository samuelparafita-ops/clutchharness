// Elevaciones de talón con el tendón encendido y la escala marcando un 4
const P={dur:8,tit:['Le duele un 4.'],caja:'¿Paras?',tc:0,tinte:'#1c0d10',alto:360,z:120,zc:130,
escena(t){sala('#7a3140','#260f16',1590,'#351a20');plano(1.03+.02*Math.sin(t*.6));const s=.5-.5*Math.cos(t*2.6),up=70*s;
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(400,1592,230,20,0,0,7);g.fill();
 forma(caja(250,1548,330,48,8),'#8a5f45',{tinta:6});
 const Y=1188-up,pie=(dx,dy)=>[[2+dx,8],[8+dx,168],[-6+dx,330,.62*s]];
 persona(400,Y,1,{r:{top:'#E9EEF0',pan:'#1f2a33',zap:'#FF7A4A',corto:1},cara:{piel:'#B9795A',pelo:'#17110E',boca:s>.6?4:1},piel:'#B9795A',...POSE.quieto(t),pF:pie(-14,0),pB:pie(16,0),bF:[[4,-200],[60,-140],[140,-150]],bB:[[16,-200],[70,-140],[150,-150]]});
 const ty=Y+300;luz(362,ty,mix(110,190,s),'#FF3A20',mix(.5,.95,s));luz(362,ty,60,'#FFD08A',.6*s);
 // barra de apoyo
 g.fillStyle='#8d9aa5';g.fill(caja(546,1040,16,550,6));g.fill(caja(500,1034,100,16,6));
 // escala de dolor
 const val=4;for(let i=0;i<=10;i++){const y=1520-i*66,on=i<=val*cl(t/1.2+.4),c=mc('#FFC457','#FF3A20',i/8);g.fillStyle=on?c:'rgba(255,255,255,.14)';g.fill(caja(760,y-26,i==val?210:130,52,14));letra(i,725,y+13,MONO(36),i==val?'#fff':'rgba(255,255,255,.55)',1,'right')}
 letra('4',905,1520-val*66+18,TIT(52),'#2a0d0a')}};
