# Kitchen Words — video source

`videos/kids/kitchen.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`), the family's dad (`../family/people.js`) and the eight kitchen tools, and shows karaoke
lyrics timed to the song. The tools are the lesson's own card pictures (`EO.kitchenSVG` in `js/data/kids-lessons.js`) with a
live face on top (`tools.js`), so the cards and the video always match.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

The tools can be reused: `tool('whisk', x, y, height, t, { rot, sing, joy })`. A knife and a hot pan are only ever used by a grown-up.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/kitchen
    node render.js preview 2 17.8 71     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Kitchen_Words.mp3 ../../kids/kitchen.mp4
    node stills.js                       # the lesson's pictures and the video's cover

The song itself is not stored here; render with your own copy of the mp3.
