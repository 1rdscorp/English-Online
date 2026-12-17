/*
 * WRITING STUDIO TASKS — shown at #/writing.
 *
 * Fields:
 *   id, title, icon, level ('Kids' | 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced'), type,
 *   prompt, model (a model answer; use \n for new lines and \n\n between paragraphs)
 *   minWords, maxWords
 *   mustUse: [ 'word', ['any', 'of', 'these'] ], mustUseCount (how many of a group, default 1)
 *   kids (simpler checks), formal (flags contractions and slang), email (greeting + closing),
 *   subject (shows a subject box), paragraphs (minimum number of paragraphs)
 *   character, pic, tips[], frame[] (sentence starters), wordBank[]  — optional helpers
 */
window.EO = window.EO || {};

EO.writingTasks = [
  /* ---------------- Kids ---------------- */
  {
    id: 'kids-animal', title: 'My Favorite Animal', icon: '🐶', level: 'Kids', type: 'Sentences', kids: true, character: 'rory',
    prompt: 'What is your favorite animal? Write 3 sentences about it!', pic: '🐶 🐱 🐰 🦁 🐢',
    minWords: 8, maxWords: 60,
    frame: ['My favorite animal is', 'It is', 'It can', 'I like it because'],
    wordBank: ['dog', 'cat', 'rabbit', 'lion', 'turtle', 'big', 'small', 'soft', 'fast', 'run', 'jump', 'swim'],
    tips: ['Start every sentence with a capital letter.', 'End every sentence with a period ( . ).', 'Tap the words to add them.'],
    mustUse: [['is', 'can', 'like', 'likes']],
    model: 'My favorite animal is a rabbit. It is small and soft. It can jump very high. I like it because it is cute.'
  },
  {
    id: 'kids-family', title: 'My Family', icon: '👨‍👩‍👧', level: 'Kids', type: 'Sentences', kids: true, character: 'jelly',
    prompt: 'Who is in your family? Write about them!', pic: '👩 👨 👧 👦 👵 👴 🐕',
    minWords: 10, maxWords: 70,
    frame: ['There are', 'people in my family.', 'My mom is', 'My dad likes', 'I have a', 'I love my family.'],
    wordBank: ['mom', 'dad', 'sister', 'brother', 'grandma', 'grandpa', 'baby', 'funny', 'kind', 'tall'],
    tips: ['Use “he” for a boy or man and “she” for a girl or woman.', 'Start with a capital letter and end with a period.'],
    model: 'There are four people in my family. My mom is a nurse. My dad likes to cook. I have a little brother. He is funny. I love my family.'
  },
  {
    id: 'kids-picture', title: 'What Do You See?', icon: '🏖️', level: 'Kids', type: 'Picture', kids: true, character: 'max',
    prompt: 'Look at the beach picture. Write what you see. Use “I see…” and “There is…”.', pic: '🏖️ ⛱️ 🌊 🦀 🐚 ☀️ 🪣',
    minWords: 10, maxWords: 60,
    frame: ['I see', 'There is a', 'There are', 'The sun is', 'The crab is'],
    wordBank: ['beach', 'sun', 'umbrella', 'wave', 'crab', 'shell', 'bucket', 'sand', 'hot', 'blue', 'red'],
    tips: ['“There is” + one thing: There is a crab.', '“There are” + two or more: There are two shells.'],
    mustUse: [['I see', 'There is', 'There are']],
    model: 'I see the beach. There is a big red umbrella. There is a crab on the sand. There are two shells. The sun is hot.'
  },
  {
    id: 'kids-birthday', title: 'My Birthday', icon: '🎂', level: 'Kids', type: 'Sentences', kids: true, character: 'zara',
    prompt: 'When is your birthday? What do you like to do on your birthday?', pic: '🎂 🎈 🎁 🥳',
    minWords: 10, maxWords: 70,
    frame: ['My birthday is in', 'I am', 'years old.', 'I want', 'We eat', 'I like'],
    wordBank: ['January', 'May', 'July', 'October', 'cake', 'balloons', 'presents', 'party', 'friends', 'happy'],
    tips: ['Months start with a capital letter: May, July.', 'Read your sentences out loud with the 🔊 button.'],
    model: 'My birthday is in July. I am seven years old. I want a big chocolate cake. We eat pizza at my party. I like presents and balloons!'
  },
  {
    id: 'kids-letter', title: 'A Letter to Rory', icon: '💌', level: 'Kids', type: 'Letter', kids: true, character: 'rory',
    prompt: 'Write a short letter to Rory the dino. Tell him about your day. Start with “Dear Rory,” and end with “Love,” and your name.',
    minWords: 12, maxWords: 80,
    frame: ['Dear Rory,', 'Today I', 'I went to', 'It was', 'Love,'],
    wordBank: ['school', 'park', 'played', 'ate', 'read', 'fun', 'happy', 'friend'],
    tips: ['Put a comma after “Dear Rory” and after “Love”.', 'Write your name at the end.'],
    mustUse: ['Dear'],
    model: 'Dear Rory,\nToday I went to the park with my friend. We played on the swings. It was fun! Do you like the park?\nLove,\nSofia'
  },

  /* ---------------- Beginner ---------------- */
  {
    id: 'introduce-yourself', title: 'Introduce Yourself', icon: '🙋', level: 'Beginner', type: 'Paragraph',
    prompt: 'Write a short paragraph about yourself for a new English class: your name, where you are from, where you live, your job or studies, and one thing you like.',
    minWords: 30, maxWords: 90,
    tips: ['My name is… / I am from… / I live in…', 'Use “a” or “an” with jobs: I am a nurse. I am an engineer.', 'Finish with something you like: I love…'],
    mustUse: [['My name is', 'I am', 'I’m', "I'm"], ['I live', 'I am from', 'I’m from', "I'm from"]],
    model: 'Hello! My name is Ahmed, and I am from Egypt. I live in Houston, Texas, with my wife and two kids. I am an engineer, and I work for an oil company. In my free time, I love soccer and cooking. I want to improve my English for my job.'
  },
  {
    id: 'text-weekend', title: 'Text a Friend: Weekend Plans', icon: '💬', level: 'Beginner', type: 'Text message', informal: true,
    prompt: 'Text a friend. Invite them to do something this weekend. Say what, when and where.',
    minWords: 15, maxWords: 60,
    tips: ['Friendly texts can be short and informal: Hey! / Want to…? / See you!', 'Say the day and time: on Saturday at 2.'],
    mustUse: [['Do you want to', 'Want to', 'Would you like to', 'Let’s', "Let's", 'How about']],
    model: 'Hey Carla! Do you want to see a movie on Saturday? There’s a new comedy at the mall. It starts at 7:30. Let’s get pizza first at 6. Let me know!'
  },

  /* ---------------- Elementary ---------------- */
  {
    id: 'daily-routine', title: 'My Daily Routine', icon: '⏰', level: 'Elementary', type: 'Paragraph',
    prompt: 'Describe a normal weekday for you, from morning to night. Use the present simple and frequency words.',
    minWords: 50, maxWords: 130,
    tips: ['Present simple: I get up… / She works… (he / she / it + -s)', 'Frequency words go before the main verb: I usually take the bus.', 'Use time words: in the morning, at noon, after work, at night.'],
    mustUse: [['always', 'usually', 'often', 'sometimes', 'never', 'every day']],
    model: 'I usually get up at 6:30 on weekdays. First, I take a shower and make coffee. I always eat breakfast with my daughter before school. I take the bus to work at 7:45, and I start work at 8:30. At noon, I sometimes eat lunch in the park. After work, I go to the gym or cook dinner. In the evening, I watch TV or read. I never go to bed after 11.'
  },
  {
    id: 'restaurant-review', title: 'Write a Restaurant Review', icon: '🍽️', level: 'Elementary', type: 'Review',
    prompt: 'Write an online review of a restaurant you visited. What did you eat? How was the food, the service and the price? Would you recommend it?',
    minWords: 50, maxWords: 140,
    tips: ['Use the past simple: We went… I ordered… It was…', 'Give details: the food was delicious / a little salty / too expensive.', 'End with a recommendation and stars: 4/5 ⭐'],
    mustUse: [['was', 'were'], ['recommend', 'stars', 'try it', 'go back']],
    model: 'Last Friday, my husband and I went to Rosa’s Kitchen on Elm Street. I ordered the chicken tacos, and he had a burger with fries. The tacos were delicious, but the fries were a little cold. Our server was friendly and fast. The prices were fair: about $40 for two people, plus tip. I recommend it for a casual dinner. 4 out of 5 stars!'
  },
  {
    id: 'trip-story', title: 'A Trip I Took', icon: '✈️', level: 'Elementary', type: 'Story',
    prompt: 'Tell the story of a trip you took. Where did you go? What happened? Use time words to put events in order.',
    minWords: 60, maxWords: 160,
    tips: ['Past simple: went, saw, ate, took, visited, stayed', 'Sequence words: First, Then, After that, Later, Finally', 'Add a feeling at the end: It was the best trip ever!'],
    mustUse: [['First', 'Then', 'After that', 'Next', 'Later', 'Finally']], mustUseCount: 2,
    model: 'Two years ago, I took a road trip to the Grand Canyon with my friends. First, we drove from Los Angeles to Las Vegas and stayed in a cheap motel. Then we drove to Arizona the next morning. When we saw the canyon, we couldn’t believe how big it was. After that, we hiked for three hours and took hundreds of photos. Finally, we watched the sunset. It was the best trip of my life!'
  },

  /* ---------------- Intermediate ---------------- */
  {
    id: 'landlord-email', title: 'Email to Your Landlord', icon: '🏢', level: 'Intermediate', type: 'Email', email: true, subject: true, formal: true,
    prompt: 'The heat in your apartment has not worked for three days. Write a polite but clear email to your landlord, Mr. Johnson. Explain the problem and ask for a repair.',
    minWords: 60, maxWords: 160,
    tips: ['Subject line: say the problem — e.g. “Heating repair needed – Apt. 4B”', 'First sentence: your purpose. Then details: since when, how bad.', 'Polite request: Could you please send someone…?', 'Closing: Thank you for your help. / Best regards, + your name and apartment number'],
    mustUse: [['Could you', 'Would you', 'I would appreciate', 'please']],
    model: 'Subject: Heating repair needed – Apt. 4B\n\nDear Mr. Johnson,\n\nI am writing to let you know that the heat in my apartment, 4B, has not worked since Monday. The temperature inside is about 58°F at night, and it is very difficult for my family, especially my young son.\n\nCould you please send someone to repair it as soon as possible? I am home every day after 5 p.m., and I can also leave a key with the building manager.\n\nThank you for your help.\n\nBest regards,\nMaria Gomez\nApt. 4B'
  },
  {
    id: 'complaint', title: 'Complain About an Online Order', icon: '📦', level: 'Intermediate', type: 'Email', email: true, subject: true, formal: true,
    prompt: 'You ordered a coffee maker online, but it arrived broken. Write to customer service. Say what happened and what you want (a refund or a replacement).',
    minWords: 60, maxWords: 160,
    tips: ['Give your order number and the date.', 'Stay calm and polite — you will get better results.', 'Say exactly what you want: a full refund / a replacement.'],
    mustUse: [['refund', 'replacement', 'exchange']],
    model: 'Subject: Damaged item – Order #77120\n\nHello Customer Service,\n\nI am writing about my order #77120, which I received on March 3. Unfortunately, the coffee maker arrived with a cracked glass pot, and the box was also damaged. I have attached two photos.\n\nI would like a replacement, or a full refund if a replacement is not available. Could you please tell me how to return the broken item?\n\nThank you for your help.\n\nSincerely,\nKevin Tran'
  },
  {
    id: 'if-i-could', title: 'If I Could Live Anywhere…', icon: '🌎', level: 'Intermediate', type: 'Paragraph',
    prompt: 'If you could live anywhere in the world, where would you live and why? Use the second conditional.',
    minWords: 60, maxWords: 150,
    tips: ['If I could live anywhere, I would… / If I lived in…, I could…', 'Give two or three reasons with examples.', 'Remember: If I were… (not “If I was…” in formal writing).'],
    mustUse: [['would', 'I’d', "I'd"], ['If']],
    model: 'If I could live anywhere, I would live in San Diego, California. First, the weather is warm and sunny almost all year, so I could go to the beach every weekend. Second, if I lived there, I would be close to Mexico, and I could practice my Spanish too. Finally, the city has great food and friendly people. If I were rich, I would buy a small house near the ocean!'
  },

  /* ---------------- Advanced ---------------- */
  {
    id: 'cover-letter', title: 'Job Application Email', icon: '💼', level: 'Advanced', type: 'Email', email: true, subject: true, formal: true, paragraphs: 3,
    prompt: 'You saw a job posting for a Customer Service Representative at Bright Bank. Write a short application email (a cover letter) to the hiring manager. Mention your experience, your skills and why you want the job.',
    minWords: 120, maxWords: 260,
    tips: ['Paragraph 1: the job you are applying for and where you saw it.', 'Paragraph 2: your experience and two or three skills, with examples.', 'Paragraph 3: why this company, and a polite request for an interview.', 'Mention your attached résumé. Use “Dear Hiring Manager,” if you don’t know the name.'],
    mustUse: [['résumé', 'resume', 'attached'], ['experience', 'skills']],
    model: 'Subject: Application for Customer Service Representative – Jenna Park\n\nDear Hiring Manager,\n\nI am writing to apply for the Customer Service Representative position at Bright Bank, which I saw on your website. I have attached my résumé for your review.\n\nFor the past three years, I have worked as a cashier and team leader at a busy grocery store in Seattle. This experience gave me strong customer service skills: I helped hundreds of customers every day, solved problems calmly, and trained five new employees. I am also bilingual in English and Korean, and I am comfortable using computer systems.\n\nI would love to join Bright Bank because of your focus on community and excellent service. I would appreciate the opportunity to discuss how I can help your team. Thank you for your time and consideration.\n\nSincerely,\nJenna Park\n(206) 555-0147'
  },
  {
    id: 'opinion-essay', title: 'Opinion Essay: Should College Be Free?', icon: '🎓', level: 'Advanced', type: 'Essay', formal: true, paragraphs: 4,
    prompt: 'Write a short opinion essay: “Should public colleges in the U.S. be free?” Include an introduction with your thesis, two or three body paragraphs, and a conclusion.',
    minWords: 150, maxWords: 450,
    tips: ['Introduction: a hook + your thesis (your opinion) + your reasons.', 'Body paragraphs: one reason each, with a topic sentence and an example.', 'Show the other side: Some people argue that… However, …', 'Conclusion: In conclusion, … (restate your thesis in new words).', 'Leave a blank line between paragraphs.'],
    mustUse: [['In conclusion', 'To conclude', 'In summary', 'Overall'], ['However', 'On the other hand', 'Although', 'Some people argue'], ['For example', 'For instance']],
    model: 'Every year, millions of American students graduate with thousands of dollars in student loans. In my opinion, public colleges should be free, because education helps the whole country, gives everyone a fair chance, and reduces debt.\n\nFirst, a more educated population benefits everyone. College graduates usually earn more and pay more taxes. For example, nurses and teachers trained at public colleges serve their communities for many years.\n\nSecond, free college would give students from low-income families the same opportunities as richer students. Today, many talented young people do not even apply because they are afraid of the cost.\n\nSome people argue that free college would be too expensive for taxpayers. However, the cost of unpaid student loans is also very high, and a stronger economy would help pay for the program.\n\nIn conclusion, making public colleges free is an investment in the future. It would create a fairer and more successful society for everyone.'
  },
  {
    id: 'thank-you-note', title: 'Thank-You Email After an Interview', icon: '🙏', level: 'Advanced', type: 'Email', email: true, subject: true, formal: true,
    prompt: 'You had a job interview yesterday with Mr. Daniel Ortiz. Write a short thank-you email. Thank him, mention something specific from the interview, and repeat your interest in the job.',
    minWords: 60, maxWords: 150,
    tips: ['🇺🇸 In the U.S., sending a thank-you email within 24 hours is expected and makes a good impression.', 'Be specific: mention a project or topic you discussed.', 'Keep it short: 3 short paragraphs.'],
    mustUse: [['Thank you', 'thank you'], ['interview']],
    model: 'Subject: Thank you – Marketing Assistant interview\n\nDear Mr. Ortiz,\n\nThank you for taking the time to interview me yesterday for the Marketing Assistant position. I enjoyed learning about your team and the new social media campaign for your spring products.\n\nOur conversation made me even more excited about the role. I am confident that my experience with video editing and online advertising would help your team reach new customers.\n\nPlease let me know if you need any additional information. I look forward to hearing from you.\n\nBest regards,\nAisha Mohammed'
  },

  /* ---------------- Business English (Stage 7) ---------------- */
  {
    id: 'meeting-request', title: 'Ask for a Meeting', icon: '📅', level: 'Business English', type: 'Email', email: true, subject: true, formal: true,
    prompt: 'You want to meet your manager, Ms. Patel, to talk about a new idea for your team (choose the idea). Write an email asking for a 30-minute meeting next week. Say why, suggest two times, and thank her.',
    minWords: 60, maxWords: 160,
    tips: ['Subject line: short and clear, e.g. “Meeting request: new onboarding idea”.', 'Say why in one sentence, then give two or three days and times.', 'Use softeners: “I was wondering if…”, “Would you be available…?”', 'End with “Thank you for your time.” and a closing like “Best regards,”.'],
    mustUse: [['meeting', 'meet'], ['would you be available', 'i was wondering', 'could we', 'would it be possible']],
    model: 'Subject: Meeting request: new onboarding idea\n\nDear Ms. Patel,\n\nI was wondering if we could meet for 30 minutes next week. I have an idea for a simple online checklist that could help new employees learn our systems faster.\n\nWould you be available on Tuesday at 10 a.m. or Thursday at 2 p.m.? I am also happy to meet at another time that works better for you.\n\nThank you for your time.\n\nBest regards,\nOmar Haddad'
  },
  {
    id: 'profile-summary', title: 'Professional Profile Summary', icon: '🪪', level: 'Business English', type: 'Profile', formal: true,
    prompt: 'Write a short professional summary for your résumé or a job website profile. Say who you are, your experience, your top skills (with an example or a number), and what kind of job you want next. Write in the first person (“I”).',
    minWords: 50, maxWords: 130,
    tips: ['Start strong: “I am a … with … years of experience in …”.', 'Name two or three skills and prove one with a number (“reduced costs by 10%”).', 'End with your goal: “I am looking for a role in …”.', 'No slang, no emoji, and keep it positive.'],
    mustUse: [['experience'], ['skills', 'skilled', 'strengths']],
    model: 'I am a customer service specialist with five years of experience in retail and online support. My strongest skills are solving problems calmly, training new team members, and using order-tracking software. In my last position, I created a tracking system that reduced late deliveries by 30 percent. I am bilingual in English and Arabic. I am now looking for a team leader role in a growing company where I can help customers and coach others.'
  }
];
