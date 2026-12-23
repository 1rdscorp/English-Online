/*
 * Printable worksheets — built automatically from each lesson's words and exercises.
 *   #/print/kids/<lesson-id>     kids worksheet (trace, match, circle, order, spell, draw)
 *   #/print/kids/alphabet        alphabet tracing worksheet
 *   #/print/adults/<lesson-id>   adult worksheet (vocabulary, fill in, choose, match, order, write)
 * Every worksheet can include an answer key on its own page.
 * Questions are shuffled each time, so you can print a fresh copy for each class.
 */
window.EO = window.EO || {};

EO.worksheets = (function () {
  const U = EO.util;
  const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
  const noEmoji = s => String(s).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').replace(/\s+/g, ' ').trim();
  const line = (cls) => `<span class="ws-line ${cls || ''}"></span>`;

  function header(title, sub, charId) {
    return `<header class="ws-head">
      <div class="ws-brand">${charId ? EO.charSVG(charId, 64) : '<span class="ws-logo">🦖</span>'}
        <div><small>English Online · American English</small><h1>${U.esc(title)}</h1><small>${U.esc(sub)}</small></div></div>
      <div class="ws-name"><span>Name: ${line('long')}</span><span>Date: ${line()}</span></div>
    </header>`;
  }

  function toolbar(backHref, backLabel) {
    return `<div class="ws-toolbar no-print">
      <a class="btn" href="${backHref}">← ${U.esc(backLabel)}</a>
      <label class="ws-check"><input type="checkbox" class="ws-key-toggle" checked> Include answer key</label>
      <button class="btn ws-new">🔀 New version</button>
      <button class="btn primary big ws-print">🖨️ Print</button>
    </div>
    <p class="muted center no-print small">Tip: in the print window, choose “Save as PDF” to keep a copy. The questions are mixed up every time.</p>`;
  }

  function wire(app, rerender) {
    app.querySelector('.ws-print').addEventListener('click', () => window.print());
    app.querySelector('.ws-new').addEventListener('click', rerender);
    const t = app.querySelector('.ws-key-toggle');
    const key = app.querySelector('.ws-key');
    const sync = () => { if (key) key.classList.toggle('hidden', !t.checked); };
    t.addEventListener('change', sync); sync();
  }

  function vocabOf(l) { return l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items); }
  const hasPic = it => it.pic || it.svg || it.img;

  /** Exercises that make sense on paper (no audio, no microphone). */
  function paperExercises(l) {
    const ex = l.exercises || [];
    return {
      choice: ex.filter(x => x.type === 'choice' || x.type === 'fill'),
      order: U.sample(ex.filter(x => x.type === 'order'), 6), // a lesson can have many: six fit on the page
      match: ex.filter(x => x.type === 'match'),
      spell: ex.filter(x => x.type === 'spell'),
      type: ex.filter(x => x.type === 'type')
    };
  }

  function questionText(x) {
    return x.type === 'fill' ? U.esc(x.sentence).replace('___', '<span class="ws-blank"></span>') : U.esc(x.q);
  }

  /* ---------------- KIDS ---------------- */
  function kids(l) {
    const vocab = vocabOf(l).filter(it => it.word && it.word.length <= 14);
    const pics = vocab.filter(hasPic);
    const ex = paperExercises(l);
    const key = [];
    let n = 0;
    const sec = (title, body) => `<section class="ws-sec"><h2><span class="ws-num">${++n}</span> ${title}</h2>${body}</section>`;
    let html = '';

    // 1. Look, trace and write
    const trace = U.sample(pics.length >= 4 ? pics : vocab, 6);
    html += sec('Look, trace, and write.', `<div class="ws-trace">${trace.map(it => `
      <div class="ws-trace-row">
        <span class="ws-pic">${hasPic(it) ? U.picHTML(it) : ''}</span>
        <span class="ws-ghost">${U.esc(it.word)}</span>
        <span class="ws-write"></span>
      </div>`).join('')}</div>`);

    // 2. Match the picture to the word
    if (pics.length >= 4) {
      const m = U.sample(pics, Math.min(5, pics.length));
      const right = U.shuffle(m);
      html += sec('Draw a line to match.', `<div class="ws-match">
        <div>${m.map(it => `<div class="ws-m-item"><span class="ws-pic">${U.picHTML(it)}</span><span class="ws-dot">●</span></div>`).join('')}</div>
        <div>${right.map(it => `<div class="ws-m-item"><span class="ws-dot">●</span><b>${U.esc(it.word)}</b></div>`).join('')}</div>
      </div>`);
      key.push(['Draw a line to match', m.map(it => it.word).join(', ') + ' (top to bottom)']);
    }

    // 3. Circle the right answer
    const ch = U.sample(ex.choice, Math.min(4, ex.choice.length));
    if (ch.length) {
      html += sec('Circle the right answer.', `<ol class="ws-list">${ch.map(x => `
        <li>${x.pic ? `<span class="ws-qpic">${x.pic}</span> ` : ''}${questionText(x)}
          <div class="ws-opts">${U.shuffle(x.options).map(o => `<span class="ws-opt">${U.esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>`);
      key.push(['Circle the right answer', ch.map((x, i) => `${i + 1}. ${x.answer}`).join(' · ')]);
    }

    // 4. Spell it
    const sp = ex.spell.length ? ex.spell : U.sample(pics.filter(it => /^[a-z]{3,6}$/.test(it.word)), 2).map(it => Object.assign({ type: 'spell' }, it));
    if (sp.length) {
      html += sec('Unscramble the letters.', `<div class="ws-spell">${sp.map(x => {
        let mixed = U.shuffle(x.word.split('')).join('');
        if (mixed === x.word && x.word.length > 1) mixed = x.word.split('').reverse().join('');
        return `<div class="ws-spell-item"><span class="ws-pic">${hasPic(x) ? U.picHTML(x) : ''}</span>
          <span class="ws-mixed">${mixed.split('').map(c => `<b>${U.esc(c)}</b>`).join('')}</span>
          <span class="ws-boxes">${x.word.split('').map(() => '<i></i>').join('')}</span></div>`;
      }).join('')}</div>`);
      key.push(['Unscramble the letters', sp.map(x => x.word).join(', ')]);
    }

    // 5. Put the words in order
    if (ex.order.length) {
      html += sec('Put the words in order. Write the sentence.', `<ol class="ws-list">${ex.order.map(x => `
        <li><div class="ws-chips">${U.shuffle(x.words).map(w => `<span class="ws-chip">${U.esc(w)}</span>`).join('')}</div>${line('full')}</li>`).join('')}</ol>`);
      key.push(['Put the words in order', ex.order.map((x, i) => `${i + 1}. ${x.words.join(' ')}`).join(' · ')]);
    }

    // Read a story (lessons with stories)
    const story = l.sections.find(x => x.type === 'story');
    if (story) {
      html += sec(`Read the story: “${U.esc(story.title)}”`, `<ol class="ws-story">${story.pages.map(pg => `<li><span class="ws-story-pic">${pg.pic || ''}</span> ${U.esc(pg.text)}</li>`).join('')}</ol>`);
    }

    // 6. Draw
    html += sec('Draw and write.', `<div class="ws-draw"><div class="ws-draw-box"></div><p>Draw something from this lesson. Write the word:</p>${line('full')}</div>`);

    return { html, key };
  }

  /* ---------------- ADULTS ---------------- */
  function adults(l) {
    const vocab = vocabOf(l);
    const ex = paperExercises(l);
    const key = [];
    let n = 0;
    const sec = (title, body) => `<section class="ws-sec"><h2><span class="ws-num">${++n}</span> ${title}</h2>${body}</section>`;
    let html = '';

    html += sec('Vocabulary. Write the meaning in your language.', `<table class="ws-vocab">
      ${vocab.slice(0, 12).map(it => `<tr><td><b>${U.esc(it.word)}</b>${it.sentence ? `<br><small>${U.esc(noEmoji(it.sentence))}</small>` : ''}</td><td>${line('full')}</td></tr>`).join('')}
    </table>`);

    const fills = ex.choice.filter(x => x.type === 'fill');
    if (fills.length) {
      html += sec('Fill in the blanks.', `<ol class="ws-list">${fills.map(x => `
        <li>${questionText(x)} <span class="ws-paren">(${U.shuffle(x.options).map(U.esc).join(' / ')})</span></li>`).join('')}</ol>`);
      key.push(['Fill in the blanks', fills.map((x, i) => `${i + 1}. ${x.answer}`).join(' · ')]);
    }

    const choices = ex.choice.filter(x => x.type === 'choice');
    if (choices.length) {
      const prepared = choices.map(x => ({ x, opts: U.shuffle(x.options) }));
      html += sec('Choose the correct answer.', `<ol class="ws-list">${prepared.map(({ x, opts }) => `
        <li>${U.esc(noEmoji(x.q))}<div class="ws-abc">${opts.map((o, i) => `<span><b>${LETTERS[i]})</b> ${U.esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>`);
      key.push(['Choose the correct answer', prepared.map(({ x, opts }, i) => `${i + 1}. ${LETTERS[opts.indexOf(x.answer)]}) ${x.answer}`).join(' · ')]);
    }

    ex.match.forEach(m => {
      const right = U.shuffle(m.pairs.map(p => p[1]));
      html += sec(U.esc(m.title || 'Match the pairs.'), `<div class="ws-match2">
        <ol>${m.pairs.map(p => `<li>${U.esc(p[0])} <span class="ws-ans">___</span></li>`).join('')}</ol>
        <ul>${right.map((r, i) => `<li><b>${LETTERS[i]})</b> ${U.esc(r)}</li>`).join('')}</ul>
      </div>`);
      key.push([m.title || 'Match the pairs', m.pairs.map((p, i) => `${i + 1}-${LETTERS[right.indexOf(p[1])]}`).join(' · ')]);
    });

    if (ex.order.length) {
      html += sec('Put the words in order.', `<ol class="ws-list">${ex.order.map(x => `
        <li><div class="ws-chips">${U.shuffle(x.words).map(w => `<span class="ws-chip">${U.esc(w)}</span>`).join('')}</div>${line('full')}</li>`).join('')}</ol>`);
      key.push(['Put the words in order', ex.order.map((x, i) => `${i + 1}. ${x.words.join(' ')}`).join(' · ')]);
    }

    if (ex.type.length) {
      html += sec('Write the answer.', `<ol class="ws-list">${ex.type.map(x => `<li>${U.esc(x.q)} ${line()}</li>`).join('')}</ol>`);
      key.push(['Write the answer', ex.type.map((x, i) => `${i + 1}. ${[].concat(x.answer)[0]}`).join(' · ')]);
    }

    const writes = (l.exercises || []).filter(x => x.type === 'write');
    if (writes.length) {
      writes.forEach(w => {
        const nLines = Math.min(12, Math.max(5, Math.round((w.maxWords || w.minWords * 2) / 11)));
        html += sec(`Writing (${w.minWords}${w.maxWords ? '–' + w.maxWords : '+'} words). ${U.esc(w.prompt)}`,
          `<div class="ws-lines">${Array.from({ length: nLines }, () => line('full')).join('')}</div>`);
        if (w.model) key.push(['Writing — a model answer', w.model.replace(/\n+/g, ' ')]);
      });
    } else {
      html += sec('Your turn. Write three sentences about your life using words from this lesson.',
        `<div class="ws-lines">${line('full')}${line('full')}${line('full')}</div>`);
    }
    return { html, key };
  }

  function keyHTML(key) {
    if (!key.length) return '';
    return `<section class="ws-key"><h2>✅ Answer Key</h2><ol>${key.map(([t, a]) => `<li><b>${U.esc(t)}:</b> ${U.esc(a)}</li>`).join('')}</ol></section>`;
  }

  /** Render a lesson worksheet into `app`. */
  function lesson(app, aud, l, crumbs) {
    const render = () => {
      const { html, key } = aud === 'kids' ? kids(l) : adults(l);
      app.innerHTML = `${crumbs}${toolbar(`#/${aud}/lesson/${l.id}`, 'Back to the lesson')}
        <article class="worksheet ${aud}">
          ${header(`${l.icon} ${l.title}`, aud === 'kids' ? `Kids · ${l.level || ''}` : `Adults · ${l.level || ''}`, l.character)}
          ${html}
          <footer class="ws-foot">English Online · ${aud === 'kids' ? 'Great job! ⭐' : 'American English practice'}</footer>
          ${keyHTML(key)}
        </article>`;
      wire(app, render);
    };
    render();
  }

  /** Alphabet tracing worksheet. */
  function alphabet(app, crumbs) {
    const A = EO.alphabet;
    const render = () => {
      const missing = A.map(a => a.L);
      const hide = new Set(U.sample(missing.slice(1), 8));
      app.innerHTML = `${crumbs}${toolbar('#/kids/alphabet', 'Back to the alphabet')}
        <article class="worksheet kids">
          ${header('🔤 The Alphabet', 'Kids · Trace the letters', 'rory')}
          <section class="ws-sec"><h2><span class="ws-num">1</span> Trace the big and small letters.</h2>
            <div class="ws-abc-grid">${A.map(a => `<div class="ws-abc-cell"><span class="ws-ghost big">${a.L}${a.L.toLowerCase()}</span><span class="ws-abc-pic">${U.picHTML(a)}</span></div>`).join('')}</div>
          </section>
          <section class="ws-sec"><h2><span class="ws-num">2</span> Write the missing letters.</h2>
            <div class="ws-missing">${missing.map(L => hide.has(L) ? '<i></i>' : `<b>${L}</b>`).join('')}</div>
          </section>
          <footer class="ws-foot">English Online · In American English, Z is “zee”! 🦖</footer>
          <section class="ws-key"><h2>✅ Answer Key</h2><ol><li><b>Missing letters:</b> ${[...hide].sort().join(', ')}</li></ol></section>
        </article>`;
      wire(app, render);
    };
    render();
  }

  return { lesson, alphabet };
})();
