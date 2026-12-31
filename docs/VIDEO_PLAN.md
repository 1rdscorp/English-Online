# Video Plan

Every lesson already has a **video slot** that shows "Video coming soon" until
you add a video. You can see the full list on the website at `#/videos`.

## How to add a video (2 steps)

1. **Upload** the `.mp4` file to Cloudflare: *Storage & databases → R2 → english-videos*, in the
   folder `kids` (or `adults`), named like the lesson, for example `toys.mp4`.
   (A YouTube or Vimeo link works too; then skip this step.)
2. **Add** it to `js/data/videos.js` next to the lesson:

```js
'kids/toys': EO.videoHome + 'kids/toys.mp4',
'adults/to-be': 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
```

The videos play through a small Cloudflare Worker (`docs/cloudflare-video-worker.js`, already set up:
`https://english-videos.1rdscorp.workers.dev/kids/colors.mp4`). The free plan holds 10 GB and answers
100,000 requests a day. In the list below, `videos/kids/colors.mp4` means `kids/colors.mp4` in the bucket.

That's it. The video replaces the placeholder automatically.

## Recommended format

- **Kids:** 2–4 minutes, 16:9, bright, slow and clear American accent, the characters on screen (the SVG files are in `js/characters.js`), repeat each word 2–3 times, end with "Now let's practice!" (leads into the exercise).
- **Adults:** 4–8 minutes, 16:9: (1) situation, (2) key phrases, (3) grammar point, (4) culture tip, (5) "Now practice below."
- Add captions (subtitles). YouTube can auto-generate them; fix the mistakes.
- Name files with the lesson id: `kids/<id>.mp4`.

## Video list and outlines

