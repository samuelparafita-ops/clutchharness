// Lunes 8:55: se abren cuatro ventanas encima de la mesa y él espera al fondo
const V_=[['Excel','#1F7244',200,960,-.05],['WhatsApp','#2AA04A',880,1010,.05],['PDF','#C2382B',205,1330,.04],['Notas','#B98A3A',880,1370,-.05]];
const P={dur:8,tit:['Lunes, 8:55.','Cuatro ventanas.'],caja:'Y él ya está ahí.',tc:0,tinte:'#0b1430',alto:470,
escena(t){sala('#5f7fd0','#1b2a63',1600,'#26387a');plano(1.03);
 g.fillStyle='#ffe9b8';g.fillRect(420,800,260,800);luz(550,1150,420,'#FFE2A0',.5);persona(545,1255,1,{r:{top:'#E2553D',pan:'#26323a',zap:'#fff',corto:1},piel:'#C98F6C',cara:{piel:'#C98F6C',pelo:'#2b1d14'},...POSE.quieto(t),cab:[24+5*Math.sin(t*2),-302]});
 V_.forEach(([n,c,x,y,r],i)=>{const u=eb((t-.15*i+.35)/.35),w=390,h=330,m=Math.sin(t*1.3+i*2);if(u<=0)return;g.save();g.translate(x+(i%2?1:-1)*8+10*m,y+12*Math.cos(t*1.1+i));g.rotate(r);g.scale(u,u);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=46;g.shadowOffsetY=22;g.fillStyle='#fff';g.fill(caja(-w/2,-h/2,w,h,18));g.shadowColor='transparent';g.save();g.clip(caja(-w/2,-h/2,w,h,18));g.fillStyle=c;g.fillRect(-w/2,-h/2,w,66);letra(n,-w/2+24,-h/2+46,SEMI(36),'#fff',1,'left');letra('×',w/2-34,-h/2+50,TIT(50),'#fff');
  if(i==0)for(let j=0;j<5;j++){g.fillStyle='#c9d6cf';g.fillRect(-w/2,-h/2+66+j*54,w,3);for(let k=0;k<4;k++){g.fillRect(-w/2+k*98,-h/2+66,3,300);if(rnd(j*4+k)>.3){g.fillStyle='#7f9a8b';g.fill(caja(-w/2+18+k*98,-h/2+86+j*54,46+30*rnd(j+k),16,5));g.fillStyle='#c9d6cf'}}}
  if(i==1){g.fillStyle='#efe7dc';g.fillRect(-w/2,-h/2+66,w,300);[[0,'he dormido fatal'],[1,'¿y la rodilla?'],[0,'regular']].forEach(([d,s],j)=>{g.font=SEMI(32);const q=g.measureText(s).width+36,X=d?w/2-q-20:-w/2+20;g.fillStyle=d?'#d3f5c6':'#fff';g.fill(caja(X,-h/2+88+j*76,q,58,16));letra(s,X+18,-h/2+128+j*76,SEMI(32),'#1d2733',1,'left')})}
  if(i==2){letra('Fase 3 · Semana 9',-w/2+30,-60,TIT(34),'#2b2f33',1,'left');for(let j=0;j<4;j++){g.fillStyle='#c6ccd2';g.fill(caja(-w/2+30,-24+j*40,310-60*rnd(j),14,5))}}
  if(i==3){g.fillStyle='#FBF1D8';g.fillRect(-w/2,-h/2+66,w,300);for(let j=0;j<4;j++)garabato(-w/2+34,-54+j*52,300-60*rnd(j+2),1,'#6b5327',j)}
  g.restore();g.restore()})}};
