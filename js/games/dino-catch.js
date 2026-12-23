/*
 * Rory's Egg Catch — an original dinosaur letter game.
 * Move Rory left and right to catch the eggs with the right letters.
 * Avoid the volcano rocks!
 *
 * Modes:
 *   first  – see a picture, catch its first letter       (🍎 _pple → A)
 *   spell  – catch the letters of a word in order         (🐱 C-A-T)
 *   case   – see a big letter, catch its small letter     (G → g)
 */
(function () {
  const W = 800, H = 480, GROUND = 420;

  const SPELL_WORDS = [
    ['CAT', '🐱'], ['DOG', '🐶'], ['SUN', '☀️'], ['BUS', '🚌'], ['PIG', '🐷'], ['HAT', '🎩'],
    ['EGG', '🥚'], ['BED', '🛏️'], ['FOX', '🦊'], ['BEE', '🐝'], ['COW', '🐮'], ['OWL', '🦉'],
    ['ANT', '🐜'], ['CAR', '🚗'], ['MAP', '🗺️'], ['DINO', '🦖'], ['FISH', '🐟'], ['FROG', '🐸'],
    ['STAR', '⭐'], ['CAKE', '🎂'], ['BOOK', '📖'], ['MOON', '🌙'], ['BALL', '⚽'], ['DUCK', '🦆']
  ];
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const TRICKY = { b: 'dpq', d: 'bpq', p: 'qbd', q: 'pdb', m: 'nw', n: 'mh', u: 'vn', i: 'jl', g: 'qy' };

  function mount(container) {
    EO.voiceFor = 'kids';
    const U = EO.util;
    container.innerHTML = `
      <div class="game-wrap">
        <div class="game-stage">
          <canvas class="game-canvas" width="${W}" height="${H}" aria-label="Rory's Egg Catch game"></canvas>
          <div class="game-overlay"></div>
        </div>
        <div class="game-controls">
          <button class="ctl left" aria-label="Move left">◀</button>
          <button class="ctl pause" aria-label="Pause">⏸</button>
          <button class="ctl say" aria-label="Hear the word">🔊</button>
          <button class="ctl right" aria-label="Move right">▶</button>
        </div>
        <p class="game-help">⌨️ Use the <b>← →</b> arrow keys (or A / D), drag on the screen, or tap the big buttons. Press <b>P</b> to pause.</p>
      </div>`;

    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const overlay = container.querySelector('.game-overlay');

    // Crisp canvas on high-DPI screens.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Rory sprite from the mascot SVG.
    const rory = new Image();
    rory.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(EO.characters.rory.svg.trim());

    const bg = makeBackground();

    let state = 'menu', mode = 'first', raf = 0, last = 0;
    let player, items = [], particles = [], score, hearts, level, caught, target, spawnT, shake = 0, smoke = [];
    const keys = { left: false, right: false };
    let pointerX = null;

    /* ---------------- Background (drawn once) ---------------- */
    function makeBackground() {
      const c = document.createElement('canvas');
      c.width = W * dpr; c.height = H * dpr;
      const g = c.getContext('2d');
      g.scale(dpr, dpr);
      const sky = g.createLinearGradient(0, 0, 0, GROUND);
      sky.addColorStop(0, '#7FD3F7'); sky.addColorStop(1, '#D8F3FF');
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      // sun
      g.fillStyle = '#FFE066'; g.beginPath(); g.arc(80, 70, 38, 0, Math.PI * 2); g.fill();
      // far hills
      g.fillStyle = '#9ED9A0';
      g.beginPath(); g.moveTo(0, GROUND);
      for (let x = 0; x <= W; x += 40) g.lineTo(x, GROUND - 60 - Math.sin(x / 90) * 30);
      g.lineTo(W, GROUND); g.fill();
      // volcano
      g.fillStyle = '#8D6E63';
      g.beginPath(); g.moveTo(520, GROUND); g.lineTo(630, 170); g.lineTo(680, 170); g.lineTo(790, GROUND); g.fill();
      g.fillStyle = '#FF7043';
      g.beginPath(); g.moveTo(630, 170); g.lineTo(680, 170); g.lineTo(670, 200); g.lineTo(655, 185); g.lineTo(642, 205); g.fill();
      // palm trees
      [[150, 1], [420, .85]].forEach(([x, s]) => {
        g.strokeStyle = '#8D6E63'; g.lineWidth = 12 * s; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x, GROUND); g.quadraticCurveTo(x + 20 * s, GROUND - 90 * s, x + 6 * s, GROUND - 170 * s); g.stroke();
        g.fillStyle = '#2E9E4F';
        for (let a = 0; a < 6; a++) {
          const ang = -Math.PI / 2 + (a - 2.5) * 0.55;
          g.beginPath();
          g.ellipse(x + 6 * s + Math.cos(ang) * 40 * s, GROUND - 170 * s + Math.sin(ang) * 22 * s + 14 * s, 46 * s, 12 * s, ang, 0, Math.PI * 2);
          g.fill();
        }
      });
      // ground
      g.fillStyle = '#7CC56B'; g.fillRect(0, GROUND, W, H - GROUND);
      g.fillStyle = '#5DAE4F'; g.fillRect(0, GROUND, W, 8);
      g.fillStyle = '#6BB85C';
      for (let x = 10; x < W; x += 60) { g.beginPath(); g.ellipse(x, GROUND + 30, 14, 4, 0, 0, Math.PI * 2); g.fill(); }
      return c;
    }

    /* ---------------- Game setup ---------------- */
    function newTarget() {
      if (mode === 'first') {
        const a = U.sample(EO.alphabet.filter(x => x.pic), 1)[0];
        target = { letter: a.L, pic: a.pic, word: a.word, label: '_' + a.word.slice(1), speak: a.word };
      } else if (mode === 'case') {
        const L = U.sample(LETTERS, 1)[0];
        target = { letter: L.toLowerCase(), pic: '', word: L, label: L, speak: (EO.alphabet.find(a => a.L === L) || {}).say || L, clip: EO.alphabetClip(L) };
      } else {
        const pool = level < 3 ? SPELL_WORDS.filter(w => w[0].length === 3) : SPELL_WORDS;
        const [w, pic] = U.sample(pool, 1)[0];
        target = { word: w, pic, pos: 0, letter: w[0], speak: w.toLowerCase() };
      }
      EO.speech.say(target.speak, { clip: target.clip });
    }

    function start(m) {
      mode = m || mode;
      player = { x: W / 2, y: GROUND, w: 110, h: 110, vx: 0, face: 1, jump: 0 };
      items = []; particles = []; smoke = [];
      score = 0; hearts = 3; level = 1; caught = 0; spawnT = 0; shake = 0;
      newTarget();
      overlay.innerHTML = ''; overlay.classList.remove('show');
      state = 'play';
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }

    function spawn() {
      const speed = 70 + level * 18 + Math.random() * 30;
      const x = 50 + Math.random() * (W - 100);
      // Volcano rocks appear from level 2.
      if (level >= 2 && Math.random() < 0.18) {
        items.push({ kind: 'rock', x, y: -30, vy: speed * 1.15, r: 22, rot: 0 });
        return;
      }
      let ch;
      const want = target.letter || U.sample(LETTERS, 1)[0];
      if (Math.random() < 0.42) ch = want;
      else if (mode === 'case') {
        const tricky = TRICKY[want];
        ch = tricky && Math.random() < 0.5 ? tricky[Math.floor(Math.random() * tricky.length)]
          : U.sample(LETTERS, 1)[0].toLowerCase();
        if (Math.random() < 0.25) ch = want.toUpperCase(); // the big letter is a trap!
      } else {
        ch = U.sample(LETTERS.filter(l => l !== want), 1)[0];
      }
      const hue = ['#FFB3C7', '#B3E5FC', '#FFF59D', '#C5E1A5', '#D1C4E9'][Math.floor(Math.random() * 5)];
      items.push({ kind: 'egg', ch, x, y: -40, vy: speed, r: 30, spot: hue, wob: Math.random() * 6 });
    }

    /* ---------------- Main loop ---------------- */
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (state === 'play') update(dt);
      draw();
      if (state !== 'stopped') raf = requestAnimationFrame(loop);
    }

    function update(dt) {
      // movement
      const speed = 420;
      let dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (pointerX !== null && !dir) {
        const d = pointerX - player.x;
        if (Math.abs(d) > 8) dir = Math.sign(d) * Math.min(1, Math.abs(d) / 60);
      }
      player.x = Math.max(55, Math.min(W - 55, player.x + dir * speed * dt));
      if (dir) player.face = dir > 0 ? 1 : -1;
      if (player.jump > 0) player.jump = Math.max(0, player.jump - dt * 3);

      // spawn
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = Math.max(0.55, 1.35 - level * 0.1); }

      // volcano smoke
      if (Math.random() < dt * 2) smoke.push({ x: 655, y: 165, r: 10, a: 0.6 });
      smoke.forEach(s => { s.y -= 20 * dt; s.r += 8 * dt; s.a -= 0.12 * dt; });
      smoke = smoke.filter(s => s.a > 0);

      // items
      const mouthY = player.y - player.h * 0.75;
      items.forEach(it => {
        it.y += it.vy * dt;
        if (it.kind === 'rock') it.rot += dt * 3;
        const close = Math.abs(it.x - player.x) < player.w * 0.5 && it.y + it.r > mouthY && it.y - it.r < player.y - 20;
        if (close && !it.gone) {
          it.gone = true;
          if (it.kind === 'rock') { loseHeart('Ouch! A volcano rock!'); burst(it.x, it.y, '#795548'); }
          else catchEgg(it);
        } else if (it.y - it.r > GROUND && !it.gone) {
          it.gone = true;
          if (it.kind === 'egg') burst(it.x, GROUND, '#FFF8E1', 6);
        }
      });
      items = items.filter(it => !it.gone);

      particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt; });
      particles = particles.filter(p => p.life > 0);
      if (shake > 0) shake = Math.max(0, shake - dt);
    }

    function catchEgg(it) {
      if (!target.letter) { burst(it.x, it.y, '#FFF8E1', 6); return; } // between words: no penalty
      if (it.ch === target.letter) {
        score += 10; caught++;
        player.jump = 1;
        EO.sfx.good();
        burst(it.x, it.y, '#FFD54F', 14);
        if (mode === 'spell') {
          target.pos++;
          if (target.pos >= target.word.length) {
            score += 20;
            EO.sfx.win();
            EO.speech.sayList([target.word.toLowerCase(), 'Great job!'], null, 60);
            setTimeout(() => state === 'play' && newTarget(), 1700);
            target.letter = null;
          } else {
            target.letter = target.word[target.pos];
          }
        } else {
          if (mode === 'first') EO.speech.sayList([{ text: target.letter, clip: EO.alphabetClip(target.letter) }, target.word], null, 40); // “A, apple!”
          else EO.speech.say('Yes!');
          const t = target; target = Object.assign({}, t, { letter: null });
          setTimeout(() => state === 'play' && newTarget(), mode === 'first' ? 1700 : 900);
        }
        if (caught % 5 === 0) { level++; floatText('Level ' + level + '!'); }
      } else {
        loseHeart('Oops! That was ' + it.ch + '.');
        burst(it.x, it.y, '#FF8A80', 10);
      }
    }

    function loseHeart(msg) {
      hearts--; shake = 0.35;
      EO.sfx.bad();
      floatText(msg);
      if (hearts <= 0) gameOver();
    }

    const floats = [];
    function floatText(t) { floats.push({ t, life: 1.6 }); }

    function burst(x, y, color, n) {
      for (let i = 0; i < (n || 10); i++) {
        particles.push({ x, y, vx: (Math.random() - .5) * 300, vy: -Math.random() * 300, life: .7, color });
      }
    }

    /* ---------------- Drawing ---------------- */
    function draw() {
      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - .5) * 12 * shake, (Math.random() - .5) * 12 * shake);
      ctx.drawImage(bg, 0, 0, W, H);
      smoke.forEach(s => { ctx.fillStyle = `rgba(120,120,120,${s.a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); });

      if (player) {
        items.forEach(drawItem);
        // Rory
        const jy = Math.sin(player.jump * Math.PI) * 40;
        ctx.save();
        ctx.translate(player.x, player.y - jy);
        ctx.scale(player.face, 1);
        if (rory.complete) ctx.drawImage(rory, -player.w / 2, -player.h, player.w, player.h);
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,.15)';
        ctx.beginPath(); ctx.ellipse(player.x, GROUND + 4, 40 - jy / 3, 7, 0, 0, Math.PI * 2); ctx.fill();

        particles.forEach(p => { ctx.globalAlpha = Math.max(0, p.life / .7); ctx.fillStyle = p.color; ctx.fillRect(p.x - 4, p.y - 4, 8, 8); });
        ctx.globalAlpha = 1;
        drawHUD();
      }
      ctx.restore();
    }

    function drawItem(it) {
      ctx.save();
      ctx.translate(it.x, it.y);
      if (it.kind === 'rock') {
        ctx.rotate(it.rot);
        ctx.fillStyle = '#6D4C41';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * Math.PI * 2, r = it.r * (i % 2 ? .82 : 1);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FF7043';
        ctx.beginPath(); ctx.arc(5, -4, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // flame trail
        ctx.fillStyle = 'rgba(255,152,0,.35)';
        ctx.beginPath(); ctx.ellipse(it.x, it.y - 28, 10, 18, 0, 0, Math.PI * 2); ctx.fill();
        return;
      }
      ctx.rotate(Math.sin(performance.now() / 300 + it.wob) * 0.12);
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = '#E0D6C2'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, it.r * .82, it.r, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = it.spot;
      [[-14, -14, 5], [13, -8, 4], [-10, 14, 4], [14, 16, 5]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#2D3436';
      ctx.font = 'bold 30px "Fredoka", "Baloo 2", "Comic Sans MS", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(it.ch, 0, 2);
      ctx.restore();
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }

    function drawHUD() {
      const font = '"Fredoka", "Baloo 2", "Comic Sans MS", sans-serif';
      // score & level
      ctx.fillStyle = 'rgba(255,255,255,.85)'; roundRect(12, 12, 170, 64, 14); ctx.fill();
      ctx.fillStyle = '#2D3436'; ctx.font = `bold 22px ${font}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('⭐ ' + score, 26, 40);
      ctx.font = `16px ${font}`; ctx.fillText('Level ' + level, 26, 64);
      // hearts
      ctx.fillStyle = 'rgba(255,255,255,.85)'; roundRect(W - 142, 12, 130, 44, 14); ctx.fill();
      ctx.font = `24px ${font}`; ctx.textAlign = 'center';
      ctx.fillText('❤️'.repeat(Math.max(0, hearts)) + '🤍'.repeat(Math.max(0, 3 - hearts)), W - 77, 44);
      // target panel
      ctx.fillStyle = 'rgba(255,255,255,.92)'; roundRect(W / 2 - 170, 10, 340, 78, 18); ctx.fill();
      ctx.strokeStyle = '#5BC26A'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#2D3436'; ctx.textAlign = 'center';
      ctx.font = `15px ${font}`;
      const tip = mode === 'first' ? 'Catch the FIRST letter!' : mode === 'case' ? 'Catch the small letter!' : 'Spell the word!';
      ctx.fillText(tip, W / 2, 30);
      ctx.font = `bold 36px ${font}`;
      let label;
      if (mode === 'spell') label = target.word.split('').map((c, i) => i < target.pos ? c : '_').join(' ');
      else label = target.letter ? target.label : (mode === 'first' ? target.word : target.word + ' ' + target.word.toLowerCase());
      ctx.fillText((target.pic ? target.pic + '  ' : '') + label, W / 2, 74);
      // floating messages
      floats.forEach((f, i) => {
        f.life -= 1 / 60;
        ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
        ctx.font = `bold 30px ${font}`; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2D3436'; ctx.lineWidth = 6;
        const y = 160 - (1.6 - f.life) * 30 + i * 36;
        ctx.strokeText(f.t, W / 2, y); ctx.fillText(f.t, W / 2, y);
        ctx.globalAlpha = 1;
      });
      for (let i = floats.length - 1; i >= 0; i--) if (floats[i].life <= 0) floats.splice(i, 1);
    }

    /* ---------------- Screens ---------------- */
    function menu() {
      state = 'menu';
      overlay.classList.add('show');
      overlay.innerHTML = `
        <div class="game-card">
          ${EO.charSVG('rory', 90, 'bob')}
          <h2>Rory’s Egg Catch</h2>
          <p>Help Rory catch the eggs with the right letters.<br>Watch out for volcano rocks! 🌋</p>
          <div class="mode-buttons">
            <button class="btn primary big" data-mode="first">🍎 First Letter</button>
            <button class="btn primary big" data-mode="spell">🐱 Spell It</button>
            <button class="btn primary big" data-mode="case">🔠 Big &amp; Small</button>
          </div>
          <p class="best">🏆 Best score: ${EO.progress.best('dino-catch')}</p>
        </div>`;
      overlay.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => start(b.dataset.mode)));
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function gameOver() {
      state = 'over';
      EO.progress.setBest('dino-catch', score);
      const stars = score >= 200 ? 3 : score >= 100 ? 2 : 1;
      EO.progress.setStars('game-dino-catch', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); }
      EO.speech.say('Game over! Thanks for playing!'); // the card shows the score
      overlay.classList.add('show');
      overlay.innerHTML = `
        <div class="game-card">
          ${EO.charSVG('rory', 90, 'jump')}
          <h2>Game Over!</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">Score: <b>${score}</b> &nbsp;·&nbsp; 🏆 Best: <b>${EO.progress.best('dino-catch')}</b></p>
          <div class="mode-buttons">
            <button class="btn primary big again">↻ Play again</button>
            <button class="btn big modes">Change mode</button>
          </div>
        </div>`;
      overlay.querySelector('.again').addEventListener('click', () => start());
      overlay.querySelector('.modes').addEventListener('click', menu);
    }

    function togglePause() {
      if (state === 'play') {
        state = 'paused';
        overlay.classList.add('show');
        overlay.innerHTML = `<div class="game-card"><h2>⏸ Paused</h2><button class="btn primary big resume">▶ Keep playing</button></div>`;
        overlay.querySelector('.resume').addEventListener('click', togglePause);
      } else if (state === 'paused') {
        overlay.classList.remove('show'); overlay.innerHTML = '';
        state = 'play'; last = performance.now();
      }
    }

    /* ---------------- Input ---------------- */
    function key(e, down) {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') { keys.left = down; e.preventDefault(); }
      if (k === 'arrowright' || k === 'd') { keys.right = down; e.preventDefault(); }
      if (down && k === 'p') togglePause();
    }
    const kd = e => key(e, true), ku = e => key(e, false);
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);

    function toCanvasX(e) {
      const r = canvas.getBoundingClientRect();
      return (e.clientX - r.left) / r.width * W;
    }
    canvas.addEventListener('pointerdown', e => { pointerX = toCanvasX(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'mouse') pointerX = toCanvasX(e); });
    canvas.addEventListener('pointerup', () => { pointerX = null; });
    canvas.addEventListener('pointerleave', () => { pointerX = null; });

    function hold(btn, prop) {
      const on = e => { e.preventDefault(); keys[prop] = true; };
      const off = () => { keys[prop] = false; };
      btn.addEventListener('pointerdown', on);
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, off));
    }
    hold(container.querySelector('.ctl.left'), 'left');
    hold(container.querySelector('.ctl.right'), 'right');
    container.querySelector('.ctl.pause').addEventListener('click', togglePause);
    container.querySelector('.ctl.say').addEventListener('click', () => target && EO.speech.say(target.speak, { clip: target.clip }));

    const vis = () => { if (document.hidden && state === 'play') togglePause(); };
    document.addEventListener('visibilitychange', vis);

    menu();

    return function destroy() {
      state = 'stopped';
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
      document.removeEventListener('visibilitychange', vis);
    };
  }

  EO.registerGame({
    id: 'dino-catch',
    title: 'Rory’s Egg Catch',
    icon: '🦖',
    audience: 'kids',
    character: 'rory',
    description: 'Move Rory the Dino to catch eggs with the right letters. Three modes: First Letter, Spell It, and Big & Small.',
    mount
  });
})();
