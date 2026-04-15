export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced';
export type AgeGroup = 'child' | 'teen' | 'adult' | 'senior';

export interface VoiceSettings {
  rate: number;
  pitch: number;
  volume: number;
  voiceName: string;
  autoSpeak: boolean;
}

export interface UserSettings {
  name: string;
  proficiencyLevel: ProficiencyLevel;
  ageGroup: AgeGroup;
  groqApiKey: string;
  nativeLanguage: string;
  voiceSettings: VoiceSettings;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface CommonMistake {
  id: number;
  wrong: string;
  correct: string;
  explanation: string;
  hindiExplanation: string;
  category: string;
  level: ProficiencyLevel;
}

export interface VocabularyWord {
  id: number;
  word: string;
  pronunciation: string;
  meaning: string;
  hindiMeaning: string;
  example: string;
  category: string;
  level: ProficiencyLevel;
}

export interface PracticeScenario {
  id: number;
  title: string;
  titleHindi: string;
  description: string;
  icon: string;
  difficulty: ProficiencyLevel;
  systemPrompt: string;
  starterMessages: string[];
}

export interface GrammarTip {
  id: number;
  title: string;
  titleHindi: string;
  rule: string;
  examples: { wrong: string; correct: string }[];
  hindiExplanation: string;
  level: ProficiencyLevel;
}

export interface PronunciationTip {
  id: number;
  sound: string;
  description: string;
  hindiExplanation: string;
  examples: string[];
  commonMistake: string;
  tip: string;
}
