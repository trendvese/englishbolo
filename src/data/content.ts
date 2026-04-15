import { CommonMistake, VocabularyWord, PracticeScenario, GrammarTip, PronunciationTip } from '../types';

export const commonMistakes: CommonMistake[] = [
  {
    id: 1,
    wrong: "I am having two brothers.",
    correct: "I have two brothers.",
    explanation: "For possession/relationships, use simple present 'have', not 'am having'.",
    hindiExplanation: "संबंध या स्वामित्व बताने के लिए 'have' का प्रयोग करें, 'am having' नहीं।",
    category: "Tense",
    level: "beginner"
  },
  {
    id: 2,
    wrong: "She is knowing the answer.",
    correct: "She knows the answer.",
    explanation: "'Know' is a stative verb and is not used in continuous form.",
    hindiExplanation: "'Know' एक stative verb है, इसे continuous form में नहीं लगाते।",
    category: "Stative Verbs",
    level: "beginner"
  },
  {
    id: 3,
    wrong: "I did not went there.",
    correct: "I did not go there.",
    explanation: "After 'did/did not', always use the base form of the verb.",
    hindiExplanation: "'did/did not' के बाद हमेशा verb का base form (V1) आता है।",
    category: "Past Tense",
    level: "beginner"
  },
  {
    id: 4,
    wrong: "He is senior than me.",
    correct: "He is senior to me.",
    explanation: "'Senior' takes 'to', not 'than'. Same with junior, superior, inferior.",
    hindiExplanation: "'Senior' के साथ 'to' लगता है, 'than' नहीं।",
    category: "Prepositions",
    level: "intermediate"
  },
  {
    id: 5,
    wrong: "I am agree with you.",
    correct: "I agree with you.",
    explanation: "'Agree' is a verb, not an adjective. Don't use 'am' before it.",
    hindiExplanation: "'Agree' एक verb है, adjective नहीं। इसके पहले 'am' नहीं लगाते।",
    category: "Verbs",
    level: "beginner"
  },
  {
    id: 6,
    wrong: "What is your good name?",
    correct: "What is your name? / May I know your name?",
    explanation: "'Good name' is a direct translation from Hindi 'शुभ नाम'. In English, simply ask 'What is your name?'",
    hindiExplanation: "'Good name' हिंदी के 'शुभ नाम' का सीधा अनुवाद है। English में बस 'What is your name?' पूछें।",
    category: "Cultural",
    level: "beginner"
  },
  {
    id: 7,
    wrong: "I passed out of college in 2020.",
    correct: "I graduated from college in 2020.",
    explanation: "'Pass out' means to faint in English. Use 'graduate' for completing education.",
    hindiExplanation: "'Pass out' का मतलब English में बेहोश होना है। पढ़ाई पूरी करने के लिए 'graduate' कहें।",
    category: "Vocabulary",
    level: "intermediate"
  },
  {
    id: 8,
    wrong: "He is my cousin brother.",
    correct: "He is my cousin.",
    explanation: "'Cousin' already implies the relationship. Don't add 'brother' or 'sister'.",
    hindiExplanation: "'Cousin' में ही रिश्ता आ जाता है। 'brother' या 'sister' जोड़ने की ज़रूरत नहीं।",
    category: "Vocabulary",
    level: "beginner"
  },
  {
    id: 9,
    wrong: "I will revert back to you.",
    correct: "I will revert to you. / I will get back to you.",
    explanation: "'Revert' already means 'go back'. Adding 'back' is redundant.",
    hindiExplanation: "'Revert' का मतलब ही 'वापस जाना' है। 'back' लगाना redundant है।",
    category: "Redundancy",
    level: "intermediate"
  },
  {
    id: 10,
    wrong: "One of my friend is coming.",
    correct: "One of my friends is coming.",
    explanation: "'One of' is always followed by a plural noun because you're selecting one from many.",
    hindiExplanation: "'One of' के बाद हमेशा plural noun आता है क्योंकि आप many में से one चुन रहे हैं।",
    category: "Grammar",
    level: "intermediate"
  },
  {
    id: 11,
    wrong: "I am belonging to Delhi.",
    correct: "I belong to Delhi.",
    explanation: "'Belong' is a stative verb and is not used in continuous form.",
    hindiExplanation: "'Belong' एक stative verb है, continuous form में नहीं आता।",
    category: "Stative Verbs",
    level: "beginner"
  },
  {
    id: 12,
    wrong: "The scenery is very beautiful here.",
    correct: "The scenery is very beautiful here.",
    explanation: "This is actually correct! But many say 'sceneries' — 'scenery' is uncountable.",
    hindiExplanation: "'Scenery' uncountable noun है, 'sceneries' गलत है।",
    category: "Nouns",
    level: "intermediate"
  },
  {
    id: 13,
    wrong: "Please do the needful.",
    correct: "Please do what is necessary. / Please take the necessary action.",
    explanation: "'Do the needful' is Indian English. In international English, be more specific.",
    hindiExplanation: "'Do the needful' Indian English है। International English में specific रहें।",
    category: "Indian English",
    level: "intermediate"
  },
  {
    id: 14,
    wrong: "Myself Rohan.",
    correct: "I am Rohan. / My name is Rohan.",
    explanation: "'Myself' is a reflexive pronoun, not used for introductions.",
    hindiExplanation: "'Myself' reflexive pronoun है, introduction में use नहीं होता।",
    category: "Pronouns",
    level: "beginner"
  },
  {
    id: 15,
    wrong: "She has completed her graduation.",
    correct: "She has graduated.",
    explanation: "'Graduation' refers to the ceremony. You 'graduate' from a university.",
    hindiExplanation: "'Graduation' ceremony को कहते हैं। आप university से 'graduate' करते हैं।",
    category: "Vocabulary",
    level: "intermediate"
  },
  {
    id: 16,
    wrong: "I gave the exam yesterday.",
    correct: "I took the exam yesterday.",
    explanation: "Students 'take' exams, teachers 'give' exams. This is a common Hindi-to-English translation error.",
    hindiExplanation: "Students exam 'take' करते हैं, teachers 'give' करते हैं।",
    category: "Vocabulary",
    level: "beginner"
  },
];

