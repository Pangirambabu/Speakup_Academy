import { GRAMMAR_FOUNDATIONS } from './grammar/grammarFoundations';
import { GRAMMAR_PRESENT_TENSES } from './grammar/grammarPresentTenses';
import { GRAMMAR_PAST_TENSES } from './grammar/grammarPastTenses';
import { GRAMMAR_FUTURE_TENSES } from './grammar/grammarFutureTenses';
import { GRAMMAR_ADVANCED } from './grammar/grammarAdvanced';

export const GRAMMAR_CATEGORIES = [
  'All',
  'Foundations',
  'Present Tenses',
  'Past Tenses',
  'Future Tenses',
  'Advanced Grammar',
];

export const GRAMMAR_TOPICS = [
  ...GRAMMAR_FOUNDATIONS,
  ...GRAMMAR_PRESENT_TENSES,
  ...GRAMMAR_PAST_TENSES,
  ...GRAMMAR_FUTURE_TENSES,
  ...GRAMMAR_ADVANCED,
];

/**
 * Deterministic 5-question Daily Grammar Practice drawn from all 26 topics.
 */
export function getDailyGrammarPractice() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  const picks = [];
  for (let i = 0; i < 5; i += 1) {
    const topicIdx = (dayOfYear + i * 5) % GRAMMAR_TOPICS.length;
    const topic = GRAMMAR_TOPICS[topicIdx];
    const qIdx = (dayOfYear + i * 3) % topic.quiz.length;
    picks.push({
      topicId: topic.id,
      topicTitle: topic.title,
      category: topic.category,
      ...topic.quiz[qIdx],
    });
  }
  return picks;
}
