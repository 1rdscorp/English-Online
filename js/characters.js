/*
 * English Online — original mascot characters.
 *
 * All characters are ORIGINAL designs drawn in SVG. They are inspired by
 * general art *styles* kids love (blocky/voxel game worlds, undersea
 * cartoons, dinosaur cartoons) but do not copy any existing character,
 * name, logo or trademark.
 *
 *   Rory  – a friendly baby dinosaur        (dinosaur-cartoon style)
 *   Jelly – Jelly Jo, a bubbly jellyfish     (undersea-cartoon style)
 *   Max   – a blocky explorer                (voxel / block-world style)
 *   Zara  – a blocky jetpack builder         (blocky avatar-game style)
 */
window.EO = window.EO || {};

EO.characters = {
  rory: {
    name: 'Rory',
    fullName: 'Rory the Dino',
    color: '#5BC26A',
    bio: 'A friendly baby dinosaur who loves big words and loud ROARs.',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rory the Dino">
  <path d="M34 86 Q6 96 6 68 Q16 82 36 74 Z" fill="#4AAE58"/>
  <g fill="#FF9F43">
    <polygon points="38,62 44,50 50,62"/>
    <polygon points="44,44 52,32 56,46"/>
    <polygon points="54,24 64,14 66,28"/>
    <polygon points="68,18 80,12 78,26"/>
  </g>
  <ellipse cx="55" cy="84" rx="28" ry="24" fill="#5BC26A"/>
  <ellipse cx="60" cy="90" rx="16" ry="14" fill="#D9F7B0"/>
  <rect x="40" y="98" width="13" height="17" rx="6" fill="#4AAE58"/>
  <rect x="62" y="98" width="13" height="17" rx="6" fill="#4AAE58"/>
  <ellipse cx="46" cy="114" rx="8" ry="3.5" fill="#3D9A4A"/>
  <ellipse cx="68" cy="114" rx="8" ry="3.5" fill="#3D9A4A"/>
  <ellipse cx="74" cy="46" rx="32" ry="27" fill="#5BC26A"/>
  <ellipse cx="82" cy="70" rx="5" ry="3" fill="#4AAE58" transform="rotate(-30 82 70)"/>
  <ellipse cx="80" cy="80" rx="7" ry="4" fill="#4AAE58" transform="rotate(-20 80 80)"/>
  <circle cx="66" cy="40" r="9" fill="#fff"/>
  <circle cx="88" cy="40" r="9" fill="#fff"/>
  <circle cx="68" cy="42" r="5" fill="#2D3436"/>
  <circle cx="90" cy="42" r="5" fill="#2D3436"/>
  <circle cx="70" cy="40" r="1.8" fill="#fff"/>
  <circle cx="92" cy="40" r="1.8" fill="#fff"/>
  <circle cx="58" cy="54" r="5" fill="#FF9FB2" opacity=".7"/>
  <circle cx="98" cy="54" r="5" fill="#FF9FB2" opacity=".7"/>
  <path d="M68 56 Q79 68 92 56" stroke="#2D3436" stroke-width="3" fill="none" stroke-linecap="round"/>
  <polygon points="74,59 77,59 75.5,63" fill="#fff"/>
  <polygon points="84,60 87,59 85.5,63" fill="#fff"/>
</svg>`
  },

  jelly: {
    name: 'Jelly Jo',
    fullName: 'Jelly Jo the Jellyfish',
    color: '#F78FB3',
    bio: 'A giggly jellyfish from Bubble Bay who loves songs and colors.',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jelly Jo the Jellyfish">
  <g stroke="#E76F9A" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M32 66 Q26 80 34 90 Q42 100 34 112"/>
    <path d="M50 68 Q44 82 52 94 Q58 104 52 114"/>
    <path d="M70 68 Q76 82 68 94 Q62 104 68 114"/>
    <path d="M88 66 Q94 80 86 90 Q78 100 86 112"/>
  </g>
  <path d="M18 64 Q16 14 60 12 Q104 14 102 64 Q92 72 81 64 Q70 72 60 64 Q50 72 39 64 Q28 72 18 64 Z" fill="#F78FB3"/>
  <path d="M30 34 Q40 18 58 18" stroke="#FFD1E3" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="84" cy="26" r="5" fill="#FFD1E3"/>
  <path d="M50 14 L60 6 L70 14 L60 18 Z" fill="#FDCB6E"/>
  <circle cx="60" cy="12" r="3" fill="#E17055"/>
  <circle cx="46" cy="42" r="9" fill="#fff"/>
  <circle cx="74" cy="42" r="9" fill="#fff"/>
  <circle cx="47" cy="44" r="5" fill="#2D3436"/>
  <circle cx="75" cy="44" r="5" fill="#2D3436"/>
  <circle cx="49" cy="42" r="1.8" fill="#fff"/>
  <circle cx="77" cy="42" r="1.8" fill="#fff"/>
  <path d="M38 33 L42 36 M82 33 L78 36" stroke="#2D3436" stroke-width="2" stroke-linecap="round"/>
  <circle cx="36" cy="54" r="5" fill="#FF6B9A" opacity=".6"/>
  <circle cx="84" cy="54" r="5" fill="#FF6B9A" opacity=".6"/>
  <path d="M50 54 Q60 64 70 54 Z" fill="#C0392B"/>
  <path d="M55 58 Q60 61 65 58" stroke="#FF7675" stroke-width="3" fill="none"/>
  <circle cx="108" cy="30" r="5" fill="none" stroke="#74B9FF" stroke-width="2"/>
  <circle cx="112" cy="16" r="3" fill="none" stroke="#74B9FF" stroke-width="2"/>
  <circle cx="10" cy="40" r="4" fill="none" stroke="#74B9FF" stroke-width="2"/>
</svg>`
  },

  max: {
    name: 'Max',
    fullName: 'Max the Block Explorer',
    color: '#2ECC71',
    bio: 'A blocky explorer from Cube Town who collects new words like treasure.',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Max the Block Explorer" shape-rendering="crispEdges">
  <rect x="36" y="6" width="48" height="48" fill="#F5C79A"/>
  <rect x="36" y="6" width="48" height="12" fill="#E67E22"/>
  <rect x="36" y="18" width="8" height="8" fill="#E67E22"/>
  <rect x="76" y="18" width="8" height="6" fill="#E67E22"/>
  <rect x="44" y="18" width="8" height="4" fill="#E67E22"/>
  <rect x="46" y="28" width="10" height="10" fill="#fff"/>
  <rect x="64" y="28" width="10" height="10" fill="#fff"/>
  <rect x="50" y="30" width="6" height="8" fill="#6C5CE7"/>
  <rect x="68" y="30" width="6" height="8" fill="#6C5CE7"/>
  <rect x="40" y="40" width="6" height="4" fill="#FAB1A0"/>
  <rect x="74" y="40" width="6" height="4" fill="#FAB1A0"/>
  <rect x="52" y="44" width="16" height="4" fill="#C0392B"/>
  <rect x="50" y="42" width="4" height="4" fill="#C0392B"/>
  <rect x="66" y="42" width="4" height="4" fill="#C0392B"/>
  <rect x="38" y="54" width="44" height="34" fill="#2ECC71"/>
  <rect x="38" y="54" width="44" height="6" fill="#27AE60"/>
  <polygon points="60,62 63,69 70,69 64,73 66,80 60,76 54,80 56,73 50,69 57,69" fill="#FDCB6E"/>
  <rect x="24" y="54" width="14" height="30" fill="#2ECC71"/>
  <rect x="82" y="54" width="14" height="30" fill="#2ECC71"/>
  <rect x="24" y="84" width="14" height="8" fill="#F5C79A"/>
  <rect x="82" y="84" width="14" height="8" fill="#F5C79A"/>
  <rect x="94" y="66" width="18" height="22" fill="#0984E3"/>
  <rect x="96" y="68" width="14" height="18" fill="#74B9FF"/>
  <rect x="99" y="72" width="8" height="2" fill="#fff"/>
  <rect x="99" y="77" width="8" height="2" fill="#fff"/>
  <rect x="38" y="88" width="20" height="24" fill="#636E72"/>
  <rect x="62" y="88" width="20" height="24" fill="#636E72"/>
  <rect x="38" y="108" width="20" height="6" fill="#2D3436"/>
  <rect x="62" y="108" width="20" height="6" fill="#2D3436"/>
</svg>`
  },

  zara: {
    name: 'Zara',
    fullName: 'Zara the Jetpack Builder',
    color: '#A29BFE',
    bio: 'A blocky builder with a jetpack. She builds sentences block by block!',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zara the Jetpack Builder">
  <rect x="80" y="56" width="16" height="30" rx="4" fill="#B2BEC3"/>
  <rect x="83" y="60" width="10" height="6" rx="2" fill="#E17055"/>
  <path d="M82 86 Q88 104 94 86 Z" fill="#FDCB6E"/>
  <path d="M85 86 Q88 98 91 86 Z" fill="#E17055"/>
  <rect x="34" y="8" width="52" height="46" rx="10" fill="#FFD3B6"/>
  <path d="M30 10 Q30 2 42 2 L80 2 Q92 2 92 12 L92 24 L80 18 L44 18 L32 26 Z" fill="#6C5CE7"/>
  <rect x="86" y="14" width="12" height="26" rx="5" fill="#6C5CE7"/>
  <circle cx="92" cy="14" r="5" fill="#FD79A8"/>
  <ellipse cx="49" cy="33" rx="7" ry="8" fill="#fff"/>
  <ellipse cx="71" cy="33" rx="7" ry="8" fill="#fff"/>
  <circle cx="50" cy="35" r="4.5" fill="#00B894"/>
  <circle cx="72" cy="35" r="4.5" fill="#00B894"/>
  <circle cx="50" cy="35" r="2" fill="#2D3436"/>
  <circle cx="72" cy="35" r="2" fill="#2D3436"/>
  <circle cx="52" cy="32" r="1.4" fill="#fff"/>
  <circle cx="74" cy="32" r="1.4" fill="#fff"/>
  <path d="M42 25 L45 27 M78 25 L75 27" stroke="#2D3436" stroke-width="2" stroke-linecap="round"/>
  <circle cx="42" cy="44" r="4" fill="#FF9FB2" opacity=".7"/>
  <circle cx="78" cy="44" r="4" fill="#FF9FB2" opacity=".7"/>
  <path d="M52 44 Q60 52 68 44" stroke="#2D3436" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="34" y="54" width="52" height="34" rx="6" fill="#FD79A8"/>
  <rect x="50" y="62" width="20" height="14" rx="3" fill="#E84393"/>
  <rect x="54" y="66" width="5" height="5" fill="#FDCB6E"/>
  <rect x="61" y="66" width="5" height="5" fill="#74B9FF"/>
  <rect x="20" y="56" width="14" height="28" rx="5" fill="#FD79A8"/>
  <rect x="86" y="56" width="14" height="28" rx="5" fill="#FD79A8"/>
  <rect x="20" y="82" width="14" height="9" rx="4" fill="#FFD3B6"/>
  <rect x="86" y="82" width="14" height="9" rx="4" fill="#FFD3B6"/>
  <rect x="38" y="88" width="20" height="22" rx="3" fill="#0984E3"/>
  <rect x="62" y="88" width="20" height="22" rx="3" fill="#0984E3"/>
  <rect x="36" y="108" width="24" height="8" rx="3" fill="#2D3436"/>
  <rect x="60" y="108" width="24" height="8" rx="3" fill="#2D3436"/>
</svg>`
  }
};

/** Return the SVG markup for a character, wrapped in a sized span. */
EO.charSVG = function (id, size, extraClass) {
  const c = EO.characters[id] || EO.characters.rory;
  return `<span class="char ${extraClass || ''}" style="width:${size || 96}px;height:${size || 96}px">${c.svg}</span>`;
};

/** A character with a speech bubble. */
EO.charSays = function (id, html, size) {
  return `<div class="char-says">${EO.charSVG(id, size || 96, 'bob')}<div class="bubble">${html}</div></div>`;
};
