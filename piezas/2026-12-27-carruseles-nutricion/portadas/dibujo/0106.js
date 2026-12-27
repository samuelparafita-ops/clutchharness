// Press de hombro: tiembla, dice que no puede más… y sube otra
const P={dur:8,tit:['«No puedo más».'],caja:'Podía una más',tc:4.6,tinte:'#21100c',alto:360,
escena(t){sala('#8f3a24','#2c120c',1590,'#3a211a');plano(1.04+.02*Math.sin(t*.6),540,1010+(t>2.6&&t<4.4?4*Math.sin(t*55):0));for(let i=0;i<5;i++){g.fillStyle='rgba(255,190,140,.07)';g.fill(caja(60+i*205,760,150,600,10))}luz(540,1100,700,'#FF9A5C',.22);
 const c=t%8,s=c<2.6?.5-.5*Math.cos(c*4.83):c<4.4?.16+.1*Math.sin((c-2.6)*1.8):c<6?ss((c-4.4)/1.3):1-ss((c-6.2)/1.2),y=mix(-14,-235,s),hx=mix(84,128,s),f=c>2.6&&c<4.4;
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(550,1592,210,20,0,0,7);g.fill();
 const b=a=>[[a,-198],ik([a,-198],[a+hx,y],118,118,-1),[a+hx,y]];
 persona(520,1194,1.1,{r:{top:'#F2C14E',pan:'#241c1a',zap:'#fff',corto:1},cara:{piel:'#A8694A',pelo:'#17110E',boca:f?9:2,pest:f?1:0,rizos:1},piel:'#A8694A',...POSE.quieto(t),cab:[24,-302+(f?4:0)],bF:b(4),bB:b(20)});
 g.save();g.translate(520+(hx+14)*1.1,1194+(y-4)*1.1);forma(caja(-60,-60,120,120,34),'#2b3138',{tinta:6,b:'#FF8F4C'});g.lineWidth=7;g.strokeStyle='#FF6049';g.stroke(caja(-42,-42,84,84,24));g.fillStyle='#C9D0D6';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.restore();
 const n=c<1.3?6:c<2.6?7:c<5.4?7:8;chapa(n+(n==1?' repetición':' repeticiones'),270,1500,46,n==8?'#5FD08A':'#fff');
 if(f)bocadillo('¡Ya no!',800,850,74,(c-2.6)/.25,{d:-1})}};
