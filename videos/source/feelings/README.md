# How Do You Feel? — video source

`videos/kids/feelings.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas. Mia and Leo act out ten
feelings, with the site's mascots (`js/characters.js`) and karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

`feelings.js` has the faces, which can be reused: give Mia or Leo a feeling anywhere they are drawn, `kid('mia', x, y, s, t, { feel: 'sad' })`
or `dressed(…, { feel: 'proud' })`, and `buddy('silly', x, y, r, t)` draws a round "feeling friend" with the same face.
Feelings: happy, sad, angry, scared, tired, hungry, surprised, excited, sick, silly, proud, calm.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/feelings
    node render.js preview 2 16.2 49     # stills at those seconds: prev-2.png …
    node render.js full /path/to/How_Do_You_Feel.mp3 ../../kids/feelings.mp4

The song itself is not stored here; render with your own copy of the mp3.
