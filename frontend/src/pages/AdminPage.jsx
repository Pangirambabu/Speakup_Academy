import { useEffect, useState } from 'react';
import { Lock, Plus, ShieldCheck, Trash2, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import { ALL_VOCABULARY } from '../data/vocabularyData';
import { LISTENING_LESSONS } from '../data/listeningData';
import { READING_PASSAGES } from '../data/readingData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const ADMIN_CONTENT_KEY = 'speakup_admin_custom_content';

export default function AdminPage() {
  const { isAdmin, getAllDemoUsers } = useAuth();
  const { totalLessonsCompleted, averageQuizScore } = useProgress();

  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(ADMIN_CONTENT_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [type, setType] = useState('Grammar Lesson');
  const [title, setTitle] = useState('');
  const [teluguNote, setTeluguNote] = useState('');
  const [level, setLevel] = useState('Beginner');

  useEffect(() => {
    localStorage.setItem(ADMIN_CONTENT_KEY, JSON.stringify(items));
  }, [items]);

  if (!isAdmin) {
    return (
      <Card className="p-8 text-center max-w-lg mx-auto space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-navy-900 dark:text-white">
          Administrator Access Required
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Students cannot access administrator content management tools. Sign in with the Demo Admin account on the Login page to manage lessons and view analytics.
        </p>
      </Card>
    );
  }

  const demoUsers = getAllDemoUsers();

  const handleAddContent = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setItems((prev) => [
      {
        id: `cms-${Date.now()}`,
        type,
        title: title.trim(),
        teluguNote: teluguNote.trim(),
        level,
        published: true,
        createdAt: new Date().toLocaleDateString(),
      },
      ...prev,
    ]);
    setTitle('');
    setTeluguNote('');
  };

  const togglePublish = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, published: !item.published } : item))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge color="purple" className="mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Admin &amp; Content Management
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            SpeakUp Academy Admin Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage custom grammar, vocabulary, and reading items, publish/unpublish content, and review demo learner accounts.
          </p>
        </div>
        <Badge color="emerald">Role: Admin</Badge>
      </div>

      {/* Curriculum & Analytics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Card className="p-4">
          <p className="text-xs text-slate-500">Grammar Lessons</p>
          <p className="text-2xl font-bold text-navy-900 dark:text-white">{GRAMMAR_TOPICS.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">Vocabulary Words</p>
          <p className="text-2xl font-bold text-navy-900 dark:text-white">{ALL_VOCABULARY.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">Listening / Reading</p>
          <p className="text-2xl font-bold text-navy-900 dark:text-white">
            {LISTENING_LESSONS.length + READING_PASSAGES.length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">Active Session Completed</p>
          <p className="text-2xl font-bold text-navy-900 dark:text-white">{totalLessonsCompleted}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">Avg Quiz Score</p>
          <p className="text-2xl font-bold text-navy-900 dark:text-white">{averageQuizScore}%</p>
        </Card>
      </div>

      {/* Add Content Form */}
      <Card className="p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-navy-900 dark:text-white">
          Create New Curriculum Item
        </h2>
        <form onSubmit={handleAddContent} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            aria-label="Content Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold"
          >
            <option>Grammar Lesson</option>
            <option>Vocabulary Word</option>
            <option>Reading Passage</option>
            <option>Quiz Question</option>
          </select>
          <select
            aria-label="Difficulty Level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs font-semibold"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Lesson or word title..."
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs"
          />
          <input
            type="text"
            value={teluguNote}
            onChange={(e) => setTeluguNote(e.target.value)}
            placeholder="Telugu explanation / meaning..."
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-xs"
          />
          <div className="sm:col-span-2 lg:col-span-4">
            <Button type="submit" size="sm" variant="primary">
              <Plus className="w-4 h-4" /> Add Content Item
            </Button>
          </div>
        </form>

        {items.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Badge color="blue">{item.type}</Badge>
                    <Badge color={item.published ? 'emerald' : 'orange'}>
                      {item.published ? 'Published' : 'Unpublished'}
                    </Badge>
                    <span className="text-[11px] text-slate-400">{item.level}</span>
                  </div>
                  <p className="text-sm font-bold text-navy-900 dark:text-white mt-1">{item.title}</p>
                  {item.teluguNote && (
                    <p className="text-xs text-blue-600 dark:text-cyan-300">{item.teluguNote}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => togglePublish(item.id)}>
                    {item.published ? 'Unpublish' : 'Publish'}
                  </Button>
                  <button
                    type="button"
                    aria-label="Delete content item"
                    onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Registered Demo Accounts */}
      <Card className="p-5 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
          <Users className="w-4 h-4 text-blue-500" /> Registered Demo Accounts ({demoUsers.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Role</th>
                <th className="py-2 pr-3">Level</th>
                <th className="py-2">Joined</th>
              </tr>
            </thead>
            <tbody>
              {demoUsers.map((u) => (
                <tr key={u.id} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="py-2 pr-3 font-semibold text-navy-900 dark:text-white">{u.fullName}</td>
                  <td className="py-2 pr-3 text-slate-600 dark:text-slate-300">{u.email}</td>
                  <td className="py-2 pr-3">
                    <Badge color={u.role === 'admin' ? 'purple' : 'cyan'}>{u.role || 'student'}</Badge>
                  </td>
                  <td className="py-2 pr-3">{u.level}</td>
                  <td className="py-2 text-slate-500">{u.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
