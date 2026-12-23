/*
 * Sort It! — a word card appears; send it to the right basket (tap a basket, press ← / →, or swipe the card).
 * 12 cards a round. A wrong answer shows the right basket, so every round teaches something.
 * Add a topic: add an entry to SETS with two basket names (left, right) and the words for each (l, r).
 * Words can show a picture: write 'cat 🐱' (the picture is shown, the word is spoken).
 */
(function () {
  const SETS = {
    kids: {
      'k-animals-food': { title: '🐾 Animals or 🍎 food?', left: '🐾 Animals', right: '🍎 Food',
        l: ['cat 🐱', 'dog 🐶', 'cow 🐮', 'pig 🐷', 'duck 🦆', 'lion 🦁', 'frog 🐸', 'horse 🐴'],
        r: ['apple 🍎', 'bread 🍞', 'cheese 🧀', 'banana 🍌', 'pizza 🍕', 'egg 🥚', 'grapes 🍇', 'corn 🌽'] },
      'k-one-many': { title: '1️⃣ One or ✋ many?', left: '1️⃣ One', right: '✋ Many',
        l: ['cat', 'box', 'bus', 'foot', 'child', 'mouse', 'apple', 'tooth'],
        r: ['cats', 'boxes', 'buses', 'feet', 'children', 'mice', 'apples', 'teeth'] },
      'k-short-long': { title: '🐱 Short a or 🎂 long a?', left: '🐱 short a (cat)', right: '🎂 long a (cake)',
        l: ['cap', 'hat', 'man', 'bag', 'map', 'fan', 'can', 'pan'],
        r: ['cape', 'gate', 'lake', 'game', 'tape', 'snake', 'cane', 'plate'] },
      'k-ar-or': { title: '🚗 “ar” or 🌽 “or”?', left: '🚗 ar (car)', right: '🌽 or (corn)',
        l: ['star', 'park', 'farm', 'shark', 'jar', 'arm', 'yard', 'card'],
        r: ['fork', 'horse', 'storm', 'short', 'sport', 'north', 'corn', 'born'] },
      'k-claps': { title: '👏 One clap or 👏👏 two?', left: '👏 1 clap', right: '👏👏 2 claps',
        l: ['cat 🐱', 'sun ☀️', 'dog 🐶', 'fish 🐟', 'hat 🎩', 'frog 🐸', 'bed 🛏️', 'tree 🌳'],
        r: ['rabbit 🐰', 'pencil ✏️', 'picnic 🧺', 'popcorn 🍿', 'monkey 🐵', 'kitten 🐱', 'robot 🤖', 'carrot 🥕'] }
    },
    adults: {
      'a-countable': { title: '🔢 Countable or uncountable?', left: 'Countable (a / many)', right: 'Uncountable (some / much)',
        l: ['chair', 'idea', 'job', 'coin', 'suitcase', 'problem', 'dollar', 'suggestion'],
        r: ['furniture', 'advice', 'information', 'luggage', 'homework', 'traffic', 'money', 'equipment'] },
      'a-make-do': { title: '🛠️ make or do?', left: 'make', right: 'do',
        l: ['a mistake', 'a decision', 'money', 'a phone call', 'friends', 'progress', 'an appointment', 'noise'],
        r: ['homework', 'the dishes', 'the laundry', 'a favor', 'business', 'your best', 'research', 'exercise'] },
      'a-regular': { title: '⏮️ Regular or irregular past?', left: 'Regular (-ed)', right: 'Irregular',
        l: ['worked', 'played', 'studied', 'stopped', 'decided', 'traveled', 'planned', 'tried'],
        r: ['went', 'bought', 'taught', 'felt', 'left', 'chose', 'kept', 'understood'] },
      'a-us-uk': { title: '🇺🇸 American or 🇬🇧 British?', left: '🇺🇸 American', right: '🇬🇧 British',
        l: ['apartment', 'elevator', 'truck', 'gas', 'cookie', 'vacation', 'sidewalk', 'trash'],
        r: ['flat', 'lift', 'lorry', 'petrol', 'biscuit', 'holiday', 'pavement', 'rubbish'] },
      'a-formal': { title: '🎩 Formal or casual?', left: '🎩 Formal', right: '👕 Casual',
        l: ['purchase', 'assist', 'regarding', 'request', 'sufficient', 'inform', 'however', 'receive'],
        r: ['buy', 'help out', 'about', 'ask for', 'enough', 'let … know', 'but', 'get'] }
    }
  };
  const PER_ROUND = 12;
  const PIC = /\s*([\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}][\u{FE0F}\u{200D}\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]*)$/u;
  const split = w => { const m = w.match(PIC); return m ? { word: w.slice(0, m.index), pic: m[1] } : { word: w, pic: '' }; };

  function mount(container) {
    const U = EO.util;
    let st = null, timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    const setOf = key => SETS.kids[key] || SETS.adults[key];

    function onKey(e) {
      if (!st || st.lock) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); choose(0); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); choose(1); }
    }
    window.addEventListener('keydown', onKey);

    function stop() { timers.forEach(clearTimeout); timers = []; }

    function startScreen() {
      stop(); st = null;
      const prev = EO.progress.get('soChoice') || 'k-animals-food';
      const opts = grp => Object.entries(grp).map(([k, v]) => `<option value="${k}" ${k === prev ? 'selected' : ''}>${U.esc(v.title)}</option>`).join('');
      container.innerHTML = `
        <div class="sb-start so-start">
          ${EO.charSVG('max', 130, 'bob')}
          <h2>Sort the words!</h2>
          <p class="muted">A word card pops up. Send it to the right basket: tap the basket, press ← or →, or swipe the card. ${PER_ROUND} cards a round.</p>
          <label class="sb-label">Topic: <select class="so-set">
            <optgroup label="Kids">${opts(SETS.kids)}</optgroup>
            <optgroup label="Adults">${opts(SETS.adults)}</optgroup>
          </select></label>
          <button class="btn primary big so-go">🧺 Start</button>
          <p class="small muted so-best"></p>
        </div>`;
      const sel = container.querySelector('.so-set');
      const best = () => { const b = EO.progress.best('so-' + sel.value); container.querySelector('.so-best').textContent = b ? `Your best for this topic: ${b} of ${PER_ROUND}` : ''; };
      sel.addEventListener('change', best); best();
      container.querySelector('.so-go').addEventListener('click', () => { EO.progress.set('soChoice', sel.value); play(sel.value); });
    }

    function play(key) {
      stop();
      const set = setOf(key), kids = !!SETS.kids[key];
      EO.voiceFor = kids ? 'kids' : 'adults';
      const half = PER_ROUND / 2;
      const cards = U.shuffle([
        ...U.sample(set.l, half).map(w => Object.assign(split(w), { side: 0 })),
        ...U.sample(set.r, half).map(w => Object.assign(split(w), { side: 1 }))
      ]);
      st = { key, set, kids, cards, i: 0, good: 0, missed: [], lock: false, start: Date.now() };
      container.innerHTML = `
        <div class="so-game ${kids ? 'kids' : ''}">
          <div class="so-top"><span class="so-n">Card 1 of ${PER_ROUND}</span><span>✅ <b class="so-good">0</b></span></div>
          <div class="so-stage">
            <button class="so-bin so-l" data-side="0"><span class="so-bin-ico">🧺</span><b>${U.esc(set.left)}</b><small class="so-cnt">0</small></button>
            <div class="so-slot"></div>
            <button class="so-bin so-r" data-side="1"><span class="so-bin-ico">🧺</span><b>${U.esc(set.right)}</b><small class="so-cnt">0</small></button>
          </div>
          <p class="muted small center">Tap a basket · ← → keys · or swipe the card</p>
          <div class="row center"><button class="btn so-stop">✖ Stop</button></div>
        </div>`;
      container.querySelectorAll('.so-bin').forEach(b => b.addEventListener('click', () => choose(+b.dataset.side)));
      container.querySelector('.so-stop').addEventListener('click', startScreen);
      showCard();
    }

    function showCard() {
      const s = st, c = s.cards[s.i];
      container.querySelector('.so-n').textContent = `Card ${s.i + 1} of ${PER_ROUND}`;
      const slot = container.querySelector('.so-slot');
      slot.innerHTML = `<div class="so-card enter" tabindex="0" aria-live="polite">
          ${c.pic ? `<span class="so-pic">${c.pic}</span>` : ''}<span class="so-word">${U.esc(c.word)}</span>
          <button class="btn-speak so-say" aria-label="Listen">🔊</button></div>`;
      const card = slot.querySelector('.so-card');
      card.querySelector('.so-say').addEventListener('click', e => { e.stopPropagation(); EO.speech.say(c.word); });
      later(() => card.classList.remove('enter'), 30);
      if (s.kids) EO.speech.say(c.word);
      // swipe / drag the card
      let x0 = null;
      card.addEventListener('pointerdown', e => { if (e.target.closest('.so-say')) return; x0 = e.clientX; card.setPointerCapture(e.pointerId); card.classList.add('drag'); });
      card.addEventListener('pointermove', e => { if (x0 !== null) card.style.transform = `translateX(${e.clientX - x0}px) rotate(${(e.clientX - x0) / 20}deg)`; });
      const up = e => {
        if (x0 === null) return;
        const dx = e.clientX - x0; x0 = null;
        card.classList.remove('drag'); card.style.transform = '';
        if (Math.abs(dx) > 60) choose(dx < 0 ? 0 : 1);
      };
      card.addEventListener('pointerup', up);
      card.addEventListener('pointercancel', () => { x0 = null; card.classList.remove('drag'); card.style.transform = ''; });
    }

    function fly(side, then) {
      const card = container.querySelector('.so-card');
      if (card) { card.style.transform = ''; card.classList.add(side ? 'fly-r' : 'fly-l'); }
      const bin = container.querySelector(side ? '.so-r' : '.so-l');
      const cnt = bin.querySelector('.so-cnt'); cnt.textContent = +cnt.textContent + 1;
      later(then, 380);
    }

    function choose(side) {
      const s = st;
      if (!s || s.lock) return;
      s.lock = true;
      const c = s.cards[s.i], ok = side === c.side;
      const right = container.querySelector(c.side ? '.so-r' : '.so-l');
      const after = () => {
        if (st !== s) return;
        s.i++; s.lock = false;
        if (s.i >= s.cards.length) end(); else showCard();
      };
      if (ok) {
        s.good++;
        container.querySelector('.so-good').textContent = s.good;
        EO.sfx.good();
        right.classList.add('glow'); later(() => right.classList.remove('glow'), 400);
        fly(side, after);
      } else {
        s.missed.push(c);
        EO.sfx.bad();
        const wrong = container.querySelector(side ? '.so-r' : '.so-l');
        wrong.classList.add('shake'); right.classList.add('hint');
        const card = container.querySelector('.so-card');
        if (card) card.insertAdjacentHTML('beforeend', `<small class="so-fix">→ ${U.esc(c.side ? s.set.right : s.set.left)}</small>`);
        later(() => { wrong.classList.remove('shake'); right.classList.remove('hint'); fly(c.side, after); }, 1200);
      }
    }

    function end() {
      const s = st; st = null;
      stop();
      const secs = Math.round((Date.now() - s.start) / 1000);
      const stars = s.good >= 11 ? 3 : s.good >= 8 ? 2 : s.good >= 1 ? 1 : 0;
      const before = EO.progress.best('so-' + s.key);
      EO.progress.setBest('so-' + s.key, s.good);
      if (stars) EO.progress.setStars('game-sort-it', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'Super sorter!' : stars ? 'Nice sorting!' : 'Let’s try again!');
      container.innerHTML = `
        <div class="exercise results">
          ${EO.charSVG('max', 110, 'jump')}
          <h2>${stars === 3 ? 'Super sorter!' : stars ? 'Nice sorting!' : 'Keep practicing!'}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score"><b>${s.good}</b> of ${PER_ROUND} right · ${secs} seconds${s.good > before && before ? ' · 🎉 new best!' : ''}</p>
          ${s.missed.length ? `<div class="so-review"><p><b>Remember:</b></p><ul>${s.missed.map(c => `<li>${c.pic} <b>${U.esc(c.word)}</b> → ${U.esc(c.side ? s.set.right : s.set.left)}</li>`).join('')}</ul></div>` : ''}
          <div class="row center"><button class="btn primary big again">↻ Play again</button><button class="btn big change">⚙️ Change topic</button></div>
        </div>`;
      container.querySelector('.again').addEventListener('click', () => play(s.key));
      container.querySelector('.change').addEventListener('click', startScreen);
    }

    startScreen();
    return function destroy() { stop(); st = null; window.removeEventListener('keydown', onKey); };
  }

  EO.registerGame({
    id: 'sort-it',
    title: 'Sort It!',
    icon: '🧺',
    audience: 'all',
    character: 'max',
    description: 'Send each word card to the right basket: animals or food, one or many, short or long vowels, claps for kids; countable or not, make or do, past verbs, American or British, formal or casual for adults.',
    mount
  });
})();
