/*
 * WRITING — a friendly checker for learners' writing, and the Writing Studio pages.
 *
 *   EO.writing.check(text, task, extra) → { words, sentences, paragraphs, checks[], issues[], stars }
 *     task: { minWords, maxWords, mustUse: [ 'word' | ['any', 'of', 'these'] ], mustUseCount,
 *             kids, formal, informal, email, subject, paragraphs }
 *     extra: { subject: 'the subject line' }   (for email tasks with a subject box)
 *   checks are requirements (✅/❌); issues are suggestions (spelling, grammar, style).
 *
 *   #/writing         Writing Studio: all tasks (data in js/data/writing.js)
 *   #/writing/<id>    write, check, see a model answer; drafts are saved in the browser
 *
 * The checker is a helper, not a teacher: it catches common problems, but a person should
 * still read the writing. All rules are simple lists below — easy to extend.
 */
window.EO = window.EO || {};

EO.writing = (function () {
  const U = EO.util;

  /* British spelling → American spelling */
  const US_SPELLING = {
    colour: 'color', colours: 'colors', favourite: 'favorite', favourites: 'favorites', honour: 'honor', neighbour: 'neighbor',
    neighbours: 'neighbors', neighbourhood: 'neighborhood', behaviour: 'behavior', labour: 'labor', humour: 'humor', flavour: 'flavor',
    centre: 'center', centres: 'centers', theatre: 'theater', metre: 'meter', metres: 'meters', litre: 'liter', litres: 'liters',
    organise: 'organize', organised: 'organized', organisation: 'organization', realise: 'realize', realised: 'realized',
    apologise: 'apologize', apologised: 'apologized', recognise: 'recognize', recognised: 'recognized', analyse: 'analyze',
    travelled: 'traveled', travelling: 'traveling', traveller: 'traveler', cancelled: 'canceled', cancelling: 'canceling',
    grey: 'gray', programme: 'program', defence: 'defense', licence: 'license', catalogue: 'catalog', dialogue: 'dialog (or dialogue)',
    mum: 'mom', jewellery: 'jewelry', pyjamas: 'pajamas', tyre: 'tire', aeroplane: 'airplane', fulfil: 'fulfill', enrol: 'enroll',
    judgement: 'judgment', maths: 'math', practise: 'practice', cosy: 'cozy', mould: 'mold', plough: 'plow', cheque: 'check',
    enquiry: 'inquiry', learnt: 'learned', spelt: 'spelled', dreamt: 'dreamed', burnt: 'burned'
  };
  // the British spelling "dialogue" is common in American English too, so don't flag it
  delete US_SPELLING.dialogue;

  /* Common mistakes: [regex, suggestion, short explanation] */
  const MISTAKES = [
    [/\balot\b/gi, 'a lot', '“a lot” is two words'],
    [/\b(could|should|would|must|might) of\b/gi, m => m.replace(/ of$/i, ' have'), 'write “have”, not “of”'],
    [/(^|[\s"“(])i(?=[\s.,!?’']|$)/g, m => m.replace('i', 'I'), '“I” is always a capital letter'],
    [/\b(?!(?:had|that|very)\b)(\w+)\s+\1\b/gi, m => m.split(/\s+/)[0], 'the same word twice'],
    [/\bdefinately\b/gi, 'definitely', 'spelling'], [/\brecieve(d|s)?\b/gi, m => m.replace(/ie/i, 'ei'), 'spelling: i before e, except after c'],
    [/\bseperate(ly|d)?\b/gi, m => m.replace(/sepe/i, 'sepa'), 'spelling'], [/\buntill\b/gi, 'until', 'spelling'],
    [/\bthier\b/gi, 'their', 'spelling'], [/\bwich\b/gi, 'which', 'spelling'], [/\bbecuase\b/gi, 'because', 'spelling'],
    [/\btommorow\b|\btomorow\b/gi, 'tomorrow', 'spelling'], [/\boccured\b/gi, 'occurred', 'spelling'], [/\bbeleive\b/gi, 'believe', 'spelling'],
    [/\bwierd\b/gi, 'weird', 'spelling'], [/\baccomodation\b/gi, 'accommodation', 'spelling'], [/\badress\b/gi, 'address', 'spelling'],
    [/\bgoverment\b/gi, 'government', 'spelling'], [/\benviroment\b/gi, 'environment', 'spelling'], [/\bbegining\b/gi, 'beginning', 'spelling'],
    [/\btruely\b/gi, 'truly', 'spelling'], [/\bfreind(s)?\b/gi, m => m.replace(/ei/i, 'ie'), 'spelling'], [/\bwensday\b/gi, 'Wednesday', 'spelling'],
    [/\b(he|she|it) don[’']t\b/gi, m => m.replace(/don/i, 'doesn'), 'he / she / it + doesn’t'],
    // not after a helper verb: “Does she have…”, “Did he have…”, “Let it have…”
    [/(?<!\b(?:do|does|did|will|would|can|could|should|may|might|must|let|make|made|\w+n[’']t)\s+)\b(he|she|it) have\b/gi, m => m.replace(/have$/i, 'has'), 'he / she / it + has'],
    [/\bI am agree\b/gi, 'I agree', '“agree” is a verb: I agree'],
    [/\bmore (better|worse|bigger|smaller|easier|faster|cheaper)\b/gi, m => m.split(' ')[1], 'don’t use “more” with -er'],
    [/\b(informations|advices|furnitures|homeworks|luggages|equipments|knowledges|feedbacks)\b/gi, m => m.replace(/s$/i, ''), 'this noun has no plural'],
    [/\bpeoples\b/gi, 'people', '“people” is already plural'],
    [/\bdiscuss about\b/gi, 'discuss', 'discuss + object (no “about”)'],
    [/\bexplain me\b/gi, 'explain to me', 'explain something to someone'],
    [/\bdepends? of\b/gi, m => m.replace(/of$/i, 'on'), 'depend on'],
    [/\bmarried with\b(?!\s+(?:\d+|one|two|three|four|five|a|an|no|kids|children)\b)/gi, 'married to', 'married to someone'],
    [/\birregardless\b/gi, 'regardless', 'use “regardless”'],
    [/\bsince (\d+|two|three|four|five|six|ten) (years|months|weeks|days|hours)\b/gi, m => 'for ' + m.slice(6), 'for + a length of time; since + a starting point']
  ];

  /* Informal words to avoid in formal writing */
  const INFORMAL = [
    [/\bgonna\b/gi, 'going to'], [/\bwanna\b/gi, 'want to / would like to'], [/\bgotta\b/gi, 'have to'], [/\bkinda\b/gi, 'somewhat'],
    [/\bsorta\b/gi, 'somewhat'], [/\byeah\b/gi, 'yes'], [/\bnope\b/gi, 'no'], [/^\s*hey\b/gim, 'Dear… / Hello…'], [/\blol\b/gi, '(leave it out)'],
    [/\bbtw\b/gi, 'by the way'], [/\bthx\b/gi, 'thank you'], [/\basap\b/gi, 'as soon as possible'], [/\bu\b/g, 'you'], [/\bur\b/gi, 'your'],
    [/\bcuz\b/gi, 'because'], [/\bstuff\b/gi, 'things / items'], [/!{2,}/g, '!'], [/\bawesome\b/gi, 'excellent'], [/\bguys\b/gi, 'everyone / team']
  ];
  const CONTRACTION = /\b(\w+n[’']t|I[’']m|(?:you|we|they|I)[’'](?:re|ve|ll|d)|(?:he|she|it|that|there|what|who)[’'](?:s|ll|d)|let[’']s)\b/gi;
  const EXPAND = { "can't": 'cannot', "won't": 'will not', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not',
    "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "i'm": 'I am', "i'll": 'I will', "i've": 'I have', "i'd": 'I would',
    "it's": 'it is', "that's": 'that is', "there's": 'there is', "let's": 'let us', "we're": 'we are', "they're": 'they are', "you're": 'you are',
    "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not' };

  const GREETING = /^\s*(subject:.*\n+\s*)?(dear|hi|hello|hey|good (morning|afternoon|evening)|to whom it may concern|greetings)\b/i;
  const CLOSING = /(sincerely|best regards|kind regards|warm regards|regards|best wishes|best|thank you|thanks|all the best|respectfully|cheers|take care|talk soon|see you)[,!.]?\s*\n+\s*[A-Z][\w.’'-]*/i;

  const norm = s => String(s).toLowerCase().replace(/[’]/g, "'");
  const countWords = t => (t.trim().match(/[A-Za-z0-9][\w’'-]*/g) || []).length;
  // split into sentences, but not after abbreviations like Mr. Dr. a.m. e.g.
  const ABBR = /\b(Mr|Ms|Mrs|Dr|Jr|Sr|St|Ave|vs|etc|a\.m|p\.m|e\.g|i\.e|U\.S)\./gi;
  const sentencesOf = t => t.replace(ABBR, m => m.slice(0, -1) + '\u2024').split(/(?<=[.!?]["”)]?)\s+|\n/)
    .map(s => s.replace(/\u2024/g, '.').trim()).filter(s => /[A-Za-z]/.test(s));
  const has = (text, phrase) => new RegExp('(^|[^a-z])' + norm(phrase).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])', 'i').test(norm(text));

  function check(text, task, extra) {
    task = task || {}; extra = extra || {};
    const t = String(text || '');
    const words = countWords(t);
    const sentences = sentencesOf(t);
    const paragraphs = t.split(/\n\s*\n/).filter(p => p.trim()).length;
    const checks = [], issues = [];
    const add = (ok, label, required = true) => checks.push({ ok: !!ok, label, required });

    // length
    if (task.minWords || task.maxWords) {
      const min = task.minWords || 1, max = task.maxWords;
      add(words >= min && (!max || words <= max),
        max ? `Length: ${min}–${max} words (you have ${words})` : `At least ${min} words (you have ${words})`);
    }
    // capitals and end punctuation
    const lines = sentences.filter(s => !/^subject:/i.test(s) && !/^(dear|hi|hello)\b.*,$/i.test(s) && !/^[A-Z][\w.’'-]*( [A-Z][\w.’'-]*)?$/.test(s) && !/,$/.test(s));
    const lowerStart = lines.filter(s => /^["“(]?[a-z]/.test(s));
    add(sentences.length && !lowerStart.length, kidsOr(task, 'Start each sentence with a capital letter', 'Every sentence starts with a capital letter'));
    lowerStart.slice(0, 3).forEach(s => {
      const w = (s.match(/[a-z][\w’'-]*/) || [''])[0];
      if (w) issues.push({ find: w, fix: w.charAt(0).toUpperCase() + w.slice(1), why: 'start each sentence with a capital letter', noMark: true });
    });
    // letters and emails end with a closing and a name (and maybe a phone number):
    // check the punctuation of the text before the closing instead
    let body = t.trim();
    const tl = body.split('\n').map(x => x.trim());
    const closeAt = tl.findIndex((x, i) => i > 0 && i >= tl.length - 4 && /^[A-Z][\w ’'.]*,$/.test(x) && !GREETING.test(x));
    if (closeAt > 0) body = tl.slice(0, closeAt).join('\n').trim();
    const endsOk = /[.!?]["”)]?$/.test(body);
    add(t.trim() && endsOk, kidsOr(task, 'End with a period ( . ), ! or ?', 'The last sentence ends with . ! or ?'));

    // required words
    (task.mustUse || []).forEach(group => {
      const opts = [].concat(group);
      const found = opts.filter(w => has(t, w));
      const need = task.mustUseCount && opts.length > 1 ? task.mustUseCount : 1;
      const label = opts.length > 4 ? `Use ${need > 1 ? need + ' of' : 'one of'}: ${opts.slice(0, 4).join(', ')}…` : opts.length > 1 ? `Use ${need > 1 ? need + ' of' : 'one of'}: ${opts.join(' / ')}` : `Use the word “${opts[0]}”`;
      add(found.length >= need, label + (found.length ? ` ✓ ${found.slice(0, 4).join(', ')}` : ''));
    });
    // email format
    if (task.subject) add((extra.subject || '').trim().length >= 4 || /^\s*subject:\s*\S.{3,}/im.test(t), 'A clear subject line');
    if (task.email) {
      add(GREETING.test(t), 'A greeting (Dear… / Hi…,)');
      add(CLOSING.test(t.slice(-160)), 'A closing and your name (Best regards, + name)');
    }
    if (task.paragraphs) add(paragraphs >= task.paragraphs, `At least ${task.paragraphs} paragraphs (you have ${paragraphs}) — leave a blank line between them`);

    // suggestions: American spelling, common mistakes, formal style
    (t.match(/[A-Za-z]+/g) || []).forEach(w => {
      const us = US_SPELLING[w.toLowerCase()];
      if (us && !issues.some(i => i.find === w)) issues.push({ find: w, fix: matchCase(w, us), why: 'American spelling' });
    });
    MISTAKES.forEach(([re, fix, why]) => {
      (t.match(re) || []).forEach(m => {
        const f = typeof fix === 'function' ? fix(m) : fix;
        if (m.trim() !== f.trim()) issues.push({ find: m.trim(), fix: f.trim(), why });
      });
    });
    if (task.formal) {
      INFORMAL.forEach(([re, fix]) => (t.match(re) || []).forEach(m => issues.push({ find: m.trim(), fix, why: 'too informal for this task' })));
      const cons = [...new Set(t.match(CONTRACTION) || [])];
      cons.slice(0, 5).forEach(c => issues.push({ find: c, fix: EXPAND[norm(c)] || 'full form', why: 'in formal writing, use full forms' }));
      if (/[\u{1F300}-\u{1FAFF}]/u.test(t)) issues.push({ find: '😀', fix: '(no emoji)', why: 'no emoji in formal writing' });
    }

    const req = checks.filter(c => c.required);
    const passed = req.filter(c => c.ok).length;
    const allOk = passed === req.length;
    let stars = allOk ? (issues.length <= 1 ? 3 : 2) : passed >= req.length / 2 ? 1 : 0;
    if (task.kids && words > 0) stars = Math.max(stars, 1);
    return { words, sentences: sentences.length, paragraphs, checks, issues, allOk, stars };
  }
  const kidsOr = (task, kids, adults) => (task.kids ? kids : adults);
  const matchCase = (w, us) => (w[0] === w[0].toUpperCase() ? us.charAt(0).toUpperCase() + us.slice(1) : us);

  /** The learner's text with issues highlighted (matches are found in the plain text, then wrapped once). */
  function highlight(text, issues) {
    const ranges = [];
    const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    issues.forEach(i => {
      if (!i.find || i.noMark || i.find === '😀') return;
      const pre = /^[\w’']/.test(i.find) ? "(?<![\\w’'])" : '', post = /[\w’']$/.test(i.find) ? "(?![\\w’'])" : '';
      const re = new RegExp(pre + escRe(i.find) + post, 'g');
      let m;
      while ((m = re.exec(text))) { ranges.push([m.index, m.index + m[0].length, i.fix]); if (!m[0].length) re.lastIndex++; }
    });
    ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    let html = '', at = 0;
    ranges.forEach(([s, e, fix]) => {
      if (s < at) return; // overlaps an earlier mark
      html += U.esc(text.slice(at, s)) + `<mark title="${U.esc(fix)}">${U.esc(text.slice(s, e))}</mark>`;
      at = e;
    });
    html += U.esc(text.slice(at));
    return html.replace(/\n/g, '<br>');
  }

  /** Checklist + suggestions HTML for a check() result. */
  function reportHTML(r, text) {
    const sug = dedupe(r.issues);
    return `
      <ul class="wr-checks">${r.checks.map(c => `<li class="${c.ok ? 'ok' : 'no'}">${c.ok ? '✅' : '❌'} ${U.esc(c.label)}</li>`).join('')}</ul>
      ${sug.length ? `<div class="wr-sugs"><b>💡 Suggestions (${sug.length})</b>
        <ul>${sug.map(i => `<li><s>${U.esc(i.find)}</s> → <b>${U.esc(i.fix)}</b> <small class="muted">${U.esc(i.why)}</small></li>`).join('')}</ul></div>` : '<p class="wr-clean">✨ No spelling or style problems found.</p>'}
      ${sug.length && text ? `<div class="wr-marked">${highlight(text, sug)}</div>` : ''}`;
  }
  function dedupe(issues) {
    const out = [], keys = new Set();
    issues.forEach(i => { const k = i.find.toLowerCase() + '>' + i.fix; if (!keys.has(k)) { keys.add(k); out.push(i); } });
    return out;
  }

  /* ---------------- Writing Studio pages ---------------- */
  const LEVEL_ORDER = ['Kids', 'Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Business English'];

  function listPage(app, crumbsHTML) {
    const tasks = EO.writingTasks || [];
    const groups = LEVEL_ORDER.map(lv => [lv, tasks.filter(t => t.level === lv)]).filter(g => g[1].length);
    app.innerHTML = `${crumbsHTML}
      <div class="intro-card">
        <h1>✍️ Writing Studio</h1>
        <p>Pick a task, write your answer, and press <b>Check my writing</b>. You’ll get a checklist, tips on American spelling and common mistakes, and a model answer to compare with. Your drafts are saved in this browser.</p>
        <p class="muted small">The checker catches common problems, but it can’t understand meaning like a teacher can. Share your best work with a teacher or friend too!</p>
      </div>
      ${groups.map(([lv, ts]) => `
        <h2 class="section-title">${lv === 'Kids' ? '🧒 Kids' : '🧑‍💼 ' + lv}</h2>
        <div class="lesson-grid">${ts.map(t => {
          const draft = (EO.progress.get('writingDrafts') || {})[t.id];
          return `<a class="lesson-card" href="#/writing/${t.id}">
            <span class="l-ico">${t.icon}</span>
            <span class="l-info"><strong>${U.esc(t.title)}</strong><small>${U.esc(t.type)} · ${t.minWords}${t.maxWords ? '–' + t.maxWords : '+'} words${draft && draft.text ? ' · 📝 draft saved' : ''}</small></span>
            ${U.starsHTML(EO.progress.stars('write-' + t.id))}</a>`;
        }).join('')}</div>`).join('')}`;
  }

  function taskPage(app, t, crumbsHTML, onStars) {
    const drafts = EO.progress.get('writingDrafts') || {};
    const draft = drafts[t.id] || {};
    const kids = t.level === 'Kids';
    app.innerHTML = `${crumbsHTML}
      <div class="wr-wrap">
        <header class="lesson-head"><span class="l-ico big">${t.icon}</span>
          <div><h1>${U.esc(t.title)}</h1><small class="muted">${U.esc(t.level)} · ${U.esc(t.type)}</small></div></header>
        ${kids && t.character ? EO.charSays(t.character, U.esc(t.prompt), 90) : `<p class="lead wr-prompt">${U.esc(t.prompt)}</p>`}
        ${t.pic ? `<div class="wr-pic" aria-hidden="true">${t.pic}</div>` : ''}
        ${t.tips && t.tips.length ? `<details class="wr-tips" ${kids ? 'open' : ''}><summary>💡 Tips${t.frame ? ' and sentence starters' : ''}</summary>
          <ul>${t.tips.map(x => `<li>${U.esc(x)}</li>`).join('')}</ul>
          ${t.frame ? `<p class="muted">Sentence starters (tap to add):</p><div class="wr-frame">${t.frame.map(f => `<button class="chip wr-add" data-add="${U.esc(f)}">${U.esc(f)}</button>`).join('')}</div>` : ''}
        </details>` : ''}
        ${t.wordBank ? `<div class="wr-bank"><b>Word bank:</b> ${t.wordBank.map(w => `<button class="chip wr-add" data-add="${U.esc(w)}">${U.esc(w)}</button>`).join('')}</div>` : ''}
        ${t.subject ? `<label class="wr-subject">Subject: <input class="wr-subj" value="${U.esc(draft.subject || '')}" placeholder="e.g. Question about my order"></label>` : ''}
        <textarea class="wr-text ${kids ? 'kids' : ''}" rows="${kids ? 6 : 12}" spellcheck="true" lang="en-US" placeholder="${kids ? 'Write here…' : 'Start writing here…'}">${U.esc(draft.text || '')}</textarea>
        <div class="wr-printout"></div>
        <div class="wr-bar">
          <span class="wr-count">0 words</span>
          <span class="wr-saved muted small"></span>
          <span class="grow"></span>
          <button class="btn wr-read" title="Listen to your writing">🔊 Read it</button>
          <button class="btn primary big wr-check">✔ Check my writing</button>
        </div>
        <div class="wr-result" aria-live="polite"></div>
        <details class="wr-model"><summary>👀 Show a model answer</summary><div class="wr-model-text">${U.esc(t.model).replace(/\n/g, '<br>')}</div>
          <button class="btn wr-model-read">🔊 Listen</button></details>
        <div class="row between gap-top no-print">
          <a class="btn" href="#/writing">← All writing tasks</a>
          <button class="btn wr-print">🖨️ Print my writing</button>
        </div>
      </div>`;
    const ta = app.querySelector('.wr-text'), subj = app.querySelector('.wr-subj');
    const count = app.querySelector('.wr-count'), saved = app.querySelector('.wr-saved');
    let saveTimer = null;
    function update() {
      const n = countWords(ta.value);
      const over = t.maxWords && n > t.maxWords, under = n < t.minWords;
      count.textContent = `${n} word${n === 1 ? '' : 's'} · goal ${t.minWords}${t.maxWords ? '–' + t.maxWords : '+'}`;
      count.className = 'wr-count ' + (over ? 'bad' : under ? '' : 'good');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        const d = EO.progress.get('writingDrafts') || {};
        d[t.id] = { text: ta.value, subject: subj ? subj.value : '', at: Date.now() };
        EO.progress.set('writingDrafts', d);
        saved.textContent = '✓ draft saved';
      }, 500);
    }
    ta.addEventListener('input', update);
    if (subj) subj.addEventListener('input', update);
    update(); saved.textContent = draft.text ? '✓ draft saved' : '';
    app.querySelectorAll('.wr-add').forEach(b => b.addEventListener('click', () => {
      const add = b.dataset.add, v = ta.value;
      const sep = !v || /\s$/.test(v) ? '' : ' ';
      ta.value = v + sep + add + (/[.!?]$/.test(add) ? ' ' : ' ');
      ta.focus(); update();
    }));
    app.querySelector('.wr-read').addEventListener('click', () => EO.speech.say(ta.value || 'Start writing first!'));
    app.querySelector('.wr-model-read').addEventListener('click', () => EO.speech.say(t.model.replace(/\n+/g, ' ')));
    app.querySelector('.wr-print').addEventListener('click', () => {
      const name = EO.progress.get('learnerName');
      app.querySelector('.wr-printout').innerHTML = `${name ? `<p><b>Name:</b> ${U.esc(name)} · ${new Date().toLocaleDateString('en-US')}</p>` : ''}
        ${subj && subj.value ? `<p><b>Subject:</b> ${U.esc(subj.value)}</p>` : ''}<div>${U.esc(ta.value).replace(/\n/g, '<br>') || '&nbsp;'}</div>`;
      window.print();
    });
    app.querySelector('.wr-check').addEventListener('click', () => {
      const r = check(ta.value, t, { subject: subj ? subj.value : '' });
      const res = app.querySelector('.wr-result');
      if (!r.words) { res.innerHTML = '<p class="wr-clean">✏️ Write something first!</p>'; return; }
      EO.progress.setStars('write-' + t.id, r.stars);
      if (onStars) onStars();
      if (r.stars >= 2) { EO.sfx.win(); if (r.stars === 3) U.confetti(); } else EO.sfx.good();
      const msg = r.stars === 3 ? (kids ? 'Wonderful writing!' : 'Excellent work!') : r.stars === 2 ? 'Great job! Look at the suggestions to make it even better.' : 'Good start! Check the list below and try again.';
      if (kids) EO.speech.say(msg);
      res.innerHTML = `<div class="wr-score"><div class="big-stars">${U.starsHTML(r.stars)}</div><h3>${msg}</h3>
        <p class="muted">${r.words} words · ${r.sentences} sentence${r.sentences === 1 ? '' : 's'}${r.paragraphs > 1 ? ` · ${r.paragraphs} paragraphs` : ''}</p></div>
        ${reportHTML(r, ta.value)}`;
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (EO.certs) EO.certs.announce(res);
    });
  }

  return { check, highlight, reportHTML, countWords, listPage, taskPage, US_SPELLING };
})();
