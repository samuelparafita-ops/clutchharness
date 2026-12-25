// Captura la calculadora de adherencia real, estado a estado, marcando su propio ejemplo.
// Uso: node capturar.js <dirección de la herramienta, con la barra final>
const { chromium } = require('playwright');
const path = require('path');
const HECHAS = ['h.h.h..', 'h.h.f..', 'h.h.f..', 'h.f.f..']; // el ejemplo que trae la herramienta
(async () => {
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 3 });
  await pag.goto(process.argv[2]);
  await pag.evaluate(() => document.fonts.ready);
  await pag.click('#vaciar');
  const foto = (sel, n) => pag.locator(sel).screenshot({ path: path.join(__dirname, 'capturas', n + '.png') });
  const centros = [];
  let k = 0;
  await foto('#cal', 'cal-0');
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 7; j++) {
      const v = HECHAS[i][j];
      if (v === '.') continue;
      const b = pag.locator(`#cal button[data-i="${i}"][data-j="${j}"]`);
      await b.click();
      if (v === 'f') await b.click();
      await pag.evaluate(() => document.activeElement.blur());
      await pag.mouse.move(0, 0);
      await foto('#cal', 'cal-' + ++k);
      const c = await pag.locator('#cal').boundingBox(), r = await b.boundingBox();
      centros.push([(r.x + r.width / 2 - c.x) / c.width, (r.y + r.height / 2 - c.y) / c.height].map(n => +n.toFixed(4)));
    }
    await foto('#res', 'res-' + (i + 1));
  }
  console.log(JSON.stringify(centros));
  await nav.close();
})();
