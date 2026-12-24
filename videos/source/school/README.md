# School Day Words — video source

`videos/kids/school.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas. Mia, Leo and their teacher
spend a day at school, with the site's mascots (`js/characters.js`) and karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

`school.js` has the drawings, which can be reused: the school things as characters, `thing('crayons', x, y, s, t, { sing, joy, rot })`
(backpack, book, pencil, eraser, crayons, scissors, ruler, notebook, desk, teacher), the teacher as a person,
`person('teacher', x, y, s, t, { wave: 'l' })`, the classroom, the school yard and the school bus.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/school
    node render.js preview 2 16 57       # stills at those seconds: prev-2.png …
    node render.js full /path/to/School_Day_Words.mp3 ../../kids/school.mp4

The song itself is not stored here; render with your own copy of the mp3.
