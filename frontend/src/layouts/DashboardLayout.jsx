import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  BookText,
  Bot,
  Flame,
  Headphones,
  Home,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  PenTool,
  ShieldCheck,
  Sparkles,
  User,
  Volume2,
  X,
} from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import ThemeToggle from '../components/ui/ThemeToggle';
import VoiceGenderToggle from '../components/ui/VoiceGenderToggle';
import Badge from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';

const SIDEBAR_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/daily-challenge', label: 'Daily Challenge', icon: Flame },
  { to: '/spoken-english', label: 'Spoken English', icon: Mic },
  { to: '/voice-practice', label: 'Voice & Speech Lab', icon: Volume2 },
  { to: '/listening', label: 'Listening Lab', icon: Headphones },
  { to: '/reading', label: 'Reading Academy', icon: BookText },
  { to: '/writing', label: 'Writing Studio', icon: PenTool },
  { to: '/english-to-telugu', label: 'English to Telugu', icon: Languages },
  { to: '/vocabulary', label: 'Vocabulary', icon: Sparkles },
  { to: '/grammar', label: 'Grammar Academy', icon: BookOpen },
  { to: '/quiz-center', label: 'Quiz & Exam Center', icon: Award },
  { to: '/ai-tutor', label: 'Smart Tutor', icon: Bot },
  { to: '/profile', label: 'Profile & Settings', icon: User },
  { to: '/admin', label: 'Admin Console', icon: ShieldCheck, adminOnly: true },
  { to: '/', label: 'Public Home', icon: Home },
];

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="px-2 pt-1 flex items-center justify-between">
          <BrandLogo to="/dashboard" size="sm" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1.5" aria-label="Student Sidebar">
          {SIDEBAR_LINKS.filter((item) => !item.adminOnly || isAdmin).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {user && (
          <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-navy-800/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
              {user.fullName?.charAt(0).toUpperCase() || 'S'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate text-navy-900 dark:text-white">
                {user.fullName}
              </p>
              <Badge color="cyan" className="mt-0.5 text-[10px]">
                {user.level}
              </Badge>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-navy-900 h-full shadow-2xl z-10">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-navy-800 cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 hidden sm:inline">
              SpeakUp Academy • Student Learning Workspace
            </span>
          </div>
          <div className="flex items-center gap-3">
            <VoiceGenderToggle />
            <Badge color="orange" className="hidden sm:inline-flex">
              Demo Mode (LocalStorage)
            </Badge>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
