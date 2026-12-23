/*
 * Bubble Pop — word bubbles float up. Pop only the ones that match the rule (“Pop the ANIMALS!”).
 * 45-second rounds. A right pop = +1, a wrong pop = −1.
 * Add a topic: add an entry to SETS with a rule, words that match (yes) and words that don't (no).
 * Kids topics can show pictures: write a word as 'cat 🐱' (the picture is shown, the word is spoken).
 */
(function () {
  const SETS = {
    kids: {
      'k-animals':  { title: '🐾 Animals', rule: 'Pop the ANIMALS!', yes: ['cat 🐱', 'dog 🐶', 'cow 🐮', 'pig 🐷', 'lion 🦁', 'duck 🦆', 'frog 🐸', 'horse 🐴', 'fish 🐟', 'bird 🐦'], no: ['apple 🍎', 'car 🚗', 'ball ⚽', 'hat 🎩', 'cake 🎂', 'book 📚', 'tree 🌳', 'sock 🧦'] },
      'k-colors':   { title: '🎨 Colors', rule: 'Pop the COLORS!', yes: ['red', 'blue', 'green', 'yellow', 'pink', 'orange', 'purple', 'black', 'white', 'brown'], no: ['cat', 'run', 'big', 'sun', 'ten', 'hat', 'milk', 'bed'] },
      'k-rhyme':    { title: '🎶 Rhymes with “cat”', rule: 'Pop words that RHYME with CAT!', yes: ['hat', 'bat', 'mat', 'rat', 'sat', 'fat', 'flat', 'pat'], no: ['dog', 'sun', 'pig', 'bed', 'cup', 'cut', 'kit', 'hot'] },
      'k-magic-e':  { title: '🪄 Magic E words', rule: 'Pop the MAGIC E words (long vowel)!', yes: ['cake', 'kite', 'bone', 'cube', 'snake', 'bike', 'rope', 'game', 'nose', 'lake'], no: ['cat', 'kit', 'hop', 'cub', 'sun', 'pig', 'bed', 'dog'] },
      'k-bossy-r':  { title: '🦖 “ar” words', rule: 'Pop the words with “AR” (like car)!', yes: ['car', 'star', 'park', 'farm', 'shark', 'jar', 'arm', 'yard'], no: ['corn', 'bird', 'fork', 'girl', 'cat', 'her', 'turtle', 'hat'] },
      'k-numbers':  { title: '🔢 Numbers', rule: 'Pop the NUMBERS!', yes: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], no: ['dog', 'red', 'big', 'tree', 'run', 'hat', 'moon', 'shoe'] }
    },
    adults: {
      'a-past':     { title: '⏮️ Irregular past verbs', rule: 'Pop the IRREGULAR PAST verbs!', yes: ['went', 'saw', 'ate', 'bought', 'thought', 'took', 'wrote', 'drove', 'knew', 'brought', 'spoke', 'caught'], no: ['walked', 'played', 'goes', 'eat', 'buying', 'talked', 'seen', 'taken', 'write', 'studied'] },
      'a-verbs':    { title: '🏃 Verbs vs. nouns', rule: 'Pop the VERBS!', yes: ['decide', 'explain', 'borrow', 'arrive', 'improve', 'complain', 'suggest', 'deliver', 'apply', 'remember'], no: ['table', 'freedom', 'kitchen', 'idea', 'manager', 'decision', 'happiness', 'delivery', 'weather', 'advice'] },
      'a-us':       { title: '🇺🇸 American words', rule: 'Pop the AMERICAN English words!', yes: ['apartment', 'elevator', 'truck', 'gas', 'cookie', 'vacation', 'sidewalk', 'fall', 'trash', 'pants', 'check', 'line'], no: ['flat', 'lift', 'lorry', 'petrol', 'biscuit', 'holiday', 'pavement', 'crisps', 'rubbish', 'trousers', 'motorway', 'queue'] },
      'a-spelling': { title: '🐝 Correct spelling', rule: 'Pop the words that are SPELLED CORRECTLY!', yes: ['necessary', 'receive', 'separate', 'definitely', 'tomorrow', 'beginning', 'calendar', 'business', 'color', 'until'], no: ['neccessary', 'recieve', 'seperate', 'definately', 'tommorow', 'begining', 'calender', 'buisness', 'colour', 'untill'] },
      'a-formal':   { title: '🎩 Formal words', rule: 'Pop the FORMAL words!', yes: ['purchase', 'assist', 'require', 'inform', 'obtain', 'regarding', 'sufficient', 'request', 'however', 'therefore'], no: ['buy', 'help out', 'gonna', 'wanna', 'stuff', 'kids', 'guys', 'cool', 'a lot of', 'yeah'] }
    }
  };
  const ROUND = 45;

  function mount(container) {
    const U = EO.util;
    let raf = 0, spawnT = 0, clockT = 0, bubbles = [], st = null, last = 0;

    function startScreen() {
      stop();
      const prev = EO.progress.get('bpChoice') || 'k-animals';
      container.innerHTML = `
        <div class="sb-start bp-start">
          ${EO.charSVG('jelly', 130, 'bob')}
          <h2>Pop the right bubbles!</h2>
          <p class="muted">Bubbles with words float up. Read the rule, then pop only the bubbles that match. Watch out for the wrong ones!</p>
          <label class="sb-label">Topic: <select class="bp-set">
            <optgroup label="Kids">${Object.entries(SETS.kids).map(([k, v]) => `<option value="${k}" ${k === prev ? 'selected' : ''}>${U.esc(v.title)}</option>`).join('')}</optgroup>
            <optgroup label="Adults">${Object.entries(SETS.adults).map(([k, v]) => `<option value="${k}" ${k === prev ? 'selected' : ''}>${U.esc(v.title)}</option>`).join('')}</optgroup>
          </select></label>
          <button class="btn primary big bp-go">🫧 Start</button>
          <p class="small muted bp-best"></p>
        </div>`;
      const sel = container.querySelector('.bp-set');
      const best = () => { const b = EO.progress.best('bp-' + sel.value); container.querySelector('.bp-best').textContent = b ? `Your best score for this topic: ${b}` : ''; };
      sel.addEventListener('change', best); best();
      container.querySelector('.bp-go').addEventListener('click', () => { EO.progress.set('bpChoice', sel.value); play(sel.value); });
    }

    const setOf = key => SETS.kids[key] || SETS.adults[key];

    function play(key) {
      const set = setOf(key), kids = !!SETS.kids[key];
      EO.voiceFor = kids ? 'kids' : 'adults';
      st = { key, set, kids, left: ROUND, good: 0, bad: 0, missed: 0 };
      container.innerHTML = `
        <div class="bp-game">
          <div class="bp-top"><span class="bp-rule">${U.esc(set.rule)}</span>
            <span>✅ <b class="bp-good">0</b></span><span>❌ <b class="bp-bad">0</b></span><span>⏱️ <b class="bp-time">${ROUND}</b></span></div>
          <div class="bp-sea" aria-label="Bubbles. Tap the ones that match the rule.">
            <div class="bp-jelly">${EO.charSVG('jelly', 80, 'bob')}</div>
          </div>
          <div class="row center"><button class="btn bp-hear">🔊 Hear the rule</button><button class="btn bp-stop">✖ Stop</button></div>
        </div>`;
      const sea = container.querySelector('.bp-sea');
      sea.addEventListener('pointerdown', e => { const b = e.target.closest('.bp-bubble'); if (b) { e.preventDefault(); pop(b); } });
      sea.addEventListener('keydown', e => { const b = e.target.closest('.bp-bubble'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pop(b); } });
      container.querySelector('.bp-hear').addEventListener('click', () => EO.speech.say(set.rule));
      container.querySelector('.bp-stop').addEventListener('click', end);
      EO.speech.say(set.rule);
      const spawnEvery = kids ? 1150 : 900;
      const spawn = () => { addBubble(); spawnT = setTimeout(spawn, spawnEvery * (0.75 + Math.random() * 0.5)); };
      spawnT = setTimeout(spawn, 600);
      clockT = setInterval(() => {
        st.left--;
        const t = container.querySelector('.bp-time'); if (t) t.textContent = st.left;
        if (st.left <= 0) end();
      }, 1000);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function addBubble() {
      const sea = container.querySelector('.bp-sea');
      if (!sea || !st) return;
      // keep about half the bubbles correct, and avoid two of the same word on screen
      const on = new Set(bubbles.map(b => b.word));
      const yes = Math.random() < 0.5;
      const pool = (yes ? st.set.yes : st.set.no).filter(w => !on.has(w));
      if (!pool.length) return;
      const word = pool[Math.floor(Math.random() * pool.length)];
      const m = word.match(/^(.*?)\s*([\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\S*)$/u);
      const text = m ? m[1] : word, pic = m ? m[2] : '';
      const el = document.createElement('button');
      el.className = 'bp-bubble' + (pic ? ' pic' : '');
      el.innerHTML = pic ? `<span class="bp-pic">${pic}</span><span>${U.esc(text)}</span>` : U.esc(text);
      el.setAttribute('aria-label', text);
      const w = sea.clientWidth, h = sea.clientHeight;
      const size = Math.max(84, Math.min(130, 30 + text.length * 9));
      el.style.width = el.style.height = size + 'px';
      const x = Math.random() * Math.max(1, w - size);
      sea.appendChild(el);
      bubbles.push({ el, word, text, yes, x, y: h + 10, size, speed: (st.kids ? 38 : 52) * (0.8 + Math.random() * 0.5) * (h / 420), phase: Math.random() * 6 });
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      bubbles = bubbles.filter(b => {
        if (!b.el.isConnected) return false;
        b.y -= b.speed * dt;
        b.phase += dt * 2;
        b.el.style.transform = `translate(${b.x + Math.sin(b.phase) * 10}px, ${b.y}px)`;
        if (b.y < -b.size - 10) { if (b.yes) st.missed++; b.el.remove(); return false; }
        return true;
      });
      raf = requestAnimationFrame(frame);
    }

    function pop(el) {
      const b = bubbles.find(x => x.el === el);
      if (!b || el.classList.contains('popped')) return;
      el.classList.add('popped', b.yes ? 'right' : 'wrong');
      if (b.yes) { st.good++; EO.sfx.pop(); if (st.kids) EO.speech.say(b.text); }
      else { st.bad++; EO.sfx.bad(); }
      container.querySelector('.bp-good').textContent = st.good;
      container.querySelector('.bp-bad').textContent = st.bad;
      bubbles = bubbles.filter(x => x !== b);
      setTimeout(() => el.remove(), 380);
    }

    function stop() {
      cancelAnimationFrame(raf); clearTimeout(spawnT); clearInterval(clockT);
      raf = spawnT = clockT = 0; bubbles = [];
    }

    function end() {
      if (!st) return;
      stop();
      const s = st; st = null;
      const score = Math.max(0, s.good - s.bad);
      const acc = s.good + s.bad ? s.good / (s.good + s.bad) : 0;
      const stars = score >= 12 && acc >= 0.85 ? 3 : score >= 7 && acc >= 0.7 ? 2 : score >= 1 ? 1 : 0;
      const before = EO.progress.best('bp-' + s.key);
      EO.progress.setBest('bp-' + s.key, score);
      if (stars) EO.progress.setStars('game-bubble-pop', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'Wow! Bubble champion!' : stars ? 'Nice popping!' : 'Let’s try again!');
      const wrongList = s.set.no.slice(0, 6).map(w => w.replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\S*$/u, ''));
      container.innerHTML = `
        <div class="exercise results">
          ${EO.charSVG('jelly', 110, 'jump')}
          <h2>${stars === 3 ? 'Bubble champion!' : stars ? 'Nice popping!' : 'Keep practicing!'}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">Score <b>${score}</b> · ${s.good} right · ${s.bad} wrong${score > before && before ? ' · 🎉 new best!' : ''}</p>
          <p class="muted small">Remember: ${U.esc(s.set.rule.replace(/!$/, ''))} — not words like <i>${U.esc(wrongList.join(', '))}</i>.</p>
          <div class="row center"><button class="btn primary big again">↻ Play again</button><button class="btn big change">⚙️ Change topic</button></div>
        </div>`;
      container.querySelector('.again').addEventListener('click', () => play(s.key));
      container.querySelector('.change').addEventListener('click', startScreen);
    }

    startScreen();
    return function destroy() { stop(); st = null; };
  }

  EO.registerGame({
    id: 'bubble-pop',
    title: 'Bubble Pop',
    icon: '🫧',
    audience: 'all',
    character: 'jelly',
    description: 'Pop the word bubbles that match the rule: animals, colors, rhymes and phonics for kids; past verbs, American words, spelling and formal words for adults.',
    mount
  });
})();
