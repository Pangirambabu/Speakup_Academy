import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookText,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  Globe2,
  Headphones,
  Languages,
  MessageCircle,
  Mic,
  PenTool,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import { ALL_VOCABULARY } from '../data/vocabularyData';
import { SPOKEN_LIBRARY } from '../data/spokenLibrary';
import { LISTENING_LESSONS } from '../data/listeningData';
import { READING_PASSAGES } from '../data/readingData';
import { WRITING_LESSONS } from '../data/writingData';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import VoiceGenderToggle from '../components/ui/VoiceGenderToggle';
import heroStudentImg from '../assets/hero-student.jpg';
import coursesStudentsImg from '../assets/courses-students.jpg';
import aboutMentorImg from '../assets/about-mentor.jpg';
import featuresLabImg from '../assets/features-lab.jpg';

const STATS = [
  { label: 'Grammar Lessons', value: `${GRAMMAR_TOPICS.length}`, icon: BookOpen },
  { label: 'Vocabulary Words', value: `${ALL_VOCABULARY.length}+`, icon: Sparkles },
  { label: 'Spoken Categories', value: `${SPOKEN_LIBRARY.length}`, icon: Mic },
  {
    label: 'Skill Practice Labs',
    value: `${LISTENING_LESSONS.length + READING_PASSAGES.length + WRITING_LESSONS.length}`,
    icon: Headphones,
  },
];

const COURSES = [
  {
    id: 'c1',
    title: 'Everyday Spoken English',
    level: 'Beginner',
    lessons: 18,
    duration: '4 Weeks',
    desc: 'Learn greetings, daily routines, family conversations and practical English.',
    link: '/spoken-english',
    image: coursesStudentsImg,
    alt: 'College students practicing everyday spoken English conversations together',
  },
  {
    id: 'c2',
    title: 'Grammar Foundations',
    level: 'Beginner',
    lessons: GRAMMAR_TOPICS.length,
    duration: '6 Weeks',
    desc: 'Learn English grammar, sentence structures, tenses and essential rules.',
    link: '/grammar',
    image: aboutMentorImg,
    alt: 'Teacher explaining English grammar foundations to students',
  },
  {
    id: 'c3',
    title: 'Campus & Workplace Fluency',
    level: 'Intermediate',
    lessons: 16,
    duration: '4 Weeks',
    desc: 'Improve college conversations, classroom communication and workplace English.',
    link: '/spoken-english',
    image: coursesStudentsImg,
    alt: 'Students collaborating on campus communication skills',
  },
  {
    id: 'c4',
    title: 'Job Interview & Career Readiness',
    level: 'Advanced',
    lessons: 12,
    duration: '3 Weeks',
    desc: 'Prepare for interviews, self-introductions and professional communication.',
    link: '/spoken-english',
    image: heroStudentImg,
    alt: 'Student preparing for job interviews and self-introductions',
  },
  {
    id: 'c5',
    title: 'Vocabulary Builder',
    level: 'Beginner',
    lessons: ALL_VOCABULARY.length,
    duration: 'Daily 20 Words',
    desc: 'Learn new English words, meanings, pronunciation and examples.',
    link: '/vocabulary',
    image: aboutMentorImg,
    alt: 'Students building English vocabulary with Telugu meanings',
  },
  {
    id: 'c6',
    title: 'Listening & Pronunciation',
    level: 'Intermediate',
    lessons: LISTENING_LESSONS.length,
    duration: '3 Weeks',
    desc: 'Improve listening skills and English pronunciation.',
    link: '/voice-practice',
    image: featuresLabImg,
    alt: 'Student wearing headphones practicing English listening and pronunciation',
  },
  {
    id: 'c7',
    title: 'Reading & Writing',
    level: 'Intermediate',
    lessons: READING_PASSAGES.length + WRITING_LESSONS.length,
    duration: '4 Weeks',
    desc: 'Develop reading comprehension, sentence writing and paragraph writing.',
    link: '/reading',
    image: coursesStudentsImg,
    alt: 'Students reading passages and practicing English writing',
  },
  {
    id: 'c8',
    title: 'Advanced English Communication',
    level: 'Advanced',
    lessons: 14,
    duration: '4 Weeks',
    desc: 'Improve fluency, presentations, discussions and professional speaking.',
    link: '/ai-tutor',
    image: featuresLabImg,
    alt: 'Learner refining advanced English fluency and presentations',
  },
];

