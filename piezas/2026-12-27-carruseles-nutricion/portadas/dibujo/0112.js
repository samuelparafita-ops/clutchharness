// De madrugada, en la cama y con los ojos abiertos
const P={dur:8,tit:['Le preguntas','por la rodilla.'],caja:'¿Y por el sueño?',tc:0,tinte:'#070b1e',alto:470,z:104,
escena(t){sala('#1f2d5c','#080d22',1640,'#121a38');plano(1.03+.015*Math.sin(t*.5));ventana(640,800,340,330,'#101a45');luz(860,900,170,'#F4F0D8',.6);g.fillStyle='#F6F1DA';g.beginPath();g.arc(870,890,44,0,7);g.fill();for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.4+.5*Math.sin(t*2+i)**2})`;g.beginPath();g.arc(655+rnd(i)*310,815+rnd(i+6)*300,2.5,0,7);g.fill()}
 // cama
 forma(caja(70,1240,60,360,18),'#5a3b2a',{tinta:7});forma(caja(90,1430,930,130,26),'#6e4a35',{tinta:7});forma(caja(110,1360,900,110,36),'#C9D3E6',{tinta:7});forma(caja(130,1290,250,110,46),'#EEF2FA',{tinta:6});
 const br=6*Math.sin(t*1.6);
 g.save();g.translate(290,1262);g.rotate(-Math.PI/2+.12);cabeza(0,0,1.25,{piel:'#C98F6C',pelo:'#2b1d14',boca:1,pest:(t%3.1)<.14?1:0});g.restore();
 forma(curva([[352,1300],[480,1232-br],[640,1236-br],[790,1262],[960,1320],[1006,1400],[990,1452],[360,1452],[338,1370]],true,.8),'#5468B8',{tinta:7});for(let i=0;i<4;i++)linea([[450+i*130,1290+i*8],[480+i*130,1360],[460+i*130,1430]],'#33428a',6,.5);
 // despertador
 const m=12+Math.floor(t*1.5);g.save();g.translate(850,1212-0);g.restore();forma(caja(90,1040,330,130,26),'#141a2e',{tinta:6});letra('03:'+String(m).padStart(2,'0'),255,1132,MONO(80),'#FF6049',(t%1<.5)?1:.86);luz(255,1105,230,'#FF6049',.22)}};
