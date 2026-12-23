/*
 * Verb Lab — irregular verb practice for adults.
 *   Forms mode: see the base form, type the past simple and the past participle (10 verbs).
 *   Speed mode: 60 seconds of quick multiple choice ("past of buy?").
 * Verb data: js/data/verbs.js (American forms: gotten, dove, proven…).
 */
(function () {
  const ROUND = 10, SPEED_SECONDS = 60;

  function mount(container) {
    EO.voiceFor = 'adults';
    const U = EO.util, V = EO.verbs;
    let timer = null, alive = true, mode = 'forms';

    const norm = s => String(s).toLowerCase().replace(/[^a-z]/g, '');
    const accepts = (list, typed) => list.some(f => norm(f) === norm(typed));
    const forms = arr => arr.join(' / ');
    // bring the game card back into view (the start screen is taller, so the page may be scrolled down)
    const toTop = () => { const y = container.getBoundingClientRect().top + window.scrollY - 80; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y)); };
    const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
    const refreshStars = () => { const el = document.getElementById('star-count'); if (el) el.textContent = EO.progress.totalStars(); };

    function startScreen() {
      stopTimer();
      container.innerHTML = `
        <div class="sb-start vl-game">
          ${EO.charSVG('max', 120, 'bob')}
          <h2>Welcome to the Verb Lab! 🧪</h2>
          <p>English has about 100 common <b>irregular verbs</b> — verbs that don’t add <b>-ed</b> in the past (go → went → gone). Practice them here.</p>
          <div class="vl-pick">
            <button class="vl-mode ${mode === 'forms' ? 'on' : ''}" data-m="forms"><b>✍️ Forms</b><small>Type the past simple and past participle. ${ROUND} verbs.</small></button>
            <button class="vl-mode ${mode === 'speed' ? 'on' : ''}" data-m="speed"><b>⚡ Speed</b><small>Pick the right form. ${SPEED_SECONDS} seconds — how many can you get?</small></button>
          </div>
          <button class="btn primary big vl-go">▶ Start</button>
          <p class="muted small">Best speed score: <b>${EO.progress.best('verb-lab-speed')}</b> · <a href="#/verbs">📖 Open the verb list</a></p>
        </div>`;
      container.querySelectorAll('.vl-mode').forEach(b => b.addEventListener('click', () => {
        mode = b.dataset.m;
        container.querySelectorAll('.vl-mode').forEach(x => x.classList.toggle('on', x === b));
      }));
      container.querySelector('.vl-go').addEventListener('click', () => (mode === 'forms' ? formsGame() : speedGame()));
    }

    /* ---------------- Forms ---------------- */
    function formsGame() {
      // skip verbs whose three forms are all the same (cut, put…) — too easy to type
      const pool = V.irregular.filter(v => !(v.past[0] === v.base && v.pp[0] === v.base));
      const verbs = U.sample(pool, ROUND);
      let idx = 0, right = 0, half = 0;

      function show() {
        const v = verbs[idx];
        container.innerHTML = `
          <div class="sb-game vl-game">
            <div class="sb-top"><span>Verb ${idx + 1} of ${verbs.length}</span><span>✅ ${right}</span></div>
            <div class="vl-q">
              <button class="vl-base" title="Listen">to <b>${U.esc(v.base)}</b> 🔊</button>
              <p class="muted">${U.esc(v.meaning)}</p>
            </div>
            <form class="vl-inputs" autocomplete="off">
              <label>Past simple<input class="vl-in" name="past" autocapitalize="off" spellcheck="false" placeholder="yesterday I…"></label>
              <label>Past participle<input class="vl-in" name="pp" autocapitalize="off" spellcheck="false" placeholder="I have…"></label>
              <button class="btn primary big vl-check">Check</button>
            </form>
            <div class="vl-msg" aria-live="polite"></div>
          </div>`;
        const say = () => EO.speech.say(v.base);
        container.querySelector('.vl-base').addEventListener('click', say);
        say();
        const form = container.querySelector('.vl-inputs');
        const [inPast, inPP] = form.querySelectorAll('input');
        toTop();
        inPast.focus({ preventScroll: true });
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (form.dataset.done) return;
          if (!inPast.value.trim() || !inPP.value.trim()) { (inPast.value.trim() ? inPP : inPast).focus(); return; }
          form.dataset.done = '1';
          const okPast = accepts(v.past, inPast.value), okPP = accepts(v.pp, inPP.value);
          inPast.classList.add(okPast ? 'ok' : 'bad');
          inPP.classList.add(okPP ? 'ok' : 'bad');
          inPast.disabled = inPP.disabled = true;
          if (okPast && okPP) { right++; EO.sfx.good(); } else { if (okPast || okPP) half++; EO.sfx.bad(); }
          EO.speech.say(`${v.base}, ${v.past[0]}, ${v.pp[0]}`);
          const msg = container.querySelector('.vl-msg');
          msg.innerHTML = `<p class="${okPast && okPP ? 'good' : 'bad'}">${okPast && okPP ? '✅ Correct!' : '❌ Not quite.'}
              <b>${U.esc(v.base)} → ${U.esc(forms(v.past))} → ${U.esc(forms(v.pp))}</b></p>
            ${v.note ? `<p class="vl-note">${U.esc(v.note)}</p>` : ''}
            <button class="btn primary vl-next">${idx + 1 < verbs.length ? 'Next verb →' : 'See my score'}</button>`;
          const next = msg.querySelector('.vl-next');
          next.focus();
          next.addEventListener('click', () => { idx++; if (idx < verbs.length) show(); else finish(); });
          container.querySelector('.vl-check').disabled = true;
        });
      }

      function finish() {
        const stars = right >= 9 ? 3 : right >= 6 ? 2 : 1;
        results(stars, `Both forms right: <b>${right}</b> of <b>${verbs.length}</b>${half ? ` · one form right: <b>${half}</b>` : ''}`,
          verbs, formsGame);
      }
      show();
    }

    /* ---------------- Speed ---------------- */
    function speedGame() {
      let left = SPEED_SECONDS, score = 0, asked = 0, missed = [];
      container.innerHTML = `
        <div class="sb-game vl-game">
          <div class="sb-top"><span class="vl-time">⏱️ ${left}s</span><span class="vl-score">✅ 0</span></div>
          <div class="vl-bar"><i style="width:100%"></i></div>
          <div class="vl-speed"></div>
        </div>`;
      toTop();
      const box = container.querySelector('.vl-speed');
      const tEl = container.querySelector('.vl-time'), sEl = container.querySelector('.vl-score'), bar = container.querySelector('.vl-bar i');

      function question() {
        const v = U.sample(V.irregular, 1)[0];
        const askPP = Math.random() < 0.5 && v.pp[0] !== v.past[0];
        const answer = askPP ? v.pp[0] : v.past[0];
        const wrong = new Set();
        const regular = V.regularPast(v.base);
        if (![...v.past, ...v.pp].includes(regular)) wrong.add(regular);
        const other = askPP ? v.past[0] : v.pp[0];
        if (other !== answer) wrong.add(other);
        if (v.base !== answer) wrong.add(v.base);
        while (wrong.size < 3) {
          const r = U.sample(V.irregular, 1)[0];
          const f = Math.random() < 0.5 ? r.past[0] : r.pp[0];
          if (f !== answer) wrong.add(f);
        }
        const opts = U.shuffle([answer, ...U.shuffle([...wrong]).slice(0, 3)]);
        asked++;
        box.innerHTML = `
          <p class="vl-ask">${askPP ? 'Past participle' : 'Past simple'} of <b>${U.esc(v.base)}</b>?</p>
          <p class="muted small">${askPP ? `I have ___ …` : `Yesterday I ___ …`}</p>
          <div class="vl-opts">${opts.map(o => `<button class="btn big vl-opt" data-o="${U.esc(o)}">${U.esc(o)}</button>`).join('')}</div>`;
        box.querySelectorAll('.vl-opt').forEach(b => b.addEventListener('click', () => {
          if (!alive || left <= 0 || box.dataset.lock) return;
          const ok = b.dataset.o === answer;
          b.classList.add(ok ? 'ok' : 'bad');
          if (ok) { score++; EO.sfx.good(); }
          else {
            EO.sfx.bad();
            box.querySelector(`.vl-opt[data-o="${CSS.escape(answer)}"]`).classList.add('ok');
            if (!missed.includes(v)) missed.push(v);
          }
          sEl.textContent = `✅ ${score}`;
          box.dataset.lock = '1';
          setTimeout(() => { if (alive && left > 0) { delete box.dataset.lock; question(); } }, ok ? 350 : 1100);
        }));
      }

      timer = setInterval(() => {
        left--;
        tEl.textContent = `⏱️ ${left}s`;
        bar.style.width = (left / SPEED_SECONDS * 100) + '%';
        if (left <= 10) tEl.classList.add('bad');
        if (left <= 0) {
          stopTimer();
          const stars = score >= 20 ? 3 : score >= 12 ? 2 : 1;
          EO.progress.setBest('verb-lab-speed', score);
          results(stars, `Correct answers: <b>${score}</b> (of ${asked}) · Best: <b>${EO.progress.best('verb-lab-speed')}</b>`,
            missed, speedGame, missed.length ? 'Review the verbs you missed:' : '');
        }
      }, 1000);
      question();
    }

    /* ---------------- results ---------------- */
    function results(stars, line, verbs, again, reviewTitle = 'The verbs in this round:') {
      if (stars > EO.progress.stars('game-verb-lab')) EO.progress.setStars('game-verb-lab', stars);
      if (stars >= 2) { EO.sfx.win(); U.confetti(); } else EO.sfx.good();
      container.innerHTML = `
        <div class="exercise results vl-game">
          ${EO.charSVG('max', 110, 'jump')}
          <h2>${stars === 3 ? '🏆 Verb master!' : stars === 2 ? 'Great work!' : 'Good practice!'}</h2>
          <div class="big-stars">${U.starsHTML(stars)}</div>
          <p class="score">${line}</p>
          ${verbs.length && reviewTitle ? `<p><b>${reviewTitle}</b></p>
          <table class="grammar vl-review"><tr><th>Base</th><th>Past</th><th>Past participle</th></tr>
            ${verbs.map(v => `<tr><td><a href="#/verbs/${encodeURIComponent(v.base)}">${U.esc(v.base)}</a></td><td>${U.esc(forms(v.past))}</td><td>${U.esc(forms(v.pp))}</td></tr>`).join('')}</table>` : ''}
          <div class="row center">
            <button class="btn primary big again">↻ Play again</button>
            <button class="btn big change">Change mode</button>
          </div>
        </div>`;
      container.querySelector('.again').addEventListener('click', again);
      container.querySelector('.change').addEventListener('click', startScreen);
      refreshStars();
      toTop();
      if (EO.certs) EO.certs.announce(container.querySelector('.results'));
    }

    startScreen();
    return function destroy() { alive = false; stopTimer(); };
  }

  EO.registerGame({
    id: 'verb-lab',
    title: 'Verb Lab',
    icon: '🧪',
    audience: 'adults',
    character: 'max',
    description: 'Master irregular verbs: type the past forms, or race the clock in Speed mode.',
    mount
  });
})();
