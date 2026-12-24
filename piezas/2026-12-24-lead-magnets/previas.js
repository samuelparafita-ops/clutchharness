// Hace las imágenes de vista previa de los enlaces (web/previas/*.jpg, 1200×630). Uso: node previas.js (tras montar.py)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const web = path.join(__dirname, 'web'), T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const sv = http.createServer((q, r) => { let p = path.join(web, q.url); if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p += '/index.html'; if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(p)] || 'text/plain' }); r.end(fs.readFileSync(p)); }).listen(8124);
(async () => {
  const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await g.route(/googleapis|gstatic/, r => r.abort());
  fs.mkdirSync(path.join(web, 'previas'), { recursive: true });
  const S = fs.readdirSync(web).filter(s => fs.existsSync(path.join(web, s, 'index.html')));
  for (const s of ['', ...S]) {
    await g.goto('http://localhost:8124/' + s);
    const h1 = await g.textContent('h1');
    if (s === 'test') await g.evaluate(() => [2, 1, 0, 1, 2, 2, 0, 2, 1, 2].forEach((v, i) => document.getElementById(`r${i}_${v}`).click()));
    let img = '';
    if (s) { const e = await g.$('#resultado .c'); img = `<div class="k"><img src="data:image/png;base64,${(await e.screenshot()).toString('base64')}"></div>`; }
    await g.setContent(`<base href="http://localhost:8124/"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#000;color:#fff;font-family:Inter,sans-serif;padding:50px;display:flex;gap:40px;justify-content:space-between;overflow:hidden}
.i{flex:1;display:flex;flex-direction:column;justify-content:space-between}h1{font-size:${s ? 64 : 88}px;line-height:1.02;letter-spacing:-.045em;font-weight:800;margin:0;text-wrap:balance}p{margin:0;font-size:32px;font-weight:600;color:#ff6049}.l{height:84px;align-self:flex-start}
.k{width:500px;height:580px;border-radius:24px 24px 0 0;overflow:hidden;background:#1c1c1c;align-self:flex-start}.k img{width:100%;display:block}</style>
<div class="i"><img class="l" src="/logo.webp"><h1>${h1}</h1><p>Gratis y sin registro</p></div>${img}`, { waitUntil: 'load' });
    await g.screenshot({ path: path.join(web, 'previas', (s || 'inicio') + '.jpg'), type: 'jpeg', quality: 84 });
  }
  await b.close(); sv.close();
})();
