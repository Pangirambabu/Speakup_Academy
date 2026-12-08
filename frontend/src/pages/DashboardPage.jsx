import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  GraduationCap,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import { SPOKEN_LIBRARY, getDailyChallengeSentences } from '../data/spokenLibrary';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const DAILY_CHALLENGES = [
  { id: 'ch-1', title: 'Speak 3 greeting sentences aloud', points: '+15 XP' },
  { id: 'ch-vocab', title: 'Learn 10 new daily vocabulary words', points: '+20 XP' },
  { id: 'ch-3', title: 'Complete 1 Grammar Academy quiz', points: '+25 XP' },
  { id: 'ch-4', title: 'Practice a 2-minute conversation dialogue', points: '+20 XP' },
];

export default function DashboardPage() {
  const { user, updateProfile } = useAuth();
  const { progress, averageQuizScore, toggleChallenge, toggleSentenceComplete } = useProgress();
  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const completedSentenceIds = progress.completedSentenceIds || [];
  const bookmarkedSentenceIds = progress.bookmarkedSentenceIds || [];
  const todayMinutes = progress.weeklyMinutes[progress.weeklyMinutes.length - 1] || 0;
  const dailyGoal = user?.dailyGoalMinutes || 25;
  const goalPercent = Math.min(100, Math.round((todayMinutes / dailyGoal) * 100));

  const dailySpotlight = useMemo(() => getDailyChallengeSentences()[0], []);

  const xpPoints =
    completedSentenceIds.length * 10 +
    progress.completedGrammarIds.length * 30 +
    progress.completedChallengeIds.length * 20;

  const rankLabel =
    xpPoints >= 400
      ? 'Fluency Champion'
      : xpPoints >= 150
      ? 'Confident Speaker'
      : 'Rising Learner';

  const recommendedGrammar = GRAMMAR_TOPICS.filter(
    (g) => !progress.completedGrammarIds.includes(g.id)
  ).slice(0, 2);

  const topCategories = SPOKEN_LIBRARY.slice(0, 5);

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'],
    datasets: [
      {
        label: 'Practice Minutes',
        data: progress.weeklyMinutes,
        backgroundColor: [
          'rgba(59, 130, 246, 0.75)',
          'rgba(59, 130, 246, 0.75)',
          'rgba(99, 102, 241, 0.8)',
          'rgba(99, 102, 241, 0.85)',
          'rgba(124, 58, 237, 0.85)',
          'rgba(124, 58, 237, 0.9)',
          'rgba(6, 182, 212, 0.95)',
        ],
        hoverBackgroundColor: 'rgba(139, 92, 246, 1)',
        borderRadius: 10,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(148, 163, 184, 0.14)' },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div className="space-y-7">
      {/* Hero Student Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-blue-800 to-purple-800 text-white p-6 sm:p-8 shadow-2xl">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-purple-400/20 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shrink-0">
              {user?.fullName?.charAt(0).toUpperCase() || 'S'}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge color="orange">
                  <Trophy className="w-3 h-3" /> {rankLabel} • {xpPoints} XP
                </Badge>
                <Badge color="cyan">{user?.level || 'Beginner'} Track</Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {user?.fullName || 'Student'}!
              </h1>
              <p className="text-xs sm:text-sm text-blue-100">
                Stay consistent today—just 15 minutes of speaking builds lifelong confidence.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Change English learning level"
              value={user?.level || 'Beginner'}
              onChange={(e) => updateProfile({ level: e.target.value })}
              className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
            >
              <option value="Beginner" className="text-slate-900">Beginner Level</option>
              <option value="Intermediate" className="text-slate-900">Intermediate Level</option>
              <option value="Advanced" className="text-slate-900">Advanced Level</option>
            </select>

            <select
              aria-label="Change daily goal minutes"
              value={dailyGoal}
              onChange={(e) => updateProfile({ dailyGoalMinutes: Number(e.target.value) })}
              className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
            >
              <option value={15} className="text-slate-900">Goal: 15 min/day</option>
              <option value={25} className="text-slate-900">Goal: 25 min/day</option>
              <option value={45} className="text-slate-900">Goal: 45 min/day</option>
              <option value={60} className="text-slate-900">Goal: 60 min/day</option>
            </select>

            <Link to={recommendedGrammar.length ? '/grammar' : '/spoken-english'}>
              <Button variant="secondary" size="sm">
                <Mic className="w-4 h-4" />
                Continue Learning
              </Button>
            </Link>
          </div>
        </div>

        {/* Sample Data Notice */}
        <p className="relative mt-3 text-[11px] text-blue-200/80">
          * Initial metrics are sample demo data and update live in LocalStorage as you complete lessons, vocabulary, and quizzes.
        </p>

        {/* Daily Goal Progress Bar */}
        <div className="relative mt-6 pt-5 border-t border-white/15">
          <div className="flex items-center justify-between text-xs font-semibold text-blue-100 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Target className="w-4 h-4 text-cyan-300" />
              Today’s Learning Goal
            </span>
            <span>
              {goalPercent}% Complete ({todayMinutes}/{dailyGoal} min)
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-orange-400 transition-all duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 5 Student KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card hover className="p-5 bg-gradient-to-br from-orange-50/70 to-white dark:from-orange-950/20 dark:to-navy-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Learning Streak</span>
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-2xl font-extrabold text-navy-900 dark:text-white">{progress.streakDays} Days</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">Active streak!</p>
        </Card>

        <Card hover className="p-5 bg-gradient-to-br from-blue-50/70 to-white dark:from-blue-950/20 dark:to-navy-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Sentences Learned</span>
            <GraduationCap className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-navy-900 dark:text-white">
            {completedSentenceIds.length}
            <span className="text-xs font-semibold text-slate-400"> / 500</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {bookmarkedSentenceIds.length} bookmarked
          </p>
        </Card>

        <Card hover className="p-5 bg-gradient-to-br from-purple-50/70 to-white dark:from-purple-950/20 dark:to-navy-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Vocabulary</span>
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-navy-900 dark:text-white">{progress.vocabularyLearned}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Words mastered</p>
        </Card>

        <Card hover className="p-5 bg-gradient-to-br from-cyan-50/70 to-white dark:from-cyan-950/20 dark:to-navy-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Speaking Time</span>
            <Clock className="w-5 h-5 text-cyan-500" />
          </div>
          <p className="text-2xl font-extrabold text-navy-900 dark:text-white">{progress.speakingMinutes} min</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Total practice</p>
        </Card>

        <Card hover className="p-5 col-span-2 lg:col-span-1 bg-gradient-to-br from-emerald-50/70 to-white dark:from-emerald-950/20 dark:to-navy-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Quiz Accuracy</span>
            <Award className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold text-navy-900 dark:text-white">{averageQuizScore}%</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Grammar score</p>
        </Card>
      </div>

      {/* Sentence of the Day Spotlight */}
      {dailySpotlight && (
        <Card className="p-6 border-blue-200/80 dark:border-blue-900/70 bg-gradient-to-r from-blue-50/80 via-white to-purple-50/80 dark:from-navy-900 dark:via-navy-900 dark:to-purple-950/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Badge color="purple">Sentence of the Day</Badge>
                <Badge color="cyan">{dailySpotlight.categoryName}</Badge>
              </div>
              <p className="text-lg sm:text-xl font-bold text-navy-900 dark:text-white">
                “{dailySpotlight.en}”
              </p>
              <p className="text-sm font-medium text-blue-700 dark:text-cyan-300">
                {dailySpotlight.te}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Pronunciation: {dailySpotlight.pronunciation}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button
                size="sm"
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speak(dailySpotlight.en, 'dashboard-spotlight')}
              >
                <Volume2 className="w-4 h-4 text-blue-600" />
                Listen EN
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={!ttsSupported}
                onClick={() => speakTelugu(dailySpotlight.te, 'dashboard-spotlight-te')}
              >
                <Volume2 className="w-4 h-4 text-emerald-500" />
                తెలుగు
              </Button>
              <Button
                size="sm"
                variant={completedSentenceIds.includes(dailySpotlight.id) ? 'outline' : 'primary'}
                onClick={() => toggleSentenceComplete(dailySpotlight.id, dailySpotlight.en)}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedSentenceIds.includes(dailySpotlight.id) ? 'Learned' : 'Mark Learned'}
              </Button>
              <Link to="/spoken-english">
                <Button size="sm" variant="ghost">
                  Open Library <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Weekly Chart + Daily Challenges */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Weekly Speaking Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Daily speaking &amp; study minutes over the past 7 days
              </p>
            </div>
            <Badge color="blue">Last 7 Days</Badge>
          </div>
          <div className="h-64">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-navy-900 dark:text-white mb-1">Daily Challenges</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Complete tasks to earn XP and build your streak
            </p>
            <div className="space-y-2.5">
              {DAILY_CHALLENGES.map((ch) => {
                const done = progress.completedChallengeIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChallenge(ch.id, ch.title)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      done
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                        : 'bg-slate-50 dark:bg-navy-800/60 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className={done ? 'line-through text-slate-500' : ''}>{ch.title}</span>
                    </span>
                    <Badge color={done ? 'emerald' : 'purple'}>{ch.points}</Badge>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Category Mastery + Recommended Grammar & Recent Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white">Speaking Mastery</h2>
            <Link to="/spoken-english" className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
              All 10
            </Link>
          </div>
          <div className="space-y-3.5">
            {topCategories.map((cat) => {
              const doneCount = cat.sentences.filter((s) => completedSentenceIds.includes(s.id)).length;
              const pct = Math.round((doneCount / cat.sentences.length) * 100);
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">{cat.name}</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {doneCount}/{cat.sentences.length}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-navy-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white">Recommended Grammar</h2>
            <Link to="/grammar" className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
              Grammar Academy
            </Link>
          </div>
          <div className="space-y-3">
            {recommendedGrammar.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300">
                Awesome! You have completed all Grammar Academy topics.
              </div>
            ) : (
              recommendedGrammar.map((topic) => (
                <div
                  key={topic.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4"
                >
                  <div>
                    <Badge color="purple" className="mb-1.5">{topic.level}</Badge>
                    <h3 className="font-semibold text-sm text-navy-900 dark:text-white">{topic.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{topic.subtitle}</p>
                  </div>
                  <Link to="/grammar">
                    <Button size="sm" variant="outline">Learn</Button>
                  </Link>
                </div>
              ))
            )}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-800/60 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {bookmarkedSentenceIds.length} Bookmarked Sentences
                </span>
              </div>
              <Link to="/spoken-english" className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                Review
              </Link>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-navy-900 dark:text-white">Recent Activity</h2>
            <BookOpen className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-3">
            {progress.recentActivity.slice(0, 4).map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/60 border border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-medium text-navy-900 dark:text-white">{act.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{act.type}</p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{act.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning Achievements & Quick Module Links */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Learning Achievements
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Milestones unlocked automatically as you learn
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/vocabulary">
              <Button size="sm" variant="outline">Vocabulary (20/day)</Button>
            </Link>
            <Link to="/quiz-center">
              <Button size="sm">Quiz &amp; Exam Center</Button>
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              title: 'First Steps',
              desc: 'Learn 3+ sentences',
              unlocked: completedSentenceIds.length >= 3,
            },
            {
              title: 'Grammar Explorer',
              desc: 'Complete 1+ Grammar topic',
              unlocked: progress.completedGrammarIds.length >= 1,
            },
            {
              title: 'Streak Keeper',
              desc: 'Maintain 5+ day streak',
              unlocked: progress.streakDays >= 5,
            },
            {
              title: 'Quiz Achiever',
              desc: 'Score 75%+ average',
              unlocked: averageQuizScore >= 75,
            },
          ].map((ach) => (
            <div
              key={ach.title}
              className={`p-4 rounded-2xl border transition-all ${
                ach.unlocked
                  ? 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/35 dark:to-purple-950/35 border-blue-200 dark:border-blue-800'
                  : 'bg-slate-50 dark:bg-navy-800/40 border-slate-200 dark:border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-navy-900 dark:text-white">{ach.title}</span>
                <Badge color={ach.unlocked ? 'emerald' : 'slate'}>
                  {ach.unlocked ? 'Unlocked' : 'Locked'}
                </Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{ach.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
