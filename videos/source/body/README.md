# My Body, My Body — video source

`videos/kids/body.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's own
mascots (`js/characters.js`) and two children, Mia and Leo (`body.js`), and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each word was
aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

Reusable drawings in `body.js`: `kid('mia', x, y, size, t, { hands, feet, m: 'grin' })` is a child who can move,
`faceK('leo', …)` a big face, `closeup('nose', x, y, size, t)` a picture of one body part, and
`ring('arm', …)` circles a part of a child drawn with the same position and size.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/body
    node render.js preview 2 30.7 94.5   # stills at those seconds: prev-2.png …
    node render.js full /path/to/My_Body.mp3 ../../kids/body.mp4

The song itself is not stored here; render with your own copy of the mp3.
