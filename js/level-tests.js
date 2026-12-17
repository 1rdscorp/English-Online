/*
 * LEVEL TESTS — one review test per level.
 *   #/tests          all level tests
 *   #/test/<key>     take one test
 * Questions are picked fresh each time from the lessons of that level (round-robin, so
 * every lesson is covered). At the end the learner sees which lessons to review.
 * To add a test: add a row to TESTS. `levels` are the `level` values used in the lesson data.
 */
window.EO = window.EO || {};

EO.levelTests = (function () {
  const U = EO.util;
  const PASS = 0.7;

  const TESTS = [
    { key: 'kids-starter', aud: 'kids', title: 'First Words Test', icon: '🌟', levels: ['Starter'], n: 12, vocab: 3, character: 'rory' },
    { key: 'kids-phonics', aud: 'kids', title: 'Phonics & Reading Test', icon: '🔤', levels: ['Phonics', 'Reading'], n: 10, vocab: 2, character: 'jelly' },
    { key: 'kids-explorer', aud: 'kids', title: 'Explorer Test', icon: '🚀', levels: ['Explorer'], n: 10, vocab: 2, character: 'max' },
    { key: 'adults-beginner', aud: 'adults', title: 'Beginner Level Test', icon: '📘', levels: ['Beginner'], n: 15, character: 'zara' },
    { key: 'adults-elementary', aud: 'adults', title: 'Elementary Level Test', icon: '📗', levels: ['Elementary'], n: 15, character: 'zara' },
    { key: 'adults-pre-intermediate', aud: 'adults', title: 'Pre-Intermediate Level Test', icon: '📙', levels: ['Pre-Intermediate'], n: 15, character: 'zara' },
    { key: 'adults-intermediate', aud: 'adults', title: 'Intermediate Level Test', icon: '📕', levels: ['Intermediate'], n: 15, character: 'zara' },
    { key: 'adults-advanced', aud: 'adults', title: 'Advanced Level Test', icon: '🎓', levels: ['Advanced'], n: 15, character: 'zara' },
    { key: 'adults-business', aud: 'adults', title: 'Business English Test', icon: '💼', levels: ['Business English'], n: 12, character: 'zara' }
  ];

  const lessonsOf = t => (t.aud === 'kids' ? EO.kidsLessons : EO.adultLessons).filter(l => t.levels.includes(l.level));
  const find = key => TESTS.find(t => t.key === key);
  const forLevel = (aud, level) => TESTS.find(t => t.aud === aud && t.levels.includes(level));

  /** Pick questions round-robin from each lesson so the whole level is covered. */
  function build(t) {
    const lessons = lessonsOf(t);
    const pools = U.shuffle(lessons).map(l => ({
      l, qs: U.shuffle((l.exercises || []).filter(q => q.type !== 'say' && q.type !== 'write')).map(q => Object.assign({}, q, { lesson: l.id }))
    })).filter(p => p.qs.length);
    const out = [];
    const want = t.n - (t.vocab || 0);
    while (out.length < want && pools.some(p => p.qs.length)) {
      pools.forEach(p => { if (out.length < want && p.qs.length) out.push(p.qs.shift()); });
    }
    // kids: a few "listen and tap" / "picture → word" questions from the level's words
    if (t.vocab) {
      U.sample(lessons, Math.min(t.vocab, lessons.length)).forEach(l => {
        const words = l.sections.filter(s => s.type === 'vocab').flatMap(s => s.items);
        EO.exercises.autoFromVocab(words, 1, l.autoMode === 'text').forEach(q => out.push(Object.assign(q, { lesson: l.id })));
      });
    }
    return U.shuffle(out);
  }

  function card(t) {
    const stars = EO.progress.stars('test-' + t.key);
    return `<a class="lesson-card test-card" href="#/test/${t.key}">
      <span class="l-ico">${t.icon}</span>
      <span class="l-info"><strong>${U.esc(t.title)}</strong><small>${t.n} questions · ${lessonsOf(t).length} lessons${stars >= 2 ? ' · ✅ passed' : ''}</small></span>
      ${U.starsHTML(stars)}</a>`;
  }

  /** Section for the Quizzes page. */
  function sectionHTML() {
    return `<h2 class="section-title" id="level-tests">📋 Level Tests</h2>
      <p class="muted">Finished a level? Take its review test. You need <b>${PASS * 100}%</b> to pass, and you’ll see which lessons to review.</p>
      <h3 class="sub-title">🧒 Kids</h3>
      <div class="lesson-grid">${TESTS.filter(t => t.aud === 'kids').map(card).join('')}</div>
      <h3 class="sub-title">🧑‍💼 Adults</h3>
      <div class="lesson-grid">${TESTS.filter(t => t.aud === 'adults').map(card).join('')}</div>`;
  }

  /** Small link shown next to a level heading on the kids / adults lesson lists. */
  function levelLink(aud, level) {
    const t = forLevel(aud, level);
    if (!t) return '';
    return `<a class="level-test-link" href="#/test/${t.key}">📋 ${aud === 'kids' ? 'Level test' : 'Take the level test'}${EO.progress.stars('test-' + t.key) >= 2 ? ' ✅' : ''}</a>`;
  }

  /**
   * Render a test into `app`.
   *   crumbsHTML: breadcrumb HTML, onDone(): refresh the star counter, restart(): re-open the test.
   */
  function page(app, t, crumbsHTML, onDone, restart) {
    const qs = build(t);
    const lessons = lessonsOf(t);
    const tally = {};
    const kids = t.aud === 'kids';
    app.innerHTML = `${crumbsHTML}
      <h1 class="center">${t.icon} ${U.esc(t.title)}</h1>
      <p class="center muted">${qs.length} questions from ${lessons.length} lessons · pass mark ${PASS * 100}%</p>
      <div class="ex-host"></div>`;
    const host = app.querySelector('.ex-host');
    EO.exercises.run(host, qs, {
      character: t.character, kids,
      backHref: '#/quizzes', backLabel: 'All tests',
      onRestart: restart,
      onAnswer: (q, ok) => {
        const k = q.lesson || '?';
        tally[k] = tally[k] || { right: 0, total: 0 };
        tally[k].total++;
        if (ok) tally[k].right++;
      },
      onFinish: (correct, total, stars) => {
        const passed = total && correct / total >= PASS;
        EO.progress.setStars('test-' + t.key, passed ? stars : Math.min(stars, 1));
        const rows = lessons.filter(l => tally[l.id]).map(l => ({ l, ...tally[l.id] }))
          .sort((a, b) => a.right / a.total - b.right / b.total);
        const review = rows.filter(r => r.right < r.total);
        const next = TESTS[TESTS.indexOf(t) + 1];
        const res = host.querySelector('.results');
        const box = document.createElement('div');
        box.className = 'test-report';
        box.innerHTML = `
          <p class="test-verdict ${passed ? 'pass' : 'fail'}">${passed
            ? `✅ <b>You passed!</b> ${next && next.aud === t.aud ? `You’re ready for the <a href="#/test/${next.key}">${U.esc(next.title)}</a>.` : 'Amazing work!'}`
            : `📚 <b>Not yet — you need ${PASS * 100}% to pass.</b> Review the lessons below, then try again. You can do it!`}</p>
          <table class="grammar test-table">
            <tr><th>Lesson</th><th>Score</th></tr>
            ${rows.map(r => `<tr class="${r.right === r.total ? 'ok' : 'miss'}"><td>${r.l.icon} <a href="#/${t.aud}/lesson/${r.l.id}">${U.esc(r.l.title)}</a></td>
              <td>${r.right === r.total ? '✅' : '🔁'} ${r.right} / ${r.total}</td></tr>`).join('')}
          </table>
          ${review.length ? `<p><b>Review these lessons:</b></p><div class="row center wrap">${review.map(r =>
            `<a class="btn" href="#/${t.aud}/lesson/${r.l.id}">${r.l.icon} ${U.esc(r.l.title)}</a>`).join('')}</div>` : ''}`;
        res.insertBefore(box, res.querySelector('.row'));
        if (onDone) onDone();
        if (EO.certs) EO.certs.announce(res);
      }
    });
  }

  return { list: TESTS, find, forLevel, build, sectionHTML, levelLink, page, PASS };
})();
