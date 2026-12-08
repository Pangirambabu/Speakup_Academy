import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { READING_PASSAGES } from '../data/readingData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function ReadingPage() {
  const [levelFilter, setLevelFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(READING_PASSAGES[0].id);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const { progress, toggleReadingComplete } = useProgress();
  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const filtered = useMemo(
    () =>
      levelFilter === 'All'
        ? READING_PASSAGES
        : READING_PASSAGES.filter((p) => p.level === levelFilter),
    [levelFilter]
  );

  const passage = filtered.find((p) => p.id === selectedId) || filtered[0] || READING_PASSAGES[0];
  const completedIds = progress.completedReadingIds || [];
  const isCompleted = completedIds.includes(passage.id);

  const handleSelect = (id) => {
    setSelectedId(id);
    setAnswers({});
    setChecked(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge color="purple" className="mb-2">
            <BookOpen className="w-3.5 h-3.5" /> Reading Academy
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            English Reading &amp; Story Comprehension
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Read stories and practical articles with Telugu explanations, vocabulary highlights, Read Aloud audio, and comprehension checks.
          </p>
        </div>
        <Badge color="emerald">
          Completed: {completedIds.length} / {READING_PASSAGES.length}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              levelFilter === lvl
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((item) => {
          const active = item.id === passage.id;
          const done = completedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[11px] font-semibold ${active ? 'text-cyan-200' : 'text-blue-600 dark:text-cyan-400'}`}>
                  {item.level} • {item.readTime}
                </span>
                {done && <CheckCircle2 className={`w-4 h-4 ${active ? 'text-emerald-200' : 'text-emerald-500'}`} />}
              </div>
              <p className="font-bold text-sm">{item.title}</p>
              <p className={`text-xs mt-0.5 ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {item.category}
              </p>
            </button>
          );
        })}
      </div>

      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge color="blue">{passage.level}</Badge>
              <Badge color="cyan">{passage.category}</Badge>
            </div>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">{passage.title}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {ttsSupported && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => speak(passage.paragraphs.join(' '), `read-${passage.id}`)}
              >
                <Volume2 className="w-4 h-4 text-blue-600" />
                Read Aloud
              </Button>
            )}
            <Button
              size="sm"
              variant={isCompleted ? 'outline' : 'primary'}
              onClick={() => toggleReadingComplete(passage.id, passage.title)}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </Button>
          </div>
        </div>

        {/* English Passage */}
        <div className="space-y-3 text-base leading-relaxed text-navy-900 dark:text-slate-100">
          {passage.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Telugu Explanation */}
        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
              తెలుగు వివరణ (Telugu Explanation)
            </h3>
            {ttsSupported && (
              <button
                type="button"
                onClick={() => speakTelugu(passage.teluguExplanation, `read-te-${passage.id}`)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen తెలుగు
              </button>
            )}
          </div>
          <p className="text-sm text-navy-900 dark:text-slate-100 leading-relaxed">
            {passage.teluguExplanation}
          </p>
        </div>

        {/* Extracted Vocabulary */}
        <div>
          <h3 className="text-sm font-bold text-navy-900 dark:text-white mb-2 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-500" /> Key Vocabulary
          </h3>
          <div className="grid sm:grid-cols-3 gap-2.5">
            {passage.vocabulary.map((v) => (
              <div
                key={v.word}
                className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700"
              >
                <p className="text-sm font-bold text-navy-900 dark:text-white">{v.word}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{v.meaning}</p>
                <p className="text-xs font-semibold text-blue-600 dark:text-cyan-300 mt-1">{v.te}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reading Comprehension */}
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-bold text-navy-900 dark:text-white">
            Reading Comprehension
          </h3>
          {passage.questions.map((q, qIdx) => (
            <div key={qIdx} className="space-y-2">
              <p className="text-sm font-semibold text-navy-900 dark:text-white">
                {qIdx + 1}. {q.q}
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = answers[qIdx] === optIdx;
                  const isCorrect = checked && optIdx === q.answer;
                  const isWrong = checked && chosen && optIdx !== q.answer;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => !checked && setAnswers((p) => ({ ...p, [qIdx]: optIdx }))}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                          : isWrong
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                          : chosen
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-300'
                          : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {checked && (
                <p className="text-xs text-blue-700 dark:text-cyan-300">
                  Explanation (తెలుగు): {q.explanationTe}
                </p>
              )}
            </div>
          ))}
          <Button
            variant="primary"
            onClick={() => {
              setChecked(true);
              if (!isCompleted) toggleReadingComplete(passage.id, passage.title);
            }}
          >
            Submit Comprehension
          </Button>
        </div>
      </Card>
    </div>
  );
}
