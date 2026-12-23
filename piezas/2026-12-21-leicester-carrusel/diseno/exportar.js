// Exporta cada diapositiva de carrusel.html a PNG 1080x1350.
// La 1 va sobre vídeo: además de la portada fija de reserva (01), saca portada-capa.png (transparente) para montar encima del vídeo.
// Uso: node exportar.js [carpeta_salida]   (por defecto ./png)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), url = require('url');
(async () => {
  const salida = path.resolve(process.argv[2] || path.join(__dirname, 'png'));
  fs.mkdirSync(salida, { recursive: true });
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'carrusel.html')).href);
  await pag.evaluate(() => document.fonts.ready);
  const slides = await pag.$$('section.s');
  for (let i = 0; i < slides.length; i++) {
    const destino = path.join(salida, `clutch-leicester-${String(i + 1).padStart(2, '0')}.png`);
    await slides[i].screenshot({ path: destino });
    console.log(destino);
  }
  // Capa transparente de la portada: sin el fondo de reserva.
  await pag.evaluate(() => { document.body.classList.add('capa'); document.querySelector('#portada .reserva').remove(); });
  const capa = path.join(salida, 'portada-capa.png');
  await (await pag.$('#portada')).screenshot({ path: capa, omitBackground: true });
  console.log(capa);
  await nav.close();
})();
