/*
 * "ME" PAGE (#/me) — learners on this device, backups, moving progress to another device,
 * and installing the site as an app (works offline).
 */
window.EO = window.EO || {};

/* Remember the browser's "install app" prompt so a button can show it later. */
EO.install = { prompt: null, installed: false };
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); EO.install.prompt = e; document.body.classList.add('can-install'); });
window.addEventListener('appinstalled', () => { EO.install.installed = true; EO.install.prompt = null; document.body.classList.remove('can-install'); });

EO.mePage = (function () {
  const U = EO.util, P = EO.progress;
  const AVATARS = Object.keys(EO.characters);

  function page(app, crumbsHTML, onChange) {
    const cur = P.profile();
    const list = P.profiles();
    const standalone = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    app.innerHTML = `${crumbsHTML}
      <div class="me-head">
        ${EO.charSVG(cur.avatar, 110, 'bob')}
        <div>
          <h1>Hi, ${U.esc(cur.name)}!</h1>
          <p class="muted">⭐ ${P.totalStars()} stars · 🏆 ${EO.certs ? EO.certs.list().filter(c => EO.certs.status(c).earned).length : 0} certificates</p>
          <div class="row"><a class="btn" href="#/certificates">🏆 My certificates</a><a class="btn" href="#/writing">✍️ Writing Studio</a></div>
        </div>
      </div>

      <section class="l-section">
        <h2>👤 My name and character</h2>
        <form class="me-edit row">
          <input class="me-name" maxlength="40" value="${U.esc(cur.name)}" aria-label="Name">
          <button class="btn primary">Save</button>
        </form>
        <div class="me-avatars" role="group" aria-label="Choose a character">${AVATARS.map(a => `
          <button class="me-av ${a === cur.avatar ? 'on' : ''}" data-av="${a}" title="${U.esc(EO.characters[a].name)}">${EO.charSVG(a, 64)}</button>`).join('')}</div>
      </section>

      <section class="l-section">
        <h2>👨‍👩‍👧 Learners on this device</h2>
        <p class="muted">Each learner has their own stars, certificates and writing. Great for families and classrooms!</p>
        <div class="me-list">${list.map(p => `
          <div class="me-row ${p.id === cur.id ? 'on' : ''}">
            ${EO.charSVG(p.avatar, 48)}
            <span class="me-who"><b>${U.esc(p.name)}</b><small>⭐ ${p.stars}</small></span>
            ${p.id === cur.id ? '<span class="tag">Playing now</span>' : `<button class="btn primary me-switch" data-id="${p.id}">Switch</button>`}
            ${list.length > 1 ? `<button class="btn me-del" data-id="${p.id}" data-name="${U.esc(p.name)}" aria-label="Remove ${U.esc(p.name)}">🗑️</button>` : ''}
          </div>`).join('')}</div>
        <form class="me-add row">
          <input class="me-new" maxlength="40" placeholder="New learner’s name" aria-label="New learner’s name" required>
          <button class="btn">➕ Add a learner</button>
        </form>
      </section>

      <section class="l-section">
        <h2>📲 Move my progress to another device</h2>
        <p class="muted">Progress is saved in this browser only. To use another phone, tablet or computer, copy a <b>transfer code</b> here and paste it there — or save a backup file.</p>
        <div class="me-cols">
          <div>
            <h3>1. On this device</h3>
            <label class="me-check"><input type="checkbox" class="me-only"> Only ${U.esc(cur.name)} (not all learners)</label>
            <div class="row"><button class="btn primary me-code">📋 Copy transfer code</button><button class="btn me-file">💾 Download backup file</button></div>
            <textarea class="me-code-out" rows="3" readonly hidden aria-label="Transfer code"></textarea>
          </div>
          <div>
            <h3>2. On the other device</h3>
            <textarea class="me-code-in" rows="3" placeholder="Paste the code here (it starts with EO1:)" aria-label="Paste a transfer code"></textarea>
            <div class="row"><button class="btn primary me-import">📥 Load the code</button>
              <label class="btn me-upload">📂 Open a backup file<input type="file" accept=".json,application/json" hidden></label></div>
          </div>
        </div>
        <p class="me-msg" aria-live="polite"></p>
      </section>

      <section class="l-section">
        <h2>📴 Use it offline — install the app</h2>
        ${standalone ? '<p>✅ You are using the installed app. Lessons, quizzes and games work without the internet.</p>' : `
        <p>Install English Online on your phone, tablet or computer. It opens like an app and works <b>without the internet</b> (videos and some voices need a connection).</p>
        <button class="btn primary big me-install">⬇️ Install the app</button>
        <ul class="me-how">
          <li><b>Chrome / Edge (Android, Windows, Mac):</b> press the button above, or the install icon in the address bar.</li>
          <li><b>iPhone / iPad (Safari):</b> tap <b>Share</b> <span aria-hidden="true">⬆️</span>, then <b>Add to Home Screen</b>.${ios ? ' ← that’s you!' : ''}</li>
        </ul>`}
        <p class="muted small me-offline"></p>
        <h3>🔊 Sounds without the internet</h3>
        <p>Every recording you play is saved on this device. To have <b>all</b> of them (about 120 MB), save them once on Wi-Fi. Without a saved recording, the lesson uses your device’s own voice.</p>
        <button class="btn me-sounds">⬇️ Save all sounds</button>
        <p class="muted small me-sounds-msg" role="status"></p>
      </section>`;

    const msg = t => { app.querySelector('.me-msg').innerHTML = t; };
    const refresh = () => { if (onChange) onChange(); page(app, crumbsHTML, onChange); };

    app.querySelector('.me-edit').addEventListener('submit', e => {
      e.preventDefault();
      const name = app.querySelector('.me-name').value.trim();
      if (name) { P.updateProfile(cur.id, { name }); refresh(); }
    });
    app.querySelectorAll('.me-av').forEach(b => b.addEventListener('click', () => { P.updateProfile(cur.id, { avatar: b.dataset.av }); EO.sfx.pop(); refresh(); }));
    app.querySelectorAll('.me-switch').forEach(b => b.addEventListener('click', () => { P.switchProfile(b.dataset.id); EO.sfx.good(); refresh(); }));
    app.querySelectorAll('.me-del').forEach(b => b.addEventListener('click', () => {
      if (confirm(`Remove ${b.dataset.name} and all of their stars from this device? This can’t be undone.`)) { P.removeProfile(b.dataset.id); refresh(); }
    }));
    app.querySelector('.me-add').addEventListener('submit', e => {
      e.preventDefault();
      const name = app.querySelector('.me-new').value.trim();
      if (!name) return;
      const p = P.addProfile(name, AVATARS[P.profiles().length % AVATARS.length]);
      P.switchProfile(p.id); EO.sfx.win(); refresh();
    });

    const only = () => app.querySelector('.me-only').checked;
    app.querySelector('.me-code').addEventListener('click', async () => {
      const out = app.querySelector('.me-code-out');
      out.hidden = false; out.value = P.transferCode(only()); out.select();
      let copied = false;
      try { await navigator.clipboard.writeText(out.value); copied = true; } catch (e) { try { copied = document.execCommand('copy'); } catch (e2) {} }
      msg(copied ? '✅ Code copied! Paste it on the other device (by email or a message to yourself).' : '👆 Select the code above and copy it.');
    });
    app.querySelector('.me-file').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(P.exportAll(only()), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `english-online-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      msg('✅ Backup file saved. Keep it somewhere safe.');
    });
    const done = r => {
      const txt = `✅ Done! ${r.added} learner${r.added === 1 ? '' : 's'} added${r.merged ? `, ${r.merged} updated (best stars kept)` : ''}.`;
      if (onChange) onChange();
      page(app, crumbsHTML, onChange);
      msg(txt);
    };
    app.querySelector('.me-import').addEventListener('click', () => {
      try { done(P.fromCode(app.querySelector('.me-code-in').value)); } catch (e) { msg('⚠️ ' + U.esc(e.message)); }
    });
    app.querySelector('.me-upload input').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { done(P.importAll(JSON.parse(r.result))); } catch (err) { msg('⚠️ ' + U.esc(err.message || 'This file could not be read.')); } };
      r.readAsText(f);
    });
    const inst = app.querySelector('.me-install');
    if (inst) inst.addEventListener('click', async () => {
      if (EO.install.prompt) {
        EO.install.prompt.prompt();
        try { await EO.install.prompt.userChoice; } catch (e) {}
        EO.install.prompt = null;
      } else {
        msg('');
        inst.insertAdjacentHTML('afterend', '<p class="me-msg">👉 Use your browser’s menu: <b>Install app</b> or <b>Add to Home Screen</b>. (The install button works on a website address like https://…, not on a file opened from your computer.)</p>');
        inst.disabled = true;
      }
    });
    const snd = app.querySelector('.me-sounds');
    if (!('caches' in window) || !/^https?:$/.test(location.protocol)) {
      snd.disabled = true;
      app.querySelector('.me-sounds-msg').textContent = 'This needs the site to be opened from a web address (https://…).';
    } else snd.addEventListener('click', saveSounds);
    if (saving) showSaving();
    const off = app.querySelector('.me-offline');
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) off.textContent = '✅ Offline copy is ready on this device.';
    else if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) off.textContent = 'Offline mode needs the site to be opened from a web address (https://…).';
    else off.textContent = 'Preparing the offline copy… it will be ready the next time you open the site.';
  }

  /* Save every recording, a few at a time: asking for all of them at once makes the server refuse (429).
     It goes on while other pages of the site are open, and a second press continues where it stopped. */
  let saving = null;
  function showSaving() {
    const b = document.querySelector('.me-sounds'), m = document.querySelector('.me-sounds-msg');
    if (!b || !saving) return;
    b.disabled = !saving.over;
    m.textContent = !saving.over ? `Saving… ${saving.done} of ${saving.all}. Keep the site open; you can use other pages.`
      : saving.failed ? `Saved ${saving.done} of ${saving.all}. Press the button again to save the rest.` : `✅ All ${saving.all} recordings are saved on this device.`;
  }
  async function saveSounds() {
    if (saving && !saving.over) return;
    const list = EO.audioClipList(), wait = ms => new Promise(r => setTimeout(r, ms));
    saving = { all: list.length, done: 0, failed: 0, over: false };
    showSaving();
    try {
      const cache = await caches.open('eo-sounds'), have = new Set((await cache.keys()).map(r => r.url));
      const todo = list.filter(f => !have.has(new URL(f, document.baseURI).href));
      saving.done = list.length - todo.length;
      const worker = async () => {
        while (todo.length && saving.failed < 20) {
          const url = new URL(todo.shift(), document.baseURI).href;
          let ok = false;
          for (let i = 0; i < 4 && !ok; i++) {
            try {
              const res = await fetch(url);
              if (res.status === 200) { await cache.put(url, res); ok = true; }
              else await wait(res.status === 429 ? 10000 : 1000);
            } catch (e) { await wait(2000); }
          }
          if (ok) saving.done++; else saving.failed++;
          showSaving();
          await wait(200);
        }
      };
      await Promise.all([1, 2, 3, 4].map(worker));
      if (saving.done < saving.all) saving.failed = saving.all - saving.done;
    } catch (e) { saving.failed = 1; }
    saving.over = true;
    showSaving();
  }

  return { page };
})();
