// Categories 5 & 6: College Conversations (50) and Classroom Conversations (50)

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

export const COLLEGE_CONVERSATIONS_CATEGORY = {
  id: 'college-conversations',
  name: 'College Conversations',
  badge: 'Campus Life',
  description:
    'Confident campus English for talking with classmates, faculty, discussing projects, exams, fees, and library visits.',
  sentences: [
    // Student Introductions (1-5)
    s('college-01', 'Student Introductions', 'Beginner', 'Hi! I am a first-year Computer Science student.', 'హాయ్! నేను మొదటి సంవత్సరం కంప్యూటర్ సైన్స్ విద్యార్థిని.', 'hai! ai am a furst-yir kam-PYOO-tar sains STYOO-dent.', 'Introducing yourself on orientation day.', 'Compound adjective "first-year" uses a hyphen before a noun.'),
    s('college-02', 'Student Introductions', 'Beginner', 'Which branch and section are you in?', 'మీరు ఏ బ్రాంచ్ మరియు ఏ సెక్షన్‌లో ఉన్నారు?', 'wich branch and SEK-shan ar yu in?', 'Talking to a fellow fresher.', 'Ending a question with preposition "in" is natural in spoken English.'),
    s('college-03', 'Student Introductions', 'Beginner', 'I stay in the college hostel near Block B.', 'నేను బ్లాక్ బి దగ్గర ఉన్న కాలేజీ హాస్టల్‌లో ఉంటాను.', 'ai stei in da KO-lej HOS-tal nir blok bee.', 'Sharing where you live on campus.', '"Stay in" is used for temporary residences like hostels.'),
    s('college-04', 'Student Introductions', 'Intermediate', 'I joined this college mainly for its placement record.', 'ప్లేస్‌మెంట్ రికార్డు బాగుండటం వల్లే నేను ఈ కాలేజీలో చేరాను.', 'ai joind dis KO-lej MEIN-li for its PLEIS-ment RE-kord.', 'Explaining your choice of college.', 'Possessive "its" has no apostrophe ("it’s" = "it is").'),
    s('college-05', 'Student Introductions', 'Intermediate', 'I am looking forward to joining the coding club.', 'నేను కోడింగ్ క్లబ్‌లో చేరాలని ఆసక్తిగా ఎదురుచూస్తున్నాను.', 'ai am LU-king FOR-ward tu JOI-ning da KO-ding klab.', 'Sharing campus goals.', '"Look forward to" is always followed by "-ing" verb (joining).'),

    // Talking with Classmates (6-10)
    s('college-06', 'Talking with Classmates', 'Beginner', 'Did you attend the morning lecture today?', 'ఈరోజు ఉదయం లెక్చర్‌కు నువ్వు హాజరయ్యావా?', 'did yu a-TEND da MOR-ning LEK-char tu-DEI?', 'Checking with a friend after missing class.', '"Attend" never takes "to" ("attend the lecture", not "attend to").'),
    s('college-07', 'Talking with Classmates', 'Beginner', 'Let us go to the canteen during the break.', 'బ్రేక్ సమయంలో మనం క్యాంటీన్‌కు వెళ్దాం.', 'let as go tu da kan-TEEN DYOO-ring da breik.', 'Inviting classmates between classes.', '"During + noun" shows when something happens.'),
    s('college-08', 'Talking with Classmates', 'Intermediate', 'Is the second-hour class shifted to the seminar hall?', 'రెండవ పీరియడ్ క్లాస్‌ను సెమినార్ హాల్‌కు మార్చారా?', 'iz da SE-kand AU-war klas SHIF-ted tu da SE-mi-nar hol?', 'Confirming room changes.', 'Passive voice "is ... shifted" focuses on the class.'),
    s('college-09', 'Talking with Classmates', 'Intermediate', 'Could you mark my attendance if the sir calls out names?', 'సార్ పేర్లు పిలిస్తే దయచేసి నా హాజరు వేయించగలరా? (నేను వస్తున్నాను)', 'kud yu mark mai a-TEN-dans if da sar kolz aut neimz?', 'When running two minutes late.', '"Call out" means read aloud from a list.'),
    s('college-10', 'Talking with Classmates', 'Advanced', 'Let us form a peer-learning group to practice mock interviews.', 'మాక్ ఇంటర్వ్యూలు సాధన చేయడానికి మనం ఒక పీర్-లెర్నింగ్ గ్రూప్ ఏర్పాటు చేద్దాం.', 'let as form a pir-LAR-ning groop tu PRAK-tis mok IN-tar-vyooz.', 'Organizing placement prep.', '"Mock interviews" are practice interviews.'),

    // Asking Teachers Questions (11-15)
    s('college-11', 'Asking Teachers Questions', 'Beginner', 'Excuse me, sir. May I ask a quick doubt?', 'క్షమించండి సార్. ఒక చిన్న సందేహం అడగవచ్చా?', 'eks-KYOOZ mi, sar. mei ai ask a kwik daut?', 'Approaching faculty after class.', '"B" in "doubt" is silent (pronounced "daut").'),
    s('college-12', 'Asking Teachers Questions', 'Beginner', 'Madam, could you please share the reference textbook name?', 'మేడమ్, దయచేసి రిఫరెన్స్ టెక్స్ట్‌బుక్ పేరు చెప్పగలరా?', 'MA-dam, kud yu pleez sher da RE-fa-rens TEKST-buk neim?', 'Asking for study resources.', 'Polite request with "could you please".'),
    s('college-13', 'Asking Teachers Questions', 'Intermediate', 'When are your office hours so I can discuss my project?', 'నా ప్రాజెక్ట్ గురించి మాట్లాడటానికి మీరు ఎప్పుడు అందుబాటులో ఉంటారు?', 'wen ar yor O-fis AU-warz so ai kan dis-KAS mai PRO-jekt?', 'Scheduling a meeting with a professor.', '"Discuss" never takes "about" ("discuss my project", not "discuss about").'),
    s('college-14', 'Asking Teachers Questions', 'Intermediate', 'Could you suggest a few real-world applications of this concept?', 'ఈ కాన్సెప్ట్ యొక్క కొన్ని ప్రాక్టికల్ ఉపయోగాలను మీరు సూచించగలరా?', 'kud yu sa-JEST a fyoo RI-yal-warld ap-li-KEI-shanz of dis KON-sept?', 'Asking deeper conceptual questions.', '"A few" is used with plural countable nouns ("applications").'),
    s('college-15', 'Asking Teachers Questions', 'Advanced', 'I would appreciate your guidance on publishing a paper on this topic.', 'ఈ అంశంపై పరిశోధన పత్రం ప్రచురించడంలో మీ మార్గదర్శకత్వం కోరుకుంటున్నాను.', 'ai wud a-PREE-shi-eit yor GAI-dans on PAB-li-shing a PEI-par on dis TO-pik.', 'Asking a professor about research.', '"Guidance on + verb-ing" is formal and accurate.'),

    // Asking About Assignments (16-20)
    s('college-16', 'Asking About Assignments', 'Beginner', 'What is the last date to submit the assignment?', 'అసైన్‌మెంట్ సమర్పించడానికి చివరి తేదీ ఎప్పుడు?', 'wat iz da last deit tu sab-MIT di a-SAIN-ment?', 'Checking submission deadline.', '"Last date to + base verb" is common in academic English.'),
    s('college-17', 'Asking About Assignments', 'Beginner', 'Do we need to write it by hand or submit a PDF?', 'దీన్ని చేతితో రాయాలా లేక PDF గా సమర్పించాలా?', 'du wi need tu rait it bai hand or sab-MIT a pee-dee-ef?', 'Clarifying submission format.', '"By hand" means handwritten.'),
    s('college-18', 'Asking About Assignments', 'Intermediate', 'How many pages should the lab record report be?', 'ల్యాబ్ రికార్డ్ రిపోర్ట్ ఎన్ని పేజీలు ఉండాలి?', 'hau ME-ni PEI-jez shud da lab RE-kord ri-PORT bee?', 'Checking formatting rules.', 'Use "How many" with countable plural nouns like "pages".'),
    s('college-19', 'Asking About Assignments', 'Intermediate', 'Is there a penalty for late submission due to medical reasons?', 'ఆరోగ్య కారణాల వల్ల ఆలస్యంగా సమర్పిస్తే ఏమైనా పెనాల్టీ ఉంటుందా?', 'iz der a PE-nal-ti for leit sab-MI-shan dyoo tu ME-di-kal REE-zanz?', 'Checking policy when unwell.', '"Due to + noun phrase" gives the reason.'),
    s('college-20', 'Asking About Assignments', 'Advanced', 'Could you clarify the grading rubric for this team assignment?', 'ఈ టీమ్ అసైన్‌మెంట్‌కు మార్కులు వేసే విధానాన్ని స్పష్టం చేయగలరా?', 'kud yu KLA-ri-fai da GREI-ding ROO-brik for dis teem a-SAIN-ment?', 'Understanding evaluation criteria.', '"Rubric" means the scoring criteria guide.'),

    // Discussing Projects (21-25)
    s('college-21', 'Discussing Projects', 'Beginner', 'What topic have you selected for your mini project?', 'మీ మినీ ప్రాజెక్ట్ కోసం మీరు ఏ అంశాన్ని ఎంచుకున్నారు?', 'wat TO-pik hav yu si-LEK-ted for yor MI-ni PRO-jekt?', 'Talking to a project partner.', 'Present perfect "have you selected" asks about current choice.'),
    s('college-22', 'Discussing Projects', 'Intermediate', 'Let us divide the frontend and backend tasks equally.', 'ఫ్రంట్‌ఎండ్ మరియు బ్యాక్‌ఎండ్ పనులను మనం సమానంగా పంచుకుందాం.', 'let as di-VAID da FRANT-end and BAK-end tasks EE-kwa-li.', 'Planning a software project.', 'Adverb "equally" modifies the verb "divide".'),
    s('college-23', 'Discussing Projects', 'Intermediate', 'We need to prepare the slides before Friday’s review.', 'శుక్రవారం రివ్యూ కంటే ముందే మనం స్లైడ్స్ సిద్ధం చేయాలి.', 'wi need tu pri-PER da slaidz bi-FOR FRAI-deiz ri-VYOO.', 'Preparing for project review.', 'Possessive "Friday’s review" means the review on Friday.'),
    s('college-24', 'Discussing Projects', 'Advanced', 'Let us test every edge case before the final demo.', 'చివరి డెమోకు ముందు ప్రతి చిన్న లోపాన్ని పరీక్షించి చూద్దాం.', 'let as test EV-ri ej keis bi-FOR da FAI-nal DE-mo.', 'Quality checking a project.', '"Edge case" is a technical term for rare/extreme inputs.'),
    s('college-25', 'Discussing Projects', 'Advanced', 'Our prototype solves a real communication problem for students.', 'మా ప్రోటోటైప్ విద్యార్థుల నిజమైన కమ్యూనికేషన్ సమస్యను పరిష్కరిస్తుంది.', 'au-war PRO-to-taip solvz a RI-yal ka-myoo-ni-KEI-shan PROB-lem for STYOO-dents.', 'Pitching your project to evaluators.', 'Singular "prototype" takes singular verb "solves".'),

    // Exam Preparation (26-30)
    s('college-26', 'Exam Preparation', 'Beginner', 'When do the semester exams begin?', 'సెమిస్టర్ పరీక్షలు ఎప్పుడు ప్రారంభమవుతాయి?', 'wen du da si-MES-tar eg-ZAMZ bi-GIN?', 'Checking exam timetable.', 'Plural "exams" uses auxiliary "do".'),
    s('college-27', 'Exam Preparation', 'Beginner', 'Have you downloaded your hall ticket yet?', 'మీరు మీ హాల్ టికెట్‌ను ఇంకా డౌన్‌లోడ్ చేసుకున్నారా?', 'hav yu daun-LO-ded yor hol TI-ket yet?', 'Reminding friends before exams.', '"Yet" is used at the end of questions and negatives.'),
    s('college-28', 'Exam Preparation', 'Intermediate', 'Solving previous question papers really boosts confidence.', 'పాత ప్రశ్నాపత్రాలను సాధన చేయడం వల్ల ఆత్మవిశ్వాసం చాలా పెరుగుతుంది.', 'SOL-ving PREE-vi-yas KWES-chan PEI-parz RI-ya-li boosts KON-fi-dens.', 'Sharing exam tips.', 'Gerund subject "Solving..." takes singular verb "boosts".'),
    s('college-29', 'Exam Preparation', 'Intermediate', 'Do not pull an all-nighter; get at least six hours of sleep.', 'రాత్రంతా మేల్కొనవద్దు; కనీసం ఆరు గంటలు నిద్రపోండి.', 'du not pul an ol-NAI-tar; get at leest siks AU-warz of sleep.', 'Health advice during exams.', '"Pull an all-nighter" means stay awake all night studying.'),
    s('college-30', 'Exam Preparation', 'Advanced', 'Time management during the three-hour exam is just as important as preparation.', 'మూడు గంటల పరీక్షలో సమయ పాలన కూడా ప్రిపరేషన్ అంతే ముఖ్యం.', 'taim MA-nej-ment DYOO-ring da three-AU-war eg-ZAM iz jast az im-POR-tant az pre-pa-REI-shan.', 'Exam strategy discussion.', '"Just as + adjective + as" compares two equal things.'),

    // College Fees (31-35)
    s('college-31', 'College Fees', 'Beginner', 'Where is the accounts section to pay the tuition fee?', 'ట్యూషన్ ఫీజు కట్టడానికి అకౌంట్స్ సెక్షన్ ఎక్కడ ఉంది?', 'wer iz di a-KAUNTS SEK-shan tu pei da tyoo-I-shan fee?', 'At the administrative block.', '"Tuition" is pronounced "tyoo-I-shan".'),
    s('college-32', 'College Fees', 'Beginner', 'Can we pay the exam fee through UPI or online banking?', 'మనం పరీక్ష ఫీజును UPI లేదా ఆన్‌లైన్ బ్యాంకింగ్ ద్వారా కట్టవచ్చా?', 'kan wi pei di eg-ZAM fee throo yoo-pee-ai or ON-lain BANG-king?', 'Checking payment methods.', '"Through + payment method" shows the channel.'),
    s('college-33', 'College Fees', 'Intermediate', 'Please keep the fee receipt safely for future verification.', 'భవిష్యత్తులో వెరిఫికేషన్ కోసం దయచేసి ఫీజు రశీదును జాగ్రత్తగా ఉంచుకోండి.', 'pleez keep da fee ri-SEET SEIF-li for FYOO-char ve-ri-fi-KEI-shan.', 'Reminder after paying fees.', 'The "p" in "receipt" is silent (pronounced "ri-SEET").'),
    s('college-34', 'College Fees', 'Intermediate', 'Has the scholarship amount been credited to your account?', 'స్కాలర్‌షిప్ డబ్బులు మీ ఖాతాలో జమ అయ్యాయా?', 'haz da SKO-lar-ship a-MAUNT bin KRE-di-ted tu yor a-KAUNT?', 'Checking scholarship status.', 'Present perfect passive: "has ... been credited".'),
    s('college-35', 'College Fees', 'Advanced', 'I would like to request an extension on the fee payment deadline.', 'ఫీజు చెల్లింపు గడువును కొంచెం పొడిగించమని నేను అభ్యర్థించాలనుకుంటున్నాను.', 'ai wud laik tu ri-KWEST an eks-TEN-shan on da fee PEI-ment DED-lain.', 'Speaking to the accounts officer.', '"Request an extension" is the formal phrase for asking more time.'),

    // Library Conversations (36-40)
    s('college-36', 'Library Conversations', 'Beginner', 'Excuse me, where can I find Python programming books?', 'క్షమించండి, పైథాన్ ప్రోగ్రామింగ్ పుస్తకాలు ఎక్కడ దొరుకుతాయి?', 'eks-KYOOZ mi, wer kan ai faind PAI-thon PRO-gra-ming buks?', 'Asking the librarian.', 'Modal "can" asks about location/availability.'),
    s('college-37', 'Library Conversations', 'Beginner', 'How many books can a student borrow at one time?', 'ఒక విద్యార్థి ఒకేసారి ఎన్ని పుస్తకాలు తీసుకోవచ్చు?', 'hau ME-ni buks kan a STYOO-dent BO-ro at wan taim?', 'Checking library rules.', '"At one time" means simultaneously.'),
    s('college-38', 'Library Conversations', 'Intermediate', 'I would like to renew this book for another two weeks.', 'నేను ఈ పుస్తకాన్ని మరో రెండు వారాల పాటు రెన్యూ చేయాలనుకుంటున్నాను.', 'ai wud laik tu ri-NYOO dis buk for a-NA-dar too weeks.', 'Extending a library book.', '"Renew" means extend the borrowing period.'),
    s('college-39', 'Library Conversations', 'Intermediate', 'Please maintain complete silence inside the reading hall.', 'దయచేసి రీడింగ్ హాల్ లోపల పూర్తి నిశ్శబ్దం పాటించండి.', 'pleez mein-TEIN kam-PLEET SAI-lens in-SAID da REE-ding hol.', 'Library etiquette.', '"Maintain silence" is the standard formal collocation.'),
    s('college-40', 'Library Conversations', 'Advanced', 'Is there a digital repository where I can access previous journals?', 'పాత జర్నల్స్‌ను చూడటానికి డిజిటల్ రిపోజిటరీ ఏదైనా ఉందా?', 'iz der a DI-ji-tal ri-PO-zi-to-ri wer ai kan AK-ses PREE-vi-yas JAR-nalz?', 'Asking about e-library resources.', '"Access" is used as a transitive verb without "to".'),

    // Asking for Notes (41-45)
    s('college-41', 'Asking for Notes', 'Beginner', 'Could you share today’s class notes with me?', 'ఈరోజు క్లాస్ నోట్స్ నాతో షేర్ చేయగలరా?', 'kud yu sher tu-DEIZ klas nots with mi?', 'When you missed a class.', '"Share + something + with + someone".'),
    s('college-42', 'Asking for Notes', 'Beginner', 'I will return your notebook tomorrow morning.', 'నేను రేపు ఉదయం మీ నోట్‌బుక్‌ను తిరిగి ఇచ్చేస్తాను.', 'ai wil ri-TARN yor NOT-buk tu-MO-ro MOR-ning.', 'Promising to return borrowed notes.', 'Never say "return back" — "return" already means give back.'),
    s('college-43', 'Asking for Notes', 'Intermediate', 'Did the lecturer dictate any important questions yesterday?', 'నిన్న లెక్చరర్ ఏవైనా ముఖ్యమైన ప్రశ్నలు చెప్పారా?', 'did da LEK-cha-rar dik-TEIT E-ni im-POR-tant KWES-chanz YES-tar-dei?', 'Catching up after an absence.', '"Any" is used in questions with plural nouns.'),
    s('college-44', 'Asking for Notes', 'Intermediate', 'I have uploaded the scanned PDF to our class WhatsApp group.', 'నేను స్కాన్ చేసిన PDF ను మన క్లాస్ వాట్సాప్ గ్రూప్‌లో అప్‌లోడ్ చేశాను.', 'ai hav ap-LO-ded da skand pee-dee-ef tu au-war klas WOTS-ap groop.', 'Helping classmates.', 'Past participle "scanned" acts as an adjective before "PDF".'),
    s('college-45', 'Asking for Notes', 'Advanced', 'Your handwritten notes are well-organized and easy to follow.', 'మీరు చేతితో రాసిన నోట్స్ చాలా చక్కగా మరియు అర్థం చేసుకోవడానికి సులభంగా ఉన్నాయి.', 'yor HAND-ri-tan nots ar wel-OR-ga-naizd and EE-zi tu FO-lo.', 'Appreciating a classmate’s effort.', 'Compound adjective "well-organized".'),

    // Campus Conversations (46-50)
    s('college-46', 'Campus Conversations', 'Beginner', 'Are you participating in the college cultural fest?', 'మీరు కాలేజీ కల్చరల్ ఫెస్ట్‌లో పాల్గొంటున్నారా?', 'ar yu par-TI-si-pei-ting in da KO-lej KAL-cha-ral fest?', 'Talking about annual day.', '"Participate in" is always followed by preposition "in".'),
    s('college-47', 'Campus Conversations', 'Beginner', 'The campus Wi-Fi is working very fast near the auditorium.', 'ఆడిటోరియం దగ్గర క్యాంపస్ వైఫై చాలా వేగంగా పనిచేస్తోంది.', 'da KAM-pas WAI-fai iz WAR-king VE-ri fast nir di o-di-TO-ri-yam.', 'Sharing a useful campus tip.', '"Fast" is both an adjective and an adverb (never "fastly").'),
    s('college-48', 'Campus Conversations', 'Intermediate', 'A placement drive is scheduled for next Tuesday.', 'వచ్చే మంగళవారం ప్లేస్‌మెంట్ డ్రైవ్ జరగనుంది.', 'a PLEIS-ment draiv iz SHED-yoold for nekst TYOOZ-dei.', 'Sharing placement cell news.', 'Passive "is scheduled for + day".'),
    s('college-49', 'Campus Conversations', 'Intermediate', 'Let us attend the soft-skills workshop in the afternoon.', 'మధ్యాహ్నం జరిగే సాఫ్ట్-స్కిల్స్ వర్క్‌షాప్‌కు మనం హాజరవుదాం.', 'let as a-TEND da soft-skilz WARK-shop in di af-tar-NOON.', 'Encouraging friends to join training.', '"Attend" takes the event directly without "to".'),
    s('college-50', 'Campus Conversations', 'Advanced', 'Participating in hackathons helped me build real-world confidence.', 'హ్యాకథాన్లలో పాల్గొనడం నాకు నిజమైన ఆత్మవిశ్వాసాన్ని పెంచుకోవడానికి సహాయపడింది.', 'par-TI-si-pei-ting in HA-ka-thonz helpt mi bild RI-yal-warld KON-fi-dens.', 'Reflecting on college growth.', '"Helped + me + base verb (build)".'),
  ],
  dialogues: [
    {
      title: 'Discussing Mini Project',
      situation: 'Planning tasks with a project partner',
      roleA: 'Teammate A',
      roleB: 'Teammate B',
      lines: [
        { speaker: 'A', en: 'What topic have you selected for your mini project?', te: 'మీ మినీ ప్రాజెక్ట్ కోసం మీరు ఏ అంశాన్ని ఎంచుకున్నారు?' },
        { speaker: 'B', en: 'We are building a student English practice web app.', te: 'మేము విద్యార్థుల కోసం ఇంగ్లీష్ ప్రాక్టీస్ వెబ్ యాప్‌ను రూపొందిస్తున్నాము.' },
        { speaker: 'A', en: 'Let us divide the frontend and backend tasks equally and prepare slides before Friday.', te: 'ఫ్రంట్‌ఎండ్ మరియు బ్యాక్‌ఎండ్ పనులను సమానంగా పంచుకుని శుక్రవారం లోపు స్లైడ్స్ సిద్ధం చేద్దాం.' },
        { speaker: 'B', en: 'Agreed! Let us test every edge case before the final demo.', te: 'సరే! చివరి డెమోకు ముందు ప్రతి చిన్న లోపాన్ని పరీక్షించి చూద్దాం.' },
      ],
    },
    {
      title: 'At the College Library',
      situation: 'Borrowing and renewing books',
      roleA: 'Student',
      roleB: 'Librarian',
      lines: [
        { speaker: 'A', en: 'Excuse me, where can I find Python programming books?', te: 'క్షమించండి, పైథాన్ ప్రోగ్రామింగ్ పుస్తకాలు ఎక్కడ దొరుకుతాయి?' },
        { speaker: 'B', en: 'They are on the second shelf in the Computer Science section.', te: 'అవి కంప్యూటర్ సైన్స్ విభాగంలోని రెండవ షెల్ఫ్‌లో ఉన్నాయి.' },
        { speaker: 'A', en: 'Thank you! Also, I would like to renew this book for another two weeks.', te: 'ధన్యవాదాలు! అలాగే, నేను ఈ పుస్తకాన్ని మరో రెండు వారాల పాటు రెన్యూ చేయాలనుకుంటున్నాను.' },
        { speaker: 'B', en: 'Sure, please scan your student ID card here.', te: 'తప్పకుండా, దయచేసి ఇక్కడ మీ స్టూడెంట్ ఐడి కార్డ్ స్కాన్ చేయండి.' },
      ],
    },
    {
      title: 'Asking Classmates for Notes',
      situation: 'Catching up after missing a lecture',
      roleA: 'Student A',
      roleB: 'Student B',
      lines: [
        { speaker: 'A', en: 'Did the lecturer dictate any important questions yesterday?', te: 'నిన్న లెక్చరర్ ఏవైనా ముఖ్యమైన ప్రశ్నలు చెప్పారా?' },
        { speaker: 'B', en: 'Yes, I have uploaded the scanned PDF to our class WhatsApp group.', te: 'అవును, నేను స్కాన్ చేసిన PDF ను మన క్లాస్ వాట్సాప్ గ్రూప్‌లో అప్‌లోడ్ చేశాను.' },
        { speaker: 'A', en: 'Thank you! Could you also share your handwritten notebook for an hour?', te: 'ధన్యవాదాలు! ఒక గంట పాటు మీ చేతితో రాసిన నోట్‌బుక్ కూడా ఇస్తారా?' },
        { speaker: 'B', en: 'Sure, just return it before the afternoon lab.', te: 'తప్పకుండా, మధ్యాహ్నం ల్యాబ్ కంటే ముందే తిరిగి ఇచ్చేయండి.' },
      ],
    },
    {
      title: 'Paying College Fees',
      situation: 'At the college accounts counter',
      roleA: 'Student',
      roleB: 'Accounts Officer',
      lines: [
        { speaker: 'A', en: 'Good morning, sir. Can we pay the exam fee through UPI?', te: 'శుభోదయం సార్. మనం పరీక్ష ఫీజును UPI ద్వారా కట్టవచ్చా?' },
        { speaker: 'B', en: 'Yes, scan the QR code on the desk and show the confirmation.', te: 'అవును, డెస్క్ మీద ఉన్న QR కోడ్ స్కాన్ చేసి కన్ఫర్మేషన్ చూపించండి.' },
        { speaker: 'A', en: 'Done, sir! Could I get a printed fee receipt for scholarship verification?', te: 'పూర్తయింది సార్! స్కాలర్‌షిప్ వెరిఫికేషన్ కోసం ప్రింటెడ్ రశీదు ఇవ్వగలరా?' },
        { speaker: 'B', en: 'Here is your receipt. Keep it safely for future reference.', te: 'ఇదిగో మీ రశీదు. భవిష్యత్తు కోసం జాగ్రత్తగా ఉంచుకోండి.' },
      ],
    },
    {
      title: 'Placement Prep on Campus',
      situation: 'Discussing upcoming campus drive',
      roleA: 'Kiran',
      roleB: 'Divya',
      lines: [
        { speaker: 'A', en: 'Did you hear? A placement drive is scheduled for next Tuesday.', te: 'విన్నావా? వచ్చే మంగళవారం ప్లేస్‌మెంట్ డ్రైవ్ జరగనుంది.' },
        { speaker: 'B', en: 'Yes! Let us form a peer-learning group to practice mock interviews.', te: 'అవును! మాక్ ఇంటర్వ్యూలు సాధన చేయడానికి మనం ఒక పీర్-లెర్నింగ్ గ్రూప్ ఏర్పాటు చేద్దాం.' },
        { speaker: 'A', en: 'Great idea! Let us also attend the soft-skills workshop this afternoon.', te: 'మంచి ఆలోచన! ఈ మధ్యాహ్నం జరిగే సాఫ్ట్-స్కిల్స్ వర్క్‌షాప్‌కు కూడా హాజరవుదాం.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Assignment', te: 'ఇచ్చిన పని / అసైన్‌మెంట్', pronunciation: 'a-SAIN-ment', example: 'Submit the assignment by Friday.' },
    { word: 'Attend', te: 'హాజరవడం', pronunciation: 'a-TEND', example: 'Attend every morning lecture.' },
    { word: 'Deadline', te: 'తుది గడువు', pronunciation: 'DED-lain', example: 'Do not miss the submission deadline.' },
    { word: 'Receipt', te: 'రశీదు', pronunciation: 'ri-SEET', example: 'Keep the fee receipt safely.' },
    { word: 'Renew', te: 'పొడిగించడం / రెన్యూ చేయడం', pronunciation: 'ri-NYOO', example: 'I need to renew my library book.' },
    { word: 'Doubt', te: 'సందేహం', pronunciation: 'daut', example: 'May I ask a quick doubt?' },
    { word: 'Guidance', te: 'మార్గదర్శకత్వం', pronunciation: 'GAI-dans', example: 'I appreciate your guidance.' },
    { word: 'Prototype', te: 'నమూనా / ప్రోటోటైప్', pronunciation: 'PRO-to-taip', example: 'Our prototype is ready.' },
    { word: 'Rubric', te: 'మార్కుల ప్రమాణం', pronunciation: 'ROO-brik', example: 'Check the grading rubric.' },
    { word: 'Placement', te: 'ఉద్యోగ నియామకం', pronunciation: 'PLEIS-ment', example: 'Prepare well for campus placements.' },
  ],
  quiz: [
    {
      question: 'Which sentence is grammatically correct?',
      options: ['I will return back your book tomorrow.', 'I will return your book tomorrow.', 'I will return your book back.', 'I return back your book.'],
      correctIndex: 1,
      explanation: '"Return" already means "give back", so never use "back" with it.',
    },
    {
      question: 'Choose the correct sentence:',
      options: ['Let us discuss about our project.', 'Let us discuss our project.', 'Let us discuss on our project.', 'Let us discuss for our project.'],
      correctIndex: 1,
      explanation: '"Discuss" does not take "about" — say "discuss our project".',
    },
    {
      question: 'How is "receipt" pronounced?',
      options: ['ri-SEPT', 'ri-SEET', 're-KEEPT', 'ri-SAIT'],
      correctIndex: 1,
      explanation: 'The "p" in "receipt" is silent.',
    },
    {
      question: 'Complete: "I am looking forward to ___ the coding club."',
      options: ['join', 'joined', 'joining', 'joins'],
      correctIndex: 2,
      explanation: '"Look forward to" is followed by a gerund (-ing verb).',
    },
    {
      question: 'Which word is ALWAYS wrong in standard English?',
      options: ['fast', 'fastly', 'quickly', 'rapidly'],
      correctIndex: 1,
      explanation: '"Fast" is already an adverb; "fastly" does not exist in English.',
    },
  ],
};

export const CLASSROOM_CONVERSATIONS_CATEGORY = {
  id: 'classroom-conversations',
  name: 'Classroom Conversations',
  badge: 'Academic & Study',
  description:
    'Speak clearly in class: asking doubts, requesting permission, participating in group discussions, and giving presentations.',
  sentences: [
    // Teacher and Student (1-5)
    s('class-01', 'Teacher and Student', 'Beginner', 'Good morning, sir! May I come in?', 'శుభోదయం సార్! నేను లోపలికి రావచ్చా?', 'gud MOR-ning, sar! mei ai kam in?', 'Entering the classroom politely.', '"May I..." is the polite standard for permission.'),
    s('class-02', 'Teacher and Student', 'Beginner', 'Yes, please come in and take your seat quietly.', 'అవును, దయచేసి లోపలికి వచ్చి నిశ్శబ్దంగా కూర్చోండి.', 'yes, pleez kam in and teik yor seet KWAI-yat-li.', 'Teacher responding to a student.', 'Adverb "quietly" modifies "take your seat".'),
    s('class-03', 'Teacher and Student', 'Beginner', 'I am sorry I am late; the college bus got stuck in traffic.', 'క్షమించండి ఆలస్యమైంది; కాలేజీ బస్సు ట్రాఫిక్‌లో చిక్కుకుంది.', 'ai am SO-ri ai am leit; da KO-lej bas got stak in TRA-fik.', 'Giving a polite reason for arriving late.', '"Got stuck" is a natural phrase for being delayed.'),
    s('class-04', 'Teacher and Student', 'Intermediate', 'Thank you for checking my notebook, madam.', 'నా నోట్‌బుక్‌ను పరిశీలించినందుకు ధన్యవాదాలు మేడమ్.', 'thank yu for CHE-king mai NOT-buk, MA-dam.', 'After a teacher reviews your work.', 'Preposition "for" + "-ing" verb (checking).'),
    s('class-05', 'Teacher and Student', 'Intermediate', 'Could I meet you during the lunch break to review my marks?', 'నా మార్కులను పరిశీలించుకోవడానికి భోజన విరామ సమయంలో మిమ్మల్ని కలవవచ్చా?', 'kud ai meet yu DYOO-ring da lanch breik tu ri-VYOO mai marks?', 'Requesting a one-on-one review.', '"During" refers to a period of time.'),

    // Asking Doubts (6-10)
    s('class-06', 'Asking Doubts', 'Beginner', 'Excuse me, madam. I did not understand the last step.', 'క్షమించండి మేడమ్. నాకు చివరి స్టెప్ అర్థం కాలేదు.', 'eks-KYOOZ mi, MA-dam. ai did not an-dar-STAND da last step.', 'Raising your hand in class.', '"Did not + base verb" forms the past negative.'),
    s('class-07', 'Asking Doubts', 'Beginner', 'Could you please repeat that formula one more time?', 'దయచేసి ఆ ఫార్ములాను మరోసారి చెప్పగలరా?', 'kud yu pleez ri-PEET dat FOR-myu-la wan mor taim?', 'Asking for repetition.', '"One more time" is natural and polite.'),
    s('class-08', 'Asking Doubts', 'Intermediate', 'Could you give one more example to make this clearer?', 'ఇది మరింత స్పష్టంగా అర్థం కావడానికి మరో ఉదాహరణ ఇవ్వగలరా?', 'kud yu giv wan mor eg-ZAM-pal tu meik dis KLI-yar-ar?', 'Asking for practical clarity.', 'Comparative "clearer" means more clear.'),
    s('class-09', 'Asking Doubts', 'Intermediate', 'What is the difference between these two concepts?', 'ఈ రెండు కాన్సెప్ట్‌ల మధ్య తేడా ఏమిటి?', 'wat iz da DI-fa-rens bi-TWEEN deez too KON-septs?', 'Clarifying confusing terms.', '"Between" is used for two items; "among" for three or more.'),
    s('class-10', 'Asking Doubts', 'Advanced', 'Would this rule still apply if the input value is negative?', 'ఇన్‌పుట్ విలువ రుణాత్మకంగా ఉన్నా ఈ నియమం వర్తిస్తుందా?', 'wud dis rool stil a-PLAI if di IN-put VA-lyoo iz NE-ga-tiv?', 'Asking an analytical question.', 'Conditional "would ... apply if..." tests edge cases.'),

    // Requesting Permission (11-15)
    s('class-11', 'Requesting Permission', 'Beginner', 'Sir, may I go to drink water?', 'సార్, నేను మంచినీళ్ళు తాగడానికి వెళ్ళవచ్చా?', 'sar, mei ai go tu dringk WA-tar?', 'Asking permission during class.', 'Keep it brief and polite with "May I...".'),
    s('class-12', 'Requesting Permission', 'Beginner', 'May I open the window? It is very warm inside.', 'నేను కిటికీ తెరవవచ్చా? లోపల చాలా వేడిగా ఉంది.', 'mei ai O-pan da WIN-do? it iz VE-ri worm in-SAID.', 'Classroom comfort.', '"Warm" is a polite word for slightly hot.'),
    s('class-13', 'Requesting Permission', 'Intermediate', 'Madam, may I leave ten minutes early for a medical appointment?', 'మేడమ్, డాక్టర్ అపాయింట్‌మెంట్ కోసం నేను పది నిమిషాలు ముందుగా వెళ్ళవచ్చా?', 'MA-dam, mei ai leev ten MI-nits AR-li for a ME-di-kal a-POINT-ment?', 'Requesting early departure.', '"Ten minutes early" places the duration before "early".'),
    s('class-14', 'Requesting Permission', 'Intermediate', 'May I take a photo of the board before you erase it?', 'మీరు బోర్డు తుడిచే ముందు నేను దాని ఫోటో తీసుకోవచ్చా?', 'mei ai teik a FO-to of da bord bi-FOR yu i-REIZ it?', 'Capturing board notes.', 'Present simple "before you erase" refers to future action.'),
    s('class-15', 'Requesting Permission', 'Advanced', 'With your permission, may I switch the projector to HDMI mode?', 'మీ అనుమతితో, నేను ప్రొజెక్టర్‌ను HDMI మోడ్‌లోకి మార్చవచ్చా?', 'with yor par-MI-shan, mei ai swich da pra-JEK-tar tu eich-dee-em-ai mod?', 'Setting up for a class presentation.', '"Switch ... to ..." is clear and professional.'),

    // Understanding Lessons (16-20)
    s('class-16', 'Understanding Lessons', 'Beginner', 'Yes, madam, the concept is crystal clear now.', 'అవును మేడమ్, ఇప్పుడు ఆ కాన్సెప్ట్ చాలా స్పష్టంగా అర్థమైంది.', 'yes, MA-dam, da KON-sept iz KRIS-tal klir nau.', 'Confirming understanding.', '"Crystal clear" means 100% clear.'),
    s('class-17', 'Understanding Lessons', 'Beginner', 'Can you write the spelling on the board, please?', 'దయచేసి ఆ స్పెల్లింగ్‌ను బోర్డుపై రాయగలరా?', 'kan yu rait da SPE-ling on da bord, pleez?', 'When you hear a new English word.', 'Always say "on the board" (not "in the board").'),
    s('class-18', 'Understanding Lessons', 'Intermediate', 'I am able to follow the logic, step by step.', 'నాకు లాజిక్ ఒక్కొక్క స్టెప్ చక్కగా అర్థమవుతోంది.', 'ai am EI-bal tu FO-lo da LO-jik, step bai step.', 'Confirming pace during a coding or math class.', '"Follow" means understand an explanation.'),
    s('class-19', 'Understanding Lessons', 'Intermediate', 'Could you zoom in on the diagram? It is slightly blurry.', 'దయచేసి డయాగ్రామ్‌ను జూమ్ చేయగలరా? అది కొంచెం మసకగా కనిపిస్తోంది.', 'kud yu zoom in on da DAI-a-gram? it iz SLAIT-li BLA-ri.', 'Online or projector class.', '"Zoom in on" is the exact phrasal verb for enlarging.'),
    s('class-20', 'Understanding Lessons', 'Advanced', 'Connecting theory to real examples made the lesson memorable.', 'సిద్ధాంతాన్ని నిజ జీవిత ఉదాహరణలతో కలపడం వల్ల పాఠం బాగా గుర్తుండిపోయింది.', 'ka-NEK-ting THI-ya-ri tu RI-yal eg-ZAM-palz meid da LE-san ME-ma-ra-bal.', 'Giving positive feedback to a teacher.', '"Made + object + adjective" (made the lesson memorable).'),

    // Group Discussions (21-25)
    s('class-21', 'Group Discussions', 'Beginner', 'I agree with your point completely.', 'మీ పాయింట్‌తో నేను పూర్తిగా ఏకీభవిస్తున్నాను.', 'ai a-GREE with yor point kam-PLEET-li.', 'Supporting a teammate in a GD.', 'Always say "agree with" (never "am agree").'),
    s('class-22', 'Group Discussions', 'Intermediate', 'In my opinion, teamwork matters more than individual speed.', 'నా అభిప్రాయం ప్రకారం, వ్యక్తిగత వేగం కంటే టీమ్‌వర్క్ చాలా ముఖ్యం.', 'in mai o-PI-nyan, TEEM-wark MA-tarz mor dan in-di-VI-ju-wal speed.', 'Sharing your view in a GD.', '"In my opinion" is a strong GD opener.'),
    s('class-23', 'Group Discussions', 'Intermediate', 'Excuse me, may I add one more point to what Priya said?', 'క్షమించండి, ప్రియ చెప్పిన దానికి నేను మరో పాయింట్ జోడించవచ్చా?', 'eks-KYOOZ mi, mei ai ad wan mor point tu wat PRI-ya sed?', 'Entering a group discussion politely.', 'Polite interruption without cutting someone off.'),
    s('class-24', 'Group Discussions', 'Advanced', 'I see your perspective; however, we should also consider the cost.', 'మీ దృక్కోణం నాకు అర్థమైంది; అయితే, మనం ఖర్చును కూడా పరిగణనలోకి తీసుకోవాలి.', 'ai see yor par-SPEK-tiv; hau-E-var, wi shud OL-so kan-SI-dar da kost.', 'Polite disagreement in a GD.', '"However" smoothly introduces a counter-point.'),
    s('class-25', 'Group Discussions', 'Advanced', 'To summarize our discussion, both quality and speed are essential.', 'మన చర్చను సంగ్రహంగా చెప్పాలంటే, నాణ్యత మరియు వేగం రెండూ అవసరమే.', 'tu SA-ma-raiz au-war dis-KA-shan, both KWO-li-ti and speed ar i-SEN-shal.', 'Concluding a group discussion.', '"To summarize..." signals a clear conclusion.'),

    // Giving Presentations (26-30)
    s('class-26', 'Giving Presentations', 'Beginner', 'Good morning everyone! Today I will present on solar energy.', 'అందరికీ శుభోదయం! ఈరోజు నేను సోలార్ ఎనర్జీ గురించి ప్రజెంట్ చేస్తున్నాను.', 'gud MOR-ning EV-ri-wan! tu-DEI ai wil pri-ZENT on SO-lar E-nar-ji.', 'Starting a seminar presentation.', '"Present on + topic" introduces your subject.'),
    s('class-27', 'Giving Presentations', 'Intermediate', 'Let us move on to the next slide for the key data.', 'ముఖ్యమైన డేటా కోసం మనం తదుపరి స్లైడ్‌కు వెళ్దాం.', 'let as moov on tu da nekst slaid for da kee DEI-ta.', 'Transitioning between slides.', '"Move on to" is a clean presentation transition.'),
    s('class-28', 'Giving Presentations', 'Intermediate', 'As you can see on this chart, usage grew by thirty percent.', 'ఈ చార్ట్‌లో మీరు చూస్తున్నట్లుగా, వినియోగం ముప్పై శాతం పెరిగింది.', 'az yu kan see on dis chart, YOO-sij groo bai THAR-ti par-SENT.', 'Explaining a graph.', '"As you can see" directs the audience’s eyes.'),
    s('class-29', 'Giving Presentations', 'Advanced', 'Thank you for your attention; the floor is now open for questions.', 'మీ శ్రద్ధకు ధన్యవాదాలు; ఇప్పుడు మీరు ప్రశ్నలు అడగవచ్చు.', 'thank yu for yor a-TEN-shan; da flor iz nau O-pan for KWES-chanz.', 'Ending a presentation professionally.', '"The floor is open for questions" invites Q&A.'),
    s('class-30', 'Giving Presentations', 'Advanced', 'That is a great question; let me address it with an example.', 'అది చాలా మంచి ప్రశ్న; ఒక ఉదాహరణతో దానికి సమాధానం ఇస్తాను.', 'dat iz a greit KWES-chan; let mi a-DRES it with an eg-ZAM-pal.', 'Handling audience Q&A.', '"Address a question" means answer it thoughtfully.'),

    // Asking Questions (31-35)
    s('class-31', 'Asking Questions', 'Beginner', 'Is this topic included in the mid-term syllabus?', 'ఈ అంశం మిడ్-టర్మ్ సిలబస్‌లో ఉందా?', 'iz dis TO-pik in-KLOO-ded in da mid-tarm SI-la-bas?', 'Checking exam coverage.', 'Passive "is ... included in".'),
    s('class-32', 'Asking Questions', 'Beginner', 'Which page number are we on right now?', 'మనం ఇప్పుడు ఏ పేజీ నంబర్‌లో ఉన్నాము?', 'wich peij NAM-bar ar wi on rait nau?', 'Following along in a textbook.', 'Use "on" with page numbers ("on page 12").'),
    s('class-33', 'Asking Questions', 'Intermediate', 'Should we memorize this table or understand its logic?', 'మనం ఈ పట్టికను కంఠస్థం చేయాలా లేక దాని లాజిక్ అర్థం చేసుకోవాలా?', 'shud wi ME-ma-raiz dis TEI-bal or an-dar-STAND its LO-jik?', 'Clarifying how to study.', '"Memorize" means learn by heart.'),
    s('class-34', 'Asking Questions', 'Intermediate', 'Are we allowed to use calculators in the exam?', 'పరీక్షలో కాలిక్యులేటర్లు వాడటానికి మనకు అనుమతి ఉందా?', 'ar wi a-LAUD tu yooz KAL-kyu-lei-tarz in di eg-ZAM?', 'Checking exam rules.', '"Are we allowed to + base verb" asks about rules.'),
    s('class-35', 'Asking Questions', 'Advanced', 'How can we apply this theory to solve practical problems?', 'ప్రాక్టికల్ సమస్యలను పరిష్కరించడానికి మనం ఈ సిద్ధాంతాన్ని ఎలా ఉపయోగించవచ్చు?', 'hau kan wi a-PLAI dis THI-ya-ri tu solv PRAK-ti-kal PROB-lemz?', 'Connecting study to practice.', '"Apply + X + to + verb".'),

    // Submitting Assignments (36-40)
    s('class-36', 'Submitting Assignments', 'Beginner', 'Madam, I have submitted my assignment on Google Classroom.', 'మేడమ్, నేను నా అసైన్‌మెంట్‌ను గూగుల్ క్లాస్‌రూమ్‌లో సమర్పించాను.', 'MA-dam, ai hav sab-MI-ted mai a-SAIN-ment on GOO-gal KLAS-room.', 'Confirming online submission.', 'Present perfect "have submitted" shows completed action.'),
    s('class-37', 'Submitting Assignments', 'Beginner', 'Here is my practical record book, sir.', 'సార్, ఇదిగో నా ప్రాక్టికల్ రికార్డ్ బుక్.', 'hir iz mai PRAK-ti-kal RE-kord buk, sar.', 'Handing over work physically.', '"Here is..." is used when handing something to someone.'),
    s('class-38', 'Submitting Assignments', 'Intermediate', 'I double-checked all my answers before uploading.', 'అప్‌లోడ్ చేసే ముందు నేను నా సమాధానాలన్నింటినీ మరోసారి తనిఖీ చేశాను.', 'ai DA-bal-chekt ol mai AN-sarz bi-FOR ap-LO-ding.', 'Confirming careful work.', '"Double-check" means verify a second time.'),
    s('class-39', 'Submitting Assignments', 'Intermediate', 'Could you please confirm if you received my email attachment?', 'నా ఇమెయిల్ అటాచ్‌మెంట్ మీకు అందిందో లేదో దయచేసి నిర్ధారించగలరా?', 'kud yu pleez kan-FARM if yu ri-SEEVD mai EE-meil a-TACH-ment?', 'Following up on digital work.', '"If" introduces an indirect yes/no check.'),
    s('class-40', 'Submitting Assignments', 'Advanced', 'I incorporated all your feedback into the revised draft.', 'సవరించిన డ్రాఫ్ట్‌లో మీ ఫీడ్‌బ్యాక్ అంతటినీ నేను చేర్చాను.', 'ai in-KOR-pa-rei-ted ol yor FEED-bak in-tu da ri-VAIZD draft.', 'Submitting an improved version.', '"Incorporate ... into ..." means include thoughtfully.'),

    // Classroom Instructions (41-45)
    s('class-41', 'Classroom Instructions', 'Beginner', 'Please open your textbooks to page forty-two.', 'దయచేసి మీ టెక్స్ట్‌బుక్స్‌లో నలభై రెండవ పేజీ తీయండి.', 'pleez O-pan yor TEKST-buks tu peij FOR-ti-too.', 'Teacher giving a class instruction.', '"Open ... to page ..." is the exact classroom phrase.'),
    s('class-42', 'Classroom Instructions', 'Beginner', 'Keep your mobile phones on silent mode during class.', 'క్లాస్ సమయంలో మీ మొబైల్ ఫోన్లను సైలెంట్ మోడ్‌లో ఉంచండి.', 'keep yor MO-bail fonz on SAI-lent mod DYOO-ring klas.', 'Classroom discipline rule.', '"Keep + object + on + mode".'),
    s('class-43', 'Classroom Instructions', 'Intermediate', 'Pair up with the person next to you for this speaking task.', 'ఈ స్పీకింగ్ టాస్క్ కోసం మీ పక్కన ఉన్న వారితో జతకట్టండి.', 'per ap with da PAR-san nekst tu yu for dis SPEE-king task.', 'Organizing pair practice.', '"Pair up with" means form a team of two.'),
    s('class-44', 'Classroom Instructions', 'Intermediate', 'Jot down the key points while I explain the process.', 'నేను విధానం వివరిస్తుండగా ముఖ్యమైన పాయింట్లను రాసుకోండి.', 'jot daun da kee points wail ai eks-PLEIN da PRO-ses.', 'Encouraging note-taking.', '"Jot down" means write down quickly.'),
    s('class-45', 'Classroom Instructions', 'Advanced', 'Reflect on today’s lesson and write a three-line summary.', 'ఈరోజు పాఠాన్ని ఆలోచించి మూడు లైన్ల సారాంశాన్ని రాయండి.', 'ri-FLEKT on tu-DEIZ LE-san and rait a three-lain SA-ma-ri.', 'End-of-class activity.', '"Reflect on" means think deeply about.'),

    // Speaking with Confidence (46-50)
    s('class-46', 'Speaking with Confidence', 'Beginner', 'Do not be afraid of making mistakes while speaking.', 'మాట్లాడేటప్పుడు తప్పులు జరుగుతాయని భయపడకండి.', 'du not bee a-FREID of MEI-king mis-TEIKS wail SPEE-king.', 'Encouraging beginners.', '"Make mistakes" (not "do mistakes").'),
    s('class-47', 'Speaking with Confidence', 'Beginner', 'Speak slowly and clearly so everyone can understand.', 'అందరికీ అర్థమయ్యేలా నెమ్మదిగా మరియు స్పష్టంగా మాట్లాడండి.', 'speek SLO-li and KLI-yar-li so EV-ri-wan kan an-dar-STAND.', 'Tip for clear speaking.', 'Adverbs of manner ("slowly", "clearly") modify "speak".'),
    s('class-48', 'Speaking with Confidence', 'Intermediate', 'Maintain eye contact and smile while addressing the class.', 'క్లాస్‌ను ఉద్దేశించి మాట్లాడేటప్పుడు కళ్ళలోకి చూస్తూ చిరునవ్వుతో ఉండండి.', 'mein-TEIN ai KON-takt and smail wail a-DRE-sing da klas.', 'Body language tip.', '"Maintain eye contact" is a key presentation skill.'),
    s('class-49', 'Speaking with Confidence', 'Intermediate', 'Every expert speaker was once a nervous beginner.', 'ప్రతి నిపుణుడైన వక్త ఒకప్పుడు భయపడే ప్రారంభకుడే.', 'EV-ri EKS-part SPEE-kar waz wans a NAR-vas bi-GI-nar.', 'Building confidence.', 'Past simple "was once" reminds us everyone starts small.'),
    s('class-50', 'Speaking with Confidence', 'Advanced', 'Consistent daily practice turns hesitation into natural fluency.', 'నిరంతర రోజువారీ సాధన సంకోచాన్ని సహజమైన ధారాళతగా మారుస్తుంది.', 'kan-SIS-tent DEI-li PRAK-tis tarnz he-zi-TEI-shan in-tu NA-cha-ral FLOO-en-si.', 'Motivating learners.', '"Turn X into Y" means transform X into Y.'),
  ],
  dialogues: [
    {
      title: 'Asking a Doubt in Class',
      situation: 'Clarifying a step with the teacher',
      roleA: 'Student',
      roleB: 'Teacher',
      lines: [
        { speaker: 'A', en: 'Excuse me, madam. I did not understand the last step.', te: 'క్షమించండి మేడమ్. నాకు చివరి స్టెప్ అర్థం కాలేదు.' },
        { speaker: 'B', en: 'No problem! Would you like me to explain it with one more example?', te: 'పర్వాలేదు! మరో ఉదాహరణతో వివరించమంటారా?' },
        { speaker: 'A', en: 'Yes, please! That would make it crystal clear.', te: 'అవును దయచేసి! అప్పుడు అది పూర్తిగా స్పష్టమవుతుంది.' },
        { speaker: 'B', en: 'Sure, look at the board while I write the second example.', te: 'తప్పకుండా, నేను రెండవ ఉదాహరణ రాస్తుండగా బోర్డు వైపు చూడండి.' },
      ],
    },
    {
      title: 'Group Discussion Practice',
      situation: 'Classroom GD on communication skills',
      roleA: 'Speaker 1',
      roleB: 'Speaker 2',
      lines: [
        { speaker: 'A', en: 'In my opinion, daily speaking practice is more useful than memorizing rules.', te: 'నా అభిప్రాయం ప్రకారం, నియమాలను కంఠస్థం చేయడం కంటే రోజువారీ మాట్లాడే సాధన చాలా ఉపయోగకరం.' },
        { speaker: 'B', en: 'I agree with your point! May I add that listening also helps pronunciation?', te: 'మీ పాయింట్‌తో నేను ఏకీభవిస్తున్నాను! వినడం కూడా ఉచ్చారణకు సహాయపడుతుందని నేను జోడించవచ్చా?' },
        { speaker: 'A', en: 'Absolutely! To summarize, both listening and speaking build fluency.', te: 'ఖచ్చితంగా! సంగ్రహంగా చెప్పాలంటే, వినడం మరియు మాట్లాడటం రెండూ ధారాళతను పెంచుతాయి.' },
      ],
    },
    {
      title: 'Entering Class & Requesting Permission',
      situation: 'Arriving late due to bus traffic',
      roleA: 'Student',
      roleB: 'Sir',
      lines: [
        { speaker: 'A', en: 'Good morning, sir! May I come in?', te: 'శుభోదయం సార్! నేను లోపలికి రావచ్చా?' },
        { speaker: 'B', en: 'Yes, come in. Why are you ten minutes late today?', te: 'అవును, రండి. ఈరోజు పది నిమిషాలు ఎందుకు ఆలస్యమైంది?' },
        { speaker: 'A', en: 'I am sorry, sir; the college bus got stuck in heavy traffic.', te: 'క్షమించండి సార్; కాలేజీ బస్సు ట్రాఫిక్‌లో చిక్కుకుంది.' },
        { speaker: 'B', en: 'Alright, take your seat quietly and open your textbook to page forty-two.', te: 'సరే, నిశ్శబ్దంగా కూర్చుని మీ టెక్స్ట్‌బుక్‌లో నలభై రెండవ పేజీ తీయండి.' },
      ],
    },
    {
      title: 'Giving a Seminar Presentation',
      situation: 'Presenting slides in front of classmates',
      roleA: 'Presenter',
      roleB: 'Classmate',
      lines: [
        { speaker: 'A', en: 'Good morning everyone! Today I will present on solar energy.', te: 'అందరికీ శుభోదయం! ఈరోజు నేను సోలార్ ఎనర్జీ గురించి ప్రజెంట్ చేస్తున్నాను.' },
        { speaker: 'A', en: 'As you can see on this chart, solar usage grew by thirty percent.', te: 'ఈ చార్ట్‌లో మీరు చూస్తున్నట్లుగా, సౌరశక్తి వినియోగం ముప్పై శాతం పెరిగింది.' },
        { speaker: 'A', en: 'Thank you for your attention; the floor is now open for questions.', te: 'మీ శ్రద్ధకు ధన్యవాదాలు; ఇప్పుడు మీరు ప్రశ్నలు అడగవచ్చు.' },
        { speaker: 'B', en: 'How affordable is solar installation for small homes?', te: 'చిన్న ఇళ్ళకు సోలార్ ఏర్పాటు ఎంతవరకు అందుబాటులో ఉంటుంది?' },
        { speaker: 'A', en: 'That is a great question; government subsidies reduce the cost significantly.', te: 'అది చాలా మంచి ప్రశ్న; ప్రభుత్వ సబ్సిడీలు ఖర్చును గణనీయంగా తగ్గిస్తాయి.' },
      ],
    },
    {
      title: 'Submitting Assignments',
      situation: 'Confirming Google Classroom upload',
      roleA: 'Student',
      roleB: 'Lecturer',
      lines: [
        { speaker: 'A', en: 'Madam, I have submitted my assignment on Google Classroom.', te: 'మేడమ్, నేను నా అసైన్‌మెంట్‌ను గూగుల్ క్లాస్‌రూమ్‌లో సమర్పించాను.' },
        { speaker: 'B', en: 'Great! Did you double-check all your answers before uploading?', te: 'బాగుంది! అప్‌లోడ్ చేసే ముందు సమాధానాలన్నీ మరోసారి తనిఖీ చేశారా?' },
        { speaker: 'A', en: 'Yes, madam, and I incorporated all your previous feedback too.', te: 'అవును మేడమ్, మీ మునుపటి ఫీడ్‌బ్యాక్ అంతటినీ కూడా చేర్చాను.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Crystal clear', te: 'పూర్తిగా స్పష్టమైన', pronunciation: 'KRIS-tal klir', example: 'The lesson is crystal clear.' },
    { word: 'Memorize', te: 'కంఠస్థం చేయడం', pronunciation: 'ME-ma-raiz', example: 'Understand rather than memorize.' },
    { word: 'Summarize', te: 'సంగ్రహంగా చెప్పడం', pronunciation: 'SA-ma-raiz', example: 'Let me summarize our discussion.' },
    { word: 'Jot down', te: 'త్వరగా రాసుకోవడం', pronunciation: 'jot daun', example: 'Jot down the key points.' },
    { word: 'Hesitation', te: 'సంకోచం / భయం', pronunciation: 'he-zi-TEI-shan', example: 'Speak without hesitation.' },
    { word: 'Consistent', te: 'నిరంతరమైన', pronunciation: 'kan-SIS-tent', example: 'Be consistent with practice.' },
    { word: 'Feedback', te: 'సమీక్ష / అభిప్రాయం', pronunciation: 'FEED-bak', example: 'Thank you for your feedback.' },
    { word: 'Pair up', te: 'జతకట్టడం', pronunciation: 'per ap', example: 'Pair up with a classmate.' },
    { word: 'Address', te: 'సమాధానం ఇవ్వడం / ఉద్దేశించి మాట్లాడటం', pronunciation: 'a-DRES', example: 'Let me address your question.' },
    { word: 'Perspective', te: 'దృక్కోణం', pronunciation: 'par-SPEK-tiv', example: 'I see your perspective.' },
  ],
  quiz: [
    {
      question: 'Which sentence is grammatically correct?',
      options: ['I am agree with you.', 'I agree with you.', 'I agreeing with you.', 'I am agreed you.'],
      correctIndex: 1,
      explanation: '"Agree" is a verb, so say "I agree with you" (never "I am agree").',
    },
    {
      question: 'Choose the right collocation:',
      options: ['Do not do mistakes.', 'Do not make mistakes.', 'Do not take mistakes.', 'Do not give mistakes.'],
      correctIndex: 1,
      explanation: 'Always use "make mistakes" (not "do mistakes").',
    },
    {
      question: 'Where should you write on a classroom board?',
      options: ['Write it in the board.', 'Write it on the board.', 'Write it at the board.', 'Write it by the board.'],
      correctIndex: 1,
      explanation: 'We write "on the board".',
    },
    {
      question: 'What does "Jot down" mean?',
      options: ['Erase quickly', 'Write down quickly', 'Read loudly', 'Close the book'],
      correctIndex: 1,
      explanation: '"Jot down" means make a quick written note.',
    },
    {
      question: 'Which preposition fits: "What is the difference ___ these two rules?"',
      options: ['among', 'between', 'into', 'from'],
      correctIndex: 1,
      explanation: 'Use "between" for two items and "among" for three or more.',
    },
  ],
};
