# Food and Drinks — video source

`videos/kids/food.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and ten original foods and drinks (`foods.js`), and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each
word was aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos.

The foods can be reused: `food('pizza', x, y, size, t, { rot, scale })`. Some have a trick: `peel` (banana), `bites` (cookie),
`n` (pancakes in the stack), `open` and `layers` (sandwich), `level` (juice in the cup).

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/food
    node render.js preview 2 8.9 47.4    # stills at those seconds: prev-2.png …
    node render.js full /path/to/Food_and_Drinks.mp3 ../../kids/food.mp4

The song itself is not stored here; render with your own copy of the mp3.
