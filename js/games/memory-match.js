/*
 * Memory Match — flip two cards, find the picture and its word.
 * Kids topics come straight from the kids lessons (pictures ↔ words).
 * Adult topics: American ↔ British words, irregular past verbs, jobs ↔ places.
 */
(function () {
  const ADULT_SETS = {
    'adult-us-uk': {
      title: '🇺🇸 American ↔ 🇬🇧 British words',
      pairs: [['apartment', 'flat'], ['elevator', 'lift'], ['truck', 'lorry'], ['gas', 'petrol'], ['cookie', 'biscuit'],
              ['vacation', 'holiday'], ['subway', 'underground'], ['trash', 'rubbish'], ['sidewalk', 'pavement'],
              ['French fries', 'chips'], ['pants', 'trousers'], ['sneakers', 'trainers']]
    },
    'adult-past': {
      title: '⏮️ Irregular past verbs',
      pairs: [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['buy', 'bought'], ['have', 'had'], ['get', 'got'],
              ['take', 'took'], ['make', 'made'], ['write', 'wrote'], ['drive', 'drove'], ['think', 'thought'], ['come', 'came']]
    },
    'adult-jobs': {
      title: '💼 Jobs ↔ workplaces',
      pairs: [['nurse', 'hospital'], ['teacher', 'school'], ['server', 'restaurant'], ['cashier', 'store'], ['mechanic', 'garage'],
              ['pilot', 'airplane'], ['chef', 'kitchen'], ['librarian', 'library'], ['farmer', 'farm'], ['bank teller', 'bank']]
    },
    'adult-participles': {
      title: '🧪 Past participles (I have…)',
      pairs: [['go', 'gone'], ['see', 'seen'], ['eat', 'eaten'], ['write', 'written'], ['take', 'taken'], ['get', 'gotten'],
              ['speak', 'spoken'], ['break', 'broken'], ['drive', 'driven'], ['give', 'given'], ['forget', 'forgotten'], ['be', 'been']]
    },
    'adult-phrasal': {
      title: '🔗 Phrasal verbs ↔ meanings',
      pairs: [['give up', 'stop trying'], ['find out', 'discover'], ['look for', 'try to find'], ['turn down', 'say no to'],
              ['pick up', 'collect'], ['run out of', 'have none left'], ['figure out', 'understand'], ['show up', 'arrive'],
              ['put off', 'delay'], ['get along', 'be friendly'], ['call off', 'cancel'], ['look forward to', 'be excited about']]
    }
  };
  const SKIP = ['sight-words', 'word-families', 'short-vowels', 'numbers', 'hello'];

  function kidSets() {
    const sets = {};
    EO.kidsLessons.filter(l => !SKIP.includes(l.id)).forEach(l => {
      const items = l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items).filter(i => i.pic || i.svg || i.img);
      if (items.length >= 6) sets['kids-' + l.id] = { title: `${l.icon} ${l.title}`, items };
    });
    return sets;
  }

  EO.matchSets = { kids: kidSets, adults: ADULT_SETS };   // also used by Word Party

  function mount(container) {
    const U = EO.util;
    const KIDS = kidSets();
    let timer = 0, seconds = 0, moves = 0, found = 0, total = 0, open = [], lock = false;

    container.innerHTML = `
      <div class="mm-bar">
        <label>Topic: <select class="mm-topic">
          <optgroup label="Kids">${Object.entries(KIDS).map(([k, v]) => `<option value="${k}">${U.esc(v.title)}</option>`).join('')}</optgroup>
          <optgroup label="Adults">${Object.entries(ADULT_SETS).map(([k, v]) => `<option value="${k}">${U.esc(v.title)}</option>`).join('')}</optgroup>
        </select></label>
        <label>Size: <select class="mm-size">
          <option value="6">Easy (6 pairs)</option><option value="8">Medium (8 pairs)</option><option value="10">Hard (10 pairs)</option>
        </select></label>
        <button class="btn primary mm-new">↻ New game</button>
      </div>
      <div class="mm-stats"><span>🔁 Moves: <span class="mm-moves">0</span></span><span>✅ Pairs: <span class="mm-found">0</span>/<span class="mm-total">0</span></span><span>⏱️ <span class="mm-time">0:00</span></span></div>
      <div class="mm-grid"></div>
      <p class="game-help">Flip two cards. Find the ${'picture and its word'} — or the two words that go together!</p>
      <div class="mm-result"></div>`;

    const grid = container.querySelector('.mm-grid');
    const topicSel = container.querySelector('.mm-topic'), sizeSel = container.querySelector('.mm-size');
    const $ = c => container.querySelector(c);

    function clock() {
      seconds++;
      $('.mm-time').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    }

    function cardFace(c) {
      if (c.pic || c.svg || c.img) return U.picHTML(c);
      return `<b>${U.esc(c.text)}</b>`;
    }

    function newGame() {
      clearInterval(timer); timer = 0; seconds = 0; moves = 0; found = 0; open = []; lock = false;
      $('.mm-result').innerHTML = '';
      const n = +sizeSel.value, key = topicSel.value;
      EO.voiceFor = KIDS[key] ? 'kids' : 'adults';
      let cards = [];
      if (KIDS[key]) {
        const items = U.sample(KIDS[key].items, Math.min(n, KIDS[key].items.length));
        items.forEach((it, i) => {
          cards.push({ id: i, pic: it.pic, svg: it.svg, img: it.img, word: it.word, say: it.word });
          cards.push({ id: i, text: it.word, say: it.word });
        });
      } else {
        const pairs = U.sample(ADULT_SETS[key].pairs, Math.min(n, ADULT_SETS[key].pairs.length));
        pairs.forEach(([a, b], i) => { cards.push({ id: i, text: a, say: a }); cards.push({ id: i, text: b, say: b }); });
      }
      total = cards.length / 2;
      cards = U.shuffle(cards);
      const cols = cards.length <= 12 ? 4 : 5;
      grid.style.setProperty('--cols', window.innerWidth < 520 ? Math.min(cols, 4) : cols);
      grid.innerHTML = cards.map((c, i) => `
        <button class="mm-card" data-i="${i}" aria-label="Card ${i + 1}">
          <span class="mm-inner"><span class="mm-face mm-back"></span><span class="mm-face mm-front">${cardFace(c)}</span></span>
        </button>`).join('');
      $('.mm-moves').textContent = 0; $('.mm-found').textContent = 0; $('.mm-total').textContent = total; $('.mm-time').textContent = '0:00';
      grid.querySelectorAll('.mm-card').forEach(btn => btn.addEventListener('click', () => flip(btn, cards[+btn.dataset.i])));
    }

    function flip(btn, card) {
      if (lock || btn.classList.contains('open') || btn.classList.contains('done')) return;
      if (!timer) timer = setInterval(clock, 1000);
      btn.classList.add('open');
      btn.setAttribute('aria-label', card.say);
      EO.sfx.pop();
      EO.speech.say(card.say);
      open.push({ btn, card });
      if (open.length < 2) return;
      moves++; $('.mm-moves').textContent = moves;
      const [a, b] = open; open = [];
      if (a.card.id === b.card.id) {
        found++; $('.mm-found').textContent = found;
        setTimeout(() => { a.btn.classList.add('done'); b.btn.classList.add('done'); EO.sfx.good(); }, 250);
        if (found === total) setTimeout(win, 700);
      } else {
        lock = true;
        setTimeout(() => { a.btn.classList.add('bad'); b.btn.classList.add('bad'); }, 300);
        setTimeout(() => {
          [a, b].forEach(x => x.btn.classList.remove('open', 'bad'));
          lock = false;
        }, 1100);
      }
    }

    function win() {
      clearInterval(timer); timer = 0;
      const stars = moves <= total * 1.5 ? 3 : moves <= total * 2.2 ? 2 : 1;
      EO.progress.setStars('game-memory-match', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'Amazing memory!' : 'You found them all! Great job!');
      $('.mm-result').innerHTML = `
        <div class="exercise results">
          ${EO.charSVG('max', 100, 'jump')}
          <h2>You found all the pairs!</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">${moves} moves · ${$('.mm-time').textContent}</p>
          <button class="btn primary big again">↻ Play again</button>
        </div>`;
      $('.mm-result .again').addEventListener('click', () => { newGame(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      $('.mm-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    [topicSel, sizeSel].forEach(s => s.addEventListener('change', newGame));
    $('.mm-new').addEventListener('click', newGame);
    newGame();

    return function destroy() { clearInterval(timer); };
  }

  EO.registerGame({
    id: 'memory-match',
    title: 'Memory Match',
    icon: '🃏',
    audience: 'all',
    character: 'max',
    description: 'Flip the cards and match pictures with words. Topics for kids, plus American vs. British words and past verbs for adults.',
    mount
  });
})();