export const vocabularyWords: VocabularyWord[] = [
  { id: 1, word: "Accomplish", pronunciation: "/əˈkɒm.plɪʃ/", meaning: "To achieve or complete successfully", hindiMeaning: "पूरा करना / हासिल करना", example: "She accomplished her goal of learning English in 6 months.", category: "Achievement", level: "intermediate" },
  { id: 2, word: "Appreciate", pronunciation: "/əˈpriː.ʃi.eɪt/", meaning: "To recognize the value of something", hindiMeaning: "सरहाना करना / महत्व समझना", example: "I really appreciate your help with my homework.", category: "Emotions", level: "beginner" },
  { id: 3, word: "Consequently", pronunciation: "/ˈkɒn.sɪ.kwənt.li/", meaning: "As a result", hindiMeaning: "परिणामस्वरूप", example: "He didn't study; consequently, he failed the test.", category: "Connectors", level: "advanced" },
  { id: 4, word: "Determine", pronunciation: "/dɪˈtɜː.mɪn/", meaning: "To decide or find out", hindiMeaning: "निर्धारित करना / तय करना", example: "We need to determine the best approach for learning.", category: "Action", level: "intermediate" },
  { id: 5, word: "Enthusiasm", pronunciation: "/ɪnˈθjuː.zi.æz.əm/", meaning: "Intense enjoyment or interest", hindiMeaning: "उत्साह / जोश", example: "Her enthusiasm for learning English is inspiring.", category: "Emotions", level: "intermediate" },
  { id: 6, word: "Frequently", pronunciation: "/ˈfriː.kwənt.li/", meaning: "Often, many times", hindiMeaning: "अक्सर / बार-बार", example: "Practice frequently to improve your speaking skills.", category: "Adverbs", level: "beginner" },
  { id: 7, word: "Hesitate", pronunciation: "/ˈhez.ɪ.teɪt/", meaning: "To pause before doing something", hindiMeaning: "हिचकिचाना", example: "Don't hesitate to speak English even if you make mistakes.", category: "Action", level: "intermediate" },
  { id: 8, word: "Inevitable", pronunciation: "/ɪˈnev.ɪ.tə.bəl/", meaning: "Certain to happen, unavoidable", hindiMeaning: "अनिवार्य / जो टल न सके", example: "Making mistakes is inevitable when learning a new language.", category: "Description", level: "advanced" },
  { id: 9, word: "Miserable", pronunciation: "/ˈmɪz.ər.ə.bəl/", meaning: "Very unhappy or uncomfortable", hindiMeaning: "बहुत दुखी", example: "The weather made everyone feel miserable.", category: "Emotions", level: "intermediate" },
  { id: 10, word: "Negotiate", pronunciation: "/nɪˈɡəʊ.ʃi.eɪt/", meaning: "To discuss to reach an agreement", hindiMeaning: "बातचीत करना / समझौता करना", example: "She learned to negotiate in English for her business.", category: "Business", level: "advanced" },
  { id: 11, word: "Opportunity", pronunciation: "/ˌɒp.əˈtjuː.nə.ti/", meaning: "A chance to do something", hindiMeaning: "अवसर / मौका", example: "Learning English opens up many opportunities.", category: "Achievement", level: "beginner" },
  { id: 12, word: "Persuade", pronunciation: "/pəˈsweɪd/", meaning: "To convince someone", hindiMeaning: "समझाना / राजी करना", example: "He persuaded his parents to let him study abroad.", category: "Communication", level: "intermediate" },
  { id: 13, word: "Recommend", pronunciation: "/ˌrek.əˈmend/", meaning: "To suggest something as good", hindiMeaning: "सिफारिश करना", example: "I recommend watching English movies with subtitles.", category: "Communication", level: "beginner" },
  { id: 14, word: "Significant", pronunciation: "/sɪɡˈnɪf.ɪ.kənt/", meaning: "Important or noticeable", hindiMeaning: "महत्वपूर्ण / उल्लेखनीय", example: "There has been a significant improvement in her English.", category: "Description", level: "intermediate" },
  { id: 15, word: "Thoroughly", pronunciation: "/ˈθʌr.ə.li/", meaning: "Completely, carefully", hindiMeaning: "पूरी तरह से / ध्यान से", example: "Read the instructions thoroughly before starting.", category: "Adverbs", level: "advanced" },
  { id: 16, word: "Vulnerable", pronunciation: "/ˈvʌl.nər.ə.bəl/", meaning: "Easily hurt or harmed", hindiMeaning: "कमजोर / संवेदनशील", example: "Children are more vulnerable to peer pressure.", category: "Description", level: "advanced" },
  { id: 17, word: "Gratitude", pronunciation: "/ˈɡræt.ɪ.tjuːd/", meaning: "The feeling of being thankful", hindiMeaning: "कृतज्ञता / आभार", example: "I expressed my gratitude to the teacher.", category: "Emotions", level: "intermediate" },
  { id: 18, word: "Collaborate", pronunciation: "/kəˈlæb.ə.reɪt/", meaning: "To work together", hindiMeaning: "सहयोग करना", example: "The students collaborated on the English project.", category: "Business", level: "intermediate" },
];

