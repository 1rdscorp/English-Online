/*
 * KIDS LESSONS — American English.
 *
 * HOW TO ADD A LESSON: copy one object below and change it.
 *   id         unique, used in the URL (#/kids/lesson/<id>) and video file name
 *   character  rory | jelly | max | zara
 *   video      null for now → later 'videos/kids/<id>.mp4' or a YouTube link
 *   sections   vocab | tip | dialogue | song
 *   autoMode   'text' → auto questions show words instead of pictures (good for sight words)
 *   exercises  the interactive exercise at the end (see js/exercises.js for types)
 *   autoExercises  how many "listen & tap" / "picture → word" questions to
 *                  generate automatically from the vocab (default 4)
 *
 * Every vocab item can have `pic` (emoji), `svg` (inline drawing) or
 * `img` (path to your own picture, e.g. 'images/kids/apple.png').
 */
window.EO = window.EO || {};

const S = (inner) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
EO.shapeSVG = {
  circle:    S('<circle cx="50" cy="50" r="40" fill="#0984E3"/>'),
  square:    S('<rect x="12" y="12" width="76" height="76" rx="4" fill="#FF6B6B"/>'),
  triangle:  S('<polygon points="50,8 94,90 6,90" fill="#2ECC71"/>'),
  rectangle: S('<rect x="4" y="25" width="92" height="50" rx="4" fill="#FDCB6E"/>'),
  oval:      S('<ellipse cx="50" cy="50" rx="44" ry="28" fill="#A29BFE"/>'),
  star:      S('<polygon points="50,5 61,38 96,38 68,59 78,93 50,72 22,93 32,59 4,38 39,38" fill="#FDCB6E" stroke="#E1A800" stroke-width="2"/>'),
  heart:     S('<path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 30 C52 18 64 10 78 20 C96 34 90 60 50 88 Z" fill="#FD79A8"/>'),
  diamond:   S('<polygon points="50,4 92,50 50,96 8,50" fill="#00CEC9"/>')
};

EO.ERASER_SVG = S('<g transform="rotate(-20 50 50)"><rect x="14" y="34" width="72" height="32" rx="6" fill="#FD79A8"/><rect x="58" y="34" width="28" height="32" rx="6" fill="#74B9FF"/><rect x="58" y="34" width="6" height="32" fill="#0984E3"/></g>');

