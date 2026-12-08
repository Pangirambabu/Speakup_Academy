import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Pause,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { LISTENING_LESSONS } from '../data/listeningData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function ListeningPage() {
  const [levelFilter, setLevelFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(LISTENING_LESSONS[0].id);
  const [playbackRate, setPlaybackRate] = useState(0.92);
  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const { progress, toggleListeningComplete } = useProgress();
  const { ttsSupported, speakingId, speak, speakTelugu, stopSpeaking } = useSpeech();

  const filtered = useMemo(
    () =>
      levelFilter === 'All'
        ? LISTENING_LESSONS
        : LISTENING_LESSONS.filter((l) => l.level === levelFilter),
    [levelFilter]
  );

  const lesson = filtered.find((l) => l.id === selectedId) || filtered[0] || LISTENING_LESSONS[0];
  const completedIds = progress.completedListeningIds || [];
  const isCompleted = completedIds.includes(lesson.id);

  const handleSelect = (id) => {
    stopSpeaking();
    setSelectedId(id);
    setAnswers({});
    setChecked(false);
  };

  const correctCount = lesson.questions.filter((q, idx) => answers[idx] === q.answer).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge color="cyan" className="mb-2">
            <Headphones className="w-3.5 h-3.5" /> Listening Practice Academy
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            English Listening &amp; Comprehension
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Listen to Beginner, Intermediate, and Advanced audio lessons, adjust speed, view captions, and answer comprehension questions.
          </p>
        </div>
        <Badge color="emerald">
          Completed: {completedIds.length} / {LISTENING_LESSONS.length}
        </Badge>
      </div>

      {/* Level Filter */}
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              levelFilter === lvl
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Lesson Picker */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((item) => {
          const active = item.id === lesson.id;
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
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`text-[11px] font-semibold ${active ? 'text-cyan-200' : 'text-blue-600 dark:text-cyan-400'}`}>
                  {item.level} • {item.duration}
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

      {/* Active Audio Lesson */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge color="blue">{lesson.level}</Badge>
              <Badge color="purple">{lesson.category}</Badge>
            </div>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">{lesson.title}</h2>
          </div>
          <Button
            size="sm"
            variant={isCompleted ? 'outline' : 'primary'}
            onClick={() => toggleListeningComplete(lesson.id, lesson.title)}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>

        {/* Audio Player Controls */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                disabled={!ttsSupported}
                onClick={() => speak(lesson.transcript, `listen-${lesson.id}`, { rate: playbackRate })}
              >
                <Volume2 className="w-4 h-4" />
                {speakingId === `listen-${lesson.id}` ? 'Playing...' : 'Play Audio'}
              </Button>
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(lesson.transcript, `listen-${lesson.id}`, { rate: playbackRate })}
              >
                <RotateCcw className="w-4 h-4" />
                Replay
              </Button>
              {speakingId && (
                <Button variant="outline" onClick={stopSpeaking}>
                  <Pause className="w-4 h-4" />
                  Stop
                </Button>
              )}
              <Button
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speakTelugu(lesson.teluguMeaning, `listen-te-${lesson.id}`)}
              >
                <Volume2 className="w-4 h-4 text-emerald-500" />
                తెలుగు Meaning
              </Button>
            </div>

            {/* Speed Controls */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Speed:</span>
              {[
                { label: '0.65x', val: 0.65 },
                { label: '0.92x', val: 0.92 },
                { label: '1.15x', val: 1.15 },
              ].map((sp) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setPlaybackRate(sp.val)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    playbackRate === sp.val
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Accessibility: Toggle captions below if you want to read along or if audio is unavailable.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowTranscript((prev) => !prev)}
            >
              {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
            </Button>
          </div>

          {showTranscript && (
            <div className="p-4 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-sm font-medium text-navy-900 dark:text-white leading-relaxed">
                {lesson.transcript}
              </p>
              <p className="text-xs text-blue-700 dark:text-cyan-300 leading-relaxed">
                {lesson.teluguMeaning}
              </p>
            </div>
          )}
        </div>

        {/* Key Vocabulary */}
        <div>
          <h3 className="text-sm font-bold text-navy-900 dark:text-white mb-2">Key Words in This Audio</h3>
          <div className="flex flex-wrap gap-2">
            {lesson.keyWords.map((kw) => (
              <div
                key={kw.word}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 text-xs"
              >
                <span className="font-bold text-navy-900 dark:text-white">{kw.word}</span>
                <span className="text-blue-600 dark:text-cyan-300"> — {kw.te}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Comprehension Questions */}
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-bold text-navy-900 dark:text-white">
            Listening Comprehension Check
          </h3>
          {lesson.questions.map((q, qIdx) => (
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
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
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

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => {
                setChecked(true);
                if (!isCompleted) toggleListeningComplete(lesson.id, lesson.title);
              }}
            >
              Check Answers
            </Button>
            {checked && (
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Score: {correctCount} / {lesson.questions.length}
              </span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
