export const GRAMMAR_TOPICS = [
  {
    id: 'present-tenses',
    number: '01',
    title: 'Present Tenses',
    subtitle: 'Теперішні часи: Simple, Continuous, Perfect, Perfect Continuous',
    badge: 'Tenses',
    sections: [
      {
        type: 'tenses-grid',
        items: [
          {
            name: 'Present Simple',
            form: 'V1 / V + -s / -es',
            color: 'indigo',
            uses: [
              {
                title: '1. Habits and routines',
                example: 'Ann attends English lessons three times a week.',
              },
              {
                title: '2. Current states',
                example: 'Jack owns a good flat.',
              },
              {
                title: '3. Facts and generalizations',
                example: 'Water boils at 100 degrees Celsius.',
              },
              {
                title:
                  '4. Schedules and timetables (with present and future meaning)',
                example:
                  'Your train leaves in 15 minutes; hurry up! / The lesson starts at 4 pm tomorrow.',
              },
              {
                title: '5. Jokes, the plot of a film, book or play',
                example:
                  'A donkey walks into a bar and asks for a glass of water.',
              },
              {
                title: '6. Newspaper headlines',
                example: 'Exit poll shows incredible election results.',
              },
            ],
            markers: [
              'Adverbs of frequency: always, usually, hardly ever',
              'Every day/week/month',
              'On Mondays, Fridays',
              'In the morning/evening',
              'At night, at the weekend, etc.',
            ],
          },
          {
            name: 'Present Continuous',
            form: 'am / is / are + V-ing',
            color: 'sky',
            uses: [
              {
                title: '1. Actions in progress at the time of speaking*',
                example: 'Look! The dog is sleeping on our bed.',
              },
              {
                title: '2. Temporary actions in progress around now',
                example: "I'm currently living at my friend's house.",
              },
              {
                title: '3. Changes and developments',
                example: 'The number of our clients is increasing every month.',
              },
              {
                title: '4. Annoying or irritating repeated behavior',
                example: 'You are always forgetting to tell me the news!',
              },
              {
                title: '5. Fixed arrangements for the future',
                example: 'We’re meeting at 5 p.m. at the Chinese restaurant.',
              },
            ],
            markers: [
              'Now',
              'At the moment',
              'These days',
              'This week/month/year',
              'Usually, always, constantly, continually (only for complaining about annoying habits)',
            ],
          },
          {
            name: 'Present Perfect',
            form: 'have / has + V3/ed',
            color: 'emerald',
            uses: [
              {
                title: '1. Recent actions',
                example:
                  "I've just finished reading a great book. / We’ve met Alan this week.",
              },
              {
                title:
                  '2. An event in the past that has a result in the present',
                example: 'I have fixed your computer. Now it works.',
              },
              {
                title:
                  '3. Experiences in our life up to now (time is not important)',
                example: "I've been to Paris, London and Madrid.",
              },
              {
                title:
                  '4. A situation that started in the past and continues in the present (with state verbs and such verbs as work, live, teach, study)*',
                example:
                  'We haven’t seen him since March. / My brother has worked in this company for five years.',
              },
              {
                title:
                  '5. How many times the activity has been done so far (emphasis on number)',
                example:
                  "I've seen this movie twice: in English and in Ukrainian.",
              },
            ],
            markers: [
              'Just, ever, never, already, yet (negative & questions), always',
              'How long, so far, recently, today, this week/month',
              'Since (= from a starting point in the past)',
              'For (= over a period of time)',
            ],
          },
          {
            name: 'Present Perfect Continuous',
            form: 'have / has + been + Ving',
            color: 'teal',
            uses: [
              {
                title:
                  '1. Actions which started in the past and have been going on for some period of time until the present (since, for)*',
                example: 'I’ve been working for 10 hours without a break.',
              },
              {
                title:
                  '2. An activity which has been repeated for some time up to now',
                example:
                  'I’ve been phoning you since morning. Where have you been?',
              },
              {
                title:
                  '3. An activity which was in progress in the past and has a present result (present evidence of a recent longer activity)',
                example: 'Why are you wet? I’ve been running a lot.',
              },
              {
                title: "4. In questions with 'How long...?'",
                example: 'How long have you been waiting for her?',
              },
            ],
            markers: [
              'For / since',
              'Recently',
              'Lately',
              'All morning/day/night',
              'All week/month/year',
            ],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Present Tenses',
        tips: [
          {
            rule: 'Use simple tenses, NOT continuous with state verbs such as love, dislike, know, believe, etc.',
            examples: [
              "I don't understand what you're saying! (NOT: I'm not understanding.)",
              "I've known him since childhood. (NOT: I've been knowing.)",
            ],
          },
          {
            rule: 'Use BOTH present perfect simple and continuous with verbs such as live, work, study, do with little or no difference in meaning.',
            examples: [
              "He's worked in this company for 5 years. = He's been working in this company for 5 years.",
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'Оберіть правильний варіант: «_____ him since childhood.»',
        options: ["I've been knowing", "I've known", "I'm knowing", 'I know'],
        correct: 1,
        explanation:
          "Дієслово 'know' є дієсловом стану (state verb), тому воно не вживається у формах Continuous. Використовуємо Present Perfect Simple.",
      },
      {
        q: 'Яке значення має Present Continuous у реченні: «You are always forgetting to tell me the news!»?',
        options: [
          'Фіксована домовленість на майбутнє',
          'Тимчасова дія',
          'Дратівлива повторювана поведінка',
          'Зміна або розвиток',
        ],
        correct: 2,
        explanation:
          'Зі словами always, constantly, continually Present Continuous виражає роздратування чи скаргу на чиюсь звичку.',
      },
      {
        q: 'Оберіть правильне речення для розкладу: «Your train _____ in 15 minutes; hurry up!»',
        options: ['leaves', 'will be leaving', 'has left', 'is leaving'],
        correct: 0,
        explanation:
          'Для розкладів та графіків (поїздів, уроків, літаків) навіть зі значенням майбутнього вживається Present Simple.',
      },
      {
        q: "Чому в реченні «Why are you wet? I've been running a lot.» вжито Present Perfect Continuous?",
        options: [
          'Акцент на кількості разів',
          'Видимий результат у теперішньому від тривалої недавньої дії',
          'Дія за розкладом',
          'Дієслово стану',
        ],
        correct: 1,
        explanation:
          'Present Perfect Continuous підкреслює тривалий процес у минулому, який має очевидний доказ/результат у теперішньому (мокрий одяг).',
      },
    ],
  },
  {
    id: 'future-tenses',
    number: '02',
    title: 'Future Tenses',
    subtitle: 'Future Continuous, Future Perfect та нюанси майбутнього часу',
    badge: 'Tenses',
    sections: [
      {
        type: 'use-it-right',
        topicTitle: 'Future Tenses (Going to & Will)',
        tips: [
          {
            rule: 'To be going to in informal language is contracted to "to be gonna + verb". Do NOT use TO after the contracted form.',
            examples: [
              'We’re going to watch the match tonight. = We’re gonna watch the match tonight. (NOT: gonna to watch)',
            ],
          },
          {
            rule: 'When using "to be going to + go" we often omit the verb GO.',
            examples: [
              'Are they going to go to the meeting with us? = Are they going to the meeting with us?',
            ],
          },
          {
            rule: "Will / won't is sometimes used with adverbs (definitely, certainly, possibly, probably). In affirmative sentences adverb is used AFTER will, in negative – BEFORE won't.",
            examples: [
              'They’ve been fighting a lot, so they’ll probably break up soon.',
              'They’ve been saving money for a new house, so they probably won’t go on holiday this year.',
            ],
          },
        ],
      },
      {
        type: 'tenses-grid',
        items: [
          {
            name: 'Future Continuous',
            form: 'S + will (not) + be + Ving',
            color: 'violet',
            uses: [
              {
                title:
                  '1. An action in progress at a specific moment in the future',
                example:
                  'I will be watching my favorite TV show at 9 pm, so don’t call me. / What will you be doing this time tomorrow? / At this moment on Friday I will definitely be having drinks with my friends.',
              },
              {
                title:
                  '2. An action in progress around some time in the future',
                example:
                  'I’m really tired, I’ll be staying home the whole weekend. / In summer, I’ll be studying French in Canada. / The kids will be volunteering at school all day tomorrow.',
              },
              {
                title:
                  '3. A process in the future which is interrupted by a short action (Present Simple)',
                example:
                  'What will you be doing when the clock strikes 12? / I’ll be having an English class when you get home, so be quiet please. / The kids will be doing their homework when Santa Clause arrives.',
              },
            ],
            markers: [
              'at 9 am, this time tomorrow, at this moment on Friday, when I’m 25',
              'next couple months, this weekend, in summer, all day tomorrow',
              'when I wake up, when you get home (with Present Simple)',
            ],
          },
          {
            name: 'Future Perfect',
            form: 'S + will have + V3/ed',
            color: 'fuchsia',
            uses: [
              {
                title:
                  '1. An action which finishes before a moment in the future; the tense focuses on the result',
                example:
                  'I will have finished this book by Monday. / The kids won’t have saved enough money for a new phone by the end of the year. / I’ll have worked here for 25 years by my 30th birthday.',
              },
              {
                title:
                  '2. An action which finishes before another action in the future (Present Simple)',
                example:
                  'I’ll have lived here for my whole life before we move to Australia. / Will you have finished cooking by the time my parents arrive? / I’ll have left home when the conference ends. (i.e., before the conference ends)',
              },
            ],
            markers: [
              'by Monday, by the weekend, by the end of the year, by 2025, by my 30th birthday',
              'by the time we arrive, before we finish the story, when the conference ends',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Де правильно розташовано прислівник у заперечному реченні з won't?",
        options: [
          "They won't probably go on holiday.",
          "They probably won't go on holiday.",
          "They won't go probably on holiday.",
          "Probably they won't to go on holiday.",
        ],
        correct: 1,
        explanation:
          "У стверджувальних реченнях прислівник ставиться ПІСЛЯ will (will probably), а в заперечних — ПЕРЕД won't (probably won't).",
      },
      {
        q: 'Оберіть правильну форму: «I _____ this book by Monday.»',
        options: [
          'will be finishing',
          'will have finished',
          'am gonna to finish',
          'will finish',
        ],
        correct: 1,
        explanation:
          "Маркер 'by Monday' вказує на дію, яка завершиться до певного моменту в майбутньому (Future Perfect).",
      },
      {
        q: "Як правильно скоротити «We're going to watch» у неформальному мовленні?",
        options: [
          "We're gonna to watch",
          "We're gonna watch",
          'We gonna watching',
          "We're go to watch",
        ],
        correct: 1,
        explanation:
          "Після розмовної форми 'gonna' частка 'to' НЕ вживається: We're gonna watch.",
      },
    ],
  },
  {
    id: 'future-phrases',
    number: '03',
    title: 'Phrases with a Future Meaning',
    subtitle:
      'Конструкції для вираження планів, ймовірності та неминучих подій',
    badge: 'Structures',
    sections: [
      {
        type: 'table',
        headers: ['Structure', 'Case of Use', 'Example'],
        rows: [
          [
            'BE LIKELY TO + V',
            'strong possibility',
            'Mom is likely to be angry after we tell her the news.\nWhat is likely to happen now?',
          ],
          [
            'BE UNLIKELY TO + V',
            'weak possibility',
            'We are unlikely to come up with a better idea.\nAlison is unlikely to read this book; she hates fantasy.',
          ],
          [
            'MAY / MIGHT / COULD',
            'possibility, something we are not certain about',
            'Our dress code rules might change completely.\nWe could spend the weekend doing nothing.\nThey may go out tonight, but they’re not sure.',
          ],
          [
            'BE HOPING TO + V',
            'plans you hope will come true',
            'My sister’s hoping to move back in with our parents.\nI’m hoping to get a promotion this year.',
          ],
          [
            'BE PLANNING TO + V',
            'general plans',
            'Alex and Brenda are planning to start a family after they set up their own business.\nWho’s planning to be at the party?',
          ],
          [
            'BE THINKING OF + Ving',
            'general plans',
            'We’re thinking of changing the company policy.\nI’m thinking of applying for a scholarship.',
          ],
          [
            'BE DUE TO + V',
            'something that is scheduled to happen',
            'My grandmother is due to retire next year.\nYou are due to hand in your research papers on Monday.',
          ],
          [
            'BE ABOUT TO + V',
            'an event that we expect to happen in the near future or something that is imminent',
            'The ceremony is about to begin.\nI’m about to have dinner, can I call you later?',
          ],
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Phrases with a Future Meaning',
        tips: [
          {
            rule: 'Do NOT use "could" in the negative form to talk about future possibility. Use may not / might not instead.',
            examples: [
              '❌ You could not like the music they’re going to play at the party.',
              '✅ You may / might not like the music they’re going to play at the party.',
            ],
          },
          {
            rule: "Do NOT use a time expression with 'be about to'; it already means 'very soon'.",
            examples: [
              '❌ The play is about to start in 10 minutes.',
              '✅ The play is about to start.',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'Яка форма дієслова вживається після конструкції «BE THINKING OF»?',
        options: [
          'Інфінітив з to (to change)',
          'Герундій V-ing (changing)',
          'Голий інфінітив (change)',
          'V3/ed (changed)',
        ],
        correct: 1,
        explanation:
          "Після прийменника 'of' у фразі 'be thinking of' завжди вживається герундій (V-ing): We're thinking of changing.",
      },
      {
        q: 'Яке речення є граматично НЕПРАВИЛЬНИМ?',
        options: [
          'The ceremony is about to begin.',
          'The play is about to start in 10 minutes.',
          'You are due to hand in your papers on Monday.',
          'Alison is unlikely to read this book.',
        ],
        correct: 1,
        explanation:
          "З конструкцією 'be about to' не можна вживати конкретні вказівники часу (напр. 'in 10 minutes'), оскільки вона вже означає «ось-ось».",
      },
      {
        q: 'Як правильно висловити заперечну ймовірність у майбутньому?',
        options: [
          "You couldn't like the music at the party.",
          'You may / might not like the music at the party.',
          'You are unlikely liking the music.',
          'You about not to like the music.',
        ],
        correct: 1,
        explanation:
          "Для майбутньої заперечної ймовірності не вживається 'could not' — використовуйте 'may not' або 'might not'.",
      },
    ],
  },
  {
    id: 'past-tenses',
    number: '04',
    title: 'Past Tenses & Used to / Would',
    subtitle: 'Минулі часи та вираження звичок і станів у минулому',
    badge: 'Tenses',
    sections: [
      {
        type: 'tenses-grid',
        items: [
          {
            name: 'Past Simple',
            form: 'V2 / ed',
            color: 'amber',
            uses: [
              {
                title: 'Main past events, finished actions in the past',
                example: 'They returned from their trip last week.',
              },
            ],
            markers: [
              'last year / month / week',
              'in 2005 / February',
              'yesterday / the day before yesterday',
              'when I was a student / when we lived there',
              'some time / three months / a few weeks ago',
            ],
          },
          {
            name: 'Past Continuous',
            form: 'was / were + Ving',
            color: 'orange',
            uses: [
              {
                title:
                  'Background information – actions in progress when the main events happened (at a specific moment in the past)',
                example:
                  'We were driving through the city when we heard the news. / I was listening to a podcast at 8 last night.',
              },
            ],
            markers: [
              'last night at 6 p.m.',
              'when you phoned',
              'while we were studying',
            ],
          },
          {
            name: 'Past Perfect',
            form: 'had + V3/ed',
            color: 'rose',
            uses: [
              {
                title:
                  'Events, finished activities and information that happened before the main events in the past or before another past action',
                example:
                  'When they introduced Rick, I realized I had met him before. / Before we came to the restaurant, we had booked a table.',
              },
            ],
            markers: ['after', 'before', 'by the time', 'until'],
          },
          {
            name: 'Past Perfect Continuous',
            form: 'had + been + Ving',
            color: 'pink',
            uses: [
              {
                title:
                  'Activities that went on before or up to a specified point in time in the past',
                example:
                  'I did not feel well at the meeting because I had been suffering from flu since the day before. / I had been studying the subject for quite some time before I read the book.',
              },
            ],
            markers: ['before', 'when', 'for 3 years', 'since 2016'],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Past Tenses & Used to / Would',
        tips: [
          {
            rule: '1. Remember that we don’t use state verbs in continuous tenses.',
            examples: [
              'I had wanted to try bungee jumping for a while before I finally decided to do it. (NOT: I had been wanting...)',
            ],
          },
          {
            rule: '2. You can use past simple if the order of past events is clear from the context.',
            examples: ['I woke up, had coffee and left for work.'],
          },
          {
            rule: "3. Used to / Would: We use used to / would to talk about past actions or states that happened regularly in the past but don't anymore (something has changed). Use WOULD ONLY with action verbs and NOT with state verbs. Use USED TO with all verbs. Pay attention that the negative form is didn't use to.",
            examples: [
              '✅ I used to like Rammstein when I was a teenager.',
              '❌ NOT: I would like Rammstein when I was a teenager. (like = state verb)',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'Оберіть правильний варіант: «I _____ Rammstein when I was a teenager.»',
        options: [
          'would like',
          'used to like',
          'had been liking',
          "didn't used to like",
        ],
        correct: 1,
        explanation:
          "'Like' — це дієслово стану (state verb). З дієсловами стану в минулому вживається лише 'used to', але не 'would'.",
      },
      {
        q: "Яка правильна заперечна форма конструкції 'used to'?",
        options: [
          "didn't used to",
          "didn't use to",
          'used not to be',
          "wouldn't use to",
        ],
        correct: 1,
        explanation:
          "У запереченні з допоміжним дієсловом did закінчення -d зникає: didn't use to.",
      },
      {
        q: 'Чому в реченні «I woke up, had coffee and left for work» вжито Past Simple замість Past Perfect?',
        options: [
          'Це розклад',
          'Послідовність подій зрозуміла з контексту',
          'Це дієслова стану',
          'Це гіпотетична ситуація',
        ],
        correct: 1,
        explanation:
          'Якщо події йдуть одна за одною в хронологічному порядку і це зрозуміло з контексту, вживається Past Simple.',
      },
    ],
  },
  {
    id: 'modals',
    number: '05',
    title: 'Modals',
    subtitle:
      'Функції модальних дієслів: CAN, COULD, MAY, MIGHT, MUST, HAVE TO, SHOULD',
    badge: 'Modals',
    sections: [
      {
        type: 'modals-cards',
        modals: [
          {
            verb: 'CAN',
            color: 'teal',
            pairs: [
              {
                num: '1',
                sentence: 'Can I help you with anything?',
                letter: 'A',
                func: 'offer',
              },
              {
                num: '2',
                sentence: "You can't be serious!",
                letter: 'B',
                func: 'logical assumption',
              },
              {
                num: '3',
                sentence: "You can't smoke in this building.",
                letter: 'C',
                func: 'prohibition',
              },
              {
                num: '4',
                sentence: 'You can try restarting your computer.',
                letter: 'D',
                func: 'suggestion',
              },
              {
                num: '5',
                sentence: 'Can you help me with these boxes?',
                letter: 'E',
                func: 'request',
              },
              {
                num: '6',
                sentence: 'Can I use your phone? – Sure, you can take it.',
                letter: 'F',
                func: 'permission',
              },
              {
                num: '7',
                sentence: 'I can speak three languages fluently.',
                letter: 'G',
                func: 'ability',
              },
              {
                num: '8',
                sentence: 'It can get very hot in the desert.',
                letter: 'H',
                func: 'general possibility',
              },
            ],
          },
          {
            verb: 'COULD',
            color: 'cyan',
            pairs: [
              {
                num: '1',
                sentence:
                  'When I was younger, I could run 5 kilometres in 15 minutes.',
                letter: 'A',
                func: 'ability in the past',
              },
              {
                num: '2',
                sentence: 'We could go to the movies together.',
                letter: 'B',
                func: 'suggestion',
              },
              {
                num: '3',
                sentence: 'Could you please help me with these numbers?',
                letter: 'C',
                func: 'polite request',
              },
              {
                num: '4',
                sentence: 'Could I use your phone?',
                letter: 'D',
                func: 'polite permission',
              },
              {
                num: '5',
                sentence: 'She could be the one who left the door open.',
                letter: 'E',
                func: 'possibility',
              },
            ],
          },
          {
            verb: 'MAY',
            color: 'emerald',
            pairs: [
              {
                num: '1',
                sentence: 'May I have that glass, please?',
                letter: 'A',
                func: 'formal request',
              },
              {
                num: '2',
                sentence: 'It may rain tonight.',
                letter: 'B',
                func: 'possibility',
              },
              {
                num: '3',
                sentence: 'May I leave the room? – No, you may not.',
                letter: 'C',
                func: 'permission',
              },
              {
                num: '4',
                sentence: 'May I help you with your luggage?',
                letter: 'D',
                func: 'formal offer',
              },
            ],
          },
          {
            verb: 'MIGHT',
            color: 'indigo',
            pairs: [
              {
                num: '1',
                sentence: 'Might I borrow your pen for a moment?',
                letter: 'A',
                func: 'polite request',
              },
              {
                num: '2',
                sentence: 'We might be late if the traffic gets worse.',
                letter: 'B',
                func: 'possibility',
              },
              {
                num: '3',
                sentence: 'You might want to see the doctor about that cough.',
                letter: 'C',
                func: 'polite suggestion',
              },
            ],
          },
          {
            verb: 'MUST',
            color: 'rose',
            pairs: [
              {
                num: '1',
                sentence: 'You must try the cheesecake here; it’s amazing.',
                letter: 'A',
                func: 'strong advice',
              },
              {
                num: '2',
                sentence: "You mustn't drink when you drive.",
                letter: 'B',
                func: 'prohibition',
              },
              {
                num: '3',
                sentence: 'It must be really hard to work here.',
                letter: 'C',
                func: 'logical assumption',
              },
              {
                num: '4',
                sentence: 'I must wear a helmet when riding a bike.',
                letter: 'D',
                func: 'internal obligation or necessity',
              },
              {
                num: '5',
                sentence: 'All visitors must take their shoes off.',
                letter: 'E',
                func: 'rules',
              },
            ],
          },
          {
            verb: 'HAVE TO',
            color: 'amber',
            pairs: [
              {
                num: '1',
                sentence: 'You have to watch this movie; you’re gonna love it.',
                letter: 'A',
                func: 'strong advice',
              },
              {
                num: '2',
                sentence: 'I have to submit the text till tomorrow.',
                letter: 'B',
                func: 'external obligation or necessity',
              },
              {
                num: '3',
                sentence: 'We don’t have to do this task if we don’t want to.',
                letter: 'C',
                func: 'no obligation',
              },
            ],
          },
          {
            verb: 'SHOULD',
            color: 'violet',
            pairs: [
              {
                num: '1',
                sentence: 'We should cut down on our expenditures.',
                letter: 'A',
                func: 'advice',
              },
              {
                num: '2',
                sentence: 'The train should arrive at 5 pm.',
                letter: 'B',
                func: 'probability',
              },
              {
                num: '3',
                sentence: 'All people should have access to clean water.',
                letter: 'C',
                func: 'expectation',
              },
            ],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Modals & Semi-modals',
        tips: [
          {
            rule: 'Modal-meaning verbs: NEED TO (necessity), BE ABLE TO (ability), MANAGE TO (ability), BE SUPPOSED TO (expectation).',
            examples: [
              'I need to go to bed early tonight. I have an important exam in the morning.',
              'I was able to track my Secret Santa package to the sender.',
              'How do you manage to balance work and personal life?',
              'All people are supposed to be equal.',
            ],
          },
          {
            rule: "Use COULD only for general ability in the past. For specific situations, use BE ABLE TO / MANAGE TO; COULDN'T can be used for general and specific situations.",
            examples: [
              'I could dance tango when I was 10. (general)',
              'I was able to find a really cool sweater at a discount. / Did you manage to get someone to fix your AC? (specific)',
              "I couldn't read until I was in middle school. / We couldn't buy the tickets to Arctic Monkeys; they sold out in 5 minutes.",
            ],
          },
          {
            rule: 'Use BE ABLE TO when you want to talk about ability after another verb.',
            examples: [
              'I want to be able to speak Japanese fluently. / I enjoy being able to help others.',
            ],
          },
          {
            rule: 'Use MUST for internal obligation (something you feel is important for you). Use HAVE TO for external obligation (something you have no choice in). In the past, use HAD TO for both.',
            examples: [
              'I must work hard if I want my business to succeed.',
              'I have to work on Sunday because it’s my turn to do the weekend shift.',
            ],
          },
          {
            rule: 'When we talk about possibility, MAY / MIGHT / COULD are interchangeable. For general possibility, we use CAN.',
            examples: [
              'Winters can be really cold in Alaska. (general)',
              'This winter could/may/might be really cold; we need to stock up. (specific)',
            ],
          },
          {
            rule: 'To give polite recommendations, use COULD TRY and MIGHT WANT. Use SHALL to make an offer or suggestion.',
            examples: [
              'You could try learning a new language if you want to train your memory.',
              'You might want to start looking for a new job.',
              'Shall we eat out tonight? / Shall we?',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: "Яка функція дієслова 'can' у реченні: «It can get very hot in the desert.»?",
        options: [
          'permission',
          'general possibility',
          'request',
          'logical assumption',
        ],
        correct: 1,
        explanation:
          'Для вираження загальної можливості (general possibility) використовується CAN.',
      },
      {
        q: 'Оберіть правильний варіант для конкретної ситуації в минулому: «I _____ find a really cool sweater at a discount.»',
        options: ['could', 'was able to', 'can', 'might'],
        correct: 1,
        explanation:
          "Для одноразового успіху в конкретній ситуації в минулому використовуємо 'was/were able to' або 'managed to', а не 'could'.",
      },
      {
        q: "Яку функцію виконує 'might' у реченні: «You might want to see the doctor about that cough.»?",
        options: [
          'polite request',
          'polite suggestion',
          'prohibition',
          'external obligation',
        ],
        correct: 1,
        explanation:
          "Фрази 'might want' та 'could try' використовуються для ввічливих рекомендацій/порад (polite suggestion).",
      },
    ],
  },
  {
    id: 'past-modals',
    number: '06',
    title: 'Past Modals',
    subtitle:
      'Модальні дієслова в минулому: дедукція, жаль, критика та припущення',
    badge: 'Modals',
    sections: [
      {
        type: 'table',
        headers: ['Form', 'Use', 'Example'],
        rows: [
          [
            "SHOULD HAVE + V3/ed\nSHOULDN'T HAVE + V3/ed",
            'regret or criticism',
            "We should have moved abroad when we had a chance.\nYou shouldn't have been rude to the cop.",
          ],
          [
            'COULD HAVE + V3/ed',
            'possibility in the past',
            'I don’t know where my passport is. I could have lost it anywhere.',
          ],
          [
            'COULD HAVE + V3/ed',
            'criticism',
            'You could have spent a bit more time preparing for the test.',
          ],
          [
            'COULD HAVE + V3/ed',
            'something we had a chance to do but decided not to',
            'We could have bought a house last year but decided to save a bit more money.',
          ],
          [
            'MIGHT HAVE + V3/ed',
            'possibility in the past',
            'Tom might have forgotten about the party.',
          ],
          [
            'MIGHT HAVE + V3/ed',
            'criticism',
            'You might have charged your phone before going to the forest!',
          ],
          [
            'MAY HAVE + V3/ed',
            'possibility in the past',
            'A: Who knocked at the door?\nB: I don’t know. It may have been the delivery guy.',
          ],
          [
            'MUST HAVE + V3/ed',
            'deduction; I’m pretty sure it happened this way',
            'My phone is not here. I must have left it in the car.',
          ],
          [
            "CAN'T / COULDN'T HAVE + V3/ed",
            "deduction; I’m pretty sure it didn't happen this way",
            "Mike didn’t study at all. He can't have passed the test by himself.\nYou have no money. You couldn't have bought this Rolex. Did you steal it?",
          ],
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Past Modals',
        tips: [
          {
            rule: 'Don’t confuse MUST HAVE + V3/ed (deduction in the past) with HAD TO (obligation in the past).',
            examples: [
              'A: Did we meet before? You look familiar. — B: You must have seen me at the conference. (deduction: I’m pretty sure)',
              'A: Why are you late? — B: I had to see the client. (obligation: it was necessary)',
            ],
          },
          {
            rule: "Use SHOULDN'T HAVE as a polite way to thank someone for what they did.",
            examples: [
              "A: I cleaned up the apartment while you were sleeping. — B: Oh, you’re so sweet. You shouldn't have.",
            ],
          },
          {
            rule: "Use NOT only with MAY / MIGHT when you talk about possibility in the past (not couldn't have for possibility).",
            examples: [
              "She may / might not have received the invitation yet; that's why she hasn't replied.",
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: "«Mike didn't study at all. He _____ passed the test by himself.»",
        options: ['must have', "can't have", 'should have', 'may not have'],
        correct: 1,
        explanation:
          "Для впевненого заперечного висновку (deduction: я впевнений, що цього не могло статися) вживаємо 'can't have + V3' або 'couldn't have + V3'.",
      },
      {
        q: "Що означає фраза «Oh, you're so sweet. You shouldn't have.» у відповідь на добрий вчинок?",
        options: [
          'Критика за помилку',
          'Ввічлива подяка («Не варто було»)',
          'Заборона в минулому',
          'Невпевненість',
        ],
        correct: 1,
        explanation:
          "'You shouldn't have' використовується як ввічливий спосіб подякувати за подарунок або допомогу.",
      },
      {
        q: 'Які модальні дієслова вживаються із запереченням NOT для вираження можливості в минулому?',
        options: [
          "can't / couldn't",
          'may not / might not',
          "mustn't",
          "shouldn't",
        ],
        correct: 1,
        explanation:
          "Для можливості в минулому із запереченням вживаємо лише 'may not have' або 'might not have'.",
      },
    ],
  },
  {
    id: 'gerund-infinitive',
    number: '07',
    title: 'Gerund vs. Infinitive',
    subtitle: 'Списки дієслів, фрази, прийменники та зміна значення',
    badge: 'Verb Patterns',
    sections: [
      {
        type: 'verb-lists',
        categories: [
          {
            title: 'GERUND (-ING FORM)',
            color: 'indigo',
            groups: [
              {
                label: 'After certain verbs',
                example:
                  'I’ve never considered becoming a doctor. It’s just not for me.',
                words: [
                  'admit',
                  'appreciate',
                  'avoid',
                  'celebrate',
                  'consider',
                  'defend',
                  'delay',
                  'discuss',
                  'dislike',
                  'enjoy',
                  'escape',
                  'evade',
                  'fancy',
                  'fear',
                  'finish',
                  'forgive',
                  'imagine',
                  'keep',
                  'mention',
                  'miss',
                  'postpone',
                  'practice',
                  'recall',
                  'recommend',
                  'resist',
                  'risk',
                  'suggest',
                  'tolerate',
                ],
              },
              {
                label: 'After certain set phrases',
                example: 'It’s no use waiting for him; he’s not going to come.',
                words: [
                  'be busy',
                  'be worth',
                  'can’t help',
                  'can’t stand',
                  'don’t mind',
                  'feel like',
                  'have trouble',
                  'how about',
                  'use / good',
                  'it’s no use',
                  'there’s no point',
                ],
              },
              {
                label: 'After prepositions (often part of a fixed phrase)',
                example: 'He succeeded in fixing his bike at last.',
                words: [
                  'accuse of',
                  'apologize for',
                  'be tired of',
                  'be keen on',
                  'blame for',
                  'boast about',
                  'burst out',
                  'decide against',
                  'dream about',
                  'get used to',
                  'give up',
                  'insist on',
                  'look forward to',
                  'prevent from',
                  'succeed in',
                  'think about',
                ],
              },
              {
                label: 'As a subject or object (as a noun)',
                example:
                  'Diving can be much more challenging than jumping with a parachute.',
                words: [],
              },
            ],
          },
          {
            title: 'INFINITIVE WITH TO',
            color: 'emerald',
            groups: [
              {
                label: 'After certain verbs',
                example:
                  'The goalkeeper refused to answer the reporter’s questions about the missed goal.',
                words: [
                  'agree',
                  'afford',
                  'appear',
                  'arrange',
                  'beg',
                  'choose',
                  'dare',
                  'decide',
                  'expect',
                  'fail',
                  'hesitate',
                  'hope',
                  'learn',
                  'manage',
                  'need',
                  'offer',
                  'plan',
                  'prepare',
                  'pretend',
                  'promise',
                  'prove',
                  'refuse',
                  'seem',
                  'swear',
                  'tend',
                ],
              },
              {
                label: 'After semi-fixed phrases',
                example: 'He was the first to leave the table.',
                words: [
                  "it's good",
                  'be lucky',
                  'be the first',
                  'be necessary',
                  'be something',
                  'it’s time',
                  'have the opportunity',
                  'have the chance',
                ],
              },
              {
                label: 'After certain verbs with an object',
                example:
                  'Ann’s parents encouraged her to enter a university abroad.',
                words: [
                  'advise',
                  'allow',
                  'ask',
                  'cause',
                  'convince',
                  'encourage',
                  'expect',
                  'forbid',
                  'force',
                  'invite',
                  'leave',
                  'motivate',
                  'order',
                  'permit',
                  'persuade',
                  'remind',
                  'teach',
                  'tell',
                  'warn',
                ],
              },
              {
                label: 'To express purpose / aim',
                example:
                  'I’ve signed up for the courses to improve my English.',
                words: [],
              },
            ],
          },
          {
            title: 'BARE INFINITIVE (WITHOUT TO)',
            color: 'amber',
            groups: [
              {
                label: 'After most modal verbs',
                example: 'It might rain tonight.',
                words: ['can / could', 'may / might', 'must', 'should'],
              },
              {
                label: 'After make, let',
                example:
                  'My mother let me stay out until 23.00 when I was at school.',
                words: ['make', 'let'],
              },
              {
                label: 'After would rather, had better',
                example: 'We’d better hurry up or we’ll miss the train!',
                words: ['would rather', 'had better'],
              },
            ],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Help & Verbs of Liking/Disliking',
        tips: [
          {
            rule: 'The verb HELP can be followed by both infinitive with and without to.',
            examples: [
              'Katie helped me to finish cleaning up. = Katie helped me finish cleaning up.',
            ],
          },
          {
            rule: 'Verbs love, like, hate, prefer, can’t stand, start, begin can be followed by both gerunds and infinitives with little or no difference in meaning.',
            examples: [
              'I started to attend English courses. = I started attending English courses.',
            ],
          },
          {
            rule: 'In American English vs British English nuances after verbs of liking/disliking:',
            examples: [
              'AmE: "I like skiing" (enjoys doing or watching it) vs "I like to ski" (actually does it; NOT: I like to box, but I’ve never tried).',
              'BrE: Verb + gerund = general preference ("I like watching thrillers and dramas"). Verb + to-infinitive = good idea / specific situation ("I like to watch a romantic comedy when I’m alone and feel sad" / "I prefer to stay at home during such thunderstorms").',
            ],
          },
        ],
      },
      {
        type: 'table',
        headers: [
          'Verb',
          '+ Gerund (-ing)',
          '+ Infinitive with TO (or Bare Infinitive)',
        ],
        rows: [
          [
            'STOP',
            'finish an action:\nHe stopped smoking and returned to the flat.',
            'stop one action to do another / purpose:\nWhen he arrived at the station, he stopped to smoke.',
          ],
          [
            'REMEMBER\nFORGET',
            "past memory:\nI remember visiting the zoo when I was ten.\nI'll never forget meeting her for the first time.",
            "need to do something:\nRemember to buy milk on your way home.\nDon't forget to phone Alice in the evening.",
          ],
          [
            'REGRET',
            'feel sorry for doing something in the past:\nI regret telling her that. Now she is not talking to me.',
            'be sorry to announce bad news:\nI regret to tell you that your credit card is blocked.',
          ],
          [
            'TRY',
            'experiment / method to solve a problem:\nI have a headache. – Try taking some painkillers.\nWhy don’t you try adding more sugar in your coffee?',
            'make an effort to do something difficult:\nShe tried to lose weight for the summer, but the diet wasn’t effective.',
          ],
          [
            'SEE, WATCH, HEAR, NOTICE, SMELL\n(verbs of perception)',
            '+ object + gerund (action in progress / part of action):\nI heard him singing in the bathroom when I arrived home.',
            '+ object + bare infinitive (whole action from beginning to end):\nI heard her sing beautiful cover versions of three of my favourite songs at the concert yesterday.',
          ],
        ],
      },
    ],
    quiz: [
      {
        q: 'Оберіть правильний варіант: «I regret _____ you that your credit card is blocked.»',
        options: ['telling', 'to tell', 'tell', 'having told'],
        correct: 1,
        explanation:
          "'Regret + to infinitive' вживається, коли ми з жалем повідомляємо погану новину.",
      },
      {
        q: 'Яка різниця між «I heard him singing» та «I heard her sing three songs»?',
        options: [
          'Немає різниці',
          '-ing = частина дії в процесі; bare infinitive = уся дія від початку до кінця',
          '-ing = минулий час; bare infinitive = майбутній',
          'bare infinitive вживається лише з запереченням',
        ],
        correct: 1,
        explanation:
          'Після дієслів сприйняття (see, hear, watch) gerund позначає дію в процесі, а голий інфінітив — завершену дію від початку до кінця.',
      },
      {
        q: 'Яке з цих дієслів вимагає після себе ГЕРУНДІЙ (-ing)?',
        options: ['refuse', 'afford', 'postpone', 'manage'],
        correct: 2,
        explanation:
          "'Postpone' (відкладати) входить до списку дієслів, після яких вживається герундій (postpone doing).",
      },
    ],
  },
  {
    id: 'conditionals-0-3',
    number: '08',
    title: 'Conditional Types 0–3',
    subtitle: 'Умовні речення 0, 1, 2 та 3 типів і альтернативні сполучники',
    badge: 'Conditionals',
    sections: [
      {
        type: 'conditionals-table',
        items: [
          {
            type: 'Zero Conditional',
            rule: 'Things that are always or generally true',
            patterns: [
              {
                ifClause: 'If + present simple',
                mainClause: 'present simple',
                exIf: 'When / if the sun shines,',
                exMain: 'snow melts.',
              },
              {
                ifClause: 'If + present simple',
                mainClause: 'present simple',
                exIf: 'When I come to my granny,',
                exMain: 'she usually cooks borsch.',
              },
              {
                ifClause: 'If + present simple',
                mainClause: 'bare infinitive',
                exIf: 'If you have a headache,',
                exMain: 'take some painkillers.',
              },
              {
                ifClause: 'If + present simple',
                mainClause: 'bare infinitive',
                exIf: 'If you come to our city,',
                exMain: 'give me a call.',
              },
            ],
          },
          {
            type: 'First Conditional',
            rule: 'Possible future situations; offers and suggestions; warnings',
            patterns: [
              {
                ifClause: 'If + present tense',
                mainClause: 'future tense / a modal verb',
                exIf: 'If it rains tomorrow,',
                exMain: 'we won’t go on a picnic.',
              },
              {
                ifClause: 'If + present tense',
                mainClause: 'future tense / a modal verb',
                exIf: 'If I’ve seen this film before,',
                exMain: 'I’ll tell you.',
              },
              {
                ifClause: 'If + present tense',
                mainClause: 'future tense / a modal verb',
                exIf: 'If you need a ticket,',
                exMain: 'I can get you one.',
              },
              {
                ifClause: 'If + present tense',
                mainClause: 'future tense / a modal verb',
                exIf: 'If you don’t wear warm clothes,',
                exMain: 'you may get a cold.',
              },
            ],
          },
          {
            type: 'Second Conditional',
            rule: 'Present or future situations which are hypothetical or unlikely to happen',
            patterns: [
              {
                ifClause: 'If + past tense',
                mainClause: 'would / could + V1',
                exIf: 'If I won a million dollars,',
                exMain: 'I would buy a flat.',
              },
              {
                ifClause: 'If + past tense',
                mainClause: 'would / could + V1',
                exIf: 'If I were you,',
                exMain: 'I wouldn’t eat junk food.',
              },
              {
                ifClause: 'If + past tense',
                mainClause: 'would / could + V1',
                exIf: 'If Ann didn’t work so much,',
                exMain: "she'd come to the party tonight.",
              },
              {
                ifClause: 'If + past tense',
                mainClause: 'would / could + V1',
                exIf: "If I weren't so busy,",
                exMain: 'I could be at the beach now.',
              },
            ],
          },
          {
            type: 'Third Conditional',
            rule: 'Hypothetical situations in the past; regrets about the past',
            patterns: [
              {
                ifClause: 'If + past perfect',
                mainClause: 'would + have + V3/ed',
                exIf: 'If I had got up earlier,',
                exMain: 'I wouldn’t have come late to work.',
              },
              {
                ifClause: 'If + past perfect',
                mainClause: 'would + have + V3/ed',
                exIf: 'If you’d phoned me yesterday,',
                exMain: 'I would’ve helped you.',
              },
              {
                ifClause: 'If + past perfect',
                mainClause: 'would + have + V3/ed',
                exIf: 'If Van Gogh hadn’t become an artist,',
                exMain: 'we would have never seen his paintings.',
              },
            ],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Conditionals & Conjunctions',
        tips: [
          {
            rule: 'We can change the order of clauses without changing the meaning, but we use a comma ONLY when the if-clause comes first.',
            examples: [
              'If the sun shines, snow melts. = Snow melts if the sun shines.',
            ],
          },
          {
            rule: 'Use AS LONG AS, PROVIDING / PROVIDED (THAT), ON CONDITION THAT to mean "if / only if" usually with real conditionals, when the speaker has certain conditions.',
            examples: [
              'I’ll pass the test providing I answer at least 80 out of 100 questions right.',
            ],
          },
          {
            rule: 'Use AS SOON AS to express that you will do something immediately after something else.',
            examples: [
              'As soon as I come home, I’ll phone you. (I’ll phone you right after I come home)',
            ],
          },
          {
            rule: 'Use SUPPOSING / SUPPOSE, IMAGINE, LET’S SAY when something is unlikely to happen (usually with hypothetical conditionals).',
            examples: [
              'Supposing you became president, what would you do? (Imagine you became president)',
            ],
          },
          {
            rule: 'Use UNLESS to express “if ... not”.',
            examples: [
              'We’ll go on a picnic unless it rains. = We’ll go on a picnic if it doesn’t rain.',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'Замініть частину речення без зміни змісту: «We’ll go on a picnic if it doesn’t rain.»',
        options: [
          'unless it rains',
          "unless it doesn't rain",
          'providing it rains',
          'supposing it rains',
        ],
        correct: 0,
        explanation:
          "'Unless' вже містить заперечення (= if ... not), тому після нього вживається стверджувальне дієслово: unless it rains.",
      },
      {
        q: 'Який тип умовного речення використовується для жалю про минуле (regrets about the past)?',
        options: [
          'Zero Conditional',
          'First Conditional',
          'Second Conditional',
          'Third Conditional',
        ],
        correct: 3,
        explanation:
          'Third Conditional (If + Past Perfect, would have + V3) описує нереальні ситуації та жаль про минуле.',
      },
      {
        q: 'Коли між частинами умовного речення ставиться кома?',
        options: [
          'Завжди',
          'Ніколи',
          'Тільки коли підрядне речення умови (if-clause) стоїть на першому місці',
          'Тільки в Second Conditional',
        ],
        correct: 2,
        explanation:
          'Кома ставиться лише тоді, коли речення починається з умови: If X, Y. Якщо Y if X — кома не потрібна.',
      },
    ],
  },
  {
    id: 'mixed-conditionals',
    number: '09',
    title: 'Mixed Conditionals',
    subtitle: 'Змішані типи умовних речень (2+3 та 3+2)',
    badge: 'Conditionals',
    sections: [
      {
        type: 'mixed-diagram',
      },
      {
        type: 'conditionals-table',
        items: [
          {
            type: 'Mixed Conditional (2nd + 3rd type)',
            rule: 'A hypothetical present situation and its probable past result',
            patterns: [
              {
                ifClause: 'If + past simple',
                mainClause: 'would + have + V3/ed',
                exIf: 'If she weren’t so lazy, (but she is always lazy)',
                exMain:
                  'she would have finished her project yesterday. (she didn’t finish it)',
              },
              {
                ifClause: 'If + past simple',
                mainClause: 'would + have + V3/ed',
                exIf: 'If I didn’t have to work today, (but I have to work)',
                exMain:
                  "I would’ve slept until 2 p.m. (I didn't sleep until 2 p.m.)",
              },
            ],
          },
          {
            type: 'Mixed Conditional (3rd + 2nd type)',
            rule: 'A hypothetical past condition and its probable result in the present',
            patterns: [
              {
                ifClause: 'If + past perfect',
                mainClause: 'would + V1',
                exIf: "If Ann had accepted that offer, (Ann didn't accept it)",
                exMain:
                  "she’d have a great job at the moment. (she doesn't have it)",
              },
              {
                ifClause: 'If + past perfect',
                mainClause: 'would + V1',
                exIf: 'If Sara hadn’t eaten so much chocolate, (but she did)',
                exMain:
                  'she wouldn’t have a stomach ache now. (she has it now)',
              },
            ],
          },
        ],
      },
      {
        type: 'use-it-right',
        topicTitle: 'Mixed Conditionals',
        tips: [
          {
            rule: '1. Use modal verbs COULD / MIGHT instead of would to show less certainty.',
            examples: [
              'I could / might be in Paris already if the plane hadn’t been delayed.',
            ],
          },
          {
            rule: '2. Use the continuous form of the verb to emphasize duration or an action in progress.',
            examples: [
              'If you hadn’t been working so much lately, you’d have some time to spend on your hobbies.',
              'If I’d managed to get a visa in time, I’d be skiing in Austria now.',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        q: '«If Sara hadn’t eaten so much chocolate, she _____ a stomach ache now.»',
        options: [
          "wouldn't have had",
          "wouldn't have",
          "won't have",
          "hadn't had",
        ],
        correct: 1,
        explanation:
          "Умова в минулому (If + Past Perfect), але результат у теперішньому ('now' -> would + V1): Mixed 3rd + 2nd.",
      },
      {
        q: "«If she weren't so lazy, she _____ her project yesterday.»",
        options: [
          'would finish',
          'would have finished',
          'finished',
          'had finished',
        ],
        correct: 1,
        explanation:
          "Постійна характеристика в теперішньому (If + Past Simple) вплинула на результат у минулому ('yesterday' -> would have + V3): Mixed 2nd + 3rd.",
      },
    ],
  },
  {
    id: 'reported-speech',
    number: '10',
    title: 'Reported Speech & Reporting Verbs',
    subtitle: 'Непряма мова, узгодження часів, питання та дієслова-введення',
    badge: 'Speech',
    sections: [
      {
        type: 'reported-overview',
      },
      {
        type: 'use-it-right',
        topicTitle: 'Reported Speech Exceptions',
        tips: [
          {
            rule: '1. When the reporting verb is in the present tense, the tenses in reported speech are the same as in direct speech.',
            examples: [
              "“I haven't seen him since he came out of prison.” → He claims he hasn't seen him since he came out of prison.",
            ],
          },
          {
            rule: '2. No tense change is possible when the situation is still true or relates to a point in time which is still in the future, even when the original speech is reported.',
            examples: [
              '“I’m American.” → He explained that he is American.',
              "“We’re getting married on the 4th of July.” → They explained that they're getting married on the 4th of July.",
            ],
          },
          {
            rule: '3. Some verb forms cannot be shifted further back into the past, even when they are reported at a later date. This applies to used to, the past perfect, past modals and third conditional structures.',
            examples: [
              '“We used to go out dancing every night.” → They admitted that they used to go out dancing every night.',
            ],
          },
        ],
      },
      {
        type: 'reported-questions',
      },
      {
        type: 'reporting-verbs',
      },
    ],
    quiz: [
      {
        q: 'Перетворіть у непряму мову: «Where did he go?» → She asked...',
        options: [
          'where did he go.',
          'where he had gone.',
          'where had he gone.',
          'if he went.',
        ],
        correct: 1,
        explanation:
          'У непрямих питаннях використовується прямий порядок слів (підмет + присудок) без допоміжних do/did та зі зсувом часу назад (Past Simple → Past Perfect).',
      },
      {
        q: "Яка конструкція вживається після дієслова 'accuse'?",
        options: [
          'accuse + to + infinitive',
          'accuse + object + of + V-ing',
          'accuse + that clause',
          'accuse + object + to + infinitive',
        ],
        correct: 1,
        explanation:
          'Pattern: Verb + object + preposition + -ing → She accused him of stealing her money.',
      },
      {
        q: "Як змінюється слово 'yesterday' у непрямій мові?",
        options: [
          'that day',
          'the day before',
          'the following day',
          '2 days before',
        ],
        correct: 1,
        explanation:
          'yesterday → the day before; tomorrow → the next/following day; today → that day.',
      },
    ],
  },
  {
    id: 'passive-causative',
    number: '11',
    title: 'Passive & Causative Passive',
    subtitle:
      'Пасивний стан та каузативна конструкція (have / get something done)',
    badge: 'Voice',
    sections: [
      {
        type: 'passive-comparison',
      },
    ],
    quiz: [
      {
        q: 'Яка формула Causative Passive?',
        options: [
          'be + V3/ed',
          'have / get + object + V3/ed',
          'have / get + V-ing + object',
          'to be + having + V3',
        ],
        correct: 1,
        explanation:
          'Causative Passive будується за формулою: have / get + object + past participle (V3/ed).',
      },
      {
        q: "Коли в пасивному стані використовується прийменник 'with', а коли 'by'?",
        options: [
          'by = інструмент, with = виконавець',
          'by = хто виконав дію, with = чим/яким інструментом виконано дію',
          'Обидва однакові',
          'with вживається лише в майбутньому часі',
        ],
        correct: 1,
        explanation:
          "'By' вказує на виконавця дії (by a group of teachers), а 'with' — на інструмент або засіб (with chopsticks).",
      },
      {
        q: 'У яких часах НЕ використовується звичайний Passive Voice?',
        options: [
          'Continuous tenses',
          'Perfect tenses',
          'Perfect Continuous tenses',
          'Modal verbs',
        ],
        correct: 2,
        explanation:
          "Звичайний Passive не вживається у часах групи Perfect Continuous (на відміну від Causative Passive, де можливе 'have been having ... painted').",
      },
    ],
  },
];

export const COLOR_MAP = {
  indigo: {
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    badge: 'bg-indigo-600 text-white',
    text: 'text-indigo-900',
  },
  sky: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    badge: 'bg-sky-600 text-white',
    text: 'text-sky-900',
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-600 text-white',
    text: 'text-emerald-900',
  },
  teal: {
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    badge: 'bg-teal-600 text-white',
    text: 'text-teal-900',
  },
  violet: {
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    badge: 'bg-violet-600 text-white',
    text: 'text-violet-900',
  },
  fuchsia: {
    bg: 'bg-fuchsia-50',
    border: 'border-fuchsia-200',
    badge: 'bg-fuchsia-600 text-white',
    text: 'text-fuchsia-900',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-600 text-white',
    text: 'text-amber-900',
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    badge: 'bg-orange-600 text-white',
    text: 'text-orange-900',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    badge: 'bg-rose-600 text-white',
    text: 'text-rose-900',
  },
  pink: {
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    badge: 'bg-pink-600 text-white',
    text: 'text-pink-900',
  },
};

export const COLOR_STYLES = {
  indigo: {
    header: 'bg-indigo-600 text-white',
    pill: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  emerald: {
    header: 'bg-emerald-600 text-white',
    pill: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  amber: {
    header: 'bg-amber-600 text-white',
    pill: 'bg-amber-50 text-amber-900 border-amber-200',
  },
};

export const SHIFTS = [
  ['Present Simple', 'Past Simple'],
  ['Present Continuous', 'Past Continuous'],
  ['Present Perfect', 'Past Perfect'],
  ['Present Perfect Continuous', 'Past Perfect Continuous'],
  ['Past Simple', 'Past Perfect'],
  ['Past Continuous', 'Past Perfect Continuous'],
  ['Past Perfect', 'Past Perfect'],
  ['Will', 'Would'],
  ['Can', 'Could'],
];

export const TIME_SHIFTS = [
  ['today', 'that day'],
  ['yesterday', 'the day before'],
  ['2 days ago', '2 days before'],
  ['last week', 'the week before'],
  ['next month', 'the following month'],
  ['tomorrow', 'the next day / the following day'],
  ['now', 'then / at that moment'],
  ['here', 'there'],
  ['this', 'that'],
  ['these', 'those'],
];

export const PATTERNS = [
  {
    pattern: 'Verb + (that) clause',
    verbs:
      'accept, answer, boast, suggest, claim, respond, confess, insist, repeat',
    examples: [
      [
        '“Ok, he’s the best candidate.”',
        'They accepted that he was the best candidate.',
      ],
      [
        '“I have bought the biggest part of shares.”',
        'He boasted that he had bought the biggest part of shares.',
      ],
      [
        '“I ate the last piece of cake.”',
        'She confessed that she had eaten the last piece of cake.',
      ],
      [
        '“I’m telling you one more time that I’m not going to do this."',
        "He repeated that he wasn't going to do that.",
      ],
      [
        '“Let’s go to Brighton for the weekend.”',
        'I suggested that we go to Brighton for the weekend.',
      ],
    ],
  },
  {
    pattern: 'Verb + object + (that) clause',
    verbs: 'inform, remind, tell',
    examples: [
      [
        '“The meeting is cancelled.”',
        'He informed her that the meeting was cancelled.',
      ],
      [
        '“You are supposed to meet Mike at the station.”',
        'She told me that I was supposed to meet him at the station.',
      ],
    ],
  },
  {
    pattern: 'Verb + to + infinitive',
    verbs:
      'agree, claim, decide, demand, offer, promise, propose, refuse, threaten',
    examples: [
      ['“Yes, I’ll lend you money.”', 'He agreed to lend me the money.'],
      ['“I have nightmares.”', 'He claimed to have nightmares.'],
      [
        '“I will go with you to the exhibition.”',
        'He decided to go with me to the exhibition.',
      ],
      ['“Give me money!”', 'He demanded to be given the money.'],
      ['“I won’t go with you.”', 'He refused to go with me.'],
    ],
  },
  {
    pattern: 'Verb + object + to + infinitive',
    verbs:
      'advise, allow, ask, beg, warn, expect, forbid, force, invite, order, remind, persuade, tell',
    examples: [
      [
        '“Don’t come and visit me yet. I’m infectious!”',
        'She advised me not to come and visit her as she was still infectious.',
      ],
      ['“You can go home.”', 'She allowed me to go home.'],
      [
        '“Could you please show me where the shops are?”',
        'He asked me to show him where the shops were.',
      ],
      [
        '“Call me in the evening.”',
        'She expected me to call her in the evening.',
      ],
      [
        '“Come to my party next Saturday.”',
        'He invited me to come to his party the following Saturday.',
      ],
    ],
  },
  {
    pattern: 'Verb + -ing',
    verbs: 'deny, regret, suggest, forbid',
    examples: [
      ['“I didn’t take your camera.”', 'He denied taking my camera.'],
      [
        '“It’s a pity I didn’t tell him the truth.”',
        'She regretted not having told him the truth.',
      ],
    ],
  },
  {
    pattern: 'Verb + preposition + -ing',
    verbs: 'boast about, complain about, insist on, confess to, apologise for',
    examples: [
      [
        '“I have the most expensive car.”',
        'He boasted about having the most expensive car.',
      ],
      [
        '“I have noisy neighbours.”',
        'He complained about having noisy neighbors.',
      ],
      [
        '“We have to finish the report by 10 o’clock.”',
        'He insisted on finishing the report by 10 o’clock.',
      ],
      [
        '“I lied about my age to get the job.”',
        'She confessed to lying about her age to get the job.',
      ],
      ['“I’m sorry, I’m late.”', 'He apologised for being late.'],
    ],
  },
  {
    pattern: 'Verb + object + preposition + -ing',
    verbs: 'accuse of, blame for, congratulate on, thank for',
    examples: [
      [
        '“It’s you who stole my money.”',
        'She accused him of stealing her money.',
      ],
      [
        '“It’s your fault because you didn’t check the information.”',
        'He blamed me for not having checked the information.',
      ],
      ['“I appreciate your help.”', 'She thanked me for having helped her.'],
    ],
  },
];

export const CAUSATIVE_TENSES = [
  [
    'Present Simple',
    'have / has (get / gets)',
    'Ann has her hair cut once a month.',
  ],
  ['Past Simple', 'had / got', 'I had my furniture delivered yesterday.'],
  [
    'Future Simple',
    'will have / get',
    'I will have my documents approved next week.',
  ],
  [
    'Present Continuous',
    'am / is / are having / getting',
    'Kate is having her nails polished now.',
  ],
  [
    'Past Continuous',
    'was / were having / getting',
    'They were having their office decorated at 5 pm yesterday.',
  ],
  [
    'Future Continuous',
    'will be having / getting',
    'I’ll be having my eyes tested tomorrow at 5 pm.',
  ],
  [
    'Present Perfect',
    'have / has had / got',
    'Mike has already had his car repaired three times.',
  ],
  [
    'Past Perfect',
    'had had / got',
    "I forgot that we'd had our tests checked two weeks before.",
  ],
  [
    'Future Perfect',
    'will have had / got',
    'I’ll have got my new vacuum cleaner delivered by the end of the week.',
  ],
  [
    'Present Perfect Continuous',
    'have been having / getting',
    'We’ve been having our walls painted for 5 hours and the workers say they need one more hour.',
  ],
  [
    'Going to',
    'am / is / are going to have / get',
    'Lana has got a backache, so she’s going to have her back massaged next week.',
  ],
  [
    'Modal verbs',
    'modal verb + have / get',
    'Now people can have their groceries delivered from supermarkets.',
  ],
  [
    'Infinitive',
    'to have / get',
    'Today’s students are finding new and more creative ways to have their work done for them.',
  ],
  [
    'Ing - forms',
    'having / getting',
    'I’m thinking of having my hair cut very short.',
  ],
];

export const PASSIVE_TENSES = [
  [
    'Present Simple',
    'am / is / are',
    'A lot of good cars are produced in Germany.',
  ],
  ['Past Simple', 'was / were', 'The film was released in 2007.'],
  [
    'Future Simple',
    'will be',
    'The prize will be awarded to the best player of the year.',
  ],
  [
    'Present Continuous',
    'am / is / are being',
    'His emails are being answered by the secretary now.',
  ],
  [
    'Past Continuous',
    'was / were being',
    'The French minister was being interpreted at yesterday’s meeting.',
  ],
  [
    'Present Perfect',
    'have / has been',
    'The burglars haven’t been arrested yet.',
  ],
  [
    'Past Perfect',
    'had been',
    'This package had been delivered before I left the office.',
  ],
  [
    'Future Perfect',
    'will have been',
    'All exams will have been passed by the end of June.',
  ],
  [
    'Going to',
    'am / is / are going to be',
    'A new shopping mall is going to be built here.',
  ],
  [
    'Modal verbs',
    'Modal verb + be',
    'Something should be done about air pollution.',
  ],
  [
    'Infinitive',
    'to be',
    'The students want to be given feedback on their progress.',
  ],
  ['Ing - forms', 'being', 'Most people dislike being told what to do.'],
];
