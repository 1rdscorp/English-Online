/*
 * Certificates — earned by finishing groups of lessons, quizzes, or games.
 *   #/certificates          all certificates, with progress
 *   #/certificate/<id>      one certificate (print it!)
 *
 * A certificate is earned when every item in `needs` has at least `min` stars.
 * Lesson groups are built from the lesson `level`, so new lessons are included automatically.
 * To add a certificate, add an entry to list() below.
 */
window.EO = window.EO || {};

EO.certs = (function () {
  const U = EO.util;
  const KID_LEVEL_NAMES = { Starter: 'First Words', Phonics: 'Phonics', Reading: 'Reading', Explorer: 'Explorer' };
  const KID_LEVEL_ICONS = { Starter: '🌟', Phonics: '🔤', Reading: '📖', Explorer: '🚀' };
  const ADULT_LEVEL_ICONS = { Beginner: '📘', Elementary: '📗', 'Pre-Intermediate': '📙', Intermediate: '📕', Advanced: '🎓', 'Business English': '💼' };

  function levels(list) {
    const out = [];
    list.forEach(l => { if (!out.includes(l.level)) out.push(l.level); });
    return out;
  }

  function list() {
    const certs = [];
    certs.push({
      id: 'kids-alphabet', aud: 'kids', icon: '🔤', title: 'Alphabet Star', char: 'rory',
      desc: 'knows the ABCs from A to Z', needs: [['kids-alphabet', 'The Alphabet games', '#/kids/alphabet']], min: 1
    });
    levels(EO.kidsLessons).forEach(lv => {
      const ls = EO.kidsLessons.filter(l => l.level === lv);
      const name = KID_LEVEL_NAMES[lv] || lv;
      certs.push({
        id: 'kids-' + lv.toLowerCase(), aud: 'kids', icon: KID_LEVEL_ICONS[lv] || '⭐', title: `${name} Champion`, char: ls[0].character || 'rory',
        desc: `finished all ${ls.length} “${name}” lessons`, min: 1,
        needs: ls.map(l => [`kids-${l.id}`, l.title, `#/kids/lesson/${l.id}`])
      });
    });
    certs.push({
      id: 'kids-super', aud: 'kids', icon: '🏆', title: 'Super Kids Challenge', char: 'zara',
      desc: 'won the Super Kids Challenge with 2 or more stars', min: 2,
      needs: [['q-kids-mega', 'Super Kids Challenge quiz', '#/quiz/q-kids-mega']]
    });
    certs.push({
      id: 'spelling-champ', aud: 'kids', icon: '🐝', title: 'Spelling Bee Champion', char: 'jelly',
      desc: 'got 3 stars in the Spelling Bee', min: 3,
      needs: [['game-spelling-bee', 'Spelling Bee (3 stars)', '#/games/spelling-bee']]
    });
    levels(EO.adultLessons).forEach(lv => {
      const ls = EO.adultLessons.filter(l => l.level === lv);
      certs.push({
        id: 'adults-' + lv.toLowerCase().replace(/[^a-z]+/g, '-'), aud: 'adults', icon: ADULT_LEVEL_ICONS[lv] || '🎓',
        title: `American English — ${lv}`, desc: `completed all ${ls.length} ${lv} lessons`, min: 1,
        needs: ls.map(l => [`adults-${l.id}`, l.title, `#/adults/lesson/${l.id}`])
      });
    });
    certs.push({
      id: 'exam-ready', aud: 'adults', icon: '🎯', title: 'Exam Ready — Practice Exams',
      desc: 'passed Practice Exams A and B (70% or more)', min: 2,
      needs: (EO.exams || []).filter(e => !e.advanced).map(e => ['exam-' + e.id, e.title, '#/exam/' + e.id])
    });
    certs.push({
      id: 'exam-advanced', aud: 'adults', icon: '🏆', title: 'Advanced Exam Practice',
      desc: 'passed the Advanced practice exam (70% or more)', min: 2,
      needs: (EO.exams || []).filter(e => e.advanced).map(e => ['exam-' + e.id, e.title, '#/exam/' + e.id])
    });
    certs.push({
      id: 'adults-final', aud: 'adults', icon: '🎓', title: 'American English — Final Review',
      desc: 'passed the Final Review with 2 or more stars', min: 2,
      needs: [['q-adults-mega', 'Final Review quiz', '#/quiz/q-adults-mega']]
    });
    return certs;
  }

  function status(c) {
    const done = c.needs.filter(n => EO.progress.stars(n[0]) >= c.min);
    return { done: done.length, total: c.needs.length, earned: done.length === c.needs.length };
  }

  function earnedDate(c) {
    const dates = EO.progress.get('certDates') || {};
    if (!dates[c.id]) { dates[c.id] = Date.now(); EO.progress.set('certDates', dates); }
    return new Date(dates[c.id]);
  }

  /** American date style: December 17, 2026 */
  function usDate(d) {
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }

  /** After a lesson or quiz: show a banner for any certificate earned just now. */
  function announce(el) {
    const seen = EO.progress.get('certsSeen') || [];
    const fresh = list().filter(c => status(c).earned && !seen.includes(c.id));
    if (!fresh.length || !el) return;
    fresh.forEach(c => earnedDate(c));
    EO.progress.set('certsSeen', seen.concat(fresh.map(c => c.id)));
    const box = document.createElement('div');
    box.className = 'cert-banner';
    box.innerHTML = fresh.map(c => `<a href="#/certificate/${c.id}"><span>${c.icon}</span> <b>New certificate!</b> ${U.esc(c.title)} — tap to see and print it 🏆</a>`).join('');
    el.appendChild(box);
    setTimeout(() => { EO.sfx.win(); U.confetti(); }, 600);
  }

  function nameBox() {
    return `<label class="cert-namebox no-print">✏️ Your name: <input class="cert-name" maxlength="40" value="${U.esc(EO.progress.get('learnerName') || '')}" placeholder="Type your name"></label>`;
  }
  function wireName(app, onChange) {
    const input = app.querySelector('.cert-name');
    if (!input) return;
    input.addEventListener('input', () => { EO.progress.set('learnerName', input.value.trim()); if (onChange) onChange(); });
  }

  /* ---------------- pages ---------------- */
  function page(app, crumbs) {
    const certs = list();
    const card = c => {
      const s = status(c);
      const pct = Math.round(s.done / s.total * 100);
      return `<a class="cert-card ${s.earned ? 'earned' : 'locked'}" href="#/certificate/${c.id}">
        <span class="cert-ico">${s.earned ? c.icon : '🔒'}</span>
        <span class="cert-info"><strong>${U.esc(c.title)}</strong>
          <small>${s.earned ? '✅ Earned! Tap to print.' : `${s.done} of ${s.total} done`}</small>
          <span class="progress"><span class="bar" style="width:${pct}%"></span></span></span>
      </a>`;
    };
    const n = certs.filter(c => status(c).earned).length;
    app.innerHTML = `${crumbs}
      <h1 class="sr-only">Certificates</h1>
      ${EO.charSays('zara', `<b>Certificates!</b> Finish lessons to earn them, then print them out. You have <b>${n}</b> of <b>${certs.length}</b>.`, 100)}
      <div class="center">${nameBox()}</div>
      <h2 class="section-title">🧒 Kids</h2>
      <div class="cert-grid">${certs.filter(c => c.aud === 'kids').map(card).join('')}</div>
      <h2 class="section-title">🧑‍💼 Adults</h2>
      <div class="cert-grid">${certs.filter(c => c.aud === 'adults').map(card).join('')}</div>
      <p class="muted center small">A lesson counts when you earn at least 1 ⭐ in its practice activity. Stars are saved in this browser.</p>`;
    wireName(app);
  }

  function certificate(app, id, crumbs) {
    const c = list().find(x => x.id === id);
    if (!c) return false;
    const s = status(c);
    const render = () => {
      const name = EO.progress.get('learnerName');
      const kids = c.aud === 'kids';
      app.innerHTML = `${crumbs}
        <div class="ws-toolbar no-print">
          <a class="btn" href="#/certificates">← All certificates</a>
          ${nameBox()}
          ${s.earned ? '<button class="btn primary big cert-print">🖨️ Print</button>' : ''}
        </div>
        ${s.earned ? '' : `<div class="cert-todo no-print"><h2>🔒 Almost there!</h2><p>Finish these to earn this certificate (${s.done} of ${s.total} done):</p>
          <ul>${c.needs.map(nd => `<li>${EO.progress.stars(nd[0]) >= c.min ? '✅' : '⬜'} <a href="${nd[2]}">${U.esc(nd[1])}</a></li>`).join('')}</ul>
          <p class="muted small">Below is a preview.</p></div>`}
        <article class="certificate ${kids ? 'kids' : 'adults'} ${s.earned ? '' : 'sample'}">
          <div class="cert-border">
            ${kids ? `<div class="cert-chars">${EO.charSVG('rory', 80)}${EO.charSVG('jelly', 64)}</div><div class="cert-chars right">${EO.charSVG('max', 64)}${EO.charSVG('zara', 70)}</div>` : ''}
            <p class="cert-kicker">English Online · American English</p>
            <h1>Certificate of Achievement</h1>
            <p class="cert-small">This certificate is proudly presented to</p>
            <p class="cert-person">${name ? U.esc(name) : '<span class="ws-line long"></span>'}</p>
            <p class="cert-small">who ${U.esc(c.desc)}</p>
            <h2 class="cert-title">${c.icon} ${U.esc(c.title)}</h2>
            <div class="cert-foot">
              <div><span class="cert-sign">${s.earned ? usDate(earnedDate(c)) : '&nbsp;'}</span><small>Date</small></div>
              <div class="cert-seal" aria-hidden="true">★</div>
              <div><span class="cert-sign script">English Online</span><small>Teacher</small></div>
            </div>
            ${s.earned ? '' : '<div class="cert-watermark">PREVIEW</div>'}
          </div>
        </article>`;
      wireName(app, () => { const p = app.querySelector('.cert-person'); const v = EO.progress.get('learnerName'); p.innerHTML = v ? U.esc(v) : '<span class="ws-line long"></span>'; });
      const pr = app.querySelector('.cert-print');
      if (pr) pr.addEventListener('click', () => window.print());
    };
    render();
    if (s.earned) {
      const seen = EO.progress.get('certsSeen') || [];
      if (!seen.includes(c.id)) EO.progress.set('certsSeen', seen.concat(c.id));
    }
    return true;
  }

  return { list, status, announce, page, certificate };
})();
