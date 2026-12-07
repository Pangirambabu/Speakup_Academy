// Categories 9 & 10: Interview Conversations (50) and Professional Communication (50)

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

export const INTERVIEW_CONVERSATIONS_CATEGORY = {
  id: 'interview-conversations',
  name: 'Interview Conversations',
  badge: 'Career & Jobs',
  description:
    'Crack HR and technical interviews with confident self-introductions, project explanations, strengths, and salary discussions.',
  sentences: [
    // Self Introduction (1-4)
    s('int-01', 'Self Introduction', 'Beginner', 'Good morning, sir. Thank you for giving me this opportunity.', 'శుభోదయం సార్. నాకు ఈ అవకాశం ఇచ్చినందుకు ధన్యవాదాలు.', 'gud MOR-ning, sar. thank yu for GI-ving mi dis o-par-TYOO-ni-ti.', 'Opening your interview.', 'Gerund "giving" follows preposition "for".'),
    s('int-02', 'Self Introduction', 'Beginner', 'My name is Sai Teja, and I am a fresh Computer Science graduate.', 'నా పేరు సాయి తేజ, నేను కంప్యూటర్ సైన్స్ ఫ్రెష్ గ్రాడ్యుయేట్‌ని.', 'mai NEIM iz sai TEI-ja, and ai am a fresh kam-PYOO-tar sains GRA-joo-at.', 'Stating your name and qualification.', 'Always say "My name is..." (never "Myself...").'),
    s('int-03', 'Self Introduction', 'Intermediate', 'I completed my B.Tech in 2026 with a CGPA of 8.4.', 'నేను 2026లో 8.4 CGPA తో నా బి.టెక్ పూర్తి చేశాను.', 'ai kam-PLEE-ted mai bee-tek in 2026 with a see-jee-pee-ei of 8.4.', 'Sharing academic score.', 'Use simple past "completed" with a past year.'),
    s('int-04', 'Self Introduction', 'Intermediate', 'Apart from academics, I enjoy building responsive web applications.', 'చదువుతో పాటు, రెస్పాన్సివ్ వెబ్ అప్లికేషన్లు నిర్మించడం నాకు చాలా ఇష్టం.', 'a-PART fram a-ka-DE-miks, ai en-JOI BIL-ding ri-SPON-siv web ap-li-KEI-shanz.', 'Adding relevant interests.', '"Enjoy + verb-ing" (enjoy building).'),

    // Tell Me About Yourself (5-8)
    s('int-05', 'Tell Me About Yourself', 'Beginner', 'I am a quick learner with a strong interest in frontend development.', 'నేను త్వరగా నేర్చుకునే వ్యక్తిని మరియు ఫ్రంట్‌ఎండ్ డెవలప్‌మెంట్‌పై నాకు బలమైన ఆసక్తి ఉంది.', 'ai am a kwik LAR-nar with a strong IN-trest in FRANT-end de-VE-lap-ment.', 'Summarizing your profile.', 'Use "interest in + noun".'),
    s('int-06', 'Tell Me About Yourself', 'Intermediate', 'During my final year, I led a three-member team for our capstone project.', 'నా చివరి సంవత్సరంలో, మా క్యాప్‌స్టోన్ ప్రాజెక్ట్ కోసం ముగ్గురు సభ్యుల టీమ్‌కు నేను నాయకత్వం వహించాను.', 'DYOO-ring mai FAI-nal yir, ai led a three-MEM-bar teem for au-war KAP-ston PRO-jekt.', 'Highlighting leadership.', '"Led" is the past tense of "lead" (pronounced "led").'),
    s('int-07', 'Tell Me About Yourself', 'Intermediate', 'I also completed a two-month internship where I worked on React UI.', 'నేను రెండు నెలల ఇంటర్న్‌షిప్ కూడా పూర్తి చేశాను, అక్కడ React UI పై పనిచేశాను.', 'ai OL-so kam-PLEE-ted a too-manth IN-tarn-ship wer ai warkt on ree-AKT yoo-ai.', 'Mentioning practical experience.', 'Hyphenated "two-month" stays singular before a noun.'),
    s('int-08', 'Tell Me About Yourself', 'Advanced', 'I combine technical problem-solving with clear team communication.', 'నేను టెక్నికల్ సమస్యల పరిష్కారాన్ని స్పష్టమైన టీమ్ కమ్యూనికేషన్‌తో కలిపి పనిచేస్తాను.', 'ai kam-BAIN TEK-ni-kal PROB-lem-SOL-ving with klir teem ka-myoo-ni-KEI-shan.', 'Strong closing summary.', '"Combine X with Y" shows balanced skills.'),

    // Educational Background (9-12)
    s('int-09', 'Educational Background', 'Beginner', 'I did my schooling in Tirupati and intermediate in Vijayawada.', 'నేను తిరుపతిలో స్కూలింగ్ మరియు విజయవాడలో ఇంటర్మీడియట్ పూర్తి చేశాను.', 'ai did mai SKOO-ling in ti-ru-PA-ti and in-tar-MEE-di-yat in vi-ja-ya-WA-da.', 'Explaining your education timeline.', 'Keep educational history brief unless asked.'),
    s('int-10', 'Educational Background', 'Intermediate', 'My core coursework covered data structures, databases, and web technologies.', 'నా ప్రధాన కోర్సులో డేటా స్ట్రక్చర్స్, డేటాబేసెస్ మరియు వెబ్ టెక్నాలజీలు ఉన్నాయి.', 'mai kor KORS-wark KA-vard DEI-ta STRAK-charz, DEI-ta-bei-sez, and web tek-NO-la-jeez.', 'Connecting subjects to the job.', 'Past simple "covered" lists completed subjects.'),
    s('int-11', 'Educational Background', 'Intermediate', 'I actively participated in coding contests and technical symposiums.', 'నేను కోడింగ్ పోటీలు మరియు టెక్నికల్ సింపోజియంలలో చురుకుగా పాల్గొన్నాను.', 'ai AK-tiv-li par-TI-si-pei-ted in KO-ding KON-tests.', 'Showing extra-curricular initiative.', 'Adverb "actively" modifies "participated".'),
    s('int-12', 'Educational Background', 'Advanced', 'My academic foundation equipped me to learn new frameworks rapidly.', 'నా విద్యా పునాది కొత్త ఫ్రేమ్‌వర్క్‌లను వేగంగా నేర్చుకోవడానికి నన్ను సిద్ధం చేసింది.', 'mai a-ka-DE-mik faun-DEI-shan i-KWIPT mi tu larn nyoo FREIM-warks RA-pid-li.', 'Connecting education to job readiness.', '"Equipped me to + base verb".'),

    // Strengths and Weaknesses (13-16)
    s('int-13', 'Strengths and Weaknesses', 'Beginner', 'My biggest strength is consistency and staying calm under pressure.', 'స్థిరత్వం మరియు ఒత్తిడిలోనూ ప్రశాంతంగా ఉండటం నా అతిపెద్ద బలం.', 'mai BI-gest strength iz kan-SIS-ten-si and STEI-ing kam AN-dar PRE-shar.', 'Answering "What is your strength?".', 'Silent "l" in "calm" (pronounced "kam").'),
    s('int-14', 'Strengths and Weaknesses', 'Intermediate', 'I am detail-oriented and always double-check my work before submission.', 'నేను ప్రతి చిన్న విషయాన్ని గమనిస్తాను మరియు సమర్పించే ముందు పనిని మరోసారి తనిఖీ చేస్తాను.', 'ai am DEE-teil-O-ri-en-ted and OL-weiz DA-bal-chek mai wark.', 'Giving evidence for a strength.', 'Compound adjective "detail-oriented".'),
    s('int-15', 'Strengths and Weaknesses', 'Intermediate', 'Earlier I used to hesitate while speaking, so I now practice English daily.', 'గతంలో మాట్లాడేటప్పుడు నేను సంకోచించేవాడిని, అందుకే ఇప్పుడు ప్రతిరోజూ ఇంగ్లీష్ సాధన చేస్తున్నాను.', 'AR-li-yar ai yoozd tu HE-zi-teit wail SPEE-king, so ai nau PRAK-tis ING-lish DEI-li.', 'Honest weakness + improvement plan.', '"Used to + base verb" describes a past habit you changed.'),
    s('int-16', 'Strengths and Weaknesses', 'Advanced', 'Sometimes I spend extra time perfecting minor UI details, so I set strict timers.', 'కొన్నిసార్లు చిన్న UI వివరాలను మెరుగుపరచడానికి ఎక్కువ సమయం తీసుకుంటాను, అందుకే టైమర్ పెట్టుకుంటాను.', 'SAM-taimz ai spend EKS-tra taim par-FEK-ting MAI-nar yoo-ai DEE-teilz.', 'Professional weakness answer.', 'Always pair a weakness with how you manage it.'),

    // Why Should We Hire You? (17-20)
    s('int-17', 'Why Should We Hire You?', 'Intermediate', 'I bring strong fundamentals, a positive attitude, and eagerness to learn.', 'నేను బలమైన ప్రాథమిక జ్ఞానం, సానుకూల దృక్పథం మరియు నేర్చుకోవాలనే తపనను తీసుకువస్తాను.', 'ai bring strong fan-da-MEN-talz, a PO-zi-tiv A-ti-tyood, and EE-gar-nes tu larn.', 'Highlighting value as a fresher.', 'Parallel nouns: fundamentals, attitude, eagerness.'),
    s('int-18', 'Why Should We Hire You?', 'Intermediate', 'I adapt quickly to new tools and take full ownership of my tasks.', 'నేను కొత్త టూల్స్‌కు త్వరగా అలవాటు పడతాను మరియు నా పనులకు పూర్తి బాధ్యత తీసుకుంటాను.', 'ai a-DAPT KWIK-li tu nyoo toolz and teik ful O-nar-ship of mai tasks.', 'Showing reliability.', '"Take ownership of" means take full responsibility.'),
    s('int-19', 'Why Should We Hire You?', 'Advanced', 'My hands-on project experience aligns directly with the skills this role requires.', 'నా ప్రాజెక్ట్ అనుభవం ఈ ఉద్యోగానికి అవసరమైన నైపుణ్యాలకు సరిగ్గా సరిపోతుంది.', 'mai handz-on PRO-jekt eks-PI-ri-yans a-LAINZ dai-REKT-li with da skilz.', 'Matching your profile to the job.', '"Aligns with" means matches closely.'),
    s('int-20', 'Why Should We Hire You?', 'Advanced', 'Given the chance, I will prove my value through consistent performance.', 'అవకాశం ఇస్తే, నిరంతర పనితీరు ద్వారా నా విలువను నిరూపిస్తాను.', 'GI-van da chans, ai wil proov mai VA-lyoo throo kan-SIS-tent par-FOR-mans.', 'Confident closing statement.', 'Past participle clause "Given the chance" = "If I am given...".'),

    // What Are Your Career Goals? (21-24)
    s('int-21', 'What Are Your Career Goals?', 'Beginner', 'My short-term goal is to join a reputed company and master my role.', 'ఒక మంచి కంపెనీలో చేరి నా ఉద్యోగ బాధ్యతలపై పూర్తి పట్టు సాధించడం నా స్వల్పకాలిక లక్ష్యం.', 'mai short-tarm gol iz tu join a ri-PYOO-ted KAM-pa-ni and MAS-tar mai rol.', 'Sharing short-term goal.', '"Short-term" vs "long-term".'),
    s('int-22', 'What Are Your Career Goals?', 'Intermediate', 'In the long run, I aim to grow into a senior technical lead.', 'దీర్ఘకాలంలో, సీనియర్ టెక్నికల్ లీడ్‌గా ఎదగాలని నేను లక్ష్యంగా పెట్టుకున్నాను.', 'in da long ran, ai eim tu gro in-tu a SEE-ni-yar TEK-ni-kal leed.', 'Sharing long-term ambition.', '"In the long run" means over several years.'),
    s('int-23', 'What Are Your Career Goals?', 'Intermediate', 'I want to build products that make daily life easier for millions of users.', 'లక్షలాది మంది వినియోగదారుల రోజువారీ జీవితాన్ని సులభతరం చేసే ఉత్పత్తులను నిర్మించాలనుకుంటున్నాను.', 'ai wont tu bild PRO-dakts dat meik DEI-li laif EE-zi-yar for MIL-yanz.', 'Purpose-driven career goal.', 'Relative pronoun "that" connects to "products".'),
    s('int-24', 'What Are Your Career Goals?', 'Advanced', 'I see myself growing alongside your organization over the next five years.', 'వచ్చే ఐదేళ్ళలో మీ సంస్థతో పాటు నేను కూడా ఎదుగుతానని భావిస్తున్నాను.', 'ai see mai-SELF GRO-ing a-LONG-said yor or-ga-nai-ZEI-shan.', 'Showing commitment to the company.', '"See myself + verb-ing" expresses future vision.'),

    // Explaining Projects (25-29)
    s('int-25', 'Explaining Projects', 'Beginner', 'My final-year project is an English learning platform for students.', 'నా ఫైనల్-ఇయర్ ప్రాజెక్ట్ విద్యార్థుల కోసం ఒక ఇంగ్లీష్ లెర్నింగ్ ప్లాట్‌ఫారమ్.', 'mai FAI-nal-yir PRO-jekt iz an ING-lish LAR-ning PLAT-form.', 'Introducing your project clearly.', 'Use "an" before vowel sound "English".'),
    s('int-26', 'Explaining Projects', 'Intermediate', 'I built the frontend using React, Tailwind CSS, and Chart.js.', 'నేను React, Tailwind CSS మరియు Chart.js ఉపయోగించి ఫ్రంట్‌ఎండ్ నిర్మించాను.', 'ai bilt da FRANT-end YOO-zing ree-AKT, TEIL-wind see-es-es, and chart-jei-es.', 'Listing your tech stack.', 'Participle "using" introduces the tools.'),
    s('int-27', 'Explaining Projects', 'Intermediate', 'My specific role was designing responsive layouts and integrating speech APIs.', 'రెస్పాన్సివ్ లేఅవుట్‌లను డిజైన్ చేయడం మరియు స్పీచ్ API లను అనుసంధానించడం నా ప్రత్యేక బాధ్యత.', 'mai spi-SI-fik rol waz di-ZAI-ning ri-SPON-siv LEI-auts.', 'Clarifying individual contribution.', 'Gerunds "designing" and "integrating" describe your role.'),
    s('int-28', 'Explaining Projects', 'Advanced', 'The main challenge we faced was handling browser compatibility, which we solved through fallbacks.', 'మేము ఎదుర్కొన్న ప్రధాన సవాలు బ్రౌజర్ అనుకూలత, దాన్ని ఫాల్‌బ్యాక్‌ల ద్వారా పరిష్కరించాము.', 'da mein CHA-lenj wi feist waz HAN-dling BRAU-zar kam-pa-ti-BI-li-ti.', 'Explaining problem-solving.', '"Which" refers back to the whole previous clause.'),
    s('int-29', 'Explaining Projects', 'Advanced', 'Testing with twenty classmates helped us reduce navigation clicks by half.', 'ఇరవై మంది క్లాస్‌మేట్స్‌తో పరీక్షించడం వల్ల నావిగేషన్ క్లిక్‌లను సగానికి తగ్గించగలిగాము.', 'TES-ting with TWEN-ti KLAS-meits helpt as ri-DYOOS na-vi-GEI-shan kliks bai haf.', 'Showing measurable impact.', '"Reduce X by half" shows clear results.'),

    // Technical Interview Questions (30-34)
    s('int-30', 'Technical Interview Questions', 'Beginner', 'Could you please repeat the question so I answer accurately?', 'నేను సరిగ్గా సమాధానం చెప్పడానికి దయచేసి ప్రశ్నను మళ్ళీ చెప్పగలరా?', 'kud yu pleez ri-PEET da KWES-chan so ai AN-sar AK-yu-rat-li?', 'When you did not hear clearly.', 'Better to clarify than guess the wrong question.'),
    s('int-31', 'Technical Interview Questions', 'Intermediate', 'Let me think aloud for a moment while I trace this logic.', 'ఈ లాజిక్‌ను ట్రేస్ చేసేలోపు నన్ను ఒక్క క్షణం ఆలోచించనివ్వండి.', 'let mi thingk a-LAUD for a MO-ment wail ai treis dis LO-jik.', 'During live coding.', '"Think aloud" means explain your thought process as you solve.'),
    s('int-32', 'Technical Interview Questions', 'Intermediate', 'In simple terms, state represents data that changes over time in a component.', 'సరళంగా చెప్పాలంటే, స్టేట్ అనేది ఒక కాంపోనెంట్‌లో కాలక్రమేణా మారే డేటాను సూచిస్తుంది.', 'in SIM-pal tarmz, steit re-pri-ZENTS DEI-ta dat CHEIN-jez O-var taim.', 'Defining a technical concept cleanly.', '"In simple terms" makes definitions easy to follow.'),
    s('int-33', 'Technical Interview Questions', 'Advanced', 'I have not used that specific tool yet, but I can learn it quickly based on my experience with React.', 'నేను ఆ ప్రత్యేక టూల్‌ను ఇంకా ఉపయోగించలేదు, కానీ React అనుభవంతో త్వరగా నేర్చుకోగలను.', 'ai hav not yoozd dat spi-SI-fik tool yet, bat ai kan larn it KWIK-li.', 'Honest answer when you do not know a tool.', 'Never bluff; show readiness to learn.'),
    s('int-34', 'Technical Interview Questions', 'Advanced', 'To optimize performance, we can use memoization and lazy loading.', 'పనితీరును మెరుగుపరచడానికి, మనం మెమోయిజేషన్ మరియు లేజీ లోడింగ్ ఉపయోగించవచ్చు.', 'tu OP-ti-maiz par-FOR-mans, wi kan yooz me-mo-i-ZEI-shan and LEI-zi LO-ding.', 'Discussing optimization.', 'Infinitive of purpose "To optimize...".'),

    // HR Interview Questions (35-38)
    s('int-35', 'HR Interview Questions', 'Beginner', 'Yes, I am comfortable relocating to Hyderabad or Bengaluru.', 'అవును, నేను హైదరాబాద్ లేదా బెంగళూరుకు మారడానికి సిద్ధంగా ఉన్నాను.', 'yes, ai am KAM-far-ta-bal ree-lo-KEI-ting tu HAI-da-ra-bad.', 'Answering relocation question.', '"Comfortable + verb-ing" (comfortable relocating).'),
    s('int-36', 'HR Interview Questions', 'Intermediate', 'I prefer an environment where teamwork and continuous learning are valued.', 'టీమ్‌వర్క్ మరియు నిరంతర అభ్యాసానికి విలువ ఇచ్చే వాతావరణాన్ని నేను ఇష్టపడతాను.', 'ai pri-FAR an en-VAI-ran-ment wer TEEM-wark and kan-TI-nyu-was LAR-ning ar VA-lyood.', 'Answering "What work culture do you prefer?".', 'Relative adverb "where" describes "environment".'),
    s('int-37', 'HR Interview Questions', 'Intermediate', 'I handle tight deadlines by breaking work into small milestones.', 'పనిని చిన్న మైలురాళ్ళుగా విభజించడం ద్వారా నేను కఠిన గడువులను సమర్థవంతంగా నిర్వహిస్తాను.', 'ai HAN-dal tait DED-lainz bai BREI-king wark in-tu smol MAIL-stonz.', 'Answering "How do you handle pressure?".', '"By + verb-ing" explains your method.'),
    s('int-38', 'HR Interview Questions', 'Advanced', 'Integrity and accountability are the two values I never compromise on.', 'నిజాయితీ మరియు జవాబుదారీతనం అనేవి నేను ఎప్పుడూ రాజీపడని రెండు విలువలు.', 'in-TE-gri-ti and a-kaun-ta-BI-li-ti ar da too VA-lyooz ai NE-var KOM-pra-maiz on.', 'Values-based HR question.', 'Plural subjects joined by "and" take "are".'),

    // Salary Expectations (39-42)
    s('int-39', 'Salary Expectations', 'Beginner', 'As a fresher, my main priority is learning and gaining experience.', 'ఫ్రెషర్‌గా, నా ప్రధాన ప్రాధాన్యత నేర్చుకోవడం మరియు అనుభవం సంపాదించడం.', 'az a FRE-shar, mai mein prai-O-ri-ti iz LAR-ning and GEI-ning eks-PI-ri-yans.', 'Fresher salary answer.', '"As a + role" introduces your perspective.'),
    s('int-40', 'Salary Expectations', 'Intermediate', 'I am open to a package that aligns with your company standards.', 'మీ కంపెనీ ప్రమాణాలకు అనుగుణంగా ఉండే ప్యాకేజీకి నేను సిద్ధంగా ఉన్నాను.', 'ai am O-pan tu a PA-kej dat a-LAINZ with yor KAM-pa-ni STAN-dardz.', 'Polite, flexible salary response.', '"Open to + noun" means willing to accept.'),
    s('int-41', 'Salary Expectations', 'Intermediate', 'Based on my skills and market standards, I expect around four to five LPA.', 'నా నైపుణ్యాలు మరియు మార్కెట్ ప్రమాణాల ఆధారంగా, నేను నాలుగు నుండి ఐదు లక్షల ప్యాకేజీ ఆశిస్తున్నాను.', 'beist on mai skilz and MAR-ket STAN-dardz, ai eks-PEKT a-RAUND for tu faiv el-pee-ei.', 'Giving a realistic range.', '"Based on..." is always followed by a comma.'),
    s('int-42', 'Salary Expectations', 'Advanced', 'Could you share the complete compensation structure, including benefits?', 'ప్రయోజనాలతో సహా పూర్తి వేతన వివరాలను మీరు పంచుకోగలరా?', 'kud yu sher da kam-PLEET kom-pen-SEI-shan STRAK-char, in-KLOO-ding BE-ni-fits?', 'At the final offer stage.', '"Compensation structure" is the formal HR term for salary + benefits.'),

    // Asking Questions to Interviewers (43-46)
    s('int-43', 'Asking Questions to Interviewers', 'Beginner', 'What does a typical day look like for someone in this role?', 'ఈ ఉద్యోగంలో ఉన్నవారి సాధారణ రోజువారీ పని ఎలా ఉంటుంది?', 'wat daz a TI-pi-kal dei luk laik for SAM-wan in dis rol?', 'Smart question at the end of an interview.', '"Look like" asks for a description.'),
    s('int-44', 'Asking Questions to Interviewers', 'Intermediate', 'What skills or tools should I focus on before joining?', 'చేరడానికి ముందు నేను ఏ నైపుణ్యాలు లేదా టూల్స్‌పై దృష్టి పెట్టాలి?', 'wat skilz or toolz shud ai FO-kas on bi-FOR JOI-ning?', 'Showing eagerness to prepare.', '"Focus on" keeps "on" before "before joining".'),
    s('int-45', 'Asking Questions to Interviewers', 'Intermediate', 'How is performance evaluated during the first six months?', 'మొదటి ఆరు నెలల్లో పనితీరును ఎలా అంచనా వేస్తారు?', 'hau iz par-FOR-mans i-VA-lyu-ei-ted DYOO-ring da furst siks manths?', 'Understanding expectations.', 'Passive "is ... evaluated" focuses on the process.'),
    s('int-46', 'Asking Questions to Interviewers', 'Advanced', 'What are the biggest goals the team aims to achieve this year?', 'ఈ సంవత్సరం టీమ్ సాధించాలని లక్ష్యంగా పెట్టుకున్న అతిపెద్ద లక్ష్యాలు ఏమిటి?', 'wat ar da BI-gest golz da teem eimz tu a-CHEEV dis yir?', 'Thoughtful question for senior interviewers.', '"Aim to + base verb".'),

    // Thanking the Interviewer (47-50)
    s('int-47', 'Thanking the Interviewer', 'Beginner', 'Thank you very much for your time today, sir.', 'ఈరోజు మీ విలువైన సమయాన్ని ఇచ్చినందుకు చాలా ధన్యవాదాలు సార్.', 'thank yu VE-ri mach for yor taim tu-DEI, sar.', 'Polite goodbye after interview.', 'Simple, warm, and respectful.'),
    s('int-48', 'Thanking the Interviewer', 'Intermediate', 'It was a pleasure speaking with you and learning about the team.', 'మీతో మాట్లాడటం మరియు టీమ్ గురించి తెలుసుకోవడం నాకు చాలా ఆనందంగా ఉంది.', 'it waz a PLE-zhar SPEE-king with yu and LAR-ning a-BAUT da teem.', 'Warm closing remark.', '"It was a pleasure + verb-ing".'),
    s('int-49', 'Thanking the Interviewer', 'Intermediate', 'I look forward to hearing the next steps from your team.', 'మీ టీమ్ నుండి తదుపరి వివరాలను వినడానికి నేను ఆసక్తిగా ఎదురుచూస్తున్నాను.', 'ai luk FOR-ward tu HI-ring da nekst steps fram yor teem.', 'Polite follow-up closing.', '"Look forward to + verb-ing" (hearing).'),
    s('int-50', 'Thanking the Interviewer', 'Advanced', 'Thank you for the insightful conversation; I am genuinely excited about this role.', 'లోతైన సంభాషణకు ధన్యవాదాలు; ఈ ఉద్యోగంపై నేను నిజంగా ఎంతో ఉత్సాహంగా ఉన్నాను.', 'thank yu for di in-SAIT-ful kon-var-SEI-shan; ai am JEN-yu-in-li ek-SAI-ted.', 'Memorable final impression.', '"Insightful" means thoughtful and informative.'),
  ],
  dialogues: [
    {
      title: 'HR Opening: Tell Me About Yourself',
      situation: 'Fresher job interview opening',
      roleA: 'Interviewer',
      roleB: 'Candidate',
      lines: [
        { speaker: 'A', en: 'Good morning! Please have a seat and tell me a little about yourself.', te: 'శుభోదయం! దయచేసి కూర్చోండి, మీ గురించి కొంచెం చెప్పండి.' },
        { speaker: 'B', en: 'Good morning, madam. Thank you for this opportunity. My name is Sai Teja, and I am a fresh Computer Science graduate from Vijayawada.', te: 'శుభోదయం మేడమ్. ఈ అవకాశం ఇచ్చినందుకు ధన్యవాదాలు. నా పేరు సాయి తేజ, నేను విజయవాడ నుండి కంప్యూటర్ సైన్స్ గ్రాడ్యుయేట్‌ని.' },
        { speaker: 'A', en: 'Great! What was your role in your final-year project?', te: 'బాగుంది! మీ ఫైనల్-ఇయర్ ప్రాజెక్ట్‌లో మీ పాత్ర ఏమిటి?' },
        { speaker: 'B', en: 'I led a three-member team and built the responsive frontend using React and Tailwind CSS.', te: 'నేను ముగ్గురు సభ్యుల టీమ్‌కు నాయకత్వం వహించి React మరియు Tailwind CSS తో రెస్పాన్సివ్ ఫ్రంట్‌ఎండ్ నిర్మించాను.' },
      ],
    },
    {
      title: 'Closing Questions & Thank You',
      situation: 'Wrapping up the interview confidently',
      roleA: 'Interviewer',
      roleB: 'Candidate',
      lines: [
        { speaker: 'A', en: 'Do you have any questions for us before we finish?', te: 'ముగించే ముందు మీరు మమ్మల్ని ఏవైనా ప్రశ్నలు అడగాలనుకుంటున్నారా?' },
        { speaker: 'B', en: 'Yes, what skills or tools should I focus on before joining?', te: 'అవును, చేరడానికి ముందు నేను ఏ నైపుణ్యాలు లేదా టూల్స్‌పై దృష్టి పెట్టాలి?' },
        { speaker: 'A', en: 'Just keep practicing React and clear communication. We will get back to you soon.', te: 'React మరియు స్పష్టమైన కమ్యూనికేషన్ సాధన చేస్తూ ఉండండి. మేము త్వరలోనే మీకు తెలియజేస్తాము.' },
        { speaker: 'B', en: 'Thank you very much for your time today. I look forward to hearing from you.', te: 'ఈరోజు మీ సమయాన్ని ఇచ్చినందుకు చాలా ధన్యవాదాలు. మీ నుండి సమాచారం కోసం ఎదురుచూస్తున్నాను.' },
      ],
    },
    {
      title: 'Strengths, Weaknesses & Hiring Pitch',
      situation: 'HR round personality questions',
      roleA: 'HR Manager',
      roleB: 'Candidate',
      lines: [
        { speaker: 'A', en: 'What is your biggest strength, and one area you are improving?', te: 'మీ అతిపెద్ద బలం ఏమిటి, మరియు మీరు మెరుగుపరుచుకుంటున్న ఒక అంశం ఏమిటి?' },
        { speaker: 'B', en: 'My biggest strength is consistency and staying calm under pressure. Earlier I used to hesitate while speaking, so I now practice English daily.', te: 'స్థిరత్వం మరియు ఒత్తిడిలోనూ ప్రశాంతంగా ఉండటం నా బలం. గతంలో మాట్లాడేటప్పుడు సంకోచించేవాడిని, అందుకే ఇప్పుడు ప్రతిరోజూ ఇంగ్లీష్ సాధన చేస్తున్నాను.' },
        { speaker: 'A', en: 'Why should we hire you over other freshers?', te: 'ఇతర ఫ్రెషర్ల కంటే మిమ్మల్ని మేము ఎందుకు తీసుకోవాలి?' },
        { speaker: 'B', en: 'I bring strong fundamentals, a positive attitude, and take full ownership of my tasks.', te: 'నేను బలమైన ప్రాథమిక జ్ఞానం, సానుకూల దృక్పథం తీసుకువస్తాను మరియు నా పనులకు పూర్తి బాధ్యత వహిస్తాను.' },
      ],
    },
    {
      title: 'Technical Project Deep-Dive',
      situation: 'Explaining challenges & optimization',
      roleA: 'Tech Lead',
      roleB: 'Candidate',
      lines: [
        { speaker: 'A', en: 'What was the main challenge you faced in your project?', te: 'మీ ప్రాజెక్ట్‌లో మీరు ఎదుర్కొన్న ప్రధాన సవాలు ఏమిటి?' },
        { speaker: 'B', en: 'The main challenge was browser compatibility for voice features, which we solved through clean fallbacks.', te: 'వాయిస్ ఫీచర్లకు బ్రౌజర్ అనుకూలత ప్రధాన సవాలు, దాన్ని మేము ఫాల్‌బ్యాక్‌ల ద్వారా పరిష్కరించాము.' },
        { speaker: 'A', en: 'Nice! How would you optimize performance as the app grows?', te: 'బాగుంది! యాప్ పెరిగేకొద్దీ పనితీరును ఎలా మెరుగుపరుస్తారు?' },
        { speaker: 'B', en: 'We can use lazy loading and memoization to keep the UI fast.', te: 'UI వేగంగా ఉండటానికి మనం లేజీ లోడింగ్ మరియు మెమోయిజేషన్ ఉపయోగించవచ్చు.' },
      ],
    },
    {
      title: 'Relocation & Salary Discussion',
      situation: 'Final HR negotiation',
      roleA: 'HR',
      roleB: 'Candidate',
      lines: [
        { speaker: 'A', en: 'Are you comfortable relocating to Hyderabad or Bengaluru?', te: 'మీరు హైదరాబాద్ లేదా బెంగళూరుకు మారడానికి సిద్ధంగా ఉన్నారా?' },
        { speaker: 'B', en: 'Yes, I am comfortable relocating anywhere based on project needs.', te: 'అవును, ప్రాజెక్ట్ అవసరాలను బట్టి ఎక్కడికైనా మారడానికి నేను సిద్ధంగా ఉన్నాను.' },
        { speaker: 'A', en: 'And what are your salary expectations?', te: 'మరియు మీ జీతం అంచనాలు ఏమిటి?' },
        { speaker: 'B', en: 'As a fresher, my main priority is learning, and I am open to a package that aligns with your company standards.', te: 'ఫ్రెషర్‌గా నేర్చుకోవడమే నా ప్రధాన ప్రాధాన్యత, మీ కంపెనీ ప్రమాణాలకు అనుగుణంగా ఉండే ప్యాకేజీకి నేను సిద్ధంగా ఉన్నాను.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Opportunity', te: 'అవకాశం', pronunciation: 'o-par-TYOO-ni-ti', example: 'Thank you for this opportunity.' },
    { word: 'Consistency', te: 'స్థిరత్వం / నిలకడ', pronunciation: 'kan-SIS-ten-si', example: 'Consistency is my biggest strength.' },
    { word: 'Ownership', te: 'బాధ్యత తీసుకోవడం', pronunciation: 'O-nar-ship', example: 'I take full ownership of my work.' },
    { word: 'Relocate', te: 'వేరే నగరానికి మారడం', pronunciation: 'ree-lo-KEIT', example: 'I am ready to relocate.' },
    { word: 'Milestone', te: 'ముఖ్యమైన దశ / మైలురాయి', pronunciation: 'MAIL-ston', example: 'Break work into small milestones.' },
    { word: 'Align', te: 'సరిపోలడం / అనుగుణంగా ఉండటం', pronunciation: 'a-LAIN', example: 'My skills align with this role.' },
    { word: 'Optimize', te: 'పనితీరును మెరుగుపరచడం', pronunciation: 'OP-ti-maiz', example: 'We optimized page speed.' },
    { word: 'Integrity', te: 'నిజాయితీ', pronunciation: 'in-TE-gri-ti', example: 'Work with integrity.' },
    { word: 'Compensation', te: 'వేతనం / ప్యాకేజీ', pronunciation: 'kom-pen-SEI-shan', example: 'Discuss the compensation package.' },
    { word: 'Insightful', te: 'లోతైన / అవగాహన పెంచే', pronunciation: 'in-SAIT-ful', example: 'It was an insightful interview.' },
  ],
  quiz: [
    {
      question: 'Which self-introduction is grammatically correct and professional?',
      options: ['Myself Kiran from Guntur.', 'I am myself Kiran.', 'My name is Kiran, and I am from Guntur.', 'Me Kiran from Guntur.'],
      correctIndex: 2,
      explanation: 'Never start with "Myself [Name]"; always say "My name is..." or "I am...".',
    },
    {
      question: 'Complete: "I look forward to ___ from your team."',
      options: ['hear', 'hearing', 'heard', 'hears'],
      correctIndex: 1,
      explanation: '"Look forward to" takes a gerund (-ing verb): "hearing".',
    },
    {
      question: 'Which letter is silent in the word "calm"?',
      options: ['c', 'a', 'l', 'm'],
      correctIndex: 2,
      explanation: 'The "l" in "calm" is silent (pronounced "kam").',
    },
    {
      question: 'What is the past tense of "lead" (to guide a team)?',
      options: ['lead', 'leaded', 'led', 'leading'],
      correctIndex: 2,
      explanation: 'The past tense of "lead" is "led".',
    },
    {
      question: 'What is the best way to answer "What is your weakness?"',
      options: ['I have no weaknesses.', 'I am always lazy.', 'Mention a minor area and explain how you are improving it.', 'Refuse to answer.'],
      correctIndex: 2,
      explanation: 'Interviewers look for self-awareness and an active improvement plan.',
    },
  ],
};

export const PROFESSIONAL_COMMUNICATION_CATEGORY = {
  id: 'professional-communication',
  name: 'Professional Communication',
  badge: 'Executive & Leadership',
  description:
    'Polished business English for formal emails, client calls, presentations, leadership, and handling difficult conversations.',
  sentences: [
    // Formal Greetings (1-5)
    s('prof-01', 'Formal Greetings', 'Beginner', 'Good morning, everyone. Welcome to today’s quarterly review.', 'అందరికీ శుభోదయం. ఈరోజు త్రైమాసిక సమీక్షకు స్వాగతం.', 'gud MOR-ning, EV-ri-wan. WEL-kam tu tu-DEIZ KWOR-tar-li ri-VYOO.', 'Opening a formal business meeting.', '"Welcome to + event" uses preposition "to".'),
    s('prof-02', 'Formal Greetings', 'Beginner', 'It is a pleasure to connect with you today, Mr. Sharma.', 'శర్మ గారు, ఈరోజు మిమ్మల్ని కలవడం చాలా ఆనందంగా ఉంది.', 'it iz a PLE-zhar tu ka-NEKT with yu tu-DEI, MIS-tar SHAR-ma.', 'Greeting a client or senior executive.', '"Connect with + person".'),
    s('prof-03', 'Formal Greetings', 'Intermediate', 'Thank you all for taking the time out of your busy schedules.', 'మీ బిజీ షెడ్యూల్‌లో సమయం కేటాయించినందుకు మీ అందరికీ ధన్యవాదాలు.', 'thank yu ol for TEI-king da taim aut of yor BI-zi SHED-yoolz.', 'Appreciating attendees.', '"Take time out of" shows respect for people’s time.'),
    s('prof-04', 'Formal Greetings', 'Intermediate', 'I hope this message finds you well and having a productive week.', 'మీరు క్షేమంగా ఉన్నారని మరియు ఈ వారం ఫలవంతంగా సాగుతోందని ఆశిస్తున్నాను.', 'ai hop dis ME-sej faindz yu wel and HA-ving a pra-DAK-tiv week.', 'Warm formal email opener.', 'Classic professional greeting.'),
    s('prof-05', 'Formal Greetings', 'Advanced', 'On behalf of our entire team, I extend a warm welcome to our new partners.', 'మా టీమ్ అందరి తరపున, మా కొత్త భాగస్వాములకు హృదయపూర్వక స్వాగతం పలుకుతున్నాను.', 'on bi-HAF of au-war en-TAI-yar teem, ai eks-TEND a worm WEL-kam.', 'Hosting external stakeholders.', '"On behalf of" means representing a group.'),

    // Professional Emails (6-10)
    s('prof-06', 'Professional Emails', 'Beginner', 'Please find attached the updated project report for your review.', 'మీ సమీక్ష కోసం అప్‌డేట్ చేసిన ప్రాజెక్ట్ రిపోర్ట్‌ను జతపరచడం జరిగింది.', 'pleez faind a-TACHT di ap-DEI-ted PRO-jekt ri-PORT for yor ri-VYOO.', 'Sending an email with a file.', 'Standard email phrase for attachments.'),
    s('prof-07', 'Professional Emails', 'Intermediate', 'I am writing to follow up on our proposal sent last Monday.', 'గత సోమవారం పంపిన మా ప్రతిపాదన గురించి ఫాలో అప్ చేయడానికి రాస్తున్నాను.', 'ai am RAI-ting tu FO-lo ap on au-war pra-PO-zal sent last MAN-dei.', 'Polite follow-up email.', '"I am writing to + base verb" clearly states email purpose.'),
    s('prof-08', 'Professional Emails', 'Intermediate', 'Kindly confirm your availability for a brief call this Thursday.', 'ఈ గురువారం ఒక చిన్న కాల్ కోసం మీ అందుబాటును దయచేసి నిర్ధారించండి.', 'KAIND-li kan-FARM yor a-vei-la-BI-li-ti for a breef kol dis THARZ-dei.', 'Scheduling via email.', '"Brief call" means a short, focused call.'),
    s('prof-09', 'Professional Emails', 'Advanced', 'Please let me know if any further clarification is required from our end.', 'మా వైపు నుండి ఇంకా ఏదైనా స్పష్టత అవసరమైతే దయచేసి తెలియజేయండి.', 'pleez let mi no if E-ni FAR-dar kla-ri-fi-KEI-shan iz ri-KWAI-yard.', 'Polite email closing.', '"From our end" means from our side/team.'),
    s('prof-10', 'Professional Emails', 'Advanced', 'Thank you in advance for your prompt response and cooperation.', 'మీ త్వరిత సమాధానం మరియు సహకారానికి ముందస్తు ధన్యవాదాలు.', 'thank yu in ad-VANS for yor prompt ri-SPONS and ko-o-pa-REI-shan.', 'Closing an action-oriented email.', '"In advance" thanks someone before they act.'),

    // Business Meetings (11-15)
    s('prof-11', 'Business Meetings', 'Beginner', 'Let us begin by reviewing today’s agenda.', 'ఈరోజు ఎజెండాను సమీక్షించడంతో మనం ప్రారంభిద్దాం.', 'let as bi-GIN bai ri-VYOO-ing tu-DEIZ a-JEN-da.', 'Starting a structured meeting.', '"By + verb-ing" shows how you start.'),
    s('prof-12', 'Business Meetings', 'Intermediate', 'Could we stay focused on the main objective for now?', 'ప్రస్తుతానికి మనం ప్రధాన లక్ష్యంపై దృష్టి పెట్టగలమా?', 'kud wi stei FO-kast on da mein ob-JEK-tiv for nau?', 'Bringing a meeting back on topic.', '"Focused on" always uses "on".'),
    s('prof-13', 'Business Meetings', 'Intermediate', 'Let us assign clear owners and deadlines to each action item.', 'ప్రతి పనికి స్పష్టమైన బాధ్యులను మరియు గడువులను కేటాయిద్దాం.', 'let as a-SAIN klir O-narz and DED-lainz tu eech AK-shan AI-tem.', 'Making meetings actionable.', '"Assign X to Y" clarifies responsibility.'),
    s('prof-14', 'Business Meetings', 'Advanced', 'Before we adjourn, let us confirm the key takeaways from today.', 'ముగించే ముందు, ఈరోజు తీసుకున్న ముఖ్య నిర్ణయాలను నిర్ధారించుకుందాం.', 'bi-FOR wi a-JARN, let as kan-FARM da kee TEIK-a-weiz.', 'Closing a formal meeting.', '"Adjourn" means officially close a meeting.'),
    s('prof-15', 'Business Meetings', 'Advanced', 'Are there any dissenting views before we finalize this strategy?', 'ఈ వ్యూహాన్ని ఖరారు చేసే ముందు ఎవరికైనా భిన్నాభిప్రాయాలు ఉన్నాయా?', 'ar der E-ni di-SEN-ting vyooz bi-FOR wi FAI-na-laiz dis STRA-te-ji?', 'Inviting open feedback.', '"Dissenting views" means differing opinions.'),

    // Team Communication (16-20)
    s('prof-16', 'Team Communication', 'Beginner', 'Great job on finishing the release ahead of schedule!', 'సమయానికి ముందే రిలీజ్ పూర్తి చేసినందుకు అభినందనలు!', 'greit job on FI-ni-shing da ri-LEES a-HED of SHED-yool!', 'Praising teammates.', '"Ahead of schedule" means earlier than planned.'),
    s('prof-17', 'Team Communication', 'Intermediate', 'Please keep the team posted on any changes in requirements.', 'అవసరాల్లో ఏవైనా మార్పులు ఉంటే దయచేసి టీమ్‌కు తెలియజేస్తూ ఉండండి.', 'pleez keep da teem POS-ted on E-ni CHEIN-jez in ri-KWAI-yar-ments.', 'Encouraging transparency.', '"Keep someone posted" means keep them updated.'),
    s('prof-18', 'Team Communication', 'Intermediate', 'Let us collaborate closely so there is no duplication of effort.', 'పని పునరావృతం కాకుండా మనం సన్నిహితంగా కలిసి పనిచేద్దాం.', 'let as ka-LA-ba-reit KLOS-li so der iz no dyoo-pli-KEI-shan of E-fart.', 'Preventing wasted work.', '"Duplication of effort" means two people doing the same work.'),
    s('prof-19', 'Team Communication', 'Advanced', 'Transparent communication builds trust across cross-functional teams.', 'పారదర్శక కమ్యూనికేషన్ వివిధ విభాగాల టీమ్‌ల మధ్య నమ్మకాన్ని పెంచుతుంది.', 'trans-PA-rant ka-myoo-ni-KEI-shan bildz trast a-KROS kros-FANK-sha-nal teemz.', 'Promoting healthy work culture.', '"Cross-functional" means across different departments.'),
    s('prof-20', 'Team Communication', 'Advanced', 'Let us celebrate small wins while keeping our eyes on the bigger picture.', 'పెద్ద లక్ష్యంపై దృష్టి పెడుతూనే చిన్న విజయాలను కూడా ఆనందిద్దాం.', 'let as SE-li-breit smol winz wail KEE-ping au-war aiz on da BI-gar PIK-char.', 'Motivating a team.', '"Bigger picture" means the overall long-term goal.'),

    // Client Conversations (21-25)
    s('prof-21', 'Client Conversations', 'Beginner', 'Thank you for sharing your requirements clearly with us.', 'మీ అవసరాలను మాతో స్పష్టంగా పంచుకున్నందుకు ధన్యవాదాలు.', 'thank yu for SHE-ring yor ri-KWAI-yar-ments KLI-yar-li with as.', 'Starting a client discovery call.', 'Shows attentive listening.'),
    s('prof-22', 'Client Conversations', 'Intermediate', 'We will deliver the first milestone by next Wednesday.', 'మేము వచ్చే బుధవారం నాటికి మొదటి మైలురాయిని అందజేస్తాము.', 'wi wil di-LI-var da furst MAIL-ston bai nekst WENZ-dei.', 'Setting clear client expectations.', 'Silent "d" in "Wednesday" (pronounced "WENZ-dei").'),
    s('prof-23', 'Client Conversations', 'Intermediate', 'Your feedback is valuable; we will incorporate these changes today.', 'మీ ఫీడ్‌బ్యాక్ చాలా విలువైనది; ఈ మార్పులను మేము ఈరోజే చేరుస్తాము.', 'yor FEED-bak iz VA-lyu-a-bal; wi wil in-KOR-pa-reit deez CHEIN-jez tu-DEI.', 'Client-first response.', '"Incorporate" means integrate smoothly.'),
    s('prof-24', 'Client Conversations', 'Advanced', 'To ensure complete alignment, let me recap the agreed scope of work.', 'పూర్తి ఏకాభిప్రాయం కోసం, మనం అంగీకరించిన పని పరిధిని మరోసారి క్లుప్తంగా చెబుతాను.', 'tu en-SHUR kam-PLEET a-LAIN-ment, let mi REE-kap di a-GREED skop of wark.', 'Confirming project boundaries.', '"Scope of work" defines what is included in a project.'),
    s('prof-25', 'Client Conversations', 'Advanced', 'We are committed to delivering quality without compromising your timeline.', 'మీ సమయపాలనకు భంగం కలగకుండా నాణ్యతను అందించడానికి మేము కట్టుబడి ఉన్నాము.', 'wi ar ka-MI-ted tu di-LI-va-ring KWO-li-ti wi-DAUT KOM-pra-mai-zing yor TAIM-lain.', 'Reassuring an enterprise client.', '"Committed to + verb-ing" (committed to delivering).'),

    // Presentation Skills (26-30)
    s('prof-26', 'Presentation Skills', 'Beginner', 'Today, I will walk you through our three-step solution.', 'ఈరోజు, మా మూడు-దశల పరిష్కారాన్ని మీకు వివరిస్తాను.', 'tu-DEI, ai wil wok yu throo au-war three-step sa-LOO-shan.', 'Opening an executive presentation.', '"Walk someone through" means guide them step by step.'),
    s('prof-27', 'Presentation Skills', 'Intermediate', 'This chart highlights a twenty-five percent drop in response time.', 'ప్రతిస్పందన సమయంలో ఇరవై ఐదు శాతం తగ్గుదల ఉన్నట్లు ఈ చార్ట్ చూపిస్తుంది.', 'dis chart HAI-laits a TWEN-ti-faiv par-SENT drop in ri-SPONS taim.', 'Presenting data impact.', '"Highlight" means draw attention to an important fact.'),
    s('prof-28', 'Presentation Skills', 'Intermediate', 'To put this in perspective, that saves ten hours every week.', 'దీనిని మరింత స్పష్టంగా చెప్పాలంటే, అది ప్రతి వారం పది గంటల సమయాన్ని ఆదా చేస్తుంది.', 'tu put dis in par-SPEK-tiv, dat seivz ten AU-warz EV-ri week.', 'Making numbers meaningful.', '"Put in perspective" connects data to real impact.'),
    s('prof-29', 'Presentation Skills', 'Advanced', 'Let us pause here for a moment to see if there are any questions.', 'ఏవైనా ప్రశ్నలు ఉన్నాయేమో చూడటానికి ఇక్కడ ఒక్క క్షణం ఆగుదాం.', 'let as poz hir for a MO-ment tu see if der ar E-ni KWES-chanz.', 'Engaging an audience mid-talk.', 'Pause intentionally to invite interaction.'),
    s('prof-30', 'Presentation Skills', 'Advanced', 'In conclusion, investing in communication drives measurable business growth.', 'ముగింపుగా, కమ్యూనికేషన్‌లో పెట్టుబడి పెట్టడం వల్ల స్పష్టమైన వ్యాపార వృద్ధి సాధ్యమవుతుంది.', 'in kan-KLOO-zhan, in-VES-ting in ka-myoo-ni-KEI-shan draivz ME-zha-ra-bal BIZ-nes groth.', 'Strong executive conclusion.', 'Gerund subject "Investing..." takes singular verb "drives".'),

    // Leadership Communication (31-35)
    s('prof-31', 'Leadership Communication', 'Intermediate', 'I trust your judgment; feel free to take the lead on this.', 'మీ నిర్ణయంపై నాకు నమ్మకం ఉంది; దీనికి నాయకత్వం వహించడానికి సంకోచించకండి.', 'ai trast yor JAJ-ment; feel free tu teik da leed on dis.', 'Delegating with trust.', '"Take the lead on" means be in charge of.'),
    s('prof-32', 'Leadership Communication', 'Intermediate', 'How can I support you to remove any roadblocks right now?', 'ప్రస్తుతం ఉన్న అడ్డంకులను తొలగించడానికి నేను మీకు ఎలా సహాయం చేయగలను?', 'hau kan ai sa-PORT yu tu ri-MOOV E-ni ROD-bloks rait nau?', 'Servant leadership.', '"Roadblock" means an obstacle blocking progress.'),
    s('prof-33', 'Leadership Communication', 'Advanced', 'Let us focus on learning from this setback rather than blaming anyone.', 'ఎవరినీ నిందించకుండా ఈ వైఫల్యం నుండి నేర్చుకోవడంపై దృష్టి పెడదాం.', 'let as FO-kas on LAR-ning fram dis SET-bak RA-dar dan BLEI-ming E-ni-wan.', 'Blameless post-mortem leadership.', '"Rather than + verb-ing" compares two attitudes.'),
    s('prof-34', 'Leadership Communication', 'Advanced', 'Empowering every team member creates ownership and long-term excellence.', 'ప్రతి టీమ్ సభ్యుడికి సాధికారత కల్పించడం వల్ల బాధ్యత మరియు దీర్ఘకాలిక శ్రేష్ఠత ఏర్పడతాయి.', 'em-PAU-wa-ring EV-ri teem MEM-bar kri-EITS O-nar-ship.', 'Leadership philosophy.', '"Empower" means give confidence and authority.'),
    s('prof-35', 'Leadership Communication', 'Advanced', 'Great leadership is about listening deeply before making decisive calls.', 'గొప్ప నాయకత్వం అంటే నిర్ణయాలు తీసుకునే ముందు లోతుగా వినడం.', 'greit LEE-dar-ship iz a-BAUT LI-sa-ning DEEP-li bi-FOR MEI-king di-SAI-siv kolz.', 'Defining leadership.', '"Decisive calls" means firm, clear decisions.'),

    // Problem-Solving Discussions (36-40)
    s('prof-36', 'Problem-Solving Discussions', 'Beginner', 'Let us identify the root cause of this issue first.', 'ముందుగా ఈ సమస్యకు మూల కారణాన్ని గుర్తిద్దాం.', 'let as ai-DEN-ti-fai da root koz of dis I-shoo furst.', 'Starting troubleshooting.', '"Root cause" means the fundamental reason.'),
    s('prof-37', 'Problem-Solving Discussions', 'Intermediate', 'What are the pros and cons of each alternative?', 'ప్రతి ప్రత్యామ్నాయానికి ఉన్న లాభనష్టాలు ఏమిటి?', 'wat ar da proz and konz of eech ol-TAR-na-tiv?', 'Evaluating options.', '"Pros and cons" means advantages and disadvantages.'),
    s('prof-38', 'Problem-Solving Discussions', 'Intermediate', 'Let us run a quick pilot test before rolling it out to everyone.', 'అందరికీ విడుదల చేసే ముందు ఒక చిన్న పైలట్ టెస్ట్ చేద్దాం.', 'let as ran a kwik PAI-lat test bi-FOR RO-ling it aut tu EV-ri-wan.', 'Reducing risk.', '"Roll out" means launch or deploy widely.'),
    s('prof-39', 'Problem-Solving Discussions', 'Advanced', 'Instead of a temporary patch, let us build a scalable long-term fix.', 'తాత్కాలిక పరిష్కారం కాకుండా, దీర్ఘకాలికంగా పనిచేసే శాశ్వత పరిష్కారాన్ని రూపొందిద్దాం.', 'in-STED of a TEM-pa-ra-ri pach, let as bild a SKEI-la-bal long-tarm fiks.', 'Engineering & business mindset.', '"Scalable" means able to grow without breaking.'),
    s('prof-40', 'Problem-Solving Discussions', 'Advanced', 'Data should guide our decision rather than assumptions alone.', 'కేవలం ఊహల కంటే డేటా మన నిర్ణయానికి మార్గనిర్దేశం చేయాలి.', 'DEI-ta shud gaid au-war di-SI-zhan RA-dar dan a-SAMP-shanz a-LON.', 'Evidence-based decision making.', '"Rather than" contrasts two nouns ("data" vs "assumptions").'),

    // Giving Suggestions (41-45)
    s('prof-41', 'Giving Suggestions', 'Beginner', 'May I suggest a simpler way to organize this sheet?', 'ఈ షీట్‌ను అమర్చడానికి ఒక సరళమైన మార్గాన్ని సూచించవచ్చా?', 'mei ai sa-JEST a SIM-plar wei tu OR-ga-naiz dis sheet?', 'Polite workplace suggestion.', '"May I suggest..." is always well received.'),
    s('prof-42', 'Giving Suggestions', 'Intermediate', 'Have we considered automating this weekly report?', 'ఈ వారపు రిపోర్ట్‌ను ఆటోమేట్ చేయడం గురించి మనం ఆలోచించామా?', 'hav wi kan-SI-dard O-to-mei-ting dis WEEK-li ri-PORT?', 'Constructive idea.', '"Consider + verb-ing" (never "consider to automate").'),
    s('prof-43', 'Giving Suggestions', 'Intermediate', 'One option would be to divide the rollout into two phases.', 'ఈ విడుదలను రెండు దశలుగా విభజించడం ఒక మంచి మార్గం కావచ్చు.', 'wan OP-shan wud bee tu di-VAID da ROL-aut in-tu too FEI-zez.', 'Proposing a phased plan.', '"One option would be to..." sounds collaborative, not bossy.'),
    s('prof-44', 'Giving Suggestions', 'Advanced', 'Adding a brief FAQ section could significantly reduce support tickets.', 'ఒక చిన్న FAQ విభాగాన్ని జోడించడం వల్ల సపోర్ట్ టిక్కెట్లు గణనీయంగా తగ్గవచ్చు.', 'A-ding a breef ef-ei-kyoo SEK-shan kud sig-NI-fi-kant-li ri-DYOOS sa-PORT TI-kets.', 'Backing a suggestion with impact.', 'Modal "could" expresses a polite, realistic benefit.'),
    s('prof-45', 'Giving Suggestions', 'Advanced', 'What if we prototype this idea in two days and gather user feedback?', 'మనం ఈ ఆలోచనను రెండు రోజుల్లో ప్రోటోటైప్ చేసి యూజర్ ఫీడ్‌బ్యాక్ తీసుకుంటే ఎలా ఉంటుంది?', 'wat if wi PRO-to-taip dis ai-DEE-ya in too deiz and GA-dar YOO-zar FEED-bak?', 'Actionable suggestion.', '"What if we + present simple" proposes an experiment.'),

    // Handling Difficult Conversations (46-50)
    s('prof-46', 'Handling Difficult Conversations', 'Intermediate', 'I understand your concern; let us look at the facts calmly.', 'మీ ఆందోళన నాకు అర్థమైంది; వాస్తవాలను ప్రశాంతంగా పరిశీలిద్దాం.', 'ai an-dar-STAND yor kan-SARN; let as luk at da fakts KAM-li.', 'De-escalating tension.', 'Acknowledge feelings first, then focus on facts.'),
    s('prof-47', 'Handling Difficult Conversations', 'Intermediate', 'I appreciate your honesty, though I see this situation a bit differently.', 'మీ నిజాయితీని నేను అభినందిస్తున్నాను, కానీ నేను ఈ పరిస్థితిని కొంచెం భిన్నంగా చూస్తున్నాను.', 'ai a-PREE-shi-eit yor O-nes-ti, do ai see dis si-choo-EI-shan a bit DI-fa-rent-li.', 'Respectful disagreement.', 'Silent "h" in "honesty" (pronounced "O-nes-ti").'),
    s('prof-48', 'Handling Difficult Conversations', 'Advanced', 'Let us address the issue directly without making it personal.', 'వ్యక్తిగతంగా తీసుకోకుండా సమస్యను నేరుగా పరిష్కరించుకుందాం.', 'let as a-DRES di I-shoo dai-REKT-li wi-DAUT MEI-king it PAR-sa-nal.', 'Keeping conflict professional.', '"Without + verb-ing" (without making).'),
    s('prof-49', 'Handling Difficult Conversations', 'Advanced', 'I take full responsibility for the delay and have already put safeguards in place.', 'ఆలస్యానికి నేను పూర్తి బాధ్యత వహిస్తున్నాను మరియు ఇప్పటికే తగిన జాగ్రత్తలు తీసుకున్నాను.', 'ai teik ful ri-spon-sa-BI-li-ti for da di-LEI and hav ol-RE-di put SEIF-gardz in pleis.', 'Owning a mistake professionally.', '"Put safeguards in place" means add protections so it won’t repeat.'),
    s('prof-50', 'Handling Difficult Conversations', 'Advanced', 'Our shared goal is the same; let us find a constructive way forward.', 'మన ఉమ్మడి లక్ష్యం ఒక్కటే; ముందుకు వెళ్ళడానికి ఒక నిర్మాణాత్మక మార్గాన్ని కనుగొందాం.', 'au-war sherd gol iz da seim; let as faind a kan-STRAK-tiv wei FOR-ward.', 'Resolving workplace conflict.', '"Way forward" means a practical next step.'),
  ],
  dialogues: [
    {
      title: 'Client Scope Alignment Call',
      situation: 'Aligning on milestones with a client',
      roleA: 'Project Manager',
      roleB: 'Client',
      lines: [
        { speaker: 'A', en: 'Good morning, Mr. Sharma. Thank you for taking the time out of your busy schedule.', te: 'శుభోదయం శర్మ గారు. మీ బిజీ షెడ్యూల్‌లో సమయం కేటాయించినందుకు ధన్యవాదాలు.' },
        { speaker: 'B', en: 'Thank you! Let us begin by reviewing today’s agenda and delivery timeline.', te: 'ధన్యవాదాలు! ఈరోజు ఎజెండా మరియు డెలివరీ టైమ్‌లైన్‌ను సమీక్షించడంతో ప్రారంభిద్దాం.' },
        { speaker: 'A', en: 'Sure. To ensure complete alignment, we will deliver the first milestone by next Wednesday.', te: 'తప్పకుండా. పూర్తి ఏకాభిప్రాయం కోసం, మేము వచ్చే బుధవారం నాటికి మొదటి మైలురాయిని అందజేస్తాము.' },
        { speaker: 'B', en: 'Sounds great. Please circulate the minutes of the meeting after this call.', te: 'చాలా బాగుంది. ఈ కాల్ తర్వాత దయచేసి మీటింగ్ సారాంశాన్ని అందరికీ పంపండి.' },
      ],
    },
    {
      title: 'Handling a Difficult Conversation',
      situation: 'De-escalating a project delay calmly',
      roleA: 'Team Lead',
      roleB: 'Stakeholder',
      lines: [
        { speaker: 'A', en: 'I understand your concern about the delay; let us look at the facts calmly.', te: 'ఆలస్యం గురించి మీ ఆందోళన నాకు అర్థమైంది; వాస్తవాలను ప్రశాంతంగా పరిశీలిద్దాం.' },
        { speaker: 'B', en: 'I appreciate that. How can we prevent this from happening again?', te: 'నేను దాన్ని అభినందిస్తున్నాను. ఇది మళ్ళీ జరగకుండా ఎలా నివారించగలం?' },
        { speaker: 'A', en: 'I take full responsibility and have already put automated checks in place.', te: 'నేను పూర్తి బాధ్యత వహిస్తున్నాను మరియు ఇప్పటికే ఆటోమేటెడ్ చెక్‌లను ఏర్పాటు చేశాము.' },
        { speaker: 'B', en: 'Thank you for taking ownership. Let us move forward constructively.', te: 'బాధ్యత తీసుకున్నందుకు ధన్యవాదాలు. నిర్మాణాత్మకంగా ముందుకు వెళ్దాం.' },
      ],
    },
    {
      title: 'Giving Constructive Suggestions',
      situation: 'Proposing process automation in a meeting',
      roleA: 'Analyst',
      roleB: 'Director',
      lines: [
        { speaker: 'A', en: 'May I suggest a simpler way to organize this weekly report?', te: 'ఈ వారపు రిపోర్ట్‌ను అమర్చడానికి ఒక సరళమైన మార్గాన్ని సూచించవచ్చా?' },
        { speaker: 'B', en: 'Yes, please share your idea!', te: 'అవును, దయచేసి మీ ఆలోచనను పంచుకోండి!' },
        { speaker: 'A', en: 'Have we considered automating the data pull? That saves ten hours every week.', te: 'డేటా సేకరణను ఆటోమేట్ చేయడం గురించి మనం ఆలోచించామా? అది ప్రతి వారం పది గంటల సమయాన్ని ఆదా చేస్తుంది.' },
        { speaker: 'B', en: 'That is a practical suggestion; let us run a quick pilot test this week.', te: 'అది చాలా ఆచరణాత్మకమైన సూచన; ఈ వారం ఒక చిన్న పైలట్ టెస్ట్ చేద్దాం.' },
      ],
    },
    {
      title: 'Leadership & Empowering Teammates',
      situation: 'Delegating ownership with support',
      roleA: 'Manager',
      roleB: 'Team Member',
      lines: [
        { speaker: 'A', en: 'Great job on finishing the release ahead of schedule!', te: 'సమయానికి ముందే రిలీజ్ పూర్తి చేసినందుకు అభినందనలు!' },
        { speaker: 'B', en: 'Thank you! The whole team collaborated closely on it.', te: 'ధన్యవాదాలు! టీమ్ అంతా సన్నిహితంగా కలిసి పనిచేశారు.' },
        { speaker: 'A', en: 'I trust your judgment; feel free to take the lead on next month’s rollout.', te: 'మీ నిర్ణయంపై నాకు నమ్మకం ఉంది; వచ్చే నెల విడుదలకు నాయకత్వం వహించండి.' },
        { speaker: 'B', en: 'I appreciate the trust! Let me know if there are any specific priorities.', te: 'మీ నమ్మకానికి ధన్యవాదాలు! ఏవైనా ప్రత్యేక ప్రాధాన్యతలు ఉంటే తెలియజేయండి.' },
      ],
    },
    {
      title: 'Executive Presentation Q&A',
      situation: 'Presenting business growth metrics',
      roleA: 'Presenter',
      roleB: 'Executive',
      lines: [
        { speaker: 'A', en: 'Today, I will walk you through our three-step solution.', te: 'ఈరోజు, మా మూడు-దశల పరిష్కారాన్ని మీకు వివరిస్తాను.' },
        { speaker: 'A', en: 'This chart highlights a twenty-five percent drop in response time.', te: 'ప్రతిస్పందన సమయంలో ఇరవై ఐదు శాతం తగ్గుదల ఉన్నట్లు ఈ చార్ట్ చూపిస్తుంది.' },
        { speaker: 'B', en: 'Impressive! What are the pros and cons of scaling this to all regions?', te: 'అద్భుతం! దీనిని అన్ని ప్రాంతాలకు విస్తరించడంలో లాభనష్టాలు ఏమిటి?' },
        { speaker: 'A', en: 'Great question! Instead of a temporary patch, we built a scalable fix, so regional rollout is smooth.', te: 'మంచి ప్రశ్న! తాత్కాలిక పరిష్కారం కాకుండా, దీర్ఘకాలిక పరిష్కారాన్ని నిర్మించాము కాబట్టి విస్తరణ సులభం.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Agenda', te: 'సమావేశంలో చర్చించే అంశాల జాబితా', pronunciation: 'a-JEN-da', example: 'Let us review today’s agenda.' },
    { word: 'Adjourn', te: 'సమావేశాన్ని ముగించడం', pronunciation: 'a-JARN', example: 'Before we adjourn, confirm action items.' },
    { word: 'On behalf of', te: 'తరపున', pronunciation: 'on bi-HAF of', example: 'I speak on behalf of our team.' },
    { word: 'Scalable', te: 'పెరుగుదలకు అనుగుణమైన', pronunciation: 'SKEI-la-bal', example: 'Build a scalable solution.' },
    { word: 'Root cause', te: 'మూల కారణం', pronunciation: 'root koz', example: 'Identify the root cause first.' },
    { word: 'Pros and cons', te: 'లాభనష్టాలు', pronunciation: 'proz and konz', example: 'Weigh the pros and cons.' },
    { word: 'Roadblock', te: 'అడ్డంకి', pronunciation: 'ROD-blok', example: 'How can I remove roadblocks?' },
    { word: 'Setback', te: 'తాత్కాలిక వైఫల్యం', pronunciation: 'SET-bak', example: 'Learn from every setback.' },
    { word: 'Safeguard', te: 'రక్షణ చర్య', pronunciation: 'SEIF-gard', example: 'Put safeguards in place.' },
    { word: 'Recap', te: 'క్లుప్తంగా మళ్ళీ చెప్పడం', pronunciation: 'REE-kap', example: 'Let me recap our key points.' },
  ],
  quiz: [
    {
      question: 'Which verb form follows "Have we considered..."?',
      options: ['to automate', 'automating', 'automate', 'automated'],
      correctIndex: 1,
      explanation: '"Consider" is always followed by a gerund (-ing verb): "considered automating".',
    },
    {
      question: 'How is "honesty" pronounced?',
      options: ['HO-nes-ti', 'O-nes-ti', 'ha-NES-ti', 'on-ES-ti'],
      correctIndex: 1,
      explanation: 'The initial "h" in "honesty" is silent.',
    },
    {
      question: 'What does "On behalf of our team" mean?',
      options: ['Against our team', 'Representing our team', 'Without our team', 'Behind our team'],
      correctIndex: 1,
      explanation: '"On behalf of" means speaking or acting as a representative of a group.',
    },
    {
      question: 'Choose the correct sentence:',
      options: ['We are committed to deliver quality.', 'We are committed to delivering quality.', 'We committed delivering quality.', 'We are commit to deliver quality.'],
      correctIndex: 1,
      explanation: 'Here "to" is a preposition, so it takes a gerund: "committed to delivering".',
    },
    {
      question: 'What does "adjourn" mean in a business meeting?',
      options: ['Start late', 'Officially close or pause a meeting', 'Take notes', 'Invite a client'],
      correctIndex: 1,
      explanation: '"Adjourn" means to formally end or suspend a meeting.',
    },
  ],
};
