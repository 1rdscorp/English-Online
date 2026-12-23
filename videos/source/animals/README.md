# Animal Friends — video source

`videos/kids/animals.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and ten original animals (`animals.js`), and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

The animals can be reused: `full('dog', x, y, size, t, { wag, run, m })` draws a whole animal, `head('dog', …)` just the face.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/animals
    node render.js preview 2 14.8 69     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Animal_Friends.mp3 ../../kids/animals.mp4

The song itself is not stored here; render with your own copy of the mp3.
