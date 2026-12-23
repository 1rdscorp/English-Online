/*
 * Word Search — find hidden words in a grid of letters.
 * Kids topics come from the kids lessons (each word shows its picture).
 * Adult topics are word lists below — add your own to ADULT_SETS.
 * Drag across the letters (or tap the first and the last letter).
 * “Print” makes a paper copy with the answer key on a second page.
 */
(function () {
  const ADULT_SETS = {
    'adult-jobs':    { title: '💼 Jobs', words: ['NURSE', 'TEACHER', 'DOCTOR', 'LAWYER', 'CASHIER', 'PILOT', 'CHEF', 'FARMER', 'DRIVER', 'DENTIST', 'SERVER', 'MECHANIC', 'PLUMBER', 'ENGINEER'] },
    'adult-town':    { title: '🏙️ Around town', words: ['BANK', 'LIBRARY', 'PHARMACY', 'MALL', 'PARK', 'SUBWAY', 'STORE', 'HOSPITAL', 'SCHOOL', 'BAKERY', 'GARAGE', 'STADIUM', 'DINER', 'MUSEUM'] },
    'adult-travel':  { title: '✈️ Travel', words: ['PASSPORT', 'TICKET', 'GATE', 'FLIGHT', 'HOTEL', 'LUGGAGE', 'SUITCASE', 'MAP', 'TOURIST', 'VISA', 'TAXI', 'AIRPORT', 'BOARDING', 'DELAY'] },
    'adult-food':    { title: '🍔 American food', words: ['BURGER', 'FRIES', 'PANCAKES', 'BAGEL', 'COOKIE', 'MUFFIN', 'TACO', 'PIZZA', 'SALAD', 'DONUT', 'CEREAL', 'SODA', 'BACON', 'WAFFLE'] },
    'adult-us-words':{ title: '🇺🇸 American words', words: ['APARTMENT', 'ELEVATOR', 'TRUCK', 'GAS', 'VACATION', 'SIDEWALK', 'TRASH', 'CANDY', 'PANTS', 'SNEAKERS', 'FAUCET', 'CHECK', 'FALL', 'ZIP'] },
    'adult-past':    { title: '⏮️ Irregular past verbs', words: ['WENT', 'SAW', 'ATE', 'BOUGHT', 'THOUGHT', 'TOOK', 'MADE', 'WROTE', 'DROVE', 'CAME', 'KNEW', 'SPOKE', 'BROKE', 'FOUND'] },
    'adult-feelings':{ title: '🙂 Feelings & adjectives', words: ['HAPPY', 'TIRED', 'ANGRY', 'NERVOUS', 'PROUD', 'BORED', 'EXCITED', 'CALM', 'UPSET', 'SCARED', 'HUNGRY', 'BUSY', 'GRATEFUL', 'CONFUSED'] }
  };
  const SKIP = ['sight-words', 'numbers', 'hello', 'numbers-100', 'calendar', 'where-is-it'];
  const LEVELS = {
    easy:   { size: 8,  words: 6,  dirs: [[1, 0], [0, 1]], label: 'Easy (8×8, → ↓)' },
    medium: { size: 10, words: 8,  dirs: [[1, 0], [0, 1], [1, 1]], label: 'Medium (10×10, + diagonal)' },
    hard:   { size: 12, words: 10, dirs: [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1], [-1, 1]], label: 'Hard (12×12, any direction)' }
  };
  const COLORS = ['#FFD166', '#06D6A0', '#74B9FF', '#FF9FF3', '#FDA085', '#A29BFE', '#55EFC4', '#FAB1A0', '#81ECEC', '#FFEAA7', '#B8E994', '#F8C291'];
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function kidSets() {
    const sets = {};
    EO.kidsLessons.filter(l => !SKIP.includes(l.id)).forEach(l => {
      const seen = new Set();
      const items = l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items)
        .filter(i => /^[a-z]{3,8}$/i.test(i.word) && !seen.has(i.word.toLowerCase()) && seen.add(i.word.toLowerCase()))
        .map(i => ({ word: i.word.toUpperCase(), say: i.word, pic: i.pic, svg: i.svg, img: i.img }));
      if (items.length >= 6) sets['kids-' + l.id] = { title: `${l.icon} ${l.title}`, items };
    });
    return sets;
  }

  /** Place words in a size×size grid. Returns { grid, placed } (words that did not fit are left out). */
  function build(words, size, dirs) {
    const grid = Array.from({ length: size }, () => Array(size).fill(''));
    const placed = [];
    words.slice().sort((a, b) => b.word.length - a.word.length).forEach(w => {
      const s = w.word;
      if (s.length > size) return;
      for (let tries = 0; tries < 300; tries++) {
        const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
        const x = Math.floor(Math.random() * size), y = Math.floor(Math.random() * size);
        const ex = x + dx * (s.length - 1), ey = y + dy * (s.length - 1);
        if (ex < 0 || ey < 0 || ex >= size || ey >= size) continue;
        let ok = true;
        for (let i = 0; i < s.length && ok; i++) { const c = grid[y + dy * i][x + dx * i]; if (c && c !== s[i]) ok = false; }
        if (!ok) continue;
        const cells = [];
        for (let i = 0; i < s.length; i++) { grid[y + dy * i][x + dx * i] = s[i]; cells.push([x + dx * i, y + dy * i]); }
        placed.push(Object.assign({}, w, { cells }));
        return;
      }
    });
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!grid[y][x]) grid[y][x] = ABC[Math.floor(Math.random() * 26)];
    return { grid, placed };
  }

  function mount(container) {
    const U = EO.util;
    const KIDS = kidSets();
    let state = null, timer = 0, seconds = 0, hints = 0, start = null, dragging = false, line = [];

    container.innerHTML = `
      <div class="mm-bar no-print">
        <label>Topic: <select class="wsr-topic">
          <optgroup label="Kids">${Object.entries(KIDS).map(([k, v]) => `<option value="${k}">${U.esc(v.title)}</option>`).join('')}</optgroup>
          <optgroup label="Adults">${Object.entries(ADULT_SETS).map(([k, v]) => `<option value="${k}">${U.esc(v.title)}</option>`).join('')}</optgroup>
        </select></label>
        <label>Level: <select class="wsr-level">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select></label>
        <button class="btn primary wsr-new">↻ New puzzle</button>
      </div>
      <div class="mm-stats no-print"><span>✅ Found: <span class="wsr-found">0</span>/<span class="wsr-total">0</span></span><span>⏱️ <span class="wsr-time">0:00</span></span>
        <button class="btn small-btn wsr-hint">💡 Hint</button><button class="btn small-btn wsr-print">🖨️ Print</button></div>
      <div class="wsr-wrap">
        <h2 class="wsr-title print-only"></h2>
        <div class="wsr-grid" role="grid" aria-label="Word search letters"></div>
        <ul class="wsr-list" aria-label="Words to find"></ul>
      </div>
      <p class="game-help no-print">Drag across a word — or tap its first letter, then its last letter.</p>
      <div class="wsr-result no-print"></div>
      <div class="wsr-key print-only"></div>`;

    const $ = c => container.querySelector(c);
    const gridEl = $('.wsr-grid'), listEl = $('.wsr-list');
    const topicSel = $('.wsr-topic'), levelSel = $('.wsr-level');
    // remember the last topic and level
    const saved = EO.progress.get('wsChoice');
    if (saved && (KIDS[saved.topic] || ADULT_SETS[saved.topic])) { topicSel.value = saved.topic; levelSel.value = saved.level; }

    function clock() { seconds++; $('.wsr-time').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; }

    function newGame() {
      clearInterval(timer); timer = 0; seconds = 0; hints = 0; start = null; line = [];
      $('.wsr-time').textContent = '0:00'; $('.wsr-result').innerHTML = '';
      const lv = LEVELS[levelSel.value], key = topicSel.value;
      EO.voiceFor = KIDS[key] ? 'kids' : 'adults';
      EO.progress.set('wsChoice', { topic: key, level: levelSel.value });
      const pool = KIDS[key] ? KIDS[key].items : ADULT_SETS[key].words.map(w => ({ word: w, say: w.toLowerCase() }));
      const pick = U.sample(pool.filter(w => w.word.length <= lv.size), lv.words);
      const { grid, placed } = build(pick, lv.size, lv.dirs);
      state = { grid, placed, size: lv.size, found: new Set(), kids: !!KIDS[key], title: (KIDS[key] || ADULT_SETS[key]).title };
      gridEl.style.setProperty('--n', lv.size);
      gridEl.innerHTML = grid.map((row, y) => row.map((ch, x) =>
        `<span class="wsr-cell" role="gridcell" data-x="${x}" data-y="${y}">${ch}</span>`).join('')).join('');
      listEl.innerHTML = placed.slice().sort((a, b) => a.word.localeCompare(b.word)).map(w =>
        `<li data-w="${w.word}">${state.kids ? U.picHTML(w, 'wsr-pic') : ''}<span>${w.word}</span></li>`).join('');
      listEl.classList.toggle('kids', state.kids);
      $('.wsr-found').textContent = 0; $('.wsr-total').textContent = placed.length;
      $('.wsr-title').textContent = `Word Search: ${state.title.replace(/^\S+\s/, '')}`;
      $('.wsr-key').innerHTML = '';
    }

    const cellAt = (x, y) => gridEl.querySelector(`.wsr-cell[data-x="${x}"][data-y="${y}"]`);

    /** Cells on a straight line (row, column or diagonal) from a to b, or [] if not straight. */
    function lineCells(a, b) {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return [];
      const n = Math.max(Math.abs(dx), Math.abs(dy));
      const sx = Math.sign(dx), sy = Math.sign(dy);
      return Array.from({ length: n + 1 }, (_, i) => [a[0] + sx * i, a[1] + sy * i]);
    }

    function paintLine(cells) {
      gridEl.querySelectorAll('.wsr-cell.sel').forEach(c => c.classList.remove('sel'));
      cells.forEach(([x, y]) => { const c = cellAt(x, y); if (c) c.classList.add('sel'); });
    }

    function tryWord(cells) {
      if (cells.length < 2) return false;
      const key = cells.map(c => c.join(',')).join(' ');
      const rev = cells.slice().reverse().map(c => c.join(',')).join(' ');
      const w = state.placed.find(p => !state.found.has(p.word) && [key, rev].includes(p.cells.map(c => c.join(',')).join(' ')));
      if (!w) return false;
      state.found.add(w.word);
      const color = COLORS[(state.found.size - 1) % COLORS.length];
      w.cells.forEach(([x, y]) => { const c = cellAt(x, y); c.classList.add('found'); c.style.setProperty('--hl', color); });
      const li = listEl.querySelector(`li[data-w="${w.word}"]`);
      li.classList.add('done'); li.style.setProperty('--hl', color);
      $('.wsr-found').textContent = state.found.size;
      EO.sfx.good(); EO.speech.say(w.say || w.word.toLowerCase());
      if (state.found.size === state.placed.length) setTimeout(win, 500);
      return true;
    }

    function cellFromEvent(e) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const c = el && el.closest && el.closest('.wsr-cell');
      return c && gridEl.contains(c) ? [+c.dataset.x, +c.dataset.y] : null;
    }

    gridEl.addEventListener('pointerdown', e => {
      const p = cellFromEvent(e);
      if (!p) return;
      e.preventDefault();
      if (!timer && state.found.size < state.placed.length) timer = setInterval(clock, 1000);
      if (start && (start[0] !== p[0] || start[1] !== p[1])) {
        // second tap of “tap first letter, then last letter”
        const cells = lineCells(start, p);
        start = null; paintLine([]);
        if (!tryWord(cells)) { gridEl.classList.add('shake'); setTimeout(() => gridEl.classList.remove('shake'), 400); }
        return;
      }
      start = p; dragging = true; line = [p]; paintLine(line); EO.sfx.pop();
      try { gridEl.setPointerCapture(e.pointerId); } catch (err) {}
    });
    gridEl.addEventListener('pointermove', e => {
      if (!dragging) return;
      const p = cellFromEvent(e);
      if (!p) return;
      const cells = lineCells(start, p);
      if (cells.length) { line = cells; paintLine(line); }
    });
    gridEl.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      if (line.length > 1) {
        const ok = tryWord(line);
        start = null; paintLine([]);
        if (!ok) { gridEl.classList.add('shake'); setTimeout(() => gridEl.classList.remove('shake'), 400); }
      } // one cell: keep it selected and wait for the second tap
    });
    gridEl.addEventListener('pointercancel', () => { dragging = false; start = null; paintLine([]); });

    listEl.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (li) { const w = state.placed.find(p => p.word === li.dataset.w); EO.speech.say(w.say || w.word.toLowerCase()); }
    });

    $('.wsr-hint').addEventListener('click', () => {
      const left = state.placed.filter(p => !state.found.has(p.word));
      if (!left.length) return;
      hints++;
      const w = left[Math.floor(Math.random() * left.length)];
      const c = cellAt(w.cells[0][0], w.cells[0][1]);
      c.classList.remove('hint'); void c.offsetWidth; c.classList.add('hint');
      EO.speech.sayList(['Look for…', w.say || w.word.toLowerCase(), 'It starts with…', { text: w.word[0], clip: EO.letterClip(w.word[0]) }], null, 60);
    });

    $('.wsr-print').addEventListener('click', () => {
      // answer key for the second printed page
      const n = state.size, mark = new Set(state.placed.flatMap(p => p.cells.map(c => c.join(','))));
      $('.wsr-key').innerHTML = `<h2>Answer key</h2><div class="wsr-grid key" style="--n:${n}">${state.grid.map((row, y) => row.map((ch, x) =>
        `<span class="wsr-cell ${mark.has(x + ',' + y) ? 'found' : ''}">${ch}</span>`).join('')).join('')}</div>`;
      window.print();
    });

    function win() {
      clearInterval(timer); timer = 0;
      const stars = hints === 0 ? 3 : hints <= 2 ? 2 : 1;
      EO.progress.setStars('game-word-search', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'Wow! You found every word!' : 'You found them all! Great job!');
      $('.wsr-result').innerHTML = `
        <div class="exercise results">
          ${EO.charSVG('zara', 100, 'jump')}
          <h2>You found all the words!</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">${$('.wsr-time').textContent} · ${hints} hint${hints === 1 ? '' : 's'}</p>
          <button class="btn primary big again">↻ New puzzle</button>
        </div>`;
      $('.wsr-result .again').addEventListener('click', () => { newGame(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      $('.wsr-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    [topicSel, levelSel].forEach(s => s.addEventListener('change', newGame));
    $('.wsr-new').addEventListener('click', newGame);
    newGame();
    return function destroy() { clearInterval(timer); };
  }

  EO.registerGame({
    id: 'word-search',
    title: 'Word Search',
    icon: '🔎',
    audience: 'all',
    character: 'zara',
    description: 'Find the hidden words in the letter grid. Kids topics with pictures, adult topics like jobs, travel and American words. You can print it, too!',
    mount
  });
})();
