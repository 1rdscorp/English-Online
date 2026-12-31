/*
 * English Online — core helpers: American English speech, sounds, progress.
 */
window.EO = window.EO || {};

/* ---------- Speech (always American English, en-US) ---------- */
EO.speech = (function () {
  let voice = null;
  const synth = window.speechSynthesis;

  function pickVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    const us = voices.filter(v => /en[-_]US/i.test(v.lang));
    // Prefer natural/high-quality US voices when the browser has them.
    const preferred = us.find(v => /natural|google|samantha|aria|jenny|guy|alex/i.test(v.name));
    voice = preferred || us[0] || voices.find(v => /^en/i.test(v.lang)) || null;
    return voice;
  }
  if (synth) {
    pickVoice();
    synth.onvoiceschanged = pickVoice;
  }

  // Recorded clips (js/data/audio.js) play instead of the browser voice when a phrase has one.
  let clip = null;
  function stopClip() {
    if (!clip) return;
    const c = clip; clip = null;
    c.onended = c.onerror = null;
    try { c.pause(); } catch (e) {}
  }
  function halt() {
    stopClip();
    if (synth) synth.cancel();
  }
  // Only one list (dialogue, song, story) reads at a time. Any other speech, or leaving the page, ends it.
  let endList = null;
  function cancel() {
    if (endList) endList();
    halt();
  }

  function playClip(src, opts) {
    const a = new Audio(src);
    clip = a;
    if (EO.progress.get('slowSpeech')) a.playbackRate = 0.8;
    if (opts.rate) a.playbackRate = Math.min(1.2, Math.max(0.6, opts.rate / 0.9));   // 0.9 is the normal speed of the browser voice
    let done = false;
    const finish = () => { if (done || clip !== a) return; done = true; clip = null; if (opts.onend) opts.onend(); };
    const fallback = () => { if (done || clip !== a) return; done = true; clip = null; synthSay(opts.text, opts); };
    a.onended = finish;
    a.onerror = fallback;
    const p = a.play();
    if (p && p.catch) p.catch(err => { if (err && err.name === 'AbortError') return; fallback(); });
  }

  function synthSay(text, opts) {
    const skip = () => { if (opts.onend) setTimeout(opts.onend, 600); };   // nothing to say: keep a list moving
    if (!synth) return skip();
    // read "Hey → Dear", "he / she / it" and syllables "rab · bit" with short pauses; drop emoji
    text = String(text).replace(/\s*→\s*/g, ', ').replace(/\s+\/\s+/g, ', ').replace(/\s*·\s*/g, ', ')
      .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
      // phonics: "a_e" is read "a, consonant, e"; a blank "c _ t" / "__ip" is read "blank"
      .replace(/\b([aeiou])_e\b/g, '$1, consonant, e').replace(/_+/g, ' blank ').replace(/\s{2,}/g, ' ').trim();
    if (!text) return skip();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    if (voice || pickVoice()) u.voice = voice;
    u.rate = opts.rate || (EO.progress.get('slowSpeech') ? 0.65 : 0.9);
    u.pitch = opts.pitch || 1.05;
    if (opts.onend) u.onend = opts.onend;
    synth.speak(u);
  }

  function say(text, opts) {
    if (!text) return;
    opts = opts || {};
    if (opts.inList) halt(); else cancel();
    // opts.clip names a recording directly; otherwise look the phrase up in js/data/audio.js
    const src = opts.clip || (EO.audioClip && EO.audioClip(text));
    if (src && window.Audio) playClip(src, Object.assign({}, opts, { text }));
    else synthSay(text, opts);
  }

  /**
   * Speak a list of phrases one after another (strings, or { text, clip }). Returns a stop() function.
   * onEach(i) runs as phrase i starts, and onEach(-1) once at the end — also when something else interrupts the list.
   */
  function sayList(list, onEach, gap) {
    cancel();
    let i = 0, over = false, timer = 0;
    function end() {
      if (over) return;
      over = true; clearTimeout(timer);
      if (endList === end) endList = null;
      if (onEach) onEach(-1);
    }
    function next() {
      if (over) return;
      if (i >= list.length) return end();
      if (onEach) onEach(i);
      const item = list[i++];
      say(typeof item === 'string' ? item : item.text, { clip: item.clip, inList: true, onend: () => { if (!over) timer = setTimeout(next, gap || 250); } });
    }
    endList = end;
    next();
    return function stop() { if (!over) { end(); halt(); } };
  }

  return { say, sayList, cancel, supported: !!synth };
})();

