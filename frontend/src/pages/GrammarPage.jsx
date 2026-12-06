import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function GrammarPage() {
  const [selectedId, setSelectedId] = useState(GRAMMAR_TOPICS[0].id);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const { progress, saveGrammarQuizResult } = useProgress();
  const { ttsSupported, speak } = useSpeech();

  const topic = GRAMMAR_TOPICS.find((t) => t.id === selectedId) || GRAMMAR_TOPICS[0];
  const savedScore = progress.quizScores[topic.id];
  const isCompleted = progress.completedGrammarIds.includes(topic.id);

  const handleSelectTopic = (id) => {
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
  };

  const handleAnswer = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const correctCount = topic.quiz.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const scorePercent = Math.round((correctCount / topic.quiz.length) * 100);

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    saveGrammarQuizResult(topic.id, topic.title, scorePercent);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge color="purple" className="mb-2">Grammar Academy</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
          Master English Grammar Step by Step
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Clear English &amp; Telugu explanations, practical rules, common mistakes, and interactive quizzes.
        </p>
      </div>

      {/* Topic Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
        {GRAMMAR_TOPICS.map((t) => {
          const active = t.id === topic.id;
          const done = progress.completedGrammarIds.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTopic(t.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <BookOpen className={`w-4 h-4 ${active ? 'text-cyan-200' : 'text-blue-600'}`} />
                {done && (
                  <CheckCircle2 className={`w-4 h-4 ${active ? 'text-emerald-200' : 'text-emerald-500'}`} />
                )}
              </div>
              <p className="font-bold text-sm">{t.title}</p>
              <p className={`text-[11px] ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {t.level}
              </p>
            </button>
          );
        })}
      </div>

      {/* Topic Content */}
      <Card className="p-6 sm:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge color="blue">{topic.level}</Badge>
              {isCompleted && <Badge color="emerald">Completed • Best: {savedScore}%</Badge>}
            </div>
            <h2 className="text-2xl font-bold text-navy-900 dark:text-white">{topic.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{topic.subtitle}</p>
          </div>
        </div>

        {/* English & Telugu Explanations */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
              English Explanation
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

        {/* Rules & Examples */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">Key Rules</h3>
            <ul className="space-y-2.5">
              {topic.rules.map((rule, i) => (
                <li
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-slate-700 text-sm flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">Examples</h3>
            <div className="space-y-2.5">
              {topic.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-slate-700 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-navy-900 dark:text-white">{ex.en}</p>
                    <p className="text-xs text-blue-700 dark:text-cyan-300 mt-1">{ex.te}</p>
                  </div>
                  {ttsSupported && (
                    <button
                      type="button"
                      onClick={() => speak(ex.en, `${topic.id}-ex-${i}`)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-100 dark:hover:bg-navy-700 shrink-0 cursor-pointer"
                      aria-label="Listen to example"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            Common Mistakes to Avoid
          </h3>
          <div className="grid gap-3">
            {topic.commonMistakes.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/60 dark:bg-orange-950/20 space-y-1.5 text-sm"
              >
                <p className="text-red-600 dark:text-red-400">
                  <strong>Avoid:</strong> {m.wrong}
                </p>
                <p className="text-emerald-700 dark:text-emerald-400">
                  <strong>Correct:</strong> {m.right}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{m.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Quiz */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                Practice Quiz: {topic.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Answer all {topic.quiz.length} questions and check your score immediately.
              </p>
            </div>
            {submitted && (
              <Badge color={scorePercent >= 60 ? 'emerald' : 'orange'} className="text-sm px-3 py-1">
                Score: {correctCount}/{topic.quiz.length} ({scorePercent}%)
              </Badge>
            )}
          </div>

          <div className="space-y-5">
            {topic.quiz.map((q, qIdx) => {
              const userChoice = answers[qIdx];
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
                      const isSelected = userChoice === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let style =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 hover:border-blue-400';
                      if (submitted) {
                        if (isCorrect) {
                          style =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200';
                        } else if (isSelected && !isCorrect) {
                          style =
                            'border-red-400 bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-200';
                        }
                      } else if (isSelected) {
                        style = 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-cyan-300';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleAnswer(qIdx, oIdx)}
                          className={`p-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {submitted && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            {!submitted ? (
              <Button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length < topic.quiz.length}
              >
                Submit Quiz
              </Button>
            ) : (
              <Button variant="outline" onClick={handleRetry}>
                <RotateCcw className="w-4 h-4" />
                Retry Quiz
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
