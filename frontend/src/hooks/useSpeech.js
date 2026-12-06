import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeech() {
  const [speakingId, setSpeakingId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);

  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const sttSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const stopSpeaking = useCallback(() => {
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, [ttsSupported]);

  const speak = useCallback(
    (text, id = 'default', rate = 0.92) => {
      if (!ttsSupported) {
        setSpeechError('Text-to-speech is not supported in this browser.');
        return;
      }
      setSpeechError('');
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    },
    [ttsSupported]
  );

  const startListening = useCallback(() => {
    if (!sttSupported) {
      setSpeechError('Speech recognition is not supported in this browser. Try Chrome or Edge, or use self-practice mode.');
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
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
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
    speakingId,
    isListening,
    transcript,
    speechError,
    setTranscript,
    speak,
    stopSpeaking,
    startListening,
    stopListening,
  };
}
