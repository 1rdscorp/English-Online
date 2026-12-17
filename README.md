# English Online 🇺🇸🦖

An **American English** learning website for **kids** and **adults**, with pictures,
American-accent audio, an interactive exercise at the end of every lesson,
quizzes, and games.

## Run it

It is a plain static website: no build step and nothing to install.

- **Locally:** open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
- **Online (free):** GitHub → *Settings → Pages* → deploy from the `main` branch, `/ (root)` folder.

Audio uses the browser's built-in text-to-speech with an American (`en-US`) voice. It works best in Chrome, Edge or Safari.

## What's inside (Stages 1–2)

| Section | Contents |
|---|---|
| 🧒 **Kids** | Interactive alphabet (tap and listen, uppercase/lowercase, "say all the letters", tracing, ABC games) + 16 lessons. **First Words:** Colors, Numbers, Animals, Hello & Goodbye, Family, Food, Shapes, Dino Opposites, My Body, Clothes, Weather & Seasons, Feelings, At School. **Phonics:** Short Vowels, Rhyming Words. **Reading:** Sight Words |
| 🧑‍💼 **Adults** | 19 lessons. **Beginner:** Introductions, my/your/whose, To Be, Time & Dates, Money & Shopping, Invitations, Food & Offers, Jobs, Comparing. **Elementary:** Restaurant, Present Simple, Present Continuous, Directions, Health/Doctor, Home & Address, Phone & Appointments, Transportation & Rules, Past Simple, American vs. British English |
| 🎤 **Speaking** | Every lesson has a "Say it" practice. In Chrome, Edge or Safari the microphone checks the learner's pronunciation (en-US); in other browsers it becomes "listen and repeat" |
| 📝 **Quizzes** | 6 kids quizzes + 6 adult quizzes; questions are picked at random each time |
| 🎮 **Games** | *Rory's Egg Catch*, an original dinosaur letter game (First Letter, Spell It, Big & Small) · *Memory Match* (pictures ↔ words for kids; American ↔ British words, past verbs and jobs for adults) |
| 🎬 **Videos** | Every lesson has a video slot, ready for your videos |

Each lesson has: a picture for every word (tap to hear it) → tips, dialogues or songs → **Practice** (an interactive exercise with listening, pictures, fill in the blank, build the sentence, spell the word, matching, typing) → up to 3 ⭐ stars, saved in the browser → **Speaking practice**.

### Characters (original, copyright-safe)
The mascots are **original SVG drawings**. They are inspired by popular *art styles* (blocky game worlds, undersea cartoons, dinosaur cartoons) but copy no existing character, name or logo:
**Rory the Dino** 🦖 · **Jelly Jo** the jellyfish 🪼 · **Max** the block explorer 🧱 · **Zara** the jetpack builder 🚀

## How to add content

| I want to… | Edit |
|---|---|
| add or change a **kids lesson** | `js/data/kids-lessons.js` (copy an existing lesson) |
| add or change an **adult lesson** | `js/data/adult-lessons.js` |
| add a **quiz** | `js/data/quizzes.js` |
| add a **video** | `js/data/videos.js` (see `docs/VIDEO_PLAN.md`) |
| add a **game** | create `js/games/<name>.js`, then add a `<script>` line to `index.html` (see `js/games/registry.js`) |
| use **your own pictures** instead of emoji | put the image in `images/` and set `img: 'images/kids/apple.png'` on the vocab item |

## Plan

The full curriculum, built from the reference books, and the stage plan are in **[`docs/CURRICULUM.md`](docs/CURRICULUM.md)**.
The video list with an outline for each lesson is in **[`docs/VIDEO_PLAN.md`](docs/VIDEO_PLAN.md)**.

## Project structure

```
index.html            page shell + script list
css/styles.css        all styles (kids and adult themes)
js/characters.js      original mascot SVGs
js/core.js            speech (en-US), sound effects, progress, video embeds
js/exercises.js       exercise and quiz engine
js/app.js             pages and router
js/data/*.js          alphabet, lessons, quizzes, videos  ← content lives here
js/games/*.js         games registry + Rory's Egg Catch
docs/                 curriculum and video plan
videos/  images/      your media files
```
