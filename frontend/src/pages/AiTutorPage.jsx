import { useState } from 'react';
import { Bot, Send, Sparkles, Volume2 } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarTopics';
import { ALL_VOCABULARY } from '../data/vocabularyData';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const QUICK_PROMPTS = [
  'Explain Simple Present in Telugu',
  'Check sentence: i goes to college yesterday',
  'Meaning of confident',
  'How to use Articles (A, An, The)?',
];

function checkSentenceRules(sentence) {
  const clean = sentence.trim();
  const tips = [];
  if (!/^[A-Z]/.test(clean)) {
    tips.push('Start the sentence with a capital letter.');
  }
  if (!/[.!?]$/.test(clean)) {
    tips.push('End the sentence with a period (.), ?, or !.');
  }
  if (/\bi\b/.test(clean)) {
    tips.push('Always capitalize "I" (example: "I went" instead of "i went").');
  }
  if (/\b(i|we|you|they)\s+goes\b/i.test(clean)) {
    tips.push('With I / We / You / They, use "go" (not "goes"). With He / She / It, use "goes".');
  }
  if (/\byesterday\b/i.test(clean) && /\b(go|goes|come|eat|am|is)\b/i.test(clean)) {
    tips.push('For "yesterday" (past time), use Past Simple verbs like "went", "came", "ate", "was".');
  }
  if (/\ba\s+[aeiou]/i.test(clean)) {
    tips.push('Use "an" before words starting with a vowel sound (for example: "an apple", "an hour").');
  }
  if (tips.length === 0) {
    return {
      english: `Your sentence looks clean: "${clean}". Keep practicing by reading it aloud!`,
      telugu: 'మీ వాక్యం బాగుంది! దీన్ని గట్టిగా చదివి ప్రాక్టీస్ చేయండి.',
    };
  }
  return {
    english: `Suggestions for "${clean}":\n• ${tips.join('\n• ')}`,
    telugu: 'సూచనలు: పెద్ద అక్షరంతో ప్రారంభించి, సరైన కాలం (Tense) మరియు విరామ చిహ్నం (.) ఉపయోగించండి.',
  };
}

function buildTutorReply(query) {
  const q = query.trim().toLowerCase();

  if (q.startsWith('check') || q.includes('correct my sentence') || q.includes('check sentence:')) {
    const raw = query.replace(/^.*?:/, '').trim() || query;
    return checkSentenceRules(raw);
  }

  const vocabMatch = ALL_VOCABULARY.find(
    (v) => q.includes(v.word.toLowerCase()) || q.includes(`meaning of ${v.word.toLowerCase()}`)
  );
  if (vocabMatch) {
    return {
      english: `Word: "${vocabMatch.word}" (${vocabMatch.pronunciation})\nMeaning: ${vocabMatch.te}\nExample: ${vocabMatch.example}`,
      telugu: `"${vocabMatch.word}" అంటే తెలుగులో "${vocabMatch.te}". ఉదాహరణ: ${vocabMatch.example}`,
    };
  }

  const grammarMatch = GRAMMAR_TOPICS.find(
    (g) =>
      q.includes(g.title.toLowerCase()) ||
      q.includes(g.id.replace(/-/g, ' ')) ||
      g.title.toLowerCase().split(' ').some((w) => w.length > 3 && q.includes(w))
  );
  if (grammarMatch) {
    const ex = grammarMatch.examples?.[0];
    return {
      english: `${grammarMatch.title}: ${grammarMatch.englishExplanation}\nFormula: ${grammarMatch.formula}\nExample: ${ex ? ex.en : ''}`,
      telugu: `${grammarMatch.teluguExplanation}${ex ? `\nఉదాహరణ: ${ex.en} — ${ex.te}` : ''}`,
    };
  }

  return {
    english:
      'I can help you with:\n1. Explaining any of our 56 grammar lessons (type e.g. "Explain Simple Present" or "How to use Articles").\n2. Checking your English sentence (type "Check sentence: ...").\n3. Vocabulary meanings (type "Meaning of confident").',
    telugu:
      'నేను మీకు ఇంగ్లీష్ గ్రామర్ నియమాలు తెలుగులో వివరించగలను, మీ వాక్యాలను సరిచూడగలను మరియు పదాల అర్థాలు చెప్పగలను.',
  };
}

export default function AiTutorPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      english:
        'Hello! I am your SpeakUp Smart English & Telugu Tutor. Ask me to explain any grammar topic, check a sentence, or look up a vocabulary word.',
      telugu:
        'నమస్కారం! నేను మీ SpeakUp స్మార్ట్ ట్యూటర్. గ్రామర్ సందేహాలు, వాక్య పరిశీలన లేదా పదాల అర్థాలు అడగండి.',
    },
  ]);

  const { ttsSupported, speak, speakTelugu } = useSpeech();

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg = { id: `u-${Date.now()}`, role: 'user', english: trimmed };
    const reply = buildTutorReply(trimmed);
    const botMsg = { id: `b-${Date.now() + 1}`, role: 'assistant', ...reply };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Badge color="purple" className="mb-2">
            <Bot className="w-3.5 h-3.5" /> Built-in Smart English Tutor
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            AI &amp; Smart Bilingual Tutor
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Get instant Telugu grammar explanations, sentence checks, and vocabulary help powered by SpeakUp Academy’s curriculum.
          </p>
        </div>
        <Badge color="cyan">Offline-Ready • Zero Exposed Keys</Badge>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => sendMessage(qp)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-700 dark:text-slate-200 cursor-pointer inline-flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-purple-500" />
            {qp}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <Card className="p-4 sm:p-6 space-y-4">
        <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`p-4 rounded-2xl ${
                m.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white ml-auto max-w-xl'
                  : 'bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 mr-auto max-w-2xl space-y-2'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{m.english}</p>
              {m.telugu && (
                <p className="text-xs text-blue-700 dark:text-cyan-300 whitespace-pre-line pt-1 border-t border-slate-200/70 dark:border-slate-700">
                  {m.telugu}
                </p>
              )}
              {m.role === 'assistant' && ttsSupported && (
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speak(m.english, `tutor-en-${m.id}`)}
                    className="text-[11px] font-semibold text-blue-600 dark:text-cyan-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Listen EN
                  </button>
                  {m.telugu && (
                    <button
                      type="button"
                      onClick={() => speakTelugu(m.telugu, `tutor-te-${m.id}`)}
                      className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Listen తెలుగు
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-800"
        >
          <input
            type="text"
            aria-label="Ask your English or Telugu question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Ask about grammar, vocabulary, or "Check sentence: ..."'
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button type="submit" variant="primary">
            <Send className="w-4 h-4" />
            Ask Tutor
          </Button>
        </form>
      </Card>
    </div>
  );
}