/* ---------- Listening (speech recognition, en-US) for "say it" practice ---------- */
EO.listen = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function clean(s) { return String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function dist(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  /** Is what we heard close enough to the target? Forgiving for young learners. */
  function matches(heard, target) {
    const h = clean(heard), t = clean(target);
    if (!h || !t) return false;
    if (h === t || h.includes(t) || (t.length > 6 && t.includes(h) && h.length >= t.length * 0.7)) return true;
    return dist(h, t) <= (t.length <= 4 ? 0 : Math.floor(t.length * 0.25));
  }
  /** Listen once. cb({ ok, heard }) or cb({ error }). */
  function once(target, cb) {
    if (!SR) return cb({ error: 'Speech checking is not available in this browser.' });
    EO.speech.cancel();
    const r = new SR();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5;
    let done = false;
    const finish = res => { if (!done) { done = true; cb(res); } };
    r.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript);
      const hit = alts.find(a => matches(a, target));
      finish({ ok: !!hit, heard: hit || alts[0] || '' });
    };
    r.onerror = e => finish({ error: e.error === 'not-allowed' || e.error === 'service-not-allowed'
      ? 'Please allow the microphone to use voice checking.'
      : e.error === 'no-speech' ? 'I didn’t hear anything. Try again, a little louder!' : 'Oops, the microphone had a problem. Try again.' });
    r.onend = () => finish({ ok: false, heard: '' });
    try { r.start(); } catch (err) { finish({ error: 'The microphone is busy. Try again.' }); }
    setTimeout(() => { try { r.stop(); } catch (e) {} }, 6000);
    // Safety net: some browsers never fire onend without a microphone.
    setTimeout(() => finish({ error: 'I didn’t hear anything. Try again, a little louder!' }), 8000);
  }
  /**
   * Record a longer answer (speaking tasks). Keeps listening for `seconds` (restarting after pauses),
   * calls onText(textSoFar) while the learner speaks, then onDone({ text, error? }).
   * Returns { stop() — finish now and call onDone, cancel() — stop without calling onDone }.
   */
  function record(seconds, onText, onDone) {
    if (!SR) { onDone({ text: '', error: 'Speech checking is not available in this browser.' }); return { stop() {}, cancel() {} }; }
    EO.speech.cancel();
    const r = new SR();
    r.lang = 'en-US'; r.continuous = true; r.interimResults = true;
    let finalText = '', interim = '', done = false, stopped = false, fatal = '';
    const until = Date.now() + seconds * 1000;
    const text = () => (finalText + ' ' + interim).replace(/\s+/g, ' ').trim();
    const end = () => {
      if (done) return;
      done = true; clearTimeout(t1); clearTimeout(t2);
      onDone({ text: text(), error: fatal || (text() ? '' : 'I didn’t hear anything. Check your microphone and try again.') });
    };
    r.onresult = e => {
      interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalText += ' ' + t; else interim += ' ' + t;
      }
      if (!done) onText(text());
    };
    r.onerror = e => {
      if (e.error === 'no-speech' || e.error === 'aborted') return;   // keep going; onend restarts
      fatal = e.error === 'not-allowed' || e.error === 'service-not-allowed'
        ? 'Please allow the microphone to use voice checking.' : 'The microphone had a problem.';
      stopped = true;
    };
    r.onend = () => {
      if (!done && !stopped && Date.now() < until - 500) {         // browsers stop after a pause: listen again
        finalText += interim ? ' ' + interim : ''; interim = '';
        try { r.start(); return; } catch (err) { /* fall through */ }
      }
      end();
    };
    try { r.start(); } catch (err) { fatal = 'The microphone is busy. Try again.'; setTimeout(end, 0); }
    const stop = () => { if (done) return; stopped = true; try { r.stop(); } catch (e) {} t2 = setTimeout(end, 1500); };
    let t2 = 0;
    const t1 = setTimeout(stop, seconds * 1000);
    return { stop, cancel() { done = true; stopped = true; clearTimeout(t1); clearTimeout(t2); try { r.abort(); } catch (e) {} } };
  }
  return { supported: !!SR, once, matches, record };
})();

