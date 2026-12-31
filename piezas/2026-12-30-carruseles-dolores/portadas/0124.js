// La misma sesión, una y otra vez: hojas idénticas que caen y solo cambia el número en naranja
const P={dur:8,tit:['Otra sesión','desde cero.'],caja:'Ya la habías escrito.',tc:0,zc:96,tinte:'#1b1240',alto:450,
escena(t){tela('#8f7bf0','#3a2499',540,1200,1100);plano(1.0+.02*Math.sin(t*.6));
 const Hj=(kg,a)=>hoja(0,0,560,700,0,(x,y,w,h)=>{letra('Rodilla · fuerza',x+44,y+84,TIT(50),'#2a1d6e',1,'left');[['Puente de glúteo','2 × 12'],['Prensa a una pierna','4 × 8'],['Sentadilla cajón','3 × 8'],['Talón a una pierna','3 × 12']].forEach((r,i)=>{g.fillStyle='#e3dcc8';g.fillRect(x+44,y+124+i*88,w-88,3);letra(r[0],x+44,y+182+i*88,SEMI(33),'#4a4366',1,'left');letra(r[1],x+w-44,y+182+i*88,MONO(32),'#4a4366',1,'right')});g.fillStyle='#FF6049';g.fill(caja(x+44,y+500,w-88,130,20));letra(kg+' kg',x+w/2,y+592,TIT(88),'#fff')});
 const n=Math.floor(t/1),KG=[40,65,45,50,70,35,55,60];for(let i=n-3;i<=n;i++){const u=eo((t-i)/.55);g.save();g.translate(540+(i&1?1:-1)*(26+14*(((i%3)+3)%3)),mix(420,1290,u));g.rotate(((i&1?1:-1)*(.05+.03*(((i%3)+3)%3)))*(1.6-.6*u));Hj(KG[(i+8)%8]);g.restore()}
 }};
