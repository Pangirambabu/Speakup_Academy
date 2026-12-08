import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Headphones,
  Mic,
  MicOff,
  RotateCcw,
  Sliders,
  Square,
  Volume2,
} from 'lucide-react';
import { ALL_EN_TO_TE_SENTENCES, EN_TO_TE_CATEGORIES } from '../data/englishToTeluguData';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../hooks/useSpeech';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

function compareRecognizedWords(target, spoken) {
  const clean = (txt) =>
    txt
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

  const targetWords = target.split(/\s+/).filter(Boolean);
  const spokenSet = new Set(clean(spoken));

  return targetWords.map((rawWord) => {
    const normalized = rawWord.toLowerCase().replace(/[^a-z0-9]/g, '');
    return {
      word: rawWord,
      matched: Boolean(normalized && spokenSet.has(normalized)),
    };
  });
}

export default function VoicePracticePage() {
  const [selectedCatId, setSelectedCatId] = useState(EN_TO_TE_CATEGORIES[0].id);
  const [sentenceIdx, setSentenceIdx] = useState(0);

  const { logSpeakingPractice } = useProgress();
  const {
    ttsSupported,
    sttSupported,
    hasTeluguVoice,
    englishVoices,
    teluguVoices,
    voiceGender,
    speechSpeed,
    speechVolume,
    englishVoiceName,
    teluguVoiceName,
    activeEnglishVoiceName,
    setVoiceGender,
    setSpeechSpeed,
    setSpeechVolume,
    setEnglishVoiceName,
    setTeluguVoiceName,
    speakingId,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    speakTelugu,
    stopSpeaking,
    startListening,
    stopListening,
  } = useSpeech();

  const categorySentences = useMemo(() => {
    const cat = EN_TO_TE_CATEGORIES.find((c) => c.id === selectedCatId);
    return cat ? cat.sentences : ALL_EN_TO_TE_SENTENCES.slice(0, 50);
  }, [selectedCatId]);

  const activeSentence =
    categorySentences[sentenceIdx % categorySentences.length] || categorySentences[0];

  const wordComparison = useMemo(() => {
    if (!transcript || !activeSentence) return [];
    return compareRecognizedWords(activeSentence.en, transcript);
  }, [transcript, activeSentence]);

  const missingWords = wordComparison.filter((w) => !w.matched).map((w) => w.word);

  const handleTryAgain = () => {
    stopListening();
    setTranscript('');
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge color="cyan" className="mb-2">
          <Headphones className="w-3.5 h-3.5" /> Voice Learning System
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
          Voice Practice &amp; Speech Studio
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Listen in English &amp; Telugu, customize voice speed/gender/volume, and practice speaking with live speech recognition.
        </p>
      </div>

      {/* D. VOICE SETTINGS PANEL */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-purple-500" />
            Voice Settings
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {activeEnglishVoiceName && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Active EN: <strong className="text-navy-900 dark:text-white">{activeEnglishVoiceName}</strong>
              </span>
            )}
            <Button
              size="sm"
              variant="outline"
              disabled={!ttsSupported}
              onClick={() =>
                speak(
                  `Hello! You are listening to the ${voiceGender} voice in SpeakUp Academy.`,
                  'test-voice-preview'
                )
              }
            >
              <Volume2 className="w-3.5 h-3.5 text-blue-600" />
              Test {voiceGender === 'male' ? 'Male' : 'Female'} Voice
            </Button>
            <Badge color={hasTeluguVoice ? 'emerald' : 'orange'}>
              {hasTeluguVoice
                ? 'Native Telugu (te-IN) Voice Ready'
                : 'Telugu Fallback: Phonetic Indian-English'}
            </Badge>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Male / Female */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Voice Gender
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {['female', 'male'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setVoiceGender(g)}
                  className={`py-2 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                    voiceGender === g
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Speed: Slow / Normal / Fast */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Speaking Speed
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: 'slow', label: 'Slow' },
                { id: 'normal', label: 'Normal' },
                { id: 'fast', label: 'Fast' },
              ].map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setSpeechSpeed(sp.id)}
                  className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    speechSpeed === sp.id
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Volume */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Volume ({Math.round(speechVolume * 100)}%)
            </label>
            <input
              type="range"
              min="0.2"
              max="1"
              step="0.1"
              value={speechVolume}
              onChange={(e) => setSpeechVolume(Number(e.target.value))}
              className="w-full accent-blue-600 mt-2 cursor-pointer"
            />
          </div>

          {/* English Voice Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              English Voice
            </label>
            <select
              value={englishVoiceName}
              onChange={(e) => setEnglishVoiceName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-xs"
            >
              <option value="">Auto ({voiceGender})</option>
              {englishVoices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Telugu Voice Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Telugu Voice
            </label>
            <select
              value={teluguVoiceName}
              onChange={(e) => setTeluguVoiceName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-xs"
            >
              <option value="">
                {teluguVoices.length ? 'Auto Telugu' : 'Phonetic Fallback'}
              </option>
              {teluguVoices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Category & Sentence Picker */}
      <div className="flex flex-wrap gap-2">
        {EN_TO_TE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setSelectedCatId(cat.id);
              setSentenceIdx(0);
              handleTryAgain();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              selectedCatId === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Practice Studio Card */}
      {activeSentence && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge color="purple">
              Sentence {(sentenceIdx % categorySentences.length) + 1} of {categorySentences.length}
            </Badge>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setSentenceIdx((p) => (p === 0 ? categorySentences.length - 1 : p - 1));
                  handleTryAgain();
                }}
              >
                Previous
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setSentenceIdx((p) => (p + 1) % categorySentences.length);
                  handleTryAgain();
                }}
              >
                Next
              </Button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-navy-800 dark:to-purple-950/30 border border-blue-200 dark:border-slate-700 space-y-2">
            <p className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
              {activeSentence.en}
            </p>
            <p className="text-base font-semibold text-blue-700 dark:text-cyan-300">
              {activeSentence.te}
            </p>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Telugu Pronunciation: {activeSentence.tePronunciation}
            </p>
          </div>

          {/* A & B: Listen Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              disabled={!ttsSupported}
              onClick={() =>
                speakingId === 'vp-en'
                  ? stopSpeaking()
                  : speak(activeSentence.en, 'vp-en')
              }
            >
              {speakingId === 'vp-en' ? (
                <>
                  <Square className="w-4 h-4 text-red-500" /> Stop
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-blue-600" /> Listen English
                </>
              )}
            </Button>

            <Button
              variant="outline"
              disabled={!ttsSupported}
              onClick={() => speak(activeSentence.en, 'vp-slow', 0.65)}
            >
              <RotateCcw className="w-4 h-4 text-purple-500" />
              Repeat Slow (0.65x)
            </Button>

            <Button
              variant="secondary"
              disabled={!ttsSupported}
              onClick={() =>
                speakTelugu(
                  activeSentence.te,
                  'vp-te',
                  activeSentence.tePronunciation
                )
              }
            >
              <Volume2 className="w-4 h-4 text-emerald-500" />
              Listen Telugu Meaning
            </Button>
          </div>

          {/* C: Speak & Practice Controls */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-navy-900 dark:text-white">
                Speak &amp; Practice (Speech Recognition)
              </h3>
              {!sttSupported && (
                <Badge color="orange">Browser Mic Recognition Unsupported</Badge>
              )}
            </div>

            {!sttSupported && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Web Speech Recognition is not supported in this browser. Try Google Chrome or Microsoft Edge for live microphone recognition, or practice aloud using the Listen buttons above.
                </span>
              </div>
            )}

            {speechError && (
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl">
                {speechError}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <Button
                disabled={!sttSupported || isListening}
                onClick={startListening}
              >
                <Mic className="w-4 h-4" />
                Start
              </Button>

              <Button
                variant="accent"
                disabled={!isListening}
                onClick={stopListening}
              >
                <MicOff className="w-4 h-4" />
                Stop
              </Button>

              <Button variant="outline" onClick={handleTryAgain}>
                <RotateCcw className="w-4 h-4" />
                Try Again
              </Button>

              <Button
                variant="secondary"
                onClick={() => logSpeakingPractice('Voice Practice Studio', 5)}
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Practice (+5 min)
              </Button>
            </div>

            {transcript && (
              <div className="p-5 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-navy-800/70 space-y-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                    Recognized Speech Text:
                  </p>
                  <p className="text-base font-semibold text-navy-900 dark:text-white mt-0.5">
                    “{transcript}”
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                    Word-by-Word Comparison (speech recognition match — not a clinical pronunciation assessment):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {wordComparison.map((w, idx) => (
                      <span
                        key={idx}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          w.matched
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {w.word}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {missingWords.length === 0
                    ? 'Suggestion: Every target word was recognized! Try speaking once more at normal conversational pace.'
                    : `Suggestion: Listen slowly to "${missingWords.join(', ')}" and repeat the sentence clearly into your microphone.`}
                </p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