/* ---------- Little sound effects (Web Audio, no files needed) ---------- */
EO.sfx = (function () {
  let ctx = null;
  function tone(freq, dur, type, delay, vol) {
    if (EO.progress.get('mute')) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      const t = ctx.currentTime + (delay || 0);
      g.gain.setValueAtTime(vol || 0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + dur);
    } catch (e) { /* audio not available */ }
  }
  return {
    good() { tone(660, .12, 'triangle'); tone(880, .18, 'triangle', .1); },
    bad() { tone(220, .25, 'sawtooth', 0, .08); },
    pop() { tone(520, .08, 'sine'); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .2, 'triangle', i * .12)); }
  };
})();

/* ---------- Progress (saved in this browser with localStorage) ----------
 * Each learner has a PROFILE with its own stars, drafts and settings, so a family can share
 * one device. The first profile uses the original key, so older progress is kept.
 *   eo-profiles-v1            { current: 'p1', list: [{ id, name, avatar }] }
 *   eo-progress-v1            data of the first profile ('main')
 *   eo-progress-v1:<id>       data of every other profile
 * Backups: exportAll() / importAll(obj) make a JSON file; transferCode() / fromCode(code) make a
 * text code you can copy to another device. onChange(fn) is a hook for a future cloud sync.
 */
