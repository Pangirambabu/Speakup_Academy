import { SPOKEN_LIBRARY } from './spokenLibrary';
import { STUDENT_VOCABULARY_200 } from './studentVocabulary200';
import { ESSENTIAL_VOCABULARY_100 } from './essentialVocabulary100';

const LEVEL_CYCLE = ['Beginner', 'Intermediate', 'Advanced'];

const SPOKEN_VOCAB = SPOKEN_LIBRARY.flatMap((cat, catIdx) =>
  cat.vocabulary.map((v, vIdx) => ({
    id: `voc-${cat.id}-${vIdx}`,
    word: v.word,
    te: v.te,
    pronunciation: v.pronunciation,
    example: v.example,
    category: cat.name,
    level:
      catIdx <= 2
        ? vIdx < 5
          ? 'Beginner'
          : 'Intermediate'
        : catIdx >= 8
        ? vIdx < 4
          ? 'Intermediate'
          : 'Advanced'
        : LEVEL_CYCLE[(catIdx + vIdx) % 3],
  }))
);

export const ALL_VOCABULARY = [
  ...STUDENT_VOCABULARY_200,
  ...ESSENTIAL_VOCABULARY_100,
  ...SPOKEN_VOCAB,
];

export const VOCABULARY_CATEGORIES = [
  'All',
  ...Array.from(new Set(ALL_VOCABULARY.map((v) => v.category))),
];

/**
 * Deterministic 20 new English words every day.
 */
export function getDaily20Vocabulary() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  const picks = [];
  const used = new Set();
  for (let i = 0; i < 20 && i < ALL_VOCABULARY.length; i += 1) {
    let idx = (dayOfYear * 7 + i * 5) % ALL_VOCABULARY.length;
    while (used.has(idx)) {
      idx = (idx + 1) % ALL_VOCABULARY.length;
    }
    used.add(idx);
    picks.push(ALL_VOCABULARY[idx]);
  }
  return picks;
}
