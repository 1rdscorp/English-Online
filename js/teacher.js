/*
 * Teacher & Parent Corner — no accounts, no server.
 *   #/teacher       class progress + homework links
 *   #/hw/<code>     a homework page (the code holds the title, note and the list of activities)
 *
 * How it works:
 *   - Progress of the learners on THIS device is read directly.
 *   - Students on other devices send their transfer code (Me & the App → Copy transfer code)
 *     or backup file. The teacher pastes it here. Imported students are stored in this browser
 *     under 'eo-class-v1' — separate from the teacher's own progress.
 *   - A homework link has everything inside the link itself, so it works on any device.
 * Activity ids are the same ids the site uses for stars:
 *   kids-<lesson>, adults-<lesson>, kids-alphabet, q-<quiz>, test-<key>, write-<task>, game-<game>
 */
window.EO = window.EO || {};

EO.teacher = (function () {
  const U = EO.util;
  const CKEY = 'eo-class-v1';
  const KID_LEVELS = { Starter: '🌟 First Words', Phonics: '🔤 Phonics', Reading: '📖 Reading', Explorer: '🚀 Explorer' };

  /* ---------------- storage ---------------- */
  function loadClass() {
    try { const c = JSON.parse(localStorage.getItem(CKEY)); if (c && Array.isArray(c.students)) return Object.assign({ homework: [] }, c); } catch (e) {}
    return { students: [], homework: [] };
  }
  function saveClass(c) { try { localStorage.setItem(CKEY, JSON.stringify(c)); } catch (e) {} }

  /* ---------------- homework codes (UTF-8 → base64url) ---------------- */
  function encode(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(code) {
    try {
      const b64 = String(code).replace(/-/g, '+').replace(/_/g, '/');
      const obj = JSON.parse(decodeURIComponent(escape(atob(b64 + '==='.slice((b64.length + 3) % 4)))));
      if (obj && Array.isArray(obj.i)) return { title: String(obj.t || 'Homework').slice(0, 80), note: String(obj.n || '').slice(0, 400), items: obj.i.map(String).slice(0, 60) };
    } catch (e) {}
    return null;
  }
  const linkFor = code => location.href.split('#')[0] + '#/hw/' + code;

  /* ---------------- everything a teacher can assign ---------------- */
  function catalog() {
    const groups = [];
    const byLevel = (list, aud, names) => {
      const lv = [];
      list.forEach(l => { if (!lv.includes(l.level)) lv.push(l.level); });
      lv.forEach(level => groups.push({
        name: `${aud === 'kids' ? 'Kids' : 'Adults'} — ${(names && names[level]) || level}`, aud,
        items: list.filter(l => l.level === level).map(l => ({ id: `${aud}-${l.id}`, title: l.title, icon: l.icon, href: `#/${aud}/lesson/${l.id}` }))
      }));
    };
    groups.push({ name: 'Kids — The Alphabet', aud: 'kids', items: [{ id: 'kids-alphabet', title: 'The Alphabet', icon: '🔤', href: '#/kids/alphabet' }] });
    byLevel(EO.kidsLessons, 'kids', KID_LEVELS);
    byLevel(EO.adultLessons, 'adults');
    ['kids', 'adults'].forEach(aud => groups.push({
      name: `Quizzes — ${aud === 'kids' ? 'Kids' : 'Adults'}`, aud, kind: 'quiz',
      items: EO.quizzes.filter(q => q.audience === aud).map(q => ({ id: q.id, title: q.title, icon: q.icon, href: `#/quiz/${q.id}` }))
    }));
    groups.push({ name: 'Practice exams', kind: 'exam', items: (EO.exams || []).map(e => ({ id: 'exam-' + e.id, title: e.title, icon: e.icon, href: `#/exam/${e.id}`, min: 2 })) });
    groups.push({ name: 'Level tests', kind: 'test', items: EO.levelTests.list.map(t => ({ id: 'test-' + t.key, title: t.title, icon: t.icon, href: `#/test/${t.key}`, min: 2 })) });
    groups.push({ name: 'Writing Studio', kind: 'write', items: EO.writingTasks.map(t => ({ id: 'write-' + t.id, title: `${t.title} (${t.level})`, icon: t.icon, href: `#/writing/${t.id}` })) });
    groups.push({ name: 'Games', kind: 'game', items: EO.gameList.map(g => ({ id: 'game-' + g.id, title: g.title, icon: g.icon, href: `#/games/${g.id}` })) });
    return groups;
  }
  function itemMap() { const m = {}; catalog().forEach(g => g.items.forEach(i => { m[i.id] = i; })); return m; }
  const isDone = (stars, item) => (stars[item.id] || 0) >= (item.min || 1);

  /* ---------------- a learner's summary ---------------- */
  function summary(data) {
    const st = (data && data.stars) || {};
    const has = id => (st[id] || 0) >= 1;
    const count = ids => ids.filter(has).length;
    const kids = EO.kidsLessons.map(l => 'kids-' + l.id), adults = EO.adultLessons.map(l => 'adults-' + l.id);
    const quizzes = EO.quizzes.map(q => q.id), writing = EO.writingTasks.map(t => 'write-' + t.id);
    const tests = EO.levelTests.list.map(t => 'test-' + t.key);
    const certs = EO.certs.list().filter(c => c.needs.every(n => (st[n[0]] || 0) >= c.min));
    return {
      stars: Object.values(st).reduce((a, b) => a + b, 0),
      kids: [count(kids), kids.length], adults: [count(adults), adults.length], quizzes: [count(quizzes), quizzes.length],
      tests: [tests.filter(id => (st[id] || 0) >= 2).length, tests.length], writing: [count(writing), writing.length],
      certs
    };
  }

  /** All learners the teacher can see: on this device + imported. */
  function roster() {
    const P = EO.progress;
    const local = P.profiles().map(p => ({ key: 'local:' + p.id, name: p.name, avatar: p.avatar, data: P.dataOf(p.id), where: 'This device' }));
    const cls = loadClass();
    const imported = cls.students.map((s, i) => ({ key: 'class:' + i, idx: i, name: s.name, avatar: s.avatar, data: s.data || {}, where: 'Sent ' + new Date(s.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }));
    return local.concat(imported);
  }

  /** Add students from a transfer code or a backup object. Same name → replaced with the newer copy. */
  function importStudents(obj) {
    if (!obj || obj.app !== 'english-online' || !Array.isArray(obj.profiles)) throw new Error('This is not an English Online code or backup file.');
    const cls = loadClass();
    let added = 0, updated = 0;
    obj.profiles.forEach(p => {
      if (!p || typeof p.data !== 'object') return;
      const name = String(p.name || 'Student').slice(0, 40);
      const entry = { name, avatar: EO.characters[p.avatar] ? p.avatar : 'rory', data: p.data, updated: Date.now() };
      const i = cls.students.findIndex(s => s.name.toLowerCase() === name.toLowerCase());
      if (i >= 0) { cls.students[i] = entry; updated++; } else { cls.students.push(entry); added++; }
    });
    saveClass(cls);
    return { added, updated };
  }
  function parseCode(code) {
    const c = String(code).trim();
    if (!/^EO1:/.test(c)) throw new Error('A code should start with “EO1:”.');
    try { return JSON.parse(decodeURIComponent(escape(atob(c.slice(4))))); } catch (e) { throw new Error('One code is not complete. Ask the student to copy the whole code.'); }
  }

  /* ---------------- TEACHER PAGE ---------------- */
  function page(app, crumbsHTML) {
    const cls = loadClass();
    const people = roster();
    const map = itemMap();
    let trackCode = sessionStorage.getItem('eo-track') || '';
    if (trackCode && !cls.homework.some(h => h.code === trackCode)) trackCode = '';
    const groups = catalog();

    app.innerHTML = `
      ${crumbsHTML}
      <div class="me-head">
        ${EO.charSVG('zara', 90, 'bob')}
        <div><h1>👩‍🏫 Teacher & Parent Corner</h1>
          <p class="muted">See how your learners are doing and send homework links. No sign-up: everything stays in this browser, nothing is sent to a server.</p></div>
      </div>

      <section class="l-section">
        <h2>📊 Class progress</h2>
        ${cls.homework.length ? `<label class="t-track">Show homework: <select class="t-hw-sel"><option value="">— none —</option>${cls.homework.map(h =>
          `<option value="${h.code}" ${h.code === trackCode ? 'selected' : ''}>${U.esc(h.title)}</option>`).join('')}</select></label>` : ''}
        <div class="t-table-wrap"><table class="grammar t-table">
          <thead><tr><th>Learner</th><th>⭐</th><th>Kids lessons</th><th>Adult lessons</th><th>Quizzes</th><th>Tests passed</th><th>Writing</th><th>🏆</th>${trackCode ? '<th>Homework</th>' : ''}</tr></thead>
          <tbody>${people.map(p => {
            const s = summary(p.data);
            const hw = trackCode ? decode(trackCode) : null;
            const hwDone = hw ? hw.items.filter(id => map[id] && isDone(p.data.stars || {}, map[id])).length : 0;
            const hwTotal = hw ? hw.items.filter(id => map[id]).length : 0;
            const frac = a => `${a[0]}<small>/${a[1]}</small>`;
            return `<tr class="t-row" data-key="${p.key}" tabindex="0">
              <td class="t-name">${EO.charSVG(p.avatar, 34)}<span><b>${U.esc(p.name)}</b><small>${U.esc(p.where)}</small></span></td>
              <td>${s.stars}</td><td>${frac(s.kids)}</td><td>${frac(s.adults)}</td><td>${frac(s.quizzes)}</td><td>${frac(s.tests)}</td><td>${frac(s.writing)}</td><td>${s.certs.length}</td>
              ${trackCode ? `<td><span class="t-hw ${hwDone === hwTotal ? 'all' : ''}">${hwDone === hwTotal ? '✅' : ''} ${hwDone}/${hwTotal}</span></td>` : ''}
            </tr>`;
          }).join('')}</tbody>
        </table></div>
        <p class="muted small no-print">Tap a learner to see every lesson, test and piece of writing.</p>
        <div class="t-detail"></div>
        <div class="row no-print"><button class="btn t-print">🖨️ Print the class report</button>
          ${cls.students.length ? '<button class="btn t-clear">🗑️ Remove all sent-in students</button>' : ''}</div>
      </section>

      <section class="l-section no-print">
        <h2>📥 Add students from other devices</h2>
        <p class="muted">Ask each student to open <b>Me & the App</b> → tick “Only me” → <b>Copy transfer code</b>, and send it to you (by email or chat). Or they can send their backup file. Paste one or many codes here. A student sending a new code later replaces the old copy.</p>
        <textarea class="me-code-in t-codes" rows="4" placeholder="Paste codes here — each one starts with EO1:" aria-label="Student codes"></textarea>
        <div class="row"><button class="btn primary t-add">➕ Add students</button>
          <label class="btn me-upload">📂 Open backup files<input type="file" class="t-files" accept=".json,application/json" multiple hidden></label></div>
        <p class="me-msg t-msg" aria-live="polite"></p>
      </section>

      <section class="l-section no-print">
        <h2>📋 Make a homework link</h2>
        <p class="muted">Pick lessons, quizzes, writing or games. You get a link to send to students. When they open it, they see the list with a ✅ for everything they finished.</p>
        <div class="t-hw-form">
          <input class="t-hw-title" maxlength="80" placeholder="Title, e.g. “Week 3: Phonics”" aria-label="Homework title">
          <textarea class="t-hw-note" rows="2" maxlength="400" placeholder="A note for your students (optional)" aria-label="Note for students"></textarea>
          <div class="t-pick">${groups.filter(g => g.items.length).map((g, gi) => `
            <details class="t-group"><summary>${U.esc(g.name)} <span class="t-count" data-g="${gi}"></span></summary>
              <div class="t-items">${g.items.map(i => `
                <label><input type="checkbox" value="${i.id}" data-g="${gi}"> ${i.icon || ''} ${U.esc(i.title)}</label>`).join('')}</div>
            </details>`).join('')}</div>
          <div class="row"><button class="btn primary big t-make">🔗 Make the link</button><span class="t-picked muted">0 picked</span></div>
          <div class="t-out"></div>
        </div>
        ${cls.homework.length ? `<h3>Your homework links</h3><div class="me-list">${cls.homework.map(h => {
          const d = decode(h.code);
          return `<div class="me-row"><span class="me-who"><b>📋 ${U.esc(h.title)}</b><small>${d ? d.items.length : 0} activities · made ${new Date(h.created).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</small></span>
            <button class="btn t-copy" data-code="${h.code}">📋 Copy link</button><a class="btn" href="#/hw/${h.code}">👀 Open</a>
            <button class="btn t-hw-del" data-code="${h.code}" aria-label="Delete ${U.esc(h.title)}">🗑️</button></div>`;
        }).join('')}</div>` : ''}
      </section>`;

    const $ = c => app.querySelector(c);
    const rerender = () => page(app, crumbsHTML);

    /* --- progress table --- */
    const showDetail = key => {
      const p = people.find(x => x.key === key);
      app.querySelectorAll('.t-row').forEach(r => r.classList.toggle('on', r.dataset.key === key));
      $('.t-detail').innerHTML = p ? detailHTML(p, groups, trackCode) : '';
      if (!p) return;
      const del = $('.t-detail .t-del');
      if (del) del.addEventListener('click', () => {
        if (!confirm(`Remove ${p.name}’s copy from your class list? (It does not change anything on their device.)`)) return;
        const c = loadClass(); c.students.splice(p.idx, 1); saveClass(c); rerender();
      });
      $('.t-detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    app.querySelectorAll('.t-row').forEach(r => {
      r.addEventListener('click', () => showDetail(r.dataset.key));
      r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showDetail(r.dataset.key); } });
    });
    const sel = $('.t-hw-sel');
    if (sel) sel.addEventListener('change', () => { sessionStorage.setItem('eo-track', sel.value); rerender(); });
    $('.t-print').addEventListener('click', () => window.print());
    const clr = $('.t-clear');
    if (clr) clr.addEventListener('click', () => {
      if (confirm('Remove all students that were sent in? Learners on this device stay.')) { const c = loadClass(); c.students = []; saveClass(c); rerender(); }
    });

    /* --- import --- */
    const msg = (t, bad) => { $('.t-msg').innerHTML = t; $('.t-msg').classList.toggle('bad', !!bad); };
    const report = (tot, errors) => {
      if (tot.added || tot.updated) {
        const parts = [];
        if (tot.added) parts.push(`${tot.added} student${tot.added === 1 ? '' : 's'} added`);
        if (tot.updated) parts.push(`${tot.updated} updated with new progress`);
        rerender(); msg(`✅ ${parts.join(', ')}.${errors.length ? ' ⚠️ ' + U.esc(errors[0]) : ''}`);
      }
      else msg('⚠️ ' + U.esc(errors[0] || 'Nothing to add. Paste a code that starts with EO1:'), true);
    };
    $('.t-add').addEventListener('click', () => {
      const codes = $('.t-codes').value.split(/\s+/).filter(Boolean);
      // a code can wrap over several lines: join pieces that don't start with EO1:
      const joined = [];
      codes.forEach(c => { if (/^EO1:/.test(c) || !joined.length) joined.push(c); else joined[joined.length - 1] += c; });
      const tot = { added: 0, updated: 0 }, errors = [];
      joined.forEach(c => { try { const r = importStudents(parseCode(c)); tot.added += r.added; tot.updated += r.updated; } catch (e) { errors.push(e.message); } });
      report(tot, errors);
    });
    $('.t-files').addEventListener('change', async e => {
      const tot = { added: 0, updated: 0 }, errors = [];
      for (const f of e.target.files) {
        try { const r = importStudents(JSON.parse(await f.text())); tot.added += r.added; tot.updated += r.updated; }
        catch (err) { errors.push(`${f.name}: ${err instanceof SyntaxError ? 'not a backup file.' : err.message}`); }
      }
      report(tot, errors);
    });

    /* --- homework builder --- */
    const boxes = () => [...app.querySelectorAll('.t-pick input[type=checkbox]')];
    const paintCounts = () => {
      const on = boxes().filter(b => b.checked);
      $('.t-picked').textContent = `${on.length} picked`;
      app.querySelectorAll('.t-count').forEach(s => { const n = on.filter(b => b.dataset.g === s.dataset.g).length; s.textContent = n ? `(${n})` : ''; });
    };
    boxes().forEach(b => b.addEventListener('change', paintCounts));
    $('.t-make').addEventListener('click', () => {
      const items = boxes().filter(b => b.checked).map(b => b.value);
      const title = $('.t-hw-title').value.trim() || 'Homework';
      if (!items.length) { $('.t-out').innerHTML = '<p class="bad">Pick at least one activity first. 👆</p>'; return; }
      const code = encode({ v: 1, t: title, n: $('.t-hw-note').value.trim(), i: items });
      const c = loadClass();
      c.homework = [{ code, title, created: Date.now() }].concat(c.homework.filter(h => h.code !== code)).slice(0, 30);
      saveClass(c);
      sessionStorage.setItem('eo-track', code);
      rerender();
      const out = app.querySelector('.t-out');
      out.innerHTML = `<p class="good">✅ Homework saved. Send this link to your students:</p>
        <textarea class="me-code-out" rows="2" readonly aria-label="Homework link">${U.esc(linkFor(code))}</textarea>
        <div class="row"><button class="btn primary t-copy" data-code="${code}">📋 Copy link</button><a class="btn" href="#/hw/${code}">👀 Open it</a></div>`;
      out.querySelector('.t-copy').addEventListener('click', copyLink);
      out.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    async function copyLink(e) {
      const b = e.currentTarget, url = linkFor(b.dataset.code);
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch (err) {
        const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select();
        try { ok = document.execCommand('copy'); } catch (err2) {} t.remove();
      }
      b.textContent = ok ? '✅ Copied!' : '⚠️ Copy failed';
      setTimeout(() => { b.textContent = '📋 Copy link'; }, 1800);
    }
    app.querySelectorAll('.t-copy').forEach(b => b.addEventListener('click', copyLink));
    app.querySelectorAll('.t-hw-del').forEach(b => b.addEventListener('click', () => {
      if (!confirm('Delete this homework from your list? Students who have the link can still open it.')) return;
      const c = loadClass(); c.homework = c.homework.filter(h => h.code !== b.dataset.code); saveClass(c); rerender();
    }));
  }

  function detailHTML(p, groups, trackCode) {
    const st = p.data.stars || {};
    const s = summary(p.data);
    const hw = trackCode ? decode(trackCode) : null;
    const map = itemMap();
    const chip = i => {
      const n = st[i.id] || 0;
      return `<a class="t-chip ${isDone(st, i) ? 'done' : n ? 'some' : ''}" href="${i.href}" title="${U.esc(i.title)}">${i.icon || ''} ${U.esc(i.title)}${n ? ` <span class="t-st">${'★'.repeat(n)}</span>` : ''}</a>`;
    };
    const drafts = p.data.writingDrafts || {};
    const writing = EO.writingTasks.filter(t => drafts[t.id] && drafts[t.id].text && drafts[t.id].text.trim());
    return `<div class="t-card">
      <div class="t-card-head">${EO.charSVG(p.avatar, 60)}<div><h3>${U.esc(p.name)}</h3><small class="muted">${U.esc(p.where)} · ⭐ ${s.stars} stars</small></div>
        ${p.idx !== undefined ? '<button class="btn t-del no-print">🗑️ Remove from class</button>' : ''}</div>
      ${hw ? `<h4>📋 ${U.esc(hw.title)}</h4><div class="t-chips">${hw.items.filter(id => map[id]).map(id => chip(map[id])).join('')}</div>` : ''}
      ${s.certs.length ? `<h4>🏆 Certificates</h4><div class="t-chips">${s.certs.map(c => `<span class="t-chip done">${c.icon} ${U.esc(c.title)}</span>`).join('')}</div>` : ''}
      ${s.stars ? '' : '<p class="muted">No stars yet — nothing to show.</p>'}
      ${groups.map(g => {
        // lesson groups show for the track (kids/adults) the learner uses; quiz/test/writing/game groups only when used
        const any = g.items.some(i => st[i.id]);
        const trackUsed = groups.some(o => o.aud === g.aud && !o.kind && o.items.some(i => st[i.id]));
        if (!any && (g.kind || !trackUsed)) return '';
        return `<h4>${U.esc(g.name)} <small class="muted">${g.items.filter(i => isDone(st, i)).length}/${g.items.length}</small></h4><div class="t-chips">${g.items.map(chip).join('')}</div>`;
      }).join('')}
      ${writing.length ? `<h4>✍️ Their writing</h4>${writing.map(t => {
        const d = drafts[t.id];
        const r = EO.writing.check(d.text, t, { subject: d.subject });
        return `<details class="t-writing"><summary>${t.icon} ${U.esc(t.title)} — ${r.words} words ${U.starsHTML(st['write-' + t.id] || 0)}</summary>
          ${d.subject ? `<p><b>Subject:</b> ${U.esc(d.subject)}</p>` : ''}
          <div class="t-text">${U.esc(d.text).replace(/\n/g, '<br>')}</div>
          <p class="muted small">Automatic check: ${r.checks.filter(c => c.ok).length}/${r.checks.length} checklist items · ${r.issues.length} suggestion${r.issues.length === 1 ? '' : 's'}${r.issues.length ? ': ' + r.issues.slice(0, 4).map(i => `“${U.esc(i.find)}” → ${U.esc(i.fix)}`).join(', ') : ''}</p>
        </details>`;
      }).join('')}` : ''}
    </div>`;
  }

  /* ---------------- HOMEWORK PAGE (student side) ---------------- */
  function homeworkPage(app, code, crumbsHTML) {
    const hw = decode(code);
    if (!hw) {
      app.innerHTML = `${crumbsHTML}<div class="center">${EO.charSays('rory', 'Hmm, this homework link is not complete. Ask your teacher to send it again.', 100)}<a class="btn primary big" href="#/">Go home</a></div>`;
      return;
    }
    const map = itemMap();
    const items = hw.items.map(id => map[id]).filter(Boolean);
    const missing = hw.items.length - items.length;
    const st = id => EO.progress.stars(id);
    const done = items.filter(i => st(i.id) >= (i.min || 1)).length;
    const all = items.length && done === items.length;
    const pinned = (EO.progress.get('homework') || []).some(h => h.code === code);
    const me = EO.progress.profile();

    app.innerHTML = `
      ${crumbsHTML}
      <div class="me-head">
        ${EO.charSVG(all ? 'rory' : 'zara', 90, all ? 'jump' : 'bob')}
        <div><p class="muted small">📋 Homework for ${U.esc(me.name)}</p><h1>${U.esc(hw.title)}</h1>
          ${hw.note ? `<p class="t-note">💬 ${U.esc(hw.note)}</p>` : ''}</div>
      </div>
      <div class="t-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${done}">
        <span style="width:${items.length ? 100 * done / items.length : 0}%"></span><b>${done} of ${items.length} done</b></div>
      <div class="hw-list">${items.map(i => {
        const n = st(i.id), ok = n >= (i.min || 1);
        return `<a class="lesson-card hw-item ${ok ? 'done' : ''}" href="${i.href}">
          <span class="l-ico">${ok ? '✅' : i.icon || '⬜'}</span>
          <span class="l-info"><strong>${U.esc(i.title)}</strong><small>${ok ? 'Done!' : n ? 'Try again for more stars' : 'Not started'}${i.min > 1 ? ' · pass with 2 stars' : ''}</small></span>
          ${U.starsHTML(n)}</a>`;
      }).join('')}</div>
      ${missing ? `<p class="muted small">${missing} activit${missing === 1 ? 'y is' : 'ies are'} not on this version of the site.</p>` : ''}
      <div class="row center gap-top">
        <button class="btn hw-pin">${pinned ? '📌 On my home page ✓' : '📌 Keep it on my home page'}</button>
        <a class="btn" href="#/me">👤 Not ${U.esc(me.name)}? Switch learner</a>
      </div>
      <section class="l-section hw-send ${all ? 'all' : ''}">
        <h2>${all ? '🎉 All done! Send your work to your teacher' : '📤 Send your work to your teacher'}</h2>
        <p class="muted">Copy your code and send it to your teacher (by email or chat). It has your stars and your writing.</p>
        <div class="row"><button class="btn primary hw-code">📋 Copy my code</button><button class="btn hw-file">💾 Save as a file</button></div>
        <textarea class="me-code-out" rows="3" readonly hidden aria-label="My code"></textarea>
        <p class="me-msg hw-msg" aria-live="polite"></p>
      </section>`;

    if (all && !sessionStorage.getItem('eo-hw-cheer-' + code)) {
      sessionStorage.setItem('eo-hw-cheer-' + code, '1');
      EO.sfx.win(); U.confetti(); EO.speech.say('Hooray! You finished your homework!');
    }
    app.querySelector('.hw-pin').addEventListener('click', e => {
      const list = (EO.progress.get('homework') || []).filter(h => h.code !== code);
      if (!pinned) list.unshift({ code, title: hw.title, added: Date.now() });
      EO.progress.set('homework', list.slice(0, 10));
      homeworkPage(app, code, crumbsHTML);
    });
    app.querySelector('.hw-code').addEventListener('click', async () => {
      const out = app.querySelector('.me-code-out');
      out.hidden = false; out.value = EO.progress.transferCode(true); out.select();
      let ok = false;
      try { await navigator.clipboard.writeText(out.value); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) {} }
      app.querySelector('.hw-msg').textContent = ok ? '✅ Copied! Now paste it in a message to your teacher.' : '👆 Select the code above and copy it.';
    });
    app.querySelector('.hw-file').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(EO.progress.exportAll(true), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `english-online-${me.name.replace(/[^\w-]+/g, '-').toLowerCase() || 'student'}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      app.querySelector('.hw-msg').textContent = '✅ File saved. Attach it to an email to your teacher.';
    });
  }

  /** Pinned homework cards for the home page ('' when there is none). */
  function homeTiles() {
    const list = EO.progress.get('homework') || [];
    if (!list.length) return '';
    const map = itemMap();
    return `<section><h2 class="section-title">📋 My homework</h2><div class="lesson-grid">${list.map(h => {
      const d = decode(h.code);
      if (!d) return '';
      const items = d.items.map(id => map[id]).filter(Boolean);
      const done = items.filter(i => EO.progress.stars(i.id) >= (i.min || 1)).length;
      return `<a class="lesson-card hw-item ${done === items.length ? 'done' : ''}" href="#/hw/${h.code}">
        <span class="l-ico">${done === items.length ? '✅' : '📋'}</span>
        <span class="l-info"><strong>${U.esc(d.title)}</strong><small>${done} of ${items.length} done</small></span></a>`;
    }).join('')}</div></section>`;
  }

  return { page, homeworkPage, homeTiles, catalog, encode, decode, summary, importStudents };
})();
