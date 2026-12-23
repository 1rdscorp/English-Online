/* Saves the 12 month pictures. Serve the repo root (python3 -m http.server 8124), then: node make.js   (or: node make.js 3 7) */
const { chromium } = require('playwright'); const path = require('path');
const NAMES = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'], OUT = process.env.OUT || path.join(__dirname, '../../../images/kids/months');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 360 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8124/videos/source/months/pictures.html'); await p.addStyleTag({ content: 'canvas{width:640px;height:360px}' });
  for (const n of (process.argv.slice(2).map(Number).filter(Boolean).length ? process.argv.slice(2).map(Number) : NAMES.map((_, i) => i + 1))) { await p.evaluate(n => drawMonth(n), n); await p.screenshot({ path: path.join(OUT, NAMES[n - 1] + '.jpg'), type: 'jpeg', quality: 84 }); }
  console.log(errs.join('\n') || 'NO ERRORS'); await b.close();
})();
