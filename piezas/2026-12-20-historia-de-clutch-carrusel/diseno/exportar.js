// Exporta cada diapositiva de carrusel.html a PNG 1080x1350.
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
    const destino = path.join(salida, `clutch-historia-${String(i + 1).padStart(2, '0')}.png`);
    await slides[i].screenshot({ path: destino });
    console.log(destino);
  }
  await nav.close();
})();
