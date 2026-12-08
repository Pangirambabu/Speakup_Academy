import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Flame,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  ALL_VOCABULARY,
  VOCABULARY_CATEGORIES,
  getDaily20Vocabulary,
} from '../data/vocabularyData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const LEVEL_COLORS = { Beginner: 'cyan', Intermediate: 'purple', Advanced: 'orange' };

export default function VocabularyPage() {
  const [mode, setMode] = useState('daily20'); // 'daily20' | 'all' | 'flashcards'
  const [levelFilter, setLevelFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const { progress, toggleSentenceComplete } = useProgress();
  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const masteredIds = progress.completedSentenceIds || [];
  const daily20 = useMemo(() => getDaily20Vocabulary(), []);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const source = mode === 'daily20' ? daily20 : ALL_VOCABULARY;
    return source.filter((v) => {
      const matchLvl = levelFilter === 'All' || v.level === levelFilter;
      const matchCat = categoryFilter === 'All' || v.category === categoryFilter;
      const matchSearch =
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.te.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q);
      return matchLvl && matchCat && matchSearch;
    });
  }, [mode, daily20, levelFilter, categoryFilter, searchQuery]);

  const flashList = filteredWords.length ? filteredWords : ALL_VOCABULARY;
  const activeCard = flashList[cardIdx % flashList.length];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge color="cyan" className="mb-2">
            Vocabulary Builder • {ALL_VOCABULARY.length} Words
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Daily Vocabulary &amp; Flashcards
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Learn 20 new English words daily with Telugu meanings, pronunciation, and flashcards.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCardIdx(0);
            }}
            placeholder="Search word, Telugu, or example..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          {
            id: 'daily20',
            title: 'Today’s 20 Words',
            sub: `${daily20.filter((w) => masteredIds.includes(w.id)).length}/20 mastered today`,
            icon: Flame,
          },
          {
            id: 'all',
            title: `Full Word Bank (${ALL_VOCABULARY.length})`,
            sub: 'Beginner to Advanced',
            icon: BookOpen,
          },
          {
            id: 'flashcards',
            title: 'Vocabulary Flashcards',
            sub: 'Interactive recall mode',
            icon: Sparkles,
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

      {/* Level & Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setCardIdx(0);
              }}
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

        <select
          aria-label="Filter vocabulary by category"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setCardIdx(0);
          }}
          className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {VOCABULARY_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              Category: {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Flashcards Mode */}
      {mode === 'flashcards' && activeCard ? (
        <Card className="p-6 sm:p-10 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Badge color={LEVEL_COLORS[activeCard.level] || 'blue'}>
              {activeCard.level} • {activeCard.category}
            </Badge>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Card {(cardIdx % flashList.length) + 1} of {flashList.length}
            </span>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-navy-800 dark:to-purple-950/30 border border-blue-200 dark:border-slate-700 text-center space-y-2">
            <p className="text-3xl font-extrabold text-navy-900 dark:text-white">
              {activeCard.word}
            </p>
            <p className="text-sm font-mono text-slate-500 dark:text-slate-400">
              {activeCard.pronunciation}
            </p>
          </div>

          {revealed ? (
            <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
              <p className="text-xl font-bold text-blue-700 dark:text-cyan-300">{activeCard.te}</p>
              <p className="text-sm text-slate-700 dark:text-slate-200 italic">
                “{activeCard.example}”
              </p>
            </div>
          ) : (
            <div className="text-center">
              <Button variant="outline" onClick={() => setRevealed(true)}>
                <Eye className="w-4 h-4" />
                Show Telugu Meaning &amp; Example
              </Button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="sm"
              variant="outline"
              disabled={!ttsSupported}
              onClick={() => speak(`${activeCard.word}. ${activeCard.example}`, activeCard.id)}
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              Listen EN
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={!ttsSupported}
              onClick={() => speakTelugu(activeCard.te, `${activeCard.id}-te`)}
            >
              <Volume2 className="w-4 h-4 text-emerald-500" />
              Listen తెలుగు
            </Button>
            {revealed && (
              <Button size="sm" variant="ghost" onClick={() => setRevealed(false)}>
                <EyeOff className="w-4 h-4" />
                Hide
              </Button>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => {
                setCardIdx((p) => (p === 0 ? flashList.length - 1 : p - 1));
                setRevealed(false);
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Prev
            </Button>
            <Button
              variant={masteredIds.includes(activeCard.id) ? 'outline' : 'primary'}
              onClick={() => toggleSentenceComplete(activeCard.id, activeCard.word)}
            >
              <CheckCircle2 className="w-4 h-4" />
              {masteredIds.includes(activeCard.id) ? 'Mastered' : 'Mark Mastered'}
            </Button>
            <Button
              onClick={() => {
                setCardIdx((p) => (p + 1) % flashList.length);
                setRevealed(false);
              }}
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWords.map((v) => {
            const done = masteredIds.includes(v.id);
            return (
              <Card
                key={v.id}
                hover
                className={`p-5 space-y-3 ${
                  done ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge color={LEVEL_COLORS[v.level] || 'blue'}>{v.level}</Badge>
                  <button
                    type="button"
                    onClick={() => toggleSentenceComplete(v.id, v.word)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${
                      done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 hover:text-emerald-500'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    {done ? 'Mastered' : 'Learn'}
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">{v.word}</h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {v.pronunciation}
                  </p>
                </div>

                <p className="text-sm font-semibold text-blue-700 dark:text-cyan-300">{v.te}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic">“{v.example}”</p>

                <div className="flex items-center gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!ttsSupported}
                    onClick={() => speak(`${v.word}. ${v.example}`, v.id)}
                  >
                    <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                    EN
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={!ttsSupported}
                    onClick={() => speakTelugu(v.te, `${v.id}-te`)}
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-500" />
                    తెలుగు
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
