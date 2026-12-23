# Hello, Hello! — video source

`videos/kids/hello.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`), the animals from `../animals/animals.js` and original drawings (houses, a school bus,
clocks, beds), and shows karaoke lyrics timed to the song. `cues.js` holds every sung word with its start and end time
(the voice was separated from the music, then each word was aligned to it), plus the drum beat.
`../lib.js` has the helpers shared with the other song videos.

Each greeting keeps one color everywhere (`GC`): hello green, good morning orange, good afternoon blue, good night purple, goodbye pink.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/hello
    node render.js preview 2 16 78       # stills at those seconds: prev-2.png …
    node render.js full /path/to/Hello__Hello.mp3 ../../kids/hello.mp4

The song itself is not stored here; render with your own copy of the mp3.
