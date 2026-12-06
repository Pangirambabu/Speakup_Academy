export const GRAMMAR_TOPICS = [
  {
    id: 'parts-of-speech',
    title: 'Parts of Speech',
    subtitle: 'The 8 building blocks of every English sentence',
    level: 'Beginner',
    englishExplanation:
      'Every word in English belongs to one of eight categories called Parts of Speech: Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection. Knowing them helps you build accurate sentences.',
    teluguExplanation:
      'ఇంగ్లీష్‌లోని ప్రతి పదం 8 విభాగాలలో (Parts of Speech) ఒకదానికి చెందుతుంది: నామవాచకం (Noun), సర్వనామం (Pronoun), క్రియ (Verb), విశేషణం (Adjective), క్రియా విశేషణం (Adverb), విభక్తి ప్రత్యయం (Preposition), సముచ్చయం (Conjunction), ఆశ్చర్యార్థకం (Interjection).',
    rules: [
      'A word’s part of speech depends on how it is used in a sentence.',
      'Every complete sentence needs at least a subject (noun/pronoun) and a verb.',
      'Modifiers like adjectives and adverbs add clarity and detail.',
    ],
    examples: [
      { en: 'She (pronoun) speaks (verb) fluent (adjective) English (noun).', te: 'ఆమె స్పష్టమైన ఇంగ్లీష్ మాట్లాడుతుంది.' },
      { en: 'Wow! (interjection) They worked very (adverb) hard.', te: 'వావ్! వారు చాలా కష్టపడి పనిచేశారు.' },
    ],
    commonMistakes: [
      { wrong: 'She speaks fluent.', right: 'She speaks fluently.', reason: 'Use an adverb (fluently) to describe how a verb (speaks) happens.' },
    ],
    quiz: [
      {
        question: 'In "Ravi runs quickly", what part of speech is "quickly"?',
        options: ['Adjective', 'Adverb', 'Noun', 'Preposition'],
        correctIndex: 1,
        explanation: '"Quickly" describes the verb "runs", so it is an adverb.',
      },
      {
        question: 'Which word is a conjunction in "I study English and Telugu"?',
        options: ['study', 'English', 'and', 'I'],
        correctIndex: 2,
        explanation: '"And" joins two words ("English" and "Telugu"), making it a conjunction.',
      },
      {
        question: 'Which part of speech replaces a noun to avoid repetition?',
        options: ['Pronoun', 'Verb', 'Adjective', 'Interjection'],
        correctIndex: 0,
        explanation: 'A pronoun (like he, she, it, they) replaces a noun.',
      },
    ],
  },
  {
    id: 'nouns',
    title: 'Nouns',
    subtitle: 'Names of people, places, things, and ideas',
    level: 'Beginner',
    englishExplanation:
      'A noun is a naming word. It names a person (student), place (Hyderabad), thing (book), or idea (confidence). Nouns can be common, proper, countable, or uncountable.',
    teluguExplanation:
      'వ్యక్తులు, ప్రదేశాలు, వస్తువులు లేదా భావాల పేర్లను తెలిపే పదాలను Noun (నామవాచకం) అంటారు. ఉదాహరణకు: student, Hyderabad, book, confidence.',
    rules: [
      'Proper nouns always begin with a capital letter (e.g., India, Monday, Raju).',
      'Countable nouns have plural forms (book → books), while uncountable nouns do not (water, advice, information).',
      'Use "many" with countable nouns and "much" with uncountable nouns.',
    ],
    examples: [
      { en: 'Ananya bought three notebooks from the market.', te: 'అనన్య మార్కెట్ నుండి మూడు నోట్‌బుక్స్ కొన్నది.' },
      { en: 'Good communication gives you confidence.', te: 'మంచి కమ్యూనికేషన్ మీకు ఆత్మవిశ్వాసాన్ని ఇస్తుంది.' },
    ],
    commonMistakes: [
      { wrong: 'He gave me many advices.', right: 'He gave me some advice.', reason: '"Advice" is an uncountable noun in English, so it has no plural "-s".' },
    ],
    quiz: [
      {
        question: 'Which of the following is a Proper Noun?',
        options: ['city', 'teacher', 'Hyderabad', 'river'],
        correctIndex: 2,
        explanation: '"Hyderabad" is the specific name of a city, so it is a proper noun.',
      },
      {
        question: 'Choose the correct sentence:',
        options: ['I need some informations.', 'I need some information.', 'I need many information.', 'I need an information.'],
        correctIndex: 1,
        explanation: '"Information" is uncountable; use "some information".',
      },
      {
        question: 'In "Honesty is the best policy", what type of noun is "Honesty"?',
        options: ['Abstract Noun', 'Proper Noun', 'Collective Noun', 'Plural Noun'],
        correctIndex: 0,
        explanation: '"Honesty" names a quality/idea you cannot touch, making it an abstract noun.',
      },
    ],
  },
  {
    id: 'pronouns',
    title: 'Pronouns',
    subtitle: 'Words used in place of nouns',
    level: 'Beginner',
    englishExplanation:
      'A pronoun takes the place of a noun so your sentences sound natural instead of repetitive. Common types include subject pronouns (I, he, she, they), object pronouns (me, him, her, them), and possessive pronouns (mine, ours, theirs).',
    teluguExplanation:
      'నామవాచకం (Noun) బదులుగా ఉపయోగించే పదాలను Pronoun (సర్వనామం) అంటారు. ఉదాహరణకు: I, we, you, he, she, it, they. ఇవి వాక్యంలో ఒకే పేరును మళ్ళీ మళ్ళీ చెప్పకుండా సహాయపడతాయి.',
    rules: [
      'Use subject pronouns (I, he, she, we, they) before the verb.',
      'Use object pronouns (me, him, her, us, them) after a verb or preposition.',
      'Never use an apostrophe in possessive pronouns like "yours", "hers", or "theirs".',
    ],
    examples: [
      { en: 'Karthik is my friend. He practices English daily.', te: 'కార్తీక్ నా స్నేహితుడు. అతను రోజూ ఇంగ్లీష్ ప్రాక్టీస్ చేస్తాడు.' },
      { en: 'Please send the notes to me.', te: 'దయచేసి ఆ నోట్స్ నాకు పంపండి.' },
    ],
    commonMistakes: [
      { wrong: 'Me and Ravi are going to college.', right: 'Ravi and I are going to college.', reason: 'Use the subject pronoun "I" (and put the other person first politely).' },
    ],
    quiz: [
      {
        question: 'Complete the sentence: "The teacher praised ____ for speaking clearly."',
        options: ['she', 'her', 'hers', 'herself'],
        correctIndex: 1,
        explanation: 'After the verb "praised", we need an object pronoun: "her".',
      },
      {
        question: 'Which sentence is grammatically correct?',
        options: ['This book is your’s.', 'This book is yours.', 'This book is you.', 'This book is your.'],
        correctIndex: 1,
        explanation: '"Yours" is a possessive pronoun and never takes an apostrophe.',
      },
      {
        question: 'Replace the underlined words: "Sita and Geeta are studying."',
        options: ['She', 'We', 'They', 'Them'],
        correctIndex: 2,
        explanation: 'Two people acting as the subject are replaced by "They".',
      },
    ],
  },
  {
    id: 'verbs',
    title: 'Verbs',
    subtitle: 'Action and state-of-being words',
    level: 'Beginner',
    englishExplanation:
      'A verb expresses an action (speak, write, learn) or a state of being (is, am, are, was, seem). Verbs also show tense—when an action happens (past, present, or future).',
    teluguExplanation:
      'పనిని (action) లేదా స్థితిని (state) తెలిపే పదాలను Verb (క్రియ) అంటారు. ఉదాహరణకు: speak, learn, write, is, are. క్రియలు కాలం (tense) గురించి కూడా తెలియజేస్తాయి.',
    rules: [
      'In Simple Present Tense, add -s or -es to the verb for he, she, and it.',
      'Auxiliary (helping) verbs like is, are, do, does, have, and will help form questions and negatives.',
      'Always match the verb to the subject (singular subject → singular verb).',
    ],
    examples: [
      { en: 'She speaks confidently in meetings.', te: 'ఆమె సమావేశాలలో ఆత్మవిశ్వాసంతో మాట్లాడుతుంది.' },
      { en: 'We are learning new vocabulary today.', te: 'మేము ఈరోజు కొత్త పదాలు నేర్చుకుంటున్నాము.' },
    ],
    commonMistakes: [
      { wrong: 'He go to college every day.', right: 'He goes to college every day.', reason: 'With "He/She/It" in simple present, add "-es" to "go" → "goes".' },
    ],
    quiz: [
      {
        question: 'Choose the correct verb: "My sister ____ English every morning."',
        options: ['practice', 'practices', 'practicing', 'are practice'],
        correctIndex: 1,
        explanation: '"My sister" is singular third-person, so the simple present verb takes "-s": "practices".',
      },
      {
        question: 'Which word is a helping (auxiliary) verb in "They have finished the lesson"?',
        options: ['They', 'have', 'finished', 'lesson'],
        correctIndex: 1,
        explanation: '"Have" helps the main verb "finished" form the present perfect tense.',
      },
      {
        question: 'Pick the correct negative sentence:',
        options: ['She does not likes tea.', 'She do not like tea.', 'She does not like tea.', 'She not likes tea.'],
        correctIndex: 2,
        explanation: 'After "does not", always use the base form of the verb ("like").',
      },
    ],
  },
  {
    id: 'adjectives',
    title: 'Adjectives',
    subtitle: 'Describing words for nouns and pronouns',
    level: 'Intermediate',
    englishExplanation:
      'An adjective describes or modifies a noun or pronoun. It tells us what kind, how many, or which one (e.g., confident speaker, three lessons, clear voice).',
    teluguExplanation:
      'నామవాచకం (Noun) లేదా సర్వనామం (Pronoun) యొక్క గుణం, రంగు, పరిమాణం లేదా సంఖ్యను వివరించే పదాలను Adjective (విశేషణం) అంటారు. ఉదాహరణకు: confident, clear, useful.',
    rules: [
      'Adjectives usually come before a noun (a confident student) or after a linking verb (The lesson is easy).',
      'Use comparative adjectives (-er / more) to compare two things, and superlatives (-est / most) for three or more.',
      'Do not use "more" together with "-er" (say "better", not "more better").',
    ],
    examples: [
      { en: 'SpeakUp Academy offers practical speaking lessons.', te: 'స్పీక్‌అప్ అకాడమీ ఆచరణాత్మక స్పీకింగ్ పాఠాలను అందిస్తుంది.' },
      { en: 'Her explanation was very clear.', te: 'ఆమె వివరణ చాలా స్పష్టంగా ఉంది.' },
    ],
    commonMistakes: [
      { wrong: 'This method is more easier than before.', right: 'This method is easier than before.', reason: 'Do not combine "more" with "-er" adjectives.' },
    ],
    quiz: [
      {
        question: 'Identify the adjective in "He gave an impressive presentation."',
        options: ['He', 'gave', 'impressive', 'presentation'],
        correctIndex: 2,
        explanation: '"Impressive" describes the noun "presentation".',
      },
      {
        question: 'Choose the correct comparative form:',
        options: ['gooder', 'more good', 'better', 'best'],
        correctIndex: 2,
        explanation: 'The comparative form of "good" is "better".',
      },
      {
        question: 'Which word is NOT an adjective?',
        options: ['confident', 'bright', 'quickly', 'helpful'],
        correctIndex: 2,
        explanation: '"Quickly" is an adverb, while the others describe nouns.',
      },
    ],
  },
  {
    id: 'adverbs',
    title: 'Adverbs',
    subtitle: 'Words that describe verbs, adjectives, or other adverbs',
    level: 'Intermediate',
    englishExplanation:
      'An adverb tells us how, when, where, or how often something happens. Many adverbs end in "-ly" (clearly, politely, daily), while others do not (always, fast, well).',
    teluguExplanation:
      'ఒక పని ఎలా, ఎప్పుడు, ఎక్కడ లేదా ఎంత తరచుగా జరుగుతుందో తెలిపే పదాలను Adverb (క్రియా విశేషణం) అంటారు. చాలా adverbs "-ly" తో ముగుస్తాయి (clearly, politely).',
    rules: [
      'Use adverbs—not adjectives—to modify action verbs (speak clearly, not speak clear).',
      'Frequency adverbs (always, usually, often, never) usually go before the main verb.',
      'The adverb form of "good" is "well" (She speaks English well).',
    ],
    examples: [
      { en: 'Please speak slowly and clearly.', te: 'దయచేసి నెమ్మదిగా మరియు స్పష్టంగా మాట్లాడండి.' },
      { en: 'I always revise my vocabulary before sleeping.', te: 'నేను నిద్రపోయే ముందు ఎల్లప్పుడూ నా పదజాలాన్ని రివైజ్ చేస్తాను.' },
    ],
    commonMistakes: [
      { wrong: 'You explained the answer very good.', right: 'You explained the answer very well.', reason: '"Well" is the adverb form used to describe how you explained.' },
    ],
    quiz: [
      {
        question: 'Choose the correct word: "She answered every interview question ____."',
        options: ['confident', 'confidence', 'confidently', 'confide'],
        correctIndex: 2,
        explanation: 'We need an adverb ("confidently") to describe how she answered.',
      },
      {
        question: 'Which sentence uses "well" correctly?',
        options: ['He speaks English well.', 'He is a well speaker.', 'She did a well job.', 'That sounds well.'],
        correctIndex: 0,
        explanation: '"Well" modifies the action verb "speaks".',
      },
      {
        question: 'What kind of adverb is "often" in "We often practice together"?',
        options: ['Adverb of Place', 'Adverb of Frequency', 'Adverb of Manner', 'Adverb of Time'],
        correctIndex: 1,
        explanation: '"Often" tells us how frequently an action happens.',
      },
    ],
  },
  {
    id: 'present-tenses',
    title: 'Present Tenses (4)',
    subtitle: 'Simple, Continuous, Perfect & Perfect Continuous',
    level: 'Beginner',
    englishExplanation:
      'Present tenses describe habits, actions happening right now, completed actions with present results, and actions that started in the past and continue now.',
    teluguExplanation:
      'ప్రస్తుత కాలం (Present Tense) నాలుగు రకాలుగా ఉంటుంది: 1) Simple Present (రోజువారీ అలవాట్లు), 2) Present Continuous (ఇప్పుడు జరుగుతున్న పని), 3) Present Perfect (ఇప్పుడే పూర్తయిన పని), 4) Present Perfect Continuous (గతంలో మొదలై ఇంకా కొనసాగుతున్న పని).',
    rules: [
      'Simple Present: Subject + V1 (add -s/-es for he/she/it) — "She speaks English daily."',
      'Present Continuous: Subject + am/is/are + V1-ing — "I am practicing right now."',
      'Present Perfect: Subject + has/have + V3 — "I have finished my homework."',
      'Present Perfect Continuous: Subject + has/have been + V1-ing + since/for — "She has been studying for two hours."',
    ],
    examples: [
      { en: 'Simple: I wake up at 6 AM every day.', te: 'నేను ప్రతిరోజూ ఉదయం 6 గంటలకు నిద్రలేస్తాను.' },
      { en: 'Continuous: We are learning English tenses now.', te: 'మనం ఇప్పుడు ఇంగ్లీష్ టెన్సెస్ నేర్చుకుంటున్నాము.' },
      { en: 'Perfect: He has already submitted the assignment.', te: 'అతను ఇప్పటికే అసైన్‌మెంట్ సమర్పించాడు.' },
      { en: 'Perfect Continuous: They have been living in Hyderabad since 2022.', te: 'వారు 2022 నుండి హైదరాబాద్‌లో నివసిస్తున్నారు.' },
    ],
    commonMistakes: [
      { wrong: 'I am knowing the answer.', right: 'I know the answer.', reason: 'Stative verbs like "know", "like", "believe" are not used in "-ing" continuous form.' },
      { wrong: 'She is working here since 2021.', right: 'She has been working here since 2021.', reason: 'Use Present Perfect Continuous ("has been working") with "since" or "for".' },
    ],
    quiz: [
      {
        question: 'Choose the correct sentence for a daily habit:',
        options: ['He go to college by bus.', 'He goes to college by bus.', 'He going to college by bus.', 'He is goes to college.'],
        correctIndex: 1,
        explanation: 'In Simple Present, singular subjects ("He") take "-es" -> "goes".',
      },
      {
        question: 'Complete: "They ___ English for three months."',
        options: ['are learning', 'have been learning', 'learning', 'were learn'],
        correctIndex: 1,
        explanation: '"For three months" shows duration up to now -> Present Perfect Continuous ("have been learning").',
      },
      {
        question: 'Which sentence is correct?',
        options: ['I am liking this course.', 'I like this course.', 'I am likes this course.', 'I liking this course.'],
        correctIndex: 1,
        explanation: '"Like" is a stative verb and uses Simple Present ("I like").',
      },
    ],
  },
  {
    id: 'past-tenses',
    title: 'Past Tenses (4)',
    subtitle: 'Simple, Continuous, Perfect & Perfect Continuous',
    level: 'Intermediate',
    englishExplanation:
      'Past tenses describe finished actions in the past, actions that were in progress at a past moment, or an earlier past action that happened before another past event.',
    teluguExplanation:
      'భూతకాలం (Past Tense) నాలుగు రకాలుగా ఉంటుంది: 1) Simple Past (గతంలో జరిగిన పని), 2) Past Continuous (గతంలో జరుగుతూ ఉన్న పని), 3) Past Perfect (మరో పని కంటే ముందే పూర్తయిన పని), 4) Past Perfect Continuous (గతంలో కొంతకాలం కొనసాగిన పని).',
    rules: [
      'Simple Past: Subject + V2 (or did + V1 in questions/negatives) — "I visited Tirupati yesterday."',
      'Past Continuous: Subject + was/were + V1-ing — "We were studying when you called."',
      'Past Perfect: Subject + had + V3 — "The train had left before we reached the station."',
      'Past Perfect Continuous: Subject + had been + V1-ing — "He had been waiting for an hour before the bus arrived."',
    ],
    examples: [
      { en: 'Simple: I attended the interview last Monday.', te: 'గత సోమవారం నేను ఇంటర్వ్యూకు హాజరయ్యాను.' },
      { en: 'Continuous: She was preparing notes at 8 PM yesterday.', te: 'నిన్న రాత్రి 8 గంటలకు ఆమె నోట్స్ సిద్ధం చేస్తోంది.' },
      { en: 'Perfect: By the time I arrived, the class had started.', te: 'నేను చేరుకునే సరికి క్లాస్ ప్రారంభమైంది.' },
      { en: 'Perfect Continuous: I had been practicing for weeks before the competition.', te: 'పోటీకి ముందు నేను వారాల తరబడి సాధన చేస్తూ ఉన్నాను.' },
    ],
    commonMistakes: [
      { wrong: 'Did you went to college yesterday?', right: 'Did you go to college yesterday?', reason: 'After "did" or "did not", always use the base verb V1 ("go", not "went").' },
      { wrong: 'Before I reached, the bus left.', right: 'Before I reached, the bus had left.', reason: 'The earlier of two past actions takes Past Perfect ("had left").' },
    ],
    quiz: [
      {
        question: 'Choose the correct negative sentence:',
        options: ['I did not saw him.', 'I did not see him.', 'I not saw him.', 'I was not see him.'],
        correctIndex: 1,
        explanation: 'Always use base verb (V1) after "did not": "did not see".',
      },
      {
        question: 'Complete: "When I called Ravi, he ___ dinner."',
        options: ['was having', 'is having', 'has', 'had been'],
        correctIndex: 0,
        explanation: 'An action in progress at a past moment uses Past Continuous ("was having").',
      },
      {
        question: 'Which tense shows the earlier of two past actions?',
        options: ['Simple Past', 'Past Continuous', 'Past Perfect (had + V3)', 'Simple Present'],
        correctIndex: 2,
        explanation: 'Past Perfect ("had + V3") marks the action that happened first.',
      },
    ],
  },
  {
    id: 'future-tenses',
    title: 'Future Tenses (4)',
    subtitle: 'Simple, Continuous, Perfect & Perfect Continuous',
    level: 'Intermediate',
    englishExplanation:
      'Future tenses express upcoming plans, predictions, actions that will be in progress at a future time, and actions that will be completed by a future deadline.',
    teluguExplanation:
      'భవిష్యత్ కాలం (Future Tense) నాలుగు రకాలుగా ఉంటుంది: 1) Simple Future (భవిష్యత్తులో జరిగే పని), 2) Future Continuous (భవిష్యత్తులో జరుగుతూ ఉండే పని), 3) Future Perfect (ఒక సమయానికి పూర్తయ్యే పని), 4) Future Perfect Continuous (భవిష్యత్తులో ఒక సమయం వరకు కొనసాగే పని).',
    rules: [
      'Simple Future: Subject + will + V1 (or am/is/are going to + V1) — "I will call you tomorrow."',
      'Future Continuous: Subject + will be + V1-ing — "At 10 AM tomorrow, I will be writing my exam."',
      'Future Perfect: Subject + will have + V3 — "By next month, I will have completed 500 sentences."',
      'Future Perfect Continuous: Subject + will have been + V1-ing — "By June, she will have been working here for two years."',
    ],
    examples: [
      { en: 'Simple: I will practice speaking every morning.', te: 'నేను ప్రతి ఉదయం మాట్లాడటం సాధన చేస్తాను.' },
      { en: 'Continuous: This time tomorrow, we will be traveling to Bengaluru.', te: 'రేపు ఈ సమయానికి మనం బెంగళూరుకు ప్రయాణిస్తూ ఉంటాము.' },
      { en: 'Perfect: They will have finished the project by Friday.', te: 'శుక్రవారం నాటికి వారు ప్రాజెక్ట్ పూర్తి చేసి ఉంటారు.' },
      { en: 'Perfect Continuous: By December, I will have been learning English for a year.', te: 'డిసెంబర్ నాటికి నేను ఒక సంవత్సరం పాటు ఇంగ్లీష్ నేర్చుకుంటూ ఉంటాను.' },
    ],
    commonMistakes: [
      { wrong: 'I will going to start tomorrow.', right: 'I am going to start tomorrow.', reason: 'Use "am/is/are going to + V1", never "will going to".' },
      { wrong: 'If it will rain, we will stay home.', right: 'If it rains, we will stay home.', reason: 'In "if" clauses, use Simple Present ("rains") instead of "will".' },
    ],
    quiz: [
      {
        question: 'Complete: "By 8 PM tonight, I ___ my assignment."',
        options: ['will have finished', 'will finishing', 'have finish', 'finished'],
        correctIndex: 0,
        explanation: '"By + future time" takes Future Perfect ("will have finished").',
      },
      {
        question: 'Choose the correct sentence:',
        options: ['If she will come, I will tell her.', 'If she comes, I will tell her.', 'If she coming, I will tell her.', 'If she came, I will tell her.'],
        correctIndex: 1,
        explanation: 'Never use "will" inside the "if" clause of a First Conditional.',
      },
      {
        question: 'Which sentence is in Future Continuous?',
        options: ['I will study.', 'I will be studying at 7 PM.', 'I will have studied.', 'I am studying.'],
        correctIndex: 1,
        explanation: '"Will be + verb-ing" forms Future Continuous.',
      },
    ],
  },
  {
    id: 'articles',
    title: 'Articles (A, An, The)',
    subtitle: 'When to use a, an, the, or no article',
    level: 'Beginner',
    englishExplanation:
      'Articles clarify whether a noun is general (a/an) or specific (the). Always choose "a" vs "an" by the starting SOUND, not just the spelling letter.',
    teluguExplanation:
      'A, An, The లను Articles అంటారు. సాధారణ ఏకవచన నామవాచకాలకు "a" లేదా "an" (శబ్దాన్ని బట్టి) వాడతాము. ప్రత్యేకమైన లేదా ఇప్పటికే తెలిసిన వస్తువుకు "the" వాడతాము.',
    rules: [
      'Use "a" before consonant sounds: a book, a university (sounds like "yoo"), a one-rupee coin (sounds like "wa").',
      'Use "an" before vowel sounds: an apple, an hour (silent "h"), an MBA student (sounds like "em").',
      'Use "the" for specific items, unique things (the sun, the sky), and superlatives (the best).',
    ],
    examples: [
      { en: 'She is an honest person and a university topper.', te: 'ఆమె నిజాయితీపరురాలు మరియు యూనివర్సిటీ టాపర్.' },
      { en: 'The English lesson we practiced today was very helpful.', te: 'ఈరోజు మనం సాధన చేసిన ఇంగ్లీష్ పాఠం చాలా ఉపయోగకరంగా ఉంది.' },
    ],
    commonMistakes: [
      { wrong: 'He is a MBA graduate.', right: 'He is an MBA graduate.', reason: '"MBA" begins with an "em" vowel sound, so use "an".' },
    ],
    quiz: [
      {
        question: 'Fill in the blank: "Please wait for ___ hour."',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        explanation: '"Hour" starts with a silent "h" (vowel sound "au-war"), so use "an".',
      },
      {
        question: 'Fill in the blank: "He studies at ___ university in Hyderabad."',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 0,
        explanation: '"University" starts with a "yoo" consonant sound, so use "a".',
      },
    ],
  },
  {
    id: 'prepositions',
    title: 'Prepositions',
    subtitle: 'In, On, At, By, For, Since & common usage',
    level: 'Intermediate',
    englishExplanation:
      'Prepositions show relationships of time, place, and direction. Mastering "in, on, at" and avoiding unnecessary prepositions makes your English sound natural.',
    teluguExplanation:
      'సమయం, ప్రదేశం మరియు దిశను తెలిపే పదాలను Prepositions (in, on, at, by, for, since) అంటారు. వీటిని సరిగ్గా వాడితే వాక్యాలు సహజంగా ఉంటాయి.',
    rules: [
      'Time: "at" for exact clock time (at 6 PM), "on" for days/dates (on Monday), "in" for months/years/parts of day (in June, in the morning).',
      'Place: "at" for exact points (at the bus stop), "on" for surfaces/floors (on the table, on the 2nd floor), "in" for enclosed spaces/cities (in Hyderabad).',
      'Do NOT add prepositions after: discuss, enter, reach home, return, or tell someone.',
    ],
    examples: [
      { en: 'The workshop starts at 10 AM on Friday in March.', te: 'వర్క్‌షాప్ మార్చి నెలలో శుక్రవారం ఉదయం 10 గంటలకు ప్రారంభమవుతుంది.' },
      { en: 'Let us discuss the project on the second floor.', te: 'రెండవ అంతస్తులో ప్రాజెక్ట్ గురించి చర్చిద్దాం.' },
    ],
    commonMistakes: [
      { wrong: 'Let us discuss about the exam.', right: 'Let us discuss the exam.', reason: '"Discuss" never takes "about".' },
      { wrong: 'I reached to home at 8 PM.', right: 'I reached home at 8 PM.', reason: 'Never use "to" before "home" with reach/go/come.' },
    ],
    quiz: [
      {
        question: 'Choose the correct prepositions: "The interview is ___ Monday ___ 9:30 AM."',
        options: ['in / on', 'on / at', 'at / in', 'on / in'],
        correctIndex: 1,
        explanation: 'Use "on" for days ("on Monday") and "at" for exact time ("at 9:30 AM").',
      },
      {
        question: 'Which sentence is correct?',
        options: ['She entered into the room.', 'She entered the room.', 'She entered in the room.', 'She entered at the room.'],
        correctIndex: 1,
        explanation: '"Enter" means go into, so it does not need "into".',
      },
    ],
  },
  {
    id: 'modals',
    title: 'Modal Verbs',
    subtitle: 'Can, Could, May, Should, Must & Would',
    level: 'Intermediate',
    englishExplanation:
      'Modal verbs express ability, polite requests, permission, advice, and necessity. A modal is always followed by the base verb (V1) without "to".',
    teluguExplanation:
      'సామర్థ్యం (can), మర్యాదపూర్వక అభ్యర్థన (could/would), అనుమతి (may), సలహా (should), తప్పనిసరి అవసరం (must) వంటి భావాలను తెలపడానికి Modal Verbs వాడతాము.',
    rules: [
      'Never add "-s", "-ed", or "-ing" to a modal verb, and always follow it with base verb V1 (can speak, should practice).',
      'Use "Could you..." or "Would you..." for polite requests in class and office.',
      'Use "should" for friendly advice and "must" for strong rules or obligations.',
    ],
    examples: [
      { en: 'Could you please explain that rule again?', te: 'దయచేసి ఆ నియమాన్ని మళ్ళీ వివరించగలరా?' },
      { en: 'You should practice speaking for 15 minutes daily.', te: 'మీరు ప్రతిరోజూ 15 నిమిషాలు మాట్లాడటం సాధన చేయాలి.' },
    ],
    commonMistakes: [
      { wrong: 'She can speaks English fluently.', right: 'She can speak English fluently.', reason: 'Always use the base verb ("speak", not "speaks") after a modal.' },
    ],
    quiz: [
      {
        question: 'Choose the correct sentence:',
        options: ['You should to study daily.', 'You should study daily.', 'You should studying daily.', 'You should studied daily.'],
        correctIndex: 1,
        explanation: 'Never use "to" after "should"; use base verb "study".',
      },
      {
        question: 'Which modal is best for a very polite request?',
        options: ['Must you help me?', 'Could you please help me?', 'Should you help me?', 'Shall you help me?'],
        correctIndex: 1,
        explanation: '"Could you please..." is polite and respectful.',
      },
    ],
  },
  {
    id: 'active-passive',
    title: 'Active & Passive Voice',
    subtitle: 'Focusing on the doer vs. the action/result',
    level: 'Advanced',
    englishExplanation:
      'In Active Voice, the subject performs the action ("Kiran built the app"). In Passive Voice, the object becomes the focus ("The app was built by Kiran"), which is common in formal reports and announcements.',
    teluguExplanation:
      'Active Voice లో పని చేసే వ్యక్తికి ప్రాధాన్యత ఉంటుంది. Passive Voice లో జరిగిన పనికి లేదా ఫలితానికి ప్రాధాన్యత ఉంటుంది (ఉదా: ఆఫీసు రిపోర్టులు, నోటీసులలో ఎక్కువగా వాడతాము).',
    rules: [
      'Passive formula: Object + form of "be" (is/are/was/were/has been/will be) + V3 (past participle).',
      'Use Passive Voice when the doer is unknown, obvious, or less important than the result.',
      'Keep everyday spoken English mostly Active for clarity and energy.',
    ],
    examples: [
      { en: 'Active: Our team completed the project yesterday.', te: 'మా టీమ్ నిన్న ప్రాజెక్ట్ పూర్తి చేసింది.' },
      { en: 'Passive: The project was completed on time.', te: 'ప్రాజెక్ట్ సమయానికి పూర్తయింది.' },
    ],
    commonMistakes: [
      { wrong: 'The email was send yesterday.', right: 'The email was sent yesterday.', reason: 'Passive voice always requires the V3 past participle ("sent").' },
    ],
    quiz: [
      {
        question: 'Convert to Passive: "Ravi wrote the report."',
        options: ['The report was wrote by Ravi.', 'The report was written by Ravi.', 'The report is written by Ravi.', 'The report written by Ravi.'],
        correctIndex: 1,
        explanation: 'Past simple passive uses "was + V3" ("was written").',
      },
      {
        question: 'Complete: "The results ___ announced tomorrow."',
        options: ['will be', 'will', 'are been', 'were'],
        correctIndex: 0,
        explanation: 'Future passive uses "will be + V3" ("will be announced").',
      },
    ],
  },
  {
    id: 'conditionals',
    title: 'Conditionals & Agreement',
    subtitle: 'If-clauses and Subject-Verb Agreement',
    level: 'Advanced',
    englishExplanation:
      'Conditionals express cause and effect using "if", while Subject-Verb Agreement ensures singular subjects take singular verbs and plural subjects take plural verbs.',
    teluguExplanation:
      '"ఒకవేళ ఇలా జరిగితే..." అనే షరతులను చెప్పడానికి If-Conditionals వాడతాము. అలాగే Subject ఏకవచనంలో ఉంటే క్రియ కూడా ఏకవచనంలో ఉండాలి (Subject-Verb Agreement).',
    rules: [
      'Zero Conditional (facts): If + Present Simple, Present Simple — "If you heat ice, it melts."',
      'First Conditional (real future): If + Present Simple, will + V1 — "If you practice daily, you will improve."',
      'Second Conditional (imaginary): If + Past Simple, would + V1 — "If I were you, I would accept the offer."',
      'Agreement: "Everyone / Each / Nobody" always take a singular verb ("Everyone is ready").',
    ],
    examples: [
      { en: 'If you speak daily, your confidence will grow.', te: 'మీరు ప్రతిరోజూ మాట్లాడితే, మీ ఆత్మవిశ్వాసం పెరుగుతుంది.' },
      { en: 'Everyone in the classroom is excited about the seminar.', te: 'తరగతి గదిలోని ప్రతి ఒక్కరూ సెమినార్ పట్ల ఉత్సాహంగా ఉన్నారు.' },
    ],
    commonMistakes: [
      { wrong: 'Everyone are ready for the test.', right: 'Everyone is ready for the test.', reason: '"Everyone" is grammatically singular, so it always takes "is".' },
    ],
    quiz: [
      {
        question: 'Choose the correct sentence:',
        options: ['Each of the students have a book.', 'Each of the students has a book.', 'Each of the students are having a book.', 'Each student have a book.'],
        correctIndex: 1,
        explanation: '"Each" is singular, so it takes "has".',
      },
      {
        question: 'Complete the Second Conditional: "If I ___ more time, I would learn French."',
        options: ['have', 'had', 'will have', 'has'],
        correctIndex: 1,
        explanation: 'Second Conditional uses Past Simple ("had") in the "if" clause.',
      },
    ],
  },
];
