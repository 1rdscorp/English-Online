/* Ten original cartoon animals, drawn in code. Needs ../lib.js.
   head(kind, x, y, s, t, o)  — the face (s = head radius)
   full(kind, x, y, s, t, o)  — the whole animal standing on y
   o: m (mouth open 0–1), eye ('open' | 'happy' | 'sleep'), wag, run (leg phase), amp (leg swing), flap, air, hang, flip, mud, scale, rot */
const LINE = 'rgba(70,45,90,0.22)';
function eyes(dx, y, r, o, t, seed, rim) {
  const shut = o.eye === 'sleep' || (o.eye !== 'happy' && ((t + seed * 0.9) % 3.5) < 0.12);
  [-1, 1].forEach(d => {
    const x = d * dx; if (rim) circle(x, y, r * 1.4, '#fff'); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = r * 0.42;
    if (o.eye === 'happy') { ctx.beginPath(); ctx.arc(x, y + r * 0.35, r * 0.8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else if (shut) { ctx.beginPath(); ctx.arc(x, y - r * 0.2, r * 0.8, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke(); }
    else { ellipse(x, y, r * 0.88, r, INK); circle(x + r * 0.28, y - r * 0.34, r * 0.34, '#fff'); circle(x - r * 0.28, y + r * 0.36, r * 0.16, 'rgba(255,255,255,0.8)'); }
  });
}
function mouth(x, y, w, m = 0) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (m < 0.08) { ctx.strokeStyle = INK; ctx.lineWidth = 0.055; ctx.beginPath(); ctx.arc(x - w / 2, y, w / 2, 0.08 * Math.PI, 0.85 * Math.PI); ctx.moveTo(x + w * 0.97, y + w * 0.12); ctx.arc(x + w / 2, y, w / 2, 0.15 * Math.PI, 0.92 * Math.PI); ctx.stroke(); return; }
  const h = w * (0.5 + 1.5 * m), p = () => { ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + w * 0.25, x + w, y); ctx.bezierCurveTo(x + w * 0.95, y + h, x - w * 0.95, y + h, x - w, y); };
  ctx.save(); p(); ctx.fillStyle = '#8E2F3C'; ctx.fill(); ctx.clip(); ellipse(x, y + h * 0.82, w * 0.62, h * 0.35, '#FF8FA3'); ctx.restore(); p(); ctx.strokeStyle = INK; ctx.lineWidth = 0.035; ctx.stroke();
}
const cheeks = (dx, y, r = 0.13) => [-1, 1].forEach(d => circle(d * dx, y, r, 'rgba(255,110,140,0.38)'));
const tri = (pts, c) => { ctx.beginPath(); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 0.12; ctx.lineJoin = 'round'; ctx.fill(); ctx.stroke(); };
const HEAD = {
  dog(t, o) {
    const e = Math.sin(t * 6) * 0.08 * (o.lively ? 1.6 : 1);
    ellipse(0, 0, 0.92, 0.86, '#D9964F'); ellipse(-0.38, -0.12, 0.33, 0.4, '#8E5528', 0.2); ellipse(0, 0.36, 0.48, 0.38, '#FBE9CF');
    [-1, 1].forEach(d => at(d * 0.74, -0.52, 1, -d * (0.3 + e), () => ellipse(d * 0.1, 0.42, 0.27, 0.58, '#8E5528')));
    eyes(0.36, -0.1, 0.16, o, t, 1); ellipse(0, 0.2, 0.17, 0.115, INK); ellipse(-0.05, 0.16, 0.05, 0.03, 'rgba(255,255,255,0.6)'); mouth(0, 0.38, 0.22, o.m || 0);
    if (o.pant && !(o.m > 0.3)) { rrect(0.0, 0.5, 0.2, 0.24 + Math.sin(t * 14) * 0.04, 0.1); ctx.fillStyle = '#FF7F98'; ctx.fill(); }
  },
  cat(t, o) {
    [-1, 1].forEach(d => { tri([[d * 0.82, -0.3], [d * 0.8, -1.08], [d * 0.22, -0.74]], '#F8E3C4'); tri([[d * 0.68, -0.5], [d * 0.7, -0.88], [d * 0.42, -0.72]], '#FFB6C8'); });
    ellipse(0, 0, 0.96, 0.83, '#FBEBD3'); ctx.strokeStyle = '#EBC08C'; ctx.lineWidth = 0.1; ctx.lineCap = 'round'; [-0.24, 0, 0.24].forEach(d => { ctx.beginPath(); ctx.moveTo(d, -0.76); ctx.lineTo(d * 0.85, -0.46); ctx.stroke(); });
    [-1, 1].forEach(d => [0, 0.17].forEach(q => { ctx.beginPath(); ctx.moveTo(d * 0.92, 0.02 + q); ctx.lineTo(d * 0.72, 0.06 + q); ctx.stroke(); }));
    eyes(0.4, -0.06, 0.18, o, t, 2); circle(-0.15, 0.32, 0.19, '#fff'); circle(0.15, 0.32, 0.19, '#fff'); tri([[-0.06, 0.18], [0.06, 0.18], [0, 0.25]], '#F0729B'); mouth(0, 0.33, 0.17, o.m || 0); cheeks(0.6, 0.26);
    ctx.strokeStyle = 'rgba(90,70,110,0.45)'; ctx.lineWidth = 0.03; [-1, 1].forEach(d => [-0.06, 0.06].forEach(q => { ctx.beginPath(); ctx.moveTo(d * 0.42, 0.34 + q * 0.6); ctx.lineTo(d * 1.12, 0.3 + q * 2.4); ctx.stroke(); }));
  },
  cow(t, o) {
    const e = Math.sin(t * 3) * 0.12; [-1, 1].forEach(d => { at(d * 0.72, -0.36, 1, d * (0.25 + e), () => { ellipse(d * 0.3, 0, 0.36, 0.2, '#2F3440'); ellipse(d * 0.3, 0.02, 0.22, 0.1, '#FFB6C8'); }); ctx.strokeStyle = '#EAD9B0'; ctx.lineWidth = 0.17; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(d * 0.4, -0.78); ctx.quadraticCurveTo(d * 0.62, -0.9, d * 0.58, -1.1); ctx.stroke(); });
    ellipse(0, -0.05, 0.8, 0.9, '#fff'); ctx.strokeStyle = '#CFD3E0'; ctx.lineWidth = 0.035; ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.ellipse(0, -0.05, 0.8, 0.9, 0, 0, 7); ctx.clip(); ellipse(0.5, -0.32, 0.4, 0.55, '#2F3440', -0.2); ctx.restore();
    [-0.14, 0, 0.14].forEach(d => ellipse(d, -0.9, 0.1, 0.2, '#2F3440', d * 2)); eyes(0.36, -0.14, 0.15, o, t, 3, true); ellipse(0, 0.5, 0.7, 0.42, '#FFBFCB'); [-1, 1].forEach(d => ellipse(d * 0.26, 0.36, 0.075, 0.1, '#D9808F')); mouth(0, 0.56, 0.24, o.m || 0);
  },
  pig(t, o) {
    const e = Math.sin(t * 5) * 0.1; [-1, 1].forEach(d => at(d * 0.56, -0.62, 1, d * (0.3 + e), () => { tri([[-0.26, 0.12], [0.26, 0.12], [d * 0.12, -0.42]], '#F58FAE'); }));
    ellipse(0, 0, 0.96, 0.86, '#FFB3C7'); eyes(0.42, -0.14, 0.15, o, t, 4); ellipse(0, 0.18, 0.37, 0.26, '#F58FAE'); [-1, 1].forEach(d => ellipse(d * 0.13, 0.18, 0.06, 0.1, '#C75C7E')); mouth(0, 0.46, 0.2, o.m || 0); cheeks(0.64, 0.2, 0.15);
  },
  horse(t, o) {
    const w = Math.sin(t * 6) * 0.08; [-1, 1].forEach(d => { ellipse(d * 0.36, -0.98, 0.15, 0.32, '#A9683C', d * 0.2); ellipse(d * 0.36, -0.94, 0.07, 0.2, '#F0B79A', d * 0.2); });
    [[-0.62, -0.5], [-0.7, -0.12], [-0.66, 0.28]].forEach(([a, b], i) => ellipse(a + w * i * 0.5, b, 0.24, 0.32, '#5C3520', 0.3));
    ellipse(0, -0.14, 0.66, 0.84, '#B8764A'); ellipse(0, 0.16, 0.5, 0.7, '#B8764A'); rrect(-0.12, -0.6, 0.24, 1.0, 0.12); ctx.fillStyle = '#FFF4E6'; ctx.fill(); ellipse(0, 0.62, 0.52, 0.38, '#EBC5A0'); [-1, 1].forEach(d => ellipse(d * 0.22, 0.52, 0.065, 0.09, '#9C6A48')); mouth(0, 0.68, 0.2, o.m || 0);
    eyes(0.4, -0.12, 0.155, o, t, 5); [[-0.2, -0.74, 0.5], [0.02, -0.7, 0.1], [0.2, -0.78, -0.4]].forEach(([a, b, r]) => ellipse(a + w * 0.3, b, 0.14, 0.32, '#5C3520', r));
  },
  frog(t, o) {
    [-1, 1].forEach(d => circle(d * 0.5, -0.42, 0.37, '#5CC25A')); ellipse(0, 0.12, 1.04, 0.72, '#5CC25A'); ellipse(0, 0.42, 0.74, 0.36, '#B6EBA0');
    const shut = o.eye === 'happy' || o.eye === 'sleep' || ((t + 5) % 3.5) < 0.12; [-1, 1].forEach(d => { if (shut) { ctx.strokeStyle = INK; ctx.lineWidth = 0.07; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(d * 0.5, -0.38, 0.16, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } else { circle(d * 0.5, -0.46, 0.26, '#fff'); circle(d * 0.5, -0.44, 0.17, INK); circle(d * 0.5 + 0.06, -0.51, 0.06, '#fff'); } });
    [-1, 1].forEach(d => circle(d * 0.09, 0.0, 0.03, '#2F8A3C')); if ((o.m || 0) < 0.08) { ctx.strokeStyle = INK; ctx.lineWidth = 0.06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -0.1, 0.52, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); } else mouth(0, 0.18, 0.42, o.m * 0.6); cheeks(0.72, 0.14, 0.15);
  },
  lion(t, o) {
    for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7 + Math.sin(t * 3) * 0.03; circle(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.36, i % 2 ? '#C8641C' : '#DE7D27'); } circle(0, 0, 0.98, '#D2701F');
    [-1, 1].forEach(d => { circle(d * 0.6, -0.62, 0.24, '#F5B544'); circle(d * 0.6, -0.62, 0.13, '#FFD9A8'); }); ellipse(0, 0.02, 0.8, 0.76, '#F9C25C'); eyes(0.33, -0.12, 0.155, o, t, 6); circle(-0.17, 0.32, 0.22, '#FFF1D6'); circle(0.17, 0.32, 0.22, '#FFF1D6'); tri([[-0.11, 0.13], [0.11, 0.13], [0, 0.24]], '#7A3B1E'); mouth(0, 0.32, 0.2 + 0.12 * (o.m || 0), o.m || 0); cheeks(0.55, 0.2);
  },
  monkey(t, o) {
    [-1, 1].forEach(d => { circle(d * 0.9, -0.02, 0.31, '#8A5A34'); circle(d * 0.9, -0.02, 0.19, '#F3C79A'); }); [-0.12, 0.05, 0.2].forEach((d, i) => ellipse(d, -0.88, 0.08, 0.2, '#6E4526', (i - 1) * 0.5)); circle(0, 0, 0.86, '#8A5A34');
    [-1, 1].forEach(d => circle(d * 0.29, -0.12, 0.37, '#F6D2A8')); ellipse(0, 0.32, 0.6, 0.42, '#F6D2A8'); eyes(0.27, -0.1, 0.155, o, t, 7); [-1, 1].forEach(d => circle(d * 0.06, 0.16, 0.03, '#8A5A34')); mouth(0, 0.34, 0.26, o.m || 0); cheeks(0.46, 0.22, 0.12);
  },
  duck(t, o) {
    [-0.1, 0.04, 0.16].forEach((d, i) => ellipse(d, -0.84, 0.07, 0.2, '#FFD21F', (i - 1) * 0.5)); circle(0, 0, 0.82, '#FFDD3C'); eyes(0.36, -0.14, 0.16, o, t, 8); const m = o.m || 0;
    if (m > 0.05) { ellipse(0, 0.34 + m * 0.2, 0.36, 0.13 + m * 0.12, '#E06A00'); ellipse(0, 0.33 + m * 0.16, 0.24, 0.07 + m * 0.1, '#8E2F3C'); } ellipse(0, 0.22, 0.5, 0.17, '#FF8F1F'); ellipse(0, 0.17, 0.3, 0.05, 'rgba(255,255,255,0.35)'); [-1, 1].forEach(d => circle(d * 0.1, 0.16, 0.025, '#B85600')); cheeks(0.6, 0.12);
  },
  bird(t, o) {
    [-0.14, 0, 0.14].forEach((d, i) => ellipse(d, -0.86, 0.08, 0.24, '#1F7FD6', (i - 1) * 0.55)); circle(0, 0, 0.84, '#4FB0FF'); ellipse(0, 0.3, 0.52, 0.44, '#DDF1FF'); eyes(0.36, -0.12, 0.17, o, t, 9); const m = o.m || 0; tri([[-0.15, 0.13], [0.15, 0.13], [0, 0.22 - 0.02]], '#FFB300'); tri([[-0.12, 0.2 + m * 0.18], [0.12, 0.2 + m * 0.18], [0, 0.34 + m * 0.2]], '#F08C00'); if (m > 0.1) ellipse(0, 0.2 + m * 0.07, 0.12, m * 0.1, '#8E2F3C'); [-1, 1].forEach(d => circle(d * 0.6, 0.14, 0.13, '#FFA9C4'));
  }
};
function head(kind, x, y, s, t, o = {}) { at(x, y, s * (o.scale === undefined ? 1 : o.scale), o.rot || 0, () => HEAD[kind](t, o)); }

