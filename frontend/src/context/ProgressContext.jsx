import { createContext, useContext, useEffect, useState } from 'react';

const ProgressContext = createContext();

const PROGRESS_KEY = 'speakup_demo_progress';

const DEFAULT_PROGRESS = {
  streakDays: 6,
  vocabularyLearned: 48,
  speakingMinutes: 85,
  weeklyMinutes: [15, 20, 12, 25, 18, 30, 22],
  completedSpokenIds: ['basic-1', 'daily-1'],
  completedSentenceIds: ['basic-01', 'basic-02', 'basic-03'],
  bookmarkedSentenceIds: ['basic-01'],
  completedGrammarIds: ['parts-of-speech'],
  quizScores: {
    'parts-of-speech': 80,
  },
  categoryQuizScores: {},
  completedChallengeIds: ['ch-1'],
  recentActivity: [
    {
      id: 'act-1',
      title: 'Completed "Basic Greetings & Introductions"',
      type: 'Spoken English',
      time: 'Today, 10:15 AM',
    },
    {
      id: 'act-2',
      title: 'Scored 80% in Parts of Speech Quiz',
      type: 'Grammar Academy',
      time: 'Yesterday, 6:40 PM',
    },
    {
      id: 'act-3',
      title: 'Practiced 15 minutes of Daily Conversations',
      type: 'Speaking Practice',
      time: '2 days ago',
    },
  ],
};

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const addActivity = (title, type) => ({
    id: `act-${Date.now()}`,
    title,
    type,
    time: 'Just now',
  });

  const toggleSpokenLesson = (lessonId, lessonTitle) => {
    setProgress((prev) => {
      const exists = prev.completedSpokenIds.includes(lessonId);
      const completedSpokenIds = exists
        ? prev.completedSpokenIds.filter((id) => id !== lessonId)
        : [...prev.completedSpokenIds, lessonId];

      const recentActivity = exists
        ? prev.recentActivity
        : [addActivity(`Completed "${lessonTitle}"`, 'Spoken English'), ...prev.recentActivity].slice(0, 8);

      return {
        ...prev,
        completedSpokenIds,
        speakingMinutes: exists ? prev.speakingMinutes : prev.speakingMinutes + 8,
        recentActivity,
      };
    });
  };

  const logSpeakingPractice = (lessonTitle, minutes = 5) => {
    setProgress((prev) => {
      const nextWeekly = [...prev.weeklyMinutes];
      nextWeekly[nextWeekly.length - 1] += minutes;
      return {
        ...prev,
        speakingMinutes: prev.speakingMinutes + minutes,
        weeklyMinutes: nextWeekly,
        recentActivity: [
          addActivity(`Practiced speaking: "${lessonTitle}" (+${minutes} min)`, 'Speaking Practice'),
          ...prev.recentActivity,
        ].slice(0, 8),
      };
    });
  };

  const saveGrammarQuizResult = (topicId, topicTitle, percentage) => {
    setProgress((prev) => {
      const completedGrammarIds = prev.completedGrammarIds.includes(topicId)
        ? prev.completedGrammarIds
        : [...prev.completedGrammarIds, topicId];

      return {
        ...prev,
        completedGrammarIds,
        quizScores: {
          ...prev.quizScores,
          [topicId]: Math.max(prev.quizScores[topicId] || 0, percentage),
        },
        recentActivity: [
          addActivity(`Scored ${percentage}% in ${topicTitle} Quiz`, 'Grammar Academy'),
          ...prev.recentActivity,
        ].slice(0, 8),
      };
    });
  };

  const toggleGrammarTopicComplete = (topicId, topicTitle) => {
    setProgress((prev) => {
      const exists = prev.completedGrammarIds.includes(topicId);
      const completedGrammarIds = exists
        ? prev.completedGrammarIds.filter((id) => id !== topicId)
        : [...prev.completedGrammarIds, topicId];

      const recentActivity = exists
        ? prev.recentActivity
        : [
            addActivity(`Completed grammar topic: "${topicTitle}"`, 'Grammar Academy'),
            ...prev.recentActivity,
          ].slice(0, 8);

      return { ...prev, completedGrammarIds, recentActivity };
    });
  };

  const toggleChallenge = (challengeId, challengeTitle) => {
    setProgress((prev) => {
      const exists = prev.completedChallengeIds.includes(challengeId);
      const completedChallengeIds = exists
        ? prev.completedChallengeIds.filter((id) => id !== challengeId)
        : [...prev.completedChallengeIds, challengeId];

      return {
        ...prev,
        completedChallengeIds,
        vocabularyLearned:
          challengeId === 'ch-vocab' && !exists
            ? prev.vocabularyLearned + 10
            : prev.vocabularyLearned,
        recentActivity: exists
          ? prev.recentActivity
          : [addActivity(`Completed daily challenge: ${challengeTitle}`, 'Daily Challenge'), ...prev.recentActivity].slice(0, 8),
      };
    });
  };

  const toggleSentenceComplete = (sentenceId, sentenceText) => {
    setProgress((prev) => {
      const current = prev.completedSentenceIds || [];
      const exists = current.includes(sentenceId);
      const completedSentenceIds = exists
        ? current.filter((id) => id !== sentenceId)
        : [...current, sentenceId];

      const recentActivity = exists
        ? prev.recentActivity
        : [
            addActivity(`Learned sentence: "${sentenceText.slice(0, 42)}${sentenceText.length > 42 ? '...' : ''}"`, 'Spoken English'),
            ...prev.recentActivity,
          ].slice(0, 8);

      return {
        ...prev,
        completedSentenceIds,
        vocabularyLearned: exists ? prev.vocabularyLearned : prev.vocabularyLearned + 1,
        recentActivity,
      };
    });
  };

  const toggleBookmark = (sentenceId) => {
    setProgress((prev) => {
      const current = prev.bookmarkedSentenceIds || [];
      const exists = current.includes(sentenceId);
      const bookmarkedSentenceIds = exists
        ? current.filter((id) => id !== sentenceId)
        : [...current, sentenceId];
      return { ...prev, bookmarkedSentenceIds };
    });
  };

  const saveCategoryQuizResult = (catId, catTitle, percentage) => {
    setProgress((prev) => ({
      ...prev,
      categoryQuizScores: {
        ...(prev.categoryQuizScores || {}),
        [catId]: Math.max((prev.categoryQuizScores || {})[catId] || 0, percentage),
      },
      recentActivity: [
        addActivity(`Scored ${percentage}% in ${catTitle} Quiz`, 'Spoken Quiz'),
        ...prev.recentActivity,
      ].slice(0, 8),
    }));
  };

  const averageQuizScore = (() => {
    const scores = Object.values(progress.quizScores);
    if (!scores.length) return 0;
    return Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
  })();

  const totalLessonsCompleted =
    progress.completedSpokenIds.length + progress.completedGrammarIds.length;

  return (
    <ProgressContext.Provider
      value={{
        progress,
        averageQuizScore,
        totalLessonsCompleted,
        toggleSpokenLesson,
        toggleSentenceComplete,
        toggleBookmark,
        logSpeakingPractice,
        saveGrammarQuizResult,
        toggleGrammarTopicComplete,
        saveCategoryQuizResult,
        toggleChallenge,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
