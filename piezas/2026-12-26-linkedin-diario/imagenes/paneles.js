// Captura el resultado de cada herramienta gratis para las imágenes de recurso.
// Uso: node paneles.js RUTA/2026-12-24-lead-magnets/web
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const web = path.resolve(process.argv[2]), T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const sv = http.createServer((q, r) => { let p = path.join(web, q.url); if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p += '/index.html'; if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(p)] || 'text/plain' }); r.end(fs.readFileSync(p)); }).listen(8124);
(async () => {
  const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 3 });
  await g.route(/googleapis|gstatic/, r => r.abort());
  for (const s of ['vuelta', 'dolor', 'informe', 'sesion', 'test', 'adherencia', 'papeleo', 'rm', 'cuadrante', 'abandono']) {
    await g.goto('http://localhost:8124/' + s);
    if (s === 'test') await g.evaluate(() => [2, 1, 0, 1, 2, 2, 0, 2, 1, 2].forEach((v, i) => document.getElementById(`r${i}_${v}`).click()));
    await (await g.$('#resultado .c')).screenshot({ path: path.join(__dirname, 'paneles', s + '.jpg'), type: 'jpeg', quality: 88 });
  }
  await b.close(); sv.close();
})();
