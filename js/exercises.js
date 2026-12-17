/*
 * Exercise & quiz engine.
 *
 * Question types:
 *   choice        { q, options[], answer, pic? }
 *   fill          { sentence: 'I ___ happy.', options[], answer, pic? }
 *   listen        { say, answer, options: [{word, pic}] | [string] }   hear it → tap it
 *   picword       { item: {word, pic|svg|img}, options: [string] }      see picture → tap word
 *   listenletter  { letter: 'K' }                                       hear a letter → tap it
 *   order         { words: [...in the correct order] }                   tap words to build a sentence
 *   match         { pairs: [[left, right], ...] }                        tap a left item, then its partner
 *   type          { q, answer: string | string[] }                      type the answer
 */
window.EO = window.EO || {};

EO.exercises = (function () {
  const U = EO.util;
  const PRAISE = ['Great job!', 'Awesome!', 'You got it!', 'Super!', 'Way to go!', 'Excellent!', 'Fantastic!'];
  const OOPS = ['Oops! Nice try.', 'Almost! Keep going.', 'Not quite — you can do it!'];

  /** Build "listen & tap" and "picture → word" questions from vocab items. */
  function autoFromVocab(items, n, textOnly) {
    const usable = items.filter(i => i.word);
    if (usable.length < 3 || !n) return [];
    const out = [];
    U.sample(usable, Math.min(n, usable.length)).forEach((item, i) => {
      const others = U.sample(usable.filter(x => x.word !== item.word), 2);
      const opts = U.shuffle([item].concat(others));
      if (textOnly) {
        out.push({ type: 'listen', say: item.word, answer: item.word, options: opts.map(o => o.word) });
      } else if (i % 2 === 0) {
        out.push({ type: 'listen', say: item.word, answer: item.word, options: opts });
      } else {
        out.push({ type: 'picword', item, answer: item.word, options: opts.map(o => o.word) });
      }
    });
    return out;
  }

  /** Strip emoji so the speech engine reads only words. */
  function speakable(s) {
    return String(s).replace(/___/g, 'blank').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').trim();
  }

  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,"“”]/g, '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Run a list of questions inside `el`.
   * opts: { title, character, kids (bool), onFinish(correct, total, stars), backHref }
   */
  function run(el, questions, opts) {
    opts = opts || {};
    let idx = 0, correct = 0;

    function mascot(msg, mood) {
      if (!opts.character) return msg ? `<div class="feedback-line ${mood || ''}">${msg}</div>` : '';
      return `<div class="ex-mascot ${mood || ''}">${EO.charSVG(opts.character, 64, mood === 'good' ? 'jump' : 'bob')}<div class="bubble small">${msg || 'You can do it!'}</div></div>`;
    }

    function shell(inner) {
      const pct = Math.round((idx / questions.length) * 100);
      el.innerHTML = `
        <div class="exercise ${opts.kids ? 'kids' : ''}">
          <div class="ex-top">
            <div class="ex-count">Question ${idx + 1} of ${questions.length}</div>
            <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
          </div>
          <div class="ex-mascot-slot">${mascot(idx === 0 ? 'Let’s go!' : 'Next one!')}</div>
          <div class="ex-body">${inner}</div>
          <div class="ex-actions"></div>
        </div>`;
    }

    function speakBtn(text) {
      return `<button class="btn-speak" data-say="${U.esc(speakable(text))}" aria-label="Listen">🔊</button>`;
    }

    function wireSpeak() {
      el.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        EO.speech.say(b.getAttribute('data-say'));
      }));
    }

    /** Called once per question with whether it was right. */
    function answered(ok, correctText) {
      if (ok) { correct++; EO.sfx.good(); } else { EO.sfx.bad(); }
      const msg = ok ? U.sample(PRAISE, 1)[0] : `${U.sample(OOPS, 1)[0]}${correctText ? `<br><small>Answer: <b>${U.esc(correctText)}</b></small>` : ''}`;
      el.querySelector('.ex-mascot-slot').innerHTML = mascot(msg, ok ? 'good' : 'bad');
      if (ok && opts.kids) EO.speech.say(U.sample(PRAISE, 1)[0]);
      const actions = el.querySelector('.ex-actions');
      actions.innerHTML = `<button class="btn primary big next">${idx + 1 < questions.length ? 'Next ➜' : 'See my stars ⭐'}</button>`;
      actions.querySelector('.next').addEventListener('click', () => { idx++; show(); });
      actions.querySelector('.next').focus();
    }

    /* Generic "tap one option" renderer used by several types. */
    function optionButtons(options, answer, render) {
      options = U.shuffle(options); // never let the right answer sit in the same place
      const body = el.querySelector('.ex-options');
      body.innerHTML = options.map((o, i) => `<button class="opt" data-i="${i}">${render ? render(o) : U.esc(o)}</button>`).join('');
      body.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
        if (body.classList.contains('done')) return;
        body.classList.add('done');
        const o = options[+btn.dataset.i];
        const val = typeof o === 'object' ? o.word : o;
        const ok = val === answer;
        btn.classList.add(ok ? 'right' : 'wrong');
        if (!ok) body.querySelectorAll('.opt').forEach(b => {
          const ob = options[+b.dataset.i];
          if ((typeof ob === 'object' ? ob.word : ob) === answer) b.classList.add('right');
        });
        answered(ok, ok ? '' : answer);
      }));
    }

    function show() {
      if (idx >= questions.length) return finish();
      const q = questions[idx];
      switch (q.type) {
        case 'choice': {
          shell(`<div class="ex-q">${q.pic ? `<div class="ex-pic">${q.pic}</div>` : ''}<h3>${U.esc(q.q)} ${speakBtn(q.q)}</h3></div><div class="ex-options"></div>`);
          optionButtons(q.options, q.answer);
          break;
        }
        case 'fill': {
          const html = U.esc(q.sentence).replace('___', '<span class="blank">____</span>');
          shell(`<div class="ex-q">${q.pic ? `<div class="ex-pic">${q.pic}</div>` : ''}<p class="ex-label">Fill in the blank</p><h3>${html} ${speakBtn(q.sentence)}</h3></div><div class="ex-options"></div>`);
          optionButtons(q.options, q.answer);
          const optsEl = el.querySelector('.ex-options');
          optsEl.addEventListener('click', () => {
            if (!optsEl.classList.contains('done')) return;
            const b = el.querySelector('.blank'); if (b) { b.textContent = q.answer; b.classList.add('filled'); }
          });
          break;
        }
        case 'listen': {
          const pics = typeof q.options[0] === 'object';
          shell(`<div class="ex-q"><p class="ex-label">Listen and tap the right ${pics ? 'picture' : 'answer'}</p>
            <button class="btn-listen" data-say="${U.esc(q.say)}">🔊 Listen</button></div>
            <div class="ex-options ${pics ? 'pics' : ''}"></div>`);
          optionButtons(q.options, q.answer, o => typeof o === 'object' ? U.picHTML(o, 'opt-pic') : U.esc(o));
          setTimeout(() => EO.speech.say(q.say), 350);
          break;
        }
        case 'picword': {
          shell(`<div class="ex-q"><p class="ex-label">What is this?</p><div class="ex-pic big">${U.picHTML(q.item)}</div></div><div class="ex-options"></div>`);
          optionButtons(q.options, q.answer);
          break;
        }
        case 'listenletter': {
          const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
          const opts4 = U.shuffle([q.letter].concat(U.sample(letters.filter(l => l !== q.letter), 3)));
          const info = EO.alphabet.find(a => a.L === q.letter);
          shell(`<div class="ex-q"><p class="ex-label">Listen and tap the letter</p>
            <button class="btn-listen" data-say="${U.esc(info ? info.say : q.letter)}">🔊 Listen</button></div>
            <div class="ex-options letters"></div>`);
          optionButtons(opts4, q.letter);
          setTimeout(() => EO.speech.say(info ? info.say : q.letter), 350);
          break;
        }
        case 'order': {
          const target = q.words.join(' ');
          let picked = [];
          const pool = U.shuffle(q.words.map((w, i) => ({ w, i })));
          shell(`<div class="ex-q"><p class="ex-label">${U.esc(q.title || 'Put the words in order')}</p></div>
            <div class="order-line" aria-label="Your sentence"></div>
            <div class="order-pool"></div>`);
          const line = el.querySelector('.order-line'), poolEl = el.querySelector('.order-pool');
          const actions = el.querySelector('.ex-actions');
          function draw() {
            line.innerHTML = picked.length ? picked.map(p => `<button class="word placed" data-i="${p.i}">${U.esc(p.w)}</button>`).join('') : '<span class="hint">Tap the words below…</span>';
            poolEl.innerHTML = pool.filter(p => !picked.includes(p)).map(p => `<button class="word" data-i="${p.i}">${U.esc(p.w)}</button>`).join('');
            line.querySelectorAll('.word').forEach(b => b.addEventListener('click', () => {
              picked = picked.filter(p => p.i !== +b.dataset.i); EO.sfx.pop(); draw();
            }));
            poolEl.querySelectorAll('.word').forEach(b => b.addEventListener('click', () => {
              picked.push(pool.find(p => p.i === +b.dataset.i)); EO.sfx.pop(); draw();
            }));
            actions.innerHTML = picked.length === q.words.length ? '<button class="btn primary big check">Check ✔</button>' : '';
            const c = actions.querySelector('.check');
            if (c) c.addEventListener('click', () => {
              const made = picked.map(p => p.w).join(' ');
              const ok = made === target;
              line.classList.add(ok ? 'right' : 'wrong');
              line.querySelectorAll('.word').forEach(b => b.disabled = true);
              EO.speech.say(target);
              answered(ok, ok ? '' : target);
            });
          }
          draw();
          break;
        }
        case 'match': {
          const lefts = U.shuffle(q.pairs.map((p, i) => ({ t: p[0], i })));
          const rights = U.shuffle(q.pairs.map((p, i) => ({ t: p[1], i })));
          let sel = null, mistakes = 0, done = 0;
          shell(`<div class="ex-q"><p class="ex-label">${U.esc(q.title || 'Match the pairs')}</p><small>Tap one on the left, then its partner on the right.</small></div>
            <div class="match-grid">
              <div class="col left">${lefts.map(l => `<button class="m-item" data-side="L" data-i="${l.i}">${U.esc(l.t)}</button>`).join('')}</div>
              <div class="col right">${rights.map(r => `<button class="m-item" data-side="R" data-i="${r.i}">${U.esc(r.t)}</button>`).join('')}</div>
            </div>`);
          el.querySelectorAll('.m-item').forEach(b => b.addEventListener('click', () => {
            if (b.classList.contains('matched')) return;
            if (!sel || sel.dataset.side === b.dataset.side) {
              if (sel) sel.classList.remove('sel');
              sel = b; b.classList.add('sel'); EO.sfx.pop();
              if (b.dataset.side === 'R') EO.speech.say(speakable(b.textContent));
              return;
            }
            if (sel.dataset.i === b.dataset.i) {
              sel.classList.remove('sel');
              sel.classList.add('matched'); b.classList.add('matched');
              EO.sfx.good(); done++;
              const r = sel.dataset.side === 'R' ? sel : b;
              EO.speech.say(speakable(r.textContent));
              if (done === q.pairs.length) answered(mistakes <= 1);
            } else {
              mistakes++; EO.sfx.bad();
              const s = sel; s.classList.add('shake'); b.classList.add('shake');
              setTimeout(() => { s.classList.remove('shake', 'sel'); b.classList.remove('shake'); }, 450);
            }
            sel = null;
          }));
          break;
        }
        case 'type': {
          const answers = [].concat(q.answer);
          shell(`<div class="ex-q"><p class="ex-label">Type your answer</p><h3>${U.esc(q.q)} ${speakBtn(q.q)}</h3></div>
            <form class="type-form"><input class="type-input" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
            <button class="btn primary">Check ✔</button></form>`);
          const form = el.querySelector('.type-form'), input = form.querySelector('input');
          input.focus();
          form.addEventListener('submit', e => {
            e.preventDefault();
            if (form.classList.contains('done') || !input.value.trim()) return;
            form.classList.add('done'); input.disabled = true;
            const ok = answers.some(a => norm(a) === norm(input.value));
            input.classList.add(ok ? 'right' : 'wrong');
            form.querySelector('button').remove();
            answered(ok, ok ? '' : answers[0]);
          });
          break;
        }
        default:
          idx++; show();
          return;
      }
      wireSpeak();
    }

    function finish() {
      const total = questions.length;
      const pct = total ? correct / total : 0;
      let stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
      if (opts.kids && stars === 0) stars = 1; // every kid gets a star for finishing
      if (stars >= 2) { EO.sfx.win(); U.confetti(); }
      const msg = stars === 3 ? 'Perfect! You are a superstar!' : stars === 2 ? 'Great work! Almost perfect!' : 'Good try! Practice makes perfect.';
      if (opts.kids) EO.speech.say(msg);
      el.innerHTML = `
        <div class="exercise results">
          ${opts.character ? EO.charSVG(opts.character, 120, 'jump') : ''}
          <h2>${msg}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">You got <b>${correct}</b> out of <b>${total}</b> right (${Math.round(pct * 100)}%).</p>
          <div class="row center">
            <button class="btn primary big again">↻ Try again</button>
            ${opts.backHref ? `<a class="btn big" href="${opts.backHref}">${U.esc(opts.backLabel || 'Back')}</a>` : ''}
          </div>
        </div>`;
      el.querySelector('.again').addEventListener('click', () => {
        if (opts.onRestart) opts.onRestart(); else { idx = 0; correct = 0; show(); }
      });
      if (opts.onFinish) opts.onFinish(correct, total, stars);
    }

    show();
  }

  return { run, autoFromVocab };
})();
