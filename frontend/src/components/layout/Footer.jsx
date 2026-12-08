import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

const FOOTER_SECTIONS = [
  { label: 'Home', id: 'home' },
  { label: 'Courses', id: 'courses' },
  { label: 'Features', id: 'features' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo showTagline />
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              SpeakUp Academy helps school students, college learners, beginners, and job seekers learn English step by step with Telugu explanations, voice practice, and interactive lessons.
            </p>
            <a
              href="tel:+916304068395"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
            >
              <Phone className="w-4 h-4" />
              Phone: 6304068395
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {FOOTER_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleSectionLink(e, item.id)}
                    className="hover:text-blue-600 dark:hover:text-cyan-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Student Portal
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/grammar" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Grammar Academy
                </Link>
              </li>
              <li>
                <Link to="/voice-practice" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Voice &amp; Speech Lab
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-blue-600 dark:hover:text-cyan-400">
                  Create Free Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} SpeakUp Academy. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-blue-600 dark:hover:text-cyan-400 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-blue-600 dark:hover:text-cyan-400 cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
        >
          <div className="max-w-lg w-full rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {legalModal === 'privacy' ? (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                SpeakUp Academy stores your demo profile, completed lessons, writing drafts, and quiz scores locally in your browser’s <code>localStorage</code>. No personal data or microphone audio is transmitted to third-party servers by this frontend application.
              </p>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                SpeakUp Academy learning materials, grammar lessons, and bilingual examples are provided for educational self-practice. Students are encouraged to verify browser speech recognition support and practice responsibly.
              </p>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
