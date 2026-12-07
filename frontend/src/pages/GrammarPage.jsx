import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Lightbulb,
  Mic,
  MicOff,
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

export default function GrammarPage() {
  const [mode, setMode] = useState('lessons'); // 'lessons' | 'daily'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(GRAMMAR_TOPICS[0].id);

  // Quiz state
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Voice practice modal state
  const [practiceExample, setPracticeExample] = useState(null);

  const { progress, saveGrammarQuizResult, toggleGrammarTopicComplete, logSpeakingPractice } =
    useProgress();
  const {
    ttsSupported,
    sttSupported,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    startListening,
    stopListening,
  } = useSpeech();

  const completedCount = progress.completedGrammarIds.length;
  const totalCount = GRAMMAR_TOPICS.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRAMMAR_TOPICS.filter((t) => {
      const matchCat = categoryFilter === 'All' || t.category === categoryFilter;
      const matchLvl = levelFilter === 'All' || t.level === levelFilter;
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.englishExplanation.toLowerCase().includes(q) ||
        t.teluguExplanation.toLowerCase().includes(q) ||
        t.examples.some(
          (e) => e.en.toLowerCase().includes(q) || e.te.toLowerCase().includes(q)
        );
      return matchCat && matchLvl && matchSearch;
    });
  }, [categoryFilter, levelFilter, searchQuery]);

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

      {/* Overall Grammar Progress Bar */}
      <Card className="p-4 sm:p-5 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0">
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
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleSelectTopic(t.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-blue-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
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
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  తెలుగు వివరణ (Telugu Explanation)
                </h3>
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

                    <div className="flex items-center gap-2 pt-1">
                      {ttsSupported && (
                        <button
                          type="button"
                          onClick={() => speak(ex.en, `${topic.id}-ex-${i}`)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Listen
                        </button>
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

            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(practiceExample.en, 'grammar-practice-tts')}
              >
                <Volume2 className="w-4 h-4" />
                Hear Example
              </Button>

              {sttSupported && (
                <Button
                  variant={isListening ? 'accent' : 'primary'}
                  onClick={() => (isListening ? stopListening() : startListening())}
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      Stop Mic
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      Speak Now
                    </>
                  )}
                </Button>
              )}
            </div>

            {transcript && (
              <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1">
                  What we heard:
                </p>
                <p className="text-sm font-medium text-navy-900 dark:text-white">
                  “{transcript}”
                </p>
              </div>
            )}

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
