import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/', size = 'md', showTagline = false }) {
  const sizes = {
    sm: { icon: 'w-8 h-8', text: 'text-lg' },
    md: { icon: 'w-10 h-10', text: 'text-xl' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl' },
  };
  const current = sizes[size] || sizes.md;

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`${current.icon} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 p-2 shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform duration-200`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-white"
          aria-hidden="true"
        >
          {/* Speech bubble */}
          <path
            d="M6 15C6 9.477 11.373 5 18 5C24.627 5 30 9.477 30 15C30 20.523 24.627 25 18 25C16.25 25 14.59 24.687 13.09 24.125L7.5 27.5L9.15 21.85C7.17 19.99 6 17.61 6 15Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Microphone inside speech bubble */}
          <rect x="15.5" y="10" width="5" height="7.5" rx="2.5" fill="currentColor" />
          <path
            d="M13.5 15.5C13.5 17.985 15.515 20 18 20C20.485 20 22.5 17.985 22.5 15.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M18 20V22.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-orange-400 ring-2 ring-white dark:ring-navy-900" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`${current.text} font-bold tracking-tight text-navy-900 dark:text-white`}>
          SpeakUp <span className="text-blue-600 dark:text-cyan-400">Academy</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Learn English. Speak Confidently.
          </span>
        )}
      </div>
    </Link>
  );
}
