// Mesa del médico: la pila de informes, y el tuyo encima con los segundos corriendo
const P={dur:8,tit:['El médico abre','tu informe.'],caja:'¿Qué lee primero?',tc:0,tinte:'#1c1712',alto:480,
escena(t){sala('#8a6a4c','#3a2a1e',1900,'#6b4a30');plano(1.03+.02*Math.sin(t*.4),540,1010,.01*Math.sin(t*.7));
 g.fillStyle=lin(0,900,0,1700,[0,'#a5764c'],[1,'#5f3f26']);g.fillRect(-200,900,1500,1100);for(let i=0;i<7;i++){g.fillStyle='rgba(0,0,0,.09)';g.fillRect(-200,960+i*110,1500,5)}
 for(let i=0;i<4;i++)hoja(420+i*9,1330-i*8,620,800,-.12+i*.03,null,['#d8d0bd','#e4dcc9','#ece5d3','#f3ecdb'][i]);
 const u=eo(cl((t+.6)/.7));hoja(460,1290,640,820,-.03,(x,y,w,h)=>{letra('Informe de seguimiento',x+50,y+90,TIT(44),'#26323d',1,'left');for(let i=0;i<11;i++)garabato(x+50,y+160+i*56,i%4==3?330:w-100,1,'#7b8792',i,6);
  // la mirada: un foco que salta por la hoja sin pararse
  const L=[[.3,.1],[.75,.35],[.35,.55],[.7,.8],[.5,.95]],k=Math.floor(t*1.6)%5,a=L[k],b=L[(k+1)%5],q=ss((t*1.6%1-.45)/.4),mx=x+w*mix(a[0],b[0],q),my=y+h*mix(a[1],b[1],q);g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,196,87,.75)';g.beginPath();g.ellipse(mx,my,170,64,0,0,7);g.fill();g.restore()});
 crono(850,1130,150,(t*3.2)%60,{et:'segundos'});
 // boli y taza
 g.save();g.translate(900,1400);g.rotate(.5);forma(caja(-16,-190,32,330,16),'#1F3F56',{tinta:6});g.fillStyle='#C9D0D6';g.fill(caja(-16,-60,32,16,2));g.restore()}};
