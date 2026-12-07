// Categories 1 & 2: Basic English (50) and Daily Conversations (50)

const s = (id, subtopic, level, en, te, pronunciation, example, grammarTip) => ({
  id,
  subtopic,
  level,
  en,
  te,
  pronunciation,
  example,
  grammarTip,
});

export const BASIC_ENGLISH_CATEGORY = {
  id: 'basic-english',
  name: 'Basic English',
  badge: 'Foundation',
  description:
    'Essential greetings, self-introductions, polite requests, and everyday expressions with simple Telugu meanings.',
  sentences: [
    // Greetings and Introductions (1-5)
    s('basic-01', 'Greetings and Introductions', 'Beginner', 'Good morning! How are you today?', 'శుభోదయం! మీరు ఈరోజు ఎలా ఉన్నారు?', 'gud MOR-ning! hau ar yu tu-DEI?', 'At the bus stop: "Good morning! How are you today?"', 'Present simple "are" is used with "you" to ask about someone’s current state.'),
    s('basic-02', 'Greetings and Introductions', 'Beginner', 'I am doing well, thank you. What about you?', 'నేను బాగున్నాను, ధన్యవాదాలు. మీరు ఎలా ఉన్నారు?', 'ai am DOO-ing wel, thank yu. wat a-BAUT yu?', 'Replying to a friend or neighbor politely.', '"What about you?" is a natural short question to return a greeting.'),
    s('basic-03', 'Greetings and Introductions', 'Beginner', 'Nice to meet you for the first time.', 'మిమ్మల్ని మొదటిసారి కలవడం చాలా ఆనందంగా ఉంది.', 'nais tu MEET yu for da furst taim.', 'When shaking hands with a new classmate.', '"Nice to meet you" is used only on a first meeting; later use "Nice to see you."'),
    s('basic-04', 'Greetings and Introductions', 'Beginner', 'Good evening, sir. Please have a seat.', 'శుభ సాయంత్రం సార్. దయచేసి కూర్చోండి.', 'gud EEV-ning, sar. pleez hav a seet.', 'Welcoming a guest or senior at home or office.', '"Please have a seat" is a polite imperative sentence.'),
    s('basic-05', 'Greetings and Introductions', 'Beginner', 'It has been a long time since we met.', 'మనం కలిసి చాలా రోజులైంది కదా!', 'it haz bin a long taim sins wi met.', 'Meeting an old school friend at a railway station.', 'Present perfect "has been" connects past time up to the present moment.'),

    // Introducing Yourself (6-10)
    s('basic-06', 'Introducing Yourself', 'Beginner', 'My name is Kiran, and I am from Vijayawada.', 'నా పేరు కిరణ్, నేను విజయవాడ నుండి వచ్చాను.', 'mai NEIM iz KI-ran, and ai am fram vi-ja-ya-WA-da.', 'Introducing yourself in a spoken English class.', 'Use "I am from + place" (not "I am coming from") for your hometown.'),
    s('basic-07', 'Introducing Yourself', 'Beginner', 'I am a second-year B.Tech student.', 'నేను రెండవ సంవత్సరం బి.టెక్ విద్యార్థిని.', 'ai am a SE-kand-yir bee-tek STYOO-dent.', 'Telling someone about your current studies.', 'Use article "a" before consonant sound "second-year".'),
    s('basic-08', 'Introducing Yourself', 'Beginner', 'There are four members in my family.', 'మా కుటుంబంలో నలుగురు సభ్యులు ఉన్నారు.', 'der ar for MEM-bars in mai FA-mi-li.', 'Describing your family during an introduction.', '"There are" is used before plural nouns like "four members".'),
    s('basic-09', 'Introducing Yourself', 'Beginner', 'My hobbies are reading books and playing cricket.', 'పుస్తకాలు చదవడం మరియు క్రికెట్ ఆడటం నా అలవాట్లు.', 'mai HO-beez ar REE-ding buks and PLEI-ing KRI-ket.', 'Sharing your interests with new friends.', 'Gerunds (-ing nouns: reading, playing) act as objects here.'),
    s('basic-10', 'Introducing Yourself', 'Intermediate', 'I am currently improving my English communication skills.', 'నేను ప్రస్తుతం నా ఇంగ్లీష్ కమ్యూనికేషన్ నైపుణ్యాలను మెరుగుపరుచుకుంటున్నాను.', 'ai am KA-rent-li im-PROO-ving mai ING-lish ka-myoo-ni-KEI-shan skilz.', 'Explaining your learning goal to a mentor.', 'Present continuous "am improving" describes an ongoing effort.'),

    // Asking Questions (11-15)
    s('basic-11', 'Asking Questions', 'Beginner', 'What is your good name, please?', 'దయచేసి మీ పేరు ఏమిటి?', 'wat iz yor gud neim, pleez?', 'Politely asking a stranger or receptionist their name.', 'In modern global English, "May I know your name?" is even more natural.'),
    s('basic-12', 'Asking Questions', 'Beginner', 'Where do you live in Hyderabad?', 'మీరు హైదరాబాద్‌లో ఎక్కడ ఉంటారు?', 'wer du yu liv in HAI-da-ra-bad?', 'Asking a new colleague about their area.', 'Use auxiliary "do" + base verb "live" for present simple questions.'),
    s('basic-13', 'Asking Questions', 'Beginner', 'What time does the train arrive?', 'రైలు ఎన్ని గంటలకు వస్తుంది?', 'wat taim daz da trein a-RAIV?', 'Asking at the railway enquiry counter.', '"Does" is used with singular third-person subjects like "the train".'),
    s('basic-14', 'Asking Questions', 'Intermediate', 'Could you tell me how to reach the main road?', 'మెయిన్ రోడ్డుకు ఎలా వెళ్ళాలో చెప్పగలరా?', 'kud yu tel mi hau tu reech da mein rod?', 'Asking for help politely in a new town.', '"Could you tell me..." is an indirect polite question; no "do" after "how".'),
    s('basic-15', 'Asking Questions', 'Intermediate', 'Why did you choose this particular course?', 'మీరు ఈ కోర్సునే ఎందుకు ఎంచుకున్నారు?', 'wai did yu chooz dis par-TI-kyu-lar kors?', 'Asking a classmate about their stream.', 'Past simple question uses "did" + base verb "choose" (not "chose").'),

    // Common Daily Words (16-20)
    s('basic-16', 'Common Daily Words', 'Beginner', 'Please wait for five minutes.', 'దయచేసి ఐదు నిమిషాలు ఆగండి.', 'pleez weit for faiv MI-nits.', 'Asking a delivery person to wait at the gate.', '"For + duration" (for five minutes) expresses how long.'),
    s('basic-17', 'Common Daily Words', 'Beginner', 'I need a glass of cold water.', 'నాకు ఒక గ్లాసు చల్లని నీళ్ళు కావాలి.', 'ai need a glas of kold WA-tar.', 'Asking for water after coming home in summer.', '"Water" is uncountable, so we say "a glass of water", not "a water".'),
    s('basic-18', 'Common Daily Words', 'Beginner', 'Let us go together right now.', 'మనం ఇప్పుడే కలిసి వెళ్దాం.', 'let as go tu-GE-dar rait nau.', 'Inviting a friend to walk to the canteen.', '"Let us" (Let’s) is always followed by the base verb "go".'),
    s('basic-19', 'Common Daily Words', 'Beginner', 'Everything is ready for the function.', 'ఫంక్షన్ కోసం అన్నీ సిద్ధంగా ఉన్నాయి.', 'EV-ri-thing iz RE-di for da FANK-shan.', 'Confirming arrangements at home.', 'Indefinite pronouns like "Everything" always take singular verb "is".'),
    s('basic-20', 'Common Daily Words', 'Intermediate', 'Actually, I forgot to bring my charger today.', 'నిజానికి, నేను ఈరోజు నా ఛార్జర్ తీసుకురావడం మర్చిపోయాను.', 'AK-chu-a-li, ai for-GOT tu bring mai CHAR-jar tu-DEI.', 'Explaining why your phone battery is low.', '"Forgot + to + verb" expresses forgetting to do an action.'),

    // Yes / No Conversations (21-25)
    s('basic-21', 'Yes / No Conversations', 'Beginner', 'Yes, I understand everything clearly.', 'అవును, నాకు అంతా స్పష్టంగా అర్థమైంది.', 'yes, ai an-dar-STAND EV-ri-thing KLI-yar-li.', 'Confirming to your trainer after an explanation.', '"Clearly" is an adverb modifying the verb "understand".'),
    s('basic-22', 'Yes / No Conversations', 'Beginner', 'No, I am not free this evening.', 'లేదు, నేను ఈ సాయంత్రం ఖాళీగా లేను.', 'no, ai am not free dis EEV-ning.', 'Politely declining a movie plan.', 'Negative form of "I am" is "I am not" (or "I’m not").'),
    s('basic-23', 'Yes / No Conversations', 'Beginner', 'Do you have an extra pen with you?', 'మీ దగ్గర అదనపు పెన్ను ఉందా?', 'du yu hav an EKS-tra pen with yu?', 'Borrowing a pen in an exam hall.', 'Use "an" before vowel sound "extra".'),
    s('basic-24', 'Yes / No Conversations', 'Intermediate', 'Yes, I would love to join your study group.', 'అవును, మీ స్టడీ గ్రూప్‌లో చేరడానికి నాకు చాలా ఇష్టం.', 'yes, ai wud lav tu join yor STA-di groop.', 'Accepting an invitation warmly.', '"Would love to" is a polite and enthusiastic way to say yes.'),
    s('basic-25', 'Yes / No Conversations', 'Intermediate', 'I am afraid I cannot make it tomorrow.', 'క్షమించండి, నేను రేపు రాలేకపోతున్నాను.', 'ai am a-FREID ai KA-not meik it tu-MO-ro.', 'Politely saying no to an invitation.', '"I’m afraid..." softens a refusal so it sounds polite.'),

    // Asking for Help (26-30)
    s('basic-26', 'Asking for Help', 'Beginner', 'Can you please help me carry this bag?', 'దయచేసి ఈ బ్యాగు మోయడంలో నాకు సహాయం చేస్తారా?', 'kan yu pleez help mi KA-ri dis bag?', 'Asking a sibling to help with groceries.', '"Help + object + base verb" (help me carry) is natural English.'),
    s('basic-27', 'Asking for Help', 'Beginner', 'Could you speak a little slower, please?', 'దయచేసి కొంచెం నెమ్మదిగా మాట్లాడగలరా?', 'kud yu speek a LI-tal SLO-war, pleez?', 'When someone speaks too fast on a phone call.', '"Slower" is the comparative form of "slow".'),
    s('basic-28', 'Asking for Help', 'Intermediate', 'Would you mind explaining that point again?', 'ఆ పాయింట్‌ని మళ్ళీ ఒకసారి వివరించగలరా?', 'wud yu maind eks-PLEI-ning dat point a-GEN?', 'Asking a teacher or senior for clarification.', '"Would you mind + verb-ing" is a very polite request structure.'),
    s('basic-29', 'Asking for Help', 'Intermediate', 'I need a small favor from you.', 'నాకు మీ నుండి ఒక చిన్న సహాయం కావాలి.', 'ai need a smol FEI-var fram yu.', 'Opening a conversation before asking for help.', '"Favor" means a kind act or helpful action.'),
    s('basic-30', 'Asking for Help', 'Advanced', 'I would really appreciate it if you could review my resume.', 'మీరు నా రెజ్యూమ్‌ను ఒకసారి పరిశీలిస్తే నేను ఎంతో కృతజ్ఞుడనై ఉంటాను.', 'ai wud RI-ya-li a-PREE-shi-eit it if yu kud ri-VYOO mai RE-zyoo-mei.', 'Asking a senior to check your job CV.', 'Second conditional ("would appreciate ... if you could") sounds very professional.'),

    // Thanking and Apologizing (31-35)
    s('basic-31', 'Thanking and Apologizing', 'Beginner', 'Thank you so much for your kind help.', 'మీ సహాయానికి చాలా ధన్యవాదాలు.', 'thank yu so mach for yor kaind help.', 'Thanking someone who gave you directions.', 'Use "for + noun" (for your help) after "Thank you".'),
    s('basic-32', 'Thanking and Apologizing', 'Beginner', 'You are most welcome! Anytime.', 'మీకు ఎల్లప్పుడూ స్వాగతం! ఎప్పుడైనా అడగండి.', 'yu ar most WEL-kam! E-ni-taim.', 'Responding warmly when someone thanks you.', '"Anytime" is a friendly way to say "I’m always happy to help."'),
    s('basic-33', 'Thanking and Apologizing', 'Beginner', 'I am sorry for being late today.', 'ఈరోజు ఆలస్యమైనందుకు నన్ను క్షమించండి.', 'ai am SO-ri for BEE-ing leit tu-DEI.', 'Apologizing when traffic delays you.', 'Preposition "for" is followed by a gerund ("being").'),
    s('basic-34', 'Thanking and Apologizing', 'Intermediate', 'Please excuse me for the interruption.', 'మధ్యలో అంతరాయం కలిగించినందుకు నన్ను క్షమించండి.', 'pleez eks-KYOOZ mi for di in-ta-RAP-shan.', 'Before speaking when two people are talking.', '"Excuse me" is used before or during a minor interruption.'),
    s('basic-35', 'Thanking and Apologizing', 'Intermediate', 'It was my mistake; I will fix it immediately.', 'అది నా తప్పే; నేను వెంటనే సరిచేస్తాను.', 'it waz mai mis-TEIK; ai wil fiks it i-MEE-di-at-li.', 'Taking responsibility at college or work.', 'Modal "will" shows a firm promise for immediate action.'),

    // Making Requests (36-40)
    s('basic-36', 'Making Requests', 'Beginner', 'Please pass me the water bottle.', 'దయచేసి ఆ వాటర్ బాటిల్ నాకు ఇవ్వండి.', 'pleez pas mi da WA-tar BO-tal.', 'At the dining table with family.', '"Pass + indirect object (me) + direct object (the bottle)".'),
    s('basic-37', 'Making Requests', 'Beginner', 'Can I borrow your notebook for an hour?', 'నేను మీ నోట్‌బుక్‌ని ఒక గంట పాటు తీసుకోవచ్చా?', 'kan ai BO-ro yor NOT-buk for an AU-war?', 'Asking a friend for class notes.', 'Use "an" before "hour" because the "h" is silent.'),
    s('basic-38', 'Making Requests', 'Intermediate', 'Could you please send me the PDF on WhatsApp?', 'దయచేసి ఆ PDF ని నాకు వాట్సాప్‌లో పంపగలరా?', 'kud yu pleez send mi da pee-dee-ef on WOTS-ap?', 'Requesting study material from a classmate.', '"Could you please" is softer and more polite than "Send me".'),
    s('basic-39', 'Making Requests', 'Intermediate', 'Please let me know once you reach home safely.', 'మీరు సురక్షితంగా ఇంటికి చేరుకున్న తర్వాత నాకు తెలియజేయండి.', 'pleez let mi no wans yu reech hom SEIF-li.', 'Caring request to a friend or family member.', '"Reach home" never takes "to" (not "reach to home").'),
    s('basic-40', 'Making Requests', 'Advanced', 'I would be grateful if you could grant me permission.', 'మీరు నాకు అనుమతి ఇస్తే నేను ఎంతో కృతజ్ఞుడనై ఉంటాను.', 'ai wud bee GREIT-ful if yu kud grant mi par-MI-shan.', 'Formal request to a principal or manager.', 'Formal conditional structure ideal for emails and letters.'),

    // Common English Expressions (41-45)
    s('basic-41', 'Common English Expressions', 'Beginner', 'No problem at all, take your time.', 'ఏం పర్వాలేదు, మీ సమయం తీసుకోండి.', 'no PROB-lem at ol, teik yor taim.', 'Reassuring someone who is searching for change.', '"Take your time" means "do not hurry".'),
    s('basic-42', 'Common English Expressions', 'Beginner', 'That sounds like a great idea!', 'అది చాలా మంచి ఆలోచనలా ఉంది!', 'dat saundz laik a greit ai-DEE-ya!', 'Agreeing with a friend’s weekend plan.', '"Sound like + noun" expresses your positive impression.'),
    s('basic-43', 'Common English Expressions', 'Intermediate', 'Better late than never, let us start now.', 'అసలు చేయకపోవడం కంటే ఆలస్యంగానైనా చేయడం మేలు, ఇప్పుడే ప్రారంభిద్దాం.', 'BE-tar leit dan NE-var, let as start nau.', 'Starting practice even if you missed morning hours.', 'Common English proverb encouraging action.'),
    s('basic-44', 'Common English Expressions', 'Intermediate', 'Practice makes a person confident and fluent.', 'సాధన చేయడం వల్ల మనిషికి ఆత్మవిశ్వాసం, ధారాళమైన మాటతీరు వస్తాయి.', 'PRAK-tis meiks a PAR-san KON-fi-dent and FLOO-ent.', 'Motivating yourself to speak every day.', 'Singular subject "Practice" takes singular verb "makes".'),
    s('basic-45', 'Common English Expressions', 'Advanced', 'Let us keep our fingers crossed for the results.', 'ఫలితాలు మంచిగా రావాలని ఆశిద్దాం.', 'let as keep au-war FING-garz krost for da ri-ZALTS.', 'Waiting for exam or interview results.', 'Idiomatic expression meaning "let us hope for good luck".'),

    // Basic Sentence Formation (46-50)
    s('basic-46', 'Basic Sentence Formation', 'Beginner', 'I wake up early every morning.', 'నేను ప్రతిరోజూ ఉదయం త్వరగా నిద్రలేస్తాను.', 'ai weik ap AR-li EV-ri MOR-ning.', 'Describing a daily habit.', 'Subject + Base Verb (wake up) for habitual actions.'),
    s('basic-47', 'Basic Sentence Formation', 'Beginner', 'She goes to college by bus.', 'ఆమె బస్సులో కాలేజీకి వెళుతుంది.', 'shee goz tu KO-lej bai bas.', 'Describing someone else’s routine.', 'Add "-es" to "go" (goes) for "he/she/it". Always say "by bus".'),
    s('basic-48', 'Basic Sentence Formation', 'Intermediate', 'We are practicing English sentences together.', 'మేము కలిసి ఇంగ్లీష్ వాక్యాలను సాధన చేస్తున్నాము.', 'wi ar PRAK-ti-sing ING-lish SEN-ten-sez tu-GE-dar.', 'Describing what you are doing right now.', 'Subject + am/is/are + verb-ing = Present Continuous.'),
    s('basic-49', 'Basic Sentence Formation', 'Intermediate', 'They completed their assignment yesterday evening.', 'వారు నిన్న సాయంత్రం తమ అసైన్‌మెంట్ పూర్తి చేశారు.', 'dei kam-PLEE-ted der a-SAIN-ment YES-tar-dei EEV-ning.', 'Talking about a finished past action.', 'Past simple uses "-ed" verb (completed) with time words like "yesterday".'),
    s('basic-50', 'Basic Sentence Formation', 'Advanced', 'If you speak daily, your fluency will improve rapidly.', 'మీరు ప్రతిరోజూ మాట్లాడితే, మీ ధారాళత వేగంగా మెరుగుపడుతుంది.', 'if yu speek DEI-li, yor FLOO-en-si wil im-PROOV RA-pid-li.', 'Explaining cause and future result.', 'First Conditional: If + Present Simple, ... will + Base Verb.'),
  ],
  dialogues: [
    {
      title: 'Meeting a New Classmate',
      situation: 'First day at Spoken English class',
      roleA: 'Priya',
      roleB: 'Sai',
      lines: [
        { speaker: 'A', en: 'Good morning! Are you new to this Spoken English batch?', te: 'శుభోదయం! మీరు ఈ స్పోకెన్ ఇంగ్లీష్ బ్యాచ్‌కు కొత్తా?' },
        { speaker: 'B', en: 'Yes, today is my first day. My name is Sai, and I am from Guntur.', te: 'అవును, ఈరోజు నా మొదటి రోజు. నా పేరు సాయి, నేను గుంటూరు నుండి వచ్చాను.' },
        { speaker: 'A', en: 'Nice to meet you, Sai! I am Priya from Warangal.', te: 'మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది సాయి! నేను వరంగల్ నుండి ప్రియను.' },
        { speaker: 'B', en: 'Nice to meet you too, Priya. Could you help me find Room 204?', te: 'నాకూ చాలా ఆనందంగా ఉంది ప్రియ. దయచేసి 204వ గది ఎక్కడుందో చూపిస్తారా?' },
        { speaker: 'A', en: 'Sure! It is on the second floor. Let us go together.', te: 'తప్పకుండా! అది రెండవ అంతస్తులో ఉంది. మనం కలిసి వెళ్దాం.' },
      ],
    },
    {
      title: 'Asking for Help Politely',
      situation: 'When someone speaks too fast on a call',
      roleA: 'Learner',
      roleB: 'Trainer',
      lines: [
        { speaker: 'A', en: 'Excuse me, could you speak a little slower, please?', te: 'క్షమించండి, దయచేసి కొంచెం నెమ్మదిగా మాట్లాడగలరా?' },
        { speaker: 'B', en: 'Oh, I am sorry! Is this speed better for you?', te: 'ఓహ్, క్షమించండి! ఇప్పుడు ఈ వేగం మీకు సరిపోతుందా?' },
        { speaker: 'A', en: 'Yes, thank you so much. Could you repeat that last sentence?', te: 'అవును, చాలా ధన్యవాదాలు. దయచేసి ఆ చివరి వాక్యాన్ని మళ్ళీ చెప్పగలరా?' },
        { speaker: 'B', en: 'Of course! Practice makes a person confident and fluent.', te: 'తప్పకుండా! సాధన చేయడం వల్ల మనిషికి ఆత్మవిశ్వాసం మరియు ధారాళత వస్తాయి.' },
        { speaker: 'A', en: 'Now I understand everything clearly. Thank you!', te: 'ఇప్పుడు నాకు అంతా స్పష్టంగా అర్థమైంది. ధన్యవాదాలు!' },
      ],
    },
    {
      title: 'Borrowing a Pen & Notebook',
      situation: 'In an exam hall or seminar',
      roleA: 'Kiran',
      roleB: 'Ananya',
      lines: [
        { speaker: 'A', en: 'Excuse me, do you have an extra pen with you?', te: 'క్షమించండి, మీ దగ్గర అదనపు పెన్ను ఉందా?' },
        { speaker: 'B', en: 'Yes, I do. Here you go!', te: 'అవును, నా దగ్గర ఉంది. ఇదిగో తీసుకోండి!' },
        { speaker: 'A', en: 'Thank you so much! I forgot my pouch at home today.', te: 'చాలా ధన్యవాదాలు! ఈరోజు నేను నా పౌచ్ ఇంట్లోనే మర్చిపోయాను.' },
        { speaker: 'B', en: 'No problem at all. You can return it after the test.', te: 'ఏం పర్వాలేదు. మీరు పరీక్ష తర్వాత తిరిగి ఇవ్వవచ్చు.' },
      ],
    },
    {
      title: 'Introducing Yourself to a Neighbor',
      situation: 'Moving into a new hostel or apartment',
      roleA: 'Ramesh',
      roleB: 'Karthik',
      lines: [
        { speaker: 'A', en: 'Hello! I just moved into Room 105 this morning.', te: 'హలో! నేను ఈరోజు ఉదయమే 105వ గదిలోకి వచ్చాను.' },
        { speaker: 'B', en: 'Welcome! My name is Karthik. Where are you from?', te: 'స్వాగతం! నా పేరు కార్తీక్. మీరు ఎక్కడి నుండి వచ్చారు?' },
        { speaker: 'A', en: 'I am from Tirupati. I am a second-year B.Tech student.', te: 'నేను తిరుపతి నుండి వచ్చాను. నేను రెండవ సంవత్సరం బి.టెక్ విద్యార్థిని.' },
        { speaker: 'B', en: 'Great! Let me know if you need any help around here.', te: 'బాగుంది! ఇక్కడ మీకు ఏదైనా సహాయం కావాలంటే నాకు చెప్పండి.' },
      ],
    },
    {
      title: 'Thanking & Apologizing at Reception',
      situation: 'Arriving late for an appointment',
      roleA: 'Visitor',
      roleB: 'Receptionist',
      lines: [
        { speaker: 'A', en: 'Good afternoon! I am sorry for being late today.', te: 'శుభ మధ్యాహ్నం! ఈరోజు ఆలస్యమైనందుకు నన్ను క్షమించండి.' },
        { speaker: 'B', en: 'That is alright. May I know your good name, please?', te: 'పర్వాలేదు. దయచేసి మీ పేరు తెలుసుకోవచ్చా?' },
        { speaker: 'A', en: 'My name is Divya. I have an appointment at three PM.', te: 'నా పేరు దివ్య. నాకు మధ్యాహ్నం మూడు గంటలకు అపాయింట్‌మెంట్ ఉంది.' },
        { speaker: 'B', en: 'Please have a seat; I will inform the manager right away.', te: 'దయచేసి కూర్చోండి; నేను వెంటనే మేనేజర్‌కు తెలియజేస్తాను.' },
        { speaker: 'A', en: 'Thank you so much for your kind help!', te: 'మీ సహాయానికి చాలా ధన్యవాదాలు!' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Confidence', te: 'ఆత్మవిశ్వాసం', pronunciation: 'KON-fi-dens', example: 'Speak with confidence.' },
    { word: 'Polite', te: 'మర్యాదపూర్వకమైన', pronunciation: 'pa-LAIT', example: 'Always use polite words.' },
    { word: 'Pronunciation', te: 'ఉచ్చారణ', pronunciation: 'pra-nan-si-EI-shan', example: 'Listen to the pronunciation.' },
    { word: 'Fluency', te: 'ధారాళంగా మాట్లాడగలగడం', pronunciation: 'FLOO-en-si', example: 'Daily practice builds fluency.' },
    { word: 'Excuse me', te: 'క్షమించండి (దృష్టిని ఆకర్షించడానికి)', pronunciation: 'eks-KYOOZ mi', example: 'Excuse me, may I ask a question?' },
    { word: 'Appreciate', te: 'అభినందించడం / కృతజ్ఞత చూపడం', pronunciation: 'a-PREE-shi-eit', example: 'I appreciate your help.' },
    { word: 'Introduce', te: 'పరిచయం చేయడం', pronunciation: 'in-tra-DYOOS', example: 'Let me introduce myself.' },
    { word: 'Clarify', te: 'స్పష్టం చేయడం', pronunciation: 'KLA-ri-fai', example: 'Could you clarify this doubt?' },
    { word: 'Immediately', te: 'వెంటనే', pronunciation: 'i-MEE-di-at-li', example: 'I will call you immediately.' },
    { word: 'Habit', te: 'అలవాటు', pronunciation: 'HA-bit', example: 'Reading is a good habit.' },
  ],
  quiz: [
    {
      question: 'Which sentence is the most natural way to introduce your hometown?',
      options: ['I am coming from Guntur.', 'I am from Guntur.', 'I from Guntur.', 'Myself from Guntur.'],
      correctIndex: 1,
      explanation: 'Always use "I am from + place" (not "I am coming from" or "Myself").',
    },
    {
      question: 'Choose the polite way to ask someone to repeat slowly:',
      options: ['Speak slow!', 'Why you fast?', 'Could you speak a little slower, please?', 'Tell again.'],
      correctIndex: 2,
      explanation: '"Could you ... please?" is polite and natural.',
    },
    {
      question: 'Fill in the blank: "She ___ to college by bus every day."',
      options: ['go', 'going', 'goes', 'gone'],
      correctIndex: 2,
      explanation: 'With "She" in present simple, add "-es" to "go" -> "goes".',
    },
    {
      question: 'Which phrase is used when you meet someone for the VERY first time?',
      options: ['Nice to meet you.', 'See you yesterday.', 'I am sorry.', 'Never mind.'],
      correctIndex: 0,
      explanation: '"Nice to meet you" is the standard first-time greeting.',
    },
    {
      question: 'Choose the correct article: "Can I borrow your pen for ___ hour?"',
      options: ['a', 'an', 'the', 'no article'],
      correctIndex: 1,
      explanation: '"Hour" starts with a silent "h" (vowel sound), so we use "an".',
    },
  ],
};

export const DAILY_CONVERSATIONS_CATEGORY = {
  id: 'daily-conversations',
  name: 'Daily Conversations',
  badge: 'Everyday Life',
  description:
    'Morning to night routines, weather, directions, phone calls, and common daily situations in India.',
  sentences: [
    // Morning Conversations (1-5)
    s('daily-01', 'Morning Conversations', 'Beginner', 'Good morning! Did you sleep well last night?', 'శుభోదయం! నిన్న రాత్రి బాగా నిద్రపట్టిందా?', 'gud MOR-ning! did yu sleep wel last nait?', 'Greeting your roommate or sibling at breakfast.', 'Past simple question: "Did + subject + base verb (sleep)".'),
    s('daily-02', 'Morning Conversations', 'Beginner', 'Please make a cup of hot tea for me.', 'దయచేసి నాకు ఒక కప్పు వేడి టీ పెట్టండి.', 'pleez meik a kap of hot tee for mi.', 'Asking at home in the morning.', 'Uncountable "tea" is measured with "a cup of".'),
    s('daily-03', 'Morning Conversations', 'Beginner', 'I need to get ready before eight o’clock.', 'నేను ఎనిమిది గంటలలోపు సిద్ధం కావాలి.', 'ai need tu get RE-di bi-FOR eit o-KLOK.', 'Rushing on a weekday morning.', '"Before + time" indicates a deadline.'),
    s('daily-04', 'Morning Conversations', 'Intermediate', 'Have you read today’s newspaper headlines yet?', 'మీరు ఈరోజు వార్తాపత్రిక ముఖ్యాంశాలు చదివారా?', 'hav yu red tu-DEIZ NYOOZ-pei-par HED-lainz yet?', 'Chatting over morning coffee.', '"Read" is pronounced "red" in the past participle form.'),
    s('daily-05', 'Morning Conversations', 'Intermediate', 'I usually go for a brisk walk at six AM.', 'నేను సాధారణంగా ఉదయం ఆరు గంటలకు వేగంగా నడకకు వెళ్తాను.', 'ai YOO-zhu-wa-li go for a brisk wok at siks ei-em.', 'Sharing your morning fitness routine.', 'Adverb of frequency "usually" comes before the main verb "go".'),

    // Evening Conversations (6-10)
    s('daily-06', 'Evening Conversations', 'Beginner', 'How was your day at college today?', 'ఈరోజు కాలేజీలో మీ రోజు ఎలా గడిచింది?', 'hau waz yor dei at KO-lej tu-DEI?', 'Asking a sibling or friend in the evening.', '"How was..." asks about a completed past experience.'),
    s('daily-07', 'Evening Conversations', 'Beginner', 'I am feeling quite tired after a long day.', 'రోజంతా పని వల్ల నేను చాలా అలసిపోయాను.', 'ai am FEE-ling kwait TAI-yard AF-tar a long dei.', 'Coming home at 7 PM.', '"Tired" is an adjective describing how you feel.'),
    s('daily-08', 'Evening Conversations', 'Beginner', 'Let us have some evening snacks and tea.', 'మనం సాయంత్రం స్నాక్స్, టీ తీసుకుందాం.', 'let as hav sam EEV-ning snaks and tee.', 'Relaxing with family around 5 PM.', '"Some" is used in positive suggestions and offers.'),
    s('daily-09', 'Evening Conversations', 'Intermediate', 'What would you like to have for dinner tonight?', 'ఈరోజు రాత్రి భోజనానికి మీరు ఏమి తినాలనుకుంటున్నారు?', 'wat wud yu laik tu hav for DI-nar tu-NAIT?', 'Deciding dinner at home.', '"What would you like..." is a polite way to ask preference.'),
    s('daily-10', 'Evening Conversations', 'Intermediate', 'I want to finish my work early and sleep on time.', 'నేను నా పని త్వరగా పూర్తి చేసి సమయానికి నిద్రపోవాలనుకుంటున్నాను.', 'ai wont tu FI-nish mai wark AR-li and sleep on taim.', 'Planning a peaceful night.', '"On time" means punctual, not late.'),

    // Daily Routine (11-15)
    s('daily-11', 'Daily Routine', 'Beginner', 'I brush my teeth and take a bath at seven.', 'నేను ఏడు గంటలకు పళ్ళు తోముకుని స్నానం చేస్తాను.', 'ai brash mai teeth and teik a bath at SE-van.', 'Explaining your morning schedule.', 'In Indian English "take a bath" or "have a bath" are both common.'),
    s('daily-12', 'Daily Routine', 'Beginner', 'I leave home for the bus stop at eight thirty.', 'నేను ఎనిమిదిన్నరకు బస్టాప్ కోసం ఇంటి నుండి బయలుదేరుతాను.', 'ai leev hom for da bas stop at eit THAR-ti.', 'Describing your daily commute.', '"Leave home for + destination" is the correct preposition pattern.'),
    s('daily-13', 'Daily Routine', 'Beginner', 'I have lunch with my friends at one PM.', 'నేను మధ్యాహ్నం ఒంటి గంటకు నా స్నేహితులతో కలిసి భోజనం చేస్తాను.', 'ai hav lanch with mai frendz at wan pee-em.', 'Talking about your afternoon break.', 'Use "have lunch / breakfast / dinner" rather than "eat lunch".'),
    s('daily-14', 'Daily Routine', 'Intermediate', 'I spend thirty minutes practicing English every night.', 'నేను ప్రతి రాత్రి ముప్పై నిమిషాలు ఇంగ్లీష్ సాధన చేస్తాను.', 'ai spend THAR-ti MI-nits PRAK-ti-sing ING-lish EV-ri nait.', 'Sharing your study habit.', '"Spend + time + verb-ing" is a very useful daily pattern.'),
    s('daily-15', 'Daily Routine', 'Intermediate', 'Before going to bed, I plan tomorrow’s tasks.', 'నిద్రపోయే ముందు, నేను రేపటి పనులను ప్లాన్ చేసుకుంటాను.', 'bi-FOR GO-ing tu bed, ai plan tu-MO-roz tasks.', 'Describing your night routine.', 'Preposition "Before" is followed by "-ing" verb (going).'),

    // Talking About Your Day (16-20)
    s('daily-16', 'Talking About Your Day', 'Beginner', 'Today was a very busy day for me.', 'ఈరోజు నాకు చాలా బిజీగా గడిచింది.', 'tu-DEI waz a VE-ri BI-zi dei for mi.', 'Telling your parents about your schedule.', 'Simple past "was" summarizes the day.'),
    s('daily-17', 'Talking About Your Day', 'Beginner', 'I met an old friend on the way home.', 'ఇంటికి వచ్చే దారిలో నేను ఒక పాత స్నేహితుడిని కలిశాను.', 'ai met an old frend on da wei hom.', 'Sharing a pleasant surprise.', '"On the way home" does not need "to".'),
    s('daily-18', 'Talking About Your Day', 'Intermediate', 'There was heavy traffic near the junction this morning.', 'ఈరోజు ఉదయం జంక్షన్ దగ్గర చాలా ట్రాఫిక్ ఉంది.', 'der waz HE-vi TRA-fik nir da JANK-shan dis MOR-ning.', 'Explaining why the bus was slow.', '"Traffic" is uncountable, so use "was heavy traffic" (not "traffics").'),
    s('daily-19', 'Talking About Your Day', 'Intermediate', 'Overall, it turned out to be a productive day.', 'మొత్తం మీద, ఈరోజు చాలా ఫలవంతమైన రోజుగా మారింది.', 'O-va-rol, it tarnd aut tu bee a pra-DAK-tiv dei.', 'Reflecting at the end of the day.', '"Turned out to be" means "ended up being".'),
    s('daily-20', 'Talking About Your Day', 'Advanced', 'Despite the sudden rain, I managed to reach on time.', 'అకస్మాత్తుగా వర్షం పడినప్పటికీ, నేను సమయానికి చేరుకోగలిగాను.', 'di-SPAIT da SA-dan rein, ai MA-nejd tu reech on taim.', 'Narrating a challenge you overcame.', '"Despite + noun phrase" never takes "of" (not "despite of").'),

    // Asking for Directions (21-25)
    s('daily-21', 'Asking for Directions', 'Beginner', 'Excuse me, where is the nearest metro station?', 'క్షమించండి, దగ్గరలోని మెట్రో స్టేషన్ ఎక్కడ ఉంది?', 'eks-KYOOZ mi, wer iz da NI-rest ME-tro STEI-shan?', 'Asking a passerby in the city.', 'Superlative "nearest" takes "the".'),
    s('daily-22', 'Asking for Directions', 'Beginner', 'Go straight and take the second left turn.', 'నేరుగా వెళ్ళి రెండవ ఎడమ మలుపు తిరగండి.', 'go streit and teik da SE-kand left tarn.', 'Giving clear directions to a visitor.', 'Imperative verbs ("Go", "take") give clear step-by-step instructions.'),
    s('daily-23', 'Asking for Directions', 'Intermediate', 'Is the hospital within walking distance from here?', 'ఇక్కడి నుండి ఆసుపత్రి నడిచి వెళ్ళే దూరంలో ఉందా?', 'iz da HOS-pi-tal wi-DIN WO-king DIS-tans fram hir?', 'Checking if you need an auto or can walk.', '"Within walking distance" is a natural idiom for "close enough to walk".'),
    s('daily-24', 'Asking for Directions', 'Intermediate', 'You will see a big medical shop right opposite the bank.', 'బ్యాంకుకు సరిగ్గా ఎదురుగా మీకు ఒక పెద్ద మెడికల్ షాప్ కనిపిస్తుంది.', 'yu wil see a big ME-di-kal shop rait O-pa-zit da bank.', 'Using landmarks to guide someone.', '"Opposite" means directly facing across the street (no "to").'),
    s('daily-25', 'Asking for Directions', 'Advanced', 'Could you point me in the direction of the main post office?', 'దయచేసి ప్రధాన పోస్టాఫీసు వైపు దారి చూపించగలరా?', 'kud yu point mi in da dai-REK-shan of da mein post O-fis?', 'Polite direction request.', 'Idiomatic phrase "point me in the direction of".'),

    // Making Plans (26-30)
    s('daily-26', 'Making Plans', 'Beginner', 'What are you doing this Sunday?', 'ఈ ఆదివారం మీరు ఏమి చేస్తున్నారు?', 'wat ar yu DOO-ing dis SAN-dei?', 'Starting a weekend plan.', 'Present continuous is used for near-future plans.'),
    s('daily-27', 'Making Plans', 'Beginner', 'Let us meet at the park around five PM.', 'మనం సాయంత్రం ఐదు గంటలకు పార్క్ దగ్గర కలుద్దాం.', 'let as meet at da park a-RAUND faiv pee-em.', 'Fixing a meeting time and place.', '"Around five PM" means approximately 5:00 PM.'),
    s('daily-28', 'Making Plans', 'Intermediate', 'Are you free to catch up over coffee tomorrow?', 'రేపు కాఫీ తాగుతూ మాట్లాడుకోవడానికి మీరు ఖాళీగా ఉన్నారా?', 'ar yu free tu kach ap O-var KO-fi tu-MO-ro?', 'Inviting a friend casually.', '"Catch up" means to meet and share recent news.'),
    s('daily-29', 'Making Plans', 'Intermediate', 'Let me check my schedule and confirm by evening.', 'నేను నా షెడ్యూల్ చూసి సాయంత్రానికి నిర్ధారిస్తాను.', 'let mi chek mai SHED-yool and kan-FARM bai EEV-ning.', 'When you are not sure yet.', '"By evening" means at or before evening.'),
    s('daily-30', 'Making Plans', 'Advanced', 'We might have to postpone our trip if it keeps raining.', 'వర్షం ఇలాగే పడితే మన ప్రయాణాన్ని వాయిదా వేయాల్సి రావచ్చు.', 'wi mait hav tu post-PON au-war trip if it keeps REI-ning.', 'Adjusting plans due to weather.', '"Might have to" expresses a possible necessity.'),

    // Talking About Weather (31-35)
    s('daily-31', 'Talking About Weather', 'Beginner', 'It is very hot and humid today.', 'ఈరోజు చాలా వేడిగా మరియు ఉక్కపోతగా ఉంది.', 'it iz VE-ri hot and HYOO-mid tu-DEI.', 'Commenting on summer afternoon weather.', 'Use "It is" as the dummy subject for weather.'),
    s('daily-32', 'Talking About Weather', 'Beginner', 'Looks like it is going to rain soon.', 'త్వరలో వర్షం పడేలా ఉంది.', 'luks laik it iz GO-ing tu rein soon.', 'Seeing dark clouds in the sky.', '"Going to" expresses a prediction based on visible evidence.'),
    s('daily-33', 'Talking About Weather', 'Beginner', 'Please carry an umbrella before stepping out.', 'బయటకు వెళ్ళే ముందు దయచేసి గొడుగు తీసుకెళ్ళండి.', 'pleez KA-ri an am-BRE-la bi-FOR STE-ping aut.', 'Reminding someone during monsoon.', '"Stepping out" is a natural phrase for leaving the house.'),
    s('daily-34', 'Talking About Weather', 'Intermediate', 'The weather is quite pleasant this morning.', 'ఈరోజు ఉదయం వాతావరణం చాలా ఆహ్లాదకరంగా ఉంది.', 'da WE-dar iz kwait PLE-zant dis MOR-ning.', 'Enjoying a cool breeze.', '"Quite pleasant" means nicely cool and comfortable.'),
    s('daily-35', 'Talking About Weather', 'Intermediate', 'I prefer staying indoors during heavy downpours.', 'భారీ వర్షాలు పడేటప్పుడు నేను ఇంట్లోనే ఉండటానికి ఇష్టపడతాను.', 'ai pri-FAR STEI-ing in-DORZ DYOO-ring HE-vi DAUN-porz.', 'Talking about rainy season habits.', '"Prefer + verb-ing" states a general preference.'),

    // Phone Conversations (36-40)
    s('daily-36', 'Phone Conversations', 'Beginner', 'Hello, may I know who is speaking?', 'హలో, ఎవరు మాట్లాడుతున్నారో తెలుసుకోవచ్చా?', 'ha-LO, mei ai no hoo iz SPEE-king?', 'Answering an unknown phone number.', 'Polite phone greeting instead of "Who is this?".'),
    s('daily-37', 'Phone Conversations', 'Beginner', 'Your voice is breaking up; please call again.', 'మీ గొంతు సరిగ్గా వినిపించడం లేదు; దయచేసి మళ్ళీ కాల్ చేయండి.', 'yor vois iz BREI-king ap; pleez kol a-GEN.', 'When mobile network signal is weak.', '"Breaking up" means the audio cuts in and out.'),
    s('daily-38', 'Phone Conversations', 'Intermediate', 'Hold on a second, let me put you on speaker.', 'ఒక్క క్షణం ఆగండి, మిమ్మల్ని స్పీకర్‌లో పెడతాను.', 'hold on a SE-kand, let mi put yu on SPEE-kar.', 'When others also want to listen.', '"Hold on" means wait briefly on the phone.'),
    s('daily-39', 'Phone Conversations', 'Intermediate', 'I am currently in a meeting; can I call you back later?', 'నేను ప్రస్తుతం ఒక మీటింగ్‌లో ఉన్నాను; తర్వాత కాల్ చేయవచ్చా?', 'ai am KA-rent-li in a MEE-ting; kan ai kol yu bak LEI-tar?', 'Handling a call when busy.', '"Call someone back" = return a phone call.'),
    s('daily-40', 'Phone Conversations', 'Advanced', 'Sorry, I missed your call because my phone was on silent.', 'క్షమించండి, నా ఫోన్ సైలెంట్‌లో ఉండటం వల్ల మీ కాల్ మిస్ అయ్యాను.', 'SO-ri, ai mist yor kol bi-KOZ mai fon waz on SAI-lent.', 'Returning a missed call.', 'Use "on silent" (not "in silent").'),

    // Asking for Information (41-45)
    s('daily-41', 'Asking for Information', 'Beginner', 'When does the bank open in the morning?', 'ఉదయం బ్యాంకు ఎప్పుడు తెరుస్తారు?', 'wen daz da bank O-pan in da MOR-ning?', 'Checking bank timings.', 'Singular "the bank" takes "does ... open".'),
    s('daily-42', 'Asking for Information', 'Beginner', 'How much is the auto fare to the bus stand?', 'బస్టాండ్‌కు ఆటో చార్జీ ఎంత అవుతుంది?', 'hau mach iz di O-to fer tu da bas stand?', 'Confirming auto fare before boarding.', '"Fare" is the price for travel; "how much" for uncountable money.'),
    s('daily-43', 'Asking for Information', 'Intermediate', 'Could you tell me which counter handles new applications?', 'కొత్త దరఖాస్తులను ఏ కౌంటర్‌లో తీసుకుంటారో చెప్పగలరా?', 'kud yu tel mi wich KAUN-tar HAN-dalz nyoo ap-li-KEI-shanz?', 'At a government office or bank.', 'Embedded question keeps normal word order: "which counter handles".'),
    s('daily-44', 'Asking for Information', 'Intermediate', 'Do we need to carry original ID proof for verification?', 'వెరిఫికేషన్ కోసం అసలు ఐడి ప్రూఫ్ తీసుకురావాలా?', 'du wi need tu KA-ri o-RI-ji-nal ai-dee proof for ve-ri-fi-KEI-shan?', 'Asking about required documents.', '"Need to + base verb" asks about requirement.'),
    s('daily-45', 'Asking for Information', 'Advanced', 'Is there any online portal where I can track my status?', 'నా స్టేటస్‌ను ట్రాక్ చేయడానికి ఏదైనా ఆన్‌లైన్ పోర్టల్ ఉందా?', 'iz der E-ni ON-lain POR-tal wer ai kan trak mai STEI-tas?', 'Checking application tracking options.', '"Where" introduces a relative clause describing "portal".'),

    // Common Daily Situations (46-50)
    s('daily-46', 'Common Daily Situations', 'Beginner', 'I forgot my house keys inside the room.', 'నేను నా ఇంటి తాళాలు గది లోపల మర్చిపోయాను.', 'ai for-GOT mai haus keez in-SAID da room.', 'When locked out of your room.', 'Past simple "forgot" describes a completed mistake.'),
    s('daily-47', 'Common Daily Situations', 'Beginner', 'Please turn off the fan before leaving the room.', 'గది నుండి బయటకు వెళ్ళే ముందు ఫ్యాన్ ఆఫ్ చేయండి.', 'pleez tarn of da fan bi-FOR LEE-ving da room.', 'Saving electricity at home.', '"Turn off" / "switch off" are both natural for appliances.'),
    s('daily-48', 'Common Daily Situations', 'Intermediate', 'My phone battery is almost dead; do you have a power bank?', 'నా ఫోన్ బ్యాటరీ దాదాపు అయిపోయింది; మీ దగ్గర పవర్ బ్యాంక్ ఉందా?', 'mai fon BA-ta-ri iz OL-most ded; du yu hav a PAU-war bank?', 'While traveling on a train or bus.', '"Almost dead" is a common natural phrase for <5% battery.'),
    s('daily-49', 'Common Daily Situations', 'Intermediate', 'I need to get my bike serviced this weekend.', 'ఈ వారాంతంలో నేను నా బైక్ సర్వీసింగ్ చేయించాలి.', 'ai need tu get mai baik SAR-vist dis WEEK-end.', 'Talking about vehicle maintenance.', '"Get + object + past participle" (get my bike serviced) = causative.'),
    s('daily-50', 'Common Daily Situations', 'Advanced', 'Let us split the bill equally so it is fair for everyone.', 'అందరికీ సమానంగా ఉండేలా బిల్లును సమానంగా పంచుకుందాం.', 'let as split da bil EE-kwa-li so it iz fer for EV-ri-wan.', 'After eating out with friends.', '"Split the bill" means divide the cost.'),
  ],
  dialogues: [
    {
      title: 'Asking for Directions',
      situation: 'Finding the nearest metro station',
      roleA: 'Traveler',
      roleB: 'Local Resident',
      lines: [
        { speaker: 'A', en: 'Excuse me, is the metro station within walking distance from here?', te: 'క్షమించండి, ఇక్కడి నుండి మెట్రో స్టేషన్ నడిచి వెళ్ళే దూరంలో ఉందా?' },
        { speaker: 'B', en: 'Yes, just go straight and take the second left turn.', te: 'అవును, నేరుగా వెళ్ళి రెండవ ఎడమ మలుపు తిరగండి.' },
        { speaker: 'A', en: 'Thank you! Any landmark near the entrance?', te: 'ధన్యవాదాలు! ప్రవేశ ద్వారం దగ్గర ఏదైనా గుర్తు ఉందా?' },
        { speaker: 'B', en: 'You will see a big medical shop right opposite the station.', te: 'స్టేషన్‌కు సరిగ్గా ఎదురుగా ఒక పెద్ద మెడికల్ షాప్ కనిపిస్తుంది.' },
        { speaker: 'A', en: 'Got it! Thanks a lot for your help.', te: 'అర్థమైంది! మీ సహాయానికి చాలా ధన్యవాదాలు.' },
      ],
    },
    {
      title: 'Quick Phone Call',
      situation: 'Receiving a call while in a meeting',
      roleA: 'Receiver',
      roleB: 'Caller',
      lines: [
        { speaker: 'A', en: 'Hello, may I know who is speaking?', te: 'హలో, ఎవరు మాట్లాడుతున్నారో తెలుసుకోవచ్చా?' },
        { speaker: 'B', en: 'Hi, this is Ramesh. Are you free to catch up this evening?', te: 'హాయ్, నేను రమేష్‌ని. ఈ సాయంత్రం కలవడానికి ఖాళీగా ఉన్నారా?' },
        { speaker: 'A', en: 'I am currently in a meeting; can I call you back in ten minutes?', te: 'నేను ప్రస్తుతం ఒక మీటింగ్‌లో ఉన్నాను; పది నిమిషాల్లో మళ్ళీ కాల్ చేయవచ్చా?' },
        { speaker: 'B', en: 'Sure, no rush! Talk to you soon.', te: 'తప్పకుండా, తొందరేమీ లేదు! తర్వాత మాట్లాడుకుందాం.' },
      ],
    },
    {
      title: 'Morning Routine & Breakfast',
      situation: 'Getting ready on a weekday morning',
      roleA: 'Roommate 1',
      roleB: 'Roommate 2',
      lines: [
        { speaker: 'A', en: 'Good morning! Did you sleep well last night?', te: 'శుభోదయం! నిన్న రాత్రి బాగా నిద్రపట్టిందా?' },
        { speaker: 'B', en: 'Yes, I did! What time are you leaving for college today?', te: 'అవును, బాగానే నిద్రపట్టింది! ఈరోజు మీరు కాలేజీకి ఎన్ని గంటలకు బయలుదేరుతున్నారు?' },
        { speaker: 'A', en: 'I leave home at eight thirty. Please make a cup of hot tea if you are free.', te: 'నేను ఎనిమిదిన్నరకు బయలుదేరుతాను. ఖాళీగా ఉంటే ఒక కప్పు వేడి టీ పెట్టండి.' },
        { speaker: 'B', en: 'Already made it! Let us have breakfast together.', te: 'ఇప్పటికే పెట్టేశాను! మనం కలిసి అల్పాహారం చేద్దాం.' },
      ],
    },
    {
      title: 'Talking About Weather & Plans',
      situation: 'Checking rain before going out',
      roleA: 'Suresh',
      roleB: 'Meena',
      lines: [
        { speaker: 'A', en: 'Look at the dark clouds! It is going to rain soon.', te: 'నల్లని మేఘాలను చూడు! త్వరలో వర్షం పడేలా ఉంది.' },
        { speaker: 'B', en: 'Yes, please carry an umbrella before stepping out.', te: 'అవును, బయటకు వెళ్ళే ముందు దయచేసి గొడుగు తీసుకెళ్ళు.' },
        { speaker: 'A', en: 'We might have to postpone our park walk if it keeps raining.', te: 'వర్షం ఇలాగే పడితే మనం పార్క్ వాక్‌ను వాయిదా వేయాల్సి రావచ్చు.' },
        { speaker: 'B', en: 'Let us stay indoors and practice English instead!', te: 'అయితే మనం ఇంట్లోనే ఉండి ఇంగ్లీష్ సాధన చేద్దాం!' },
      ],
    },
    {
      title: 'Enquiring at a Bank Counter',
      situation: 'Checking timings and required ID proof',
      roleA: 'Customer',
      roleB: 'Bank Staff',
      lines: [
        { speaker: 'A', en: 'Excuse me, could you tell me which counter handles new accounts?', te: 'క్షమించండి, కొత్త ఖాతాలను ఏ కౌంటర్‌లో తీసుకుంటారో చెప్పగలరా?' },
        { speaker: 'B', en: 'Please go to Counter Number 3 on your right.', te: 'దయచేసి మీ కుడివైపున ఉన్న 3వ కౌంటర్‌కు వెళ్ళండి.' },
        { speaker: 'A', en: 'Do I need to carry original ID proof for verification?', te: 'వెరిఫికేషన్ కోసం అసలు ఐడి ప్రూఫ్ తీసుకురావాలా?' },
        { speaker: 'B', en: 'Yes, please carry your Aadhaar card and one passport-size photo.', te: 'అవును, దయచేసి మీ ఆధార్ కార్డ్ మరియు ఒక పాస్‌పోర్ట్ సైజ్ ఫోటో తీసుకురండి.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Schedule', te: 'సమయ పట్టిక / ప్రణాళిక', pronunciation: 'SHED-yool', example: 'Let me check my schedule.' },
    { word: 'Commute', te: 'రోజువారీ ప్రయాణం', pronunciation: 'ka-MYOOT', example: 'My daily commute takes 30 minutes.' },
    { word: 'Landmark', te: 'గుర్తుగా ఉండే ప్రదేశం', pronunciation: 'LAND-mark', example: 'The temple is a famous landmark.' },
    { word: 'Pleasant', te: 'ఆహ్లాదకరమైన', pronunciation: 'PLE-zant', example: 'The morning breeze is pleasant.' },
    { word: 'Productive', te: 'ఫలవంతమైన', pronunciation: 'pra-DAK-tiv', example: 'Today was a productive day.' },
    { word: 'Postpone', te: 'వాయిదా వేయడం', pronunciation: 'post-PON', example: 'We had to postpone the trip.' },
    { word: 'Opposite', te: 'ఎదురుగా', pronunciation: 'O-pa-zit', example: 'The bank is opposite the park.' },
    { word: 'Confirm', te: 'నిర్ధారించడం', pronunciation: 'kan-FARM', example: 'Please confirm by evening.' },
    { word: 'Fare', te: 'ప్రయాణ చార్జీ', pronunciation: 'fer', example: 'What is the bus fare?' },
    { word: 'Indoors', te: 'ఇంటి లోపల', pronunciation: 'in-DORZ', example: 'Stay indoors during heavy rain.' },
  ],
  quiz: [
    {
      question: 'Which sentence is grammatically correct?',
      options: ['I met him on the way to home.', 'I met him on the way home.', 'I met him in the way home.', 'I met him at way home.'],
      correctIndex: 1,
      explanation: '"Home" does not take "to" in "on the way home".',
    },
    {
      question: 'What does "Your voice is breaking up" mean on a phone call?',
      options: ['You are shouting', 'The audio is cutting in and out', 'You hung up', 'You are speaking slowly'],
      correctIndex: 1,
      explanation: '"Breaking up" describes poor mobile signal causing choppy audio.',
    },
    {
      question: 'Choose the correct sentence:',
      options: ['Despite of the rain, I came.', 'Despite the rain, I came.', 'Despite to the rain, I came.', 'Despite for the rain, I came.'],
      correctIndex: 1,
      explanation: '"Despite" is never followed by "of".',
    },
    {
      question: 'How do you say you will return a call later?',
      options: ['I will call you back later.', 'I will return you phone.', 'I will back call you.', 'I will call again you.'],
      correctIndex: 0,
      explanation: '"Call someone back" is the standard phrasal verb.',
    },
    {
      question: 'Which preposition is used with "silent" for phone mode?',
      options: ['My phone was in silent.', 'My phone was on silent.', 'My phone was at silent.', 'My phone was by silent.'],
      correctIndex: 1,
      explanation: 'We say "on silent" or "on vibration mode".',
    },
  ],
};
