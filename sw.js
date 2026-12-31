/*
 * SERVICE WORKER — keeps a copy of the site so it works offline (installable app).
 *
 * How it works:
 *   - On install it saves every file in FILES below (pages, scripts and pictures).
 *   - Pages and files are served from the saved copy right away, and updated in the background,
 *     so changes you publish show up the next time the app is opened.
 *   - Sounds (audio/) are saved one by one, when they are first played. Do NOT list them in FILES:
 *     asking GitHub for thousands of files at once makes it refuse requests (error 429), and then
 *     videos and sounds stop loading. "Save all sounds" on the Me & the App page saves them slowly.
 *   - Videos are NOT saved (too big); they need the internet.
 *
 * When you ADD a new file (a new game script, an image…), add it to FILES and change VERSION.
 */
const VERSION = 'eo-v9.84';
const FONTS = 'eo-fonts';
const SOUNDS = 'eo-sounds';   // same name in js/profiles.js; kept when VERSION changes
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'js/characters.js', 'js/core.js',
  'js/data/alphabet.js', 'js/data/kids-lessons.js', 'js/data/adult-lessons.js', 'js/data/quizzes.js',
  'js/data/videos.js', 'js/data/verbs.js', 'js/data/writing.js', 'js/data/exams.js', 'js/data/audio.js',
  'js/exercises.js', 'js/worksheets.js', 'js/certificates.js', 'js/level-tests.js', 'js/exam-page.js', 'js/verb-lab.js',
  'js/writing.js', 'js/profiles.js',
  'js/teacher.js',
  'js/games/registry.js', 'js/games/dino-catch.js', 'js/games/memory-match.js', 'js/games/spelling-bee.js', 'js/games/verb-lab.js',
  'js/games/word-search.js',
  'js/games/sentence-builder.js',
  'js/games/bubble-pop.js', 'js/games/sort-it.js', 'js/games/word-party.js',
  'images/kids/kitchen/cup.jpg', 'images/kids/kitchen/fork.jpg',
  'images/kids/kitchen/knife.jpg', 'images/kids/kitchen/pan.jpg', 'images/kids/kitchen/plate.jpg', 'images/kids/kitchen/poster.jpg', 'images/kids/kitchen/spoon.jpg',
  'images/kids/kitchen/tongs.jpg', 'images/kids/kitchen/whisk.jpg',
  'images/kids/months/january.jpg', 'images/kids/months/february.jpg', 'images/kids/months/march.jpg', 'images/kids/months/april.jpg',
  'images/kids/months/may.jpg', 'images/kids/months/june.jpg', 'images/kids/months/july.jpg', 'images/kids/months/august.jpg',
  'images/kids/months/september.jpg', 'images/kids/months/october.jpg', 'images/kids/months/november.jpg', 'images/kids/months/december.jpg',
  'images/kids/months/poster.jpg',
  'js/app.js'
];

const wait = ms => new Promise(r => setTimeout(r, ms));

/* the server may say "too many requests" (429) or be busy (5xx): wait a little and ask again */
async function fetchPatiently(url, opts) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, opts);
    if (i === 3 || (res.status !== 429 && res.status < 500)) return res;
    await wait(1500 * (i + 1));
  }
}

async function saveSite() {
  const cache = await caches.open(VERSION), todo = FILES.slice();
  const worker = async () => {
    while (todo.length) {
      const file = todo.shift(), res = await fetchPatiently(file, { cache: 'no-cache' });
      if (!res.ok) throw new Error(file + ': ' + res.status);
      await cache.put(file, res);
    }
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(worker));
}

self.addEventListener('install', event => {
  event.waitUntil(saveSite().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => ![VERSION, FONTS, SOUNDS].includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* players ask for a part of a sound ("Range"): cut it out of the whole file */
async function part(req, res) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m || res.status !== 200) return res;
  const buf = await res.arrayBuffer(), from = +m[1], to = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${buf.byteLength}` } });
  return new Response(buf.slice(from, to + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${from}-${to}/${buf.byteLength}`, 'Content-Length': String(to - from + 1) } });
}

/* a sound: the saved copy (checked for a newer recording in the background), or the network, saved for next time */
async function sound(event) {
  const req = event.request, url = req.url.split(/[?#]/)[0], cache = await caches.open(SOUNDS), hit = await cache.match(url);
  const load = async () => {
    const res = await fetchPatiently(url);
    if (res.status === 200) await cache.put(url, res.clone());
    return res;
  };
  if (hit) { event.waitUntil(load().catch(() => {})); return part(req, hit); }
  return part(req, await load());
}

/* serve the saved copy now, refresh it in the background */
function staleWhileRevalidate(event, cacheName, fallbackUrl) {
  const req = event.request;
  return caches.open(cacheName).then(cache => cache.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    event.waitUntil(net);
    if (hit) return hit;
    return net.then(res => res || (fallbackUrl ? cache.match(fallbackUrl) : Response.error()));
  }));
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    // the videos moved to Cloudflare (js/data/videos.js): a page saved before that still asks for them here
    const old = /\/videos\/(kids\/[a-z0-9-]+\.mp4)$/.exec(url.pathname);
    if (old) return event.respondWith(Response.redirect('https://english-videos.1rdscorp.workers.dev/' + old[1], 302));
    if (/\/videos\//.test(url.pathname)) return; // anything else there: always from the network
    if (/\/audio\/.+\.mp3$/.test(url.pathname)) return event.respondWith(sound(event));
    if (req.headers.get('range')) return;
    const page = req.mode === 'navigate';
    event.respondWith(staleWhileRevalidate(event, VERSION, page ? 'index.html' : null));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(event, FONTS));
  }
});