EO.kidsLessons = [
  /* ------------------------------------------------------------------ */
  {
    id: 'colors', title: 'Colors', icon: '🎨', character: 'jelly', level: 'Starter',
    video: null,
    intro: "Hi! I'm Jelly Jo! Let's learn colors. Tap a card to hear the word!",
    sections: [
      {
        type: 'vocab', title: 'New Words',
        items: [
          { word: 'red',    pic: '🔴', sentence: 'The apple is red. 🍎' },
          { word: 'orange', pic: '🟠', sentence: 'The orange is orange. 🍊' },
          { word: 'yellow', pic: '🟡', sentence: 'The banana is yellow. 🍌' },
          { word: 'green',  pic: '🟢', sentence: 'The frog is green. 🐸' },
          { word: 'blue',   pic: '🔵', sentence: 'The sky is blue. 🌤️' },
          { word: 'purple', pic: '🟣', sentence: 'The grapes are purple. 🍇' },
          { word: 'brown',  pic: '🟤', sentence: 'The bear is brown. 🐻' },
          { word: 'black',  pic: '⚫', sentence: 'The cat is black. 🐈‍⬛' },
          { word: 'white',  pic: '⚪', sentence: 'The snow is white. ⛄' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'In American English we spell it <b>c-o-l-o-r</b>: <b>color</b>. ' +
              'Ask a friend: <i>“What’s your favorite color?”</i> Answer: <i>“My favorite color is blue!”</i>'
      },
      {
        type: 'song', title: 'Sing Along',
        lines: ['Red and yellow, green and blue,', 'I can see the colors, how about you?', 'Purple, orange, black and white,', 'Colors, colors, shining bright!']
      }
    ],
    exercises: [
      { type: 'fill', pic: '🍌', sentence: 'The banana is ___.', options: ['yellow', 'blue', 'black'], answer: 'yellow' },
      { type: 'fill', pic: '🐸', sentence: 'The frog is ___.', options: ['purple', 'green', 'white'], answer: 'green' },
      { type: 'match', title: 'Match the picture to the color', pairs: [['🍓', 'red'], ['🍊', 'orange'], ['🍇', 'purple'], ['⛄', 'white']] },
      { type: 'order', title: 'Build the sentence', words: ['My', 'favorite', 'color', 'is', 'blue'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'numbers', title: 'Numbers 1–10', icon: '🔢', character: 'max', level: 'Starter',
    video: null,
    intro: "Hey, I'm Max! Let's count from one to ten. Ready? Go!",
    sections: [
      {
        type: 'vocab', title: 'Count with Max',
        items: [
          { word: 'one',   pic: '1️⃣', sentence: 'One sun. ☀️' },
          { word: 'two',   pic: '2️⃣', sentence: 'Two eyes. 👀' },
          { word: 'three', pic: '3️⃣', sentence: 'Three apples. 🍎🍎🍎' },
          { word: 'four',  pic: '4️⃣', sentence: 'Four ducks. 🦆🦆🦆🦆' },
          { word: 'five',  pic: '5️⃣', sentence: 'Five fingers. 🖐️' },
          { word: 'six',   pic: '6️⃣', sentence: 'Six stars. ⭐⭐⭐⭐⭐⭐' },
          { word: 'seven', pic: '7️⃣', sentence: 'Seven days in a week. 📅' },
          { word: 'eight', pic: '8️⃣', sentence: 'Eight arms on an octopus. 🐙' },
          { word: 'nine',  pic: '9️⃣', sentence: 'Nine balloons. 🎈' },
          { word: 'ten',   pic: '🔟', sentence: 'Ten toes. 🦶🦶' }
        ]
      },
      {
        type: 'tip', title: 'Ask and Answer',
        html: '<b>How many?</b> — <i>“How many apples?”</i> — <i>“Three apples!”</i><br>' +
              'One apple, two apple<b>s</b>. When there is more than one, we add <b>-s</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'How many? 🍎🍎🍎', options: ['two', 'three', 'five'], answer: 'three' },
      { type: 'choice', q: 'How many? 🐶🐶🐶🐶🐶', options: ['five', 'four', 'ten'], answer: 'five' },
      { type: 'choice', q: 'one, two, three, ___', options: ['six', 'four', 'nine'], answer: 'four' },
      { type: 'choice', q: '2 + 2 = ?', options: ['four', 'two', 'eight'], answer: 'four' },
      { type: 'match', title: 'Match the number to the word', pairs: [['6', 'six'], ['8', 'eight'], ['7', 'seven'], ['9', 'nine']] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'animals', title: 'Animals', icon: '🐾', character: 'rory', level: 'Starter',
    video: null,
    intro: "ROAR! I'm Rory the Dino! Let's meet my animal friends. What do they say?",
    sections: [
      {
        type: 'vocab', title: 'Animal Friends',
        items: [
          { word: 'dog',    pic: '🐶', sentence: 'A dog says “woof woof!”' },
          { word: 'cat',    pic: '🐱', sentence: 'A cat says “meow!”' },
          { word: 'cow',    pic: '🐮', sentence: 'A cow says “moo!”' },
          { word: 'pig',    pic: '🐷', sentence: 'A pig says “oink oink!”' },
          { word: 'duck',   pic: '🦆', sentence: 'A duck says “quack quack!”' },
          { word: 'horse',  pic: '🐴', sentence: 'A horse says “neigh!”' },
          { word: 'frog',   pic: '🐸', sentence: 'A frog says “ribbit!”' },
          { word: 'lion',   pic: '🦁', sentence: 'A lion says “roar!”' },
          { word: 'monkey', pic: '🐵', sentence: 'A monkey says “ooh ooh ah ah!”' },
          { word: 'bird',   pic: '🐦', sentence: 'A bird says “tweet tweet!”' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: 'Use <b>a</b> before most words: <i>a dog, a cat</i>. ' +
              'Use <b>an</b> before a vowel sound (a, e, i, o, u): <i>an elephant, an owl</i>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which animal says “moo”?', options: ['🐮 cow', '🦆 duck', '🐶 dog'], answer: '🐮 cow' },
      { type: 'fill', pic: '🦆', sentence: 'A duck says “___!”', options: ['quack', 'woof', 'oink'], answer: 'quack' },
      { type: 'choice', q: 'Choose the right word: ___ elephant 🐘', options: ['a', 'an'], answer: 'an' },
      { type: 'match', title: 'Who says it?', pairs: [['🐶', 'woof'], ['🐱', 'meow'], ['🐷', 'oink'], ['🐸', 'ribbit']] },
      { type: 'order', title: 'Build the sentence', words: ['I', 'like', 'dogs'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'hello', title: 'Hello & Goodbye', icon: '👋', character: 'zara', level: 'Starter',
    video: null,
    intro: "Hi there! I'm Zara. Let's learn how to say hello and goodbye!",
    sections: [
      {
        type: 'vocab', title: 'Friendly Words',
        items: [
          { word: 'hello',          pic: '👋', sentence: 'Hello! Hi!' },
          { word: 'good morning',   pic: '🌅', sentence: 'Good morning, Mom!' },
          { word: 'good afternoon', pic: '🌞', sentence: 'Good afternoon, Mr. Smith!' },
          { word: 'good night',     pic: '🌙', sentence: 'Good night! Sleep tight!' },
          { word: 'goodbye',        pic: '🚌', sentence: 'Goodbye! See you later!' },
          { word: 'please',         pic: '🙏', sentence: 'Can I have a cookie, please?' },
          { word: 'thank you',      pic: '🎁', sentence: 'Thank you for the gift!' },
          { word: 'sorry',          pic: '😔', sentence: 'I’m sorry!' }
        ]
      },
      {
        type: 'dialogue', title: 'Zara Meets Max',
        lines: [
          { who: 'zara', text: 'Hi! I’m Zara. What’s your name?' },
          { who: 'max',  text: 'Hi, Zara! My name is Max.' },
          { who: 'zara', text: 'Nice to meet you, Max! How are you?' },
          { who: 'max',  text: 'I’m great, thanks! How are you?' },
          { who: 'zara', text: 'I’m good! See you later!' },
          { who: 'max',  text: 'Bye, Zara!' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'Americans often say <b>“Hi!”</b> or <b>“Hey!”</b> to friends, and <b>“See you later!”</b> or <b>“Bye!”</b> when they leave.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'It is morning. 🌅 What do you say?', options: ['Good morning!', 'Good night!', 'Goodbye!'], answer: 'Good morning!' },
      { type: 'choice', q: 'Your friend gives you a gift. 🎁 You say…', options: ['Thank you!', 'Sorry!', 'Good night!'], answer: 'Thank you!' },
      { type: 'fill', pic: '🤝', sentence: 'Nice to ___ you!', options: ['meet', 'eat', 'see'], answer: 'meet' },
      { type: 'order', title: 'Build the sentence', words: ['My', 'name', 'is', 'Max'] },
      { type: 'order', title: 'Build the question', words: ['How', 'are', 'you?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'family', title: 'My Family', icon: '👨‍👩‍👧‍👦', character: 'jelly', level: 'Starter',
    video: null,
    intro: "This is my family! Let's learn family words together!",
    sections: [
      {
        type: 'vocab', title: 'Family Words',
        items: [
          { word: 'mom',     pic: '👩', sentence: 'This is my mom.' },
          { word: 'dad',     pic: '👨', sentence: 'This is my dad.' },
          { word: 'sister',  pic: '👧', sentence: 'She is my sister.' },
          { word: 'brother', pic: '👦', sentence: 'He is my brother.' },
          { word: 'baby',    pic: '👶', sentence: 'The baby is cute.' },
          { word: 'grandma', pic: '👵', sentence: 'I love my grandma.' },
          { word: 'grandpa', pic: '👴', sentence: 'My grandpa is funny.' },
          { word: 'family',  pic: '👨‍👩‍👧‍👦', sentence: 'I love my family!' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'In America, kids say <b>Mom</b> or <b>Mommy</b> (not “Mum”), and <b>Dad</b> or <b>Daddy</b>.<br>' +
              'Use <b>he</b> for a boy or man, and <b>she</b> for a girl or woman.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Your mom’s mom is your…', options: ['grandma', 'sister', 'baby'], answer: 'grandma' },
      { type: 'fill', pic: '👦', sentence: '___ is my brother.', options: ['He', 'She'], answer: 'He' },
      { type: 'fill', pic: '👧', sentence: '___ is my sister.', options: ['He', 'She'], answer: 'She' },
      { type: 'order', title: 'Build the sentence', words: ['I', 'love', 'my', 'family'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'food', title: 'Yummy Food', icon: '🍕', character: 'max', level: 'Starter',
    video: null,
    intro: "I'm hungry! Let's learn food words. What do you like to eat?",
    sections: [
      {
        type: 'vocab', title: 'Food & Drinks',
        items: [
          { word: 'apple',        pic: '🍎', sentence: 'I like apples.' },
          { word: 'banana',       pic: '🍌', sentence: 'Monkeys like bananas.' },
          { word: 'pizza',        pic: '🍕', sentence: 'Pizza is yummy!' },
          { word: 'cookie',       pic: '🍪', sentence: 'Can I have a cookie, please?' },
          { word: 'pancakes',     pic: '🥞', sentence: 'I eat pancakes for breakfast.' },
          { word: 'French fries', pic: '🍟', sentence: 'I like French fries.' },
          { word: 'sandwich',     pic: '🥪', sentence: 'This is my sandwich.' },
          { word: 'milk',         pic: '🥛', sentence: 'I drink milk.' },
          { word: 'juice',        pic: '🧃', sentence: 'Apple juice, please!' },
          { word: 'candy',        pic: '🍬', sentence: 'Don’t eat too much candy!' }
        ]
      },
      {
        type: 'tip', title: 'American English Words',
        html: 'In America we say: <b>cookie</b> 🍪 (not biscuit), <b>French fries</b> 🍟 (not chips), <b>candy</b> 🍬 (not sweets).<br>' +
              '<i>“I like pizza.”</i> 👍 &nbsp; <i>“I don’t like broccoli.”</i> 👎'
      }
    ],
    exercises: [
      { type: 'choice', q: 'In American English, 🍪 is a…', options: ['cookie', 'biscuit'], answer: 'cookie' },
      { type: 'choice', q: 'In American English, 🍟 are…', options: ['chips', 'French fries'], answer: 'French fries' },
      { type: 'fill', pic: '👍🍕', sentence: 'I ___ pizza.', options: ['like', 'likes'], answer: 'like' },
      { type: 'order', title: 'Build the sentence', words: ['Can', 'I', 'have', 'milk,', 'please?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'shapes', title: 'Shapes', icon: '🔷', character: 'zara', level: 'Starter',
    video: null,
    intro: "I build with shapes! Let's learn their names.",
    sections: [
      {
        type: 'vocab', title: 'Shapes',
        items: [
          { word: 'circle',    svg: EO.shapeSVG.circle,    sentence: 'A ball is a circle. ⚽' },
          { word: 'square',    svg: EO.shapeSVG.square,    sentence: 'A window can be a square. 🪟' },
          { word: 'triangle',  svg: EO.shapeSVG.triangle,  sentence: 'A slice of pizza is a triangle. 🍕' },
          { word: 'rectangle', svg: EO.shapeSVG.rectangle, sentence: 'A door is a rectangle. 🚪' },
          { word: 'oval',      svg: EO.shapeSVG.oval,      sentence: 'An egg is an oval. 🥚' },
          { word: 'star',      svg: EO.shapeSVG.star,      sentence: 'I see a star in the sky. ⭐' },
          { word: 'heart',     svg: EO.shapeSVG.heart,     sentence: 'I love you! ❤️' },
          { word: 'diamond',   svg: EO.shapeSVG.diamond,   sentence: 'A kite can be a diamond. 🪁' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'A slice of pizza 🍕 looks like a…', options: ['triangle', 'circle', 'heart'], answer: 'triangle' },
      { type: 'choice', q: 'A ball ⚽ is a…', options: ['square', 'circle', 'star'], answer: 'circle' },
      { type: 'choice', q: 'A door 🚪 is a…', options: ['rectangle', 'oval', 'diamond'], answer: 'rectangle' },
      { type: 'order', title: 'Build the sentence', words: ['An', 'egg', 'is', 'an', 'oval'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'opposites', title: 'Dino Opposites', icon: '🦕', character: 'rory', level: 'Starter',
    video: null,
    intro: "Some dinosaurs are BIG and some are small! Let's learn opposites.",
    sections: [
      {
        type: 'vocab', title: 'Opposites',
        items: [
          { word: 'big',   pic: '🦕', sentence: 'The dinosaur is big.' },
          { word: 'small', pic: '🐣', sentence: 'The chick is small.' },
          { word: 'tall',  pic: '🦒', sentence: 'The giraffe is tall.' },
          { word: 'short', pic: '🐧', sentence: 'The penguin is short.' },
          { word: 'fast',  pic: '🐆', sentence: 'The cheetah is fast.' },
          { word: 'slow',  pic: '🐢', sentence: 'The turtle is slow.' },
          { word: 'hot',   pic: '🔥', sentence: 'The fire is hot.' },
          { word: 'cold',  pic: '🧊', sentence: 'The ice is cold.' },
          { word: 'happy', pic: '😀', sentence: 'I am happy!' },
          { word: 'sad',   pic: '😢', sentence: 'He is sad.' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: '<b>Opposites</b> are words that mean very different things: <i>big ↔ small</i>, <i>hot ↔ cold</i>.'
      }
    ],
    exercises: [
      { type: 'match', title: 'Match the opposites', pairs: [['big', 'small'], ['hot', 'cold'], ['fast', 'slow'], ['happy', 'sad']] },
      { type: 'choice', q: 'The opposite of tall is…', options: ['short', 'big', 'hot'], answer: 'short' },
      { type: 'fill', pic: '🐢', sentence: 'The turtle is ___.', options: ['fast', 'slow'], answer: 'slow' },
      { type: 'order', title: 'Build the sentence', words: ['The', 'dinosaur', 'is', 'big'] }
    ]
  },
  /* ================= STAGE 2 ================= */

  /* ------------------------------------------------------------------ */
  {
    id: 'short-vowels', title: 'Phonics: Short Vowels', icon: '🔤', character: 'rory', level: 'Phonics',
    video: null,
    intro: "The vowels are A, E, I, O and U. Let's listen to their short sounds!",
    sections: [
      {
        type: 'vocab', title: 'Short Vowel Sounds',
        items: [
          { word: 'cat', pic: '🐱', sentence: 'short a — a as in cat' },
          { word: 'hat', pic: '🎩', sentence: 'short a — a as in hat' },
          { word: 'bed', pic: '🛏️', sentence: 'short e — e as in bed' },
          { word: 'hen', pic: '🐔', sentence: 'short e — e as in hen' },
          { word: 'pig', pic: '🐷', sentence: 'short i — i as in pig' },
          { word: 'fish', pic: '🐟', sentence: 'short i — i as in fish' },
          { word: 'dog', pic: '🐶', sentence: 'short o — o as in dog' },
          { word: 'box', pic: '📦', sentence: 'short o — o as in box' },
          { word: 'sun', pic: '☀️', sentence: 'short u — u as in sun' },
          { word: 'bus', pic: '🚌', sentence: 'short u — u as in bus' }
        ]
      },
      {
        type: 'tip', title: 'Rory’s Tip',
        html: 'Every word needs a vowel: <b>a, e, i, o, u</b>.<br>Say the word slowly: <b>c – a – t</b>. The middle sound is the vowel!'
      },
      {
        type: 'song', title: 'Vowel Chant',
        lines: ['A is for cat, a, a, a!', 'E is for bed, e, e, e!', 'I is for pig, i, i, i!', 'O is for dog, o, o, o!', 'U is for sun, u, u, u!']
      }
    ],
    exercises: [
      { type: 'choice', pic: '🐱', q: 'c _ t — Which vowel is missing?', options: ['a', 'o', 'u'], answer: 'a' },
      { type: 'choice', pic: '🐷', q: 'p _ g — Which vowel is missing?', options: ['i', 'e', 'a'], answer: 'i' },
      { type: 'choice', pic: '☀️', q: 's _ n — Which vowel is missing?', options: ['u', 'i', 'o'], answer: 'u' },
      { type: 'spell', word: 'dog', pic: '🐶' },
      { type: 'spell', word: 'bed', pic: '🛏️' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'word-families', title: 'Phonics: Rhyming Words', icon: '🎶', character: 'jelly', level: 'Phonics',
    video: null,
    intro: "Cat, hat, bat — they rhyme! Words that end the same way are a word family.",
    sections: [
      {
        type: 'vocab', title: 'The -at Family',
        items: [
          { word: 'cat', pic: '🐱', sentence: 'c + at = cat' },
          { word: 'hat', pic: '🎩', sentence: 'h + at = hat' },
          { word: 'bat', pic: '🦇', sentence: 'b + at = bat' },
          { word: 'rat', pic: '🐀', sentence: 'r + at = rat' }
        ]
      },
      {
        type: 'vocab', title: 'The -og and -un Families',
        items: [
          { word: 'dog',  pic: '🐶', sentence: 'd + og = dog' },
          { word: 'frog', pic: '🐸', sentence: 'fr + og = frog' },
          { word: 'log',  pic: '🪵', sentence: 'l + og = log' },
          { word: 'sun',  pic: '☀️', sentence: 's + un = sun' },
          { word: 'bun',  pic: '🍔', sentence: 'b + un = bun' },
          { word: 'run',  pic: '🏃', sentence: 'r + un = run' }
        ]
      },
      {
        type: 'song', title: 'Rhyme Time',
        lines: ['The cat in the hat sat on a mat.', 'The frog on the log saw a dog in the fog.', 'Run in the sun, it is so much fun!']
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which word rhymes with cat?', options: ['hat', 'dog', 'sun'], answer: 'hat' },
      { type: 'choice', q: 'Which word rhymes with dog?', options: ['frog', 'bun', 'bat'], answer: 'frog' },
      { type: 'choice', q: 'Which word rhymes with sun?', options: ['run', 'rat', 'log'], answer: 'run' },
      { type: 'match', title: 'Match the rhymes', pairs: [['cat', 'bat'], ['dog', 'log'], ['sun', 'fun'], ['pig', 'wig']] },
      { type: 'spell', word: 'bat', pic: '🦇' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'sight-words', title: 'Sight Words', icon: '👀', character: 'max', level: 'Reading',
    video: null, autoMode: 'text',
    intro: "Sight words are words we see all the time. Let's learn to read them fast!",
    sections: [
      {
        type: 'vocab', title: 'My First Sight Words',
        items: [
          { word: 'I',    pic: '🙋', sentence: 'I am happy.' },
          { word: 'see',  pic: '👀', sentence: 'I see a dog.' },
          { word: 'can',  pic: '💪', sentence: 'I can run.' },
          { word: 'like', pic: '❤️', sentence: 'I like cake.' },
          { word: 'the',  pic: '☀️', sentence: 'The sun is hot.' },
          { word: 'is',   pic: '🐘', sentence: 'It is big.' },
          { word: 'and',  pic: '🐱🐶', sentence: 'a cat and a dog' },
          { word: 'my',   pic: '🎒', sentence: 'This is my bag.' },
          { word: 'go',   pic: '🚦', sentence: 'Let’s go!' },
          { word: 'you',  pic: '🫵', sentence: 'I love you.' }
        ]
      },
      {
        type: 'tip', title: 'Max’s Tip',
        html: 'Sight words are hard to sound out, so we learn them by <b>looking</b>. Read them every day, and soon you will know them in a snap! 👀⚡'
      }
    ],
    exercises: [
      { type: 'fill', pic: '👀🐶', sentence: 'I ___ a dog.', options: ['see', 'go', 'my'], answer: 'see' },
      { type: 'fill', pic: '🏃', sentence: 'I ___ run.', options: ['can', 'the', 'and'], answer: 'can' },
      { type: 'fill', pic: '🎂', sentence: 'I ___ cake.', options: ['like', 'is', 'you'], answer: 'like' },
      { type: 'order', title: 'Read and build the sentence', words: ['I', 'like', 'my', 'dog'] },
      { type: 'order', title: 'Read and build the sentence', words: ['The', 'cat', 'is', 'big'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'body', title: 'My Body', icon: '🧍', character: 'zara', level: 'Starter',
    video: null,
    intro: "Let's learn the parts of the body. Touch your nose! Wiggle your toes!",
    sections: [
      {
        type: 'vocab', title: 'Body Parts',
        items: [
          { word: 'eyes',  pic: '👀', sentence: 'I see with my eyes.' },
          { word: 'ears',  pic: '👂', sentence: 'I hear with my ears.' },
          { word: 'nose',  pic: '👃', sentence: 'I smell with my nose.' },
          { word: 'mouth', pic: '👄', sentence: 'I eat with my mouth.' },
          { word: 'teeth', pic: '🦷', sentence: 'I brush my teeth.' },
          { word: 'hair',  pic: '💇', sentence: 'I comb my hair.' },
          { word: 'hand',  pic: '✋', sentence: 'I have two hands.' },
          { word: 'arm',   pic: '💪', sentence: 'My arm is strong!' },
          { word: 'leg',   pic: '🦵', sentence: 'I jump with my legs.' },
          { word: 'foot',  pic: '🦶', sentence: 'One foot, two feet.' }
        ]
      },
      {
        type: 'song', title: 'Sing and Move',
        lines: ['Head, shoulders, knees and toes, knees and toes!', 'Head, shoulders, knees and toes, knees and toes!', 'And eyes and ears and mouth and nose,', 'Head, shoulders, knees and toes, knees and toes!']
      },
      {
        type: 'tip', title: 'Zara’s Tip',
        html: 'Some words change when there are two: one <b>foot</b> → two <b>feet</b>, one <b>tooth</b> → many <b>teeth</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'I hear with my…', options: ['👂 ears', '👃 nose', '🦶 feet'], answer: '👂 ears' },
      { type: 'choice', q: 'I see with my…', options: ['👀 eyes', '✋ hands', '🦷 teeth'], answer: '👀 eyes' },
      { type: 'choice', q: 'One foot, two…', options: ['feet', 'foots', 'feets'], answer: 'feet' },
      { type: 'spell', word: 'arm', pic: '💪' },
      { type: 'order', title: 'Build the sentence', words: ['I', 'brush', 'my', 'teeth'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'clothes', title: 'Clothes', icon: '👕', character: 'jelly', level: 'Starter',
    video: null,
    intro: "What are you wearing today? Let's learn clothes words!",
    sections: [
      {
        type: 'vocab', title: 'What I Wear',
        items: [
          { word: 'shirt',    pic: '👕', sentence: 'I’m wearing a blue shirt.' },
          { word: 'pants',    pic: '👖', sentence: 'My pants are black.' },
          { word: 'dress',    pic: '👗', sentence: 'She has a pretty dress.' },
          { word: 'shorts',   pic: '🩳', sentence: 'I wear shorts in summer.' },
          { word: 'sneakers', pic: '👟', sentence: 'I run in my sneakers.' },
          { word: 'socks',    pic: '🧦', sentence: 'My socks are warm.' },
          { word: 'hat',      pic: '🧢', sentence: 'He has a red hat.' },
          { word: 'coat',     pic: '🧥', sentence: 'Put on your coat. It’s cold!' },
          { word: 'scarf',    pic: '🧣', sentence: 'My scarf is long.' },
          { word: 'gloves',   pic: '🧤', sentence: 'I wear gloves in winter.' }
        ]
      },
      {
        type: 'tip', title: 'American English Words',
        html: 'In America we say <b>pants</b> 👖 (not trousers) and <b>sneakers</b> 👟 (not trainers).<br>' +
              'Ask: <i>“What are you wearing?”</i> — <i>“I’m wearing a green shirt.”</i>'
      }
    ],
    exercises: [
      { type: 'choice', q: 'In American English, 👖 are…', options: ['pants', 'trousers'], answer: 'pants' },
      { type: 'choice', q: 'It’s cold and snowy. ❄️ What do you put on?', options: ['🧥 a coat', '🩳 shorts'], answer: '🧥 a coat' },
      { type: 'fill', pic: '👕', sentence: 'I’m ___ a blue shirt.', options: ['wearing', 'eating', 'seeing'], answer: 'wearing' },
      { type: 'spell', word: 'socks', pic: '🧦', extra: 1 },
      { type: 'match', title: 'Match the clothes', pairs: [['🧤', 'gloves'], ['🧣', 'scarf'], ['👗', 'dress'], ['👟', 'sneakers']] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'weather', title: 'Weather & Seasons', icon: '🌦️', character: 'rory', level: 'Starter',
    video: null,
    intro: "Is it sunny or rainy today? Let's talk about the weather and the four seasons!",
    sections: [
      {
        type: 'vocab', title: 'The Weather',
        items: [
          { word: 'sunny',  pic: '☀️', sentence: 'It’s sunny today!' },
          { word: 'rainy',  pic: '🌧️', sentence: 'It’s rainy. Take an umbrella.' },
          { word: 'cloudy', pic: '☁️', sentence: 'It’s cloudy and gray.' },
          { word: 'snowy',  pic: '🌨️', sentence: 'It’s snowy. Let’s make a snowman!' },
          { word: 'windy',  pic: '🌬️', sentence: 'It’s windy. Hold your hat!' },
          { word: 'stormy', pic: '⛈️', sentence: 'It’s stormy. Stay inside!' }
        ]
      },
      {
        type: 'vocab', title: 'The Four Seasons',
        items: [
          { word: 'spring', pic: '🌷', sentence: 'Flowers grow in spring.' },
          { word: 'summer', pic: '🏖️', sentence: 'It’s hot in summer.' },
          { word: 'fall',   pic: '🍂', sentence: 'Leaves fall in the fall.' },
          { word: 'winter', pic: '⛄', sentence: 'It’s cold in winter.' }
        ]
      },
      {
        type: 'tip', title: 'American English Tip',
        html: 'Americans usually call autumn <b>fall</b> 🍂 — because the leaves fall!<br>' +
              'Ask: <i>“What’s the weather like today?”</i> — <i>“It’s sunny and hot!”</i><br>' +
              'In the U.S., temperature is in <b>°F</b> (Fahrenheit): 32°F is freezing, 90°F is hot!'
      }
    ],
    exercises: [
      { type: 'choice', q: '🌧️ What’s the weather like?', options: ['It’s rainy.', 'It’s sunny.', 'It’s snowy.'], answer: 'It’s rainy.' },
      { type: 'choice', q: 'In America, the season after summer is…', options: ['fall', 'spring'], answer: 'fall' },
      { type: 'choice', q: 'When do we make a snowman? ⛄', options: ['winter', 'summer', 'spring'], answer: 'winter' },
      { type: 'match', title: 'Match the season', pairs: [['🌷', 'spring'], ['🏖️', 'summer'], ['🍂', 'fall'], ['⛄', 'winter']] },
      { type: 'order', title: 'Build the question', words: ['What’s', 'the', 'weather', 'like?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'feelings', title: 'Feelings', icon: '😊', character: 'zara', level: 'Starter',
    video: null,
    intro: "How do you feel today? Happy? Sleepy? Let's learn feelings words!",
    sections: [
      {
        type: 'vocab', title: 'How Do You Feel?',
        items: [
          { word: 'happy',     pic: '😀', sentence: 'I feel happy!' },
          { word: 'sad',       pic: '😢', sentence: 'He feels sad.' },
          { word: 'angry',     pic: '😠', sentence: 'She is angry.' },
          { word: 'scared',    pic: '😨', sentence: 'I’m scared of the dark.' },
          { word: 'tired',     pic: '😴', sentence: 'I’m tired. Good night!' },
          { word: 'hungry',    pic: '😋', sentence: 'I’m hungry. Let’s eat!' },
          { word: 'surprised', pic: '😲', sentence: 'Wow! I’m surprised!' },
          { word: 'excited',   pic: '🤩', sentence: 'I’m excited for my birthday!' },
          { word: 'sick',      pic: '🤒', sentence: 'I’m sick. I have a cold.' },
          { word: 'silly',     pic: '🤪', sentence: 'Rory is so silly!' }
        ]
      },
      {
        type: 'dialogue', title: 'How Are You Feeling?',
        lines: [
          { who: 'zara',  text: 'Hi, Rory! How are you feeling today?' },
          { who: 'rory',  text: 'I feel sad. I lost my ball.' },
          { who: 'zara',  text: 'Oh no! Let’s look for it together.' },
          { who: 'rory',  text: 'Look! There it is! Now I feel happy!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'You get a big present! 🎁 You feel…', options: ['excited 🤩', 'sad 😢', 'tired 😴'], answer: 'excited 🤩' },
      { type: 'choice', q: 'It’s time for bed. You feel…', options: ['tired 😴', 'hungry 😋', 'angry 😠'], answer: 'tired 😴' },
      { type: 'fill', pic: '😋🍕', sentence: 'I’m ___. Let’s eat!', options: ['hungry', 'scared', 'sick'], answer: 'hungry' },
      { type: 'match', title: 'Match the face', pairs: [['😀', 'happy'], ['😢', 'sad'], ['😨', 'scared'], ['😲', 'surprised']] },
      { type: 'order', title: 'Build the question', words: ['How', 'do', 'you', 'feel?'] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'school', title: 'At School', icon: '🏫', character: 'max', level: 'Starter',
    video: null,
    intro: "Time for school! Let's learn the things in our classroom.",
    sections: [
      {
        type: 'vocab', title: 'In My Backpack',
        items: [
          { word: 'backpack', pic: '🎒', sentence: 'My backpack is heavy.' },
          { word: 'book',     pic: '📕', sentence: 'Open your book, please.' },
          { word: 'pencil',   pic: '✏️', sentence: 'I write with a pencil.' },
          { word: 'eraser',   svg: EO.ERASER_SVG, sentence: 'Oops! I need an eraser.' },
          { word: 'crayons',  pic: '🖍️', sentence: 'I color with crayons.' },
          { word: 'scissors', pic: '✂️', sentence: 'Cut the paper with scissors.' },
          { word: 'ruler',    pic: '📏', sentence: 'Draw a line with a ruler.' },
          { word: 'notebook', pic: '📓', sentence: 'Write in your notebook.' },
          { word: 'teacher',  pic: '🧑‍🏫', sentence: 'My teacher is nice.' },
          { word: 'desk',     pic: '🪑', sentence: 'Sit at your desk.' }
        ]
      },
      {
        type: 'tip', title: 'American School Words',
        html: 'In America we say <b>eraser</b> (not rubber) and <b>backpack</b>.<br>' +
              'Kids go to <b>kindergarten</b>, then <b>first grade</b>, <b>second grade</b>… Play time outside is <b>recess</b>!'
      },
      {
        type: 'tip', title: 'Classroom Phrases',
        html: '<i>“Can I go to the bathroom, please?”</i> 🚻 &nbsp; <i>“Can I borrow a pencil?”</i> ✏️ &nbsp; <i>“I don’t understand.”</i> 🤔 &nbsp; <i>“Can you help me, please?”</i> 🙋'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Oops! A mistake! What do you need?', options: ['an eraser', 'a backpack', 'scissors'], answer: 'an eraser' },
      { type: 'choice', q: 'What do you cut paper with?', options: ['✂️ scissors', '📏 a ruler', '🖍️ crayons'], answer: '✂️ scissors' },
      { type: 'fill', pic: '✏️', sentence: 'Can I ___ a pencil, please?', options: ['borrow', 'eat', 'wear'], answer: 'borrow' },
      { type: 'spell', word: 'book', pic: '📕', extra: 1 },
      { type: 'order', title: 'Build the sentence', words: ['Open', 'your', 'book,', 'please'] }
    ]
  }
];
