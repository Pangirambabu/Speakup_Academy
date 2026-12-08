export const ex = (en, te, tag = 'Daily Life') => ({ en, te, tag });

export const q = (question, options, correctIndex, explanation) => ({
  question,
  options,
  correctIndex,
  explanation,
});

export const conv = (title, lines) => ({ title, lines });

export const prac = (prompt, answer, hint) => ({ prompt, answer, hint });

export function makeLesson({
  id,
  category,
  title,
  subtitle,
  level,
  quickFormula,
  memoryTrick,
  structures,
  englishExplanation,
  teluguExplanation,
  rules,
  examples,
  commonMistakes,
  conversation,
  practiceExercises,
  quiz,
}) {
  return {
    id,
    category,
    title,
    subtitle,
    level,
    quickFormula,
    memoryTrick,
    structures,
    englishExplanation,
    teluguExplanation,
    rules,
    examples,
    commonMistakes,
    conversation,
    practiceExercises,
    quiz,
  };
}
