// Un escalón, el pie que se dobla y las cruces del calendario
const P={dur:8,tit:['«Es solo','un esguince».'],caja:'El cuarto este año',tc:0,tinte:'#0b1a14',alto:480,z:106,zc:100,
escena(t){sala('#3f8a5f','#12331f',1560,'#2a6a44');for(let i=0;i<6;i++){g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)';g.fillRect(-100+i*220,1560,220,300)}plano(1.02+.015*Math.sin(t*.6));
 const c=t%2,k=Math.min(3,Math.floor(t/2)),d=c<1?0:ss((c-1)/.14)*(1-ss((c-1.6)/.35)),x=400;
 // pierna y pie: el tobillo se tuerce hacia dentro
 g.save();g.translate(x,1530);g.scale(1.5,1.5);const o={tinta:5};forma(miembro([[10-60*d,-760],[10-30*d,-420],[6-24*d,-250],[-14*d,-70]],[84,74,66,34]),'#C98F6C',o);forma(caja(-42-14*d,-150,84,110,20),'#F4F6F8',{tinta:5});g.save();g.translate(-14*d,-52);g.rotate(.62*d);forma(curva([[-46,-34],[40,-34],[52,4],[58,44],[50,58],[-50,58],[-58,44],[-52,4]],true,.6),'#FF7A4A',{tinta:6});g.fillStyle='#fff';g.fill(caja(-58,50,116,14,6));for(let i=0;i<3;i++)linea([[-24,-14+i*17],[24,-14+i*17]],'#fff',5);g.restore();g.restore();
 luz(x-20,1450,260*d+1,'#FF2A14',.9*d);if(d>.3)for(let i=0;i<5;i++){const a=-2.6+i*.55;linea([[x+Math.cos(a)*170,1440+Math.sin(a)*150],[x+Math.cos(a)*230,1440+Math.sin(a)*205]],'#FFE08A',12,d)}
 // calendario
 hoja(810,1190,380,470,.03,(X,Y,w,h)=>{g.fillStyle='#E5484D';g.fillRect(X,Y,w,84);letra('Este año',X+w/2,Y+58,TIT(44),'#fff');['Feb','May','Sep','Dic'].forEach((m,i)=>{const cx=X+w*(i%2?.73:.27),cy=Y+175+Math.floor(i/2)*180;letra(m,cx,cy-46,SEMI(34),'#39424c');g.strokeStyle='#C8CDD3';g.lineWidth=4;g.stroke(caja(cx-52,cy-28,104,104,14));equis(cx,cy+24,72,'#E5484D',i<k?1:i==k?(c-1.1)/.25:0)})})}};
