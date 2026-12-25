/*
 * Exercise & quiz engine.
 *
 * Question types:
 *   choice        { q, options[], answer, pic?, answerSay? }        answerSay is read aloud after the answer
 *   fill          { sentence: 'I ___ happy.', options[], answer, pic? }
 *   listen        { say, answer, options: [{word, pic}] | [string] }   hear it → tap it
 *   picword       { item: {word, pic|svg|img}, options: [string] }      see picture → tap word
 *   listenletter  { letter: 'K' }                                       hear a letter → tap it
 *   order         { words: [...in the correct order] }                   tap words to build a sentence
 *   match         { pairs: [[left, right], ...] }                        tap a left item, then its partner
 *   type          { q, answer: string | string[] }                      type the answer
 *   spell         { word: 'cat', pic: '🐱' }                             tap letters to spell the word
 *   say           { word, pic? }        say the word into the microphone (speech recognition);
 *                                       without a microphone it becomes "listen and repeat"
 *   write         { prompt, minWords, maxWords, mustUse?, formal?, email?, subject?, model }
 *                                       a short writing task checked by EO.writing (js/writing.js)
 *   speak         { prompt, seconds: 45, minWords: 20, tips?: [...], keys?: [[alt, alt], ...], model }
 *                                       answer out loud; with a microphone the browser writes down what
 *                                       you say (right = minWords or more); without one, a timer and a
 *                                       self-check list (right = 2 of 3 ticked). The model answer shows after.
 *
 * Any question can also have (used by the practice exams, js/data/exams.js):
 *   section   'Reading'                    shown next to the question number
 *   passage   { title, text }              a reading text shown above the question (blank line = new paragraph)
 *   audio     { title, lines: [[who, text], ...], plays: 2 }
 *             a recording read by the speech voice (a different voice pitch for each speaker);
 *             it can be played `plays` times, and the transcript opens after the answer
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
    return String(s).replace(/___/g, 'blank').replace(/\b(\d+)¢/g, (m, n) => n + (n === '1' ? ' cent' : ' cents')).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').trim();
  }

  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,"“”]/g, '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Run a list of questions inside `el`.
   * opts: { title, character, kids (bool), onFinish(correct, total, stars), onAnswer(question, ok), onRestart, backHref, backLabel }
   */
  function run(el, questions, opts) {
    opts = opts || {};
    let idx = 0, correct = 0, stopAudio = null, stopRec = null;
    const plays = new Map();            // audio object → times played

    function mascot(msg, mood) {
      if (!opts.character) return msg ? `<div class="feedback-line ${mood || ''}">${msg}</div>` : '';
      return `<div class="ex-mascot ${mood || ''}">${EO.charSVG(opts.character, 64, mood === 'good' ? 'jump' : mood === 'bad' ? 'oops' : 'bob')}<div class="bubble small">${msg || 'You can do it!'}</div></div>`;
    }

    /** Reading passage or listening recording shown above a question. */
    function contextHTML(q) {
      let h = '';
      if (q.passage) {
        h += `<div class="ex-passage"><h4>📖 ${U.esc(q.passage.title || 'Read the text')}</h4>
          ${String(q.passage.text).split(/\n\s*\n/).map(p => `<p>${U.esc(p).replace(/\n/g, '<br>')}</p>`).join('')}</div>`;
      }
      if (q.audio) {
        const max = q.audio.plays || 2, used = plays.get(q.audio) || 0;
        h += `<div class="ex-audio"><h4>🎧 ${U.esc(q.audio.title || 'Listen')}</h4>
          <button class="btn primary ex-play" ${used >= max ? 'disabled' : ''}>▶ Play the recording</button>
          <small class="ex-plays">${used >= max ? 'No more plays' : `You can play it ${max - used} more time${max - used === 1 ? '' : 's'}.`}</small>
          <details class="ex-transcript" hidden><summary>📄 Transcript</summary>${q.audio.lines.map(([who, t]) => `<p><b>${U.esc(who)}:</b> ${U.esc(t)}</p>`).join('')}</details></div>`;
      }
      return h;
    }

    function playAudio(a) {
      if (stopAudio) stopAudio();
      const who = [...new Set(a.lines.map(l => l[0]))];
      const pitches = [1.0, 1.3, 0.8, 1.15];
      let i = 0, stopped = false;
      const btn = el.querySelector('.ex-play');
      const next = () => {
        if (stopped || i >= a.lines.length) { if (btn && !stopped) btn.textContent = '▶ Play the recording'; stopAudio = null; return; }
        const [w, t] = a.lines[i++];
        EO.speech.say(t, { pitch: pitches[who.indexOf(w) % pitches.length], onend: () => setTimeout(next, 450) });
      };
      stopAudio = () => { stopped = true; EO.speech.cancel(); stopAudio = null; };
      if (btn) btn.textContent = '🔊 Playing…';
      next();
    }

    function wireContext(q) {
      const b = el.querySelector('.ex-play');
      if (!b) return;
      b.addEventListener('click', () => {
        const max = q.audio.plays || 2, used = (plays.get(q.audio) || 0) + 1;
        plays.set(q.audio, used);
        el.querySelector('.ex-plays').textContent = used >= max ? 'Last play.' : `You can play it ${max - used} more time${max - used === 1 ? '' : 's'}.`;
        if (used >= max) b.disabled = true;
        playAudio(q.audio);
      });
    }

    function shell(inner) {
      const pct = Math.round((idx / questions.length) * 100);
      const q = questions[idx] || {};
      if (stopAudio) stopAudio();
      if (stopRec) stopRec();
      el.innerHTML = `
        <div class="exercise ${opts.kids ? 'kids' : ''} ${q.passage || q.audio ? 'with-context' : ''}">
          <div class="ex-top">
            <div class="ex-count">${q.section ? `<b>${U.esc(q.section)}</b> · ` : ''}Question ${idx + 1} of ${questions.length}</div>
            <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
          </div>
          ${contextHTML(q)}
          <div class="ex-mascot-slot">${mascot(idx === 0 ? 'Let’s go!' : 'Next one!')}</div>
          <div class="ex-body">${inner}</div>
          <div class="ex-actions"></div>
        </div>`;
      wireContext(q);
    }

    function speakBtn(text) {
      return `<button class="btn-speak" data-say="${U.esc(speakable(text))}" aria-label="Listen">🔊</button>`;
    }

    function wireSpeak() { wireIn(el); }

    function wireIn(root) {
      root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        EO.speech.say(b.getAttribute('data-say'), { clip: b.getAttribute('data-clip') || undefined });
      }));
    }

    /** Called once per question with whether it was right. `said` = a word or sentence (or { text, clip }) to read aloud first. */
    function answered(ok, correctText, said) {
      if (ok) { correct++; EO.sfx.good(); } else { EO.sfx.bad(); }
      if (opts.onAnswer) opts.onAnswer(questions[idx], ok);
      const praise = U.sample(PRAISE, 1)[0];
      const msg = ok ? praise : `${U.sample(OOPS, 1)[0]}${correctText ? `<br><small>Answer: <b>${U.esc(correctText)}</b></small>` : ''}`;
      el.querySelector('.ex-mascot-slot').innerHTML = mascot(msg, ok ? 'good' : 'bad');
      said = said || questions[idx].answerSay; // e.g. 'A spoon!' after "What do we use to scoop soup?"
      const aloud = (said ? [said] : []).concat(ok && opts.kids ? [praise] : []);
      if (aloud.length) EO.speech.sayList(aloud);
      const tr = el.querySelector('.ex-transcript');
      if (tr) tr.hidden = false;
      const actions = el.querySelector('.ex-actions');
      actions.innerHTML = `<button class="btn primary big next">${idx + 1 < questions.length ? 'Next ➜' : 'See my stars ⭐'}</button>`;
      actions.querySelector('.next').addEventListener('click', () => { idx++; show(); });
      actions.querySelector('.next').focus();
    }

    /* Generic "tap one option" renderer used by several types. */
    function optionButtons(options, answer, render) {
      options = U.shuffle(options); // never let the right answer sit in the same place
      const body = el.querySelector('.ex-options');
      body.innerHTML = options.map((o, i) => `<button class="opt" data-i="${i}"${typeof o === 'object' ? ` aria-label="Picture ${i + 1}"` : ''}>${render ? render(o) : U.esc(o)}</button>`).join('');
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
          const html = U.esc(q.sentence).replace(/___/g, '<span class="blank">____</span>');
          shell(`<div class="ex-q">${q.pic ? `<div class="ex-pic">${q.pic}</div>` : ''}<p class="ex-label">Fill in the blank</p><h3>${html} ${speakBtn(q.sentence)}</h3></div><div class="ex-options"></div>`);
          optionButtons(q.options, q.answer);
          const optsEl = el.querySelector('.ex-options');
          optsEl.addEventListener('click', () => {
            if (!optsEl.classList.contains('done')) return;
            // two blanks have an answer like "in … on"
            const blanks = el.querySelectorAll('.blank'), parts = blanks.length > 1 ? q.answer.split(' … ') : [q.answer];
            blanks.forEach((b, i) => { b.textContent = parts[i] || q.answer; b.classList.add('filled'); });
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
            <button class="btn-listen" data-say="${U.esc(info ? info.say : q.letter)}" data-clip="${EO.alphabetClip(q.letter) || ''}">🔊 Listen</button></div>
            <div class="ex-options letters"></div>`);
          optionButtons(opts4, q.letter);
          setTimeout(() => EO.speech.say(info ? info.say : q.letter, { clip: EO.alphabetClip(q.letter) }), 350);
          break;
        }
        case 'spell':
        case 'order': {
          const spelling = q.type === 'spell';
          const words = spelling ? q.word.split('') : q.words;
          const joiner = spelling ? '' : ' ';
          const target = words.join(joiner);
          const extra = spelling
            ? U.sample('abcdefghijklmnopqrstuvwxyz'.split('').filter(c => !words.includes(c)), q.extra != null ? q.extra : 2)
            : (q.extra || []);
          let picked = [];
          const pool = U.mixUp(words.concat(extra).map((w, i) => ({ w, i })));
          const head = spelling
            ? `<div class="ex-q"><p class="ex-label">${U.esc(q.title || 'Spell the word')}</p>${q.pic || q.svg || q.img ? `<div class="ex-pic big">${U.picHTML(q)}</div>` : ''}<button class="btn-speak" data-say="${U.esc(q.word)}" aria-label="Listen">🔊</button></div>`
            : `<div class="ex-q"><p class="ex-label">${U.esc(q.title || 'Put the words in order')}</p></div>`;
          shell(`${head}
            <div class="order-line ${spelling ? 'letters' : ''}" aria-label="Your answer"></div>
            <div class="order-pool"></div>`);
          const line = el.querySelector('.order-line'), poolEl = el.querySelector('.order-pool');
          const actions = el.querySelector('.ex-actions');
          function draw() {
            line.innerHTML = picked.length ? picked.map(p => `<button class="word placed" data-i="${p.i}">${U.esc(p.w)}</button>`).join('') : `<span class="hint">Tap the ${spelling ? 'letters' : 'words'} below…</span>`;
            poolEl.innerHTML = pool.filter(p => !picked.includes(p)).map(p => `<button class="word" data-i="${p.i}">${U.esc(p.w)}</button>`).join('');
            line.querySelectorAll('.word').forEach(b => b.addEventListener('click', () => {
              picked = picked.filter(p => p.i !== +b.dataset.i); EO.sfx.pop(); draw();
            }));
            poolEl.querySelectorAll('.word').forEach(b => b.addEventListener('click', () => {
              picked.push(pool.find(p => p.i === +b.dataset.i)); EO.sfx.pop(); draw();
            }));
            actions.innerHTML = picked.length === words.length ? '<button class="btn primary big check">Check ✔</button>' : '';
            const c = actions.querySelector('.check');
            if (c) c.addEventListener('click', () => {
              const made = picked.map(p => p.w).join(joiner);
              const ok = made === target;
              line.classList.add(ok ? 'right' : 'wrong');
              line.querySelectorAll('.word').forEach(b => b.disabled = true);
              answered(ok, ok ? '' : target, target);
            });
          }
          draw();
          if (spelling) setTimeout(() => EO.speech.say(q.word), 350);
          break;
        }
        case 'say': {
          const target = q.word;
          const canListen = EO.listen.supported;
          shell(`<div class="ex-q"><p class="ex-label">${canListen ? `Press the microphone and say the ${/\s/.test(target) ? 'sentence' : 'word'}` : 'Listen, then say it out loud'}</p>
              ${q.pic || q.svg || q.img ? `<div class="ex-pic big">${U.picHTML(q)}</div>` : ''}
              <h3 class="say-word">${U.esc(target)} ${speakBtn(target)}</h3></div>
            <div class="say-zone"></div>`);
          const zone = el.querySelector('.say-zone');
          let tries = 0;
          if (!canListen) {
            zone.innerHTML = `<p class="muted">🔁 Say it 3 times. Then tap the button.</p>
              <button class="btn primary big said">✔ I said it!</button>
              <p class="muted small">🎤 Voice checking works in Chrome, Edge or Safari with a microphone.</p>`;
            zone.querySelector('.said').addEventListener('click', e => { e.target.disabled = true; answered(true); });
          } else {
            const drawMic = (msg) => {
              zone.innerHTML = `<button class="btn-mic" aria-label="Start speaking">🎤</button>
                <p class="say-msg">${msg || 'Tap the microphone and speak.'}</p>
                ${tries ? '<button class="btn say-skip">Skip ➜</button>' : ''}`;
              zone.querySelector('.btn-mic').addEventListener('click', listen);
              const sk = zone.querySelector('.say-skip');
              if (sk) sk.addEventListener('click', () => { zone.innerHTML = ''; answered(false, target); });
            };
            const listen = () => {
              const mic = zone.querySelector('.btn-mic');
              mic.classList.add('on'); mic.disabled = true;
              zone.querySelector('.say-msg').textContent = 'Listening… 👂';
              EO.listen.once(target, res => {
                tries++;
                if (res.error) return drawMic(res.error);
                if (res.ok) {
                  zone.innerHTML = `<p class="say-msg good">I heard: “${U.esc(res.heard)}” ✔</p>`;
                  answered(true);
                } else if (tries >= 3) {
                  zone.innerHTML = `<p class="say-msg">I heard: “${U.esc(res.heard || '…')}”</p>`;
                  answered(false, target);
                } else {
                  drawMic(`I heard: “${U.esc(res.heard || '…')}”. Listen 🔊 and try again!`);
                }
              });
            };
            drawMic();
          }
          setTimeout(() => EO.speech.say(target), 300);
          break;
        }
        case 'match': {
          const lefts = U.shuffle(q.pairs.map((p, i) => ({ t: p[0], i })));
          const rights = U.shuffle(q.pairs.map((p, i) => ({ t: p[1], i })));
          let sel = null, mistakes = 0, done = 0;
          // big and small letters: say the letter's name
          const letters = q.pairs.every(p => /^[A-Z]$/.test(p[0]) && p[1] === p[0].toLowerCase());
          const spoken = t => (letters ? { text: t, clip: EO.letterClip(t) } : { text: speakable(t) });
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
              if (b.dataset.side === 'R') { const t = spoken(b.textContent); EO.speech.say(t.text, { clip: t.clip }); }
              return;
            }
            if (sel.dataset.i === b.dataset.i) {
              sel.classList.remove('sel');
              sel.classList.add('matched'); b.classList.add('matched');
              EO.sfx.good(); done++;
              const r = sel.dataset.side === 'R' ? sel : b;
              const word = spoken(r.textContent);
              if (done === q.pairs.length) answered(mistakes <= 1, '', word); else EO.speech.say(word.text, { clip: word.clip });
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
        case 'write': {
          // short writing task, checked by EO.writing (js/writing.js); "right" when every checklist item passes
          const goal = `${q.minWords || 1}${q.maxWords ? '–' + q.maxWords : '+'} words`;
          shell(`<div class="ex-q"><p class="ex-label">✍️ Writing · ${goal}</p><h3>${U.esc(q.prompt)}</h3></div>
            ${q.subject ? '<label class="wr-subject">Subject: <input class="wr-subj" autocomplete="off"></label>' : ''}
            <textarea class="wr-text ex-write" rows="7" spellcheck="true" lang="en-US" aria-label="Your writing"></textarea>
            <div class="wr-bar"><span class="wr-count">0 words · goal ${goal}</span><span class="grow"></span>
              <button class="btn primary wr-go">Check my writing ✔</button></div>
            <div class="wr-result"></div>`);
          const ta = el.querySelector('.ex-write'), cnt = el.querySelector('.wr-count'), subj = el.querySelector('.wr-subj');
          ta.addEventListener('input', () => { const n = EO.writing.countWords(ta.value); cnt.textContent = `${n} word${n === 1 ? '' : 's'} · goal ${goal}`; });
          ta.focus({ preventScroll: true });
          el.querySelector('.wr-go').addEventListener('click', function () {
            if (!ta.value.trim()) { ta.focus(); return; }
            const r = EO.writing.check(ta.value, q, { subject: subj ? subj.value : '' });
            this.remove(); ta.readOnly = true; if (subj) subj.readOnly = true;
            el.querySelector('.wr-result').innerHTML = `${EO.writing.reportHTML(r, ta.value)}
              <details class="wr-model"${r.allOk ? '' : ' open'}><summary>👀 Model answer</summary><div class="wr-model-text">${U.esc(q.model || '').replace(/\n/g, '<br>')}</div></details>`;
            answered(r.allOk, '');
          });
          break;
        }
        case 'speak': {
          speakTask(q);
          break;
        }
        default:
          idx++; show();
          return;
      }
      wireSpeak();
    }

    /* Speaking task: record with the microphone (the browser writes down the answer) or use a timer + self-check. */
    function speakTask(q) {
      const secs = q.seconds || 45, minWords = q.minWords || 20;
      shell(`<div class="ex-q"><p class="ex-label">🗣️ Speaking · about ${secs} seconds</p><h3>${U.esc(q.prompt)} ${speakBtn(q.prompt)}</h3>
          ${q.tips && q.tips.length ? `<ul class="sp-tips">${q.tips.map(t => `<li>${U.esc(t)}</li>`).join('')}</ul>` : ''}</div>
        <div class="sp-zone"></div><div class="sp-result"></div>`);
      const zone = el.querySelector('.sp-zone'), result = el.querySelector('.sp-result');
      const modelHTML = open => q.model ? `<details class="wr-model"${open ? ' open' : ''}><summary>👀 Model answer</summary><div class="wr-model-text">${U.esc(q.model)} ${speakBtn(q.model)}</div></details>` : '';
      const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      let timer = 0;
      stopRec = () => { clearInterval(timer); stopRec = null; };

      function countdown(onTick, onEnd) {
        let left = secs;
        onTick(left);
        clearInterval(timer);
        timer = setInterval(() => { left--; onTick(left); if (left <= 0) { clearInterval(timer); onEnd(); } }, 1000);
      }

      function choose(msg) {
        zone.innerHTML = `${msg ? `<p class="say-msg">${U.esc(msg)}</p>` : ''}
          <div class="row center">${EO.listen.supported ? '<button class="btn primary big sp-mic">🎤 Start speaking</button>' : ''}
          <button class="btn ${EO.listen.supported ? '' : 'primary big'} sp-self">🗣️ Speak ${EO.listen.supported ? 'without the microphone' : 'out loud'} (timer)</button></div>
          ${EO.listen.supported ? '' : '<p class="muted small">🎤 Voice checking works in Chrome, Edge or Safari with a microphone.</p>'}`;
        const mic = zone.querySelector('.sp-mic');
        if (mic) mic.addEventListener('click', withMic);
        zone.querySelector('.sp-self').addEventListener('click', selfCheck);
      }

      function withMic() {
        zone.innerHTML = `<div class="sp-live"><span class="sp-rec">● REC</span> <b class="sp-left">${clock(secs)}</b>
            <button class="btn sp-stop">■ I’m done</button></div>
          <p class="sp-text muted">Start speaking… 👂</p>`;
        const left = zone.querySelector('.sp-left'), txt = zone.querySelector('.sp-text');
        countdown(s => { left.textContent = clock(Math.max(0, s)); }, () => {});
        const rec = EO.listen.record(secs, t => { txt.textContent = t; txt.classList.remove('muted'); }, res => {
          clearInterval(timer); stopRec = null;
          if (res.error && !res.text) return choose(res.error + ' You can also use the timer.');
          const n = EO.writing.countWords(res.text), low = ' ' + res.text.toLowerCase() + ' ';
          const used = (q.keys || []).filter(alts => alts.some(a => low.includes(a.toLowerCase())));
          const ok = n >= minWords;
          zone.innerHTML = `<p class="sp-heard">“${U.esc(res.text)}”</p>`;
          result.innerHTML = `<ul class="wr-checks">
              <li class="${ok ? 'ok' : 'no'}">${ok ? '✅' : '❌'} You said <b>${n}</b> words (goal: ${minWords} or more).</li>
              ${q.keys ? `<li class="${used.length ? 'ok' : ''}">${used.length ? '✅' : '💡'} Useful phrases you used: ${used.length ? used.map(a => `<b>${U.esc(a[0])}</b>`).join(', ') : 'none yet — try: ' + q.keys.map(a => U.esc(a[0])).join(', ')}</li>` : ''}
            </ul>${modelHTML(!ok)}`;
          wireIn(result);
          answered(ok, '');
        });
        stopRec = () => { clearInterval(timer); rec.cancel(); stopRec = null; };
        zone.querySelector('.sp-stop').addEventListener('click', () => rec.stop());
      }

      function selfCheck() {
        zone.innerHTML = `<div class="sp-live"><span class="sp-rec">🗣️ Speak now</span> <b class="sp-left">${clock(secs)}</b>
          <button class="btn sp-stop">■ I’m done</button></div>`;
        const left = zone.querySelector('.sp-left');
        const checklist = () => {
          clearInterval(timer); stopRec = null;
          zone.innerHTML = `<p class="ex-label">How did it go? Tick what is true:</p>
            <div class="sp-checks">
              <label><input type="checkbox"> I spoke for most of the time without long stops.</label>
              <label><input type="checkbox"> I answered the question and gave a reason or an example.</label>
              <label><input type="checkbox"> I used linking words (because, for example, however, so).</label>
            </div>
            <button class="btn primary sp-check">Check ✔</button>`;
          zone.querySelector('.sp-check').addEventListener('click', function () {
            const n = zone.querySelectorAll('.sp-checks input:checked').length;
            zone.querySelectorAll('.sp-checks input').forEach(c => { c.disabled = true; });
            this.remove();
            result.innerHTML = modelHTML(true);
            wireIn(result);
            answered(n >= 2, '');
          });
        };
        countdown(s => { left.textContent = clock(Math.max(0, s)); }, checklist);
        zone.querySelector('.sp-stop').addEventListener('click', checklist);
      }

      choose('');
    }

    function finish() {
      if (stopAudio) stopAudio();
      if (stopRec) stopRec();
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
