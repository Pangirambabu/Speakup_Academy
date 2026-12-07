import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import Button from '../ui/Button';

export default function GrammarQuiz({
  quiz,
  answers,
  submitted,
  onAnswer,
  onSubmit,
  onRetry,
  title = 'Practice Quiz',
}) {
  const answeredCount = Object.keys(answers).length;
  const correctCount = quiz.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const scorePercent = Math.round((correctCount / quiz.length) * 100);

  return (
    <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Answer all {quiz.length} questions and submit to see your score &amp; explanations.
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
          Answered: {answeredCount}/{quiz.length}
        </span>
      </div>

      <div className="space-y-4">
        {quiz.map((q, qIdx) => {
          const selected = answers[qIdx];
          return (
            <div
              key={qIdx}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-800/50 space-y-3"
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
                      onClick={() => onAnswer(qIdx, oIdx)}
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
                <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        {!submitted ? (
          <Button
            onClick={() => onSubmit(scorePercent)}
            disabled={answeredCount < quiz.length}
          >
            <Award className="w-4 h-4" />
            Submit Quiz ({answeredCount}/{quiz.length})
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-sm font-bold text-blue-700 dark:text-cyan-300">
              Your Score: {correctCount}/{quiz.length} ({scorePercent}%)
            </div>
            <Button variant="outline" onClick={onRetry}>
              <RotateCcw className="w-4 h-4" />
              Retry Quiz
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
