// El móvil del paciente: ocho ejercicios y se van quedando sin hacer
const E8=['Puente de glúteo','Sentadilla','Elevación de talón','Monster walk','Plancha','Equilibrio','Movilidad de cadera','Estiramiento'];
const P={dur:8,tit:['Le mandas','8 ejercicios.'],caja:'¿Cuántos hace?',tc:0,tinte:'#14102a',alto:470,z:104,
escena(t){sala('#5b4aa8','#1d1740',1900,'#2a2158');for(let i=0;i<14;i++)luz(rnd(i)*1080,700+rnd(i+4)*1000+20*Math.sin(t+i),80+80*rnd(i+2),['#8E7BFF','#FF8F4C'][i%2],.16);
 plano(1.02+.02*Math.sin(t*.5));movil(540,1300,520,-.05+.015*Math.sin(t*.9),(x,y,w,h)=>{g.fillStyle='#1c2430';g.fillRect(x,y,w,120);letra('Tus ejercicios',x+34,y+80,TIT(42),'#fff',1,'left');
  E8.forEach((e,i)=>{const yy=y+128+i*76,a=.5+i*.55,ok=i<2||i==4;g.fillStyle=i%2?'#ECEEF2':'#F8F9FB';g.fillRect(x,yy,w,74);const u=(t-a)/.3;letra(e,x+34,yy+49,SEMI(35),u>0&&!ok?'#5d646c':'#1b222a',1,'left');g.strokeStyle='#C3CAD2';g.lineWidth=4;g.stroke(caja(x+w-86,yy+12,50,50,12));if(ok)tic(x+w-61,yy+36,42,'#1FA35B',u);else equis(x+w-61,yy+37,34,'#E5484D',u)})});
 }};
