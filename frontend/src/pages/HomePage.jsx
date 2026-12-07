import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Headphones,
  MessageCircle,
  Mic,
  Send,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Volume2,
} from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import heroStudentImg from '../assets/hero-student.jpg';

const STATS = [
  { label: 'Active Learners', value: '12,500+', icon: Users },
  { label: 'Speaking Sentences', value: '500+', icon: Mic },
  { label: 'Real Conversations', value: '50+', icon: MessageCircle },
  { label: 'Learner Satisfaction', value: '98%', icon: Star },
];

const COURSES = [
  {
    id: 'c1',
    title: 'Everyday Spoken English',
    level: 'Beginner',
    lessons: 18,
    duration: '4 Weeks',
    desc: 'Master greetings, daily routines, family & friends conversations with Telugu support.',
    link: '/spoken-english',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'c2',
    title: 'Grammar Foundations',
    level: 'Beginner',
    lessons: 15,
    duration: '3 Weeks',
    desc: 'Learn Parts of Speech, Nouns, Pronouns, Verbs, Adjectives & Adverbs with clear rules.',
    link: '/grammar',
    color: 'from-purple-500 to-blue-600',
  },
  {
    id: 'c3',
    title: 'Campus & Workplace Fluency',
    level: 'Intermediate',
    lessons: 16,
    duration: '4 Weeks',
    desc: 'Practice college discussions, classroom doubts, shopping, and office stand-up updates.',
    link: '/spoken-english',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    id: 'c4',
    title: 'Job Interview & Career Readiness',
    level: 'Advanced',
    lessons: 12,
    duration: '3 Weeks',
    desc: 'Build strong self-introductions, HR answers, and professional communication skills.',
    link: '/spoken-english',
    color: 'from-orange-400 to-pink-500',
  },
];

const FEATURES = [
  {
    title: 'Bilingual Telugu Explanations',
    desc: 'Every sentence and grammar rule is paired with clear Telugu meanings so beginners never feel lost.',
    icon: Globe2,
  },
  {
    title: 'Listen & Speak Practice',
    desc: 'Hear natural pronunciation with browser text-to-speech and practice speaking aloud step by step.',
    icon: Headphones,
  },
  {
    title: 'Practical Daily Scenarios',
    desc: 'Learn real dialogues for home, college, shopping, office meetings, and job interviews.',
    icon: MessageCircle,
  },
  {
    title: 'Trackable Progress & Streaks',
    desc: 'Stay motivated with daily challenges, quiz scores, and interactive weekly progress charts.',
    icon: TrendingUp,
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Pick Your Level',
    desc: 'Start at Beginner, Intermediate, or Advanced based on your current comfort with English.',
  },
  {
    step: '02',
    title: 'Listen, Read & Practice',
    desc: 'Study bilingual lessons, listen to pronunciation, and repeat sentences aloud.',
  },
  {
    step: '03',
    title: 'Test & Build Streaks',
    desc: 'Complete quick grammar quizzes and daily challenges to track your growth every week.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sailaja K.',
    role: 'B.Tech Final Year Student, Guntur',
    quote:
      'The Telugu meanings beside every English sentence helped me overcome my hesitation. I cleared my campus HR interview with confidence!',
  },
  {
    name: 'Mahesh Babu R.',
    role: 'Degree Student, Warangal',
    quote:
      'Grammar Academy made Parts of Speech and Verbs so easy to understand. The instant quizzes show exactly why an answer is right.',
  },
  {
    name: 'Divya S.',
    role: 'Junior Software Associate, Hyderabad',
    quote:
      'Practicing Office Conversations and Interview dialogues for 15 minutes a day transformed how I speak in team stand-ups.',
  },
];

