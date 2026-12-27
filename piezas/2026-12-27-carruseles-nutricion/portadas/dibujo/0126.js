// Nórdico en el césped: baja despacio, sujeto por un compañero
const P={dur:8,tit:['Recorta las lesiones','de isquio.'],caja:'Casi nadie lo hace.',tc:0,tinte:'#08170e',alto:460,zc:104,
escena(t){sala('#2f8f57','#0c2c1b',1560,'#2c7d49');for(let i=0;i<7;i++){g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';g.fillRect(-150+i*200,1560,200,300)}
 for(const x of [150,930]){luz(x,810,260,'#EFFFF2',.6);g.fillStyle='#0a1a12';g.fillRect(x-7,820,14,740);for(let i=0;i<6;i++){g.fillStyle='#F3FFF6';g.beginPath();g.arc(x-40+(i%3)*40,792+Math.floor(i/3)*34,13,0,7);g.fill()}}
 plano(.93+.012*Math.sin(t*.6),590,1080);const c=t%4,q=c<2.8?ss(c/2.8):1-ss((c-3)/.9),a=mix(0,1.12,q);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(560,1562,430,22,0,0,7);g.fill();
 // compañero de rodillas sujetando los tobillos
 persona(190,1400,1.0,{r:{top:'#E9EEF0',pan:'#1f2a33',zap:'#fff',corto:1},cara:{piel:'#8a5a3e',pelo:'#17110E'},piel:'#8a5a3e',cad:[0,0],cuello:[70,-206],cab:[104,-264],pF:[[4,8],[84,134],[-60,140]],pB:[[4,8],[100,134],[-40,140]],bF:[[66,-170],[120,-70],[176,60]],bB:[[76,-170],[134,-70],[196,60]]});
 // el que baja: gira desde la rodilla
 const kx=600,ky=1520,R=(l,o=0)=>[Math.sin(a)*l+Math.cos(a)*o,-Math.cos(a)*l+Math.sin(a)*o],cad=R(168),cu=R(400,8),ca=R(466,22);
 persona(kx,ky,1.0,{r:{top:'#FF6A3C',pan:'#16202a',zap:'#FFE08A',corto:1},cara:{piel:'#C98F6C',pelo:'#2b1d14',boca:q>.5?6:1,rot:a*.8},piel:'#C98F6C',cad,cuello:cu,cab:ca,pF:[cad,[0,0],[-168,12,1.2]],pB:[cad,[14,2],[-150,14,1.2]],bF:[R(366),R(300,86),R(388,120)],bB:[R(366,12),R(306,98),R(396,134)]});
 const m=R(84,-34);luz(kx+m[0],ky+m[1],mix(60,150,q),'#FF3A20',mix(.2,.9,q));
 }};