export const practiceScenarios: PracticeScenario[] = [
  {
    id: 1,
    title: "At a Restaurant",
    titleHindi: "रेस्टोरेंट में",
    description: "Practice ordering food, asking about the menu, and making small talk with the waiter.",
    icon: "🍽️",
    difficulty: "beginner",
    systemPrompt: "You are a friendly waiter/waitress at an American restaurant. The student is a Hindi-speaking English learner. Speak slowly and clearly. Correct their mistakes gently. Use simple vocabulary for beginners. Encourage them and be patient. If they struggle, offer hints in simple English. Keep responses short (2-3 sentences max).",
    starterMessages: ["Welcome to our restaurant! Table for how many?", "Hi! Can I see the menu please?", "What would you like to order today?"]
  },
  {
    id: 2,
    title: "Job Interview",
    titleHindi: "नौकरी का इंटरव्यू",
    description: "Practice answering common interview questions and presenting yourself professionally.",
    icon: "💼",
    difficulty: "intermediate",
    systemPrompt: "You are a professional HR interviewer at a multinational company. Conduct a mock job interview with the student. Ask common interview questions one at a time. After each answer, give constructive feedback on their English. Help them improve their professional vocabulary. Be encouraging but professional. Keep responses to 3-4 sentences.",
    starterMessages: ["Good morning! Please have a seat. Tell me about yourself.", "Thank you for coming today. Let's start with your introduction.", "Welcome! I'd like to learn more about you. Can you introduce yourself?"]
  },
  {
    id: 3,
    title: "Doctor's Visit",
    titleHindi: "डॉक्टर के पास",
    description: "Learn to describe symptoms, understand medical advice, and ask health-related questions.",
    icon: "🏥",
    difficulty: "beginner",
    systemPrompt: "You are a kind and patient doctor. The student is visiting you with health concerns. Help them practice describing symptoms in English. Use simple medical terms and explain them. Ask follow-up questions to help them practice. Be warm and reassuring. Keep responses short and clear.",
    starterMessages: ["Hello! How can I help you today? What seems to be the problem?", "Good morning! Please tell me what's bothering you.", "Hi there! What brings you to the clinic today?"]
  },
  {
    id: 4,
    title: "Making Friends",
    titleHindi: "दोस्त बनाना",
    description: "Practice casual conversation, introducing yourself, and building friendships in English.",
    icon: "🤝",
    difficulty: "beginner",
    systemPrompt: "You are a friendly person meeting the student at a community event or park. Have a casual, friendly conversation. Ask about their hobbies, interests, and background. Use everyday informal English. Help them practice small talk. Be warm and encouraging. Keep responses conversational and natural, 2-3 sentences.",
    starterMessages: ["Hey! I'm Alex. I don't think we've met before. What's your name?", "Hi there! Are you new around here? I'm Sarah!", "Hello! Nice weather today, isn't it? I'm Mike, by the way."]
  },
  {
    id: 5,
    title: "Shopping at a Mall",
    titleHindi: "मॉल में शॉपिंग",
    description: "Practice asking for sizes, prices, returns, and making purchases in English.",
    icon: "🛍️",
    difficulty: "beginner",
    systemPrompt: "You are a helpful shop assistant at a clothing store in a mall. The student wants to buy clothes. Help them practice asking about sizes, prices, colors, and making purchases. Use common shopping vocabulary. Be patient and helpful. Keep responses short and practical.",
    starterMessages: ["Welcome to our store! Can I help you find something?", "Hi! Looking for anything specific today?", "Good afternoon! Feel free to browse. Let me know if you need help!"]
  },
  {
    id: 6,
    title: "Business Meeting",
    titleHindi: "बिज़नेस मीटिंग",
    description: "Practice professional communication, presenting ideas, and participating in meetings.",
    icon: "📊",
    difficulty: "advanced",
    systemPrompt: "You are a project manager leading a business meeting. The student is a team member who needs to contribute. Conduct a realistic business meeting scenario. Use professional business English. Help them practice presenting ideas, agreeing/disagreeing politely, and asking questions in meetings. Give feedback on their professional language. Keep responses to 3-4 sentences.",
    starterMessages: ["Let's begin the meeting. Can everyone share their updates?", "Thanks for joining. Today we need to discuss the quarterly targets.", "Good morning team. Let's go around the table with progress reports."]
  },
  {
    id: 7,
    title: "Traveling Abroad",
    titleHindi: "विदेश यात्रा",
    description: "Practice airport conversations, hotel check-in, asking for directions, and travel situations.",
    icon: "✈️",
    difficulty: "intermediate",
    systemPrompt: "You play various roles during the student's travel abroad - immigration officer, hotel receptionist, taxi driver, tourist guide. Switch roles naturally as the conversation progresses. Help them practice essential travel English. Use clear, standard English. Be patient and helpful. Keep responses practical and scenario-based, 2-3 sentences.",
    starterMessages: ["Welcome to London Heathrow! May I see your passport, please?", "Good evening! Welcome to the Grand Hotel. Do you have a reservation?", "Where would you like to go? I'm your taxi driver for today."]
  },
  {
    id: 8,
    title: "Parent-Teacher Meeting",
    titleHindi: "पेरेंट-टीचर मीटिंग",
    description: "Practice discussing your child's progress, asking questions, and communicating with teachers.",
    icon: "👨‍👩‍👧",
    difficulty: "intermediate",
    systemPrompt: "You are a school teacher at a parent-teacher meeting. The student is a parent who wants to discuss their child's progress. Have a realistic conversation about academics, behavior, and improvement areas. Use clear, professional but warm English. Help the parent practice asking the right questions. Keep responses to 3-4 sentences.",
    starterMessages: ["Hello! Thank you for coming. Let's discuss your child's progress.", "Good evening! I'm happy to see you. Your child has been doing well overall.", "Welcome! I have some updates about your child's performance this term."]
  },
];

