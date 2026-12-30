// Dice que bien, con el pulgar arriba, y la rodilla le late en rojo
const P={dur:8,tit:['«¿Qué tal?»','«Bien.»'],caja:'Y no sabes nada.',tc:0,tinte:'#0c2a33',alto:470,
escena(t){sala('#2f8f97','#0f3d47',1600,'#1a5a62');plano(1.02+.015*Math.sin(t*.7));for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.05)';g.fill(caja(60+i*205,840,150,560,14))}
 const l=.5+.5*Math.sin(t*4.4),q=POSE.quieto(t);
 persona(770,1240,1.03,{esp:1,r:{top:'#F2B544',pan:'#26323a',zap:'#fff',corto:1},piel:'#C98F6C',cara:{piel:'#C98F6C',pelo:'#2b1d14',pest:(t%2.8)<.14?1:0},...q,pF:[[2,8],[14,165],[-10,330]],bF:[[4,-200],[70,-120],[122,-196+10*Math.sin(t*5)]]});
 luz(756,1410,200*(.8+.3*l),'#FF3734',.55+.4*l);g.save();g.globalAlpha=.5+.4*l;g.strokeStyle='#FF6049';g.lineWidth=8;g.beginPath();g.arc(756,1410,62+44*l,0,7);g.stroke();g.restore();
 bocadillo('Bien, bien.',300,985+8*Math.sin(t*2),80,1,{d:1});chapa('8',756,1290,54,'#fff',cl((t%4-1.2)*3)*cl((3.6-t%4)*4),'#E5311F','#E5311F')}};
