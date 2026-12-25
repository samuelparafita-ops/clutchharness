// Exporta las diapositivas 2 a 6 de carrusel.html a PNG 1080×1350. Uso: node exportar.js [carpeta]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{
  const o=path.resolve(process.argv[2]||path.join(__dirname,'png'));fs.mkdirSync(o,{recursive:true});
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1400}});
  await p.goto('file://'+path.join(__dirname,'carrusel.html'));await p.evaluate(()=>document.fonts.ready);
  let i=2;for(const s of await p.$$('section.s'))await s.screenshot({path:path.join(o,'clutch-vuelta-0'+(i++)+'.png')});
  await b.close();
})();
