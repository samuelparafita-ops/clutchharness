// Exporta animacion.html a MP4 (1080x1350, 30 fps). Uso: node exportar-video.js salida.mp4
// Para mirar momentos sueltos: node exportar-video.js carpeta/ 0 5.4 12
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const { once } = require('events');
const path = require('path'), url = require('url');
const FPS = 30;
(async () => {
  const [salida, ...momentos] = process.argv.slice(2);
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1080, height: 1350 } });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'animacion.html')).href);
  await pag.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  if (momentos.length) {
    for (const t of momentos) { await pag.evaluate(t => pinta(t), +t); await pag.screenshot({ path: path.join(salida, `t${t}.jpg`), type: 'jpeg', quality: 90 }); }
    return nav.close();
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(await pag.evaluate(() => DUR) * FPS);
  for (let i = 0; i < total; i++) {
    await pag.evaluate(t => pinta(t), i / FPS);
    if (!ff.stdin.write(await pag.screenshot({ type: 'jpeg', quality: 96 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  await once(ff, 'close');
  await nav.close();
})();