const FAQS = [
  {
    q: 'Is SpeakUp Academy suitable for complete beginners?',
    a: 'Yes! Our Beginner lessons start with basic greetings and simple daily sentences, supported by clear Telugu meanings and pronunciation guides.',
  },
  {
    q: 'How does the Listen & Practice feature work?',
    a: 'It uses your browser’s built-in Web Speech API to read English sentences aloud and, in supported browsers like Chrome or Edge, lets you practice speaking with live transcript feedback.',
  },
  {
    q: 'Where is my learning progress saved?',
    a: 'In this frontend demo edition, your demo account, completed lessons, quiz scores, and daily challenges are saved locally in your browser’s LocalStorage.',
  },
  {
    q: 'Can I switch between light and dark mode?',
    a: 'Yes! Use the sun/moon button in the top navigation bar anytime to switch between light and dark themes.',
  },
];

export default function HomePage() {
  const [courseFilter, setCourseFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const { ttsSupported, speak } = useSpeech();

  const filteredCourses =
    courseFilter === 'All'
      ? COURSES
      : COURSES.filter((c) => c.level === courseFilter);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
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
                  Learn English. Speak Confidently. Build Your Future.
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-900 dark:text-white leading-[1.12]">
                Speak English with{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Confidence.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Improve your English communication skills through daily lessons, speaking practice, vocabulary, grammar and interactive challenges.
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
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!ttsSupported}
                  onClick={() =>
                    speak('Good morning! I am ready to speak confidently.', 'hero-sample')
                  }
                  className="shrink-0"
                >
                  <Volume2 className="w-4 h-4 text-blue-600" />
                  Listen
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Telugu Explanations
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Voice Listen &amp; Practice
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  All Tenses &amp; Quizzes
                </span>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative">
              <div className="rounded-3xl p-[2px] bg-gradient-to-br from-blue-500/50 via-purple-500/50 to-cyan-400/50 shadow-2xl shadow-blue-900/25">
                <div className="rounded-[22px] bg-white/80 dark:bg-navy-900/90 backdrop-blur-xl p-2.5 sm:p-3">
                  <img
                    src={heroStudentImg}
                    alt="Confident Indian student practicing spoken English at SpeakUp Academy"
                    className="w-full h-[330px] sm:h-[400px] object-cover object-center rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Learning Statistics */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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

      {/* POPULAR COURSES */}
      <section id="courses" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <Badge color="blue" className="mb-3">Popular Courses</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
                Structured Paths for Every Learner
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCourseFilter(lvl)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    courseFilter === lvl
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} hover className="p-6 flex flex-col justify-between">
                <div>
                  <div className={`h-2 w-16 rounded-full bg-gradient-to-r ${course.color} mb-4`} />
                  <Badge color={course.level === 'Beginner' ? 'cyan' : course.level === 'Intermediate' ? 'purple' : 'orange'}>
                    {course.level}
                  </Badge>
                  <h3 className="text-lg font-bold mt-3 mb-2 text-navy-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {course.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {course.lessons} Lessons • {course.duration}
                  </span>
                  <Link
                    to={course.link}
                    className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    Open <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SPEAKUP ACADEMY */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge color="purple" className="mb-3">Why Choose SpeakUp Academy</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
              Built for Real-World Speaking Confidence
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card key={feat.title} hover className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">{feat.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge color="cyan" className="mb-3">How It Works</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
              Three Simple Steps to Fluent English
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((item) => (
              <Card key={item.step} className="p-7 relative overflow-hidden">
                <span className="text-5xl font-extrabold text-blue-600/10 dark:text-cyan-400/10 absolute top-4 right-5">
                  {item.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge color="orange" className="mb-3">Student Stories</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Trusted by Students Across Towns &amp; Campuses
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 flex flex-col justify-between space-y-4"
              >
                <p className="text-sm sm:text-base text-blue-50 leading-relaxed">“{t.quote}”</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs text-blue-200">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-slate-50 dark:bg-navy-900/50">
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

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-white dark:bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 sm:p-10 bg-gradient-to-br from-slate-50 to-blue-50/60 dark:from-navy-900 dark:to-navy-800">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-3">
                <Badge color="purple">Contact Us</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                  Have Questions? Let’s Talk!
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Reach out for student guidance, college workshops, or feedback on SpeakUp Academy.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-3">
                {contactSent && (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300">
                    Thank you! Your message has been recorded in this demo preview.
                  </div>
                )}
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Your Message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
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
