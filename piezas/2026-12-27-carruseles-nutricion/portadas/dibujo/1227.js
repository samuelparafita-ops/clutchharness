// Gimnasio de noche en Navidad: sube el peso muerto sin problema y al bajarlo se le cae
const disco=(x,y,r,rot)=>{g.save();g.translate(x,y);g.rotate(rot);forma(caja(-r,-r,2*r,2*r,r),'#2b3138',{tinta:7,b:'#FF8F4C'});g.lineWidth=9;g.strokeStyle='#FF6049';g.beginPath();g.arc(0,0,r*.76,0,7);g.stroke();for(let i=0;i<3;i++){g.rotate(2.094);g.fillStyle='#161a1e';g.fill(caja(-r*.13,-r*.6,r*.26,r*.3,8))}g.fillStyle='#C9D0D6';g.beginPath();g.arc(0,0,r*.17,0,7);g.fill();g.restore()};
const P={dur:8,tit:['Tu paciente, dos','semanas parado.'],caja:'¿Levanta lo mismo?',tc:0,z:88,zc:96,alto:350,cred:'Vídeo: @celtics',tinte:'#0a1524',img:{},
escena(t){const c=t%8,sube=ss((c-.7)/1.3)-Math.min(1,Math.max(0,(c-3.3)/.42))**2+ss((c-5.3)/1.2)*.0,q=cl(sube),golpe=c>3.72?Math.exp(-(c-3.72)*5):0;
 sala('#2b4a63','#0d1a2a',1590,'#1a2733');plano(1.04+.02*Math.sin(t*.5),540,1010+14*golpe*Math.sin(c*60));
 ventana(640,820,330,330,'#13283f');for(let i=0;i<26;i++){const v=(t*.07+rnd(i))%1;g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(650+rnd(i+5)*305,828+v*312,2+3*rnd(i+9),0,7);g.fill()}
 for(let i=0;i<14;i++){const x=20+i*82,y=790+26*Math.sin(i*1.4),on=.5+.5*Math.sin(t*3+i*1.9);if(i<13)linea([[x,y],[x+41,y+30],[x+82,790+26*Math.sin((i+1)*1.4)]],'#0b131b',4);luz(x,y+12,60,['#FF6049','#FFC46B','#5FD08A'][i%3],.55*on);g.fillStyle=['#FF6049','#FFC46B','#5FD08A'][i%3];g.beginPath();g.arc(x,y+10,9,0,7);g.fill()}
 for(let k=0;k<3;k++){g.fillStyle='#16232f';g.fillRect(40,1240+k*110,300,12);for(let i=0;i<3;i++){g.fillStyle=['#33475a','#4a6076','#2a3b4b'][(i+k)%3];g.beginPath();g.arc(95+i*92,1240+k*110-34,34,0,7);g.fill()}}
 luz(560,1250,620,'#FFB37A',.16);
 const dx=mix(-118,0,q),dy=mix(146,0,q),nx=mix(48,10,q),ny=mix(14,-235,q),cad=[dx,dy],k1=ik([dx,dy+8],[-6,330],168,168,1),hx=mix(66,34,q),hy=mix(260,-8,q)+(golpe?0:0);
 const suelta=c>3.36&&c<4.6,by=c>3.3&&c<3.75?mix(-8,260,Math.min(1,(c-3.3)/.42)**2):hy;
 const X=560,Y=1226,E=1.12;
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(X+30,1592,250,22,0,0,7);g.fill();
 persona(X,Y,E,{r:{top:'#D94F3A',pan:'#22303d',zap:'#E8ECF0',corto:1},cara:{piel:'#C98F6C',pelo:'#2b1d14',boca:suelta?7:1},piel:'#C98F6C',cad,cuello:[nx,ny],cab:[nx+mix(44,18,q),ny-mix(52,67,q)],pF:[[dx,dy+8],k1,[-6,330]],pB:[[dx,dy+8],[k1[0]+14,k1[1]],[22,330]],bF:[[nx-2,ny+38],ik([nx-2,ny+38],[hx,by],112,112,-1),[hx,by]],bB:[[nx+8,ny+38],ik([nx+8,ny+38],[hx+10,by],112,112,-1),[hx+10,by]]});
 disco(X+(hx+14)*E,Y+by*E,104,(c-3.3)*(golpe?.2:.05));
 if(golpe>.02){for(let i=0;i<12;i++){const v=1-golpe,a=Math.PI*(1+i/11);g.globalAlpha=golpe;g.fillStyle='#B9C7D2';g.beginPath();g.arc(X+60+Math.cos(a)*260*v,1586+Math.sin(a)*90*v,16*(1-v)+6,0,7);g.fill()}g.globalAlpha=1}
 g.setTransform(1,0,0,1,0,0);polvo(t,16,'#cfe0ff',.3)}};
