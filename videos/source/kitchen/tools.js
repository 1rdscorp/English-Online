/* The kitchen tools as characters. They are the lesson's own card pictures (EO.kitchenSVG in js/data/kids-lessons.js)
   stood upright, with a live face on top. Needs js/characters.js, js/data/kids-lessons.js, ../lib.js and ../family/people.js.
   tool(kind, x, y, s, t, o) — kind: spoon, fork, knife, plate, cup, pan, whisk, tongs; s = height
   o: rot, scale, sing, joy, noFace, under/over (draw with it, in picture units −50…50)
   toolAt(kind, [ax, ay], x, y, …) puts one point of the picture (0…100) at x, y: TIP.fork = the tines
   pic(kind, x, y, s) — the lesson's food pictures: soup, bowl, peas, water, toast, meal */
const TC = { spoon: '#E5413A', fork: '#1F9A4E', knife: '#2E7BD6', plate: '#8A5BD1', cup: '#DB8A00', pan: '#4A6172', whisk: '#E0528F', tongs: '#17878A' };
const TOOLS = Object.keys(TC);
const TFACE = { spoon: [49, 23, 0.86], fork: [50, 29, 0.8], knife: [51, 34, 0.68], plate: [50, 48, 1.2], cup: [43, 63, 1.25], pan: [50, 40, 1.2], whisk: [50, 69, 0.54], tongs: [50, 85, 0.6] };
const TIP = { spoon: [50, 28], fork: [50, 4], knife: [50, 4], whisk: [50, 22], tongs: [50, 12] };
const TIMG = {};
async function loadTools() {
  await Promise.all(Object.entries(EO.kitchenSVG).map(async ([k, svg]) => {
    const up = svg.replace(/<svg /, '<svg width="1000" height="1000" ').replace(/translate\([\d.-]+ [\d.-]+\) rotate\([\d.-]+\) scale\([\d.-]+\)/, 'translate(50 50)').replace(/(<svg [^>]*>)/, '$1<style>.k-face{display:none}</style>');
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(up); await im.decode();
    const cv = document.createElement('canvas'); cv.width = cv.height = 1000; cv.getContext('2d').drawImage(im, 0, 0, 1000, 1000); TIMG[k] = cv;
  }));
}
{ const chars = loadChars; window.loadChars = async () => { await Promise.all([chars(), loadTools()]); }; }
function tface(x, y, s, t, o = {}) {
  at(x, y, s, o.rot || 0, () => {
    const blink = ((t + (o.seed || 0) * 1.7) % 3.6) < 0.13;
    [-1, 1].forEach(d => {
      ellipse(d * 12.5, 6, 3, 2, 'rgba(255,125,150,0.8)');
      if (o.joy || blink) { ctx.strokeStyle = o.ink || '#17333A'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); if (o.joy) ctx.arc(d * 7, 2, 4, Math.PI * 1.08, Math.PI * 1.92); else { ctx.moveTo(d * 7 - 4, 1); ctx.lineTo(d * 7 + 4, 1); } ctx.stroke(); return; }
      ellipse(d * 7, 0, 4.6, 5.4, '#fff'); circle(d * 7 - d * 0.6, 0.6, 3.3, '#17333A'); circle(d * 7 + (d < 0 ? 1.8 : 0.6), -0.8, 1.1, '#fff');
    });
    if (o.sing) { const m = 0.35 + 0.65 * Math.abs(Math.sin(t * 11)); ellipse(0, 8.6, 3.4, 3.6 * m + 0.6, '#8E2F3C'); ellipse(0, 8.6 + 1.9 * m, 2, 1.3 * m, '#FF8FA3'); }
    else { ctx.strokeStyle = o.ink || '#17333A'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-3.6, 6.4); ctx.quadraticCurveTo(0, 10.8, 3.6, 6.4); ctx.stroke(); }
  });
}
function tool(k, x, y, s, t, o = {}) {
  const sc = o.scale === undefined ? 1 : o.scale; if (sc <= 0.001) return; const [fx, fy, fs] = TFACE[k];
  at(x, y, s * sc / 100, o.rot || 0, () => {
    if (o.under) o.under(); ctx.drawImage(TIMG[k], -50, -50, 100, 100); if (o.over) o.over();
    if (!o.noFace) tface(fx - 50, fy - 50, fs, t, { rot: -(o.rot || 0) * (o.keep || 0) , sing: o.sing, joy: o.joy, seed: TOOLS.indexOf(k), ink: k === 'pan' ? '#FFFFFF' : null });
  });
}
function toolAt(k, [ax, ay], x, y, s, t, o = {}) { const r = o.rot || 0, u = s * (o.scale === undefined ? 1 : o.scale) / 100, dx = (ax - 50) * u, dy = (ay - 50) * u; tool(k, x - dx * Math.cos(r) + dy * Math.sin(r), y - dx * Math.sin(r) - dy * Math.cos(r), s, t, Object.assign({ keep: 1 }, o)); }
const pic = (k, x, y, s, sc = 1, rot = 0) => at(x, y, s * sc / 100, rot, () => ctx.drawImage(TIMG[k], -50, -50, 100, 100));

