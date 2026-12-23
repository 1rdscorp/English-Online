/* Drawing helpers shared by the song videos (canvas 1920×1080). Needs js/characters.js and cues.js loaded first. */
const W = 1920, H = 1080;
const ctx = document.getElementById('c').getContext('2d');
const INK = '#3A2A55';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const easeOutBack = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const pop = (t, t0, d = 0.45) => t < t0 ? 0 : (t - t0 >= d ? 1 : easeOutBack((t - t0) / d));
const pulse = (t, t0, d = 0.35) => (t >= t0 && t < t0 + d) ? Math.sin(Math.PI * (t - t0) / d) : 0;
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
const FONT = (px, wt = 700) => `${wt} ${px}px Fredoka, sans-serif`;
/* ---------- basic drawing ---------- */
function bg(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function circle(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
function ellipse(x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, size, fill, stroke = INK, scale = 1, rot = 0, wt = 700) {
  if (scale <= 0.001) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.font = FONT(size, wt); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (stroke) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText(str, size * 0.04, size * 0.07); ctx.lineWidth = size * 0.14; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = fill; ctx.fillText(str, 0, 0); ctx.restore();
}
function face(x, y, s, t, seed = 0) {
  const blink = ((t + seed * 1.7) % 3.6) < 0.13;
  [-1, 1].forEach(d => {
    if (blink) { ctx.strokeStyle = INK; ctx.lineWidth = s * 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + d * s * 0.3 - s * 0.09, y); ctx.lineTo(x + d * s * 0.3 + s * 0.09, y); ctx.stroke(); }
    else { circle(x + d * s * 0.3, y, s * 0.11, INK); circle(x + d * s * 0.3 + s * 0.035, y - s * 0.04, s * 0.04, '#fff'); }
    circle(x + d * s * 0.47, y + s * 0.2, s * 0.08, 'rgba(255,120,150,0.45)');
  });
  ctx.strokeStyle = INK; ctx.lineWidth = s * 0.055; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y + s * 0.12, s * 0.17, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}
function cloud(x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  [[0, 0, 0.6], [0.55, 0.1, 0.45], [-0.55, 0.12, 0.42], [0.25, -0.3, 0.45], [-0.25, -0.25, 0.4]].forEach(([dx, dy, r]) => circle(x + dx * s, y + dy * s, r * s, '#fff'));
  ctx.restore();
}
function star(x, y, r, fill, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}
function sparkle(x, y, r, fill) {
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fillStyle = fill; ctx.fill();
}


/* ---------- characters: the site's own mascots, with blinking, singing, waving and happy faces ---------- */
const IMG = {};
const EYES = { open: '', shut: '.c-eyes{transform:scaleY(.08)}', joy: '.c-eyes,.c-brow{display:none}.c-joy{display:inline}',
  sleep: '.c-eyes,.c-brow{display:none}.c-joy{display:inline;transform-box:fill-box;transform-origin:50% 50%;transform:scaleY(-1)}' };
const MOUTH = { open: '', mid: '.c-mouth{transform:scaleY(.5)}', oops: '.c-mouth{display:none}.c-oops{display:inline}' };
const ARM = [-14, -7, 0, 7, 14];
async function loadChars() {
  const jobs = [];
  for (const k of ['rory', 'jelly', 'max', 'zara']) for (const e in EYES) for (const m in MOUTH) for (const a of ARM) jobs.push((async () => {
    const css = `<style>.c-eyes{transform-box:fill-box;transform-origin:50% 55%}${EYES[e]}${MOUTH[m]}.c-arm{transform:rotate(${a}deg)}</style>`;
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(EO.characters[k].svg.replace(/<svg [^>]*>/, tag => tag.replace('<svg ', '<svg width="640" height="640" ') + css));
    await im.decode();
    const cv = document.createElement('canvas'); cv.width = cv.height = 640; cv.getContext('2d').drawImage(im, 0, 0); IMG[k + e + m + a] = cv;
  })());
  await Promise.all(jobs);
}
/** opts: rot, scale, joy, sleep, sad, wave (arm), sing (mouth moves), flip */
function char(k, x, y, size, t, phase = 0, opts = {}) {
  const sc = opts.scale === undefined ? 1 : opts.scale; if (sc <= 0.001) return;
  const blink = ((t + phase * 1.3 + 1) % 3.4) < 0.13;
  const e = opts.sleep ? 'sleep' : opts.joy ? 'joy' : blink ? 'shut' : 'open', m = opts.sad ? 'oops' : opts.sing && Math.sin(t * 22) > 0 ? 'mid' : 'open';
  const a = opts.wave ? ARM[Math.round(2 + 2 * Math.sin(t * 9 + phase))] : 0;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + phase) * size * 0.025); ctx.rotate(opts.rot || 0); ctx.scale(sc * (opts.flip ? -1 : 1), sc);
  ctx.drawImage(IMG[k + e + m + a], -size / 2, -size / 2, size, size); ctx.restore();
}
function at(x, y, sc, rot, draw) { if (sc <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); draw(); ctx.restore(); }

