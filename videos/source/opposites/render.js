const { chromium } = require('playwright');
const { spawn } = require('child_process');
/* Serve the repo root (python3 -m http.server 8124), then:
   node render.js full <song.mp3> <out.mp4>      — renders the whole video (several browser pages work at once)
   node render.js preview 2 18 66.5               — saves stills at those seconds */
const URL = 'http://localhost:8124/videos/source/opposites/video.html', FPS = 30, LENGTH = 111.6, WORKERS = 3;
(async () => {
  const b = await chromium.launch(), errs = [];
  const open = async () => {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(URL); await p.waitForFunction('window.READY === true', null, { timeout: 60000 }); return p;
  };
  if (process.argv[2] === 'preview') {
    const p = await open();
    for (const t of process.argv.slice(3).map(Number)) { await p.evaluate(t => renderAt(t), t); await p.screenshot({ path: `${process.env.OUT || '.'}/prev-${t}.png` }); }
  } else {
    const N = Math.ceil(LENGTH * FPS), pages = await Promise.all(Array.from({ length: WORKERS }, open)), t0 = Date.now();
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', process.argv[3],
      '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k',
      '-shortest', '-movflags', '+faststart', process.argv[4]], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < N; f += WORKERS) {
      const shots = await Promise.all(pages.map(async (p, i) => { if (f + i >= N) return null; await p.evaluate(t => renderAt(t), (f + i) / FPS); return p.screenshot({ type: 'jpeg', quality: 93 }); }));
      for (const s of shots) if (s && !ff.stdin.write(s)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log('frame', f, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'NO ERRORS');
  await b.close();
})();