/* ---------- food and kitchen things ---------- */
const fillp = (c, f) => { ctx.fillStyle = c; ctx.beginPath(); f(); ctx.fill(); };
const line = (c, w, f) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); f(); ctx.stroke(); };
const pea = (x, y, r) => { circle(x, y, r, '#7CCB55'); circle(x - r * 0.3, y - r * 0.32, r * 0.28, 'rgba(255,255,255,0.6)'); };
/** a big bowl: bowlBack, then what is in it, then bowlFront. w = half its width */
function bowlBack(x, y, w, c, soup) { ellipse(x, y, w, w * 0.25, c[0]); ellipse(x, y + w * 0.012, w * 0.92, w * 0.2, soup || c[2]); }
function bowlFront(x, y, w, c) { fillp(c[1], () => { ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 0.98, y + w * 0.62, x - w * 0.5, y + w * 0.84, x - w * 0.36, y + w * 0.84); ctx.lineTo(x + w * 0.36, y + w * 0.84); ctx.bezierCurveTo(x + w * 0.5, y + w * 0.84, x + w * 0.98, y + w * 0.62, x + w, y); ctx.ellipse(x, y, w, w * 0.25, 0, 0, Math.PI); }); fillp('rgba(255,255,255,0.88)', () => { ctx.ellipse(x, y + w * 0.13, w * 0.965, w * 0.25, 0, 0.02, Math.PI - 0.02); ctx.ellipse(x, y + w * 0.26, w * 0.9, w * 0.25, 0, Math.PI - 0.02, 0.02, true); }); rrect(x - w * 0.34, y + w * 0.8, w * 0.68, w * 0.1, w * 0.04); ctx.fillStyle = c[3]; ctx.fill(); }
const BOWL = { blue: ['#FFF3DC', '#4C97C9', '#FFE9C4', '#2F6F9C'], green: ['#E4F7F2', '#2A9D8F', '#BFE6DD', '#1C6F66'] };
/** pear, 0–1 = how far the slices have come apart */
function pear(x, y, s, cut = 0) {
  const body = () => { ctx.beginPath(); ctx.moveTo(-0.16, -0.95); ctx.bezierCurveTo(-0.42, -0.75, -0.3, -0.35, -0.55, -0.02); ctx.bezierCurveTo(-0.95, 0.5, -0.5, 1, 0, 1); ctx.bezierCurveTo(0.5, 1, 0.95, 0.5, 0.55, -0.02); ctx.bezierCurveTo(0.3, -0.35, 0.42, -0.75, 0.16, -0.95); ctx.closePath(); };
  [-1, 0, 1].forEach(i => { const c = i ? cut : 0; at(x + i * c * s * 0.5, y, s, i * c * 0.1, () => { ctx.save(); ctx.beginPath(); ctx.rect(i < 0 ? -1.2 : i ? 0.2 : -0.2, -1.4, i ? 1 : 0.4, 2.6); ctx.clip(); body(); ctx.fillStyle = '#A8CF3A'; ctx.fill(); ellipse(-0.42, 0.3, 0.12, 0.26, 'rgba(255,255,255,0.4)', 0.3); if (cut > 0.05) { ctx.save(); ctx.scale(0.86, 0.9); body(); ctx.restore(); ctx.globalAlpha *= Math.min(1, cut * 2); ctx.fillStyle = '#FFF6D8'; ctx.fill(); if (!i) { ellipse(-0.06, 0.38, 0.045, 0.09, '#6B4A2F'); ellipse(0.07, 0.38, 0.045, 0.09, '#6B4A2F'); } } if (!i) { ctx.globalAlpha = 1; line('#7A5230', 0.09, () => { ctx.moveTo(0, -0.93); ctx.quadraticCurveTo(0.02, -1.15, 0.12, -1.28); }); } ctx.restore(); }); });
}
function egg(x, y, s, rot = 0) { at(x, y, s, rot, () => { fillp('#FFF4E2', () => { ctx.moveTo(0, -1); ctx.bezierCurveTo(0.6, -1, 0.82, -0.1, 0.78, 0.3); ctx.bezierCurveTo(0.74, 0.78, 0.4, 1, 0, 1); ctx.bezierCurveTo(-0.4, 1, -0.74, 0.78, -0.78, 0.3); ctx.bezierCurveTo(-0.82, -0.1, -0.6, -1, 0, -1); }); ellipse(-0.3, -0.3, 0.13, 0.28, 'rgba(255,255,255,0.9)', 0.35); }); }
function steam(x, y, t, n = 3, w = 60, c = '#fff') { for (let i = 0; i < n; i++) { const a = (t * 0.6 + i / n) % 1; ctx.globalAlpha = 0.7 * Math.sin(Math.PI * a); const X = x + (i - (n - 1) / 2) * w, Y = y - a * 110; line(c, 13, () => { ctx.moveTo(X, Y); ctx.bezierCurveTo(X + 24, Y - 24, X - 24, Y - 48, X, Y - 72); }); ctx.globalAlpha = 1; } }
/** the pan from the side, on the stove, with its face; o.hot = flames */
function panSide(x, y, s, t, o = {}) { at(x, y, s, 0, () => { fillp('#E5413A', () => ctx.roundRect(0.92, -0.17, 1.15, 0.17, 0.085)); circle(1.95, -0.085, 0.035, '#fff'); fillp('#33424C', () => { ctx.moveTo(-1, -0.1); ctx.quadraticCurveTo(-0.95, 0.52, -0.62, 0.54); ctx.lineTo(0.62, 0.54); ctx.quadraticCurveTo(0.95, 0.52, 1, -0.1); }); ellipse(0, -0.1, 1, 0.2, '#4B5D69'); ellipse(0, -0.08, 0.88, 0.15, '#26323A'); if (o.fill) o.fill(); }); tface(x, y + s * 0.19, s * 0.0155, t, { sing: o.sing, joy: o.joy, ink: '#FFFFFF', seed: 5 }); }
function flames(x, y, w, t, n = 7) { for (let i = 0; i < n; i++) { const X = x - w + 2 * w * i / (n - 1), h = 26 + 8 * Math.sin(t * 6 + i * 2); fillp('#3FA2F5', () => { ctx.moveTo(X - 13, y); ctx.quadraticCurveTo(X - 12, y - h * 0.5, X, y - h); ctx.quadraticCurveTo(X + 12, y - h * 0.5, X + 13, y); }); fillp('#BFE4FF', () => { ctx.moveTo(X - 6, y); ctx.quadraticCurveTo(X - 5, y - h * 0.3, X, y - h * 0.55); ctx.quadraticCurveTo(X + 5, y - h * 0.3, X + 6, y); }); } }
function toaster(x, y, s, front) { at(x, y, s, 0, () => { if (!front) { rrect(-0.98, -0.72, 1.96, 0.3, 0.12); ctx.fillStyle = '#5A4A86'; ctx.fill(); return; } rrect(-1.05, -0.62, 2.1, 1.22, 0.26); ctx.fillStyle = '#9B6BE0'; ctx.fill(); rrect(-1.05, -0.62, 2.1, 0.34, [0.26, 0.26, 0, 0]); ctx.fillStyle = '#B48EF0'; ctx.fill(); rrect(1.03, -0.3, 0.14, 0.24, 0.05); ctx.fillStyle = '#5A4A86'; ctx.fill(); [-0.75, 0.55].forEach(a => { rrect(a, 0.56, 0.22, 0.12, 0.04); ctx.fillStyle = '#5A4A86'; ctx.fill(); }); }); }
function board2(x, y, w) { rrect(x - w, y, w * 2, 34, 14); ctx.fillStyle = '#D9A15E'; ctx.fill(); rrect(x - w, y, w * 2, 13, 7); ctx.fillStyle = '#EDBE80'; ctx.fill(); }

