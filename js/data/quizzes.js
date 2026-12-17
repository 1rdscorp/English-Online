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
      { type: 'fill', sentence: 'Excuse me, how do I ___ to the airport?', options: ['get', 'go', 'arrive'], answer: 'get' },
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
    id: 'q-adults-mega', audience: 'adults', title: 'Final Review (All Adult Lessons)', icon: '🎓',
    random: 12, fromLessons: 'adults',
    questions: []
  }
];
