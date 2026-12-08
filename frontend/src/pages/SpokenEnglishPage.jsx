import { useMemo, useState } from 'react';
import {
  Award,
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
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_SENTENCES,
  SPOKEN_LIBRARY,
  getDailyChallengeSentences,
} from '../data/spokenLibrary';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const LEVEL_BADGE_COLOR = {
  Beginner: 'cyan',
  Intermediate: 'purple',
  Advanced: 'orange',
};

function evaluatePronunciation(target, spoken) {
  const clean = (txt) =>
    txt
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

  const targetWords = clean(target);
  const spokenWords = clean(spoken);
  if (!targetWords.length || !spokenWords.length) {
    return { score: 0, matched: [], missed: targetWords };
  }

  const spokenSet = new Set(spokenWords);
  const matched = targetWords.filter((w) => spokenSet.has(w));
  const missed = targetWords.filter((w) => !spokenSet.has(w));
  const score = Math.round((matched.length / targetWords.length) * 100);
  return { score, matched, missed };
}

export default function SpokenEnglishPage() {
  const [viewMode, setViewMode] = useState('library'); // 'library' | 'daily' | 'revision' | 'bookmarks'
  const [selectedCatId, setSelectedCatId] = useState(SPOKEN_LIBRARY[0].id);
  const [categoryTab, setCategoryTab] = useState('sentences'); // 'sentences' | 'dialogue' | 'vocab' | 'quiz'
  const [levelFilter, setLevelFilter] = useState('All');
  const [subtopicFilter, setSubtopicFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [practiceSentence, setPracticeSentence] = useState(null);

  // Mini quiz local state per category
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Fill-in-the-blank mode for conversations
  const [fillModeDlg, setFillModeDlg] = useState({});
  const [fillInputs, setFillInputs] = useState({});

  const {
    progress,
    toggleSentenceComplete,
    toggleBookmark,
    logSpeakingPractice,
    saveCategoryQuizResult,
  } = useProgress();

  const {
    ttsSupported,
    sttSupported,
    speakingId,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    speakTelugu,
    speakBilingual,
    stopSpeaking,
    startListening,
    stopListening,
  } = useSpeech();

  const completedIds = progress.completedSentenceIds || [];
  const bookmarkedIds = progress.bookmarkedSentenceIds || [];

  const activeCategory =
    SPOKEN_LIBRARY.find((c) => c.id === selectedCatId) || SPOKEN_LIBRARY[0];

  const subtopics = useMemo(() => {
    const unique = Array.from(new Set(activeCategory.sentences.map((s) => s.subtopic)));
    return ['All', ...unique];
  }, [activeCategory]);

  const dailyChallengeSentences = useMemo(() => getDailyChallengeSentences(), []);

  const handleSelectCategory = (catId) => {
    setSelectedCatId(catId);
    setSubtopicFilter('All');
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  // Determine which sentences to display based on viewMode + filters
  const displayedSentences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let base = [];
    if (viewMode === 'daily') {
      base = dailyChallengeSentences;
    } else if (viewMode === 'revision') {
      base = ALL_SENTENCES.filter((s) => completedIds.includes(s.id));
    } else if (viewMode === 'bookmarks') {
      base = ALL_SENTENCES.filter((s) => bookmarkedIds.includes(s.id));
    } else {
      base = activeCategory.sentences.map((s) => ({
        ...s,
        categoryId: activeCategory.id,
        categoryName: activeCategory.name,
      }));
    }

    return base.filter((item) => {
      const matchLevel = levelFilter === 'All' || item.level === levelFilter;
      const matchSubtopic =
        viewMode !== 'library' ||
        subtopicFilter === 'All' ||
        item.subtopic === subtopicFilter;
      const matchSearch =
        !q ||
        item.en.toLowerCase().includes(q) ||
        item.te.toLowerCase().includes(q) ||
        item.subtopic.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchLevel && matchSubtopic && matchSearch;
    });
  }, [
    viewMode,
    dailyChallengeSentences,
    completedIds,
    bookmarkedIds,
    activeCategory,
    levelFilter,
    subtopicFilter,
    searchQuery,
  ]);

  const openPractice = (sentenceObj) => {
    setTranscript('');
    setPracticeSentence(sentenceObj);
  };

  const closePractice = () => {
    stopListening();
    setPracticeSentence(null);
  };

  const voiceFeedback = useMemo(() => {
    if (!practiceSentence || !transcript) return null;
    return evaluatePronunciation(practiceSentence.en, transcript);
  }, [practiceSentence, transcript]);

  // Quiz calculations for active category
  const quizCorrectCount = activeCategory.quiz.reduce(
    (sum, q, idx) => (quizAnswers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const quizPercent = Math.round((quizCorrectCount / activeCategory.quiz.length) * 100);
  const savedCatQuizBest = (progress.categoryQuizScores || {})[activeCategory.id];

  const renderSentenceCard = (item) => {
    const isDone = completedIds.includes(item.id);
    const isBookmarked = bookmarkedIds.includes(item.id);
    const isPlaying = speakingId === item.id;

    return (
      <div
        key={item.id}
        className={`p-5 rounded-2xl border transition-all duration-200 space-y-3.5 ${
          isDone
            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/70'
            : 'bg-white dark:bg-navy-900/90 border-slate-200 dark:border-slate-800 hover:border-blue-400/70 dark:hover:border-blue-500/60'
        }`}
      >
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge color={LEVEL_BADGE_COLOR[item.level] || 'blue'}>{item.level}</Badge>
            <Badge color="slate">{item.subtopic}</Badge>
            {viewMode !== 'library' && item.categoryName && (
              <Badge color="blue">{item.categoryName}</Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(item.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark sentence'}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => toggleSentenceComplete(item.id, item.en)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isDone
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              {isDone ? 'Completed' : 'Mark Completed'}
            </button>
          </div>
        </div>

        {/* English, Telugu, Pronunciation */}
        <div className="space-y-1.5">
          <p className="text-base sm:text-lg font-bold text-navy-900 dark:text-white leading-snug">
            {item.en}
          </p>
          <p className="text-sm sm:text-base font-medium text-blue-700 dark:text-cyan-300">
            {item.te}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-600 dark:text-slate-300">Pronunciation:</span>{' '}
            <span className="font-mono">{item.pronunciation}</span>
          </p>
        </div>

        {/* Usage Example & Grammar Tip */}
        <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200/70 dark:border-slate-700/70 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-200 block mb-0.5">
              Real-Life Usage:
            </span>
            <span className="text-slate-600 dark:text-slate-300">{item.example}</span>
          </div>

          <div className="p-3 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/70 dark:border-purple-800/60 text-xs">
            <span className="font-bold text-purple-700 dark:text-purple-300 inline-flex items-center gap-1 mb-0.5">
              <Lightbulb className="w-3.5 h-3.5" /> Grammar Tip:
            </span>
            <span className="text-slate-700 dark:text-slate-300 block">{item.grammarTip}</span>
          </div>
        </div>

        {/* Audio Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button
            size="sm"
            variant="outline"
            disabled={!ttsSupported}
            onClick={() => (isPlaying ? stopSpeaking() : speak(item.en, item.id))}
          >
            {isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 text-red-500" />
                Stop
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-blue-600" />
                Listen EN
              </>
            )}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!ttsSupported}
            onClick={() =>
              speakingId === `${item.id}-te`
                ? stopSpeaking()
                : speakTelugu(item.te, `${item.id}-te`)
            }
          >
            <Volume2 className="w-4 h-4 text-emerald-500" />
            {speakingId === `${item.id}-te` ? 'Stop TE' : 'తెలుగు'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={!ttsSupported}
            onClick={() => speakBilingual(item.en, item.te, `${item.id}-bi`)}
          >
            <Volume2 className="w-4 h-4 text-purple-500" />
            EN + తెలుగు
          </Button>
          <Button size="sm" onClick={() => openPractice(item)}>
            <Mic className="w-4 h-4" />
            Practice
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header + Global Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge color="cyan" className="mb-2">
            SpeakUp English Speaking Library • 500 Sentences
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Spoken English &amp; Conversation Library
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            10 categories × 50 practical sentences with Telugu meanings, phonetics, dialogues, vocabulary &amp; quizzes.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search English or Telugu..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Mode Switcher + Progress Summary */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setViewMode('library')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            viewMode === 'library'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
              : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <BookOpen className="w-5 h-5" />
            <span className="text-xs font-bold opacity-90">{completedIds.length}/500</span>
          </div>
          <p className="font-bold text-sm">All 10 Categories</p>
          <p className={`text-xs ${viewMode === 'library' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
            Full speaking library
          </p>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('daily')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            viewMode === 'daily'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
              : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <Flame className={`w-5 h-5 ${viewMode === 'daily' ? 'text-orange-200' : 'text-orange-500'}`} />
            <span className="text-xs font-bold opacity-90">
              {dailyChallengeSentences.filter((s) => completedIds.includes(s.id)).length}/10
            </span>
          </div>
          <p className="font-bold text-sm">Daily Challenge</p>
          <p className={`text-xs ${viewMode === 'daily' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
            10 fresh sentences today
          </p>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('revision')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            viewMode === 'revision'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
              : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <RotateCcw className={`w-5 h-5 ${viewMode === 'revision' ? 'text-cyan-200' : 'text-emerald-500'}`} />
            <span className="text-xs font-bold opacity-90">{completedIds.length}</span>
          </div>
          <p className="font-bold text-sm">Daily Revision</p>
          <p className={`text-xs ${viewMode === 'revision' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
            Revise learned sentences
          </p>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('bookmarks')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            viewMode === 'bookmarks'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
              : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <Bookmark className={`w-5 h-5 ${viewMode === 'bookmarks' ? 'text-amber-200' : 'text-amber-500'}`} />
            <span className="text-xs font-bold opacity-90">{bookmarkedIds.length}</span>
          </div>
          <p className="font-bold text-sm">Bookmarked</p>
          <p className={`text-xs ${viewMode === 'bookmarks' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
            Saved favorites
          </p>
        </button>
      </div>

      {/* Category Pills (Library Mode) */}
      {viewMode === 'library' && (
        <div className="flex flex-wrap gap-2">
          {SPOKEN_LIBRARY.map((cat) => {
            const catDone = cat.sentences.filter((s) => completedIds.includes(s.id)).length;
            const active = cat.id === activeCategory.id;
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
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {catDone}/{cat.sentences.length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Category Banner & Sub-Tabs (Library Mode) */}
      {viewMode === 'library' && (
        <Card className="p-6 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge color="orange">{activeCategory.badge}</Badge>
              <h2 className="text-2xl font-bold">{activeCategory.name}</h2>
              <p className="text-sm text-blue-100 max-w-2xl">{activeCategory.description}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'sentences', label: `Sentences (${activeCategory.sentences.length})` },
                { id: 'dialogue', label: `Conversations (${activeCategory.dialogues.length})` },
                { id: 'vocab', label: `Vocabulary (${activeCategory.vocabulary.length})` },
                { id: 'quiz', label: 'Mini Quiz' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    categoryTab === tab.id
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Difficulty & Subtopic Filters (when viewing sentences) */}
      {(viewMode !== 'library' || categoryTab === 'sentences') && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

          {viewMode === 'library' && (
            <select
              aria-label="Filter by subtopic"
              value={subtopicFilter}
              onChange={(e) => setSubtopicFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {subtopics.map((st) => (
                <option key={st} value={st}>
                  {st === 'All' ? 'All Subtopics (10)' : st}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      {(viewMode !== 'library' || categoryTab === 'sentences') && (
        <div className="space-y-4">
          {displayedSentences.length === 0 ? (
            <Card className="p-10 text-center text-slate-500 dark:text-slate-400">
              {viewMode === 'bookmarks'
                ? 'No bookmarked sentences yet. Click the bookmark icon on any sentence to save it here.'
                : viewMode === 'revision'
                ? 'No completed sentences to revise yet. Mark sentences as completed to build your revision list.'
                : 'No sentences match your current search or filters.'}
            </Card>
          ) : (
            <div className="grid gap-4">
              {displayedSentences.map((item) => renderSentenceCard(item))}
            </div>
          )}
        </div>
      )}

      {/* CONVERSATION MODE TAB */}
      {viewMode === 'library' && categoryTab === 'dialogue' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {activeCategory.dialogues.map((dlg, dIdx) => {
            const dlgKey = `${activeCategory.id}-${dIdx}`;
            const isFillMode = Boolean(fillModeDlg[dlgKey]);

            return (
              <Card key={dlg.title} className="p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    {dlg.situation && (
                      <Badge color="cyan" className="mb-1.5">{dlg.situation}</Badge>
                    )}
                    <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-purple-600 shrink-0" />
                      {dlg.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      size="sm"
                      variant={isFillMode ? 'primary' : 'ghost'}
                      onClick={() =>
                        setFillModeDlg((prev) => ({ ...prev, [dlgKey]: !prev[dlgKey] }))
                      }
                    >
                      {isFillMode ? 'Show Full Text' : 'Fill-in Practice'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!ttsSupported}
                      onClick={() =>
                        speak(
                          dlg.lines.map((l) => l.en).join(' '),
                          `${activeCategory.id}-dlg-${dIdx}`
                        )
                      }
                    >
                      <Volume2 className="w-4 h-4" />
                      Listen All
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {dlg.lines.map((line, i) => {
                    const roleName =
                      line.speaker === 'A'
                        ? dlg.roleA || 'Speaker A'
                        : dlg.roleB || 'Speaker B';

                    const words = line.en.split(' ');
                    const targetIdx = Math.max(1, Math.floor(words.length / 2));
                    const rawTarget = words[targetIdx] || '';
                    const cleanTarget = rawTarget.replace(/[^a-zA-Z0-9']/g, '');
                    const inputKey = `${dlgKey}-${i}`;
                    const userVal = fillInputs[inputKey] || '';
                    const isMatched =
                      userVal.trim().toLowerCase() === cleanTarget.toLowerCase();

                    return (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border ${
                          line.speaker === 'A'
                            ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900'
                            : 'bg-purple-50/70 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                            {roleName}
                          </span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={!ttsSupported}
                              onClick={() => speak(line.en, `${activeCategory.id}-d-${dIdx}-${i}`)}
                              className="text-xs font-semibold text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> EN
                            </button>
                            <button
                              type="button"
                              disabled={!ttsSupported}
                              onClick={() =>
                                speakTelugu(line.te, `${activeCategory.id}-d-${dIdx}-${i}-te`)
                              }
                              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> తెలుగు
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openPractice({
                                  id: `${dlgKey}-line-${i}`,
                                  en: line.en,
                                  te: line.te,
                                  pronunciation: 'Listen & repeat naturally',
                                  subtopic: dlg.title,
                                })
                              }
                              className="text-xs font-semibold text-purple-600 dark:text-purple-300 inline-flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Mic className="w-3.5 h-3.5" /> Practice
                            </button>
                          </div>
                        </div>

                        {isFillMode && cleanTarget ? (
                          <div className="text-sm sm:text-base font-medium text-navy-900 dark:text-white leading-relaxed flex flex-wrap items-center gap-1.5">
                            <span>{words.slice(0, targetIdx).join(' ')}</span>
                            <input
                              type="text"
                              value={userVal}
                              onChange={(e) =>
                                setFillInputs((prev) => ({ ...prev, [inputKey]: e.target.value }))
                              }
                              placeholder="type word..."
                              className={`w-28 px-2 py-0.5 rounded-lg border text-xs sm:text-sm font-semibold focus:outline-none ${
                                !userVal
                                  ? 'border-slate-300 dark:border-slate-600 bg-white dark:bg-navy-900'
                                  : isMatched
                                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                  : 'border-amber-400 bg-amber-50 dark:bg-amber-950/40'
                              }`}
                            />
                            <span>{words.slice(targetIdx + 1).join(' ')}</span>
                            {isMatched && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 inline" />
                            )}
                          </div>
                        ) : (
                          <p className="text-sm sm:text-base font-medium text-navy-900 dark:text-white">
                            {line.en}
                          </p>
                        )}

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                          {line.te}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* VOCABULARY BUILDER TAB */}
      {viewMode === 'library' && categoryTab === 'vocab' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeCategory.vocabulary.map((v, idx) => (
            <Card key={v.word} hover className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    {v.word}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {v.pronunciation}
                  </p>
                </div>
                {ttsSupported && (
                  <button
                    type="button"
                    onClick={() =>
                      speakBilingual(`${v.word}. ${v.example}`, v.te, `${activeCategory.id}-v-${idx}`)
                    }
                    className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 hover:bg-blue-100 cursor-pointer"
                    aria-label={`Listen to ${v.word} in English and Telugu`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-sm font-semibold text-blue-700 dark:text-cyan-300">{v.te}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 italic">“{v.example}”</p>
            </Card>
          ))}
        </div>
      )}

      {/* MINI QUIZ TAB */}
      {viewMode === 'library' && categoryTab === 'quiz' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white">
                {activeCategory.name} — Mini Quiz
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Test your understanding of common expressions and grammar tips in this category.
              </p>
            </div>
            {savedCatQuizBest !== undefined && (
              <Badge color="emerald">Best Score: {savedCatQuizBest}%</Badge>
            )}
          </div>

          <div className="space-y-5">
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

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {!quizSubmitted ? (
              <Button
                onClick={() => {
                  setQuizSubmitted(true);
                  saveCategoryQuizResult(activeCategory.id, activeCategory.name, quizPercent);
                }}
                disabled={Object.keys(quizAnswers).length < activeCategory.quiz.length}
              >
                <Award className="w-4 h-4" />
                Submit Quiz
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <div className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-sm font-bold text-blue-700 dark:text-cyan-300">
                  Your Score: {quizCorrectCount}/{activeCategory.quiz.length} ({quizPercent}%)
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
              </div>
            )}
          </div>
        </Card>
      )}

      {/* VOICE PRACTICE MODAL WITH PRONUNCIATION FEEDBACK */}
      {practiceSentence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
          <Card className="w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <Badge color="purple">Voice Practice &amp; Feedback</Badge>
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
                Read this sentence aloud:
              </p>
              <p className="text-lg font-bold text-navy-900 dark:text-white">
                {practiceSentence.en}
              </p>
              <p className="text-sm text-blue-600 dark:text-cyan-300">{practiceSentence.te}</p>
              <p className="text-xs font-mono text-slate-500">{practiceSentence.pronunciation}</p>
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
                onClick={() => speak(practiceSentence.en, 'practice-tts')}
              >
                <Volume2 className="w-4 h-4 text-blue-600" />
                Hear English
              </Button>

              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(practiceSentence.en, 'practice-tts-slow', 0.65)}
              >
                <RotateCcw className="w-4 h-4 text-purple-500" />
                Repeat Slow
              </Button>

              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speakTelugu(practiceSentence.te, 'practice-tts-te')}
              >
                <Volume2 className="w-4 h-4 text-emerald-500" />
                Hear తెలుగు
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

            {transcript && voiceFeedback && (
              <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Recognized Speech:
                  </span>
                  <Badge color={voiceFeedback.score >= 75 ? 'emerald' : 'orange'}>
                    Match: {voiceFeedback.score}%
                  </Badge>
                </div>
                <p className="text-sm font-medium text-navy-900 dark:text-white">
                  “{transcript}”
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {voiceFeedback.score >= 85
                    ? 'Excellent pronunciation! Very clear and accurate.'
                    : voiceFeedback.score >= 60
                    ? 'Good effort! Try speaking slightly slower on the missed words.'
                    : 'Keep practicing! Listen to the example once more and try again.'}
                </p>
                {voiceFeedback.missed.length > 0 && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Focus words: <span className="font-mono">{voiceFeedback.missed.join(', ')}</span>
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <Button
                variant="secondary"
                onClick={() => {
                  logSpeakingPractice(practiceSentence.subtopic, 5);
                  if (!completedIds.includes(practiceSentence.id)) {
                    toggleSentenceComplete(practiceSentence.id, practiceSentence.en);
                  }
                  closePractice();
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Practice (+5 min)
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
