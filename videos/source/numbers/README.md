# Count With Me — video source

`videos/kids/numbers.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and original drawings, and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the drawing helpers, characters and lyric bar that a new song video can reuse.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/numbers
    node render.js preview 2 23 57.8     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Count_With_Me.mp3 ../../kids/numbers.mp4

The song itself is not stored here; render with your own copy of the mp3.
