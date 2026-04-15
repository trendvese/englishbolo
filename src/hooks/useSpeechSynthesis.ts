import { useState, useCallback, useRef, useEffect } from 'react';

export interface VoiceSettings {
  rate: number;
  pitch: number;
  volume: number;
  voiceName: string;
}

export interface UseSpeechSynthesisReturn {
  isSpeaking: boolean;
  isPaused: boolean;
  voices: SpeechSynthesisVoice[];
  indianVoices: SpeechSynthesisVoice[];
  speak: (text: string, settings?: Partial<VoiceSettings>) => void;
  cancel: () => void;
  pause: () => void;
  resume: () => void;
  isSupported: boolean;
  selectedVoice: SpeechSynthesisVoice | null;
}

const defaultVoiceSettings: VoiceSettings = {
  rate: 0.85,
  pitch: 1.0,
  volume: 1.0,
  voiceName: '',
};

export function useSpeechSynthesis(initialSettings?: Partial<VoiceSettings>): UseSpeechSynthesisReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // CRITICAL FIX: Use a ref that stays in sync with prop changes
  const settingsRef = useRef<VoiceSettings>({ ...defaultVoiceSettings, ...initialSettings });
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // CRITICAL FIX: Keep settingsRef in sync whenever initialSettings change
  useEffect(() => {
    settingsRef.current = { ...defaultVoiceSettings, ...initialSettings };
  }, [initialSettings?.rate, initialSettings?.pitch, initialSettings?.volume, initialSettings?.voiceName]);

  // Also keep voicesRef in sync
  useEffect(() => {
    voicesRef.current = voices;
  }, [voices]);

  const indianVoices = voices.filter(v =>
    v.lang.startsWith('en-IN') ||
    v.lang.startsWith('hi-IN') ||
    v.name.toLowerCase().includes('india') ||
    v.name.toLowerCase().includes('hindi') ||
    v.name.toLowerCase().includes('hemant') ||
    v.name.toLowerCase().includes('neerja') ||
    v.name.toLowerCase().includes('swara') ||
    v.name.toLowerCase().includes('ravi') ||
    v.name.toLowerCase().includes('lekha')
  );

  const loadVoices = useCallback(() => {
    if (!isSupported) return;

    // Chrome sometimes needs multiple attempts to load voices
    const available = window.speechSynthesis.getVoices();
    if (available.length > 0) {
      setVoices(available);

      const savedVoiceName = settingsRef.current.voiceName;

      // If a specific voice is saved, try to find and select it
      if (savedVoiceName) {
        // Try exact match first
        const exactMatch = available.find(v => v.name === savedVoiceName);
        if (exactMatch) {
          setSelectedVoice(exactMatch);
          return;
        }

        // Try partial/fuzzy match (handles cases where voice names differ slightly)
        const fuzzyMatch = available.find(v =>
          v.name.toLowerCase().includes(savedVoiceName.toLowerCase()) ||
          savedVoiceName.toLowerCase().includes(v.name.toLowerCase())
        );
        if (fuzzyMatch) {
          setSelectedVoice(fuzzyMatch);
          return;
        }
      }

      // Auto-select: prefer Indian English voices
      const indian = available.find(v => v.lang.startsWith('en-IN'));
      const hindi = available.find(v => v.lang.startsWith('hi-IN'));
      const british = available.find(v => v.lang.startsWith('en-GB'));
      const english = available.find(v => v.lang.startsWith('en'));
      setSelectedVoice(indian || hindi || british || english || available[0] || null);
    }
  }, [isSupported]);

  useEffect(() => {
    if (!isSupported) return;

    // Load voices immediately
    loadVoices();

    // Chrome loads voices asynchronously — listen for changes
    window.speechSynthesis.onvoiceschanged = loadVoices;

    // Retry loading voices after short delays (Chrome quirk)
    const t1 = setTimeout(loadVoices, 100);
    const t2 = setTimeout(loadVoices, 500);
    const t3 = setTimeout(loadVoices, 1000);

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isSupported, loadVoices]);

  // CRITICAL FIX: Re-select voice when voiceName setting changes AND voices are available
  const currentVoiceName = initialSettings?.voiceName ?? '';
  useEffect(() => {
    if (!currentVoiceName || voices.length === 0) return;

    // Exact match
    const exact = voices.find(v => v.name === currentVoiceName);
    if (exact) {
      setSelectedVoice(exact);
      return;
    }

    // Fuzzy match
    const fuzzy = voices.find(v =>
      v.name.toLowerCase().includes(currentVoiceName.toLowerCase()) ||
      currentVoiceName.toLowerCase().includes(v.name.toLowerCase())
    );
    if (fuzzy) {
      setSelectedVoice(fuzzy);
    }
  }, [currentVoiceName, voices]);

  // Clean up text for speech - remove emojis and special chars that TTS struggles with
  const cleanTextForSpeech = (text: string): string => {
    return text
      .replace(/🗣️|🤖|👋|💡|📏|📝|🇮🇳|⚠️|✅|❌|🌱|🌿|🌳|👶|🧑|👨|👴|🎤|📚|🎭|⚙️|❤️|🙏|😊|😄|🤔|👍|👏|🎉|💪|🔥|✨|🎯|📖|🎓|🏠|💼|🏥|✈️|🛒|🍽️/g, '')
      .replace(/\([^)]*\)/g, (match) => {
        return match;
      })
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/#{1,6}\s/g, '')
      .replace(/_{2,}/g, '')
      .replace(/\n{2,}/g, '. ')
      .replace(/\n/g, ' ')
      .trim();
  };

  const speak = useCallback((text: string, overrideSettings?: Partial<VoiceSettings>) => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const cleanedText = cleanTextForSpeech(text);
    if (!cleanedText) return;

    const utterance = new SpeechSynthesisUtterance(cleanedText);

    // Merge settings: defaults < initialSettings < current ref < overrideSettings
    const s = { ...settingsRef.current, ...overrideSettings };

    utterance.rate = s.rate;
    utterance.pitch = s.pitch;
    utterance.volume = s.volume;

    // CRITICAL FIX: Always look up the voice fresh from the current voices list
    const currentVoices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();

    if (s.voiceName) {
      // Try exact match first
      let voice = currentVoices.find(v => v.name === s.voiceName);

      // Try fuzzy match if exact fails
      if (!voice) {
        voice = currentVoices.find(v =>
          v.name.toLowerCase().includes(s.voiceName.toLowerCase()) ||
          s.voiceName.toLowerCase().includes(v.name.toLowerCase())
        );
      }

      if (voice) {
        utterance.voice = voice;
      } else {
        // Fallback to Indian English if selected voice not found
        const fallback = currentVoices.find(v => v.lang.startsWith('en-IN')) ||
                         currentVoices.find(v => v.lang.startsWith('en'));
        if (fallback) utterance.voice = fallback;
      }
    } else if (selectedVoice) {
      utterance.voice = selectedVoice;
    } else {
      // No voice selected — try to pick an Indian English voice
      const fallback = currentVoices.find(v => v.lang.startsWith('en-IN')) ||
                       currentVoices.find(v => v.lang.startsWith('en'));
      if (fallback) utterance.voice = fallback;
    }

    // Set language to Indian English for better pronunciation
    utterance.lang = 'en-IN';

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;

    // Chrome bug fix: sometimes speechSynthesis needs a tiny delay after cancel
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  }, [isSupported, selectedVoice]);

  const cancel = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, [isSupported]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
  }, [isSupported]);

  return {
    isSpeaking,
    isPaused,
    voices,
    indianVoices,
    speak,
    cancel,
    pause,
    resume,
    isSupported,
    selectedVoice,
  };
}
