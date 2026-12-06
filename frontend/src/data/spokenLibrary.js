import { BASIC_ENGLISH_CATEGORY, DAILY_CONVERSATIONS_CATEGORY } from './categories/cat01_02';
import { FRIENDS_CONVERSATIONS_CATEGORY, FAMILY_CONVERSATIONS_CATEGORY } from './categories/cat03_04';
import { COLLEGE_CONVERSATIONS_CATEGORY, CLASSROOM_CONVERSATIONS_CATEGORY } from './categories/cat05_06';
import { SHOPPING_CONVERSATIONS_CATEGORY, OFFICE_CONVERSATIONS_CATEGORY } from './categories/cat07_08';
import { INTERVIEW_CONVERSATIONS_CATEGORY, PROFESSIONAL_COMMUNICATION_CATEGORY } from './categories/cat09_10';

export const SPOKEN_LIBRARY = [
  BASIC_ENGLISH_CATEGORY,
  DAILY_CONVERSATIONS_CATEGORY,
  FRIENDS_CONVERSATIONS_CATEGORY,
  FAMILY_CONVERSATIONS_CATEGORY,
  COLLEGE_CONVERSATIONS_CATEGORY,
  CLASSROOM_CONVERSATIONS_CATEGORY,
  SHOPPING_CONVERSATIONS_CATEGORY,
  OFFICE_CONVERSATIONS_CATEGORY,
  INTERVIEW_CONVERSATIONS_CATEGORY,
  PROFESSIONAL_COMMUNICATION_CATEGORY,
];

export const ALL_SENTENCES = SPOKEN_LIBRARY.flatMap((cat) =>
  cat.sentences.map((item) => ({
    ...item,
    categoryId: cat.id,
    categoryName: cat.name,
  }))
);

/**
 * Deterministically picks 10 sentences for today's Daily Challenge
 * (1 from each category, shifted by the day of the year).
 */
export function getDailyChallengeSentences() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  return SPOKEN_LIBRARY.map((cat, idx) => {
    const pickIdx = (dayOfYear * 3 + idx * 7) % cat.sentences.length;
    return {
      ...cat.sentences[pickIdx],
      categoryId: cat.id,
      categoryName: cat.name,
    };
  });
}
