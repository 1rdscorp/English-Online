/* An original cartoon family, drawn in code. Needs ../lib.js and ../animals/animals.js (for eyes and mouths).
   person(kind, x, y, s, t, o) — kind: mom, dad, sister, brother, baby, grandma, grandpa, me; y = ground; s = size of a grown-up's head
   o: m (mouth 0–1), eye ('open' | 'happy' | 'sleep'), wave ('l' | 'r' | 'both'), clap, hug, hands ([[x,y],[x,y]] in body units), run (leg phase), amp, jump, flip, scale, rot, apron */
const SKIN = '#EDB88B', SKIN2 = '#DDA274', HAIR = '#4B2E25', GRAY = '#C9CCD6';
/* each family word keeps its own color: clothes, labels and lyrics */
const FC = { mom: '#EF3B4C', dad: '#2E6FD9', sister: '#9B4DDB', brother: '#2FA046', baby: '#F0A000', grandma: '#0E9C92', grandpa: '#C4622B', family: '#EE3F7F', me: '#FF7A1A' };
const PEOPLE = { mom: { k: 1, h: 0.95, dress: true, girl: true }, dad: { k: 1.08, h: 0.95, pants: '#3D4663' }, sister: { k: 0.7, h: 0.88, dress: true, girl: true }, brother: { k: 0.76, h: 0.88, pants: '#4A6FA5', shorts: true }, me: { k: 0.62, h: 0.86, pants: '#3E8EDE' }, grandma: { k: 0.93, h: 0.94, dress: true, girl: true }, grandpa: { k: 0.98, h: 0.94, pants: '#6B5A4B' } };
const tint = (hex, f) => '#' + [1, 3, 5].map(i => clamp(Math.round(parseInt(hex.slice(i, i + 2), 16) * f), 0, 255).toString(16).padStart(2, '0')).join('');
function hairBack(kind, r, t) {
  const w = Math.sin(t * 2.5) * 0.04;
  if (kind === 'mom') { ctx.beginPath(); ctx.moveTo(-r * 1.02, -r * 0.2); ctx.bezierCurveTo(-r * 1.25, -r * 1.5, r * 1.25, -r * 1.5, r * 1.02, -r * 0.2); ctx.quadraticCurveTo(r * (1.2 + w), r * 0.8, r * 0.95, r * 1.3); ctx.quadraticCurveTo(0, r * 1.55, -r * 0.95, r * 1.3); ctx.quadraticCurveTo(-r * (1.2 - w), r * 0.8, -r * 1.02, -r * 0.2); ctx.fillStyle = HAIR; ctx.fill(); }
  if (kind === 'sister') [-1, 1].forEach(d => at(d * r * 1.0, -r * 0.35, 1, d * (0.25 + w * 2), () => { ellipse(d * r * 0.25, r * 0.45, r * 0.3, r * 0.62, HAIR, -d * 0.2); circle(0, 0, r * 0.17, FC.sister); }));
  if (kind === 'grandma') { circle(0, -r * 1.18, r * 0.42, GRAY); circle(-r * 0.12, -r * 1.27, r * 0.12, 'rgba(255,255,255,0.45)'); }
  if (kind === 'me') { ctx.beginPath(); ctx.ellipse(0, -r * 0.12, r * 1.12, r * 0.98, 0, 0, 7); ctx.fillStyle = HAIR; ctx.fill(); }
}
function hairFront(kind, r) {
  const cap = (c, low) => { ctx.beginPath(); ctx.arc(0, 0, r * 1.03, Math.PI * (1 - low), Math.PI * (2 + low)); ctx.quadraticCurveTo(r * 0.75, -r * 0.62, 0, -r * 0.5); ctx.quadraticCurveTo(-r * 0.75, -r * 0.62, Math.cos(Math.PI * (1 - low)) * r * 1.03, Math.sin(Math.PI * (1 - low)) * r * 1.03); ctx.fillStyle = c; ctx.fill(); };
  if (kind === 'mom') { ctx.beginPath(); ctx.arc(0, 0, r * 1.03, Math.PI * 0.99, Math.PI * 2.01); ctx.quadraticCurveTo(r * 0.75, -r * 0.55, r * 0.25, -r * 0.72); ctx.quadraticCurveTo(-r * 0.35, -r * 0.3, -r * 1.03, r * 0.05); ctx.fillStyle = HAIR; ctx.fill(); }
  if (kind === 'dad') { cap(HAIR, -0.03); ellipse(r * 0.15, -r * 0.98, r * 0.55, r * 0.2, HAIR, 0.12); }
  if (kind === 'sister') { cap(HAIR, 0.02); ctx.strokeStyle = tint(HAIR, 1.5); ctx.lineWidth = r * 0.05; ctx.beginPath(); ctx.moveTo(0, -r * 1.02); ctx.lineTo(0, -r * 0.52); ctx.stroke(); }
  if (kind === 'brother') { cap(HAIR, -0.02); [[-0.62, -0.82], [-0.25, -1.06], [0.18, -1.1], [0.58, -0.9], [0.86, -0.52], [-0.88, -0.48]].forEach(([a, b]) => circle(a * r, b * r, r * 0.27, HAIR)); }
  if (kind === 'me') { ctx.beginPath(); ctx.arc(0, 0, r * 1.02, Math.PI * 1.0, Math.PI * 2.0); ctx.lineTo(r * 0.98, -r * 0.3); ctx.quadraticCurveTo(0, -r * 0.55, -r * 0.98, -r * 0.3); ctx.fillStyle = HAIR; ctx.fill(); }
  if (kind === 'grandma') cap(GRAY, 0.0);
  if (kind === 'grandpa') { [-1, 1].forEach(d => { circle(d * r * 0.95, -r * 0.12, r * 0.24, '#F2F3F7'); circle(d * r * 0.98, r * 0.14, r * 0.2, '#F2F3F7'); circle(d * r * 0.86, -r * 0.36, r * 0.19, '#F2F3F7'); }); ellipse(-r * 0.25, -r * 0.72, r * 0.22, r * 0.09, 'rgba(255,255,255,0.4)', -0.4); }
}
function headOf(kind, r, t, o) {
  hairBack(kind, r, t); [-1, 1].forEach(d => { circle(d * r * 0.96, r * 0.1, r * 0.19, SKIN); circle(d * r * 0.96, r * 0.1, r * 0.1, SKIN2); }); ellipse(0, 0, r * 0.98, r, SKIN);
  if (kind === 'dad') { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.98, r, 0, 0, 7); ctx.clip(); ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(-r * 1.1, r * 0.0); ctx.quadraticCurveTo(-r * 0.78, r * 0.38, -r * 0.42, r * 0.3); ctx.quadraticCurveTo(0, r * 0.14, r * 0.42, r * 0.3); ctx.quadraticCurveTo(r * 0.78, r * 0.38, r * 1.1, 0); ctx.lineTo(r * 1.1, r * 1.2); ctx.lineTo(-r * 1.1, r * 1.2); ctx.fill(); ctx.restore(); ellipse(0, r * 0.53, r * 0.36, r * 0.2, SKIN); }
  hairFront(kind, r); const seed = { mom: 1, dad: 2, sister: 3, brother: 4, me: 5, grandma: 6, grandpa: 7 }[kind] || 0; at(0, 0, r, 0, () => {
    eyes(0.35, -0.04, 0.15, o, t, seed); if (PEOPLE[kind] && PEOPLE[kind].girl && o.eye !== 'happy' && o.eye !== 'sleep') [-1, 1].forEach(d => { ctx.strokeStyle = INK; ctx.lineWidth = 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(d * 0.46, -0.13); ctx.lineTo(d * 0.58, -0.21); ctx.stroke(); });
    ctx.strokeStyle = kind === 'grandma' || kind === 'grandpa' ? '#A9ADBA' : HAIR; ctx.lineWidth = kind === 'dad' ? 0.09 : 0.06; ctx.lineCap = 'round'; [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 0.24, -0.3); ctx.quadraticCurveTo(d * 0.36, -0.37, d * 0.5, -0.29); ctx.stroke(); });
    ellipse(0, 0.16, 0.085, 0.06, SKIN2); if (kind === 'grandpa') { mouth(0, 0.52, 0.2, o.m || 0); [-1, 1].forEach(d => ellipse(d * 0.2, 0.36, 0.26, 0.13, '#F2F3F7', d * 0.22)); } else mouth(0, kind === 'dad' ? 0.44 : 0.38, 0.23, o.m || 0); cheeks(0.6, 0.24, 0.13);
    if (kind === 'grandma' || kind === 'grandpa') { ctx.strokeStyle = kind === 'grandma' ? '#D1447B' : '#5B5F70'; ctx.lineWidth = 0.05; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * 0.35, -0.03, 0.25, 0, 7); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill(); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-0.1, -0.05); ctx.quadraticCurveTo(0, -0.1, 0.1, -0.05); ctx.stroke(); }
    if (kind === 'mom') [-1, 1].forEach(d => circle(d * 0.97, 0.33, 0.07, '#FFD21F'));
  });
}
/** just the face, r = radius */
function face2(kind, x, y, r, t, o = {}) { at(x, y, o.scale === undefined ? 1 : o.scale, o.rot || 0, () => kind === 'baby' ? babyHead(r, t, o) : headOf(kind, r, t, o)); }
function babyHead(r, t, o) {
  [-1, 1].forEach(d => circle(d * r * 0.96, r * 0.12, r * 0.18, SKIN)); ellipse(0, 0, r * 1.0, r * 0.95, SKIN); ctx.strokeStyle = HAIR; ctx.lineWidth = r * 0.1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(r * 0.06, -r * 1.0, r * 0.17, Math.PI * 0.6, Math.PI * 2.2); ctx.stroke();
  at(0, 0, r, 0, () => { eyes(0.36, 0.04, 0.17, o, t, 8); ellipse(0, 0.24, 0.07, 0.05, SKIN2); mouth(0, 0.42, 0.2, o.m || 0); cheeks(0.62, 0.32, 0.16); });
}
function baby(t, o) {   // sitting
  const c = FC.baby; [-1, 1].forEach(d => { ellipse(d * 0.62, -0.24, 0.42, 0.26, c, d * 0.25); ellipse(d * 1.0, -0.26, 0.17, 0.22, SKIN); }); ellipse(0, -0.62, 0.62, 0.6, c); ellipse(0, -0.5, 0.36, 0.38, '#FFE3A0');
  const cl = o.clap ? Math.abs(Math.sin(o.clap)) : null, H = cl !== null ? [[-0.1 - cl * 0.42, -0.72], [0.1 + cl * 0.42, -0.72]] : [[-0.78, o.wave ? -1.35 + Math.sin(t * 9) * 0.12 : -0.55], [0.78, -0.55]];
  at(0, -1.62, 1, Math.sin(t * 3) * 0.05, () => babyHead(0.8, t, o)); H.forEach(([x, y], i) => { const d = i ? 1 : -1; ctx.strokeStyle = c; ctx.lineWidth = 0.26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(d * 0.45, -0.9); ctx.quadraticCurveTo(d * 0.75, -0.7, x, y); ctx.stroke(); circle(x, y, 0.15, SKIN); });
}
function person(kind, x, y, s, t, o = {}) {
  const k0 = o.scale === undefined ? 1 : o.scale; if (k0 <= 0.001) return;
  if (!o.noShadow) ellipse(x, y + s * 0.02, s * (kind === 'baby' ? 1.0 : 0.95 * PEOPLE[kind].k) * k0, s * 0.12 * k0, 'rgba(40,40,80,0.16)');
  at(x, y - (o.jump || 0), s * k0, o.rot || 0, () => {
    ctx.scale(o.flip ? -1 : 1, 1); if (kind === 'baby') return baby(t, o); const p = PEOPLE[kind], k = p.k, c = FC[kind], top = -2.75 * k, r = p.h, hy = top - r * 0.72;
    // legs
    [-1, 1].forEach(d => at(d * 0.3 * k, -1.15 * k, 1, Math.sin((o.run || 0) + (d > 0 ? Math.PI : 0)) * (o.amp || 0), () => { const w = 0.4 * k; rrect(-w / 2, -0.1 * k, w, 1.12 * k, w * 0.3); ctx.fillStyle = p.dress || p.shorts ? SKIN : p.pants; ctx.fill(); if (p.shorts) { rrect(-w * 0.62, -0.15 * k, w * 1.24, 0.62 * k, w * 0.25); ctx.fillStyle = p.pants; ctx.fill(); } rrect(-w * 0.55 + (o.amp ? 0.08 : d * 0.05), 0.93 * k, w * 1.25, 0.24 * k, 0.12 * k); ctx.fillStyle = kind === 'grandpa' ? '#4B3A2E' : kind === 'mom' ? tint(c, 0.7) : '#FFFFFF'; ctx.fill(); if (kind !== 'grandpa' && kind !== 'mom') { ctx.strokeStyle = '#C9CCD6'; ctx.lineWidth = 0.03; ctx.stroke(); } }));
    // neck and body
    rrect(-0.2 * k, top - 0.25 * k, 0.4 * k, 0.5 * k, 0.1); ctx.fillStyle = SKIN2; ctx.fill(); ctx.beginPath(); const hip = p.dress ? 1.02 : 0.64, low = p.dress ? -0.72 : -1.0; ctx.moveTo(-0.42 * k, top); ctx.quadraticCurveTo(-0.72 * k, top + 0.05 * k, -0.68 * k, top + 0.5 * k); ctx.quadraticCurveTo(-0.62 * k, top + 1.1 * k, -hip * k, low * k); ctx.quadraticCurveTo(0, (low + 0.14) * k, hip * k, low * k); ctx.quadraticCurveTo(0.62 * k, top + 1.1 * k, 0.68 * k, top + 0.5 * k); ctx.quadraticCurveTo(0.72 * k, top + 0.05 * k, 0.42 * k, top); ctx.quadraticCurveTo(0, top + 0.22 * k, -0.42 * k, top); ctx.fillStyle = c; ctx.fill();
    if (kind === 'mom') [[-0.4, 1.3], [0.05, 1.5], [0.42, 1.2], [-0.2, 0.85], [0.3, 0.72], [0.62, 1.75], [-0.66, 1.75]].forEach(([a, b]) => circle(a * k, top + b * k, 0.07 * k, 'rgba(255,255,255,0.8)'));
    if (kind === 'sister') { circle(0, top + 0.55 * k, 0.17 * k, '#FFD21F'); star(0, top + 0.55 * k, 0.28 * k, '#FFD21F', t); } if (kind === 'brother') { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(-0.67 * k, top + 0.62 * k, 1.34 * k, 0.24 * k); } if (kind === 'me') star(0, top + 0.72 * k, 0.36 * k, '#FFF3B0');
    if (kind === 'dad') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-0.28 * k, top + 0.02 * k); ctx.lineTo(0, top + 0.42 * k); ctx.lineTo(0.28 * k, top + 0.02 * k); ctx.fill(); [0.65, 0.95, 1.25].forEach(b => circle(0, top + b * k, 0.045 * k, '#fff')); }
    if (kind === 'grandma') { [-0.3, -0.15, 0, 0.15, 0.3].forEach(a => circle(a * k, top + (0.27 - a * a * 1.4) * k, 0.07 * k, '#fff')); ctx.strokeStyle = tint(c, 0.8); ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(0, top + 0.35 * k); ctx.lineTo(0, low * k); ctx.stroke(); }
    if (kind === 'grandpa') { ctx.fillStyle = '#5B3A22'; [-0.4, 0.26].forEach(a => ctx.fillRect(a * k, top + 0.05 * k, 0.14 * k, 1.7 * k)); ctx.fillStyle = '#EF3B4C'; ctx.beginPath(); ctx.moveTo(0, top + 0.2 * k); ctx.lineTo(-0.28 * k, top + 0.05 * k); ctx.lineTo(-0.28 * k, top + 0.35 * k); ctx.moveTo(0, top + 0.2 * k); ctx.lineTo(0.28 * k, top + 0.05 * k); ctx.lineTo(0.28 * k, top + 0.35 * k); ctx.fill(); }
    if (o.apron) { rrect(-0.46 * k, top + 0.55 * k, 0.92 * k, 1.35 * k, 0.16 * k); ctx.fillStyle = '#FFF6E6'; ctx.fill(); ctx.strokeStyle = '#FFF6E6'; ctx.lineWidth = 0.07; ctx.beginPath(); ctx.moveTo(-0.4 * k, top + 0.6 * k); ctx.lineTo(-0.3 * k, top + 0.05 * k); ctx.moveTo(0.4 * k, top + 0.6 * k); ctx.lineTo(0.3 * k, top + 0.05 * k); ctx.stroke(); heart(0, top + 1.0 * k, 0.17 * k, '#EF3B4C'); }
    at(0, hy, 1, Math.sin(t * 2.4 + k * 5) * 0.035 + (o.nod || 0), () => headOf(kind, r, t, o));
    // arms go in front, so hands can clap, hug and hold things
    const sw = Math.sin(t * 9) * 0.22, down = d => [d * 0.92, 1.5], up = d => [d * ((r + 0.3) / k + sw * 0.4), -0.45 + Math.abs(sw) * 0.3], cl = o.clap ? Math.abs(Math.sin(o.clap)) : 0; let L = down(-1), R = down(1);
    if (o.wave === 'l' || o.wave === 'both') L = up(-1); if (o.wave === 'r' || o.wave === 'both') R = up(1); if (o.clap) { L = [-0.08 - cl * 0.5, 0.75]; R = [0.08 + cl * 0.5, 0.75]; } if (o.hug) { L = [-0.35, 1.05]; R = [0.35, 0.85]; } if (o.hands) { L = o.hands[0] || L; R = o.hands[1] || R; }
    [[-1, L], [1, R]].forEach(([d, [ax, ay]]) => { const sx = d * 0.55 * k, sy = top + 0.3 * k, ex = ax * k, ey = top + ay * k, mx = (sx + ex) / 2 + d * 0.28 * k, my = (sy + ey) / 2 + 0.14 * k; ctx.lineCap = 'round'; ctx.strokeStyle = p.shorts || kind === 'me' || kind === 'sister' ? SKIN : tint(c, 0.9); ctx.lineWidth = 0.3 * k; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke(); if (p.shorts || kind === 'me' || kind === 'sister') { ctx.strokeStyle = tint(c, 0.9); ctx.lineWidth = 0.36 * k; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (mx - sx) * 0.55, sy + (my - sy) * 0.55); ctx.stroke(); } circle(ex, ey, 0.2 * k, SKIN); });
  });
}
/* where the head is above the ground, in units of s (for speech bubbles and frames) */
const headY = kind => kind === 'baby' ? -1.62 : -2.75 * PEOPLE[kind].k - PEOPLE[kind].h * 0.72;
