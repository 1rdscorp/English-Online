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

EO.alphabet = [
  { L: 'A', say: 'ay',         word: 'apple',     pic: '🍎' },
  { L: 'B', say: 'bee',        word: 'ball',      pic: '⚽' },
  { L: 'C', say: 'see',        word: 'cat',       pic: '🐱' },
  { L: 'D', say: 'dee',        word: 'dinosaur',  pic: '🦖' },
  { L: 'E', say: 'ee',         word: 'elephant',  pic: '🐘' },
  { L: 'F', say: 'eff',        word: 'fish',      pic: '🐟' },
  { L: 'G', say: 'jee',        word: 'giraffe',   pic: '🦒' },
  { L: 'H', say: 'aitch',      word: 'house',     pic: '🏠' },
  { L: 'I', say: 'eye',        word: 'ice cream', pic: '🍦' },
  { L: 'J', say: 'jay',        word: 'jellyfish', pic: '🪼', fallback: '🌊' },
  { L: 'K', say: 'kay',        word: 'kite',      pic: '🪁' },
  { L: 'L', say: 'ell',        word: 'lion',      pic: '🦁' },
  { L: 'M', say: 'em',         word: 'moon',      pic: '🌙' },
  { L: 'N', say: 'en',         word: 'nose',      pic: '👃' },
  { L: 'O', say: 'oh',         word: 'octopus',   pic: '🐙' },
  { L: 'P', say: 'pee',        word: 'pizza',     pic: '🍕' },
  { L: 'Q', say: 'cue',        word: 'queen',     pic: '👸' },
  { L: 'R', say: 'ar',         word: 'rainbow',   pic: '🌈' },
  { L: 'S', say: 'ess',        word: 'sun',       pic: '☀️' },
  { L: 'T', say: 'tee',        word: 'truck',     pic: '🚚' },
  { L: 'U', say: 'you',        word: 'umbrella',  pic: '☂️' },
  { L: 'V', say: 'vee',        word: 'violin',    pic: '🎻' },
  { L: 'W', say: 'double you', word: 'whale',     pic: '🐳' },
  { L: 'X', say: 'ex',         word: 'xylophone', svg: EO.XYLOPHONE_SVG },
  { L: 'Y', say: 'why',        word: 'yo-yo',     pic: '🪀' },
  { L: 'Z', say: 'zee',        word: 'zebra',     pic: '🦓' }
];

/* Colors used for the letter tiles (cycled). */
EO.alphabetColors = ['#FF6B6B', '#FF9F43', '#FDCB6E', '#2ECC71', '#00CEC9', '#0984E3', '#6C5CE7', '#FD79A8'];
