# My Family — video source

`videos/kids/family.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and an original cartoon family (`people.js`), and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

The people can be reused: `person('mom', x, y, size, t, { wave: 'r', m, eye: 'happy' })` draws a whole person
(mom, dad, sister, brother, baby, grandma, grandpa, me), `face2('mom', …)` just the face.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/family
    node render.js preview 2 15.4 67.6   # stills at those seconds: prev-2.png …
    node render.js full /path/to/My_Family.mp3 ../../kids/family.mp4

The song itself is not stored here; render with your own copy of the mp3.