EO.progress = (function () {
  const KEY = 'eo-progress-v1', PKEY = 'eo-profiles-v1', APP = 'english-online';
  const keyOf = id => (id === 'main' ? KEY : KEY + ':' + id);
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const listeners = [];

  let profiles = read(PKEY);
  if (!profiles || !Array.isArray(profiles.list) || !profiles.list.length) {
    const old = read(KEY) || {};
    profiles = { current: 'main', list: [{ id: 'main', name: old.learnerName || 'Learner 1', avatar: 'rory' }] };
    write(PKEY, profiles);
  }
  if (!profiles.list.some(p => p.id === profiles.current)) profiles.current = profiles.list[0].id;
  let data = read(keyOf(profiles.current)) || {};

  function save() { write(keyOf(profiles.current), data); listeners.forEach(fn => { try { fn(data, profile()); } catch (e) {} }); }
  function saveProfiles() { write(PKEY, profiles); }
  const profile = () => profiles.list.find(p => p.id === profiles.current);
  const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const starsOf = d => Object.values((d && d.stars) || {}).reduce((a, b) => a + b, 0);

  /* text code <-> object (UTF-8 safe base64) */
  const toB64 = str => btoa(unescape(encodeURIComponent(str)));
  const fromB64 = b64 => decodeURIComponent(escape(atob(b64)));

  const api = {
    get(k) { return data[k]; },
    set(k, v) { data[k] = v; if (k === 'learnerName' && v) { profile().name = String(v).slice(0, 40); saveProfiles(); } save(); },
    /** Keep the best star count (0–3) for a lesson or quiz id. */
    setStars(id, stars) {
      data.stars = data.stars || {};
      if (!data.stars[id] || stars > data.stars[id]) data.stars[id] = stars;
      save();
    },
    stars(id) { return (data.stars && data.stars[id]) || 0; },
    setBest(id, score) {
      data.best = data.best || {};
      if (!data.best[id] || score > data.best[id]) data.best[id] = score;
      save();
    },
    best(id) { return (data.best && data.best[id]) || 0; },
    totalStars() { return starsOf(data); },
    /** Saved progress of any learner on this device (read-only copy), e.g. for the teacher page. */
    dataOf(id) { return JSON.parse(JSON.stringify(id === profiles.current ? data : (read(keyOf(id)) || {}))); },
    reset() { data = {}; save(); },

    /* ---- profiles ---- */
    profile,
    profiles() { return profiles.list.map(p => Object.assign({ stars: p.id === profiles.current ? starsOf(data) : starsOf(read(keyOf(p.id))) }, p)); },
    addProfile(name, avatar) {
      const p = { id: newId(), name: String(name || 'Learner').slice(0, 40), avatar: avatar || 'rory' };
      profiles.list.push(p); saveProfiles();
      write(keyOf(p.id), { learnerName: p.name });
      return p;
    },
    switchProfile(id) {
      if (!profiles.list.some(p => p.id === id)) return false;
      profiles.current = id; saveProfiles();
      data = read(keyOf(id)) || {};
      return true;
    },
    updateProfile(id, changes) {
      const p = profiles.list.find(x => x.id === id);
      if (!p) return;
      if (changes.name) p.name = String(changes.name).slice(0, 40);
      if (changes.avatar) p.avatar = changes.avatar;
      saveProfiles();
      if (changes.name) {
        if (id === profiles.current) { data.learnerName = p.name; save(); }
        else { const d = read(keyOf(id)) || {}; d.learnerName = p.name; write(keyOf(id), d); }
      }
    },
    removeProfile(id) {
      if (profiles.list.length < 2) return false;
      profiles.list = profiles.list.filter(p => p.id !== id);
      try { localStorage.removeItem(keyOf(id)); } catch (e) {}
      if (profiles.current === id) { profiles.current = profiles.list[0].id; data = read(keyOf(profiles.current)) || {}; }
      saveProfiles();
      return true;
    },

    /* ---- backup & transfer ---- */
    exportAll(onlyCurrent) {
      const list = onlyCurrent ? [profile()] : profiles.list;
      return { app: APP, version: 1, exported: new Date().toISOString(),
        profiles: list.map(p => ({ name: p.name, avatar: p.avatar, data: p.id === profiles.current ? data : (read(keyOf(p.id)) || {}) })) };
    },
    /** Add the learners from a backup. A learner with the same name is updated (best stars are kept). */
    importAll(obj) {
      if (!obj || obj.app !== APP || !Array.isArray(obj.profiles)) throw new Error('This is not an English Online backup.');
      let added = 0, merged = 0;
      obj.profiles.forEach(src => {
        if (!src || typeof src.data !== 'object') return;
        const name = String(src.name || 'Learner').slice(0, 40);
        let p = profiles.list.find(x => x.name.toLowerCase() === name.toLowerCase());
        if (!p) { p = { id: newId(), name, avatar: src.avatar || 'rory' }; profiles.list.push(p); added++; } else merged++;
        const cur = p.id === profiles.current ? data : (read(keyOf(p.id)) || {});
        const out = Object.assign({}, src.data, cur);
        ['stars', 'best'].forEach(k => {
          out[k] = Object.assign({}, src.data[k] || {});
          Object.entries(cur[k] || {}).forEach(([id, v]) => { if (!(out[k][id] >= v)) out[k][id] = v; });
        });
        out.writingDrafts = Object.assign({}, src.data.writingDrafts || {}, cur.writingDrafts || {});
        out.certDates = Object.assign({}, src.data.certDates || {}, cur.certDates || {});
        out.learnerName = name;
        if (p.id === profiles.current) { data = out; save(); } else write(keyOf(p.id), out);
      });
      saveProfiles();
      return { added, merged };
    },
    transferCode(onlyCurrent) { return 'EO1:' + toB64(JSON.stringify(api.exportAll(onlyCurrent))); },
    fromCode(code) {
      const c = String(code || '').trim().replace(/\s+/g, '');
      if (!/^EO1:/.test(c)) throw new Error('The code should start with “EO1:”.');
      let obj;
      try { obj = JSON.parse(fromB64(c.slice(4))); } catch (e) { throw new Error('This code is not complete. Copy the whole code and try again.'); }
      return api.importAll(obj);
    },
    /** Hook for a future cloud sync: fn(data, profile) runs after every save. */
    onChange(fn) { listeners.push(fn); }
  };
  return api;
})();

