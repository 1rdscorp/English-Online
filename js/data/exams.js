/*
 * PRACTICE EXAMS — exam-style practice for adults: grammar & vocabulary, reading, listening and writing.
 * They are like the sections of common English tests, but all texts and recordings are original.
 *
 * HOW TO ADD AN EXAM: copy one object below.
 *   id, title, icon, level, minutes (suggested time — the clock does not stop the exam)
 *   sections: [{ title, kind: 'grammar' | 'reading' | 'listening' | 'writing', passage?, audio?, questions: [...] }]
 *   Reading:   passage { title, text }      — use a blank line between paragraphs
 *   Listening: audio { title, lines: [[speaker, text], ...], plays: 2 } — read by the speech voice
 *   Questions use the normal exercise types (choice, fill, match, order, write…), see js/exercises.js.
 * Stars are saved as 'exam-<id>'. Two stars or more = passed.
 */
window.EO = window.EO || {};

EO.exams = [
  {
    id: 'b1', title: 'Practice Exam A — Intermediate', icon: '🎯', level: 'Intermediate (about B1)', minutes: 30,
    intro: 'Everyday American English: grammar, a short article, a phone call, and a short email.',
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
      }
    ]
  },

  {
    id: 'b2', title: 'Practice Exam B — Upper-Intermediate', icon: '🏅', level: 'Upper-Intermediate (about B2)', minutes: 40,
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
