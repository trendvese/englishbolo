import { useState, useRef, useCallback, useEffect } from 'react';

export interface UseSpeechRecognitionReturn {
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  isSupported: boolean;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export function useSpeechRecognition(options?: {
  continuous?: boolean;
  interimResults?: boolean;
  language?: string;
}): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const isStoppingRef = useRef(false);
  const isListeningRef = useRef(false);
  // Track transcript accumulated across recognition restarts (continuous mode)
  const accumulatedRef = useRef('');
  // Track the full transcript for the current session (rebuilt each onresult)
  const sessionFinalRef = useRef('');

  const continuous = options?.continuous ?? true;
  const interimResults = options?.interimResults ?? true;
  const language = options?.language ?? 'en-IN';

  const isSupported = typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const createRecognition = useCallback(() => {
    if (!isSupported) return null;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    // On mobile, continuous mode with auto-restart causes duplication bugs.
    // We handle "continuous" ourselves via onend restart for better control.
    recognition.continuous = false;
    recognition.interimResults = interimResults;
    recognition.lang = language;
    // maxAlternatives helps on some mobile browsers
    recognition.maxAlternatives = 1;

    return recognition;
  }, [isSupported, interimResults, language]);

  const startRecognition = useCallback(() => {
    const recognition = createRecognition();
    if (!recognition) return null;

    recognition.onresult = (event: any) => {
      // MOBILE FIX: Rebuild the full session transcript from scratch each time.
      // event.results is cumulative on mobile — iterating from 0 and appending
      // causes massive duplication. Instead, we rebuild the entire final
      // transcript from event.results every single time onresult fires.
      // This is idempotent: same event.results → same transcript.
      let currentSessionFinal = '';
      let interim = '';

      for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          currentSessionFinal += t;
        } else {
          interim += t;
        }
      }

      // Store the session final for use in onend (before restart)
      sessionFinalRef.current = currentSessionFinal;

      // Full transcript = accumulated from previous sessions + current session final
      setTranscript(accumulatedRef.current + currentSessionFinal);
      setInterimTranscript(interim);
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone permission. (माइक्रोफोन की अनुमति दें)');
        setIsListening(false);
        isListeningRef.current = false;
      } else if (event.error === 'no-speech') {
        // Silently ignore — user just didn't speak
      } else if (event.error === 'aborted') {
        // Silently ignore — happens on stop
      } else if (event.error === 'network') {
        setError('Network error. Please check your internet connection. (इंटरनेट कनेक्शन जांचें)');
        setIsListening(false);
        isListeningRef.current = false;
      } else {
        setError(`Speech recognition error: ${event.error}`);
        setIsListening(false);
        isListeningRef.current = false;
      }
    };

    recognition.onend = () => {
      // If we're in continuous mode and not intentionally stopping,
      // accumulate the current session and restart.
      if (!isStoppingRef.current && continuous && isListeningRef.current) {
        // Lock in the current session's final transcript before restart
        accumulatedRef.current = accumulatedRef.current + sessionFinalRef.current;
        sessionFinalRef.current = '';

        // Small delay before restart to avoid mobile Chrome bugs
        setTimeout(() => {
          try {
            // Create a fresh recognition instance for the new session
            // This avoids the cumulative event.results bug on mobile
            const newRecognition = createRecognition();
            if (newRecognition) {
              // Copy the event handlers
              newRecognition.onresult = recognition.onresult;
              newRecognition.onerror = recognition.onerror;
              newRecognition.onend = recognition.onend;
              recognitionRef.current = newRecognition;
              newRecognition.start();
            }
          } catch {
            setIsListening(false);
            isListeningRef.current = false;
          }
        }, 100);
      } else {
        setIsListening(false);
        isListeningRef.current = false;
      }
    };

    recognitionRef.current = recognition;
    return recognition;
  }, [createRecognition, continuous]);

  const startListening = useCallback(() => {
    setError(null);
    setTranscript('');
    setInterimTranscript('');
    accumulatedRef.current = '';
    sessionFinalRef.current = '';
    isStoppingRef.current = false;
    isListeningRef.current = true;

    const recognition = startRecognition();
    if (!recognition) {
      setError('Speech recognition is not supported in this browser. Try Chrome. (इस ब्राउज़र में स्पीच रिकग्निशन सपोर्ट नहीं है। Chrome इस्तेमाल करें।)');
      return;
    }

    try {
      recognition.start();
      setIsListening(true);
    } catch (e: any) {
      // Already started, ignore
    }
  }, [startRecognition]);

  const stopListening = useCallback(() => {
    isStoppingRef.current = true;
    isListeningRef.current = false;

    // Lock in any remaining session transcript
    accumulatedRef.current = accumulatedRef.current + sessionFinalRef.current;
    sessionFinalRef.current = '';

    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Already stopped
      }
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    accumulatedRef.current = '';
    sessionFinalRef.current = '';
  }, []);

  useEffect(() => {
    return () => {
      isStoppingRef.current = true;
      isListeningRef.current = false;
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