/* ---------- Small utilities ---------- */
EO.util = {
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  /** shuffle, but never leave the answer already in the right order */
  mixUp(arr) {
    let out = arr;
    for (let i = 0; i < 20 && out.every((x, k) => x === arr[k]); i++) out = EO.util.shuffle(arr);
    return out;
  },
  sample(arr, n) { return EO.util.shuffle(arr).slice(0, n); },
  esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  starsHTML(n, max) {
    max = max || 3;
    let s = '';
    for (let i = 0; i < max; i++) s += `<span class="star ${i < n ? 'on' : ''}">★</span>`;
    return `<span class="stars" aria-label="${n} of ${max} stars">${s}</span>`;
  },
  /** Picture for a vocab item: custom image, inline SVG, or emoji. */
  picHTML(item, cls) {
    if (item.img) return `<img class="pic ${cls || ''}" src="${item.img}" alt="${EO.util.esc(item.word || '')}">`;
    if (item.svg) return `<span class="pic svgpic ${cls || ''}">${item.svg}</span>`;
    return `<span class="pic ${cls || ''}" aria-hidden="true">${item.pic || '❓'}</span>`;
  },
  confetti() {
    const colors = ['#FF6B6B', '#FDCB6E', '#55EFC4', '#74B9FF', '#A29BFE', '#FD79A8'];
    for (let i = 0; i < 60; i++) {
      const d = document.createElement('div');
      d.className = 'confetti';
      d.style.left = Math.random() * 100 + 'vw';
      d.style.background = colors[i % colors.length];
      d.style.animationDelay = Math.random() * .6 + 's';
      d.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 3200);
    }
  }
};

/* ---------- Video slots (for the videos you will record later) ---------- */
/*
 * A lesson's `video` field can be:
 *   - null / missing                → shows a "video coming soon" placeholder
 *   - EO.videoHome + 'kids/colors.mp4' → a video file (any .mp4 address works)
 *   - 'https://www.youtube.com/watch?v=XXXX' or youtu.be link → YouTube embed
 *   - 'https://vimeo.com/123456'    → Vimeo embed
 */
EO.videoHTML = function (video, title, charId) {
  if (!video) {
    return `<div class="video-slot placeholder">
      ${charId ? EO.charSVG(charId, 70) : '<span class="pic" aria-hidden="true">🎬</span>'}
      <div><strong>${charId ? '🎬 ' : ''}Video coming soon!</strong><br><small>A video lesson for “${EO.util.esc(title)}” will appear here.</small></div>
    </div>`;
  }
  let m = video.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) {
    return `<div class="video-slot"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="${EO.util.esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  m = video.match(/vimeo\.com\/(\d+)/);
  if (m) {
    return `<div class="video-slot"><iframe src="https://player.vimeo.com/video/${m[1]}" title="${EO.util.esc(title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  return `<div class="video-slot"><video controls playsinline preload="metadata"${EO.videoPosters && EO.videoPosters[video] ? ` poster="${EO.util.esc(EO.videoPosters[video])}"` : ''} src="${EO.util.esc(video)}"></video></div>`;
};
/* A video that fails to load is tried again by itself a few times; then there is a "Try again" button. */
(function () {
  const WAITS = [3, 8, 20];
  function reload(v) {
    const at = v.currentTime || v._at || 0;
    v._at = at;
    v.load();
    if (at) v.addEventListener('loadedmetadata', () => { v.currentTime = at; }, { once: true });
  }
  function note(v, html) {
    let n = v.parentNode.querySelector('.video-note');
    if (!n) { n = document.createElement('div'); n.className = 'video-note'; n.setAttribute('role', 'status'); v.parentNode.appendChild(n); }
    n.innerHTML = html;
    return n;
  }
  document.addEventListener('error', e => {
    const v = e.target;
    if (!v || v.tagName !== 'VIDEO' || !v.closest('.video-slot')) return;
    const n = v._tries = (v._tries || 0) + 1;
    if (n <= WAITS.length && navigator.onLine !== false) {
      note(v, '<p>🎬 The video is on its way…</p>');
      setTimeout(() => { if (v.isConnected) reload(v); }, WAITS[n - 1] * 1000);
    } else {
      note(v, `<p>${navigator.onLine === false ? '📴 Videos need the internet.' : '😕 The video didn’t load.'}</p><button class="btn primary">🔄 Try again</button>`)
        .querySelector('button').addEventListener('click', () => { v._tries = 0; note(v, '<p>🎬 The video is on its way…</p>'); reload(v); });
    }
  }, true);
  document.addEventListener('loadeddata', e => {
    const v = e.target, n = v && v.tagName === 'VIDEO' && v.parentNode && v.parentNode.querySelector('.video-note');
    if (n) n.remove();
    if (v) v._tries = 0;
  }, true);
})();
