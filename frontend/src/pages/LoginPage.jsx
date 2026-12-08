import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function LoginPage() {
  const { login, loginAsDemo, loginAsDemoAdmin, resetDemoPassword } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetMessage, setResetMessage] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login({ email, password, remember });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    loginAsDemo();
    navigate('/dashboard');
  };

  const handleDemoAdminLogin = () => {
    loginAsDemoAdmin();
    navigate('/admin');
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setResetMessage({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }
    const res = resetDemoPassword(resetEmail, newPassword);
    if (!res.ok) {
      setResetMessage({ type: 'error', text: res.error });
      return;
    }
    setResetMessage({
      type: 'success',
      text: 'Demo password updated in LocalStorage! You can now log in.',
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-navy-950 dark:via-navy-900 dark:to-purple-950/30">
      <div className="w-full max-w-md space-y-5">
        <div className="text-center space-y-2">
          <Badge color="purple">Student Portal</Badge>
          <h1 className="text-3xl font-bold text-navy-900 dark:text-white">Welcome Back</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Continue your English speaking &amp; grammar journey.
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/40 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <div>
            <strong>Demo Authentication Only:</strong> Credentials and sessions are stored locally in your browser’s <code className="font-mono">LocalStorage</code> for demonstration—not for production security.
          </div>
        </div>

        <Card className="p-6 sm:p-8 shadow-xl">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@speakup.demo"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowForgot((prev) => !prev);
                  setResetMessage({ type: '', text: '' });
                }}
                className="text-blue-600 dark:text-cyan-400 font-medium hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Login
            </Button>
          </form>

          {showForgot && (
            <form
              onSubmit={handleReset}
              className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Demo Password Reset
              </p>
              {resetMessage.text && (
                <div
                  className={`p-2.5 rounded-xl text-xs flex items-center gap-2 ${
                    resetMessage.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{resetMessage.text}</span>
                </div>
              )}
              <input
                type="email"
                required
                placeholder="Enter your demo email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-sm"
              />
              <input
                type="password"
                required
                placeholder="New password (min 6 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-sm"
              />
              <Button type="submit" variant="outline" size="sm" className="w-full">
                Update Demo Password
              </Button>
            </form>
          )}

          <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={handleDemoLogin}
            >
              <Sparkles className="w-4 h-4" />
              Quick Demo Student Login (Ananya)
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={handleDemoAdminLogin}
            >
              Demo Admin Login (Content Console)
            </Button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              Don’t have an account?{' '}
              <Link to="/register" className="font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
