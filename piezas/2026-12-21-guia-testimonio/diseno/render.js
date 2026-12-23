// Genera la guía en PDF (A4) y PNG. Uso: node render.js <carpeta-salida>
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const out = process.argv[2] || '.';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'guia.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(out, 'Clutch_Guia_video_testimonio.pdf'), format: 'A4', printBackground: true });
  await p.screenshot({ path: path.join(out, 'Clutch_Guia_video_testimonio.png') });
  await b.close();
})();
