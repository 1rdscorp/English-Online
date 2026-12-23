/*
 * Practice exam pages (data in js/data/exams.js).
 *   #/exams        list of practice exams
 *   #/exam/<id>    one exam: intro → questions (with a clock) → report by section
 */
window.EO = window.EO || {};

EO.examPage = (function () {
  const U = EO.util;
  const KIND_ICON = { grammar: '🧩', reading: '📖', listening: '🎧', writing: '✍️', speaking: '🗣️' };
  const PRACTICE = {
    grammar:   ['Review grammar in the adult lessons and the Verb Lab.', '#/verbs', '🧪 Verb Lab'],
    reading:   ['Read a little every day: news, short articles, or the lesson dialogues.', '#/adults', '📚 Adult lessons'],
    listening: ['Listen to the lesson dialogues and repeat; try the 🐢 slow voice first.', '#/adults', '🎧 Lesson dialogues'],
    writing:   ['Practice with instant feedback in the Writing Studio.', '#/writing', '✍️ Writing Studio'],
    speaking:  ['Use the 🎤 “Say it” practice in every lesson, and answer one question out loud for a minute each day.', '#/adults', '🎤 Adult lessons']
  };
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  function cardsHTML() {
    return EO.exams.map(e => {
      const st = EO.progress.stars('exam-' + e.id), best = EO.progress.best('exam-' + e.id);
      return `<a class="lesson-card" href="#/exam/${e.id}">
        <span class="l-ico">${e.icon}</span>
        <span class="l-info"><strong>${U.esc(e.title)}</strong><small>${U.esc(e.level)} · ${EO.examQuestions(e).length} questions · ${e.minutes} min${best ? ` · best ${best}%` : ''}</small></span>
        ${U.starsHTML(st)}</a>`;
    }).join('');
  }

  function sectionHTML() {
    return `<h2 class="section-title" id="exams">🎯 Exam practice</h2>
      <p class="muted">Exam-style practice for adults: grammar, reading, listening, writing and speaking in one timed test, with a score for each part.</p>
      <div class="lesson-grid">${cardsHTML()}</div>`;
  }

  /** Builds the page; returns a cleanup function (stops the clock and the audio). */
  function page(app, exam, crumbsHTML, onStars) {
    let tick = 0;
    const qs = EO.examQuestions(exam);
    const best = EO.progress.best('exam-' + exam.id);

    app.innerHTML = `
      ${crumbsHTML}
      <div class="intro-card exam-intro">
        <h1>${exam.icon} ${U.esc(exam.title)}</h1>
        <p>${U.esc(exam.intro)}</p>
        <ul class="exam-parts">${exam.sections.map(s => `<li><span>${KIND_ICON[s.kind] || '📝'}</span><b>${U.esc(s.title)}</b><small>${s.questions.length} question${s.questions.length === 1 ? '' : 's'}</small></li>`).join('')}</ul>
        <p class="muted">⏱️ Suggested time: <b>${exam.minutes} minutes</b> (the clock won’t stop you). 🎧 You can play each recording <b>two times</b>, like in a real exam — turn your sound on. 🗣️ The Speaking part uses your microphone (Chrome, Edge or Safari); without one, you speak out loud with a timer and check yourself.
          ${best ? `<br>🏅 Your best score: <b>${best}%</b>` : ''}</p>
        <button class="btn primary big exam-start">▶ Start the exam</button>
      </div>
      <div class="exam-clock hidden" aria-live="off"><span class="exam-time">0:00</span> / ${exam.minutes}:00<span class="exam-bar"><span></span></span></div>
      <div class="ex-host"></div>
      <div class="exam-report"></div>`;

    app.querySelector('.exam-start').addEventListener('click', start);

    function start() {
      app.querySelector('.exam-intro').classList.add('hidden');
      const clock = app.querySelector('.exam-clock');
      clock.classList.remove('hidden');
      let secs = 0;
      clearInterval(tick);
      tick = setInterval(() => {
        secs++;
        clock.querySelector('.exam-time').textContent = fmt(secs);
        clock.querySelector('.exam-bar span').style.width = Math.min(100, 100 * secs / (exam.minutes * 60)) + '%';
        clock.classList.toggle('over', secs > exam.minutes * 60);
      }, 1000);
      const tally = {};
      exam.sections.forEach(s => { tally[s.title] = { ok: 0, n: 0, kind: s.kind }; });
      app.querySelector('.exam-report').innerHTML = '';
      EO.exercises.run(app.querySelector('.ex-host'), qs, {
        character: 'zara',
        backHref: '#/exams', backLabel: 'All exams',
        onRestart: () => { app.querySelector('.exam-intro').classList.remove('hidden'); app.querySelector('.ex-host').innerHTML = ''; app.querySelector('.exam-report').innerHTML = ''; clock.classList.add('hidden'); window.scrollTo(0, 0); },
        onAnswer: (q, ok) => { const t = tally[q.section]; if (t) { t.n++; if (ok) t.ok++; } },
        onFinish: (c, total, stars) => {
          clearInterval(tick);
          clock.classList.add('hidden');
          const pct = Math.round(100 * c / total);
          EO.progress.setStars('exam-' + exam.id, stars);
          EO.progress.setBest('exam-' + exam.id, pct);
          if (onStars) onStars();
          report(tally, pct, secs);
          EO.certs.announce(app.querySelector('.ex-host .results'));
        }
      });
    }

    function report(tally, pct, secs) {
      const rows = Object.entries(tally).map(([title, t]) => {
        const p = t.n ? Math.round(100 * t.ok / t.n) : 0;
        return { title, kind: t.kind, ok: t.ok, n: t.n, p };
      });
      const weak = rows.filter(r => r.p < 70);
      app.querySelector('.exam-report').innerHTML = `
        <section class="l-section exam-result">
          <h2>📊 Your report</h2>
          <p>Total: <b>${pct}%</b> · Time: <b>${fmt(secs)}</b> (suggested ${exam.minutes}:00) · ${pct >= 70 ? '✅ <b>Passed</b> — great work!' : '📈 Pass mark is 70%. Keep practicing!'}</p>
          <table class="grammar exam-table"><tr><th>Part</th><th>Score</th><th></th></tr>
          ${rows.map(r => `<tr><td>${KIND_ICON[r.kind] || ''} ${U.esc(r.title)}</td><td>${r.ok}/${r.n}</td>
            <td><span class="exam-meter ${r.p >= 70 ? 'good' : r.p >= 40 ? 'mid' : 'low'}"><span style="width:${r.p}%"></span></span> ${r.p}%</td></tr>`).join('')}</table>
          ${weak.length ? `<h3>What to practice next</h3><ul>${weak.map(r => { const t = PRACTICE[r.kind]; return t ? `<li><b>${U.esc(r.title)}:</b> ${t[0]} <a href="${t[1]}">${t[2]} →</a></li>` : ''; }).join('')}</ul>` : '<p>🌟 Every part is at 70% or more. Try the next exam!</p>'}
        </section>`;
    }

    return function destroy() { clearInterval(tick); };
  }

  function listPage(app, crumbsHTML) {
    app.innerHTML = `${crumbsHTML}
      <h1 class="sr-only">Practice Exams</h1>
      ${EO.charSays('zara', '<b>Getting ready for an English test?</b> Each practice exam has grammar, reading, listening, writing and speaking — just like the real thing.', 100)}
      ${sectionHTML()}
      <div class="row center gap-top"><a class="btn big" href="#/tests">📋 Level tests</a><a class="btn big" href="#/writing">✍️ Writing Studio</a></div>`;
  }

  return { page, listPage, sectionHTML };
})();
