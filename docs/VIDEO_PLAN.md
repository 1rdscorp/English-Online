# Video Plan

Every lesson already has a **video slot** that shows "Video coming soon" until
you add a video. You can see the full list on the website at `#/videos`.

## How to add a video (2 steps)

1. **Upload** the video:
   - YouTube or Vimeo (recommended: free hosting, works well on phones). Copy the link.
   - **or** put an `.mp4` file in the `videos/kids/` or `videos/adults/` folder.
     Keep files small (under 50 MB; GitHub refuses files over 100 MB).
2. **Paste** the link or file path into `js/data/videos.js` next to the lesson:

```js
'kids/colors': 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
'adults/to-be': 'videos/adults/to-be.mp4',
```

That's it. The video replaces the placeholder automatically.

## Recommended format

- **Kids:** 2–4 minutes, 16:9, bright, slow and clear American accent, the characters on screen (the SVG files are in `js/characters.js`), repeat each word 2–3 times, end with "Now let's practice!" (leads into the exercise).
- **Adults:** 4–8 minutes, 16:9: (1) situation, (2) key phrases, (3) grammar point, (4) culture tip, (5) "Now practice below."
- Add captions (subtitles). YouTube can auto-generate them; fix the mistakes.
- Name files with the lesson id: `videos/kids/<id>.mp4`.

## Video list and outlines

### Kids
| File / key | Outline |
|---|---|
| `kids/alphabet` | Rory sings and says A–Z; each letter with its picture word (A is for apple…); show uppercase + lowercase; point out "Z = zee" |
| `kids/colors` | Jelly Jo shows colored objects; "What color is it?"; sing-along song from the lesson |
| `kids/numbers` | Max counts objects 1–10; "How many?"; finger counting |
| `kids/animals` | Rory visits a farm and a zoo; animal sounds (woof, moo, quack); a vs. an |
| `kids/hello` | Zara meets Max (the lesson dialogue acted out); morning/afternoon/night greetings; please, thank you, sorry |
| `kids/family` | Jelly Jo's family photo album; Mom, Dad, sister, brother, grandma, grandpa; he/she |
| `kids/food` | Max's lunchbox; I like / I don't like; American food words (cookie, French fries, candy) |
| `kids/shapes` | Zara builds things with shapes; find shapes around the house |
| `kids/opposites` | Rory shows big/small, fast/slow, hot/cold with dinosaurs and animals |

### Adults
| File / key | Outline |
|---|---|
| `adults/introductions` | Party scene; How are you?/How's it going?; Nice to meet you; small-talk culture note |
| `adults/my-your-whose` | Lost-and-found scene; possessive adjectives chart; Whose…? questions; its vs. it's |
| `adults/to-be` | am/is/are; contractions; negatives; yes/no questions with short answers |
| `adults/time-dates` | Clock times; a.m./p.m.; quarter after/to; month/day/year format; on/in/at |
| `adults/shopping` | Coins (penny, nickel, dime, quarter); saying prices; store phrases; sales tax |
| `adults/restaurant` | Coffee-shop order; "Can I get…?"; for here or to go; the check; tipping 15–20% |
| `adults/daily-routine` | A day in the life; present simple with -s; do/does; frequency words |
| `adults/present-continuous` | Phone call scene; now vs. usually; -ing spelling rules; verbs not used in -ing |
| `adults/directions` | Map walk-through; blocks, intersections, take a left; asking politely |
| `adults/past-simple` | Monday morning conversation; -ed pronunciation (/t/ /d/ /ɪd/); irregular verbs; did/didn't |
| `adults/us-vs-uk` | Side-by-side words and spellings; American grammar habits (gotten, on the weekend, through) |
