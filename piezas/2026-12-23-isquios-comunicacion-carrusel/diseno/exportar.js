// Exporta las 6 diapositivas a PNG 1080x1350 y graba la portada como vídeo de 7 s (30 fps, sin audio).
// Uso: node exportar.js [carpeta_salida] [--sin-video]   (por defecto ./png). Necesita ffmpeg.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs'), url = require('url');
(async () => {
  const args = process.argv.slice(2), sinVideo = args.includes('--sin-video');
  const salida = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, 'png'));
  fs.mkdirSync(salida, { recursive: true });
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1080, height: 1350 } });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'carrusel.html')).href);
  await pag.evaluate(() => document.fonts.ready);
  const slides = await pag.$$('section.s');
  for (let i = 0; i < slides.length; i++)
    await slides[i].screenshot({ path: path.join(salida, `clutch-isquios-0${i + 1}.png`) });
  if (!sinVideo) {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '30', '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart',
      path.join(salida, 'clutch-isquios-01.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    await pag.evaluate(() => scrollTo(0, 0));
    for (let f = 0; f < 210; f++) {
      await pag.evaluate(t => window.seek(t), f / 30);
      const img = await pag.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
      if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise((ok, mal) => ff.on('close', c => c ? mal(new Error('ffmpeg ' + c)) : ok()));
  }
  await nav.close();
})();