/* ---------- backgrounds and speech bubbles ---------- */
function speech(x, y, w, h, sc, tail = -1) { at(x, y, sc, 0, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.15)'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2.2); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.beginPath(); ctx.moveTo(tail * w * 0.22, h * 0.42); ctx.lineTo(tail * w * 0.46, h * 0.74); ctx.lineTo(tail * w * 0.02, h * 0.42); ctx.fill(); ctx.restore(); }); }

function sky(t, c1 = '#A8DEFF', c2 = '#E8F7FF', clouds = true) { bg(c1, c2); if (clouds) [[30, 0, 150, 90], [18, 900, 250, 70], [24, 1500, 110, 60]].forEach(([v, o, y, s]) => cloud(((t * v + o) % (W + 600)) - 300, y, s, 0.9)); }
function hills(c1 = '#7ED67A', c2 = '#5CC25A') {
  ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(0, 820); ctx.quadraticCurveTo(480, 700, 980, 800); ctx.quadraticCurveTo(1480, 900, 1920, 760); ctx.lineTo(1920, 1080); ctx.lineTo(0, 1080); ctx.fill();
  ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(700, 820, 1300, 900); ctx.quadraticCurveTo(1650, 950, 1920, 880); ctx.lineTo(1920, 1080); ctx.lineTo(0, 1080); ctx.fill();
}
function dots(t, c, a = 0.5) { ctx.globalAlpha = a; for (let i = -1; i < 14; i++) for (let j = -1; j < 8; j++) circle(i * 150 + (j % 2) * 75 + (t * 20) % 150, j * 150 + (t * 20) % 150, 16, c); ctx.globalAlpha = 1; }

function say(str, x, y, t, t0, c, tail = -1, size = 84) { const s = pop(t, t0, 0.35); if (s <= 0) return; ctx.font = FONT(size); const w = ctx.measureText(str).width + 110; speech(x, y, w, size * 1.75, s * (1 + 0.03 * Math.sin(t * 9)), tail); text(str, x, y + 4, size, c, null, s); }
function heart(x, y, s, c) { ctx.beginPath(); ctx.moveTo(x, y + s * 0.9); ctx.bezierCurveTo(x - s * 1.3, y, x - s * 0.8, y - s * 0.95, x, y - s * 0.3); ctx.bezierCurveTo(x + s * 0.8, y - s * 0.95, x + s * 1.3, y, x, y + s * 0.9); ctx.fillStyle = c; ctx.fill(); }
function floatUp(n, t, t0, x, y, w, draw, d = 1.8) { const R = rng(Math.round(x + y)); for (let i = 0; i < n; i++) { const a = (t - t0) / d - i / n, dx = (R() - 0.5) * w; if (a < 0) continue; const p = a % 1; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * p); draw(x + dx + Math.sin(p * 6 + i) * 18, y - p * 230, i); ctx.restore(); } }

/* ---------- karaoke lyric bar: CUES = lines of [word, start, end]; wordColor(word, i, line) may return a color ---------- */
function lyricBar(t, wordColor) {
  let L = null, a = 0;
  for (let i = 0; i < CUES.length; i++) {
    const s = CUES[i][0][1] - 0.22, next = i + 1 < CUES.length ? CUES[i + 1][0][1] - 0.22 : 1e9;
    const e = Math.min(CUES[i][CUES[i].length - 1][2] + 1.1, next);
    if (t >= s && t < e) { L = CUES[i]; a = Math.min(clamp((t - s) / 0.12), clamp((e - t) / 0.12)); break; }
  }
  if (!L || a <= 0) return;
  ctx.save(); ctx.font = FONT(60, 600); ctx.globalAlpha = a;
  const sp = ctx.measureText(' ').width, ws = L.map(w => ctx.measureText(w[0]).width), total = ws.reduce((p, q) => p + q, 0) + sp * (L.length - 1);
  ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  rrect(W / 2 - total / 2 - 60, 935, total + 120, 112, 56); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; let x = W / 2 - total / 2;
  L.forEach(([word, st, en], i) => {
    const sung = t >= st, cur = sung && t < Math.max(en, st + 0.25);
    at(x + ws[i] / 2, 991 - (cur ? 7 : 0), cur ? 1.07 : 1, 0, () => { ctx.fillStyle = sung ? (wordColor(word, i, L) || '#5B2C8F') : '#A29BB3'; ctx.fillText(word, 0, 0); });
    x += ws[i] + sp;
  });
  ctx.restore();
}
function watermark() {
  ctx.save(); ctx.font = FONT(30, 600); const w = ctx.measureText('English Online').width;
  rrect(28, 26, w + 44, 52, 26); ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fill();
  ctx.fillStyle = '#5B2C8F'; ctx.textBaseline = 'middle'; ctx.fillText('English Online', 50, 53); ctx.restore();
}
/** SCENES = [[start, draw], …] with cross-fades; after(t, draw) draws on top. */
function play(SCENES, after, fade = 0.3) {
  window.renderAt = function (t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    let k = 0; while (k + 1 < SCENES.length && t >= SCENES[k + 1][0]) k++;
    const [t0, draw] = SCENES[k];
    if (k > 0 && t - t0 < fade) {
      SCENES[k - 1][1](t);
      const back = play.back = play.back || Object.assign(document.createElement('canvas'), { width: W, height: H });
      back.getContext('2d').drawImage(ctx.canvas, 0, 0); draw(t);
      ctx.save(); ctx.globalAlpha = 1 - (t - t0) / fade; ctx.drawImage(back, 0, 0); ctx.restore();
    } else draw(t);
    ctx.globalAlpha = 1; after(t, draw); if (!draw.noMark) watermark();
  };
  (async () => {
    const f = new FontFace('Fredoka', 'url(https://fonts.gstatic.com/s/fredoka/v17/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWu89U.woff2)', { weight: '300 700' });
    document.fonts.add(await f.load()); await loadChars(); renderAt(0); window.READY = true;
  })();
}
