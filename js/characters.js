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
 *
 * Every drawing has the same named parts, and css/styles.css ("characters") moves them:
 *   c-eyes  c-mouth  c-brow   the normal, smiling face (eyes blink, the mouth talks)
 *   c-joy                     happy closed eyes, shown while the character jumps (.jump)
 *   c-oops                    a small "oh no" mouth, shown after a wrong answer (.oops)
 *   c-arm                     the waving arm      c-tail / c-legs / c-fire  extra movement
 * c-joy and c-oops are display="none" in the file, so the SVG also works alone (dino game, app icon, videos).
 * `hi` is what the character says when you tap it on the home page (recorded in audio/kids/characters/).
 */
window.EO = window.EO || {};

EO.characters = {
  rory: {
    name: 'Rory',
    fullName: 'Rory the Dino',
    color: '#5BC26A',
    bio: 'A friendly baby dinosaur who loves big words and loud ROARs.',
    hi: 'Roar! Hi, I’m Rory! I’m a baby dinosaur, and I love big words!',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rory the Dino">
  <g class="c-tail" style="transform-origin:40px 96px">
    <path d="M46 84 C30 88 20 84 13 70 C10 64 3 67 4 75 C7 96 26 110 50 106 Z" fill="#4DB860"/>
    <path d="M9 72 C14 88 28 99 46 100" stroke="#3FA453" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
  </g>
  <g fill="#FF9F43" stroke="#F0842B" stroke-width="1.2" stroke-linejoin="round">
    <path d="M36 84 L25 77 Q32 73 38 72 Z"/>
    <path d="M36 68 L23 59 Q31 54 39 54 Z"/>
    <path d="M34 46 L25 32 Q35 30 43 34 Z"/>
    <path d="M43 31 L41 14 Q51 17 57 24 Z"/>
    <path d="M59 22 L64 6 Q72 13 74 22 Z"/>
  </g>
  <rect x="39" y="97" width="17" height="18" rx="8" fill="#45AA57"/>
  <rect x="63" y="97" width="17" height="18" rx="8" fill="#45AA57"/>
  <g fill="#FFF3D6"><circle cx="43" cy="113" r="2.3"/><circle cx="48" cy="114" r="2.3"/><circle cx="53" cy="113" r="2.3"/><circle cx="67" cy="113" r="2.3"/><circle cx="72" cy="114" r="2.3"/><circle cx="77" cy="113" r="2.3"/></g>
  <path d="M59 62 C40 62 32 78 33 92 C34 106 46 110 60 110 C74 110 86 106 86 91 C86 76 78 62 59 62 Z" fill="#5CC96F"/>
  <path d="M62 72 C50 72 45 82 46 92 C47 103 54 106 62 106 C71 106 77 102 77 91 C77 81 73 72 62 72 Z" fill="#E4F8B8"/>
  <path d="M49 86 Q62 90 75 86 M49 95 Q62 99 75 95" stroke="#C5E58F" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M82 76 Q94 80 92 88 Q86 93 77 84 Z" fill="#4DB860"/>
  <g class="c-arm" style="transform-origin:38px 78px">
    <path d="M42 74 C32 74 23 68 19 61 C16 55 24 51 28 57 C32 63 38 67 45 68 Z" fill="#4DB860"/>
    <g fill="#FFF3D6"><circle cx="18.6" cy="56.4" r="1.9"/><circle cx="22.6" cy="53.8" r="1.9"/><circle cx="26.8" cy="55" r="1.9"/></g>
  </g>
  <path d="M66 18 C46 18 35 31 36 47 C37 62 50 72 70 72 C94 72 108 62 107 48 C106 36 98 36 94 32 C88 23 80 18 66 18 Z" fill="#5CC96F"/>
  <path d="M44 60 C52 69 62 72 70 72 C94 72 108 62 107 48 C107 46 106.6 44 106 42 C103 57 86 64 70 63 C58 63 49 62 44 60 Z" fill="#4DB860" opacity=".55"/>
  <g fill="#45AA57" opacity=".7"><ellipse cx="50" cy="28" rx="4" ry="2.8" transform="rotate(-30 50 28)"/><ellipse cx="43" cy="37" rx="2.8" ry="2" transform="rotate(-40 43 37)"/><ellipse cx="60" cy="23" rx="2.6" ry="1.8"/></g>
  <circle cx="96" cy="44" r="1.7" fill="#3B8F4B"/><circle cx="102" cy="45" r="1.7" fill="#3B8F4B"/>
  <ellipse cx="50" cy="54" rx="6" ry="4.2" fill="#FFA6B8" opacity=".9"/>
  <ellipse cx="100" cy="54" rx="4.6" ry="3.8" fill="#FFA6B8" opacity=".9"/>
  <g class="c-eyes"><ellipse cx="61" cy="40" rx="10.5" ry="11.8" fill="#fff"/><circle cx="62.2" cy="41" r="6.9" fill="#B9722A"/><circle cx="62.2" cy="41.4" r="4.4" fill="#2B2440"/><circle cx="65.1" cy="36.9" r="2.7" fill="#fff"/><circle cx="59.3" cy="44.4" r="1.4" fill="#fff"/><ellipse cx="84" cy="39" rx="9.8" ry="11.0" fill="#fff"/><circle cx="85.2" cy="40" r="6.5" fill="#B9722A"/><circle cx="85.2" cy="40.4" r="4.1" fill="#2B2440"/><circle cx="87.9" cy="36.1" r="2.5" fill="#fff"/><circle cx="82.5" cy="43.1" r="1.3" fill="#fff"/></g>
  <g class="c-joy" display="none"><path d="M53 42.5 Q61 31 69 42.5" stroke="#2B2440" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M76 42.5 Q84 31 92 42.5" stroke="#2B2440" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
  <path class="c-brow" d="M52 26 Q58 22 65 25 M80 24 Q86 21 91 25" stroke="#3B8F4B" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <g class="c-mouth" style="transform-origin:78px 55px"><path d="M62 54 Q78 58 95 52 Q92 67 77 67 Q65 67 62 54 Z" fill="#8E2F3C"/><path d="M69 63 Q77 57 86 62 Q83 67 77 67 Q72 67 69 63 Z" fill="#FF8FA0"/><path d="M71 55.6 L76 56 L74 59.6 Z" fill="#fff"/></g>
  <path class="c-oops" display="none" d="M70 60 Q78 54 87 59" stroke="#8E2F3C" stroke-width="3.2" fill="none" stroke-linecap="round"/>
</svg>`
  },

  jelly: {
    name: 'Jelly Jo',
    fullName: 'Jelly Jo the Jellyfish',
    color: '#F78FB3',
    bio: 'A giggly jellyfish from Bubble Bay who loves songs and colors.',
    hi: 'Hi, I’m Jelly Jo! I live in Bubble Bay, and I love songs and colors!',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jelly Jo the Jellyfish">
  <g class="c-legs" style="transform-origin:60px 66px" fill="none" stroke-linecap="round">
    <g stroke="#E873A2" stroke-width="7"><path d="M40 66 C34 78 46 86 40 98 C38 103 40 107 43 110"/><path d="M60 68 C54 80 66 90 60 102 C58 107 60 111 63 114"/><path d="M80 66 C74 78 86 86 80 98 C78 103 80 107 83 110"/></g>
    <g stroke="#FFC2DA" stroke-width="2.4"><path d="M39 72 C36 80 45 87 40 97"/><path d="M59 74 C56 83 65 91 60 101"/><path d="M79 72 C76 80 85 87 80 97"/></g>
    <g stroke="#F9A3C6" stroke-width="6"><path d="M50 68 C46 78 55 84 51 94"/><path d="M70 68 C66 78 75 84 71 94"/></g>
  </g>
  <path d="M94 62 C102 66 108 72 106 81" stroke="#E873A2" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g class="c-arm" style="transform-origin:26px 62px"><path d="M26 62 C17 62 10 56 9 46" stroke="#E873A2" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <path d="M60 11 C31 11 17 32 17 56 C17 64 22 68 28 66 C33 71 41 72 46 67 C51 73 69 73 74 67 C79 72 87 71 92 66 C98 68 103 64 103 56 C103 32 89 11 60 11 Z" fill="#F98DB9"/>
  <path d="M17 54 C17 64 22 68 28 66 C33 71 41 72 46 67 C51 73 69 73 74 67 C79 72 87 71 92 66 C98 68 103 64 103 54 C98 60 90 61 86 58 C79 64 72 64 66 60 C62 63 58 63 54 60 C48 64 41 64 34 58 C30 61 22 60 17 54 Z" fill="#E873A2" opacity=".6"/>
  <path d="M27 40 C31 26 41 19 52 18" stroke="#FFD6E6" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="90" cy="34" r="4" fill="#FFD6E6"/><circle cx="83" cy="25" r="2.6" fill="#FFD6E6"/><circle cx="95" cy="44" r="2" fill="#FFD6E6"/>
  <g stroke="#F0A51E" stroke-width="1.2" stroke-linejoin="round"><path d="M75 14 C64 3 58 11 62 17 C64 21 71 19 75 14 Z" fill="#FFD15C"/><path d="M75 14 C82 0 91 6 89 13 C87 18 80 18 75 14 Z" fill="#FFD15C"/><circle cx="75.4" cy="13.6" r="4" fill="#FF9F43"/></g>
  <ellipse cx="33" cy="52" rx="6" ry="4.2" fill="#FF5F92" opacity=".5"/>
  <ellipse cx="87" cy="52" rx="6" ry="4.2" fill="#FF5F92" opacity=".5"/>
  <g class="c-eyes"><ellipse cx="47" cy="41" rx="10" ry="11.2" fill="#fff"/><circle cx="47.6" cy="42" r="6.6" fill="#5B63D6"/><circle cx="47.6" cy="42.4" r="4.2" fill="#2B2440"/><circle cx="50.4" cy="38.0" r="2.6" fill="#fff"/><circle cx="44.8" cy="45.2" r="1.3" fill="#fff"/><ellipse cx="73" cy="41" rx="10" ry="11.2" fill="#fff"/><circle cx="72.4" cy="42" r="6.6" fill="#5B63D6"/><circle cx="72.4" cy="42.4" r="4.2" fill="#2B2440"/><circle cx="75.2" cy="38.0" r="2.6" fill="#fff"/><circle cx="69.6" cy="45.2" r="1.3" fill="#fff"/>
    <path d="M37 36 L33.6 33.4 M38.6 33 L36 29.6 M83 36 L86.4 33.4 M81.4 33 L84 29.6" stroke="#2B2440" stroke-width="2.2" stroke-linecap="round"/></g>
  <g class="c-joy" display="none"><path d="M39 44.5 Q47 33 55 44.5" stroke="#2B2440" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M65 44.5 Q73 33 81 44.5" stroke="#2B2440" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
  <path class="c-brow" d="M41 26 Q47 22.5 53 25.5 M67 25.5 Q73 22.5 79 26" stroke="#D65C8E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <g class="c-mouth" style="transform-origin:60px 52px"><path d="M50 52 Q60 55 70 52 Q69 64 60 64 Q51 64 50 52 Z" fill="#A02C55"/><path d="M54 61 Q60 56 66 61 Q64 64 60 64 Q56 64 54 61 Z" fill="#FF9FB2"/></g>
  <path class="c-oops" display="none" d="M54 60 Q60 54.5 66 60" stroke="#A02C55" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#D9F1FF" fill-opacity=".55" stroke="#74B9FF" stroke-width="1.8"><circle cx="110" cy="26" r="5"/><circle cx="113" cy="11" r="3"/><circle cx="8" cy="26" r="3.6"/></g>
</svg>`
  },

  max: {
    name: 'Max',
    fullName: 'Max the Block Explorer',
    color: '#2ECC71',
    bio: 'A blocky explorer from Cube Town who collects new words like treasure.',
    hi: 'Hey, I’m Max! I explore Cube Town and collect new words like treasure!',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Max the Block Explorer" shape-rendering="crispEdges">
  <rect x="30" y="58" width="58" height="32" fill="#B5652B"/><rect x="30" y="58" width="58" height="6" fill="#D07C3A"/>
  <rect x="40" y="88" width="18" height="22" fill="#4E5BA6"/><rect x="62" y="88" width="18" height="22" fill="#4E5BA6"/>
  <rect x="52" y="88" width="6" height="22" fill="#3F4A8C"/><rect x="74" y="88" width="6" height="22" fill="#3F4A8C"/>
  <rect x="38" y="106" width="20" height="10" fill="#7A4A25"/><rect x="62" y="106" width="20" height="10" fill="#7A4A25"/>
  <rect x="38" y="112" width="20" height="4" fill="#55321A"/><rect x="62" y="112" width="20" height="4" fill="#55321A"/>
  <rect x="40" y="58" width="40" height="32" fill="#2ECC71"/><rect x="72" y="58" width="8" height="32" fill="#25B061"/>
  <rect x="40" y="84" width="40" height="6" fill="#7A4A25"/><rect x="56" y="84" width="8" height="6" fill="#FFD15C"/>
  <rect x="44" y="58" width="5" height="26" fill="#D07C3A"/><rect x="71" y="58" width="5" height="26" fill="#B5652B"/>
  <polygon points="60,61 63.3,68.5 71,69.3 65.2,74.6 67,82 60,78 53,82 54.8,74.6 49,69.3 56.7,68.5" fill="#FFD15C" shape-rendering="auto"/>
  <g><rect x="80" y="59" width="13" height="23" fill="#25B061"/><rect x="80" y="82" width="13" height="8" fill="#F2BE92"/>
    <rect x="86" y="70" width="24" height="20" fill="#F7E3B0"/><rect x="86" y="70" width="24" height="3" fill="#E3C684"/><rect x="86" y="87" width="24" height="3" fill="#E3C684"/>
    <rect x="90" y="77" width="4" height="3" fill="#4E9BE0"/><rect x="95" y="80" width="4" height="3" fill="#4E9BE0"/><rect x="100" y="77" width="3" height="3" fill="#4E9BE0"/><rect x="103" y="80" width="4" height="4" fill="#E5484D"/></g>
  <g class="c-arm" style="transform-origin:36px 66px"><rect x="24" y="58" width="16" height="12" fill="#2ECC71"/><rect x="20" y="44" width="13" height="26" fill="#2ECC71"/><rect x="20" y="66" width="13" height="4" fill="#25B061"/><rect x="20" y="33" width="13" height="11" fill="#F7C99E"/><rect x="33" y="37" width="3" height="5" fill="#F7C99E"/></g>
  <rect x="40" y="20" width="44" height="38" fill="#F7C99E"/><rect x="78" y="20" width="6" height="38" fill="#E8B386"/>
  <rect x="40" y="20" width="44" height="7" fill="#E0762A"/><rect x="40" y="27" width="5" height="9" fill="#E0762A"/><rect x="79" y="27" width="5" height="9" fill="#C9631D"/><rect x="50" y="27" width="6" height="3" fill="#E0762A"/><rect x="62" y="27" width="8" height="3" fill="#E0762A"/>
  <rect x="42" y="4" width="40" height="13" fill="#D9A441"/><rect x="42" y="4" width="40" height="4" fill="#E9BC63"/><rect x="42" y="12" width="40" height="5" fill="#8A5A2B"/><rect x="32" y="17" width="60" height="5" fill="#D9A441"/><rect x="32" y="20" width="60" height="2" fill="#B98630"/>
  <rect x="43" y="45" width="7" height="4" fill="#FF9F8A" opacity=".8"/><rect x="73" y="45" width="7" height="4" fill="#FF9F8A" opacity=".8"/>
  <g class="c-eyes"><rect x="47" y="32" width="11" height="12" fill="#fff"/><rect x="49" y="34" width="8" height="10" fill="#6C5CE7"/><rect x="51" y="36" width="5" height="8" fill="#2B2440"/><rect x="50" y="34" width="3" height="4" fill="#fff"/><rect x="66" y="32" width="11" height="12" fill="#fff"/><rect x="68" y="34" width="8" height="10" fill="#6C5CE7"/><rect x="70" y="36" width="5" height="8" fill="#2B2440"/><rect x="69" y="34" width="3" height="4" fill="#fff"/></g>
  <path class="c-joy" display="none" d="M47 41 v-4 h3 v-3 h5 v3 h3 v4 h-3 v-3 h-5 v3 z M66 41 v-4 h3 v-3 h5 v3 h3 v4 h-3 v-3 h-5 v3 z" fill="#2B2440"/>
  <path class="c-brow" d="M47 30 v-2 h2 v-1 h7 v1 h2 v2 h-2 v-1 h-7 v1 z M66 30 v-2 h2 v-1 h7 v1 h2 v2 h-2 v-1 h-7 v1 z" fill="#A34A15"/>
  <g class="c-mouth" style="transform-origin:62px 47px"><rect x="54" y="46" width="16" height="7" fill="#8E2F3C"/><rect x="51" y="46" width="3" height="3" fill="#8E2F3C"/><rect x="70" y="46" width="3" height="3" fill="#8E2F3C"/><rect x="56" y="46" width="12" height="3" fill="#fff"/><rect x="58" y="51" width="8" height="2" fill="#FF8FA0"/></g>
  <path class="c-oops" display="none" d="M54 52 v-3 h3 v-2 h10 v2 h3 v3 h-3 v-2 h-10 v2 z" fill="#8E2F3C"/>
</svg>`
  },

  zara: {
    name: 'Zara',
    fullName: 'Zara the Jetpack Builder',
    color: '#A29BFE',
    bio: 'A cheerful builder with a jetpack. She builds sentences block by block!',
    hi: 'Hi, I’m Zara! I fly with my jetpack and build sentences, block by block!',
    svg: `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zara the Jetpack Builder">
  <g class="c-fire" style="transform-origin:60px 92px"><path d="M19 90 Q25.5 114 32 90 Z" fill="#FF9F43"/><path d="M22 90 Q25.5 104 29 90 Z" fill="#FFE27A"/><path d="M88 90 Q94.5 114 101 90 Z" fill="#FF9F43"/><path d="M91 90 Q94.5 104 98 90 Z" fill="#FFE27A"/></g>
  <rect x="26" y="62" width="68" height="10" rx="4" fill="#8492A6"/>
  <g><rect x="16" y="52" width="19" height="36" rx="8" fill="#C3CEDB"/><path d="M16 60 a8 8 0 0 1 8 -8 h3 a8 8 0 0 1 8 8 v3 h-19 z" fill="#FF6B6B"/><rect x="19" y="68" width="4" height="14" rx="2" fill="#E8EEF5"/><rect x="18" y="86" width="15" height="5" rx="2" fill="#66748A"/></g>
  <g><rect x="85" y="52" width="19" height="36" rx="8" fill="#C3CEDB"/><path d="M85 60 a8 8 0 0 1 8 -8 h3 a8 8 0 0 1 8 8 v3 h-19 z" fill="#FF6B6B"/><rect x="97" y="68" width="4" height="14" rx="2" fill="#E8EEF5"/><rect x="87" y="86" width="15" height="5" rx="2" fill="#66748A"/></g>
  <path d="M30 22 C17 22 12 32 15 44 C17 51 26 52 29 45 Z" fill="#6C5CE7"/><path d="M90 22 C103 22 108 32 105 44 C103 51 94 52 91 45 Z" fill="#6C5CE7"/>
  <circle cx="29" cy="25" r="4.6" fill="#FFD15C"/><circle cx="91" cy="25" r="4.6" fill="#FFD15C"/>
  <rect x="43" y="88" width="15" height="20" rx="4" fill="#3E7BD6"/><rect x="62" y="88" width="15" height="20" rx="4" fill="#3E7BD6"/>
  <rect x="40" y="104" width="19" height="11" rx="5" fill="#FFD15C"/><rect x="61" y="104" width="19" height="11" rx="5" fill="#FFD15C"/><rect x="40" y="111" width="19" height="4" rx="2" fill="#E0A92E"/><rect x="61" y="111" width="19" height="4" rx="2" fill="#E0A92E"/>
  <rect x="39" y="57" width="42" height="36" rx="9" fill="#FD79A8"/>
  <path d="M44 74 h32 v14 a7 7 0 0 1 -7 7 h-18 a7 7 0 0 1 -7 -7 z" fill="#4A8BE8"/><path d="M46 58 v17 M74 58 v17" stroke="#4A8BE8" stroke-width="5"/>
  <circle cx="46" cy="76" r="2.2" fill="#FFD15C"/><circle cx="74" cy="76" r="2.2" fill="#FFD15C"/>
  <rect x="53" y="79" width="14" height="10" rx="3" fill="#2F6BC4"/><rect x="55.5" y="75.5" width="4" height="8" rx="1" fill="#FFD15C"/><rect x="61" y="77" width="4" height="7" rx="1" fill="#FF6B6B"/>
  <g><path d="M80 63 C89 64 92 72 90 81" stroke="#FD79A8" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="90" cy="84" r="5.5" fill="#FFCFA8"/>
    <rect x="84" y="82" width="17" height="15" rx="2.5" fill="#55C98B"/><rect x="87" y="78.5" width="4.5" height="4.5" rx="1.2" fill="#55C98B"/><rect x="94" y="78.5" width="4.5" height="4.5" rx="1.2" fill="#55C98B"/><rect x="84" y="92" width="17" height="5" rx="2.5" fill="#3FAE73"/></g>
  <g class="c-arm" style="transform-origin:42px 66px"><path d="M42 65 C33 64 26 59 23 50" stroke="#FD79A8" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="21.5" cy="45.5" r="6" fill="#FFCFA8"/></g>
  <rect x="31" y="14" width="58" height="46" rx="17" fill="#FFCFA8"/>
  <path d="M60 4 C39 4 28 15 29 34 C36 34 42 29 45 24 C52 30 74 31 80 23 C82 29 86 33 91 34 C92 15 81 4 60 4 Z" fill="#6C5CE7"/>
  <path d="M41 12 C48 7.5 57 7 64 8" stroke="#9A8DF5" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M30 17 Q60 9 90 17" stroke="#7A4A25" stroke-width="4.5" fill="none"/>
  <g stroke="#7A4A25" stroke-width="2.4" fill="#A8E6FF"><circle cx="50" cy="14" r="7.5"/><circle cx="70" cy="14" r="7.5"/></g><path d="M46.5 13 l4 -4 M66.5 13 l4 -4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="40" cy="49" rx="5.5" ry="3.8" fill="#FF8FA8" opacity=".7"/><ellipse cx="80" cy="49" rx="5.5" ry="3.8" fill="#FF8FA8" opacity=".7"/>
  <g class="c-eyes"><ellipse cx="49" cy="40" rx="8" ry="9.0" fill="#fff"/><circle cx="49.5" cy="41" r="5.3" fill="#00A884"/><circle cx="49.5" cy="41.4" r="3.4" fill="#2B2440"/><circle cx="51.7" cy="37.6" r="2.1" fill="#fff"/><circle cx="47.3" cy="43.4" r="1.0" fill="#fff"/><ellipse cx="71" cy="40" rx="8" ry="9.0" fill="#fff"/><circle cx="70.5" cy="41" r="5.3" fill="#00A884"/><circle cx="70.5" cy="41.4" r="3.4" fill="#2B2440"/><circle cx="72.7" cy="37.6" r="2.1" fill="#fff"/><circle cx="68.3" cy="43.4" r="1.0" fill="#fff"/>
    <path d="M41.2 36.5 L38 34.6 M78.8 36.5 L82 34.6" stroke="#2B2440" stroke-width="2.2" stroke-linecap="round"/></g>
  <g class="c-joy" display="none"><path d="M42.5 42.5 Q49 32.5 55.5 42.5" stroke="#2B2440" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M64.5 42.5 Q71 32.5 77.5 42.5" stroke="#2B2440" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <path class="c-brow" d="M44 29.5 Q49 26.8 54 29 M66 29 Q71 26.8 76 29.5" stroke="#4C3FB8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <g class="c-mouth" style="transform-origin:60px 48px"><path d="M52 48.5 Q60 51 68 48.5 Q67 57 60 57 Q53 57 52 48.5 Z" fill="#8E2F3C"/><path d="M54 49.3 Q60 51 66 49.3 L65.5 51.5 Q60 53 54.5 51.5 Z" fill="#fff"/></g>
  <path class="c-oops" display="none" d="M55 54.5 Q60 50 65 54.5" stroke="#8E2F3C" stroke-width="2.8" fill="none" stroke-linecap="round"/>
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
