/*
 * Word Party — one word list, three ways to play it:
 *   Spin the Wheel   spin, answer the question the wheel lands on; answered words leave the wheel
 *   Mystery Boxes    open the numbered boxes; two of them are star boxes worth 2 points
 *   Catch the Word   60 seconds: characters pop up with signs, tap the one with the right answer
 * Kids topics come from the kids lessons and adult topics from Memory Match (EO.matchSets), so new
 * lessons and pairs appear here too. ASK below holds the question for each adult topic.
 * "My own words" is a list the player or teacher types; it is saved in this browser.
 */
(function () {
  const ASK = {
    'adult-us-uk':       { ask: 'What is the American word?', flip: true },   // flip: show the second word, answer with the first
    'adult-past':        { ask: 'What is the past?' },
    'adult-jobs':        { ask: 'Where does this person work?' },
    'adult-participles': { ask: 'I have… (past participle)' },
    'adult-phrasal':     { ask: 'What does it mean?' }
  };
  const MODES = {
    wheel: { title: 'Spin the Wheel', icon: '🎡', text: 'Spin, then answer', intro: 'Spin the wheel!' },
    boxes: { title: 'Mystery Boxes', icon: '🎁', text: 'What is in the box?', intro: 'Pick a box!' },
    catch: { title: 'Catch the Word', icon: '🦖', text: 'Quick! 60 seconds', intro: 'Catch the right word!' }
  };
  const COLORS = ['#FF6B6B', '#F39C12', '#F7C948', '#2ECC71', '#1ABC9C', '#3498DB', '#7E6BE8', '#E84393', '#00A8CC', '#8BC34A'];
  const OWN = 'my-words', OWN_MAX = 40, OWN_MIN = 4, ROUND = 60;

  /** "cat" or "cat = a pet that says meow", one per line → [{ word, clue }] without repeats. */
  function readOwn(text) {
    const seen = new Set(), out = [];
    String(text || '').split('\n').forEach(line => {
      const cut = line.indexOf('='), word = (cut < 0 ? line : line.slice(0, cut)).trim().slice(0, 40), clue = cut < 0 ? '' : line.slice(cut + 1).trim().slice(0, 80);
      if (!word || seen.has(word.toLowerCase()) || out.length >= OWN_MAX) return;
      seen.add(word.toLowerCase());
      out.push({ word, clue });
    });
    return out;
  }

  function mount(container) {
    const U = EO.util, KIDS = EO.matchSets.kids(), ADULTS = EO.matchSets.adults;
    const $ = s => container.querySelector(s), $$ = s => [...container.querySelectorAll(s)];
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timers = [], st = null;
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
    function stop() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; }

    /* ---------- word lists ---------- */
    /** Every item: { show, say, answer, answerHTML, answerSay, ask }. `show` is the clue, `say` what is read aloud before answering. */
    function itemsOf(key) {
      if (KIDS[key]) {
        const seen = new Set();
        return KIDS[key].items.filter(i => !seen.has(i.word) && seen.add(i.word)).map(i => ({ word: i.word, picture: U.picHTML(i) }));
      }
      if (ADULTS[key]) {
        const { ask, flip } = ASK[key] || { ask: 'Which one goes with it?' };
        return ADULTS[key].pairs.map(p => (flip ? [p[1], p[0]] : p)).map(([a, b]) => ({ word: b, clue: a, ask }));
      }
      return readOwn(EO.progress.get('wpWords')).map(o => ({ word: o.word, clue: o.clue, ask: o.clue ? 'Which word is it?' : 'Listen. Which word is it?', listen: !o.clue }));
    }

    /** A question about `item`: what to show and say, and the choices. Pictures sometimes become the choices. */
    function question(item, n, forceWords) {
      const pics = !!item.picture && !forceWords && Math.random() < 0.35;
      const face = i => (pics ? i.picture : `<span>${U.esc(i.word)}</span>`);
      const used = new Set([face(item)]), others = [];
      U.shuffle(st.items).forEach(i => {
        // no two choices that look the same, and no second right answer
        if (others.length < n - 1 && !used.has(face(i)) && (!item.picture || i.picture !== item.picture) && (!item.clue || i.clue !== item.clue)) { used.add(face(i)); others.push(i); }
      });
      return {
        item, pics,
        ask: item.picture ? (pics ? 'Find the picture!' : 'Which word is it?') : item.ask,
        show: item.listen ? '<span class="wp-ear">🔊</span>' : pics || !item.picture ? `<b>${U.esc(pics ? item.word : item.clue)}</b>` : item.picture,
        say: pics || item.listen ? item.word : item.clue || '',
        options: U.shuffle([item].concat(others)).map(i => ({ html: face(i), label: i.word, right: i === item }))
      };
    }

    const speakQ = q => { if (q.say) EO.speech.say(q.say); };

    /* ---------- start ---------- */
    function startScreen() {
      stop(); st = null;
      const saved = EO.progress.get('wpChoice') || {}, prev = KIDS[saved.topic] || ADULTS[saved.topic] || saved.topic === OWN ? saved.topic : Object.keys(KIDS)[0];
      const opts = L => Object.entries(L).map(([k, v]) => `<option value="${k}" ${k === prev ? 'selected' : ''}>${U.esc(v.title)}</option>`).join('');
      container.innerHTML = `
        <div class="sb-start wp-start">
          <div class="wp-crew" aria-hidden="true">${EO.charSVG('rory', 88, 'bob')}${EO.charSVG('zara', 88, 'bob')}${EO.charSVG('max', 88, 'bob')}${EO.charSVG('jelly', 88, 'bob')}</div>
          <h2>Pick your words, then pick a game!</h2>
          <label class="sb-label">Words: <select class="wp-topic">
            <optgroup label="Kids">${opts(KIDS)}</optgroup><optgroup label="Adults">${opts(ADULTS)}</optgroup>
            <optgroup label="Your list"><option value="${OWN}" ${prev === OWN ? 'selected' : ''}>✏️ My own words</option></optgroup>
          </select></label>
          <div class="wp-own" hidden>
            <label for="wp-words"><b>Type your words, one on each line.</b> You can add a clue after “=”.</label>
            <textarea id="wp-words" rows="7" maxlength="6000" spellcheck="false" placeholder="rabbit&#10;volcano = a mountain with fire inside&#10;quickly&#10;bridge = you cross a river on it">${U.esc(EO.progress.get('wpWords') || '')}</textarea>
            <p class="muted small wp-count" role="status"></p>
          </div>
          <div class="wp-modes">${Object.entries(MODES).map(([k, m]) => `
            <button class="wp-mode m-${k}" data-mode="${k}"><span class="wp-mico">${m.icon}</span><b>${m.title}</b><small>${m.text}</small><small class="wp-best"></small></button>`).join('')}</div>
        </div>`;
      const sel = $('.wp-topic'), box = $('#wp-words');
      const refresh = () => {
        const own = sel.value === OWN, n = own ? readOwn(box.value).length : 99;
        $('.wp-own').hidden = !own;
        $('.wp-count').textContent = n < OWN_MIN ? `${n} of at least ${OWN_MIN} words.` : `✅ ${n} word${n === 1 ? '' : 's'}${n >= OWN_MAX ? ' (that’s the most)' : ''}. Pick a game!`;
        $$('.wp-mode').forEach(b => { b.disabled = n < OWN_MIN; const best = own ? 0 : EO.progress.best(`wp-${b.dataset.mode}-${sel.value}`); b.querySelector('.wp-best').textContent = best ? `🏆 Best: ${best}` : ''; });
      };
      sel.addEventListener('change', refresh);
      box.addEventListener('input', () => { EO.progress.set('wpWords', box.value); refresh(); });
      $$('.wp-mode').forEach(b => b.addEventListener('click', () => { EO.progress.set('wpChoice', { topic: sel.value }); play(b.dataset.mode, sel.value); }));
      refresh();
    }

    function play(mode, topic) {
      stop();
      EO.voiceFor = KIDS[topic] ? 'kids' : ADULTS[topic] ? 'adults' : null;
      st = { mode, topic, items: itemsOf(topic), points: 0, right: 0, wrong: 0, missed: [] };
      ({ wheel: wheelGame, boxes: boxGame, catch: catchGame })[mode]();
      container.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    }

    function frame(bar, inner) {
      container.innerHTML = `
        <div class="sb-game wp-game">
          <div class="wp-top"><span>${MODES[st.mode].icon} ${MODES[st.mode].title}</span><span>⭐ <b class="wp-points">0</b></span>${bar}</div>
          ${inner}
          <div class="row center"><button class="btn wp-quit">⚙️ Change game</button></div>
        </div>`;
      $('.wp-quit').addEventListener('click', () => { EO.speech.cancel(); startScreen(); });
    }

    /** Shows one question inside `panel`; calls done(right) when the player presses the button after answering. */
    function askIn(panel, item, worth, button, done) {
      const q = question(item, 4);
      panel.innerHTML = `
        <div class="wp-q">
          <p class="wp-ask">${worth > 1 ? '<span class="wp-star">🌟 Star box: 2 points!</span> ' : ''}${U.esc(q.ask)}</p>
          <div class="wp-show">${q.show}</div>
          ${q.say ? '<button class="btn wp-hear" aria-label="Listen again">🔊 Listen</button>' : ''}
          <div class="wp-opts ${q.pics ? 'pics' : ''}">${q.options.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${U.esc(q.pics ? 'Picture ' + (i + 1) : o.label)}">${o.html}</button>`).join('')}</div>
          <div class="wp-after" aria-live="polite"></div>
        </div>`;
      if (q.say) $('.wp-hear').addEventListener('click', () => speakQ(q));
      later(() => speakQ(q), 250);
      const btns = [...panel.querySelectorAll('.opt')];
      btns[0].focus({ preventScroll: true });
      btns.forEach(b => b.addEventListener('click', () => {
        const ok = q.options[+b.dataset.i].right;
        btns.forEach((x, i) => { x.disabled = true; if (q.options[i].right) x.classList.add('right'); });
        if (ok) { st.right++; st.points += worth; EO.sfx.good(); } else { b.classList.add('wrong'); st.wrong++; st.missed.push(item); EO.sfx.bad(); }
        $('.wp-points').textContent = st.points;
        later(() => EO.speech.say(item.word), 350);
        panel.querySelector('.wp-after').innerHTML = `<p class="${ok ? 'good' : 'bad'}">${ok ? '✅ Yes!' : '❌ Not quite.'} <b>${U.esc(item.word)}</b></p><button class="btn primary big wp-go">${button}</button>`;
        const go = panel.querySelector('.wp-go');
        go.addEventListener('click', () => done(ok));
        go.focus({ preventScroll: true });
        go.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
      }));
    }

    /* ---------- 🎡 Spin the Wheel ---------- */
    function wheelGame() {
      let left = U.sample(st.items, Math.min(8, st.items.length)), turn = 0, busy = false;
      const total = left.length;
      left.forEach((x, i) => { x.color = COLORS[i % COLORS.length]; });
      st.total = total;
      frame(`<span class="wp-left">🎯 <b>1</b> / ${total}</span>`, `
        <div class="wp-stage">
          <div class="wp-wheelbox"><div class="wp-pin" aria-hidden="true"></div><div class="wp-wheel"></div><button class="wp-spin">SPIN</button></div>
          <div class="wp-panel" aria-live="polite"></div>
        </div>`);
      const wheel = $('.wp-wheel'), panel = $('.wp-panel'), spin = $('.wp-spin');
      function draw() {
        const a = 360 / left.length;
        // a thin white line between the colors
        wheel.style.background = left.length === 1 ? left[0].color : `conic-gradient(${left.map((x, i) => `${x.color} ${i * a}deg ${(i + 1) * a - 0.8}deg, #fff ${(i + 1) * a - 0.8}deg ${(i + 1) * a}deg`).join(', ')})`;
        wheel.innerHTML = left.map((x, i) => `<span class="wp-seg ${x.picture ? 'pic' : x.listen ? 'ear' : ''}" style="--a:${(i + 0.5) * a}deg">${x.picture ? `<i>${x.picture}</i>` : `<i>${x.listen ? '🔊' : U.esc(x.clue)}</i>`}</span>`).join('');
      }
      function hint() {
        panel.innerHTML = `<div class="wp-wait">${EO.charSVG('zara', 120, 'bob')}<p>Tap <b>SPIN</b>!</p></div>`;
        spin.disabled = false; busy = false;
        spin.focus({ preventScroll: true });
      }
      spin.addEventListener('click', () => {
        if (busy) return;
        busy = true; spin.disabled = true;
        const i = Math.floor(Math.random() * left.length), a = 360 / left.length, item = left[i];
        // the pin is at the top: turn until the middle of piece i (a little off-center) is there
        const stopAt = 360 - (i + 0.5) * a + (Math.random() - 0.5) * a * 0.6, ms = calm ? 300 : 3400;
        turn = Math.ceil(turn / 360) * 360 + (calm ? 0 : 360 * 4) + stopAt;
        panel.innerHTML = '<div class="wp-wait"><p class="wp-dots">🥁 …</p></div>';
        wheel.style.transition = `transform ${ms}ms cubic-bezier(.12, .7, .15, 1)`;
        wheel.style.transform = `rotate(${turn}deg)`;
        if (!calm) [0, 120, 250, 390, 550, 730, 940, 1190, 1490, 1850, 2300].forEach(t => later(() => EO.sfx.pop(), t));
        later(() => {
          wheel.children[i].classList.add('hit');
          panel.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
          askIn(panel, item, 1, left.length > 1 ? 'Spin again 🎡' : 'See my stars ⭐', () => {
            left = left.filter(x => x !== item);
            if (!left.length) return finish();
            $('.wp-left b').textContent = total - left.length + 1;
            wheel.style.transition = 'none'; turn = 0; wheel.style.transform = 'rotate(0deg)';
            draw(); hint();
            container.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
          });
        }, ms + 250);
      });
      draw(); hint();
      EO.speech.say(MODES.wheel.intro);
    }

    /* ---------- 🎁 Mystery Boxes ---------- */
    function boxGame() {
      const items = U.sample(st.items, Math.min(9, st.items.length)), stars = new Set(U.sample(items.map((x, i) => i), Math.min(2, Math.floor(items.length / 3)))), opened = new Set();
      st.total = items.length + stars.size;
      frame(`<span class="wp-left">🎁 <b>${items.length}</b></span>`, `
        <p class="wp-tip">Pick a box! Two of them are <b>star boxes</b> 🌟</p>
        <div class="wp-boxes">${items.map((x, i) => `<button class="wp-box" data-i="${i}" style="--c:${COLORS[i % COLORS.length]}" aria-label="Box ${i + 1}"><span class="wp-lid"></span><span class="wp-num">${i + 1}</span></button>`).join('')}</div>
        <div class="wp-panel wp-boxq" hidden></div>`);
      if (stars.size < 2) $('.wp-tip').textContent = 'Pick a box!';
      const grid = $('.wp-boxes'), panel = $('.wp-panel'), tip = $('.wp-tip');
      $$('.wp-box').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        if (opened.has(i) || b.classList.contains('opening')) return;
        b.classList.add('opening');
        EO.sfx.pop();
        later(() => {
          grid.hidden = tip.hidden = true; panel.hidden = false;
          askIn(panel, items[i], stars.has(i) ? 2 : 1, opened.size + 1 < items.length ? 'Pick a box 🎁' : 'See my stars ⭐', ok => {
            opened.add(i);
            if (opened.size === items.length) return finish();
            b.classList.remove('opening'); b.classList.add('done', ok ? 'ok' : 'no'); b.disabled = true;
            b.innerHTML = `<span class="wp-mark">${ok ? '✅' : '❌'}</span><span class="wp-in">${items[i].picture || ''}<small>${U.esc(items[i].word)}</small></span>`;
            b.setAttribute('aria-label', `Box ${i + 1}: ${items[i].word}, ${ok ? 'right' : 'not right'}`);
            $('.wp-left b').textContent = items.length - opened.size;
            panel.hidden = true; panel.innerHTML = ''; grid.hidden = tip.hidden = false;
            container.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
            const next = $('.wp-box:not([disabled])');
            if (next) next.focus({ preventScroll: true });
          });
        }, calm ? 50 : 520);
      }));
      EO.speech.say(MODES.boxes.intro);
    }

    /* ---------- 🦖 Catch the Word ---------- */
    function catchGame() {
      const WHO = ['rory', 'max', 'zara', 'jelly', 'rory', 'zara'], kids = !!st.items[0].picture;
      let leftS = ROUND, q = null, holes = [], sinceRight = 0, deck = [], over = false;
      const UP = kids ? 2700 : 2300, EVERY = kids ? 950 : 800;
      frame(`<span class="wp-left">⏱️ <b>${ROUND}</b></span>`, `
        <div class="wp-target"><p class="wp-ask"></p><div class="wp-show"></div><button class="btn wp-hear" aria-label="Listen again">🔊</button></div>
        <div class="wp-field">${WHO.map((w, i) => `<div class="wp-hole"><button class="wp-pop" data-i="${i}" disabled><span class="wp-sign"></span>${EO.charSVG(w, 96)}</button><span class="wp-ground"></span></div>`).join('')}</div>`);
      holes = $$('.wp-pop').map(el => ({ el, up: false, opt: null, t: 0 }));
      $('.wp-hear').addEventListener('click', () => q && speakQ(q));
      const down = h => { clearTimeout(h.t); h.up = false; h.opt = null; h.el.disabled = true; h.el.classList.remove('up', 'right', 'wrong'); };
      function next() {
        if (over) return;
        holes.forEach(down);
        if (!deck.length) deck = U.shuffle(st.items);
        q = question(deck.pop(), 6);
        sinceRight = 0;
        $('.wp-target .wp-ask').textContent = q.ask;
        $('.wp-target .wp-show').innerHTML = q.show;
        $('.wp-target .wp-hear').hidden = !q.say;
        speakQ(q);
      }
      function rise() {
        if (over) return;
        const free = holes.filter(h => !h.up);
        if (q && free.length > 2) {   // at most four signs at a time
          const shown = new Set(holes.filter(h => h.up).map(h => h.opt)), right = q.options.find(o => o.right);
          const wantRight = !shown.has(right) && (sinceRight >= 2 || Math.random() < 0.4);
          const pool = q.options.filter(o => !o.right && !shown.has(o));
          const opt = wantRight ? right : pool[Math.floor(Math.random() * pool.length)];
          if (opt) {
            sinceRight = opt.right ? 0 : sinceRight + 1;
            const h = free[Math.floor(Math.random() * free.length)];
            h.up = true; h.opt = opt; h.el.disabled = false;
            h.el.querySelector('.wp-sign').innerHTML = opt.html;
            h.el.classList.toggle('pics', q.pics);
            h.el.setAttribute('aria-label', opt.label);
            h.el.classList.add('up');
            h.t = later(() => down(h), UP);
          }
        }
        later(rise, EVERY);
      }
      holes.forEach(h => h.el.addEventListener('click', () => {
        if (!h.up || over || h.el.classList.contains('right') || h.el.classList.contains('wrong')) return;
        clearTimeout(h.t);
        if (h.opt.right) {
          st.right++; st.points++;
          h.el.classList.add('right'); EO.sfx.good(); EO.speech.say(q.item.word);
          q = null;
          later(next, 1100);
          holes.filter(x => x !== h && x.up).forEach(down);
        } else {
          st.wrong++; st.points = Math.max(0, st.points - 1);
          if (!st.missed.includes(q.item)) st.missed.push(q.item);
          h.el.classList.add('wrong'); EO.sfx.bad();
          h.t = later(() => down(h), 500);
        }
        $('.wp-points').textContent = st.points;
      }));
      timers.push(setInterval(() => {
        leftS--;
        const t = $('.wp-left b'); if (t) t.textContent = Math.max(0, leftS);
        if (leftS <= 0) { over = true; finish(); }
      }, 1000));
      EO.speech.say(MODES.catch.intro);
      later(() => { next(); rise(); }, 1500);
    }

    /* ---------- the end ---------- */
    function finish() {
      stop();
      const s = st; if (!s) return;
      let stars;
      if (s.mode === 'catch') { const acc = s.right + s.wrong ? s.right / (s.right + s.wrong) : 0; stars = s.points >= 12 && acc >= 0.85 ? 3 : s.points >= 7 && acc >= 0.7 ? 2 : s.points ? 1 : 0; }
      else { const part = s.right / (s.right + s.wrong); stars = part >= 0.85 ? 3 : part >= 0.6 ? 2 : s.right ? 1 : 0; }
      const key = `wp-${s.mode}-${s.topic}`, before = s.topic === OWN ? 0 : EO.progress.best(key);
      if (s.topic !== OWN) EO.progress.setBest(key, s.points);
      if (stars) EO.progress.setStars('game-word-party', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      const msg = stars === 3 ? 'You are a word star!' : stars ? 'Great job! Keep playing!' : 'Let’s try again!';
      EO.speech.say(msg);
      container.innerHTML = `
        <div class="exercise results">
          ${EO.charSVG(s.mode === 'wheel' ? 'zara' : s.mode === 'boxes' ? 'max' : 'rory', 110, 'jump')}
          <h2>${msg}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score"><b>${s.points}</b>${s.mode === 'catch' ? '' : ' / ' + s.total} points · ${s.right} right · ${s.wrong} wrong${before && s.points > before ? ' · 🎉 new best!' : ''}</p>
          ${s.missed.length ? `<div class="wp-review"><p>Practice these words. Tap to listen:</p>${s.missed.slice(0, 10).map(i => `<button class="btn" data-say="${U.esc(i.word)}">${i.picture ? `<span class="wp-mini">${i.picture}</span>` : i.clue ? `${U.esc(i.clue)} → ` : ''}<b>${U.esc(i.word)}</b> 🔊</button>`).join('')}</div>` : ''}
          <div class="row center"><button class="btn primary big again">↻ Play again</button><button class="btn big change">⚙️ Change game</button></div>
        </div>`;
      $$('.wp-review [data-say]').forEach(b => b.addEventListener('click', () => EO.speech.say(b.dataset.say)));
      $('.again').addEventListener('click', () => play(s.mode, s.topic));
      $('.change').addEventListener('click', startScreen);
    }

    startScreen();
    return function destroy() { stop(); st = null; };
  }

  EO.registerGame({
    id: 'word-party',
    title: 'Word Party',
    icon: '🎉',
    audience: 'all',
    character: 'zara',
    description: 'Pick a word list and play it three ways: spin the wheel, open mystery boxes or catch the right word. Teachers can type their own words!',
    mount
  });
})();
