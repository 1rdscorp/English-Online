/*
 * Sentence Builder — tap the word blocks in the right order to build the sentence.
 *   Relaxed:        8 sentences, no clock. Fewer mistakes = more stars.
 *   Beat the clock: build as many sentences as you can in 90 seconds.
 * Kids sentences come from the kids lessons and picture stories (with their pictures).
 * Adult sentences are in ADULT below — add your own (one string per sentence).
 */
(function () {
  const ADULT = {
    Beginner: [
      'I am from Mexico.', 'She is a nurse.', 'We live in a small apartment.', 'What time is it?',
      'My brother works at a bank.', 'They don’t have a car.', 'Do you like coffee?', 'There is a park near my house.',
      'I get up at seven every day.', 'Where is the restroom?', 'He has two sisters.', 'Can I have a glass of water?'
    ],
    Elementary: [
      'I went to the store yesterday.', 'She is cooking dinner right now.', 'We are going to visit my aunt.',
      'How much does this shirt cost?', 'I have never been to Chicago.', 'He usually takes the bus to work.',
      'Could you help me with my bags?', 'It was cold and rainy last weekend.', 'My sister is taller than me.',
      'You should see a doctor.', 'Did you watch the game last night?', 'I’d like a table for two, please.'
    ],
    Intermediate: [
      'If it rains, we will stay home.', 'I have been studying English for two years.', 'She asked me where I lived.',
      'The package was delivered this morning.', 'I’m looking forward to meeting you.', 'He used to live in New York.',
      'You don’t have to bring anything.', 'I wish I had more free time.', 'By the time we arrived, the movie had started.',
      'Could you tell me where the station is?', 'I’m not used to driving on the highway.', 'She told me that she was tired.'
    ],
    Advanced: [
      'If I had known, I would have called you.', 'The woman who lives next door is a lawyer.',
      'Although it was late, we kept working.', 'He must have forgotten about the meeting.',
      'I am writing to apply for the position.', 'Despite the rain, the game went on.',
      'The report should have been finished yesterday.', 'Thank you for your quick reply.',
      'Unless you hurry, you will miss the train.', 'The city where I grew up has changed a lot.',
      'I’d rather stay home than go out tonight.', 'Not only is she smart, but she is also kind.'
    ]
  };
  const ROUNDS = 8, CLOCK = 90;
  const BLOCK_COLORS = ['#FF7675', '#74B9FF', '#55EFC4', '#FDCB6E', '#A29BFE', '#FAB1A0', '#81ECEC', '#FD79A8'];

  /** Clean, short sentences from the kids lessons: stories first, then vocab example sentences. */
  function kidSentences() {
    const out = [], seen = new Set();
    const ok = t => /^[A-Z]/.test(t) && /[.!?]$/.test(t) && !/[—+=“”"()_:]/.test(t) && t.split(/\s+/).length >= 3 && t.split(/\s+/).length <= 8;
    const add = (text, pic) => { if (ok(text) && !seen.has(text)) { seen.add(text); out.push({ text, pic }); } };
    EO.kidsLessons.forEach(l => l.sections.forEach(s => {
      if (s.type === 'story') s.pages.forEach(p => add(p.text, p.pic));
      if (s.type === 'vocab') s.items.forEach(i => add(i.sentence || '', i.pic));
    }));
    return out;
  }

  function mount(container) {
    const U = EO.util;
    const KIDS = kidSentences();
    const LEVELS = Object.assign({ Kids: KIDS }, Object.fromEntries(Object.entries(ADULT).map(([k, v]) => [k, v.map(text => ({ text }))])));
    let s = null, tick = 0;

    function startScreen() {
      clearInterval(tick);
      const last = EO.progress.get('sbChoice') || { level: 'Kids', mode: 'relaxed' };
      container.innerHTML = `
        <div class="sb-start sbld-start">
          ${EO.charSVG('zara', 130, 'bob')}
          <h2>Build the sentence, block by block!</h2>
          <p class="muted">Tap the words in the right order. Zara will check your sentence.</p>
          <label class="sb-label">Level:
            <select class="sbld-level">${Object.keys(LEVELS).map(k => `<option ${k === last.level ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
          <div class="sbld-modes">
            <button class="btn big ${last.mode === 'relaxed' ? 'primary' : ''}" data-mode="relaxed">🐢 Relaxed<br><small>${ROUNDS} sentences, no clock</small></button>
            <button class="btn big ${last.mode === 'clock' ? 'primary' : ''}" data-mode="clock">⏱️ Beat the clock<br><small>As many as you can in ${CLOCK} seconds</small></button>
          </div>
          <p class="small muted sbld-best"></p>
        </div>`;
      const lvSel = container.querySelector('.sbld-level');
      const best = () => {
        const b = EO.progress.best('sb-clock-' + lvSel.value);
        container.querySelector('.sbld-best').textContent = b ? `Your best “Beat the clock” score at this level: ${b} sentences` : '';
      };
      lvSel.addEventListener('change', best); best();
      container.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
        EO.progress.set('sbChoice', { level: lvSel.value, mode: b.dataset.mode });
        start(lvSel.value, b.dataset.mode);
      }));
    }

    function start(level, mode) {
      s = { level, mode, list: U.shuffle(LEVELS[level]), i: -1, solved: 0, mistakes: 0, skips: 0, left: CLOCK, kids: level === 'Kids' };
      EO.voiceFor = s.kids ? 'kids' : 'adults';
      container.innerHTML = `
        <div class="sb-game sbld-game">
          <div class="sb-top"><span class="sbld-prog"></span><span>✅ <span class="sbld-solved">0</span></span><span>❌ <span class="sbld-miss">0</span></span></div>
          <div class="sbld-timer ${mode === 'clock' ? '' : 'hidden'}"><span></span></div>
          <div class="sbld-prompt">
            <span class="sbld-pic" aria-hidden="true"></span>
            <button class="btn sbld-hear" title="Hear the sentence">🔊 Hear it</button>
          </div>
          <div class="sbld-line" aria-label="Your sentence" aria-live="polite"></div>
          <div class="sbld-pool" aria-label="Word blocks"></div>
          <p class="sbld-msg" aria-live="polite"></p>
          <div class="row center"><button class="btn sbld-undo">↩ Undo</button><button class="btn sbld-skip">⏭ Skip</button><button class="btn sbld-quit">✖ Stop</button></div>
        </div>`;
      const $ = c => container.querySelector(c);
      $('.sbld-hear').addEventListener('click', () => EO.speech.say(cur().text));
      $('.sbld-undo').addEventListener('click', undo);
      $('.sbld-skip').addEventListener('click', skip);
      $('.sbld-quit').addEventListener('click', finish);
      if (mode === 'clock') {
        tick = setInterval(() => {
          s.left--;
          $('.sbld-timer span').style.width = (100 * s.left / CLOCK) + '%';
          $('.sbld-timer').classList.toggle('low', s.left <= 15);
          if (s.left <= 0) finish();
        }, 1000);
      }
      next();
    }

    const cur = () => s.list[s.i % s.list.length];
    const $ = c => container.querySelector(c);

    function next() {
      if (!s || !$('.sbld-line')) return;   // stopped or left the page
      s.i++;
      if (s.mode === 'relaxed' && s.i >= Math.min(ROUNDS, s.list.length)) return finish();
      s.locked = 0; s.busy = false;
      const words = cur().text.split(/\s+/);
      s.words = words;
      // shuffle until the blocks are not already in order
      let order = U.shuffle(words.map((w, k) => k));
      for (let t = 0; t < 5 && order.every((v, k) => v === k); t++) order = U.shuffle(order);
      $('.sbld-prog').textContent = s.mode === 'relaxed' ? `Sentence ${s.i + 1} of ${Math.min(ROUNDS, s.list.length)}` : `Sentence ${s.i + 1}`;
      $('.sbld-pic').innerHTML = cur().pic || (s.kids ? '' : '🧱');
      $('.sbld-line').innerHTML = '';
      $('.sbld-pool').innerHTML = order.map(k =>
        `<button class="sbld-block" data-k="${k}" style="--b:${BLOCK_COLORS[k % BLOCK_COLORS.length]}">${U.esc(words[k])}</button>`).join('');
      $('.sbld-pool').querySelectorAll('.sbld-block').forEach(b => b.addEventListener('click', () => place(b)));
      $('.sbld-msg').textContent = s.kids ? 'Listen, then tap the words in order.' : 'Tap the words in the right order.';
      $('.sbld-msg').className = 'sbld-msg';
      if (s.kids) EO.speech.say(cur().text);
    }

    function place(b) {
      if (s.busy) return;
      if (b.parentNode.classList.contains('sbld-line')) {        // tap a placed block to send it back
        if (b.classList.contains('lock')) return;
        $('.sbld-pool').appendChild(b); EO.sfx.pop(); return;
      }
      $('.sbld-line').appendChild(b); EO.sfx.pop();
      if (!$('.sbld-pool').children.length) check();
    }

    function undo() {
      if (s.busy) return;
      const placed = [...$('.sbld-line').children].filter(b => !b.classList.contains('lock'));
      if (placed.length) $('.sbld-pool').appendChild(placed[placed.length - 1]);
    }

    function check() {
      const blocks = [...$('.sbld-line').children];
      const built = blocks.map(b => b.textContent);
      if (built.join(' ') === s.words.join(' ')) {
        s.busy = true; s.solved++;
        blocks.forEach(b => b.classList.add('lock', 'good'));
        $('.sbld-solved').textContent = s.solved;
        $('.sbld-msg').textContent = ['Great building!', 'Perfect!', 'You got it!', 'Super sentence!'][s.solved % 4];
        $('.sbld-msg').className = 'sbld-msg good';
        EO.sfx.good(); EO.speech.say(cur().text);
        setTimeout(next, s.mode === 'clock' ? 900 : 1500);
        return;
      }
      // keep the correct start, send the rest back
      s.mistakes++; $('.sbld-miss').textContent = s.mistakes;
      let k = 0;
      while (k < built.length && built[k] === s.words[k]) k++;
      blocks.forEach((b, j) => b.classList.add(j < k ? 'good' : 'bad'));
      blocks.slice(0, k).forEach(b => b.classList.add('lock'));
      $('.sbld-msg').textContent = k ? `The first ${k === 1 ? 'word is' : k + ' words are'} right. Try the rest again!` : 'Not quite — which word comes first?';
      $('.sbld-msg').className = 'sbld-msg bad';
      EO.sfx.bad();
      s.busy = true;
      setTimeout(() => {
        if (!s || !$('.sbld-pool')) return;
        blocks.slice(k).forEach(b => { b.classList.remove('bad'); $('.sbld-pool').appendChild(b); });
        s.busy = false;
      }, 900);
    }

    function skip() {
      if (s.busy) return;
      s.busy = true; s.skips++;
      $('.sbld-line').innerHTML = s.words.map(w => `<span class="sbld-block lock answer">${U.esc(w)}</span>`).join('');
      $('.sbld-pool').innerHTML = '';
      $('.sbld-msg').textContent = 'Here it is. Read it out loud!';
      $('.sbld-msg').className = 'sbld-msg';
      EO.speech.say(cur().text);
      setTimeout(next, 2200);
    }

    function finish() {
      clearInterval(tick); tick = 0;
      if (!s) return startScreen();
      let stars, line;
      if (s.mode === 'clock') {
        stars = s.solved >= 8 ? 3 : s.solved >= 5 ? 2 : s.solved >= 1 ? 1 : 0;
        const before = EO.progress.best('sb-clock-' + s.level);
        EO.progress.setBest('sb-clock-' + s.level, s.solved);
        line = `${s.solved} sentence${s.solved === 1 ? '' : 's'} in ${CLOCK} seconds${s.solved > before && before ? ' — a new best!' : ''}`;
      } else {
        const total = Math.min(ROUNDS, s.list.length);
        stars = s.solved === 0 ? 0 : s.mistakes <= 1 && s.skips === 0 ? 3 : s.mistakes <= 4 && s.skips <= 1 ? 2 : 1;
        line = `${s.solved} of ${total} built · ${s.mistakes} mistake${s.mistakes === 1 ? '' : 's'}${s.skips ? ` · ${s.skips} skipped` : ''}`;
      }
      if (stars) EO.progress.setStars('game-sentence-builder', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      EO.speech.say(stars === 3 ? 'Amazing! You are a sentence builder!' : stars ? 'Good job! Keep building!' : 'Let’s try again!');
      const lv = s.level, mode = s.mode;
      s = null;
      container.innerHTML = `
        <div class="exercise results">
          ${EO.charSVG('zara', 110, 'jump')}
          <h2>${stars === 3 ? 'Master builder!' : stars ? 'Nice building!' : 'Keep practicing!'}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">${line}</p>
          <div class="row center"><button class="btn primary big again">↻ Play again</button><button class="btn big change">⚙️ Change level</button></div>
        </div>`;
      container.querySelector('.again').addEventListener('click', () => start(lv, mode));
      container.querySelector('.change').addEventListener('click', startScreen);
    }

    startScreen();
    return function destroy() { clearInterval(tick); s = null; };
  }

  EO.registerGame({
    id: 'sentence-builder',
    title: 'Sentence Builder',
    icon: '🧱',
    audience: 'all',
    character: 'zara',
    description: 'Put the word blocks in the right order to build a sentence. Kids sentences from the stories, plus adult levels from Beginner to Advanced.',
    mount
  });
})();
