// Las dos piernas pierden fuerza: la operada y también la otra
const P={dur:8,tit:['La operada, al 90 %','de la buena.'],caja:'¿Y la buena?',tc:0,tinte:'#0c1a20',alto:460,
escena(t){sala('#2f6f80','#0f2a33',1640,'#173943');plano(1.0+.015*Math.sin(t*.6));for(let i=0;i<9;i++){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(-50,860+i*90,1200,3)}
 const a=ss((t-1.2)/1.4),b=ss((t-3.4)/1.4);
 piernas(540,985,.95,{piel:'#C98F6C',pan:'#1b2a33',i:'#FF5A36',d:b>.02?mc('#5FD08A','#FFC457',b):'#5FD08A'});
 const barra=(x,v,c,s)=>{g.fillStyle='rgba(5,14,18,.75)';g.fill(caja(x-48,930,96,560,24));g.fillStyle=lin(0,930,0,1490,[0,mc(c,'#ffffff',.25)],[1,c]);const h=536*v;g.fill(caja(x-36,1478-h,72,h,16));g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.stroke(caja(x-48,930,96,560,24));letra(s,x,1545,SEMI(38),'#fff')};
 barra(150,mix(1,.72,a),'#FF5A36','Operada');barra(930,mix(1,.8,b),mc('#5FD08A','#FFC457',b),'La buena');
 g.setLineDash([14,14]);g.strokeStyle='#fff';g.lineWidth=4;for(const x of [150,930]){g.beginPath();g.moveTo(x-80,942);g.lineTo(x+80,942);g.stroke()}g.setLineDash([]);letra('antes',930,912,SEMI(32),'#CFE3E8')}};
