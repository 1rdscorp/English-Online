/*
 * Verb Lab — a verb reference for adult learners.
 *   #/verbs            all verbs (search, filter irregular / regular, print)
 *   #/verbs/<verb>     open one verb's conjugation tables
 * Data and conjugation rules: js/data/verbs.js
 */
window.EO = window.EO || {};

EO.verbLab = (function () {
  const U = EO.util;
  const forms = arr => arr.map(U.esc).join(' / ');

  function page(app, crumbs, selected) {
    const V = EO.verbs;
    let filter = 'all', query = '', mode = 'pos', current = selected && V.find(selected) ? selected : null;

    app.innerHTML = `${crumbs}
      <div class="intro-card no-print">
        <h1>🧪 Verb Lab</h1>
        <p>Look up any common verb: its past forms, its <b>-ing</b> form, and full tables for every tense — positive, negative and questions. American spellings and forms are used (traveled, gotten, learned).</p>
        <div class="row"><a class="btn primary" href="#/games/verb-lab">🎮 Practice irregular verbs</a><button class="btn vl-print">🖨️ Print the verb list</button></div>
      </div>
      <div class="vl-panel" aria-live="polite"></div>
      <div class="vl-tools no-print">
        <input class="vl-search" type="search" placeholder="🔎 Find a verb… (e.g. go, bought, written)" aria-label="Find a verb">
        <div class="vl-filter" role="group" aria-label="Filter">
          <button class="btn on" data-f="all">All</button><button class="btn" data-f="irr">Irregular</button><button class="btn" data-f="reg">Regular</button>
        </div>
      </div>
      <h2 class="print-only">Common American English Verbs</h2>
      <table class="grammar wide vl-table">
        <thead><tr><th>Base form</th><th>Past simple</th><th>Past participle</th><th>-ing form</th><th class="vl-mean">Meaning</th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="muted small center">${V.list.length} verbs · ${V.irregular.length} irregular · 🇺🇸 = an American English note</p>`;

    const tbody = app.querySelector('.vl-table tbody');
    const panel = app.querySelector('.vl-panel');

    function rows() {
      const q = query.trim().toLowerCase();
      const shown = V.list.filter(v => (filter === 'all' || (filter === 'irr') === v.irregular) &&
        (!q || [v.base, v.ing, v.s].concat(v.past, v.pp).some(f => f.toLowerCase().startsWith(q))));
      tbody.innerHTML = shown.map(v => `
        <tr class="vl-row ${v.irregular ? 'irr' : ''} ${v.base === current ? 'sel' : ''}" data-v="${U.esc(v.base)}" tabindex="0">
          <td><b>${U.esc(v.base)}</b>${v.note ? ' <span title="American English note">🇺🇸</span>' : ''}</td>
          <td>${forms(v.past)}</td><td>${forms(v.pp)}</td><td>${U.esc(v.ing)}</td><td class="vl-mean">${U.esc(v.meaning)}</td>
        </tr>`).join('') || '<tr><td colspan="5" class="center muted">No verb found. Try another word.</td></tr>';
      tbody.querySelectorAll('.vl-row').forEach(r => {
        const open = () => { show(r.dataset.v); panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        r.addEventListener('click', open);
        r.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
      });
    }

    function show(base) {
      current = base;
      const v = V.find(base);
      if (!v) { panel.innerHTML = ''; return; }
      try { history.replaceState(null, '', '#/verbs/' + encodeURIComponent(base)); } catch (e) {}
      tbody.querySelectorAll('.vl-row').forEach(r => r.classList.toggle('sel', r.dataset.v === base));
      const tables = V.conjugate(v, mode);
      panel.innerHTML = `
        <section class="l-section vl-card">
          <div class="vl-head">
            <h2>to ${U.esc(v.base)} <small class="muted">— ${U.esc(v.meaning)}</small></h2>
            <button class="btn no-print vl-close" aria-label="Close">✕</button>
          </div>
          <div class="vl-forms">
            ${[['Base', [v.base]], ['He / she / it', [v.s]], ['Past', v.past], ['Past participle', v.pp], ['-ing', [v.ing]]].map(([label, f]) =>
              `<button class="vl-form" data-say="${U.esc(f.join(', '))}"${v.base === 'read' && /^Past/.test(label) ? ' data-clip="audio/adults/verbs/read-past.mp3"' : ''}><small>${label}</small><b>${forms(f)}</b> <span class="spk">🔊</span></button>`).join('')}
          </div>
          ${v.note ? `<p class="vl-note">${U.esc(v.note)}</p>` : ''}
          <div class="vl-modes no-print" role="group" aria-label="Sentence type">
            ${[['pos', '➕ Positive'], ['neg', '➖ Negative'], ['q', '❓ Questions']].map(([m, t]) => `<button class="btn ${m === mode ? 'on' : ''}" data-m="${m}">${t}</button>`).join('')}
          </div>
          <div class="vl-tenses">${tables.map(t => `
            <div class="vl-tense"><h3>${U.esc(t.name)}</h3><small class="muted">${U.esc(t.use)}</small>
              <ul>${t.rows.map(r => `<li data-say="${U.esc(r)}">${U.esc(r)}</li>`).join('')}</ul></div>`).join('')}</div>
        </section>`;
      panel.querySelectorAll('[data-say]').forEach(el => el.addEventListener('click', () => EO.speech.say(el.dataset.say.replace('he / she / it', 'she'), { clip: el.dataset.clip })));
      panel.querySelectorAll('.vl-modes .btn').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; show(current); }));
      panel.querySelector('.vl-close').addEventListener('click', () => {
        current = null; panel.innerHTML = '';
        try { history.replaceState(null, '', '#/verbs'); } catch (e) {}
        tbody.querySelectorAll('.vl-row').forEach(r => r.classList.remove('sel'));
      });
    }

    app.querySelector('.vl-search').addEventListener('input', e => { query = e.target.value; rows(); });
    app.querySelectorAll('.vl-filter .btn').forEach(b => b.addEventListener('click', () => {
      filter = b.dataset.f;
      app.querySelectorAll('.vl-filter .btn').forEach(x => x.classList.toggle('on', x === b));
      rows();
    }));
    app.querySelector('.vl-print').addEventListener('click', () => window.print());
    rows();
    if (current) show(current);
  }

  return { page };
})();
