// Camilla: el paciente dice «un 5», ayer dijo «un 6»; el fisio duda
const P={dur:8,tit:['Ayer, un 6. Hoy, un 5.'],caja:'¿Ha mejorado?',tc:.0,tinte:'#101c1c',alto:360,
escena(t){sala('#3f7f7a','#173634',1590,'#20302f');plano(1.02+.015*Math.sin(t*.6));ventana(90,760,250,300,'#a9dcd2');
 const h=ss((t-2.6)/.4);
 g.save();g.globalAlpha=1;camilla(700,1452,560,'#E9EEF0');
 persona(700,1330,1.1,{esp:1,r:{top:'#FF7A4A',pan:'#26323a',zap:'#E8ECF0',corto:1},cara:{piel:'#C98F6C',pelo:'#2b1d14',boca:(t%1<.5&&t>.4&&t<4)?6:1},piel:'#C98F6C',...POSE.sentado(t),bB:[[20,-198],[60,-104],[120,-20]],bF:[[10,-198],[50,-104],[140,20]]});
 persona(250,1194,1.1,{r:FIS,cara:CF,...POSE.quieto(t),cab:[24+4*Math.sin(t*1.3),-302],bB:[[16,-200],[62,-96],[118,-150]],bF:[[4,-200],[56,-110],[mix(110,58,h),mix(-140,-236,h)]]});g.restore();
 bocadillo(t<2.4?'Un 6':'Un 5',850,800,104,t<2.4?(t<.01?1:1):(t-2.4)/.3,{d:-1,b:t<2.4?'#FFD9CC':'#fff',c:t<2.4?'#B8321C':'#15191d'});
 if(t>4.2){const v=eb((t-4.2)/.3);g.save();g.translate(470,830+8*Math.sin(t*3));g.scale(v,v);letra('?',0,60,TIT(210),'#FFE08A');g.restore()}}};
