/*
 * PRACTICE EXAMS — exam-style practice for adults: grammar & vocabulary, reading, listening and writing.
 * They are like the sections of common English tests, but all texts and recordings are original.
 *
 * HOW TO ADD AN EXAM: copy one object below.
 *   id, title, icon, level, minutes (suggested time — the clock does not stop the exam)
 *   sections: [{ title, kind: 'grammar' | 'reading' | 'listening' | 'writing' | 'speaking', passage?, audio?, questions: [...] }]
 *   Reading:   passage { title, text }      — use a blank line between paragraphs
 *   Listening: audio { title, lines: [[speaker, text], ...], plays: 2 } — each line plays its recording from js/data/audio.js, or the speech voice
 *   Speaking: 'say' (read a sentence aloud) and 'speak' (answer a question out loud for 45–75 seconds).
 *   Questions use the normal exercise types (choice, fill, match, order, write, say, speak…), see js/exercises.js.
 *   advanced: true  → counts for the Advanced exam certificate instead of “Exam Ready”.
 * Stars are saved as 'exam-<id>'. Two stars or more = passed.
 */
window.EO = window.EO || {};

EO.exams = [
  {
    id: 'b1', title: 'Practice Exam A — Intermediate', icon: '🎯', level: 'Intermediate (about B1)', minutes: 35,
    intro: 'Everyday American English: grammar, a short article, a phone call, a short email, and a short speaking part.',
    sections: [
      {
        title: 'Grammar & Vocabulary', kind: 'grammar',
        questions: [
          { type: 'fill', sentence: 'I ___ in Denver since 2019.', options: ['have lived', 'live', 'am living'], answer: 'have lived' },
          { type: 'fill', sentence: 'If it ___ tomorrow, we’ll cancel the picnic.', options: ['rains', 'will rain', 'rained'], answer: 'rains' },
          { type: 'fill', sentence: 'She ___ TV when the phone rang.', options: ['was watching', 'watched', 'has watched'], answer: 'was watching' },
          { type: 'fill', sentence: 'This is the ___ restaurant in town.', options: ['best', 'better', 'most good'], answer: 'best' },
          { type: 'fill', sentence: 'You ___ wear a seat belt. It’s the law.', options: ['have to', 'don’t have to', 'might'], answer: 'have to' },
          { type: 'choice', q: 'In American English, the place where you buy medicine is a…', options: ['pharmacy', 'chemist', 'surgery'], answer: 'pharmacy' },
          { type: 'fill', sentence: 'I’m looking forward ___ you next week.', options: ['to seeing', 'to see', 'seeing'], answer: 'to seeing' },
          { type: 'fill', sentence: 'The package ___ yesterday afternoon.', options: ['was delivered', 'delivered', 'has delivered'], answer: 'was delivered' }
        ]
      },
      {
        title: 'Reading', kind: 'reading',
        passage: {
          title: 'Starting Over in Denver',
          text: `When Lucia Ramos moved from Miami to Denver last fall, she thought the hardest part would be the cold. She was wrong. "The snow was beautiful," she says. "The hard part was that I didn't know anyone."

At first, Lucia spent most evenings at home. She worked remotely for a travel company, so she didn't meet people at the office. After two months, she decided to make a change. She signed up for a Saturday hiking group and started volunteering at a food bank on Wednesday nights.

The hiking group was difficult at first. Denver is about 5,280 feet above sea level, and Lucia got tired quickly. "Everyone was patient with me," she says. "By spring, I could keep up with the fastest hikers."

The food bank changed her life even more. There, she met her best friend, Grace, and she learned about her new neighborhood. Now Lucia helps organize the volunteers.

Her advice for people who move to a new city is simple: "Say yes to invitations, even when you're tired. Every friend I have here came from one small yes."`
        },
        questions: [
          { type: 'choice', q: 'What is the article mainly about?', options: ['how Lucia made friends in a new city', 'why Denver is colder than Miami', 'how to find a remote job'], answer: 'how Lucia made friends in a new city' },
          { type: 'choice', q: 'What was the hardest part of moving for Lucia?', options: ['not knowing anyone', 'the cold weather', 'finding a job'], answer: 'not knowing anyone' },
          { type: 'choice', q: 'Why didn’t Lucia meet people at work?', options: ['She worked from home.', 'Her office was closed.', 'She didn’t have a job.'], answer: 'She worked from home.' },
          { type: 'choice', q: '“I could keep up with the fastest hikers” means she could…', options: ['walk as fast as them', 'carry their bags', 'see them from far away'], answer: 'walk as fast as them' },
          { type: 'choice', q: 'Where did Lucia meet Grace?', options: ['at the food bank', 'in the hiking group', 'in Miami'], answer: 'at the food bank' },
          { type: 'choice', q: 'Which advice would Lucia most likely give?', options: ['Accept invitations, even small ones.', 'Stay home until you feel ready.', 'Move somewhere warm.'], answer: 'Accept invitations, even small ones.' }
        ]
      },
      {
        title: 'Listening', kind: 'listening',
        audio: {
          title: 'Calling About an Apartment', plays: 2,
          lines: [
            ['Agent', 'Good morning, Parkside Apartments. This is Kevin.'],
            ['Caller', 'Hi, I’m calling about the one-bedroom apartment on your website. Is it still available?'],
            ['Agent', 'Yes, it is. It’s on the third floor, and the rent is fourteen fifty a month.'],
            ['Caller', 'Is parking included?'],
            ['Agent', 'One parking space is included. A second space is fifty dollars extra.'],
            ['Caller', 'Okay. And are pets allowed? I have a small cat.'],
            ['Agent', 'Cats are fine. There’s a one-time pet fee of two hundred dollars.'],
            ['Caller', 'Great. Could I see the apartment this week?'],
            ['Agent', 'Sure. How about Thursday at five thirty?'],
            ['Caller', 'Thursday works. Thank you!']
          ]
        },
        questions: [
          { type: 'choice', q: 'How much is the rent?', options: ['$1,450 a month', '$1,540 a month', '$450 a month'], answer: '$1,450 a month' },
          { type: 'choice', q: 'What does a second parking space cost?', options: ['$50 extra', 'nothing', '$200'], answer: '$50 extra' },
          { type: 'choice', q: 'What is true about pets?', options: ['Cats are allowed with a one-time fee.', 'No pets are allowed.', 'Pets cost $200 a month.'], answer: 'Cats are allowed with a one-time fee.' },
          { type: 'choice', q: 'When will the caller see the apartment?', options: ['Thursday at 5:30', 'Tuesday at 3:30', 'Thursday at 3:30'], answer: 'Thursday at 5:30' }
        ]
      },
      {
        title: 'Writing', kind: 'writing',
        questions: [
          { type: 'write', prompt: 'You saw the apartment, and you want to rent it. Write an email to Kevin at Parkside Apartments. Say that you want the apartment, ask one question (for example about the move-in date), and thank him.',
            minWords: 50, maxWords: 130, email: true, formal: true,
            mustUse: [['apartment'], ['thank you', 'thanks']],
            model: 'Dear Kevin,\n\nThank you for showing me the one-bedroom apartment on Thursday. I really liked it, and I would like to rent it.\n\nCould you tell me the earliest move-in date? I would also like to know when I need to pay the deposit and the pet fee.\n\nThank you again for your help. I look forward to hearing from you.\n\nBest regards,\nMaria Lopez' }
        ]
      },
      {
        title: 'Speaking', kind: 'speaking',
        questions: [
          { type: 'say', word: 'I’ve lived here for about two years, and I really like it.' },
          { type: 'speak', prompt: 'Tell me about your neighborhood. What do you like about it, and what would you change?', seconds: 45, minWords: 25,
            tips: ['Say where you live and for how long.', 'Give one thing you like, and say why.', 'Say one thing you would change.'],
            keys: [['because', 'since'], ['for example', 'for instance'], ['I would', 'I’d', "I'd"]],
            model: 'I live in a quiet neighborhood near the river. I’ve been there for about three years. What I like most is the park, because I can walk my dog there every morning. There’s also a great little coffee shop on the corner. If I could change one thing, I would add more bike lanes, because the streets are busy and riding a bike can be dangerous.' },
          { type: 'speak', prompt: 'Describe a trip you took. Where did you go, who did you go with, and what was the best part?', seconds: 45, minWords: 25,
            tips: ['Use the past simple: went, saw, stayed.', 'Say who you went with.', 'Say what the best part was and why.'],
            keys: [['last year', 'last summer', 'ago'], ['because'], ['the best part']],
            model: 'Last summer I went to San Diego with my sister. We stayed in a small hotel near the beach for five days. We visited the zoo, ate a lot of fish tacos, and watched the sunset every evening. The best part was a boat trip, because we saw dolphins swimming next to the boat. I would love to go back one day.' }
        ]
      }
    ]
  },

  {
    id: 'b2', title: 'Practice Exam B — Upper-Intermediate', icon: '🏅', level: 'Upper-Intermediate (about B2)', minutes: 45,
    intro: 'Harder grammar, a longer article with an opinion, a short podcast, and an opinion paragraph.',
    sections: [
      {
        title: 'Grammar & Vocabulary', kind: 'grammar',
        questions: [
          { type: 'fill', sentence: 'If I had known about the traffic, I ___ earlier.', options: ['would have left', 'would leave', 'had left'], answer: 'would have left' },
          { type: 'fill', sentence: 'The report ___ by Friday, or the client will be upset.', options: ['must be finished', 'must finish', 'must finishing'], answer: 'must be finished' },
          { type: 'fill', sentence: 'My neighbor, ___ son is a doctor, gave me some advice.', options: ['whose', 'who', 'which'], answer: 'whose' },
          { type: 'fill', sentence: '___ the rain, the game continued.', options: ['Despite', 'Although', 'However'], answer: 'Despite' },
          { type: 'fill', sentence: 'She told me that she ___ the movie before.', options: ['had seen', 'has seen', 'sees'], answer: 'had seen' },
          { type: 'fill', sentence: 'He isn’t answering. He ___ be in a meeting.', options: ['must', 'can’t', 'shouldn’t'], answer: 'must' },
          { type: 'choice', q: '“We need to cut down on costs.” “Cut down on” means…', options: ['reduce', 'increase', 'calculate'], answer: 'reduce' },
          { type: 'fill', sentence: 'I’d rather you ___ smoke in the car.', options: ['didn’t', 'don’t', 'not'], answer: 'didn’t' }
        ]
      },
      {
        title: 'Reading', kind: 'reading',
        passage: {
          title: 'Is the Four-Day Workweek the Future?',
          text: `For about a hundred years, the five-day, forty-hour workweek has been the American standard. Recently, however, a growing number of companies have experimented with a four-day week, often without cutting pay.

Supporters say the results are impressive. In several trials, employees reported less stress and better sleep, and many companies said productivity stayed the same or even improved. With one extra day off, workers had more time for family, exercise, and errands, so they were more focused when they returned to work. Some companies also found it easier to hire, because the schedule was so attractive to job seekers.

Critics, though, point out that the idea does not work for every business. A hospital or a restaurant cannot simply close on Fridays; it would need more staff to cover the same hours, which would raise costs. Others worry that some employees would try to fit five days of work into four, leading to longer and more exhausting days.

The truth may be somewhere in the middle. Experts suggest that the four-day week works best in office jobs where results are easy to measure, and when teams plan carefully which meetings and tasks are truly necessary. For other industries, more flexible schedules — rather than one extra day off for everyone — might be a better solution.

Whatever happens, the discussion has made many employers ask an important question: are we measuring how long people work, or what they actually achieve?`
        },
        questions: [
          { type: 'choice', q: 'What is the main purpose of the article?', options: ['to present both sides of the four-day workweek', 'to explain how to ask your boss for a day off', 'to argue that the five-day week should never change'], answer: 'to present both sides of the four-day workweek' },
          { type: 'choice', q: 'According to supporters, why were workers more focused?', options: ['They had more time for life outside work.', 'They were paid more money.', 'They worked longer hours.'], answer: 'They had more time for life outside work.' },
          { type: 'choice', q: 'Why might a four-day week be hard for a hospital?', options: ['It would need more staff to cover the same hours.', 'Doctors don’t like long weekends.', 'Hospitals are closed on Fridays.'], answer: 'It would need more staff to cover the same hours.' },
          { type: 'choice', q: 'In paragraph 3, “exhausting” is closest in meaning to…', options: ['very tiring', 'very boring', 'very short'], answer: 'very tiring' },
          { type: 'choice', q: 'According to experts, where does the four-day week work best?', options: ['office jobs with easy-to-measure results', 'restaurants and hospitals', 'every type of business'], answer: 'office jobs with easy-to-measure results' },
          { type: 'choice', q: 'What can we infer from the last paragraph?', options: ['Results may matter more than hours worked.', 'Employers will stop measuring work.', 'The four-day week has failed.'], answer: 'Results may matter more than hours worked.' }
        ]
      },
      {
        title: 'Listening', kind: 'listening',
        audio: {
          title: 'Podcast: Money Tips for New Graduates', plays: 2,
          lines: [
            ['Host', 'Welcome back to Money Minute. Today I’m talking with financial coach Dana Brooks. Dana, what’s the biggest mistake new graduates make?'],
            ['Dana', 'Honestly, it’s not having a budget. People get their first paycheck and assume they’ll figure it out later. By the time they do, they’ve already got credit card debt.'],
            ['Host', 'So where should they start?'],
            ['Dana', 'I recommend the fifty, thirty, twenty rule. Fifty percent of your take-home pay goes to needs, like rent and groceries. Thirty percent goes to wants, and twenty percent goes to savings or paying off debt.'],
            ['Host', 'That sounds simple. What about an emergency fund?'],
            ['Dana', 'That’s essential. Aim for three months of expenses. It sounds like a lot, but even saving fifty dollars a week adds up. And if your employer matches retirement contributions, take the match. It’s free money.'],
            ['Host', 'Great advice. Dana Brooks, thanks for joining us.']
          ]
        },
        questions: [
          { type: 'choice', q: 'According to Dana, what is the biggest mistake new graduates make?', options: ['not having a budget', 'saving too much money', 'changing jobs too often'], answer: 'not having a budget' },
          { type: 'choice', q: 'In the 50/30/20 rule, what is the 20 percent for?', options: ['savings or paying off debt', 'rent and groceries', 'things you want'], answer: 'savings or paying off debt' },
          { type: 'choice', q: 'How big should an emergency fund be?', options: ['three months of expenses', 'fifty dollars', 'one year of salary'], answer: 'three months of expenses' },
          { type: 'choice', q: 'Why does Dana call an employer match “free money”?', options: ['The company adds money to your retirement savings.', 'The bank gives you a free credit card.', 'You don’t pay taxes on your salary.'], answer: 'The company adds money to your retirement savings.' }
        ]
      },
      {
        title: 'Writing', kind: 'writing',
        questions: [
          { type: 'write', prompt: 'Opinion paragraph: Would you prefer a four-day workweek with longer days (10 hours) or a five-day week with normal days (8 hours)? Give your opinion, two reasons with examples, and mention the other side.',
            minWords: 100, maxWords: 220, formal: true,
            mustUse: [['in my opinion', 'i believe', 'i think', 'i would prefer', 'personally'], ['however', 'on the other hand', 'although', 'some people'], ['for example', 'for instance']],
            model: 'In my opinion, a four-day workweek with longer days would be the better choice for me. First, an extra day off every week would give me more time with my family. For example, I could take my children to the park on Fridays or visit my parents without rushing. Second, I would save time and money on my commute, because I would drive to work only four times a week. On the other hand, ten-hour days can be very tiring, and some people might find it hard to stay focused in the late afternoon. However, I believe that a short break and good planning would solve this problem. Overall, the benefits of a long weekend are greater than the cost of a longer day.' }
        ]
      },
      {
        title: 'Speaking', kind: 'speaking',
        questions: [
          { type: 'say', word: 'Although working from home saves time, it can make it harder to build relationships.' },
          { type: 'speak', prompt: 'Some people say social media does more harm than good. Do you agree? Give reasons and examples.', seconds: 60, minWords: 35,
            tips: ['Give your opinion in the first sentence.', 'Give two reasons with an example.', 'Mention the other side (However, …).'],
            keys: [['in my opinion', 'I think', 'I believe', 'personally'], ['however', 'on the other hand', 'although'], ['for example', 'for instance']],
            model: 'In my opinion, social media does more good than harm, but only if people use it carefully. On the positive side, it helps us stay in touch with friends and family who live far away. For example, I talk to my cousins in Mexico every week. It also helps small businesses find customers. However, it can be addictive, and some people compare their lives to the perfect photos they see online, which can make them unhappy. So I think the answer is to set limits, like turning off notifications at night.' },
          { type: 'speak', prompt: 'Talk about a difficult decision you made. What were your options, and what did you learn from it?', seconds: 60, minWords: 35,
            tips: ['Explain the situation briefly.', 'Describe the options: I could have… / I could either… or…', 'Finish with what you learned.'],
            keys: [['either', 'option', 'could have'], ['decided', 'chose'], ['I learned', 'I realized']],
            model: 'A few years ago I had to decide whether to accept a job in another city. I could either stay in my comfortable job near my family, or move to Chicago for a better position and a higher salary. It was a hard choice, because I didn’t know anyone there. In the end, I decided to move. The first months were lonely, but I made new friends and grew a lot at work. I learned that the decisions that scare us are often the ones that help us grow.' }
        ]
      }
    ]
  },
  {
    id: 'c1', title: 'Practice Exam C — Advanced', icon: '🏆', level: 'Advanced (about C1)', minutes: 50, advanced: true,
    intro: 'Advanced American English: complex grammar, a longer article, a short lecture, an essay, and a speaking part.',
    sections: [
      {
        title: 'Grammar & Vocabulary', kind: 'grammar',
        questions: [
          { type: 'fill', sentence: 'Not only ___ late, but he also forgot the documents.', options: ['did he arrive', 'he arrived', 'he did arrive'], answer: 'did he arrive' },
          { type: 'fill', sentence: 'If I had taken that job, I ___ in Seattle now.', options: ['would be living', 'would have lived', 'will live'], answer: 'would be living' },
          { type: 'fill', sentence: 'It’s high time we ___ a decision.', options: ['made', 'make', 'will make'], answer: 'made' },
          { type: 'fill', sentence: 'The committee recommended that he ___ the report by Friday.', options: ['submit', 'submits', 'will submit'], answer: 'submit' },
          { type: 'fill', sentence: '___ I known about the traffic, I would have left earlier.', options: ['Had', 'If', 'Have'], answer: 'Had' },
          { type: 'fill', sentence: 'What I need right now ___ a long vacation.', options: ['is', 'are', 'being'], answer: 'is' },
          { type: 'choice', q: 'Which verb completes the phrase “to ___ a compromise”?', options: ['reach', 'do', 'take'], answer: 'reach' },
          { type: 'fill', sentence: 'The new policy has been met ___ widespread criticism.', options: ['with', 'for', 'to'], answer: 'with' }
        ]
      },
      {
        title: 'Reading', kind: 'reading',
        passage: {
          title: 'The Quiet Comeback of the Public Library',
          text: `Twenty years ago, many experts predicted that the public library would soon disappear. Why, they asked, would anyone borrow a book when almost any information could be found online in seconds? City budgets were tight, and libraries seemed like an easy place to cut costs.

The predictions turned out to be wrong. In many American towns, the library has become busier, not quieter, although the reasons have little to do with books. Today's visitors come to use free internet access, to print job applications, to attend English classes, or simply to sit somewhere warm without having to buy anything. For families with limited budgets, the library is one of the few indoor public spaces that is open to everyone.

This shift has forced librarians to rethink their jobs. A librarian in a mid-sized city may spend the morning helping a retiree set up an email account, the afternoon running a coding club for teenagers, and the evening hosting a meeting of a local business group. Some libraries now lend tools, musical instruments, and even fishing rods. Others have added recording studios and 3D printers.

Not everyone welcomes these changes. Critics argue that libraries are trying to be everything to everyone, and that their main purpose — encouraging reading — is being lost. Supporters reply that a library has always been about access to knowledge, whatever form that knowledge takes. Their position has been bolstered by research suggesting that communities with active libraries tend to show higher levels of trust and civic participation.

The debate is unlikely to be settled soon. What seems clear, however, is that the library has survived not by resisting change, but by adapting to the needs of the people it serves.`
        },
        questions: [
          { type: 'choice', q: 'What is the main idea of the article?', options: ['Libraries have survived by changing what they offer.', 'Libraries are closing because people read online.', 'Librarians want to stop lending books.'], answer: 'Libraries have survived by changing what they offer.' },
          { type: 'choice', q: 'According to the article, why are libraries busier today?', options: ['People use them for internet, classes and a free public space.', 'Books have become much more expensive.', 'Cities have given them much bigger budgets.'], answer: 'People use them for internet, classes and a free public space.' },
          { type: 'choice', q: 'In paragraph 4, “bolstered” is closest in meaning to…', options: ['strengthened', 'questioned', 'hidden'], answer: 'strengthened' },
          { type: 'choice', q: 'What does “This shift” at the start of paragraph 3 refer to?', options: ['the change in why people visit libraries', 'the move to digital books', 'the cuts to city budgets'], answer: 'the change in why people visit libraries' },
          { type: 'choice', q: 'What do critics of the changes worry about?', options: ['that libraries are losing their focus on reading', 'that libraries are too quiet', 'that libraries charge too much'], answer: 'that libraries are losing their focus on reading' },
          { type: 'choice', q: 'What is the author’s attitude toward libraries?', options: ['generally positive, while presenting both sides', 'strongly negative', 'completely uninterested'], answer: 'generally positive, while presenting both sides' }
        ]
      },
      {
        title: 'Listening', kind: 'listening',
        audio: {
          title: 'Lecture: How Habits Form', plays: 2,
          lines: [
            ['Professor', 'Good morning. Today I want to talk about habits — why some stick and others don’t. Researchers often describe a habit as a loop with three parts: a cue, a routine, and a reward.'],
            ['Professor', 'The cue is the trigger. It might be a time of day, a place, or a feeling. The routine is the behavior itself. And the reward is what your brain gets out of it — a good feeling, energy, relief from boredom.'],
            ['Student', 'So if I always check my phone when I feel bored, boredom is the cue?'],
            ['Professor', 'Exactly. And the reward is the small burst of something new. Now, here’s the interesting part. People often believe a new habit takes about three weeks to form. But one well-known study found it took most people over two months, and it varied a lot from person to person.'],
            ['Student', 'That’s discouraging.'],
            ['Professor', 'It doesn’t have to be. The same study found that missing a single day didn’t really matter. What matters is consistency over time. My advice: keep the cue the same, make the routine small and easy, and give yourself a reward you actually enjoy.']
          ]
        },
        questions: [
          { type: 'choice', q: 'What are the three parts of the habit loop?', options: ['cue, routine, reward', 'goal, plan, result', 'time, place, feeling'], answer: 'cue, routine, reward' },
          { type: 'choice', q: 'In the student’s example, what is the cue?', options: ['feeling bored', 'the phone', 'something new'], answer: 'feeling bored' },
          { type: 'choice', q: 'What did the study find about how long it takes to form a habit?', options: ['usually more than two months, and it varies', 'exactly three weeks for everyone', 'about one week'], answer: 'usually more than two months, and it varies' },
          { type: 'choice', q: 'What does the professor say about missing one day?', options: ['It doesn’t really matter.', 'You have to start again.', 'It doubles the time needed.'], answer: 'It doesn’t really matter.' }
        ]
      },
      {
        title: 'Writing', kind: 'writing',
        questions: [
          { type: 'write', prompt: 'Essay: Some cities are banning cars from their downtown areas. Discuss the advantages and disadvantages of this idea, and give your own opinion.',
            minWords: 170, maxWords: 320, formal: true,
            mustUse: [['in conclusion', 'to sum up', 'overall'], ['however', 'on the other hand', 'nevertheless', 'although'], ['for example', 'for instance', 'such as']],
            model: 'In recent years, a number of cities have decided to close their downtown streets to cars. This essay will discuss the main advantages and disadvantages of this policy before giving my own opinion.\n\nThe most obvious advantage is cleaner air. Fewer cars mean less pollution, which is better for the health of residents and visitors. In addition, streets without traffic are safer and quieter, so people are more likely to walk, shop and spend time downtown. For example, several European cities that closed their centers to cars reported that local businesses attracted more customers, not fewer.\n\nOn the other hand, a ban can create serious problems. People who live outside the city may find it difficult to reach the center, especially if public transportation is slow or expensive. Delivery companies and people with disabilities may also face new challenges. Furthermore, traffic does not simply disappear; it may move to nearby neighborhoods.\n\nIn conclusion, I believe that banning cars downtown is a good idea, but only if the city first invests in reliable public transportation and makes exceptions for those who truly need to drive. Without this planning, the policy could do more harm than good.' }
        ]
      },
      {
        title: 'Speaking', kind: 'speaking',
        questions: [
          { type: 'say', word: 'Had I known how hard the course would be, I would have started preparing much earlier.' },
          { type: 'speak', prompt: 'Some people believe college should be free for everyone. What is your view? Consider both the benefits and the costs.', seconds: 75, minWords: 45,
            tips: ['State your view clearly.', 'Give the strongest argument on each side.', 'Finish with a short conclusion or a compromise.'],
            keys: [['I believe', 'in my view', 'in my opinion', 'personally'], ['on the other hand', 'however', 'nevertheless'], ['overall', 'to sum up', 'in the end']],
            model: 'In my view, college should be much more affordable, although I’m not sure it should be completely free. The main benefit of free college is fairness: talented students from poor families would have the same chances as everyone else, and the whole economy would gain from a better-educated workforce. On the other hand, someone has to pay, which means higher taxes, and some people argue that students value their education more when they invest in it. Overall, I think a good compromise would be free community college and much larger grants for low-income students at four-year universities.' },
          { type: 'speak', prompt: 'Describe a change in technology that has changed the way people work. Has it been mainly positive or negative?', seconds: 75, minWords: 45,
            tips: ['Name the change and describe it.', 'Give a positive and a negative effect, with examples.', 'Say which side is stronger and why.'],
            keys: [['for example', 'for instance'], ['however', 'on the other hand', 'although'], ['overall', 'on balance', 'all in all']],
            model: 'One change that has completely transformed work is video calling. Ten years ago, most meetings happened in person, but now teams can work together from different cities or even different countries. For example, my company hired a designer who lives three time zones away, and we meet online every morning. This saves time and money on travel. However, it has also made it harder to switch off, because people expect you to be available all the time, and some new employees feel isolated. On balance, I think the effect has been positive, as long as companies set clear limits on working hours.' }
        ]
      }
    ]
  }
];

/* Flatten an exam into one question list (each question knows its section, passage and recording). */
EO.examQuestions = function (exam) {
  return exam.sections.flatMap(sec => sec.questions.map(q => Object.assign({}, q, {
    section: sec.title, passage: sec.passage, audio: sec.audio
  })));
};
