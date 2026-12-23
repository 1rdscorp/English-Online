# Colors All Around Us — video source

`videos/kids/colors.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and original drawings, and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (taken from the song with a speech model).

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/colors
    node render.js preview 2 18 66.5     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Colors_All_Around_Us.mp3 ../../kids/colors.mp4

The song itself is not stored here; render with your own copy of the mp3.
