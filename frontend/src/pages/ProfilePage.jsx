import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, LogOut, RotateCcw, Save, ShieldAlert, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { progress, totalLessonsCompleted, averageQuizScore, resetProgress } = useProgress();
  const { voiceGender, setVoiceGender, speechSpeed, setSpeechSpeed } = useSpeech();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [level, setLevel] = useState(user?.level || 'Beginner');
  const [learningLanguage, setLearningLanguage] = useState(
    user?.learningLanguage || 'English + Telugu'
  );
  const [learningGoal, setLearningGoal] = useState(
    user?.learningGoal || 'Speak English confidently every day'
  );
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(user?.dailyGoalMinutes || 25);
  const [savedNotice, setSavedNotice] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || user?.fullName,
      level,
      learningLanguage,
      learningGoal,
      dailyGoalMinutes: Number(dailyGoalMinutes),
    });
    setSavedNotice('Profile & learning goals saved to browser storage.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleExportProgress = () => {
    const payload = { user, progress, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speakup-academy-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge color="blue" className="mb-2">
            <User className="w-3.5 h-3.5" /> Student Profile &amp; Settings
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Account, Goals &amp; Preferences
          </h1>
        </div>
        <Badge color="orange">Demo Mode (LocalStorage)</Badge>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-200">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          <strong>Storage Notice:</strong> Your profile and progress are currently saved locally in your browser’s <code>localStorage</code> (demo mode) rather than a cloud database. Use <strong>Export Progress Backup</strong> below to keep a copy.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5 sm:p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-xl flex items-center justify-center">
                {fullName?.charAt(0).toUpperCase() || 'S'}
              </div>
              <div>
                <p className="font-bold text-navy-900 dark:text-white">{user?.fullName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                <Badge color="cyan" className="mt-1">{user?.role === 'admin' ? 'Administrator' : 'Student'}</Badge>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-xs font-semibold text-slate-500 mb-1">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm"
                />
              </div>

              <div>
                <label htmlFor="profile-level" className="block text-xs font-semibold text-slate-500 mb-1">
                  Current English Level
                </label>
                <select
                  id="profile-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label htmlFor="profile-lang" className="block text-xs font-semibold text-slate-500 mb-1">
                  Learning Language Support
                </label>
                <select
                  id="profile-lang"
                  value={learningLanguage}
                  onChange={(e) => setLearningLanguage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm"
                >
                  <option value="English + Telugu">English + Telugu</option>
                  <option value="English Only">English Only</option>
                </select>
              </div>

              <div>
                <label htmlFor="profile-target" className="block text-xs font-semibold text-slate-500 mb-1">
                  Daily Study Target (Minutes)
                </label>
                <select
                  id="profile-target"
                  value={dailyGoalMinutes}
                  onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm"
                >
                  {[15, 25, 35, 45, 60].map((m) => (
                    <option key={m} value={m}>{m} minutes / day</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="profile-goal" className="block text-xs font-semibold text-slate-500 mb-1">
                Personal Learning Goal
              </label>
              <input
                id="profile-goal"
                type="text"
                value={learningGoal}
                onChange={(e) => setLearningGoal(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button type="submit" variant="primary">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
              {savedNotice && (
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {savedNotice}
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Preferences & Data Backup */}
        <Card className="p-5 sm:p-6 space-y-5">
          <h2 className="text-base font-bold text-navy-900 dark:text-white">
            Preferences &amp; Backup
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600 dark:text-slate-300">Theme Mode</span>
              <Button size="sm" variant="outline" onClick={toggleTheme}>
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600 dark:text-slate-300">Voice Gender</span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setVoiceGender(voiceGender === 'male' ? 'female' : 'male')}
              >
                {voiceGender === 'male' ? 'Male' : 'Female'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600 dark:text-slate-300">Speech Speed</span>
              <select
                aria-label="Preferred speech speed"
                value={speechSpeed}
                onChange={(e) => setSpeechSpeed(e.target.value)}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs"
              >
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800 text-xs space-y-1">
            <p className="font-bold text-navy-900 dark:text-white">Your Summary</p>
            <p className="text-slate-600 dark:text-slate-300">Lessons Completed: {totalLessonsCompleted}</p>
            <p className="text-slate-600 dark:text-slate-300">Average Quiz Score: {averageQuizScore}%</p>
            <p className="text-slate-600 dark:text-slate-300">Daily Streak: {progress.streakDays} days</p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <Button variant="outline" className="w-full" onClick={handleExportProgress}>
              <Download className="w-4 h-4" />
              Export Progress Backup (JSON)
            </Button>
            <Button
              variant="outline"
              className="w-full text-amber-600"
              onClick={resetProgress}
            >
              <RotateCcw className="w-4 h-4" />
              Reset Demo Progress
            </Button>
            <Button
              variant="outline"
              className="w-full text-rose-600"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
