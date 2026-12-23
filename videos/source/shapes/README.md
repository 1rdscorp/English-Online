# Shapes Are Fun — video source

`videos/kids/shapes.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`), the eight shapes as little characters and everyday things that have those shapes (`shapes.js`),
and shows karaoke lyrics timed to the song. `cues.js` holds every sung word with its start and end time (the voice was
separated from the music, then each word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with
the other song videos; the pizza slice and cookies come from `../food/foods.js`, the bird from `../animals/animals.js`.

The shapes can be reused: `shape('star', x, y, size, t, { limbs: true, happy: true })`, `thing('kite', x, y, size, t)`,
`outline('circle', …)` draws a bright line around something, and `lit('triangle', …)` lights up its sides.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/shapes
    node render.js preview 2 27.6 105    # stills at those seconds: prev-2.png …
    node render.js full /path/to/Shapes_are_Fun.mp3 ../../kids/shapes.mp4

The song itself is not stored here; render with your own copy of the mp3.
