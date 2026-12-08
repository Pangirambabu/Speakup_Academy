import { useCallback, useEffect, useRef, useState } from 'react';

const VOICE_SETTINGS_KEY = 'speakup_voice_settings';
const VOICE_EVENT = 'speakup-voice-settings-change';

const FEMALE_HINTS =
  /\b(female|woman|girl|shruti|zira|heera|priya|neerja|samantha|victoria|karen|aria|jenny|susan|hazel|catherine|kalpana|lekha|vani|ava|emma|michelle|sonia|libby|natasha|clara|veena)\b|google us english|uk english female/i;
const MALE_HINTS =
  /\b(male|man|boy|mohan|ravi|prabhat|david|mark|alex|daniel|george|guy|ryan|richard|james|hemant|valluvar|andrew|brian|christopher|eric|roger|steffan|liam|thomas|oliver|william|rishi)\b|uk english male/i;
const NATURAL_HINTS = /natural|online|neural|google/i;

const SPEED_MAP = {
  slow: 0.65,
  normal: 0.92,
  fast: 1.18,
};

function readSettings() {
  try {
    const raw = localStorage.getItem(VOICE_SETTINGS_KEY);
    if (raw) {
      return {
        gender: 'female',
        speed: 'normal',
        volume: 1,
        englishVoiceName: '',
        teluguVoiceName: '',
        ...JSON.parse(raw),
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    gender: 'female',
    speed: 'normal',
    volume: 1,
    englishVoiceName: '',
    teluguVoiceName: '',
  };
}

function pickVoice(voices, lang, gender = 'female', preferredName = '') {
  if (!voices || !voices.length) return null;
  if (preferredName) {
    const exact = voices.find((v) => v.name === preferredName);
    if (exact) return exact;
  }
  const target = lang.toLowerCase();
  const prefix = target.split('-')[0];

  const langMatches = voices.filter(
    (v) =>
      v.lang.toLowerCase() === target ||
      v.lang.toLowerCase().startsWith(`${prefix}-`) ||
      v.lang.toLowerCase() === prefix
  );
  const familyMatches =
    prefix === 'en'
      ? voices.filter((v) => v.lang.toLowerCase().startsWith('en'))
      : langMatches;

  if (!langMatches.length && !familyMatches.length) return null;

  const hintRegex = gender === 'male' ? MALE_HINTS : FEMALE_HINTS;
  const oppositeRegex = gender === 'male' ? FEMALE_HINTS : MALE_HINTS;

  return (
    langMatches.find((v) => NATURAL_HINTS.test(v.name) && hintRegex.test(v.name)) ||
    langMatches.find((v) => hintRegex.test(v.name)) ||
    familyMatches.find((v) => NATURAL_HINTS.test(v.name) && hintRegex.test(v.name)) ||
    familyMatches.find((v) => hintRegex.test(v.name)) ||
    langMatches.find((v) => NATURAL_HINTS.test(v.name) && !oppositeRegex.test(v.name)) ||
    langMatches.find((v) => !oppositeRegex.test(v.name)) ||
    familyMatches.find((v) => !oppositeRegex.test(v.name)) ||
    langMatches[0] ||
    familyMatches[0]
  );
}

function getPitchForVoice(voice, gender) {
  if (!voice) return gender === 'male' ? 0.72 : 1.12;
  if (gender === 'male') {
    return MALE_HINTS.test(voice.name) ? 0.94 : 0.68;
  }
  return FEMALE_HINTS.test(voice.name) ? 1.04 : 1.18;
}

const TE_VOWELS = {
  'అ': 'a', 'ఆ': 'ah', 'ఇ': 'i', 'ఈ': 'ee', 'ఉ': 'u', 'ఊ': 'oo',
  'ఋ': 'ru', 'ఎ': 'eh', 'ఏ': 'ey', 'ఐ': 'ai', 'ఒ': 'o', 'ఓ': 'oh', 'ఔ': 'au',
  'ం': 'm', 'ః': 'ha',
};

const TE_CONSONANTS = {
  'క': 'k', 'ఖ': 'k', 'గ': 'g', 'ఘ': 'g', 'ఙ': 'ng',
  'చ': 'ch', 'ఛ': 'ch', 'జ': 'j', 'ఝ': 'j', 'ఞ': 'ny',
  'ట': 't', 'ఠ': 't', 'డ': 'd', 'ఢ': 'd', 'ణ': 'n',
  'త': 't', 'థ': 't', 'ద': 'd', 'ధ': 'd', 'న': 'n',
  'ప': 'p', 'ఫ': 'f', 'బ': 'b', 'భ': 'b', 'మ': 'm',
  'య': 'y', 'ర': 'r', 'ఱ': 'r', 'ల': 'l', 'ళ': 'l',
  'వ': 'v', 'శ': 'sh', 'ష': 'sh', 'స': 's', 'హ': 'h',
};

const TE_MATRAS = {
  'ా': 'ah', 'ి': 'i', 'ీ': 'ee', 'ు': 'u', 'ూ': 'oo',
  'ృ': 'ru', 'ె': 'eh', 'ే': 'ey', 'ై': 'ai', 'ొ': 'o', 'ో': 'oh', 'ౌ': 'au',
};

function teluguToPhonetic(text) {
  if (!text) return '';
  let out = '';
  const chars = Array.from(text);

  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const next = chars[i + 1];

    if (TE_CONSONANTS[ch]) {
      const base = TE_CONSONANTS[ch];
      if (next === '్') {
        out += base;
        i += 1;
      } else if (TE_MATRAS[next]) {
        out += base + TE_MATRAS[next];
        i += 1;
      } else {
        out += `${base}a`;
      }
    } else if (TE_VOWELS[ch]) {
      out += TE_VOWELS[ch];
    } else if (ch !== '్') {
      out += ch;
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function formatPhoneticForClearTTS(phonetic) {
  if (!phonetic) return '';
  return phonetic
    .replace(/aa/gi, 'ah')
    .replace(/th/gi, 't')
    .replace(/dh/gi, 'd')
    .replace(/bh/gi, 'b')
    .replace(/kh/gi, 'k')
    .replace(/gh/gi, 'g')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useSpeech() {
  const [speakingId, setSpeakingId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [voices, setVoices] = useState([]);
  const [settings, setSettings] = useState(() => readSettings());
  const recognitionRef = useRef(null);

  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const sttSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(VOICE_SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new Event(VOICE_EVENT));
      return next;
    });
  }, []);

  useEffect(() => {
    const sync = () => setSettings(readSettings());
    window.addEventListener(VOICE_EVENT, sync);
    return () => window.removeEventListener(VOICE_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!ttsSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length) setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [ttsSupported]);

  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const teluguVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('te'));
  const hasTeluguVoice = teluguVoices.length > 0;
  const activeEnglishVoice =
    pickVoice(voices, 'en-US', settings.gender, settings.englishVoiceName) ||
    pickVoice(voices, 'en-IN', settings.gender, settings.englishVoiceName);
  const activeTeluguVoice = pickVoice(
    voices,
    'te-IN',
    settings.gender,
    settings.teluguVoiceName
  );

  const stopSpeaking = useCallback(() => {
    if (ttsSupported) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [ttsSupported]);

  const speak = useCallback(
    (text, id = 'default', rateOrOptions) => {
      if (!ttsSupported) {
        setSpeechError('Text-to-speech is not supported in this browser.');
        return;
      }
      const defaultRate = SPEED_MAP[settings.speed] || 0.92;
      const opts =
        typeof rateOrOptions === 'object'
          ? rateOrOptions
          : typeof rateOrOptions === 'number'
          ? { rate: rateOrOptions, lang: 'en-US' }
          : { rate: defaultRate, lang: 'en-US' };
      const lang = opts.lang || 'en-US';
      const rate = opts.rate ?? defaultRate;
      const gender = opts.gender || settings.gender;

      setSpeechError('');
      window.speechSynthesis.cancel();

      const currentVoices = voices.length ? voices : window.speechSynthesis.getVoices();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.volume = settings.volume ?? 1;

      const preferred = lang.startsWith('te')
        ? settings.teluguVoiceName
        : settings.englishVoiceName;
      const matchedVoice =
        pickVoice(currentVoices, lang, gender, preferred) ||
        (lang.startsWith('en')
          ? pickVoice(currentVoices, 'en-IN', gender, preferred) ||
            pickVoice(currentVoices, 'en-US', gender, preferred)
          : null);
      if (matchedVoice) utterance.voice = matchedVoice;
      utterance.pitch = getPitchForVoice(matchedVoice, gender);

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    },
    [ttsSupported, voices, settings]
  );

  const speakTelugu = useCallback(
    (teText, id = 'default-te', phoneticFallback = '', rateOverride) => {
      if (!ttsSupported) {
        setSpeechError('Text-to-speech is not supported in this browser.');
        return;
      }
      const currentVoices = voices.length ? voices : window.speechSynthesis.getVoices();
      const teVoice = pickVoice(
        currentVoices,
        'te-IN',
        settings.gender,
        settings.teluguVoiceName
      );

      const baseRate = rateOverride ?? SPEED_MAP[settings.speed] ?? 0.85;
      if (teVoice) {
        speak(teText, id, { lang: 'te-IN', rate: baseRate, gender: settings.gender });
        return;
      }

      const spokenText = phoneticFallback
        ? formatPhoneticForClearTTS(phoneticFallback)
        : teluguToPhonetic(teText);
      const enVoice =
        pickVoice(currentVoices, 'en-IN', settings.gender, settings.englishVoiceName) ||
        pickVoice(currentVoices, 'en-GB', settings.gender, settings.englishVoiceName) ||
        pickVoice(currentVoices, 'en-US', settings.gender, settings.englishVoiceName);
      setSpeechError('');
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = enVoice?.lang || 'en-IN';
      utterance.rate = Math.min(baseRate, 0.85);
      utterance.volume = settings.volume ?? 1;
      if (enVoice) utterance.voice = enVoice;
      utterance.pitch = getPitchForVoice(enVoice, settings.gender);

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    },
    [ttsSupported, voices, settings, speak]
  );

  const speakBilingual = useCallback(
    (enText, teText, id = 'default-bi', phoneticFallback = '') => {
      if (!ttsSupported) {
        setSpeechError('Text-to-speech is not supported in this browser.');
        return;
      }
      const currentVoices = voices.length ? voices : window.speechSynthesis.getVoices();
      const defaultRate = SPEED_MAP[settings.speed] || 0.92;
      setSpeechError('');
      window.speechSynthesis.cancel();

      const enVoice =
        pickVoice(currentVoices, 'en-US', settings.gender, settings.englishVoiceName) ||
        pickVoice(currentVoices, 'en-IN', settings.gender, settings.englishVoiceName);
      const enUtterance = new SpeechSynthesisUtterance(enText);
      enUtterance.lang = enVoice?.lang || 'en-US';
      enUtterance.rate = defaultRate;
      enUtterance.volume = settings.volume ?? 1;
      if (enVoice) enUtterance.voice = enVoice;
      enUtterance.pitch = getPitchForVoice(enVoice, settings.gender);

      const teVoice = pickVoice(
        currentVoices,
        'te-IN',
        settings.gender,
        settings.teluguVoiceName
      );
      const teInVoice =
        pickVoice(currentVoices, 'en-IN', settings.gender, settings.englishVoiceName) ||
        enVoice;
      const teUtterance = new SpeechSynthesisUtterance(
        teVoice
          ? teText
          : phoneticFallback
          ? formatPhoneticForClearTTS(phoneticFallback)
          : teluguToPhonetic(teText)
      );
      teUtterance.lang = teVoice ? 'te-IN' : teInVoice?.lang || 'en-IN';
      teUtterance.rate = teVoice ? defaultRate : Math.min(defaultRate, 0.84);
      teUtterance.volume = settings.volume ?? 1;
      if (teVoice) {
        teUtterance.voice = teVoice;
        teUtterance.pitch = getPitchForVoice(teVoice, settings.gender);
      } else if (teInVoice) {
        teUtterance.voice = teInVoice;
        teUtterance.pitch = getPitchForVoice(teInVoice, settings.gender);
      }

      enUtterance.onstart = () => setSpeakingId(id);
      teUtterance.onend = () => setSpeakingId(null);
      teUtterance.onerror = () => setSpeakingId(null);
      enUtterance.onerror = () => setSpeakingId(null);

      window.speechSynthesis.speak(enUtterance);
      if (teText) window.speechSynthesis.speak(teUtterance);
    },
    [ttsSupported, voices, settings]
  );

  const startListening = useCallback(() => {
    if (!sttSupported) {
      setSpeechError(
        'Speech recognition is not supported in this browser. Try Chrome or Edge, or use self-practice mode.'
      );
      return;
    }
    setSpeechError('');
    setTranscript('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const combined = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(' ');
      setTranscript(combined);
    };
    recognition.onerror = (event) => {
      setSpeechError(`Microphone/speech error: ${event.error}`);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }, [sttSupported]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      if (ttsSupported) window.speechSynthesis.cancel();
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, [ttsSupported]);

  return {
    ttsSupported,
    sttSupported,
    hasTeluguVoice,
    englishVoices,
    teluguVoices,
    voiceGender: settings.gender,
    speechSpeed: settings.speed,
    speechVolume: settings.volume,
    englishVoiceName: settings.englishVoiceName,
    teluguVoiceName: settings.teluguVoiceName,
    activeEnglishVoiceName: activeEnglishVoice?.name || '',
    activeTeluguVoiceName: activeTeluguVoice?.name || '',
    setVoiceGender: (gender) =>
      updateSettings({ gender, englishVoiceName: '', teluguVoiceName: '' }),
    setSpeechSpeed: (speed) => updateSettings({ speed }),
    setSpeechVolume: (volume) => updateSettings({ volume }),
    setEnglishVoiceName: (englishVoiceName) => updateSettings({ englishVoiceName }),
    setTeluguVoiceName: (teluguVoiceName) => updateSettings({ teluguVoiceName }),
    speakingId,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    speakTelugu,
    speakBilingual,
    stopSpeaking,
    startListening,
    stopListening,
  };
}