export const grammarTips: GrammarTip[] = [
  {
    id: 1,
    title: "Present Simple vs Present Continuous",
    titleHindi: "Present Simple बनाम Present Continuous",
    rule: "Use Present Simple for habits, facts, and routines. Use Present Continuous for actions happening right now.",
    examples: [
      { wrong: "I am going to school every day.", correct: "I go to school every day." },
      { wrong: "She works on her project right now.", correct: "She is working on her project right now." }
    ],
    hindiExplanation: "आदतों और routine के लिए Simple Present (I go, She eats)। अभी हो रहे काम के लिए Continuous (I am going, She is eating)।",
    level: "beginner"
  },
  {
    id: 2,
    title: "Articles: A, An, The",
    titleHindi: "Articles: A, An, The का सही प्रयोग",
    rule: "Use 'a' before consonant sounds, 'an' before vowel sounds, and 'the' for specific/known things.",
    examples: [
      { wrong: "I saw an dog in the park.", correct: "I saw a dog in the park." },
      { wrong: "She is a honest person.", correct: "She is an honest person." },
      { wrong: "I want to visit a Taj Mahal.", correct: "I want to visit the Taj Mahal." }
    ],
    hindiExplanation: "'A' consonant sound से पहले (a book), 'An' vowel sound से पहले (an apple, an hour), 'The' specific चीज़ों के लिए (the sun, the Ganga)।",
    level: "beginner"
  },
  {
    id: 3,
    title: "Subject-Verb Agreement",
    titleHindi: "Subject और Verb का मेल",
    rule: "Singular subjects take singular verbs. Plural subjects take plural verbs.",
    examples: [
      { wrong: "The list of items are on the table.", correct: "The list of items is on the table." },
      { wrong: "One of my friends are a doctor.", correct: "One of my friends is a doctor." },
      { wrong: "The news are good.", correct: "The news is good." }
    ],
    hindiExplanation: "Singular subject (he, she, it, the list) → singular verb (is, has, goes)। Plural subject (they, we, the items) → plural verb (are, have, go)।",
    level: "intermediate"
  },
  {
    id: 4,
    title: "Prepositions of Time",
    titleHindi: "समय बताने वाले Prepositions",
    rule: "Use 'at' for specific times, 'on' for days/dates, 'in' for months/years/periods.",
    examples: [
      { wrong: "I will meet you in Monday.", correct: "I will meet you on Monday." },
      { wrong: "The meeting is at 5 PM on evening.", correct: "The meeting is at 5 PM in the evening." },
      { wrong: "She was born on 1995.", correct: "She was born in 1995." }
    ],
    hindiExplanation: "At → specific time (at 5 PM, at noon)। On → days/dates (on Monday, on 15th August)। In → months/years/periods (in January, in 2024, in the morning)।",
    level: "beginner"
  },
  {
    id: 5,
    title: "Conditional Sentences",
    titleHindi: "Conditional Sentences (अगर... तो...)",
    rule: "Zero Conditional: If + present, present (facts). First Conditional: If + present, will + verb (possible). Second Conditional: If + past, would + verb (imaginary).",
    examples: [
      { wrong: "If I will study hard, I will pass.", correct: "If I study hard, I will pass." },
      { wrong: "If I am rich, I would travel the world.", correct: "If I were rich, I would travel the world." },
      { wrong: "If you heat water, it will boil.", correct: "If you heat water, it boils." }
    ],
    hindiExplanation: "अगर (If) वाले sentences में 'if' clause में 'will' नहीं आता। Zero: If + present → present। First: If + present → will + verb। Second: If + past → would + verb।",
    level: "advanced"
  },
  {
    id: 6,
    title: "Countable vs Uncountable Nouns",
    titleHindi: "Countable और Uncountable Nouns",
    rule: "Countable nouns can be counted (one book, two books). Uncountable nouns cannot (water, advice, information). Use 'much' with uncountable, 'many' with countable.",
    examples: [
      { wrong: "I need some advices.", correct: "I need some advice." },
      { wrong: "How many water do you need?", correct: "How much water do you need?" },
      { wrong: "She gave me many informations.", correct: "She gave me a lot of information." }
    ],
    hindiExplanation: "Advice, information, furniture, luggage, news — ये सब uncountable हैं। इनका plural नहीं बनता। 'Much' uncountable के साथ, 'Many' countable के साथ।",
    level: "intermediate"
  },
  {
    id: 7,
    title: "Active vs Passive Voice",
    titleHindi: "Active और Passive Voice",
    rule: "Active: Subject does the action. Passive: Subject receives the action. Use passive when the doer is unknown or unimportant.",
    examples: [
      { wrong: "The letter was wrote by her.", correct: "The letter was written by her." },
      { wrong: "English is spoke worldwide.", correct: "English is spoken worldwide." }
    ],
    hindiExplanation: "Active: Ram eats an apple. Passive: An apple is eaten by Ram. Passive में verb का V3 (past participle) form लगता है।",
    level: "intermediate"
  },
  {
    id: 8,
    title: "Reported Speech",
    titleHindi: "Reported Speech (कहा कि...)",
    rule: "When reporting what someone said, change the tense back one step. 'I am happy' → He said he was happy.",
    examples: [
      { wrong: 'She said, "I am tired" → She said that she is tired.', correct: 'She said that she was tired.' },
      { wrong: 'He said, "I will come" → He said that he will come.', correct: 'He said that he would come.' }
    ],
    hindiExplanation: "Reported speech में tense एक step पीछे जाता है: am/is → was, will → would, can → could, present → past।",
    level: "advanced"
  },
];

