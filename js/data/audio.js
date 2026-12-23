/*
 * English Online — recorded audio clips.
 *
 * When EO.speech.say() is asked to speak one of these phrases, it plays the
 * recorded mp3 instead of the browser's speech voice. Any phrase that is not
 * listed here still uses the browser voice, so clips can be added lesson by lesson.
 *
 * To add a clip: put the mp3 in audio/<audience>/<lesson-id>/, add a line below
 * with the phrase exactly as the lesson shows it, and add the file to sw.js FILES.
 * Matching ignores case, punctuation, curly/straight quotes and emoji, and a
 * blank "___" in a sentence matches the word "blank".
 */
window.EO = window.EO || {};

(function () {
  const clips = {};
  /* Kids-only versions of phrases that an adult lesson also records ("cookie", "banana"…):
     on kids pages (#/kids/…) these win, everywhere else the shared clip plays. */
  const kidsClips = {};
  function add(folder, list, opts) {
    const into = opts && opts.kids ? kidsClips : clips;
    list.forEach(([text, file]) => { into[EO.audioKey(text)] = folder + file + '.mp3'; });
  }
  const onKidsPage = () => typeof location !== 'undefined' && /^#\/kids(\/|$)/.test(location.hash || '');

  /** Normalize a phrase to its lookup key: lowercase words only. */
  EO.audioKey = function (text) {
    return String(text || '')
      .replace(/_+/g, ' blank ')
      .replace(/[’‘'`]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  };

  /** Path of the recorded clip for a phrase, or null. */
  EO.audioClip = function (text) {
    const key = EO.audioKey(text);
    return (onKidsPage() && kidsClips[key]) || clips[key] || null;
  };

  /* Adults · Greetings & Introductions — ElevenLabs voices (American English):
     Emily's dialogue lines (*-emily) are "Bella"; everything else is "Roger". */
  add('audio/adults/introductions/', [
    // key phrases
    ['Hi, how are you?', 'hi-how-are-you'],
    ['How’s it going?', 'hows-it-going'],
    ['What’s up?', 'whats-up'],
    ['Nice to meet you.', 'nice-to-meet-you'],
    ['What do you do?', 'what-do-you-do'],
    ['Where are you from?', 'where-are-you-from'],
    ['Have a good one!', 'have-a-good-one'],
    ['Take care!', 'take-care'],
    // dialogue "At a Party"
    ['Hi! I don’t think we’ve met. I’m Emily.', 'dialogue-1-emily'],
    ['Hi, Emily. I’m Carlos. Nice to meet you.', 'dialogue-2'],
    ['Nice to meet you, too. So, where are you from?', 'dialogue-3-emily'],
    ['I’m from Colombia, but I live in Denver now.', 'dialogue-4'],
    ['Oh, cool! What do you do?', 'dialogue-5-emily'],
    ['I’m a software engineer. How about you?', 'dialogue-6'],
    ['I’m a teacher. I teach third grade.', 'dialogue-7-emily'],
    // practice questions
    ['Someone says “How’s it going?” The best answer is…', 'q-best-answer'],
    ['“What do you do?” asks about your…', 'q-what-do-you-do'],
    ['Nice to meet you, ___.', 'q-nice-to-meet-you-blank'],
    ['Complete the goodbye: “Have a good ___!”', 'q-have-a-good-blank'],
  ]);

  /* Adults · What’s Your Name? (my, your, whose) — ElevenLabs voices (American English):
     Mia's dialogue lines (*-mia) are "Bella"; everything else (Ben, David, cards, questions) is "Roger". */
  add('audio/adults/my-your-whose/', [
    // Look and Listen
    ['What’s your name?', 'whats-your-name'],
    ['This is my car.', 'this-is-my-car'],
    ['Is this your phone?', 'is-this-your-phone'],
    ['That’s his wallet.', 'thats-his-wallet'],
    ['This is her laptop.', 'this-is-her-laptop'],
    ['This is our house.', 'this-is-our-house'],
    ['That’s their dog.', 'thats-their-dog'],
    ['Whose keys are these?', 'whose-keys-are-these'],
    // dialogue "Lost and Found"
    ['Excuse me. Is this your wallet?', 'dialogue-1-mia'],
    ['No, it isn’t. My wallet is brown.', 'dialogue-2'],
    ['Whose wallet is it, then?', 'dialogue-3-mia'],
    ['I don’t know. Maybe it’s David’s.', 'dialogue-4'],
    ['David! Is this your wallet?', 'dialogue-5-mia'],
    ['Yes, it is! Thank you so much!', 'dialogue-6'],
    // practice questions
    ['She is my sister. ___ name is Anne.', 'q-her-blank'],
    ['Tom and Lisa live here. This is ___ house.', 'q-their-blank'],
    ['___ book is this? — It’s Tom’s.', 'q-whose-blank'],
    ['Choose the correct sentence.', 'q-choose'],
    ['Short form: “My name is Sam.” → “My ___ Sam.”', 'q-short-form'],
    ['Is this your camera?', 'is-this-your-camera'], // word-order answer
  ]);

  /* Adults · Numbers, Time & Dates — ElevenLabs voice "Roger" (Anna in the dialogue: "Bella"). Digits in the questions are
     recorded as words ("zero three, slash, zero five…") so the clip doesn't give the answer away. */
  add('audio/adults/time-dates/', [
    // Telling Time
    ['It’s seven o’clock.', 'seven-oclock'],
    ['It’s seven-thirty.', 'seven-thirty'],
    ['It’s a quarter after eight.', 'quarter-after-eight'],
    ['It’s a quarter to nine.', 'quarter-to-nine'],
    ['It’s noon.', 'noon'],
    ['It’s midnight.', 'midnight'],
    // practice questions
    ['In the U.S., 03/05/2026 means…', 'q-date-means'],
    ['8:15 is…', 'q-eight-fifteen'],
    ['2:00 in the afternoon is…', 'q-two-afternoon'],
    ['My birthday is ___ June 10th.', 'q-birthday-blank'],
    ['The class starts ___ 9 a.m.', 'q-class-blank'],
    ['Write the ordinal number for 3 (as a word).', 'q-ordinal-three'],
    // Making Plans (Anna: Bella, Tom: Roger). Tom's “It’s a quarter to nine.” reuses the card clip above.
    ['Hi, Tom! What time is it?', 'dialogue-1-anna'],
    ['Great, I’m early. My class starts at 9:30.', 'dialogue-3-anna'],
    ['Hey, when is your birthday?', 'dialogue-4'],
    ['It’s on June 10th. When is yours?', 'dialogue-5-anna'],
    ['It’s in October — October 3rd.', 'dialogue-6'],
    ['Are you free on Saturday? I’m having a barbecue at noon.', 'dialogue-7-anna'],
    ['This Saturday, May 16th?', 'dialogue-8'],
    ['Yes! It’s from noon to 4 p.m.', 'dialogue-9-anna'],
    ['Sounds great. See you on Saturday!', 'dialogue-10'],
  ]);

  /* Adults · The Verb "To Be" — ElevenLabs voice "Roger" (Ms. Lee in the dialogue: "Bella"). */
  add('audio/adults/to-be/', [
    // Example Sentences
    ['I’m a student.', 'im-a-student'],
    ['She’s a doctor.', 'shes-a-doctor'],
    ['They’re from Texas.', 'theyre-from-texas'],
    ['It’s cold today.', 'its-cold-today'],
    ['I’m not tired.', 'im-not-tired'],
    ['Are you ready?', 'are-you-ready'],
    // practice questions
    ['She ___ a nurse.', 'q-she-blank'],
    ['We ___ from Florida.', 'q-we-blank'],
    ['I ___ not hungry.', 'q-i-blank'],
    ['“Are you busy?” — Choose the correct short answer.', 'q-are-you-busy'],
    ['Is he your brother?', 'is-he-your-brother'], // word-order answer
    ['Write the contraction of “they are”.', 'q-contraction-they-are'],
    // dialogue "First Day of Class": Ms. Lee's lines (*-sarah) are "Bella", Jake's are "Roger"
    ['Hi! Are you a new student?', 'dialogue-1-sarah'],
    ['Yes, I am. I’m Jake. I’m from Ohio.', 'dialogue-2'],
    ['Nice to meet you, Jake. Is this your first class?', 'dialogue-3-sarah'],
    ['No, it isn’t. It’s my second class today. Are you a student, too?', 'dialogue-4'],
    ['No, I’m not. I’m the teacher! I’m Ms. Lee.', 'dialogue-5-sarah'],
    ['Oh, sorry, Ms. Lee! Where is our classroom?', 'dialogue-6'],
    ['It’s room 12. The other students are there now.', 'dialogue-7-sarah'],
    ['Great. I’m ready!', 'dialogue-8'],
  ]);

  /* Adults · Money & Shopping — ElevenLabs voice "Roger" (Lisa in the dialogue: "Bella"). */
  add('audio/adults/shopping/', [
    // U.S. Money
    ['a penny', 'a-penny'],
    ['a nickel', 'a-nickel'],
    ['a dime', 'a-dime'],
    ['a quarter', 'a-quarter'],
    ['a dollar bill', 'a-dollar-bill'],
    ['$4.99', 'four-ninety-nine'],
    // In the Store
    ['How much is this?', 'how-much-is-this'],
    ['Do you have this in a medium?', 'in-a-medium'],
    ['Can I try this on?', 'can-i-try-this-on'],
    ['It’s on sale.', 'its-on-sale'],
    ['Cash or card?', 'cash-or-card'],
    ['Can I get a receipt?', 'can-i-get-a-receipt'],
    // practice questions (the matching game reads 1¢ as "1 cent")
    ['A quarter is worth…', 'q-quarter-worth'],
    ['Which coin is 10 cents?', 'q-which-coin-10'],
    ['Can I ___ this on?', 'q-try-blank'],
    ['How much is this jacket?', 'how-much-is-this-jacket'],
    ['1 cent', '1-cent'],
    ['5 cents', '5-cents'],
    ['10 cents', '10-cents'],
    ['25 cents', '25-cents'],
    // dialogue "At the Store": Lisa's lines (*-lisa) are "Bella", Mike's are "Roger"
    ['Hi there! Can I help you?', 'dialogue-1-lisa'],
    ['Yes, please. How much is this jacket?', 'dialogue-2'],
    ['It’s $40. But it’s on sale today, so it’s only $30.', 'dialogue-3-lisa'],
    ['Great! Do you have it in a medium?', 'dialogue-4'],
    ['Yes, we do. Here you go. The fitting room is over there.', 'dialogue-5-lisa'],
    ['Thanks! It fits. I’ll take it.', 'dialogue-6'],
    ['OK. With tax, that’s $32.40. Cash or card?', 'dialogue-7-lisa'],
    ['Card, please. Can I get a receipt?', 'dialogue-8'],
    ['Sure. Here’s your receipt. Have a nice day!', 'dialogue-9-lisa'],
    ['Thanks, you too!', 'dialogue-10'],
  ]);

  /* Adults · Invitations — ElevenLabs voice "Roger" (Lauren and Jessica in the dialogues: "Bella"). */
  add('audio/adults/invitations/', [
    // Inviting / Saying Yes and No
    ['Would you like to come to dinner?', 'would-you-like-dinner'],
    ['Do you want to grab coffee?', 'grab-coffee'],
    ['Are you free on Saturday?', 'are-you-free-saturday'],
    ['Let’s go to the movies!', 'lets-go-movies'],
    ['How about Friday night?', 'how-about-friday'],
    ['That’d be great!', 'thatd-be-great'],
    ['I’d love to!', 'id-love-to'],
    ['Sounds good!', 'sounds-good'],
    ['Sorry, I can’t. I have plans.', 'sorry-i-cant'],
    ['Maybe another time?', 'maybe-another-time'],
    ['Can I take a rain check?', 'rain-check'],
    // practice questions
    ['Would you like ___ to the party?', 'q-would-you-like-blank'],
    ['Let’s ___ a movie tonight!', 'q-lets-blank-movie'],
    ['Which is the most polite way to say no?', 'q-most-polite-no'],
    ['“Can I take a rain check?” means…', 'q-rain-check-means'],
    ['Short form: “That would be great!” → “___ be great!”', 'q-short-form'],
    // Weekend Plans (Lauren: Bella, Omar: Roger)
    ['Hey, are you free on Saturday?', 'plans-1-lauren'],
    ['I think so. Why?', 'plans-2'],
    ['We’re having a barbecue. Would you like to come?', 'plans-3-lauren'],
    ['I’d love to! Should I bring anything?', 'plans-4'],
    ['Maybe some drinks? It starts at 4.', 'plans-5-lauren'],
    ['Sounds good. See you then!', 'plans-6'],
    // Maybe Another Time (Jessica: Bella, Ryan: Roger)
    ['Hi, Ryan! Do you want to grab coffee after work?', 'rain-1-jessica'],
    ['Sorry, I can’t today. I have a doctor’s appointment.', 'rain-2'],
    ['Oh, no problem. How about tomorrow?', 'rain-3-jessica'],
    ['Tomorrow is busy too. Can I take a rain check?', 'rain-4'],
    ['Sure! Are you free on Friday?', 'rain-5-jessica'],
    ['Yes, I am. Friday sounds great.', 'rain-6'],
    ['Let’s meet at the coffee shop at 5:30.', 'rain-7-jessica'],
    ['Perfect! See you on Friday. Thanks for asking!', 'rain-8'],
  ]);

  /* Adults · Food & Offers — ElevenLabs voice "Roger" (the host and Emma in the dialogues: "Bella"). */
  add('audio/adults/food-offers/', [
    // At the Grocery Store
    ['a dozen eggs', 'a-dozen-eggs'],
    ['a gallon of milk', 'a-gallon-of-milk'],
    ['a loaf of bread', 'a-loaf-of-bread'],
    ['a pound of cheese', 'a-pound-of-cheese'],
    ['a bunch of bananas', 'a-bunch-of-bananas'],
    ['a bottle of water', 'a-bottle-of-water'],
    ['a can of soup', 'a-can-of-soup'],
    ['a bag of chips', 'a-bag-of-chips'],
    // practice questions
    ['How ___ eggs do we need?', 'q-how-blank-eggs'],
    ['How ___ milk is in the fridge?', 'q-how-blank-milk'],
    ['Is there ___ bread?', 'q-is-there-blank-bread'],
    ['Would you like ___ coffee?', 'q-would-you-like-blank-coffee'],
    ['A dozen eggs is…', 'q-dozen-eggs-is'],
    ['Which noun is uncountable?', 'q-which-uncountable'],
    // Visiting a Friend (Host: Bella, Guest: Roger)
    ['Come on in! Would you like something to drink?', 'visit-1-host'],
    ['Yes, please. Do you have any iced tea?', 'visit-2'],
    ['Sure. Would you like some cookies, too?', 'visit-3-host'],
    ['No, thanks. I’m fine. Just the tea, please.', 'visit-4'],
    ['How much sugar do you want?', 'visit-5-host'],
    ['No sugar, thanks.', 'visit-6'],
    // Making a Grocery List (Emma: Bella, Daniel: Roger)
    ['We need to go grocery shopping. Is there any milk?', 'list-1-emma'],
    ['No, there isn’t any milk. Let’s get a gallon.', 'list-2'],
    ['OK. How many eggs do we have?', 'list-3-emma'],
    ['Just two. We need a dozen.', 'list-4'],
    ['Are there any bananas?', 'list-5-emma'],
    ['Yes, there are some bananas. But there isn’t any bread.', 'list-6'],
    ['Let’s get a loaf of bread, too. How much money do we have?', 'list-7-emma'],
    ['About $40. That’s enough!', 'list-8'],
  ]);

  /* Adults · Jobs & Work — ElevenLabs voice "Roger" (Priya and Ms. Carter in the dialogues: "Bella").
     The word-order answer “What do you do?” already plays Roger's clip from Greetings. */
  add('audio/adults/jobs/', [
    // Jobs
    ['a nurse', 'a-nurse'],
    ['a teacher', 'a-teacher'],
    ['a cashier', 'a-cashier'],
    ['a server', 'a-server'],
    ['a cook', 'a-cook'],
    ['a mechanic', 'a-mechanic'],
    ['an engineer', 'an-engineer'],
    ['an accountant', 'an-accountant'],
    ['a police officer', 'a-police-officer'],
    ['a firefighter', 'a-firefighter'],
    ['a mail carrier', 'a-mail-carrier'],
    ['a software developer', 'a-software-developer'],
    // practice questions, and the places in the matching game
    ['She’s ___ engineer.', 'q-shes-blank-engineer'],
    ['I work ___ a hospital.', 'q-work-blank-hospital'],
    ['Who fixes cars?', 'q-who-fixes-cars'],
    ['The American, gender-neutral word for “postman” is…', 'q-postman'],
    ['school', 'school'],
    ['hospital', 'hospital'],
    ['restaurant', 'restaurant'],
    ['store', 'store'],
    // Small Talk (Nick: Roger, Priya: Bella)
    ['So, what do you do?', 'talk-1'],
    ['I’m a nurse. I work at Mercy Hospital.', 'talk-2-priya'],
    ['Wow, that’s a hard job. Do you like it?', 'talk-3'],
    ['I love it, but the hours are long. What about you?', 'talk-4-priya'],
    ['I work in sales for a tech company.', 'talk-5'],
    // A Job Interview (Ms. Carter: Bella, Kevin: Roger)
    ['Good morning! Please have a seat.', 'interview-1-carter'],
    ['Thank you. Nice to meet you.', 'interview-2'],
    ['So, tell me about yourself. What do you do now?', 'interview-3-carter'],
    ['I’m a cook. I work at a small restaurant downtown.', 'interview-4'],
    ['Why do you want to work for our company?', 'interview-5-carter'],
    ['I want to learn new things, and I love working with people.', 'interview-6'],
    ['Great. Can you work on weekends?', 'interview-7-carter'],
    ['Yes, I can. I’m free on Saturdays and Sundays.', 'interview-8'],
    ['Perfect. We’ll call you next week.', 'interview-9-carter'],
    ['Thank you for your time!', 'interview-10'],
  ]);

  /* Adults · Comparing Things — ElevenLabs voice "Roger" (Rachel in the dialogue: "Bella").
     “Choose the correct sentence.” already plays Roger's clip from What's Your Name?. */
  add('audio/adults/comparing/', [
    // Examples
    ['Texas is bigger than California.', 'texas-bigger'],
    ['Alaska is the biggest state.', 'alaska-biggest'],
    ['The train is cheaper than a plane.', 'train-cheaper'],
    ['This phone is more expensive.', 'phone-more-expensive'],
    ['It’s the most beautiful park.', 'most-beautiful-park'],
    ['This pizza is better.', 'pizza-better'],
    ['The traffic is worse today.', 'traffic-worse'],
    ['My car is as fast as yours.', 'as-fast-as'],
    // practice questions
    ['New York is ___ than Boston.', 'q-new-york-blank'],
    ['This is ___ restaurant in town.', 'q-blank-restaurant'],
    ['Flying is ___ than driving.', 'q-flying-blank'],
    ['My test was easy, but your test was ___.', 'q-test-easy-blank'],
    ['Write the comparative of “bad”.', 'q-comparative-bad'],
    // Which Apartment? (Rachel: Bella, Mike: Roger)
    ['So, which apartment do you like better?', 'apartment-1-rachel'],
    ['I like the one on Oak Street. It’s bigger than the other one.', 'apartment-2'],
    ['Yes, but it’s more expensive. The Pine Street apartment is cheaper.', 'apartment-3-rachel'],
    ['That’s true. But the Oak Street kitchen is the nicest kitchen we saw.', 'apartment-4'],
    ['I agree. The kitchen is great. But Pine Street is closer to my office.', 'apartment-5-rachel'],
    ['How far is it?', 'apartment-6'],
    ['It’s only ten minutes. Oak Street is twenty-five minutes away.', 'apartment-7-rachel'],
    ['Hmm. The traffic is worse in the morning, too.', 'apartment-8'],
    ['So, I think Pine Street is the best choice for us.', 'apartment-9-rachel'],
    ['OK, you’re right. Cheaper and closer is better!', 'apartment-10'],
  ]);

  /* Adults · At a Restaurant & Coffee Shop — ElevenLabs voice "Roger" (the barista and the server: "Bella").
     The word-order answer “Can I get a refill?” plays the phrase card's clip. */
  add('audio/adults/restaurant/', [
    // Useful Phrases
    ['Table for two, please.', 'table-for-two'],
    ['Can I get a coffee?', 'can-i-get-a-coffee'],
    ['I’ll have the burger.', 'ill-have-the-burger'],
    ['For here or to go?', 'for-here-or-to-go'],
    ['Could we get the check, please?', 'get-the-check'],
    ['Can I get a refill?', 'can-i-get-a-refill'],
    // practice questions
    ['At the end of the meal in the U.S., you ask for the…', 'q-ask-for-the'],
    ['“For here or to go?” — You want to take it home. You say…', 'q-take-it-home'],
    ['A usual tip at an American restaurant is…', 'q-usual-tip'],
    ['I’ll ___ the chicken salad, please.', 'q-blank-chicken-salad'],
    // Ordering Coffee (Barista: Bella, Customer: Roger)
    ['Hi there! What can I get for you?', 'coffee-1-barista'],
    ['Hi! Can I get a large iced latte, please?', 'coffee-2'],
    ['Sure. What kind of milk?', 'coffee-3-barista'],
    ['Oat milk, please.', 'coffee-4'],
    ['Is that for here or to go?', 'coffee-5-barista'],
    ['To go, please.', 'coffee-6'],
    ['That’ll be $5.75. Can I get a name for the order?', 'coffee-7-barista'],
    // At Dinner (Server: Bella, Mark: Roger)
    ['Hi, welcome in! Are you ready to order?', 'dinner-1-server'],
    ['Yes. I’ll have the chicken sandwich, please.', 'dinner-2'],
    ['Sure. Would you like fries or a salad with that?', 'dinner-3-server'],
    ['Fries, please. And can I get a lemonade?', 'dinner-4'],
    ['Of course. Anything else?', 'dinner-5-server'],
    ['No, that’s all. Thanks.', 'dinner-6'],
    ['How is everything?', 'dinner-7-server'],
    ['It’s delicious, thank you! Could I get the check, please?', 'dinner-8'],
    ['Sure, here you go. Pay whenever you’re ready.', 'dinner-9-server'],
    ['Thanks! Keep the change.', 'dinner-10'],
  ]);

  /* Adults · Daily Routines — ElevenLabs voice "Roger" (Sarah in the dialogue: "Bella").
     Times are recorded as words (“six thirty”, “ten”). */
  add('audio/adults/daily-routine/', [
    // Routine Verbs
    ['wake up', 'wake-up'],
    ['take a shower', 'take-a-shower'],
    ['eat breakfast', 'eat-breakfast'],
    ['commute', 'commute'],
    ['work', 'work'],
    ['cook dinner', 'cook-dinner'],
    ['go to bed', 'go-to-bed'],
    // practice questions and the word-order answer
    ['She ___ up at 6 a.m.', 'q-she-blank-up'],
    ['They ___ like coffee.', 'q-they-blank-like-coffee'],
    ['___ he work on Saturdays?', 'q-blank-he-work'],
    ['Write the he/she form of “go”: She ___ to bed at 10.', 'q-he-she-form-go'],
    ['I always drink coffee in the morning', 'i-always-drink-coffee'],
    // A Typical Day (Sarah: Bella, Jake: Roger)
    ['What time do you usually get up?', 'day-1-sarah'],
    ['I get up at 6:30 on weekdays. How about you?', 'day-2'],
    ['Wow, that’s early! I usually wake up at 8.', 'day-3-sarah'],
    ['Do you eat breakfast?', 'day-4'],
    ['No, I don’t. I just have a cup of coffee.', 'day-5-sarah'],
    ['Really? I always eat a big breakfast. How do you get to work?', 'day-6'],
    ['I take the bus. It takes about 20 minutes.', 'day-7-sarah'],
    ['I drive. My commute is almost an hour!', 'day-8'],
    ['That’s long! What do you do in the evening?', 'day-9-sarah'],
    ['I usually cook dinner and watch TV. I go to bed at 10.', 'day-10'],
  ]);

  /* Adults · What Are You Doing Now? (Present Continuous) — ElevenLabs voice "Roger"
     (Sarah and Kate in the dialogues: "Bella"). */
  add('audio/adults/present-continuous/', [
    // Right Now…
    ['I’m cooking dinner.', 'im-cooking-dinner'],
    ['She’s talking on the phone.', 'shes-talking-on-the-phone'],
    ['They’re working in the yard.', 'theyre-working-in-the-yard'],
    ['He’s driving to work.', 'hes-driving-to-work'],
    ['We’re watching a movie.', 'were-watching-a-movie'],
    ['It’s raining.', 'its-raining'],
    ['The kids are swimming.', 'the-kids-are-swimming'],
    // practice questions and the word-order answer
    ['Be quiet! The baby ___.', 'q-baby-blank'],
    ['I usually ___ the bus to work.', 'q-usually-blank-bus'],
    ['Look! It ___.', 'q-look-it-blank'],
    ['Which sentence is correct?', 'q-which-correct'],
    ['Write the -ing form of “swim”.', 'q-ing-form-swim'],
    ['What are you doing right now', 'what-are-you-doing-right-now'],
    // On the Phone (Sarah: Bella, Mike: Roger)
    ['Hey, Mike! What are you doing?', 'phone-1-sarah'],
    ['I’m making lunch. What’s up?', 'phone-2'],
    ['We’re going to the park. Do you want to come?', 'phone-3-sarah'],
    ['Sure! Is it raining there?', 'phone-4'],
    ['No, the sun is shining. See you in twenty minutes!', 'phone-5-sarah'],
    // At the Airport (Kate: Bella, Ben: Roger)
    ['Hi, Ben! Can you hear me?', 'airport-1-kate'],
    ['Yes, but it’s really loud. Where are you?', 'airport-2'],
    ['I’m at the airport. I’m waiting for my flight to Miami.', 'airport-3-kate'],
    ['Nice! Are you traveling for work?', 'airport-4'],
    ['No, I’m visiting my sister this week.', 'airport-5-kate'],
    ['That’s great. Is your flight on time?', 'airport-6'],
    ['No, it’s delayed. So I’m eating a sandwich and reading a book.', 'airport-7-kate'],
    ['Ha! I’m sitting in traffic, so I understand.', 'airport-8'],
    ['Oh no! Are you driving right now?', 'airport-9-kate'],
    ['No, don’t worry. My wife is driving. Have a safe flight!', 'airport-10'],
  ]);

  /* Adults · Asking for Directions — ElevenLabs voice "Roger"
     (the local and Lucy in the dialogues: "Bella"). */
  add('audio/adults/directions/', [
    // Direction Words
    ['Go straight.', 'go-straight'],
    ['Turn left. / Take a left.', 'turn-left-take-a-left'],
    ['Turn right. / Take a right.', 'turn-right-take-a-right'],
    ['a block', 'a-block'],
    ['an intersection', 'an-intersection'],
    ['on the corner', 'on-the-corner'],
    ['across from', 'across-from'],
    ['downtown', 'downtown'],
    // matching game words (“go straight” uses the go-straight card)
    ['turn left', 'turn-left'],
    ['turn right', 'turn-right'],
    ['intersection', 'intersection'],
    // practice questions and the word-order answer
    ['In an American city, “three blocks away” describes…', 'q-three-blocks-away'],
    ['“Take a left” means…', 'q-take-a-left-means'],
    ['The café is across ___ the park.', 'q-across-blank-park'],
    ['How do I get to the museum', 'how-do-i-get-to-the-museum'],
    // Excuse Me… (the local: Bella, the tourist: Roger)
    ['Excuse me, how do I get to the train station?', 'excuse-1'],
    ['Sure! Go straight for two blocks and take a left on Oak Street.', 'excuse-2-local'],
    ['Two blocks, then left on Oak?', 'excuse-3'],
    ['Yep. It’s on the right, across from the post office.', 'excuse-4-local'],
    ['Is it far?', 'excuse-5'],
    ['No, it’s about a five-minute walk.', 'excuse-6-local'],
    ['Thanks so much!', 'excuse-7'],
    // Finding a Pharmacy (Lucy: Bella, Dan: Roger)
    ['Excuse me. Is there a pharmacy near here?', 'pharmacy-1-lucy'],
    ['Yes, there’s one on Main Street. Are you walking or driving?', 'pharmacy-2'],
    ['I’m walking.', 'pharmacy-3-lucy'],
    ['OK. Go straight for three blocks to the intersection.', 'pharmacy-4'],
    ['Three blocks, and then?', 'pharmacy-5-lucy'],
    ['Then take a right on Main. The pharmacy is on the corner, across from the bank.', 'pharmacy-6'],
    ['Is it far from here?', 'pharmacy-7-lucy'],
    ['Not really. It’s about ten minutes on foot.', 'pharmacy-8'],
    ['Great. Thank you so much!', 'pharmacy-9-lucy'],
    ['You’re welcome. Have a nice day!', 'pharmacy-10'],
  ]);

  /* Adults · Health: At the Doctor — ElevenLabs voice "Roger"
     (the doctor and Megan in the dialogues: "Bella"). */
  add('audio/adults/health/', [
    // What’s the Matter?
    ['I have a headache.', 'i-have-a-headache'],
    ['I have a sore throat.', 'i-have-a-sore-throat'],
    ['I have a fever.', 'i-have-a-fever'],
    ['I have a cold.', 'i-have-a-cold'],
    ['I have a cough.', 'i-have-a-cough'],
    ['I have a stomachache.', 'i-have-a-stomachache'],
    ['My back hurts.', 'my-back-hurts'],
    ['I feel dizzy.', 'i-feel-dizzy'],
    // practice questions
    ['The doctor asks “What’s the matter?” — The best answer is…', 'q-whats-the-matter'],
    ['You have a fever. You ___ stay home.', 'q-fever-blank-stay-home'],
    ['My back ___.', 'q-my-back-blank'],
    ['In the U.S., the emergency phone number is…', 'q-emergency-number'],
    ['Where do you pick up a prescription?', 'q-pick-up-prescription'],
    ['“I have a sore ___.” (It hurts when I swallow.)', 'q-sore-blank'],
    // At the Doctor’s Office (the doctor: Bella, the patient: Roger)
    ['Hi, I’m Dr. Lee. What seems to be the problem?', 'office-1-doctor'],
    ['I have a sore throat and a fever.', 'office-2'],
    ['How long have you felt this way?', 'office-3-doctor'],
    ['Since Monday.', 'office-4'],
    ['OK, it looks like strep throat. I’ll write you a prescription. You should rest and drink lots of fluids.', 'office-5-doctor'],
    ['Thank you. Do I need to come back?', 'office-6'],
    ['Only if you don’t feel better in a few days.', 'office-7-doctor'],
    // At the Pharmacy (Megan: Bella, Chris: Roger)
    ['Hi there. How can I help you?', 'pharmacy-1-megan'],
    ['Hi. I’m here to pick up a prescription for Chris Wilson.', 'pharmacy-2'],
    ['Sure. Can I see your insurance card, please?', 'pharmacy-3-megan'],
    ['Here you go.', 'pharmacy-4'],
    ['Thanks. Here’s your medicine. Take one pill twice a day, with food.', 'pharmacy-5-megan'],
    ['Twice a day, with food. Got it.', 'pharmacy-6'],
    ['And you shouldn’t drink alcohol with it. How are you feeling?', 'pharmacy-7-megan'],
    ['Not great. I have a bad cough and a headache.', 'pharmacy-8'],
    ['I’m sorry. You should get some rest and drink lots of water.', 'pharmacy-9-megan'],
    ['I will. Thanks for your help!', 'pharmacy-10'],
  ]);

  /* Adults · Where I Live (Home & Address) — ElevenLabs voice "Roger"
     (Hannah in the dialogue: "Bella"). Numbers are recorded as words (“forty-eight”, “six two seven oh four”). */
  add('audio/adults/home/', [
    // Rooms and Places
    ['the living room', 'the-living-room'],
    ['the kitchen', 'the-kitchen'],
    ['the bedroom', 'the-bedroom'],
    ['the bathroom', 'the-bathroom'],
    ['the yard', 'the-yard'],
    ['the garage', 'the-garage'],
    ['the first floor', 'the-first-floor'],
    // Where Is It? (also used by the kids lesson “Where Is It?”)
    ['in', 'in'],
    ['on', 'on'],
    ['under', 'under'],
    ['next to', 'next-to'],
    ['between', 'between'],
    ['behind', 'behind'],
    ['in front of', 'in-front-of'],
    // practice questions and the word-order answer
    ['I live ___ Oak Street.', 'q-live-blank-oak-street'],
    ['I live ___ 125 Oak Street.', 'q-live-blank-125-oak'],
    ['The cat is ___ the bed. (You can’t see it!)', 'q-cat-blank-bed'],
    ['In an American address, “62704” is the…', 'q-zip-62704'],
    ['In the U.S., the “first floor” is…', 'q-first-floor'],
    ['The keys are on the table', 'the-keys-are-on-the-table'],
    // A New Apartment (Hannah: Bella, Josh: Roger)
    ['Hi, Josh! I heard you moved. Where do you live now?', 'moved-1-hannah'],
    ['I live on Maple Avenue, in a new apartment building.', 'moved-2'],
    ['Nice! What’s your address?', 'moved-3-hannah'],
    ['It’s 48 Maple Avenue, Apartment 3C.', 'moved-4'],
    ['Is it big?', 'moved-5-hannah'],
    ['Not really. It has one bedroom, a small kitchen, and a living room.', 'moved-6'],
    ['Is there a yard?', 'moved-7-hannah'],
    ['No, but there’s a park behind the building.', 'moved-8'],
    ['That sounds great. Is it near the bus stop?', 'moved-9-hannah'],
    ['Yes, the bus stop is right in front of my building!', 'moved-10'],
  ]);

  /* Adults · On the Phone & Appointments — ElevenLabs voice "Roger"
     (the receptionist and Julia in the dialogues: "Bella"). Times and phone numbers are recorded as words
     (“ten A M”, “three one two, five five five, oh one nine eight”); spelled names letter by letter. */
  add('audio/adults/phone/', [
    // Phone Phrases
    ['Hi, this is Anna.', 'hi-this-is-anna'],
    ['Can I speak to Mr. Brown?', 'can-i-speak-to-mr-brown'],
    ['Hold on a second, please.', 'hold-on-a-second'],
    ['Can I leave a message?', 'can-i-leave-a-message'],
    ['Could you spell that, please?', 'could-you-spell-that'],
    ['Sorry, you’re breaking up.', 'sorry-youre-breaking-up'],
    ['I’ll call you back.', 'ill-call-you-back'],
    // Appointments
    ['I’d like to make an appointment.', 'id-like-to-make-an-appointment'],
    ['Does Tuesday at 3 work for you?', 'does-tuesday-at-3-work'],
    ['I need to reschedule.', 'i-need-to-reschedule'],
    ['I need to cancel my appointment.', 'i-need-to-cancel'],
    // practice questions (the word-order answer uses “Could you spell that, please?” above)
    ['On the phone, you say…', 'q-on-the-phone-you-say'],
    ['You can’t go to your appointment on Monday, but you can go on Wednesday. You say…', 'q-cant-go-monday'],
    ['How do Americans usually say 0 in a phone number?', 'q-say-zero'],
    ['Mr. Brown isn’t here. Can I ___ a message?', 'q-blank-a-message'],
    ['“Does 3 p.m. ___ for you?” (= Is 3 p.m. OK for you?)', 'q-3pm-blank-for-you'],
    // Calling the Dentist (the receptionist, Kim: Bella; the caller, Tom: Roger)
    ['Bright Smile Dental, this is Kim. How can I help you?', 'dentist-1-kim'],
    ['Hi, I’d like to make an appointment for a cleaning.', 'dentist-2'],
    ['Sure. Does Thursday at 10 a.m. work for you?', 'dentist-3-kim'],
    ['Hmm, I work in the morning. Do you have anything in the afternoon?', 'dentist-4'],
    ['How about 4:30?', 'dentist-5-kim'],
    ['That’s perfect. My name is Tom Novak — N-O-V-A-K.', 'dentist-6'],
    // Taking a Message (Julia: Bella, Kevin: Roger)
    ['Good morning, Green Tree Insurance. This is Julia speaking.', 'message-1-julia'],
    ['Hi, this is Kevin Clark. Can I speak to Ms. Davis, please?', 'message-2'],
    ['I’m sorry, she’s in a meeting right now. Can I take a message?', 'message-3-julia'],
    ['Yes, please. Can you ask her to call me back?', 'message-4'],
    ['Sure. Could you spell your last name, please?', 'message-5-julia'],
    ['It’s Clark — C-L-A-R-K.', 'message-6'],
    ['Thanks. And what’s your phone number?', 'message-7-julia'],
    ['It’s (312) 555-0198.', 'message-8'],
    ['Let me read that back: three-one-two, five-five-five, oh-one-nine-eight.', 'message-9-julia'],
    ['That’s right. Thanks so much!', 'message-10'],
  ]);

  /* Adults · Getting Around: Transportation & Rules — ElevenLabs voice "Roger"
     (Grace in the dialogue: "Bella"). Road signs are recorded in a normal voice (“Stop.”, “Don’t walk.”);
     numbers and prices as words (“the number twelve”, “two dollars and fifty cents”). */
  add('audio/adults/transport/', [
    // Getting Around
    ['Which bus goes downtown?', 'which-bus-goes-downtown'],
    ['How much is the fare?', 'how-much-is-the-fare'],
    ['Where’s the subway station?', 'wheres-the-subway-station'],
    ['a round-trip ticket', 'a-round-trip-ticket'],
    ['a one-way ticket', 'a-one-way-ticket'],
    ['Is this my stop?', 'is-this-my-stop'],
    ['get on / get off the bus', 'get-on-get-off-the-bus'],
    ['a ride-share / a cab', 'a-ride-share-a-cab'],
    // American Road Signs (YIELD is also a matching word)
    ['STOP', 'stop'],
    ['YIELD', 'yield'],
    ['NO PARKING', 'no-parking'],
    ['ONE WAY', 'one-way'],
    ['DON’T WALK', 'dont-walk'],
    // practice questions and matching words
    ['You ___ park here. There’s a NO PARKING sign.', 'q-blank-park-here'],
    ['You ___ buy a ticket before you get on the train.', 'q-blank-buy-a-ticket'],
    ['Kids under 5 ride free. You ___ pay for them.', 'q-kids-under-5-blank-pay'],
    ['A YIELD sign means…', 'q-yield-sign-means'],
    ['You want to go to Boston and come back. You buy…', 'q-boston-and-back'],
    ['subway', 'subway'],
    ['round-trip ticket', 'round-trip-ticket'],
    ['cab', 'cab'],
    // At the Bus Stop (Grace: Bella, Andre: Roger)
    ['Excuse me, which bus goes to City Hall?', 'bus-1'],
    ['The number 12. It comes every 15 minutes.', 'bus-2-grace'],
    ['Great. How much is the fare?', 'bus-3'],
    ['It’s $2.50. You have to pay with exact change or a transit card.', 'bus-4-grace'],
    ['Oh, I only have a twenty. Can I buy a card on the bus?', 'bus-5'],
    ['No, you can’t. But there’s a machine right over there.', 'bus-6-grace'],
    ['Thanks! Do I have to change buses?', 'bus-7'],
    ['No, you don’t have to. Just get off at Main Street. It’s the fourth stop.', 'bus-8-grace'],
    ['Main Street, fourth stop. Got it. Thanks so much!', 'bus-9'],
    ['You’re welcome. Oh, look, here comes your bus!', 'bus-10-grace'],
  ]);

  /* Adults · What Did You Do Last Weekend? (Past Simple) — ElevenLabs voice "Roger"
     (Jessica and Natalie in the dialogues: "Bella"). */
  add('audio/adults/past-simple/', [
    // Common Past Verbs
    ['I watched a movie.', 'i-watched-a-movie'],
    ['We played basketball.', 'we-played-basketball'],
    ['She went to the beach.', 'she-went-to-the-beach'],
    ['He bought a new phone.', 'he-bought-a-new-phone'],
    ['They ate pizza.', 'they-ate-pizza'],
    ['I saw my friends.', 'i-saw-my-friends'],
    ['We had a great time.', 'we-had-a-great-time'],
    ['I got home late.', 'i-got-home-late'],
    // practice questions, the word-order answer and the matching words
    ['Yesterday I ___ to the store.', 'q-yesterday-blank-store'],
    ['She didn’t ___ the email.', 'q-didnt-blank-email'],
    ['___ you see the game last night?', 'q-blank-you-see-game'],
    ['Write the past form of “get”.', 'q-past-form-of-get'],
    ['What did you do on the weekend?', 'what-did-you-do-on-the-weekend'],
    ['bought', 'bought'],
    ['ate', 'ate'],
    ['saw', 'saw'],
    ['had', 'had'],
    // Monday Morning at Work (Jessica: Bella, Kevin: Roger)
    ['Hi, Kevin! How was your weekend?', 'monday-1-jessica'],
    ['It was great, thanks. I went hiking with my brother.', 'monday-2'],
    ['Nice! Where did you go?', 'monday-3-jessica'],
    ['We drove to a state park. We saw a deer!', 'monday-4'],
    ['Cool! I didn’t do much. I just stayed home and watched TV.', 'monday-5-jessica'],
    // A Weekend in Chicago (Natalie: Bella, Marcus: Roger)
    ['Hi, Marcus! You look tired. What did you do last weekend?', 'chicago-1-natalie'],
    ['I visited my sister in Chicago. We had a really busy weekend.', 'chicago-2'],
    ['Fun! What did you do there?', 'chicago-3-natalie'],
    ['On Saturday, we walked by the lake and ate deep-dish pizza.', 'chicago-4'],
    ['Yum! Did you go to any museums?', 'chicago-5-natalie'],
    ['Yes, we did. We went to the art museum on Sunday morning.', 'chicago-6'],
    ['Did you take a lot of pictures?', 'chicago-7-natalie'],
    ['No, I didn’t. I forgot my phone at her apartment!', 'chicago-8'],
    ['Oh no! When did you get back?', 'chicago-9-natalie'],
    ['I got home at midnight last night. That’s why I’m so tired!', 'chicago-10'],
  ]);

  /* Adults · American vs. British English — ElevenLabs voice "Roger"
     (Brooke in the dialogue: "Bella"). The card “subway” uses the clip from Getting Around. */
  add('audio/adults/us-vs-uk/', [
    // Words (American → British)
    ['apartment', 'apartment'],
    ['elevator', 'elevator'],
    ['truck', 'truck'],
    ['gas', 'gas'],
    ['cookie', 'cookie'],
    ['French fries', 'french-fries'],
    ['chips', 'chips'],
    ['vacation', 'vacation'],
    ['fall', 'fall'],
    ['trash', 'trash'],
    ['sidewalk', 'sidewalk'],
    // practice questions
    ['Which is the American spelling?', 'q-american-spelling'],
    ['In the U.S., a bag of “chips” is…', 'q-bag-of-chips'],
    ['Most natural in American English:', 'q-most-natural'],
    ['American English: The British “rubbish” is ___.', 'q-rubbish-blank'],
    // A Visitor from London (Brooke: Bella, Oliver: Roger)
    ['Welcome to New York, Oliver! How was your flight?', 'visit-1-brooke'],
    ['Long, but fine. Is our flat far from here?', 'visit-2'],
    ['Our apartment? No, it’s just ten minutes away. Here we say “apartment,” not “flat.”', 'visit-3-brooke'],
    ['Got it. Is there a lift in the building?', 'visit-4'],
    ['Yes, there’s an elevator. We live on the fifth floor.', 'visit-5-brooke'],
    ['Great. I’m starving. Can we get some chips?', 'visit-6'],
    ['Do you mean French fries? Here, chips come in a bag!', 'visit-7-brooke'],
    ['Ha! So what do you call crisps?', 'visit-8'],
    ['Chips! And a biscuit is a cookie. You’ll learn fast.', 'visit-9-brooke'],
    ['This is going to be a fun holiday — sorry, vacation!', 'visit-10'],
  ]);

  /* Adults · Travel & Airports — ElevenLabs voice "Roger"
     (the check-in agent and Sofia in the dialogues: "Bella"). The matching word “round-trip ticket”
     uses the clip from Getting Around. Times and flight numbers are recorded as words. */
  add('audio/adults/travel/', [
    // At the Airport
    ['Can I see your ID, please?', 'can-i-see-your-id'],
    ['boarding pass', 'boarding-pass'],
    ['carry-on', 'carry-on'],
    ['checked bag', 'checked-bag'],
    ['security', 'security'],
    ['gate', 'gate'],
    ['layover', 'layover'],
    ['delayed', 'delayed'],
    ['baggage claim', 'baggage-claim'],
    ['customs', 'customs'],
    // practice questions, the word-order answer and the matching word
    ['A small bag you take on the plane with you is a…', 'q-small-bag'],
    ['Where do you pick up your bags after the flight?', 'q-pick-up-bags'],
    ['Our flight is ___. It will leave two hours late.', 'q-flight-is-blank'],
    ['Liquids in your carry-on must be…', 'q-liquids'],
    ['Is the flight on time?', 'is-the-flight-on-time'],
    ['line', 'line'],
    // At the Check-in Counter (Agent: Bella, Passenger: Roger)
    ['Hi there! Where are you flying today?', 'checkin-1-agent'],
    ['To Chicago.', 'checkin-2'],
    ['May I see your ID, please?', 'checkin-3-agent'],
    ['Sure. Here’s my passport.', 'checkin-4'],
    ['Are you checking any bags today?', 'checkin-5-agent'],
    ['Just one. This small one is my carry-on.', 'checkin-6'],
    ['Great. Here’s your boarding pass. You’re at gate C7, and boarding starts at 2:15.', 'checkin-7-agent'],
    ['Thanks! Is the flight on time?', 'checkin-8'],
    ['Yes, it is. Have a nice flight!', 'checkin-9-agent'],
    // At the Gate (Sofia: Bella, Ethan: Roger)
    ['Excuse me, is this the gate for Flight 482 to Denver?', 'gate-1'],
    ['Yes, it is. But I’m sorry, the flight is delayed.', 'gate-2-sofia'],
    ['Oh no. How long is the delay?', 'gate-3'],
    ['About two hours. The plane is still in Dallas because of the weather.', 'gate-4-sofia'],
    ['I have a layover in Denver. I might miss my next flight.', 'gate-5'],
    ['Let me check. What’s your final destination?', 'gate-6-sofia'],
    ['Seattle. My connecting flight leaves at 6:40.', 'gate-7'],
    ['OK, I can put you on a later flight to Seattle at 8:15. Is that OK?', 'gate-8-sofia'],
    ['Yes, that works. Thank you so much!', 'gate-9'],
    ['You’re welcome. Here’s your new boarding pass. Have a safe trip!', 'gate-10-sofia'],
  ]);

  /* Adults · Clothes Shopping & Returns — ElevenLabs voice "Roger"
     (the clerk and Chloe in the dialogues: "Bella"). “Can I try this on?”, “Do you have this in a medium?”,
     “It’s on sale.” and “Thanks so much!” use the Roger clips from Money & Shopping and Directions.
     Prices and sizes are recorded as words. */
  add('audio/adults/clothes-shopping/', [
    // In the Store
    ['fitting room', 'fitting-room'],
    ['What size are you?', 'what-size-are-you'],
    ['It’s too tight.', 'its-too-tight'],
    ['receipt', 'receipt'],
    ['return', 'return'],
    ['exchange', 'exchange'],
    ['refund', 'refund'],
    ['store credit', 'store-credit'],
    // practice questions and the matching words
    ['You want to wear a shirt in the store before you buy it. You ask…', 'q-wear-a-shirt'],
    ['These jeans are too ___. I need a bigger size.', 'q-jeans-too-blank'],
    ['The paper that shows what you paid is the…', 'q-paper-you-paid'],
    ['The price tag says $20, but you pay $21.60. Why?', 'q-price-tag'],
    ['“Final sale” means…', 'q-final-sale'],
    ['sweater', 'sweater'],
    ['pants', 'pants'],
    ['register', 'register'],
    // At Customer Service (Clerk: Bella, Customer: Roger)
    ['Hi, how can I help you?', 'service-1-clerk'],
    ['I’d like to return this sweater. It’s too small.', 'service-2'],
    ['Sure. Do you have the receipt?', 'service-3-clerk'],
    ['Yes, here it is.', 'service-4'],
    ['Would you like a refund or an exchange?', 'service-5-clerk'],
    ['Can I exchange it for a large?', 'service-6'],
    ['Of course. Let me check if we have it in stock… Here you go!', 'service-7-clerk'],
    // In the Fitting Room (Chloe: Bella, Tyler: Roger)
    ['Hi! Are you finding everything OK?', 'fit-1-chloe'],
    ['Yes, thanks. I like these pants. Can I try them on?', 'fit-2'],
    ['Sure! The fitting room is in the back. What size are you?', 'fit-3-chloe'],
    ['I usually wear a 32.', 'fit-4'],
    ['OK. How do they fit?', 'fit-5-chloe'],
    ['They’re too loose. Do you have them in a 30?', 'fit-6'],
    ['Yes, here you go. And good news: they’re on sale today. 30% off!', 'fit-7-chloe'],
    ['Great! These fit perfectly. Can I return them if I change my mind?', 'fit-8'],
    ['Sure. You can return them within 30 days. Just keep your receipt.', 'fit-9-chloe'],
    ['Perfect. I’ll take them!', 'fit-10'],
  ]);

  /* Adults · What Were You Doing? (Past Continuous) — ElevenLabs voice "Roger"
     (Ashley and Paige in the dialogues: "Bella"). “Which sentence is correct?” uses the earlier
     Roger clip. Times are recorded as words. */
  add('audio/adults/past-continuous/', [
    // Example Sentences
    ['I was having breakfast when you called.', 'having-breakfast'],
    ['It was raining all morning.', 'raining-all-morning'],
    ['We were watching TV at 9 p.m.', 'watching-tv-at-9'],
    ['What were you doing last night?', 'what-were-you-doing-last-night'],
    ['She wasn’t listening.', 'she-wasnt-listening'],
    ['While I was driving, I saw an accident.', 'while-i-was-driving'],
    ['The power went out while we were cooking.', 'power-went-out'],
    // practice questions and the word-order answer
    ['I ___ dinner when you called.', 'q-blank-dinner'],
    ['They ___ TV at 10 p.m. last night.', 'q-they-blank-tv'],
    ['While I was jogging, I ___ my neighbor.', 'q-jogging-blank'],
    ['___ you sleeping when I called?', 'q-blank-you-sleeping'],
    ['Make it negative: “She was listening.” → She ___ listening.', 'q-make-it-negative'],
    ['What were you doing at 8 p.m.?', 'what-were-you-doing-at-8'],
    // Where Were You? (Ashley: Bella, Mike: Roger)
    ['Hey, I called you at eight last night. What were you doing?', 'where-1-ashley'],
    ['Sorry! I was helping my son with his homework.', 'where-2'],
    ['No worries. Were you watching the game after that?', 'where-3-ashley'],
    ['Yeah, I was. But I fell asleep while I was watching it!', 'where-4'],
    ['Ha! You missed a great ending.', 'where-5-ashley'],
    // The Storm (Paige: Bella, Owen: Roger)
    ['Did you hear the storm last night?', 'storm-1-paige'],
    ['Yes! I was cooking dinner when the power went out.', 'storm-2'],
    ['Oh no! What did you do?', 'storm-3-paige'],
    ['I lit some candles. My kids were doing their homework, so they were happy to stop!', 'storm-4'],
    ['Ha! We were watching a movie when the lights went off.', 'storm-5-paige'],
    ['Did you see the end of it?', 'storm-6'],
    ['No. And my husband was taking a shower at the time!', 'storm-7-paige'],
    ['Oh no! Was the water cold?', 'storm-8'],
    ['Very cold. He wasn’t happy.', 'storm-9-paige'],
    ['Well, at least it was a good story for today!', 'storm-10'],
  ]);

  /* Adults · Me Too! (So do I / Neither can I) — ElevenLabs voice "Roger"
     (Rachel and Jenna in the dialogues: "Bella"). */
  add('audio/adults/agreeing/', [
    // Agreeing Phrases
    ['Me too.', 'me-too'],
    ['Me neither.', 'me-neither'],
    ['So do I.', 'so-do-i'],
    ['Neither do I.', 'neither-do-i'],
    ['So am I.', 'so-am-i'],
    ['Neither can I.', 'neither-can-i'],
    ['So did I.', 'so-did-i'],
    ['Really? I don’t.', 'really-i-dont'],
    // practice questions and the matching word
    ['“I’m tired.” — “So ___ I.”', 'q-tired'],
    ['“I can’t swim.” — “Neither ___ I.”', 'q-cant-swim'],
    ['“I went to the concert.” — “So ___ I.”', 'q-concert'],
    ['“I don’t like mushrooms.” You agree:', 'q-mushrooms'],
    ['“I love coffee.” You disagree politely:', 'q-love-coffee'],
    ['Agree: “I have a dog.” — “So ___ I.”', 'q-have-a-dog'],
    ['So can I.', 'so-can-i'],
    // Lunch with a New Coworker (Rachel: Bella, Tom: Roger)
    ['I’m so hungry.', 'lunch-1-rachel'],
    ['So am I! I didn’t have breakfast.', 'lunch-2'],
    ['Neither did I. I was running late.', 'lunch-3-rachel'],
    ['I love the tacos here.', 'lunch-4'],
    ['Me too! But I don’t like the spicy salsa.', 'lunch-5-rachel'],
    ['Really? I love it!', 'lunch-6'],
    // At a Party (Jenna: Bella, Marco: Roger)
    ['Hi! I’m Jenna. I don’t really know anyone here.', 'party-1-jenna'],
    ['Neither do I! I’m Marco. I just moved here from Texas.', 'party-2'],
    ['Really? So did I! I’m from Austin.', 'party-3-jenna'],
    ['No way! I’m from Houston. I miss the food.', 'party-4'],
    ['Me too. I can’t find good barbecue here.', 'party-5-jenna'],
    ['Neither can I. But I love the parks in this city.', 'party-6'],
    ['So do I. I go running every morning.', 'party-7-jenna'],
    ['Really? I don’t. I’m not a morning person!', 'party-8'],
    ['Ha! Well, I’m getting hungry.', 'party-9-jenna'],
    ['So am I. Let’s find the snacks!', 'party-10'],
  ]);

  /* Adults · Giving Advice (should, had better) — ElevenLabs voice "Roger"
     (Nina and Hailey in the dialogues: "Bella"). */
  add('audio/adults/advice/', [
    // Advice Phrases
    ['You should see a doctor.', 'you-should-see-a-doctor'],
    ['You shouldn’t stay up so late.', 'you-shouldnt-stay-up'],
    ['Should I take the job?', 'should-i-take-the-job'],
    ['Why don’t you take a break?', 'why-dont-you-take-a-break'],
    ['If I were you, I’d call her.', 'if-i-were-you'],
    ['You’d better hurry, or you’ll miss the bus.', 'youd-better-hurry'],
    ['You ought to save some money.', 'you-ought-to-save'],
    ['Maybe you could ask your manager.', 'maybe-you-could-ask'],
    // practice questions (the word-order answer uses the “Why don’t you take a break?” card)
    ['You look tired. You ___ go to bed early.', 'q-look-tired'],
    ['You ___ eat so much sugar. It’s bad for your teeth.', 'q-sugar'],
    ['You’d better ___, or you’ll be late.', 'q-better-blank'],
    ['Which is the strongest warning?', 'q-strongest-warning'],
    ['A friend asks: “Should I buy this car?” Good advice:', 'q-buy-this-car'],
    // A Friend Needs Advice (Nina: Bella, Sam: Roger)
    ['I’ve had a headache for three days.', 'friend-1-nina'],
    ['Oh no. You should see a doctor.', 'friend-2'],
    ['I don’t have time. I’m so busy at work.', 'friend-3-nina'],
    ['If I were you, I’d make an appointment today. And maybe you shouldn’t look at your screen so much.', 'friend-4'],
    ['You’re right. I’d better call the clinic now.', 'friend-5-nina'],
    // Should I Take the Job? (Hailey: Bella, Derek: Roger)
    ['Can I ask you something? I got a job offer in Portland.', 'job-1'],
    ['Congratulations! Are you going to take it?', 'job-2-hailey'],
    ['I don’t know. The pay is better, but I’d have to move.', 'job-3'],
    ['Why don’t you make a list of the pros and cons?', 'job-4-hailey'],
    ['Good idea. What would you do?', 'job-5'],
    ['If I were you, I’d visit the city first.', 'job-6-hailey'],
    ['That makes sense. But they want an answer by Friday.', 'job-7'],
    ['Then you’d better book a flight soon!', 'job-8-hailey'],
    ['You’re right. I should call them today and ask a few questions, too.', 'job-9'],
    ['Exactly. You ought to get all the facts before you decide.', 'job-10-hailey'],
  ]);

  // Adults · Have You Ever…? (Present Perfect) — ElevenLabs voice "Roger" (Lisa and Ava in the dialogues: "Bella")
  add('audio/adults/present-perfect/', [
    ['I’ve lived here for five years.', 'ive-lived-here'],
    ['She’s worked here since 2019.', 'shes-worked-here-since'],
    ['Have you ever been to New York?', 'have-you-ever-been-ny'],
    ['I’ve never tried sushi.', 'ive-never-tried-sushi'],
    ['He’s just left.', 'hes-just-left'],
    ['I haven’t finished yet.', 'i-havent-finished-yet'],
    ['We’ve already eaten.', 'weve-already-eaten'],
    ['Did you eat yet?', 'did-you-eat-yet'],
    ['I ___ in Texas since 2018.', 'q-texas'],
    ['She’s worked here ___ three years.', 'q-three-years'],
    ['I went to Miami two years ___.', 'q-miami'],
    ['Which sentence is NOT correct?', 'q-not-correct'],
    ['___ you ever eaten Thai food?', 'q-thai-food'],
    ['In American English, “I just ate.” is…', 'q-i-just-ate'],
    ['Write the past participle of “be”.', 'q-participle-be'],
    ['gone', 'gone'],
    ['seen', 'seen'],
    ['eaten', 'eaten'],
    ['written', 'written'],
    ['Have you ever been to Chicago?', 'travel-1-lisa'],
    ['Yes, I have. I went there last summer.', 'travel-2'],
    ['Did you try deep-dish pizza?', 'travel-3-lisa'],
    ['Of course! Have you been there?', 'travel-4'],
    ['No, I’ve never been, but I’ve always wanted to go.', 'travel-5-lisa'],
    ['You should go in the fall. The weather’s great.', 'travel-6'],
    ['Hey, Kyle! I haven’t seen you in ages. How have you been?', 'catch-1-ava'],
    ['Great, thanks! I’ve just started a new job.', 'catch-2'],
    ['Congratulations! How long have you worked there?', 'catch-3-ava'],
    ['For two weeks. I haven’t learned everyone’s names yet!', 'catch-4'],
    ['Ha! Have you ever worked in an office before?', 'catch-5-ava'],
    ['No, I’ve never had an office job. It’s very different.', 'catch-6'],
    ['I bet. Hey, did you eat yet? I’m going to get lunch.', 'catch-7-ava'],
    ['Not yet. I’ve already had two coffees, though!', 'catch-8'],
    ['Then you need some real food. Have you tried the new Thai place?', 'catch-9-ava'],
    ['No, I haven’t. Let’s go!', 'catch-10'],
  ]);

  // Adults · Talking About the Future — ElevenLabs voice "Roger" (Kate and Olivia in the dialogues: "Bella")
  add('audio/adults/future/', [
    ['I think it will rain tomorrow.', 'think-rain'],
    ['I’ll get the door!', 'ill-get-the-door'],
    ['I’ll help you with that.', 'ill-help-you'],
    ['We’re going to buy a house.', 'going-to-buy-house'],
    ['Look at those clouds! It’s going to rain.', 'look-clouds'],
    ['I’m meeting Sarah at 6.', 'meeting-sarah'],
    ['The train leaves at 8:15.', 'train-leaves'],
    ['I’m gonna grab a coffee.', 'gonna-grab-coffee'],
    ['The phone is ringing! — Don’t worry, I ___ answer it.', 'q-phone-ringing'],
    ['We ___ visit my parents next month. We already bought the tickets.', 'q-visit-parents'],
    ['Look at that car! It ___ hit the fence!', 'q-car-fence'],
    ['My flight ___ at 7:30 tomorrow morning.', 'q-flight'],
    ['Which question is more common in American English?', 'q-more-common'],
    ['Where can you use “gonna”?', 'q-gonna'],
    ['I think it will snow tomorrow.', 'think-snow'],
    ['What are you doing this weekend?', 'weekend-1-kate'],
    ['I’m going to paint my apartment.', 'weekend-2'],
    ['All by yourself? I’ll help you!', 'weekend-3-kate'],
    ['Really? Thanks! I’m picking up the paint on Saturday morning.', 'weekend-4'],
    ['Great. I’ll bring some pizza. It’s going to be fun.', 'weekend-5-kate'],
    ['So, what are you going to do on your vacation?', 'vacation-1-olivia'],
    ['I’m going to visit my brother in Seattle. I’m flying out on Friday.', 'vacation-2'],
    ['Nice! What time does your flight leave?', 'vacation-3-olivia'],
    ['It leaves really early, so I’m gonna need a lot of coffee!', 'vacation-4'],
    ['Ha! Do you want me to drive you to the airport?', 'vacation-5-olivia'],
    ['Really? That would be great. I’ll buy you lunch when I get back.', 'vacation-6'],
    ['Deal. Do you think it will rain there?', 'vacation-7-olivia'],
    ['Probably. It’s Seattle! I’ll pack an umbrella.', 'vacation-8'],
    ['Good idea. Are you going to see the Space Needle?', 'vacation-9-olivia'],
    ['Definitely. My brother’s going to show me around the city.', 'vacation-10'],
  ]);

  // Adults · Can, Could, Must, Might (Modal Verbs) — ElevenLabs voice "Roger" (the manager and Ruby in the dialogues: "Bella")
  add('audio/adults/modals/', [
    ['I can speak three languages.', 'can-speak'],
    ['I could swim when I was five.', 'could-swim'],
    ['Could you help me, please?', 'could-you-help'],
    ['May I come in?', 'may-i-come-in'],
    ['You must wear a seat belt.', 'must-seat-belt'],
    ['I have to work on Saturday.', 'have-to-work'],
    ['You don’t have to come.', 'dont-have-to-come'],
    ['You can’t smoke here.', 'cant-smoke'],
    ['It might rain later.', 'might-rain'],
    ['She must be tired.', 'must-be-tired'],
    ['You ___ wear a suit. Jeans are fine.', 'q-suit'],
    ['You ___ use your phone during the test. It’s against the rules.', 'q-phone-test'],
    ['___ you pass the salt, please?', 'q-salt'],
    ['Take an umbrella. It ___ rain this afternoon.', 'q-umbrella'],
    ['He’s worked for 14 hours. He ___ be exhausted.', 'q-exhausted'],
    ['can', 'can'],
    ['could you…?', 'could-you'],
    ['don’t have to', 'dont-have-to'],
    ['might', 'might'],
    ['Welcome to the team! You have to clock in by nine.', 'work-1-manager'],
    ['Can I work from home sometimes?', 'work-2'],
    ['Yes, on Fridays. But you can’t park in the visitor lot.', 'work-3-manager'],
    ['Got it. Do I have to wear a suit?', 'work-4'],
    ['No, you don’t have to. Business casual is fine.', 'work-5-manager'],
    ['Great. Could you show me where the kitchen is?', 'work-6'],
    ['Sure! Follow me.', 'work-7-manager'],
    ['Welcome to FitLife! How can I help you today?', 'gym-1-ruby'],
    ['Hi, I’d like to join the gym. Do I have to sign a contract?', 'gym-2'],
    ['No, you don’t have to. You can pay month to month.', 'gym-3-ruby'],
    ['Great. Can I bring a friend sometimes?', 'gym-4'],
    ['Sure, but guests must show a photo ID at the front desk.', 'gym-5-ruby'],
    ['OK. Could you tell me when the pool is open?', 'gym-6'],
    ['It opens early, but it might be closed on Sunday for cleaning.', 'gym-7-ruby'],
    ['No problem. I can’t swim very well anyway!', 'gym-8'],
    ['Then you could take a class. We have lessons for adults.', 'gym-9-ruby'],
    ['Really? I’ve got to try that!', 'gym-10'],
  ]);

  // Adults · If… (Conditionals & Wishes) — ElevenLabs voice "Roger" (Jen and Sienna in the dialogues: "Bella")
  add('audio/adults/conditionals/', [
    ['If you heat ice, it melts.', 'heat-ice'],
    ['If it rains, we’ll stay home.', 'if-it-rains'],
    ['If I won the lottery, I’d travel.', 'won-lottery'],
    ['If I were you, I’d take the job.', 'if-i-were-you'],
    ['If I had known, I would have called.', 'had-known'],
    ['I wish I had more time.', 'wish-more-time'],
    ['I wish I hadn’t eaten so much.', 'wish-hadnt-eaten'],
    ['Unless you hurry, you’ll miss the bus.', 'unless-hurry'],
    ['If it ___ tomorrow, we’ll cancel the picnic.', 'q-picnic'],
    ['If I ___ a million dollars, I’d buy a house on the beach.', 'q-million'],
    ['If I were you, I ___ apologize.', 'q-apologize'],
    ['If you mix red and blue, you ___ purple.', 'q-purple'],
    ['I wish I ___ speak Japanese.', 'q-japanese'],
    ['What would you do if you won?', 'what-if-you-won'],
    ['What would you do if you didn’t have to work?', 'dream-1-jen'],
    ['I’d travel around the country in an RV.', 'dream-2'],
    ['That sounds amazing. I wish I could do that.', 'dream-3-jen'],
    ['Well, if we save some money, we can take a road trip next summer.', 'dream-4'],
    ['Deal! If we leave in June, we’ll see the national parks before it gets too hot.', 'dream-5-jen'],
    ['Ugh, I missed my flight to Denver this morning.', 'flight-1-sienna'],
    ['Oh no! What happened?', 'flight-2'],
    ['There was so much traffic. If I had left earlier, I would have made it.', 'flight-3-sienna'],
    ['That’s too bad. Can you get another flight?', 'flight-4'],
    ['Yes, but if I take the next one, I’ll miss my cousin’s wedding dinner.', 'flight-5-sienna'],
    ['If I were you, I’d call the airline right away. They might have an earlier flight.', 'flight-6'],
    ['Good idea. I wish I had checked the traffic before I left.', 'flight-7-sienna'],
    ['Don’t be too hard on yourself. If you hurry, you can still get there tonight.', 'flight-8'],
    ['You’re right. If they find me a seat, I’ll buy you coffee next week!', 'flight-9-sienna'],
    ['Deal. Good luck!', 'flight-10'],
  ]);

  // Adults · It Was Made in… (Passive Voice) — ElevenLabs voice "Roger" (Amy and Holly in the dialogues: "Bella")
  add('audio/adults/passive/', [
    ['English is spoken all over the world.', 'spoken-world'],
    ['This phone was made in Korea.', 'made-in-korea'],
    ['Your package will be delivered.', 'package-delivered'],
    ['The house is being painted.', 'house-painted'],
    ['My car has been stolen!', 'car-stolen'],
    ['It was painted by Leonardo da Vinci.', 'da-vinci'],
    ['Tips are not included.', 'tips-not-included'],
    ['Credit cards are accepted.', 'credit-cards'],
    ['Spanish ___ in Mexico.', 'q-spanish'],
    ['The first iPhone ___ in 2007.', 'q-iphone'],
    ['Your order ___ tomorrow.', 'q-order'],
    ['My wallet has ___ stolen!', 'q-wallet'],
    ['Make it passive: “Someone cleans the office every night.”', 'q-make-passive'],
    ['Casual American English: He ___ fired last week.', 'q-got-fired'],
    ['The package was delivered yesterday.', 'package-yesterday'],
    ['Did you hear? The office is being remodeled next month.', 'office-1-amy'],
    ['Really? Who told you?', 'office-2'],
    ['It was announced in the meeting. New desks have already been ordered.', 'office-3-amy'],
    ['Where will we work?', 'office-4'],
    ['We’ll be moved to the third floor for two weeks.', 'office-5-amy'],
    ['Hi, I’m here to pick up my car. Has it been fixed yet?', 'repair-1-holly'],
    ['Almost. The brakes were replaced this morning.', 'repair-2'],
    ['Great! Was the oil changed too?', 'repair-3-holly'],
    ['Yes, that was done yesterday. Right now, the car is being washed.', 'repair-4'],
    ['Wow, thanks! How much do I owe you?', 'repair-5-holly'],
    ['The total is $200. Tax is included.', 'repair-6'],
    ['Are credit cards accepted?', 'repair-7-holly'],
    ['Of course. Your receipt will be emailed to you.', 'repair-8'],
    ['Perfect. I was told it would take a week, so this is great news!', 'repair-9-holly'],
    ['Glad to hear it. Your keys can be picked up at the front desk.', 'repair-10'],
  ]);

  // Adults · He Said That… (Reported Speech) — ElevenLabs voice "Roger" (Mia and Brianna in the dialogues: "Bella")
  add('audio/adults/reported-speech/', [
    ['She said she was tired.', 'said-tired'],
    ['He said he worked in Boston.', 'said-boston'],
    ['She said she was leaving.', 'said-leaving'],
    ['He said he had seen it.', 'said-seen-it'],
    ['She said she would call me.', 'said-call-me'],
    ['He said he could help.', 'said-could-help'],
    ['She asked if I was OK.', 'asked-if-ok'],
    ['He asked where I lived.', 'asked-where-lived'],
    ['She told me to sit down.', 'told-sit-down'],
    ['“I’m hungry.” → She said she ___ hungry.', 'q-hungry'],
    ['“I will help you.” → He said he ___ help me.', 'q-will-help'],
    ['She ___ me that she was moving to Denver.', 'q-told-denver'],
    ['He ___ that he liked the movie.', 'q-said-movie'],
    ['“Where do you work?” → She asked me…', 'q-where-work'],
    ['“Close the door.” → He told me…', 'q-close-door'],
    ['“Do you like coffee?” → She asked ___ I liked coffee.', 'q-like-coffee'],
    ['Did Jake call?', 'message-1-mia'],
    ['Yes. He said he was running late.', 'message-2'],
    ['Did he say why?', 'message-3-mia'],
    ['He said there was a lot of traffic on the highway. He asked if we could start without him.', 'message-4'],
    ['OK. Did he tell you when he’d get here?', 'message-5-mia'],
    ['He told me not to wait. He said he’d be here by eight.', 'message-6'],
    ['I just got a call from the company I interviewed with!', 'news-1-brianna'],
    ['Really? What did they say?', 'news-2'],
    ['The manager said she was very impressed with my experience.', 'news-3-brianna'],
    ['That’s great! Did she tell you when you could start?', 'news-4'],
    ['She asked if I could start on Monday.', 'news-5-brianna'],
    ['Wow, that’s fast. What did you tell her?', 'news-6'],
    ['I told her I needed to give my old job two weeks’ notice.', 'news-7-brianna'],
    ['Smart. Did she say that was OK?', 'news-8'],
    ['Yes. She said they would send me an offer letter tomorrow.', 'news-9-brianna'],
    ['Congratulations! I told you that you’d get it!', 'news-10'],
  ]);

  // Adults · Asking Questions (and Question Tags) — ElevenLabs voice "Roger" (Priya and Vanessa in the dialogues: "Bella")
  add('audio/adults/questions/', [
    ['Where do you work?', 'where-work'],
    ['What time did the meeting start?', 'meeting-start'],
    ['Who called you?', 'who-called-you'],
    ['Who did you call?', 'who-did-you-call'],
    ['How long have you lived here?', 'how-long-lived'],
    ['Do you know where the station is?', 'where-station'],
    ['It’s cold today, isn’t it?', 'cold-isnt-it'],
    ['You don’t eat meat, do you?', 'dont-eat-meat'],
    ['You’re from Ohio, right?', 'from-ohio'],
    ['Where ___ you live?', 'q-where-live'],
    ['What ___ she say?', 'q-what-say'],
    ['Someone called you, but you don’t know who. You ask:', 'q-someone-called'],
    ['It’s a beautiful day, ___?', 'q-beautiful-day'],
    ['You can swim, ___?', 'q-can-swim'],
    ['Which polite question is correct?', 'q-polite-correct'],
    ['How long have you worked here?', 'how-long-worked'],
    ['You just moved in, didn’t you?', 'neighbor-1'],
    ['Yes, last week. I’m Priya.', 'neighbor-2-priya'],
    ['Welcome! Where did you move from?', 'neighbor-3'],
    ['From Atlanta. Do you know where the nearest grocery store is?', 'neighbor-4-priya'],
    ['Sure, it’s two blocks away. You have a dog, don’t you?', 'neighbor-5'],
    ['I do! Who told you?', 'neighbor-6-priya'],
    ['I heard him barking. He’s cute, isn’t he?', 'neighbor-7'],
    ['You’re the new designer, aren’t you?', 'work-1-vanessa'],
    ['Yes, I am. I’m Trevor. Can you tell me where the break room is?', 'work-2'],
    ['Sure, it’s down the hall on the left. How long have you been in Chicago?', 'work-3-vanessa'],
    ['Only a month. Who usually orders lunch on Fridays?', 'work-4'],
    ['Our manager does. You like pizza, don’t you?', 'work-5-vanessa'],
    ['I love it! What time do people usually leave?', 'work-6'],
    ['Around 5:30. Do you know who your team leader is?', 'work-7-vanessa'],
    ['I think it’s Daniel, isn’t it?', 'work-8'],
    ['That’s right. He’s really nice. Let me know if you need anything, OK?', 'work-9-vanessa'],
    ['I hope so! Thanks for all your help.', 'work-10'],
  ]);

  // Adults · Enjoy Doing / Want to Do (-ing or to?) — ElevenLabs voice "Roger" (Erin and Leah in the dialogues: "Bella")
  add('audio/adults/ing-or-to/', [
    ['I enjoy cooking.', 'enjoy-cooking'],
    ['She finished writing the report.', 'finished-report'],
    ['Do you mind waiting?', 'mind-waiting'],
    ['He suggested going to the beach.', 'suggested-beach'],
    ['I want to learn Spanish.', 'want-spanish'],
    ['We decided to move to Florida.', 'decided-florida'],
    ['She promised to call.', 'promised-call'],
    ['I’m looking forward to seeing you.', 'forward-seeing'],
    ['I like swimming. / I like to swim.', 'like-swimming'],
    ['I stopped smoking.', 'stopped-smoking'],
    ['I enjoy ___ in the park.', 'q-enjoy-park'],
    ['We decided ___ a new car.', 'q-decided-car'],
    ['Would you mind ___ the window?', 'q-mind-window'],
    ['I’m looking forward to ___ you.', 'q-forward-you'],
    ['She’s really good at ___.', 'q-good-at'],
    ['“I stopped smoking.” means…', 'q-stopped-means'],
    ['Complete: Thanks for ___ (come)!', 'q-thanks-coming'],
    ['Do you want to go hiking on Saturday?', 'plans-1-erin'],
    ['I’d love to! I’ve been meaning to try that new trail.', 'plans-2'],
    ['Great. I suggest leaving early to avoid the heat.', 'plans-3-erin'],
    ['Good idea. I don’t mind getting up at six.', 'plans-4'],
    ['Perfect. Don’t forget to bring water!', 'plans-5-erin'],
    ['I won’t. I’m really looking forward to getting outside.', 'plans-6'],
    ['Have you decided to make any New Year’s resolutions?', 'resolutions-1-leah'],
    ['Yes. I want to stop eating so much junk food.', 'resolutions-2'],
    ['Good for you! I’m planning to start running in the mornings.', 'resolutions-3-leah'],
    ['Really? I thought you hated getting up early.', 'resolutions-4'],
    ['I do, but I’ve promised to try it for a month.', 'resolutions-5-leah'],
    ['I’d like to learn the guitar, too. I keep putting it off.', 'resolutions-6'],
    ['You should! My brother enjoys playing every weekend.', 'resolutions-7-leah'],
    ['Maybe he wouldn’t mind giving me a few lessons.', 'resolutions-8'],
    ['I’m sure he’d be happy to help. I’ll ask him.', 'resolutions-9-leah'],
    ['Thanks! I’m looking forward to getting started.', 'resolutions-10'],
  ]);

  // Adults · A, An, The (Articles) — ElevenLabs voice "Roger" (Zoe and Tessa in the dialogues: "Bella")
  add('audio/adults/articles/', [
    ['I have a dog.', 'have-a-dog'],
    ['The dog is very friendly.', 'dog-friendly'],
    ['She’s an engineer.', 'an-engineer'],
    ['an hour, a university', 'an-hour-university'],
    ['The sun is hot.', 'sun-hot'],
    ['I love music.', 'love-music'],
    ['Dogs are loyal.', 'dogs-loyal'],
    ['He’s in the hospital.', 'in-hospital'],
    ['I go to work by bus.', 'work-by-bus'],
    ['the United States', 'united-states'],
    ['I bought ___ umbrella.', 'q-bought-umbrella'],
    ['I bought an umbrella. ___ umbrella is red.', 'q-umbrella-red'],
    ['She’s ___ doctor.', 'q-doctor'],
    ['___ moon is beautiful tonight.', 'q-moon'],
    ['Talking about cats in general:', 'q-cats-general'],
    ['Which is American English?', 'q-which-american'],
    ['I visited ___ United States last year.', 'q-visited-us'],
    ['Which is correct?', 'q-which-is-correct'],
    ['I saw a great movie last night.', 'movie-1-zoe'],
    ['Oh yeah? What was the movie about?', 'movie-2'],
    ['It was about an astronaut who gets lost on the moon.', 'movie-3-zoe'],
    ['Sounds cool. Where did you see it?', 'movie-4'],
    ['At the theater on Main Street. It’s an hour long, so it’s perfect for a weeknight.', 'movie-5-zoe'],
    ['I’m thinking about getting a cat.', 'cat-1-tessa'],
    ['That’s a great idea! Do you want a kitten or an adult cat?', 'cat-2'],
    ['An adult cat, I think. Kittens need a lot of attention.', 'cat-3-tessa'],
    ['True. There’s an animal shelter near the library.', 'cat-4'],
    ['Is it the one on Oak Street?', 'cat-5-tessa'],
    ['Yes, that’s the one. My sister got a dog there last year.', 'cat-6'],
    ['What’s the dog like?', 'cat-7-tessa'],
    ['He’s a big, friendly golden retriever. The kids love him.', 'cat-8'],
    ['Cats are easier, though. I work long hours at the hospital.', 'cat-9-tessa'],
    ['Then an older cat is perfect. Let’s go on the weekend!', 'cat-10'],
  ]);

  // Adults · Everyday Phrasal Verbs — ElevenLabs voice "Roger" (Dana and Kayla in the dialogues: "Bella")
  add('audio/adults/phrasal-verbs/', [
    ['get up', 'get-up'],
    ['pick up', 'pick-up'],
    ['figure out', 'figure-out'],
    ['run out of', 'run-out-of'],
    ['look for', 'look-for'],
    ['find out', 'find-out'],
    ['turn off', 'turn-off'],
    ['fill out', 'fill-out'],
    ['check in', 'check-in'],
    ['hang out', 'hang-out'],
    ['give up', 'give-up'],
    ['show up', 'show-up'],
    ['We ran ___ of milk. Can you buy some?', 'q-ran-milk'],
    ['Can you pick me ___ at five?', 'q-pick-five'],
    ['American English: Please fill ___ this form.', 'q-fill-form'],
    ['“I can’t figure out this math problem.” “Figure out” means…', 'q-figure-means'],
    ['Don’t give ___! You can do it.', 'q-give-up'],
    ['call off', 'call-off'],
    ['put off', 'put-off'],
    ['cancel', 'cancel'],
    ['postpone', 'postpone'],
    ['discover', 'discover'],
    ['arrive', 'arrive'],
    ['Hey, we ran out of coffee.', 'roommates-1'],
    ['Again? I’ll pick some up on my way home.', 'roommates-2-dana'],
    ['Thanks. Did you find out about the apartment?', 'roommates-3'],
    ['Yeah, we need to fill out an application by Friday.', 'roommates-4-dana'],
    ['OK, let’s figure it out tonight. Want to hang out after?', 'roommates-5'],
    ['Sure! Let’s order pizza.', 'roommates-6-dana'],
    ['Thanks for showing up so early!', 'moving-1-kayla'],
    ['No problem. I got up at six. Where should I start?', 'moving-2'],
    ['Can you pick up those boxes and put them in the truck?', 'moving-3-kayla'],
    ['Sure. Did you figure out how to get the couch through the door?', 'moving-4'],
    ['Not yet. We might have to take the legs off.', 'moving-5-kayla'],
    ['Good idea. Oh no, I think we ran out of tape.', 'moving-6'],
    ['I’ll look for some in the kitchen.', 'moving-7-kayla'],
    ['Never mind, I found some! It was under this jacket.', 'moving-8'],
    ['Great. Let’s finish up and grab some lunch.', 'moving-9-kayla'],
    ['Sounds good. I’m not giving up until this truck is full!', 'moving-10'],
  ]);

  // Adults · The Person Who… (Relative Clauses) — ElevenLabs voice "Roger" (Maya and Nadia in the dialogues: "Bella")
  add('audio/adults/relative-clauses/', [
    ['who', 'who'],
    ['which', 'which'],
    ['that', 'that'],
    ['whose', 'whose'],
    ['where', 'where'],
    ['when', 'when'],
    ['The doctor ___ treated me was very patient.', 'q-doctor-treated'],
    ['This is the town ___ I grew up.', 'q-town-grew'],
    ['I have a friend ___ sister is a pilot.', 'q-friend-sister'],
    ['In which sentence can you leave out “that”?', 'q-leave-out-that'],
    ['The car that I bought is red.', 'car-bought-red'],
    ['Who’s the woman who’s talking to Sam?', 'party-1-maya'],
    ['That’s Rachel, the architect who designed the new library.', 'party-2'],
    ['The library that opened last month? It’s beautiful!', 'party-3-maya'],
    ['Yeah. Her husband, whose restaurant is on Main Street, is here too.', 'party-4'],
    ['Oh, the place where we had tacos? I love that place.', 'party-5-maya'],
    ['Hi! Are you the new neighbor who moved into 4B?', 'neighbor-1-nadia'],
    ['Yes, I’m Felix. I just moved here from Denver.', 'neighbor-2'],
    ['Welcome! I’m Nadia. Is there anything that you need?', 'neighbor-3-nadia'],
    ['Actually, do you know a store where I can buy groceries?', 'neighbor-4'],
    ['Sure. There’s a market on Pine Street that’s open until ten.', 'neighbor-5-nadia'],
    ['Great. And is there a gym that’s close to here?', 'neighbor-6'],
    ['Yes, the one my sister goes to is just around the corner.', 'neighbor-7-nadia'],
    ['Perfect. I also need a dentist whose office is nearby.', 'neighbor-8'],
    ['Dr. Lopez, who lives on the first floor, is a dentist!', 'neighbor-9-nadia'],
    ['Wow, this is a building where everyone is helpful!', 'neighbor-10'],
  ]);

  // Adults · Although, However, Despite (Linking Ideas) — ElevenLabs voice "Roger" (Hana in the dialogue: "Bella")
  add('audio/adults/linking-ideas/', [
    ['although', 'although'],
    ['however', 'however'],
    ['despite', 'despite'],
    ['because of', 'because-of'],
    ['so that', 'so-that'],
    ['unless', 'unless'],
    ['therefore', 'therefore'],
    ['in addition', 'in-addition'],
    ['___ it was late, she kept working.', 'q-late-working'],
    ['___ the traffic, we arrived on time.', 'q-traffic'],
    ['The flight was delayed ___ the snow.', 'q-flight-snow'],
    ['I’ll be there at six ___ my meeting runs late.', 'q-meeting-late'],
    ['She saved money ___ she could buy a car.', 'q-saved-car'],
    ['contrast', 'contrast'],
    ['result', 'result'],
    ['adding', 'adding'],
    ['purpose', 'purpose'],
    ['Are you still working from home, Diego?', 'home-1-hana'],
    ['Yes, although I go to the office on Fridays.', 'home-2'],
    ['Do you like it? I’d get lonely unless I had a pet.', 'home-3-hana'],
    ['I have a cat, which helps. However, I miss my coworkers.', 'home-4'],
    ['Despite that, you seem much happier these days.', 'home-5-hana'],
    ['I am. I don’t commute anymore, so I sleep an extra hour.', 'home-6'],
    ['Lucky you! My commute is getting longer because of the construction on Route 9.', 'home-7-hana'],
    ['You should ask your boss about remote days. In addition, you could ask for a later start.', 'home-8'],
    ['Good idea. I’ll ask tomorrow so that I can plan next month.', 'home-9-hana'],
    ['Let me know how it goes. Even though it’s scary, it’s worth asking!', 'home-10'],
  ]);

  // Adults · I Should Have… (Past Modals & Regrets) — ElevenLabs voice "Roger" (Tara and Rosa in the dialogues: "Bella")
  add('audio/adults/past-modals/', [
    ['should have + past participle', 'should-have'],
    ['could have + past participle', 'could-have'],
    ['might have + past participle', 'might-have'],
    ['must have + past participle', 'must-have'],
    ['can’t have + past participle', 'cant-have'],
    ['would have + past participle', 'would-have'],
    ['I failed the test. I ___ studied harder.', 'q-failed-test'],
    ['The lights are off. They ___ gone to bed.', 'q-lights-off'],
    ['If I had known, I ___ helped you.', 'q-had-known'],
    ['If she ___ the bus, she would have been on time.', 'q-missed-bus'],
    ['Which is correct in writing?', 'q-correct-writing'],
    ['“He can’t have seen us.” means…', 'q-cant-have-seen'],
    ['Complete: If we had left earlier, we wouldn’t have ___ (miss) the train.', 'q-left-earlier'],
    ['I missed my job interview this morning.', 'interview-1'],
    ['Oh no! What happened? You must have been so stressed.', 'interview-2-tara'],
    ['My alarm didn’t go off. I should have set two alarms.', 'interview-3'],
    ['You could have called them right away.', 'interview-4-tara'],
    ['I did. If I hadn’t called, they wouldn’t have given me a new time.', 'interview-5'],
    ['Great! So it all worked out.', 'interview-6-tara'],
    ['You look upset. What’s wrong?', 'birthday-1-rosa'],
    ['I forgot my brother’s birthday yesterday. I should have written it down.', 'birthday-2'],
    ['Oh no. He must have been disappointed.', 'birthday-3-rosa'],
    ['He was. He might have thought I didn’t care.', 'birthday-4'],
    ['You could have sent him a message last night.', 'birthday-5-rosa'],
    ['I know. If I had checked my calendar, I would have remembered.', 'birthday-6'],
    ['Well, he can’t have stayed angry for long. You two are close.', 'birthday-7-rosa'],
    ['True. I called him this morning and apologized.', 'birthday-8'],
    ['That was the right thing to do. Maybe take him to dinner?', 'birthday-9-rosa'],
    ['Great idea. I should’ve thought of that myself!', 'birthday-10'],
  ]);

  // Adults · Formal or Informal? (Choosing the Right Style) — ElevenLabs voice "Roger" (Lena in the dialogue: "Bella")
  add('audio/adults/formal-informal/', [
    ['Hey → Dear / Hello', 'hey-dear'],
    ['gonna → going to', 'gonna-going-to'],
    ['wanna → would like to', 'wanna-would-like-to'],
    ['get → receive / obtain', 'get-receive'],
    ['need → require', 'need-require'],
    ['help → assist', 'help-assist'],
    ['sorry → we apologize', 'sorry-apologize'],
    ['Thanks! → Thank you for…', 'thanks-thank-you'],
    ['ASAP → as soon as possible', 'asap'],
    ['Which is more formal?', 'q-more-formal'],
    ['Which greeting fits a job application email?', 'q-greeting-job'],
    ['Formal: We ___ for the inconvenience.', 'q-we-apologize'],
    ['Formal: The meeting has been ___ until Friday.', 'q-postponed'],
    ['Which closing is the most formal?', 'q-closing'],
    ['receive', 'receive'],
    ['assist', 'assist'],
    ['require', 'require'],
    ['Hey! Can’t make it tonight, sorry. Gonna be stuck at work. Rain check?', 'messages-friend'],
    ['Hello Ms. Carter, unfortunately I will not be able to attend this evening’s meeting. Could we reschedule for tomorrow? Thank you for understanding.', 'messages-manager'],
    ['What are you working on, Victor? You look stressed.', 'email-1-lena'],
    ['An email to a new client. Does this sound OK? “Hey, wanna meet next week?”', 'email-2'],
    ['Hmm, that’s too informal for someone you don’t know.', 'email-3-lena'],
    ['Really? I write like that to my coworkers all the time.', 'email-4'],
    ['That’s fine for coworkers. For a new client, start with “Dear Mr. Lee” or “Hello Mr. Lee.”', 'email-5-lena'],
    ['Got it. So instead of “wanna meet,” I should write “I would like to schedule a meeting”?', 'email-6'],
    ['Exactly. You could also ask, “Would you be available next Tuesday?”', 'email-7-lena'],
    ['Much better. Should I end with “Thanks!” or “Cheers”?', 'email-8'],
    ['Try “Thank you for your time,” and then “Best regards.”', 'email-9-lena'],
    ['Perfect. I’ll fix it before I hit send!', 'email-10'],
  ]);

  // Adults · Writing Emails That Work — ElevenLabs voice "Roger" (Ivy in the dialogue: "Bella")
  add('audio/adults/emails/', [
    ['Subject: Question about my order #48213', 'model-subject'],
    ['Hi Customer Service Team,', 'model-greeting'],
    ['I am writing about my order #48213, which arrived yesterday.', 'model-purpose'],
    ['Unfortunately, the jacket I received is a size large, but I ordered a medium. I have attached a photo of the label and my receipt.', 'model-details'],
    ['Could you please send me a medium, or tell me how to return the large one? I would prefer an exchange.', 'model-request'],
    ['Thank you for your help. I look forward to hearing from you.', 'model-ending'],
    ['Best regards, Daniel Kim (555) 214-7788', 'model-closing'],
    ['I am writing to…', 'i-am-writing-to'],
    ['I hope you are doing well.', 'i-hope-doing-well'],
    ['Please find attached…', 'please-find-attached'],
    ['Could you please…?', 'could-you-please'],
    ['Just following up on…', 'just-following-up'],
    ['I look forward to hearing from you.', 'look-forward'],
    ['Let me know if you have any questions.', 'let-me-know'],
    ['Best regards, / Sincerely,', 'best-regards'],
    ['Which subject line is best?', 'q-subject-line'],
    ['Where should your purpose go?', 'q-purpose'],
    ['Please find ___ my résumé.', 'q-find-attached'],
    ['I look forward to ___ from you.', 'q-look-forward'],
    ['American punctuation after a greeting:', 'q-punctuation'],
    ['I am writing to ask about the job.', 'order-writing-job'],
    ['Did you hear back from the company after your interview?', 'followup-1-ivy'],
    ['Not yet. It’s been a week. Should I just wait?', 'followup-2'],
    ['No, send a short follow-up email. It shows you’re still interested.', 'followup-3-ivy'],
    ['OK. What should the subject line say?', 'followup-4'],
    ['Be specific. Try “Following up: Marketing Assistant interview on May 12.”', 'followup-5-ivy'],
    ['Good. Then I’ll start with “Dear Ms. Rivera, I hope you are doing well.”', 'followup-6'],
    ['Perfect. Then say, “Just following up on my interview last Tuesday.”', 'followup-7-ivy'],
    ['Should I ask when they’ll decide?', 'followup-8'],
    ['Yes, politely: “Could you please let me know about the next steps?”', 'followup-9-ivy'],
    ['Great. I’ll end with “I look forward to hearing from you. Best regards.”', 'followup-10'],
  ]);

  // Adults · Paragraphs & Essays — ElevenLabs voice "Roger" (Hazel in the dialogue: "Bella")
  add('audio/adults/paragraphs-essays/', [
    ['Public libraries are one of the most useful places in an American town.', 'model-topic'],
    ['First, they are free, so anyone can borrow books, movies and even laptops.', 'model-support-1'],
    ['Second, many libraries offer English classes, job help and story time for kids.', 'model-support-2'],
    ['For example, my local library helped me write my first résumé.', 'model-example'],
    ['For these reasons, everyone should get a library card.', 'model-concluding'],
    ['First, / Second, / Finally,', 'first-second-finally'],
    ['For example,', 'for-example'],
    ['Another reason is', 'another-reason'],
    ['On the other hand,', 'on-the-other-hand'],
    ['In conclusion,', 'in-conclusion'],
    ['thesis', 'thesis'],
    ['What is a topic sentence?', 'q-topic-sentence'],
    ['Where is the thesis in a five-paragraph essay?', 'q-thesis-where'],
    ['___, cities should build more bike lanes because they are safe, cheap and healthy.', 'q-bike-lanes'],
    ['For example, I walk to work every day.', 'order-walk-to-work'],
    ['Which sentence does NOT belong in a paragraph about healthy breakfasts?', 'q-not-belong'],
    ['hook + thesis', 'hook-thesis'],
    ['one reason + details', 'one-reason-details'],
    ['restate the main idea', 'restate-main-idea'],
    ['makes a point real', 'makes-point-real'],
    ['How’s your essay going? It’s due on Friday, right?', 'essay-1-hazel'],
    ['Slowly. The topic is “Should high school start later?” I don’t know where to begin.', 'essay-2'],
    ['Start with your thesis. What’s your main idea?', 'essay-3-hazel'],
    ['I think school should start later, because teenagers need more sleep.', 'essay-4'],
    ['Good. That’s one reason. Can you think of two more?', 'essay-5-hazel'],
    ['Students would get better grades, and there would be fewer car accidents in the morning.', 'essay-6'],
    ['Great! That’s three body paragraphs. Use one reason in each.', 'essay-7-hazel'],
    ['And I need an example for each reason, right?', 'essay-8'],
    ['Yes. Then finish with “In conclusion,” and restate your thesis in new words.', 'essay-9-hazel'],
    ['That sounds much easier now. Thanks for the help!', 'essay-10'],
  ]);

  // Adults · Sounding American: Stress & Rhythm — ElevenLabs voice "Roger" (Nora in the dialogue: "Bella")
  add('audio/adults/stress-rhythm/', [
    ['banana', 'banana'],
    ['photograph', 'photograph'],
    ['photographer', 'photographer'],
    ['hotel', 'hotel'],
    ['record (noun)', 'record-noun'],
    ['record (verb)', 'record-verb'],
    ['Thanksgiving', 'thanksgiving'],
    ['water', 'water'],
    ['better', 'better'],
    ['Where is the stress in “banana”?', 'q-banana'],
    ['“Please re-CORD the meeting.” Here “record” is a…', 'q-record-meeting'],
    ['Where is the stress in “information”?', 'q-information'],
    ['fifteen', 'fifteen'],
    ['forty', 'forty'],
    ['In American English, the T in “water” often sounds like…', 'q-water-t'],
    ['Which words are stressed in “I NEED to CALL my MOM”?', 'q-stressed-words'],
    ['I want to go to the beach on Saturday.', 'say-beach'],
    ['Hi! I’d like fifteen T-shirts for my team, please.', 'tshirts-1-nora'],
    ['Sorry, did you say fifty? Five-zero?', 'tshirts-2'],
    ['No, fif-TEEN — one-five. The stress is at the end.', 'tshirts-3-nora'],
    ['Got it, fifteen. Can you pick them up on Thursday?', 'tshirts-4'],
    ['I CAN’T come on Thursday, but I can come on Saturday.', 'tshirts-5-nora'],
    ['Saturday is better for us, too. We’re open until noon.', 'tshirts-6'],
    ['Great. Can I also get a water bottle with our logo?', 'tshirts-7-nora'],
    ['Sure. Just send us a photo of the logo, and we’ll print it.', 'tshirts-8'],
    ['Perfect. I’ll send it this afternoon. Thanks a lot!', 'tshirts-9-nora'],
    ['You’re welcome. See you on Saturday!', 'tshirts-10'],
  ]);

  // Adults · American Idioms & Expressions — ElevenLabs voice "Roger" (Kim and Iris in the dialogues: "Bella")
  add('audio/adults/idioms/', [
    ['a piece of cake', 'piece-of-cake'],
    ['break the ice', 'break-the-ice'],
    ['hit the books', 'hit-the-books'],
    ['under the weather', 'under-the-weather'],
    ['call it a day', 'call-it-a-day'],
    ['on the same page', 'same-page'],
    ['a ballpark figure', 'ballpark-figure'],
    ['touch base', 'touch-base'],
    ['cost an arm and a leg', 'arm-and-leg'],
    ['once in a blue moon', 'blue-moon'],
    ['the ball is in your court', 'ball-in-court'],
    ['hang in there', 'hang-in-there'],
    ['How was the presentation? Was it a piece of cake?', 'office-1-kim'],
    ['Not really. I was under the weather, but I hung in there.', 'office-2'],
    ['Good for you! Did the client give you a ballpark figure?', 'office-3-kim'],
    ['Yes, around fifty thousand. Now the ball is in their court.', 'office-4'],
    ['Great. Let’s touch base tomorrow and call it a day.', 'office-5-kim'],
    ['“The quiz was a piece of cake.” The quiz was…', 'q-quiz-cake'],
    ['“I’m under the weather.” I feel…', 'q-under-weather'],
    ['It’s late. Let’s call it a ___.', 'q-call-it-a'],
    ['That new phone costs an arm and a ___!', 'q-arm-and-a'],
    ['study hard', 'study-hard'],
    ['very rarely', 'very-rarely'],
    ['start talking', 'start-talking'],
    ['agree', 'agree'],
    ['Which is NOT a good place for many idioms?', 'q-not-good-place'],
    ['Hey, you look tired. Are you OK?', 'week-1-iris'],
    ['I’m a little under the weather, and I have to hit the books for my exam on Friday.', 'week-2'],
    ['Hang in there! Is the class hard?', 'week-3-iris'],
    ['The first part was a piece of cake, but the math part is really tough.', 'week-4'],
    ['My roommate is great at math. Do you want me to ask her to help you?', 'week-5-iris'],
    ['That would be amazing! But tutors cost an arm and a leg.', 'week-6'],
    ['Don’t worry, she’ll do it for free. Just buy her a coffee.', 'week-7-iris'],
    ['Deal! Can you send me her number? I’ll touch base with her tonight.', 'week-8'],
    ['Sure. Now go home and get some rest. Let’s call it a day.', 'week-9-iris'],
    ['Thanks, Iris. I owe you one!', 'week-10'],
  ]);

  // Adults · Job Interviews — ElevenLabs voice "Roger" (Ms. Reed and Sloane in the dialogues: "Bella")
  add('audio/adults/job-interviews/', [
    ['résumé', 'resume'],
    ['cover letter', 'cover-letter'],
    ['job opening', 'job-opening'],
    ['apply for', 'apply-for'],
    ['strengths', 'strengths'],
    ['weakness', 'weakness'],
    ['teamwork', 'teamwork'],
    ['deadline', 'deadline'],
    ['salary range', 'salary-range'],
    ['benefits', 'benefits'],
    ['hire', 'hire'],
    ['follow up', 'follow-up'],
    ['Thanks for coming in. So, tell me about yourself.', 'job-1-reed'],
    ['Sure. I’m a customer service specialist with five years of experience in retail and online support.', 'job-2'],
    ['Can you tell me about a time you solved a difficult problem?', 'job-3-reed'],
    ['Last year our online orders were arriving late. I created a simple tracking sheet, and complaints went down by thirty percent.', 'job-4'],
    ['Impressive. Do you have any questions for me?', 'job-5-reed'],
    ['Yes. What would success look like in the first ninety days?', 'job-6'],
    ['In the U.S., the document with your work history is usually called a…', 'q-resume'],
    ['The “R” in STAR means…', 'q-star-r'],
    ['I’m writing to apply ___ the marketing position.', 'q-apply-for'],
    ['“What is your weakness?” Which answer is best?', 'q-weakness'],
    ['When should you send a thank-you email after an interview?', 'q-thank-you'],
    ['give someone a job', 'give-job'],
    ['time to finish', 'time-to-finish'],
    ['insurance and PTO', 'insurance-pto'],
    ['contact again', 'contact-again'],
    ['I have five years of experience in sales.', 'order-five-years'],
    ['Hi Malik, this is Sloane from Brightway. Do you have a minute?', 'offer-1-sloane'],
    ['Of course! Thanks for calling. I sent you a thank-you email yesterday.', 'offer-2'],
    ['We got it, thank you. I have good news. The team would like to hire you.', 'offer-3-sloane'],
    ['That’s wonderful! I’m really excited about this position.', 'offer-4'],
    ['The salary range for this job is $60,000 to $65,000 a year.', 'offer-5-sloane'],
    ['That sounds good. Could you tell me a little about the benefits?', 'offer-6'],
    ['Sure. You get health insurance, two weeks of PTO and a retirement plan.', 'offer-7-sloane'],
    ['Great. When would you like me to start?', 'offer-8'],
    ['How about Monday, June 2? I’ll email you the offer letter today.', 'offer-9-sloane'],
    ['Perfect. Thank you so much. I’m looking forward to working with you!', 'offer-10'],
  ]);

  // Adults · Small Talk & Meetings — ElevenLabs voice "Roger" (Lisa, Carla and Gloria in the dialogues: "Bella")
  add('audio/adults/small-talk-meetings/', [
    ['agenda', 'agenda'],
    ['Let’s get started.', 'get-started'],
    ['action item', 'action-item'],
    ['Can I jump in?', 'jump-in'],
    ['Let’s circle back to that.', 'circle-back'],
    ['to sum up', 'to-sum-up'],
    ['follow-up email', 'follow-up-email'],
    ['How was your weekend?', 'weekend'],
    ['Any plans for the holiday?', 'holiday-plans'],
    ['Morning, everyone! How was your weekend?', 'meet-1-lisa'],
    ['Pretty good, thanks. I finally watched the game. How about you?', 'meet-2'],
    ['Nice and quiet. Okay, let’s get started. The first item on the agenda is the new website.', 'meet-3-lisa'],
    ['Can I jump in? The designer needs our feedback by Wednesday.', 'meet-4-carla'],
    ['Good point. Dev, can you take that action item?', 'meet-5-lisa'],
    ['Sure, I’ll send everyone a follow-up email this afternoon.', 'meet-6'],
    ['Which is a safe small-talk question at work?', 'q-safe-question'],
    ['“Let’s circle back to that” means…', 'q-circle-back'],
    ['The first item on the ___ is the budget.', 'q-agenda'],
    ['How can you politely interrupt in a meeting?', 'q-interrupt'],
    ['beginning', 'beginning'],
    ['next topic', 'next-topic'],
    ['end', 'end'],
    ['task after', 'task-after'],
    ['I’ll send a follow-up email this afternoon.', 'order-follow-up'],
    ['Hi Simon! Any plans for the holiday?', 'coffee-1-gloria'],
    ['Yes, I’m driving to Denver to see my parents. How about you?', 'coffee-2'],
    ['Just relaxing at home. Oh, it’s ten o’clock. Let’s get started.', 'coffee-3-gloria'],
    ['Sure. What’s first on the agenda?', 'coffee-4'],
    ['The holiday sales report. Can you give us a quick update?', 'coffee-5-gloria'],
    ['Sales are up five percent this month, mostly online.', 'coffee-6'],
    ['Great news! Let’s circle back to the ad budget next week.', 'coffee-7-gloria'],
    ['Sounds good. Who will take the action item for the report?', 'coffee-8'],
    ['I will. So, to sum up: sales are up, and I’ll send the report on Friday.', 'coffee-9-gloria'],
    ['Perfect. Let’s touch base again on Monday. Have a great holiday!', 'coffee-10'],
  ]);

  // Adults · Phone & Video Calls at Work — ElevenLabs voice "Roger" (Ana and Wendy in the dialogues: "Bella")
  add('audio/adults/work-calls/', [
    ['This is Ana from Brightline.', 'this-is-ana'],
    ['May I speak with…?', 'may-i-speak'],
    ['Could you hold, please?', 'hold-please'],
    ['leave a message', 'leave-message'],
    ['call back', 'call-back'],
    ['You’re on mute.', 'on-mute'],
    ['You’re breaking up.', 'breaking-up'],
    ['Can you see my screen?', 'see-screen'],
    ['Could you repeat that?', 'repeat-that'],
    ['Let me spell that.', 'spell-that'],
    ['Hi, Ana! Can you hear me okay?', 'vcall-1'],
    ['Hi, Sam. Sorry, you’re breaking up a little. Could you repeat that?', 'vcall-2-ana'],
    ['Sure. I said, can you hear me now?', 'vcall-3'],
    ['Yes, much better. I’m going to share my screen. Can you see it?', 'vcall-4-ana'],
    ['Yes, I can see the report. Oh, wait — you’re on mute!', 'vcall-5'],
    ['Oops! Thanks. Okay, let’s look at page two.', 'vcall-6-ana'],
    ['How do you say who you are on the phone?', 'q-who-you-are'],
    ['On a video call, nobody can hear you. Someone says…', 'q-nobody-hear'],
    ['Could you ___ that, please? I didn’t catch it.', 'q-repeat'],
    ['What should a voicemail end with?', 'q-voicemail-end'],
    ['please wait', 'please-wait'],
    ['call again later', 'call-again-later'],
    ['bad connection', 'bad-connection'],
    ['ask for someone', 'ask-for-someone'],
    ['I’ll call you back in ten minutes.', 'order-call-back'],
    ['Good morning, Northfield Supply. This is Wendy. How can I help you?', 'msg-1-wendy'],
    ['Hi, this is Hector Ruiz from Bayside Foods. May I speak with Mr. Cho, please?', 'msg-2'],
    ['Could you hold, please? I’ll check if he’s available.', 'msg-3-wendy'],
    ['Sure, no problem.', 'msg-4'],
    ['I’m sorry, he’s in a meeting right now. Would you like to leave a message?', 'msg-5-wendy'],
    ['Yes, please. Could you ask him to call me back this afternoon?', 'msg-6'],
    ['Of course. Could you spell your last name for me?', 'msg-7-wendy'],
    ['Sure. It’s Ruiz: R as in Romeo, U as in Uniform, I as in India, Z as in Zebra.', 'msg-8'],
    ['Thank you. And what’s the best number to reach you?', 'msg-9-wendy'],
    ['It’s 555-0187. Again, that’s 555-0187. Thanks so much!', 'msg-10'],
  ]);

  // Adults · Giving a Presentation — ElevenLabs voice "Roger" (Priya and Fiona in the dialogues: "Bella")
  add('audio/adults/presentations/', [
    ['Today I’m going to talk about…', 'talk-about'],
    ['I’ve divided my talk into three parts.', 'three-parts'],
    ['First,… Next,… Finally,…', 'first-next-finally'],
    ['Let’s move on to…', 'move-on-to'],
    ['As you can see on this slide,…', 'on-this-slide'],
    ['The chart shows a sharp increase.', 'sharp-increase'],
    ['Sales dropped slightly.', 'dropped-slightly'],
    ['Are there any questions?', 'any-questions'],
    ['That’s a great question.', 'great-question'],
    ['Good morning! Today I’m going to talk about our sales this quarter.', 'qtr-1-priya'],
    ['As you can see on this slide, sales rose sharply in March, by about fifteen percent.', 'qtr-2-priya'],
    ['Let’s move on to costs. Costs stayed the same, so our profit grew.', 'qtr-3-priya'],
    ['In conclusion, it was a strong quarter. Are there any questions?', 'qtr-4-priya'],
    ['Yes. Why did sales go up in March?', 'qtr-5'],
    ['That’s a great question. Mostly because of our spring promotion.', 'qtr-6-priya'],
    ['Which phrase starts a presentation?', 'q-starts'],
    ['“Sales rose sharply” means sales…', 'q-rose-sharply'],
    ['Costs ___ slightly in April, from $10,000 to $9,800.', 'q-costs'],
    ['You don’t know the answer to a question. Say…', 'q-dont-know'],
    ['up', 'up'],
    ['down', 'down'],
    ['no change', 'no-change'],
    ['a lot', 'a-lot'],
    ['Let’s move on to the next slide.', 'order-next-slide'],
    ['Hi Colin! Are you ready for your presentation tomorrow?', 'practice-1-fiona'],
    ['Almost. Can I practice the opening with you?', 'practice-2'],
    ['Sure. Go ahead, I’m listening.', 'practice-3-fiona'],
    ['Good morning, everyone. Today I’m going to talk about our new app. I’ve divided my talk into three parts.', 'practice-4'],
    ['Great start! Clear and friendly. What’s on your first slide?', 'practice-5-fiona'],
    ['A chart. It shows that downloads rose steadily from January to June.', 'practice-6'],
    ['Nice. And what happened after June?', 'practice-7-fiona'],
    ['Downloads leveled off in July, then dropped slightly in August.', 'practice-8'],
    ['Good. Don’t forget to say “In conclusion” at the end and ask for questions.', 'practice-9-fiona'],
    ['Thanks, Fiona! If I don’t know an answer, I’ll say, “Let me check and get back to you.”', 'practice-10'],
  ]);

  // Adults · Polite Requests, Disagreeing & Negotiating — ElevenLabs voice "Roger" (the Seller and Helena in the dialogues: "Bella")
  add('audio/adults/polite-negotiating/', [
    ['Would you mind…?', 'would-you-mind'],
    ['I was wondering if…', 'wondering-if'],
    ['I see your point, but…', 'see-your-point'],
    ['I’m not sure I agree.', 'not-sure-agree'],
    ['That might be difficult.', 'might-be-difficult'],
    ['What if we…?', 'what-if-we'],
    ['compromise', 'compromise'],
    ['meet halfway', 'meet-halfway'],
    ['a win-win', 'win-win'],
    ['It’s a deal.', 'its-a-deal'],
    ['We like your product, but I was wondering if there’s any flexibility on the price.', 'price-1'],
    ['I see your point. Our price is fifty dollars per unit.', 'price-2-seller'],
    ['That might be difficult for our budget. What if we order five hundred units?', 'price-3'],
    ['For five hundred, we could meet halfway at forty-five dollars.', 'price-4-seller'],
    ['That sounds like a win-win. Would you mind putting that in writing?', 'price-5'],
    ['Not at all. It’s a deal!', 'price-6-seller'],
    ['Which request is the most polite?', 'q-most-polite'],
    ['Would you mind ___ the door?', 'q-mind-door'],
    ['“Would you mind helping me?” — “Not at all.” This means…', 'q-not-at-all'],
    ['Choose the softest way to disagree.', 'q-softest'],
    ['agree on the middle', 'agree-middle'],
    ['good for both', 'good-for-both'],
    ['we agree', 'we-agree'],
    ['a polite no', 'polite-no'],
    ['I was wondering if we could meet tomorrow.', 'order-meet-tomorrow'],
    ['Hi Wade, I was wondering if you could finish the design by Friday.', 'deadline-1-helena'],
    ['I see your point, but that might be difficult. I have two other projects this week.', 'deadline-2'],
    ['I understand. Would you mind sending me the first part on Friday, then?', 'deadline-3-helena'],
    ['Not at all. What if I send the rest next Wednesday?', 'deadline-4'],
    ['Hmm, I’m not sure the client will agree to Wednesday. Could we meet halfway, on Monday?', 'deadline-5-helena'],
    ['Monday works if someone can help me with the pictures.', 'deadline-6'],
    ['Good idea. I’ll ask the team to help you.', 'deadline-7-helena'],
    ['Great. Then you get it sooner, and I don’t have to work all weekend.', 'deadline-8'],
    ['That’s a win-win. So, the first part on Friday and the rest on Monday?', 'deadline-9-helena'],
    ['Yes. It’s a deal!', 'deadline-10'],
  ]);

  /* Kids · praise in kids practice (exercises.js PRAISE list and the results message) — ElevenLabs kids voice "Emma". */
  add('audio/kids/common/', [
    ['Great job!', 'great-job'],
    ['Awesome!', 'awesome'],
    ['You got it!', 'you-got-it'],
    ['Super!', 'super'],
    ['Way to go!', 'way-to-go'],
    ['Excellent!', 'excellent'],
    ['Fantastic!', 'fantastic'],
    ['Perfect! You are a superstar!', 'result-perfect'],
    ['Great work! Almost perfect!', 'result-great'],
    ['Good try! Practice makes perfect.', 'result-good-try'],
  ]);

  /* Kids · Colors — ElevenLabs kids voice "Emma". card-<color> is the word card ("red. The apple is red.");
     <color>.mp3 is the word alone (practice games). */
  add('audio/kids/colors/', [
    ['red. The apple is red.', 'card-red'],
    ['orange. The orange is orange.', 'card-orange'],
    ['yellow. The banana is yellow.', 'card-yellow'],
    ['green. The frog is green.', 'card-green'],
    ['blue. The sky is blue.', 'card-blue'],
    ['purple. The grapes are purple.', 'card-purple'],
    ['brown. The bear is brown.', 'card-brown'],
    ['black. The cat is black.', 'card-black'],
    ['white. The snow is white.', 'card-white'],
    ['red', 'red'],
    ['orange', 'orange'],
    ['yellow', 'yellow'],
    ['green', 'green'],
    ['blue', 'blue'],
    ['purple', 'purple'],
    ['brown', 'brown'],
    ['black', 'black'],
    ['white', 'white'],
    ['The banana is ___.', 'q-banana-blank'],
    ['The frog is ___.', 'q-frog-blank'],
    ['My favorite color is blue', 'my-favorite-color'],
    // Sing Along
    ['Red and yellow, green and blue,', 'song-1'],
    ['I can see the colors, how about you?', 'song-2'],
    ['Purple, orange, black and white,', 'song-3'],
    ['Colors, colors, shining bright!', 'song-4'],
  ]);

  /* Kids · Numbers 1–10 — ElevenLabs kids voice "Emma". card-<n> is the word card ("one. One sun.");
     <n>.mp3 is the number word alone (listening games, match). */
  add('audio/kids/numbers/', [
    ['one. One sun.', 'card-one'],
    ['two. Two eyes.', 'card-two'],
    ['three. Three apples.', 'card-three'],
    ['four. Four ducks.', 'card-four'],
    ['five. Five fingers.', 'card-five'],
    ['six. Six stars.', 'card-six'],
    ['seven. Seven days in a week.', 'card-seven'],
    ['eight. Eight arms on an octopus.', 'card-eight'],
    ['nine. Nine balloons.', 'card-nine'],
    ['ten. Ten toes.', 'card-ten'],
    ['one', 'one'],
    ['two', 'two'],
    ['three', 'three'],
    ['four', 'four'],
    ['five', 'five'],
    ['six', 'six'],
    ['seven', 'seven'],
    ['eight', 'eight'],
    ['nine', 'nine'],
    ['ten', 'ten'],
    ['How many?', 'q-how-many'],
    ['one, two, three, ___', 'q-one-two-three'],
    ['2 + 2 = ?', 'q-two-plus-two'],
  ]);

  /* Kids · Animals — ElevenLabs kids voice "Emma". card-<animal> is the word card; <animal>.mp3 the word alone;
     sound-<x>.mp3 the animal sounds in the match exercise. */
  add('audio/kids/animals/', [
    ['dog. A dog says “woof woof!”', 'card-dog'],
    ['cat. A cat says “meow!”', 'card-cat'],
    ['cow. A cow says “moo!”', 'card-cow'],
    ['pig. A pig says “oink oink!”', 'card-pig'],
    ['duck. A duck says “quack quack!”', 'card-duck'],
    ['horse. A horse says “neigh!”', 'card-horse'],
    ['frog. A frog says “ribbit!”', 'card-frog'],
    ['lion. A lion says “roar!”', 'card-lion'],
    ['monkey. A monkey says “ooh ooh ah ah!”', 'card-monkey'],
    ['bird. A bird says “tweet tweet!”', 'card-bird'],
    ['dog', 'dog'],
    ['cat', 'cat'],
    ['cow', 'cow'],
    ['pig', 'pig'],
    ['duck', 'duck'],
    ['horse', 'horse'],
    ['frog', 'frog'],
    ['lion', 'lion'],
    ['monkey', 'monkey'],
    ['bird', 'bird'],
    ['woof', 'sound-woof'],
    ['meow', 'sound-meow'],
    ['oink', 'sound-oink'],
    ['ribbit', 'sound-ribbit'],
    ['Which animal says “moo”?', 'q-moo'],
    ['A duck says “___!”', 'q-duck-blank'],
    ['Choose the right word: ___ elephant', 'q-elephant'],
    ['I like dogs', 'order-i-like-dogs'],
  ]);

  /* Kids · Hello & Goodbye — ElevenLabs kids voice "Emma"; Max's lines in "Zara Meets Max" (meet-*-max): "Josh". */
  add('audio/kids/hello/', [
    ['hello. Hello! Hi!', 'card-hello'],
    ['good morning. Good morning, Mom!', 'card-good-morning'],
    ['good afternoon. Good afternoon, Mr. Smith!', 'card-good-afternoon'],
    ['good night. Good night! Sleep tight!', 'card-good-night'],
    ['goodbye. Goodbye! See you later!', 'card-goodbye'],
    ['please. Can I have a cookie, please?', 'card-please'],
    ['thank you. Thank you for the gift!', 'card-thank-you'],
    ['sorry. I’m sorry!', 'card-sorry'],
    ['hello', 'hello'],
    ['good morning', 'good-morning'],
    ['good afternoon', 'good-afternoon'],
    ['good night', 'good-night'],
    ['goodbye', 'goodbye'],
    ['please', 'please'],
    ['thank you', 'thank-you'],
    ['sorry', 'sorry'],
    ['Hi! I’m Zara. What’s your name?', 'meet-1-zara'],
    ['Hi, Zara! My name is Max.', 'meet-2-max'],
    ['Nice to meet you, Max! How are you?', 'meet-3-zara'],
    ['I’m great, thanks! How are you?', 'meet-4-max'],
    ['I’m good! See you later!', 'meet-5-zara'],
    ['Bye, Zara!', 'meet-6-max'],
    ['It is morning. What do you say?', 'q-morning'],
    ['Your friend gives you a gift. You say…', 'q-gift'],
    ['Nice to ___ you!', 'q-nice-to-blank'],
    ['My name is Max', 'order-my-name'],
    ['How are you?', 'order-how-are-you'],
  ]);

  /* Kids · My Family — ElevenLabs kids voice "Emma". */
  add('audio/kids/family/', [
    ['mom. This is my mom.', 'card-mom'],
    ['dad. This is my dad.', 'card-dad'],
    ['sister. She is my sister.', 'card-sister'],
    ['brother. He is my brother.', 'card-brother'],
    ['baby. The baby is cute.', 'card-baby'],
    ['grandma. I love my grandma.', 'card-grandma'],
    ['grandpa. My grandpa is funny.', 'card-grandpa'],
    ['family. I love my family!', 'card-family'],
    ['mom', 'mom'],
    ['dad', 'dad'],
    ['sister', 'sister'],
    ['brother', 'brother'],
    ['baby', 'baby'],
    ['grandma', 'grandma'],
    ['grandpa', 'grandpa'],
    ['family', 'family'],
    ['Your mom’s mom is your…', 'q-moms-mom'],
    ['___ is my brother.', 'q-he-brother'],
    ['___ is my sister.', 'q-she-sister'],
    ['I love my family', 'order-love-family'],
  ]);

  /* Kids · Yummy Food — ElevenLabs kids voice "Emma". The questions with a picture
     ("In American English, 🍪 is a…") are read as "…this is a…" / "…these are…". */
  add('audio/kids/food/', [
    ['apple. I like apples.', 'card-apple'],
    ['banana. Monkeys like bananas.', 'card-banana'],
    ['pizza. Pizza is yummy!', 'card-pizza'],
    ['cookie. Can I have a cookie, please?', 'card-cookie'],
    ['pancakes. I eat pancakes for breakfast.', 'card-pancakes'],
    ['French fries. I like French fries.', 'card-french-fries'],
    ['sandwich. This is my sandwich.', 'card-sandwich'],
    ['milk. I drink milk.', 'card-milk'],
    ['juice. Apple juice, please!', 'card-juice'],
    ['candy. Don’t eat too much candy!', 'card-candy'],
    ['apple', 'apple'],
    ['pizza', 'pizza'],
    ['pancakes', 'pancakes'],
    ['sandwich', 'sandwich'],
    ['milk', 'milk'],
    ['juice', 'juice'],
    ['candy', 'candy'],
    ['In American English, is a…', 'q-cookie'],
    ['In American English, are…', 'q-fries'],
    ['I ___ pizza.', 'q-i-blank-pizza'],
    ['Can I have milk, please?', 'order-milk-please'],
  ]);
  // "banana", "cookie" and "French fries" are also adult clips (Roger): kids pages get Emma's.
  add('audio/kids/food/', [
    ['banana', 'banana'],
    ['cookie', 'cookie'],
    ['French fries', 'french-fries'],
  ], { kids: true });

  /* Kids · Shapes — ElevenLabs kids voice "Emma". */
  add('audio/kids/shapes/', [
    ['circle. A ball is a circle.', 'card-circle'],
    ['square. A window can be a square.', 'card-square'],
    ['triangle. A slice of pizza is a triangle.', 'card-triangle'],
    ['rectangle. A door is a rectangle.', 'card-rectangle'],
    ['oval. An egg is an oval.', 'card-oval'],
    ['star. I see a star in the sky.', 'card-star'],
    ['heart. I love you!', 'card-heart'],
    ['diamond. A kite can be a diamond.', 'card-diamond'],
    ['circle', 'circle'],
    ['square', 'square'],
    ['triangle', 'triangle'],
    ['rectangle', 'rectangle'],
    ['oval', 'oval'],
    ['star', 'star'],
    ['heart', 'heart'],
    ['diamond', 'diamond'],
    ['A slice of pizza looks like a…', 'q-pizza-slice'],
    ['A ball is a…', 'q-ball'],
    ['A door is a…', 'q-door'],
    ['An egg is an oval', 'order-egg-oval'],
  ]);

  /* Kids · Dino Opposites — ElevenLabs kids voice "Emma". */
  add('audio/kids/opposites/', [
    ['big. The dinosaur is big.', 'card-big'],
    ['small. The chick is small.', 'card-small'],
    ['tall. The giraffe is tall.', 'card-tall'],
    ['short. The penguin is short.', 'card-short'],
    ['fast. The cheetah is fast.', 'card-fast'],
    ['slow. The turtle is slow.', 'card-slow'],
    ['hot. The fire is hot.', 'card-hot'],
    ['cold. The ice is cold.', 'card-cold'],
    ['happy. I am happy!', 'card-happy'],
    ['sad. He is sad.', 'card-sad'],
    ['big', 'big'],
    ['small', 'small'],
    ['tall', 'tall'],
    ['short', 'short'],
    ['fast', 'fast'],
    ['slow', 'slow'],
    ['hot', 'hot'],
    ['cold', 'cold'],
    ['happy', 'happy'],
    ['sad', 'sad'],
    ['The opposite of tall is…', 'q-opposite-tall'],
    ['The turtle is ___.', 'q-turtle-blank'],
    ['The dinosaur is big', 'order-dinosaur-big'],
  ]);

  /* Kids · Phonics: Short Vowels — ElevenLabs kids voice "Emma". The cards are read
     "Cat. Short A… as in cat."; the chant's vowel sounds were prompted as aa / eh / ih / ah / uh.
     "cat", "pig" and "dog" reuse the Animals clips. */
  add('audio/kids/short-vowels/', [
    ['cat. short a — a as in cat', 'card-cat'],
    ['hat. short a — a as in hat', 'card-hat'],
    ['bed. short e — e as in bed', 'card-bed'],
    ['hen. short e — e as in hen', 'card-hen'],
    ['pig. short i — i as in pig', 'card-pig'],
    ['fish. short i — i as in fish', 'card-fish'],
    ['dog. short o — o as in dog', 'card-dog'],
    ['box. short o — o as in box', 'card-box'],
    ['sun. short u — u as in sun', 'card-sun'],
    ['bus. short u — u as in bus', 'card-bus'],
    ['hat', 'hat'],
    ['bed', 'bed'],
    ['hen', 'hen'],
    ['fish', 'fish'],
    ['box', 'box'],
    ['sun', 'sun'],
    ['bus', 'bus'],
    ['c _ t — Which vowel is missing?', 'q-c-t'],
    ['p _ g — Which vowel is missing?', 'q-p-g'],
    ['s _ n — Which vowel is missing?', 'q-s-n'],
    ['A is for cat, a, a, a!', 'chant-1'],
    ['E is for bed, e, e, e!', 'chant-2'],
    ['I is for pig, i, i, i!', 'chant-3'],
    ['O is for dog, o, o, o!', 'chant-4'],
    ['U is for sun, u, u, u!', 'chant-5'],
  ]);

  /* Kids · Phonics: Rhyming Words — ElevenLabs kids voice "Emma". Cards are read "Cat. C, plus at, makes cat.";
     "cat", "dog", "frog" (Animals) and "hat", "sun" (Short Vowels) reuse earlier clips. */
  add('audio/kids/word-families/', [
    ['cat. c + at = cat', 'card-cat'],
    ['hat. h + at = hat', 'card-hat'],
    ['bat. b + at = bat', 'card-bat'],
    ['rat. r + at = rat', 'card-rat'],
    ['dog. d + og = dog', 'card-dog'],
    ['frog. fr + og = frog', 'card-frog'],
    ['log. l + og = log', 'card-log'],
    ['sun. s + un = sun', 'card-sun'],
    ['bun. b + un = bun', 'card-bun'],
    ['run. r + un = run', 'card-run'],
    ['bat', 'bat'],
    ['rat', 'rat'],
    ['log', 'log'],
    ['bun', 'bun'],
    ['run', 'run'],
    ['fun', 'fun'],
    ['wig', 'wig'],
    ['Which word rhymes with cat?', 'q-rhymes-cat'],
    ['Which word rhymes with dog?', 'q-rhymes-dog'],
    ['Which word rhymes with sun?', 'q-rhymes-sun'],
    ['The cat in the hat sat on a mat.', 'rhyme-1'],
    ['The frog on the log saw a dog in the fog.', 'rhyme-2'],
    ['Run in the sun, it is so much fun!', 'rhyme-3'],
  ]);

  /* Kids · The Alphabet — ElevenLabs voice "Roger", words from the "A to Z" song video.
     <letter>.mp3 says "A! A is for apple."; letter-<letter>.mp3 is just the letter name
     (cut from the same recording). Used by the Alphabet page, the ABC games and Egg Catch. */
  const ABC = 'audio/kids/alphabet/';
  EO.alphabetClip = L => (/^[A-Z]$/i.test(L || '') ? ABC + 'letter-' + L.toLowerCase() + '.mp3' : null);
  EO.alphabetLineClip = L => (/^[A-Z]$/i.test(L || '') ? ABC + L.toLowerCase() + '.mp3' : null);

  EO.audioClipList = function () {
    const abc = 'abcdefghijklmnopqrstuvwxyz'.split('').flatMap(l => [ABC + l + '.mp3', ABC + 'letter-' + l + '.mp3']);
    return Object.values(clips).concat(abc);
  };
})();