### Kids
| File / key | Outline |
|---|---|
| `kids/alphabet` | ✅ **Added** — `videos/kids/alphabet.mp4` (“A to Z” song, 2:38). Outline: Rory sings and says A–Z; each letter with its picture word (A is for apple…); show uppercase + lowercase; point out "Z = zee" |
| `kids/colors` | ✅ **Added** — `videos/kids/colors.mp4` (“Colors All Around Us” song, 1:55; 2D lyric video made in code, source in `videos/source/colors/`). Outline: Jelly Jo shows colored objects; "What color is it?"; sing-along song from the lesson |
| `kids/numbers` | ✅ **Added** — `videos/kids/numbers.mp4` (“Count With Me” song, 2:01; 2D counting video made in code, source in `videos/source/numbers/`). Outline: Max counts objects 1–10; "How many?"; finger counting |
| `kids/animals` | ✅ **Added** — `videos/kids/animals.mp4` (“Animal Friends” song, 2:10; 2D sing-along made in code, source in `videos/source/animals/`). Outline: Rory visits a farm and a zoo; animal sounds (woof, moo, quack); a vs. an |
| `kids/hello` | ✅ **Added** — `videos/kids/hello.mp4` (“Hello, Hello!” song, 2:52; 2D sing-along made in code, source in `videos/source/hello/`). Outline: Zara meets Max (the lesson dialogue acted out); morning/afternoon/night greetings; please, thank you, sorry |
| `kids/family` | ✅ **Added** — `videos/kids/family.mp4` (“My Family” song, 1:19; 2D sing-along made in code, source in `videos/source/family/`). Outline: Jelly Jo's family photo album; Mom, Dad, sister, brother, grandma, grandpa; he/she |
| `kids/food` | ✅ **Added** — `videos/kids/food.mp4` (“Food and Drinks” song, 1:53; 2D sing-along made in code, source in `videos/source/food/`). Outline: Max's lunchbox; I like / I don't like; American food words (cookie, French fries, candy) |
| `kids/kitchen` | ✅ **Added** — `videos/kids/kitchen.mp4` (“Kitchen Words” song, 2:02; source: `videos/source/kitchen/`). Spoon, fork, knife, plate, cup, pan, whisk, tongs and what we use them for |
| `kids/shapes` | ✅ **Added** — `videos/kids/shapes.mp4` (“Shapes Are Fun” song, 2:18; 2D sing-along made in code, source in `videos/source/shapes/`). Outline: Zara builds things with shapes; find shapes around the house |
| `kids/opposites` | ✅ **Added** — `videos/kids/opposites.mp4` (“Opposites!” song, 1:52; 2D sing-along made in code, source in `videos/source/opposites/`). Outline: Rory shows big/small, fast/slow, hot/cold with dinosaurs and animals |
| `kids/short-vowels` | Rory says each short vowel slowly (c-a-t), mouth close-ups, the vowel chant |
| `kids/word-families` | Jelly Jo builds rhyming words (c+at, h+at, b+at); rhyme-time song |
| `kids/magic-e` | Zara’s magic trick: write cap, add a quiet E, and it turns into cape (kit → kite, hop → hope, cub → cube); the Magic E chant |
| `kids/blends` | Max stacks two letter blocks (f + r) and pushes them together: fr-og; R blends, L blends, S blends; the Blend Beat |
| `kids/digraphs` | Jelly Jo’s sound secrets with actions: “Shh!” finger on lips, “choo-choo” train, tongue out for th; American wh = w |
| `kids/vowel-teams` | Two vowels walk together and the first one talks: bee, leaf, boat, rain; the vowel team song |
| `kids/sight-words` | Max flashes sight words fast, then reads short sentences with them |
| `kids/body` | ✅ **Added** — `videos/kids/body.mp4` (“My Body, My Body” song, 2:03; 2D sing-along made in code, source in `videos/source/body/`). Outline: Zara leads "Head, Shoulders, Knees and Toes" with actions; foot/feet, tooth/teeth |
| `kids/clothes` | ✅ **Added** — `videos/kids/clothes.mp4` (“Clothes We Wear” song, 1:59; 2D sing-along made in code, source in `videos/source/clothes/`). Outline: Jelly Jo gets dressed for each season; pants and sneakers (American words) |
| `kids/weather` | ✅ **Added** — `videos/kids/weather.mp4` (weather and seasons song, 2:30; 2D sing-along made in code, source in `videos/source/weather/`). Outline: Rory's weather report for each season; "What's the weather like?"; °F |
| `kids/months` | ✅ **Added** — `videos/kids/months.mp4` (“Twelve Months in a Year” song, 2:44; supplied finished). A bear sings the months through the seasons, a month train, a year wheel, four questions and a full calendar |
| `kids/feelings` | ✅ **Added** — `videos/kids/feelings.mp4` (“How Do You Feel?” song, 2:14; 2D sing-along made in code, source in `videos/source/feelings/`). Outline: Mia and Leo act out ten feelings, with ten round “feeling friends”; take a breath when angry, check when scared, kind words when sick; all feelings are okay |
| `kids/school` | ✅ **Added** — `videos/kids/school.mp4` (“School Day Words” song, 2:18; 2D sing-along made in code, source in `videos/source/school/`). Outline: Mia, Leo and their teacher use all ten school words: what each thing is for, a picture in red, green and blue, measuring one, two, three, and a day in the classroom |
| `kids/numbers-100` | Max counts by tens with blocks; thirTEEN vs. THIRty listening game; "fifty states" map |
| `kids/toys` | Zara opens her toy box; I like / I don't like; Do you want to play? |
| `kids/house` | Jelly Jo's house tour room by room; yard and backyard; "Where's the bathroom, please?" |
| `kids/actions` | Rory's action workout (run, jump, swim, dance); can / can't challenge with the mascots |
| `kids/where-is-it` | Max hides his red ball (in, on, under, next to, behind, in front of); kids guess where it is |
| `kids/calendar` | Days song; a year of American holidays month by month; 7/4 = July 4th |
| `kids/stories` | Story time: the mascots act out the three picture stories; read along with the words on screen; point to each word; ask “What happens next?” |
| `kids/read-it` | Read-along with the words on screen: sound out each new word slowly (g – oa – t), then read the page at normal speed; pause so kids read first |
| `kids/bossy-r` | Rory the Bossy R: the letter r bosses the vowel — ar (car, star), or (corn, fork), er/ir/ur all say “er” (her, bird, turtle); sort the words into three boxes |
| `kids/syllables` | Max’s clapping game: say a word slowly and clap each part (cat · rab-bit · di-no-saur); the hand-under-the-chin trick; sort words into 1, 2 and 3 claps |
| `kids/read-it-2` | Read-along of the three new stories (farm, cake, storm): sound out tricky words (st – or – m), then read each page at normal speed; pause so kids read first |
| `kids/read-it-3` | Read-along of “The Picnic”, “Rory’s Robot” and “The Butterfly Garden”: chop each long word on screen (pic · nic), read the parts, then the whole page; pause so kids read first |

