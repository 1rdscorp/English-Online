/*
 * Spelling Bee — listen to a word, then spell it.
 * Kids word lists come from the kids lessons (with pictures).
 * Adult lists: American spellings (color, center, traveled…) and commonly misspelled words.
 * Two tries per word. Hints and "peek" cost points.
 */
(function () {
  /* word, clue sentence with ___ for the word, optional note shown after the answer */
  const ADULT_LISTS = {
    american: {
      title: '🇺🇸 American spellings',
      words: [
        ['color', 'What ___ is your new car?', 'British: colour'],
        ['favorite', 'Pizza is my ___ food.', 'British: favourite'],
        ['neighbor', 'My ___ has a big dog.', 'British: neighbour'],
        ['center', 'The shopping ___ is downtown.', 'British: centre'],
        ['theater', 'Let’s see a movie at the ___.', 'British: theatre'],
        ['organize', 'I need to ___ my closet.', 'British: organise'],
        ['realize', 'I didn’t ___ it was so late!', 'British: realise'],
        ['traveled', 'We ___ to Texas last summer.', 'British: travelled'],
        ['canceled', 'The flight was ___ because of the snow.', 'British: cancelled'],
        ['gray', 'The sky is ___ today.', 'British: grey'],
        ['check', 'Can I pay by ___?', 'British: cheque (for money)'],
        ['jewelry', 'She sells handmade ___.', 'British: jewellery'],
        ['pajamas', 'The kids are in their ___.', 'British: pyjamas'],
        ['program', 'This TV ___ is really funny.', 'British: programme'],
        ['defense', 'Our team has a strong ___.', 'British: defence'],
        ['license', 'You need a driver’s ___ to rent a car.', 'British: licence (noun)'],
        ['catalog', 'I ordered it from a ___.', 'British: catalogue'],
        ['analyze', 'Scientists ___ the data.', 'British: analyse'],
        ['airplane', 'The ___ landed in Denver.', 'British: aeroplane'],
        ['tire', 'I have a flat ___.', 'British: tyre'],
        ['mom', 'I call my ___ every Sunday.', 'British: mum'],
        ['fulfill', 'I want to ___ my dreams.', 'British: fulfil']
      ]
    },
    tricky: {
      title: '🧠 Commonly misspelled words',
      words: [
        ['because', 'I’m late ___ of the traffic.'],
        ['beautiful', 'What a ___ day!'],
        ['friend', 'She is my best ___.'],
        ['Wednesday', 'The meeting is on ___ — say WENZ-day.', 'The first “d” is silent.'],
        ['February', 'Valentine’s Day is in ___.', 'Don’t forget the first “r”!'],
        ['receive', 'Did you ___ my email?', '“i before e, except after c”'],
        ['necessary', 'Is it ___ to bring an ID?', 'one c, two s'],
        ['separate', 'Please keep the receipts ___.', 'there is “a rat” in separate'],
        ['definitely', 'I will ___ be there.', 'it has “finite” inside'],
        ['restaurant', 'Let’s try the new Thai ___.'],
        ['business', 'She owns a small ___.', 'bus + i + ness'],
        ['tomorrow', 'See you ___!', 'one m, two r'],
        ['government', 'The ___ announced a new law.', 'don’t forget the n'],
        ['calendar', 'Put the date on your ___.', 'ends in -ar'],
        ['library', 'I borrowed the book from the ___.'],
        ['schedule', 'What’s your work ___ this week?', 'Americans say SKED-jool'],
        ['embarrassed', 'I was so ___ when I fell!', 'two r, two s'],
        ['occasionally', 'I ___ work from home.', 'two c, one s, two l'],
        ['address', 'What’s your email ___?', 'two d, two s'],
        ['until', 'The store is open ___ 9 p.m.', 'only one l']
      ]
    }
  };
  const KID_LEVELS = {
    'kids-easy':   { title: '🐣 Kids — Easy (3–4 letters)', min: 3, max: 4 },
    'kids-medium': { title: '🐥 Kids — Medium (5–6 letters)', min: 5, max: 6 },
    'kids-hard':   { title: '🦅 Kids — Hard (7+ letters)', min: 7, max: 20 }
  };
  const ROUND = 10;

  const BEE_SVG = `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" class="sb-bee-svg" aria-hidden="true">
    <ellipse cx="45" cy="28" rx="20" ry="14" fill="#DFF6FF" stroke="#74B9FF" stroke-width="2" opacity=".9" transform="rotate(-20 45 28)"/>
    <ellipse cx="70" cy="26" rx="20" ry="14" fill="#DFF6FF" stroke="#74B9FF" stroke-width="2" opacity=".9" transform="rotate(20 70 26)"/>
    <ellipse cx="58" cy="60" rx="38" ry="28" fill="#FDCB6E"/>
    <path d="M44 34 Q40 60 44 86" stroke="#2D3436" stroke-width="9" fill="none"/>
    <path d="M64 33 Q60 60 64 87" stroke="#2D3436" stroke-width="9" fill="none"/>
    <polygon points="95,60 110,56 95,66" fill="#2D3436"/>
    <circle cx="26" cy="56" r="18" fill="#FDCB6E" stroke="#2D3436" stroke-width="3"/>
    <circle cx="20" cy="52" r="4" fill="#2D3436"/><circle cx="31" cy="52" r="4" fill="#2D3436"/>
    <circle cx="19" cy="51" r="1.4" fill="#fff"/><circle cx="30" cy="51" r="1.4" fill="#fff"/>
    <path d="M18 62 Q25 68 33 62" stroke="#2D3436" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="14" cy="60" r="3" fill="#FF7675" opacity=".6"/><circle cx="37" cy="60" r="3" fill="#FF7675" opacity=".6"/>
    <path d="M20 40 Q14 26 8 24" stroke="#2D3436" stroke-width="2.5" fill="none"/><circle cx="8" cy="24" r="3.5" fill="#2D3436"/>
    <path d="M30 39 Q32 25 38 21" stroke="#2D3436" stroke-width="2.5" fill="none"/><circle cx="38" cy="21" r="3.5" fill="#2D3436"/>
  </svg>`;

  function kidWords(level) {
    const seen = new Set(), out = [];
    EO.kidsLessons.forEach(l => l.sections.filter(s => s.type === 'vocab').forEach(s => s.items.forEach(it => {
      const w = it.word;
      if (!/^[A-Za-z]+$/.test(w) || seen.has(w.toLowerCase())) return;
      if (w.length < level.min || w.length > level.max) return;
      seen.add(w.toLowerCase());
      let clue = '';
      const re = new RegExp(`\\b${w}\\b`, 'i');
      if (it.sentence && re.test(it.sentence)) clue = it.sentence.replace(new RegExp(`\\b${w}\\b`, 'gi'), '___');
      out.push({ word: w, clue, pic: it.pic, svg: it.svg, img: it.img, sentence: it.sentence && re.test(it.sentence) ? it.sentence : '' });
    })));
    return out;
  }

  function adultWords(key) {
    return ADULT_LISTS[key].words.map(([word, clue, note]) => ({ word, clue, note: note || '', sentence: clue.replace('___', word) }));
  }

  function mount(container) {
    const U = EO.util;
    let words = [], idx = 0, typed = [], tries = 0, hints = 0, score = 0, firstTry = 0, streak = 0, listKey = 'kids-easy', locked = false;
    const isKids = () => listKey.startsWith('kids');
    const strip = s => String(s).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').trim();

    function startScreen() {
      locked = true;
      const opt = (k, t) => `<option value="${k}" ${k === listKey ? 'selected' : ''}>${U.esc(t)}</option>`;
      container.innerHTML = `
        <div class="sb-start">
          <div class="sb-bee bob">${BEE_SVG}</div>
          <h2>Welcome to the Spelling Bee!</h2>
          <p>Listen to the word, then spell it. You get <b>two tries</b> for each word. ${ROUND} words in a round.</p>
          <label class="sb-label">Word list:
            <select class="sb-list">
              <optgroup label="Kids">${Object.entries(KID_LEVELS).map(([k, v]) => opt(k, v.title)).join('')}</optgroup>
              <optgroup label="Adults">${Object.entries(ADULT_LISTS).map(([k, v]) => opt(k, v.title)).join('')}</optgroup>
            </select>
          </label>
          <button class="btn primary big sb-go">🐝 Start</button>
          <p class="muted small sb-kbline">⌨️ Press <kbd>Enter</kbd> to start. You can type the letters on your keyboard.</p>
          <p class="muted small">Best score: <b>${EO.progress.best('spelling-bee')}</b>${EO.speech.supported ? '' : ' · 🔇 Your browser can’t speak, so you will see a picture or a clue instead.'}</p>
        </div>`;
      container.querySelector('.sb-list').addEventListener('change', e => { listKey = e.target.value; });
      container.querySelector('.sb-go').addEventListener('click', start);
    }

    function start() {
      EO.voiceFor = isKids() ? 'kids' : 'adults';
      const pool = isKids() ? kidWords(KID_LEVELS[listKey]) : adultWords(listKey);
      words = U.sample(pool, Math.min(ROUND, pool.length));
      idx = 0; score = 0; firstTry = 0; streak = 0;
      board();
      nextWord();
    }

    function board() {
      const rows = isKids()
        ? ['abcdefg', 'hijklmn', 'opqrstu', 'vwxyz']
        : ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
      container.innerHTML = `
        <div class="sb-game ${isKids() ? 'kids' : 'adults'}">
          <div class="sb-top">
            <span>🐝 Word <b class="sb-n">1</b>/${words.length}</span>
            <span>⭐ Score: <b class="sb-score">0</b></span>
            <span>🔥 Streak: <b class="sb-streak">0</b></span>
          </div>
          <div class="sb-stage">
            <div class="sb-bee">${BEE_SVG}</div>
            <div class="sb-clue"></div>
          </div>
          <div class="row center sb-tools">
            <button class="btn primary sb-hear">🔊 Hear the word</button>
            <button class="btn sb-slow">🐢 Slowly</button>
            <button class="btn sb-sentence">💬 Use it in a sentence</button>
            <button class="btn sb-hint">💡 Hint</button>
            ${EO.speech.supported ? '' : '<button class="btn sb-peek">👀 Peek</button>'}
          </div>
          <div class="sb-slots" aria-live="polite"></div>
          <div class="sb-msg" aria-live="polite"></div>
          <div class="sb-keys">
            ${rows.map(r => `<div class="sb-row">${r.split('').map(c => `<button class="sb-key" data-k="${c}">${c}</button>`).join('')}</div>`).join('')}
            <div class="sb-row"><button class="sb-key wide sb-back" data-k="back" aria-label="Delete">⌫</button><button class="sb-key wide sb-enter" data-k="enter">Check ✔</button></div>
          </div>
          <p class="muted small center sb-kbhint">⌨️ Or use your keyboard: type the letters · <kbd>Backspace</kbd> delete · <kbd>Enter</kbd> check · <kbd>Space</kbd> hear again</p>
        </div>`;
      const $ = c => container.querySelector(c);
      $('.sb-hear').addEventListener('click', () => sayWord());
      $('.sb-slow').addEventListener('click', () => sayWord(0.55));
      $('.sb-sentence').addEventListener('click', () => {
        const w = words[idx];
        EO.speech.say(w.sentence ? strip(w.sentence) : `${w.word}.`);
      });
      $('.sb-hint').addEventListener('click', hint);
      const peek = $('.sb-peek');
      if (peek) peek.addEventListener('click', () => {
        if (locked) return;
        hints++;
        const m = $('.sb-msg'); m.className = 'sb-msg'; m.innerHTML = `<b class="sb-peekword">${U.esc(words[idx].word)}</b>`;
        setTimeout(() => { if (m.querySelector('.sb-peekword')) m.innerHTML = ''; }, 1500);
      });
      container.querySelectorAll('.sb-key').forEach(b => b.addEventListener('click', () => press(b.dataset.k)));
    }

    function sayWord(rate) {
      const w = words[idx]; if (!w) return;
      EO.speech.say(w.word, rate ? { rate } : undefined);
    }

    function nextWord() {
      if (idx >= words.length) return finish();
      const w = words[idx];
      typed = []; tries = 0; hints = 0; locked = false;
      const $ = c => container.querySelector(c);
      $('.sb-n').textContent = idx + 1;
      const pic = (w.pic || w.svg || w.img) ? `<div class="sb-pic">${U.picHTML(w)}</div>` : '';
      const clue = w.clue ? `<p class="sb-cluetext">“${U.esc(w.clue)}”</p>` : '';
      $('.sb-clue').innerHTML = `${pic}${clue}<p class="muted small">${w.word.length} letters</p>`;
      $('.sb-msg').className = 'sb-msg'; $('.sb-msg').innerHTML = '';
      $('.sb-keys').classList.remove('off'); $('.sb-enter').classList.remove('ready');
      drawSlots();
      setTimeout(() => {
        if (!w.sentence || isKids()) EO.speech.sayList(['Spell…', w.word], null, 60);
        else EO.speech.sayList(['Spell…', w.word, strip(w.sentence), w.word]);
      }, 300);
    }

    function drawSlots(marks) {
      const w = words[idx].word;
      container.querySelector('.sb-slots').innerHTML = w.split('').map((c, i) =>
        `<span class="sb-slot ${i === typed.length ? 'cur' : ''} ${marks ? marks[i] : ''}">${typed[i] ? U.esc(typed[i]) : ''}</span>`).join('');
    }

    function press(k) {
      if (locked) return;
      const w = words[idx].word;
      if (k === 'back') { typed.pop(); EO.sfx.pop(); }
      else if (k === 'enter') { if (typed.length === w.length) check(); return; }
      else if (/^[a-z]$/.test(k) && typed.length < w.length) { typed.push(k); EO.sfx.pop(); }
      drawSlots();
      const enter = container.querySelector('.sb-enter');
      if (enter) enter.classList.toggle('ready', typed.length === w.length);
    }

    function hint() {
      if (locked) return;
      const w = words[idx].word.toLowerCase();
      // keep the correct beginning, then reveal one more letter
      let n = 0;
      while (n < typed.length && typed[n] === w[n]) n++;
      if (n >= w.length) return;
      typed = w.slice(0, n + 1).split('');
      hints++;
      EO.sfx.pop();
      drawSlots();
      const m = container.querySelector('.sb-msg');
      m.className = 'sb-msg'; m.textContent = `💡 The next letter is “${w[n]}”.`;
    }

    function check() {
      const w = words[idx], target = w.word.toLowerCase(), guess = typed.join('');
      tries++;
      const msg = container.querySelector('.sb-msg');
      if (guess === target) {
        locked = true;
        const pts = Math.max(2, (tries === 1 ? 10 : 5) - hints * 3) + (streak >= 2 ? 2 : 0);
        score += pts;
        if (tries === 1 && !hints) { firstTry++; streak++; } else streak = 0;
        container.querySelector('.sb-score').textContent = score;
        container.querySelector('.sb-streak').textContent = streak;
        drawSlots(target.split('').map(() => 'right'));
        container.querySelector('.sb-keys').classList.add('off');
        msg.className = 'sb-msg good';
        msg.innerHTML = `${U.sample(['Bee-autiful!', 'Correct!', 'Buzz-tastic!', 'You got it!', 'Perfect spelling!'], 1)[0]} +${pts}${w.note ? `<br><small>${U.esc(w.note)}</small>` : ''}`;
        EO.sfx.good();
        container.querySelector('.sb-stage .sb-bee').classList.add('fly');
        EO.speech.sayList([w.word, 'Correct!'], null, 60);
        setTimeout(() => {
          const bee = container.querySelector('.sb-stage .sb-bee'); if (bee) bee.classList.remove('fly');
          idx++; nextWord();
        }, 2200);
        return;
      }
      EO.sfx.bad();
      streak = 0; container.querySelector('.sb-streak').textContent = 0;
      const marks = typed.map((c, i) => c === target[i] ? 'right' : 'wrong');
      drawSlots(marks);
      if (tries < 2) {
        msg.className = 'sb-msg bad';
        msg.textContent = 'Not quite! The green letters are right. Try again.';
        locked = true;
        setTimeout(() => {
          // keep the right letters at the start, remove the rest
          let n = 0; while (n < typed.length && typed[n] === target[n]) n++;
          typed = typed.slice(0, n);
          locked = false; drawSlots();
          container.querySelector('.sb-enter').classList.remove('ready');
        }, 1300);
      } else {
        locked = true;
        msg.className = 'sb-msg bad';
        container.querySelector('.sb-keys').classList.add('off');
        msg.innerHTML = `The word is <b>${U.esc(w.word)}</b>${w.note ? ` <small>(${U.esc(w.note)})</small>` : ''}`;
        EO.speech.sayList(['The word is…', w.word].concat(target.split('').map(c => ({ text: c, clip: EO.letterClip(c) }))), null, 60);
        const next = document.createElement('button');
        next.className = 'btn primary big sb-next';
        next.textContent = idx + 1 < words.length ? 'Next word ➜' : 'See my score ⭐';
        msg.appendChild(document.createElement('br'));
        msg.appendChild(next);
        next.addEventListener('click', () => { idx++; nextWord(); });
        next.focus();
      }
    }

    function finish() {
      locked = true;
      const total = words.length;
      const stars = firstTry >= total * 0.9 ? 3 : firstTry >= total * 0.6 ? 2 : 1;
      EO.progress.setStars('game-spelling-bee', stars);
      EO.progress.setBest('spelling-bee', score);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'You are a spelling champion!' : 'Great spelling! Keep practicing!');
      container.innerHTML = `
        <div class="exercise results">
          <div class="sb-bee jump">${BEE_SVG}</div>
          <h2>${stars === 3 ? '🏆 Spelling champion!' : 'Nice spelling!'}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">Score: <b>${score}</b> · Right on the first try: <b>${firstTry}</b> of <b>${total}</b></p>
          <p class="muted">Best score: ${EO.progress.best('spelling-bee')}</p>
          <div class="row center">
            <button class="btn primary big again">↻ Play again</button>
            <button class="btn big change">Change word list</button>
          </div>
        </div>`;
      container.querySelector('.again').addEventListener('click', start);
      container.querySelector('.change').addEventListener('click', startScreen);
      const el = document.getElementById('star-count'); if (el) el.textContent = EO.progress.totalStars();
      if (EO.certs) EO.certs.announce(container.querySelector('.results'));
    }

    /* letter from a key press; e.code works with any layout (Russian, Spanish…) and with IME keyboards */
    function keyLetter(e) {
      if (/^[a-zA-Z]$/.test(e.key)) return e.key.toLowerCase();
      const m = /^Key([A-Z])$/.exec(e.code || '');
      return m ? m[1].toLowerCase() : '';
    }

    function flashKey(k) {
      const b = container.querySelector(`.sb-key[data-k="${k}"]`);
      if (!b) return;
      b.classList.add('hit');
      setTimeout(() => b.classList.remove('hit'), 150);
    }

    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
      const enter = e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter';
      // start screen: Enter starts the game
      const go = container.querySelector('.sb-go');
      if (go) { if (enter) { e.preventDefault(); start(); } return; }
      // results screen: Enter plays again
      const again = container.querySelector('.results .again');
      if (again) { if (enter) { e.preventDefault(); start(); } return; }
      if (!container.querySelector('.sb-game')) return;
      // after the second miss: Enter goes to the next word
      const next = container.querySelector('.sb-next');
      if (next) { if (enter) { e.preventDefault(); next.click(); } return; }
      // Space hears the word again (and never re-clicks a focused button)
      if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); if (!e.repeat) sayWord(); return; }
      if (locked) { if (enter) e.preventDefault(); return; }
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); flashKey('back'); press('back'); }
      else if (enter) { e.preventDefault(); flashKey('enter'); press('enter'); }
      else {
        const k = keyLetter(e);
        if (k) { e.preventDefault(); flashKey(k); press(k); }
      }
    }
    document.addEventListener('keydown', onKey);

    startScreen();
    return function destroy() { document.removeEventListener('keydown', onKey); locked = true; };
  }

  EO.registerGame({
    id: 'spelling-bee',
    title: 'Spelling Bee',
    icon: '🐝',
    audience: 'all',
    character: 'jelly',
    description: 'Listen to a word and spell it. Kids lists with pictures, plus American spellings and tricky words for adults.',
    mount
  });
})();
