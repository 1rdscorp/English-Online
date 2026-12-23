const { chromium } = require('playwright');
const { spawn } = require('child_process');
/* Serve the repo root (python3 -m http.server 8124), then:
   node render.js full <song.mp3> <out.mp4>      — renders the whole video
   node render.js preview 2 18 66.5               — saves stills at those seconds */
const mode = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8124/videos/source/colors/video.html'); await p.waitForFunction('window.READY === true', null, { timeout: 20000 });
  if (mode === 'preview') {
    const times = process.argv.slice(3).map(Number);
    for (const t of times) { await p.evaluate(t => renderAt(t), t); await p.screenshot({ path: `prev-${t}.png` }); }
  } else {
    const fps = 30, N = Math.ceil(114.96 * fps);
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-i', process.argv[3],
      '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k',
      '-shortest', '-movflags', '+faststart', process.argv[4]], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let f = 0; f < N; f++) {
      await p.evaluate(t => renderAt(t), f / fps);
      const buf = await p.screenshot({ type: 'jpeg', quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log('frame', f, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'NO ERRORS');
  await b.close();
})();
