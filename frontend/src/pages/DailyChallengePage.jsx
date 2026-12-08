import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Headphones,
  Mic,
  PenTool,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getDaily20Vocabulary } from '../data/vocabularyData';
import { getDailyChallengeSentences } from '../data/spokenLibrary';
import { getDailyGrammarPractice } from '../data/grammarTopics';
import { LISTENING_LESSONS } from '../data/listeningData';
import { WRITING_LESSONS } from '../data/writingData';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function DailyChallengePage() {
  const { user, updateProfile } = useAuth();
  const { progress, toggleChallenge } = useProgress();
  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const dailyVocab = useMemo(() => getDaily20Vocabulary().slice(0, 5), []);
  const dailySentences = useMemo(() => getDailyChallengeSentences().slice(0, 5), []);
  const dailyGrammar = useMemo(() => getDailyGrammarPractice(), []);
  const dailyListening = LISTENING_LESSONS[new Date().getDate() % LISTENING_LESSONS.length];
  const dailyWriting = WRITING_LESSONS[new Date().getDate() % WRITING_LESSONS.length];
  const miniQuiz = dailyGrammar?.quiz?.[0];

  const [quizChoice, setQuizChoice] = useState(null);
  const [quizChecked, setQuizChecked] = useState(false);

  const tasks = [
    { id: 'daily-vocab-5', label: 'Learn today’s 5 vocabulary words', points: '+15 XP' },
    { id: 'daily-sent-5', label: 'Listen & repeat 5 daily-use sentences', points: '+15 XP' },
    { id: 'daily-grammar-1', label: `Review grammar concept: ${dailyGrammar?.title}`, points: '+20 XP' },
    { id: 'daily-listen-1', label: `Complete listening activity: ${dailyListening.title}`, points: '+15 XP' },
    { id: 'daily-speak-1', label: 'Complete 1 speaking challenge in Voice Lab', points: '+20 XP' },
    { id: 'daily-write-1', label: `Short writing task: ${dailyWriting.title}`, points: '+15 XP' },
    { id: 'daily-quiz-1', label: 'Answer today’s mini grammar quiz', points: '+10 XP' },
  ];

  const completedTasks = tasks.filter((t) => progress.completedChallengeIds.includes(t.id)).length;
  const percent = Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge color="orange" className="mb-2">
            <Flame className="w-3.5 h-3.5" /> Daily English Challenge
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Today’s Complete Practice Plan
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            5 vocabulary words, 5 daily sentences, 1 grammar concept, 1 listening clip, 1 speaking challenge, 1 writing prompt, and 1 mini quiz.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="daily-goal-select" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Daily Goal:
          </label>
          <select
            id="daily-goal-select"
            value={user?.dailyGoalMinutes || 25}
            onChange={(e) => updateProfile({ dailyGoalMinutes: Number(e.target.value) })}
            className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold"
          >
            {[15, 25, 35, 45, 60].map((m) => (
              <option key={m} value={m}>
                {m} mins/day
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Completion Bar */}
      <Card className="p-5 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-100">
          <span>
            Daily Checklist: <strong>{completedTasks} / {tasks.length}</strong> activities done
          </span>
          <span>{percent}% Complete</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {tasks.map((t) => {
            const done = progress.completedChallengeIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleChallenge(t.id, t.label)}
                className={`p-2.5 rounded-xl border text-left text-xs flex items-start gap-2 transition-colors cursor-pointer ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-white'
                    : 'bg-white/10 border-white/15 text-blue-100 hover:bg-white/15'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
                )}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 5 Vocabulary Words + 5 Sentences */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" /> 5 Daily Vocabulary Words
            </h2>
            <Link to="/vocabulary" className="text-xs font-semibold text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1">
              More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2">
            {dailyVocab.map((w) => (
              <div key={w.id} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-navy-900 dark:text-white">
                    {w.word} <span className="text-xs font-normal text-slate-500">({w.pronunciation})</span>
                  </p>
                  <p className="text-xs text-blue-600 dark:text-cyan-300">{w.te}</p>
                </div>
                {ttsSupported && (
                  <button
                    type="button"
                    onClick={() => speak(w.word, `dc-voc-${w.id}`)}
                    aria-label={`Listen ${w.word}`}
                    className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
              <Mic className="w-4 h-4 text-cyan-500" /> 5 Daily-Use Sentences
            </h2>
            <Link to="/english-to-telugu" className="text-xs font-semibold text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1">
              More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2">
            {dailySentences.map((s) => (
              <div key={s.id} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-navy-900 dark:text-white">{s.en}</p>
                  <p className="text-xs text-blue-600 dark:text-cyan-300">{s.te}</p>
                </div>
                {ttsSupported && (
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => speak(s.en, `dc-s-${s.id}`)}
                      className="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-300 text-xs font-semibold cursor-pointer"
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => speakTelugu(s.te, `dc-ste-${s.id}`)}
                      className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 text-xs font-semibold cursor-pointer"
                    >
                      తెలుగు
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Grammar + Listening + Writing + Mini Quiz */}
      <div className="grid md:grid-cols-3 gap-5">
        <Card className="p-5 space-y-2.5">
          <Badge color="purple"><BookOpen className="w-3 h-3" /> 1 Grammar Concept</Badge>
          <h3 className="text-base font-bold text-navy-900 dark:text-white">{dailyGrammar?.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{dailyGrammar?.englishExplanation}</p>
          <p className="text-xs text-blue-700 dark:text-cyan-300">{dailyGrammar?.teluguExplanation}</p>
          <Link to="/grammar" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 pt-1">
            Open Grammar Lesson <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        <Card className="p-5 space-y-2.5">
          <Badge color="cyan"><Headphones className="w-3 h-3" /> 1 Listening Activity</Badge>
          <h3 className="text-base font-bold text-navy-900 dark:text-white">{dailyListening.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">{dailyListening.transcript}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {ttsSupported && (
              <Button size="sm" variant="outline" onClick={() => speak(dailyListening.transcript, 'dc-listen')}>
                <Volume2 className="w-3.5 h-3.5" /> Play
              </Button>
            )}
            <Link to="/listening">
              <Button size="sm" variant="primary">Open Listening Lab</Button>
            </Link>
          </div>
        </Card>

        <Card className="p-5 space-y-2.5">
          <Badge color="blue"><PenTool className="w-3 h-3" /> 1 Short Writing Task</Badge>
          <h3 className="text-base font-bold text-navy-900 dark:text-white">{dailyWriting.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{dailyWriting.prompt}</p>
          <Link to="/writing" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 pt-1">
            Write in Studio <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      </div>

      {/* Mini Quiz */}
      {miniQuiz && (
        <Card className="p-5 space-y-3">
          <Badge color="emerald">1 Daily Mini Quiz</Badge>
          <p className="text-sm font-bold text-navy-900 dark:text-white">{miniQuiz.q}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {miniQuiz.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => !quizChecked && setQuizChoice(idx)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                  quizChecked && idx === miniQuiz.answer
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                    : quizChecked && quizChoice === idx && idx !== miniQuiz.answer
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                    : quizChoice === idx
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-300'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="sm"
              variant="primary"
              disabled={quizChoice === null}
              onClick={() => {
                setQuizChecked(true);
                if (!progress.completedChallengeIds.includes('daily-quiz-1')) {
                  toggleChallenge('daily-quiz-1', 'Answer today’s mini grammar quiz');
                }
              }}
            >
              Check Mini Quiz
            </Button>
            {quizChecked && (
              <p className="text-xs text-blue-700 dark:text-cyan-300">
                {miniQuiz.explanationTe || `Correct answer: ${miniQuiz.options[miniQuiz.answer]}`}
              </p>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
