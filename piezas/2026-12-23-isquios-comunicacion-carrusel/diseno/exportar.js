// Exporta las diapositivas 2 a 6 a PNG 1080x1350 y la capa transparente de la portada (portada-capa.png).
// El vídeo de la portada se monta después con montar-portada.sh. Uso: node exportar.js [carpeta_salida]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), url = require('url');
(async () => {
  const salida = path.resolve(process.argv[2] || path.join(__dirname, 'png'));
  fs.mkdirSync(salida, { recursive: true });
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1080, height: 1350 } });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'carrusel.html')).href);
  await pag.evaluate(() => document.fonts.ready);
  const slides = await pag.$$('section.s');
  for (let i = 1; i < slides.length; i++)
    await slides[i].screenshot({ path: path.join(salida, `clutch-isquios-0${i + 1}.png`) });
  await pag.addStyleTag({ content: 'body,#portada{background:transparent!important}#portada .fondo{display:none}' });
  await slides[0].screenshot({ path: path.join(salida, 'portada-capa.png'), omitBackground: true });
  await nav.close();
})();
