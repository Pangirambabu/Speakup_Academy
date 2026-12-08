import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Lightbulb,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { GRAMMAR_CATEGORIES, GRAMMAR_TOPICS } from '../data/grammarTopics';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import GrammarQuiz from '../components/grammar/GrammarQuiz';
import DailyGrammarPractice from '../components/grammar/DailyGrammarPractice';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const STATUS_FILTERS = ['All', 'Completed', 'Pending', 'Bookmarked'];

function normalizeWords(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function compareSpokenWords(targetText, spokenText) {
  const targetTokens = String(targetText || '').trim().split(/\s+/).filter(Boolean);
  const spokenSet = new Set(normalizeWords(spokenText));
  const tokens = targetTokens.map((raw) => {
    const clean = raw.toLowerCase().replace(/[^a-z0-9']/g, '');
    return {
      raw,
      matched: clean ? spokenSet.has(clean) : true,
    };
  });
  const missing = tokens.filter((t) => !t.matched).map((t) => t.raw);
  return { tokens, missing };
}

export default function GrammarPage() {
  const [mode, setMode] = useState('lessons'); // 'lessons' | 'daily'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(GRAMMAR_TOPICS[0].id);

  // Quiz state
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Interactive practice exercises state
  const [practiceInputs, setPracticeInputs] = useState({});
  const [practiceChecked, setPracticeChecked] = useState({});
  const [practiceHints, setPracticeHints] = useState({});

  // Voice practice modal state
  const [practiceExample, setPracticeExample] = useState(null);

  const {
    progress,
    averageQuizScore,
    saveGrammarQuizResult,
    toggleGrammarTopicComplete,
    toggleGrammarBookmark,
    logSpeakingPractice,
  } = useProgress();
  const {
    ttsSupported,
    sttSupported,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    speakTelugu,
    speakBilingual,
    startListening,
    stopListening,
  } = useSpeech();

  const completedCount = progress.completedGrammarIds.length;
  const totalCount = GRAMMAR_TOPICS.length;
  const remainingCount = Math.max(0, totalCount - completedCount);
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const bookmarkedIds = progress.bookmarkedGrammarIds || [];
  const recentGrammar = (progress.recentActivity || [])
    .filter((item) => item.type === 'grammar')
    .slice(0, 3);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRAMMAR_TOPICS.filter((t) => {
      const matchCat = categoryFilter === 'All' || t.category === categoryFilter;
      const matchLvl = levelFilter === 'All' || t.level === levelFilter;
      const isDone = progress.completedGrammarIds.includes(t.id);
      const isSaved = bookmarkedIds.includes(t.id);
      const matchStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Completed' && isDone) ||
        (statusFilter === 'Pending' && !isDone) ||
        (statusFilter === 'Bookmarked' && isSaved);
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.englishExplanation.toLowerCase().includes(q) ||
        t.teluguExplanation.toLowerCase().includes(q) ||
        t.examples.some(
          (e) => e.en.toLowerCase().includes(q) || e.te.toLowerCase().includes(q)
        );
      return matchCat && matchLvl && matchStatus && matchSearch;
    });
  }, [
    categoryFilter,
    levelFilter,
    statusFilter,
    searchQuery,
    progress.completedGrammarIds,
    bookmarkedIds,
  ]);

  const topic =
    filteredTopics.find((t) => t.id === selectedId) ||
    filteredTopics[0] ||
    GRAMMAR_TOPICS[0];

  const currentIdx = GRAMMAR_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? GRAMMAR_TOPICS[currentIdx - 1] : null;
  const nextTopic =
    currentIdx < GRAMMAR_TOPICS.length - 1 ? GRAMMAR_TOPICS[currentIdx + 1] : null;

  const savedScore = progress.quizScores[topic.id];
  const isCompleted = progress.completedGrammarIds.includes(topic.id);

  const handleSelectTopic = (id) => {
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
    setPracticeInputs({});
    setPracticeChecked({});
    setPracticeHints({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const openPractice = (exObj) => {
    setTranscript('');
    setPracticeExample(exObj);
  };

  const closePractice = () => {
    stopListening();
    setPracticeExample(null);
  };

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch + Progress */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge color="purple" className="mb-2">
            Grammar Academy • {totalCount} Lessons &amp; All 12 Tenses
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Master English Grammar Step by Step
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Teacher-style English &amp; Telugu lessons, 15 real-life examples, +/-/? structures, voice practice, and 10-question quizzes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            size="sm"
            variant={mode === 'lessons' ? 'primary' : 'outline'}
            onClick={() => setMode('lessons')}
          >
            <BookOpen className="w-4 h-4" />
            All Lessons ({totalCount})
          </Button>
          <Button
            size="sm"
            variant={mode === 'daily' ? 'primary' : 'outline'}
            onClick={() => setMode('daily')}
          >
            <Flame className="w-4 h-4 text-orange-400" />
            Daily Grammar Practice
          </Button>
        </div>
      </div>

      {/* Overall Grammar Progress Bar & Student Stats */}
      <Card className="p-4 sm:p-5 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] text-blue-200 font-medium">Total Lessons</p>
            <p className="text-xl font-bold">{totalCount}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] text-emerald-200 font-medium">Completed</p>
            <p className="text-xl font-bold">{completedCount}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] text-cyan-200 font-medium">Remaining</p>
            <p className="text-xl font-bold">{remainingCount}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] text-purple-200 font-medium">Avg Quiz Score</p>
            <p className="text-xl font-bold">{averageQuizScore}%</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10 col-span-2 sm:col-span-1">
            <p className="text-[11px] text-orange-200 font-medium">Daily Streak</p>
            <p className="text-xl font-bold flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-400" />
              {progress.streakDays} {progress.streakDays === 1 ? 'Day' : 'Days'}
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-100 mb-2">
            <span>
              Your Grammar Mastery: <strong>{completedCount} of {totalCount}</strong> lessons completed
            </span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {recentGrammar.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-blue-100">
            <span className="font-semibold text-cyan-200">Recently Studied:</span>
            {recentGrammar.map((item, idx) => (
              <span
                key={`${item.title}-${idx}`}
                className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px]"
              >
                {item.title}
              </span>
            ))}
          </div>
        )}
      </Card>

      {mode === 'daily' ? (
        <DailyGrammarPractice />
      ) : (
        <>
          {/* Search & Filters */}
          <div className="space-y-3">
            <div className="flex flex-col md:flex-row gap-3 justify-between">
              <div className="flex flex-wrap gap-2">
                {GRAMMAR_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by difficulty level"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      Level: {lvl}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by completion or bookmark status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {STATUS_FILTERS.map((st) => (
                    <option key={st} value={st}>
                      Status: {st}
                    </option>
                  ))}
                </select>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topics or examples..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Topic Selector Grid */}
            {filteredTopics.length === 0 ? (
              <Card className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                No grammar topics match your search. Try clearing the search or selecting “All”.
              </Card>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
                {filteredTopics.map((t) => {
                  const active = t.id === topic.id;
                  const done = progress.completedGrammarIds.includes(t.id);
                  const saved = bookmarkedIds.includes(t.id);
                  return (
                    <div key={t.id} className="relative group">
                      <button
                        type="button"
                        onClick={() => handleSelectTopic(t.id)}
                        className={`w-full h-full p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-blue-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1 pr-5">
                          <BookOpen className={`w-3.5 h-3.5 ${active ? 'text-cyan-200' : 'text-blue-600'}`} />
                          {done && (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${active ? 'text-emerald-200' : 'text-emerald-500'}`}
                            />
                          )}
                        </div>
                        <p className="font-bold text-xs leading-snug line-clamp-2">{t.title}</p>
                        <p
                          className={`text-[10px] mt-0.5 ${
                            active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {t.level}
                        </p>
                      </button>
                      <button
                        type="button"
                        aria-label={saved ? `Remove ${t.title} bookmark` : `Bookmark ${t.title}`}
                        onClick={() => toggleGrammarBookmark(t.id)}
                        className={`absolute top-2.5 right-2.5 p-1 rounded-lg transition-colors cursor-pointer ${
                          saved
                            ? active
                              ? 'text-amber-300'
                              : 'text-amber-500'
                            : active
                              ? 'text-white/60 hover:text-white'
                              : 'text-slate-300 dark:text-slate-600 hover:text-amber-500'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Topic Content */}
          <Card className="p-5 sm:p-8 space-y-8">
            {/* Lesson Header + Prev/Next + Complete Toggle */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge color="cyan">{topic.category}</Badge>
                  <Badge color="blue">{topic.level}</Badge>
                  {savedScore !== undefined && (
                    <Badge color="emerald">Best Quiz Score: {savedScore}%</Badge>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                  {topic.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  {topic.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant={bookmarkedIds.includes(topic.id) ? 'primary' : 'outline'}
                  onClick={() => toggleGrammarBookmark(topic.id)}
                >
                  <Bookmark
                    className={`w-4 h-4 ${
                      bookmarkedIds.includes(topic.id) ? 'fill-current text-amber-300' : 'text-amber-500'
                    }`}
                  />
                  {bookmarkedIds.includes(topic.id) ? 'Bookmarked' : 'Bookmark'}
                </Button>
                <Button
                  size="sm"
                  variant={isCompleted ? 'outline' : 'primary'}
                  onClick={() => toggleGrammarTopicComplete(topic.id, topic.title)}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      Mark Completed
                    </>
                  )}
                </Button>

                {prevTopic && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleSelectTopic(prevTopic.id)}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Prev
                  </Button>
                )}
                {nextTopic && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleSelectTopic(nextTopic.id)}
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Quick Formula & Memory Trick */}
            <div className="grid md:grid-cols-2 gap-4">
              {topic.quickFormula && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-500/10 border border-blue-200/80 dark:border-blue-800/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300 mb-1">
                    Quick Formula
                  </p>
                  <p className="text-sm font-semibold font-mono text-navy-900 dark:text-white">
                    {topic.quickFormula}
                  </p>
                </div>
              )}

              {topic.memoryTrick && (
                <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1 inline-flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5" /> Easy Memory Trick
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {topic.memoryTrick}
                  </p>
                </div>
              )}
            </div>

            {/* Positive / Negative / Interrogative Structures */}
            {topic.structures && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Sentence Structures (+ / − / ?)
                </h3>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/70">
                    <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1">
                      Positive (+)
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {topic.structures.positive}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/70">
                    <p className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300 mb-1">
                      Negative (−)
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {topic.structures.negative}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-800/70">
                    <p className="text-xs font-bold uppercase text-blue-700 dark:text-cyan-300 mb-1">
                      Interrogative (?)
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {topic.structures.interrogative}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* English & Telugu Teacher Explanations */}
            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                  Step-by-Step English Explanation
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {topic.englishExplanation}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                    తెలుగు వివరణ (Telugu Explanation)
                  </h3>
                  {ttsSupported && (
                    <button
                      type="button"
                      onClick={() => speakTelugu(topic.teluguExplanation, `${topic.id}-te-exp`)}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200 hover:bg-purple-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> తెలుగు వినండి
                    </button>
                  )}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {topic.teluguExplanation}
                </p>
              </div>
            </div>

            {/* Key Rules */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white">Key Rules to Remember</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {topic.rules.map((rule, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-slate-700 text-sm flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 15 Practical Real-Life Examples with Listen & Practice */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Practical Real-Life Examples ({topic.examples.length})
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Click Listen or Practice to improve pronunciation
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                {topic.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <Badge color="slate">{ex.tag || 'Daily Life'}</Badge>
                        <span className="text-[11px] font-semibold text-slate-400">#{i + 1}</span>
                      </div>
                      <p className="text-sm font-semibold text-navy-900 dark:text-white">
                        {ex.en}
                      </p>
                      <p className="text-xs text-blue-700 dark:text-cyan-300 mt-1">{ex.te}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {ttsSupported && (
                        <>
                          <button
                            type="button"
                            onClick={() => speak(ex.en, `${topic.id}-ex-${i}`)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Listen EN
                          </button>
                          <button
                            type="button"
                            onClick={() => speak(ex.en, `${topic.id}-ex-${i}-slow`, { rate: 0.65 })}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Slow
                          </button>
                          <button
                            type="button"
                            onClick={() => speakTelugu(ex.te, `${topic.id}-ex-${i}-te`)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-100 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> తెలుగు
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              speakBilingual(ex.en, ex.te, `${topic.id}-ex-${i}-bi`)
                            }
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 inline-flex items-center gap-1 cursor-pointer"
                          >
                            EN + TE
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => openPractice(ex)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300 hover:bg-purple-100 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" /> Practice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Conversation Example (when available) */}
            {topic.conversation && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-500" />
                  Daily Conversation: {topic.conversation.title}
                </h3>
                <div className="space-y-2.5">
                  {topic.conversation.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wide text-purple-600 dark:text-purple-300">
                          {line.speaker}
                        </span>
                        <p className="text-sm font-semibold text-navy-900 dark:text-white">
                          {line.en}
                        </p>
                        <p className="text-xs text-blue-700 dark:text-cyan-300 mt-0.5">{line.te}</p>
                      </div>
                      {ttsSupported && (
                        <div className="flex flex-wrap gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => speak(line.en, `${topic.id}-conv-${idx}`)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> EN
                          </button>
                          <button
                            type="button"
                            onClick={() => speakTelugu(line.te, `${topic.id}-conv-${idx}-te`)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-100 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> తెలుగు
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Practice Exercises (when available) */}
            {topic.practiceExercises?.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-500" />
                  Practice Exercises (Fill in &amp; Check)
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {topic.practiceExercises.map((exItem, idx) => {
                    const userVal = practiceInputs[idx] || '';
                    const isChecked = Boolean(practiceChecked[idx]);
                    const isCorrect =
                      isChecked &&
                      userVal.trim().toLowerCase() === exItem.answer.trim().toLowerCase();
                    const showHint = Boolean(practiceHints[idx]);
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5"
                      >
                        <p className="text-sm font-semibold text-navy-900 dark:text-white">
                          {idx + 1}. {exItem.prompt}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <input
                            type="text"
                            value={userVal}
                            onChange={(e) => {
                              setPracticeInputs((prev) => ({ ...prev, [idx]: e.target.value }));
                              if (isChecked) {
                                setPracticeChecked((prev) => ({ ...prev, [idx]: false }));
                              }
                            }}
                            placeholder="Type your answer..."
                            className="flex-1 min-w-[140px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() =>
                              setPracticeChecked((prev) => ({ ...prev, [idx]: true }))
                            }
                          >
                            Check
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setPracticeHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                          >
                            {showHint ? 'Hide Hint' : 'Hint'}
                          </Button>
                        </div>
                        {showHint && exItem.hint && (
                          <p className="text-xs text-amber-700 dark:text-amber-300">
                            Hint: {exItem.hint}
                          </p>
                        )}
                        {isChecked && (
                          <p
                            className={`text-xs font-semibold ${
                              isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {isCorrect
                              ? `Correct! Answer: ${exItem.answer}`
                              : `Expected answer: ${exItem.answer}`}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Common Mistakes */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Common Mistakes &amp; Corrections
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {topic.commonMistakes.map((m, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-1.5 text-sm"
                  >
                    <p className="text-red-600 dark:text-red-400">
                      <strong>Wrong:</strong> <span className="line-through">{m.wrong}</span>
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                      <strong>Right:</strong> {m.right}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{m.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 10-Question Interactive Quiz */}
            <GrammarQuiz
              quiz={topic.quiz}
              answers={answers}
              submitted={submitted}
              onAnswer={handleAnswer}
              onSubmit={(scorePercent) => {
                setSubmitted(true);
                saveGrammarQuizResult(topic.id, topic.title, scorePercent);
              }}
              onRetry={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              title={`${topic.title} — Practice Quiz (${topic.quiz.length} Questions)`}
            />

            {/* Bottom Prev / Next Lesson Bar */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {prevTopic ? (
                <Button variant="outline" onClick={() => handleSelectTopic(prevTopic.id)}>
                  <ArrowLeft className="w-4 h-4" />
                  Previous: {prevTopic.title}
                </Button>
              ) : (
                <div />
              )}

              {nextTopic && (
                <Button onClick={() => handleSelectTopic(nextTopic.id)}>
                  Next: {nextTopic.title}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Card>
        </>
      )}

      {/* Speaking & Pronunciation Modal for Grammar Examples */}
      {practiceExample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
          <Card className="w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <Badge color="purple">Grammar Speaking Practice</Badge>
              <button
                type="button"
                onClick={closePractice}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 cursor-pointer"
                aria-label="Close practice modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Read this grammar example aloud:
              </p>
              <p className="text-lg font-bold text-navy-900 dark:text-white">
                {practiceExample.en}
              </p>
              <p className="text-sm text-blue-600 dark:text-cyan-300">{practiceExample.te}</p>
            </div>

            {speechError && (
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl">
                {speechError}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5">
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(practiceExample.en, 'grammar-practice-tts')}
              >
                <Volume2 className="w-4 h-4 text-blue-600" />
                Hear English
              </Button>
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(practiceExample.en, 'grammar-practice-slow', { rate: 0.65 })}
              >
                <Volume2 className="w-4 h-4 text-cyan-500" />
                Slow (0.65x)
              </Button>
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speakTelugu(practiceExample.te, 'grammar-practice-te')}
              >
                <Volume2 className="w-4 h-4 text-emerald-500" />
                Hear తెలుగు
              </Button>

              {sttSupported ? (
                <>
                  <Button
                    variant={isListening ? 'accent' : 'primary'}
                    onClick={() => (isListening ? stopListening() : startListening())}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-4 h-4" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" />
                        Start Speaking
                      </>
                    )}
                  </Button>
                  {transcript && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setTranscript('');
                        startListening();
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                      Try Again
                    </Button>
                  )}
                </>
              ) : (
                <p className="w-full text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl">
                  Speech recognition is not supported in this browser. You can still listen to English and Telugu audio above, or open SpeakUp Academy in Chrome or Edge to use the microphone.
                </p>
              )}
            </div>

            {transcript && (() => {
              const { tokens, missing } = compareSpokenWords(practiceExample.en, transcript);
              return (
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-800/70 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Recognized speech:
                    </p>
                    <p className="text-sm font-medium text-navy-900 dark:text-white">
                      “{transcript}”
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                      Word comparison (green = heard, amber = missing or different):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tokens.map((tok, i) => (
                        <span
                          key={i}
                          className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
                            tok.matched
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 underline decoration-wavy'
                          }`}
                        >
                          {tok.raw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {missing.length === 0
                      ? 'Great! All target words were recognized. Listen at normal speed and try speaking smoothly.'
                      : `Tip: Practice the highlighted words (${missing.slice(0, 4).join(', ')}) slowly using the Slow (0.65x) button, then try again.`}
                  </p>
                </div>
              );
            })()}

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <Button
                variant="secondary"
                onClick={() => {
                  logSpeakingPractice(topic.title, 3);
                  closePractice();
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Practice (+3 min)
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
