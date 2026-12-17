/*
 * KIDS LESSONS — American English.
 *
 * HOW TO ADD A LESSON: copy one object below and change it.
 *   id         unique, used in the URL (#/kids/lesson/<id>) and video file name
 *   character  rory | jelly | max | zara
 *   video      null for now → later 'videos/kids/<id>.mp4' or a YouTube link
 *   sections   vocab | tip | sentences | dialogue | song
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
  }
];
