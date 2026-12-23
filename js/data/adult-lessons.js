/*
 * ADULT LESSONS — American English, beginner → intermediate.
 * Same format as kids lessons (see kids-lessons.js for the field list).
 * Videos: put files in videos/adults/<id>.mp4 or use a YouTube link.
 */
window.EO = window.EO || {};

EO.adultLessons = [
  /* ------------------------------------------------------------------ */
  {
    id: 'introductions', title: 'Greetings & Introductions', icon: '🤝', level: 'Beginner',
    video: null,
    intro: 'Learn how Americans greet each other, introduce themselves, and make small talk.',
    sections: [
      {
        type: 'vocab', title: 'Key Phrases',
        items: [
          { word: 'Hi, how are you?',          pic: '👋', sentence: 'The most common greeting. Answer: “Good, thanks! And you?”' },
          { word: 'How’s it going?',           pic: '😊', sentence: 'Casual. Answer: “Pretty good!” or “Not bad.”' },
          { word: 'What’s up?',                pic: '🙌', sentence: 'Very casual, with friends. Answer: “Not much. You?”' },
          { word: 'Nice to meet you.',         pic: '🤝', sentence: 'When you meet someone for the first time. Answer: “Nice to meet you, too.”' },
          { word: 'What do you do?',           pic: '💼', sentence: 'Means “What is your job?” Answer: “I’m a nurse.”' },
          { word: 'Where are you from?',       pic: '🌎', sentence: 'Answer: “I’m from Mexico.” / “I’m from Chicago.”' },
          { word: 'Have a good one!',          pic: '✌️', sentence: 'A friendly way to say goodbye.' },
          { word: 'Take care!',                pic: '💛', sentence: 'Another friendly goodbye.' }
        ]
      },
      {
        type: 'dialogue', title: 'At a Party',
        lines: [
          { who: 'Emily', text: 'Hi! I don’t think we’ve met. I’m Emily.' },
          { who: 'Carlos', text: 'Hi, Emily. I’m Carlos. Nice to meet you.' },
          { who: 'Emily', text: 'Nice to meet you, too. So, where are you from?' },
          { who: 'Carlos', text: 'I’m from Colombia, but I live in Denver now.' },
          { who: 'Emily', text: 'Oh, cool! What do you do?' },
          { who: 'Carlos', text: 'I’m a software engineer. How about you?' },
          { who: 'Emily', text: 'I’m a teacher. I teach third grade.' }
        ]
      },
      {
        type: 'tip', title: 'Culture Note',
        html: '“How are you?” in the U.S. is usually a <b>greeting</b>, not a real question. A short, positive answer is normal: ' +
              '<i>“Good, thanks!”</i> Americans usually shake hands in formal situations and use first names quickly at work.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Someone says “How’s it going?” The best answer is…', options: ['Pretty good, thanks!', 'I am going to the store.', 'It is 5 o’clock.'], answer: 'Pretty good, thanks!' },
      { type: 'choice', q: '“What do you do?” asks about your…', options: ['job', 'hobby right now', 'address'], answer: 'job' },
      { type: 'fill', sentence: 'Nice to meet you, ___.', options: ['too', 'to', 'two'], answer: 'too' },
      { type: 'order', title: 'Put the words in order', words: ['Where', 'are', 'you', 'from?'] },
      { type: 'type', q: 'Complete the goodbye: “Have a good ___!”', answer: 'one' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'my-your-whose', title: 'What’s Your Name? (my, your, whose)', icon: '🪪', level: 'Beginner',
    video: null,
    intro: 'Ask and answer about names and things that belong to people: my, your, his, her, our, their — and “Whose is this?”',
    sections: [
      {
        type: 'vocab', title: 'Look and Listen',
        items: [
          { word: 'What’s your name?',      pic: '👋', sentence: '“My name’s Anna.” (name’s = name is)' },
          { word: 'This is my car.',        pic: '🚗', sentence: 'my = belongs to me' },
          { word: 'Is this your phone?',    pic: '📱', sentence: '“Yes, it is.” / “No, it isn’t.”' },
          { word: 'That’s his wallet.',     pic: '👛', sentence: 'his = belongs to him (a man or boy)' },
          { word: 'This is her laptop.',    pic: '💻', sentence: 'her = belongs to her (a woman or girl)' },
          { word: 'This is our house.',     pic: '🏠', sentence: 'our = belongs to us' },
          { word: 'That’s their dog.',      pic: '🐕', sentence: 'their = belongs to them' },
          { word: 'Whose keys are these?',  pic: '🔑', sentence: '“They’re my keys. Thank you!”' }
        ]
      },
      {
        type: 'tip', title: 'Possessive Words',
        html: `<table class="grammar">
          <tr><th>Person</th><th>Possessive</th><th>Example</th></tr>
          <tr><td>I</td><td><b>my</b></td><td>my book</td></tr>
          <tr><td>you</td><td><b>your</b></td><td>your book</td></tr>
          <tr><td>he</td><td><b>his</b></td><td>his book</td></tr>
          <tr><td>she</td><td><b>her</b></td><td>her book</td></tr>
          <tr><td>it</td><td><b>its</b></td><td>its color</td></tr>
          <tr><td>we</td><td><b>our</b></td><td>our book</td></tr>
          <tr><td>they</td><td><b>their</b></td><td>their book</td></tr>
        </table>
        For names, add <b>’s</b>: <i>Tom’s car, my sister’s phone.</i> Don’t confuse <b>its</b> (possessive) and <b>it’s</b> (= it is).`
      },
      {
        type: 'dialogue', title: 'Lost and Found',
        lines: [
          { who: 'Mia',  text: 'Excuse me. Is this your wallet?' },
          { who: 'Ben',  text: 'No, it isn’t. My wallet is brown.' },
          { who: 'Mia',  text: 'Whose wallet is it, then?' },
          { who: 'Ben',  text: 'I don’t know. Maybe it’s David’s.' },
          { who: 'Mia',  text: 'David! Is this your wallet?' },
          { who: 'David', text: 'Yes, it is! Thank you so much!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'She is my sister. ___ name is Anne.', options: ['Her', 'His', 'Their'], answer: 'Her' },
      { type: 'fill', sentence: 'Tom and Lisa live here. This is ___ house.', options: ['their', 'our', 'his'], answer: 'their' },
      { type: 'fill', sentence: '___ book is this? — It’s Tom’s.', options: ['Whose', 'Who', 'Who’s'], answer: 'Whose' },
      { type: 'choice', q: 'Choose the correct sentence.', options: ['The dog wants its toy.', 'The dog wants it’s toy.'], answer: 'The dog wants its toy.' },
      { type: 'order', title: 'Put the words in order', words: ['Is', 'this', 'your', 'camera?'] },
      { type: 'type', q: 'Short form: “My name is Sam.” → “My ___ Sam.”', answer: ['name’s', "name's"] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'to-be', title: 'The Verb “To Be”', icon: '🧩', level: 'Beginner',
    video: null,
    intro: 'Am, is, are — the most important verb in English. Learn the forms, contractions, negatives and questions.',
    sections: [
      {
        type: 'tip', title: 'Forms',
        html: `<table class="grammar">
          <tr><th>Full form</th><th>Contraction (spoken)</th><th>Negative</th></tr>
          <tr><td>I am</td><td>I’m</td><td>I’m not</td></tr>
          <tr><td>You are</td><td>You’re</td><td>You aren’t / You’re not</td></tr>
          <tr><td>He / She / It is</td><td>He’s / She’s / It’s</td><td>He isn’t / He’s not</td></tr>
          <tr><td>We / They are</td><td>We’re / They’re</td><td>We aren’t / They’re not</td></tr>
        </table>`
      },
      {
        type: 'vocab', title: 'Example Sentences',
        items: [
          { word: 'I’m a student.',            pic: '🎓', sentence: 'I + am → I’m' },
          { word: 'She’s a doctor.',           pic: '👩‍⚕️', sentence: 'She + is → She’s' },
          { word: 'They’re from Texas.',       pic: '🤠', sentence: 'They + are → They’re' },
          { word: 'It’s cold today.',          pic: '🥶', sentence: 'Use “it” for weather and time.' },
          { word: 'I’m not tired.',            pic: '💪', sentence: 'Negative: I’m not' },
          { word: 'Are you ready?',            pic: '❓', sentence: 'Question: put the verb first.' }
        ]
      },
      {
        type: 'tip', title: 'Questions & Short Answers',
        html: '<i>Are you a teacher?</i> — <b>Yes, I am.</b> / <b>No, I’m not.</b><br>' +
              '<i>Is he American?</i> — <b>Yes, he is.</b> / <b>No, he isn’t.</b><br>' +
              'Note: we don’t contract in short “yes” answers: say <b>“Yes, I am.”</b> (not “Yes, I’m.”)'
      },
      {
        type: 'dialogue', title: 'First Day of Class',
        lines: [
          { who: 'Ms. Lee', text: 'Hi! Are you a new student?' },
          { who: 'Jake',    text: 'Yes, I am. I’m Jake. I’m from Ohio.' },
          { who: 'Ms. Lee', text: 'Nice to meet you, Jake. Is this your first class?' },
          { who: 'Jake',    text: 'No, it isn’t. It’s my second class today. Are you a student, too?' },
          { who: 'Ms. Lee', text: 'No, I’m not. I’m the teacher! I’m Ms. Lee.' },
          { who: 'Jake',    text: 'Oh, sorry, Ms. Lee! Where is our classroom?' },
          { who: 'Ms. Lee', text: 'It’s room 12. The other students are there now.' },
          { who: 'Jake',    text: 'Great. I’m ready!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'She ___ a nurse.', options: ['am', 'is', 'are'], answer: 'is' },
      { type: 'fill', sentence: 'We ___ from Florida.', options: ['am', 'is', 'are'], answer: 'are' },
      { type: 'fill', sentence: 'I ___ not hungry.', options: ['am', 'is', 'are'], answer: 'am' },
      { type: 'choice', q: '“Are you busy?” — Choose the correct short answer.', options: ['Yes, I am.', 'Yes, I’m.', 'Yes, I is.'], answer: 'Yes, I am.' },
      { type: 'order', title: 'Make a question', words: ['Is', 'he', 'your', 'brother?'] },
      { type: 'type', q: 'Write the contraction of “they are”.', answer: ['they’re', "they're"] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'time-dates', title: 'Numbers, Time & Dates', icon: '🕒', level: 'Beginner',
    video: null,
    intro: 'Tell the time and say dates the American way — including the month/day/year format.',
    sections: [
      {
        type: 'vocab', title: 'Telling Time',
        items: [
          { word: 'It’s seven o’clock.',        pic: '🕖', sentence: '7:00' },
          { word: 'It’s seven-thirty.',         pic: '🕢', sentence: '7:30 — also “half past seven”' },
          { word: 'It’s a quarter after eight.', pic: '🕗', sentence: '8:15 — Americans say “after” (or “past”)' },
          { word: 'It’s a quarter to nine.',    pic: '🕘', sentence: '8:45 — also “a quarter of nine”' },
          { word: 'It’s noon.',                 pic: '🌞', sentence: '12:00 p.m. (midday)' },
          { word: 'It’s midnight.',             pic: '🌃', sentence: '12:00 a.m.' }
        ]
      },
      {
        type: 'tip', title: 'a.m. and p.m.',
        html: 'Americans use the <b>12-hour clock</b>: <b>a.m.</b> = morning (midnight to noon), <b>p.m.</b> = afternoon and evening. ' +
              '“The meeting is at <b>3 p.m.</b>” The 24-hour clock (“15:00”) is mostly used in the military and hospitals.'
      },
      {
        type: 'tip', title: 'Dates: Month / Day / Year',
        html: 'In the U.S. the <b>month comes first</b>: <b>07/04/2026</b> = <b>July 4th, 2026</b>.<br>' +
              'Say it: <i>“July fourth, twenty twenty-six.”</i> Use ordinal numbers for days: first, second, third, fourth… twenty-first.<br>' +
              'Prepositions: <b>on</b> Monday / on May 5th, <b>in</b> May / in 2026, <b>at</b> 6 p.m.'
      },
      {
        type: 'dialogue', title: 'Making Plans',
        lines: [
          { who: 'Anna', text: 'Hi, Tom! What time is it?' },
          { who: 'Tom', text: 'It’s a quarter to nine.' },
          { who: 'Anna', text: 'Great, I’m early. My class starts at 9:30.' },
          { who: 'Tom', text: 'Hey, when is your birthday?' },
          { who: 'Anna', text: 'It’s on June 10th. When is yours?' },
          { who: 'Tom', text: 'It’s in October — October 3rd.' },
          { who: 'Anna', text: 'Are you free on Saturday? I’m having a barbecue at noon.' },
          { who: 'Tom', text: 'This Saturday, May 16th?' },
          { who: 'Anna', text: 'Yes! It’s from noon to 4 p.m.' },
          { who: 'Tom', text: 'Sounds great. See you on Saturday!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'In the U.S., 03/05/2026 means…', options: ['March 5, 2026', 'May 3, 2026'], answer: 'March 5, 2026' },
      { type: 'choice', q: '8:15 is…', options: ['a quarter after eight', 'a quarter to eight', 'eight-forty-five'], answer: 'a quarter after eight' },
      { type: 'choice', q: '2:00 in the afternoon is…', options: ['2 p.m.', '2 a.m.'], answer: '2 p.m.' },
      { type: 'fill', sentence: 'My birthday is ___ June 10th.', options: ['on', 'in', 'at'], answer: 'on' },
      { type: 'fill', sentence: 'The class starts ___ 9 a.m.', options: ['on', 'in', 'at'], answer: 'at' },
      { type: 'type', q: 'Write the ordinal number for 3 (as a word).', answer: 'third' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'shopping', title: 'Money & Shopping', icon: '🛍️', level: 'Beginner',
    video: null,
    intro: 'Dollars, cents, coins, and the phrases you need in an American store.',
    sections: [
      {
        type: 'vocab', title: 'U.S. Money',
        items: [
          { word: 'a penny',   pic: '🪙', sentence: '1 cent (1¢)' },
          { word: 'a nickel',  pic: '🪙', sentence: '5 cents (5¢)' },
          { word: 'a dime',    pic: '🪙', sentence: '10 cents (10¢) — the smallest coin!' },
          { word: 'a quarter', pic: '🪙', sentence: '25 cents (25¢)' },
          { word: 'a dollar bill', pic: '💵', sentence: '$1 — “a buck” in casual English' },
          { word: '$4.99',     pic: '🏷️', sentence: 'Say: “four ninety-nine” or “four dollars and ninety-nine cents”' }
        ]
      },
      {
        type: 'vocab', title: 'In the Store',
        items: [
          { word: 'How much is this?',        pic: '💲', sentence: 'Asking the price.' },
          { word: 'Do you have this in a medium?', pic: '👕', sentence: 'Asking for a size: small, medium, large.' },
          { word: 'Can I try this on?',       pic: '🪞', sentence: 'The fitting room is where you try on clothes.' },
          { word: 'It’s on sale.',            pic: '🔖', sentence: 'The price is lower than usual.' },
          { word: 'Cash or card?',            pic: '💳', sentence: 'The cashier asks how you want to pay.' },
          { word: 'Can I get a receipt?',     pic: '🧾', sentence: 'The paper that shows what you bought.' }
        ]
      },
      {
        type: 'tip', title: 'Good to Know',
        html: 'In most U.S. states, <b>sales tax</b> is added at the register, so the price on the tag is not the final price. ' +
              'A shop is often called a <b>store</b>, and a shopping center is a <b>mall</b>.'
      },
      {
        type: 'dialogue', title: 'At the Store',
        lines: [
          { who: 'Lisa', text: 'Hi there! Can I help you?' },
          { who: 'Mike', text: 'Yes, please. How much is this jacket?' },
          { who: 'Lisa', text: 'It’s $40. But it’s on sale today, so it’s only $30.' },
          { who: 'Mike', text: 'Great! Do you have it in a medium?' },
          { who: 'Lisa', text: 'Yes, we do. Here you go. The fitting room is over there.' },
          { who: 'Mike', text: 'Thanks! It fits. I’ll take it.' },
          { who: 'Lisa', text: 'OK. With tax, that’s $32.40. Cash or card?' },
          { who: 'Mike', text: 'Card, please. Can I get a receipt?' },
          { who: 'Lisa', text: 'Sure. Here’s your receipt. Have a nice day!' },
          { who: 'Mike', text: 'Thanks, you too!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'A quarter is worth…', options: ['25 cents', '10 cents', '50 cents'], answer: '25 cents' },
      { type: 'choice', q: 'Which coin is 10 cents?', options: ['a dime', 'a nickel', 'a penny'], answer: 'a dime' },
      { type: 'match', title: 'Match the coin to its value', pairs: [['penny', '1¢'], ['nickel', '5¢'], ['dime', '10¢'], ['quarter', '25¢']] },
      { type: 'order', title: 'Put the words in order', words: ['How', 'much', 'is', 'this', 'jacket?'] },
      { type: 'fill', sentence: 'Can I ___ this on?', options: ['try', 'take', 'make'], answer: 'try' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'invitations', title: 'Invitations: “Would you like to…?”', icon: '🎉', level: 'Beginner',
    video: null,
    intro: 'Invite people, accept politely, and say no without being rude — the American way.',
    sections: [
      {
        type: 'vocab', title: 'Inviting',
        items: [
          { word: 'Would you like to come to dinner?', pic: '🍽️', sentence: 'Polite. Would you like + to + verb' },
          { word: 'Do you want to grab coffee?',       pic: '☕', sentence: 'Casual. “Grab coffee” = have a quick coffee' },
          { word: 'Are you free on Saturday?',         pic: '📅', sentence: 'Asking before you invite' },
          { word: 'Let’s go to the movies!',           pic: '🎬', sentence: 'Let’s + verb = a suggestion' },
          { word: 'How about Friday night?',           pic: '🌃', sentence: 'Suggesting a time' }
        ]
      },
      {
        type: 'vocab', title: 'Saying Yes and No',
        items: [
          { word: 'That’d be great!',                  pic: '👍', sentence: 'That’d = That would' },
          { word: 'I’d love to!',                      pic: '😍', sentence: 'Very enthusiastic yes' },
          { word: 'Sounds good!',                      pic: '👌', sentence: 'Casual yes' },
          { word: 'Sorry, I can’t. I have plans.',     pic: '🙏', sentence: 'Polite no — give a short reason' },
          { word: 'Maybe another time?',               pic: '🔁', sentence: 'Keeps the door open' },
          { word: 'Can I take a rain check?',          pic: '🌧️', sentence: 'American idiom: “not now, but later”' }
        ]
      },
      {
        type: 'dialogue', title: 'Weekend Plans',
        lines: [
          { who: 'Lauren', text: 'Hey, are you free on Saturday?' },
          { who: 'Omar',   text: 'I think so. Why?' },
          { who: 'Lauren', text: 'We’re having a barbecue. Would you like to come?' },
          { who: 'Omar',   text: 'I’d love to! Should I bring anything?' },
          { who: 'Lauren', text: 'Maybe some drinks? It starts at 4.' },
          { who: 'Omar',   text: 'Sounds good. See you then!' }
        ]
      },
      {
        type: 'dialogue', title: 'Maybe Another Time',
        lines: [
          { who: 'Jessica', text: 'Hi, Ryan! Do you want to grab coffee after work?' },
          { who: 'Ryan', text: 'Sorry, I can’t today. I have a doctor’s appointment.' },
          { who: 'Jessica', text: 'Oh, no problem. How about tomorrow?' },
          { who: 'Ryan', text: 'Tomorrow is busy too. Can I take a rain check?' },
          { who: 'Jessica', text: 'Sure! Are you free on Friday?' },
          { who: 'Ryan', text: 'Yes, I am. Friday sounds great.' },
          { who: 'Jessica', text: 'Let’s meet at the coffee shop at 5:30.' },
          { who: 'Ryan', text: 'Perfect! See you on Friday. Thanks for asking!' }
        ]
      },
      {
        type: 'tip', title: 'Grammar & Culture',
        html: '<b>Would you like…?</b> is more polite than <b>Do you want…?</b><br>' +
              '<i>Would you like <b>to come</b>?</i> (+ to + verb) &nbsp;·&nbsp; <i>Let’s <b>go</b>!</i> (no “to”)<br>' +
              'Americans often ask <b>“Should I bring anything?”</b> At a <b>potluck</b>, every guest brings a dish to share.'
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'Would you like ___ to the party?', options: ['to come', 'come', 'coming'], answer: 'to come' },
      { type: 'fill', sentence: 'Let’s ___ a movie tonight!', options: ['watch', 'to watch', 'watching'], answer: 'watch' },
      { type: 'choice', q: 'Which is the most polite way to say no?', options: ['Sorry, I can’t. I have plans. Maybe another time?', 'No.', 'I don’t want to.'], answer: 'Sorry, I can’t. I have plans. Maybe another time?' },
      { type: 'choice', q: '“Can I take a rain check?” means…', options: ['Not now, but maybe later', 'Is it going to rain?', 'Can I pay the bill?'], answer: 'Not now, but maybe later' },
      { type: 'order', title: 'Put the words in order', words: ['Are', 'you', 'free', 'on', 'Saturday?'] },
      { type: 'type', q: 'Short form: “That would be great!” → “___ be great!”', answer: ['That’d', "That'd"] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'food-offers', title: 'Food & Offers (some, any, much, many)', icon: '🛒', level: 'Beginner',
    video: null,
    intro: 'Offer food and drinks, shop for groceries, and learn countable and uncountable nouns.',
    sections: [
      {
        type: 'vocab', title: 'At the Grocery Store',
        items: [
          { word: 'a dozen eggs',      pic: '🥚', sentence: 'a dozen = 12' },
          { word: 'a gallon of milk',  pic: '🥛', sentence: 'Americans buy milk by the gallon (about 3.8 liters).' },
          { word: 'a loaf of bread',   pic: '🍞', sentence: 'bread = uncountable → a loaf of bread' },
          { word: 'a pound of cheese', pic: '🧀', sentence: '1 pound (lb) = about 450 grams' },
          { word: 'a bunch of bananas', pic: '🍌', sentence: 'a bunch of grapes / bananas' },
          { word: 'a bottle of water', pic: '💧', sentence: 'water = uncountable → a bottle of water' },
          { word: 'a can of soup',     pic: '🥫', sentence: 'Americans say “can” (British: tin)' },
          { word: 'a bag of chips',    pic: '🥔', sentence: 'chips = potato snacks in the U.S.' }
        ]
      },
      {
        type: 'tip', title: 'Countable or Uncountable?',
        html: `<table class="grammar">
          <tr><th></th><th>Countable (you can count them)</th><th>Uncountable</th></tr>
          <tr><td>Examples</td><td>an apple, two eggs, three cookies</td><td>water, milk, bread, rice, money</td></tr>
          <tr><td>➕</td><td>There are <b>some</b> apples.</td><td>There is <b>some</b> milk.</td></tr>
          <tr><td>➖ ❓</td><td>Are there <b>any</b> eggs? / There aren’t <b>any</b> eggs.</td><td>Is there <b>any</b> rice? / There isn’t <b>any</b> rice.</td></tr>
          <tr><td>How…?</td><td>How <b>many</b> eggs?</td><td>How <b>much</b> water?</td></tr>
        </table>
        Use <b>some</b> in offers, too: <i>“Would you like <b>some</b> coffee?”</i>`
      },
      {
        type: 'dialogue', title: 'Visiting a Friend',
        lines: [
          { who: 'Host',  text: 'Come on in! Would you like something to drink?' },
          { who: 'Guest', text: 'Yes, please. Do you have any iced tea?' },
          { who: 'Host',  text: 'Sure. Would you like some cookies, too?' },
          { who: 'Guest', text: 'No, thanks. I’m fine. Just the tea, please.' },
          { who: 'Host',  text: 'How much sugar do you want?' },
          { who: 'Guest', text: 'No sugar, thanks.' }
        ]
      },
      {
        type: 'dialogue', title: 'Making a Grocery List',
        lines: [
          { who: 'Emma', text: 'We need to go grocery shopping. Is there any milk?' },
          { who: 'Daniel', text: 'No, there isn’t any milk. Let’s get a gallon.' },
          { who: 'Emma', text: 'OK. How many eggs do we have?' },
          { who: 'Daniel', text: 'Just two. We need a dozen.' },
          { who: 'Emma', text: 'Are there any bananas?' },
          { who: 'Daniel', text: 'Yes, there are some bananas. But there isn’t any bread.' },
          { who: 'Emma', text: 'Let’s get a loaf of bread, too. How much money do we have?' },
          { who: 'Daniel', text: 'About $40. That’s enough!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'How ___ eggs do we need?', options: ['many', 'much'], answer: 'many' },
      { type: 'fill', sentence: 'How ___ milk is in the fridge?', options: ['much', 'many'], answer: 'much' },
      { type: 'fill', sentence: 'Is there ___ bread?', options: ['any', 'a', 'many'], answer: 'any' },
      { type: 'fill', sentence: 'Would you like ___ coffee?', options: ['some', 'any', 'a'], answer: 'some' },
      { type: 'choice', q: 'A dozen eggs is…', options: ['12 eggs', '10 eggs', '20 eggs'], answer: '12 eggs' },
      { type: 'choice', q: 'Which noun is uncountable?', options: ['rice', 'banana', 'cookie'], answer: 'rice' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'jobs', title: 'Jobs & Work', icon: '👩‍🔧', level: 'Beginner',
    video: null,
    intro: 'Talk about jobs and workplaces: “What do you do?” — “I’m a nurse. I work at a hospital.”',
    sections: [
      {
        type: 'vocab', title: 'Jobs',
        items: [
          { word: 'a nurse',           pic: '🧑‍⚕️', sentence: 'A nurse works at a hospital.' },
          { word: 'a teacher',         pic: '🧑‍🏫', sentence: 'A teacher works at a school.' },
          { word: 'a cashier',         pic: '🧾', sentence: 'A cashier works at a store.' },
          { word: 'a server',          pic: '🍽️', sentence: 'A server works at a restaurant. (Also: waiter/waitress)' },
          { word: 'a cook',            pic: '🧑‍🍳', sentence: 'A cook makes food in a kitchen.' },
          { word: 'a mechanic',        pic: '🧑‍🔧', sentence: 'A mechanic fixes cars at a garage.' },
          { word: 'an engineer',       pic: '👷', sentence: 'An engineer designs things.' },
          { word: 'an accountant',     pic: '🧮', sentence: 'An accountant works with money and taxes.' },
          { word: 'a police officer',  pic: '👮', sentence: 'A police officer keeps people safe.' },
          { word: 'a firefighter',     pic: '🧑‍🚒', sentence: 'A firefighter puts out fires.' },
          { word: 'a mail carrier',    pic: '📬', sentence: 'A mail carrier delivers mail. (British: postman)' },
          { word: 'a software developer', pic: '💻', sentence: 'A developer writes computer programs.' }
        ]
      },
      {
        type: 'tip', title: 'Grammar Tips',
        html: 'Use <b>a / an</b> with jobs: <i>I’m <b>a</b> nurse. She’s <b>an</b> engineer.</i> (not “I’m nurse”)<br>' +
              '<b>work at</b> + place: <i>I work at a bank.</i> &nbsp; <b>work for</b> + company: <i>I work for a big bank.</i> &nbsp; <b>work in</b> + field: <i>I work in sales.</i><br>' +
              'Americans often use gender-neutral job names: <b>server</b>, <b>firefighter</b>, <b>police officer</b>, <b>mail carrier</b>.'
      },
      {
        type: 'dialogue', title: 'Small Talk',
        lines: [
          { who: 'Nick',  text: 'So, what do you do?' },
          { who: 'Priya', text: 'I’m a nurse. I work at Mercy Hospital.' },
          { who: 'Nick',  text: 'Wow, that’s a hard job. Do you like it?' },
          { who: 'Priya', text: 'I love it, but the hours are long. What about you?' },
          { who: 'Nick',  text: 'I work in sales for a tech company.' }
        ]
      },
      {
        type: 'dialogue', title: 'A Job Interview',
        lines: [
          { who: 'Ms. Carter', text: 'Good morning! Please have a seat.' },
          { who: 'Kevin', text: 'Thank you. Nice to meet you.' },
          { who: 'Ms. Carter', text: 'So, tell me about yourself. What do you do now?' },
          { who: 'Kevin', text: 'I’m a cook. I work at a small restaurant downtown.' },
          { who: 'Ms. Carter', text: 'Why do you want to work for our company?' },
          { who: 'Kevin', text: 'I want to learn new things, and I love working with people.' },
          { who: 'Ms. Carter', text: 'Great. Can you work on weekends?' },
          { who: 'Kevin', text: 'Yes, I can. I’m free on Saturdays and Sundays.' },
          { who: 'Ms. Carter', text: 'Perfect. We’ll call you next week.' },
          { who: 'Kevin', text: 'Thank you for your time!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'She’s ___ engineer.', options: ['an', 'a', '—'], answer: 'an' },
      { type: 'fill', sentence: 'I work ___ a hospital.', options: ['at', 'to', 'on'], answer: 'at' },
      { type: 'choice', q: 'Who fixes cars?', options: ['a mechanic', 'a cashier', 'an accountant'], answer: 'a mechanic' },
      { type: 'choice', q: 'The American, gender-neutral word for “postman” is…', options: ['mail carrier', 'post officer', 'letter man'], answer: 'mail carrier' },
      { type: 'match', title: 'Match the job and the place', pairs: [['teacher', 'school'], ['nurse', 'hospital'], ['server', 'restaurant'], ['cashier', 'store']] },
      { type: 'order', title: 'Put the words in order', words: ['What', 'do', 'you', 'do?'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'comparing', title: 'Comparing Things (bigger, the biggest)', icon: '📊', level: 'Beginner',
    video: null,
    intro: 'Compare people, places and things with comparatives and superlatives — and give your opinion.',
    sections: [
      {
        type: 'vocab', title: 'Examples',
        items: [
          { word: 'Texas is bigger than California.', pic: '🤠', sentence: 'big → bigger (short adjective + -er)' },
          { word: 'Alaska is the biggest state.',      pic: '🏔️', sentence: 'big → the biggest (+ -est)' },
          { word: 'The train is cheaper than a plane.', pic: '🚆', sentence: 'cheap → cheaper' },
          { word: 'This phone is more expensive.',    pic: '📱', sentence: 'long adjective → more + adjective' },
          { word: 'It’s the most beautiful park.',    pic: '🌳', sentence: 'long adjective → the most + adjective' },
          { word: 'This pizza is better.',            pic: '🍕', sentence: 'good → better → the best' },
          { word: 'The traffic is worse today.',      pic: '🚗', sentence: 'bad → worse → the worst' },
          { word: 'My car is as fast as yours.',      pic: '🏎️', sentence: 'as + adjective + as = the same' }
        ]
      },
      {
        type: 'tip', title: 'Rules',
        html: `<table class="grammar">
          <tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr>
          <tr><td>small, cheap (1 syllable)</td><td>small<b>er</b>, cheap<b>er</b></td><td>the small<b>est</b>, the cheap<b>est</b></td></tr>
          <tr><td>big, hot (short vowel + consonant)</td><td>big<b>ger</b>, hot<b>ter</b></td><td>the big<b>gest</b>, the hot<b>test</b></td></tr>
          <tr><td>easy, happy (-y)</td><td>eas<b>ier</b>, happ<b>ier</b></td><td>the eas<b>iest</b>, the happ<b>iest</b></td></tr>
          <tr><td>expensive (long)</td><td><b>more</b> expensive</td><td><b>the most</b> expensive</td></tr>
          <tr><td>good / bad / far</td><td>better / worse / farther</td><td>the best / the worst / the farthest</td></tr>
        </table>
        Use <b>than</b> after a comparative: <i>bigger <b>than</b></i> (not “bigger that”).`
      },
      {
        type: 'tip', title: 'Giving Opinions',
        html: '<i>“I think the blue one is better.”</i> — <i>“I agree.”</i> / <i>“Really? I don’t think so. I like the red one.”</i>'
      },
      {
        type: 'dialogue', title: 'Which Apartment?',
        lines: [
          { who: 'Rachel', text: 'So, which apartment do you like better?' },
          { who: 'Mike', text: 'I like the one on Oak Street. It’s bigger than the other one.' },
          { who: 'Rachel', text: 'Yes, but it’s more expensive. The Pine Street apartment is cheaper.' },
          { who: 'Mike', text: 'That’s true. But the Oak Street kitchen is the nicest kitchen we saw.' },
          { who: 'Rachel', text: 'I agree. The kitchen is great. But Pine Street is closer to my office.' },
          { who: 'Mike', text: 'How far is it?' },
          { who: 'Rachel', text: 'It’s only ten minutes. Oak Street is twenty-five minutes away.' },
          { who: 'Mike', text: 'Hmm. The traffic is worse in the morning, too.' },
          { who: 'Rachel', text: 'So, I think Pine Street is the best choice for us.' },
          { who: 'Mike', text: 'OK, you’re right. Cheaper and closer is better!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'New York is ___ than Boston.', options: ['bigger', 'more big', 'biggest'], answer: 'bigger' },
      { type: 'fill', sentence: 'This is ___ restaurant in town.', options: ['the best', 'the better', 'the goodest'], answer: 'the best' },
      { type: 'fill', sentence: 'Flying is ___ than driving.', options: ['more expensive', 'expensiver', 'most expensive'], answer: 'more expensive' },
      { type: 'fill', sentence: 'My test was easy, but your test was ___.', options: ['easier', 'more easy', 'easyer'], answer: 'easier' },
      { type: 'choice', q: 'Choose the correct sentence.', options: ['She is taller than me.', 'She is taller that me.', 'She is more tall than me.'], answer: 'She is taller than me.' },
      { type: 'type', q: 'Write the comparative of “bad”.', answer: 'worse' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'restaurant', title: 'At a Restaurant & Coffee Shop', icon: '☕', level: 'Elementary',
    video: null,
    intro: 'Order food and coffee like an American: “Can I get…?”, “for here or to go?”, the check, and tipping.',
    sections: [
      {
        type: 'vocab', title: 'Useful Phrases',
        items: [
          { word: 'Table for two, please.',      pic: '🍽️', sentence: 'When you arrive at a restaurant.' },
          { word: 'Can I get a coffee?',         pic: '☕', sentence: 'Very common and polite in American English.' },
          { word: 'I’ll have the burger.',       pic: '🍔', sentence: 'Ordering from the menu.' },
          { word: 'For here or to go?',          pic: '🥡', sentence: '“To go” = take it with you.' },
          { word: 'Could we get the check, please?', pic: '🧾', sentence: 'Americans say “check” (British: “bill”).' },
          { word: 'Can I get a refill?',         pic: '🥤', sentence: 'Many U.S. restaurants offer free soda refills.' }
        ]
      },
      {
        type: 'dialogue', title: 'Ordering Coffee',
        lines: [
          { who: 'Barista', text: 'Hi there! What can I get for you?' },
          { who: 'Customer', text: 'Hi! Can I get a large iced latte, please?' },
          { who: 'Barista', text: 'Sure. What kind of milk?' },
          { who: 'Customer', text: 'Oat milk, please.' },
          { who: 'Barista', text: 'Is that for here or to go?' },
          { who: 'Customer', text: 'To go, please.' },
          { who: 'Barista', text: 'That’ll be $5.75. Can I get a name for the order?' }
        ]
      },
      {
        type: 'dialogue', title: 'At Dinner',
        lines: [
          { who: 'Server', text: 'Hi, welcome in! Are you ready to order?' },
          { who: 'Mark', text: 'Yes. I’ll have the chicken sandwich, please.' },
          { who: 'Server', text: 'Sure. Would you like fries or a salad with that?' },
          { who: 'Mark', text: 'Fries, please. And can I get a lemonade?' },
          { who: 'Server', text: 'Of course. Anything else?' },
          { who: 'Mark', text: 'No, that’s all. Thanks.' },
          { who: 'Server', text: 'How is everything?' },
          { who: 'Mark', text: 'It’s delicious, thank you! Could I get the check, please?' },
          { who: 'Server', text: 'Sure, here you go. Pay whenever you’re ready.' },
          { who: 'Mark', text: 'Thanks! Keep the change.' }
        ]
      },
      {
        type: 'tip', title: 'Tipping in the U.S.',
        html: 'At sit-down restaurants, people usually <b>tip 15–20%</b> of the bill for the server. Tips are a big part of servers’ pay. ' +
              'At coffee shops and counters, tipping is optional.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'At the end of the meal in the U.S., you ask for the…', options: ['check', 'receipt book', 'menu'], answer: 'check' },
      { type: 'choice', q: '“For here or to go?” — You want to take it home. You say…', options: ['To go, please.', 'For here, please.', 'Go here.'], answer: 'To go, please.' },
      { type: 'choice', q: 'A usual tip at an American restaurant is…', options: ['15–20%', '0%', '50%'], answer: '15–20%' },
      { type: 'order', title: 'Put the words in order', words: ['Can', 'I', 'get', 'a', 'refill?'] },
      { type: 'fill', sentence: 'I’ll ___ the chicken salad, please.', options: ['have', 'has', 'having'], answer: 'have' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'daily-routine', title: 'Daily Routines (Present Simple)', icon: '⏰', level: 'Elementary',
    video: null,
    intro: 'Talk about habits and routines with the present simple — and remember the -s for he, she and it!',
    sections: [
      {
        type: 'vocab', title: 'Routine Verbs',
        items: [
          { word: 'wake up',        pic: '⏰', sentence: 'I wake up at 6:30.' },
          { word: 'take a shower',  pic: '🚿', sentence: 'She takes a shower in the morning.' },
          { word: 'eat breakfast',  pic: '🥣', sentence: 'We eat breakfast at 7.' },
          { word: 'commute',        pic: '🚗', sentence: 'He commutes to work by car.' },
          { word: 'work',           pic: '💻', sentence: 'I work from 9 to 5.' },
          { word: 'cook dinner',    pic: '🍳', sentence: 'My husband cooks dinner.' },
          { word: 'go to bed',      pic: '🛏️', sentence: 'They go to bed at 11.' }
        ]
      },
      {
        type: 'tip', title: 'Grammar: Present Simple',
        html: `<table class="grammar">
          <tr><th></th><th>I / You / We / They</th><th>He / She / It</th></tr>
          <tr><td>➕</td><td>I <b>work</b>.</td><td>She <b>works</b>.</td></tr>
          <tr><td>➖</td><td>I <b>don’t</b> work.</td><td>She <b>doesn’t</b> work.</td></tr>
          <tr><td>❓</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr>
        </table>
        Frequency words go <b>before</b> the main verb: <i>I <b>always</b> drink coffee. He <b>never</b> eats breakfast.</i>`
      },
      {
        type: 'dialogue', title: 'A Typical Day',
        lines: [
          { who: 'Sarah', text: 'What time do you usually get up?' },
          { who: 'Jake', text: 'I get up at 6:30 on weekdays. How about you?' },
          { who: 'Sarah', text: 'Wow, that’s early! I usually wake up at 8.' },
          { who: 'Jake', text: 'Do you eat breakfast?' },
          { who: 'Sarah', text: 'No, I don’t. I just have a cup of coffee.' },
          { who: 'Jake', text: 'Really? I always eat a big breakfast. How do you get to work?' },
          { who: 'Sarah', text: 'I take the bus. It takes about 20 minutes.' },
          { who: 'Jake', text: 'I drive. My commute is almost an hour!' },
          { who: 'Sarah', text: 'That’s long! What do you do in the evening?' },
          { who: 'Jake', text: 'I usually cook dinner and watch TV. I go to bed at 10.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'She ___ up at 6 a.m.', options: ['wake', 'wakes', 'waking'], answer: 'wakes' },
      { type: 'fill', sentence: 'They ___ like coffee.', options: ['don’t', 'doesn’t'], answer: 'don’t' },
      { type: 'fill', sentence: '___ he work on Saturdays?', options: ['Do', 'Does', 'Is'], answer: 'Does' },
      { type: 'order', title: 'Put the words in order', words: ['I', 'always', 'drink', 'coffee', 'in', 'the', 'morning'] },
      { type: 'type', q: 'Write the he/she form of “go”: She ___ to bed at 10.', answer: 'goes' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'present-continuous', title: 'What Are You Doing Now? (Present Continuous)', icon: '📞', level: 'Elementary',
    video: null,
    intro: 'Talk about actions happening right now — and learn when to use “I work” vs. “I’m working.”',
    sections: [
      {
        type: 'vocab', title: 'Right Now…',
        items: [
          { word: 'I’m cooking dinner.',        pic: '🍳', sentence: 'am/is/are + verb-ing' },
          { word: 'She’s talking on the phone.', pic: '📞', sentence: 'She is talking.' },
          { word: 'They’re working in the yard.', pic: '🌻', sentence: 'Americans say “yard” (British: garden).' },
          { word: 'He’s driving to work.',      pic: '🚗', sentence: 'drive → driving (drop the e)' },
          { word: 'We’re watching a movie.',    pic: '🎬', sentence: 'Americans say “movie” (British: film).' },
          { word: 'It’s raining.',              pic: '🌧️', sentence: 'Weather happening now.' },
          { word: 'The kids are swimming.',     pic: '🏊', sentence: 'swim → swimming (double the m)' }
        ]
      },
      {
        type: 'tip', title: 'Now vs. Usually',
        html: `<table class="grammar">
          <tr><th>Present continuous (now)</th><th>Present simple (usually)</th></tr>
          <tr><td>I’m <b>working</b> from home <b>today</b>.</td><td>I <b>work</b> in an office <b>every day</b>.</td></tr>
          <tr><td>Look! It’s <b>snowing</b>.</td><td>It <b>snows</b> a lot in Chicago.</td></tr>
          <tr><td>What <b>are</b> you <b>doing</b>?</td><td>What <b>do</b> you <b>do</b>? (= your job)</td></tr>
        </table>
        Signal words: <b>now, right now, at the moment, today, Look!, Listen!</b> → continuous.
        Some verbs are usually <b>not</b> continuous: <i>know, like, want, need, believe</i>. Say “I <b>know</b>” (not “I’m knowing”).`
      },
      {
        type: 'dialogue', title: 'On the Phone',
        lines: [
          { who: 'Sarah', text: 'Hey, Mike! What are you doing?' },
          { who: 'Mike',  text: 'I’m making lunch. What’s up?' },
          { who: 'Sarah', text: 'We’re going to the park. Do you want to come?' },
          { who: 'Mike',  text: 'Sure! Is it raining there?' },
          { who: 'Sarah', text: 'No, the sun is shining. See you in twenty minutes!' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Airport',
        lines: [
          { who: 'Kate', text: 'Hi, Ben! Can you hear me?' },
          { who: 'Ben',  text: 'Yes, but it’s really loud. Where are you?' },
          { who: 'Kate', text: 'I’m at the airport. I’m waiting for my flight to Miami.' },
          { who: 'Ben',  text: 'Nice! Are you traveling for work?' },
          { who: 'Kate', text: 'No, I’m visiting my sister this week.' },
          { who: 'Ben',  text: 'That’s great. Is your flight on time?' },
          { who: 'Kate', text: 'No, it’s delayed. So I’m eating a sandwich and reading a book.' },
          { who: 'Ben',  text: 'Ha! I’m sitting in traffic, so I understand.' },
          { who: 'Kate', text: 'Oh no! Are you driving right now?' },
          { who: 'Ben',  text: 'No, don’t worry. My wife is driving. Have a safe flight!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'Be quiet! The baby ___.', options: ['is sleeping', 'sleeps', 'sleep'], answer: 'is sleeping' },
      { type: 'fill', sentence: 'I usually ___ the bus to work.', options: ['take', 'am taking', 'taking'], answer: 'take' },
      { type: 'fill', sentence: 'Look! It ___.', options: ['is snowing', 'snows', 'snow'], answer: 'is snowing' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['I know the answer.', 'I’m knowing the answer.'], answer: 'I know the answer.' },
      { type: 'order', title: 'Make a question', words: ['What', 'are', 'you', 'doing', 'right', 'now?'] },
      { type: 'type', q: 'Write the -ing form of “swim”.', answer: 'swimming' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'directions', title: 'Asking for Directions', icon: '🗺️', level: 'Elementary',
    video: null,
    intro: 'Find your way in an American city: blocks, intersections, and “take a left.”',
    sections: [
      {
        type: 'vocab', title: 'Direction Words',
        items: [
          { word: 'Go straight.',          pic: '⬆️', sentence: 'Go straight for two blocks.' },
          { word: 'Turn left. / Take a left.', pic: '⬅️', sentence: 'Take a left on Main Street.' },
          { word: 'Turn right. / Take a right.', pic: '➡️', sentence: 'Turn right at the light.' },
          { word: 'a block',               pic: '🏙️', sentence: 'The distance between two streets. “It’s three blocks away.”' },
          { word: 'an intersection',       pic: '🚦', sentence: 'Where two streets cross.' },
          { word: 'on the corner',         pic: '📍', sentence: 'The bank is on the corner of 5th and Main.' },
          { word: 'across from',           pic: '↔️', sentence: 'The café is across from the park.' },
          { word: 'downtown',              pic: '🌆', sentence: 'The center of an American city.' }
        ]
      },
      {
        type: 'dialogue', title: 'Excuse Me…',
        lines: [
          { who: 'Tourist', text: 'Excuse me, how do I get to the train station?' },
          { who: 'Local',   text: 'Sure! Go straight for two blocks and take a left on Oak Street.' },
          { who: 'Tourist', text: 'Two blocks, then left on Oak?' },
          { who: 'Local',   text: 'Yep. It’s on the right, across from the post office.' },
          { who: 'Tourist', text: 'Is it far?' },
          { who: 'Local',   text: 'No, it’s about a five-minute walk.' },
          { who: 'Tourist', text: 'Thanks so much!' }
        ]
      },
      {
        type: 'dialogue', title: 'Finding a Pharmacy',
        lines: [
          { who: 'Lucy', text: 'Excuse me. Is there a pharmacy near here?' },
          { who: 'Dan',  text: 'Yes, there’s one on Main Street. Are you walking or driving?' },
          { who: 'Lucy', text: 'I’m walking.' },
          { who: 'Dan',  text: 'OK. Go straight for three blocks to the intersection.' },
          { who: 'Lucy', text: 'Three blocks, and then?' },
          { who: 'Dan',  text: 'Then take a right on Main. The pharmacy is on the corner, across from the bank.' },
          { who: 'Lucy', text: 'Is it far from here?' },
          { who: 'Dan',  text: 'Not really. It’s about ten minutes on foot.' },
          { who: 'Lucy', text: 'Great. Thank you so much!' },
          { who: 'Dan',  text: 'You’re welcome. Have a nice day!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'In an American city, “three blocks away” describes…', options: ['a distance', 'a building', 'a bus'], answer: 'a distance' },
      { type: 'choice', q: '“Take a left” means…', options: ['turn left', 'go back', 'stop'], answer: 'turn left' },
      { type: 'fill', sentence: 'The café is across ___ the park.', options: ['from', 'of', 'to'], answer: 'from' },
      { type: 'order', title: 'Put the words in order', words: ['How', 'do', 'I', 'get', 'to', 'the', 'museum?'] },
      { type: 'match', title: 'Match the sign to the meaning', pairs: [['⬆️', 'go straight'], ['⬅️', 'turn left'], ['➡️', 'turn right'], ['🚦', 'intersection']] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'health', title: 'Health: At the Doctor', icon: '🩺', level: 'Elementary',
    video: null,
    intro: '“What’s the matter?” Describe how you feel, make a doctor’s appointment, and get medicine at the pharmacy.',
    sections: [
      {
        type: 'vocab', title: 'What’s the Matter?',
        items: [
          { word: 'I have a headache.',      pic: '🤕', sentence: 'My head hurts.' },
          { word: 'I have a sore throat.',   pic: '🗣️', sentence: 'It hurts when I swallow.' },
          { word: 'I have a fever.',         pic: '🤒', sentence: 'My temperature is 101°F.' },
          { word: 'I have a cold.',          pic: '🤧', sentence: 'I’m sneezing and my nose is runny.' },
          { word: 'I have a cough.',         pic: '😷', sentence: 'I’m coughing a lot.' },
          { word: 'I have a stomachache.',   pic: '🤢', sentence: 'My stomach hurts.' },
          { word: 'My back hurts.',          pic: '🦴', sentence: '[body part] + hurts' },
          { word: 'I feel dizzy.',           pic: '😵‍💫', sentence: 'Everything is spinning.' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Doctor’s Office',
        lines: [
          { who: 'Doctor',  text: 'Hi, I’m Dr. Lee. What seems to be the problem?' },
          { who: 'Patient', text: 'I have a sore throat and a fever.' },
          { who: 'Doctor',  text: 'How long have you felt this way?' },
          { who: 'Patient', text: 'Since Monday.' },
          { who: 'Doctor',  text: 'OK, it looks like strep throat. I’ll write you a prescription. You should rest and drink lots of fluids.' },
          { who: 'Patient', text: 'Thank you. Do I need to come back?' },
          { who: 'Doctor',  text: 'Only if you don’t feel better in a few days.' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Pharmacy',
        lines: [
          { who: 'Megan', text: 'Hi there. How can I help you?' },
          { who: 'Chris', text: 'Hi. I’m here to pick up a prescription for Chris Wilson.' },
          { who: 'Megan', text: 'Sure. Can I see your insurance card, please?' },
          { who: 'Chris', text: 'Here you go.' },
          { who: 'Megan', text: 'Thanks. Here’s your medicine. Take one pill twice a day, with food.' },
          { who: 'Chris', text: 'Twice a day, with food. Got it.' },
          { who: 'Megan', text: 'And you shouldn’t drink alcohol with it. How are you feeling?' },
          { who: 'Chris', text: 'Not great. I have a bad cough and a headache.' },
          { who: 'Megan', text: 'I’m sorry. You should get some rest and drink lots of water.' },
          { who: 'Chris', text: 'I will. Thanks for your help!' }
        ]
      },
      {
        type: 'tip', title: 'Advice: should / shouldn’t',
        html: '<i>You <b>should</b> see a doctor.</i> &nbsp; <i>You <b>shouldn’t</b> go to work.</i> &nbsp; <i>You <b>need to</b> take this medicine twice a day.</i><br>' +
              '🇺🇸 <b>Good to know:</b> In the U.S., medicine is sold at a <b>pharmacy</b> or <b>drugstore</b>. You often show your <b>insurance card</b> at the doctor’s office. ' +
              'For small problems, go to <b>urgent care</b>. In an emergency, call <b>911</b>.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'The doctor asks “What’s the matter?” — The best answer is…', options: ['I have a headache.', 'I’m a matter.', 'It’s Tuesday.'], answer: 'I have a headache.' },
      { type: 'fill', sentence: 'You have a fever. You ___ stay home.', options: ['should', 'shouldn’t', 'should to'], answer: 'should' },
      { type: 'fill', sentence: 'My back ___.', options: ['hurts', 'hurt', 'is hurt me'], answer: 'hurts' },
      { type: 'choice', q: 'In the U.S., the emergency phone number is…', options: ['911', '999', '112'], answer: '911' },
      { type: 'choice', q: 'Where do you pick up a prescription?', options: ['at a pharmacy', 'at a bakery', 'at the post office'], answer: 'at a pharmacy' },
      { type: 'type', q: '“I have a sore ___.” (It hurts when I swallow.)', answer: 'throat' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'home', title: 'Where I Live (Home & Address)', icon: '🏡', level: 'Elementary',
    video: null,
    intro: 'Talk about your home, give your address the American way, and say where things are.',
    sections: [
      {
        type: 'vocab', title: 'Rooms and Places',
        items: [
          { word: 'the living room', pic: '🛋️', sentence: 'We watch TV in the living room.' },
          { word: 'the kitchen',     pic: '🍳', sentence: 'I cook in the kitchen.' },
          { word: 'the bedroom',     pic: '🛏️', sentence: 'My apartment has two bedrooms.' },
          { word: 'the bathroom',    pic: '🛁', sentence: 'Americans say “bathroom” for the toilet, too.' },
          { word: 'the yard',        pic: '🌳', sentence: 'The kids play in the backyard. (British: garden)' },
          { word: 'the garage',      pic: '🚗', sentence: 'The car is in the garage.' },
          { word: 'the first floor', pic: '🏢', sentence: 'In the U.S., the first floor = the ground floor.' }
        ]
      },
      {
        type: 'vocab', title: 'Where Is It?',
        items: [
          { word: 'in',            pic: '📦', sentence: 'The keys are in the drawer.' },
          { word: 'on',            pic: '🍎', sentence: 'The apple is on the table.' },
          { word: 'under',         pic: '🐈', sentence: 'The cat is under the bed.' },
          { word: 'next to',       pic: '🛋️', sentence: 'The lamp is next to the couch.' },
          { word: 'between',       pic: '📚', sentence: 'The bank is between the café and the park.' },
          { word: 'behind',        pic: '🌲', sentence: 'The garage is behind the house.' },
          { word: 'in front of',   pic: '🚌', sentence: 'The bus stop is in front of the school.' }
        ]
      },
      {
        type: 'tip', title: 'American Addresses',
        html: 'An American address looks like this:<br><code>Maria Lopez<br>125 Oak Street, Apt. 4B<br>Springfield, IL 62704</code><br>' +
              'Number + street, then apartment, then <b>city, state (2 letters), ZIP code</b>.<br>' +
              'Prepositions: I live <b>in</b> Springfield. I live <b>on</b> Oak Street. I live <b>at</b> 125 Oak Street.'
      },
      {
        type: 'dialogue', title: 'A New Apartment',
        lines: [
          { who: 'Hannah', text: 'Hi, Josh! I heard you moved. Where do you live now?' },
          { who: 'Josh',   text: 'I live on Maple Avenue, in a new apartment building.' },
          { who: 'Hannah', text: 'Nice! What’s your address?' },
          { who: 'Josh',   text: 'It’s 48 Maple Avenue, Apartment 3C.' },
          { who: 'Hannah', text: 'Is it big?' },
          { who: 'Josh',   text: 'Not really. It has one bedroom, a small kitchen, and a living room.' },
          { who: 'Hannah', text: 'Is there a yard?' },
          { who: 'Josh',   text: 'No, but there’s a park behind the building.' },
          { who: 'Hannah', text: 'That sounds great. Is it near the bus stop?' },
          { who: 'Josh',   text: 'Yes, the bus stop is right in front of my building!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I live ___ Oak Street.', options: ['on', 'in', 'at'], answer: 'on' },
      { type: 'fill', sentence: 'I live ___ 125 Oak Street.', options: ['at', 'on', 'in'], answer: 'at' },
      { type: 'fill', sentence: 'The cat is ___ the bed. (You can’t see it!)', options: ['under', 'on', 'between'], answer: 'under' },
      { type: 'choice', q: 'In an American address, “62704” is the…', options: ['ZIP code', 'phone number', 'apartment number'], answer: 'ZIP code' },
      { type: 'choice', q: 'In the U.S., the “first floor” is…', options: ['the ground floor', 'one floor above the ground'], answer: 'the ground floor' },
      { type: 'order', title: 'Put the words in order', words: ['The', 'keys', 'are', 'on', 'the', 'table'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'phone', title: 'On the Phone & Appointments', icon: '📱', level: 'Elementary',
    video: null,
    intro: 'Make phone calls, leave messages, say phone numbers, and book or change appointments.',
    sections: [
      {
        type: 'vocab', title: 'Phone Phrases',
        items: [
          { word: 'Hi, this is Anna.',              pic: '👋', sentence: 'On the phone, say “This is…” (not “I am…”)' },
          { word: 'Can I speak to Mr. Brown?',      pic: '📞', sentence: 'Polite: “May I speak to…?”' },
          { word: 'Hold on a second, please.',      pic: '⏳', sentence: '= wait' },
          { word: 'Can I leave a message?',         pic: '📝', sentence: 'When the person isn’t there' },
          { word: 'Could you spell that, please?',  pic: '🔤', sentence: 'For names and emails' },
          { word: 'Sorry, you’re breaking up.',     pic: '📶', sentence: 'The connection is bad.' },
          { word: 'I’ll call you back.',            pic: '🔁', sentence: 'I will call you later.' }
        ]
      },
      {
        type: 'vocab', title: 'Appointments',
        items: [
          { word: 'I’d like to make an appointment.', pic: '📅', sentence: 'With a doctor, dentist, hairdresser…' },
          { word: 'Does Tuesday at 3 work for you?',  pic: '🕒', sentence: '“work for you” = is it OK for you' },
          { word: 'I need to reschedule.',            pic: '🔄', sentence: 'Change the time of an appointment' },
          { word: 'I need to cancel my appointment.', pic: '❌', sentence: 'Americans spell it: canceled' }
        ]
      },
      {
        type: 'tip', title: 'Saying Phone Numbers',
        html: 'U.S. numbers have 10 digits: <b>(312) 555-0147</b>. Say each digit: <i>“three-one-two, five-five-five, oh-one-four-seven.”</i> ' +
              'Americans often say <b>“oh”</b> for 0. The first three digits are the <b>area code</b>.'
      },
      {
        type: 'dialogue', title: 'Calling the Dentist',
        lines: [
          { who: 'Receptionist', text: 'Bright Smile Dental, this is Kim. How can I help you?' },
          { who: 'Caller',       text: 'Hi, I’d like to make an appointment for a cleaning.' },
          { who: 'Receptionist', text: 'Sure. Does Thursday at 10 a.m. work for you?' },
          { who: 'Caller',       text: 'Hmm, I work in the morning. Do you have anything in the afternoon?' },
          { who: 'Receptionist', text: 'How about 4:30?' },
          { who: 'Caller',       text: 'That’s perfect. My name is Tom Novak — N-O-V-A-K.' }
        ]
      },
      {
        type: 'dialogue', title: 'Taking a Message',
        lines: [
          { who: 'Julia', text: 'Good morning, Green Tree Insurance. This is Julia speaking.' },
          { who: 'Kevin', text: 'Hi, this is Kevin Clark. Can I speak to Ms. Davis, please?' },
          { who: 'Julia', text: 'I’m sorry, she’s in a meeting right now. Can I take a message?' },
          { who: 'Kevin', text: 'Yes, please. Can you ask her to call me back?' },
          { who: 'Julia', text: 'Sure. Could you spell your last name, please?' },
          { who: 'Kevin', text: 'It’s Clark — C-L-A-R-K.' },
          { who: 'Julia', text: 'Thanks. And what’s your phone number?' },
          { who: 'Kevin', text: 'It’s (312) 555-0198.' },
          { who: 'Julia', text: 'Let me read that back: three-one-two, five-five-five, oh-one-nine-eight.' },
          { who: 'Kevin', text: 'That’s right. Thanks so much!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'On the phone, you say…', options: ['Hi, this is Anna.', 'Hi, I am Anna here.', 'Hi, here Anna.'], answer: 'Hi, this is Anna.' },
      { type: 'choice', q: 'You can’t go to your appointment on Monday, but you can go on Wednesday. You say…', options: ['I need to reschedule.', 'I need to schedule again never.', 'I need to hold on.'], answer: 'I need to reschedule.' },
      { type: 'choice', q: 'How do Americans usually say 0 in a phone number?', options: ['“oh”', '“nil”', '“nothing”'], answer: '“oh”' },
      { type: 'fill', sentence: 'Mr. Brown isn’t here. Can I ___ a message?', options: ['take', 'make', 'do'], answer: 'take' },
      { type: 'order', title: 'Put the words in order', words: ['Could', 'you', 'spell', 'that,', 'please?'] },
      { type: 'type', q: '“Does 3 p.m. ___ for you?” (= Is 3 p.m. OK for you?)', answer: 'work' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'transport', title: 'Getting Around: Transportation & Rules', icon: '🚇', level: 'Elementary',
    video: null,
    intro: 'Take the bus and subway, buy tickets, understand American road signs, and talk about rules.',
    sections: [
      {
        type: 'vocab', title: 'Getting Around',
        items: [
          { word: 'Which bus goes downtown?',       pic: '🚌', sentence: 'Asking about a route' },
          { word: 'How much is the fare?',          pic: '💵', sentence: 'fare = the price of a ride' },
          { word: 'Where’s the subway station?',    pic: '🚇', sentence: 'Americans say subway (British: underground)' },
          { word: 'a round-trip ticket',            pic: '🎟️', sentence: 'There and back (British: return ticket)' },
          { word: 'a one-way ticket',               pic: '➡️', sentence: 'Only there (British: single)' },
          { word: 'Is this my stop?',               pic: '🚏', sentence: 'Asking where to get off' },
          { word: 'get on / get off the bus',       pic: '🚶', sentence: 'Get on at Main Street, get off at 5th Avenue.' },
          { word: 'a ride-share / a cab',           pic: '🚕', sentence: '“cab” = taxi in American English' }
        ]
      },
      {
        type: 'vocab', title: 'American Road Signs',
        items: [
          { word: 'STOP',        pic: '🛑', sentence: 'Stop completely.' },
          { word: 'YIELD',       pic: '🔻', sentence: 'Let other cars go first. (British: Give way)' },
          { word: 'NO PARKING',  pic: '🚫', sentence: 'You can’t park here.' },
          { word: 'ONE WAY',     pic: '⬆️', sentence: 'Cars go in only one direction.' },
          { word: 'DON’T WALK',  pic: '✋', sentence: 'Pedestrians must wait.' }
        ]
      },
      {
        type: 'tip', title: 'Talking About Rules',
        html: `<table class="grammar">
          <tr><th>Meaning</th><th>Say it</th></tr>
          <tr><td>✅ It’s OK</td><td>You <b>can</b> park here after 6 p.m.</td></tr>
          <tr><td>⛔ It’s not OK</td><td>You <b>can’t</b> park here. / You’re <b>not allowed to</b> smoke here.</td></tr>
          <tr><td>❗ It’s necessary</td><td>You <b>have to</b> buy a ticket before you get on.</td></tr>
          <tr><td>🆗 Not necessary</td><td>You <b>don’t have to</b> pay for kids under 5.</td></tr>
        </table>`
      },
      {
        type: 'dialogue', title: 'At the Bus Stop',
        lines: [
          { who: 'Andre', text: 'Excuse me, which bus goes to City Hall?' },
          { who: 'Grace', text: 'The number 12. It comes every 15 minutes.' },
          { who: 'Andre', text: 'Great. How much is the fare?' },
          { who: 'Grace', text: 'It’s $2.50. You have to pay with exact change or a transit card.' },
          { who: 'Andre', text: 'Oh, I only have a twenty. Can I buy a card on the bus?' },
          { who: 'Grace', text: 'No, you can’t. But there’s a machine right over there.' },
          { who: 'Andre', text: 'Thanks! Do I have to change buses?' },
          { who: 'Grace', text: 'No, you don’t have to. Just get off at Main Street. It’s the fourth stop.' },
          { who: 'Andre', text: 'Main Street, fourth stop. Got it. Thanks so much!' },
          { who: 'Grace', text: 'You’re welcome. Oh, look, here comes your bus!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'You ___ park here. There’s a NO PARKING sign.', options: ['can’t', 'can', 'have to'], answer: 'can’t' },
      { type: 'fill', sentence: 'You ___ buy a ticket before you get on the train.', options: ['have to', 'don’t have to', 'can’t'], answer: 'have to' },
      { type: 'fill', sentence: 'Kids under 5 ride free. You ___ pay for them.', options: ['don’t have to', 'have to', 'must'], answer: 'don’t have to' },
      { type: 'choice', q: 'A YIELD sign means…', options: ['Let other cars go first', 'Stop forever', 'Drive faster'], answer: 'Let other cars go first' },
      { type: 'choice', q: 'You want to go to Boston and come back. You buy…', options: ['a round-trip ticket', 'a one-way ticket'], answer: 'a round-trip ticket' },
      { type: 'match', title: 'Match British → American', pairs: [['underground', 'subway'], ['return ticket', 'round-trip ticket'], ['taxi', 'cab'], ['give way', 'yield']] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'past-simple', title: 'What Did You Do Last Weekend? (Past Simple)', icon: '📸', level: 'Elementary',
    video: null,
    intro: 'Talk about finished actions in the past: regular -ed verbs, common irregular verbs, and questions with “did.”',
    sections: [
      {
        type: 'vocab', title: 'Common Past Verbs',
        items: [
          { word: 'I watched a movie.',      pic: '🍿', sentence: 'watch → watched (regular, add -ed)' },
          { word: 'We played basketball.',   pic: '🏀', sentence: 'play → played' },
          { word: 'She went to the beach.',  pic: '🏖️', sentence: 'go → went (irregular)' },
          { word: 'He bought a new phone.',  pic: '📱', sentence: 'buy → bought (irregular)' },
          { word: 'They ate pizza.',         pic: '🍕', sentence: 'eat → ate (irregular)' },
          { word: 'I saw my friends.',       pic: '👫', sentence: 'see → saw (irregular)' },
          { word: 'We had a great time.',    pic: '🎉', sentence: 'have → had (irregular)' },
          { word: 'I got home late.',        pic: '🌙', sentence: 'get → got (irregular)' }
        ]
      },
      {
        type: 'tip', title: 'Grammar: Past Simple',
        html: `<table class="grammar">
          <tr><th></th><th>All people (I, you, he, she, we, they)</th></tr>
          <tr><td>➕</td><td>She <b>worked</b> yesterday. / She <b>went</b> home.</td></tr>
          <tr><td>➖</td><td>She <b>didn’t work</b>. / She <b>didn’t go</b>. (base verb after didn’t)</td></tr>
          <tr><td>❓</td><td><b>Did</b> she <b>work</b>? — Yes, she did. / No, she didn’t.</td></tr>
        </table>
        Pronouncing <b>-ed</b>: worked /t/, played /d/, wanted /ɪd/ (an extra syllable only after t or d).<br>
        Time words: <b>yesterday, last night, last week, two days ago, in 2020</b>.<br>
        🇺🇸 Americans say <b>“on the weekend”</b> (British: “at the weekend”).`
      },
      {
        type: 'dialogue', title: 'Monday Morning at Work',
        lines: [
          { who: 'Jessica', text: 'Hi, Kevin! How was your weekend?' },
          { who: 'Kevin',   text: 'It was great, thanks. I went hiking with my brother.' },
          { who: 'Jessica', text: 'Nice! Where did you go?' },
          { who: 'Kevin',   text: 'We drove to a state park. We saw a deer!' },
          { who: 'Jessica', text: 'Cool! I didn’t do much. I just stayed home and watched TV.' }
        ]
      },
      {
        type: 'dialogue', title: 'A Weekend in Chicago',
        lines: [
          { who: 'Natalie', text: 'Hi, Marcus! You look tired. What did you do last weekend?' },
          { who: 'Marcus',  text: 'I visited my sister in Chicago. We had a really busy weekend.' },
          { who: 'Natalie', text: 'Fun! What did you do there?' },
          { who: 'Marcus',  text: 'On Saturday, we walked by the lake and ate deep-dish pizza.' },
          { who: 'Natalie', text: 'Yum! Did you go to any museums?' },
          { who: 'Marcus',  text: 'Yes, we did. We went to the art museum on Sunday morning.' },
          { who: 'Natalie', text: 'Did you take a lot of pictures?' },
          { who: 'Marcus',  text: 'No, I didn’t. I forgot my phone at her apartment!' },
          { who: 'Natalie', text: 'Oh no! When did you get back?' },
          { who: 'Marcus',  text: 'I got home at midnight last night. That’s why I’m so tired!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'Yesterday I ___ to the store.', options: ['went', 'go', 'goed'], answer: 'went' },
      { type: 'fill', sentence: 'She didn’t ___ the email.', options: ['send', 'sent', 'sends'], answer: 'send' },
      { type: 'fill', sentence: '___ you see the game last night?', options: ['Did', 'Do', 'Were'], answer: 'Did' },
      { type: 'match', title: 'Match the verb to its past form', pairs: [['buy', 'bought'], ['eat', 'ate'], ['see', 'saw'], ['have', 'had']] },
      { type: 'order', title: 'Put the words in order', words: ['What', 'did', 'you', 'do', 'on', 'the', 'weekend?'] },
      { type: 'type', q: 'Write the past form of “get”.', answer: 'got' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'us-vs-uk', title: 'American vs. British English', icon: '🇺🇸', level: 'Elementary',
    video: null,
    intro: 'This website teaches American English. Here are the most common words and spellings that are different in the U.S. and the U.K.',
    sections: [
      {
        type: 'vocab', title: 'Words (American → British)',
        items: [
          { word: 'apartment',     pic: '🏢', sentence: 'British: flat' },
          { word: 'elevator',      pic: '🛗', sentence: 'British: lift' },
          { word: 'truck',         pic: '🚚', sentence: 'British: lorry' },
          { word: 'gas',           pic: '⛽', sentence: 'British: petrol' },
          { word: 'cookie',        pic: '🍪', sentence: 'British: biscuit' },
          { word: 'French fries',  pic: '🍟', sentence: 'British: chips' },
          { word: 'chips',         pic: '🥔', sentence: 'British: crisps' },
          { word: 'vacation',      pic: '🏖️', sentence: 'British: holiday' },
          { word: 'fall',          pic: '🍂', sentence: 'British: autumn (Americans use both)' },
          { word: 'subway',        pic: '🚇', sentence: 'British: underground / the Tube' },
          { word: 'trash',         pic: '🗑️', sentence: 'British: rubbish' },
          { word: 'sidewalk',      pic: '🚶', sentence: 'British: pavement' }
        ]
      },
      {
        type: 'tip', title: 'Spelling Differences',
        html: `<table class="grammar">
          <tr><th>American 🇺🇸</th><th>British 🇬🇧</th><th>Pattern</th></tr>
          <tr><td>color, favorite</td><td>colour, favourite</td><td>-or / -our</td></tr>
          <tr><td>center, theater</td><td>centre, theatre</td><td>-er / -re</td></tr>
          <tr><td>organize, realize</td><td>organise, realise</td><td>-ize / -ise</td></tr>
          <tr><td>traveled, canceled</td><td>travelled, cancelled</td><td>-l- / -ll-</td></tr>
          <tr><td>check (money)</td><td>cheque</td><td>—</td></tr>
        </table>`
      },
      {
        type: 'tip', title: 'American Grammar Habits',
        html: `<table class="grammar">
          <tr><th>American 🇺🇸</th><th>British 🇬🇧</th></tr>
          <tr><td>Do you <b>have</b> a car?</td><td>Have you <b>got</b> a car?</td></tr>
          <tr><td>Did you eat <b>yet</b>? (also: Have you eaten yet?)</td><td>Have you eaten yet?</td></tr>
          <tr><td>It has <b>gotten</b> cold.</td><td>It has got cold.</td></tr>
          <tr><td><b>on</b> the weekend</td><td><b>at</b> the weekend</td></tr>
          <tr><td>Monday <b>through</b> Friday</td><td>Monday <b>to</b> Friday</td></tr>
          <tr><td>The team <b>is</b> winning.</td><td>The team <b>are</b> winning.</td></tr>
        </table>`
      },
      {
        type: 'dialogue', title: 'A Visitor from London',
        lines: [
          { who: 'Brooke', text: 'Welcome to New York, Oliver! How was your flight?' },
          { who: 'Oliver', text: 'Long, but fine. Is our flat far from here?' },
          { who: 'Brooke', text: 'Our apartment? No, it’s just ten minutes away. Here we say “apartment,” not “flat.”' },
          { who: 'Oliver', text: 'Got it. Is there a lift in the building?' },
          { who: 'Brooke', text: 'Yes, there’s an elevator. We live on the fifth floor.' },
          { who: 'Oliver', text: 'Great. I’m starving. Can we get some chips?' },
          { who: 'Brooke', text: 'Do you mean French fries? Here, chips come in a bag!' },
          { who: 'Oliver', text: 'Ha! So what do you call crisps?' },
          { who: 'Brooke', text: 'Chips! And a biscuit is a cookie. You’ll learn fast.' },
          { who: 'Oliver', text: 'This is going to be a fun holiday — sorry, vacation!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which is the American spelling?', options: ['color', 'colour'], answer: 'color' },
      { type: 'choice', q: 'Which is the American spelling?', options: ['theatre', 'theater'], answer: 'theater' },
      { type: 'match', title: 'Match British → American', pairs: [['flat', 'apartment'], ['lift', 'elevator'], ['petrol', 'gas'], ['holiday', 'vacation']] },
      { type: 'choice', q: 'In the U.S., a bag of “chips” is…', options: ['🥔 thin, crunchy potato snacks', '🍟 French fries'], answer: '🥔 thin, crunchy potato snacks' },
      { type: 'choice', q: 'Most natural in American English:', options: ['I work Monday through Friday.', 'I work Monday to Friday at the weekend.'], answer: 'I work Monday through Friday.' },
      { type: 'type', q: 'American English: The British “rubbish” is ___.', answer: 'trash' }
    ]
  },

  /* ================== STAGE 3 ================== */
  {
    id: 'travel', title: 'Travel & Airports', icon: '✈️', level: 'Elementary',
    video: null,
    intro: 'Check in, get through security, and find your gate — the English you need at an American airport.',
    sections: [
      {
        type: 'vocab', title: 'At the Airport',
        items: [
          { word: 'Can I see your ID, please?', pic: '🪪', sentence: 'ID = identification: a passport or a driver’s license.' },
          { word: 'boarding pass',  pic: '🎫', sentence: 'Your ticket to get on the plane. Show it at the gate.' },
          { word: 'carry-on',       pic: '🎒', sentence: 'A small bag you take on the plane with you.' },
          { word: 'checked bag',    pic: '🧳', sentence: 'A big bag that travels under the plane. It often costs extra.' },
          { word: 'security',       pic: '🔍', sentence: 'The TSA line. Take your laptop and liquids out of your bag.' },
          { word: 'gate',           pic: '🚪', sentence: '“We board at gate B12.”' },
          { word: 'layover',        pic: '⏳', sentence: 'A stop between two flights. (British: stopover)' },
          { word: 'delayed',        pic: '🕒', sentence: 'Late. “Our flight is delayed two hours.” Canceled = it won’t fly.' },
          { word: 'baggage claim',  pic: '🛄', sentence: 'Where you pick up your checked bags after the flight.' },
          { word: 'customs',        pic: '🛃', sentence: 'Officers check what you bring into the country.' }
        ]
      },
      {
        type: 'tip', title: 'Good to Know in the U.S.',
        html: `<table class="grammar">
          <tr><th>Rule / habit</th><th>What it means</th></tr>
          <tr><td>The 3-1-1 liquids rule</td><td>In a carry-on: bottles of <b>3.4 oz (100 ml)</b> or less, in <b>1</b> quart-size bag, <b>1</b> bag per person.</td></tr>
          <tr><td>Wait in <b>line</b></td><td>Americans say <b>line</b>, not queue: “Is this the line for security?”</td></tr>
          <tr><td><b>Round-trip</b> / <b>one-way</b></td><td>A ticket there and back / a ticket one way only.</td></tr>
          <tr><td><b>Restroom</b></td><td>The polite word for toilets in public places.</td></tr>
        </table>`
      },
      {
        type: 'dialogue', title: 'At the Check-in Counter',
        lines: [
          { who: 'Agent',     text: 'Hi there! Where are you flying today?' },
          { who: 'Passenger', text: 'To Chicago.' },
          { who: 'Agent',     text: 'May I see your ID, please?' },
          { who: 'Passenger', text: 'Sure. Here’s my passport.' },
          { who: 'Agent',     text: 'Are you checking any bags today?' },
          { who: 'Passenger', text: 'Just one. This small one is my carry-on.' },
          { who: 'Agent',     text: 'Great. Here’s your boarding pass. You’re at gate C7, and boarding starts at 2:15.' },
          { who: 'Passenger', text: 'Thanks! Is the flight on time?' },
          { who: 'Agent',     text: 'Yes, it is. Have a nice flight!' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Gate',
        lines: [
          { who: 'Ethan', text: 'Excuse me, is this the gate for Flight 482 to Denver?' },
          { who: 'Sofia', text: 'Yes, it is. But I’m sorry, the flight is delayed.' },
          { who: 'Ethan', text: 'Oh no. How long is the delay?' },
          { who: 'Sofia', text: 'About two hours. The plane is still in Dallas because of the weather.' },
          { who: 'Ethan', text: 'I have a layover in Denver. I might miss my next flight.' },
          { who: 'Sofia', text: 'Let me check. What’s your final destination?' },
          { who: 'Ethan', text: 'Seattle. My connecting flight leaves at 6:40.' },
          { who: 'Sofia', text: 'OK, I can put you on a later flight to Seattle at 8:15. Is that OK?' },
          { who: 'Ethan', text: 'Yes, that works. Thank you so much!' },
          { who: 'Sofia', text: 'You’re welcome. Here’s your new boarding pass. Have a safe trip!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'A small bag you take on the plane with you is a…', options: ['carry-on', 'checked bag', 'baggage claim'], answer: 'carry-on' },
      { type: 'choice', q: 'Where do you pick up your bags after the flight?', options: ['baggage claim', 'the gate', 'security'], answer: 'baggage claim' },
      { type: 'fill', sentence: 'Our flight is ___. It will leave two hours late.', options: ['delayed', 'canceled', 'boarding'], answer: 'delayed' },
      { type: 'choice', q: 'Liquids in your carry-on must be…', options: ['3.4 oz (100 ml) or less', 'any size', 'one gallon or less'], answer: '3.4 oz (100 ml) or less' },
      { type: 'match', title: 'Match British → American', pairs: [['stopover', 'layover'], ['queue', 'line'], ['return ticket', 'round-trip ticket'], ['hand luggage', 'carry-on']] },
      { type: 'order', title: 'Put the words in order', words: ['Is', 'the', 'flight', 'on', 'time?'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'clothes-shopping', title: 'Clothes Shopping & Returns', icon: '🛍️', level: 'Elementary',
    video: null,
    intro: 'Ask for sizes, try things on, and return or exchange something — with your receipt!',
    sections: [
      {
        type: 'vocab', title: 'In the Store',
        items: [
          { word: 'Can I try this on?',            pic: '👕', sentence: 'Ask before you put clothes on in the store.' },
          { word: 'fitting room',                  pic: '🪞', sentence: 'Where you try on clothes. Also: dressing room.' },
          { word: 'What size are you?',            pic: '📏', sentence: 'U.S. sizes: S, M, L, XL — or numbers like 8, 10, 32.' },
          { word: 'It’s too tight.',               pic: '😣', sentence: 'Too small. The opposite: It’s too loose / too big.' },
          { word: 'Do you have this in a medium?', pic: '🔁', sentence: 'Ask for a different size or color.' },
          { word: 'It’s on sale.',                 pic: '🏷️', sentence: 'Cheaper than usual: “30% off!”' },
          { word: 'receipt',                       pic: '🧾', sentence: 'The paper that shows what you paid. The “p” is silent: re-SEET.' },
          { word: 'return',                        pic: '↩️', sentence: 'Give it back to the store and get your money back.' },
          { word: 'exchange',                      pic: '🔄', sentence: 'Trade it for a different size or color.' },
          { word: 'refund',                        pic: '💵', sentence: 'The money you get back.' },
          { word: 'store credit',                  pic: '💳', sentence: 'Money you can spend only at that store.' }
        ]
      },
      {
        type: 'tip', title: 'Shopping in the U.S.',
        html: `<b>Sales tax</b> is added at the register, so the price tag is not the final price: a $20 shirt can cost $21.60.<br>
        Most stores have a <b>return policy</b>: <i>“You can return it within 30 days with the receipt.”</i> <b>Final sale</b> = no returns.
        <table class="grammar">
          <tr><th>British 🇬🇧</th><th>American 🇺🇸</th></tr>
          <tr><td>jumper</td><td>sweater</td></tr>
          <tr><td>trousers</td><td>pants</td></tr>
          <tr><td>changing room</td><td>fitting room / dressing room</td></tr>
          <tr><td>till</td><td>register / checkout</td></tr>
        </table>`
      },
      {
        type: 'dialogue', title: 'At Customer Service',
        lines: [
          { who: 'Clerk',    text: 'Hi, how can I help you?' },
          { who: 'Customer', text: 'I’d like to return this sweater. It’s too small.' },
          { who: 'Clerk',    text: 'Sure. Do you have the receipt?' },
          { who: 'Customer', text: 'Yes, here it is.' },
          { who: 'Clerk',    text: 'Would you like a refund or an exchange?' },
          { who: 'Customer', text: 'Can I exchange it for a large?' },
          { who: 'Clerk',    text: 'Of course. Let me check if we have it in stock… Here you go!' },
          { who: 'Customer', text: 'Thanks so much!' }
        ]
      },
      {
        type: 'dialogue', title: 'In the Fitting Room',
        lines: [
          { who: 'Chloe', text: 'Hi! Are you finding everything OK?' },
          { who: 'Tyler', text: 'Yes, thanks. I like these pants. Can I try them on?' },
          { who: 'Chloe', text: 'Sure! The fitting room is in the back. What size are you?' },
          { who: 'Tyler', text: 'I usually wear a 32.' },
          { who: 'Chloe', text: 'OK. How do they fit?' },
          { who: 'Tyler', text: 'They’re too loose. Do you have them in a 30?' },
          { who: 'Chloe', text: 'Yes, here you go. And good news: they’re on sale today. 30% off!' },
          { who: 'Tyler', text: 'Great! These fit perfectly. Can I return them if I change my mind?' },
          { who: 'Chloe', text: 'Sure. You can return them within 30 days. Just keep your receipt.' },
          { who: 'Tyler', text: 'Perfect. I’ll take them!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'You want to wear a shirt in the store before you buy it. You ask…', options: ['Can I try this on?', 'Can I take this on?', 'Can I put this up?'], answer: 'Can I try this on?' },
      { type: 'fill', sentence: 'These jeans are too ___. I need a bigger size.', options: ['tight', 'loose', 'cheap'], answer: 'tight' },
      { type: 'choice', q: 'The paper that shows what you paid is the…', options: ['receipt', 'refund', 'register'], answer: 'receipt' },
      { type: 'choice', q: 'The price tag says $20, but you pay $21.60. Why?', options: ['Sales tax is added at the register.', 'It’s on sale.', 'It’s store credit.'], answer: 'Sales tax is added at the register.' },
      { type: 'choice', q: '“Final sale” means…', options: ['You can’t return it.', 'It’s the last day of the sale.', 'It’s free.'], answer: 'You can’t return it.' },
      { type: 'match', title: 'Match British → American', pairs: [['jumper', 'sweater'], ['trousers', 'pants'], ['changing room', 'fitting room'], ['till', 'register']] },
      { type: 'order', title: 'Put the words in order', words: ['Do', 'you', 'have', 'this', 'in', 'a', 'medium?'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'past-continuous', title: 'What Were You Doing? (Past Continuous)', icon: '⏳', level: 'Pre-Intermediate',
    video: null,
    intro: 'Describe what was happening at a moment in the past — and what interrupted it.',
    sections: [
      {
        type: 'vocab', title: 'Example Sentences',
        items: [
          { word: 'I was having breakfast when you called.',   pic: '☕', sentence: 'Long action (was having) + short action (called).' },
          { word: 'It was raining all morning.',               pic: '🌧️', sentence: 'Background for a story.' },
          { word: 'We were watching TV at 9 p.m.',             pic: '📺', sentence: 'In progress at a time in the past.' },
          { word: 'What were you doing last night?',           pic: '❓', sentence: 'Question: was / were + subject + -ing' },
          { word: 'She wasn’t listening.',                     pic: '🙉', sentence: 'Negative: wasn’t / weren’t + -ing' },
          { word: 'While I was driving, I saw an accident.',   pic: '🚗', sentence: 'while + past continuous' },
          { word: 'The power went out while we were cooking.', pic: '💡', sentence: 'Short action interrupts a longer one.' }
        ]
      },
      {
        type: 'tip', title: 'Grammar: Past Continuous',
        html: `<table class="grammar">
          <tr><th></th><th>I / he / she / it</th><th>you / we / they</th></tr>
          <tr><td>➕</td><td>She <b>was working</b>.</td><td>They <b>were working</b>.</td></tr>
          <tr><td>➖</td><td>She <b>wasn’t working</b>.</td><td>They <b>weren’t working</b>.</td></tr>
          <tr><td>❓</td><td><b>Was</b> she <b>working</b>? — Yes, she was.</td><td><b>Were</b> they <b>working</b>? — No, they weren’t.</td></tr>
        </table>
        <b>when</b> + past simple (the short action): <i>I was sleeping <b>when</b> the phone rang.</i><br>
        <b>while</b> + past continuous (the long action): <i><b>While</b> I was sleeping, the phone rang.</i><br>
        ⚠️ Not with “state” verbs like <i>know, want, like</i>: ✗ I was knowing → ✓ I <b>knew</b>.`
      },
      {
        type: 'dialogue', title: 'Where Were You?',
        lines: [
          { who: 'Ashley', text: 'Hey, I called you at eight last night. What were you doing?' },
          { who: 'Mike',   text: 'Sorry! I was helping my son with his homework.' },
          { who: 'Ashley', text: 'No worries. Were you watching the game after that?' },
          { who: 'Mike',   text: 'Yeah, I was. But I fell asleep while I was watching it!' },
          { who: 'Ashley', text: 'Ha! You missed a great ending.' }
        ]
      },
      {
        type: 'dialogue', title: 'The Storm',
        lines: [
          { who: 'Paige', text: 'Did you hear the storm last night?' },
          { who: 'Owen',  text: 'Yes! I was cooking dinner when the power went out.' },
          { who: 'Paige', text: 'Oh no! What did you do?' },
          { who: 'Owen',  text: 'I lit some candles. My kids were doing their homework, so they were happy to stop!' },
          { who: 'Paige', text: 'Ha! We were watching a movie when the lights went off.' },
          { who: 'Owen',  text: 'Did you see the end of it?' },
          { who: 'Paige', text: 'No. And my husband was taking a shower at the time!' },
          { who: 'Owen',  text: 'Oh no! Was the water cold?' },
          { who: 'Paige', text: 'Very cold. He wasn’t happy.' },
          { who: 'Owen',  text: 'Well, at least it was a good story for today!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I ___ dinner when you called.', options: ['was making', 'were making', 'make'], answer: 'was making' },
      { type: 'fill', sentence: 'They ___ TV at 10 p.m. last night.', options: ['were watching', 'was watching', 'watching'], answer: 'were watching' },
      { type: 'fill', sentence: 'While I was jogging, I ___ my neighbor.', options: ['saw', 'was seeing', 'see'], answer: 'saw' },
      { type: 'fill', sentence: '___ you sleeping when I called?', options: ['Were', 'Was', 'Did'], answer: 'Were' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['I knew the answer.', 'I was knowing the answer.'], answer: 'I knew the answer.' },
      { type: 'order', title: 'Put the words in order', words: ['What', 'were', 'you', 'doing', 'at', '8', 'p.m.?'] },
      { type: 'type', q: 'Make it negative: “She was listening.” → She ___ listening.', answer: ['wasn’t', 'wasn\'t', 'was not'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'agreeing', title: 'Me Too! (So do I / Neither can I)', icon: '🙌', level: 'Pre-Intermediate',
    video: null,
    intro: 'Agree and disagree naturally: “Me too,” “Me neither,” “So do I,” and “Neither can I.”',
    sections: [
      {
        type: 'vocab', title: 'Agreeing Phrases',
        items: [
          { word: 'Me too.',        pic: '👍', sentence: '“I love pizza.” — “Me too!”' },
          { word: 'Me neither.',    pic: '🙅', sentence: '“I don’t like coffee.” — “Me neither.” Very common in American English.' },
          { word: 'So do I.',       pic: '🙋', sentence: '“I work from home.” — “So do I.”' },
          { word: 'Neither do I.',  pic: '🤷', sentence: '“I don’t eat meat.” — “Neither do I.”' },
          { word: 'So am I.',       pic: '😴', sentence: '“I’m tired.” — “So am I.”' },
          { word: 'Neither can I.', pic: '🏊', sentence: '“I can’t swim.” — “Neither can I.”' },
          { word: 'So did I.',      pic: '🏟️', sentence: '“I went to the game.” — “So did I.”' },
          { word: 'Really? I don’t.', pic: '🙃', sentence: 'Disagree politely: “I like horror movies.” — “Really? I don’t.”' }
        ]
      },
      {
        type: 'tip', title: 'Use the Same Helper Verb',
        html: `<table class="grammar">
          <tr><th>They say…</th><th>You agree</th><th>Helper</th></tr>
          <tr><td>I’m hungry.</td><td><b>So am I.</b></td><td>am</td></tr>
          <tr><td>I can drive.</td><td><b>So can I.</b></td><td>can</td></tr>
          <tr><td>I like jazz. / I have a dog.</td><td><b>So do I.</b></td><td>do</td></tr>
          <tr><td>I went home early.</td><td><b>So did I.</b></td><td>did</td></tr>
          <tr><td>I don’t like jazz.</td><td><b>Neither do I.</b></td><td>do</td></tr>
          <tr><td>I can’t cook.</td><td><b>Neither can I.</b></td><td>can</td></tr>
          <tr><td>I haven’t been there.</td><td><b>Neither have I.</b></td><td>have</td></tr>
        </table>
        🇺🇸 In casual American English, <b>“Me too”</b> and <b>“Me neither”</b> are the most common. “Neither” can be said <i>NEE-ther</i> or <i>NYE-ther</i>.<br>
        🇺🇸 “I have a dog.” — Americans say <b>“So do I.”</b> (British English also allows “So have I.”)`
      },
      {
        type: 'dialogue', title: 'Lunch with a New Coworker',
        lines: [
          { who: 'Rachel', text: 'I’m so hungry.' },
          { who: 'Tom',    text: 'So am I! I didn’t have breakfast.' },
          { who: 'Rachel', text: 'Neither did I. I was running late.' },
          { who: 'Tom',    text: 'I love the tacos here.' },
          { who: 'Rachel', text: 'Me too! But I don’t like the spicy salsa.' },
          { who: 'Tom',    text: 'Really? I love it!' }
        ]
      },
      {
        type: 'dialogue', title: 'At a Party',
        lines: [
          { who: 'Jenna', text: 'Hi! I’m Jenna. I don’t really know anyone here.' },
          { who: 'Marco', text: 'Neither do I! I’m Marco. I just moved here from Texas.' },
          { who: 'Jenna', text: 'Really? So did I! I’m from Austin.' },
          { who: 'Marco', text: 'No way! I’m from Houston. I miss the food.' },
          { who: 'Jenna', text: 'Me too. I can’t find good barbecue here.' },
          { who: 'Marco', text: 'Neither can I. But I love the parks in this city.' },
          { who: 'Jenna', text: 'So do I. I go running every morning.' },
          { who: 'Marco', text: 'Really? I don’t. I’m not a morning person!' },
          { who: 'Jenna', text: 'Ha! Well, I’m getting hungry.' },
          { who: 'Marco', text: 'So am I. Let’s find the snacks!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: '“I’m tired.” — “So ___ I.”', options: ['am', 'do', 'did'], answer: 'am' },
      { type: 'fill', sentence: '“I can’t swim.” — “Neither ___ I.”', options: ['can', 'do', 'am'], answer: 'can' },
      { type: 'fill', sentence: '“I went to the concert.” — “So ___ I.”', options: ['did', 'do', 'was'], answer: 'did' },
      { type: 'choice', q: '“I don’t like mushrooms.” You agree:', options: ['Me neither.', 'Me too.', 'So do I.'], answer: 'Me neither.' },
      { type: 'choice', q: '“I love coffee.” You disagree politely:', options: ['Really? I don’t.', 'Me too.', 'Neither do I.'], answer: 'Really? I don’t.' },
      { type: 'match', title: 'Match the sentence to the reply', pairs: [['I’m hungry.', 'So am I.'], ['I can drive.', 'So can I.'], ['I don’t smoke.', 'Neither do I.'], ['I saw it.', 'So did I.']] },
      { type: 'type', q: 'Agree: “I have a dog.” — “So ___ I.”', answer: 'do' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'advice', title: 'Giving Advice (should, had better)', icon: '💡', level: 'Pre-Intermediate',
    video: null,
    intro: 'Ask for and give advice — from a soft suggestion to a strong warning.',
    sections: [
      {
        type: 'vocab', title: 'Advice Phrases',
        items: [
          { word: 'You should see a doctor.',              pic: '🩺', sentence: 'should + base verb = a good idea' },
          { word: 'You shouldn’t stay up so late.',        pic: '🌙', sentence: 'shouldn’t = not a good idea' },
          { word: 'Should I take the job?',                pic: '🤔', sentence: 'Asking for advice' },
          { word: 'Why don’t you take a break?',           pic: '☕', sentence: 'A friendly suggestion' },
          { word: 'If I were you, I’d call her.',          pic: '📞', sentence: 'Strong personal advice' },
          { word: 'You’d better hurry, or you’ll miss the bus.', pic: '🏃', sentence: 'had better = a warning: something bad will happen' },
          { word: 'You ought to save some money.',         pic: '🐷', sentence: 'ought to = should (a little formal)' },
          { word: 'Maybe you could ask your manager.',     pic: '💼', sentence: 'Soft, polite suggestion' }
        ]
      },
      {
        type: 'tip', title: 'From Soft to Strong',
        html: `<table class="grammar">
          <tr><th>Strength</th><th>Example</th></tr>
          <tr><td>🙂 Soft</td><td><b>Maybe you could</b> try yoga. / <b>Why don’t you</b> try yoga?</td></tr>
          <tr><td>👍 Normal</td><td>You <b>should</b> try yoga. / You <b>ought to</b> try yoga.</td></tr>
          <tr><td>⚠️ Warning</td><td>You<b>’d better</b> leave now, or you’ll miss your flight.</td></tr>
          <tr><td>❗ Necessary</td><td>You <b>have to</b> / <b>must</b> show your ID.</td></tr>
        </table>
        No “to” after should: ✓ You should <b>go</b>. ✗ You should to go.<br>
        Negative: You<b>’d better not</b> be late. &nbsp; 🇺🇸 In casual speech, Americans often drop the ’d: <i>“You better hurry!”</i>`
      },
      {
        type: 'dialogue', title: 'A Friend Needs Advice',
        lines: [
          { who: 'Nina', text: 'I’ve had a headache for three days.' },
          { who: 'Sam',  text: 'Oh no. You should see a doctor.' },
          { who: 'Nina', text: 'I don’t have time. I’m so busy at work.' },
          { who: 'Sam',  text: 'If I were you, I’d make an appointment today. And maybe you shouldn’t look at your screen so much.' },
          { who: 'Nina', text: 'You’re right. I’d better call the clinic now.' }
        ]
      },
      {
        type: 'dialogue', title: 'Should I Take the Job?',
        lines: [
          { who: 'Derek',  text: 'Can I ask you something? I got a job offer in Portland.' },
          { who: 'Hailey', text: 'Congratulations! Are you going to take it?' },
          { who: 'Derek',  text: 'I don’t know. The pay is better, but I’d have to move.' },
          { who: 'Hailey', text: 'Why don’t you make a list of the pros and cons?' },
          { who: 'Derek',  text: 'Good idea. What would you do?' },
          { who: 'Hailey', text: 'If I were you, I’d visit the city first.' },
          { who: 'Derek',  text: 'That makes sense. But they want an answer by Friday.' },
          { who: 'Hailey', text: 'Then you’d better book a flight soon!' },
          { who: 'Derek',  text: 'You’re right. I should call them today and ask a few questions, too.' },
          { who: 'Hailey', text: 'Exactly. You ought to get all the facts before you decide.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'You look tired. You ___ go to bed early.', options: ['should', 'should to', 'shoulds'], answer: 'should' },
      { type: 'fill', sentence: 'You ___ eat so much sugar. It’s bad for your teeth.', options: ['shouldn’t', 'should', 'had'], answer: 'shouldn’t' },
      { type: 'fill', sentence: 'You’d better ___, or you’ll be late.', options: ['hurry', 'to hurry', 'hurrying'], answer: 'hurry' },
      { type: 'choice', q: 'Which is the strongest warning?', options: ['You’d better leave now.', 'Maybe you could leave now.', 'Why don’t you leave now?'], answer: 'You’d better leave now.' },
      { type: 'choice', q: 'A friend asks: “Should I buy this car?” Good advice:', options: ['If I were you, I’d wait.', 'You must to wait.', 'You better to wait.'], answer: 'If I were you, I’d wait.' },
      { type: 'order', title: 'Put the words in order', words: ['Why', 'don’t', 'you', 'take', 'a', 'break?'] }
    ]
  },

  /* ================== STAGE 4 · Intermediate (English Grammar in Use order) ================== */
  {
    id: 'present-perfect', title: 'Have You Ever…? (Present Perfect)', icon: '🌍', level: 'Intermediate',
    video: null,
    intro: 'Talk about life experiences and things that started in the past and continue now — plus the American “Did you eat yet?”',
    sections: [
      {
        type: 'vocab', title: 'Example Sentences',
        items: [
          { word: 'I’ve lived here for five years.',  pic: '🏠', sentence: 'Started in the past, still true now. for + a period of time' },
          { word: 'She’s worked here since 2019.',    pic: '💼', sentence: 'since + a starting point' },
          { word: 'Have you ever been to New York?',  pic: '🗽', sentence: 'Life experience. ever = at any time in your life' },
          { word: 'I’ve never tried sushi.',          pic: '🍣', sentence: 'never = not at any time' },
          { word: 'He’s just left.',                  pic: '🚪', sentence: 'just = a very short time ago' },
          { word: 'I haven’t finished yet.',          pic: '⏳', sentence: 'yet = until now (in negatives and questions)' },
          { word: 'We’ve already eaten.',             pic: '🍽️', sentence: 'already = sooner than expected' },
          { word: 'Did you eat yet?',                 pic: '🇺🇸', sentence: 'Very common in American English: past simple with yet / already / just' }
        ]
      },
      {
        type: 'tip', title: 'Grammar: Present Perfect',
        html: `<table class="grammar">
          <tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
          <tr><td>➕</td><td>I <b>have (I’ve) worked</b></td><td>She <b>has (she’s) worked</b></td></tr>
          <tr><td>➖</td><td>I <b>haven’t worked</b></td><td>She <b>hasn’t worked</b></td></tr>
          <tr><td>❓</td><td><b>Have</b> you <b>worked</b>? — Yes, I have.</td><td><b>Has</b> she <b>worked</b>? — No, she hasn’t.</td></tr>
        </table>
        <b>Present perfect or past simple?</b><br>
        ✓ I’<b>ve been</b> to Paris. (when? not important) &nbsp; ✓ I <b>went</b> to Paris <b>in 2019</b>. (finished time)<br>
        ✗ I’ve seen him <b>yesterday</b>. → Never use the present perfect with <i>yesterday, last week, ago, in 2019</i>.<br>
        🇺🇸 Americans often use the past simple with <b>just, already, yet</b>: <i>“I just ate.” “Did you finish yet?”</i> Both styles are correct in the U.S.<br>
        🇺🇸 American past participle of <i>get</i>: <b>gotten</b> — <i>“It’s gotten cold.”</i>`
      },
      {
        type: 'dialogue', title: 'Travel Talk',
        lines: [
          { who: 'Lisa', text: 'Have you ever been to Chicago?' },
          { who: 'Omar', text: 'Yes, I have. I went there last summer.' },
          { who: 'Lisa', text: 'Did you try deep-dish pizza?' },
          { who: 'Omar', text: 'Of course! Have you been there?' },
          { who: 'Lisa', text: 'No, I’ve never been, but I’ve always wanted to go.' },
          { who: 'Omar', text: 'You should go in the fall. The weather’s great.' }
        ]
      },
      {
        type: 'dialogue', title: 'Catching Up',
        lines: [
          { who: 'Ava', text: 'Hey, Kyle! I haven’t seen you in ages. How have you been?' },
          { who: 'Kyle', text: 'Great, thanks! I’ve just started a new job.' },
          { who: 'Ava', text: 'Congratulations! How long have you worked there?' },
          { who: 'Kyle', text: 'For two weeks. I haven’t learned everyone’s names yet!' },
          { who: 'Ava', text: 'Ha! Have you ever worked in an office before?' },
          { who: 'Kyle', text: 'No, I’ve never had an office job. It’s very different.' },
          { who: 'Ava', text: 'I bet. Hey, did you eat yet? I’m going to get lunch.' },
          { who: 'Kyle', text: 'Not yet. I’ve already had two coffees, though!' },
          { who: 'Ava', text: 'Then you need some real food. Have you tried the new Thai place?' },
          { who: 'Kyle', text: 'No, I haven’t. Let’s go!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I ___ in Texas since 2018.', options: ['have lived', 'lived', 'am living'], answer: 'have lived' },
      { type: 'fill', sentence: 'She’s worked here ___ three years.', options: ['for', 'since', 'ago'], answer: 'for' },
      { type: 'fill', sentence: 'I went to Miami two years ___.', options: ['ago', 'since', 'for'], answer: 'ago' },
      { type: 'choice', q: 'Which sentence is NOT correct?', options: ['I’ve seen that movie yesterday.', 'I saw that movie yesterday.', 'I’ve seen that movie twice.'], answer: 'I’ve seen that movie yesterday.' },
      { type: 'fill', sentence: '___ you ever eaten Thai food?', options: ['Have', 'Did', 'Are'], answer: 'Have' },
      { type: 'choice', q: 'In American English, “I just ate.” is…', options: ['correct and very common', 'wrong — you must say “I’ve just eaten.”'], answer: 'correct and very common' },
      { type: 'match', title: 'Match the verb to its past participle', pairs: [['go', 'gone'], ['see', 'seen'], ['eat', 'eaten'], ['write', 'written']] },
      { type: 'type', q: 'Write the past participle of “be”.', answer: 'been' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'future', title: 'Talking About the Future (will, going to)', icon: '🔮', level: 'Intermediate',
    video: null,
    intro: 'Predictions, plans, promises and schedules: choose between will, going to, and the present tenses.',
    sections: [
      {
        type: 'vocab', title: 'Ways to Talk About the Future',
        items: [
          { word: 'I think it will rain tomorrow.',     pic: '🌧️', sentence: 'will = prediction or opinion (I think…, probably…)' },
          { word: 'I’ll get the door!',                 pic: '🚪', sentence: 'will = a quick decision made right now' },
          { word: 'I’ll help you with that.',           pic: '🤝', sentence: 'will = offers and promises' },
          { word: 'We’re going to buy a house.',        pic: '🏡', sentence: 'going to = a plan we decided before' },
          { word: 'Look at those clouds! It’s going to rain.', pic: '⛈️', sentence: 'going to = a prediction from what you can see now' },
          { word: 'I’m meeting Sarah at 6.',            pic: '📅', sentence: 'present continuous = a fixed arrangement (it’s in the calendar)' },
          { word: 'The train leaves at 8:15.',          pic: '🚆', sentence: 'present simple = timetables and schedules' },
          { word: 'I’m gonna grab a coffee.',           pic: '☕', sentence: 'gonna = going to (casual American speech — don’t write it in emails)' }
        ]
      },
      {
        type: 'tip', title: 'Which Future?',
        html: `<table class="grammar">
          <tr><th>Use</th><th>Form</th><th>Example</th></tr>
          <tr><td>Prediction / opinion</td><td>will</td><td>She’ll love the gift.</td></tr>
          <tr><td>Decision now, offer, promise</td><td>will</td><td>I’ll call you tonight. I won’t tell anyone.</td></tr>
          <tr><td>Plan, intention</td><td>be going to</td><td>I’m going to start a new job.</td></tr>
          <tr><td>Prediction with evidence</td><td>be going to</td><td>Watch out! You’re going to fall!</td></tr>
          <tr><td>Arrangement with a time</td><td>present continuous</td><td>We’re flying to Denver on Friday.</td></tr>
          <tr><td>Schedule, timetable</td><td>present simple</td><td>The movie starts at 7.</td></tr>
        </table>
        <b>won’t</b> = will not. &nbsp; 🇺🇸 “Shall I…?” is rare in American English — say <b>“Should I…?”</b> or <b>“Do you want me to…?”</b>`
      },
      {
        type: 'dialogue', title: 'Weekend Plans',
        lines: [
          { who: 'Kate', text: 'What are you doing this weekend?' },
          { who: 'Ben',  text: 'I’m going to paint my apartment.' },
          { who: 'Kate', text: 'All by yourself? I’ll help you!' },
          { who: 'Ben',  text: 'Really? Thanks! I’m picking up the paint on Saturday morning.' },
          { who: 'Kate', text: 'Great. I’ll bring some pizza. It’s going to be fun.' }
        ]
      },
      {
        type: 'dialogue', title: 'Vacation Plans',
        lines: [
          { who: 'Olivia', text: 'So, what are you going to do on your vacation?' },
          { who: 'Mason', text: 'I’m going to visit my brother in Seattle. I’m flying out on Friday.' },
          { who: 'Olivia', text: 'Nice! What time does your flight leave?' },
          { who: 'Mason', text: 'It leaves really early, so I’m gonna need a lot of coffee!' },
          { who: 'Olivia', text: 'Ha! Do you want me to drive you to the airport?' },
          { who: 'Mason', text: 'Really? That would be great. I’ll buy you lunch when I get back.' },
          { who: 'Olivia', text: 'Deal. Do you think it will rain there?' },
          { who: 'Mason', text: 'Probably. It’s Seattle! I’ll pack an umbrella.' },
          { who: 'Olivia', text: 'Good idea. Are you going to see the Space Needle?' },
          { who: 'Mason', text: 'Definitely. My brother’s going to show me around the city.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'The phone is ringing! — Don’t worry, I ___ answer it.', options: ['will', 'am going to', 'am answering'], answer: 'will' },
      { type: 'fill', sentence: 'We ___ visit my parents next month. We already bought the tickets.', options: ['are going to', 'will', 'visit'], answer: 'are going to' },
      { type: 'fill', sentence: 'Look at that car! It ___ hit the fence!', options: ['is going to', 'will', 'hits'], answer: 'is going to' },
      { type: 'fill', sentence: 'My flight ___ at 7:30 tomorrow morning.', options: ['leaves', 'is leave', 'will leaving'], answer: 'leaves' },
      { type: 'choice', q: 'Which question is more common in American English?', options: ['Should I open the window?', 'Shall I open the window?'], answer: 'Should I open the window?' },
      { type: 'choice', q: 'Where can you use “gonna”?', options: ['In casual speech', 'In a formal email'], answer: 'In casual speech' },
      { type: 'order', title: 'Put the words in order', words: ['I', 'think', 'it', 'will', 'snow', 'tomorrow.'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'modals', title: 'Can, Could, Must, Might (Modal Verbs)', icon: '🔑', level: 'Intermediate',
    video: null,
    intro: 'Ability, permission, rules, possibility and guesses — with can, could, may, might, must, and have to.',
    sections: [
      {
        type: 'vocab', title: 'Modal Verbs in Use',
        items: [
          { word: 'I can speak three languages.',  pic: '🗣️', sentence: 'ability now' },
          { word: 'I could swim when I was five.', pic: '🏊', sentence: 'ability in the past' },
          { word: 'Could you help me, please?',    pic: '🙏', sentence: 'polite request (more polite than “Can you…?”)' },
          { word: 'May I come in?',                pic: '🚪', sentence: 'very polite permission (formal)' },
          { word: 'You must wear a seat belt.',    pic: '🚗', sentence: 'a strong rule or law' },
          { word: 'I have to work on Saturday.',   pic: '💼', sentence: 'necessity — the most common form in American speech' },
          { word: 'You don’t have to come.',       pic: '🙂', sentence: 'not necessary — it’s your choice' },
          { word: 'You can’t smoke here.',         pic: '🚭', sentence: 'not allowed (Americans rarely say “mustn’t”)' },
          { word: 'It might rain later.',          pic: '🌦️', sentence: 'possibility (maybe) — may / might / could' },
          { word: 'She must be tired.',            pic: '😴', sentence: 'a logical guess — I’m almost sure' }
        ]
      },
      {
        type: 'tip', title: 'Modals at a Glance',
        html: `<table class="grammar">
          <tr><th>Meaning</th><th>Modal</th><th>Example</th></tr>
          <tr><td>Ability</td><td>can / could</td><td>He can cook. He could read at four.</td></tr>
          <tr><td>Permission</td><td>can / could / may</td><td>Can I sit here? May I help you?</td></tr>
          <tr><td>Obligation</td><td>have to / must</td><td>I have to renew my license.</td></tr>
          <tr><td>No obligation</td><td>don’t have to</td><td>You don’t have to tip at a fast-food counter.</td></tr>
          <tr><td>Not allowed</td><td>can’t / mustn’t</td><td>You can’t park here.</td></tr>
          <tr><td>Possibility</td><td>might / may / could</td><td>It might snow.</td></tr>
          <tr><td>Deduction</td><td>must / can’t</td><td>That can’t be true!</td></tr>
        </table>
        No “to” and no “-s” after modals: ✓ She <b>can swim</b>. ✗ She cans swim. ✗ She can to swim.<br>
        🇺🇸 Casual: <b>“I’ve got to go”</b> / <b>“I gotta go”</b> = I have to go.`
      },
      {
        type: 'dialogue', title: 'First Day at Work',
        lines: [
          { who: 'Manager',  text: 'Welcome to the team! You have to clock in by nine.' },
          { who: 'New hire', text: 'Can I work from home sometimes?' },
          { who: 'Manager',  text: 'Yes, on Fridays. But you can’t park in the visitor lot.' },
          { who: 'New hire', text: 'Got it. Do I have to wear a suit?' },
          { who: 'Manager',  text: 'No, you don’t have to. Business casual is fine.' },
          { who: 'New hire', text: 'Great. Could you show me where the kitchen is?' },
          { who: 'Manager',  text: 'Sure! Follow me.' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Gym',
        lines: [
          { who: 'Ruby', text: 'Welcome to FitLife! How can I help you today?' },
          { who: 'Luke', text: 'Hi, I’d like to join the gym. Do I have to sign a contract?' },
          { who: 'Ruby', text: 'No, you don’t have to. You can pay month to month.' },
          { who: 'Luke', text: 'Great. Can I bring a friend sometimes?' },
          { who: 'Ruby', text: 'Sure, but guests must show a photo ID at the front desk.' },
          { who: 'Luke', text: 'OK. Could you tell me when the pool is open?' },
          { who: 'Ruby', text: 'It opens early, but it might be closed on Sunday for cleaning.' },
          { who: 'Luke', text: 'No problem. I can’t swim very well anyway!' },
          { who: 'Ruby', text: 'Then you could take a class. We have lessons for adults.' },
          { who: 'Luke', text: 'Really? I’ve got to try that!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'You ___ wear a suit. Jeans are fine.', options: ['don’t have to', 'mustn’t', 'can’t'], answer: 'don’t have to' },
      { type: 'fill', sentence: 'You ___ use your phone during the test. It’s against the rules.', options: ['can’t', 'don’t have to', 'might'], answer: 'can’t' },
      { type: 'fill', sentence: '___ you pass the salt, please?', options: ['Could', 'Must', 'Might'], answer: 'Could' },
      { type: 'fill', sentence: 'Take an umbrella. It ___ rain this afternoon.', options: ['might', 'must', 'has to'], answer: 'might' },
      { type: 'fill', sentence: 'He’s worked for 14 hours. He ___ be exhausted.', options: ['must', 'can’t', 'doesn’t have to'], answer: 'must' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['She can drive.', 'She cans drive.', 'She can to drive.'], answer: 'She can drive.' },
      { type: 'match', title: 'Match the meaning to the modal', pairs: [['ability', 'can'], ['polite request', 'could you…?'], ['not necessary', 'don’t have to'], ['possibility', 'might']] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'conditionals', title: 'If… (Conditionals & Wishes)', icon: '🤞', level: 'Intermediate',
    video: null,
    intro: 'Real and imaginary situations: “If it rains…”, “If I won the lottery…”, and “I wish…”',
    sections: [
      {
        type: 'vocab', title: 'Conditional Sentences',
        items: [
          { word: 'If you heat ice, it melts.',              pic: '🧊', sentence: 'Zero conditional — always true: if + present, present' },
          { word: 'If it rains, we’ll stay home.',           pic: '☔', sentence: 'First conditional — a real possibility: if + present, will' },
          { word: 'If I won the lottery, I’d travel.',       pic: '💰', sentence: 'Second conditional — imaginary: if + past, would' },
          { word: 'If I were you, I’d take the job.',        pic: '💡', sentence: 'Advice. Use “were” for all people.' },
          { word: 'If I had known, I would have called.',    pic: '📞', sentence: 'Third conditional — imaginary past: if + had + p.p., would have + p.p.' },
          { word: 'I wish I had more time.',                 pic: '⌛', sentence: 'wish + past = I want the present to be different' },
          { word: 'I wish I hadn’t eaten so much.',          pic: '🍰', sentence: 'wish + past perfect = a regret about the past' },
          { word: 'Unless you hurry, you’ll miss the bus.',  pic: '🚌', sentence: 'unless = if … not' }
        ]
      },
      {
        type: 'tip', title: 'The Four Conditionals',
        html: `<table class="grammar">
          <tr><th>Type</th><th>If-clause</th><th>Main clause</th><th>Example</th></tr>
          <tr><td>Zero (facts)</td><td>present</td><td>present</td><td>If you press this, it turns on.</td></tr>
          <tr><td>First (real future)</td><td>present</td><td>will + verb</td><td>If I see her, I’ll tell her.</td></tr>
          <tr><td>Second (imaginary now)</td><td>past</td><td>would + verb</td><td>If I had a car, I’d drive to work.</td></tr>
          <tr><td>Third (imaginary past)</td><td>had + p.p.</td><td>would have + p.p.</td><td>If we’d left earlier, we wouldn’t have missed the flight.</td></tr>
        </table>
        ✗ <i>If it will rain…</i> → ✓ <i>If it <b>rains</b>…</i> (no “will” in the if-clause).<br>
        Use a comma when the if-clause comes first. 🇺🇸 You will hear “If I <b>was</b> you” in casual speech, but write “If I <b>were</b> you.”`
      },
      {
        type: 'dialogue', title: 'Daydreaming',
        lines: [
          { who: 'Jen',  text: 'What would you do if you didn’t have to work?' },
          { who: 'Luis', text: 'I’d travel around the country in an RV.' },
          { who: 'Jen',  text: 'That sounds amazing. I wish I could do that.' },
          { who: 'Luis', text: 'Well, if we save some money, we can take a road trip next summer.' },
          { who: 'Jen',  text: 'Deal! If we leave in June, we’ll see the national parks before it gets too hot.' }
        ]
      },
      {
        type: 'dialogue', title: 'Missed Flight',
        lines: [
          { who: 'Sienna', text: 'Ugh, I missed my flight to Denver this morning.' },
          { who: 'Nate', text: 'Oh no! What happened?' },
          { who: 'Sienna', text: 'There was so much traffic. If I had left earlier, I would have made it.' },
          { who: 'Nate', text: 'That’s too bad. Can you get another flight?' },
          { who: 'Sienna', text: 'Yes, but if I take the next one, I’ll miss my cousin’s wedding dinner.' },
          { who: 'Nate', text: 'If I were you, I’d call the airline right away. They might have an earlier flight.' },
          { who: 'Sienna', text: 'Good idea. I wish I had checked the traffic before I left.' },
          { who: 'Nate', text: 'Don’t be too hard on yourself. If you hurry, you can still get there tonight.' },
          { who: 'Sienna', text: 'You’re right. If they find me a seat, I’ll buy you coffee next week!' },
          { who: 'Nate', text: 'Deal. Good luck!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'If it ___ tomorrow, we’ll cancel the picnic.', options: ['rains', 'will rain', 'rained'], answer: 'rains' },
      { type: 'fill', sentence: 'If I ___ a million dollars, I’d buy a house on the beach.', options: ['had', 'have', 'will have'], answer: 'had' },
      { type: 'fill', sentence: 'If I were you, I ___ apologize.', options: ['would', 'will', 'am'], answer: 'would' },
      { type: 'fill', sentence: 'If you mix red and blue, you ___ purple.', options: ['get', 'got', 'would got'], answer: 'get' },
      { type: 'fill', sentence: 'I wish I ___ speak Japanese.', options: ['could', 'can', 'will'], answer: 'could' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['If I had studied, I would have passed.', 'If I would have studied, I passed.', 'If I studied, I would have pass.'], answer: 'If I had studied, I would have passed.' },
      { type: 'order', title: 'Put the words in order', words: ['What', 'would', 'you', 'do', 'if', 'you', 'won?'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'passive', title: 'It Was Made in… (Passive Voice)', icon: '🏭', level: 'Intermediate',
    video: null,
    intro: 'Focus on the action, not the person: “English is spoken here,” “My car was stolen,” “Tips are not included.”',
    sections: [
      {
        type: 'vocab', title: 'Passive Sentences',
        items: [
          { word: 'English is spoken all over the world.', pic: '🌍', sentence: 'present: am / is / are + past participle' },
          { word: 'This phone was made in Korea.',         pic: '📱', sentence: 'past: was / were + past participle' },
          { word: 'Your package will be delivered.',       pic: '📦', sentence: 'future: will be + past participle' },
          { word: 'The house is being painted.',           pic: '🎨', sentence: 'continuous: is being + past participle' },
          { word: 'My car has been stolen!',               pic: '🚗', sentence: 'present perfect: has been + past participle' },
          { word: 'It was painted by Leonardo da Vinci.',  pic: '🖼️', sentence: 'by + the person — only when it’s important' },
          { word: 'Tips are not included.',                pic: '💵', sentence: 'Common on American restaurant receipts' },
          { word: 'Credit cards are accepted.',            pic: '💳', sentence: 'Common store sign' }
        ]
      },
      {
        type: 'tip', title: 'Active → Passive',
        html: `Use the passive when <b>the action</b> is more important than who did it, or when we don’t know who did it.<br>
        Active: <i>Someone <b>stole</b> my bike.</i> → Passive: <i>My bike <b>was stolen</b>.</i>
        <table class="grammar">
          <tr><th>Tense</th><th>Passive form</th><th>Example</th></tr>
          <tr><td>Present simple</td><td>is / are + p.p.</td><td>The office is cleaned every night.</td></tr>
          <tr><td>Past simple</td><td>was / were + p.p.</td><td>The bridge was built in 1937.</td></tr>
          <tr><td>Present perfect</td><td>has / have been + p.p.</td><td>The meeting has been canceled.</td></tr>
          <tr><td>Future</td><td>will be + p.p.</td><td>You will be contacted soon.</td></tr>
          <tr><td>Modal</td><td>can / must be + p.p.</td><td>Phones must be turned off.</td></tr>
        </table>
        🇺🇸 Casual American English often uses <b>get</b>: <i>“He <b>got fired</b>.” “We <b>got paid</b> on Friday.”</i>`
      },
      {
        type: 'dialogue', title: 'Office News',
        lines: [
          { who: 'Amy', text: 'Did you hear? The office is being remodeled next month.' },
          { who: 'Dan', text: 'Really? Who told you?' },
          { who: 'Amy', text: 'It was announced in the meeting. New desks have already been ordered.' },
          { who: 'Dan', text: 'Where will we work?' },
          { who: 'Amy', text: 'We’ll be moved to the third floor for two weeks.' }
        ]
      },
      {
        type: 'dialogue', title: 'At the Repair Shop',
        lines: [
          { who: 'Holly', text: 'Hi, I’m here to pick up my car. Has it been fixed yet?' },
          { who: 'Grant', text: 'Almost. The brakes were replaced this morning.' },
          { who: 'Holly', text: 'Great! Was the oil changed too?' },
          { who: 'Grant', text: 'Yes, that was done yesterday. Right now, the car is being washed.' },
          { who: 'Holly', text: 'Wow, thanks! How much do I owe you?' },
          { who: 'Grant', text: 'The total is $200. Tax is included.' },
          { who: 'Holly', text: 'Are credit cards accepted?' },
          { who: 'Grant', text: 'Of course. Your receipt will be emailed to you.' },
          { who: 'Holly', text: 'Perfect. I was told it would take a week, so this is great news!' },
          { who: 'Grant', text: 'Glad to hear it. Your keys can be picked up at the front desk.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'Spanish ___ in Mexico.', options: ['is spoken', 'speaks', 'is speaking'], answer: 'is spoken' },
      { type: 'fill', sentence: 'The first iPhone ___ in 2007.', options: ['was released', 'released', 'is released'], answer: 'was released' },
      { type: 'fill', sentence: 'Your order ___ tomorrow.', options: ['will be shipped', 'will ship it', 'is shipping by'], answer: 'will be shipped' },
      { type: 'fill', sentence: 'My wallet has ___ stolen!', options: ['been', 'be', 'being'], answer: 'been' },
      { type: 'choice', q: 'Make it passive: “Someone cleans the office every night.”', options: ['The office is cleaned every night.', 'The office cleans every night.', 'The office was cleaning every night.'], answer: 'The office is cleaned every night.' },
      { type: 'fill', sentence: 'Casual American English: He ___ fired last week.', options: ['got', 'get', 'gets'], answer: 'got' },
      { type: 'order', title: 'Put the words in order', words: ['The', 'package', 'was', 'delivered', 'yesterday.'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'reported-speech', title: 'He Said That… (Reported Speech)', icon: '💬', level: 'Intermediate',
    video: null,
    intro: 'Tell someone what another person said or asked: “She said she was tired.” “He asked where I lived.”',
    sections: [
      {
        type: 'vocab', title: 'Direct → Reported',
        items: [
          { word: 'She said she was tired.',       pic: '😴', sentence: '“I’m tired.” — am → was' },
          { word: 'He said he worked in Boston.',  pic: '🏙️', sentence: '“I work in Boston.” — work → worked' },
          { word: 'She said she was leaving.',     pic: '🚪', sentence: '“I’m leaving.” — am leaving → was leaving' },
          { word: 'He said he had seen it.',       pic: '🎬', sentence: '“I saw it.” — saw → had seen' },
          { word: 'She said she would call me.',   pic: '📞', sentence: '“I’ll call you.” — will → would' },
          { word: 'He said he could help.',        pic: '🤝', sentence: '“I can help.” — can → could' },
          { word: 'She asked if I was OK.',        pic: '❓', sentence: '“Are you OK?” — yes/no question → asked if / whether' },
          { word: 'He asked where I lived.',       pic: '🏠', sentence: '“Where do you live?” — no “do”, normal word order' },
          { word: 'She told me to sit down.',      pic: '🪑', sentence: '“Sit down.” — told + person + to + verb' }
        ]
      },
      {
        type: 'tip', title: 'Say or Tell? And Time Words',
        html: `<b>say</b> something: <i>She said (that) she was busy.</i> &nbsp; <b>tell</b> someone: <i>She told <b>me</b> (that) she was busy.</i>
        <table class="grammar">
          <tr><th>Direct</th><th>Reported</th></tr>
          <tr><td>now</td><td>then</td></tr>
          <tr><td>today / tonight</td><td>that day / that night</td></tr>
          <tr><td>tomorrow</td><td>the next day</td></tr>
          <tr><td>yesterday</td><td>the day before</td></tr>
          <tr><td>here / this</td><td>there / that</td></tr>
        </table>
        🇺🇸 If something is still true, Americans often keep the present: <i>“He said he <b>lives</b> in Boston.”</i>`
      },
      {
        type: 'dialogue', title: 'Passing on a Message',
        lines: [
          { who: 'Mia',  text: 'Did Jake call?' },
          { who: 'Noah', text: 'Yes. He said he was running late.' },
          { who: 'Mia',  text: 'Did he say why?' },
          { who: 'Noah', text: 'He said there was a lot of traffic on the highway. He asked if we could start without him.' },
          { who: 'Mia',  text: 'OK. Did he tell you when he’d get here?' },
          { who: 'Noah', text: 'He told me not to wait. He said he’d be here by eight.' }
        ]
      },
      {
        type: 'dialogue', title: 'Good News',
        lines: [
          { who: 'Brianna', text: 'I just got a call from the company I interviewed with!' },
          { who: 'Caleb', text: 'Really? What did they say?' },
          { who: 'Brianna', text: 'The manager said she was very impressed with my experience.' },
          { who: 'Caleb', text: 'That’s great! Did she tell you when you could start?' },
          { who: 'Brianna', text: 'She asked if I could start on Monday.' },
          { who: 'Caleb', text: 'Wow, that’s fast. What did you tell her?' },
          { who: 'Brianna', text: 'I told her I needed to give my old job two weeks’ notice.' },
          { who: 'Caleb', text: 'Smart. Did she say that was OK?' },
          { who: 'Brianna', text: 'Yes. She said they would send me an offer letter tomorrow.' },
          { who: 'Caleb', text: 'Congratulations! I told you that you’d get it!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: '“I’m hungry.” → She said she ___ hungry.', options: ['was', 'were', 'is being'], answer: 'was' },
      { type: 'fill', sentence: '“I will help you.” → He said he ___ help me.', options: ['would', 'will', 'can'], answer: 'would' },
      { type: 'fill', sentence: 'She ___ me that she was moving to Denver.', options: ['told', 'said', 'asked'], answer: 'told' },
      { type: 'fill', sentence: 'He ___ that he liked the movie.', options: ['said', 'told', 'asked'], answer: 'said' },
      { type: 'choice', q: '“Where do you work?” → She asked me…', options: ['where I worked.', 'where did I work.', 'where do I work.'], answer: 'where I worked.' },
      { type: 'choice', q: '“Close the door.” → He told me…', options: ['to close the door.', 'close the door.', 'that close the door.'], answer: 'to close the door.' },
      { type: 'type', q: '“Do you like coffee?” → She asked ___ I liked coffee.', answer: ['if', 'whether'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'questions', title: 'Asking Questions (and Question Tags)', icon: '❓', level: 'Intermediate',
    video: null,
    intro: 'Build questions with the right word order, ask politely, and check information with tags like “isn’t it?”',
    sections: [
      {
        type: 'vocab', title: 'Question Patterns',
        items: [
          { word: 'Where do you work?',                pic: '🏢', sentence: 'question word + do/does + subject + verb' },
          { word: 'What time did the meeting start?',  pic: '⏰', sentence: 'past: did + base verb' },
          { word: 'Who called you?',                   pic: '📱', sentence: 'Subject question (who = the caller): no do / did' },
          { word: 'Who did you call?',                 pic: '☎️', sentence: 'Object question: uses did' },
          { word: 'How long have you lived here?',     pic: '⏳', sentence: 'how long + present perfect' },
          { word: 'Do you know where the station is?', pic: '🚉', sentence: 'Indirect question: polite, normal word order' },
          { word: 'It’s cold today, isn’t it?',        pic: '🥶', sentence: 'Tag: positive sentence → negative tag' },
          { word: 'You don’t eat meat, do you?',       pic: '🥗', sentence: 'Tag: negative sentence → positive tag' },
          { word: 'You’re from Ohio, right?',          pic: '🇺🇸', sentence: 'Casual American English: “right?” works as a tag' }
        ]
      },
      {
        type: 'tip', title: 'Word Order and Tags',
        html: `<b>Q-A-S-V:</b> Question word + Auxiliary + Subject + Verb → <i><b>Where</b> <b>did</b> <b>you</b> <b>go</b>?</i>
        <table class="grammar">
          <tr><th>Sentence</th><th>Tag</th></tr>
          <tr><td>She can swim,</td><td>can’t she?</td></tr>
          <tr><td>They went home,</td><td>didn’t they?</td></tr>
          <tr><td>You’ve been here before,</td><td>haven’t you?</td></tr>
          <tr><td>He isn’t ready,</td><td>is he?</td></tr>
          <tr><td>I’m late,</td><td>aren’t I?</td></tr>
        </table>
        Falling voice ↘ = you expect “yes” (checking). Rising voice ↗ = you really don’t know.<br>
        Polite: ✓ <i>Can you tell me where <b>the bank is</b>?</i> ✗ <i>…where is the bank?</i>`
      },
      {
        type: 'dialogue', title: 'Meeting a Neighbor',
        lines: [
          { who: 'Greg',  text: 'You just moved in, didn’t you?' },
          { who: 'Priya', text: 'Yes, last week. I’m Priya.' },
          { who: 'Greg',  text: 'Welcome! Where did you move from?' },
          { who: 'Priya', text: 'From Atlanta. Do you know where the nearest grocery store is?' },
          { who: 'Greg',  text: 'Sure, it’s two blocks away. You have a dog, don’t you?' },
          { who: 'Priya', text: 'I do! Who told you?' },
          { who: 'Greg',  text: 'I heard him barking. He’s cute, isn’t he?' }
        ]
      },
      {
        type: 'dialogue', title: 'First Day at Work',
        lines: [
          { who: 'Vanessa', text: 'You’re the new designer, aren’t you?' },
          { who: 'Trevor', text: 'Yes, I am. I’m Trevor. Can you tell me where the break room is?' },
          { who: 'Vanessa', text: 'Sure, it’s down the hall on the left. How long have you been in Chicago?' },
          { who: 'Trevor', text: 'Only a month. Who usually orders lunch on Fridays?' },
          { who: 'Vanessa', text: 'Our manager does. You like pizza, don’t you?' },
          { who: 'Trevor', text: 'I love it! What time do people usually leave?' },
          { who: 'Vanessa', text: 'Around 5:30. Do you know who your team leader is?' },
          { who: 'Trevor', text: 'I think it’s Daniel, isn’t it?' },
          { who: 'Vanessa', text: 'That’s right. He’s really nice. Let me know if you need anything, OK?' },
          { who: 'Trevor', text: 'I will! Thanks for all your help.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'Where ___ you live?', options: ['do', 'does', 'are'], answer: 'do' },
      { type: 'fill', sentence: 'What ___ she say?', options: ['did', 'does she', 'was'], answer: 'did' },
      { type: 'choice', q: 'Someone called you, but you don’t know who. You ask:', options: ['Who called you?', 'Who did call you?', 'Who you called?'], answer: 'Who called you?' },
      { type: 'fill', sentence: 'It’s a beautiful day, ___?', options: ['isn’t it', 'is it', 'doesn’t it'], answer: 'isn’t it' },
      { type: 'fill', sentence: 'You can swim, ___?', options: ['can’t you', 'don’t you', 'can you'], answer: 'can’t you' },
      { type: 'choice', q: 'Which polite question is correct?', options: ['Do you know where the restroom is?', 'Do you know where is the restroom?', 'Where the restroom is?'], answer: 'Do you know where the restroom is?' },
      { type: 'order', title: 'Put the words in order', words: ['How', 'long', 'have', 'you', 'worked', 'here?'] }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'ing-or-to', title: 'Enjoy Doing / Want to Do (-ing or to?)', icon: '🎯', level: 'Intermediate',
    video: null,
    intro: 'Some verbs take -ing, some take to + verb, and some change their meaning. Learn the common American patterns.',
    sections: [
      {
        type: 'vocab', title: 'Verb Patterns',
        items: [
          { word: 'I enjoy cooking.',                  pic: '🍳', sentence: 'enjoy + -ing' },
          { word: 'She finished writing the report.',  pic: '📄', sentence: 'finish + -ing' },
          { word: 'Do you mind waiting?',              pic: '⏱️', sentence: 'mind + -ing' },
          { word: 'He suggested going to the beach.',  pic: '🏖️', sentence: 'suggest + -ing' },
          { word: 'I want to learn Spanish.',          pic: '🗣️', sentence: 'want + to + verb' },
          { word: 'We decided to move to Florida.',    pic: '🌴', sentence: 'decide + to + verb' },
          { word: 'She promised to call.',             pic: '🤞', sentence: 'promise + to + verb' },
          { word: 'I’m looking forward to seeing you.', pic: '👋', sentence: 'look forward to + -ing (here “to” is a preposition!)' },
          { word: 'I like swimming. / I like to swim.', pic: '🏊', sentence: 'like, love, hate, start, begin: -ing or to' },
          { word: 'I stopped smoking.',                pic: '🚭', sentence: 'stop + -ing = quit. “I stopped to smoke” = I stopped in order to smoke.' }
        ]
      },
      {
        type: 'tip', title: 'Which Pattern?',
        html: `<table class="grammar">
          <tr><th>+ -ing</th><th>+ to + verb</th><th>Both</th></tr>
          <tr><td>enjoy, finish, mind, avoid, suggest, keep, consider, practice, quit, miss</td>
              <td>want, need, decide, hope, plan, promise, learn, agree, refuse, would like</td>
              <td>like, love, hate, start, begin, continue, prefer</td></tr>
        </table>
        <b>Meaning changes:</b> <i>I remember <b>locking</b> the door</i> (I did it, and I remember) / <i>Remember <b>to lock</b> the door</i> (don’t forget).<br>
        After a <b>preposition</b>, always -ing: <i>good <b>at</b> cooking, interested <b>in</b> learning, thanks <b>for</b> coming</i>.<br>
        🇺🇸 American spelling: <b>practice</b> is both the noun and the verb.`
      },
      {
        type: 'dialogue', title: 'Making Weekend Plans',
        lines: [
          { who: 'Erin', text: 'Do you want to go hiking on Saturday?' },
          { who: 'Matt', text: 'I’d love to! I’ve been meaning to try that new trail.' },
          { who: 'Erin', text: 'Great. I suggest leaving early to avoid the heat.' },
          { who: 'Matt', text: 'Good idea. I don’t mind getting up at six.' },
          { who: 'Erin', text: 'Perfect. Don’t forget to bring water!' },
          { who: 'Matt', text: 'I won’t. I’m really looking forward to getting outside.' }
        ]
      },
      {
        type: 'dialogue', title: 'New Year’s Resolutions',
        lines: [
          { who: 'Leah', text: 'Have you decided to make any New Year’s resolutions?' },
          { who: 'Jared', text: 'Yes. I want to stop eating so much junk food.' },
          { who: 'Leah', text: 'Good for you! I’m planning to start running in the mornings.' },
          { who: 'Jared', text: 'Really? I thought you hated getting up early.' },
          { who: 'Leah', text: 'I do, but I’ve promised to try it for a month.' },
          { who: 'Jared', text: 'I’d like to learn the guitar, too. I keep putting it off.' },
          { who: 'Leah', text: 'You should! My brother enjoys playing every weekend.' },
          { who: 'Jared', text: 'Maybe he wouldn’t mind giving me a few lessons.' },
          { who: 'Leah', text: 'I’m sure he’d be happy to help. I’ll ask him.' },
          { who: 'Jared', text: 'Thanks! I’m looking forward to getting started.' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I enjoy ___ in the park.', options: ['walking', 'to walk', 'walk'], answer: 'walking' },
      { type: 'fill', sentence: 'We decided ___ a new car.', options: ['to buy', 'buying', 'buy'], answer: 'to buy' },
      { type: 'fill', sentence: 'Would you mind ___ the window?', options: ['opening', 'to open', 'open'], answer: 'opening' },
      { type: 'fill', sentence: 'I’m looking forward to ___ you.', options: ['seeing', 'see', 'saw'], answer: 'seeing' },
      { type: 'fill', sentence: 'She’s really good at ___.', options: ['dancing', 'dance', 'to dance'], answer: 'dancing' },
      { type: 'choice', q: '“I stopped smoking.” means…', options: ['I quit smoking.', 'I stopped what I was doing so I could smoke.'], answer: 'I quit smoking.' },
      { type: 'type', q: 'Complete: Thanks for ___ (come)!', answer: 'coming' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'articles', title: 'A, An, The (Articles)', icon: '📰', level: 'Intermediate',
    video: null,
    intro: 'When to use a, an, the — or nothing at all. Includes American habits like “in the hospital.”',
    sections: [
      {
        type: 'vocab', title: 'Articles in Use',
        items: [
          { word: 'I have a dog.',               pic: '🐕', sentence: 'a / an = one, not specific, first mention' },
          { word: 'The dog is very friendly.',   pic: '🐶', sentence: 'the = we know which one (second mention)' },
          { word: 'She’s an engineer.',          pic: '👷', sentence: 'a / an with jobs' },
          { word: 'an hour, a university',       pic: '⏰', sentence: '“an” before a vowel SOUND: an hour (silent h), a university (“you”)' },
          { word: 'The sun is hot.',             pic: '☀️', sentence: 'the = there is only one' },
          { word: 'I love music.',               pic: '🎵', sentence: 'no article = things in general' },
          { word: 'Dogs are loyal.',             pic: '🐾', sentence: 'plural nouns in general: no article' },
          { word: 'He’s in the hospital.',       pic: '🏥', sentence: '🇺🇸 Americans say “in the hospital” (British: in hospital)' },
          { word: 'I go to work by bus.',        pic: '🚌', sentence: 'no article: go to work / school / bed, by bus / car' },
          { word: 'the United States',           pic: '🗺️', sentence: '“the” with States, Kingdom, Republic; no “the” with Mexico, Canada, Japan' }
        ]
      },
      {
        type: 'tip', title: 'Places and Names',
        html: `<table class="grammar">
          <tr><th>With “the”</th><th>No article</th></tr>
          <tr><td>the Pacific Ocean, the Mississippi River, the Rocky Mountains, the Great Lakes</td><td>Lake Michigan, Mount Rushmore</td></tr>
          <tr><td>the United States, the Philippines</td><td>Canada, Mexico, Texas</td></tr>
          <tr><td>the White House, the Golden Gate Bridge</td><td>Main Street, Central Park, JFK Airport</td></tr>
        </table>
        🇺🇸 American: <i>go to <b>college</b></i> (no article), <i>in <b>the</b> hospital</i>, <i>on <b>the</b> weekend</i>.`
      },
      {
        type: 'dialogue', title: 'Movie Night',
        lines: [
          { who: 'Zoe',  text: 'I saw a great movie last night.' },
          { who: 'Eric', text: 'Oh yeah? What was the movie about?' },
          { who: 'Zoe',  text: 'It was about an astronaut who gets lost on the moon.' },
          { who: 'Eric', text: 'Sounds cool. Where did you see it?' },
          { who: 'Zoe',  text: 'At the theater on Main Street. It’s an hour long, so it’s perfect for a weeknight.' }
        ]
      },
      {
        type: 'dialogue', title: 'Adopting a Cat',
        lines: [
          { who: 'Tessa', text: 'I’m thinking about getting a cat.' },
          { who: 'Wes', text: 'That’s a great idea! Do you want a kitten or an adult cat?' },
          { who: 'Tessa', text: 'An adult cat, I think. Kittens need a lot of attention.' },
          { who: 'Wes', text: 'True. There’s an animal shelter near the library.' },
          { who: 'Tessa', text: 'Is it the one on Oak Street?' },
          { who: 'Wes', text: 'Yes, that’s the one. My sister got a dog there last year.' },
          { who: 'Tessa', text: 'What’s the dog like?' },
          { who: 'Wes', text: 'He’s a big, friendly golden retriever. The kids love him.' },
          { who: 'Tessa', text: 'Cats are easier, though. I work long hours at the hospital.' },
          { who: 'Wes', text: 'Then an older cat is perfect. Let’s go on the weekend!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I bought ___ umbrella.', options: ['an', 'a', 'the'], answer: 'an' },
      { type: 'fill', sentence: 'I bought an umbrella. ___ umbrella is red.', options: ['The', 'An', 'A'], answer: 'The' },
      { type: 'fill', sentence: 'She’s ___ doctor.', options: ['a', 'the', '— (nothing)'], answer: 'a' },
      { type: 'fill', sentence: '___ moon is beautiful tonight.', options: ['The', 'A', '— (nothing)'], answer: 'The' },
      { type: 'choice', q: 'Talking about cats in general:', options: ['Cats are cute.', 'The cats are cute in general.'], answer: 'Cats are cute.' },
      { type: 'choice', q: 'Which is American English?', options: ['My aunt is in the hospital.', 'My aunt is in hospital.'], answer: 'My aunt is in the hospital.' },
      { type: 'fill', sentence: 'I visited ___ United States last year.', options: ['the', 'a', '— (nothing)'], answer: 'the' },
      { type: 'choice', q: 'Which is correct?', options: ['an hour', 'a hour'], answer: 'an hour' }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'phrasal-verbs', title: 'Everyday Phrasal Verbs', icon: '⚙️', level: 'Intermediate',
    video: null,
    intro: 'Americans use phrasal verbs all the time: pick up, figure out, run out of, hang out… Learn the most useful ones.',
    sections: [
      {
        type: 'vocab', title: 'Top Everyday Phrasal Verbs',
        items: [
          { word: 'get up',     pic: '⏰', sentence: 'leave your bed: “I get up at 6:30.”' },
          { word: 'pick up',    pic: '🚗', sentence: 'collect someone or something: “Can you pick me up at the airport?”' },
          { word: 'figure out', pic: '🧠', sentence: 'understand or solve: “I can’t figure out this form.”' },
          { word: 'run out of', pic: '🥛', sentence: 'have none left: “We ran out of milk.”' },
          { word: 'look for',   pic: '🔎', sentence: 'try to find: “I’m looking for my keys.”' },
          { word: 'find out',   pic: '💡', sentence: 'learn information: “I found out the store closes at nine.”' },
          { word: 'turn off',   pic: '🔌', sentence: 'stop a machine or light: “Turn off the TV.” (opposite: turn on)' },
          { word: 'fill out',   pic: '📝', sentence: '🇺🇸 complete a form: “Please fill out this form.” (British: fill in)' },
          { word: 'check in',   pic: '🏨', sentence: 'register at a hotel or airport' },
          { word: 'hang out',   pic: '🛋️', sentence: 'spend relaxed time: “We hung out at the mall.”' },
          { word: 'give up',    pic: '🏳️', sentence: 'stop trying: “Don’t give up!”' },
          { word: 'show up',    pic: '👋', sentence: 'arrive, appear: “He showed up late.”' }
        ]
      },
      {
        type: 'tip', title: 'Where Does the Object Go?',
        html: `<b>Separable</b>: the object can go in the middle — and a <b>pronoun must</b> go in the middle:<br>
        ✓ Turn off the light. ✓ Turn the light off. ✓ Turn <b>it</b> off. ✗ Turn off it.<br>
        <b>Inseparable</b>: the object always goes after: ✓ I’m looking <b>for my keys</b>. ✗ I’m looking my keys for.
        <table class="grammar">
          <tr><th>Phrasal verb (everyday)</th><th>One word (formal)</th></tr>
          <tr><td>find out</td><td>discover</td></tr>
          <tr><td>figure out</td><td>solve</td></tr>
          <tr><td>put off</td><td>postpone</td></tr>
          <tr><td>call off</td><td>cancel</td></tr>
          <tr><td>show up</td><td>arrive</td></tr>
        </table>`
      },
      {
        type: 'dialogue', title: 'Roommates',
        lines: [
          { who: 'Chris', text: 'Hey, we ran out of coffee.' },
          { who: 'Dana',  text: 'Again? I’ll pick some up on my way home.' },
          { who: 'Chris', text: 'Thanks. Did you find out about the apartment?' },
          { who: 'Dana',  text: 'Yeah, we need to fill out an application by Friday.' },
          { who: 'Chris', text: 'OK, let’s figure it out tonight. Want to hang out after?' },
          { who: 'Dana',  text: 'Sure! Let’s order pizza.' }
        ]
      },
      {
        type: 'dialogue', title: 'Moving Day',
        lines: [
          { who: 'Kayla', text: 'Thanks for showing up so early!' },
          { who: 'Ross', text: 'No problem. I got up at six. Where should I start?' },
          { who: 'Kayla', text: 'Can you pick up those boxes and put them in the truck?' },
          { who: 'Ross', text: 'Sure. Did you figure out how to get the couch through the door?' },
          { who: 'Kayla', text: 'Not yet. We might have to take the legs off.' },
          { who: 'Ross', text: 'Good idea. Oh no, I think we ran out of tape.' },
          { who: 'Kayla', text: 'I’ll look for some in the kitchen.' },
          { who: 'Ross', text: 'Never mind, I found some! It was under this jacket.' },
          { who: 'Kayla', text: 'Great. Let’s finish up and grab some lunch.' },
          { who: 'Ross', text: 'Sounds good. I’m not giving up until this truck is full!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'We ran ___ of milk. Can you buy some?', options: ['out', 'off', 'up'], answer: 'out' },
      { type: 'fill', sentence: 'Can you pick me ___ at five?', options: ['up', 'on', 'out'], answer: 'up' },
      { type: 'fill', sentence: 'American English: Please fill ___ this form.', options: ['out', 'up', 'on'], answer: 'out' },
      { type: 'choice', q: '“I can’t figure out this math problem.” “Figure out” means…', options: ['understand or solve', 'draw', 'forget'], answer: 'understand or solve' },
      { type: 'choice', q: 'Which is correct?', options: ['Turn it off.', 'Turn off it.'], answer: 'Turn it off.' },
      { type: 'match', title: 'Match the phrasal verb to the formal word', pairs: [['call off', 'cancel'], ['put off', 'postpone'], ['find out', 'discover'], ['show up', 'arrive']] },
      { type: 'type', q: 'Don’t give ___! You can do it.', answer: 'up' }
    ]
  },

  /* =========================================================
     ADVANCED (Stage 5) — Oxford advanced grammar order + writing and speaking
     ========================================================= */
  {
    id: 'relative-clauses', title: 'The Person Who… (Relative Clauses)', icon: '🔗', level: 'Advanced',
    video: null,
    intro: 'Relative clauses add information about a person or thing: “the woman who lives next door”, “the car that I bought”. They make your English sound natural and precise.',
    sections: [
      {
        type: 'vocab', title: 'Relative Words',
        items: [
          { word: 'who',   pic: '🧑', sentence: 'for people: “The nurse who helped me was very kind.”' },
          { word: 'which', pic: '📦', sentence: 'for things: “The package, which came yesterday, was damaged.”' },
          { word: 'that',  pic: '🔗', sentence: 'people or things (defining only): “The phone that I bought is great.”' },
          { word: 'whose', pic: '🔑', sentence: 'possession: “That’s the guy whose dog bit me.”' },
          { word: 'where', pic: '📍', sentence: 'places: “This is the café where we met.”' },
          { word: 'when',  pic: '🕰️', sentence: 'times: “I remember the day when we moved here.”' }
        ]
      },
      {
        type: 'tip', title: 'Defining vs. Non-Defining Clauses',
        html: `<table class="grammar">
          <tr><th></th><th>Defining (no commas)</th><th>Non-defining (commas)</th></tr>
          <tr><td>Job</td><td>tells you <b>which one</b></td><td>adds <b>extra</b> information</td></tr>
          <tr><td>Example</td><td>The students <b>who passed</b> got a certificate.</td><td>My brother, <b>who lives in Ohio</b>, is a teacher.</td></tr>
          <tr><td>“that”?</td><td>✓ yes</td><td>✗ never</td></tr>
          <tr><td>Leave out the word?</td><td>✓ if it’s the object: the movie (that) I saw</td><td>✗ no</td></tr>
        </table>
        🇺🇸 <b>American tip:</b> in defining clauses about things, Americans usually prefer <b>that</b>: “the book <b>that</b> I read” (British English often uses <i>which</i> here).`
      },
      {
        type: 'dialogue', title: 'At a Party',
        lines: [
          { who: 'Maya', text: 'Who’s the woman who’s talking to Sam?' },
          { who: 'Leo',  text: 'That’s Rachel, the architect who designed the new library.' },
          { who: 'Maya', text: 'The library that opened last month? It’s beautiful!' },
          { who: 'Leo',  text: 'Yeah. Her husband, whose restaurant is on Main Street, is here too.' },
          { who: 'Maya', text: 'Oh, the place where we had tacos? I love that place.' }
        ]
      },
      {
        type: 'dialogue', title: 'The New Neighbor',
        lines: [
          { who: 'Nadia', text: 'Hi! Are you the new neighbor who moved into 4B?' },
          { who: 'Felix', text: 'Yes, I’m Felix. I just moved here from Denver.' },
          { who: 'Nadia', text: 'Welcome! I’m Nadia. Is there anything that you need?' },
          { who: 'Felix', text: 'Actually, do you know a store where I can buy groceries?' },
          { who: 'Nadia', text: 'Sure. There’s a market on Pine Street that’s open until ten.' },
          { who: 'Felix', text: 'Great. And is there a gym that’s close to here?' },
          { who: 'Nadia', text: 'Yes, the one my sister goes to is just around the corner.' },
          { who: 'Felix', text: 'Perfect. I also need a dentist whose office is nearby.' },
          { who: 'Nadia', text: 'Dr. Lopez, who lives on the first floor, is a dentist!' },
          { who: 'Felix', text: 'Wow, this is a building where everyone is helpful!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'The doctor ___ treated me was very patient.', options: ['who', 'which', 'whose'], answer: 'who' },
      { type: 'fill', sentence: 'This is the town ___ I grew up.', options: ['where', 'which', 'who'], answer: 'where' },
      { type: 'fill', sentence: 'I have a friend ___ sister is a pilot.', options: ['whose', 'who', 'that'], answer: 'whose' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['My mom, who is 60, still runs every day.', 'My mom, that is 60, still runs every day.', 'My mom who is 60, still runs every day.'], answer: 'My mom, who is 60, still runs every day.' },
      { type: 'choice', q: 'In which sentence can you leave out “that”?', options: ['The movie that we watched was long.', 'The movie that won the award was long.'], answer: 'The movie that we watched was long.' },
      { type: 'order', words: ['The', 'car', 'that', 'I', 'bought', 'is', 'red.'] },
      { type: 'write', prompt: 'Describe a person or a place that is important to you. Use at least two relative clauses.', minWords: 25, maxWords: 90,
        mustUse: [['who', 'which', 'that', 'whose', 'where', 'when']],
        model: 'My grandmother, who lives in Arizona, is the person who taught me to cook. She has a small house where we spend every Thanksgiving. The recipe that I love most is her apple pie, which she makes with cinnamon and a little lemon.' }
    ]
  },
  {
    id: 'linking-ideas', title: 'Although, However, Despite (Linking Ideas)', icon: '🧩', level: 'Advanced',
    video: null,
    intro: 'Linking words connect your ideas and show how they relate: contrast, reason, result, purpose and condition. They are the key to clear writing.',
    sections: [
      {
        type: 'vocab', title: 'Linking Words',
        items: [
          { word: 'although',    pic: '↔️', sentence: 'contrast + clause: “Although it was raining, we went out.”' },
          { word: 'however',     pic: '🔀', sentence: 'contrast between sentences: “It’s expensive. However, it’s worth it.”' },
          { word: 'despite',     pic: '🧱', sentence: 'contrast + noun / -ing: “Despite the rain, we went out.”' },
          { word: 'because of',  pic: '🎯', sentence: 'reason + noun: “The game was canceled because of the storm.”' },
          { word: 'so that',     pic: '🎁', sentence: 'purpose: “I left early so that I could catch the bus.”' },
          { word: 'unless',      pic: '🚫', sentence: '= if not: “You can’t enter unless you have a ticket.”' },
          { word: 'therefore',   pic: '➡️', sentence: 'result (formal): “Sales fell. Therefore, prices went down.”' },
          { word: 'in addition', pic: '➕', sentence: 'adding (formal): “In addition, the job offers good benefits.”' }
        ]
      },
      {
        type: 'tip', title: 'What Comes After the Linking Word?',
        html: `<table class="grammar">
          <tr><th>Idea</th><th>+ clause (subject + verb)</th><th>+ noun / -ing</th><th>Starts a new sentence</th></tr>
          <tr><td>Contrast</td><td>although, even though, while</td><td>despite, in spite of</td><td>However, … / Still, …</td></tr>
          <tr><td>Reason</td><td>because, since</td><td>because of, due to</td><td>That’s why…</td></tr>
          <tr><td>Result</td><td>so</td><td>—</td><td>Therefore, … / As a result, …</td></tr>
          <tr><td>Purpose</td><td>so that</td><td>to + verb, in order to</td><td>—</td></tr>
          <tr><td>Adding</td><td>and</td><td>as well as</td><td>In addition, … / Also, …</td></tr>
        </table>
        ✗ Despite <s>it was cold</s> → ✓ Despite <b>the cold</b> / ✓ Despite <b>being</b> cold / ✓ Although <b>it was</b> cold.<br>
        Punctuation: put a comma after <b>However,</b> and <b>Therefore,</b> at the start of a sentence.`
      },
      {
        type: 'dialogue', title: 'Working From Home',
        lines: [
          { who: 'Hana', text: 'Are you still working from home, Diego?' },
          { who: 'Diego', text: 'Yes, although I go to the office on Fridays.' },
          { who: 'Hana', text: 'Do you like it? I’d get lonely unless I had a pet.' },
          { who: 'Diego', text: 'I have a cat, which helps. However, I miss my coworkers.' },
          { who: 'Hana', text: 'Despite that, you seem much happier these days.' },
          { who: 'Diego', text: 'I am. I don’t commute anymore, so I sleep an extra hour.' },
          { who: 'Hana', text: 'Lucky you! My commute is getting longer because of the construction on Route 9.' },
          { who: 'Diego', text: 'You should ask your boss about remote days. In addition, you could ask for a later start.' },
          { who: 'Hana', text: 'Good idea. I’ll ask tomorrow so that I can plan next month.' },
          { who: 'Diego', text: 'Let me know how it goes. Even though it’s scary, it’s worth asking!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: '___ it was late, she kept working.', options: ['Although', 'Despite', 'However'], answer: 'Although' },
      { type: 'fill', sentence: '___ the traffic, we arrived on time.', options: ['Despite', 'Although', 'Unless'], answer: 'Despite' },
      { type: 'fill', sentence: 'The flight was delayed ___ the snow.', options: ['because of', 'because', 'so that'], answer: 'because of' },
      { type: 'fill', sentence: 'I’ll be there at six ___ my meeting runs late.', options: ['unless', 'despite', 'therefore'], answer: 'unless' },
      { type: 'fill', sentence: 'She saved money ___ she could buy a car.', options: ['so that', 'because of', 'although'], answer: 'so that' },
      { type: 'choice', q: 'Which sentence is correct?', options: ['The hotel was nice. However, it was noisy.', 'The hotel was nice, however it was noisy.', 'The hotel was nice. However it was noisy, too however.'], answer: 'The hotel was nice. However, it was noisy.' },
      { type: 'match', title: 'Match the linking word to its job', pairs: [['although', 'contrast'], ['therefore', 'result'], ['in addition', 'adding'], ['so that', 'purpose']] },
      { type: 'write', prompt: 'Should people work from home? Give your opinion in a short paragraph. Use at least three different linking words.', minWords: 50, maxWords: 140, formal: true,
        mustUse: [['although', 'even though', 'however', 'despite', 'in spite of', 'while'], ['because', 'because of', 'since', 'due to'], ['therefore', 'as a result', 'in addition', 'also', 'so']],
        model: 'In my opinion, working from home is a good option for many people. Although some workers feel lonely, most people save time because they do not have to commute. In addition, they can often focus better in a quiet room. However, teams still need to meet in person sometimes. Therefore, I believe a mix of home and office work is the best solution.' }
    ]
  },
  {
    id: 'past-modals', title: 'I Should Have… (Past Modals & Regrets)', icon: '⏪', level: 'Advanced',
    video: null,
    intro: 'How do you talk about regrets, guesses about the past and things that didn’t happen? With past modals (should have gone, might have left) and the third conditional (If I had known, I would have…).',
    sections: [
      {
        type: 'vocab', title: 'Past Modals',
        items: [
          { word: 'should have + past participle', pic: '😔', sentence: 'regret / criticism: “I should have studied more.”' },
          { word: 'could have + past participle',  pic: '🚪', sentence: 'a possibility that didn’t happen: “We could have taken a cab.”' },
          { word: 'might have + past participle',  pic: '🤔', sentence: 'a guess about the past: “She might have missed the bus.”' },
          { word: 'must have + past participle',   pic: '🔍', sentence: 'a confident guess: “You must have been tired!”' },
          { word: 'can’t have + past participle',  pic: '❌', sentence: 'impossible: “He can’t have finished already!”' },
          { word: 'would have + past participle',  pic: '🌈', sentence: 'imagined past result: “I would have called you.”' }
        ]
      },
      {
        type: 'tip', title: 'The Third Conditional',
        html: `<b>If + had + past participle</b>, <b>would have + past participle</b> — for an imagined past (it didn’t happen).<br>
        <table class="grammar">
          <tr><th>Real past</th><th>Imagined past</th></tr>
          <tr><td>I didn’t know about the party, so I didn’t go.</td><td>If I <b>had known</b>, I <b>would have gone</b>.</td></tr>
          <tr><td>We left late and missed the train.</td><td>If we <b>had left</b> earlier, we <b>wouldn’t have missed</b> it.</td></tr>
        </table>
        🗣️ In speech: <b>should’ve</b>, <b>could’ve</b>, <b>would’ve</b> (sounds like “should-uv”). Never write ✗ <s>should of</s>.<br>
        🇺🇸 In casual American speech you may hear “If I would have known…”. It’s common, but in writing and exams use <b>If I had known</b>.<br>
        🇺🇸 For something impossible, Americans say <b>couldn’t have</b> more often than <b>can’t have</b>: “He couldn’t have finished already!”`
      },
      {
        type: 'dialogue', title: 'A Missed Interview',
        lines: [
          { who: 'Ben',  text: 'I missed my job interview this morning.' },
          { who: 'Tara', text: 'Oh no! What happened? You must have been so stressed.' },
          { who: 'Ben',  text: 'My alarm didn’t go off. I should have set two alarms.' },
          { who: 'Tara', text: 'You could have called them right away.' },
          { who: 'Ben',  text: 'I did. If I hadn’t called, they wouldn’t have given me a new time.' },
          { who: 'Tara', text: 'Great! So it all worked out.' }
        ]
      },
      {
        type: 'dialogue', title: 'A Forgotten Birthday',
        lines: [
          { who: 'Rosa', text: 'You look upset. What’s wrong?' },
          { who: 'Nathan', text: 'I forgot my brother’s birthday yesterday. I should have written it down.' },
          { who: 'Rosa', text: 'Oh no. He must have been disappointed.' },
          { who: 'Nathan', text: 'He was. He might have thought I didn’t care.' },
          { who: 'Rosa', text: 'You could have sent him a message last night.' },
          { who: 'Nathan', text: 'I know. If I had checked my calendar, I would have remembered.' },
          { who: 'Rosa', text: 'Well, he can’t have stayed angry for long. You two are close.' },
          { who: 'Nathan', text: 'True. I called him this morning and apologized.' },
          { who: 'Rosa', text: 'That was the right thing to do. Maybe take him to dinner?' },
          { who: 'Nathan', text: 'Great idea. I should’ve thought of that myself!' }
        ]
      }
    ],
    exercises: [
      { type: 'fill', sentence: 'I failed the test. I ___ studied harder.', options: ['should have', 'must have', 'can’t have'], answer: 'should have' },
      { type: 'fill', sentence: 'The lights are off. They ___ gone to bed.', options: ['must have', 'should have', 'would have'], answer: 'must have' },
      { type: 'fill', sentence: 'If I had known, I ___ helped you.', options: ['would have', 'will have', 'had'], answer: 'would have' },
      { type: 'fill', sentence: 'If she ___ the bus, she would have been on time.', options: ['hadn’t missed', 'didn’t miss', 'wouldn’t miss'], answer: 'hadn’t missed' },
      { type: 'choice', q: 'Which is correct in writing?', options: ['I should have called.', 'I should of called.', 'I should called.'], answer: 'I should have called.' },
      { type: 'choice', q: '“He can’t have seen us.” means…', options: ['It’s impossible that he saw us.', 'He wasn’t allowed to see us.', 'He saw us.'], answer: 'It’s impossible that he saw us.' },
      { type: 'type', q: 'Complete: If we had left earlier, we wouldn’t have ___ (miss) the train.', answer: 'missed' },
      { type: 'write', prompt: 'Write about a mistake or a missed chance in your life. What should you have done? What would have happened?', minWords: 30, maxWords: 110,
        mustUse: [['should have', 'should’ve', "should've"], ['would have', 'would’ve', "would've", 'could have', 'could’ve', "could've"]],
        model: 'Last summer I had the chance to study in Chicago for a month, but I said no because I was nervous. I should have taken the opportunity. If I had gone, I would have improved my English a lot, and I could have made new friends. Next time, I will say yes.' }
    ]
  },
  {
    id: 'formal-informal', title: 'Formal or Informal? (Choosing the Right Style)', icon: '🎩', level: 'Advanced',
    video: null,
    intro: 'You don’t talk to your boss the way you text your best friend. Learn to switch between formal and informal American English.',
    sections: [
      {
        type: 'vocab', title: 'Informal → Formal',
        items: [
          { word: 'Hey → Dear / Hello',              pic: '👋', sentence: 'greeting: “Hey Sam!” → “Dear Ms. Lopez,”' },
          { word: 'gonna → going to',                pic: '➡️', sentence: '“I’m gonna be late.” → “I am going to be late.”' },
          { word: 'wanna → would like to',           pic: '🙋', sentence: '“I wanna ask…” → “I would like to ask…”' },
          { word: 'get → receive / obtain',          pic: '📬', sentence: '“I got your email.” → “I received your email.”' },
          { word: 'need → require',                  pic: '📋', sentence: '“You need a passport.” → “A passport is required.”' },
          { word: 'help → assist',                   pic: '🤝', sentence: '“Can you help me?” → “Could you assist me?”' },
          { word: 'sorry → we apologize',            pic: '🙇', sentence: '“Sorry for the wait.” → “We apologize for the delay.”' },
          { word: 'Thanks! → Thank you for…',        pic: '🙏', sentence: '“Thanks!” → “Thank you for your time.”' },
          { word: 'ASAP → as soon as possible',      pic: '⏱️', sentence: 'avoid texting abbreviations in formal writing' }
        ]
      },
      {
        type: 'tip', title: 'Five Signs of Formal Writing',
        html: `<table class="grammar">
          <tr><th>Informal (friends, texts)</th><th>Formal (work, school, official)</th></tr>
          <tr><td>contractions: I’m, don’t, can’t</td><td>full forms: I am, do not, cannot</td></tr>
          <tr><td>phrasal verbs: find out, put off</td><td>one-word verbs: discover, postpone</td></tr>
          <tr><td>direct: Send me the file.</td><td>polite: Could you please send me the file?</td></tr>
          <tr><td>slang: gonna, kinda, yeah, cool</td><td>standard words: going to, somewhat, yes, excellent</td></tr>
          <tr><td>emoji, !!!, lol, btw</td><td>no emoji; one exclamation point at most</td></tr>
        </table>
        🇺🇸 American workplaces are often friendly and semi-formal: “Hi Jordan,” is fine in most work emails. Use “Dear…” for job applications, complaints and people you don’t know.`
      },
      {
        type: 'dialogue', title: 'Two Messages, Same News',
        lines: [
          { who: 'To a friend', text: 'Hey! Can’t make it tonight, sorry. Gonna be stuck at work. Rain check?' },
          { who: 'To a manager', text: 'Hello Ms. Carter, unfortunately I will not be able to attend this evening’s meeting. Could we reschedule for tomorrow? Thank you for understanding.' }
        ]
      },
      {
        type: 'dialogue', title: 'Fixing an Email',
        lines: [
          { who: 'Lena', text: 'What are you working on, Victor? You look stressed.' },
          { who: 'Victor', text: 'An email to a new client. Does this sound OK? “Hey, wanna meet next week?”' },
          { who: 'Lena', text: 'Hmm, that’s too informal for someone you don’t know.' },
          { who: 'Victor', text: 'Really? I write like that to my coworkers all the time.' },
          { who: 'Lena', text: 'That’s fine for coworkers. For a new client, start with “Dear Mr. Lee” or “Hello Mr. Lee.”' },
          { who: 'Victor', text: 'Got it. So instead of “wanna meet,” I should write “I would like to schedule a meeting”?' },
          { who: 'Lena', text: 'Exactly. You could also ask, “Would you be available next Tuesday?”' },
          { who: 'Victor', text: 'Much better. Should I end with “Thanks!” or “Cheers”?' },
          { who: 'Lena', text: 'Try “Thank you for your time,” and then “Best regards.”' },
          { who: 'Victor', text: 'Perfect. I’ll fix it before I hit send!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which is more formal?', options: ['I would like to request more information.', 'I wanna know more stuff.', 'Tell me more, OK?'], answer: 'I would like to request more information.' },
      { type: 'choice', q: 'Which greeting fits a job application email?', options: ['Dear Hiring Manager,', 'Hey there!', 'Yo,'], answer: 'Dear Hiring Manager,' },
      { type: 'fill', sentence: 'Formal: We ___ for the inconvenience.', options: ['apologize', 'are sorry, lol', 'feel bad'], answer: 'apologize' },
      { type: 'fill', sentence: 'Formal: The meeting has been ___ until Friday.', options: ['postponed', 'put off', 'pushed back, haha'], answer: 'postponed' },
      { type: 'match', title: 'Match informal to formal', pairs: [['get', 'receive'], ['find out', 'discover'], ['help', 'assist'], ['need', 'require']] },
      { type: 'choice', q: 'Which closing is the most formal?', options: ['Sincerely,', 'Cheers,', 'Talk soon!'], answer: 'Sincerely,' },
      { type: 'write', prompt: 'Rewrite this text message as a formal email to your manager: “Hey, I’m sick, gonna stay home today. Can u tell the team? Thx”', minWords: 30, maxWords: 100, formal: true, email: true,
        model: 'Dear Mr. Rivera,\n\nI am writing to let you know that I am sick today, so I will not be able to come to the office. Could you please inform the team? I will check my email this afternoon and return to work as soon as I feel better.\n\nThank you for your understanding.\n\nSincerely,\nAna Silva' }
    ]
  },
  {
    id: 'emails', title: 'Writing Emails That Work', icon: '📧', level: 'Advanced',
    video: null,
    intro: 'A good email has a clear subject line, a polite greeting, a purpose in the first sentence, short paragraphs and a friendly closing. Learn the American email format step by step.',
    sections: [
      {
        type: 'model', title: 'A Model Email',
        parts: [
          { label: 'Subject line', text: 'Subject: Question about my order #48213' },
          { label: 'Greeting', text: 'Hi Customer Service Team,' },
          { label: 'Purpose first', text: 'I am writing about my order #48213, which arrived yesterday.' },
          { label: 'Details', text: 'Unfortunately, the jacket I received is a size large, but I ordered a medium. I have attached a photo of the label and my receipt.' },
          { label: 'Request', text: 'Could you please send me a medium, or tell me how to return the large one? I would prefer an exchange.' },
          { label: 'Polite ending', text: 'Thank you for your help. I look forward to hearing from you.' },
          { label: 'Closing + name', text: 'Best regards,\nDaniel Kim\n(555) 214-7788' }
        ]
      },
      {
        type: 'vocab', title: 'Useful Email Phrases',
        items: [
          { word: 'I am writing to…',               pic: '✍️', sentence: 'state your purpose: “I am writing to ask about…”' },
          { word: 'I hope you are doing well.',      pic: '🙂', sentence: 'a friendly opening line (optional)' },
          { word: 'Please find attached…',           pic: '📎', sentence: 'or: “I have attached my résumé.”' },
          { word: 'Could you please…?',              pic: '🙏', sentence: 'a polite request' },
          { word: 'Just following up on…',           pic: '🔁', sentence: '🇺🇸 a polite reminder: “Just following up on my email from Monday.”' },
          { word: 'I look forward to hearing from you.', pic: '📬', sentence: 'a formal ending' },
          { word: 'Let me know if you have any questions.', pic: '❓', sentence: 'a friendly ending' },
          { word: 'Best regards, / Sincerely,',      pic: '🖊️', sentence: 'closings: “Best,” is friendly; “Sincerely,” is very formal' }
        ]
      },
      {
        type: 'tip', title: 'American Email Habits',
        html: `• Put a <b>comma</b> after the greeting and the closing: <i>Hi Maria,</i> … <i>Best regards,</i><br>
        • Use titles with last names: <b>Mr.</b>, <b>Ms.</b>, <b>Dr.</b> (with a period in American English). Use <b>Ms.</b> when you don’t know if a woman is married.<br>
        • Keep it short: 3–5 short paragraphs, one idea each, with a blank line between them.<br>
        • Dates: <b>March 5</b> or <b>3/5/2027</b> (month/day/year). Times: <b>2:30 p.m. ET</b>.<br>
        • Write the subject line last — make it specific: ✓ “Interview on Tuesday, 3/9” ✗ “Hello”.`
      },
      {
        type: 'dialogue', title: 'A Follow-Up Email',
        lines: [
          { who: 'Ivy', text: 'Did you hear back from the company after your interview?' },
          { who: 'Jonah', text: 'Not yet. It’s been a week. Should I just wait?' },
          { who: 'Ivy', text: 'No, send a short follow-up email. It shows you’re still interested.' },
          { who: 'Jonah', text: 'OK. What should the subject line say?' },
          { who: 'Ivy', text: 'Be specific. Try “Following up: Marketing Assistant interview on May 12.”' },
          { who: 'Jonah', text: 'Good. Then I’ll start with “Dear Ms. Rivera, I hope you are doing well.”' },
          { who: 'Ivy', text: 'Perfect. Then say, “Just following up on my interview last Tuesday.”' },
          { who: 'Jonah', text: 'Should I ask when they’ll decide?' },
          { who: 'Ivy', text: 'Yes, politely: “Could you please let me know about the next steps?”' },
          { who: 'Jonah', text: 'Great. I’ll end with “I look forward to hearing from you. Best regards.”' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which subject line is best?', options: ['Request: Change my appointment to Friday', 'Hi', 'URGENT!!!!'], answer: 'Request: Change my appointment to Friday' },
      { type: 'choice', q: 'Where should your purpose go?', options: ['In the first sentence or two', 'At the very end', 'In the subject line only'], answer: 'In the first sentence or two' },
      { type: 'fill', sentence: 'Please find ___ my résumé.', options: ['attached', 'attach', 'attaching'], answer: 'attached' },
      { type: 'fill', sentence: 'I look forward to ___ from you.', options: ['hearing', 'hear', 'heard'], answer: 'hearing' },
      { type: 'choice', q: 'American punctuation after a greeting:', options: ['Dear Dr. Patel,', 'Dear Dr Patel', 'Dear Dr. Patel;'], answer: 'Dear Dr. Patel,' },
      { type: 'order', words: ['I', 'am', 'writing', 'to', 'ask', 'about', 'the', 'job.'] },
      { type: 'write', prompt: 'Write an email to your child’s teacher, Ms. Brooks. Your child will miss school on Friday for a doctor’s appointment. Ask about the homework.', minWords: 50, maxWords: 140, email: true, subject: true,
        mustUse: [['Could you', 'Would you', 'Can you', 'please']],
        model: 'Subject: Emma will be absent on Friday, 4/16\n\nDear Ms. Brooks,\n\nI am writing to let you know that my daughter, Emma, will miss school this Friday because she has a doctor’s appointment in the morning.\n\nCould you please tell me what homework she will need to do? We will make sure she finishes it over the weekend.\n\nThank you for your help.\n\nBest regards,\nLaura Chen' }
    ]
  },
  {
    id: 'paragraphs-essays', title: 'Paragraphs & Essays', icon: '📝', level: 'Advanced',
    video: null,
    intro: 'In American schools and workplaces, good writing follows a clear plan: a topic sentence, supporting details and a conclusion. Learn the paragraph and the classic five-paragraph essay.',
    sections: [
      {
        type: 'model', title: 'A Model Paragraph',
        parts: [
          { label: 'Topic sentence', text: 'Public libraries are one of the most useful places in an American town.' },
          { label: 'Support 1', text: 'First, they are free, so anyone can borrow books, movies and even laptops.' },
          { label: 'Support 2', text: 'Second, many libraries offer English classes, job help and story time for kids.' },
          { label: 'Example', text: 'For example, my local library helped me write my first résumé.' },
          { label: 'Concluding sentence', text: 'For these reasons, everyone should get a library card.' }
        ]
      },
      {
        type: 'tip', title: 'The Five-Paragraph Essay',
        html: `<table class="grammar">
          <tr><th>Paragraph</th><th>What it does</th></tr>
          <tr><td>1. Introduction</td><td>a “hook” to get attention + your <b>thesis</b> (main idea) + three reasons</td></tr>
          <tr><td>2. Body 1</td><td>reason 1, with a topic sentence, details and an example</td></tr>
          <tr><td>3. Body 2</td><td>reason 2</td></tr>
          <tr><td>4. Body 3</td><td>reason 3</td></tr>
          <tr><td>5. Conclusion</td><td>restate the thesis in new words + a final thought</td></tr>
        </table>
        <b>Signal words:</b> First, … / Second, … / Another reason is… / For example, … / In conclusion, …<br>
        <b>Format:</b> leave a blank line (or indent) between paragraphs. Don’t start a new paragraph for every sentence!`
      },
      {
        type: 'vocab', title: 'Signal Words',
        items: [
          { word: 'First, / Second, / Finally,', pic: '🔢', sentence: 'put reasons in order' },
          { word: 'For example,',      pic: '💡', sentence: 'give an example' },
          { word: 'Another reason is', pic: '➕', sentence: 'add a new point' },
          { word: 'On the other hand,', pic: '⚖️', sentence: 'show the other side' },
          { word: 'In conclusion,',    pic: '🏁', sentence: 'start your final paragraph' },
          { word: 'thesis',            pic: '🎯', sentence: 'the main idea of an essay, usually at the end of the introduction' }
        ]
      },
      {
        type: 'dialogue', title: 'Planning an Essay',
        lines: [
          { who: 'Hazel', text: 'How’s your essay going? It’s due on Friday, right?' },
          { who: 'Felipe', text: 'Slowly. The topic is “Should high school start later?” I don’t know where to begin.' },
          { who: 'Hazel', text: 'Start with your thesis. What’s your main idea?' },
          { who: 'Felipe', text: 'I think school should start later, because teenagers need more sleep.' },
          { who: 'Hazel', text: 'Good. That’s one reason. Can you think of two more?' },
          { who: 'Felipe', text: 'Students would get better grades, and there would be fewer car accidents in the morning.' },
          { who: 'Hazel', text: 'Great! That’s three body paragraphs. Use one reason in each.' },
          { who: 'Felipe', text: 'And I need an example for each reason, right?' },
          { who: 'Hazel', text: 'Yes. Then finish with “In conclusion,” and restate your thesis in new words.' },
          { who: 'Felipe', text: 'That sounds much easier now. Thanks for the help!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'What is a topic sentence?', options: ['The first sentence, which gives the main idea of a paragraph', 'The longest sentence', 'A question at the end'], answer: 'The first sentence, which gives the main idea of a paragraph' },
      { type: 'choice', q: 'Where is the thesis in a five-paragraph essay?', options: ['In the introduction', 'In the second body paragraph', 'Only in the title'], answer: 'In the introduction' },
      { type: 'fill', sentence: '___, cities should build more bike lanes because they are safe, cheap and healthy.', options: ['In conclusion', 'For example', 'Second'], answer: 'In conclusion' },
      { type: 'order', words: ['For', 'example,', 'I', 'walk', 'to', 'work', 'every', 'day.'] },
      { type: 'choice', q: 'Which sentence does NOT belong in a paragraph about healthy breakfasts?', options: ['My cousin has a red car.', 'Oatmeal gives you energy.', 'Fruit is full of vitamins.'], answer: 'My cousin has a red car.' },
      { type: 'match', title: 'Match the part to its job', pairs: [['introduction', 'hook + thesis'], ['body paragraph', 'one reason + details'], ['conclusion', 'restate the main idea'], ['example', 'makes a point real']] },
      { type: 'write', prompt: 'Write one paragraph: “What is the best way to learn English?” Start with a topic sentence, give two reasons with an example, and finish with a concluding sentence.', minWords: 60, maxWords: 160, formal: true,
        mustUse: [['First', 'One reason', 'To begin'], ['For example', 'For instance'], ['In conclusion', 'For these reasons', 'In short', 'Overall']],
        model: 'In my opinion, the best way to learn English is to use it every day. First, daily practice helps you remember new words, because you see them again and again. Second, using English in real life makes you more confident. For example, I order coffee in English and watch American TV shows with subtitles. For these reasons, I believe that a little English every day is better than a long class once a week.' }
    ]
  },
  {
    id: 'stress-rhythm', title: 'Sounding American: Stress & Rhythm', icon: '🗣️', level: 'Advanced',
    video: null,
    intro: 'Clear English is not only about sounds — it’s about stress and rhythm. Learn which syllables are strong, how Americans link words, and the famous “flap T” in water and better.',
    sections: [
      {
        type: 'vocab', title: 'Word Stress (BIG = stressed)',
        items: [
          { word: 'banana',       pic: '🍌', sentence: 'ba-NA-na' },
          { word: 'photograph',   pic: '📷', sentence: 'PHO-to-graph' },
          { word: 'photographer', pic: '🧑‍🎨', sentence: 'pho-TOG-ra-pher — the stress moves!' },
          { word: 'hotel',        pic: '🏨', sentence: 'ho-TEL' },
          { word: 'record (noun)', pic: '💿', sentence: 'RE-cord: “a world record”' },
          { word: 'record (verb)', pic: '🎙️', sentence: 're-CORD: “Let’s record a song.”' },
          { word: 'Thanksgiving', pic: '🦃', sentence: 'thanks-GIV-ing' },
          { word: 'water',        pic: '💧', sentence: '🇺🇸 WAH-der: the T between vowels sounds like a quick D (flap T)' },
          { word: 'better',       pic: '👍', sentence: '🇺🇸 BED-er: “a little better” = “a liddle bedder”' }
        ]
      },
      {
        type: 'tip', title: 'Rules That Help',
        html: `<table class="grammar">
          <tr><th>Pattern</th><th>Stress</th><th>Examples</th></tr>
          <tr><td>Two-syllable nouns</td><td>usually 1st</td><td>TA-ble, PRES-ent, CON-tract</td></tr>
          <tr><td>Two-syllable verbs</td><td>usually 2nd</td><td>pre-SENT, con-TRACT, de-CIDE</td></tr>
          <tr><td>-tion, -sion, -ic</td><td>just before the ending</td><td>in-for-MA-tion, de-CI-sion, e-co-NOM-ic</td></tr>
          <tr><td>Numbers</td><td>-teen vs. -ty</td><td>thir-TEEN vs. THIR-ty</td></tr>
        </table>
        <b>Sentence rhythm:</b> stress the important words (nouns, main verbs, adjectives, negatives) and say small words quickly:<br>
        “I <b>WANT</b> to <b>GO</b> to the <b>BEACH</b> on <b>SAT</b>urday.”<br>
        🇺🇸 <b>can vs. can’t:</b> “I can SWIM” (can is weak: “k’n”) — “I CAN’T swim” (can’t is strong, with a clear vowel).`
      },
      {
        type: 'dialogue', title: 'Fifteen or Fifty?',
        lines: [
          { who: 'Nora', text: 'Hi! I’d like fifteen T-shirts for my team, please.' },
          { who: 'Hugo', text: 'Sorry, did you say fifty? Five-zero?' },
          { who: 'Nora', text: 'No, fif-TEEN — one-five. The stress is at the end.' },
          { who: 'Hugo', text: 'Got it, fifteen. Can you pick them up on Thursday?' },
          { who: 'Nora', text: 'I CAN’T come on Thursday, but I can come on Saturday.' },
          { who: 'Hugo', text: 'Saturday is better for us, too. We’re open until noon.' },
          { who: 'Nora', text: 'Great. Can I also get a water bottle with our logo?' },
          { who: 'Hugo', text: 'Sure. Just send us a photo of the logo, and we’ll print it.' },
          { who: 'Nora', text: 'Perfect. I’ll send it this afternoon. Thanks a lot!' },
          { who: 'Hugo', text: 'You’re welcome. See you on Saturday!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Where is the stress in “banana”?', options: ['ba-NA-na', 'BA-na-na', 'ba-na-NA'], answer: 'ba-NA-na' },
      { type: 'choice', q: '“Please re-CORD the meeting.” Here “record” is a…', options: ['verb', 'noun'], answer: 'verb' },
      { type: 'choice', q: 'Where is the stress in “information”?', options: ['in-for-MA-tion', 'IN-for-ma-tion', 'in-FOR-ma-tion'], answer: 'in-for-MA-tion' },
      { type: 'listen', say: 'fifteen', answer: 'fifteen', options: ['fifteen', 'fifty'] },
      { type: 'listen', say: 'forty', answer: 'forty', options: ['fourteen', 'forty'] },
      { type: 'choice', q: 'In American English, the T in “water” often sounds like…', options: ['a quick D', 'a strong T', 'nothing at all'], answer: 'a quick D' },
      { type: 'choice', q: 'Which words are stressed in “I NEED to CALL my MOM”?', options: ['need, call, mom', 'I, to, my', 'to, my'], answer: 'need, call, mom' },
      { type: 'say', word: 'I want to go to the beach on Saturday.' }
    ]
  },
  {
    id: 'idioms', title: 'American Idioms & Expressions', icon: '🗽', level: 'Advanced',
    video: null,
    intro: 'Idioms are phrases whose meaning is different from their words. Americans use them every day at work, in movies and with friends. Learn the most common ones.',
    sections: [
      {
        type: 'vocab', title: 'Everyday Idioms',
        items: [
          { word: 'a piece of cake',       pic: '🍰', sentence: 'very easy: “The test was a piece of cake.”' },
          { word: 'break the ice',         pic: '🧊', sentence: 'start a conversation with new people' },
          { word: 'hit the books',         pic: '📚', sentence: 'study hard: “I have to hit the books tonight.”' },
          { word: 'under the weather',     pic: '🤒', sentence: 'a little sick: “I’m feeling under the weather.”' },
          { word: 'call it a day',         pic: '🌆', sentence: 'stop working: “Let’s call it a day.”' },
          { word: 'on the same page',      pic: '📄', sentence: 'agree / understand the same thing' },
          { word: 'a ballpark figure',     pic: '⚾', sentence: '🇺🇸 a rough estimate (from baseball)' },
          { word: 'touch base',            pic: '🏟️', sentence: '🇺🇸 contact briefly: “Let’s touch base next week.”' },
          { word: 'cost an arm and a leg', pic: '💸', sentence: 'be very expensive' },
          { word: 'once in a blue moon',   pic: '🌕', sentence: 'very rarely' },
          { word: 'the ball is in your court', pic: '🎾', sentence: 'it’s your decision now' },
          { word: 'hang in there',         pic: '💪', sentence: 'don’t give up' }
        ]
      },
      {
        type: 'tip', title: 'Using Idioms Well',
        html: `• Idioms are mostly <b>informal</b>: great with friends and coworkers, but don’t fill a formal letter with them.<br>
        • Don’t change the words: ✓ <i>a piece of cake</i> ✗ <i>a slice of cake</i>.<br>
        • 🇺🇸 Many American idioms come from <b>sports</b>: ballpark figure, touch base, step up to the plate, a slam dunk, drop the ball (make a mistake).`
      },
      {
        type: 'dialogue', title: 'Monday at the Office',
        lines: [
          { who: 'Kim',   text: 'How was the presentation? Was it a piece of cake?' },
          { who: 'Jamal', text: 'Not really. I was under the weather, but I hung in there.' },
          { who: 'Kim',   text: 'Good for you! Did the client give you a ballpark figure?' },
          { who: 'Jamal', text: 'Yes, around fifty thousand. Now the ball is in their court.' },
          { who: 'Kim',   text: 'Great. Let’s touch base tomorrow and call it a day.' }
        ]
      },
      {
        type: 'dialogue', title: 'A Busy Week',
        lines: [
          { who: 'Iris', text: 'Hey, you look tired. Are you OK?' },
          { who: 'Nico', text: 'I’m a little under the weather, and I have to hit the books for my exam on Friday.' },
          { who: 'Iris', text: 'Hang in there! Is the class hard?' },
          { who: 'Nico', text: 'The first part was a piece of cake, but the math part is really tough.' },
          { who: 'Iris', text: 'My roommate is great at math. Do you want me to ask her to help you?' },
          { who: 'Nico', text: 'That would be amazing! But tutors cost an arm and a leg.' },
          { who: 'Iris', text: 'Don’t worry, she’ll do it for free. Just buy her a coffee.' },
          { who: 'Nico', text: 'Deal! Can you send me her number? I’ll touch base with her tonight.' },
          { who: 'Iris', text: 'Sure. Now go home and get some rest. Let’s call it a day.' },
          { who: 'Nico', text: 'Thanks, Iris. I owe you one!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: '“The quiz was a piece of cake.” The quiz was…', options: ['very easy', 'about food', 'very long'], answer: 'very easy' },
      { type: 'choice', q: '“I’m under the weather.” I feel…', options: ['a little sick', 'cold', 'happy'], answer: 'a little sick' },
      { type: 'fill', sentence: 'It’s late. Let’s call it a ___.', options: ['day', 'night', 'week'], answer: 'day' },
      { type: 'fill', sentence: 'That new phone costs an arm and a ___!', options: ['leg', 'foot', 'hand'], answer: 'leg' },
      { type: 'match', title: 'Match the idiom to its meaning', pairs: [['hit the books', 'study hard'], ['once in a blue moon', 'very rarely'], ['break the ice', 'start talking'], ['on the same page', 'agree']] },
      { type: 'choice', q: 'Which is NOT a good place for many idioms?', options: ['a formal complaint letter', 'a chat with coworkers', 'a text to a friend'], answer: 'a formal complaint letter' },
      { type: 'write', prompt: 'Write a short, friendly text or story (to a friend) using at least three idioms from this lesson.', minWords: 30, maxWords: 100, informal: true,
        mustUse: [['piece of cake', 'break the ice', 'hit the books', 'under the weather', 'call it a day', 'same page', 'ballpark', 'touch base', 'arm and a leg', 'blue moon', 'in your court', 'hang in there']], mustUseCount: 3,
        model: 'Hey Mia! I can’t go out tonight. I’m a little under the weather, and I have to hit the books for my exam. My new laptop cost an arm and a leg, so I need to pass this class! Let’s touch base on Saturday. Hang in there with your project!' }
    ]
  },

  /* ================================================================== */
  /* Stage 7: BUSINESS ENGLISH — American workplace                      */
  /* ================================================================== */
  {
    id: 'job-interviews', title: 'Job Interviews', icon: '💼', level: 'Business English',
    video: null,
    intro: 'American interviews often start with “Tell me about yourself” and ask about real examples from your past. Learn the key questions, strong answers, and how to follow up.',
    sections: [
      {
        type: 'vocab', title: 'Interview Words',
        items: [
          { word: 'résumé',          pic: '📄', sentence: '🇺🇸 a 1–2 page list of your jobs and skills (British: CV)' },
          { word: 'cover letter',    pic: '✉️', sentence: 'a short letter that says why you want the job' },
          { word: 'job opening',     pic: '🚪', sentence: 'a job that is available: “We have an opening in sales.”' },
          { word: 'apply for',       pic: '📝', sentence: 'I’m applying for the manager position.' },
          { word: 'strengths',       pic: '💪', sentence: 'the things you do well' },
          { word: 'weakness',        pic: '🧩', sentence: 'something you are working to improve' },
          { word: 'teamwork',        pic: '🤝', sentence: 'working well with other people' },
          { word: 'deadline',        pic: '⏰', sentence: 'the time when work must be finished' },
          { word: 'salary range',    pic: '💵', sentence: 'the lowest and highest pay for a job' },
          { word: 'benefits',        pic: '🏥', sentence: '🇺🇸 health insurance, paid time off (PTO), retirement plan' },
          { word: 'hire',            pic: '✅', sentence: 'give someone a job: “They hired me last week.”' },
          { word: 'follow up',       pic: '📧', sentence: 'contact someone again: “I’m following up on my interview.”' }
        ]
      },
      {
        type: 'tip', title: 'Answer with STAR',
        html: `For “Tell me about a time when…” questions, Americans expect a short story:<br>
        <b>S</b>ituation — where and when? · <b>T</b>ask — what was your job? · <b>A</b>ction — what did <u>you</u> do? · <b>R</b>esult — what happened? Use numbers!<br>
        <table class="grammar"><tr><th>Question</th><th>Strong start</th></tr>
        <tr><td>Tell me about yourself.</td><td>I’m a … with … years of experience in …</td></tr>
        <tr><td>Why do you want this job?</td><td>I’m excited about … because …</td></tr>
        <tr><td>What is your greatest strength?</td><td>I’m very … For example, …</td></tr>
        <tr><td>What is your weakness?</td><td>I used to …, so now I … (show you are improving)</td></tr>
        <tr><td>Do you have any questions for us?</td><td>Yes! What does a typical day look like?</td></tr></table>
        🇺🇸 Culture: a firm handshake (or a smile on video), eye contact, and a thank-you email within 24 hours. Don’t put your photo, age or marital status on an American résumé.`
      },
      {
        type: 'dialogue', title: 'The Interview',
        lines: [
          { who: 'Ms. Reed', text: 'Thanks for coming in. So, tell me about yourself.' },
          { who: 'Omar',     text: 'Sure. I’m a customer service specialist with five years of experience in retail and online support.' },
          { who: 'Ms. Reed', text: 'Can you tell me about a time you solved a difficult problem?' },
          { who: 'Omar',     text: 'Last year our online orders were arriving late. I created a simple tracking sheet, and complaints went down by thirty percent.' },
          { who: 'Ms. Reed', text: 'Impressive. Do you have any questions for me?' },
          { who: 'Omar',     text: 'Yes. What would success look like in the first ninety days?' }
        ]
      },
      {
        type: 'dialogue', title: 'Talking About the Offer',
        lines: [
          { who: 'Sloane', text: 'Hi Malik, this is Sloane from Brightway. Do you have a minute?' },
          { who: 'Malik', text: 'Of course! Thanks for calling. I sent you a thank-you email yesterday.' },
          { who: 'Sloane', text: 'We got it, thank you. I have good news. The team would like to hire you.' },
          { who: 'Malik', text: 'That’s wonderful! I’m really excited about this position.' },
          { who: 'Sloane', text: 'The salary range for this job is $60,000 to $65,000 a year.' },
          { who: 'Malik', text: 'That sounds good. Could you tell me a little about the benefits?' },
          { who: 'Sloane', text: 'Sure. You get health insurance, two weeks of PTO and a retirement plan.' },
          { who: 'Malik', text: 'Great. When would you like me to start?' },
          { who: 'Sloane', text: 'How about Monday, June 2? I’ll email you the offer letter today.' },
          { who: 'Malik', text: 'Perfect. Thank you so much. I’m looking forward to working with you!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'In the U.S., the document with your work history is usually called a…', options: ['résumé', 'CV', 'passport'], answer: 'résumé' },
      { type: 'choice', q: 'The “R” in STAR means…', options: ['Result', 'Reason', 'Reply'], answer: 'Result' },
      { type: 'fill', sentence: 'I’m writing to apply ___ the marketing position.', options: ['for', 'to', 'at'], answer: 'for' },
      { type: 'choice', q: '“What is your weakness?” Which answer is best?', options: ['I used to get nervous speaking in meetings, so I joined a public speaking class.', 'I don’t have any weaknesses.', 'I am always late.'], answer: 'I used to get nervous speaking in meetings, so I joined a public speaking class.' },
      { type: 'choice', q: 'When should you send a thank-you email after an interview?', options: ['within 24 hours', 'after two weeks', 'never'], answer: 'within 24 hours' },
      { type: 'match', title: 'Match the word and its meaning', pairs: [['hire', 'give someone a job'], ['deadline', 'time to finish'], ['benefits', 'insurance and PTO'], ['follow up', 'contact again']] },
      { type: 'order', title: 'Build the interview answer', words: ['I', 'have', 'five', 'years', 'of', 'experience', 'in', 'sales.'] },
      { type: 'write', prompt: 'Answer the interview question “Tell me about a time you solved a problem at work or school.” Use the STAR method (situation, task, action, result).',
        minWords: 50, maxWords: 140, mustUse: [['I', 'my']],
        model: 'Last spring, I was working at a busy coffee shop. My task was to train two new employees, but we had no training plan. I wrote a simple checklist with every step, and I practiced with each new person for an hour before their shifts. As a result, they learned the job in one week instead of three, and our manager now uses my checklist for everyone.' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'small-talk-meetings', title: 'Small Talk & Meetings', icon: '☕', level: 'Business English',
    video: null,
    intro: 'Americans start most meetings with a little small talk, then move quickly to the agenda. Learn safe small-talk topics and the phrases people use to run a meeting.',
    sections: [
      {
        type: 'vocab', title: 'Meeting Language',
        items: [
          { word: 'agenda',            pic: '📋', sentence: 'the list of topics for a meeting' },
          { word: 'Let’s get started.', pic: '▶️', sentence: 'begin the meeting' },
          { word: 'action item',       pic: '✅', sentence: 'a task someone must do after the meeting' },
          { word: 'Can I jump in?',    pic: '🙋', sentence: 'a polite way to interrupt' },
          { word: 'Let’s circle back to that.', pic: '🔁', sentence: '🇺🇸 talk about it later' },
          { word: 'to sum up',         pic: '🧾', sentence: 'to say the main points again' },
          { word: 'touch base',        pic: '📍', sentence: '🇺🇸 talk briefly: “Let’s touch base on Friday.”' },
          { word: 'follow-up email',   pic: '📧', sentence: 'an email after the meeting with the next steps' },
          { word: 'How was your weekend?', pic: '🌤️', sentence: 'safe small talk on Monday' },
          { word: 'Any plans for the holiday?', pic: '🎉', sentence: 'safe small talk before a holiday' }
        ]
      },
      {
        type: 'tip', title: 'Small Talk: Safe and Not So Safe',
        html: `<table class="grammar"><tr><th>✅ Safe topics</th><th>⚠️ Avoid at work</th></tr>
        <tr><td>the weekend, the weather, sports, food, travel, movies and shows</td><td>salary, age, religion, politics, weight, “Are you married?”</td></tr></table>
        🇺🇸 Keep answers short and positive, then ask a question back: “It was great, thanks! I went hiking. How about you?”<br>
        Running a meeting: <i>Let’s get started. → The first item on the agenda is… → Let’s move on to… → So, to sum up… → Who will take this action item?</i>`
      },
      {
        type: 'dialogue', title: 'Monday Team Meeting',
        lines: [
          { who: 'Lisa',  text: 'Morning, everyone! How was your weekend?' },
          { who: 'Dev',   text: 'Pretty good, thanks. I finally watched the game. How about you?' },
          { who: 'Lisa',  text: 'Nice and quiet. Okay, let’s get started. The first item on the agenda is the new website.' },
          { who: 'Carla', text: 'Can I jump in? The designer needs our feedback by Wednesday.' },
          { who: 'Lisa',  text: 'Good point. Dev, can you take that action item?' },
          { who: 'Dev',   text: 'Sure, I’ll send everyone a follow-up email this afternoon.' }
        ]
      },
      {
        type: 'dialogue', title: 'Coffee Before the Meeting',
        lines: [
          { who: 'Gloria', text: 'Hi Simon! Any plans for the holiday?' },
          { who: 'Simon', text: 'Yes, I’m driving to Denver to see my parents. How about you?' },
          { who: 'Gloria', text: 'Just relaxing at home. Oh, it’s ten o’clock. Let’s get started.' },
          { who: 'Simon', text: 'Sure. What’s first on the agenda?' },
          { who: 'Gloria', text: 'The holiday sales report. Can you give us a quick update?' },
          { who: 'Simon', text: 'Sales are up five percent this month, mostly online.' },
          { who: 'Gloria', text: 'Great news! Let’s circle back to the ad budget next week.' },
          { who: 'Simon', text: 'Sounds good. Who will take the action item for the report?' },
          { who: 'Gloria', text: 'I will. So, to sum up: sales are up, and I’ll send the report on Friday.' },
          { who: 'Simon', text: 'Perfect. Let’s touch base again on Monday. Have a great holiday!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which is a safe small-talk question at work?', options: ['How was your weekend?', 'How much do you make?', 'Who did you vote for?'], answer: 'How was your weekend?' },
      { type: 'choice', q: '“Let’s circle back to that” means…', options: ['let’s talk about it later', 'let’s walk in a circle', 'let’s stop the meeting'], answer: 'let’s talk about it later' },
      { type: 'fill', sentence: 'The first item on the ___ is the budget.', options: ['agenda', 'action', 'deadline'], answer: 'agenda' },
      { type: 'choice', q: 'How can you politely interrupt in a meeting?', options: ['Can I jump in?', 'Stop talking.', 'Wait! Me!'], answer: 'Can I jump in?' },
      { type: 'match', title: 'Match the phrase and when to use it', pairs: [['Let’s get started.', 'beginning'], ['Let’s move on to…', 'next topic'], ['To sum up…', 'end'], ['action item', 'task after']] },
      { type: 'order', title: 'Build the sentence', words: ['I’ll', 'send', 'a', 'follow-up', 'email', 'this', 'afternoon.'] },
      { type: 'write', prompt: 'Write a short follow-up email after a team meeting. Say thank you, list two action items (who will do what), and give the next meeting date.',
        minWords: 40, maxWords: 120, email: true, formal: false,
        mustUse: [['meeting'], ['will']],
        model: 'Hi team,\n\nThank you for a great meeting this morning. Here are our action items:\n- Dev will send the website feedback to the designer by Wednesday.\n- Carla will update the budget sheet by Friday.\n\nOur next meeting will be on Monday, May 12, at 10 a.m.\n\nThanks,\nLisa' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'work-calls', title: 'Phone & Video Calls at Work', icon: '📞', level: 'Business English',
    video: null,
    intro: 'Calls are hard because you can’t see faces (or the internet is slow!). Learn how to answer, leave a message, ask people to repeat, and handle video-call problems.',
    sections: [
      {
        type: 'vocab', title: 'Call Phrases',
        items: [
          { word: 'This is Ana from Brightline.', pic: '📞', sentence: 'say who you are (not “I am Ana”)' },
          { word: 'May I speak with…?', pic: '🗣️', sentence: 'ask for a person politely' },
          { word: 'Could you hold, please?', pic: '⏸️', sentence: 'ask the caller to wait' },
          { word: 'leave a message',   pic: '📝', sentence: 'Can I leave a message for Mr. Cho?' },
          { word: 'call back',          pic: '🔁', sentence: 'I’ll call you back in ten minutes.' },
          { word: 'You’re on mute.',    pic: '🔇', sentence: 'video call: we can’t hear you' },
          { word: 'You’re breaking up.', pic: '📶', sentence: 'the connection is bad' },
          { word: 'Can you see my screen?', pic: '🖥️', sentence: 'when you share your screen' },
          { word: 'Could you repeat that?', pic: '🔄', sentence: 'ask someone to say it again' },
          { word: 'Let me spell that.', pic: '🔤', sentence: 'O as in Oscar, M as in Mike…' }
        ]
      },
      {
        type: 'tip', title: 'Voicemail Formula',
        html: `Leave a clear voicemail in four steps:<br>
        1️⃣ <b>Who</b>: “Hi, this is Ana Silva from Brightline.”<br>
        2️⃣ <b>Why</b>: “I’m calling about the order from Tuesday.”<br>
        3️⃣ <b>What next</b>: “Could you call me back today?”<br>
        4️⃣ <b>Number — twice, slowly</b>: “My number is 555-0142. Again, 555-0142. Thanks!”<br>
        🇺🇸 Say phone numbers in groups: <b>five-five-five</b>, <b>oh-one-four-two</b>. Americans often say “oh” for 0.`
      },
      {
        type: 'dialogue', title: 'A Video Call',
        lines: [
          { who: 'Sam',  text: 'Hi, Ana! Can you hear me okay?' },
          { who: 'Ana',  text: 'Hi, Sam. Sorry, you’re breaking up a little. Could you repeat that?' },
          { who: 'Sam',  text: 'Sure. I said, can you hear me now?' },
          { who: 'Ana',  text: 'Yes, much better. I’m going to share my screen. Can you see it?' },
          { who: 'Sam',  text: 'Yes, I can see the report. Oh, wait — you’re on mute!' },
          { who: 'Ana',  text: 'Oops! Thanks. Okay, let’s look at page two.' }
        ]
      },
      {
        type: 'dialogue', title: 'Leaving a Message',
        lines: [
          { who: 'Wendy', text: 'Good morning, Northfield Supply. This is Wendy. How can I help you?' },
          { who: 'Hector', text: 'Hi, this is Hector Ruiz from Bayside Foods. May I speak with Mr. Cho, please?' },
          { who: 'Wendy', text: 'Could you hold, please? I’ll check if he’s available.' },
          { who: 'Hector', text: 'Sure, no problem.' },
          { who: 'Wendy', text: 'I’m sorry, he’s in a meeting right now. Would you like to leave a message?' },
          { who: 'Hector', text: 'Yes, please. Could you ask him to call me back this afternoon?' },
          { who: 'Wendy', text: 'Of course. Could you spell your last name for me?' },
          { who: 'Hector', text: 'Sure. It’s Ruiz: R as in Romeo, U as in Uniform, I as in India, Z as in Zebra.' },
          { who: 'Wendy', text: 'Thank you. And what’s the best number to reach you?' },
          { who: 'Hector', text: 'It’s 555-0187. Again, that’s 555-0187. Thanks so much!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'How do you say who you are on the phone?', options: ['This is Ana.', 'I am Ana speaking you.', 'Here Ana.'], answer: 'This is Ana.' },
      { type: 'choice', q: 'On a video call, nobody can hear you. Someone says…', options: ['You’re on mute.', 'You’re on hold.', 'You’re breaking.'], answer: 'You’re on mute.' },
      { type: 'fill', sentence: 'Could you ___ that, please? I didn’t catch it.', options: ['repeat', 'return', 'remind'], answer: 'repeat' },
      { type: 'choice', q: 'What should a voicemail end with?', options: ['your phone number, said twice', 'a joke', 'nothing'], answer: 'your phone number, said twice' },
      { type: 'listen', say: 'You’re breaking up.', answer: 'You’re breaking up.', options: ['You’re breaking up.', 'You’re on mute.', 'Could you hold?'] },
      { type: 'match', title: 'Match the phrase and its meaning', pairs: [['Could you hold?', 'please wait'], ['call back', 'call again later'], ['breaking up', 'bad connection'], ['May I speak with…?', 'ask for someone']] },
      { type: 'order', title: 'Build the sentence', words: ['I’ll', 'call', 'you', 'back', 'in', 'ten', 'minutes.'] },
      { type: 'write', prompt: 'Write the voicemail you would leave for a client named Mr. Cho. Use the four steps: who you are, why you are calling, what you want, and your number (twice).',
        minWords: 30, maxWords: 90, mustUse: [['this is'], ['call me back', 'call back', 'call you back', 'reach me']],
        model: 'Hi, Mr. Cho. This is Ana Silva from Brightline. I’m calling about the delivery for your Tuesday order. Could you call me back today or tomorrow morning? My number is 555-0142. Again, that’s 555-0142. Thank you, and have a great day!' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'presentations', title: 'Giving a Presentation', icon: '📊', level: 'Business English',
    video: null,
    intro: 'A good American presentation is clear and friendly: tell them what you will say, say it, then tell them what you said. Learn the signpost phrases that guide your audience.',
    sections: [
      {
        type: 'vocab', title: 'Signpost Phrases',
        items: [
          { word: 'Today I’m going to talk about…', pic: '🎤', sentence: 'start: say your topic' },
          { word: 'I’ve divided my talk into three parts.', pic: '🗂️', sentence: 'give the plan' },
          { word: 'First,… Next,… Finally,…', pic: '1️⃣', sentence: 'move through your points' },
          { word: 'Let’s move on to…', pic: '➡️', sentence: 'change to a new point' },
          { word: 'As you can see on this slide,…', pic: '🖼️', sentence: 'point to a slide' },
          { word: 'The chart shows a sharp increase.', pic: '📈', sentence: 'describe a chart going up' },
          { word: 'Sales dropped slightly.', pic: '📉', sentence: 'describe a chart going down' },
          { word: 'In conclusion,…', pic: '🏁', sentence: 'start your ending' },
          { word: 'Are there any questions?', pic: '❓', sentence: 'invite questions' },
          { word: 'That’s a great question.', pic: '👍', sentence: 'a friendly way to answer' }
        ]
      },
      {
        type: 'tip', title: 'Describing Numbers and Charts',
        html: `<table class="grammar"><tr><th>Up 📈</th><th>Down 📉</th><th>No change ➡️</th></tr>
        <tr><td>increase, rise, go up, grow</td><td>decrease, fall, drop, go down</td><td>stay the same, level off</td></tr></table>
        Add how much: <b>slightly</b> (a little) · <b>steadily</b> · <b>sharply</b> / <b>dramatically</b> (a lot).<br>
        Example: “Sales <b>rose sharply</b> in March, then <b>leveled off</b>.”<br>
        🇺🇸 Say big numbers the American way: 1,500 = “fifteen hundred” or “one thousand five hundred”; $2.5M = “two and a half million dollars”; 30% = “thirty percent”.<br>
        Don’t know an answer? “That’s a great question. Let me check and get back to you.”`
      },
      {
        type: 'dialogue', title: 'Quarterly Update',
        lines: [
          { who: 'Priya', text: 'Good morning! Today I’m going to talk about our sales this quarter.' },
          { who: 'Priya', text: 'As you can see on this slide, sales rose sharply in March, by about fifteen percent.' },
          { who: 'Priya', text: 'Let’s move on to costs. Costs stayed the same, so our profit grew.' },
          { who: 'Priya', text: 'In conclusion, it was a strong quarter. Are there any questions?' },
          { who: 'Mark',  text: 'Yes. Why did sales go up in March?' },
          { who: 'Priya', text: 'That’s a great question. Mostly because of our spring promotion.' }
        ]
      },
      {
        type: 'dialogue', title: 'Practicing the Talk',
        lines: [
          { who: 'Fiona', text: 'Hi Colin! Are you ready for your presentation tomorrow?' },
          { who: 'Colin', text: 'Almost. Can I practice the opening with you?' },
          { who: 'Fiona', text: 'Sure. Go ahead, I’m listening.' },
          { who: 'Colin', text: 'Good morning, everyone. Today I’m going to talk about our new app. I’ve divided my talk into three parts.' },
          { who: 'Fiona', text: 'Great start! Clear and friendly. What’s on your first slide?' },
          { who: 'Colin', text: 'A chart. It shows that downloads rose steadily from January to June.' },
          { who: 'Fiona', text: 'Nice. And what happened after June?' },
          { who: 'Colin', text: 'Downloads leveled off in July, then dropped slightly in August.' },
          { who: 'Fiona', text: 'Good. Don’t forget to say “In conclusion” at the end and ask for questions.' },
          { who: 'Colin', text: 'Thanks, Fiona! If I don’t know an answer, I’ll say, “Let me check and get back to you.”' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which phrase starts a presentation?', options: ['Today I’m going to talk about…', 'In conclusion,…', 'Are there any questions?'], answer: 'Today I’m going to talk about…' },
      { type: 'choice', q: '“Sales rose sharply” means sales…', options: ['went up a lot', 'went down a little', 'stayed the same'], answer: 'went up a lot' },
      { type: 'fill', sentence: 'Costs ___ slightly in April, from $10,000 to $9,800.', options: ['dropped', 'rose', 'grew'], answer: 'dropped' },
      { type: 'choice', q: 'You don’t know the answer to a question. Say…', options: ['Let me check and get back to you.', 'That’s a stupid question.', 'I don’t care.'], answer: 'Let me check and get back to you.' },
      { type: 'match', title: 'Match the word and the direction', pairs: [['increase', 'up'], ['decrease', 'down'], ['level off', 'no change'], ['sharply', 'a lot']] },
      { type: 'order', title: 'Build the sentence', words: ['Let’s', 'move', 'on', 'to', 'the', 'next', 'slide.'] },
      { type: 'write', prompt: 'Write the opening and the ending of a short presentation about a topic you know (your job, your city, a hobby). Use at least three signpost phrases.',
        minWords: 40, maxWords: 130,
        mustUse: [['today I’m going to', 'today i am going to', 'first', 'next', 'finally', 'move on', 'in conclusion', 'any questions']], mustUseCount: 3,
        model: 'Good afternoon, everyone. Today I’m going to talk about my city, San Antonio. I’ve divided my talk into three parts: the history, the food, and things to do. First, let’s look at the history of the Alamo. … In conclusion, San Antonio is a friendly city with great food and a lot of history. Thank you for listening. Are there any questions?' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'polite-negotiating', title: 'Polite Requests, Disagreeing & Negotiating', icon: '🤝', level: 'Business English',
    video: null,
    intro: 'Americans are often direct, but at work they soften requests and disagreements. Learn softeners, polite “no”, and phrases for reaching a deal.',
    sections: [
      {
        type: 'vocab', title: 'Softeners and Deal Phrases',
        items: [
          { word: 'Would you mind…?',  pic: '🙏', sentence: 'Would you mind sending me the file? (+ -ing)' },
          { word: 'I was wondering if…', pic: '🤔', sentence: 'I was wondering if we could move the meeting.' },
          { word: 'I see your point, but…', pic: '⚖️', sentence: 'agree a little, then disagree' },
          { word: 'I’m not sure I agree.', pic: '🤨', sentence: 'a soft way to disagree' },
          { word: 'That might be difficult.', pic: '🧱', sentence: 'a polite “no”' },
          { word: 'What if we…?',      pic: '💡', sentence: 'suggest a solution' },
          { word: 'compromise',        pic: '🤝', sentence: 'each side gives a little' },
          { word: 'meet halfway',      pic: '↔️', sentence: 'agree on the middle: “Let’s meet halfway at $45.”' },
          { word: 'a win-win',         pic: '🏆', sentence: 'good for both sides' },
          { word: 'It’s a deal.',      pic: '✍️', sentence: 'we agree' }
        ]
      },
      {
        type: 'tip', title: 'Make It Softer',
        html: `<table class="grammar"><tr><th>Too direct 😬</th><th>Polite ✅</th></tr>
        <tr><td>Send me the report.</td><td>Could you send me the report? / Would you mind sending me the report?</td></tr>
        <tr><td>You’re wrong.</td><td>I see your point, but I’m not sure that will work.</td></tr>
        <tr><td>No.</td><td>That might be difficult. What if we…?</td></tr>
        <tr><td>I want a lower price.</td><td>I was wondering if there’s any flexibility on the price.</td></tr></table>
        <b>Would you mind</b> + <b>-ing</b>: Would you mind <b>waiting</b>? → “No, not at all” means <b>yes, I’ll do it</b>! 🇺🇸`
      },
      {
        type: 'dialogue', title: 'Talking About Price',
        lines: [
          { who: 'Buyer',  text: 'We like your product, but I was wondering if there’s any flexibility on the price.' },
          { who: 'Seller', text: 'I see your point. Our price is fifty dollars per unit.' },
          { who: 'Buyer',  text: 'That might be difficult for our budget. What if we order five hundred units?' },
          { who: 'Seller', text: 'For five hundred, we could meet halfway at forty-five dollars.' },
          { who: 'Buyer',  text: 'That sounds like a win-win. Would you mind putting that in writing?' },
          { who: 'Seller', text: 'Not at all. It’s a deal!' }
        ]
      },
      {
        type: 'dialogue', title: 'Moving a Deadline',
        lines: [
          { who: 'Helena', text: 'Hi Wade, I was wondering if you could finish the design by Friday.' },
          { who: 'Wade', text: 'I see your point, but that might be difficult. I have two other projects this week.' },
          { who: 'Helena', text: 'I understand. Would you mind sending me the first part on Friday, then?' },
          { who: 'Wade', text: 'Not at all. What if I send the rest next Wednesday?' },
          { who: 'Helena', text: 'Hmm, I’m not sure the client will agree to Wednesday. Could we meet halfway, on Monday?' },
          { who: 'Wade', text: 'Monday works if someone can help me with the pictures.' },
          { who: 'Helena', text: 'Good idea. I’ll ask the team to help you.' },
          { who: 'Wade', text: 'Great. Then you get it sooner, and I don’t have to work all weekend.' },
          { who: 'Helena', text: 'That’s a win-win. So, the first part on Friday and the rest on Monday?' },
          { who: 'Wade', text: 'Yes. It’s a deal!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', q: 'Which request is the most polite?', options: ['Would you mind sending me the file?', 'Send me the file.', 'Give file now.'], answer: 'Would you mind sending me the file?' },
      { type: 'fill', sentence: 'Would you mind ___ the door?', options: ['closing', 'to close', 'close'], answer: 'closing' },
      { type: 'choice', q: '“Would you mind helping me?” — “Not at all.” This means…', options: ['Yes, I’ll help.', 'No, I won’t help.', 'I don’t understand.'], answer: 'Yes, I’ll help.' },
      { type: 'choice', q: 'Choose the softest way to disagree.', options: ['I see your point, but I’m not sure that will work.', 'That’s wrong.', 'No way.'], answer: 'I see your point, but I’m not sure that will work.' },
      { type: 'match', title: 'Match the phrase and its meaning', pairs: [['meet halfway', 'agree on the middle'], ['a win-win', 'good for both'], ['It’s a deal.', 'we agree'], ['That might be difficult.', 'a polite no']] },
      { type: 'order', title: 'Build the polite request', words: ['I', 'was', 'wondering', 'if', 'we', 'could', 'meet', 'tomorrow.'] },
      { type: 'write', prompt: 'Your manager asks you to work this Saturday, but you can’t. Write a polite message: say no softly, give a reason, and suggest another solution.',
        minWords: 35, maxWords: 110,
        mustUse: [['could', 'would', 'what if', 'i was wondering', 'might']], formal: true,
        model: 'Hi Karen,\n\nThank you for thinking of me for Saturday. Unfortunately, that might be difficult, because I have a family event that day. What if I stay two hours later on Thursday and Friday instead? I could also finish the report from home on Sunday evening if that would help.\n\nBest regards,\nOmar' }
    ]
  }
];
