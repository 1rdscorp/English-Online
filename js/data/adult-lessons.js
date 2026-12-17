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
  }
];
