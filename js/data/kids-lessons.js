/*
 * KIDS LESSONS — American English.
 *
 * HOW TO ADD A LESSON: copy one object below and change it.
 *   id         unique, used in the URL (#/kids/lesson/<id>) and video file name
 *   character  rory | jelly | max | zara
 *   video      null for now → later 'videos/kids/<id>.mp4' or a YouTube link
 *   sections   vocab | tip | dialogue | song | story | gallery (big pictures with a sentence)
 *              a vocab section with extra: true gives extra words that the auto questions skip
 *   autoMode   'text' → auto questions show words instead of pictures (good for sight words)
 *   exercises  the interactive exercise at the end (see js/exercises.js for types)
 *   practice   { choice: 4, order: 4 } → each practice picks that many of those types at random (default: all)
 *   autoExercises  how many "listen & tap" / "picture → word" questions to
 *                  generate automatically from the vocab (default 4)
 *
 * Every vocab item can have `pic` (emoji), `svg` (inline drawing) or
 * `img` (path to your own picture, e.g. 'images/kids/apple.png').
 */
window.EO = window.EO || {};

const S = (inner) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
EO.shapeSVG = {
  circle:    S('<circle cx="50" cy="50" r="40" fill="#0984E3"/>'),
  square:    S('<rect x="12" y="12" width="76" height="76" rx="4" fill="#FF6B6B"/>'),
  triangle:  S('<polygon points="50,8 94,90 6,90" fill="#2ECC71"/>'),
  rectangle: S('<rect x="4" y="25" width="92" height="50" rx="4" fill="#FDCB6E"/>'),
  oval:      S('<ellipse cx="50" cy="50" rx="44" ry="28" fill="#A29BFE"/>'),
  star:      S('<polygon points="50,5 61,38 96,38 68,59 78,93 50,72 22,93 32,59 4,38 39,38" fill="#FDCB6E" stroke="#E1A800" stroke-width="2"/>'),
  heart:     S('<path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 30 C52 18 64 10 78 20 C96 34 90 60 50 88 Z" fill="#FD79A8"/>'),
  diamond:   S('<polygon points="50,4 92,50 50,96 8,50" fill="#00CEC9"/>')
};

EO.ERASER_SVG = S('<g transform="rotate(-20 50 50)"><rect x="14" y="34" width="72" height="32" rx="6" fill="#FD79A8"/><rect x="58" y="34" width="28" height="32" rx="6" fill="#74B9FF"/><rect x="58" y="34" width="6" height="32" fill="#0984E3"/></g>');

