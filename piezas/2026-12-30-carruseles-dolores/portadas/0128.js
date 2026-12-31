// Baja una escalera hecha con su propio dolor, del 7 al 3, y dice que sigue igual
const B_=[7,6,6,5,4,3];
const P={dur:8,tit:['Ha bajado de 7 a 3.'],caja:'Y no lo sabe.',tc:0,tinte:'#0d2b3a',alto:390,z:98,
escena(t){tela('#7fd0e6','#2a7fa3',540,900,1200);plano(1.0);const X=i=>-10+i*185,Y=v=>1680-v*56-70;
 B_.forEach((v,i)=>{forma(caja(X(i),Y(v),192,900,10),i==5?'#2FB36B':mc('#E5402F','#F2A33A',i/4),{tinta:7});letra(String(v),X(i)+96,Y(v)+104,TIT(88),'#fff')});
 const f=cl((t-.4)/6)*4.6,i=Math.min(4,Math.floor(f)),u=cl((f-i)*1.25),y0=Y(B_[i]),y1=Y(B_[i+1]),x=X(i)+80+185*u,y=u<.5?y0:mix(y0,y1,ss((u-.5)/.5)),fin=t>6;
 const e=.62,p=fin?POSE.quieto(t):POSE.camina(t*6.5);if(fin){p.bF=[[4,-200],[60,-120],[110,-170]];p.bB=[[16,-200],[-40,-120],[-86,-170]]}
 persona(Math.min(x,X(5)+90),(fin?Y(3):y)-352*e,e,{r:{top:'#FFF',pan:'#26323a',zap:'#FF6049',corto:1},piel:'#A8694A',cara:{...CJ,boca:fin?3:0},...p});
 bocadillo('Sigo igual…',fin?690:Math.min(x+250,690),(fin?Y(3):y)-352*e-150,54,t<1.7?1-ss((t-1.4)/.3):cl((t-5.9)/.35),{d:fin?1:-1})}};
