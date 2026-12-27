// El fisio explica y las palabras le entran por un lado y le salen por el otro
const PAL_=['3 series','despacio','sin dolor','cada día'];
const P={dur:8,tit:['Se lo has explicado','tres veces.'],caja:'Y se le olvida.',tc:0,tinte:'#1c1608',alto:460,
escena(t){sala('#c98a2e','#5a3a10',1590,'#6e4b1c');plano(1.02+.015*Math.sin(t*.6));for(let i=0;i<3;i++){g.fillStyle='rgba(255,240,200,.10)';g.fill(caja(120+i*320,800,220,260,12))}
 persona(200,1237,.98,{r:{...FIS,top:'#1F5C55',raya:'#9FE0D2'},cara:{...CF,boca:3+3*Math.sin(t*13)},...POSE.quieto(t),bB:[[16,-200],[70,-110],[130,-150+16*Math.sin(t*5)]],bF:[[4,-200],[56,-100],[120,-100+16*Math.sin(t*5+1)]]});
 PAL_.forEach((s,i)=>{const v=(t*.22+i/4)%1,x=v<.5?mix(290,640,v*2):mix(700,1130,(v-.5)*2),y=v<.5?mix(950,962,v*2)-60*Math.sin(v*6.28)*(i%2?1:-.3):962-150*((v-.5)*2)**1.3+30*Math.sin(t*3+i),a=v<.5?cl(v*8)*cl((.5-v)*14):cl((v-.5)*14)*cl((1-v)*5);if(a<=0)return;g.save();g.translate(x,y);g.rotate((v>.5?.35*(v-.5)*Math.sin(i*3):0));g.globalAlpha=a*(v>.5?.75:1);const z=38,w=(g.font=TIT(z),g.measureText(s).width)+36;g.fillStyle=v<.5?'#fff':'#FFE7B8';g.fill(caja(-w/2,-34,w,62,20));letra(s,0,12,TIT(z),'#2b1d08');g.restore()});
 persona(720,1237,.98,{esp:1,r:{top:'#D94F3A',pan:'#2a3038',zap:'#fff',corto:1},cara:{piel:'#C98F6C',pelo:'#2b1d14',boca:1},piel:'#C98F6C',...POSE.quieto(t+1),cab:[24,-302+7*Math.sin(t*2.6)]})}};
