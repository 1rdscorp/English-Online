/*
 * English Online — pages and router.
 * Routes (hash based, so the site works from any static host or a local file):
 *   #/                      home
 *   #/kids                  kids lessons
 *   #/kids/alphabet         interactive alphabet
 *   #/kids/lesson/<id>      a kids lesson
 *   #/adults                adult lessons
 *   #/adults/lesson/<id>    an adult lesson
 *   #/<kids|adults>/lesson/<id>/practice   the lesson's exercise
 *   #/quizzes               all quizzes
 *   #/quiz/<id>             one quiz
 *   #/games                 games
 *   #/games/<id>            one game
 *   #/videos                video plan / video library
 *   #/print/<kids|adults>/<id>   printable worksheet (also #/print/kids/alphabet)
 *   #/certificates          certificates and progress
 *   #/certificate/<id>      one printable certificate
 *   #/verbs                 Verb Lab: verb list and conjugation tables (#/verbs/<verb> opens one)
 *   #/tests                 level review tests (#/test/<key> takes one)
 *   #/writing               Writing Studio (#/writing/<id> opens one task)
 *   #/me                    learners on this device, backups, install the app
 *   #/teacher               teacher & parent corner: class progress, homework links
 *   #/exams                 practice exams (#/exam/<id> takes one)
 *   #/hw/<code>             a homework page made on the teacher page
 */