/* four-legged animals: body from the side, face to the viewer */
const Q = {
  dog: { c: '#D9964F', d: '#B87637', b: '#FBE9CF', L: 2.2, H: 1.0, leg: 0.72, w: 0.32, foot: '#FBE9CF', hy: -0.42 }, cat: { c: '#FBEBD3', d: '#EFD4AC', b: '#FFFFFF', L: 2.0, H: 0.88, leg: 0.62, w: 0.26, foot: '#FFFFFF', hy: -0.4 },
  cow: { c: '#FFFFFF', d: '#DFE3EE', b: '#FFE1E7', L: 2.9, H: 1.42, leg: 0.8, w: 0.36, foot: '#4A4F60', hy: -0.2 }, pig: { c: '#FFB3C7', d: '#F294B0', b: '#FFD0DC', L: 2.4, H: 1.36, leg: 0.46, w: 0.34, foot: '#C75C7E', hy: 0.02 },
  horse: { c: '#B8764A', d: '#97592F', b: '#C98B5F', L: 2.7, H: 1.12, leg: 1.25, w: 0.32, foot: '#4A2B1A', hy: -1.05 }, lion: { c: '#F9C25C', d: '#E0A23C', b: '#FFE3A8', L: 2.3, H: 1.02, leg: 0.8, w: 0.36, foot: '#FFE3A8', hy: -0.55 }
};
function quad(kind, t, o) {
  const q = Q[kind], top = -(q.leg + q.H), run = o.run || 0, amp = o.amp || 0, bx = q.L / 2, gait = kind === 'horse' || o.gallop ? [0, 0.6, Math.PI, Math.PI + 0.6] : [0, Math.PI, Math.PI, 0], up = -Math.abs(Math.sin(run)) * amp * 0.35;
  ctx.translate(0, up);
  const leg = (x, i, col) => at(x, -q.leg - 0.12, 1, Math.sin(run + gait[i]) * amp, () => { rrect(-q.w / 2, 0, q.w, q.leg + 0.12, q.w * 0.42); ctx.fillStyle = col; ctx.fill(); rrect(-q.w / 2, q.leg - 0.12, q.w, 0.24, q.w * 0.3); ctx.fillStyle = o.mud ? '#7A4A24' : q.foot; ctx.fill(); if (o.mud) circle(0.05, q.leg - 0.22, 0.13, '#7A4A24'); });
  const wag = o.wag || Math.sin(t * 2.5) * 0.15, tx = -bx + 0.12, ty = top + 0.25; // tail
  ctx.lineCap = 'round';
  at(tx, ty, 1, 0, () => {
    if (kind === 'dog') at(0, 0, 1, -0.75 + wag, () => { ctx.beginPath(); ctx.moveTo(0, 0.12); ctx.quadraticCurveTo(-0.5, 0.1, -0.95, -0.18); ctx.quadraticCurveTo(-0.55, -0.3, 0, -0.16); ctx.fillStyle = '#D9964F'; ctx.fill(); ellipse(-0.85, -0.13, 0.17, 0.1, '#FBE9CF', 0.3); });
    if (kind === 'cat') { ctx.strokeStyle = '#F3D9B2'; ctx.lineWidth = 0.23; ctx.beginPath(); ctx.moveTo(0.05, 0); ctx.bezierCurveTo(-0.6, 0.1, -0.35, -0.9, -0.75 + wag, -1.15); ctx.stroke(); ctx.strokeStyle = '#EBC08C'; ctx.beginPath(); ctx.moveTo(-0.7 + wag, -1.1); ctx.lineTo(-0.75 + wag, -1.15); ctx.stroke(); }
    if (kind === 'cow' || kind === 'lion') { const c = kind === 'cow' ? '#E4E7F0' : '#E0A23C'; ctx.strokeStyle = c; ctx.lineWidth = 0.13; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-0.55, 0.05, -0.55 + wag, 0.85); ctx.stroke(); ellipse(-0.55 + wag, 0.95, 0.15, 0.25, kind === 'cow' ? '#2F3440' : '#C8641C'); }
    if (kind === 'pig') { ctx.strokeStyle = '#F58FAE'; ctx.lineWidth = 0.1; ctx.beginPath(); for (let a = 0; a < 8.4; a += 0.2) ctx.lineTo(-0.055 * a - 0.12 * Math.sin(a), 0.32 + 0.15 * Math.cos(a) - 0.15 + wag * 0.03 * a); ctx.stroke(); }
    if (kind === 'horse') [0, 1, 2].forEach(i => { ctx.strokeStyle = i === 1 ? '#6E4227' : '#5C3520'; ctx.lineWidth = 0.24; ctx.beginPath(); ctx.moveTo(0.05, 0.05); ctx.bezierCurveTo(-0.5, -0.15 + i * 0.1, -0.5 - amp * 0.4, 0.5, -0.65 - amp * 0.7 + wag + i * 0.12, 1.0 - amp * 0.5 + i * 0.08); ctx.stroke(); });
  });
  leg(-bx + 0.55, 1, q.d); leg(bx - 0.28, 3, q.d);
  const body = () => rrect(-bx, top, q.L, q.H + 0.12, q.H * 0.5);
  if (kind === 'horse') { ctx.fillStyle = q.c; ctx.beginPath(); ctx.moveTo(bx - 1.0, top + 0.35); ctx.quadraticCurveTo(bx - 0.35, top - 0.2, bx - 0.25, top - 1.0); ctx.lineTo(bx + 0.42, top - 0.8); ctx.quadraticCurveTo(bx + 0.35, top, bx - 0.02, top + 0.6); ctx.fill(); [0, 1, 2, 3].forEach(i => ellipse(bx - 0.34 - i * 0.14 + Math.sin(t * 8 + i) * 0.04, top - 0.75 + i * 0.25, 0.22, 0.27, '#5C3520', 0.6)); }
  body(); ctx.fillStyle = q.c; ctx.fill(); ctx.save(); body(); ctx.clip(); ellipse(0, top + q.H + 0.12, q.L * 0.42, q.H * 0.3, q.b);
  if (kind === 'cow') { ellipse(-0.75, top + 0.35, 0.5, 0.42, '#2F3440', 0.3); ellipse(0.3, top + 0.95, 0.38, 0.3, '#2F3440', -0.2); ellipse(0.55, top + 0.1, 0.42, 0.25, '#2F3440'); }
  if (kind === 'cat') { ctx.strokeStyle = '#EBC08C'; ctx.lineWidth = 0.13; [-0.6, -0.25, 0.1].forEach(x => { ctx.beginPath(); ctx.moveTo(x, top - 0.05); ctx.lineTo(x - 0.05, top + 0.36); ctx.stroke(); }); }
  if (kind === 'dog') ellipse(-0.35, top + 0.15, 0.5, 0.4, '#8E5528', 0.2); if (o.mud) [[-0.7, 0.9, 0.17], [-0.3, 1.1, 0.12], [0.2, 1.0, 0.16], [-0.9, 0.55, 0.09]].forEach(([a, b, r]) => circle(a, top + b, r, '#7A4A24'));
  ctx.restore(); if (kind === 'cow') { body(); ctx.strokeStyle = '#CFD3E0'; ctx.lineWidth = 0.035; ctx.stroke(); }
  leg(-bx + 0.25, 0, q.c); leg(bx - 0.6, 2, q.c); if (kind === 'cow') [-bx + 0.25, bx - 0.6].forEach((x, i) => at(x, -q.leg - 0.12, 1, Math.sin(run + gait[i * 2]) * amp, () => { ctx.strokeStyle = '#CFD3E0'; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.moveTo(-q.w / 2, 0.25); ctx.lineTo(-q.w / 2, q.leg - 0.1); ctx.moveTo(q.w / 2, 0.25); ctx.lineTo(q.w / 2, q.leg - 0.1); ctx.stroke(); }));
  const hx = bx + (kind === 'horse' ? 0.28 : 0.12), hy = top + q.hy;
  if (kind === 'dog') { ctx.strokeStyle = '#EF3B36'; ctx.lineWidth = 0.17; ctx.beginPath(); ctx.arc(hx, hy, 0.92, 0.25 * Math.PI, 0.8 * Math.PI); ctx.stroke(); circle(hx, hy + 1.02, 0.13, '#FFD21F'); }
  at(hx, hy, 1, Math.sin(t * 2.6) * 0.05 + (o.nod || 0), () => HEAD[kind](t, o));
  if (kind === 'cow') { circle(hx - 0.02, hy + 1.06, 0.17, '#FFC82E'); circle(hx - 0.02, hy + 1.14, 0.05, '#A87400'); }
}
const BODY = {
  duck(t, o) {
    const f = o.flap || 0; [-1, 1].forEach(d => { ctx.strokeStyle = '#FF8F1F'; ctx.lineWidth = 0.11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(d * 0.3, -0.35); ctx.lineTo(d * 0.32, -0.08); ctx.stroke(); ellipse(d * 0.36, -0.06, 0.26, 0.1, '#FF8F1F'); });
    [-1, 1].forEach(d => at(d * 0.66, -1.35, 1, -d * (0.1 + 1.9 * f), () => { ellipse(d * 0.12, 0.42, 0.26, 0.58, '#F5B400', -d * 0.15); })); ellipse(0, -0.98, 0.86, 0.78, '#FFDD3C'); ellipse(0, -0.8, 0.56, 0.52, '#FFF0A8'); at(0, -2.1, 1, Math.sin(t * 4) * 0.05, () => HEAD.duck(t, o));
  },
  frog(t, o) {
    const a = o.air || 0; [-1, 1].forEach(d => { at(d * 0.62, -0.5, 1, d * (0.5 - 0.35 * a), () => { ellipse(d * 0.12, 0.05 + a * 0.35, 0.34, 0.46 + a * 0.35, '#48AB4A'); ellipse(d * 0.3, 0.42 + a * 0.9, 0.34, 0.12, '#48AB4A', a * d); }); });
    ellipse(0, -0.68, 0.76, 0.66, '#5CC25A'); ellipse(0, -0.58, 0.52, 0.5, '#B6EBA0'); [-1, 1].forEach(d => { at(d * 0.42, -0.62, 1, -d * a * 1.9, () => { ellipse(d * 0.04, 0.3, 0.15, 0.38, '#5CC25A'); ellipse(d * 0.08, 0.6, 0.24, 0.09, '#5CC25A'); }); }); at(0, -1.45, 1, Math.sin(t * 3) * 0.03, () => HEAD.frog(t, o));
  },
  monkey(t, o) {
    ctx.lineCap = 'round'; ctx.strokeStyle = '#8A5A34'; ctx.lineWidth = 0.17; ctx.beginPath(); ctx.moveTo(0.3, -0.75); ctx.bezierCurveTo(1.3, -0.4, 1.25, -1.5 + Math.sin(t * 3) * 0.1, 0.98, -1.35); ctx.stroke();
    const k = o.hang ? Math.sin(t * 5) * 0.25 : 0; [-1, 1].forEach(d => { ctx.lineWidth = 0.27; ctx.strokeStyle = '#8A5A34'; ctx.beginPath(); ctx.moveTo(d * 0.28, -0.6); ctx.quadraticCurveTo(d * (0.45 + k * d), -0.3, d * 0.36 + k, -0.12); ctx.stroke(); ellipse(d * 0.42 + k, -0.07, 0.25, 0.12, '#F6D2A8'); });
    const arm = (d, up) => { ctx.lineWidth = 0.24; ctx.strokeStyle = '#8A5A34'; ctx.beginPath(); ctx.moveTo(d * 0.4, -1.35); if (up) ctx.quadraticCurveTo(d * (o.hang ? 1.25 : 1.35), o.hang ? -1.9 : -1.3, d * (o.hang ? 0.09 : 1.42), o.hang ? -3.35 : -2.1 + Math.sin(t * 7) * 0.12); else ctx.quadraticCurveTo(d * 0.95, -1.1, d * 0.78, -0.72); ctx.stroke(); circle(d * (up ? (o.hang ? 0.09 : 1.42) : 0.78), up ? (o.hang ? -3.35 : -2.1 + Math.sin(t * 7) * 0.12) : -0.72, 0.16, '#F6D2A8'); };
    ellipse(0, -1.0, 0.54, 0.64, '#8A5A34'); ellipse(0, -0.92, 0.36, 0.46, '#F6D2A8'); arm(-1, false); if (!o.hang) arm(1, true); at(0, -2.05, 1, Math.sin(t * 3) * 0.06, () => HEAD.monkey(t, o)); if (o.hang) arm(1, true);
  },
  bird(t, o) {
    const f = o.flap || 0; ctx.strokeStyle = '#F08C00'; ctx.lineWidth = 0.09; ctx.lineCap = 'round'; [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 0.22, -0.4); ctx.lineTo(d * 0.22, -0.02); ctx.moveTo(d * 0.36, 0); ctx.lineTo(d * 0.1, 0); ctx.stroke(); });
    [-0.22, 0, 0.22].forEach(r => at(0.45, -0.7, 1, 0.9 + r, () => ellipse(0, -0.62, 0.12, 0.42, '#1F7FD6'))); [-1, 1].forEach(d => at(d * 0.68, -1.2, 1, -d * (0.05 + 1.7 * f), () => ellipse(d * 0.1, 0.32, 0.24, 0.48, '#1F7FD6', -d * 0.2))); at(0, -1.1, 1, Math.sin(t * 4) * 0.05, () => HEAD.bird(t, o));
  }
};
/* where the mouth is, for speech bubbles: [dx, dy] in units of s */
const FACE = {}; Object.keys(Q).forEach(k => { const q = Q[k]; FACE[k] = [q.L / 2 + 0.2, -(q.leg + q.H) + q.hy]; }); Object.assign(FACE, { duck: [0, -2.1], frog: [0, -1.45], monkey: [0, -2.05], bird: [0, -1.1] });
function full(kind, x, y, s, t, o = {}) {
  const k = o.scale === undefined ? 1 : o.scale; if (k <= 0.001) return;
  if (!o.noShadow) ellipse(x, y + s * 0.03, s * (Q[kind] ? Q[kind].L * 0.62 : 0.85) * k, s * 0.13 * k, 'rgba(40,40,80,0.16)');
  at(x, y - (o.jump || 0), s * k, o.rot || 0, () => { ctx.scale(o.flip ? -1 : 1, 1); Q[kind] ? quad(kind, t, o) : BODY[kind](t, o); });
}
