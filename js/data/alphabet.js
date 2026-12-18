/*
 * The interactive alphabet. American English letter names
 * (note: Z is "zee" in American English, not "zed").
 * `say` is how the speech engine should pronounce the letter name.
 */
window.EO = window.EO || {};

EO.XYLOPHONE_SVG = `<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="xylophone">
  <rect x="8" y="22" width="84" height="6" rx="3" fill="#8D6E63"/>
  <rect x="8" y="56" width="84" height="6" rx="3" fill="#8D6E63"/>
  <rect x="12" y="10" width="10" height="62" rx="3" fill="#FF6B6B"/>
  <rect x="26" y="14" width="10" height="54" rx="3" fill="#FDCB6E"/>
  <rect x="40" y="18" width="10" height="46" rx="3" fill="#55EFC4"/>
  <rect x="54" y="22" width="10" height="38" rx="3" fill="#74B9FF"/>
  <rect x="68" y="26" width="10" height="30" rx="3" fill="#A29BFE"/>
  <line x1="60" y1="4" x2="88" y2="0" stroke="#636E72" stroke-width="3" stroke-linecap="round"/>
  <circle cx="58" cy="5" r="5" fill="#E17055"/>
</svg>`;

/* A small jar of strawberry jam (there is no jam emoji). */
EO.JAM_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="jar of jam">
  <rect x="24" y="30" width="52" height="60" rx="12" fill="#E84393"/>
  <rect x="24" y="30" width="52" height="60" rx="12" fill="none" stroke="#B83280" stroke-width="3"/>
  <rect x="20" y="16" width="60" height="16" rx="5" fill="#FDCB6E" stroke="#E1A21B" stroke-width="3"/>
  <rect x="32" y="48" width="36" height="26" rx="6" fill="#FFFFFF"/>
  <path d="M50 70 C40 62 42 54 50 58 C58 54 60 62 50 70 Z" fill="#FF6B6B"/>
  <circle cx="34" cy="40" r="4" fill="#FFFFFF" opacity=".55"/>
</svg>`;

/* A jacket with a zipper (there is no zipper emoji). */
EO.ZIPPER_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="jacket with a zipper">
  <path d="M30 14 L50 22 L70 14 L92 30 L84 48 L76 44 L76 92 L24 92 L24 44 L16 48 L8 30 Z" fill="#0984E3" stroke="#065A9E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40 18 L50 30 L60 18" fill="none" stroke="#065A9E" stroke-width="3"/>
  <line x1="50" y1="30" x2="50" y2="92" stroke="#DFE6E9" stroke-width="6"/>
  <line x1="50" y1="30" x2="50" y2="92" stroke="#636E72" stroke-width="2" stroke-dasharray="3 3"/>
  <rect x="45" y="50" width="10" height="14" rx="3" fill="#FDCB6E" stroke="#E1A21B" stroke-width="2"/>
</svg>`;

/* Words and pictures follow the "A to Z" song video (videos/kids/alphabet.mp4).
   Each letter has recorded audio in audio/kids/alphabet/ (see js/data/audio.js). */
EO.alphabet = [
  { L: 'A', say: 'ay',         word: 'apple',      pic: '🍎' },
  { L: 'B', say: 'bee',        word: 'ball',       pic: '⚽' },
  { L: 'C', say: 'see',        word: 'cat',        pic: '🐱' },
  { L: 'D', say: 'dee',        word: 'duck',       pic: '🦆' },
  { L: 'E', say: 'ee',         word: 'egg',        pic: '🥚' },
  { L: 'F', say: 'eff',        word: 'frog',       pic: '🐸' },
  { L: 'G', say: 'jee',        word: 'goat',       pic: '🐐' },
  { L: 'H', say: 'aitch',      word: 'hound dog',  pic: '🐕' },
  { L: 'I', say: 'eye',        word: 'inchworm',   pic: '🐛' },
  { L: 'J', say: 'jay',        word: 'jam',        svg: EO.JAM_SVG },
  { L: 'K', say: 'kay',        word: 'kite',       pic: '🪁' },
  { L: 'L', say: 'ell',        word: 'leaf',       pic: '🍃' },
  { L: 'M', say: 'em',         word: 'mouse',      pic: '🐭' },
  { L: 'N', say: 'en',         word: 'nest',       pic: '🪺' },
  { L: 'O', say: 'oh',         word: 'owl house',  pic: '🦉' },
  { L: 'P', say: 'pee',        word: 'pear',       pic: '🍐' },
  { L: 'Q', say: 'cue',        word: 'queen',      pic: '👸' },
  { L: 'R', say: 'ar',         word: 'rabbit',     pic: '🐰' },
  { L: 'S', say: 'ess',        word: 'socks',      pic: '🧦' },
  { L: 'T', say: 'tee',        word: 'train',      pic: '🚂' },
  { L: 'U', say: 'you',        word: 'umbrella',   pic: '☂️' },
  { L: 'V', say: 'vee',        word: 'violin',     pic: '🎻' },
  { L: 'W', say: 'double you', word: 'whale',      pic: '🐳' },
  { L: 'X', say: 'ex',         word: 'xylophone',  svg: EO.XYLOPHONE_SVG },
  { L: 'Y', say: 'why',        word: 'yo-yo',      pic: '🪀' },
  { L: 'Z', say: 'zee',        word: 'zipper',     svg: EO.ZIPPER_SVG }
];

/* Colors used for the letter tiles (cycled). */
EO.alphabetColors = ['#FF6B6B', '#FF9F43', '#FDCB6E', '#2ECC71', '#00CEC9', '#0984E3', '#6C5CE7', '#FD79A8'];
