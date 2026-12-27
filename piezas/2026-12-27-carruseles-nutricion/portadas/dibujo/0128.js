// Dos saltadores: misma altura, distinta manera de llegar
const P={dur:8,tit:['Saltan lo mismo.'],caja:'Entrenan distinto.',tc:0,tinte:'#0f1230',alto:360,zc:106,
escena(t){sala('#4657c9','#161b4d',1590,'#232b70');plano(1+.015*Math.sin(t*.6));for(let i=0;i<8;i++){const y=1480-i*82;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(40,y,1000,3)}
 const c=t%2,s=c<.45?-ss(c/.45):c<.55?mix(-1,0,(c-.45)/.1):c<1.25?Math.sin((c-.55)/.7*Math.PI)*1.0:c<1.4?-.5*Math.sin((c-1.25)/.15*Math.PI):0,al=s>0?s*130:0,ag=s<0?-s:0;
 const sal=(x,col,piel,pelo,esp,peso)=>{const cd=[-60*ag,96*ag],n=[cd[0]+8+70*ag,cd[1]-235+44*ag],f=[-6,330],q=al>0?26*Math.sin(cl(s)*3.14):0;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,1592,150-60*cl(s),18,0,0,7);g.fill();
  persona(x,1266-al,.9,{esp,r:{top:col,pan:'#141a3a',zap:'#fff',corto:1},cara:{piel,pelo,boca:s>0?4:1},piel,cad:cd,cuello:n,cab:[n[0]+20,n[1]-66],pF:[cd,ik(cd,[f[0]-14,f[1]-q],168,168,1),[f[0]-14,f[1]-q,s>0?.6*s:0]],pB:[cd,ik(cd,[f[0]+18,f[1]-q],168,168,1),[f[0]+18,f[1]-q,s>0?.6*s:0]],bF:[[n[0]-4,n[1]+36],[n[0]+(s>0?46:-50*ag+20),n[1]+(s>0?-60:130)],[n[0]+(s>0?66:-90*ag+30),n[1]+(s>0?-170:200)]],bB:[[n[0]+8,n[1]+36],[n[0]+(s>0?58:-40*ag+30),n[1]+(s>0?-56:130)],[n[0]+(s>0?80:-80*ag+40),n[1]+(s>0?-164:200)]]})};
 sal(290,'#FF6A3C','#C98F6C','#2b1d14',0);sal(790,'#5FD0C0','#8a5a3e','#17110E',1);
 g.setLineDash([22,16]);g.strokeStyle='#FFE08A';g.lineWidth=6;g.beginPath();g.moveTo(40,1266-130-368*.9);g.lineTo(1040,1266-130-368*.9);g.stroke();g.setLineDash([]);
 chapa('Fuerte',135,1430,40,'#FFB08A');chapa('Rápido',945,1430,40,'#9FF0E4')}};
