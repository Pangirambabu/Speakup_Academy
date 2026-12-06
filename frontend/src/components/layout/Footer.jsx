import { Link } from 'react-router-dom';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo showTagline />
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Helping school students, college learners, beginners, and job seekers speak English naturally with structured lessons, Telugu guidance, and daily practice.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/spoken-english" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Spoken English
                </Link>
              </li>
              <li>
                <Link to="/grammar" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Grammar Academy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Get Started
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/register" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Create Demo Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Student Login
                </Link>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} SpeakUp Academy. Built for confident English communication.</p>
          <p>Frontend Demo Edition • Progress saved locally in your browser</p>
        </div>
      </div>
    </footer>
  );
}