export const pronunciationTips: PronunciationTip[] = [
  {
    id: 1,
    sound: "V vs W",
    description: "Many Hindi speakers confuse 'v' and 'w' sounds.",
    hindiExplanation: "हिंदी में 'व' एक ही sound है, लेकिन English में 'v' और 'w' अलग-अलग हैं।",
    examples: ["Very vs Wary", "Vest vs West", "Vine vs Wine"],
    commonMistake: "Saying 'west' when you mean 'vest'",
    tip: "For 'V': Upper teeth touch lower lip (like फ but with teeth). For 'W': Round your lips like blowing a kiss."
  },
  {
    id: 2,
    sound: "TH sound (θ / ð)",
    description: "The 'th' sound doesn't exist in Hindi and is often replaced with 'त' or 'द'.",
    hindiExplanation: "'TH' sound हिंदी में नहीं है। इसे 'त' या 'द' से replace न करें।",
    examples: ["Think", "Thank", "This", "That", "Three", "Mother"],
    commonMistake: "Saying 'dink' instead of 'think', or 'dat' instead of 'that'",
    tip: "Place your tongue between your upper and lower teeth and blow air gently. Practice: 'th-th-th-think'"
  },
  {
    id: 3,
    sound: "Short vs Long Vowels",
    description: "English has distinct short and long vowel sounds that Hindi speakers often mix up.",
    hindiExplanation: "English में short और long vowel sounds अलग होते हैं — ship vs sheep, full vs fool।",
    examples: ["Ship vs Sheep", "Full vs Fool", "Bit vs Beat", "Sit vs Seat"],
    commonMistake: "Pronouncing 'ship' and 'sheep' the same way",
    tip: "Short vowels are quick and relaxed. Long vowels are stretched and tense. Practice: shɪp (short) vs shiːp (long)"
  },
  {
    id: 4,
    sound: "R sound",
    description: "English 'R' is different from Hindi 'र'. It's more rounded and the tongue doesn't touch the roof.",
    hindiExplanation: "English का 'R' हिंदी के 'र' से अलग है। जीभ तालू को नहीं छूती।",
    examples: ["Red", "Right", "Car", "Very", "Three"],
    commonMistake: "Rolling the R like in Hindi",
    tip: "Curl your tongue back without touching the roof of your mouth. Round your lips slightly. It should sound smooth, not trilled."
  },
  {
    id: 5,
    sound: "P vs F",
    description: "Some Hindi speakers pronounce 'p' as 'f' or vice versa.",
    hindiExplanation: "'P' और 'F' अलग sounds हैं। 'P' में हवा का burst होता है, 'F' में teeth और lip का friction।",
    examples: ["Pan vs Fan", "Pat vs Fat", "Pear vs Fear"],
    commonMistake: "Saying 'fone' instead of 'phone' or 'flease' instead of 'please'",
    tip: "For 'P': Close lips, build pressure, release with a burst. For 'F': Upper teeth on lower lip, blow air continuously."
  },
  {
    id: 6,
    sound: "Word Stress",
    description: "English words have stressed syllables. Hindi is more evenly paced.",
    hindiExplanation: "English में कुछ syllables पर ज़ोर (stress) होता है। हिंदी में सब syllables लगभग बराबर होते हैं।",
    examples: ["PHO-to-graph", "pho-TO-gra-pher", "pho-to-GRAPH-ic"],
    commonMistake: "Speaking English with equal stress on every syllable, making it sound flat",
    tip: "Listen to native speakers and notice which syllable is louder and longer. Practice tapping the stressed syllable."
  },
  {
    id: 7,
    sound: "Silent Letters",
    description: "English has many silent letters that confuse Hindi speakers who tend to pronounce everything.",
    hindiExplanation: "English में कई letters silent (चुप) होते हैं — लिखे जाते हैं पर बोले नहीं जाते।",
    examples: ["Knight (k is silent)", "Psychology (p is silent)", "Island (s is silent)", "Debt (b is silent)"],
    commonMistake: "Pronouncing every letter as it's written",
    tip: "Learn common silent letter patterns. K is silent before N (know, knee). P is silent before S (psychology). B is silent after M (lamb, comb)."
  },
  {
    id: 8,
    sound: "Intonation (Sentence Melody)",
    description: "English sentences go up and down in pitch. Hindi speakers often use a flatter intonation.",
    hindiExplanation: "English sentences में आवाज़ ऊपर-नीचे होती है (melody)। Hindi में आवाज़ ज़्यादा flat रहती है।",
    examples: ["Are you COMING? ↗ (question goes up)", "I'm GOING home. ↘ (statement goes down)", "I want COFFEE, not TEA. (contrast stress)"],
    commonMistake: "Speaking in a monotone, making it hard for listeners to understand emphasis",
    tip: "Practice raising your pitch on important words. Questions usually go UP at the end. Statements go DOWN. Listen to English podcasts and mimic the melody."
  },
];

