# Opposites! — video source (Dino Opposites)

`videos/kids/opposites.mp4` is drawn in code: `video.html` paints each frame on a 1920×1080 canvas with the site's
own mascots (`js/characters.js`) and the animals and things in `critters.js`, and shows karaoke lyrics timed to the song.
`cues.js` holds every sung word with its start and end time (the voice was separated from the music, then each word was
aligned to it), plus the drum beat. `../lib.js` has the helpers shared with the other song videos;
`../animals/animals.js` has the eyes, mouths and four-legged bodies.

`critter(kind, x, y, size, t)` draws bronto, chick, whale, bee, flower, tree, clown, giraffe, penguin, cheetah, turtle,
rabbit, snail, cocoa, fire or ice. In `video.html`, `card('hot', …)` is a word card with its picture (it can flip over)
and `both('hot', 'cold', …)` shows a word and then slides in its opposite.

To change something and render it again (needs Node with Playwright, and ffmpeg):

    python3 -m http.server 8124          # run in the repo root
    cd videos/source/opposites
    node render.js preview 2 14.3 47     # stills at those seconds: prev-2.png …
    node render.js full /path/to/Opposites.mp3 ../../kids/opposites.mp4

The song itself is not stored here; render with your own copy of the mp3.