const FEATURES = [
  {
    title: 'Interactive Grammar Lessons',
    desc: `${GRAMMAR_TOPICS.length} structured lessons covering Foundations, all 12 Tenses, and practical rules with Telugu support.`,
    icon: BookOpen,
    link: '/grammar',
  },
  {
    title: 'English to Telugu Learning',
    desc: 'Natural Telugu translations and English-letter pronunciation for everyday sentences.',
    icon: Languages,
    link: '/english-to-telugu',
  },
  {
    title: 'Daily Vocabulary Practice',
    desc: `${ALL_VOCABULARY.length}+ words with flashcards, pronunciation, and daily 20-word practice.`,
    icon: Sparkles,
    link: '/vocabulary',
  },
  {
    title: 'Voice and Speaking Practice',
    desc: 'Male/Female voice options, playback speed control, and live browser speech recognition.',
    icon: Mic,
    link: '/voice-practice',
  },
  {
    title: 'Listening Activities',
    desc: 'Beginner to Advanced listening clips with speed controls, captions, and comprehension checks.',
    icon: Headphones,
    link: '/listening',
  },
  {
    title: 'Reading Practice',
    desc: 'Stories and articles with Read Aloud audio, Telugu explanations, and key vocabulary.',
    icon: BookText,
    link: '/reading',
  },
  {
    title: 'Writing Exercises',
    desc: 'Practice sentences, paragraphs, emails, and resumes with writing checks and saved drafts.',
    icon: PenTool,
    link: '/writing',
  },
  {
    title: 'Interactive Quizzes',
    desc: '10, 20, and 50-question tests with instant scoring and Telugu explanations.',
    icon: Award,
    link: '/quiz-center',
  },
  {
    title: 'AI English Tutor',
    desc: 'Built-in bilingual tutor for grammar doubts, sentence checks, and vocabulary help.',
    icon: Bot,
    link: '/ai-tutor',
  },
  {
    title: 'Student Progress Tracking',
    desc: 'Real-time completion stats, quiz history, daily challenges, and weekly practice charts.',
    icon: TrendingUp,
    link: '/dashboard',
  },
];

const WHY_CHOOSE = [
  { title: 'Simple English Explanations', desc: 'Clear step-by-step teaching without confusing jargon.', icon: BookOpen },
  { title: 'Telugu Language Support', desc: 'Natural Telugu meanings beside rules, words, and dialogues.', icon: Globe2 },
  { title: 'Beginner-Friendly Lessons', desc: 'Start from basic sentences and build up smoothly.', icon: CheckCircle2 },
  { title: 'Practical Real-Life Examples', desc: 'Dialogues for school, college, home, office, and interviews.', icon: MessageCircle },
  { title: 'Voice Practice', desc: 'Listen at slow/normal speed and practice speaking aloud.', icon: Volume2 },
  { title: 'Daily Learning Activities', desc: 'Fresh daily vocabulary, sentences, and mini challenges.', icon: Flame },
  { title: 'Interactive Quizzes', desc: 'Instant feedback and explanations for every question.', icon: Award },
  { title: 'Learn Anytime, Anywhere', desc: 'Responsive design for mobile, tablet, and desktop.', icon: Clock },
];

const FAQS = [
  {
    q: 'Is SpeakUp Academy suitable for complete beginners?',
    a: 'Yes! Our Beginner lessons start with basic greetings and simple daily sentences, supported by clear Telugu meanings and pronunciation guides.',
  },
  {
    q: 'How does the Voice Practice feature work?',
    a: 'It uses your browser’s Web Speech API to read English and Telugu aloud and, in supported browsers like Chrome or Edge, lets you practice speaking with live transcript feedback.',
  },
  {
    q: 'Where is my learning progress saved?',
    a: 'Your demo account, completed lessons, writing drafts, and quiz scores are saved locally in your browser’s LocalStorage, and you can export a JSON backup anytime.',
  },
  {
    q: 'Can I switch between light and dark mode?',
    a: 'Yes! Use the sun/moon button in the top navigation bar anytime to switch between light and dark themes.',
  },
];