/* Stage 3 pictures: number badges, calendar pages, and "where is the ball?" scenes. */
EO.numSVG = (n, color) => S(`<circle cx="50" cy="50" r="44" fill="${color || '#74B9FF'}"/><circle cx="50" cy="50" r="36" fill="#fff" opacity=".25"/><text x="50" y="${String(n).length > 2 ? 62 : 66}" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, sans-serif" font-weight="700" font-size="${String(n).length > 2 ? 34 : 46}" fill="#fff">${n}</text>`);
EO.calSVG = (label, color) => S(`<rect x="12" y="16" width="76" height="72" rx="10" fill="#fff" stroke="#DFE6EE" stroke-width="3"/><rect x="12" y="16" width="76" height="24" rx="10" fill="${color}"/><rect x="12" y="30" width="76" height="10" fill="${color}"/><rect x="30" y="8" width="6" height="16" rx="3" fill="#636E72"/><rect x="64" y="8" width="6" height="16" rx="3" fill="#636E72"/><text x="50" y="74" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, sans-serif" font-weight="700" font-size="26" fill="${color}">${label}</text>`);
const BALL = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FF6B6B"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .3}" fill="#fff" opacity=".6"/>`;
const BOX = (x, y, w, h) => `<polygon points="${x},${y} ${x + 10},${y - 9} ${x + w + 10},${y - 9} ${x + w},${y}" fill="#E0A458"/><polygon points="${x + w},${y} ${x + w + 10},${y - 9} ${x + w + 10},${y + h - 9} ${x + w},${y + h}" fill="#B9783A"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#D18F4B"/>`;
const TABLE = `<rect x="8" y="34" width="84" height="9" rx="3" fill="#8D6E63"/><rect x="14" y="43" width="7" height="48" fill="#6D4C41"/><rect x="79" y="43" width="7" height="48" fill="#6D4C41"/>`;
EO.whereSVG = {
  in:         S(`<polygon points="22,50 32,40 82,40 72,50" fill="#8C5A2B"/>${BALL(52, 46, 13)}<rect x="22" y="50" width="50" height="40" fill="#D18F4B"/><polygon points="72,50 82,40 82,80 72,90" fill="#B9783A"/><polygon points="22,50 10,36 32,40" fill="#E0A458"/><polygon points="72,50 92,44 82,40" fill="#E0A458"/>`),
  on:         S(`${BOX(20, 52, 52, 38)}${BALL(48, 30, 13)}`),
  under:      S(`${TABLE}${BALL(50, 78, 13)}`),
  'next to':  S(`${BOX(10, 50, 44, 40)}${BALL(78, 76, 14)}`),
  behind:     S(`${BALL(70, 50, 16)}${BOX(16, 42, 52, 48)}`),
  'in front of': S(`${BOX(22, 30, 52, 46)}${BALL(46, 76, 16)}`)
};
/* A calendar page for each month (1–12): its number on top and what we think of in that month. */
EO.monthSVG = (() => {
  const leaf = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-7 0Q-1-7 8 0-1 7-7 0z" fill="${c}"/>`;
  const drop = (x, y) => `<path d="M${x} ${y - 5}q4.5 6 0 8-4.5-2 0-8z" fill="#3FA2F5"/>`;
  const tulip = (x, y, c, h) => `<path d="M${x} ${y}v${h}" stroke="#3FA855" stroke-width="3"/><path d="M${x} ${y + h - 3}q-10-1-11-11 9 1 11 11zm0 0q10-1 11-11-9 1-11 11z" fill="#4FB865"/><path d="M${x - 9} ${y - 12}l5 4.5 4-7.5 4 7.5 5-4.5v9q0 8-9 8t-9-8z" fill="${c}"/>`;
  const boom = (x, y, r, c) => [...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M${(x + Math.cos(a) * r * .35).toFixed(1)} ${(y + Math.sin(a) * r * .35).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`;
  const eyes = (x, y, d) => `<circle cx="${x - d}" cy="${y}" r="1.8" fill="#3A2A55"/><circle cx="${x + d}" cy="${y}" r="1.8" fill="#3A2A55"/>`;
  const ART = [
    ['#3D8FE0', `<path d="M12 88q38-9 76 0v4H12z" fill="#D6EBFA"/><circle cx="50" cy="77" r="14" fill="#fff" stroke="#BFD9EC" stroke-width="2"/><circle cx="50" cy="56" r="10.5" fill="#fff" stroke="#BFD9EC" stroke-width="2"/><path d="M40 63q10 5 20 0v5q-10 4-20 0z" fill="#E5413A"/><path d="M57 66l4 11h-6l-2-9z" fill="#C9302A"/><rect x="42.5" y="37" width="15" height="10" rx="2" fill="#3A3550"/><rect x="38" y="45.5" width="24" height="3.5" rx="1.7" fill="#3A3550"/>${eyes(50, 54, 3.8)}<path d="M50 57l9 2.5-9 1.5z" fill="#F0861A"/><path d="M37 74l-13-8M63 74l13-8" stroke="#8A5A33" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="75" r="1.5" fill="#3A2A55"/><circle cx="50" cy="81" r="1.5" fill="#3A2A55"/><circle cx="22" cy="48" r="2.2" fill="#9CCBEA"/><circle cx="78" cy="44" r="2.2" fill="#9CCBEA"/><circle cx="72" cy="56" r="1.7" fill="#9CCBEA"/>`],
    ['#E0407F', `<rect x="20" y="52" width="60" height="38" rx="5" fill="#FFD3E0"/><path d="M20 57l30 20 30-20v-1q0-4-5-4H25q-5 0-5 4z" fill="#FFB4CB"/><path d="M50 79C27 64 31 41 43 41q5 0 7 5 2-5 7-5c12 0 16 23-7 38z" fill="#E5304F"/><path d="M38 50q1-4 5-4" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M76 45c-6-4-5-9-2-9q1.5 0 2 1.5 .5-1.5 2-1.5c3 0 4 5-2 9z" fill="#FF7FAE"/>`],
    ['#2E9E57', `<path d="M58 36l17 17-25 25-9-33z" fill="#FF8F1F"/><path d="M58 36l-17 9 9 33z" fill="#FFC21A"/><path d="M58 36L50 78M41 45l34 8" stroke="#fff" stroke-width="1.8"/><path d="M50 78q-9 1-11 6t-13 5" stroke="#7A5CC4" stroke-width="2.2" fill="none"/><path d="M42 78l-3 7 6-1zM31 84l-2 6 6-1z" fill="#E0407F"/><g fill="none" stroke="#8CC6E8" stroke-width="2.8" stroke-linecap="round"><path d="M14 46h14q5 0 5-4t-4-4"/><path d="M12 56h18"/><path d="M16 66h16q4 0 4 3.5t-4 3.5"/></g>`],
    ['#3F7FD9', `<path d="M22 66q0-24 28-26 28 2 28 26-5-5-9.3 0-4.7-5-9.3 0-4.7-5-9.4 0-4.7-5-9.3 0-4.7-5-9.4 0-4.3-5-9.3 0z" fill="#8A5BD1"/><path d="M40.7 66q0-22 9.3-26 9.3 4 9.3 26-4.7-5-9.3 0-4.7-5-9.3 0z" fill="#B690EE"/><path d="M50 64v20q0 5-5 5t-5-4" stroke="#6B4A2F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 40v-3" stroke="#6B4A2F" stroke-width="3" stroke-linecap="round"/>${drop(18, 46)}${drop(82, 48)}${drop(27, 80)}${drop(73, 82)}${drop(62, 78)}${drop(17, 70)}${drop(85, 70)}`],
    ['#D9559C', `${tulip(28, 62, '#FF7FB0', 26)}${tulip(50, 54, '#F5304F', 34)}${tulip(72, 62, '#FFB81F', 26)}<path d="M12 88q38-5 76 0v4H12z" fill="#8FDB86"/><g transform="translate(76 42)"><ellipse cx="-3" cy="-4" rx="4" ry="5.5" fill="#CFE9FA" transform="rotate(-25)"/><ellipse cx="3" cy="-4" rx="4" ry="5.5" fill="#CFE9FA" transform="rotate(20)"/><ellipse rx="7" ry="4.8" fill="#FFC93C"/><path d="M-1.5-4.7v9.4M2-4.5v9" stroke="#3A2A55" stroke-width="2"/></g>`],
    ['#F08A00', `${[...Array(12)].map((_, i) => `<path transform="rotate(${i * 30} 50 64)" d="M46.5 45L50 36l3.5 9z" fill="#FFB21F" stroke="#FFB21F" stroke-width="1.5" stroke-linejoin="round"/>`).join('')}<circle cx="50" cy="64" r="17" fill="#FFD12E"/><path d="M34 59h32v3q-1 8-7.5 8T51 62h-2q-1 8-7.5 8T34 62z" fill="#3A3550"/><path d="M38 61.5l4-1M54 61.5l4-1" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/><path d="M44 73.5q6 4.5 12 0" stroke="#B5541E" stroke-width="2.2" stroke-linecap="round" fill="none"/>`],
    ['#D6332F', `<rect x="15" y="38" width="70" height="52" rx="7" fill="#2B2F6B"/>${boom(37, 56, 14, '#FF6B6B')}${boom(65, 53, 11, '#FFFFFF')}${boom(60, 75, 11, '#6DB8FF')}<circle cx="24" cy="80" r="1.5" fill="#FFE9A8"/><circle cx="78" cy="68" r="1.5" fill="#FFE9A8"/><circle cx="40" cy="80" r="1.5" fill="#FFE9A8"/>`],
    ['#0F9AA8', `<path d="M12 84q38-8 76 0v8H12z" fill="#F7D88F"/><circle cx="36" cy="69" r="17" fill="#fff"/><path d="M36 52q-8 7-8 17t8 17q-17 0-17-17t17-17z" fill="#F5304F"/><path d="M36 52q14 5 17 17H36z" fill="#2E86FF"/><path d="M53 69q-2 14-17 17V69z" fill="#FFC21A"/><circle cx="36" cy="69" r="3.5" fill="#fff"/><path d="M60 62h22l-3.5 22h-15z" fill="#E0528F"/><ellipse cx="71" cy="62" rx="11" ry="3.2" fill="#F7D88F"/><path d="M61 61q10-20 20 0" stroke="#B93A72" stroke-width="2.2" fill="none"/>`],
    ['#E3A300', `<rect x="14" y="48" width="70" height="31" rx="7" fill="#FFC21A"/><path d="M80 60h7q4 0 4 5v9q0 5-5 5h-6z" fill="#F5A800"/><rect x="19" y="53" width="12" height="10" rx="2" fill="#CDEBFF"/><rect x="34" y="53" width="12" height="10" rx="2" fill="#CDEBFF"/><rect x="49" y="53" width="12" height="10" rx="2" fill="#CDEBFF"/><path d="M65 53h12q3 0 3 3v14H65z" fill="#CDEBFF"/><path d="M14 68h51M14 72h51" stroke="#3A3550" stroke-width="1.8"/><circle cx="30" cy="80" r="7.5" fill="#3A3550"/><circle cx="30" cy="80" r="3" fill="#C9CEDB"/><circle cx="72" cy="80" r="7.5" fill="#3A3550"/><circle cx="72" cy="80" r="3" fill="#C9CEDB"/><rect x="42" y="44" width="14" height="5" rx="2" fill="#E5413A"/>`],
    ['#E8701A', `<ellipse cx="33" cy="70" rx="15" ry="18" fill="#E8701A"/><ellipse cx="67" cy="70" rx="15" ry="18" fill="#E8701A"/><ellipse cx="42" cy="70" rx="14" ry="19.5" fill="#F58A2C"/><ellipse cx="58" cy="70" rx="14" ry="19.5" fill="#F58A2C"/><ellipse cx="50" cy="70" rx="11" ry="20" fill="#FF9E43"/><path d="M48 52q-1-9 6-13l4 3q-5 3-4 10z" fill="#4C8A3A"/><path d="M37 65l5-7 5 7zM53 65l5-7 5 7z" fill="#4A2512"/><path d="M34 73q16 5 32 0-3 12-16 12T34 73z" fill="#4A2512"/><path d="M42 75h5v4h-5zM54 74.5h5v4h-5z" fill="#FF9E43"/>`],
    ['#A8562A', `${[-72, -48, -24, 0, 24, 48, 72].map((a, i) => `<ellipse cx="50" cy="48" rx="7.5" ry="13" transform="rotate(${a} 50 74)" fill="${['#E5413A', '#F58A00', '#FFC21A', '#4FA84A', '#FFC21A', '#F58A00', '#E5413A'][i]}"/>`).join('')}<ellipse cx="50" cy="77" rx="15" ry="13.5" fill="#A8622F"/><circle cx="50" cy="62" r="9.5" fill="#BD7A42"/>${eyes(50, 60, 3.6)}<path d="M46.5 63.5h7L50 69z" fill="#FFB21F"/><path d="M53 66q3 3 .5 6-3-1-2-5z" fill="#E5304F"/><path d="M45 90v2.5M55 90v2.5" stroke="#F58A00" stroke-width="3" stroke-linecap="round"/>`],
    ['#1F8A5B', `<rect x="46" y="82" width="8" height="9" fill="#8A5A33"/><path d="M50 60l22 23H28z" fill="#2B9A5C"/><path d="M50 50l18 20H32z" fill="#35AE6A"/><path d="M50 40l13 17H37z" fill="#42C07A"/><path d="M50 34l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#FFC93C"/><g><circle cx="44" cy="54" r="2.4" fill="#F5304F"/><circle cx="56" cy="64" r="2.4" fill="#FFC21A"/><circle cx="42" cy="68" r="2.4" fill="#6DB8FF"/><circle cx="37" cy="79" r="2.4" fill="#FFC21A"/><circle cx="51" cy="78" r="2.4" fill="#F5304F"/><circle cx="63" cy="79" r="2.4" fill="#6DB8FF"/></g><rect x="70" y="76" width="16" height="14" rx="2" fill="#E0407F"/><path d="M78 76v14M70 82h16" stroke="#FFE27A" stroke-width="2.5"/><path d="M78 76q-7-7-7-1zm0 0q7-7 7-1z" fill="#FFE27A"/>`]
  ];
  return n => { const [c, art] = ART[n - 1]; return S(`<rect x="6" y="8" width="88" height="88" rx="12" fill="#fff" stroke="#DFE6EE" stroke-width="2.5"/><path d="M6 33V20Q6 8 18 8h64q12 0 12 12v13z" fill="${c}"/><rect x="26" y="3" width="5" height="12" rx="2.5" fill="#8A93A6"/><rect x="69" y="3" width="5" height="12" rx="2.5" fill="#8A93A6"/><text x="50" y="28" text-anchor="middle" font-family="Fredoka, Arial, sans-serif" font-weight="700" font-size="20" fill="#fff">${n}</text>${art}`); };
})();
/* Kitchen Words pictures: the tools from the "Kitchen Words" video, with their little faces, and the foods in the song. */
EO.kitchenSVG = (() => {
  const face = (x, y, s, mouth) => `<g class="k-face" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-7" cy="0" rx="4.6" ry="5.4" fill="#fff"/><ellipse cx="7" cy="0" rx="4.6" ry="5.4" fill="#fff"/><circle cx="-6.4" cy=".6" r="3.3" fill="#17333A"/><circle cx="6.4" cy=".6" r="3.3" fill="#17333A"/><circle cx="-5.2" cy="-.8" r="1.1" fill="#fff"/><circle cx="7.6" cy="-.8" r="1.1" fill="#fff"/><ellipse cx="-12.5" cy="6" rx="3" ry="2" fill="#FF8FA3" opacity=".8"/><ellipse cx="12.5" cy="6" rx="3" ry="2" fill="#FF8FA3" opacity=".8"/><path d="${mouth || 'M-3.4 6.5q3.4 4 6.8 0'}" fill="none" stroke="#17333A" stroke-width="1.7" stroke-linecap="round"/></g>`;
  const tilt = (g, a, k = 1, x = 0, y = 0) => S(`<g transform="translate(${50 + x} ${50 + y}) rotate(${a}) scale(${k}) translate(-50 -50)">${g}</g>`);
  const handle = (c, d, y, h) => `<rect x="45" y="${y}" width="10" height="${h}" rx="5" fill="${c}"/><rect x="50.5" y="${y}" width="4.5" height="${h}" rx="2.2" fill="${d}" opacity=".55"/><circle cx="50" cy="${y + h - 5}" r="1.8" fill="#fff" opacity=".85"/>`;
  const bowl = (c, d) => `<path d="M10 46h80q0 34-27 38H37Q10 80 10 46z" fill="${c}"/><path d="M12.5 58h75q-2 7-5 11h-65q-3-4-5-11z" fill="#fff" opacity=".9"/><rect x="36" y="82" width="28" height="7" rx="3" fill="${d}"/>`;
  return {
    spoon: tilt(`<rect x="47.5" y="42" width="5" height="18" fill="#9FB0BA"/>${handle('#E5413A', '#B92C27', 56, 42)}<ellipse cx="50" cy="25" rx="18" ry="24" fill="#C9D5DC"/><ellipse cx="48" cy="24" rx="14" ry="19.5" fill="#E6EEF2"/>${face(49, 23, .82)}`, 40, 1.14, -5, 6),
    fork: tilt(`<rect x="47.5" y="42" width="5" height="18" fill="#9FB0BA"/>${handle('#27A556', '#1B7D40', 56, 42)}<path d="M32 4q3.5-3 7 0v16h3V4q3.2-3 6.5 0v16h3V4q3.2-3 6.5 0v16h3V4q3.5-3 7 0v28q0 14-18 14T32 32z" fill="#C9D5DC"/><path d="M32 22h36v10q0 14-18 14T32 32z" fill="#DCE6EB"/>${face(50, 29, .78)}`, 40, 1.1, -5, 6),
    knife: tilt(`${handle('#2E7BD6', '#1F5CA6', 58, 40)}<path d="M41 58V20Q41 4 56 1q5 14 5 30v27z" fill="#DCE6EB"/><path d="M54 58V3l2-2q5 14 5 30v27z" fill="#C2CFD7"/><rect x="38" y="55" width="26" height="6" rx="3" fill="#8FA1AC"/>${face(51, 34, .66)}`, 40, 1.14, -3, 4),
    plate: S(`<circle cx="50" cy="50" r="46" fill="#8A5BD1"/><circle cx="50" cy="50" r="43" fill="#FFF9EC"/>${[...Array(16)].map((_, i) => `<circle cx="${(50 + 37 * Math.cos(i * Math.PI / 8)).toFixed(1)}" cy="${(50 + 37 * Math.sin(i * Math.PI / 8)).toFixed(1)}" r="2.2" fill="#B79BE6"/>`).join('')}<circle cx="50" cy="50" r="29.5" fill="#EFE3CF"/><circle cx="50" cy="50" r="28" fill="#fff"/>${face(50, 48, 1.15)}`),
    cup: S(`<path d="M70 34h10q14 0 14 17T78 70h-9" fill="none" stroke="#E39A00" stroke-width="8"/><path d="M12 16h62l-5 70q-.5 7-8 7H25q-7.5 0-8-7z" fill="#FFB91F"/><path d="M58 16h16l-5 70q-.5 7-8 7h-8z" fill="#F0A300"/><path d="M13 34h60l-.8 11H13.8z" fill="#fff"/><ellipse cx="43" cy="16" rx="31" ry="8" fill="#FFD56B"/><ellipse cx="43" cy="16.5" rx="26" ry="5.6" fill="#6DBFE8"/>${face(43, 63, 1.2)}`),
    pan: tilt(`<rect x="44" y="68" width="12" height="31" rx="6" fill="#E5413A"/><circle cx="50" cy="93" r="2" fill="#fff" opacity=".85"/><circle cx="50" cy="39" r="37" fill="#33424C"/><circle cx="50" cy="39" r="31" fill="#4B5D69"/><path d="M27 27q7-13 20-15" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".45"/>${face(50, 40, 1.15, 'M-3.4 6.5q3.4 4 6.8 0')}`, 40, 1.02, -3, 4),
    whisk: tilt(`<g fill="none" stroke="#9FB0BA" stroke-width="3.2"><path d="M46 60Q22 40 28 18 34 1 50 1T72 18Q78 40 54 60"/><path d="M48 60Q34 38 38 18 42 3 50 1q8 2 12 17 4 20-10 42"/><path d="M50 60V2"/></g><rect x="43" y="56" width="14" height="42" rx="7" fill="#E0528F"/><rect x="51" y="56" width="6" height="42" rx="3" fill="#B93A72" opacity=".5"/>${face(50, 69, .5)}`, 40, 1.06, -6, 8),
    tongs: tilt(`<path d="M50 90 30 30" stroke="#C2CFD7" stroke-width="7" stroke-linecap="round"/><path d="M50 90 70 30" stroke="#9FB0BA" stroke-width="7" stroke-linecap="round"/><path d="M34 35 22 14q-2-12 7-10 8 3 11 28z" fill="#1F8F92"/><path d="M66 35 78 14q2-12-7-10-8 3-11 28z" fill="#17777A"/><circle cx="50" cy="86" r="11" fill="#1F8F92"/>${face(50, 85, .58)}`, 0, 1.06, 0, -2),
    soup: S(`${bowl('#4C97C9', '#2F6F9C')}<ellipse cx="50" cy="46" rx="40" ry="11" fill="#FFF3DC"/><ellipse cx="50" cy="46.5" rx="35" ry="8" fill="#EB6A3B"/><circle cx="38" cy="45" r="3" fill="#FFC21A"/><circle cx="55" cy="49" r="3" fill="#5DB85A"/><circle cx="66" cy="45" r="2.6" fill="#FFC21A"/><g fill="none" stroke="#B9C7D2" stroke-width="3.5" stroke-linecap="round"><path d="M38 30q-5-6 0-12t0-11"/><path d="M56 30q-5-6 0-12t0-11"/></g>`),
    bowl: S(`${bowl('#2A9D8F', '#1C6F66')}<ellipse cx="50" cy="46" rx="40" ry="12" fill="#DDF3EE"/><ellipse cx="50" cy="48" rx="34" ry="8" fill="#A9DBD2"/>`),
    peas: S(`<path d="M6 62Q30 96 70 78 92 66 95 34 78 44 54 46 20 48 6 62z" fill="#4FA84A"/><path d="M12 62q22-10 44-11 22-2 34-10-6 22-24 31-32 14-54-10z" fill="#2F7E33"/><circle cx="29" cy="63" r="9" fill="#8FD46A"/><circle cx="47" cy="63" r="10.5" fill="#8FD46A"/><circle cx="66" cy="58" r="9.5" fill="#8FD46A"/><circle cx="80" cy="49" r="6.5" fill="#8FD46A"/><g fill="#fff" opacity=".55"><circle cx="26" cy="60" r="2.4"/><circle cx="44" cy="59" r="2.8"/><circle cx="63" cy="54" r="2.6"/></g>`),
    water: S(`<path d="M22 8h56l-7 78q-.8 8-8 8H37q-7.2 0-8-8z" fill="#E3F3FC" stroke="#A9CFE4" stroke-width="2.5"/><path d="M25.5 32h49l-4.5 52q-.7 6-6 6H36q-5.300 0-6-6z" fill="#5DB4E8"/><ellipse cx="50" cy="32" rx="24.5" ry="5" fill="#A5DAF6"/><path d="M34 44l3 34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`),
    toast: S(`<path d="M14 34q-6-24 18-24h36q24 0 18 24-2 5-6 7v43q0 8-8 8H28q-8 0-8-8V41q-4-2-6-7z" fill="#C9803A"/><path d="M21 33q-4-16 13-16h32q17 0 13 16-1 4-6 6v41q0 5-5 5H32q-5 0-5-5V39q-5-2-6-6z" fill="#F4C987"/><path d="M39 44h22q4 0 4 4v14q0 4-4 4H39q-4 0-4-4V48q0-4 4-4z" fill="#FFE27A"/>`),
    meal: S(`<ellipse cx="50" cy="58" rx="47" ry="28" fill="#C9D5DC"/><ellipse cx="50" cy="55" rx="47" ry="28" fill="#fff"/><ellipse cx="50" cy="55" rx="36" ry="20" fill="#EEF3F6"/><path d="M26 52q-6-20 12-25 18-3 19 11 0 14-14 17-11 3-17-3z" fill="#D9843B"/><path d="M57 36l12-10" stroke="#FFF3DC" stroke-width="6" stroke-linecap="round"/><circle cx="71" cy="23" r="4.5" fill="#FFF3DC"/><circle cx="68" cy="29" r="4.5" fill="#FFF3DC"/><g fill="#6CC04A"><circle cx="58" cy="60" r="5"/><circle cx="67" cy="57" r="5"/><circle cx="66" cy="66" r="5"/><circle cx="75" cy="62" r="5"/></g><g fill="#F0861A"><rect x="27" y="61" width="20" height="5" rx="2.5"/><rect x="31" y="68" width="20" height="5" rx="2.5"/></g>`)
  };
})();
EO.svgPic = svg => `<span class="pic svgpic">${svg}</span>`;

EO.kidsLessons = [
  /* ------------------------------------------------------------------ */
  {
    id: 'colors', title: 'Colors', icon: '🎨', character: 'jelly', level: 'Starter',
    video: null,
    intro: "Hi! I’m Jelly Jo! Let’s learn colors. Tap a card to hear the word!",
    sections: [
      {
        type: 'vocab', title: 'New Words',
        items: [
          { word: 'red',    pic: '🔴', sentence: 'The apple is red. 🍎' },
          { word: 'orange', pic: '🟠', sentence: 'The orange is orange. 🍊' },
          { word: 'yellow', pic: '🟡', sentence: 'The banana is yellow. 🍌' },
          { word: 'green',  pic: '🟢', sentence: 'The frog is green. 🐸' },
          { word: 'blue',   pic: '🔵', sentence: 'The sky is blue. 🌤️' },
          { word: 'purple', pic: '🟣', sentence: 'The grapes are purple. 🍇' },
          { word: 'brown',  pic: '🟤', sentence: 'The bear is brown. 🐻' },
          { word: 'black',  pic: '⚫', sentence: 'The cat is black. 🐈‍⬛' },
          { word: 'white',  pic: '⚪', sentence: 'The snow is white. ⛄' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'In American English we spell it <b>c-o-l-o-r</b>: <b>color</b>. ' +
              'Ask a friend: <i>“What’s your favorite color?”</i> Answer: <i>“My favorite color is blue!”</i>'
      },
      {
        type: 'song', title: 'Sing Along',
        lines: ['Red and yellow, green and blue,', 'I can see the colors, how about you?', 'Purple, orange, black and white,', 'Colors, colors, shining bright!']
      }
    ],
    exercises: [
      { type: 'fill', pic: '🍌', sentence: 'The banana is ___.', options: ['yellow', 'blue', 'black'], answer: 'yellow' },
      { type: 'fill', pic: '🐸', sentence: 'The frog is ___.', options: ['purple', 'green', 'white'], answer: 'green' },
      { type: 'match', title: 'Match the picture to the color', pairs: [['🍓', 'red'], ['🍊', 'orange'], ['🍇', 'purple'], ['⛄', 'white']] },
      { type: 'order', title: 'Build the sentence', words: ['My', 'favorite', 'color', 'is', 'blue'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'numbers', title: 'Numbers 1–10', icon: '🔢', character: 'max', level: 'Starter',
    video: null,
    intro: "Hey, I’m Max! Let’s count from one to ten. Ready? Go!",
    sections: [
      {
        type: 'vocab', title: 'Count with Max',
        items: [
          { word: 'one',   pic: '1️⃣', sentence: 'One sun. ☀️' },
          { word: 'two',   pic: '2️⃣', sentence: 'Two eyes. 👀' },
          { word: 'three', pic: '3️⃣', sentence: 'Three apples. 🍎🍎🍎' },
          { word: 'four',  pic: '4️⃣', sentence: 'Four ducks. 🦆🦆🦆🦆' },
          { word: 'five',  pic: '5️⃣', sentence: 'Five fingers. 🖐️' },
          { word: 'six',   pic: '6️⃣', sentence: 'Six stars. ⭐⭐⭐⭐⭐⭐' },
          { word: 'seven', pic: '7️⃣', sentence: 'Seven days in a week. 📅' },
          { word: 'eight', pic: '8️⃣', sentence: 'Eight arms on an octopus. 🐙' },
          { word: 'nine',  pic: '9️⃣', sentence: 'Nine balloons. 🎈' },
          { word: 'ten',   pic: '🔟', sentence: 'Ten toes. 🦶🦶' }
        ]
      },
      {
        type: 'tip', title: 'Ask and Answer',
        html: '<b>How many?</b> — <i>“How many apples?”</i> — <i>“Three apples!”</i><br>' +
              'One apple, two apple<b>s</b>. When there is more than one, we add <b>-s</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'How many? 🍎🍎🍎', options: ['two', 'three', 'five'], answer: 'three' },
      { type: 'choice', q: 'How many? 🐶🐶🐶🐶🐶', options: ['five', 'four', 'ten'], answer: 'five' },
      { type: 'choice', q: 'one, two, three, ___', options: ['six', 'four', 'nine'], answer: 'four' },
      { type: 'choice', q: '2 + 2 = ?', options: ['four', 'two', 'eight'], answer: 'four' },
      { type: 'match', title: 'Match the number to the word', pairs: [['6', 'six'], ['8', 'eight'], ['7', 'seven'], ['9', 'nine']] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'animals', title: 'Animals', icon: '🐾', character: 'rory', level: 'Starter',
    video: null,
    intro: "ROAR! I’m Rory the Dino! Let’s meet my animal friends. What do they say?",
    sections: [
      {
        type: 'vocab', title: 'Animal Friends',
        items: [
          { word: 'dog',    pic: '🐶', sentence: 'A dog says “woof woof!”' },
          { word: 'cat',    pic: '🐱', sentence: 'A cat says “meow!”' },
          { word: 'cow',    pic: '🐮', sentence: 'A cow says “moo!”' },
          { word: 'pig',    pic: '🐷', sentence: 'A pig says “oink oink!”' },
          { word: 'duck',   pic: '🦆', sentence: 'A duck says “quack quack!”' },
          { word: 'horse',  pic: '🐴', sentence: 'A horse says “neigh!”' },
          { word: 'frog',   pic: '🐸', sentence: 'A frog says “ribbit!”' },
          { word: 'lion',   pic: '🦁', sentence: 'A lion says “roar!”' },
          { word: 'monkey', pic: '🐵', sentence: 'A monkey says “ooh ooh ah ah!”' },
          { word: 'bird',   pic: '🐦', sentence: 'A bird says “tweet tweet!”' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: 'Use <b>a</b> before most words: <i>a dog, a cat</i>. ' +
              'Use <b>an</b> before a vowel sound (a, e, i, o, u): <i>an elephant, an owl</i>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which animal says “moo”?', options: ['🐮 cow', '🦆 duck', '🐶 dog'], answer: '🐮 cow' },
      { type: 'fill', pic: '🦆', sentence: 'A duck says “___!”', options: ['quack', 'woof', 'oink'], answer: 'quack' },
      { type: 'choice', q: 'Choose the right word: ___ elephant 🐘', options: ['a', 'an'], answer: 'an' },
      { type: 'match', title: 'Who says it?', pairs: [['🐶', 'woof'], ['🐱', 'meow'], ['🐷', 'oink'], ['🐸', 'ribbit']] },
      { type: 'order', title: 'Build the sentence', words: ['I', 'like', 'dogs'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'hello', title: 'Hello & Goodbye', icon: '👋', character: 'zara', level: 'Starter',
    video: null,
    intro: "Hi there! I’m Zara. Let’s learn how to say hello and goodbye!",
    sections: [
      {
        type: 'vocab', title: 'Friendly Words',
        items: [
          { word: 'hello',          pic: '👋', sentence: 'Hello! Hi!' },
          { word: 'good morning',   pic: '🌅', sentence: 'Good morning, Mom!' },
          { word: 'good afternoon', pic: '🌞', sentence: 'Good afternoon, Mr. Smith!' },
          { word: 'good night',     pic: '🌙', sentence: 'Good night! Sleep tight!' },
          { word: 'goodbye',        pic: '🚌', sentence: 'Goodbye! See you later!' },
          { word: 'please',         pic: '🙏', sentence: 'Can I have a cookie, please?' },
          { word: 'thank you',      pic: '🎁', sentence: 'Thank you for the gift!' },
          { word: 'sorry',          pic: '😔', sentence: 'I’m sorry!' }
        ]
      },
      {
        type: 'dialogue', title: 'Zara Meets Max',
        lines: [
          { who: 'zara', text: 'Hi! I’m Zara. What’s your name?' },
          { who: 'max',  text: 'Hi, Zara! My name is Max.' },
          { who: 'zara', text: 'Nice to meet you, Max! How are you?' },
          { who: 'max',  text: 'I’m great, thanks! How are you?' },
          { who: 'zara', text: 'I’m good! See you later!' },
          { who: 'max',  text: 'Bye, Zara!' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'Americans often say <b>“Hi!”</b> or <b>“Hey!”</b> to friends, and <b>“See you later!”</b> or <b>“Bye!”</b> when they leave.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'It is morning. 🌅 What do you say?', options: ['Good morning!', 'Good night!', 'Goodbye!'], answer: 'Good morning!' },
      { type: 'choice', q: 'Your friend gives you a gift. 🎁 You say…', options: ['Thank you!', 'Sorry!', 'Good night!'], answer: 'Thank you!' },
      { type: 'fill', pic: '🤝', sentence: 'Nice to ___ you!', options: ['meet', 'eat', 'see'], answer: 'meet' },
      { type: 'order', title: 'Build the sentence', words: ['My', 'name', 'is', 'Max'] },
      { type: 'order', title: 'Build the question', words: ['How', 'are', 'you?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'family', title: 'My Family', icon: '👨‍👩‍👧‍👦', character: 'jelly', level: 'Starter',
    video: null,
    intro: "This is my family! Let’s learn family words together!",
    sections: [
      {
        type: 'vocab', title: 'Family Words',
        items: [
          { word: 'mom',     pic: '👩', sentence: 'This is my mom.' },
          { word: 'dad',     pic: '👨', sentence: 'This is my dad.' },
          { word: 'sister',  pic: '👧', sentence: 'She is my sister.' },
          { word: 'brother', pic: '👦', sentence: 'He is my brother.' },
          { word: 'baby',    pic: '👶', sentence: 'The baby is cute.' },
          { word: 'grandma', pic: '👵', sentence: 'I love my grandma.' },
          { word: 'grandpa', pic: '👴', sentence: 'My grandpa is funny.' },
          { word: 'family',  pic: '👨‍👩‍👧‍👦', sentence: 'I love my family!' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'In America, kids say <b>Mom</b> or <b>Mommy</b> (not “Mum”), and <b>Dad</b> or <b>Daddy</b>.<br>' +
              'Use <b>he</b> for a boy or man, and <b>she</b> for a girl or woman.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Your mom’s mom is your…', options: ['grandma', 'sister', 'baby'], answer: 'grandma' },
      { type: 'fill', pic: '👦', sentence: '___ is my brother.', options: ['He', 'She'], answer: 'He' },
      { type: 'fill', pic: '👧', sentence: '___ is my sister.', options: ['He', 'She'], answer: 'She' },
      { type: 'order', title: 'Build the sentence', words: ['I', 'love', 'my', 'family'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'food', title: 'Yummy Food', icon: '🍕', character: 'max', level: 'Starter',
    video: null,
    intro: "I’m hungry! Let’s learn food words. What do you like to eat?",
    sections: [
      {
        type: 'vocab', title: 'Food & Drinks',
        items: [
          { word: 'apple',        pic: '🍎', sentence: 'I like apples.' },
          { word: 'banana',       pic: '🍌', sentence: 'Monkeys like bananas.' },
          { word: 'pizza',        pic: '🍕', sentence: 'Pizza is yummy!' },
          { word: 'cookie',       pic: '🍪', sentence: 'Can I have a cookie, please?' },
          { word: 'pancakes',     pic: '🥞', sentence: 'I eat pancakes for breakfast.' },
          { word: 'French fries', pic: '🍟', sentence: 'I like French fries.' },
          { word: 'sandwich',     pic: '🥪', sentence: 'This is my sandwich.' },
          { word: 'milk',         pic: '🥛', sentence: 'I drink milk.' },
          { word: 'juice',        pic: '🧃', sentence: 'Apple juice, please!' },
          { word: 'candy',        pic: '🍬', sentence: 'Don’t eat too much candy!' }
        ]
      },
      {
        type: 'tip', title: 'American English Words',
        html: 'In America we say: <b>cookie</b> 🍪 (not biscuit), <b>French fries</b> 🍟 (not chips), <b>candy</b> 🍬 (not sweets).<br>' +
              '<i>“I like pizza.”</i> 👍 &nbsp; <i>“I don’t like broccoli.”</i> 👎'
      }
    ],
    exercises: [
      { type: 'choice', q: 'In American English, 🍪 is a…', options: ['cookie', 'biscuit'], answer: 'cookie' },
      { type: 'choice', q: 'In American English, 🍟 are…', options: ['chips', 'French fries'], answer: 'French fries' },
      { type: 'fill', pic: '👍🍕', sentence: 'I ___ pizza.', options: ['like', 'likes'], answer: 'like' },
      { type: 'order', title: 'Build the sentence', words: ['Can', 'I', 'have', 'milk,', 'please?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'kitchen', title: 'Kitchen Words', icon: '🍴', character: 'zara', level: 'Starter',
    video: null,
    intro: "I love tools! Let’s learn the tools in the kitchen. Tap a card to hear what we use it for!",
    sections: [
      {
        type: 'vocab', title: '8 Kitchen Tools',
        items: [
          { word: 'spoon',  svg: EO.kitchenSVG.spoon,  sentence: 'We use a spoon to scoop soup.' },
          { word: 'fork',   svg: EO.kitchenSVG.fork,   sentence: 'We use a fork to pick up peas.' },
          { word: 'knife',  svg: EO.kitchenSVG.knife,  sentence: 'We use a knife to slice a pear.' },
          { word: 'plate',  svg: EO.kitchenSVG.plate,  sentence: 'A plate holds our meal.' },
          { word: 'cup',    svg: EO.kitchenSVG.cup,    sentence: 'We use a cup to sip water.' },
          { word: 'pan',    svg: EO.kitchenSVG.pan,    sentence: 'We use a pan to cook.' },
          { word: 'whisk',  svg: EO.kitchenSVG.whisk,  sentence: 'We use a whisk to mix eggs.' },
          { word: 'tongs',  svg: EO.kitchenSVG.tongs,  sentence: 'We use tongs to pick up toast.' }
        ]
      },
      {
        type: 'gallery', title: 'In the Kitchen', button: 'Play them all',
        items: [
          { img: 'images/kids/kitchen/spoon.jpg',  text: 'This is a spoon. We use a spoon to scoop soup.' },
          { img: 'images/kids/kitchen/fork.jpg',   text: 'This is a fork. We use a fork to pick up peas.' },
          { img: 'images/kids/kitchen/knife.jpg',  text: 'This is a knife. We use a knife to slice a pear.' },
          { img: 'images/kids/kitchen/plate.jpg',  text: 'This is a plate. A plate holds our meal.' },
          { img: 'images/kids/kitchen/cup.jpg',    text: 'This is a cup. We use a cup to sip water.' },
          { img: 'images/kids/kitchen/pan.jpg',    text: 'This is a pan. We use a pan to cook.' },
          { img: 'images/kids/kitchen/whisk.jpg',  text: 'This is a whisk. We use a whisk to mix eggs.' },
          { img: 'images/kids/kitchen/tongs.jpg',  text: 'These are tongs. We use tongs to pick up toast.' }
        ]
      },
      {
        type: 'vocab', title: 'More Words in the Song', extra: true,
        items: [
          { word: 'soup',   svg: EO.kitchenSVG.soup },
          { word: 'bowl',   svg: EO.kitchenSVG.bowl },
          { word: 'peas',   svg: EO.kitchenSVG.peas },
          { word: 'pear',   pic: '🍐' },
          { word: 'water',  svg: EO.kitchenSVG.water },
          { word: 'eggs',   pic: '🥚' },
          { word: 'toast',  svg: EO.kitchenSVG.toast },
          { word: 'meal',   svg: EO.kitchenSVG.meal }
        ]
      },
      {
        type: 'song', title: 'The Kitchen Song', button: 'Sing it to me',
        lines: [
          'Spoon, spoon, scoop the soup,',
          'Fork, fork, pick up peas.',
          'Knife, knife, slice a pear,',
          'Plate, plate, hold our meal.',
          'Cup, cup, sip some water,',
          'Pan, pan, cook with a grown-up.',
          'Whisk, whisk, mix the eggs,',
          'Tongs pick up the toast with care.',
          'Kitchen words, let’s say them again!'
        ]
      },
      {
        type: 'tip', title: 'We Use a … to …',
        html: 'Say what a tool is for: <i>“We use a <b>spoon</b> to <b>scoop</b>.”</i> <i>“We use a <b>cup</b> to <b>sip</b>.”</i><br>' +
              'One spoon: <i>“<b>This is</b> a spoon.”</i> But <b>tongs</b> is always plural: <i>“<b>These are</b> tongs.”</i> <i>“We use tongs.”</i> (no <i>a</i>)<br>' +
              '⚠️ A <b>knife</b> is sharp and a <b>pan</b> gets hot. Use them only with a <b>grown-up</b>!'
      },
      {
        type: 'tip', title: 'American English Words',
        html: 'In America, spoons, forks and knives are called <b>silverware</b> (not cutlery).<br>' +
              'A frying pan is also called a <b>skillet</b>, and we cook on a <b>stove</b> (not a cooker).<br>' +
              'In American recipes, a <b>cup</b> is also a size: <i>“Add 1 cup of water.”</i>'
      }
    ],
    /* every practice picks this many at random, so each time is a little different */
    practice: { choice: 4, order: 4 },
    exercises: [
      { type: 'choice', q: 'What do we use to scoop soup?', options: ['a spoon', 'a fork', 'a plate'], answer: 'a spoon', answerSay: 'A spoon!' },
      { type: 'choice', q: 'What do we use to pick up peas?', options: ['a fork', 'a cup', 'a pan'], answer: 'a fork', answerSay: 'A fork!' },
      { type: 'choice', q: 'What do we use to slice a pear?', options: ['a knife', 'a spoon', 'a whisk'], answer: 'a knife', answerSay: 'A knife!' },
      { type: 'choice', q: 'What holds our meal?', options: ['a plate', 'a knife', 'a fork'], answer: 'a plate', answerSay: 'A plate!' },
      { type: 'choice', q: 'What do we use to sip water?', options: ['a cup', 'a pan', 'a fork'], answer: 'a cup', answerSay: 'A cup!' },
      { type: 'choice', q: 'What do we use to cook?', options: ['a pan', 'a plate', 'a cup'], answer: 'a pan', answerSay: 'A pan!' },
      { type: 'choice', q: 'What can mix and stir?', options: ['a whisk', 'a plate', 'a knife'], answer: 'a whisk', answerSay: 'A whisk!' },
      { type: 'choice', q: 'What picks up the toast?', options: ['tongs', 'a cup', 'a whisk'], answer: 'tongs', answerSay: 'Tongs!' },
      { type: 'order', words: ['Spoon,', 'spoon,', 'scoop', 'the', 'soup.'] },
      { type: 'order', words: ['Fork,', 'fork,', 'pick', 'up', 'peas.'] },
      { type: 'order', words: ['Knife,', 'knife,', 'slice', 'a', 'pear.'] },
      { type: 'order', words: ['Plate,', 'plate,', 'hold', 'our', 'meal.'] },
      { type: 'order', words: ['Cup,', 'cup,', 'sip', 'some', 'water.'] },
      { type: 'order', words: ['Whisk,', 'whisk,', 'mix', 'the', 'eggs.'] },
      { type: 'order', words: ['Let’s', 'learn', 'our', 'tools', 'today!'] },
      { type: 'order', words: ['Tines', 'help', 'food', 'stay', 'in', 'place.'] },
      { type: 'order', words: ['Kitchen', 'words,', 'let’s', 'say', 'them', 'again!'] },
      { type: 'order', words: ['Grown-ups', 'help', 'us', 'use', 'it', 'with', 'care.'] },
      { type: 'order', words: ['Set', 'it', 'gently,', 'that’s', 'the', 'deal.'] },
      { type: 'order', words: ['Pan,', 'pan,', 'cook', 'with', 'a', 'grown-up.'] },
      { type: 'order', words: ['Tongs', 'pick', 'up', 'the', 'toast', 'with', 'care.'] },
      { type: 'order', words: ['Now', 'say', 'the', 'words,', 'nice', 'and', 'clear!'] },
      { type: 'order', words: ['We', 'use', 'a', 'spoon', 'to', 'eat', 'soup.'] },
      { type: 'order', words: ['The', 'fork', 'is', 'next', 'to', 'the', 'plate.'] },
      { type: 'order', words: ['I', 'drink', 'water', 'from', 'a', 'cup.'] },
      { type: 'order', words: ['Dad', 'cooks', 'eggs', 'in', 'a', 'pan.'] },
      { type: 'order', words: ['Please', 'pass', 'me', 'the', 'tongs.'] },
      { type: 'order', words: ['Can', 'you', 'mix', 'the', 'eggs', 'with', 'a', 'whisk?'] },
      { type: 'order', words: ['Ask', 'a', 'grown-up', 'to', 'use', 'the', 'knife.'] },
      { type: 'order', words: ['Put', 'the', 'plate', 'on', 'the', 'table.'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'shapes', title: 'Shapes', icon: '🔷', character: 'zara', level: 'Starter',
    video: null,
    intro: "I build with shapes! Let’s learn their names.",
    sections: [
      {
        type: 'vocab', title: 'Shapes',
        items: [
          { word: 'circle',    svg: EO.shapeSVG.circle,    sentence: 'A ball is a circle. ⚽' },
          { word: 'square',    svg: EO.shapeSVG.square,    sentence: 'A window can be a square. 🪟' },
          { word: 'triangle',  svg: EO.shapeSVG.triangle,  sentence: 'A slice of pizza is a triangle. 🍕' },
          { word: 'rectangle', svg: EO.shapeSVG.rectangle, sentence: 'A door is a rectangle. 🚪' },
          { word: 'oval',      svg: EO.shapeSVG.oval,      sentence: 'An egg is an oval. 🥚' },
          { word: 'star',      svg: EO.shapeSVG.star,      sentence: 'I see a star in the sky. ⭐' },
          { word: 'heart',     svg: EO.shapeSVG.heart,     sentence: 'I love you! ❤️' },
          { word: 'diamond',   svg: EO.shapeSVG.diamond,   sentence: 'A kite can be a diamond. 🪁' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'A slice of pizza 🍕 looks like a…', options: ['triangle', 'circle', 'heart'], answer: 'triangle' },
      { type: 'choice', q: 'A ball ⚽ is a…', options: ['square', 'circle', 'star'], answer: 'circle' },
      { type: 'choice', q: 'A door 🚪 is a…', options: ['rectangle', 'oval', 'diamond'], answer: 'rectangle' },
      { type: 'order', title: 'Build the sentence', words: ['An', 'egg', 'is', 'an', 'oval'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'opposites', title: 'Dino Opposites', icon: '🦕', character: 'rory', level: 'Starter',
    video: null,
    intro: "Some dinosaurs are BIG and some are small! Let’s learn opposites.",
    sections: [
      {
        type: 'vocab', title: 'Opposites',
        items: [
          { word: 'big',   pic: '🦕', sentence: 'The dinosaur is big.' },
          { word: 'small', pic: '🐣', sentence: 'The chick is small.' },
          { word: 'tall',  pic: '🦒', sentence: 'The giraffe is tall.' },
          { word: 'short', pic: '🐧', sentence: 'The penguin is short.' },
          { word: 'fast',  pic: '🐆', sentence: 'The cheetah is fast.' },
          { word: 'slow',  pic: '🐢', sentence: 'The turtle is slow.' },
          { word: 'hot',   pic: '🔥', sentence: 'The fire is hot.' },
          { word: 'cold',  pic: '🧊', sentence: 'The ice is cold.' },
          { word: 'happy', pic: '😀', sentence: 'I am happy!' },
          { word: 'sad',   pic: '😢', sentence: 'He is sad.' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: '<b>Opposites</b> are words that mean very different things: <i>big ↔ small</i>, <i>hot ↔ cold</i>.'
      }
    ],
    exercises: [
      { type: 'match', title: 'Match the opposites', pairs: [['big', 'small'], ['hot', 'cold'], ['fast', 'slow'], ['happy', 'sad']] },
      { type: 'choice', q: 'The opposite of tall is…', options: ['short', 'big', 'hot'], answer: 'short' },
      { type: 'fill', pic: '🐢', sentence: 'The turtle is ___.', options: ['fast', 'slow'], answer: 'slow' },
      { type: 'order', title: 'Build the sentence', words: ['The', 'dinosaur', 'is', 'big'] }
    ]
  },
  /* ================= STAGE 2 ================= */

  /* ------------------------------------------------------------------ */
  {
    id: 'short-vowels', title: 'Phonics: Short Vowels', icon: '🔤', character: 'rory', level: 'Phonics',
    video: null,
    intro: "The vowels are A, E, I, O and U. Let’s listen to their short sounds!",
    sections: [
      {
        type: 'vocab', title: 'Short Vowel Sounds',
        items: [
          { word: 'cat', pic: '🐱', sentence: 'short a — a as in cat' },
          { word: 'hat', pic: '🎩', sentence: 'short a — a as in hat' },
          { word: 'bed', pic: '🛏️', sentence: 'short e — e as in bed' },
          { word: 'hen', pic: '🐔', sentence: 'short e — e as in hen' },
          { word: 'pig', pic: '🐷', sentence: 'short i — i as in pig' },
          { word: 'fish', pic: '🐟', sentence: 'short i — i as in fish' },
          { word: 'dog', pic: '🐶', sentence: 'short o — o as in dog' },
          { word: 'box', pic: '📦', sentence: 'short o — o as in box' },
          { word: 'sun', pic: '☀️', sentence: 'short u — u as in sun' },
          { word: 'bus', pic: '🚌', sentence: 'short u — u as in bus' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: 'Every word needs a vowel: <b>a, e, i, o, u</b>.<br>Say the word slowly: <b>c – a – t</b>. The middle sound is the vowel!'
      },
      {
        type: 'song', title: 'Vowel Chant',
        lines: ['A is for cat, a, a, a!', 'E is for bed, e, e, e!', 'I is for pig, i, i, i!', 'O is for dog, o, o, o!', 'U is for sun, u, u, u!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🐱', q: 'c _ t — Which vowel is missing?', options: ['a', 'o', 'u'], answer: 'a' },
      { type: 'choice', pic: '🐷', q: 'p _ g — Which vowel is missing?', options: ['i', 'e', 'a'], answer: 'i' },
      { type: 'choice', pic: '☀️', q: 's _ n — Which vowel is missing?', options: ['u', 'i', 'o'], answer: 'u' },
      { type: 'spell', word: 'dog', pic: '🐶' },
      { type: 'spell', word: 'bed', pic: '🛏️' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'word-families', title: 'Phonics: Rhyming Words', icon: '🎶', character: 'jelly', level: 'Phonics',
    video: null,
    intro: "Cat, hat, bat — they rhyme! Words that end the same way are a word family.",
    sections: [
      {
        type: 'vocab', title: 'The -at Family',
        items: [
          { word: 'cat', pic: '🐱', sentence: 'c + at = cat' },
          { word: 'hat', pic: '🎩', sentence: 'h + at = hat' },
          { word: 'bat', pic: '🦇', sentence: 'b + at = bat' },
          { word: 'rat', pic: '🐀', sentence: 'r + at = rat' }
        ]
      },
      {
        type: 'vocab', title: 'The -og and -un Families',
        items: [
          { word: 'dog',  pic: '🐶', sentence: 'd + og = dog' },
          { word: 'frog', pic: '🐸', sentence: 'fr + og = frog' },
          { word: 'log',  pic: '🪵', sentence: 'l + og = log' },
          { word: 'sun',  pic: '☀️', sentence: 's + un = sun' },
          { word: 'bun',  pic: '🍔', sentence: 'b + un = bun' },
          { word: 'run',  pic: '🏃', sentence: 'r + un = run' }
        ]
      },
      {
        type: 'song', title: 'Rhyme Time',
        lines: ['The cat in the hat sat on a mat.', 'The frog on the log saw a dog in the fog.', 'Run in the sun, it is so much fun!']
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which word rhymes with cat?', options: ['hat', 'dog', 'sun'], answer: 'hat' },
      { type: 'choice', q: 'Which word rhymes with dog?', options: ['frog', 'bun', 'bat'], answer: 'frog' },
      { type: 'choice', q: 'Which word rhymes with sun?', options: ['run', 'rat', 'log'], answer: 'run' },
      { type: 'match', title: 'Match the rhymes', pairs: [['cat', 'bat'], ['dog', 'log'], ['sun', 'fun'], ['pig', 'wig']] },
      { type: 'spell', word: 'bat', pic: '🦇' }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Stage 6: more phonics — Magic E, blends, digraphs, vowel teams       */
  {
    id: 'magic-e', title: 'Phonics: Magic E (Long Vowels)', icon: '🪄', character: 'zara', level: 'Phonics',
    video: null,
    intro: "Add a quiet E to the end of a word, and the vowel says its name! cap → cape, kit → kite.",
    sections: [
      {
        type: 'vocab', title: 'Long Vowels with Magic E',
        items: [
          { word: 'cake',  pic: '🎂', sentence: 'a_e — The a says its name: cake.' },
          { word: 'snake', pic: '🐍', sentence: 'a_e — I see a long snake.' },
          { word: 'kite',  pic: '🪁', sentence: 'i_e — My kite is up high.' },
          { word: 'bike',  pic: '🚲', sentence: 'i_e — I ride my bike.' },
          { word: 'nose',  pic: '👃', sentence: 'o_e — Touch your nose.' },
          { word: 'bone',  pic: '🦴', sentence: 'o_e — The dog has a bone.' },
          { word: 'cube',  pic: '🧊', sentence: 'u_e — An ice cube is cold.' },
          { word: 'huge',  pic: '🐘', sentence: 'u_e — The elephant is huge.' }
        ]
      },
      {
        type: 'tip', title: 'Zara’s Magic Trick',
        html: 'The <b>E</b> at the end is quiet. We don’t say it! It jumps over a letter and makes the vowel say its <b>name</b>.<br>' +
              '<table class="grammar"><tr><th>Short</th><th></th><th>Long (Magic E)</th></tr>' +
              '<tr><td>cap 🧢</td><td>+ e →</td><td><b>cape</b> 🦸</td></tr>' +
              '<tr><td>kit 🧰</td><td>+ e →</td><td><b>kite</b> 🪁</td></tr>' +
              '<tr><td>hop 🐇</td><td>+ e →</td><td><b>hope</b> 🙏</td></tr>' +
              '<tr><td>cub 🐻</td><td>+ e →</td><td><b>cube</b> 🧊</td></tr></table>'
      },
      {
        type: 'song', title: 'Magic E Chant',
        lines: ['Magic E, Magic E, quiet as can be!', 'Cap becomes a cape, and kit becomes a kite!', 'Hop becomes a hope, and cub becomes a cube!', 'Magic E, Magic E, thank you, Magic E!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🦸', q: 'cap + e = ?', options: ['cape', 'cap', 'cup'], answer: 'cape' },
      { type: 'choice', pic: '🪁', q: 'kit + e = ?', options: ['kite', 'kit', 'cat'], answer: 'kite' },
      { type: 'listen', say: 'kite', answer: 'kite', options: ['kit', 'kite'] },
      { type: 'listen', say: 'cap', answer: 'cap', options: ['cap', 'cape'] },
      { type: 'match', title: 'Add Magic E: match the words', pairs: [['cap', 'cape'], ['kit', 'kite'], ['hop', 'hope'], ['cub', 'cube']] },
      { type: 'spell', word: 'bike', pic: '🚲' },
      { type: 'spell', word: 'bone', pic: '🦴' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'blends', title: 'Phonics: Blends (fr, st, cl…)', icon: '🧱', character: 'max', level: 'Phonics',
    video: null,
    intro: "Two letters side by side, and you hear both sounds: f-r → fr, s-t → st. Let’s blend!",
    sections: [
      {
        type: 'vocab', title: 'R and L Blends',
        items: [
          { word: 'frog',   pic: '🐸', sentence: 'fr — The frog can jump.' },
          { word: 'crab',   pic: '🦀', sentence: 'cr — A crab is on the sand.' },
          { word: 'tree',   pic: '🌳', sentence: 'tr — The tree is tall.' },
          { word: 'drum',   pic: '🥁', sentence: 'dr — Bang the drum!' },
          { word: 'grapes', pic: '🍇', sentence: 'gr — I like green grapes.' },
          { word: 'flag',   pic: '🚩', sentence: 'fl — The flag is red.' },
          { word: 'clock',  pic: '🕰️', sentence: 'cl — The clock says tick, tock.' },
          { word: 'plane',  pic: '✈️', sentence: 'pl — The plane is in the sky.' },
          { word: 'block',  pic: '🧱', sentence: 'bl — Max has a red block.' }
        ]
      },
      {
        type: 'vocab', title: 'S Blends',
        items: [
          { word: 'star',  pic: '⭐', sentence: 'st — I see a star.' },
          { word: 'spoon', pic: '🥄', sentence: 'sp — Eat with a spoon.' },
          { word: 'swim',  pic: '🏊', sentence: 'sw — I can swim.' },
          { word: 'sled',  pic: '🛷', sentence: 'sl — We ride the sled in the snow.' },
          { word: 'smile', pic: '😄', sentence: 'sm — Look at my big smile!' }
        ]
      },
      {
        type: 'tip', title: 'Max’s Tip',
        html: 'Build a blend like blocks! 🧱 Say each sound, then push them together fast:<br>' +
              '<b>f … r … og</b> → <b>fr-og</b> → <b>frog</b>!<br>Blends can be at the end, too: ha<b>nd</b>, be<b>st</b>, ju<b>mp</b>.'
      },
      {
        type: 'song', title: 'Blend Beat',
        lines: ['Fr, fr, frog — hop on a log!', 'Cr, cr, crab — walk on the sand!', 'St, st, star — shining so far!', 'Sw, sw, swim — jump right in!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🐸', q: '__og — Which blend?', options: ['fr', 'cl', 'st'], answer: 'fr' },
      { type: 'choice', pic: '⭐', q: '__ar — Which blend?', options: ['st', 'dr', 'fl'], answer: 'st' },
      { type: 'choice', pic: '🚩', q: '__ag — Which blend?', options: ['fl', 'sw', 'cr'], answer: 'fl' },
      { type: 'choice', pic: '🥁', q: '__um — Which blend?', options: ['dr', 'sp', 'bl'], answer: 'dr' },
      { type: 'listen', say: 'clock', answer: 'clock', options: ['clock', 'lock', 'sock'] },
      { type: 'match', title: 'Match the blend and the word', pairs: [['fr', 'frog'], ['st', 'star'], ['cl', 'clock'], ['sw', 'swim']] },
      { type: 'spell', word: 'crab', pic: '🦀' },
      { type: 'spell', word: 'swim', pic: '🏊' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'digraphs', title: 'Phonics: sh, ch, th, wh', icon: '🤫', character: 'jelly', level: 'Phonics',
    video: null,
    intro: "Two letters, ONE new sound! S and H make “sh” — like “Shh! Be quiet!”",
    sections: [
      {
        type: 'vocab', title: 'sh and ch',
        items: [
          { word: 'ship',   pic: '🚢', sentence: 'sh — A big ship is on the sea.' },
          { word: 'shell',  pic: '🐚', sentence: 'sh — I found a shell.' },
          { word: 'fish',   pic: '🐟', sentence: 'sh at the end — The fish can swim.' },
          { word: 'chick',  pic: '🐤', sentence: 'ch — The chick says peep.' },
          { word: 'cheese', pic: '🧀', sentence: 'ch — I like cheese.' },
          { word: 'chair',  pic: '🪑', sentence: 'ch — Sit on the chair.' }
        ]
      },
      {
        type: 'vocab', title: 'th, wh and ck',
        items: [
          { word: 'thumb', pic: '👍', sentence: 'th — Thumbs up!' },
          { word: 'three', pic: '3️⃣', sentence: 'th — One, two, three!' },
          { word: 'bath',  pic: '🛁', sentence: 'th at the end — I take a bath.' },
          { word: 'whale', pic: '🐋', sentence: 'wh — The whale is huge.' },
          { word: 'white', pic: '⚪', sentence: 'wh — Snow is white.' },
          { word: 'duck',  pic: '🦆', sentence: 'ck at the end — The duck says quack.' }
        ]
      },
      {
        type: 'tip', title: 'Jelly Jo’s Sound Secrets',
        html: '<b>sh</b> — put a finger on your lips: “Shh!” 🤫<br>' +
              '<b>ch</b> — like a train: “Choo-choo!” 🚂<br>' +
              '<b>th</b> — put your tongue between your teeth and blow: <b>th</b>ree, <b>th</b>umb. 👅<br>' +
              '<b>wh</b> — in American English, it sounds like <b>w</b>: <b>wh</b>ale, <b>wh</b>at, <b>wh</b>ere.<br>' +
              '<b>ck</b> — sounds like <b>k</b> at the end of a short word: du<b>ck</b>, ro<b>ck</b>, so<b>ck</b>.'
      },
      {
        type: 'song', title: 'Sound Train',
        lines: ['Shh, shh, shh — the baby is asleep!', 'Ch, ch, choo — the train says hello!', 'Th, th, three — tongue out, look at me!', 'Wh, wh, whale — swimming with its tail!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🚢', q: '__ip — Which sound?', options: ['sh', 'ch', 'th'], answer: 'sh' },
      { type: 'choice', pic: '🧀', q: '__eese — Which sound?', options: ['ch', 'sh', 'wh'], answer: 'ch' },
      { type: 'choice', pic: '👍', q: '__umb — Which sound?', options: ['th', 'sh', 'ch'], answer: 'th' },
      { type: 'choice', pic: '🐋', q: '__ale — Which sound?', options: ['wh', 'th', 'ch'], answer: 'wh' },
      { type: 'listen', say: 'chip', answer: 'chip', options: ['chip', 'ship', 'sip'] },
      { type: 'listen', say: 'three', answer: 'three', options: ['three', 'tree', 'free'] },
      { type: 'spell', word: 'fish', pic: '🐟' },
      { type: 'spell', word: 'duck', pic: '🦆' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vowel-teams', title: 'Phonics: Vowel Teams (ee, ea, oa, ai)', icon: '🤝', character: 'rory', level: 'Phonics',
    video: null,
    intro: "Two vowels work as a team and make one long sound: b-ee → bee, g-oa-t → goat!",
    sections: [
      {
        type: 'vocab', title: 'ee and ea',
        items: [
          { word: 'bee',   pic: '🐝', sentence: 'ee — The bee says buzz.' },
          { word: 'sheep', pic: '🐑', sentence: 'ee — The sheep is white.' },
          { word: 'feet',  pic: '🦶', sentence: 'ee — I have two feet.' },
          { word: 'leaf',  pic: '🍃', sentence: 'ea — A green leaf.' },
          { word: 'sea',   pic: '🌊', sentence: 'ea — Fish live in the sea.' },
          { word: 'peach', pic: '🍑', sentence: 'ea — I eat a peach.' }
        ]
      },
      {
        type: 'vocab', title: 'oa and ai',
        items: [
          { word: 'boat',  pic: '⛵', sentence: 'oa — A boat on the water.' },
          { word: 'goat',  pic: '🐐', sentence: 'oa — The goat eats grass.' },
          { word: 'coat',  pic: '🧥', sentence: 'oa — Put on your coat.' },
          { word: 'rain',  pic: '🌧️', sentence: 'ai — I see rain.' },
          { word: 'snail', pic: '🐌', sentence: 'ai — The snail is slow.' },
          { word: 'train', pic: '🚆', sentence: 'ai — The train is fast.' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Rule',
        html: '“When two vowels go walking, the first one does the talking.” 🚶🚶<br>' +
              'The first vowel says its name, and the second one is quiet: b<b>e</b>e, b<b>o</b>at, r<b>a</b>in.<br>' +
              '<small>This rule works most of the time — not always! (bread, great)</small>'
      },
      {
        type: 'song', title: 'Vowel Team Song',
        lines: ['A bee in a tree, buzz, buzz, buzz!', 'A goat in a boat, float, float, float!', 'A snail on a train, in the rain, rain, rain!', 'Vowel teams, vowel teams, we read as a team!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🐐', q: 'g__t — Which team?', options: ['oa', 'ee', 'ai'], answer: 'oa' },
      { type: 'choice', pic: '🐝', q: 'b__ — Which team?', options: ['ee', 'oa', 'ai'], answer: 'ee' },
      { type: 'choice', pic: '🌧️', q: 'r__n — Which team?', options: ['ai', 'ea', 'oa'], answer: 'ai' },
      { type: 'choice', pic: '🍃', q: 'l__f — Which team?', options: ['ea', 'ai', 'oa'], answer: 'ea' },
      { type: 'match', title: 'Match the team and the word', pairs: [['ee', 'bee'], ['ea', 'leaf'], ['oa', 'boat'], ['ai', 'rain']] },
      { type: 'spell', word: 'goat', pic: '🐐' },
      { type: 'spell', word: 'rain', pic: '🌧️' },
      { type: 'order', title: 'Read and build the sentence', words: ['The', 'goat', 'is', 'on', 'a', 'boat.'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Stage 7: Bossy R                                                    */
  {
    id: 'bossy-r', title: 'Phonics: Bossy R (ar, or, er, ir, ur)', icon: '🦖', character: 'rory', level: 'Phonics',
    video: null,
    intro: "When R comes after a vowel, it’s the boss! It changes the vowel sound: c-ar, c-or-n, h-er.",
    sections: [
      {
        type: 'vocab', title: 'ar and or',
        items: [
          { word: 'car',   pic: '🚗', sentence: 'ar — I ride in a car.' },
          { word: 'star',  pic: '⭐', sentence: 'ar — A star is in the sky.' },
          { word: 'shark', pic: '🦈', sentence: 'ar — A shark has big teeth.' },
          { word: 'corn',  pic: '🌽', sentence: 'or — I like corn.' },
          { word: 'fork',  pic: '🍴', sentence: 'or — Eat with a fork.' },
          { word: 'horse', pic: '🐴', sentence: 'or — The horse can run.' }
        ]
      },
      {
        type: 'vocab', title: 'er, ir and ur — they all say “er”!',
        items: [
          { word: 'her',    pic: '👧', sentence: 'er — This is her hat.' },
          { word: 'tiger',  pic: '🐯', sentence: 'er — The tiger is orange.' },
          { word: 'bird',   pic: '🐦', sentence: 'ir — The bird can fly.' },
          { word: 'girl',   pic: '👧', sentence: 'ir — The girl has a kite.' },
          { word: 'turtle', pic: '🐢', sentence: 'ur — The turtle is slow.' },
          { word: 'purple', pic: '🟣', sentence: 'ur — Purple is my color.' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Rule',
        html: 'R is a bossy letter! 🦖 After a vowel, it makes a new sound:<br>' +
              '<b>ar</b> says “ar” like a pirate: c<b>ar</b>, st<b>ar</b>! 🏴‍☠️<br>' +
              '<b>or</b> says “or”: c<b>or</b>n, f<b>or</b>k.<br>' +
              '<b>er, ir, ur</b> all say the same sound: h<b>er</b>, b<b>ir</b>d, t<b>ur</b>tle.<br>' +
              '🇺🇸 Americans say the R clearly at the end: ca<b>r</b>, sta<b>r</b>.'
      },
      {
        type: 'song', title: 'Bossy R Song',
        lines: ['Ar, ar, a car, driving to a star!', 'Or, or, a fork, eating corn on the porch!', 'Er, ir, ur — a bird, a girl, a turtle!', 'Bossy R, bossy R, you are a super star!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🚗', q: 'c__ — Which sound?', options: ['ar', 'or', 'ur'], answer: 'ar' },
      { type: 'choice', pic: '🌽', q: 'c__n — Which sound?', options: ['or', 'ar', 'ir'], answer: 'or' },
      { type: 'choice', pic: '🐦', q: 'b__d — Which sound?', options: ['ir', 'ar', 'or'], answer: 'ir' },
      { type: 'choice', q: 'Which word has the same sound as “bird”?', options: ['turtle', 'car', 'fork'], answer: 'turtle' },
      { type: 'listen', say: 'shark', answer: 'shark', options: ['shark', 'short', 'shirt'] },
      { type: 'match', title: 'Match the sound and the word', pairs: [['ar', 'star'], ['or', 'horse'], ['ir', 'girl'], ['ur', 'turtle']] },
      { type: 'spell', word: 'car', pic: '🚗' },
      { type: 'spell', word: 'fork', pic: '🍴' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'syllables', title: 'Phonics: Clap the Syllables', icon: '👏', character: 'max', level: 'Phonics',
    video: null,
    intro: "Long words are easy when you chop them into parts! Each part is a syllable. Clap with Max: rab-bit (2 claps), di-no-saur (3 claps).",
    sections: [
      {
        type: 'vocab', title: 'One and Two Claps',
        items: [
          { word: 'cat',     pic: '🐱', sentence: 'cat — 1 clap 👏' },
          { word: 'sun',     pic: '☀️', sentence: 'sun — 1 clap 👏' },
          { word: 'rabbit',  pic: '🐰', sentence: 'rab · bit — 2 claps 👏👏' },
          { word: 'pencil',  pic: '✏️', sentence: 'pen · cil — 2 claps 👏👏' },
          { word: 'picnic',  pic: '🧺', sentence: 'pic · nic — 2 claps 👏👏' },
          { word: 'popcorn', pic: '🍿', sentence: 'pop · corn — 2 claps 👏👏' }
        ]
      },
      {
        type: 'vocab', title: 'Three Claps!',
        items: [
          { word: 'dinosaur',  pic: '🦖', sentence: 'di · no · saur — 3 claps 👏👏👏' },
          { word: 'banana',    pic: '🍌', sentence: 'ba · na · na — 3 claps 👏👏👏' },
          { word: 'butterfly', pic: '🦋', sentence: 'but · ter · fly — 3 claps 👏👏👏' },
          { word: 'elephant',  pic: '🐘', sentence: 'el · e · phant — 3 claps 👏👏👏' },
          { word: 'tomato',    pic: '🍅', sentence: 'to · ma · to — 3 claps 👏👏👏' },
          { word: 'computer',  pic: '💻', sentence: 'com · pu · ter — 3 claps 👏👏👏' }
        ]
      },
      {
        type: 'tip', title: 'Max’s Clap Trick',
        html: '👏 Say the word slowly and clap for each part.<br>' +
              '🙂 Or put your hand under your chin: every time your chin drops, that’s one syllable!<br>' +
              '🔤 Every syllable has a vowel sound: r<b>a</b>b · b<b>i</b>t.<br>' +
              '✂️ Two consonants in the middle? Chop between them: ra<b>b · b</b>it, pi<b>c · n</b>ic, ba<b>s · k</b>et.'
      },
      {
        type: 'song', title: 'The Clapping Song',
        lines: ['Cat — clap! Sun — clap! One little clap for one!', 'Rab-bit, pen-cil — clap, clap! Two claps are so much fun!', 'Di-no-saur and ba-na-na — clap, clap, clap!', 'Chop the word and clap it out — then give yourself a clap!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🐱', q: 'How many claps in “cat”?', options: ['1', '2', '3'], answer: '1' },
      { type: 'choice', pic: '🐰', q: 'How many claps in “rabbit”?', options: ['2', '1', '3'], answer: '2' },
      { type: 'choice', pic: '🦖', q: 'How many claps in “dinosaur”?', options: ['3', '2', '1'], answer: '3' },
      { type: 'choice', pic: '🧺', q: 'Which way do we chop “picnic”?', options: ['pic · nic', 'pi · cnic', 'picn · ic'], answer: 'pic · nic' },
      { type: 'listen', say: 'butterfly', answer: 'butterfly', options: [{ word: 'butterfly', pic: '🦋' }, { word: 'banana', pic: '🍌' }, { word: 'bus', pic: '🚌' }] },
      { type: 'choice', q: 'Which word has 2 claps?', options: ['pencil ✏️', 'sun ☀️', 'tomato 🍅'], answer: 'pencil ✏️' },
      { type: 'match', title: 'Match the word and the claps', pairs: [['sun', '👏'], ['popcorn', '👏👏'], ['banana', '👏👏👏']] },
      { type: 'spell', word: 'rabbit', pic: '🐰' }
    ]
  },
  {
    id: 'sight-words', title: 'Sight Words', icon: '👀', character: 'max', level: 'Reading',
    video: null, autoMode: 'text',
    intro: "Sight words are words we see all the time. Let’s learn to read them fast!",
    sections: [
      {
        type: 'vocab', title: 'My First Sight Words',
        items: [
          { word: 'I',    pic: '🙋', sentence: 'I am happy.' },
          { word: 'see',  pic: '👀', sentence: 'I see a dog.' },
          { word: 'can',  pic: '💪', sentence: 'I can run.' },
          { word: 'like', pic: '❤️', sentence: 'I like cake.' },
          { word: 'the',  pic: '☀️', sentence: 'The sun is hot.' },
          { word: 'is',   pic: '🐘', sentence: 'It is big.' },
          { word: 'and',  pic: '🐱🐶', sentence: 'a cat and a dog' },
          { word: 'my',   pic: '🎒', sentence: 'This is my bag.' },
          { word: 'go',   pic: '🚦', sentence: 'Let’s go!' },
          { word: 'you',  pic: '🫵', sentence: 'I love you.' }
        ]
      },
      {
        type: 'tip', title: 'Max’s Tip',
        html: 'Sight words are hard to sound out, so we learn them by <b>looking</b>. Read them every day, and soon you will know them in a snap! 👀⚡'
      }
    ],
    exercises: [
      { type: 'fill', pic: '👀🐶', sentence: 'I ___ a dog.', options: ['see', 'go', 'my'], answer: 'see' },
      { type: 'fill', pic: '🏃', sentence: 'I ___ run.', options: ['can', 'the', 'and'], answer: 'can' },
      { type: 'fill', pic: '🎂', sentence: 'I ___ cake.', options: ['like', 'is', 'you'], answer: 'like' },
      { type: 'order', title: 'Read and build the sentence', words: ['I', 'like', 'my', 'dog'] },
      { type: 'order', title: 'Read and build the sentence', words: ['The', 'cat', 'is', 'big'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'body', title: 'My Body', icon: '🧍', character: 'zara', level: 'Starter',
    video: null,
    intro: "Let’s learn the parts of the body. Touch your nose! Wiggle your toes!",
    sections: [
      {
        type: 'vocab', title: 'Body Parts',
        items: [
          { word: 'eyes',  pic: '👀', sentence: 'I see with my eyes.' },
          { word: 'ears',  pic: '👂', sentence: 'I hear with my ears.' },
          { word: 'nose',  pic: '👃', sentence: 'I smell with my nose.' },
          { word: 'mouth', pic: '👄', sentence: 'I eat with my mouth.' },
          { word: 'teeth', pic: '🦷', sentence: 'I brush my teeth.' },
          { word: 'hair',  pic: '💇', sentence: 'I comb my hair.' },
          { word: 'hand',  pic: '✋', sentence: 'I have two hands.' },
          { word: 'arm',   pic: '💪', sentence: 'My arm is strong!' },
          { word: 'leg',   pic: '🦵', sentence: 'I jump with my legs.' },
          { word: 'foot',  pic: '🦶', sentence: 'One foot, two feet.' }
        ]
      },
      {
        type: 'song', title: 'Sing and Move',
        lines: ['Head, shoulders, knees and toes, knees and toes!', 'Head, shoulders, knees and toes, knees and toes!', 'And eyes and ears and mouth and nose,', 'Head, shoulders, knees and toes, knees and toes!']
      },
      {
        type: 'tip', title: 'Zara’s Tip',
        html: 'Some words change when there are two: one <b>foot</b> → two <b>feet</b>, one <b>tooth</b> → many <b>teeth</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'I hear with my…', options: ['👂 ears', '👃 nose', '🦶 feet'], answer: '👂 ears' },
      { type: 'choice', q: 'I see with my…', options: ['👀 eyes', '✋ hands', '🦷 teeth'], answer: '👀 eyes' },
      { type: 'choice', q: 'One foot, two…', options: ['feet', 'foots', 'feets'], answer: 'feet' },
      { type: 'spell', word: 'arm', pic: '💪' },
      { type: 'order', title: 'Build the sentence', words: ['I', 'brush', 'my', 'teeth'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'clothes', title: 'Clothes', icon: '👕', character: 'jelly', level: 'Starter',
    video: null,
    intro: "What are you wearing today? Let’s learn clothes words!",
    sections: [
      {
        type: 'vocab', title: 'What I Wear',
        items: [
          { word: 'shirt',    pic: '👕', sentence: 'I’m wearing a blue shirt.' },
          { word: 'pants',    pic: '👖', sentence: 'My pants are black.' },
          { word: 'dress',    pic: '👗', sentence: 'She has a pretty dress.' },
          { word: 'shorts',   pic: '🩳', sentence: 'I wear shorts in summer.' },
          { word: 'sneakers', pic: '👟', sentence: 'I run in my sneakers.' },
          { word: 'socks',    pic: '🧦', sentence: 'My socks are warm.' },
          { word: 'hat',      pic: '🧢', sentence: 'He has a red hat.' },
          { word: 'coat',     pic: '🧥', sentence: 'Put on your coat. It’s cold!' },
          { word: 'scarf',    pic: '🧣', sentence: 'My scarf is long.' },
          { word: 'gloves',   pic: '🧤', sentence: 'I wear gloves in winter.' }
        ]
      },
      {
        type: 'tip', title: 'American English Words',
        html: 'In America we say <b>pants</b> 👖 (not trousers) and <b>sneakers</b> 👟 (not trainers).<br>' +
              'Ask: <i>“What are you wearing?”</i> — <i>“I’m wearing a green shirt.”</i>'
      }
    ],
    exercises: [
      { type: 'choice', q: 'In American English, 👖 are…', options: ['pants', 'trousers'], answer: 'pants' },
      { type: 'choice', q: 'It’s cold and snowy. ❄️ What do you put on?', options: ['🧥 a coat', '🩳 shorts'], answer: '🧥 a coat' },
      { type: 'fill', pic: '👕', sentence: 'I’m ___ a blue shirt.', options: ['wearing', 'eating', 'seeing'], answer: 'wearing' },
      { type: 'spell', word: 'socks', pic: '🧦', extra: 1 },
      { type: 'match', title: 'Match the clothes', pairs: [['🧤', 'gloves'], ['🧣', 'scarf'], ['👗', 'dress'], ['👟', 'sneakers']] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'weather', title: 'Weather & Seasons', icon: '🌦️', character: 'rory', level: 'Starter',
    video: null,
    intro: "Is it sunny or rainy today? Let’s talk about the weather and the four seasons!",
    sections: [
      {
        type: 'vocab', title: 'The Weather',
        items: [
          { word: 'sunny',  pic: '☀️', sentence: 'It’s sunny today!' },
          { word: 'rainy',  pic: '🌧️', sentence: 'It’s rainy. Take an umbrella.' },
          { word: 'cloudy', pic: '☁️', sentence: 'It’s cloudy and gray.' },
          { word: 'snowy',  pic: '🌨️', sentence: 'It’s snowy. Let’s make a snowman!' },
          { word: 'windy',  pic: '🌬️', sentence: 'It’s windy. Hold your hat!' },
          { word: 'stormy', pic: '⛈️', sentence: 'It’s stormy. Stay inside!' }
        ]
      },
      {
        type: 'vocab', title: 'The Four Seasons',
        items: [
          { word: 'spring', pic: '🌷', sentence: 'Flowers grow in spring.' },
          { word: 'summer', pic: '🏖️', sentence: 'It’s hot in summer.' },
          { word: 'fall',   pic: '🍂', sentence: 'Leaves fall in the fall.' },
          { word: 'winter', pic: '⛄', sentence: 'It’s cold in winter.' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'Americans usually call autumn <b>fall</b> 🍂 — because the leaves fall!<br>' +
              'Ask: <i>“What’s the weather like today?”</i> — <i>“It’s sunny and hot!”</i><br>' +
              'In the U.S., temperature is in <b>°F</b> (Fahrenheit): 32°F is freezing, 90°F is hot!'
      }
    ],
    exercises: [
      { type: 'choice', q: '🌧️ What’s the weather like?', options: ['It’s rainy.', 'It’s sunny.', 'It’s snowy.'], answer: 'It’s rainy.' },
      { type: 'choice', q: 'In America, the season after summer is…', options: ['fall', 'spring'], answer: 'fall' },
      { type: 'choice', q: 'When do we make a snowman? ⛄', options: ['winter', 'summer', 'spring'], answer: 'winter' },
      { type: 'match', title: 'Match the season', pairs: [['🌷', 'spring'], ['🏖️', 'summer'], ['🍂', 'fall'], ['⛄', 'winter']] },
      { type: 'order', title: 'Build the question', words: ['What’s', 'the', 'weather', 'like?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'months', title: 'Twelve Months in a Year', icon: '🗓️', character: 'max', level: 'Starter',
    video: null,
    intro: "A year has twelve months. Let’s build the whole year, one month at a time!",
    sections: [
      {
        type: 'vocab', title: 'The 12 Months',
        items: [
          { word: 'January',   svg: EO.monthSVG(1),  sentence: 'A new year begins!' },
          { word: 'February',  svg: EO.monthSVG(2),  sentence: 'The shortest month.' },
          { word: 'March',     svg: EO.monthSVG(3),  sentence: 'Spring starts in March.' },
          { word: 'April',     svg: EO.monthSVG(4),  sentence: 'April showers bring May flowers.' },
          { word: 'May',       svg: EO.monthSVG(5),  sentence: 'Flowers grow in May.' },
          { word: 'June',      svg: EO.monthSVG(6),  sentence: 'School is out! Summer vacation!' },
          { word: 'July',      svg: EO.monthSVG(7),  sentence: 'Fireworks on July 4th!' },
          { word: 'August',    svg: EO.monthSVG(8),  sentence: 'A hot month for the beach.' },
          { word: 'September', svg: EO.monthSVG(9),  sentence: 'Back to school!' },
          { word: 'October',   svg: EO.monthSVG(10), sentence: 'Pumpkins and falling leaves!' },
          { word: 'November',  svg: EO.monthSVG(11), sentence: 'Thanksgiving dinner!' },
          { word: 'December',  svg: EO.monthSVG(12), sentence: 'Winter holidays!' }
        ]
      },
      {
        type: 'gallery', title: 'What Do We Do in Each Month?', button: 'Play the whole year',
        items: [
          { img: 'images/kids/months/january.jpg',   text: 'In January, we build a snowman.' },
          { img: 'images/kids/months/february.jpg',  text: 'In February, we give valentine cards.' },
          { img: 'images/kids/months/march.jpg',     text: 'In March, we fly a kite.' },
          { img: 'images/kids/months/april.jpg',     text: 'In April, we jump in puddles.' },
          { img: 'images/kids/months/may.jpg',       text: 'In May, we water the flowers.' },
          { img: 'images/kids/months/june.jpg',      text: 'In June, we swim in the pool.' },
          { img: 'images/kids/months/july.jpg',      text: 'In July, we watch the fireworks.' },
          { img: 'images/kids/months/august.jpg',    text: 'In August, we build a sandcastle.' },
          { img: 'images/kids/months/september.jpg', text: 'In September, we go back to school.' },
          { img: 'images/kids/months/october.jpg',   text: 'In October, we pick pumpkins.' },
          { img: 'images/kids/months/november.jpg',  text: 'In November, we eat Thanksgiving dinner.' },
          { img: 'images/kids/months/december.jpg',  text: 'In December, we decorate the tree.' }
        ]
      },
      {
        type: 'vocab', title: 'Months and Seasons', extra: true,
        items: [
          { word: 'winter', pic: '❄️', sentence: 'December, January, February' },
          { word: 'spring', pic: '🌷', sentence: 'March, April, May' },
          { word: 'summer', pic: '🏖️', sentence: 'June, July, August' },
          { word: 'fall',   pic: '🍂', sentence: 'September, October, November' }
        ]
      },
      {
        type: 'song', title: 'The Months Song', button: 'Sing it to me',
        lines: [
          'January, February, say them nice and slow,',
          'March and April, springtime starts to show.',
          'May comes next, then June is here,',
          'July brings summer, August brings fun,',
          'September starts school for everyone.',
          'October, November, then December’s cheer,',
          'That’s the end, then we start next year!',
          'Twelve months in a year, and off we go!'
        ]
      },
      {
        type: 'tip', title: 'In + a Month',
        html: 'Use <b>in</b> with a month: <i>“<b>In</b> July, it’s hot.”</i> <i>“School starts <b>in</b> September.”</i><br>' +
              '🎂 <i>“When is your birthday?”</i> — <i>“It’s <b>in May</b>.”</i><br>' +
              'January is the <b>first</b> month. December is the <b>last</b> month.<br>' +
              'February comes <b>after</b> January. June comes <b>before</b> July.'
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'Months always start with a <b>BIG letter</b>: <b>M</b>arch, <b>O</b>ctober.<br>' +
              'Short names on a calendar: <b>Jan., Feb., Aug., Sept., Oct., Nov., Dec.</b><br>' +
              '🇺🇸 Americans write the <b>month first</b>: <b>5/9</b> is <b>May 9</b>, and we say <i>“May ninth.”</i>'
      }
    ],
    /* every practice picks this many at random, so each time is a little different */
    practice: { choice: 4, fill: 1, order: 2, spell: 1 },
    exercises: [
      { type: 'choice', q: 'How many months are in a year?', options: ['twelve', 'ten', 'seven'], answer: 'twelve' },
      { type: 'choice', q: 'What is the first month of the year?', options: ['January', 'December', 'May'], answer: 'January', answerSay: 'January' },
      { type: 'choice', q: 'What is the last month of the year?', options: ['December', 'October', 'January'], answer: 'December', answerSay: 'December' },
      { type: 'choice', q: 'What month comes after March?', options: ['April', 'February', 'August'], answer: 'April', answerSay: 'April' },
      { type: 'choice', q: 'What month comes after July?', options: ['August', 'June', 'October'], answer: 'August', answerSay: 'August' },
      { type: 'choice', q: 'What month comes before June?', options: ['May', 'July', 'March'], answer: 'May', answerSay: 'May' },
      { type: 'choice', q: 'What month comes before October?', options: ['September', 'November', 'April'], answer: 'September', answerSay: 'September' },
      { type: 'choice', q: 'What month is between January and March?', options: ['February', 'April', 'December'], answer: 'February', answerSay: 'February' },
      { type: 'choice', q: 'Which month is in summer?', options: ['July', 'January', 'November'], answer: 'July', answerSay: 'July' },
      { type: 'choice', q: 'Which month is in winter?', options: ['January', 'June', 'May'], answer: 'January', answerSay: 'January' },
      { type: 'fill', pic: '🎂', sentence: 'My birthday is ___ May.', options: ['in', 'on', 'at'], answer: 'in' },
      { type: 'fill', pic: '🎒', sentence: 'We go back to school ___ September.', options: ['in', 'on', 'to'], answer: 'in' },
      { type: 'order', title: 'Put the months in order', words: ['January', 'February', 'March', 'April'] },
      { type: 'order', title: 'Put the months in order', words: ['May', 'June', 'July', 'August'] },
      { type: 'order', title: 'Put the months in order', words: ['September', 'October', 'November', 'December'] },
      { type: 'order', words: ['January', 'is', 'the', 'first', 'month.'] },
      { type: 'order', words: ['When', 'is', 'your', 'birthday?'] },
      { type: 'order', words: ['A', 'year', 'has', 'twelve', 'months.'] },
      { type: 'spell', word: 'May', svg: EO.monthSVG(5), extra: 2 },
      { type: 'spell', word: 'June', svg: EO.monthSVG(6), extra: 1 },
      { type: 'spell', word: 'July', svg: EO.monthSVG(7), extra: 1 },
      { type: 'match', title: 'Match the month to its season', pairs: [['January', 'winter ❄️'], ['April', 'spring 🌷'], ['July', 'summer 🏖️'], ['October', 'fall 🍂']] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'feelings', title: 'Feelings', icon: '😊', character: 'zara', level: 'Starter',
    video: null,
    intro: "How do you feel today? Happy? Sleepy? Let’s learn feelings words!",
    sections: [
      {
        type: 'vocab', title: 'How Do You Feel?',
        items: [
          { word: 'happy',     pic: '😀', sentence: 'I feel happy!' },
          { word: 'sad',       pic: '😢', sentence: 'He feels sad.' },
          { word: 'angry',     pic: '😠', sentence: 'She is angry.' },
          { word: 'scared',    pic: '😨', sentence: 'I’m scared of the dark.' },
          { word: 'tired',     pic: '😴', sentence: 'I’m tired. Good night!' },
          { word: 'hungry',    pic: '😋', sentence: 'I’m hungry. Let’s eat!' },
          { word: 'surprised', pic: '😲', sentence: 'Wow! I’m surprised!' },
          { word: 'excited',   pic: '🤩', sentence: 'I’m excited for my birthday!' },
          { word: 'sick',      pic: '🤒', sentence: 'I’m sick. I have a cold.' },
          { word: 'silly',     pic: '🤪', sentence: 'Rory is so silly!' }
        ]
      },
      {
        type: 'dialogue', title: 'How Are You Feeling?',
        lines: [
          { who: 'zara',  text: 'Hi, Rory! How are you feeling today?' },
          { who: 'rory',  text: 'I feel sad. I lost my ball.' },
          { who: 'zara',  text: 'Oh no! Let’s look for it together.' },
          { who: 'rory',  text: 'Look! There it is! Now I feel happy!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'You get a big present! 🎁 You feel…', options: ['excited 🤩', 'sad 😢', 'tired 😴'], answer: 'excited 🤩' },
      { type: 'choice', q: 'It’s time for bed. You feel…', options: ['tired 😴', 'hungry 😋', 'angry 😠'], answer: 'tired 😴' },
      { type: 'fill', pic: '😋🍕', sentence: 'I’m ___. Let’s eat!', options: ['hungry', 'scared', 'sick'], answer: 'hungry' },
      { type: 'match', title: 'Match the face', pairs: [['😀', 'happy'], ['😢', 'sad'], ['😨', 'scared'], ['😲', 'surprised']] },
      { type: 'order', title: 'Build the question', words: ['How', 'do', 'you', 'feel?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'school', title: 'At School', icon: '🏫', character: 'max', level: 'Starter',
    video: null,
    intro: "Time for school! Let’s learn the things in our classroom.",
    sections: [
      {
        type: 'vocab', title: 'In My Backpack',
        items: [
          { word: 'backpack', pic: '🎒', sentence: 'My backpack is heavy.' },
          { word: 'book',     pic: '📕', sentence: 'Open your book, please.' },
          { word: 'pencil',   pic: '✏️', sentence: 'I write with a pencil.' },
          { word: 'eraser',   svg: EO.ERASER_SVG, sentence: 'Oops! I need an eraser.' },
          { word: 'crayons',  pic: '🖍️', sentence: 'I color with crayons.' },
          { word: 'scissors', pic: '✂️', sentence: 'Cut the paper with scissors.' },
          { word: 'ruler',    pic: '📏', sentence: 'Draw a line with a ruler.' },
          { word: 'notebook', pic: '📓', sentence: 'Write in your notebook.' },
          { word: 'teacher',  pic: '🧑‍🏫', sentence: 'My teacher is nice.' },
          { word: 'desk',     pic: '🪑', sentence: 'Sit at your desk.' }
        ]
      },
      {
        type: 'tip', title: 'American School Words',
        html: 'In America we say <b>eraser</b> (not rubber) and <b>backpack</b>.<br>' +
              'Kids go to <b>kindergarten</b>, then <b>first grade</b>, <b>second grade</b>… Play time outside is <b>recess</b>!'
      },
      {
        type: 'tip', title: 'Classroom Phrases',
        html: '<i>“Can I go to the bathroom, please?”</i> 🚻 &nbsp; <i>“Can I borrow a pencil?”</i> ✏️ &nbsp; <i>“I don’t understand.”</i> 🤔 &nbsp; <i>“Can you help me, please?”</i> 🙋'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Oops! A mistake! What do you need?', options: ['an eraser', 'a backpack', 'scissors'], answer: 'an eraser' },
      { type: 'choice', q: 'What do you cut paper with?', options: ['✂️ scissors', '📏 a ruler', '🖍️ crayons'], answer: '✂️ scissors' },
      { type: 'fill', pic: '✏️', sentence: 'Can I ___ a pencil, please?', options: ['borrow', 'eat', 'wear'], answer: 'borrow' },
      { type: 'spell', word: 'book', pic: '📕', extra: 1 },
      { type: 'order', title: 'Build the sentence', words: ['Open', 'your', 'book,', 'please'] }
    ]
  },

  /* ================== STAGE 3 · Explorer ================== */
  {
    id: 'numbers-100', title: 'Numbers 11–100', icon: '💯', character: 'max', level: 'Explorer',
    video: null,
    intro: "You can count to ten. Now let’s count all the way to one hundred!",
    sections: [
      {
        type: 'vocab', title: 'Eleven to Twenty',
        items: [
          { word: 'eleven',    svg: EO.numSVG(11, '#FF6B6B'), sentence: 'Eleven players on a soccer team. ⚽' },
          { word: 'twelve',    svg: EO.numSVG(12, '#E17055'), sentence: 'Twelve eggs in a carton. 🥚' },
          { word: 'thirteen',  svg: EO.numSVG(13, '#FDCB6E'), sentence: 'thir-TEEN' },
          { word: 'fourteen',  svg: EO.numSVG(14, '#00B894'), sentence: 'four-TEEN' },
          { word: 'fifteen',   svg: EO.numSVG(15, '#00CEC9'), sentence: 'fif-TEEN' },
          { word: 'sixteen',   svg: EO.numSVG(16, '#0984E3'), sentence: 'six-TEEN' },
          { word: 'seventeen', svg: EO.numSVG(17, '#6C5CE7'), sentence: 'seven-TEEN' },
          { word: 'eighteen',  svg: EO.numSVG(18, '#A29BFE'), sentence: 'eigh-TEEN' },
          { word: 'nineteen',  svg: EO.numSVG(19, '#FD79A8'), sentence: 'nine-TEEN' },
          { word: 'twenty',    svg: EO.numSVG(20, '#E84393'), sentence: 'Twenty fingers and toes! 🖐️🖐️🦶🦶' }
        ]
      },
      {
        type: 'vocab', title: 'Count by Tens',
        items: [
          { word: 'thirty',      svg: EO.numSVG(30, '#FF6B6B'), sentence: 'THIR-ty' },
          { word: 'forty',       svg: EO.numSVG(40, '#E17055'), sentence: 'No “u”! four → forty' },
          { word: 'fifty',       svg: EO.numSVG(50, '#00B894'), sentence: 'There are fifty states in the U.S.A. 🇺🇸' },
          { word: 'sixty',       svg: EO.numSVG(60, '#00CEC9'), sentence: 'Sixty minutes in an hour. ⏰' },
          { word: 'seventy',     svg: EO.numSVG(70, '#0984E3'), sentence: 'SEV-en-ty' },
          { word: 'eighty',      svg: EO.numSVG(80, '#6C5CE7'), sentence: 'EIGH-ty' },
          { word: 'ninety',      svg: EO.numSVG(90, '#A29BFE'), sentence: 'NINE-ty' },
          { word: 'one hundred', svg: EO.numSVG(100, '#FD79A8'), sentence: 'One hundred! 💯' }
        ]
      },
      {
        type: 'tip', title: 'Max’s Number Tips',
        html: '<b>13</b> thir<b>TEEN</b> 🆚 <b>30</b> <b>THIR</b>ty — listen for the strong part!<br>' +
              'Put the numbers together: <b>21</b> = twenty-one, <b>35</b> = thirty-five, <b>99</b> = ninety-nine.<br>' +
              '🇺🇸 Americans say <b>“one hundred”</b> or <b>“a hundred.”</b>'
      },
      {
        type: 'song', title: 'Count by Tens',
        lines: ['Ten, twenty, thirty, forty,', 'Count with me — it’s easy, shorty!', 'Fifty, sixty, seventy, eighty,', 'Ninety, one hundred — oh, we’re mighty!']
      }
    ],
    exercises: [
      { type: 'listen', say: 'thirteen', answer: '13', options: ['13', '30', '3'] },
      { type: 'listen', say: 'forty', answer: '40', options: ['14', '40', '4'] },
      { type: 'choice', q: '10 + 5 = ?', options: ['fifteen', 'fifty', 'five'], answer: 'fifteen' },
      { type: 'choice', q: 'ten, twenty, thirty, ___', options: ['forty', 'fourteen', 'fifty'], answer: 'forty' },
      { type: 'match', title: 'Match the number to the word', pairs: [['20', 'twenty'], ['50', 'fifty'], ['70', 'seventy'], ['100', 'one hundred']] },
      { type: 'spell', word: 'forty', svg: EO.numSVG(40, '#E17055'), extra: 1 }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'toys', title: 'Toys & Play', icon: '🧸', character: 'zara', level: 'Explorer',
    video: null,
    intro: "I love to build things! What do YOU like to play with? Let’s learn toy words.",
    sections: [
      {
        type: 'vocab', title: 'My Toys',
        items: [
          { word: 'ball',       pic: '⚽', sentence: 'Kick the ball!' },
          { word: 'teddy bear', pic: '🧸', sentence: 'I hug my teddy bear.' },
          { word: 'kite',       pic: '🪁', sentence: 'My kite flies high.' },
          { word: 'blocks',     pic: '🧱', sentence: 'I build a tower with blocks.' },
          { word: 'robot',      pic: '🤖', sentence: 'My robot can walk.' },
          { word: 'yo-yo',      pic: '🪀', sentence: 'Up and down goes the yo-yo.' },
          { word: 'puzzle',     pic: '🧩', sentence: 'This puzzle is hard!' },
          { word: 'toy car',    pic: '🚗', sentence: 'Vroom! My toy car is fast.' },
          { word: 'bike',       pic: '🚲', sentence: 'I ride my bike to the park.' },
          { word: 'video game', pic: '🎮', sentence: 'Let’s play a video game!' }
        ]
      },
      {
        type: 'tip', title: 'I Like… / I Don’t Like…',
        html: '👍 <i>“I <b>like</b> puzzles.”</i> &nbsp; 👎 <i>“I <b>don’t like</b> spiders.”</i><br>' +
              '❓ <i>“<b>Do you like</b> robots?”</i> — <i>“Yes, I do!”</i> / <i>“No, I don’t.”</i><br>' +
              'Ask a friend: <i>“Do you want to play?”</i> 🤝'
      },
      {
        type: 'dialogue', title: 'Let’s Play!',
        lines: [
          { who: 'zara', text: 'Hi, Max! Do you want to play?' },
          { who: 'max',  text: 'Sure! Do you like puzzles?' },
          { who: 'zara', text: 'No, I don’t. I like blocks! I can build a castle.' },
          { who: 'max',  text: 'Cool! I like blocks too. Let’s build together!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Do you like kites? 👍', options: ['Yes, I do!', 'Yes, I like.', 'Yes, I am.'], answer: 'Yes, I do!' },
      { type: 'fill', pic: '🕷️👎', sentence: 'I ___ like spiders.', options: ['don’t', 'doesn’t', 'not'], answer: 'don’t' },
      { type: 'fill', pic: '🧩👍', sentence: 'I ___ puzzles.', options: ['like', 'likes', 'liking'], answer: 'like' },
      { type: 'match', title: 'Match the toys', pairs: [['🪁', 'kite'], ['🤖', 'robot'], ['🧸', 'teddy bear'], ['🚲', 'bike']] },
      { type: 'spell', word: 'ball', pic: '⚽', extra: 2 },
      { type: 'order', title: 'Build the question', words: ['Do', 'you', 'want', 'to', 'play?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'house', title: 'My House', icon: '🏠', character: 'jelly', level: 'Explorer',
    video: null,
    intro: "Welcome to my house! Let’s walk through the rooms together.",
    sections: [
      {
        type: 'vocab', title: 'Rooms and Places',
        items: [
          { word: 'bedroom',     pic: '🛏️', sentence: 'I sleep in my bedroom.' },
          { word: 'bathroom',    pic: '🛁', sentence: 'I take a bath in the bathroom.' },
          { word: 'kitchen',     pic: '🍳', sentence: 'Dad cooks in the kitchen.' },
          { word: 'living room', pic: '🛋️', sentence: 'We watch TV in the living room.' },
          { word: 'dining room', pic: '🍽️', sentence: 'We eat dinner in the dining room.' },
          { word: 'yard',        pic: '🌳', sentence: 'I play in the backyard.' },
          { word: 'garage',      pic: '🚙', sentence: 'The car is in the garage.' },
          { word: 'door',        pic: '🚪', sentence: 'Please close the door.' },
          { word: 'window',      pic: '🪟', sentence: 'Look out the window!' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'In America, the grass around a house is the <b>yard</b> 🌳 — the <b>front yard</b> and the <b>backyard</b>.<br>' +
              'Need the toilet? Ask politely: <i>“Where’s the <b>bathroom</b>, please?”</i> 🚻<br>' +
              'Many families live in a <b>house</b> 🏠 or an <b>apartment</b> 🏢.'
      },
      {
        type: 'song', title: 'Room Rhyme',
        lines: ['In the kitchen, we cook and eat,', 'In the bedroom, I rest my feet,', 'In the bathroom, splash, splash, splash,', 'In the yard, I run and dash!']
      }
    ],
    exercises: [
      { type: 'choice', q: 'Where do you sleep? 😴', options: ['in the bedroom', 'in the garage', 'in the kitchen'], answer: 'in the bedroom' },
      { type: 'choice', q: 'Where is the car? 🚙', options: ['in the garage', 'in the bathroom', 'in the bedroom'], answer: 'in the garage' },
      { type: 'fill', pic: '🍳', sentence: 'We cook in the ___.', options: ['kitchen', 'yard', 'bedroom'], answer: 'kitchen' },
      { type: 'match', title: 'Match the room', pairs: [['🛁', 'bathroom'], ['🛋️', 'living room'], ['🌳', 'yard'], ['🍽️', 'dining room']] },
      { type: 'order', title: 'Ask politely', words: ['Where’s', 'the', 'bathroom,', 'please?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'actions', title: 'I Can Move! (Action Words)', icon: '🏃', character: 'rory', level: 'Explorer',
    video: null,
    intro: "ROAR! I can run and I can jump! What can you do? Let’s learn action words.",
    sections: [
      {
        type: 'vocab', title: 'Action Words',
        items: [
          { word: 'run',         pic: '🏃', sentence: 'I can run fast!' },
          { word: 'jump',        pic: '🦘', sentence: 'A kangaroo can jump high.' },
          { word: 'swim',        pic: '🏊', sentence: 'I can swim in the pool.' },
          { word: 'dance',       pic: '💃', sentence: 'Let’s dance to the music!' },
          { word: 'sing',        pic: '🎤', sentence: 'I can sing a song.' },
          { word: 'climb',       pic: '🧗', sentence: 'She can climb the wall.' },
          { word: 'ride a bike', pic: '🚴', sentence: 'I can ride a bike.' },
          { word: 'read',        pic: '📖', sentence: 'I can read a book.' },
          { word: 'draw',        pic: '🖍️', sentence: 'I can draw a dinosaur!' },
          { word: 'fly',         pic: '🦅', sentence: 'Birds can fly. I can’t fly!' }
        ]
      },
      {
        type: 'tip', title: 'Can and Can’t',
        html: '👍 <i>“I <b>can</b> swim.”</i> &nbsp; 👎 <i>“I <b>can’t</b> fly.”</i> (can’t = cannot)<br>' +
              '❓ <i>“<b>Can you</b> jump?”</i> — <i>“Yes, I can!”</i> / <i>“No, I can’t.”</i><br>' +
              'Rory says: <i>“I can run, but I can’t swim!”</i> 🦖'
      },
      {
        type: 'dialogue', title: 'What Can You Do?',
        lines: [
          { who: 'rory',  text: 'Jelly, can you swim?' },
          { who: 'jelly', text: 'Yes, I can! I live in the ocean!' },
          { who: 'rory',  text: 'Can you run?' },
          { who: 'jelly', text: 'No, I can’t. I don’t have legs! Can you swim, Rory?' },
          { who: 'rory',  text: 'No, I can’t. But I can jump! Look!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Can a fish swim? 🐟', options: ['Yes, it can.', 'No, it can’t.'], answer: 'Yes, it can.' },
      { type: 'choice', q: 'Can a dog fly? 🐶', options: ['No, it can’t.', 'Yes, it can.'], answer: 'No, it can’t.' },
      { type: 'fill', pic: '🚴👍', sentence: 'I ___ ride a bike.', options: ['can', 'can’t', 'am'], answer: 'can' },
      { type: 'match', title: 'Match the action', pairs: [['🏊', 'swim'], ['💃', 'dance'], ['🧗', 'climb'], ['🎤', 'sing']] },
      { type: 'spell', word: 'jump', pic: '🦘', extra: 2 },
      { type: 'order', title: 'Build the sentence', words: ['I', 'can', 'jump', 'high!'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'where-is-it', title: 'Where Is It? (in, on, under)', icon: '📦', character: 'max', level: 'Explorer',
    video: null,
    intro: "Where is my red ball? Help me find it! Let’s learn in, on, under and more.",
    sections: [
      {
        type: 'vocab', title: 'Where Is the Ball?',
        items: [
          { word: 'in',          svg: EO.whereSVG.in,             sentence: 'The ball is in the box.' },
          { word: 'on',          svg: EO.whereSVG.on,             sentence: 'The ball is on the box.' },
          { word: 'under',       svg: EO.whereSVG.under,          sentence: 'The ball is under the table.' },
          { word: 'next to',     svg: EO.whereSVG['next to'],     sentence: 'The ball is next to the box.' },
          { word: 'behind',      svg: EO.whereSVG.behind,         sentence: 'The ball is behind the box.' },
          { word: 'in front of', svg: EO.whereSVG['in front of'], sentence: 'The ball is in front of the box.' }
        ]
      },
      {
        type: 'tip', title: 'Ask and Answer',
        html: '❓ <i>“<b>Where is</b> the cat?”</i> — <i>“<b>It’s under</b> the bed.”</i> 🐱🛏️<br>' +
              '❓ <i>“<b>Where are</b> my shoes?”</i> — <i>“<b>They’re next to</b> the door.”</i> 👟🚪'
      },
      {
        type: 'dialogue', title: 'Lost and Found',
        lines: [
          { who: 'max',  text: 'Zara, where is my backpack?' },
          { who: 'zara', text: 'Is it under your bed?' },
          { who: 'max',  text: 'No, it isn’t.' },
          { who: 'zara', text: 'Look! It’s behind the door!' },
          { who: 'max',  text: 'Yay! Thank you, Zara!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', pic: EO.svgPic(EO.whereSVG.under), q: 'Where is the ball?', options: ['under the table', 'on the table', 'in the table'], answer: 'under the table' },
      { type: 'choice', pic: EO.svgPic(EO.whereSVG.in), q: 'Where is the ball?', options: ['in the box', 'next to the box', 'under the box'], answer: 'in the box' },
      { type: 'choice', pic: EO.svgPic(EO.whereSVG['next to']), q: 'Where is the ball?', options: ['next to the box', 'on the box', 'in the box'], answer: 'next to the box' },
      { type: 'fill', pic: '🐱🛏️', sentence: 'The cat is ___ the bed. (It’s hiding below it!)', options: ['under', 'on', 'in'], answer: 'under' },
      { type: 'order', title: 'Build the answer', words: ['It’s', 'on', 'the', 'box.'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'calendar', title: 'Days, Months & Holidays', icon: '📅', character: 'jelly', level: 'Explorer',
    video: null, autoMode: 'text',
    intro: "What day is it today? Let’s learn the days, the months, and fun American holidays!",
    sections: [
      {
        type: 'vocab', title: 'Days of the Week',
        items: [
          { word: 'Sunday',    svg: EO.calSVG('SUN', '#FF6B6B'), sentence: 'On Sunday, I rest with my family.' },
          { word: 'Monday',    svg: EO.calSVG('MON', '#E17055'), sentence: 'On Monday, I go to school.' },
          { word: 'Tuesday',   svg: EO.calSVG('TUE', '#E1A800'), sentence: 'On Tuesday, I have art class.' },
          { word: 'Wednesday', svg: EO.calSVG('WED', '#00B894'), sentence: 'Wednesday — say “WENZ-day.”' },
          { word: 'Thursday',  svg: EO.calSVG('THU', '#0984E3'), sentence: 'On Thursday, I go swimming.' },
          { word: 'Friday',    svg: EO.calSVG('FRI', '#6C5CE7'), sentence: 'Friday is pizza night! 🍕' },
          { word: 'Saturday',  svg: EO.calSVG('SAT', '#E84393'), sentence: 'On Saturday, I play in the park.' }
        ]
      },
      {
        type: 'vocab', title: 'Months of the Year',
        items: [
          { word: 'January',   pic: '⛄', sentence: 'A new year begins!' },
          { word: 'February',  pic: '💝', sentence: 'The shortest month.' },
          { word: 'March',     pic: '🍀', sentence: 'Spring starts in March.' },
          { word: 'April',     pic: '🌧️', sentence: 'April showers bring May flowers.' },
          { word: 'May',       pic: '🌷', sentence: 'Flowers grow in May.' },
          { word: 'June',      pic: '☀️', sentence: 'School is out! Summer vacation!' },
          { word: 'July',      pic: '🎆', sentence: 'Fireworks on July 4th!' },
          { word: 'August',    pic: '🏖️', sentence: 'A hot month for the beach.' },
          { word: 'September', pic: '🎒', sentence: 'Back to school!' },
          { word: 'October',   pic: '🎃', sentence: 'Pumpkins and falling leaves!' },
          { word: 'November',  pic: '🦃', sentence: 'Thanksgiving dinner!' },
          { word: 'December',  pic: '🎄', sentence: 'Winter holidays!' }
        ]
      },
      {
        type: 'vocab', title: 'American Holidays',
        items: [
          { word: 'New Year’s Day',    pic: '🎉', sentence: 'January 1st — Happy New Year!' },
          { word: 'Valentine’s Day',   pic: '💌', sentence: 'February 14th — give a card to a friend.' },
          { word: 'Fourth of July',    pic: '🎆', sentence: 'July 4th — America’s birthday! Fireworks!' },
          { word: 'Halloween',         pic: '🎃', sentence: 'October 31st — trick or treat!' },
          { word: 'Thanksgiving',      pic: '🦃', sentence: 'In November — turkey and pumpkin pie with family.' },
          { word: 'Christmas',         pic: '🎄', sentence: 'December 25th — presents under the tree.' }
        ]
      },
      {
        type: 'tip', title: 'Calendar Tips',
        html: 'Days and months always start with a <b>BIG letter</b>: <b>M</b>onday, <b>J</b>uly.<br>' +
              '🇺🇸 Americans write the <b>month first</b>: <b>7/4</b> = July 4th. We say <i>“July fourth.”</i><br>' +
              '❓ <i>“What day is it today?”</i> — <i>“It’s Friday!”</i> &nbsp; ❓ <i>“When is your birthday?”</i> — <i>“It’s in May.”</i> 🎂'
      },
      {
        type: 'song', title: 'The Days Song',
        lines: ['Sunday, Monday, Tuesday too,', 'Wednesday, Thursday — just for you!', 'Friday, Saturday, that’s the end,', 'Seven days — let’s sing again!']
      }
    ],
    exercises: [
      { type: 'choice', q: 'What day comes after Monday?', options: ['Tuesday', 'Sunday', 'Friday'], answer: 'Tuesday' },
      { type: 'choice', q: 'When is Halloween? 🎃', options: ['October 31st', 'July 4th', 'December 25th'], answer: 'October 31st' },
      { type: 'fill', sentence: 'Today is ___. Tomorrow is Saturday.', options: ['Friday', 'Sunday', 'Monday'], answer: 'Friday' },
      { type: 'choice', q: 'In America, the date 7/4 means…', options: ['July 4th', 'April 7th'], answer: 'July 4th' },
      { type: 'match', title: 'Match the holiday', pairs: [['🦃', 'Thanksgiving'], ['🎃', 'Halloween'], ['🎄', 'Christmas'], ['🎆', 'Fourth of July']] },
      { type: 'order', title: 'Build the question', words: ['What', 'day', 'is', 'it', 'today?'] }
    ]
  },

  /* ================== STAGE 4 · Reading ================== */
  {
    id: 'stories', title: 'Story Time: Picture Stories', icon: '📚', character: 'rory', level: 'Reading',
    video: null,
    intro: "Let’s read short stories together! Tap a page to hear it, or press the button to hear the whole story.",
    sections: [
      {
        type: 'vocab', title: 'Story Words',
        items: [
          { word: 'park',       pic: '🏞️', sentence: 'Rory goes to the park.' },
          { word: 'nest',       pic: '🪺', sentence: 'He sees a big nest.' },
          { word: 'egg',        pic: '🥚', sentence: 'There is a blue egg.' },
          { word: 'beach',      pic: '🏖️', sentence: 'Jelly Jo is at the beach.' },
          { word: 'shell',      pic: '🐚', sentence: 'She finds a pink shell.' },
          { word: 'wave',       pic: '🌊', sentence: 'A big wave comes.' },
          { word: 'hammer',     pic: '🔨', sentence: 'Zara has a hammer.' },
          { word: 'puppy',      pic: '🐶', sentence: 'A puppy comes to see.' }
        ]
      },
      {
        type: 'story', title: 'Rory Finds an Egg',
        pages: [
          { pic: '🦖🌳', text: 'Rory goes to the park.' },
          { pic: '🪺',   text: 'He sees a big nest.' },
          { pic: '🥚',   text: 'In the nest, there is a blue egg.' },
          { pic: '🐣',   text: 'Crack! A baby bird comes out.' },
          { pic: '👋',   text: 'Rory says, “Hello, little bird!”' }
        ]
      },
      {
        type: 'story', title: 'Jelly Jo at the Beach',
        pages: [
          { pic: '🏖️', text: 'Jelly Jo is at the beach.' },
          { pic: '🐚', text: 'She finds a pink shell.' },
          { pic: '🏰', text: 'She makes a sandcastle.' },
          { pic: '🌊', text: 'Oh no! A big wave comes.' },
          { pic: '😂', text: 'The sandcastle is gone. Jelly Jo laughs.' }
        ]
      },
      {
        type: 'story', title: 'Max and Zara Build a House',
        pages: [
          { pic: '🧱', text: 'Max has red blocks.' },
          { pic: '🔨', text: 'Zara has a hammer.' },
          { pic: '🏠', text: 'They build a little house.' },
          { pic: '🐶', text: 'A puppy comes to see.' },
          { pic: '❤️', text: 'Now the puppy has a home!' }
        ]
      },
      {
        type: 'tip', title: 'Reading Tips',
        html: 'Move your finger under each word as you read. 👉<br>' +
              'A sentence starts with a <b>big letter</b> and ends with a period <b>( . )</b> or an exclamation point <b>( ! )</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Rory Finds an Egg: What color is the egg? 🥚', options: ['blue', 'red', 'green'], answer: 'blue' },
      { type: 'choice', q: 'What comes out of the egg?', options: ['a baby bird 🐣', 'a fish 🐟', 'a puppy 🐶'], answer: 'a baby bird 🐣' },
      { type: 'choice', q: 'Where is Jelly Jo?', options: ['at the beach', 'at school', 'at the park'], answer: 'at the beach' },
      { type: 'fill', pic: '🐚', sentence: 'She finds a pink ___.', options: ['shell', 'egg', 'hat'], answer: 'shell' },
      { type: 'choice', q: 'What happens to the sandcastle? 🌊', options: ['It is gone.', 'It gets bigger.', 'It flies away.'], answer: 'It is gone.' },
      { type: 'choice', q: 'Who comes to see the little house?', options: ['a puppy', 'a cat', 'a bird'], answer: 'a puppy' },
      { type: 'order', title: 'Build the sentence', words: ['Max', 'has', 'red', 'blocks.'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Stage 6: decodable stories — kids read them with their new phonics */
  {
    id: 'read-it', title: 'Read It Yourself! Phonics Stories', icon: '📗', character: 'zara', level: 'Reading',
    video: null,
    intro: "You know your sounds — now read a story all by yourself! Tap a page if you need help.",
    sections: [
      {
        type: 'vocab', title: 'Words You Can Sound Out',
        items: [
          { word: 'ship',  pic: '🚢', sentence: 'sh + i + p = ship' },
          { word: 'net',   pic: '🥅', sentence: 'n + e + t = net' },
          { word: 'fish',  pic: '🐟', sentence: 'f + i + sh = fish' },
          { word: 'train', pic: '🚆', sentence: 'tr + ai + n = train' },
          { word: 'goat',  pic: '🐐', sentence: 'g + oa + t = goat' },
          { word: 'coat',  pic: '🧥', sentence: 'c + oa + t = coat' },
          { word: 'kite',  pic: '🪁', sentence: 'k + i_e + t = kite' },
          { word: 'tree',  pic: '🌳', sentence: 'tr + ee = tree' }
        ]
      },
      {
        type: 'story', title: 'Max and the Fish',
        pages: [
          { pic: '🚢', text: 'Max is on a ship.' },
          { pic: '🥅', text: 'He has a big net.' },
          { pic: '🐟', text: 'Splash! He gets a fish.' },
          { pic: '🔴', text: 'The fish is red and fat.' },
          { pic: '🌊', text: 'Max lets the fish swim back.' }
        ]
      },
      {
        type: 'story', title: 'A Goat on the Train',
        pages: [
          { pic: '🚆', text: 'Jelly Jo is on a train.' },
          { pic: '🌧️', text: 'Drip, drip. It is a rainy day.' },
          { pic: '🐐', text: 'She sees a goat in a coat!' },
          { pic: '👋', text: 'The goat waves at Jelly Jo.' },
          { pic: '😄', text: 'Jelly Jo waves back and smiles.' }
        ]
      },
      {
        type: 'story', title: 'Rory’s Kite',
        pages: [
          { pic: '🪁', text: 'Rory has a red kite.' },
          { pic: '💨', text: 'The wind is strong. Up, up it goes!' },
          { pic: '🌳', text: 'Oh no! The kite is stuck in a tree.' },
          { pic: '🚀', text: 'Zara flies up with her jetpack. She helps.' },
          { pic: '🎉', text: 'Now Rory and Zara fly the kite.' }
        ]
      },
      {
        type: 'tip', title: 'How to Read a New Word',
        html: '1. Look for the teams: <b>sh, ch, th, ee, oa, ai</b>.<br>2. Say each sound: <b>g – oa – t</b>.<br>3. Push the sounds together fast: <b>goat</b>! 🐐<br>Still stuck? Tap the page to hear it.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Max and the Fish: Where is Max?', options: ['on a ship 🚢', 'on a train 🚆', 'in a tree 🌳'], answer: 'on a ship 🚢' },
      { type: 'choice', q: 'What color is the fish?', options: ['red', 'blue', 'green'], answer: 'red' },
      { type: 'fill', pic: '🐐🧥', sentence: 'She sees a goat in a ___!', options: ['coat', 'boat', 'cake'], answer: 'coat' },
      { type: 'choice', q: 'What is the weather on the train day?', options: ['rainy 🌧️', 'sunny ☀️', 'snowy ❄️'], answer: 'rainy 🌧️' },
      { type: 'choice', q: 'Where is the kite stuck?', options: ['in a tree', 'on a ship', 'in the sea'], answer: 'in a tree' },
      { type: 'choice', q: 'Who helps Rory?', options: ['Zara', 'Max', 'the goat'], answer: 'Zara' },
      { type: 'order', title: 'Read and build the sentence', words: ['Max', 'has', 'a', 'big', 'net.'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Stage 7: more decodable stories (Magic E, blends, sh/ch/th, Bossy R) */
  {
    id: 'read-it-2', title: 'Read It Yourself! 2', icon: '📘', character: 'jelly', level: 'Reading',
    video: null,
    intro: "Three new stories with Magic E, blends, and Bossy R words. Try to read every page before you tap it!",
    sections: [
      {
        type: 'vocab', title: 'Words You Can Sound Out',
        items: [
          { word: 'farm',   pic: '🚜', sentence: 'f + ar + m = farm' },
          { word: 'horse',  pic: '🐴', sentence: 'h + or + se = horse' },
          { word: 'shirt',  pic: '👕', sentence: 'sh + ir + t = shirt' },
          { word: 'cake',   pic: '🎂', sentence: 'c + a_e + k = cake' },
          { word: 'plate',  pic: '🍽️', sentence: 'pl + a_e + t = plate' },
          { word: 'storm',  pic: '⛈️', sentence: 'st + or + m = storm' },
          { word: 'nurse',  pic: '🧑‍⚕️', sentence: 'n + ur + se = nurse' },
          { word: 'smile',  pic: '😄', sentence: 'sm + i_e + l = smile' }
        ]
      },
      {
        type: 'story', title: 'A Day at the Farm',
        pages: [
          { pic: '🚜', text: 'Max and Zara go to a big farm.' },
          { pic: '🐴', text: 'They see a brown horse in the barn.' },
          { pic: '🐑', text: 'Three sheep eat green grass.' },
          { pic: '🌽', text: 'Max picks corn for lunch.' },
          { pic: '😄', text: 'What a fun day on the farm!' }
        ]
      },
      {
        type: 'story', title: 'The Cake Mistake',
        pages: [
          { pic: '🎂', text: 'Jelly Jo makes a cake for Rory.' },
          { pic: '🍽️', text: 'She sets it on a big plate.' },
          { pic: '🐶', text: 'Oh no! A pup jumps up on the table.' },
          { pic: '😮', text: 'The pup eats a bite of the cake.' },
          { pic: '🦖', text: 'Rory just smiles. “I like cake with a bite in it!”' }
        ]
      },
      {
        type: 'story', title: 'Storm at the Park',
        pages: [
          { pic: '⛈️', text: 'Dark clouds fill the sky. A storm is here!' },
          { pic: '🏃', text: 'Rory and Max run to the slide to hide.' },
          { pic: '👕', text: 'Max gets mud on his shirt.' },
          { pic: '🌈', text: 'Then the sun comes back. Look, a rainbow!' },
          { pic: '⭐', text: 'At night, the first star shines in the sky.' }
        ]
      },
      {
        type: 'tip', title: 'Be a Reading Detective',
        html: '🔎 Look for word clues: <b>Magic E</b> (cake, smile), <b>blends</b> (storm, plate), <b>sh, ch, th</b> (shirt, sheep) and <b>Bossy R</b> (farm, horse, nurse).<br>Read the page by yourself first. Then tap it to check!'
      }
    ],
    exercises: [
      { type: 'choice', q: 'A Day at the Farm: What animal is in the barn?', options: ['a horse 🐴', 'a cow 🐮', 'a pig 🐷'], answer: 'a horse 🐴' },
      { type: 'choice', q: 'What does Max pick for lunch?', options: ['corn', 'cake', 'grapes'], answer: 'corn' },
      { type: 'choice', q: 'The Cake Mistake: Who eats a bite of the cake?', options: ['a pup', 'Rory', 'Max'], answer: 'a pup' },
      { type: 'fill', pic: '🎂🍽️', sentence: 'She sets it on a big ___.', options: ['plate', 'plane', 'place'], answer: 'plate' },
      { type: 'choice', q: 'Storm at the Park: What does Max get on his shirt?', options: ['mud', 'cake', 'paint'], answer: 'mud' },
      { type: 'choice', q: 'What do they see after the storm?', options: ['a rainbow 🌈', 'a shark 🦈', 'snow ❄️'], answer: 'a rainbow 🌈' },
      { type: 'order', title: 'Read and build the sentence', words: ['Three', 'sheep', 'eat', 'green', 'grass.'] }
    ]
  },
  {
    id: 'read-it-3', title: 'Read It Yourself! 3', icon: '📙', character: 'zara', level: 'Reading',
    video: null,
    intro: "Three stories with longer words! Chop each big word into parts (pic · nic, gar · den), read the parts, then read the whole word.",
    sections: [
      {
        type: 'vocab', title: 'Chop and Read',
        items: [
          { word: 'picnic',    pic: '🧺', sentence: 'pic · nic = picnic' },
          { word: 'blanket',   pic: '🛏️', sentence: 'blan · ket = blanket' },
          { word: 'rabbit',    pic: '🐰', sentence: 'rab · bit = rabbit' },
          { word: 'carrot',    pic: '🥕', sentence: 'car · rot = carrot' },
          { word: 'robot',     pic: '🤖', sentence: 'ro · bot = robot' },
          { word: 'garden',    pic: '🌷', sentence: 'gar · den = garden' },
          { word: 'butterfly', pic: '🦋', sentence: 'but · ter · fly = butterfly' },
          { word: 'sandwich',  pic: '🥪', sentence: 'sand · wich = sandwich' }
        ]
      },
      {
        type: 'story', title: 'The Picnic',
        pages: [
          { pic: '🧺', text: 'Max and Zara pack a picnic basket.' },
          { pic: '🥪', text: 'They have sandwiches, muffins, and a big red apple.' },
          { pic: '🌳', text: 'They sit on a blanket under a tall tree.' },
          { pic: '🐰', text: 'A little rabbit hops up to the blanket.' },
          { pic: '🥕', text: 'Zara gives the rabbit a carrot. Now it is happy!' }
        ]
      },
      {
        type: 'story', title: 'Rory’s Robot',
        pages: [
          { pic: '🔨', text: 'Rory makes a robot in his garage.' },
          { pic: '🤖', text: 'The robot can walk, and it can talk.' },
          { pic: '💥', text: '“Can you dance?” asks Rory. The robot falls down!' },
          { pic: '🔧', text: 'Rory fixes it with a wrench from his toolbox.' },
          { pic: '🎉', text: 'Now the robot can dance. Rory and the robot dance together!' }
        ]
      },
      {
        type: 'story', title: 'The Butterfly Garden',
        pages: [
          { pic: '🌱', text: 'Jelly Jo plants seeds in her garden.' },
          { pic: '💧', text: 'She gives them water every morning.' },
          { pic: '🌸', text: 'Soon, pink and yellow flowers open up.' },
          { pic: '🦋', text: 'Then a butterfly lands on a flower!' },
          { pic: '😄', text: '“Thank you, little garden,” says Jelly Jo with a big smile.' }
        ]
      },
      {
        type: 'tip', title: 'Big Word? Chop It!',
        html: '✂️ Big words are just small parts stuck together.<br>' +
              '1️⃣ Find the vowels: r<b>a</b>bb<b>i</b>t. 2️⃣ Chop between the parts: <b>rab · bit</b>.<br>' +
              '3️⃣ Read each part. 4️⃣ Put them together fast: <b>rabbit</b>!<br>' +
              '🤔 Sounds funny? Chop in a different place: <b>ro · bot</b>, not rob · ot.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'The Picnic: Who hops up to the blanket?', options: ['a rabbit 🐰', 'a robot 🤖', 'a butterfly 🦋'], answer: 'a rabbit 🐰' },
      { type: 'choice', q: 'What does Zara give the rabbit?', options: ['a carrot', 'a sandwich', 'a muffin'], answer: 'a carrot' },
      { type: 'choice', q: 'Rory’s Robot: What can’t the robot do at first?', options: ['dance', 'walk', 'talk'], answer: 'dance' },
      { type: 'fill', pic: '🔧', sentence: 'Rory fixes it with a ___ from his toolbox.', options: ['wrench', 'carrot', 'blanket'], answer: 'wrench' },
      { type: 'choice', q: 'The Butterfly Garden: What does Jelly Jo plant?', options: ['seeds', 'carrots', 'trees'], answer: 'seeds' },
      { type: 'choice', q: 'How do you chop “garden”?', options: ['gar · den', 'ga · rden', 'gard · en'], answer: 'gar · den' },
      { type: 'order', title: 'Read and build the sentence', words: ['A', 'butterfly', 'lands', 'on', 'a', 'flower!'] }
    ]
  }
];
