// PNG de cada post (2160×2700). Uso: node exportar.js CARPETA_SALIDA [fecha ...]   (antes: python3 ../montar.py)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [out, ...solo] = process.argv.slice(2);
(async () => {
  const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'posts.json'), 'utf8')).filter(p => !solo.length || solo.includes(p.fecha));
  const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await g.goto('file://' + path.join(__dirname, 'plantilla.html'));
  fs.mkdirSync(out, { recursive: true });
  for (const p of P) {
    await g.evaluate(d => pinta(d), p.imagen);
    await g.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
    const r = await g.evaluate(() => ajusta());
    if (r.over || r.num < r.y + 10) console.log('REVISAR', p.fecha, JSON.stringify(r));
    await g.screenshot({ path: path.join(out, p.archivo), type: 'png' });
  }
  console.log(P.length + ' imágenes en ' + out);
  await b.close();
})();
