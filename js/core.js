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

  function say(text, opts) {
    if (!synth || !text) return;
    opts = opts || {};
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    if (voice || pickVoice()) u.voice = voice;
    u.rate = opts.rate || (EO.progress.get('slowSpeech') ? 0.65 : 0.9);
    u.pitch = opts.pitch || 1.05;
    if (opts.onend) u.onend = opts.onend;
    synth.speak(u);
  }

  /** Speak a list of phrases one after another. Returns a stop() function. */
  function sayList(list, onEach, gap) {
    let i = 0, stopped = false;
    function next() {
      if (stopped || i >= list.length) { if (onEach) onEach(-1); return; }
      if (onEach) onEach(i);
      say(list[i], { onend: () => setTimeout(next, gap || 250) });
      i++;
    }
    next();
    return function stop() { stopped = true; if (synth) synth.cancel(); };
  }

  return { say, sayList, supported: !!synth };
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
    if (window.speechSynthesis) speechSynthesis.cancel();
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
  return { supported: !!SR, once, matches };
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

/* ---------- Progress (saved in this browser with localStorage) ---------- */
EO.progress = (function () {
  const KEY = 'eo-progress-v1';
  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { data = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  return {
    get(k) { return data[k]; },
    set(k, v) { data[k] = v; save(); },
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
    totalStars() { return Object.values(data.stars || {}).reduce((a, b) => a + b, 0); },
    reset() { data = {}; save(); }
  };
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
 *   - 'videos/kids/colors.mp4'      → a local video file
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
  return `<div class="video-slot"><video controls preload="metadata" src="${EO.util.esc(video)}"></video></div>`;
};
