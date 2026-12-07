import { useMemo, useState } from 'react';
import { Flame, Sparkles } from 'lucide-react';
import { getDailyGrammarPractice } from '../../data/grammarTopics';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import GrammarQuiz from './GrammarQuiz';

export default function DailyGrammarPractice() {
  const dailyQuestions = useMemo(() => getDailyGrammarPractice(), []);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  return (
    <Card className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge color="orange">
              <Flame className="w-3.5 h-3.5" /> Daily Grammar Challenge
            </Badge>
            <Badge color="purple">
              <Sparkles className="w-3.5 h-3.5" /> 5 Mixed Questions Today
            </Badge>
          </div>
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
            Today’s Mixed Grammar Practice
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Practice 5 fresh questions selected across Tenses, Prepositions, Articles, Modals, and Voice.
          </p>
        </div>
      </div>

      <GrammarQuiz
        quiz={dailyQuestions}
        answers={answers}
        submitted={submitted}
        onAnswer={handleAnswer}
        onSubmit={() => setSubmitted(true)}
        onRetry={() => {
          setAnswers({});
          setSubmitted(false);
        }}
        title="Daily 5-Question Drill"
      />
    </Card>
  );
}
