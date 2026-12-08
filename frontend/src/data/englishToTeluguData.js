import { EN_TO_TE_PART_1 } from './enToTe/enToTePart1';
import { EN_TO_TE_PART_2 } from './enToTe/enToTePart2';
import { EN_TO_TE_PART_3 } from './enToTe/enToTePart3';
import { EN_TO_TE_PART_4 } from './enToTe/enToTePart4';

export const EN_TO_TE_CATEGORIES = [
  ...EN_TO_TE_PART_1,
  ...EN_TO_TE_PART_2,
  ...EN_TO_TE_PART_3,
  ...EN_TO_TE_PART_4,
];

export const ALL_EN_TO_TE_SENTENCES = EN_TO_TE_CATEGORIES.flatMap((cat) =>
  cat.sentences.map((s) => ({
    ...s,
    categoryId: cat.id,
    categoryName: cat.name,
    categoryTeName: cat.teName,
  }))
);

/**
 * Deterministic 10 new English + Telugu sentences every day.
 */
export function getDailyEnToTeSentences() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  const picks = [];
  for (let i = 0; i < 10; i += 1) {
    const cat = EN_TO_TE_CATEGORIES[(dayOfYear + i) % EN_TO_TE_CATEGORIES.length];
    const sIdx = (dayOfYear * 5 + i * 7) % cat.sentences.length;
    picks.push({
      ...cat.sentences[sIdx],
      categoryId: cat.id,
      categoryName: cat.name,
      categoryTeName: cat.teName,
    });
  }
  return picks;
}
