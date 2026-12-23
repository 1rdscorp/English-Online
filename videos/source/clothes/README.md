# Clothes We Wear — video source

`videos/kids/clothes.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's own
mascots (`js/characters.js`), the children Mia and Leo (`../body/body.js`) and ten pieces of clothing (`clothes.js`), and
shows karaoke lyrics timed to the song. `cues.js` holds every sung word with its start and end time (the voice was separated
from the music, then each word was aligned to it), plus the drum beat. `../lib.js` has the shared helpers.

Reusable drawings in `clothes.js`: `cloth('scarf', x, y, size, t)` is one piece on its own ('cap' is a second kind of hat), and
`dressed('mia', x, y, size, t, { wear: { shirt: true, pants: 1, coat: 0.5 } })` is a child wearing clothes; numbers from
0 to 1 pull up the pants and socks, zip the coat, or drop a piece into place.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/clothes
    node render.js preview 2 19.9 91     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Clothes_We_Wear.mp3 ../../kids/clothes.mp4

The song itself is not stored here; render with your own copy of the mp3.
