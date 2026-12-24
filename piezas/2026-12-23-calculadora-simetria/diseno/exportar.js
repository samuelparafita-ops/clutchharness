// Captura el resultado de la calculadora y exporta imagen.html a 2160x2700. Uso: node exportar.js [salida.png]
const { chromium } = require('playwright');
const path = require('path'), url = require('url');
(async () => {
  const u = f => url.pathToFileURL(path.join(__dirname, f)).href;
  const nav = await chromium.launch();
  const p = await nav.newPage({ viewport: { width: 470, height: 1000 }, deviceScaleFactor: 4 });
  await p.goto(u('../herramienta/index.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  // Solo el radar: el resto no se lee en el móvil.
  await p.evaluate(() => { document.querySelectorAll('#res>h2,#res>.big,#res>p,#res .rad p,#res .al,#res .sc,#res .row').forEach(e => e.remove()); });
  await p.locator('section[aria-label=Resultado]').screenshot({ path: path.join(__dirname, 'resultado.png') });
  const q = await nav.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await q.goto(u('imagen.html'));
  await q.evaluate(() => document.fonts.ready);
  await q.locator('section.s').screenshot({ path: path.resolve(process.argv[2] || path.join(__dirname, 'imagen.png')) });
  // Vista previa para WhatsApp y LinkedIn (1200x630)
  const v = await nav.newPage({ viewport: { width: 1200, height: 630 } });
  await v.goto(u('previa.html'));
  await v.evaluate(() => document.fonts.ready);
  await v.locator('section').screenshot({ path: path.join(__dirname, '../web/previa.jpg'), type: 'jpeg', quality: 75 });
  await nav.close();
})();
