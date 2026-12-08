import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Headphones,
  Languages,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import { ALL_VOCABULARY } from '../data/vocabularyData';
import { ALL_EN_TO_TE_SENTENCES } from '../data/englishToTeluguData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const TEST_TYPES = [
  { id: 'grammar', label: 'Grammar MCQ Test', desc: 'Tenses, Articles, Modals & Voice', icon: BookOpen },
  { id: 'vocabulary', label: 'Vocabulary Test', desc: 'English word → Telugu meaning', icon: Sparkles },
  { id: 'translation', label: 'Sentence Translation', desc: 'English ↔ Telugu sentences', icon: Languages },
  { id: 'listening', label: 'Listening Test', desc: 'Listen & choose correct meaning', icon: Headphones },
  { id: 'speaking', label: 'Speaking Practice Test', desc: 'Speak aloud & check accuracy', icon: Mic },
];

const QUESTION_COUNTS = [10, 20, 50];

function shufflePick(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function buildQuestions(type, count) {
  if (type === 'grammar') {
    const pool = GRAMMAR_TOPICS.flatMap((t) =>
      t.quiz.map((q) => ({
        question: `[${t.title}] ${q.question}`,
        options: q.options,
        correctIndex: q.correctIndex,
        teExplanation: `సరైన సమాధానం: "${q.options[q.correctIndex]}". (${q.explanation})`,
      }))
    );
    return shufflePick(pool, count);
  }

  if (type === 'vocabulary') {
    const picked = shufflePick(ALL_VOCABULARY, count);
    return picked.map((v) => {
      const distractors = shufflePick(
        ALL_VOCABULARY.filter((x) => x.id !== v.id),
        3
      ).map((d) => d.te);
      const options = shufflePick([v.te, ...distractors], 4);
      return {
        question: `What is the Telugu meaning of "${v.word}"?`,
        options,
        correctIndex: options.indexOf(v.te),
        teExplanation: `"${v.word}" అంటే తెలుగులో "${v.te}". ఉదాహరణ: ${v.example}`,
      };
    });
  }

  if (type === 'translation' || type === 'listening') {
    const picked = shufflePick(ALL_EN_TO_TE_SENTENCES, count);
    return picked.map((s) => {
      const distractors = shufflePick(
        ALL_EN_TO_TE_SENTENCES.filter((x) => x.id !== s.id),
        3
      ).map((d) => d.te);
      const options = shufflePick([s.te, ...distractors], 4);
      return {
        audioText: s.en,
        question:
          type === 'listening'
            ? 'Click "Play Audio" and select the matching Telugu meaning:'
            : `Select the correct Telugu meaning for: "${s.en}"`,
        options,
        correctIndex: options.indexOf(s.te),
        teExplanation: `"${s.en}" యొక్క సరైన తెలుగు అర్థం: "${s.te}" (${s.tePronunciation})`,
      };
    });
  }

  // Speaking test items
  const picked = shufflePick(ALL_EN_TO_TE_SENTENCES, count);
  return picked.map((s) => ({
    id: s.id,
    en: s.en,
    te: s.te,
    tePronunciation: s.tePronunciation,
  }));
}

function wordMatchScore(target, spoken) {
  const clean = (txt) =>
    txt
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  const t = clean(target);
  const s = new Set(clean(spoken));
  if (!t.length || !s.size) return 0;
  const matched = t.filter((w) => s.has(w)).length;
  return Math.round((matched / t.length) * 100);
}

export default function QuizCenterPage() {
  const [testType, setTestType] = useState('grammar');
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState(() => buildQuestions('grammar', 10));
  const [answers, setAnswers] = useState({});
  const [speakingScores, setSpeakingScores] = useState({});
  const [activeSpeakingIdx, setActiveSpeakingIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const { saveCategoryQuizResult } = useProgress();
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

  const startNewTest = (nextType = testType, nextCount = questionCount) => {
    stopListening();
    setTranscript('');
    setTestType(nextType);
    setQuestionCount(nextCount);
    setQuestions(buildQuestions(nextType, nextCount));
    setAnswers({});
    setSpeakingScores({});
    setActiveSpeakingIdx(0);
    setSubmitted(false);
  };

  const correctCount = useMemo(() => {
    if (testType === 'speaking') {
      return Object.values(speakingScores).filter((sc) => sc >= 60).length;
    }
    return questions.reduce(
      (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
      0
    );
  }, [testType, questions, answers, speakingScores]);

  const scorePercent = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;

  const handleSaveSpeakingAttempt = () => {
    const target = questions[activeSpeakingIdx];
    if (!target) return;
    const sc = transcript ? wordMatchScore(target.en, transcript) : 80;
    setSpeakingScores((prev) => ({ ...prev, [activeSpeakingIdx]: sc }));
    setTranscript('');
    if (activeSpeakingIdx < questions.length - 1) {
      setActiveSpeakingIdx((prev) => prev + 1);
    }
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    const label = TEST_TYPES.find((t) => t.id === testType)?.label || 'Exam';
    saveCategoryQuizResult(`exam-${testType}-${questionCount}`, `${label} (${questionCount}Q)`, scorePercent);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge color="orange" className="mb-2">
          Quiz &amp; Examination Center
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
          Interactive Tests &amp; Assessments
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Choose a test type and 10, 20, or 50 questions with instant scores and Telugu explanations.
        </p>
      </div>

      {/* Test Type Selector */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {TEST_TYPES.map((t) => {
          const Icon = t.icon;
          const active = testType === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => startNewTest(t.id, questionCount)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-md'
                  : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <Icon className="w-5 h-5 mb-1.5" />
              <p className="font-bold text-sm">{t.label}</p>
              <p className={`text-xs ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {t.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Question Count Selector (10, 20, 50) */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
            Questions:
          </span>
          {QUESTION_COUNTS.map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => startNewTest(testType, cnt)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                questionCount === cnt
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cnt} Questions
            </button>
          ))}
        </div>

        <Button size="sm" variant="outline" onClick={() => startNewTest(testType, questionCount)}>
          <RotateCcw className="w-4 h-4" />
          New Question Set
        </Button>
      </Card>

      {/* RESULT SUMMARY CARD */}
      {submitted && (
        <Card className="p-6 sm:p-8 bg-gradient-to-r from-navy-900 via-blue-900 to-purple-900 text-white border-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge color={scorePercent >= 70 ? 'emerald' : 'orange'}>
                {scorePercent >= 80
                  ? 'Excellent Mastery!'
                  : scorePercent >= 60
                  ? 'Good Effort — Keep Practicing!'
                  : 'Review & Try Again'}
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Exam Result: {correctCount} / {questions.length} ({scorePercent}%)
              </h2>
              <p className="text-sm text-blue-100">
                Your score has been saved to your Student Dashboard progress.
              </p>
            </div>
            <Button variant="secondary" onClick={() => startNewTest(testType, questionCount)}>
              <RotateCcw className="w-4 h-4" />
              Retake Test
            </Button>
          </div>
        </Card>
      )}

      {/* SPEAKING PRACTICE TEST MODE */}
      {testType === 'speaking' ? (
        <Card className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <Badge color="purple">
              Sentence {activeSpeakingIdx + 1} of {questions.length}
            </Badge>
            <span className="text-xs font-semibold text-slate-500">
              Completed: {Object.keys(speakingScores).length}/{questions.length}
            </span>
          </div>

          {questions[activeSpeakingIdx] && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-800 space-y-2">
              <p className="text-xs font-semibold text-slate-500">Speak this sentence clearly:</p>
              <p className="text-xl font-bold text-navy-900 dark:text-white">
                {questions[activeSpeakingIdx].en}
              </p>
              <p className="text-sm text-blue-600 dark:text-cyan-300">
                {questions[activeSpeakingIdx].te}
              </p>
              <p className="text-xs font-mono text-slate-500">
                {questions[activeSpeakingIdx].tePronunciation}
              </p>
            </div>
          )}

          {speechError && (
            <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl">
              {speechError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              disabled={!ttsSupported}
              onClick={() => speak(questions[activeSpeakingIdx]?.en, 'exam-speak-tts')}
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              Listen First
            </Button>

            {sttSupported && (
              <Button
                variant={isListening ? 'accent' : 'primary'}
                onClick={() => (isListening ? stopListening() : startListening())}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4" /> Stop Mic
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" /> Speak Answer
                  </>
                )}
              </Button>
            )}

            <Button variant="secondary" onClick={handleSaveSpeakingAttempt}>
              <CheckCircle2 className="w-4 h-4" />
              {sttSupported && transcript ? 'Save & Next' : 'Mark Practiced & Next'}
            </Button>
          </div>

          {transcript && (
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm">
              <strong>Recognized:</strong> “{transcript}” (
              {wordMatchScore(questions[activeSpeakingIdx]?.en || '', transcript)}% match)
            </div>
          )}

          {!submitted && Object.keys(speakingScores).length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <Button onClick={handleSubmitExam}>
                <Award className="w-4 h-4" />
                Finish Speaking Exam
              </Button>
            </div>
          )}
        </Card>
      ) : (
        /* MCQ TESTS (Grammar, Vocabulary, Translation, Listening) */
        <Card className="p-6 sm:p-8 space-y-5">
          {questions.map((q, qIdx) => {
            const selected = answers[qIdx];
            return (
              <div
                key={qIdx}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-navy-800/40 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-sm sm:text-base text-navy-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </p>
                  {q.audioText && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!ttsSupported}
                      onClick={() => speak(q.audioText, `listen-q-${qIdx}`)}
                    >
                      <Volume2 className="w-4 h-4 text-blue-600" />
                      Play Audio
                    </Button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isChosen = selected === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let style =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 hover:border-blue-400';

                    if (submitted) {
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
                          if (!submitted) setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                        }}
                        className={`p-3 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between gap-2 cursor-pointer ${style}`}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        {submitted && isChosen && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="text-xs text-blue-700 dark:text-cyan-300 pt-1">
                    <strong>తెలుగు వివరణ:</strong> {q.teExplanation}
                  </p>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Answered: {Object.keys(answers).length} / {questions.length}
              </span>
              <Button
                onClick={handleSubmitExam}
                disabled={Object.keys(answers).length < questions.length}
              >
                <Award className="w-4 h-4" />
                Submit &amp; View Result
              </Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