/* ---------- Zara's kitchen: room(t), people behind the counter, then counter() ---------- */
const TOP = 770;
function room(t, o = {}) {
  bg('#E9E1FF', '#F7EFFF'); for (let i = 0; i < 24; i++) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(i * 84, 0, 40, H); }
  for (let j = 0; j < 4; j++) for (let i = -1; i < 17; i++) { rrect(i * 122 + (j % 2) * 61, 540 + j * 60, 116, 54, 9); ctx.fillStyle = (i * 3 + j) % 7 === 0 ? '#FFD0DF' : (i + j * 2) % 5 === 0 ? '#FFE7A8' : '#FFFFFF'; ctx.fill(); }
  const wx = o.win === undefined ? 1530 : o.win; if (wx) { rrect(wx - 215, 90, 430, 330, 30); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.save(); rrect(wx - 193, 112, 386, 286, 16); ctx.clip(); const g = ctx.createLinearGradient(0, 100, 0, 400); g.addColorStop(0, '#8FD3FF'); g.addColorStop(1, '#E2F6FF'); ctx.fillStyle = g; ctx.fillRect(wx - 200, 100, 400, 310); circle(wx + 105, 185, 42, '#FFD21F'); cloud(wx - 260 + (t * 14 + 120) % 520, 200, 46); ellipse(wx - 70, 420, 240, 90, '#8FDB86'); ellipse(wx + 150, 425, 190, 70, '#6CCB70'); ctx.restore(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(wx - 7, 112, 14, 286); for (let i = 0; i < 6; i++) { fillp(i % 2 ? '#FFFFFF' : '#FF7FAE', () => { ctx.moveTo(wx - 235 + i * 78.4, 74); ctx.lineTo(wx - 235 + (i + 1) * 78.4, 74); ctx.lineTo(wx - 235 + (i + 1) * 78.4, 132); ctx.arc(wx - 235 + (i + 0.5) * 78.4, 132, 39.2, 0, Math.PI); }); } }
  const sx = o.shelf === undefined ? 400 : o.shelf; if (sx) { rrect(sx - 250, 330, 500, 24, 10); ctx.fillStyle = '#C98B52'; ctx.fill(); [['#FF8A7A', -190], ['#7CCBF2', -95], ['#FFC93C', 0]].forEach(([c, a]) => { rrect(sx + a - 34, 248, 68, 82, 14); ctx.fillStyle = c; ctx.fill(); rrect(sx + a - 38, 232, 76, 22, 9); ctx.fillStyle = '#FFFFFF'; ctx.fill(); heart(sx + a, 290, 13, '#FFFFFF'); }); rrect(sx + 90, 270, 96, 60, [6, 6, 22, 22]); ctx.fillStyle = '#E8793F'; ctx.fill(); [[-30, -34, -0.5], [0, -52, 0], [30, -34, 0.5]].forEach(([a, b, r]) => ellipse(sx + 138 + a, 270 + b * 0.75, 20, 44, '#4DB06A', r + Math.sin(t * 1.6) * 0.05)); }
}
function counter() { ctx.fillStyle = '#F6C98F'; ctx.fillRect(0, TOP, W, 74); ctx.fillStyle = '#FFE0B4'; ctx.fillRect(0, TOP, W, 16); ctx.fillStyle = '#7C5CC4'; ctx.fillRect(0, TOP + 74, W, 250); ctx.fillStyle = 'rgba(40,20,80,0.16)'; ctx.fillRect(0, TOP + 74, W, 14); for (let i = 0; i < 5; i++) { rrect(24 + i * 380, 872, 352, 300, 24); ctx.fillStyle = '#9374D8'; ctx.fill(); circle(200 + i * 380, 900, 13, '#FFD66B'); } }
/** a person behind the counter with a hand at [x, y]: hands: handTo(kind, X, Y, s, x, y) */
const handTo = (kind, X, Y, s, x, y) => { const k = PEOPLE[kind].k; return [(x - X) / (k * s), ((y - Y) / s + 2.75 * k) / k]; };