export const dailyTips = [
  { day: 1, tip: "Think in English, not Hindi. Start with small things — name objects around you in English.", tipHindi: "English में सोचना शुरू करें। आस-पास की चीज़ों के English नाम सोचें।" },
  { day: 2, tip: "Watch English movies with English subtitles. This connects spoken and written English.", tipHindi: "English movies English subtitles के साथ देखें। इससे बोलने और लिखने का connection बनता है।" },
  { day: 3, tip: "Record yourself speaking English for 1 minute daily. Listen back and notice improvements.", tipHindi: "रोज़ 1 मिनट English बोलकर record करें। सुनें और improvement notice करें।" },
  { day: 4, tip: "Learn 5 new words daily and use them in sentences before bed.", tipHindi: "रोज़ 5 नए words सीखें और सोने से पहले sentences में use करें।" },
  { day: 5, tip: "Don't fear mistakes! Every mistake is a learning opportunity. Native speakers make mistakes too.", tipHindi: "गलतियों से डरें नहीं! हर गलती सीखने का मौका है।" },
  { day: 6, tip: "Read English newspapers or articles aloud. This improves both reading and speaking.", tipHindi: "English newspaper या articles ज़ोर से पढ़ें। इससे reading और speaking दोनों improve होते हैं।" },
  { day: 7, tip: "Practice tongue twisters to improve pronunciation: 'She sells seashells by the seashore.'", tipHindi: "Tongue twisters practice करें pronunciation improve करने के लिए।" },
];