export default function HomePage() {
  const [courseFilter, setCourseFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactError, setContactError] = useState('');
  const [contactSaved, setContactSaved] = useState(false);
  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const filteredCourses =
    courseFilter === 'All'
      ? COURSES
      : COURSES.filter((c) => c.level === courseFilter);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactError('');
    setContactSaved(false);

    const name = contactForm.name.trim();
    const email = contactForm.email.trim();
    const subject = contactForm.subject.trim();
    const message = contactForm.message.trim();

    if (name.length < 2) {
      setContactError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (subject.length < 3) {
      setContactError('Please enter a short subject.');
      return;
    }
    if (message.length < 10) {
      setContactError('Please write a message of at least 10 characters.');
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('speakup_contact_inquiries') || '[]');
      localStorage.setItem(
        'speakup_contact_inquiries',
        JSON.stringify([
          { name, email, subject, message, savedAt: new Date().toISOString() },
          ...existing,
        ].slice(0, 20))
      );
    } catch {
      // ignore storage errors
    }

    setContactSaved(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-navy-950 dark:via-navy-900 dark:to-purple-950/40 pt-14 pb-20 lg:pt-20 lg:pb-28"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-blue-400/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge color="purple" className="px-3.5 py-1.5 text-xs tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  SpeakUp Academy • Student Learning Platform
                </Badge>
                <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  Learn English. Speak Confidently. Grow Every Day.
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-900 dark:text-white leading-[1.12]">
                Learn English{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Step by Step.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Master spoken English, grammar, vocabulary, listening, reading, and writing with clear Telugu explanations and interactive daily practice.
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <Link to="/register">
                  <Button size="lg">
                    Start Learning
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <a href="#courses">
                  <Button variant="outline" size="lg">
                    Explore Courses
                  </Button>
                </a>
              </div>

              {/* Quick Interactive Audio Preview */}
              <div className="p-4 rounded-2xl border border-blue-200/70 dark:border-slate-700/80 bg-white/80 dark:bg-navy-900/75 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-xl shadow-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                    Try Listening Now
                  </p>
                  <p className="text-sm font-bold text-navy-900 dark:text-white">
                    “Good morning! I am ready to speak confidently.”
                  </p>
                  <p className="text-xs text-blue-700 dark:text-cyan-300">
                    శుభోదయం! నేను ఆత్మవిశ్వాసంతో ఇంగ్లీష్ మాట్లాడటానికి సిద్ధంగా ఉన్నాను.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <VoiceGenderToggle />
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!ttsSupported}
                    onClick={() =>
                      speak('Good morning! I am ready to speak confidently.', 'hero-sample')
                    }
                  >
                    <Volume2 className="w-4 h-4 text-blue-600" />
                    EN
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!ttsSupported}
                    onClick={() =>
                      speakTelugu(
                        'శుభోదయం! నేను ఆత్మవిశ్వాసంతో ఇంగ్లీష్ మాట్లాడటానికి సిద్ధంగా ఉన్నాను.',
                        'hero-sample-te'
                      )
                    }
                  >
                    <Volume2 className="w-4 h-4 text-emerald-500" />
                    తెలుగు
                  </Button>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative">
              <div className="rounded-3xl p-[2px] bg-gradient-to-br from-blue-500/50 via-purple-500/50 to-cyan-400/50 shadow-2xl shadow-blue-900/25">
                <div className="rounded-[22px] bg-white/85 dark:bg-navy-900/90 backdrop-blur-xl p-2.5 sm:p-3 space-y-3">
                  <img
                    src={heroStudentImg}
                    alt="Confident Indian student practicing spoken English at SpeakUp Academy"
                    className="w-full h-[290px] sm:h-[360px] object-cover object-center rounded-2xl"
                  />
                  <div className="px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm sm:text-base font-bold text-navy-900 dark:text-white">
                        “Your Daily Voice Partner — From First Words to Fluent Interviews”
                      </p>
                      <p className="text-xs text-blue-700 dark:text-cyan-300 mt-0.5">
                        రోజుకు 15 నిమిషాల ప్రాక్టీస్‌తో ఆత్మవిశ్వాసంతో ఇంగ్లీష్ మాట్లాడండి
                      </p>
                    </div>
                    <Badge color="cyan" className="self-start sm:self-center shrink-0">
                      Beginner → Job Ready
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Content Highlights (Real Counts) */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="p-5 flex items-center gap-4 bg-white/85 dark:bg-navy-900/80 backdrop-blur-md">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-navy-900 dark:text-white">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section id="courses" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <Badge color="blue" className="mb-3">Courses</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
                Structured Learning Paths for Every Student
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
                Choose your level and start learning English with confidence.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCourseFilter(lvl)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    courseFilter === lvl
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} hover className="overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-navy-800">
                    <img
                      src={course.image}
                      alt={course.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <div className="p-5 pb-3">
                    <Badge
                      color={
                        course.level === 'Beginner'
                          ? 'cyan'
                          : course.level === 'Intermediate'
                          ? 'purple'
                          : 'orange'
                      }
                    >
                      {course.level}
                    </Badge>
                    <h3 className="text-lg font-bold mt-3 mb-1.5 text-navy-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {course.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {course.lessons} Lessons • {course.duration}
                  </span>
                  <Link
                    to={course.link}
                    className="text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    Open Course <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge color="purple" className="mb-3">Platform Features</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
                Everything You Need to Learn English
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 max-w-xl">
                Practice grammar, Telugu translations, vocabulary, listening, reading, writing, and live voice recognition inside one clean student workspace.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg aspect-video">
              <img
                src={featuresLabImg}
                alt="Student practicing English speaking and listening with headphones and laptop"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card key={feat.title} hover className="p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900 dark:text-white">{feat.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                  </div>
                  <Link
                    to={feat.link}
                    className="text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl aspect-video">
              <img
                src={aboutMentorImg}
                alt="English teacher explaining concepts to college students at SpeakUp Academy"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <Badge color="cyan">About Us</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
                About SpeakUp Academy
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                SpeakUp Academy is an English learning platform designed to help students improve their English communication skills. Our mission is to make English learning simple, practical and accessible to everyone.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                We provide grammar lessons, spoken English, vocabulary, Telugu explanations, listening, reading, writing and interactive practice. Whether you are a beginner, college student or job seeker, SpeakUp Academy helps you improve your English step by step.
              </p>
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-500/10 border border-blue-500/20">
                <p className="text-sm font-bold text-blue-700 dark:text-cyan-300">
                  “Learn at Your Own Pace. Practice Every Day. Speak with Confidence.”
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Our Mission',
                desc: 'Make practical English learning simple, affordable, and approachable for every student.',
                icon: Target,
              },
              {
                title: 'Our Vision',
                desc: 'Help learners from Telugu-medium and regional backgrounds speak confidently in college and careers.',
                icon: Globe2,
              },
              {
                title: 'Why Choose Us',
                desc: 'Clear Telugu explanations paired with real-life examples, voice practice, and instant quizzes.',
                icon: ShieldCheck,
              },
              {
                title: 'Student-Friendly Approach',
                desc: 'Short step-by-step lessons designed for school, degree, and job-seeking learners.',
                icon: Sparkles,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-5 space-y-2.5">
                  <Icon className="w-6 h-6 text-purple-600 dark:text-cyan-400" />
                  <h3 className="text-base font-bold text-navy-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SPEAKUP ACADEMY */}
      <section className="py-20 bg-slate-50 dark:bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <Badge color="blue" className="mb-3">Why Choose SpeakUp Academy</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
              Designed for Real Student Confidence
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} hover className="p-5 space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge color="blue" className="mb-3">FAQ</Badge>
            <h2 className="text-3xl font-bold text-navy-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Card key={item.q} className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-navy-900 dark:text-white cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section id="contact" className="py-20 bg-slate-50 dark:bg-navy-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-6 sm:p-10 bg-gradient-to-br from-white to-blue-50/60 dark:from-navy-900 dark:to-navy-800">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="space-y-4">
                <Badge color="purple">Contact Us</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                  Get in Touch With Us
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Have questions about learning English? Contact SpeakUp Academy. We are happy to help.
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200 dark:border-slate-700 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">
                    +91 6304068395
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a href="tel:+916304068395">
                      <Button type="button" size="sm" variant="primary">
                        <Phone className="w-4 h-4" />
                        Call 6304068395
                      </Button>
                    </a>
                    <a
                      href="https://wa.me/916304068395"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button type="button" size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4 text-emerald-500" />
                        WhatsApp Us
                      </Button>
                    </a>
                  </div>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-3" noValidate>
                {contactError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300">
                    {contactError}
                  </div>
                )}
                {contactSaved && (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Inquiry validated and saved locally in this demo preview. No email server is connected yet—please use Call or WhatsApp above for immediate contact.
                  </div>
                )}
                <div>
                  <label htmlFor="contact-name" className="sr-only">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="sr-only">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    placeholder="Your Message"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
