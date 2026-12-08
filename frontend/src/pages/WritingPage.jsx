import { useState } from 'react';
import { CheckCircle2, FileText, PenTool, Save, Sparkles, Trash2 } from 'lucide-react';
import { WRITING_LESSONS } from '../data/writingData';
import { useProgress } from '../context/ProgressContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

function analyzeWriting(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { wordCount: 0, sentenceCount: 0, suggestions: ['Write at least one sentence to get feedback.'] };
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const suggestions = [];

  if (!/^[A-Z]/.test(trimmed)) {
    suggestions.push('Start your first sentence with a capital letter.');
  }
  if (!/[.!?]$/.test(trimmed)) {
    suggestions.push('End your final sentence with a period (.), question mark (?), or exclamation mark (!).');
  }
  if (/\bi\b/.test(trimmed)) {
    suggestions.push('Always capitalize the standalone pronoun "I" (for example: "I am learning" instead of "i am learning").');
  }
  if (/\s{2,}/.test(trimmed)) {
    suggestions.push('Remove extra double spaces between words.');
  }
  if (/\bteh\b|\brecieve\b|\bseperate\b|\bdefinately\b|\btommorow\b/i.test(trimmed)) {
    suggestions.push('Check common spellings: "the", "receive", "separate", "definitely", "tomorrow".');
  }
  if (words.length < 12) {
    suggestions.push('Try adding 1–2 more supporting details to make your writing richer.');
  }
  if (suggestions.length === 0) {
    suggestions.push('Great formatting! Capitalization, punctuation, and length look solid. Compare your response with the sample answer below.');
  }

  return { wordCount: words.length, sentenceCount: sentences.length, suggestions };
}

export default function WritingPage() {
  const [selectedId, setSelectedId] = useState(WRITING_LESSONS[0].id);
  const [draftText, setDraftText] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showSample, setShowSample] = useState(false);

  const {
    progress,
    toggleWritingComplete,
    saveWritingDraft,
    deleteWritingDraft,
  } = useProgress();

  const lesson = WRITING_LESSONS.find((l) => l.id === selectedId) || WRITING_LESSONS[0];
  const completedIds = progress.completedWritingIds || [];
  const savedDrafts = progress.savedWritingDrafts || [];
  const isCompleted = completedIds.includes(lesson.id);

  const handleSelectLesson = (id) => {
    setSelectedId(id);
    setFeedback(null);
    setShowSample(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge color="blue" className="mb-2">
            <PenTool className="w-3.5 h-3.5" /> Writing Skills Academy
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            English Writing &amp; Draft Studio
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Practice sentences, paragraphs, emails, letters, resumes, and daily journals with Telugu guidance and instant formatting checks.
          </p>
        </div>
        <Badge color="emerald">
          Completed: {completedIds.length} / {WRITING_LESSONS.length}
        </Badge>
      </div>

      {/* Lesson Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {WRITING_LESSONS.map((item) => {
          const active = item.id === lesson.id;
          const done = completedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectLesson(item.id)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-semibold ${active ? 'text-cyan-200' : 'text-blue-600 dark:text-cyan-400'}`}>
                  {item.level}
                </span>
                {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-emerald-200' : 'text-emerald-500'}`} />}
              </div>
              <p className="text-xs font-bold leading-snug">{item.title}</p>
            </button>
          );
        })}
      </div>

      {/* Writing Workspace */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <Badge color="purple" className="mb-1">{lesson.level}</Badge>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">{lesson.title}</h2>
          </div>
          <Button
            size="sm"
            variant={isCompleted ? 'outline' : 'primary'}
            onClick={() => toggleWritingComplete(lesson.id, lesson.title)}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
          <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1">
            తెలుగు వివరణ (Telugu Explanation)
          </p>
          <p className="text-sm text-navy-900 dark:text-slate-100">{lesson.teluguExplanation}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-cyan-300">
            Writing Task
          </p>
          <p className="text-sm font-semibold text-navy-900 dark:text-white">{lesson.prompt}</p>
          <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
            {lesson.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>

        <div>
          <label htmlFor="writing-editor" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
            Your English Writing Draft
          </label>
          <textarea
            id="writing-editor"
            rows={6}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Start typing your English sentences here..."
            className="w-full p-4 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button
            variant="primary"
            onClick={() => setFeedback(analyzeWriting(draftText))}
          >
            <Sparkles className="w-4 h-4" />
            Check Writing
          </Button>
          <Button
            variant="outline"
            disabled={!draftText.trim()}
            onClick={() =>
              saveWritingDraft({
                lessonId: lesson.id,
                lessonTitle: lesson.title,
                content: draftText,
              })
            }
          >
            <Save className="w-4 h-4" />
            Save Draft
          </Button>
          <Button variant="outline" onClick={() => setShowSample((s) => !s)}>
            <FileText className="w-4 h-4" />
            {showSample ? 'Hide Sample Answer' : 'View Sample Answer'}
          </Button>
        </div>

        {feedback && (
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-2">
            <div className="flex flex-wrap gap-3 text-xs font-bold text-blue-700 dark:text-cyan-300">
              <span>Words: {feedback.wordCount}</span>
              <span>Sentences: {feedback.sentenceCount}</span>
            </div>
            <ul className="list-disc pl-5 text-xs text-navy-900 dark:text-slate-200 space-y-1">
              {feedback.suggestions.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
        )}

        {showSample && (
          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">
              Sample Answer
            </p>
            <pre className="whitespace-pre-wrap font-sans text-sm text-navy-900 dark:text-slate-100">
              {lesson.sampleAnswer}
            </pre>
          </div>
        )}
      </Card>

      {/* Saved Drafts */}
      {savedDrafts.length > 0 && (
        <Card className="p-5 sm:p-6 space-y-3">
          <h3 className="text-base font-bold text-navy-900 dark:text-white">
            Saved Drafts ({savedDrafts.length})
          </h3>
          <div className="space-y-2.5">
            {savedDrafts.map((d) => (
              <div
                key={d.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-blue-600 dark:text-cyan-300">
                    {d.lessonTitle} • {d.updatedAt}
                  </p>
                  <p className="text-sm text-navy-900 dark:text-slate-100 line-clamp-2 mt-0.5">
                    {d.content}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedId(d.lessonId);
                      setDraftText(d.content);
                    }}
                  >
                    Load
                  </Button>
                  <button
                    type="button"
                    aria-label="Delete draft"
                    onClick={() => deleteWritingDraft(d.id)}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