(function () {
  const U = EO.util;
  const app = document.getElementById('app');
  let cleanup = null;

  /* ---------------- helpers ---------------- */
  function setTheme(theme) {
    document.body.dataset.theme = theme;
    document.querySelectorAll('.nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === theme);
    });
  }

  function crumbs(list) {
    return `<nav class="crumbs" aria-label="Breadcrumb">${list.map((c, i) =>
      i < list.length - 1 ? `<a href="${c[1]}">${U.esc(c[0])}</a> <span>›</span> ` : `<span class="here">${U.esc(c[0])}</span>`).join('')}</nav>`;
  }

  function lessonsFor(aud) { return aud === 'kids' ? EO.kidsLessons : EO.adultLessons; }

  function updateStarCount() {
    const el = document.getElementById('star-count');
    if (el) el.textContent = EO.progress.totalStars();
    const me = document.getElementById('me-pill');
    if (me) {
      const p = EO.progress.profile();
      if (me.dataset.av !== p.avatar) { me.innerHTML = EO.charSVG(p.avatar, 30); me.dataset.av = p.avatar; }
      me.title = `${p.name} — switch learner, backup, install the app`;
    }
  }

  /* ---------------- HOME ---------------- */
  function home() {
    setTheme('home');
    const chars = Object.entries(EO.characters).map(([id, c]) => `
      <button class="char-card" data-char="${id}" style="--c:${c.color}">
        ${EO.charSVG(id, 110, 'bob')}
        <strong>${U.esc(c.fullName)}</strong>
        <small>${U.esc(c.bio)}</small>
      </button>`).join('');
    app.innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <h1>Learn <span class="hl">American English</span> the fun way!</h1>
          <p>Lessons with pictures, sounds, games and quizzes for <b>kids</b> and <b>adults</b>.</p>
          <div class="row">
            <a class="btn primary big" href="#/kids/alphabet">🔤 Start with the ABCs</a>
            <a class="btn big" href="#/adults">🎓 Adult lessons</a>
          </div>
        </div>
        <div class="hero-chars">
          ${EO.charSVG('rory', 120, 'bob')}${EO.charSVG('jelly', 96, 'bob d1')}${EO.charSVG('max', 96, 'bob d2')}${EO.charSVG('zara', 104, 'bob d3')}
        </div>
      </section>

      <section class="sections-grid">
        <a class="big-tile kids" href="#/kids"><span class="ico">🧒</span><h2>Kids</h2><p>Alphabet, colors, animals, numbers & more</p></a>
        <a class="big-tile adults" href="#/adults"><span class="ico">🧑‍💼</span><h2>Adults</h2><p>Grammar, everyday conversations, U.S. culture</p></a>
        <a class="big-tile quizzes" href="#/quizzes"><span class="ico">📝</span><h2>Quizzes</h2><p>Test what you know and earn stars</p></a>
        <a class="big-tile games" href="#/games"><span class="ico">🎮</span><h2>Games</h2><p>Play and learn with Rory the Dino</p></a>
      </section>

      <section class="mini-tiles">
        <a class="mini-tile" href="#/writing"><span>✍️</span><b>Writing Studio</b><small>Write and get instant tips</small></a>
        <a class="mini-tile" href="#/verbs"><span>🧪</span><b>Verb Lab</b><small>Every verb, every tense</small></a>
        <a class="mini-tile" href="#/tests"><span>📋</span><b>Level Tests</b><small>Ready for the next level?</small></a>
        <a class="mini-tile" href="#/me"><span>📲</span><b>Me & the App</b><small>Learners, backup, offline</small></a>
        <a class="mini-tile" href="#/teacher"><span>👩‍🏫</span><b>Teachers & Parents</b><small>Class progress, homework</small></a>
      </section>

      ${EO.teacher.homeTiles()}

      <section>
        <h2 class="section-title">Meet your friends!</h2>
        <p class="muted center">Tap a friend to hear them say hello.</p>
        <div class="char-grid">${chars}</div>
      </section>`;
    app.querySelectorAll('.char-card').forEach(b => b.addEventListener('click', () => {
      const c = EO.characters[b.dataset.char];
      EO.speech.sayList([c.hi], i => b.classList.toggle('talking', i === 0));
      b.classList.add('jump-once'); setTimeout(() => b.classList.remove('jump-once'), 600);
    }));
  }

  /* ---------------- LESSON LISTS ---------------- */
  function lessonCard(aud, l) {
    const stars = EO.progress.stars(`${aud}-${l.id}`);
    return `<a class="lesson-card" href="#/${aud}/lesson/${l.id}">
      <span class="l-ico">${l.icon}</span>
      <span class="l-info"><strong>${U.esc(l.title)}</strong><small>${U.esc(l.level || '')}${l.video ? ' · 🎬 video' : ''}</small></span>
      ${U.starsHTML(stars)}
    </a>`;
  }

  function kidsList() {
    setTheme('kids');
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Kids', '']])}
      <h1 class="sr-only">Kids Lessons</h1>
      ${EO.charSays('rory', '<b>Hi, kids!</b> Start with the alphabet, then pick any lesson. Finish the activity at the end to earn ⭐ stars!', 110)}
      <a class="feature-card" href="#/kids/alphabet">
        <span class="abc">A<span>b</span>C</span>
        <span><strong>The Alphabet</strong><br><small>Tap the letters, hear the sounds, trace them, and play ABC games!</small></span>
        ${U.starsHTML(EO.progress.stars('kids-alphabet'))}
      </a>
      ${groupByLevel(EO.kidsLessons, { Starter: '🌟 First Words', Phonics: '🔤 Phonics', Reading: '📖 Reading', Explorer: '🚀 Explorer' })
        .map(([lvl, ls]) => `<h2 class="section-title">${U.esc(lvl)} ${EO.levelTests.levelLink('kids', ls[0].level)}</h2>
        <div class="lesson-grid">${ls.map(l => lessonCard('kids', l)).join('')}</div>`).join('')}
      <div class="row center gap-top">
        <a class="btn big" href="#/writing">✍️ Writing practice</a>
        <a class="btn big" href="#/quizzes">📝 Kids quizzes</a>
        <a class="btn big" href="#/games">🎮 Games</a>
        <a class="btn big" href="#/certificates">🏆 My certificates</a>
      </div>`;
  }

  /** [[levelName, lessons], ...] in first-seen order; `names` can rename levels. */
  function groupByLevel(list, names) {
    const out = [];
    list.forEach(l => {
      const name = (names && names[l.level]) || l.level || 'Lessons';
      let g = out.find(x => x[0] === name);
      if (!g) out.push(g = [name, []]);
      g[1].push(l);
    });
    return out;
  }

  function adultsList() {
    setTheme('adults');
    const levels = Object.fromEntries(groupByLevel(EO.adultLessons));
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Adults', '']])}
      <div class="intro-card">
        <h1>American English for Adults</h1>
        <p>Practical lessons for real life in the U.S.: conversations, grammar, culture, and vocabulary. Each lesson has audio, examples, and a practice activity at the end.</p>
        <p class="muted">🔊 Tip: tap any phrase to hear it with an American accent. Use the 🐢 button at the top to slow the audio down.</p>
      </div>
      ${Object.entries(levels).map(([lvl, ls]) => `
        <h2 class="section-title">${U.esc(lvl)} ${EO.levelTests.levelLink('adults', lvl)}</h2>
        <div class="lesson-grid">${ls.map(l => lessonCard('adults', l)).join('')}</div>`).join('')}
      <a class="feature-card verb-feature exam-feature" href="#/exams">
        <span class="abc">🎯</span>
        <span><strong>Exam practice</strong><br><small>${EO.exams.length} timed practice exams with grammar, reading, listening, writing and speaking — and a score for each part.</small></span>
      </a>
      <a class="feature-card verb-feature writing-feature" href="#/writing">
        <span class="abc">✍️</span>
        <span><strong>Writing Studio</strong><br><small>${(EO.writingTasks || []).filter(t => t.level !== 'Kids').length} writing tasks, from a text to a friend to a job application and an essay. Instant checks for American spelling, common mistakes and formal style.</small></span>
      </a>
      <a class="feature-card verb-feature" href="#/verbs">
        <span class="abc">🧪</span>
        <span><strong>Verb Lab</strong><br><small>Look up ${EO.verbs.list.length} verbs: past forms, -ing forms, and tables for every tense. Then practice irregular verbs in the Verb Lab game.</small></span>
      </a>
      <div class="row center gap-top"><a class="btn big" href="#/quizzes">📝 Adult quizzes & level tests</a><a class="btn big" href="#/games/verb-lab">🧪 Verb Lab game</a><a class="btn big" href="#/certificates">🎓 My certificates</a></div>`;
  }

  /* ---------------- ONE LESSON ---------------- */
  function renderSection(s, aud) {
    switch (s.type) {
      case 'vocab':
        return `<section class="l-section"><h2>${U.esc(s.title || 'Words')}</h2>
          ${s.video ? EO.videoHTML(s.video, s.title) : ''}
          <div class="vocab-grid ${aud}">${s.items.map(it => `
            <button class="vocab-card" data-say="${U.esc(it.word)}" data-sentence="${U.esc(it.sentence || '')}">
              ${U.picHTML(it)}
              <strong>${U.esc(it.word)}</strong>
              ${it.sentence ? `<small>${U.esc(it.sentence)}</small>` : ''}
              <span class="spk">🔊</span>
            </button>`).join('')}</div></section>`;
      case 'tip':
        return `<section class="l-section tip"><h2>💡 ${U.esc(s.title || 'Tip')}</h2><div class="tip-body">${s.html}</div></section>`;
      case 'song':
        return `<section class="l-section song"><h2>🎵 ${U.esc(s.title || 'Song')}</h2>
          <div class="song-lines">${s.lines.map(l => `<p>${U.esc(l)}</p>`).join('')}</div>
          <button class="btn primary sing">🔊 ${U.esc(s.button || 'Read it to me')}</button></section>`;
      case 'gallery': // big pictures with a sentence: tap one, or play them all
        return `<section class="l-section story gallery"><h2>🖼️ ${U.esc(s.title || 'Pictures')}</h2>
          <div class="story-pages">${s.items.map(it => `
            <button class="story-page" data-say="${U.esc(it.text)}">
              <img src="${U.esc(it.img)}" alt="" width="480" height="270" loading="lazy">
              <p>${U.esc(it.text)}</p>
            </button>`).join('')}</div>
          <button class="btn primary read-story">▶ ${U.esc(s.button || 'Play them all')}</button></section>`;
      case 'dialogue':
        return `<section class="l-section"><h2>💬 ${U.esc(s.title || 'Dialogue')}</h2>
          <div class="dialogue">${s.lines.map((ln, i) => {
            const ch = EO.characters[ln.who];
            const side = i % 2 ? 'right' : 'left';
            return `<div class="d-line ${side}">
              ${ch ? EO.charSVG(ln.who, 54) : `<span class="d-who">${U.esc(ln.who)}</span>`}
              <button class="d-bubble" data-say="${U.esc(ln.text)}">${ch ? `<b>${U.esc(ch.name)}:</b> ` : ''}${U.esc(ln.text)} <span class="spk">🔊</span></button>
            </div>`;
          }).join('')}</div>
          <button class="btn play-dialogue">▶ Play the whole conversation</button></section>`;
      case 'model':
        return `<section class="l-section model"><h2>📄 ${U.esc(s.title || 'Model')}</h2>
          <div class="model-doc">${s.parts.map(pt => `
            <div class="model-part"><span class="model-label">${U.esc(pt.label)}</span>
              <button class="model-text" data-say="${U.esc(pt.text.replace(/\n/g, ' '))}">${U.esc(pt.text).replace(/\n/g, '<br>')}</button></div>`).join('')}
          </div></section>`;
      case 'story':
        return `<section class="l-section story"><h2>📖 ${U.esc(s.title || 'Story')}</h2>
          <div class="story-pages">${s.pages.map((pg, i) => `
            <button class="story-page" data-say="${U.esc(pg.text)}">
              <span class="story-num">${i + 1}</span>
              <span class="story-pic" aria-hidden="true">${pg.pic || ''}</span>
              <p>${U.esc(pg.text)}</p>
            </button>`).join('')}</div>
          <button class="btn primary read-story">▶ Read the story to me</button></section>`;
      default:
        return '';
    }
  }

  function lessonPage(aud, id) {
    const lessons = lessonsFor(aud);
    const i = lessons.findIndex(l => l.id === id);
    const l = lessons[i];
    if (!l) return notFound();
    setTheme(aud);
    const next = lessons[i + 1];
    app.innerHTML = `
      ${crumbs([['Home', '#/'], [aud === 'kids' ? 'Kids' : 'Adults', `#/${aud}`], [l.title, '']])}
      <header class="lesson-head">
        <span class="l-ico big">${l.icon}</span>
        <div><h1>${U.esc(l.title)}</h1><small class="muted">${U.esc(l.level || '')}</small></div>
      </header>
      ${l.character ? EO.charSays(l.character, U.esc(l.intro), 100) : `<p class="lead">${U.esc(l.intro)}</p>`}
      ${EO.videoHTML(l.video, l.title, l.character)}
      ${l.sections.map(s => renderSection(s, aud)).join('')}
      <section class="practice-cta">
        ${l.character ? EO.charSVG(l.character, 80, 'bob') : '<span class="l-ico big">✍️</span>'}
        <div><h2>Practice time!</h2><p>Finish the activity to earn up to 3 stars.</p></div>
        <a class="btn primary big" href="#/${aud}/lesson/${l.id}/practice">Start ➜</a>
      </section>
      <section class="practice-cta speak-cta">
        <span class="l-ico big">🎤</span>
        <div><h2>Speaking practice</h2><p>Say the ${aud === 'kids' ? 'words' : 'phrases'} out loud${EO.listen.supported ? ' — the microphone checks your pronunciation!' : ' — listen and repeat.'}</p></div>
        <a class="btn big" href="#/${aud}/lesson/${l.id}/speak">Speak ➜</a>
      </section>
      <section class="practice-cta print-cta">
        <span class="l-ico big">🖨️</span>
        <div><h2>Printable worksheet</h2><p>${aud === 'kids' ? 'Trace, match, and draw on paper — great for home or class.' : 'Practice on paper, with an answer key for teachers.'}</p></div>
        <a class="btn big" href="#/print/${aud}/${l.id}">Worksheet ➜</a>
      </section>
      ${aud === 'adults' && l.level === 'Intermediate' ? `<section class="practice-cta verb-cta">
        <span class="l-ico big">🧪</span>
        <div><h2>Verb Lab</h2><p>Check any verb’s past forms and see it in every tense — positive, negative and questions.</p></div>
        <a class="btn big" href="#/verbs">Verb Lab ➜</a>
      </section>` : ''}
      <div class="row between gap-top">
        <a class="btn" href="#/${aud}">← All lessons</a>
        ${next ? `<a class="btn" href="#/${aud}/lesson/${next.id}">Next: ${U.esc(next.title)} →</a>` : ''}
      </div>`;

    app.querySelectorAll('.vocab-card').forEach(b => b.addEventListener('click', () => {
      const word = b.dataset.say, sent = b.dataset.sentence;
      b.classList.add('tapped'); setTimeout(() => b.classList.remove('tapped'), 400);
      // Kids hear word + example; adults hear the phrase.
      EO.speech.say(aud === 'kids' && sent ? `${word}. ${sent.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')}` : word);
    }));
    // one line at a time: the bubble lights up and the character's mouth moves while it plays
    const readOne = b => b.addEventListener('click', () => EO.speech.sayList([b.dataset.say], i => b.classList.toggle('speaking', i === 0)));
    app.querySelectorAll('.d-bubble, .story-page').forEach(readOne);
    app.querySelectorAll('.model-text').forEach(b => b.addEventListener('click', () => EO.speech.say(b.dataset.say)));
    app.querySelectorAll('.play-dialogue').forEach(btn => btn.addEventListener('click', () => {
      const bubbles = [...btn.parentElement.querySelectorAll('.d-bubble')];
      EO.speech.sayList(bubbles.map(b => b.dataset.say), i => {
        bubbles.forEach((b, j) => b.classList.toggle('speaking', j === i));
      }, 350);
    }));
    app.querySelectorAll('.read-story').forEach(btn => btn.addEventListener('click', () => {
      const pages = [...btn.parentElement.querySelectorAll('.story-page')];
      EO.speech.sayList(pages.map(b => b.dataset.say), i => pages.forEach((b, j) => b.classList.toggle('speaking', j === i)), 500);
    }));
    app.querySelectorAll('.sing').forEach(btn => btn.addEventListener('click', () => {
      const ps = [...btn.parentElement.querySelectorAll('.song-lines p')];
      EO.speech.sayList(ps.map(p => p.textContent), i => ps.forEach((p, j) => p.classList.toggle('speaking', j === i)));
    }));
  }

  /** The lesson's own exercises; `practice: { order: 4 }` picks 4 of that type at random each time. */
  function practiceSet(l) {
    const all = l.exercises || [], pick = l.practice || {};
    const chosen = new Set(Object.keys(pick).flatMap(t => U.sample(all.filter(x => x.type === t), pick[t])));
    return all.filter(x => !(x.type in pick) || chosen.has(x));
  }

  function lessonPractice(aud, id) {
    const l = lessonsFor(aud).find(x => x.id === id);
    if (!l) return notFound();
    setTheme(aud);
    const vocab = l.sections.filter(s => s.type === 'vocab' && !s.extra).flatMap(s => s.items);
    const nAuto = l.autoExercises != null ? l.autoExercises : (aud === 'kids' ? 4 : 2);
    const qs = EO.exercises.autoFromVocab(vocab, nAuto, aud === 'adults' || l.autoMode === 'text').concat(practiceSet(l));
    app.innerHTML = `${crumbs([['Home', '#/'], [aud === 'kids' ? 'Kids' : 'Adults', `#/${aud}`], [l.title, `#/${aud}/lesson/${l.id}`], ['Practice', '']])}
      <h1 class="center">${l.icon} ${U.esc(l.title)} — Practice</h1><div class="ex-host"></div>`;
    EO.exercises.run(app.querySelector('.ex-host'), qs, {
      character: l.character, kids: aud === 'kids',
      backHref: `#/${aud}`, backLabel: 'More lessons',
      onRestart: () => lessonPractice(aud, id),
      onFinish: (c, t, stars) => { EO.progress.setStars(`${aud}-${l.id}`, stars); updateStarCount(); EO.certs.announce(app.querySelector('.ex-host .results')); }
    });
  }

  /* ---------------- SPEAKING PRACTICE ---------------- */
  function lessonSpeak(aud, id) {
    const l = lessonsFor(aud).find(x => x.id === id);
    if (!l) return notFound();
    setTheme(aud);
    const vocab = l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items)
      .filter(it => it.word && it.word.length <= 40);
    const qs = U.sample(vocab, Math.min(6, vocab.length)).map(it => Object.assign({ type: 'say' }, it));
    app.innerHTML = `${crumbs([['Home', '#/'], [aud === 'kids' ? 'Kids' : 'Adults', `#/${aud}`], [l.title, `#/${aud}/lesson/${l.id}`], ['Speaking', '']])}
      <h1 class="center">🎤 ${U.esc(l.title)} — Say It!</h1>
      ${EO.listen.supported ? '' : '<p class="center muted">Tip: open this page in Chrome, Edge or Safari and allow the microphone to get automatic checking.</p>'}
      <div class="ex-host"></div>`;
    EO.exercises.run(app.querySelector('.ex-host'), qs, {
      character: l.character, kids: aud === 'kids',
      backHref: `#/${aud}/lesson/${l.id}`, backLabel: 'Back to the lesson',
      onRestart: () => lessonSpeak(aud, id)
    });
  }

  /* ---------------- ALPHABET ---------------- */
  function alphabet() {
    setTheme('kids');
    let lower = false, current = 0, stopSong = null;
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Kids', '#/kids'], ['The Alphabet', '']])}
      <header class="lesson-head"><span class="abc">A<span>b</span>C</span><div><h1>The Alphabet</h1><small class="muted">26 letters · American English</small></div></header>
      ${EO.charSays('rory', 'There are <b>26 letters</b> in the English alphabet. Tap a letter to hear it! In American English, <b>Z</b> is called “<b>zee</b>”.', 100)}
      ${EO.videoHTML(EO.alphabetVideo || null, 'The Alphabet', 'rory')}
      <div class="abc-toolbar">
        <button class="btn case-toggle">aA Show small letters</button>
        <button class="btn primary sing-abc">🎵 Say all the letters</button>
      </div>
      <div class="abc-layout">
        <div class="abc-grid">${EO.alphabet.map((a, i) => `
          <button class="abc-tile" data-i="${i}" style="--c:${EO.alphabetColors[i % EO.alphabetColors.length]}" aria-label="Letter ${a.L}">
            <span class="up">${a.L}</span><span class="low">${a.L.toLowerCase()}</span>
          </button>`).join('')}</div>
        <div class="abc-panel" aria-live="polite"></div>
      </div>
      <section class="l-section">
        <h2>✏️ Trace the letter</h2>
        <p class="muted">Use your finger or mouse to trace the letter shown in the box above.</p>
        <div class="trace-wrap"><canvas class="trace" width="320" height="320" aria-label="Tracing area"></canvas></div>
        <div class="row center"><button class="btn trace-clear">🧽 Clear</button><button class="btn trace-case">Trace small letter</button></div>
      </section>
      <section class="practice-cta">
        ${EO.charSVG('rory', 80, 'bob')}
        <div><h2>ABC Games!</h2><p>Listen and find letters, and match big and small letters.</p></div>
        <a class="btn primary big" href="#/kids/alphabet/practice">Play ➜</a>
      </section>
      <div class="row center gap-top"><a class="btn big" href="#/games/dino-catch">🦖 Play Rory’s Egg Catch</a><a class="btn big" href="#/print/kids/alphabet">🖨️ ABC worksheet</a></div>`;

    const panel = app.querySelector('.abc-panel');
    const tiles = [...app.querySelectorAll('.abc-tile')];
    const traceCanvas = app.querySelector('.trace');
    let traceLower = false;

    function showLetter(i, speak) {
      current = i;
      const a = EO.alphabet[i];
      tiles.forEach((t, j) => t.classList.toggle('active', j === i));
      panel.style.setProperty('--c', EO.alphabetColors[i % EO.alphabetColors.length]);
      panel.innerHTML = `
        <div class="abc-big"><span>${a.L}</span><span class="small">${a.L.toLowerCase()}</span></div>
        <div class="abc-word">${U.picHTML(a, 'abc-pic')}<p><b class="first">${U.esc(a.word[0].toUpperCase())}</b>${U.esc(a.word.slice(1))}</p></div>
        <p class="abc-say">“${a.L} is for ${U.esc(a.word)}”</p>
        <div class="row center">
          <button class="btn prev" ${i === 0 ? 'disabled' : ''}>◀</button>
          <button class="btn primary again">🔊 Hear it</button>
          <button class="btn next" ${i === 25 ? 'disabled' : ''}>▶</button>
        </div>`;
      panel.querySelector('.again').addEventListener('click', () => say(i));
      panel.querySelector('.prev').addEventListener('click', () => showLetter(Math.max(0, i - 1), true));
      panel.querySelector('.next').addEventListener('click', () => showLetter(Math.min(25, i + 1), true));
      drawTraceGuide();
      if (speak) say(i);
    }
    function say(i) {
      const a = EO.alphabet[i];
      EO.speech.say(`${a.say}. ${a.say} is for ${a.word}.`, { clip: EO.alphabetLineClip(a.L) });
    }

    tiles.forEach(t => t.addEventListener('click', () => {
      EO.sfx.pop(); showLetter(+t.dataset.i, true);
    }));
    app.querySelector('.case-toggle').addEventListener('click', e => {
      lower = !lower;
      app.querySelector('.abc-grid').classList.toggle('lower', lower);
      e.target.textContent = lower ? 'Aa Show big letters' : 'aA Show small letters';
    });
    app.querySelector('.sing-abc').addEventListener('click', e => {
      if (stopSong) { stopSong(); return; }   // the list's onEach(-1) below resets the button
      e.target.textContent = '⏹ Stop';
      stopSong = EO.speech.sayList(EO.alphabet.map(a => ({ text: a.say, clip: EO.alphabetClip(a.L) })), i => {
        if (i < 0) { stopSong = null; e.target.textContent = '🎵 Say all the letters'; tiles.forEach((t, j) => t.classList.toggle('active', j === current)); return; }
        tiles.forEach((t, j) => t.classList.toggle('active', j === i));
      }, 60);
    });

    /* tracing */
    const tctx = traceCanvas.getContext('2d');
    let drawing = false;
    function drawTraceGuide() {
      const a = EO.alphabet[current];
      tctx.clearRect(0, 0, 320, 320);
      tctx.fillStyle = '#FFFDF5'; tctx.fillRect(0, 0, 320, 320);
      tctx.strokeStyle = '#E3E8F0'; tctx.lineWidth = 2; tctx.setLineDash([8, 8]);
      [80, 160, 240].forEach(y => { tctx.beginPath(); tctx.moveTo(10, y); tctx.lineTo(310, y); tctx.stroke(); });
      tctx.setLineDash([]);
      tctx.font = 'bold 240px "Fredoka", "Baloo 2", "Comic Sans MS", sans-serif';
      tctx.textAlign = 'center'; tctx.textBaseline = 'alphabetic';
      tctx.fillStyle = 'rgba(116, 185, 255, .28)';
      tctx.fillText(traceLower ? a.L.toLowerCase() : a.L, 160, 245);
    }
    function pos(e) {
      const r = traceCanvas.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.height * 320];
    }
    traceCanvas.addEventListener('pointerdown', e => {
      drawing = true; traceCanvas.setPointerCapture(e.pointerId);
      const [x, y] = pos(e);
      tctx.strokeStyle = EO.alphabetColors[current % EO.alphabetColors.length];
      tctx.lineWidth = 16; tctx.lineCap = 'round'; tctx.lineJoin = 'round';
      tctx.beginPath(); tctx.moveTo(x, y); tctx.lineTo(x + .1, y + .1); tctx.stroke();
    });
    traceCanvas.addEventListener('pointermove', e => {
      if (!drawing) return;
      const [x, y] = pos(e); tctx.lineTo(x, y); tctx.stroke();
    });
    ['pointerup', 'pointercancel'].forEach(ev => traceCanvas.addEventListener(ev, () => { drawing = false; }));
    app.querySelector('.trace-clear').addEventListener('click', drawTraceGuide);
    app.querySelector('.trace-case').addEventListener('click', e => {
      traceLower = !traceLower;
      e.target.textContent = traceLower ? 'Trace big letter' : 'Trace small letter';
      drawTraceGuide();
    });

    showLetter(0, false);
    cleanup = () => { if (stopSong) stopSong(); };
  }

  function alphabetPractice() {
    setTheme('kids');
    const A = EO.alphabet;
    const qs = [];
    // Listen & find the letter
    U.sample(A, 3).forEach(a => qs.push({ type: 'listenletter', letter: a.L }));
    // What comes next?
    U.sample(A.slice(0, 23), 2).forEach(a => {
      const i = A.indexOf(a);
      const ans = A[i + 2].L;
      qs.push({ type: 'choice', q: `${A[i].L}, ${A[i + 1].L}, ___`, options: U.shuffle([ans, ...U.sample(A.filter(x => x.L !== ans), 2).map(x => x.L)]), answer: ans });
    });
    // Starts with…
    U.sample(A.filter(a => a.pic), 2).forEach(a => {
      qs.push({ type: 'choice', q: `${a.pic} ${a.word} starts with…`, options: U.shuffle([a.L, ...U.sample(A.filter(x => x.L !== a.L), 2).map(x => x.L)]), answer: a.L });
    });
    // Match big and small
    qs.push({ type: 'match', title: 'Match big and small letters', pairs: U.sample(A, 4).map(a => [a.L, a.L.toLowerCase()]) });
    qs.push({ type: 'match', title: 'Match the letter to the picture', pairs: U.sample(A.filter(a => a.pic), 4).map(a => [a.L, a.pic]) });

    app.innerHTML = `${crumbs([['Home', '#/'], ['Kids', '#/kids'], ['The Alphabet', '#/kids/alphabet'], ['ABC Games', '']])}
      <h1 class="center">🔤 ABC Games</h1><div class="ex-host"></div>`;
    EO.exercises.run(app.querySelector('.ex-host'), qs, {
      character: 'rory', kids: true, backHref: '#/kids/alphabet', backLabel: 'Back to the alphabet',
      onRestart: alphabetPractice,
      onFinish: (c, t, stars) => { EO.progress.setStars('kids-alphabet', stars); updateStarCount(); EO.certs.announce(app.querySelector('.ex-host .results')); }
    });
  }

  /* ---------------- QUIZZES ---------------- */
  function quizList() {
    setTheme('quizzes');
    const card = q => `<a class="lesson-card" href="#/quiz/${q.id}">
        <span class="l-ico">${q.icon}</span>
        <span class="l-info"><strong>${U.esc(q.title)}</strong><small>${q.random || q.questions.length} questions</small></span>
        ${U.starsHTML(EO.progress.stars(q.id))}</a>`;
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Quizzes', '']])}
      <h1 class="sr-only">Quizzes &amp; Tests</h1>
      ${EO.charSays('zara', '<b>Quiz time!</b> Test what you learned. Questions change every time you play!', 100)}
      <h2 class="section-title">🧒 Kids Quizzes</h2>
      <div class="lesson-grid">${EO.quizzes.filter(q => q.audience === 'kids').map(card).join('')}</div>
      <h2 class="section-title">🧑‍💼 Adult Quizzes</h2>
      <div class="lesson-grid">${EO.quizzes.filter(q => q.audience === 'adults').map(card).join('')}</div>
      ${EO.examPage.sectionHTML()}
      ${EO.levelTests.sectionHTML()}`;
  }

  function quizPage(id) {
    const q = EO.quizzes.find(x => x.id === id);
    if (!q) return notFound();
    setTheme('quizzes');
    let pool = q.questions.slice();
    if (q.fromLessons) {
      lessonsFor(q.fromLessons).forEach(l => { pool = pool.concat((l.exercises || []).filter(x => x.type !== 'write' && x.type !== 'say')); });
      if (q.fromLessons === 'kids') {
        // add some picture questions from kids vocab
        const vocab = EO.kidsLessons.flatMap(l => l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items));
        pool = pool.concat(EO.exercises.autoFromVocab(vocab, 6));
      }
    }
    const qs = q.random ? U.sample(pool, Math.min(q.random, pool.length)) : pool;
    const kids = q.audience === 'kids';
    app.innerHTML = `${crumbs([['Home', '#/'], ['Quizzes', '#/quizzes'], [q.title, '']])}
      <h1 class="center">${q.icon} ${U.esc(q.title)}</h1><div class="ex-host"></div>`;
    EO.exercises.run(app.querySelector('.ex-host'), qs, {
      character: q.character, kids,
      backHref: '#/quizzes', backLabel: 'All quizzes',
      onRestart: () => quizPage(id),
      onFinish: (c, t, stars) => { EO.progress.setStars(q.id, stars); updateStarCount(); EO.certs.announce(app.querySelector('.ex-host .results')); }
    });
  }

  function examPage(id) {
    const e = EO.exams.find(x => x.id === id);
    if (!e) return notFound();
    setTheme('quizzes');
    cleanup = EO.examPage.page(app, e, crumbs([['Home', '#/'], ['Exam practice', '#/exams'], [e.title, '']]), updateStarCount);
  }

  function testPage(key) {
    const t = EO.levelTests.find(key);
    if (!t) return notFound();
    setTheme('quizzes');
    EO.levelTests.page(app, t, crumbs([['Home', '#/'], ['Quizzes', '#/quizzes'], [t.title, '']]), updateStarCount, () => testPage(key));
  }

  /* ---------------- WRITING STUDIO ---------------- */
  function writingList() {
    setTheme('writing');
    EO.writing.listPage(app, crumbs([['Home', '#/'], ['Writing Studio', '']]));
  }
  function writingTask(id) {
    const t = (EO.writingTasks || []).find(x => x.id === id);
    if (!t) return notFound();
    setTheme(t.level === 'Kids' ? 'kids' : 'writing');
    EO.writing.taskPage(app, t, crumbs([['Home', '#/'], ['Writing Studio', '#/writing'], [t.title, '']]), updateStarCount);
  }

  /* ---------------- ME: learners, backup, install ---------------- */
  function mePage() {
    setTheme('home');
    EO.mePage.page(app, crumbs([['Home', '#/'], ['Me & the App', '']]), updateStarCount);
  }

  /* ---------------- VERB LAB ---------------- */
  function verbsPage(verb) {
    setTheme('adults');
    EO.verbLab.page(app, crumbs([['Home', '#/'], ['Adults', '#/adults'], ['Verb Lab', '']]), verb ? decodeURIComponent(verb) : null);
  }

  /* ---------------- GAMES ---------------- */
  function gameList() {
    setTheme('games');
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Games', '']])}
      <h1 class="sr-only">Games</h1>
      ${EO.charSays('max', '<b>Let’s play!</b> Games help you practice English while having fun.', 100)}
      <div class="game-grid">
        ${EO.gameList.map(g => `
          <a class="game-tile" href="#/games/${g.id}">
            ${g.character ? EO.charSVG(g.character, 90, 'bob') : `<span class="g-ico">${g.icon}</span>`}
            <h3>${g.icon} ${U.esc(g.title)}</h3>
            <p>${U.esc(g.description)}</p>
            <span class="tag">${g.audience === 'kids' ? 'Kids' : g.audience === 'adults' ? 'Adults' : 'Everyone'}</span>
            <span class="btn primary">Play ▶</span>
          </a>`).join('')}
        ${EO.comingSoonGames.map(g => `
          <div class="game-tile soon">
            <span class="g-ico">${g.icon}</span>
            <h3>${U.esc(g.title)}</h3>
            <p>${U.esc(g.description)}</p>
            <span class="tag">Coming soon</span>
          </div>`).join('')}
      </div>`;
  }

  function gamePage(id) {
    const g = EO.gameList.find(x => x.id === id);
    if (!g) return notFound();
    setTheme('games');
    app.innerHTML = `${crumbs([['Home', '#/'], ['Games', '#/games'], [g.title, '']])}
      <h1 class="center">${g.icon} ${U.esc(g.title)}</h1><div class="game-host"></div>`;
    cleanup = g.mount(app.querySelector('.game-host'));
  }

  /* ---------------- VIDEOS ---------------- */
  function videosPage() {
    setTheme('home');
    const row = (aud, l) => `<tr><td>${l.icon} ${U.esc(l.title)}</td><td><code>videos/${aud}/${l.id}.mp4</code></td><td>${l.video ? '✅ added' : '⏳ coming soon'}</td></tr>`;
    app.innerHTML = `
      ${crumbs([['Home', '#/'], ['Videos', '']])}
      <div class="intro-card">
        <h1>🎬 Video Lessons</h1>
        <p>Every lesson has a video spot. Videos will be added section by section. Here is the plan:</p>
      </div>
      <table class="grammar wide">
        <tr><th>Lesson</th><th>Video file</th><th>Status</th></tr>
        <tr><td colspan="3"><b>Kids</b></td></tr>
        <tr><td>🔤 The Alphabet</td><td><code>videos/kids/alphabet.mp4</code></td><td>${EO.alphabetVideo ? '✅ added' : '⏳ coming soon'}</td></tr>
        ${EO.kidsLessons.map(l => row('kids', l)).join('')}
        <tr><td colspan="3"><b>Adults</b></td></tr>
        ${EO.adultLessons.map(l => row('adults', l)).join('')}
      </table>`;
  }

  /* ---------------- WORKSHEETS & CERTIFICATES ---------------- */
  function worksheetPage(aud, id) {
    setTheme(aud);
    document.body.classList.add('printing-page');
    if (aud === 'kids' && id === 'alphabet') {
      return EO.worksheets.alphabet(app, crumbs([['Home', '#/'], ['Kids', '#/kids'], ['The Alphabet', '#/kids/alphabet'], ['Worksheet', '']]));
    }
    const l = lessonsFor(aud).find(x => x.id === id);
    if (!l) return notFound();
    EO.worksheets.lesson(app, aud, l, crumbs([['Home', '#/'], [aud === 'kids' ? 'Kids' : 'Adults', `#/${aud}`], [l.title, `#/${aud}/lesson/${l.id}`], ['Worksheet', '']]));
  }

  function certificatesPage() {
    setTheme('quizzes');
    EO.certs.page(app, crumbs([['Home', '#/'], ['Certificates', '']]));
  }

  function certificatePage(id) {
    setTheme('quizzes');
    document.body.classList.add('printing-page');
    if (!EO.certs.certificate(app, id, crumbs([['Home', '#/'], ['Certificates', '#/certificates'], ['Certificate', '']]))) notFound();
  }

  function notFound() {
    app.innerHTML = `<h1 class="sr-only">Page not found</h1><div class="center">${EO.charSays('rory', 'Oops! I can’t find that page.', 100)}<a class="btn primary big" href="#/">Go home</a></div>`;
  }

  /* ---------------- ROUTER ---------------- */
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    EO.speech.cancel();
    EO.voiceFor = null;
    document.body.classList.remove('printing-page');
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    const [a, b, c, d] = parts;
    if (!a) home();
    else if (a === 'kids' && !b) kidsList();
    else if (a === 'kids' && b === 'alphabet' && !c) alphabet();
    else if (a === 'kids' && b === 'alphabet' && c === 'practice') alphabetPractice();
    else if ((a === 'kids' || a === 'adults') && b === 'lesson' && c && d === 'practice') lessonPractice(a, c);
    else if ((a === 'kids' || a === 'adults') && b === 'lesson' && c && d === 'speak') lessonSpeak(a, c);
    else if ((a === 'kids' || a === 'adults') && b === 'lesson' && c) lessonPage(a, c);
    else if (a === 'adults' && !b) adultsList();
    else if (a === 'quizzes') quizList();
    else if (a === 'quiz' && b) quizPage(b);
    else if (a === 'games' && !b) gameList();
    else if (a === 'games' && b) gamePage(b);
    else if (a === 'videos') videosPage();
    else if (a === 'print' && (b === 'kids' || b === 'adults') && c) worksheetPage(b, c);
    else if (a === 'certificates') certificatesPage();
    else if (a === 'certificate' && b) certificatePage(b);
    else if (a === 'verbs') verbsPage(b);
    else if (a === 'writing' && !b) writingList();
    else if (a === 'writing' && b) writingTask(b);
    else if (a === 'me') mePage();
    else if (a === 'exams') { setTheme('quizzes'); EO.examPage.listPage(app, crumbs([['Home', '#/'], ['Exam practice', '']])); }
    else if (a === 'exam' && b) examPage(b);
    else if (a === 'teacher') { setTheme('home'); EO.teacher.page(app, crumbs([['Home', '#/'], ['Teachers & Parents', '']])); }
    else if (a === 'hw' && b) { setTheme('home'); EO.teacher.homeworkPage(app, b, crumbs([['Home', '#/'], ['Homework', '']])); }
    else if (a === 'tests') { quizList(); setTimeout(() => { const h = app.querySelector('#level-tests'); if (h) h.scrollIntoView(); }, 0); }
    else if (a === 'test' && b) testPage(b);
    else notFound();
    updateStarCount();
    window.scrollTo(0, 0);
    document.title = (document.querySelector('#app h1') || {}).textContent
      ? `${document.querySelector('#app h1').textContent.trim()} · English Online` : 'English Online — American English';
  }

  /* ---------------- header controls ---------------- */
  function initHeader() {
    const slow = document.getElementById('btn-slow'), mute = document.getElementById('btn-mute');
    function paint() {
      slow.classList.toggle('on', !!EO.progress.get('slowSpeech'));
      slow.title = EO.progress.get('slowSpeech') ? 'Slow voice is ON' : 'Slow voice is OFF';
      mute.textContent = EO.progress.get('mute') ? '🔇' : '🔔';
      mute.title = EO.progress.get('mute') ? 'Sound effects OFF' : 'Sound effects ON';
    }
    slow.addEventListener('click', () => { EO.progress.set('slowSpeech', !EO.progress.get('slowSpeech')); paint(); EO.speech.say('This is how I sound now.'); });
    mute.addEventListener('click', () => { EO.progress.set('mute', !EO.progress.get('mute')); paint(); });
    document.getElementById('menu-toggle').addEventListener('click', () => document.body.classList.toggle('menu-open'));
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
    paint();
    if (!EO.speech.supported) {
      const n = document.createElement('div');
      n.className = 'notice';
      n.textContent = 'Your browser does not support speech. Try Chrome, Edge or Safari to hear the words.';
      document.body.prepend(n);
    }
  }

  /* ---------------- offline (installable app) ---------------- */
  function initOffline() {
    // the service worker (sw.js) keeps a copy of the site so it works without the internet
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
    }
    const note = document.createElement('div');
    note.className = 'offline-note';
    note.setAttribute('role', 'status');
    note.textContent = '📴 You’re offline. Lessons, quizzes and games still work; videos and new sounds need the internet.';
    const paint = () => document.body.classList.toggle('is-offline', navigator.onLine === false);
    document.body.appendChild(note);
    window.addEventListener('online', paint); window.addEventListener('offline', paint);
    paint();
  }

  initHeader();
  initOffline();
  window.addEventListener('hashchange', route);
  route();
})();
