export const SPOKEN_CATEGORIES = [
  'All',
  'Basic English',
  'Daily Conversations',
  'Friends Conversations',
  'Family Conversations',
  'College Conversations',
  'Classroom Conversations',
  'Shopping Conversations',
  'Office Conversations',
  'Interview Conversations',
  'Professional Communication',
];

export const SPOKEN_LESSONS = [
  {
    id: 'basic-1',
    category: 'Basic English',
    level: 'Beginner',
    title: 'Basic Greetings & Introductions',
    duration: '8 min',
    description: 'Start any conversation politely with natural greetings and self-introductions.',
    sentences: [
      {
        en: 'Good morning! Nice to meet you.',
        te: 'శుభోదయం! మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది.',
        pronunciation: 'gud MOR-ning! nais tu MEET yu.',
      },
      {
        en: 'My name is Kiran, and I am from Vijayawada.',
        te: 'నా పేరు కిరణ్, నేను విజయవాడ నుండి వచ్చాను.',
        pronunciation: 'mai NEIM iz KI-ran, and ai am fram vi-ja-ya-WA-da.',
      },
      {
        en: 'How are you doing today?',
        te: 'మీరు ఈరోజు ఎలా ఉన్నారు?',
        pronunciation: 'hau ar yu DOO-ing tu-DEI?',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Hello! I am Ananya. Are you a new student here?', te: 'హలో! నేను అనన్య. మీరు ఇక్కడ కొత్త విద్యార్థినా?' },
      { speaker: 'B', en: 'Hi Ananya! Yes, I joined today. My name is Karthik.', te: 'హాయ్ అనన్య! అవును, నేను ఈరోజే చేరాను. నా పేరు కార్తీక్.' },
      { speaker: 'A', en: 'Welcome to SpeakUp Academy, Karthik!', te: 'స్పీక్‌అప్ అకాడమీకి స్వాగతం, కార్తీక్!' },
    ],
  },
  {
    id: 'daily-1',
    category: 'Daily Conversations',
    level: 'Beginner',
    title: 'Talking About Your Daily Routine',
    duration: '10 min',
    description: 'Describe your morning, study, and evening habits clearly in simple present tense.',
    sentences: [
      {
        en: 'I wake up at 6:30 AM every morning.',
        te: 'నేను ప్రతిరోజూ ఉదయం 6:30 గంటలకు నిద్రలేస్తాను.',
        pronunciation: 'ai WEIK ap at siks THUR-ti ei-em EV-ri MOR-ning.',
      },
      {
        en: 'After breakfast, I practice English for twenty minutes.',
        te: 'టిఫిన్ చేసిన తర్వాత, నేను ఇరవై నిమిషాలు ఇంగ్లీష్ ప్రాక్టీస్ చేస్తాను.',
        pronunciation: 'AF-ter BREK-fast, ai PRAK-tis ING-lish for TWEN-ti MI-nits.',
      },
      {
        en: 'I usually go to bed around 10:30 PM.',
        te: 'నేను సాధారణంగా రాత్రి 10:30 గంటలకు పడుకుంటాను.',
        pronunciation: 'ai YU-zhu-a-li go tu bed a-RAUND ten THUR-ti pi-em.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'What time do you usually start your day?', te: 'మీరు సాధారణంగా మీ రోజును ఏ సమయానికి ప్రారంభిస్తారు?' },
      { speaker: 'B', en: 'I wake up at 6:30 AM, exercise a little, and then review my notes.', te: 'నేను ఉదయం 6:30 కి లేస్తాను, కొంచెం వ్యాయామం చేసి, తర్వాత నా నోట్స్ చదువుతాను.' },
    ],
  },
  {
    id: 'friends-1',
    category: 'Friends Conversations',
    level: 'Beginner',
    title: 'Making Weekend Plans with Friends',
    duration: '9 min',
    description: 'Invite friends, suggest plans, and respond naturally in casual English.',
    sentences: [
      {
        en: 'Are you free this Saturday evening?',
        te: 'ఈ శనివారం సాయంత్రం మీరు ఖాళీగా ఉన్నారా?',
        pronunciation: 'ar yu FREE dhis SA-ter-dei EEV-ning?',
      },
      {
        en: 'Let us meet at the library at four o’clock.',
        te: 'మనం నాలుగు గంటలకు లైబ్రరీ వద్ద కలుద్దాం.',
        pronunciation: 'let as MEET at dha LAI-bra-ri at FOR o-KLOK.',
      },
      {
        en: 'That sounds like a great plan!',
        te: 'అది చాలా మంచి ఆలోచనలా ఉంది!',
        pronunciation: 'dhat SAUNDZ laik a GREIT plan!',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey Ravi! What are you doing this weekend?', te: 'హే రవి! ఈ వారాంతంలో ఏం చేస్తున్నావు?' },
      { speaker: 'B', en: 'Nothing special. Do you want to study together or watch a movie?', te: 'ప్రత్యేకంగా ఏమీ లేదు. మనం కలిసి చదువుదామా లేక సినిమా చూద్దామా?' },
      { speaker: 'A', en: 'Let us practice speaking first and then grab coffee!', te: 'ముందు ఇంగ్లీష్ మాట్లాడటం ప్రాక్టీస్ చేద్దాం, ఆ తర్వాత కాఫీ తాగుదాం!' },
    ],
  },
  {
    id: 'family-1',
    category: 'Family Conversations',
    level: 'Beginner',
    title: 'Introducing & Talking About Family',
    duration: '8 min',
    description: 'Share details about your parents, siblings, and family values with confidence.',
    sentences: [
      {
        en: 'There are four members in my family.',
        te: 'మా కుటుంబంలో నలుగురు సభ్యులు ఉన్నారు.',
        pronunciation: 'dher ar FOR MEM-berz in mai FA-mi-li.',
      },
      {
        en: 'My mother is a teacher and my father is a farmer.',
        te: 'మా అమ్మ టీచర్, మా నాన్న రైతు.',
        pronunciation: 'mai MA-dher iz a TEE-cher and mai FA-dher iz a FAR-mer.',
      },
      {
        en: 'My family always encourages me to learn new skills.',
        te: 'కొత్త నైపుణ్యాలు నేర్చుకోవడానికి మా కుటుంబం నన్ను ఎప్పుడూ ప్రోత్సహిస్తుంది.',
        pronunciation: 'mai FA-mi-li OL-weiz en-KA-ri-jez mi tu lern nyu skilz.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Do you have any brothers or sisters?', te: 'మీకు అన్నదమ్ములు లేదా అక్కచెల్లెళ్లు ఉన్నారా?' },
      { speaker: 'B', en: 'Yes, I have one younger sister. She is studying in eighth grade.', te: 'అవును, నాకు ఒక చెల్లెలు ఉంది. తను ఎనిమిదో తరగతి చదువుతోంది.' },
    ],
  },
  {
    id: 'college-1',
    category: 'College Conversations',
    level: 'Intermediate',
    title: 'Discussing Projects on Campus',
    duration: '12 min',
    description: 'Collaborate with classmates on assignments, seminars, and college events.',
    sentences: [
      {
        en: 'Have you started working on our seminar presentation?',
        te: 'మీరు మన సెమినార్ ప్రెజెంటేషన్ పనిని ప్రారంభించారా?',
        pronunciation: 'hav yu STAR-ted WER-king on au-er SE-mi-nar pre-zen-TEI-shan?',
      },
      {
        en: 'Could you share the reference notes with me?',
        te: 'దయచేసి ఆ రిఫరెన్స్ నోట్స్ నాతో షేర్ చేస్తారా?',
        pronunciation: 'kud yu SHER dha RE-fe-rens nots widh mi?',
      },
      {
        en: 'Let us divide the slides so we finish on time.',
        te: 'సమయానికి పూర్తి చేయడానికి మనం స్లైడ్లను పంచుకుందాం.',
        pronunciation: 'let as di-VAID dha SLAIDZ so wi FI-nish on taim.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Priya, are we ready for tomorrow’s group presentation?', te: 'హాయ్ ప్రియ, రేపటి గ్రూప్ ప్రెజెంటేషన్‌కు మనం సిద్ధంగా ఉన్నామా?' },
      { speaker: 'B', en: 'Almost! I prepared the introduction, and you can explain the results.', te: 'దాదాపు సిద్ధమే! నేను పరిచయం సిద్ధం చేశాను, మీరు ఫలితాలను వివరించవచ్చు.' },
    ],
  },
  {
    id: 'classroom-1',
    category: 'Classroom Conversations',
    level: 'Beginner',
    title: 'Asking Doubts & Participating in Class',
    duration: '9 min',
    description: 'Speak up politely in class to ask questions, request examples, or clarify doubts.',
    sentences: [
      {
        en: 'Excuse me, ma’am, could you please repeat that point?',
        te: 'క్షమించండి మేడమ్, దయచేసి ఆ విషయాన్ని మళ్ళీ చెప్పగలరా?',
        pronunciation: 'eks-KYUZ mi, mam, kud yu pleez ri-PEET dhat point?',
      },
      {
        en: 'Could you give us one more example for this rule?',
        te: 'ఈ నియమానికి మీరు మాకు మరో ఉదాహరణ ఇవ్వగలరా?',
        pronunciation: 'kud yu giv as wan mor ig-ZAM-pul for dhis rool?',
      },
      {
        en: 'Thank you, now I understand it clearly.',
        te: 'ధన్యవాదాలు, ఇప్పుడు నాకు స్పష్టంగా అర్థమైంది.',
        pronunciation: 'thank yu, nau ai an-der-STAND it KLEER-li.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Sir, I have a small doubt about using "since" and "for".', te: 'సార్, "since" మరియు "for" ఉపయోగించడంలో నాకు చిన్న సందేహం ఉంది.' },
      { speaker: 'B', en: 'Sure! Use "since" for a starting point and "for" for a duration.', te: 'తప్పకుండా! ప్రారంభ సమయానికి "since", కాలావధికి "for" ఉపయోగించండి.' },
    ],
  },
  {
    id: 'shopping-1',
    category: 'Shopping Conversations',
    level: 'Intermediate',
    title: 'Asking Prices & Choosing Items',
    duration: '10 min',
    description: 'Communicate smoothly with shopkeepers about sizes, prices, and payment.',
    sentences: [
      {
        en: 'Excuse me, how much does this notebook cost?',
        te: 'క్షమించండి, ఈ నోట్‌బుక్ ధర ఎంత?',
        pronunciation: 'eks-KYUZ mi, hau mach daz dhis NOT-buk kost?',
      },
      {
        en: 'Do you have this shirt in a medium size?',
        te: 'ఈ చొక్కా మీడియం సైజులో మీ వద్ద ఉందా?',
        pronunciation: 'du yu hav dhis shert in a MEE-di-am saiz?',
      },
      {
        en: 'Can I pay using UPI or a debit card?',
        te: 'నేను UPI లేదా డెబిట్ కార్డుతో చెల్లించవచ్చా?',
        pronunciation: 'kan ai PEI YU-zing yu-pi-ai or a DE-bit kard?',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Good afternoon! I am looking for a formal blue shirt.', te: 'శుభ మధ్యాహ్నం! నేను ఫార్మల్ బ్లూ షర్ట్ కోసం చూస్తున్నాను.' },
      { speaker: 'B', en: 'Certainly! Right this way. What size would you like?', te: 'తప్పకుండా! ఇటు వైపు రండి. మీకు ఏ సైజు కావాలి?' },
    ],
  },
  {
    id: 'office-1',
    category: 'Office Conversations',
    level: 'Intermediate',
    title: 'Daily Stand-Up & Team Updates',
    duration: '12 min',
    description: 'Share work updates, ask for support, and coordinate professionally at work.',
    sentences: [
      {
        en: 'I completed the client report yesterday afternoon.',
        te: 'నేను నిన్న మధ్యాహ్నం క్లయింట్ రిపోర్ట్ పూర్తి చేశాను.',
        pronunciation: 'ai kam-PLEE-ted dha KLAI-ant ri-PORT YES-ter-dei af-ter-NOON.',
      },
      {
        en: 'Could we schedule a quick call at 3 PM to review this?',
        te: 'దీనిని సమీక్షించడానికి మధ్యాహ్నం 3 గంటలకు చిన్న కాల్ పెట్టుకుందామా?',
        pronunciation: 'kud wi SKE-dyul a kwik kol at three pi-em tu ri-VYU dhis?',
      },
      {
        en: 'I will send you the updated document by evening.',
        te: 'నేను సాయంత్రం లోపు అప్‌డేట్ చేసిన డాక్యుమెంట్‌ను మీకు పంపుతాను.',
        pronunciation: 'ai wil send yu dhi ap-DEI-ted DO-kyu-ment bai EEV-ning.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Sneha, do you have a minute to discuss the onboarding checklist?', te: 'హాయ్ స్నేహ, ఆన్‌బోర్డింగ్ చెక్‌లిస్ట్ గురించి మాట్లాడటానికి ఒక నిమిషం ఉందా?' },
      { speaker: 'B', en: 'Yes, of course! Let us go through the pending items right now.', te: 'అవును, తప్పకుండా! పెండింగ్‌లో ఉన్న అంశాలను ఇప్పుడే చూద్దాం.' },
    ],
  },
  {
    id: 'interview-1',
    category: 'Interview Conversations',
    level: 'Advanced',
    title: 'Answering "Tell Me About Yourself"',
    duration: '15 min',
    description: 'Structure a confident, clear 60-second introduction for fresher & job interviews.',
    sentences: [
      {
        en: 'Thank you for giving me the opportunity to introduce myself.',
        te: 'నన్ను నేను పరిచయం చేసుకునే అవకాశం ఇచ్చినందుకు ధన్యవాదాలు.',
        pronunciation: 'thank yu for GI-ving mi dhi o-per-TYU-ni-ti tu in-tro-DYUS mai-SELF.',
      },
      {
        en: 'I recently graduated with a degree in Computer Science.',
        te: 'నేను ఇటీవలే కంప్యూటర్ సైన్స్‌లో డిగ్రీ పూర్తి చేశాను.',
        pronunciation: 'ai REE-sent-li GRA-ju-ei-ted widh a di-GREE in kam-PYU-ter SAI-ans.',
      },
      {
        en: 'My strengths are quick learning, teamwork, and clear communication.',
        te: 'వేగంగా నేర్చుకోవడం, టీమ్‌వర్క్ మరియు స్పష్టమైన కమ్యూనికేషన్ నా బలాలు.',
        pronunciation: 'mai strengths ar kwik LER-ning, TEEM-werk, and kleer ka-myu-ni-KEI-shan.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Good morning! Please tell me a little about yourself.', te: 'శుభోదయం! దయచేసి మీ గురించి కొంచెం చెప్పండి.' },
      { speaker: 'B', en: 'Good morning! I am a recent graduate passionate about software development and problem-solving.', te: 'శుభోదయం! నేను సాఫ్ట్‌వేర్ డెవలప్‌మెంట్ మరియు సమస్య పరిష్కారంపై ఆసక్తి ఉన్న తాజా గ్రాడ్యుయేట్‌ను.' },
    ],
  },
  {
    id: 'professional-1',
    category: 'Professional Communication',
    level: 'Advanced',
    title: 'Leading Meetings & Presenting Ideas',
    duration: '14 min',
    description: 'Present proposals clearly, agree politely, and summarize action items.',
    sentences: [
      {
        en: 'Let us begin today’s meeting by reviewing our key objectives.',
        te: 'మన ప్రధాన లక్ష్యాలను సమీక్షించడంతో ఈరోజు సమావేశాన్ని ప్రారంభిద్దాం.',
        pronunciation: 'let as bi-GIN tu-DEIZ MEE-ting bai ri-VYU-ing au-er kee ob-JEK-tivz.',
      },
      {
        en: 'I see your point; however, we should also consider the timeline.',
        te: 'మీ ఉద్దేశం నాకు అర్థమైంది; అయితే మనం సమయాన్ని కూడా పరిగణలోకి తీసుకోవాలి.',
        pronunciation: 'ai see yor point; hau-E-ver, wi shud OL-so kan-SI-der dha TAIM-lain.',
      },
      {
        en: 'To summarize, our next step is to finalize the training schedule.',
        te: 'సంక్షిప్తంగా చెప్పాలంటే, మన తదుపరి అడుగు శిక్షణ షెడ్యూల్‌ను ఖరారు చేయడం.',
        pronunciation: 'tu SA-ma-raiz, au-er nekst step iz tu FAI-na-laiz dha TREI-ning SKE-dyul.',
      },
    ],
    dialogue: [
      { speaker: 'A', en: 'Would anyone like to add anything before we wrap up?', te: 'మనం ముగించే ముందు ఎవరైనా ఏదైనా జోడించాలనుకుంటున్నారా?' },
      { speaker: 'B', en: 'Yes, I will share the meeting summary with everyone by 5 PM.', te: 'అవును, సాయంత్రం 5 గంటలలోపు నేను సమావేశ సారాంశాన్ని అందరికీ పంపుతాను.' },
    ],
  },
];