### Adults
| File / key | Outline |
|---|---|
| `adults/introductions` | Party scene; How are you?/How's it going?; Nice to meet you; small-talk culture note |
| `adults/my-your-whose` | Lost-and-found scene; possessive adjectives chart; Whose…? questions; its vs. it's |
| `adults/to-be` | am/is/are; contractions; negatives; yes/no questions with short answers |
| `adults/time-dates` | Clock times; a.m./p.m.; quarter after/to; month/day/year format; on/in/at |
| `adults/shopping` | Coins (penny, nickel, dime, quarter); saying prices; store phrases; sales tax |
| `adults/invitations` | Weekend barbecue invitation; would you like / let's; saying no politely; rain check, potluck |
| `adults/food-offers` | Grocery store walk-through (dozen, gallon, pound); countable vs. uncountable; some/any; much/many |
| `adults/jobs` | Interviews with people at work; a/an with jobs; work at / for / in; gender-neutral job names |
| `adults/comparing` | Comparing U.S. cities and products; -er/-est, more/most, better/worse; giving opinions |
| `adults/restaurant` | Coffee-shop order; "Can I get…?"; for here or to go; the check; tipping 15–20% |
| `adults/daily-routine` | A day in the life; present simple with -s; do/does; frequency words |
| `adults/present-continuous` | Phone call scene; now vs. usually; -ing spelling rules; verbs not used in -ing |
| `adults/directions` | Map walk-through; blocks, intersections, take a left; asking politely |
| `adults/health` | Doctor's office role-play; symptoms; should/shouldn't; pharmacy, insurance card, urgent care, 911 |
| `adults/home` | Apartment tour; prepositions of place; writing an American address (ZIP code); first floor = ground floor |
| `adults/phone` | Calling a dentist's office; phone phrases; saying phone numbers ("oh"); rescheduling |
| `adults/transport` | Riding a city bus and subway; tickets and fares; U.S. road signs (STOP, YIELD); can't / have to / don't have to |
| `adults/past-simple` | Monday morning conversation; -ed pronunciation (/t/ /d/ /ɪd/); irregular verbs; did/didn't |
| `adults/us-vs-uk` | Side-by-side words and spellings; American grammar habits (gotten, on the weekend, through) |
| `adults/travel` | Airport walk-through: check-in, TSA security (3-1-1 liquids), gate, delays, baggage claim, customs |
| `adults/clothes-shopping` | Trying on clothes, U.S. sizes, sales tax at the register, returning with a receipt (refund, exchange, store credit) |
| `adults/past-continuous` | "Where were you when…?" story; was/were + -ing; when vs. while; state verbs |
| `adults/agreeing` | Lunch conversation; me too / me neither; So do I / Neither can I with the right helper verb |
| `adults/advice` | A friend with a problem; should, ought to, had better, If I were you…; soft to strong advice |
| `adults/present-perfect` | “Have you ever…?” interview game; ever/never; for vs. since; American “Did you eat yet?” vs. “Have you eaten yet?” |
| `adults/future` | Planning a weekend trip; will (decisions, promises) vs. going to (plans, evidence); present continuous for appointments |
| `adults/modals` | Workplace rules and possibilities; can/could, must/have to, may/might; “gotta” in casual speech |
| `adults/conditionals` | “What would you do if you won the lottery?” street interviews; zero/first/second conditional; I wish… |
| `adults/passive` | Factory tour: how things are made; “Made in the U.S.A.”; is made / was built / will be delivered |
| `adults/reported-speech` | Office gossip scene: retelling what people said; say vs. tell; tense backshift |
| `adults/questions` | Talk-show host asking questions; Wh- questions; indirect questions (Can you tell me where…?); tags (isn’t it?) |
| `adults/ing-or-to` | A day of choices: enjoy doing, want to do, stop doing vs. stop to do; common verb lists |
| `adults/articles` | Shopping list and news headlines; a/an/the/no article; the U.S., the Pacific; go to school vs. the school |
| `adults/phrasal-verbs` | A morning routine told with phrasal verbs (wake up, figure out, run out of); separable vs. inseparable |
| `adults/relative-clauses` | “Guess who?” game describing people and places with who / which / that / whose / where; commas for extra information |
| `adults/linking-ideas` | Pros and cons of city life, connected with although / however / despite / therefore; punctuation with “However,” |
| `adults/past-modals` | A day that went wrong: regrets (should have), guesses (must have, might have) and “If I had known…” |
| `adults/formal-informal` | The same news told three ways: text to a friend, message to a coworker, email to a manager |
| `adults/emails` | Writing a customer-service email step by step on screen: subject, greeting, purpose, details, request, closing |
| `adults/paragraphs-essays` | Building a paragraph with colored blocks (topic sentence, support, example, conclusion); the five-paragraph essay map |
| `adults/stress-rhythm` | Clap the stress: word stress pairs (REcord / reCORD), sentence rhythm, flap T (water, better), can vs. can’t |
| `adults/idioms` | Short office and street scenes acting out idioms (piece of cake, under the weather, ballpark figure) |
| `adults/job-interviews` | A mock interview, played twice: a weak answer, then a STAR answer (Situation, Task, Action, Result); good questions to ask at the end |
| `adults/small-talk-meetings` | Before the meeting: safe small-talk topics; running a short meeting (agenda, “Let’s move on”, action items); the follow-up email on screen |
| `adults/work-calls` | A phone call and a video call: answering, “Could you hold for a moment?”, “You’re on mute”; leaving a clear voicemail with the 4-part formula |
| `adults/presentations` | A 2-minute sample presentation with signposts on screen (First…, Moving on…, To sum up…); describing a chart (rise, drop, level off, peak) |
| `adults/polite-negotiating` | The same request said directly and politely (I want… → Would it be possible…?); saying no softly; reaching a compromise |
