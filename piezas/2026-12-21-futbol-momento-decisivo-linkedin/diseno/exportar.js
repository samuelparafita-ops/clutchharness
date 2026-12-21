// Exporta imagen.html a PNG 2160x1080 (medio post horizontal). Uso: node exportar.js [archivo_salida]
const { chromium } = require('playwright');
const path = require('path'), url = require('url');
(async () => {
  const destino = path.resolve(process.argv[2] || path.join(__dirname, 'leicester.png'));
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 2 });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'imagen.html')).href);
  await pag.evaluate(() => document.fonts.ready);
  await (await pag.$('section.s')).screenshot({ path: destino });
  console.log(destino);
  await nav.close();
})();
