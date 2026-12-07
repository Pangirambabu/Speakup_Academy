// Categories 3 & 4: Friends Conversations (50) and Family Conversations (50)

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

export const FRIENDS_CONVERSATIONS_CATEGORY = {
  id: 'friends-conversations',
  name: 'Friends Conversations',
  badge: 'Social & Casual',
  description:
    'Natural, friendly English for hanging out, making plans, sharing hobbies, giving advice, and celebrating birthdays.',
  sentences: [
    // Meeting Friends (1-5)
    s('friends-01', 'Meeting Friends', 'Beginner', 'Hey! Long time no see, how have you been?', 'హే! చాలా రోజులైంది కదా, ఎలా ఉన్నావు?', 'hei! long taim no see, hau hav yu bin?', 'Bumping into a friend at a mall.', '"How have you been?" asks about someone’s life since you last met.'),
    s('friends-02', 'Meeting Friends', 'Beginner', 'It feels great to see you after so long.', 'ఇంతకాలం తర్వాత నిన్ను చూడటం చాలా ఆనందంగా ఉంది.', 'it feelz greit tu see yu AF-tar so long.', 'Greeting a college friend during holidays.', 'Subject "It" takes singular verb "feels".'),
    s('friends-03', 'Meeting Friends', 'Beginner', 'Where have you been all these days?', 'ఇన్ని రోజులు ఎక్కడికి వెళ్ళావు / ఏమైపోయావు?', 'wer hav yu bin ol deez deiz?', 'Catching up with a close friend.', 'Present perfect "have you been" covers a period up to now.'),
    s('friends-04', 'Meeting Friends', 'Intermediate', 'You look really fresh and energetic today!', 'ఈరోజు నువ్వు చాలా ఉత్సాహంగా కనిపిస్తున్నావు!', 'yu luk RI-ya-li fresh and e-nar-JE-tik tu-DEI!', 'Complimenting a friend.', 'Linking verb "look" is followed by adjectives ("fresh", "energetic").'),
    s('friends-05', 'Meeting Friends', 'Intermediate', 'Let us sit somewhere quiet and talk properly.', 'మనం ఎక్కడైనా ప్రశాంతమైన చోట కూర్చుని సరిగ్గా మాట్లాడుకుందాం.', 'let as sit SAM-wer KWAI-yat and tok PRO-par-li.', 'Moving from a noisy street to a cafe.', '"Somewhere quiet" puts the adjective after "somewhere".'),

    // Introducing a New Friend (6-10)
    s('friends-06', 'Introducing a New Friend', 'Beginner', 'Meet my friend Karthik; he is in my branch.', 'నా స్నేహితుడు కార్తీక్‌ను కలువు; అతను నా బ్రాంచ్‌లోనే ఉన్నాడు.', 'meet mai frend KAR-tik; hee iz in mai branch.', 'Introducing two friends on campus.', 'Imperative "Meet..." is a warm casual introduction.'),
    s('friends-07', 'Introducing a New Friend', 'Beginner', 'He recently moved to Hyderabad from Nellore.', 'అతను ఇటీవలే నెల్లూరు నుండి హైదరాబాద్‌కు వచ్చాడు.', 'hee REE-sent-li moovd tu HAI-da-ra-bad fram NEL-lor.', 'Giving background about a new friend.', 'Adverb "recently" is placed before past verb "moved".'),
    s('friends-08', 'Introducing a New Friend', 'Intermediate', 'I have heard a lot about you from Karthik.', 'కార్తీక్ ద్వారా నీ గురించి చాలా విన్నాను.', 'ai hav hard a lot a-BAUT yu fram KAR-tik.', 'Friendly response when introduced.', '"A lot" is always two words.'),
    s('friends-09', 'Introducing a New Friend', 'Intermediate', 'We both share an interest in photography and cricket.', 'మా ఇద్దరికీ ఫోటోగ్రఫీ మరియు క్రికెట్ అంటే చాలా ఆసక్తి ఉంది.', 'wi both sher an IN-trest in fa-TOG-ra-fi and KRI-ket.', 'Finding common ground.', '"Share an interest in + noun" is a great conversational phrase.'),
    s('friends-10', 'Introducing a New Friend', 'Advanced', 'I am sure you two will get along really well.', 'మీ ఇద్దరూ చాలా త్వరగా కలిసిపోతారని నాకు నమ్మకం ఉంది.', 'ai am shur yu too wil get a-LONG RI-ya-li wel.', 'Connecting two friends.', '"Get along" means to have a friendly relationship.'),

    // Making Plans with Friends (11-15)
    s('friends-11', 'Making Plans with Friends', 'Beginner', 'Are we still on for the movie tonight?', 'ఈరోజు రాత్రి సినిమా ప్లాన్ ఇంకా ఉందా?', 'ar wi stil on for da MOO-vi tu-NAIT?', 'Confirming a plan on WhatsApp.', '"Still on" means the plan has not been cancelled.'),
    s('friends-12', 'Making Plans with Friends', 'Beginner', 'Let us grab some biryani at the new restaurant.', 'కొత్త రెస్టారెంట్‌లో బిర్యానీ తిందాం పద.', 'let as grab sam bir-YA-ni at da nyoo RES-ta-ront.', 'Suggesting lunch.', '"Grab some food" is a casual, modern expression.'),
    s('friends-13', 'Making Plans with Friends', 'Intermediate', 'Pick me up from the hostel gate at six sharp.', 'సరిగ్గా ఆరు గంటలకు హాస్టల్ గేట్ దగ్గర నన్ను పికప్ చేసుకో.', 'pik mi ap fram da HOS-tal geit at siks sharp.', 'Coordinating a ride.', '"Six sharp" means exactly 6:00.'),
    s('friends-14', 'Making Plans with Friends', 'Intermediate', 'Count me in! I will definitely join you guys.', 'నన్ను కూడా లెక్కలో వేసుకోండి! నేను తప్పకుండా వస్తాను.', 'kaunt mi in! ai wil DE-fi-nit-li join yu gaiz.', 'Enthusiastically joining a trip.', '"Count me in" means include me in the plan.'),
    s('friends-15', 'Making Plans with Friends', 'Advanced', 'Let us play it by ear depending on the traffic.', 'ట్రాఫిక్‌ను బట్టి అప్పటికప్పుడు నిర్ణయించుకుందాం.', 'let as plei it bai ir di-PEN-ding on da TRA-fik.', 'Keeping weekend plans flexible.', '"Play it by ear" means decide as things happen.'),

    // Talking About Hobbies (16-20)
    s('friends-16', 'Talking About Hobbies', 'Beginner', 'What do you usually do in your free time?', 'ఖాళీ సమయంలో నువ్వు సాధారణంగా ఏమి చేస్తావు?', 'wat du yu YOO-zhu-wa-li du in yor free taim?', 'Asking a friend about hobbies.', 'Simple present "do you do" asks about habits.'),
    s('friends-17', 'Talking About Hobbies', 'Beginner', 'I love listening to Telugu and English podcasts.', 'నాకు తెలుగు మరియు ఇంగ్లీష్ పాడ్‌కాస్ట్‌లు వినడం చాలా ఇష్టం.', 'ai lav LI-sa-ning tu TE-lu-gu and ING-lish POD-kasts.', 'Sharing how you relax.', '"Listening" is always followed by "to" before the object.'),
    s('friends-18', 'Talking About Hobbies', 'Intermediate', 'I have recently started learning guitar on weekends.', 'నేను ఇటీవల వారాంతాల్లో గిటార్ నేర్చుకోవడం ప్రారంభించాను.', 'ai hav REE-sent-li STAR-ted LAR-ning gi-TAR on WEEK-endz.', 'Talking about a new skill.', 'Present perfect "have started" highlights recent action.'),
    s('friends-19', 'Talking About Hobbies', 'Intermediate', 'Cooking gives me a lot of peace after a busy week.', 'బిజీ వారం తర్వాత వంట చేయడం నాకు చాలా ప్రశాంతతను ఇస్తుంది.', 'KU-king givz mi a lot of pees AF-tar a BI-zi week.', 'Describing a stress-buster.', 'Gerund "Cooking" acts as a singular subject ("gives").'),
    s('friends-20', 'Talking About Hobbies', 'Advanced', 'I am thinking of joining a weekend cycling club.', 'నేను వీకెండ్ సైక్లింగ్ క్లబ్‌లో చేరాలని ఆలోచిస్తున్నాను.', 'ai am THING-king of JOI-ning a WEEK-end SAI-kling klab.', 'Sharing a future hobby idea.', '"Thinking of + verb-ing" expresses a plan under consideration.'),

    // Sharing Experiences (21-25)
    s('friends-21', 'Sharing Experiences', 'Beginner', 'You will not believe what happened to me today!', 'ఈరోజు నాకు ఏం జరిగిందో నువ్వు నమ్మలేవు!', 'yu wil not bi-LEEV wat HA-pand tu mi tu-DEI!', 'Starting an exciting story.', 'Indirect question: "what happened" (no "did").'),
    s('friends-22', 'Sharing Experiences', 'Beginner', 'Our trip to Araku Valley was unforgettable.', 'మా అరకు లోయ యాత్ర మరచిపోలేనిదిగా ఉంది.', 'au-war trip tu A-ra-ku VA-li waz an-far-GE-ta-bal.', 'Describing a recent vacation.', 'Prefix "un-" turns "forgettable" into its opposite.'),
    s('friends-23', 'Sharing Experiences', 'Intermediate', 'It was my first time speaking on stage in front of everyone.', 'అందరి ముందు స్టేజ్‌పై మాట్లాడటం నాకు అదే మొదటిసారి.', 'it waz mai furst taim SPEE-king on steij in frant of EV-ri-wan.', 'Sharing a proud moment.', '"In front of" means facing an audience.'),
    s('friends-24', 'Sharing Experiences', 'Intermediate', 'At first I was nervous, but later I enjoyed it.', 'మొదట్లో నేను భయపడ్డాను, కానీ తర్వాత చాలా ఆనందించాను.', 'at furst ai waz NAR-vas, bat LEI-tar ai en-JOID it.', 'Contrasting feelings.', '"At first ... but later" connects two contrasting stages.'),
    s('friends-25', 'Sharing Experiences', 'Advanced', 'That experience taught me never to give up easily.', 'సులభంగా వదిలేయకూడదని ఆ అనుభవం నాకు నేర్పింది.', 'dat eks-PI-ri-yans tot mi NE-var tu giv ap EE-zi-li.', 'Summarizing a life lesson.', '"Taught + object + never to + verb".'),

    // Asking About Studies (26-30)
    s('friends-26', 'Asking About Studies', 'Beginner', 'How is your exam preparation going?', 'నీ పరీక్షల సన్నద్ధత ఎలా సాగుతోంది?', 'hau iz yor eg-ZAM pre-pa-REI-shan GO-ing?', 'Checking in before semester exams.', 'Present continuous "is ... going" asks about ongoing progress.'),
    s('friends-27', 'Asking About Studies', 'Beginner', 'Which subject do you find the toughest?', 'నీకు ఏ సబ్జెక్టు చాలా కష్టంగా అనిపిస్తుంది?', 'wich SAB-jekt du yu faind da TA-fest?', 'Discussing coursework.', 'Superlative "toughest" takes "the".'),
    s('friends-28', 'Asking About Studies', 'Intermediate', 'Can we revise the important questions together tonight?', 'మనం ఈరోజు రాత్రి ముఖ్యమైన ప్రశ్నలను కలిసి రివైజ్ చేసుకుందామా?', 'kan wi ri-VAIZ di im-POR-tant KWES-chanz tu-GE-dar tu-NAIT?', 'Organizing group study.', '"Revise" means review studied material.'),
    s('friends-29', 'Asking About Studies', 'Intermediate', 'I am struggling a bit with coding concepts lately.', 'ఈ మధ్య నాకు కోడింగ్ కాన్సెప్ట్‌లతో కొంచెం కష్టంగా ఉంది.', 'ai am STRAG-ling a bit with KO-ding KON-septs LEIT-li.', 'Being honest with a friend.', '"Struggle with + noun" describes difficulty.'),
    s('friends-30', 'Asking About Studies', 'Advanced', 'If we split the syllabus, we can cover everything faster.', 'మనం సిలబస్‌ను పంచుకుంటే, అన్నింటినీ త్వరగా పూర్తి చేయవచ్చు.', 'if wi split da SI-la-bas, wi kan KA-var EV-ri-thing FAS-tar.', 'Smart study planning.', 'First conditional with modal "can" for ability.'),

    // Birthday Conversations (31-35)
    s('friends-31', 'Birthday Conversations', 'Beginner', 'Happy Birthday! May all your dreams come true.', 'పుట్టినరోజు శుభాకాంక్షలు! నీ కలలన్నీ నెరవేరాలని కోరుకుంటున్నాను.', 'HA-pi BARTH-dei! mei ol yor dreemz kam troo.', 'Wishing a friend on their birthday.', '"May + subject + base verb" expresses a warm wish.'),
    s('friends-32', 'Birthday Conversations', 'Beginner', 'Where is the birthday treat tonight?', 'ఈరోజు రాత్రి బర్త్‌డే ట్రీట్ ఎక్కడ ఇస్తున్నావు?', 'wer iz da BARTH-dei treet tu-NAIT?', 'Teasing a friend for a party.', '"Treat" means paying for friends’ food on a special day.'),
    s('friends-33', 'Birthday Conversations', 'Intermediate', 'Thank you all for making my day so special!', 'నా పుట్టినరోజును ఇంత ప్రత్యేకంగా మార్చినందుకు మీ అందరికీ ధన్యవాదాలు!', 'thank yu ol for MEI-king mai dei so SPE-shal!', 'Thanking friends after a surprise.', '"Thank you for + verb-ing" gives the reason.'),
    s('friends-34', 'Birthday Conversations', 'Intermediate', 'We planned a small surprise cake cutting for you.', 'నీ కోసం మేము ఒక చిన్న సర్‌ప్రైజ్ కేక్ కటింగ్ ప్లాన్ చేశాము.', 'wi pland a smol sar-PRAIZ keik KA-ting for yu.', 'Revealing a surprise.', 'Simple past "planned" describes the completed arrangement.'),
    s('friends-35', 'Birthday Conversations', 'Advanced', 'Here is to another year of growth, health, and success!', 'మరో ఏడాది ఎదుగుదల, ఆరోగ్యం మరియు విజయం కలగాలని శుభాకాంక్షలు!', 'hirz tu a-NA-dar yir of groth, helth, and sak-SES!', 'Giving a celebratory toast.', '"Here’s to + noun" is a classic celebratory toast.'),

    // Funny Conversations (36-40)
    s('friends-36', 'Funny Conversations', 'Beginner', 'Stop pulling my leg; I know you are joking!', 'నన్ను ఆటపట్టించడం ఆపు; నువ్వు జోక్ చేస్తున్నావని నాకు తెలుసు!', 'stop PU-ling mai leg; ai no yu ar JO-king!', 'Laughing at a friend’s prank.', '"Pull someone’s leg" is an idiom meaning to tease playfully.'),
    s('friends-37', 'Funny Conversations', 'Beginner', 'You always reach ten minutes late, as usual!', 'ఎప్పటిలాగే నువ్వు ఎప్పుడూ పది నిమిషాలు ఆలస్యంగా వస్తావు!', 'yu OL-weiz reech ten MI-nits leit, az YOO-zhu-wal!', 'Teasing a friend who is always late.', '"As usual" means in the normal, expected way.'),
    s('friends-38', 'Funny Conversations', 'Intermediate', 'That meme you sent literally made my day.', 'నువ్వు పంపిన ఆ మీమ్ నా రోజు మొత్తాన్ని నవ్వులతో నింపింది.', 'dat meem yu sent LI-ta-ra-li meid mai dei.', 'Reacting to a funny WhatsApp forward.', '"Made my day" means made me very happy today.'),
    s('friends-39', 'Funny Conversations', 'Intermediate', 'I laughed so hard that my stomach started hurting.', 'నేను ఎంతగా నవ్వానంటే నా కడుపు నొప్పి మొదలైంది.', 'ai laft so hard dat mai STA-mak STAR-ted HAR-ting.', 'After a hilarious joke.', '"So + adverb + that" shows result.'),
    s('friends-40', 'Funny Conversations', 'Advanced', 'Do not take it seriously; I was only kidding around.', 'దాన్ని సీరియస్‌గా తీసుకోకు; నేను కేవలం సరదాగా అన్నాను.', 'du not teik it SI-ri-yas-li; ai waz ON-li KI-ding a-RAUND.', 'Clarifying a harmless joke.', '"Kidding around" means joking lightly.'),

    // Giving Advice (41-45)
    s('friends-41', 'Giving Advice', 'Beginner', 'You should take some rest and drink warm water.', 'నువ్వు కొంచెం విశ్రాంతి తీసుకుని వేడి నీళ్ళు తాగాలి.', 'yu shud teik sam rest and dringk worm WA-tar.', 'Advising a friend with a cold.', '"Should + base verb" gives friendly advice.'),
    s('friends-42', 'Giving Advice', 'Beginner', 'Do not worry too much; everything will be fine.', 'ఎక్కువగా ఆలోచించకు; అంతా మంచే జరుగుతుంది.', 'du not WA-ri too mach; EV-ri-thing wil bee fain.', 'Comforting an anxious friend.', 'Negative imperative "Do not + base verb".'),
    s('friends-43', 'Giving Advice', 'Intermediate', 'Why do you not talk to the professor directly?', 'నువ్వు నేరుగా ప్రొఫెసర్‌తో ఎందుకు మాట్లాడకూడదు?', 'wai du yu not tok tu da pra-FE-sar dai-REKT-li?', 'Suggesting a practical solution.', '"Why don’t you + base verb?" is a gentle suggestion.'),
    s('friends-44', 'Giving Advice', 'Intermediate', 'It is better to start early than rush at the last minute.', 'చివరి నిమిషంలో హడావుడి పడేకంటే ముందే ప్రారంభించడం మంచిది.', 'it iz BE-tar tu start AR-li dan rash at da last MI-nit.', 'Advising on project work.', '"It is better to ... than ..." compares two choices.'),
    s('friends-45', 'Giving Advice', 'Advanced', 'If I were in your shoes, I would accept that offer.', 'నేను నీ స్థానంలో ఉండి ఉంటే, ఆ ఆఫర్‌ను అంగీకరించేవాడిని.', 'if ai war in yor shooz, ai wud ak-SEPT dat O-far.', 'Giving strong career advice.', '"If I were in your shoes" uses subjunctive "were" for hypothetical advice.'),

    // Saying Goodbye (46-50)
    s('friends-46', 'Saying Goodbye', 'Beginner', 'Alright, I have to leave now. See you tomorrow!', 'సరే, నేను ఇప్పుడు వెళ్ళాలి. రేపు కలుద్దాం!', 'ol-RAIT, ai hav tu leev nau. see yu tu-MO-ro!', 'Parting after evening hangouts.', '"Have to" expresses obligation.'),
    s('friends-47', 'Saying Goodbye', 'Beginner', 'Take care and message me when you reach home.', 'జాగ్రత్త, ఇంటికి చేరుకున్న తర్వాత నాకు మెసేజ్ చెయ్.', 'teik ker and ME-sej mi wen yu reech hom.', 'Saying goodbye at night.', 'Two imperatives joined by "and".'),
    s('friends-48', 'Saying Goodbye', 'Intermediate', 'Let us stay in touch even after college ends.', 'కాలేజీ పూర్తయిన తర్వాత కూడా మనం టచ్‌లో ఉందాం.', 'let as stei in tach EE-van AF-tar KO-lej endz.', 'Final semester farewell.', '"Stay in touch" means keep communicating.'),
    s('friends-49', 'Saying Goodbye', 'Intermediate', 'Have a safe journey back to your hometown!', 'నీ సొంతూరికి ప్రయాణం సురక్షితంగా సాగాలని కోరుకుంటున్నాను!', 'hav a seif JAR-ni bak tu yor HOM-taun!', 'Seeing a friend off at the bus station.', '"Safe journey" is a warm travel wish.'),
    s('friends-50', 'Saying Goodbye', 'Advanced', 'It was wonderful catching up with you; let us do this again soon.', 'నిన్ను కలిసి మాట్లాడటం చాలా బాగుంది; త్వరలో మళ్ళీ ఇలా కలుద్దాం.', 'it waz WAN-dar-ful KA-ching ap with yu; let as du dis a-GEN soon.', 'Ending a great meetup.', '"It was wonderful + verb-ing" summarizes a pleasant visit.'),
  ],
  dialogues: [
    {
      title: 'Weekend Movie Plan',
      situation: 'Making plans with friends',
      roleA: 'Arjun',
      roleB: 'Vamsi',
      lines: [
        { speaker: 'A', en: 'Hey! Are we still on for the movie tonight?', te: 'హే! ఈరోజు రాత్రి సినిమా ప్లాన్ ఇంకా ఉందా?' },
        { speaker: 'B', en: 'Yes, count me in! What time should we meet?', te: 'అవును, నన్ను కూడా లెక్కలో వేసుకో! మనం ఎన్ని గంటలకు కలవాలి?' },
        { speaker: 'A', en: 'Pick me up from the hostel gate at six sharp.', te: 'సరిగ్గా ఆరు గంటలకు హాస్టల్ గేట్ దగ్గర నన్ను పికప్ చేసుకో.' },
        { speaker: 'B', en: 'Done! Let us grab some snacks before the show starts.', te: 'సరే! షో మొదలయ్యే ముందు కొన్ని స్నాక్స్ తీసుకుందాం.' },
      ],
    },
    {
      title: 'Encouraging a Friend Before Exams',
      situation: 'Helping a stressed friend',
      roleA: 'Sneha',
      roleB: 'Kavya',
      lines: [
        { speaker: 'A', en: 'How is your exam preparation going? You look stressed.', te: 'నీ పరీక్షల సన్నద్ధత ఎలా సాగుతోంది? నువ్వు కొంచెం ఒత్తిడిగా కనిపిస్తున్నావు.' },
        { speaker: 'B', en: 'I am struggling a bit with two chapters.', te: 'రెండు చాప్టర్లతో నాకు కొంచెం కష్టంగా ఉంది.' },
        { speaker: 'A', en: 'Do not worry too much. Let us revise them together tonight!', te: 'ఎక్కువగా ఆలోచించకు. మనం ఈరోజు రాత్రి కలిసి రివైజ్ చేసుకుందాం!' },
        { speaker: 'B', en: 'Thank you! That would really help me.', te: 'ధన్యవాదాలు! అది నాకు నిజంగా చాలా సహాయపడుతుంది.' },
      ],
    },
    {
      title: 'Introducing a New Friend',
      situation: 'Connecting two friends at the canteen',
      roleA: 'Ravi',
      roleB: 'Karthik',
      lines: [
        { speaker: 'A', en: 'Hey, meet my friend Karthik; he recently moved from Nellore.', te: 'హే, నా స్నేహితుడు కార్తీక్‌ను కలువు; అతను ఇటీవలే నెల్లూరు నుండి వచ్చాడు.' },
        { speaker: 'B', en: 'Nice to meet you! Ravi has told me a lot about you.', te: 'మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది! రవి మీ గురించి చాలా చెప్పాడు.' },
        { speaker: 'A', en: 'You both share an interest in cricket and photography.', te: 'మీ ఇద్దరికీ క్రికెట్ మరియు ఫోటోగ్రఫీ అంటే చాలా ఆసక్తి ఉంది.' },
        { speaker: 'B', en: 'Awesome! I am sure we will get along really well.', te: 'అద్భుతం! మనం చాలా త్వరగా కలిసిపోతామని నాకు నమ్మకం ఉంది.' },
      ],
    },
    {
      title: 'Birthday Surprise',
      situation: 'Celebrating a friend’s birthday',
      roleA: 'Friends',
      roleB: 'Birthday Boy',
      lines: [
        { speaker: 'A', en: 'Happy Birthday! We planned a small surprise cake cutting for you.', te: 'పుట్టినరోజు శుభాకాంక్షలు! నీ కోసం మేము ఒక చిన్న సర్‌ప్రైజ్ కేక్ కటింగ్ ప్లాన్ చేశాము.' },
        { speaker: 'B', en: 'Oh wow! Thank you all for making my day so special!', te: 'ఓహ్ వావ్! నా పుట్టినరోజును ఇంత ప్రత్యేకంగా మార్చినందుకు మీ అందరికీ ధన్యవాదాలు!' },
        { speaker: 'A', en: 'So, where is the birthday treat tonight?', te: 'అయితే, ఈరోజు రాత్రి బర్త్‌డే ట్రీట్ ఎక్కడ ఇస్తున్నావు?' },
        { speaker: 'B', en: 'Let us all go for biryani at seven PM!', te: 'మనందరం రాత్రి ఏడు గంటలకు బిర్యానీకి వెళ్దాం!' },
      ],
    },
    {
      title: 'Talking About Hobbies & Saying Goodbye',
      situation: 'Catching up over tea',
      roleA: 'Teja',
      roleB: 'Manoj',
      lines: [
        { speaker: 'A', en: 'What do you usually do in your free time these days?', te: 'ఈ రోజుల్లో ఖాళీ సమయంలో నువ్వు సాధారణంగా ఏమి చేస్తున్నావు?' },
        { speaker: 'B', en: 'I have recently started learning guitar on weekends.', te: 'నేను ఇటీవల వారాంతాల్లో గిటార్ నేర్చుకోవడం ప్రారంభించాను.' },
        { speaker: 'A', en: 'That sounds great! Alright, I have to leave now. See you tomorrow!', te: 'అది చాలా బాగుంది! సరే, నేను ఇప్పుడు వెళ్ళాలి. రేపు కలుద్దాం!' },
        { speaker: 'B', en: 'Take care and message me when you reach home.', te: 'జాగ్రత్త, ఇంటికి చేరుకున్న తర్వాత నాకు మెసేజ్ చెయ్.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Get along', te: 'స్నేహపూర్వకంగా కలిసిపోవడం', pronunciation: 'get a-LONG', example: 'We get along really well.' },
    { word: 'Catch up', te: 'చాలా కాలం తర్వాత కలిసి మాట్లాడుకోవడం', pronunciation: 'kach ap', example: 'Let us catch up over coffee.' },
    { word: 'Count me in', te: 'నన్ను కూడా కలుపుకోండి', pronunciation: 'kaunt mi in', example: 'Going to the beach? Count me in!' },
    { word: 'Unforgettable', te: 'మరచిపోలేని', pronunciation: 'an-far-GE-ta-bal', example: 'It was an unforgettable trip.' },
    { word: 'Nervous', te: 'భయంగా / ఆందోళనగా', pronunciation: 'NAR-vas', example: 'I was nervous before my speech.' },
    { word: 'Revise', te: 'పునశ్చరణ చేయడం', pronunciation: 'ri-VAIZ', example: 'Let us revise the notes.' },
    { word: 'Treat', te: 'పార్టీ / విందు', pronunciation: 'treet', example: 'Where is the birthday treat?' },
    { word: 'Pulling my leg', te: 'ఆటపట్టించడం', pronunciation: 'PU-ling mai leg', example: 'Stop pulling my leg!' },
    { word: 'Stay in touch', te: 'సంప్రదింపులో ఉండటం', pronunciation: 'stei in tach', example: 'Please stay in touch.' },
    { word: 'Energetic', te: 'ఉత్సాహంగా', pronunciation: 'e-nar-JE-tik', example: 'You look energetic today!' },
  ],
  quiz: [
    {
      question: 'What does "Count me in" mean?',
      options: ['Exclude me', 'Include me in the plan', 'Count my money', 'Wait for me'],
      correctIndex: 1,
      explanation: '"Count me in" means you want to join the activity.',
    },
    {
      question: 'Choose the correct sentence:',
      options: ['I love listening music.', 'I love listening to music.', 'I love listen to music.', 'I love listening at music.'],
      correctIndex: 1,
      explanation: 'Always use "listen to" before what you hear.',
    },
    {
      question: 'What does "Stop pulling my leg" mean?',
      options: ['Stop hurting my foot', 'Stop teasing/joking with me', 'Stop walking fast', 'Stop helping me'],
      correctIndex: 1,
      explanation: 'It is a friendly idiom meaning "stop teasing me".',
    },
    {
      question: 'Complete the advice: "If I ___ in your shoes, I would take the job."',
      options: ['am', 'was', 'were', 'be'],
      correctIndex: 2,
      explanation: 'Hypothetical advice uses "If I were in your shoes".',
    },
    {
      question: 'Which phrase means "decide as things happen"?',
      options: ['Play it by ear', 'Made my day', 'Six sharp', 'Still on'],
      correctIndex: 0,
      explanation: '"Play it by ear" means keeping plans flexible.',
    },
  ],
};

export const FAMILY_CONVERSATIONS_CATEGORY = {
  id: 'family-conversations',
  name: 'Family Conversations',
  badge: 'Home & Respect',
  description:
    'Warm, respectful daily English for talking with parents, siblings, asking permission, and sharing home responsibilities.',
  sentences: [
    // Mother and Son (1-5)
    s('family-01', 'Mother and Son', 'Beginner', 'Mom, what have you cooked for lunch today?', 'అమ్మా, ఈరోజు మధ్యాహ్న భోజనానికి ఏం వండావు?', 'mom, wat hav yu kukt for lanch tu-DEI?', 'Asking your mother when entering the kitchen.', 'Present perfect "have you cooked" asks about a recent result.'),
    s('family-02', 'Mother and Son', 'Beginner', 'The curry tastes amazing, Mom!', 'కూర చాలా రుచిగా ఉంది అమ్మా!', 'da KA-ri teists a-MEI-zing, mom!', 'Praising home-cooked food.', '"Tastes" is a sensory linking verb followed by an adjective.'),
    s('family-03', 'Mother and Son', 'Beginner', 'I will be home by seven in the evening.', 'నేను సాయంత్రం ఏడు గంటల కల్లా ఇంటికి వస్తాను.', 'ai wil bee hom bai SE-van in di EEV-ning.', 'Informing your mother before going out.', '"By + time" means not later than that time.'),
    s('family-04', 'Mother and Son', 'Intermediate', 'Do not worry about me, Mom; I have already eaten.', 'నా గురించి ఆలోచించకు అమ్మా; నేను ఇప్పటికే తిన్నాను.', 'du not WA-ri a-BAUT mi, mom; ai hav ol-RE-di EE-tan.', 'Reassuring your mother over a phone call.', '"Already" is placed between "have" and the past participle "eaten".'),
    s('family-05', 'Mother and Son', 'Intermediate', 'Let me help you chop the vegetables for dinner.', 'రాత్రి భోజనానికి కూరగాయలు తరగడంలో నేను నీకు సహాయం చేస్తాను.', 'let mi help yu chop da VEJ-ta-balz for DI-nar.', 'Helping in the kitchen.', '"Help + someone + base verb" (help you chop).'),

    // Father and Son (6-10)
    s('family-06', 'Father and Son', 'Beginner', 'Dad, have you had your morning medicine?', 'నాన్నా, మీరు ఉదయం మందులు వేసుకున్నారా?', 'dad, hav yu had yor MOR-ning ME-di-sin?', 'Caring for your father’s health.', '"Have your medicine" / "take your medicine" are both natural.'),
    s('family-07', 'Father and Son', 'Beginner', 'I need some advice about my career path, Dad.', 'నాన్నా, నా కెరీర్ గురించి మీ సలహా కావాలి.', 'ai need sam ad-VAIS a-BAUT mai ka-RIR path, dad.', 'Starting an important talk with your father.', '"Advice" is uncountable (never "advices"); use "some advice".'),
    s('family-08', 'Father and Son', 'Intermediate', 'Thank you for always supporting my education.', 'నా చదువుకు ఎల్లప్పుడూ అండగా ఉన్నందుకు ధన్యవాదాలు.', 'thank yu for OL-weiz sa-POR-ting mai e-dyu-KEI-shan.', 'Expressing gratitude to your father.', 'Gerund "supporting" follows preposition "for".'),
    s('family-09', 'Father and Son', 'Intermediate', 'I will pay the electricity bill online right now.', 'నేను ఇప్పుడే ఆన్‌లైన్‌లో కరెంట్ బిల్లు కట్టేస్తాను.', 'ai wil pei di i-lek-TRI-si-ti bil ON-lain rait nau.', 'Handling household bills for parents.', 'Use "pay the bill" (not "pay for the bill" here).'),
    s('family-10', 'Father and Son', 'Advanced', 'I promise I will make you proud through my hard work.', 'నా కష్టంతో మిమ్మల్ని గర్వపడేలా చేస్తానని మాట ఇస్తున్నాను.', 'ai PRO-mis ai wil meik yu praud throo mai hard wark.', 'Reassuring your father about your future.', '"Make + object + adjective" (make you proud).'),

    // Brother and Sister (11-15)
    s('family-11', 'Brother and Sister', 'Beginner', 'Hey, have you seen my phone charger?', 'హే, నా ఫోన్ ఛార్జర్ చూశావా?', 'hei, hav yu seen mai fon CHAR-jar?', 'Asking a sibling in the living room.', '"Have you seen..." is common for looking for lost items.'),
    s('family-12', 'Brother and Sister', 'Beginner', 'Stop changing the TV channel while I am watching!', 'నేను చూస్తుండగా టీవీ ఛానల్ మార్చడం ఆపు!', 'stop CHEIN-jing da tee-vee CHA-nal wail ai am WO-ching!', 'Playful sibling argument.', '"Stop + verb-ing" means cease doing something.'),
    s('family-13', 'Brother and Sister', 'Intermediate', 'Please iron my shirt; I am getting late for college.', 'దయచేసి నా షర్ట్ ఐరన్ చెయ్; నాకు కాలేజీకి ఆలస్యమవుతోంది.', 'pleez AI-ran mai shart; ai am GE-ting leit for KO-lej.', 'Asking your sibling for a quick favor.', '"Get late" means become late.'),
    s('family-14', 'Brother and Sister', 'Intermediate', 'Do not tell Mom about this; it is our little secret.', 'దీని గురించి అమ్మకు చెప్పకు; ఇది మన చిన్న రహస్యం.', 'du not tel mom a-BAUT dis; it iz au-war LI-tal SEE-kret.', 'Sibling bonding.', '"Tell + person" never uses "to" ("tell Mom", not "tell to Mom").'),
    s('family-15', 'Brother and Sister', 'Advanced', 'Even though we fight sometimes, I always have your back.', 'మనం అప్పుడప్పుడు గొడవపడినా, నేను ఎప్పుడూ నీకు అండగా ఉంటాను.', 'EE-van do wi fait SAM-taimz, ai OL-weiz hav yor bak.', 'Showing sibling love.', '"Have someone’s back" means to support and protect them.'),

    // Talking with Parents (16-20)
    s('family-16', 'Talking with Parents', 'Beginner', 'Please take care of your health and rest well.', 'దయచేసి మీ ఆరోగ్యాన్ని జాగ్రత్తగా చూసుకోండి మరియు బాగా విశ్రాంతి తీసుకోండి.', 'pleez teik ker of yor helth and rest wel.', 'Speaking with parents when living in a hostel.', '"Take care of + noun" is the standard phrase.'),
    s('family-17', 'Talking with Parents', 'Beginner', 'I reached the hostel safely an hour ago.', 'నేను ఒక గంట క్రితమే సురక్షితంగా హాస్టల్‌కు చేరుకున్నాను.', 'ai reecht da HOS-tal SEIF-li an AU-war a-GO.', 'Updating parents after travel.', '"Ago" always follows past simple ("reached").'),
    s('family-18', 'Talking with Parents', 'Intermediate', 'I got good marks in my internal exams today.', 'ఈరోజు నా ఇంటర్నల్ పరీక్షల్లో మంచి మార్కులు వచ్చాయి.', 'ai got gud marks in mai in-TAR-nal eg-ZAMZ tu-DEI.', 'Sharing good news with parents.', 'In Indian English, "marks" is used for test scores.'),
    s('family-19', 'Talking with Parents', 'Intermediate', 'Please do not skip meals because of busy work.', 'పని ఒత్తిడి వల్ల భోజనం మానేయకండి.', 'pleez du not skip meelz bi-KOZ of BI-zi wark.', 'Reminding parents to eat on time.', '"Skip a meal" means to miss eating.'),
    s('family-20', 'Talking with Parents', 'Advanced', 'I truly value the sacrifices you have made for our family.', 'మా కుటుంబం కోసం మీరు చేసిన త్యాగాలకు నేను ఎంతో విలువ ఇస్తాను.', 'ai TROO-li VA-lyoo da SA-kri-fai-sez yu hav meid for au-war FA-mi-li.', 'Heartfelt appreciation to parents.', '"Make sacrifices" is the natural collocation (not "do sacrifices").'),

    // Family Discussions (21-25)
    s('family-21', 'Family Discussions', 'Beginner', 'Let us all sit together and decide this evening.', 'మనందరం ఈ సాయంత్రం కలిసి కూర్చుని నిర్ణయం తీసుకుందాం.', 'let as ol sit tu-GE-dar and di-SAID dis EEV-ning.', 'Planning a family event.', '"Sit together" brings everyone into the discussion.'),
    s('family-22', 'Family Discussions', 'Intermediate', 'Where should we plan our family trip this summer?', 'ఈ వేసవిలో మన కుటుంబ యాత్ర ఎక్కడికి ప్లాన్ చేద్దాం?', 'wer shud wi plan au-war FA-mi-li trip dis SA-mar?', 'Discussing vacation ideas.', '"Should we" asks for group suggestions.'),
    s('family-23', 'Family Discussions', 'Intermediate', 'We need to budget our monthly expenses carefully.', 'మనం నెలవారీ ఖర్చులను జాగ్రత్తగా బడ్జెట్ చేసుకోవాలి.', 'wi need tu BA-jet au-war MANTH-li eks-PEN-sez KER-fu-li.', 'Talking about household finances.', '"Budget" can be used as both a noun and a verb.'),
    s('family-24', 'Family Discussions', 'Advanced', 'Everyone’s opinion matters before we finalize the decision.', 'నిర్ణయాన్ని ఖరారు చేసే ముందు అందరి అభిప్రాయం ముఖ్యమే.', 'EV-ri-wanz o-PI-nyan MA-tarz bi-FOR wi FAI-na-laiz da di-SI-zhan.', 'Encouraging fair family decisions.', '"Matters" here is a verb meaning "is important".'),
    s('family-25', 'Family Discussions', 'Advanced', 'Let us reach a compromise that works for both sides.', 'ఇరువైపులా ఆమోదయోగ్యమైన ఒక ఒప్పందానికి వద్దాం.', 'let as reech a KOM-pra-maiz dat warks for both saidz.', 'Resolving a disagreement peacefully.', '"Reach a compromise" means find middle ground.'),

    // Asking Permission (26-30)
    s('family-26', 'Asking Permission', 'Beginner', 'Mom, may I go to my friend’s house for group study?', 'అమ్మా, గ్రూప్ స్టడీ కోసం నేను మా స్నేహితుడి ఇంటికి వెళ్ళవచ్చా?', 'mom, mei ai go tu mai frendz haus for groop STA-di?', 'Asking politely before going out.', '"May I..." is polite and respectful when asking parents.'),
    s('family-27', 'Asking Permission', 'Beginner', 'Can I stay out until eight PM today?', 'ఈరోజు రాత్రి ఎనిమిది గంటల వరకు బయట ఉండవచ్చా?', 'kan ai stei aut an-TIL eit pee-em tu-DEI?', 'Checking curfew time.', '"Until + time" sets the end limit.'),
    s('family-28', 'Asking Permission', 'Intermediate', 'Is it okay if I join the college industrial tour next week?', 'వచ్చే వారం కాలేజీ ఇండస్ట్రియల్ టూర్‌కు నేను వెళ్ళవచ్చా?', 'iz it o-KEI if ai join da KO-lej in-DAS-tri-yal tur nekst week?', 'Asking permission for an outstation trip.', '"Is it okay if + present simple" is polite and clear.'),
    s('family-29', 'Asking Permission', 'Intermediate', 'May I borrow the bike for an hour to buy books?', 'పుస్తకాలు కొనడానికి ఒక గంట పాటు బైక్ తీసుకోవచ్చా?', 'mei ai BO-ro da baik for an AU-war tu bai buks?', 'Asking your father or brother for the bike.', 'Use "borrow" when taking temporarily, "lend" when giving.'),
    s('family-30', 'Asking Permission', 'Advanced', 'With your permission, I would like to apply for an internship in Bengaluru.', 'మీ అనుమతితో, నేను బెంగళూరులో ఇంటర్న్‌షిప్ కోసం దరఖాస్తు చేయాలనుకుంటున్నాను.', 'with yor par-MI-shan, ai wud laik tu a-PLAI for an IN-tarn-ship in ben-ga-LOO-ru.', 'Discussing a big step respectfully.', '"With your permission" shows high respect.'),

    // Household Responsibilities (31-35)
    s('family-31', 'Household Responsibilities', 'Beginner', 'I will buy milk and vegetables on my way back.', 'తిరిగి వచ్చే దారిలో నేను పాలు మరియు కూరగాయలు తెస్తాను.', 'ai wil bai milk and VEJ-ta-balz on mai wei bak.', 'Offering to do errands.', '"On my way back" means while returning home.'),
    s('family-32', 'Household Responsibilities', 'Beginner', 'Please put the washed clothes out to dry.', 'దయచేసి ఉతికిన బట్టలను ఆరబెట్టండి.', 'pleez put da wosht klodz aut tu drai.', 'Daily household chore.', '"Clothes" is always plural.'),
    s('family-33', 'Household Responsibilities', 'Intermediate', 'I have already cleaned my room and arranged the desk.', 'నేను ఇప్పటికే నా గదిని శుభ్రం చేసి డెస్క్‌ను సర్దాను.', 'ai hav ol-RE-di kleend mai room and a-REINJD da desk.', 'Reporting completed chores.', 'Present perfect shows the room is clean now.'),
    s('family-34', 'Household Responsibilities', 'Intermediate', 'Who is going to take out the garbage today?', 'ఈరోజు చెత్తను బయట ఎవరు వేస్తారు?', 'hoo iz GO-ing tu teik aut da GAR-bij tu-DEI?', 'Sharing chores at home.', '"Take out the garbage/trash" is the standard phrase.'),
    s('family-35', 'Household Responsibilities', 'Advanced', 'Sharing household chores equally keeps everyone stress-free.', 'ఇంటి పనులను సమానంగా పంచుకోవడం వల్ల అందరూ ఒత్తిడి లేకుండా ఉంటారు.', 'SHE-ring HAUS-hold chorz EE-kwa-li keeps EV-ri-wan stres-free.', 'Encouraging teamwork at home.', 'Gerund phrase "Sharing household chores" takes singular verb "keeps".'),

    // Family Celebrations (36-40)
    s('family-36', 'Family Celebrations', 'Beginner', 'Happy Sankranti! Let us decorate the house with flowers.', 'సంక్రాంతి శుభాకాంక్షలు! ఇంటిని పూలతో అలంకరిద్దాం.', 'HA-pi san-KRAN-ti! let as DE-ka-reit da haus with FLAU-warz.', 'Celebrating a festival at home.', '"Decorate + object + with + material".'),
    s('family-37', 'Family Celebrations', 'Beginner', 'All our relatives are coming over this weekend.', 'ఈ వారాంతంలో మన బంధువులందరూ ఇంటికి వస్తున్నారు.', 'ol au-war RE-la-tivz ar KA-ming O-var dis WEEK-end.', 'Preparing for a family gathering.', '"Come over" means visit someone’s home.'),
    s('family-38', 'Family Celebrations', 'Intermediate', 'Let us take a nice family photo together.', 'మనందరం కలిసి ఒక మంచి ఫ్యామిలీ ఫోటో దిగుదాం.', 'let as teik a nais FA-mi-li FO-to tu-GE-dar.', 'Capturing a festival memory.', 'Always say "take a photo" (not "get a photo" or "shoot a photo").'),
    s('family-39', 'Family Celebrations', 'Intermediate', 'Grandma’s homemade sweets are the highlight of every festival.', 'అమ్మమ్మ ఇంట్లో చేసే స్వీట్లు ప్రతి పండుగకు ప్రత్యేక ఆకర్షణ.', 'GRAND-maz HOM-meid sweets ar da HAI-lait of EV-ri FES-ti-val.', 'Appreciating elders during festivals.', 'Possessive apostrophe-s ("Grandma’s").'),
    s('family-40', 'Family Celebrations', 'Advanced', 'Festivals bring our entire family closer despite our busy lives.', 'మన బిజీ జీవితాలు ఉన్నా, పండుగలు మన కుటుంబమంతటినీ దగ్గర చేస్తాయి.', 'FES-ti-valz bring au-war en-TAI-yar FA-mi-li KLO-zar di-SPAIT au-war BI-zi laivz.', 'Reflecting on family values.', 'Plural of "life" is "lives".'),

    // Expressing Feelings (41-45)
    s('family-41', 'Expressing Feelings', 'Beginner', 'I miss home food a lot when I am in the hostel.', 'నేను హాస్టల్‌లో ఉన్నప్పుడు ఇంటి భోజనాన్ని చాలా మిస్ అవుతాను.', 'ai mis hom food a lot wen ai am in da HOS-tal.', 'Calling home from college.', '"Miss + noun" expresses longing for something.'),
    s('family-42', 'Expressing Feelings', 'Beginner', 'I feel so relaxed whenever I come back home.', 'నేను ఇంటికి వచ్చినప్పుడల్లా చాలా ప్రశాంతంగా అనిపిస్తుంది.', 'ai feel so ri-LAKST we-NE-var ai kam bak hom.', 'Expressing comfort at home.', '"Whenever" means every time that.'),
    s('family-43', 'Expressing Feelings', 'Intermediate', 'I am feeling a bit low today; can we talk for a while?', 'ఈరోజు నాకు కొంచెం బాధగా ఉంది; మనం కాసేపు మాట్లాడుకుందామా?', 'ai am FEE-ling a bit lo tu-DEI; kan wi tok for a wail?', 'Opening up to family.', '"Feeling a bit low" is a gentle way to say feeling sad.'),
    s('family-44', 'Expressing Feelings', 'Intermediate', 'I am really happy to see everyone smiling.', 'అందరూ నవ్వుతూ ఉండటం చూడటం నాకు చాలా సంతోషంగా ఉంది.', 'ai am RI-ya-li HA-pi tu see EV-ri-wan SMAI-ling.', 'At a happy family dinner.', '"See + object + verb-ing" describes observing an action.'),
    s('family-45', 'Expressing Feelings', 'Advanced', 'Knowing that my family believes in me gives me immense strength.', 'నా కుటుంబం నన్ను నమ్ముతోందనే విషయం నాకు అపారమైన బలాన్ని ఇస్తుంది.', 'NO-ing dat mai FA-mi-li bi-LEEVZ in mi givz mi i-MENS strength.', 'Expressing emotional support.', '"Believe in someone" means trust their ability.'),

    // Respectful Conversations (46-50)
    s('family-46', 'Respectful Conversations', 'Beginner', 'Please sit down, Uncle; I will bring you some water.', 'దయచేసి కూర్చోండి అంకుల్; నేను మీకు మంచినీళ్ళు తెస్తాను.', 'pleez sit daun, ANG-kal; ai wil bring yu sam WA-tar.', 'Welcoming an elder guest politely.', 'Modal "will" shows polite willingness.'),
    s('family-47', 'Respectful Conversations', 'Beginner', 'Good morning, Grandpa. How is your knee pain today?', 'శుభోదయం తాతయ్య. ఈరోజు మీ మోకాలి నొప్పి ఎలా ఉంది?', 'gud MOR-ning, GRAND-pa. hau iz yor nee pein tu-DEI?', 'Checking on grandparents.', 'Silent "k" in "knee" (pronounced "nee").'),
    s('family-48', 'Respectful Conversations', 'Intermediate', 'I apologize for raising my voice earlier; I should not have done that.', 'ఇందాక గట్టిగా మాట్లాడినందుకు క్షమించండి; నేను అలా చేయకూడదు.', 'ai a-PO-la-jaiz for REI-zing mai vois AR-li-yar; ai shud not hav dan dat.', 'Apologizing respectfully after an argument.', '"Should not have + past participle" expresses past regret.'),
    s('family-49', 'Respectful Conversations', 'Intermediate', 'Could you please guide me on how to handle this situation?', 'ఈ పరిస్థితిని ఎలా ఎదుర్కోవాలో దయచేసి నాకు మార్గనిర్దేశం చేయగలరా?', 'kud yu pleez gaid mi on hau tu HAN-dal dis si-choo-EI-shan?', 'Seeking wisdom from elders.', '"Guide me on + how to..." asks for advice respectfully.'),
    s('family-50', 'Respectful Conversations', 'Advanced', 'I deeply respect your perspective, even if we see it differently.', 'మనం దీన్ని వేరువేరుగా చూసినా, మీ అభిప్రాయాన్ని నేను ఎంతో గౌరవిస్తాను.', 'ai DEEP-li ri-SPEKT yor par-SPEK-tiv, EE-van if wi see it DI-fa-rent-li.', 'Disagreeing respectfully with elders.', '"Even if" introduces a contrast without disrespect.'),
  ],
  dialogues: [
    {
      title: 'Asking Permission for a College Trip',
      situation: 'Talking respectfully with your father',
      roleA: 'Son',
      roleB: 'Father',
      lines: [
        { speaker: 'A', en: 'Dad, is it okay if I join the college industrial tour next week?', te: 'నాన్నా, వచ్చే వారం కాలేజీ ఇండస్ట్రియల్ టూర్‌కు నేను వెళ్ళవచ్చా?' },
        { speaker: 'B', en: 'How many days is the trip, and which teachers are accompanying you?', te: 'ఆ టూర్ ఎన్ని రోజులు ఉంటుంది, ఏ ఉపాధ్యాయులు మీతో వస్తున్నారు?' },
        { speaker: 'A', en: 'It is a three-day trip to Chennai, and two professors are coming with us.', te: 'ఇది చెన్నైకి మూడు రోజుల టూర్, ఇద్దరు ప్రొఫెసర్లు మాతో వస్తున్నారు.' },
        { speaker: 'B', en: 'Alright, you can go. Just keep us updated every evening.', te: 'సరే, వెళ్ళవచ్చు. ప్రతి సాయంత్రం మాకు ఫోన్ చేసి చెబుతూ ఉండు.' },
      ],
    },
    {
      title: 'Helping Mother in the Kitchen',
      situation: 'Evening dinner preparation',
      roleA: 'Son',
      roleB: 'Mother',
      lines: [
        { speaker: 'A', en: 'Mom, let me help you chop the vegetables for dinner.', te: 'అమ్మా, రాత్రి భోజనానికి కూరగాయలు తరగడంలో నేను నీకు సహాయం చేస్తాను.' },
        { speaker: 'B', en: 'Thank you, dear! Could you also buy some milk on your way back tomorrow?', te: 'ధన్యవాదాలు బాబు! రేపు తిరిగి వచ్చేటప్పుడు కొంచెం పాలు కూడా తెస్తావా?' },
        { speaker: 'A', en: 'Sure, Mom! I will bring them before seven PM.', te: 'తప్పకుండా అమ్మా! ఏడు గంటలలోపే తీసుకొస్తాను.' },
      ],
    },
    {
      title: 'Sibling Banter at Home',
      situation: 'Brother and sister in the living room',
      roleA: 'Brother',
      roleB: 'Sister',
      lines: [
        { speaker: 'A', en: 'Hey, have you seen my phone charger?', te: 'హే, నా ఫోన్ ఛార్జర్ చూశావా?' },
        { speaker: 'B', en: 'Yes, it is on the study table. Also, please iron my uniform if you are free.', te: 'అవును, స్టడీ టేబుల్ మీద ఉంది. అలాగే ఖాళీగా ఉంటే నా యూనిఫాం ఐరన్ చెయ్.' },
        { speaker: 'A', en: 'Okay, I will! Even though we fight sometimes, I always have your back.', te: 'సరే చేస్తాను! మనం అప్పుడప్పుడు గొడవపడినా, నేను ఎప్పుడూ నీకు అండగా ఉంటాను.' },
      ],
    },
    {
      title: 'Hostel Phone Call to Parents',
      situation: 'Sharing exam news with parents',
      roleA: 'Student',
      roleB: 'Mother',
      lines: [
        { speaker: 'A', en: 'Hello Mom! I reached the hostel safely an hour ago.', te: 'హలో అమ్మా! నేను ఒక గంట క్రితమే సురక్షితంగా హాస్టల్‌కు చేరుకున్నాను.' },
        { speaker: 'B', en: 'That is good! Did you eat dinner on time?', te: 'మంచిది! సమయానికి భోజనం చేశావా?' },
        { speaker: 'A', en: 'Yes, I already ate. Also, I got good marks in my internal exams today!', te: 'అవును, తిన్నాను. అలాగే ఈరోజు నా ఇంటర్నల్ పరీక్షల్లో మంచి మార్కులు వచ్చాయి!' },
        { speaker: 'B', en: 'We are so proud of you! Take care of your health.', te: 'నీ గురించి మాకు చాలా గర్వంగా ఉంది! ఆరోగ్యం జాగ్రత్తగా చూసుకో.' },
      ],
    },
    {
      title: 'Planning a Family Festival',
      situation: 'Sankranti preparation with family',
      roleA: 'Daughter',
      roleB: 'Grandpa',
      lines: [
        { speaker: 'A', en: 'Happy Sankranti, Grandpa! How is your knee pain today?', te: 'సంక్రాంతి శుభాకాంక్షలు తాతయ్య! ఈరోజు మీ మోకాలి నొప్పి ఎలా ఉంది?' },
        { speaker: 'B', en: 'Much better today! All our relatives are coming over this weekend.', te: 'ఈరోజు చాలా బాగుంది! ఈ వారాంతంలో మన బంధువులందరూ ఇంటికి వస్తున్నారు.' },
        { speaker: 'A', en: 'Let us decorate the house with flowers and take a nice family photo together!', te: 'ఇంటిని పూలతో అలంకరించి అందరం కలిసి ఒక మంచి ఫ్యామిలీ ఫోటో దిగుదాం!' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Permission', te: 'అనుమతి', pronunciation: 'par-MI-shan', example: 'Ask your parents for permission.' },
    { word: 'Chores', te: 'ఇంటి పనులు', pronunciation: 'chorz', example: 'We share household chores.' },
    { word: 'Advice', te: 'సలహా', pronunciation: 'ad-VAIS', example: 'I need your advice.' },
    { word: 'Sacrifice', te: 'త్యాగం', pronunciation: 'SA-kri-fais', example: 'Parents make many sacrifices.' },
    { word: 'Compromise', te: 'రాజీ / ఒప్పందం', pronunciation: 'KOM-pra-maiz', example: 'Let us reach a compromise.' },
    { word: 'Skip', te: 'మానేయడం / వదిలేయడం', pronunciation: 'skip', example: 'Do not skip breakfast.' },
    { word: 'Proud', te: 'గర్వంగా', pronunciation: 'praud', example: 'I will make you proud.' },
    { word: 'Relatives', te: 'బంధువులు', pronunciation: 'RE-la-tivz', example: 'Our relatives are visiting us.' },
    { word: 'Perspective', te: 'దృక్కోణం / అభిప్రాయం', pronunciation: 'par-SPEK-tiv', example: 'I respect your perspective.' },
    { word: 'Immense', te: 'అపారమైన', pronunciation: 'i-MENS', example: 'Family gives immense strength.' },
  ],
  quiz: [
    {
      question: 'Choose the grammatically correct sentence:',
      options: ['I need some advices from you.', 'I need some advice from you.', 'I need an advice from you.', 'I need many advices.'],
      correctIndex: 1,
      explanation: '"Advice" is uncountable in English, so use "some advice" or "a piece of advice".',
    },
    {
      question: 'Which sentence is correct?',
      options: ['Do not tell to Mom about this.', 'Do not tell Mom about this.', 'Do not say Mom about this.', 'Do not tell at Mom.'],
      correctIndex: 1,
      explanation: '"Tell" is followed directly by the person ("tell Mom") without "to".',
    },
    {
      question: 'What does "I always have your back" mean?',
      options: ['I stand behind you', 'I always support and protect you', 'I am angry with you', 'I forgot your bag'],
      correctIndex: 1,
      explanation: '"Have someone’s back" is an idiom meaning to support them.',
    },
    {
      question: 'Choose the correct collocation for photos:',
      options: ['Let us get a photo.', 'Let us take a photo.', 'Let us make a photo.', 'Let us do a photo.'],
      correctIndex: 1,
      explanation: 'Always say "take a photo".',
    },
    {
      question: 'How is "knee" pronounced?',
      options: ['ka-nee', 'nee', 'nai', 'kee'],
      correctIndex: 1,
      explanation: 'The "k" in "knee" is silent, so it is pronounced "nee".',
    },
  ],
};
