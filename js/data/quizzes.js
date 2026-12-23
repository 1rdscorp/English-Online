/*
 * QUIZZES — test what learners know. Same question types as lesson exercises.
 * `random: n` → pick n questions at random each time (good for replay).
 * `fromLessons: 'kids' | 'adults'` → also mixes in exercises from those lessons.
 */
window.EO = window.EO || {};

EO.quizzes = [
  /* ---------------- KIDS ---------------- */
  {
    id: 'q-abc', audience: 'kids', title: 'ABC Quiz', icon: '🔤', character: 'rory',
    random: 8,
    questions: [
      { type: 'choice', q: 'What letter comes after A?', options: ['B', 'C', 'Z'], answer: 'B' },
      { type: 'choice', q: 'What letter comes before D?', options: ['E', 'C', 'B'], answer: 'C' },
      { type: 'choice', q: '🍎 Apple starts with…', options: ['A', 'P', 'E'], answer: 'A' },
      { type: 'choice', q: '🐱 Cat starts with…', options: ['K', 'C', 'S'], answer: 'C' },
      { type: 'choice', q: '🦖 Dinosaur starts with…', options: ['D', 'B', 'T'], answer: 'D' },
      { type: 'choice', q: '🦓 Zebra starts with…', options: ['S', 'Z', 'X'], answer: 'Z' },
      { type: 'choice', q: '🌙 Moon starts with…', options: ['N', 'W', 'M'], answer: 'M' },
      { type: 'choice', q: 'Find the small (lowercase) letter for G', options: ['g', 'q', 'j'], answer: 'g' },
      { type: 'choice', q: 'Find the big (uppercase) letter for b', options: ['D', 'B', 'P'], answer: 'B' },
      { type: 'choice', q: 'How do Americans say the letter Z?', options: ['“zee”', '“zed”'], answer: '“zee”' },
      { type: 'choice', q: 'X, Y, ___', options: ['Z', 'W', 'A'], answer: 'Z' },
      { type: 'listenletter', letter: 'K' },
      { type: 'listenletter', letter: 'R' },
      { type: 'listenletter', letter: 'H' }
    ]
  },
  {
    id: 'q-colors-numbers', audience: 'kids', title: 'Colors & Numbers Quiz', icon: '🌈', character: 'jelly',
    random: 8,
    questions: [
      { type: 'choice', q: 'What color is the sky on a sunny day? 🌤️', options: ['blue', 'red', 'brown'], answer: 'blue' },
      { type: 'choice', q: 'What color is a banana? 🍌', options: ['yellow', 'purple', 'black'], answer: 'yellow' },
      { type: 'choice', q: 'What color is grass? 🌱', options: ['green', 'orange', 'white'], answer: 'green' },
      { type: 'choice', q: 'What color is snow? ⛄', options: ['white', 'blue', 'green'], answer: 'white' },
      { type: 'choice', q: 'How many? ⭐⭐⭐⭐', options: ['four', 'three', 'six'], answer: 'four' },
      { type: 'choice', q: 'How many? 🎈🎈🎈🎈🎈🎈🎈', options: ['seven', 'eight', 'nine'], answer: 'seven' },
      { type: 'choice', q: '5 + 5 = ?', options: ['ten', 'five', 'nine'], answer: 'ten' },
      { type: 'choice', q: 'six, seven, ___', options: ['eight', 'five', 'ten'], answer: 'eight' },
      { type: 'match', title: 'Match the numbers', pairs: [['1', 'one'], ['3', 'three'], ['5', 'five'], ['10', 'ten']] }
    ]
  },
  {
    id: 'q-animals-food', audience: 'kids', title: 'Animals & Food Quiz', icon: '🦁', character: 'max',
    random: 8,
    questions: [
      { type: 'choice', q: 'Which animal says “woof”?', options: ['🐶 dog', '🐱 cat', '🐮 cow'], answer: '🐶 dog' },
      { type: 'choice', q: 'Which animal says “ribbit”?', options: ['🐸 frog', '🐷 pig', '🐦 bird'], answer: '🐸 frog' },
      { type: 'choice', q: 'What is this? 🐴', options: ['horse', 'house', 'mouse'], answer: 'horse' },
      { type: 'choice', q: 'What is this? 🐵', options: ['monkey', 'money', 'lion'], answer: 'monkey' },
      { type: 'choice', q: 'What is this? 🥞', options: ['pancakes', 'pizza', 'cookies'], answer: 'pancakes' },
      { type: 'choice', q: 'Americans call 🍬 …', options: ['candy', 'sweets'], answer: 'candy' },
      { type: 'choice', q: 'What do you drink? 🥛', options: ['milk', 'sandwich', 'apple'], answer: 'milk' },
      { type: 'fill', pic: '🐒🍌', sentence: 'Monkeys like ___.', options: ['bananas', 'cookies', 'milk'], answer: 'bananas' },
      { type: 'match', title: 'Match the animals', pairs: [['🐮', 'cow'], ['🐷', 'pig'], ['🦆', 'duck'], ['🦁', 'lion']] }
    ]
  },
  {
    id: 'q-phonics', audience: 'kids', title: 'Phonics & Sight Words Quiz', icon: '🔤', character: 'rory',
    random: 8,
    questions: [
      { type: 'choice', pic: '🐶', q: 'd _ g — Which vowel is missing?', options: ['o', 'a', 'i'], answer: 'o' },
      { type: 'choice', pic: '🛏️', q: 'b _ d — Which vowel is missing?', options: ['e', 'u', 'o'], answer: 'e' },
      { type: 'choice', pic: '🚌', q: 'b _ s — Which vowel is missing?', options: ['u', 'a', 'e'], answer: 'u' },
      { type: 'choice', q: 'Which word rhymes with hat?', options: ['cat', 'hot', 'hen'], answer: 'cat' },
      { type: 'choice', q: 'Which word rhymes with log?', options: ['frog', 'leg', 'sun'], answer: 'frog' },
      { type: 'choice', q: 'Which word rhymes with fun?', options: ['bun', 'fan', 'fin'], answer: 'bun' },
      { type: 'spell', word: 'cat', pic: '🐱' },
      { type: 'spell', word: 'sun', pic: '☀️' },
      { type: 'spell', word: 'pig', pic: '🐷' },
      { type: 'listen', say: 'like', answer: 'like', options: ['like', 'look', 'lake'] },
      { type: 'listen', say: 'the', answer: 'the', options: ['the', 'they', 'then'] },
      { type: 'listen', say: 'see', answer: 'see', options: ['see', 'she', 'sit'] },
      { type: 'order', title: 'Read and build the sentence', words: ['I', 'can', 'see', 'you'] }
    ]
  },
  {
    id: 'q-phonics-2', audience: 'kids', title: 'Phonics Power: Magic E, Blends & Teams', icon: '🪄', character: 'zara',
    random: 8,
    questions: [
      { type: 'choice', pic: '🎂', q: 'Which word has a Magic E?', options: ['cake', 'cat', 'cap'], answer: 'cake' },
      { type: 'choice', q: 'kit + e = ?', options: ['kite', 'kit', 'kitten'], answer: 'kite' },
      { type: 'choice', q: 'hop + e = ?', options: ['hope', 'hop', 'hip'], answer: 'hope' },
      { type: 'choice', pic: '🐸', q: '__og — Which blend?', options: ['fr', 'sh', 'pl'], answer: 'fr' },
      { type: 'choice', pic: '🥄', q: '__oon — Which blend?', options: ['sp', 'cr', 'th'], answer: 'sp' },
      { type: 'choice', pic: '🐤', q: '__ick — Which sound?', options: ['ch', 'sh', 'wh'], answer: 'ch' },
      { type: 'choice', pic: '🐚', q: '__ell — Which sound?', options: ['sh', 'ch', 'th'], answer: 'sh' },
      { type: 'choice', pic: '⛵', q: 'b__t — Which team?', options: ['oa', 'ee', 'ai'], answer: 'oa' },
      { type: 'choice', pic: '🐑', q: 'sh__p — Which team?', options: ['ee', 'oa', 'ai'], answer: 'ee' },
      { type: 'listen', say: 'ship', answer: 'ship', options: ['ship', 'chip', 'sip'] },
      { type: 'listen', say: 'cape', answer: 'cape', options: ['cap', 'cape', 'cup'] },
      { type: 'listen', say: 'train', answer: 'train', options: ['train', 'rain', 'tray'] },
      { type: 'spell', word: 'star', pic: '⭐' },
      { type: 'spell', word: 'boat', pic: '⛵' },
      { type: 'spell', word: 'chick', pic: '🐤' },
      { type: 'order', title: 'Read and build the sentence', words: ['A', 'bee', 'is', 'in', 'the', 'tree.'] }
    ]
  },
  {
    id: 'q-big-words', audience: 'kids', title: 'Big Words: Bossy R, Syllables & Stories', icon: '👏', character: 'max',
    random: 8,
    questions: [
      { type: 'choice', pic: '⭐', q: 'st__ — Which sound?', options: ['ar', 'or', 'ir'], answer: 'ar' },
      { type: 'choice', pic: '🐴', q: 'h__se — Which sound?', options: ['or', 'ar', 'ur'], answer: 'or' },
      { type: 'choice', q: 'Which word has the same sound as “girl”?', options: ['nurse', 'farm', 'fork'], answer: 'nurse' },
      { type: 'choice', pic: '🍿', q: 'How many claps in “popcorn”?', options: ['2', '1', '3'], answer: '2' },
      { type: 'choice', pic: '🍌', q: 'How many claps in “banana”?', options: ['3', '2', '1'], answer: '3' },
      { type: 'choice', pic: '☀️', q: 'How many claps in “sun”?', options: ['1', '2', '3'], answer: '1' },
      { type: 'choice', q: 'Which way do we chop “rabbit”?', options: ['rab · bit', 'ra · bbit', 'rabb · it'], answer: 'rab · bit' },
      { type: 'listen', say: 'elephant', answer: 'elephant', options: [{ word: 'elephant', pic: '🐘' }, { word: 'egg', pic: '🥚' }, { word: 'computer', pic: '💻' }] },
      { type: 'choice', q: 'Rory’s Robot: What can the robot do at the end?', options: ['dance', 'fly', 'swim'], answer: 'dance' },
      { type: 'choice', q: 'The Butterfly Garden: What lands on a flower?', options: ['a butterfly 🦋', 'a bird 🐦', 'a rabbit 🐰'], answer: 'a butterfly 🦋' },
      { type: 'fill', pic: '🧺', sentence: 'Max and Zara pack a ___ basket.', options: ['picnic', 'pencil', 'popcorn'], answer: 'picnic' }
    ]
  },
  {
    id: 'q-my-world', audience: 'kids', title: 'Body, Clothes, Weather & Feelings', icon: '🌦️', character: 'jelly',
    random: 8,
    questions: [
      { type: 'choice', q: 'I smell with my…', options: ['👃 nose', '👂 ears', '✋ hand'], answer: '👃 nose' },
      { type: 'choice', q: 'One tooth, many…', options: ['teeth', 'tooths', 'teeths'], answer: 'teeth' },
      { type: 'choice', q: 'Americans call 👟 …', options: ['sneakers', 'trainers'], answer: 'sneakers' },
      { type: 'choice', q: 'It’s cold. ❄️ Put on your…', options: ['🧤 gloves', '🩳 shorts', '👗 dress'], answer: '🧤 gloves' },
      { type: 'choice', q: '☀️ What’s the weather like?', options: ['It’s sunny.', 'It’s snowy.', 'It’s rainy.'], answer: 'It’s sunny.' },
      { type: 'choice', q: '🍂 What season is it?', options: ['fall', 'spring', 'summer'], answer: 'fall' },
      { type: 'choice', q: '😢 How does he feel?', options: ['sad', 'happy', 'silly'], answer: 'sad' },
      { type: 'choice', q: 'Oops, a mistake! Americans use an…', options: ['eraser', 'rubber'], answer: 'eraser' },
      { type: 'match', title: 'Match the feelings', pairs: [['😴', 'tired'], ['😠', 'angry'], ['🤩', 'excited'], ['🤒', 'sick']] },
      { type: 'match', title: 'Match the school things', pairs: [['✏️', 'pencil'], ['🎒', 'backpack'], ['✂️', 'scissors'], ['📏', 'ruler']] }
    ]
  },
  {
    id: 'q-explorer', audience: 'kids', title: 'Toys, Home & Actions Quiz', icon: '🏠', character: 'zara',
    random: 8,
    questions: [
      { type: 'choice', q: 'Where do you sleep? 😴', options: ['in the bedroom', 'in the kitchen', 'in the garage'], answer: 'in the bedroom' },
      { type: 'choice', q: 'Where do you cook? 🍳', options: ['in the kitchen', 'in the yard', 'in the bathroom'], answer: 'in the kitchen' },
      { type: 'choice', q: 'In America, the grass behind a house is the…', options: ['backyard', 'back garden'], answer: 'backyard' },
      { type: 'choice', q: 'Do you like robots? 🤖👍', options: ['Yes, I do!', 'Yes, I like.', 'Yes, I can.'], answer: 'Yes, I do!' },
      { type: 'fill', pic: '🕷️👎', sentence: 'I ___ like spiders.', options: ['don’t', 'doesn’t', 'not'], answer: 'don’t' },
      { type: 'choice', q: 'Can a bird fly? 🐦', options: ['Yes, it can.', 'No, it can’t.'], answer: 'Yes, it can.' },
      { type: 'choice', q: 'Can a fish run? 🐟', options: ['No, it can’t.', 'Yes, it can.'], answer: 'No, it can’t.' },
      { type: 'fill', pic: '🏊', sentence: 'I can ___ in the pool.', options: ['swim', 'fly', 'read'], answer: 'swim' },
      { type: 'choice', pic: EO.svgPic(EO.whereSVG.on), q: 'Where is the ball?', options: ['on the box', 'under the box', 'in the box'], answer: 'on the box' },
      { type: 'choice', pic: EO.svgPic(EO.whereSVG.under), q: 'Where is the ball?', options: ['under the table', 'on the table', 'next to the table'], answer: 'under the table' },
      { type: 'choice', pic: EO.svgPic(EO.whereSVG.behind), q: 'Where is the ball?', options: ['behind the box', 'in front of the box', 'in the box'], answer: 'behind the box' },
      { type: 'match', title: 'Match the toys', pairs: [['🧩', 'puzzle'], ['🪁', 'kite'], ['🧸', 'teddy bear'], ['🧱', 'blocks']] }
    ]
  },
  {
    id: 'q-calendar', audience: 'kids', title: 'Numbers & Calendar Quiz', icon: '📅', character: 'max',
    random: 8,
    questions: [
      { type: 'listen', say: 'fifteen', answer: '15', options: ['15', '50', '5'] },
      { type: 'listen', say: 'sixty', answer: '60', options: ['16', '60', '6'] },
      { type: 'choice', q: '10 + 10 = ?', options: ['twenty', 'twelve', 'two'], answer: 'twenty' },
      { type: 'choice', q: 'How many states are in the U.S.A.? 🇺🇸', options: ['fifty', 'fifteen', 'one hundred'], answer: 'fifty' },
      { type: 'choice', q: 'Which is spelled right?', options: ['forty', 'fourty'], answer: 'forty' },
      { type: 'choice', q: 'What day comes before Saturday?', options: ['Friday', 'Sunday', 'Monday'], answer: 'Friday' },
      { type: 'choice', q: 'How many days are in a week?', options: ['seven', 'five', 'twelve'], answer: 'seven' },
      { type: 'choice', q: 'Which month comes after June?', options: ['July', 'May', 'August'], answer: 'July' },
      { type: 'choice', q: 'When do Americans see fireworks for the Fourth of July? 🎆', options: ['July', 'December', 'March'], answer: 'July' },
      { type: 'choice', q: 'Turkey and pumpkin pie with family 🦃🥧 — what holiday?', options: ['Thanksgiving', 'Halloween', 'Valentine’s Day'], answer: 'Thanksgiving' },
      { type: 'choice', q: 'Days of the week start with…', options: ['a big (capital) letter', 'a small letter'], answer: 'a big (capital) letter' },
      { type: 'spell', word: 'May', pic: '🌷', extra: 2 }
    ]
  },
  {
    id: 'q-kids-mega', audience: 'kids', title: 'Super Kids Challenge', icon: '🏆', character: 'zara',
    random: 10, fromLessons: 'kids',
    questions: []
  },

  /* ---------------- ADULTS ---------------- */
  {
    id: 'q-basics', audience: 'adults', title: 'Basics: Greetings, “To Be”, Time', icon: '📘',
    random: 10,
    questions: [
      { type: 'choice', q: 'Choose the correct sentence.', options: ['She is a teacher.', 'She are a teacher.', 'She am a teacher.'], answer: 'She is a teacher.' },
      { type: 'choice', q: '“Nice to meet you.” — Best reply:', options: ['Nice to meet you, too.', 'Yes, I am.', 'I’m fine.'], answer: 'Nice to meet you, too.' },
      { type: 'fill', sentence: 'They ___ from Ohio.', options: ['is', 'are', 'am'], answer: 'are' },
      { type: 'fill', sentence: 'He ___ not at home right now.', options: ['is', 'are', 'am'], answer: 'is' },
      { type: 'choice', q: '10/12/2026 in the U.S. is…', options: ['October 12', 'December 10'], answer: 'October 12' },
      { type: 'choice', q: '9:45 is…', options: ['a quarter to ten', 'a quarter after nine', 'nine-fifteen'], answer: 'a quarter to ten' },
      { type: 'fill', sentence: 'See you ___ Friday!', options: ['on', 'in', 'at'], answer: 'on' },
      { type: 'fill', sentence: 'I was born ___ 1995.', options: ['on', 'in', 'at'], answer: 'in' },
      { type: 'choice', q: '“What do you do?” means…', options: ['What is your job?', 'What are you doing now?', 'How are you?'], answer: 'What is your job?' },
      { type: 'type', q: 'Short answer: “Are you tired?” — “No, I’m ___.”', answer: 'not' },
      { type: 'order', title: 'Put the words in order', words: ['What', 'time', 'is', 'it?'] }
    ]
  },
  {
    id: 'q-everyday', audience: 'adults', title: 'Everyday Life: Shopping, Food, Directions', icon: '🏙️',
    random: 10,
    questions: [
      { type: 'choice', q: 'How many nickels are in a quarter?', options: ['5', '2', '10'], answer: '5' },
      { type: 'choice', q: 'How do you usually say $12.50?', options: ['twelve fifty', 'twelve and a half dollar', 'one-two-five-zero'], answer: 'twelve fifty' },
      { type: 'choice', q: 'The most natural way to order:', options: ['Can I get a small coffee?', 'Give coffee.', 'I want coffee now.'], answer: 'Can I get a small coffee?' },
      { type: 'choice', q: 'You want to eat in the café. “For here or to go?”', options: ['For here, please.', 'To go, please.'], answer: 'For here, please.' },
      { type: 'choice', q: 'The paper that shows what you bought is a…', options: ['receipt', 'check', 'menu'], answer: 'receipt' },
      { type: 'fill', sentence: 'Go straight for two ___ and turn right.', options: ['blocks', 'boxes', 'bricks'], answer: 'blocks' },
      { type: 'fill', sentence: 'Excuse me, how do I ___ to the airport?', options: ['get', 'reach', 'arrive'], answer: 'get' },
      { type: 'choice', q: 'The center of an American city is often called…', options: ['downtown', 'uptown street', 'city middle'], answer: 'downtown' },
      { type: 'choice', q: 'Why is the price at the register sometimes higher than the tag?', options: ['sales tax', 'tipping', 'a refill'], answer: 'sales tax' },
      { type: 'type', q: 'At a restaurant, ask for the bill: “Could we get the ___, please?”', answer: 'check' }
    ]
  },
  {
    id: 'q-american', audience: 'adults', title: 'American English Words & Spelling', icon: '🇺🇸',
    random: 10,
    questions: [
      { type: 'choice', q: 'American spelling:', options: ['favorite', 'favourite'], answer: 'favorite' },
      { type: 'choice', q: 'American spelling:', options: ['center', 'centre'], answer: 'center' },
      { type: 'choice', q: 'American spelling:', options: ['organize', 'organise'], answer: 'organize' },
      { type: 'choice', q: 'American spelling:', options: ['traveled', 'travelled'], answer: 'traveled' },
      { type: 'choice', q: 'You live on the 10th floor. You take the…', options: ['elevator', 'lift'], answer: 'elevator' },
      { type: 'choice', q: 'Americans put ___ in their cars.', options: ['gas', 'petrol'], answer: 'gas' },
      { type: 'choice', q: 'In the U.S., the season after summer is…', options: ['fall', 'spring'], answer: 'fall' },
      { type: 'choice', q: 'In American English, people walk next to the street on the…', options: ['sidewalk', 'pavement'], answer: 'sidewalk' },
      { type: 'match', title: 'Match American → British', pairs: [['vacation', 'holiday'], ['truck', 'lorry'], ['cookie', 'biscuit'], ['trash', 'rubbish']] },
      { type: 'type', q: 'American English for the British word “flat” (a home):', answer: 'apartment' }
    ]
  },
  {
    id: 'q-social', audience: 'adults', title: 'Social English: Invitations, Jobs, Food', icon: '🥂',
    random: 10,
    questions: [
      { type: 'choice', q: 'Most polite invitation:', options: ['Would you like to join us for dinner?', 'You come to dinner.', 'Dinner, you want?'], answer: 'Would you like to join us for dinner?' },
      { type: 'choice', q: 'A friend invites you, but you’re busy. You say…', options: ['I’d love to, but I have plans. Maybe another time?', 'No, I don’t like you.', 'Yes, I can’t.'], answer: 'I’d love to, but I have plans. Maybe another time?' },
      { type: 'fill', sentence: 'Let’s ___ lunch tomorrow!', options: ['grab', 'to grab', 'grabbing'], answer: 'grab' },
      { type: 'fill', sentence: 'How ___ money do you have?', options: ['much', 'many'], answer: 'much' },
      { type: 'fill', sentence: 'Are there ___ apples left?', options: ['any', 'much', 'a'], answer: 'any' },
      { type: 'choice', q: 'A gallon of milk is about…', options: ['3.8 liters', '1 liter', '10 liters'], answer: '3.8 liters' },
      { type: 'fill', sentence: 'He’s ___ accountant.', options: ['an', 'a', '—'], answer: 'an' },
      { type: 'fill', sentence: 'She works ___ a big tech company.', options: ['for', 'at the', 'on'], answer: 'for' },
      { type: 'fill', sentence: 'This is ___ movie I’ve ever seen!', options: ['the best', 'the better', 'best'], answer: 'the best' },
      { type: 'fill', sentence: 'Chicago is colder ___ Miami.', options: ['than', 'that', 'then'], answer: 'than' },
      { type: 'type', q: 'Write the superlative of “happy”: the ___', answer: ['happiest', 'the happiest'] }
    ]
  },
  {
    id: 'q-life-us', audience: 'adults', title: 'Life in the U.S.: Health, Home, Phone, Transportation', icon: '🗽',
    random: 10,
    questions: [
      { type: 'choice', q: 'For a medical emergency in the U.S., call…', options: ['911', '999', '411'], answer: '911' },
      { type: 'choice', q: 'You have a small problem, and your doctor’s office is closed. You can go to…', options: ['urgent care', 'the post office', 'a bank'], answer: 'urgent care' },
      { type: 'fill', sentence: 'You look tired. You ___ get some rest.', options: ['should', 'shouldn’t', 'should to'], answer: 'should' },
      { type: 'fill', sentence: 'I live ___ Chicago, ___ Maple Avenue.', options: ['in … on', 'on … in', 'at … in'], answer: 'in … on' },
      { type: 'choice', q: 'In a U.S. address, “TX 78701” shows the state and the…', options: ['ZIP code', 'area code', 'apartment'], answer: 'ZIP code' },
      { type: 'choice', q: 'On the phone, “Hold on a second” means…', options: ['Please wait', 'Hang up', 'Call back tomorrow'], answer: 'Please wait' },
      { type: 'choice', q: 'Can’t make it Monday? You need to…', options: ['reschedule', 'remind', 'repeat'], answer: 'reschedule' },
      { type: 'fill', sentence: 'You ___ smoke on the train. It’s not allowed.', options: ['can’t', 'don’t have to', 'can'], answer: 'can’t' },
      { type: 'choice', q: 'An American “round-trip ticket” is a British…', options: ['return ticket', 'single ticket'], answer: 'return ticket' },
      { type: 'choice', q: 'What does a YIELD sign mean?', options: ['Let other traffic go first', 'No parking', 'One way'], answer: 'Let other traffic go first' },
      { type: 'type', q: 'American English for “taxi” (3 letters):', answer: 'cab' }
    ]
  },
  {
    id: 'q-travel-shop', audience: 'adults', title: 'Travel & Shopping in the U.S.', icon: '🧳',
    random: 10,
    questions: [
      { type: 'choice', q: 'At the airport, “Can I see your ID?” means…', options: ['Show me your passport or driver’s license.', 'Show me your boarding pass only.', 'Where is your bag?'], answer: 'Show me your passport or driver’s license.' },
      { type: 'choice', q: 'A stop between two flights is a…', options: ['layover', 'gate', 'customs'], answer: 'layover' },
      { type: 'fill', sentence: 'Our flight was ___, so we stayed at a hotel and flew the next day.', options: ['canceled', 'boarded', 'checked'], answer: 'canceled' },
      { type: 'choice', q: 'Americans wait in a…', options: ['line', 'queue'], answer: 'line' },
      { type: 'choice', q: 'Where do you pick up your suitcase after you land?', options: ['baggage claim', 'security', 'the gate'], answer: 'baggage claim' },
      { type: 'choice', q: 'Polite way to ask in a clothing store:', options: ['Can I try this on?', 'I wear this now.', 'Give me medium.'], answer: 'Can I try this on?' },
      { type: 'fill', sentence: 'This shirt is too big. Can I ___ it for a small?', options: ['exchange', 'refund', 'receipt'], answer: 'exchange' },
      { type: 'choice', q: 'How do you say “receipt”?', options: ['re-SEET (the p is silent)', 're-SEPT', 'RE-ki-pet'], answer: 're-SEET (the p is silent)' },
      { type: 'choice', q: 'A British “jumper” is an American…', options: ['sweater', 'jacket', 'dress'], answer: 'sweater' },
      { type: 'choice', q: 'Why is the price at the register higher than the price tag?', options: ['Sales tax is added.', 'The store made a mistake.', 'It’s a final sale.'], answer: 'Sales tax is added.' },
      { type: 'type', q: 'American English: the money you get back when you return something is a ___.', answer: 'refund' }
    ]
  },
  {
    id: 'q-pre-int', audience: 'adults', title: 'Grammar Check: Past Continuous, Agreeing, Advice', icon: '🧠',
    random: 10,
    questions: [
      { type: 'fill', sentence: 'I ___ a shower when the doorbell rang.', options: ['was taking', 'took', 'were taking'], answer: 'was taking' },
      { type: 'fill', sentence: 'What ___ you doing at midnight?', options: ['were', 'was', 'did'], answer: 'were' },
      { type: 'fill', sentence: 'While we were walking, it ___ to rain.', options: ['started', 'was starting', 'starts'], answer: 'started' },
      { type: 'choice', q: 'Correct sentence:', options: ['I wanted a coffee.', 'I was wanting a coffee yesterday.'], answer: 'I wanted a coffee.' },
      { type: 'fill', sentence: '“I love hiking.” — “So ___ I!”', options: ['do', 'am', 'have'], answer: 'do' },
      { type: 'fill', sentence: '“I’m not ready.” — “Neither ___ I.”', options: ['am', 'do', 'can'], answer: 'am' },
      { type: 'choice', q: '“I didn’t sleep well.” Most natural casual reply:', options: ['Me neither.', 'Me too not.', 'So didn’t I.'], answer: 'Me neither.' },
      { type: 'fill', sentence: 'You ___ drink more water. It’s healthy.', options: ['should', 'should to', 'had better to'], answer: 'should' },
      { type: 'fill', sentence: 'You’d better ___ late again, or you’ll lose your job.', options: ['not be', 'don’t be', 'not to be'], answer: 'not be' },
      { type: 'choice', q: 'The softest suggestion:', options: ['Maybe you could call him.', 'You’d better call him.', 'You must call him.'], answer: 'Maybe you could call him.' },
      { type: 'type', q: 'Complete: “If I ___ you, I’d take the job.”', answer: 'were' }
    ]
  },
  {
    id: 'q-business', audience: 'adults', title: 'Business English: Interviews, Meetings & Calls', icon: '💼',
    random: 10,
    questions: [
      { type: 'choice', q: '“Tell me about yourself.” Best first sentence:', options: ['I’m an accountant with six years of experience in small businesses.', 'I was born in a hospital.', 'I like pizza and movies.'], answer: 'I’m an accountant with six years of experience in small businesses.' },
      { type: 'choice', q: 'Which is NOT usually on an American résumé?', options: ['your photo and age', 'your work experience', 'your skills'], answer: 'your photo and age' },
      { type: 'choice', q: 'A task someone must do after a meeting is an…', options: ['action item', 'agenda', 'outcome'], answer: 'action item' },
      { type: 'fill', sentence: 'Let’s ___ back to that question later.', options: ['circle', 'round', 'square'], answer: 'circle' },
      { type: 'choice', q: 'Which small-talk topic is safest at work?', options: ['weekend plans', 'salary', 'politics'], answer: 'weekend plans' },
      { type: 'choice', q: 'On the phone, you say:', options: ['Hi, this is Ana from Brightline.', 'Hi, I am Ana from Brightline speaking.', 'Hello, here Ana.'], answer: 'Hi, this is Ana from Brightline.' },
      { type: 'choice', q: 'The video is freezing and the sound cuts out. You say:', options: ['Sorry, you’re breaking up.', 'Sorry, you’re on mute.', 'Sorry, you’re on hold.'], answer: 'Sorry, you’re breaking up.' },
      { type: 'fill', sentence: 'Sales rose ___ in May — by 40 percent!', options: ['sharply', 'slightly', 'slowly'], answer: 'sharply' },
      { type: 'choice', q: 'Which phrase ends a presentation?', options: ['In conclusion, …', 'Let’s get started.', 'First, …'], answer: 'In conclusion, …' },
      { type: 'fill', sentence: 'Would you mind ___ me the report?', options: ['sending', 'to send', 'send'], answer: 'sending' },
      { type: 'choice', q: '“Let’s meet halfway at $45.” This is a…', options: ['compromise', 'complaint', 'deadline'], answer: 'compromise' },
      { type: 'choice', q: 'Most polite way to say no:', options: ['That might be difficult. What if we…?', 'No.', 'Forget it.'], answer: 'That might be difficult. What if we…?' },
      { type: 'match', title: 'Match the phrase and its use', pairs: [['Could you hold?', 'phone'], ['You’re on mute.', 'video call'], ['As you can see on this slide,', 'presentation'], ['It’s a deal.', 'negotiation']] }
    ]
  },
  {
    id: 'q-advanced', audience: 'adults', title: 'Advanced Check: Clauses, Linking, Style & Idioms', icon: '🧩',
    random: 10,
    questions: [
      { type: 'fill', sentence: 'The woman ___ car was stolen called the police.', options: ['whose', 'who', 'which'], answer: 'whose' },
      { type: 'choice', q: 'Correct punctuation:', options: ['Chicago, which is in Illinois, is windy.', 'Chicago which is in Illinois, is windy.', 'Chicago, that is in Illinois, is windy.'], answer: 'Chicago, which is in Illinois, is windy.' },
      { type: 'fill', sentence: '___ being tired, she finished the report.', options: ['Despite', 'Although', 'However'], answer: 'Despite' },
      { type: 'fill', sentence: 'The store was closed. ___, we went home.', options: ['Therefore', 'Although', 'Despite'], answer: 'Therefore' },
      { type: 'fill', sentence: 'You missed the bus? You ___ left earlier!', options: ['should have', 'must have', 'would'], answer: 'should have' },
      { type: 'fill', sentence: 'If I had seen the sign, I ___ stopped.', options: ['would have', 'will have', 'had'], answer: 'would have' },
      { type: 'choice', q: 'Most formal:', options: ['We regret to inform you that the event has been canceled.', 'Sorry, the event’s off!', 'Heads up: no event.'], answer: 'We regret to inform you that the event has been canceled.' },
      { type: 'choice', q: 'Best email closing for a job application:', options: ['Sincerely,', 'Later!', 'xoxo'], answer: 'Sincerely,' },
      { type: 'choice', q: 'Where does the thesis go in an essay?', options: ['In the introduction', 'In the conclusion only', 'Nowhere'], answer: 'In the introduction' },
      { type: 'choice', q: 'Where is the stress in “photographer”?', options: ['pho-TOG-ra-pher', 'PHO-to-gra-pher', 'pho-to-GRA-pher'], answer: 'pho-TOG-ra-pher' },
      { type: 'choice', q: '“Can you give me a ballpark figure?” means…', options: ['a rough estimate', 'a baseball score', 'an exact price'], answer: 'a rough estimate' },
      { type: 'match', title: 'Match the idiom', pairs: [['a piece of cake', 'very easy'], ['call it a day', 'stop working'], ['under the weather', 'a little sick'], ['touch base', 'contact briefly']] }
    ]
  },
  {
    id: 'q-adults-mega', audience: 'adults', title: 'Final Review (All Adult Lessons)', icon: '🎓',
    random: 12, fromLessons: 'adults',
    questions: []
  }
];
