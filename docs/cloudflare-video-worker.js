// English Online — plays the videos stored in a Cloudflare R2 bucket.
// Needs one R2 binding named VIDEOS that points to the bucket.
// A file "kids/colors.mp4" in the bucket plays at https://<worker address>/kids/colors.mp4
export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    let key = '';
    try { key = decodeURIComponent(new URL(request.url).pathname.slice(1)); } catch (e) { /* not a real address */ }
    if (!key) return new Response('English Online videos are working.');
    const notFound = () => new Response('Not found', { status: 404 });
    if (!/\.mp4$/i.test(key)) return notFound();

    // players ask for a video piece by piece ("Range"), so it starts quickly and people can jump around
    const want = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
    let range;
    if (want && want[1]) {
      const from = Number(want[1]), to = want[2] ? Number(want[2]) : null;
      if (to === null) range = { offset: from };
      else if (to >= from) range = { offset: from, length: to - from + 1 };
    } else if (want && Number(want[2])) range = { suffix: Number(want[2]) };

    const outside = size => new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    let file;
    try {
      file = await env.VIDEOS.get(key, { onlyIf: request.headers, range });
    } catch (e) {   // the piece starts after the end of the video
      const info = await env.VIDEOS.head(key);
      return info ? outside(info.size) : notFound();
    }
    if (!file) return notFound();
    if (range && range.offset >= file.size) return outside(file.size);

    const headers = new Headers({
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*',
      ETag: file.httpEtag
    });
    if (!file.body) {   // the browser already has this video
      const saved = request.headers.has('If-None-Match') || request.headers.has('If-Modified-Since');
      return new Response(null, { status: saved ? 304 : 412, headers });
    }

    let length = file.size;
    if (range) {
      const from = range.suffix ? Math.max(0, file.size - range.suffix) : range.offset;
      length = Math.min(range.length || file.size, file.size - from);
      headers.set('Content-Range', `bytes ${from}-${from + length - 1}/${file.size}`);
    }
    headers.set('Content-Length', String(length));
    return new Response(request.method === 'HEAD' ? null : file.body, { status: range ? 206 : 200, headers });
  }
};
