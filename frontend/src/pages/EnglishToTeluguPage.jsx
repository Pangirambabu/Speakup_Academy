import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Flame,
  Languages,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ALL_EN_TO_TE_SENTENCES,
  EN_TO_TE_CATEGORIES,
  getDailyEnToTeSentences,
} from '../data/englishToTeluguData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const LEVEL_COLORS = {
  Beginner: 'cyan',
  Intermediate: 'purple',
  Advanced: 'orange',
};

export default function EnglishToTeluguPage() {
  const [mode, setMode] = useState('browse'); // 'browse' | 'daily' | 'favorites' | 'practice' | 'quiz'
  const [selectedCatId, setSelectedCatId] = useState(EN_TO_TE_CATEGORIES[0].id);
  const [levelFilter, setLevelFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [slowMode, setSlowMode] = useState(false);

  // Practice mode state
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [showTelugu, setShowTelugu] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const { progress, toggleSentenceComplete, toggleBookmark, saveCategoryQuizResult } = useProgress();
  const { ttsSupported, speakingId, speak, speakTelugu, stopSpeaking } = useSpeech();

  const completedIds = progress.completedSentenceIds || [];
  const bookmarkedIds = progress.bookmarkedSentenceIds || [];
  const activeCategory =
    EN_TO_TE_CATEGORIES.find((c) => c.id === selectedCatId) || EN_TO_TE_CATEGORIES[0];

  const dailySentences = useMemo(() => getDailyEnToTeSentences(), []);

  const filteredSentences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const source =
      mode === 'daily'
        ? dailySentences
        : mode === 'favorites'
        ? ALL_EN_TO_TE_SENTENCES.filter((s) => bookmarkedIds.includes(s.id))
        : activeCategory.sentences.map((s) => ({
            ...s,
            categoryName: activeCategory.name,
            categoryTeName: activeCategory.teName,
          }));

    return source.filter((item) => {
      const matchLvl = levelFilter === 'All' || item.level === levelFilter;
      const matchSearch =
        !q ||
        item.en.toLowerCase().includes(q) ||
        item.te.toLowerCase().includes(q) ||
        item.tePronunciation.toLowerCase().includes(q);
      return matchLvl && matchSearch;
    });
  }, [mode, dailySentences, activeCategory, levelFilter, searchQuery]);

  const practiceList = filteredSentences.length
    ? filteredSentences
    : activeCategory.sentences;
  const safePracticeIdx = practiceIdx % practiceList.length;
  const practiceItem = practiceList[safePracticeIdx];

  const handleSelectCategory = (id) => {
    setSelectedCatId(id);
    setPracticeIdx(0);
    setShowTelugu(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  // Quiz calculations
  const quizCorrect = activeCategory.quiz.reduce(
    (sum, q, idx) => (quizAnswers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const quizPercent = Math.round((quizCorrect / activeCategory.quiz.length) * 100);
  const savedBest = (progress.categoryQuizScores || {})[`et-${activeCategory.id}`];

  return (
    <div className="space-y-6">
      {/* Header + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge color="purple" className="mb-2">
            <Languages className="w-3.5 h-3.5" /> English to Telugu Learning • 600 Sentences
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            English + Telugu Sentence Learning
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            ఇంగ్లీష్ వాక్యాలకు సులభమైన తెలుగు అర్థాలు, ఉచ్చారణ మరియు ఆడియోతో నేర్చుకోండి.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPracticeIdx(0);
            }}
            placeholder="Search English, Telugu, or phonetics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 5 Mode Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          {
            id: 'browse',
            title: '12 Categories (600)',
            sub: 'విభాగాల వారీగా',
            icon: BookOpen,
          },
          {
            id: 'daily',
            title: 'Daily 10 Sentences',
            sub: 'ఈరోజు 10 వాక్యాలు',
            icon: Flame,
          },
          {
            id: 'favorites',
            title: `Favorites (${ALL_EN_TO_TE_SENTENCES.filter((s) => bookmarkedIds.includes(s.id)).length})`,
            sub: 'ఇష్టమైన వాక్యాలు',
            icon: Bookmark,
          },
          {
            id: 'practice',
            title: 'Practice Mode',
            sub: 'గుర్తుచేసుకోండి',
            icon: Sparkles,
          },
          {
            id: 'quiz',
            title: 'Quiz Section',
            sub: 'పరీక్ష రాయండి',
            icon: Award,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
                  : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <Icon className="w-5 h-5 mb-1.5" />
              <p className="font-bold text-sm">{tab.title}</p>
              <p className={`text-xs ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {tab.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* 12 Category Pills (shown in browse, practice, quiz) */}
      {mode !== 'daily' && mode !== 'favorites' && (
        <div className="flex flex-wrap gap-2">
          {EN_TO_TE_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory.id;
            const done = cat.sentences.filter((s) => completedIds.includes(s.id)).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-navy-800 text-slate-500'
                  }`}
                >
                  {done}/{cat.sentences.length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Banner */}
      <Card className="p-6 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <Badge color="orange">
              {mode === 'daily' ? 'Daily Learning • 10 New Sentences' : activeCategory.badge}
            </Badge>
            <h2 className="text-2xl font-bold">
              {mode === 'daily'
                ? 'Today’s 10 English + Telugu Sentences'
                : `${activeCategory.name} — ${activeCategory.teName}`}
            </h2>
            <p className="text-sm text-blue-100">
              {mode === 'daily'
                ? 'Learn 10 fresh everyday sentences today with English & Telugu audio.'
                : activeCategory.description}
            </p>
          </div>
        </div>
      </Card>

      {/* Level Filters & Slow Pronunciation Toggle */}
      {(mode === 'browse' || mode === 'daily' || mode === 'favorites') && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-purple-600 text-white'
                    : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-purple-400'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSlowMode((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              slowMode
                ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {slowMode ? '🐢 Slow Pronunciation: ON (0.62x)' : '⚡ Speed: Normal (0.92x)'}
          </button>
        </div>
      )}

      {/* BROWSE, DAILY & FAVORITES LIST VIEW */}
      {(mode === 'browse' || mode === 'daily' || mode === 'favorites') && (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredSentences.length === 0 ? (
            <Card className="md:col-span-2 p-10 text-center text-slate-500 dark:text-slate-400">
              No sentences match your search or level filter.
            </Card>
          ) : (
            filteredSentences.map((item) => {
              const isDone = completedIds.includes(item.id);
              const isPlayingEn = speakingId === `et-en-${item.id}`;
              const isPlayingTe = speakingId === `et-te-${item.id}`;

              return (
                <Card
                  key={item.id}
                  className={`p-5 space-y-3.5 transition-all ${
                    isDone
                      ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/15'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge color={LEVEL_COLORS[item.level] || 'blue'}>{item.level}</Badge>
                      {mode === 'daily' && (
                        <Badge color="slate">{item.categoryName}</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(item.id)}
                        aria-label="Favorite sentence"
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          bookmarkedIds.includes(item.id)
                            ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
                        }`}
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            bookmarkedIds.includes(item.id) ? 'fill-current' : ''
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSentenceComplete(item.id, item.en)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                          isDone
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                        {isDone ? 'Learned' : 'Mark Learned'}
                      </button>
                    </div>
                  </div>

                  {/* Highlighted English & Telugu */}
                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/35 border border-blue-200/70 dark:border-blue-800/60">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 block mb-0.5">
                        English
                      </span>
                      <p className="text-base font-bold text-navy-900 dark:text-white">
                        {item.en}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-purple-50/80 dark:bg-purple-950/35 border border-purple-200/70 dark:border-purple-800/60">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 block mb-0.5">
                        తెలుగు అర్థం (Telugu Meaning)
                      </span>
                      <p className="text-base font-semibold text-navy-900 dark:text-cyan-200">
                        {item.te}
                      </p>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
                        Pronunciation: {item.tePronunciation}
                      </p>
                    </div>
                  </div>

                  {/* Read English & Read Telugu Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!ttsSupported}
                      onClick={() =>
                        isPlayingEn
                          ? stopSpeaking()
                          : speak(item.en, `et-en-${item.id}`, slowMode ? 0.62 : 0.92)
                      }
                    >
                      <Volume2 className="w-4 h-4 text-blue-600" />
                      {isPlayingEn ? 'Stop' : 'Read English'}
                    </Button>

                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={!ttsSupported}
                      onClick={() =>
                        isPlayingTe
                          ? stopSpeaking()
                          : speakTelugu(
                              item.te,
                              `et-te-${item.id}`,
                              item.tePronunciation,
                              slowMode ? 0.62 : 0.88
                            )
                      }
                    >
                      <Volume2 className="w-4 h-4 text-emerald-500" />
                      {isPlayingTe ? 'Stop' : 'Read Telugu'}
                    </Button>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* PRACTICE MODE (FLASHCARD RECALL) */}
      {mode === 'practice' && practiceItem && (
        <Card className="p-6 sm:p-10 max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Badge color={LEVEL_COLORS[practiceItem.level] || 'blue'}>
              {practiceItem.level}
            </Badge>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Card {safePracticeIdx + 1} of {practiceList.length}
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-2 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              Read &amp; Recall the Telugu Meaning
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
              {practiceItem.en}
            </p>
          </div>

          {showTelugu ? (
            <div className="p-6 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                తెలుగు అర్థం &amp; ఉచ్చారణ
              </p>
              <p className="text-xl font-bold text-navy-900 dark:text-cyan-200">
                {practiceItem.te}
              </p>
              <p className="text-sm font-mono text-slate-600 dark:text-slate-300">
                {practiceItem.tePronunciation}
              </p>
            </div>
          ) : (
            <div className="text-center">
              <Button variant="outline" onClick={() => setShowTelugu(true)}>
                <Eye className="w-4 h-4" />
                Reveal Telugu Meaning
              </Button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              disabled={!ttsSupported}
              onClick={() => speak(practiceItem.en, `prac-en-${practiceItem.id}`)}
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              Read English
            </Button>
            <Button
              variant="secondary"
              disabled={!ttsSupported}
              onClick={() =>
                speakTelugu(
                  practiceItem.te,
                  `prac-te-${practiceItem.id}`,
                  practiceItem.tePronunciation
                )
              }
            >
              <Volume2 className="w-4 h-4 text-emerald-500" />
              Read Telugu
            </Button>
            {showTelugu && (
              <Button variant="ghost" onClick={() => setShowTelugu(false)}>
                <EyeOff className="w-4 h-4" />
                Hide
              </Button>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setPracticeIdx((prev) =>
                  prev === 0 ? practiceList.length - 1 : prev - 1
                );
                setShowTelugu(false);
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            <Button
              variant={completedIds.includes(practiceItem.id) ? 'outline' : 'primary'}
              onClick={() => toggleSentenceComplete(practiceItem.id, practiceItem.en)}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completedIds.includes(practiceItem.id) ? 'Learned' : 'Mark Learned'}
            </Button>

            <Button
              onClick={() => {
                setPracticeIdx((prev) => (prev + 1) % practiceList.length);
                setShowTelugu(false);
              }}
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* QUIZ SECTION */}
      {mode === 'quiz' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white">
                {activeCategory.name} ({activeCategory.teName}) — Quiz
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Test your English-to-Telugu understanding!
              </p>
            </div>
            {savedBest !== undefined && (
              <Badge color="emerald">Best Score: {savedBest}%</Badge>
            )}
          </div>

          <div className="space-y-4">
            {activeCategory.quiz.map((q, qIdx) => {
              const selected = quizAnswers[qIdx];
              return (
                <div
                  key={qIdx}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-800/50 space-y-3"
                >
                  <p className="font-semibold text-sm sm:text-base text-navy-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = selected === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let style =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 hover:border-blue-400';

                      if (quizSubmitted) {
                        if (isCorrect) {
                          style =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200';
                        } else if (isChosen && !isCorrect) {
                          style =
                            'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-200';
                        }
                      } else if (isChosen) {
                        style =
                          'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-cyan-300';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            if (!quizSubmitted) {
                              setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                            }
                          }}
                          className={`p-3 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between gap-2 cursor-pointer ${style}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {quizSubmitted && isChosen && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {!quizSubmitted ? (
              <Button
                onClick={() => {
                  setQuizSubmitted(true);
                  saveCategoryQuizResult(
                    `et-${activeCategory.id}`,
                    `${activeCategory.name} (EN→TE)`,
                    quizPercent
                  );
                }}
                disabled={Object.keys(quizAnswers).length < activeCategory.quiz.length}
              >
                <Award className="w-4 h-4" />
                Submit Quiz
              </Button>
            ) : (
              <>
                <div className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-sm font-bold text-blue-700 dark:text-cyan-300">
                  Score: {quizCorrect}/{activeCategory.quiz.length} ({quizPercent}%)
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry Quiz
                </Button>
              </>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
