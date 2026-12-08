import { User } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';

export default function VoiceGenderToggle({ className = '' }) {
  const { voiceGender, setVoiceGender } = useSpeech();

  return (
    <div
      className={`inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-navy-800/80 p-0.5 ${className}`}
      role="group"
      aria-label="Select voice gender"
    >
      <button
        type="button"
        onClick={() => setVoiceGender('female')}
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-all cursor-pointer ${
          voiceGender === 'female'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
        }`}
      >
        <User className="w-3.5 h-3.5" />
        Female
      </button>
      <button
        type="button"
        onClick={() => setVoiceGender('male')}
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-all cursor-pointer ${
          voiceGender === 'male'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
        }`}
      >
        <User className="w-3.5 h-3.5" />
        Male
      </button>
    </div>
  );
}
