# Weather & Seasons — video source

`videos/kids/weather.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's own
mascots (`js/characters.js`), the children Mia and Leo (`../body/body.js`) in clothes for each season
(`../clothes/clothes.js`), and the weather and landscapes in `weather.js`. It shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each word was
aligned to it), plus the drum beat. `../lib.js` has the shared helpers.

Reusable drawings in `weather.js`: `wx('rainy', x, y, size, t)` is a weather picture, `season('fall', x, y, size, t)` a round
picture of a season, `tree('spring', …)` the same tree in each season, and `place('winter', t, { tree: 1500 })` a whole
landscape; `rain(t)`, `snow(t)`, `wind(t)`, `leaves(t)` and `lightning(t, t0)` are drawn on top.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/weather
    node render.js preview 2 25 86       # stills at those seconds: prev-2.png …
    node render.js full /path/to/song.mp3 ../../kids/weather.mp4

The song itself is not stored here; render with your own copy of the mp3.
