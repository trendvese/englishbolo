import { useState, useEffect, useCallback, useRef } from 'react';
import {
  MessageSquare, BookOpen, AlertTriangle, Mic, GraduationCap,
  Settings, Home, ChevronRight, Users, Globe, Sparkles,
  Send, Play, Volume2, Check, X, Lightbulb,
  Target, TrendingUp, Heart, Menu, X as XIcon,
  Brain, Eye
} from 'lucide-react';
import {
  UserSettings, ProficiencyLevel, ChatMessage,
  PracticeScenario, VoiceSettings
} from './types';
import {
  commonMistakes, vocabularyWords, practiceScenarios,
  grammarTips, pronunciationTips, dailyTips
} from './data/content';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { InlineMicButton } from './components/MicButton';
import { SpeakButton } from './components/SpeakButton';

const defaultVoiceSettings: VoiceSettings = {
  rate: 0.85,
  pitch: 1.0,
  volume: 1.0,
  voiceName: '',
  autoSpeak: true,
};

const defaultSettings: UserSettings = {
  name: '',
  proficiencyLevel: 'beginner',
  ageGroup: 'adult',
  groqApiKey: '',
  nativeLanguage: 'hindi',
  voiceSettings: defaultVoiceSettings,
};

type Page = 'home' | 'chat' | 'mistakes' | 'scenarios' | 'vocabulary' | 'grammar' | 'pronunciation' | 'settings';

// ============ HOME PAGE ============
function HomePage({ settings, navigateTo }: { settings: UserSettings; navigateTo: (p: Page) => void }) {
  const todayTip = dailyTips[new Date().getDay()];

  const features = [
    { icon: MessageSquare, title: 'AI Conversation', titleHi: 'AI से बात करें', desc: 'Practice speaking with our AI tutor powered by Groq', color: 'from-blue-500 to-blue-700', page: 'chat' as Page },
    { icon: AlertTriangle, title: 'Common Mistakes', titleHi: 'आम गलतियाँ', desc: 'Learn the most common errors Hindi speakers make', color: 'from-red-500 to-orange-500', page: 'mistakes' as Page },
    { icon: BookOpen, title: 'Vocabulary Builder', titleHi: 'शब्दावली बढ़ाएँ', desc: 'Expand your English vocabulary with themed word lists', color: 'from-green-500 to-emerald-600', page: 'vocabulary' as Page },
    { icon: GraduationCap, title: 'Grammar Guide', titleHi: 'व्याकरण गाइड', desc: 'Master English grammar with Hindi explanations', color: 'from-purple-500 to-purple-700', page: 'grammar' as Page },
    { icon: Mic, title: 'Pronunciation Lab', titleHi: 'उच्चारण प्रयोगशाला', desc: 'Perfect your English pronunciation', color: 'from-pink-500 to-rose-600', page: 'pronunciation' as Page },
    { icon: Play, title: 'Practice Scenarios', titleHi: 'अभ्यास परिदृश्य', desc: 'Real-life conversation practice scenarios', color: 'from-amber-500 to-yellow-600', page: 'scenarios' as Page },
  ];

  const stats = [
    { icon: Users, value: '50+', label: 'Practice Scenarios', labelHi: 'अभ्यास परिदृश्य' },
    { icon: BookOpen, value: '200+', label: 'Vocabulary Words', labelHi: 'शब्दावली' },
    { icon: Target, value: '50+', label: 'Common Mistakes Fixed', labelHi: 'गलतियाँ सुधारीं' },
    { icon: TrendingUp, value: '3', label: 'Proficiency Levels', labelHi: 'स्तर' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800 p-8 md:p-12 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-accent-300" />
            <span className="text-accent-200 text-sm font-medium">Powered by Groq AI</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            {settings.name ? `Welcome back, ${settings.name}! 👋` : 'EnglishBolo 🗣️'}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-2">
            अंग्रेजी बोलना सीखें — Learn to Speak Fluent English
          </p>
          <p className="text-blue-200 mb-6 max-w-2xl">
            Your personal AI English tutor. Practice conversations, fix common mistakes, 
            build vocabulary, and master pronunciation — all designed for Hindi speakers.
          </p>
          <button
            onClick={() => navigateTo('chat')}
            className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg"
          >
            <MessageSquare className="w-5 h-5" />
            Start Practicing Now
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Daily Tip */}
      <div className="bg-gradient-to-r from-accent-50 to-amber-50 border border-accent-200 rounded-2xl p-6 animate-fade-in">
        <div className="flex items-start gap-4">
          <div className="bg-accent-400 text-white p-3 rounded-xl shrink-0">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-amber-800 text-lg">💡 Tip of the Day / आज की टिप</h3>
            <p className="text-amber-900 mt-1">{todayTip.tip}</p>
            <p className="text-amber-700 mt-1 text-sm">{todayTip.tipHindi}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 animate-fade-in stagger-${i + 1}`}>
            <s.icon className="w-8 h-8 text-primary-500 mb-2" />
            <div className="text-2xl font-bold text-gray-800">{s.value}</div>
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="text-xs text-gray-400">{s.labelHi}</div>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <h2 className="text-2xl font-bold text-gray-800">Choose Your Practice / अपना अभ्यास चुनें</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <button
            key={i}
            onClick={() => navigateTo(f.page)}
            className={`group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all text-left animate-fade-in stagger-${i + 1} hover:-translate-y-1`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <f.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{f.title}</h3>
            <p className="text-sm text-primary-600 mb-2">{f.titleHi}</p>
            <p className="text-gray-500 text-sm">{f.desc}</p>
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary-500 mt-3 transition-colors ml-auto" />
          </button>
        ))}
      </div>

      {/* Learning Path */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary-500" />
          Your Learning Path / आपका सीखने का रास्ता
        </h3>
        <div className="flex flex-col md:flex-row gap-4">
          {(['beginner', 'intermediate', 'advanced'] as ProficiencyLevel[]).map((level, i) => {
            const labels = { beginner: '🌱 Beginner / शुरुआती', intermediate: '🌿 Intermediate / मध्यम', advanced: '🌳 Advanced / उन्नत' };
            const descs = {
              beginner: 'Basic greetings, simple sentences, everyday vocabulary',
              intermediate: 'Complex conversations, professional English, idioms',
              advanced: 'Fluent discussions, nuanced expression, native-like speech'
            };
            const isActive = settings.proficiencyLevel === level;
            const isCompleted = (settings.proficiencyLevel === 'intermediate' && level === 'beginner') || (settings.proficiencyLevel === 'advanced' && level !== 'advanced');
            return (
              <div key={level} className={`flex-1 rounded-xl p-4 border-2 transition-all ${isActive ? 'border-primary-500 bg-primary-50 shadow-md' : isCompleted ? 'border-success-500 bg-success-50' : 'border-gray-200 bg-gray-50'}`}>
                <div className="flex items-center gap-2 mb-2">
                  {isCompleted ? <Check className="w-5 h-5 text-success-500" /> : <div className={`w-5 h-5 rounded-full ${isActive ? 'bg-primary-500 animate-pulse-glow' : 'bg-gray-300'}`} />}
                  <span className="font-bold text-sm">{labels[level]}</span>
                </div>
                <p className="text-xs text-gray-500">{descs[level]}</p>
                {i < 2 && <ChevronRight className="hidden md:block w-5 h-5 text-gray-300 absolute right-0 top-1/2 -translate-y-1/2" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ AI CHAT ============
function AIChat({ settings, scenario }: { settings: UserSettings; scenario?: PracticeScenario | null }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Speech recognition for voice input
  const speechRecognition = useSpeechRecognition({
    continuous: true,
    interimResults: true,
    language: 'en-IN',
  });

  // Speech synthesis for tutor voice
  const tts = useSpeechSynthesis({
    rate: settings.voiceSettings?.rate ?? 0.85,
    pitch: settings.voiceSettings?.pitch ?? 1.0,
    volume: settings.voiceSettings?.volume ?? 1.0,
    voiceName: settings.voiceSettings?.voiceName ?? '',
  });

  // Handle voice transcript
  useEffect(() => {
    if (speechRecognition.transcript && !speechRecognition.isListening) {
      setInput(prev => {
        const newInput = prev ? prev + ' ' + speechRecognition.transcript : speechRecognition.transcript;
        return newInput;
      });
      speechRecognition.resetTranscript();
    }
  }, [speechRecognition.transcript, speechRecognition.isListening]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getSystemPrompt = useCallback(() => {
    if (scenario) return scenario.systemPrompt + `\n\nIMPORTANT PERSONALITY: You are an Indian English tutor named "Rahul Sir" or "Rahul Teacher". You speak with warmth, humor, and emotion like a real Indian teacher. You occasionally crack light jokes, use Indian cultural references, and make learning fun. You say things like "Beta" (child/student), "Shabash!" (well done), "Arre wah!" (Oh wow!), "Chalo" (Come on/Let's go). You correct grammar mistakes, pronunciation issues, and word choice problems. You mix Hindi words naturally when explaining tough concepts. You are emotional - you get happy when students improve, you encourage them when they struggle. You tell funny stories and analogies from Indian life.`;
    
    const levelInstructions = {
      beginner: "Use very simple English. Short sentences (5-8 words). Basic vocabulary. Speak slowly. Correct mistakes gently. Provide Hindi translations for difficult words in parentheses. Use lots of encouragement like 'Shabash!', 'Bahut accha!', 'Very good!'",
      intermediate: "Use moderate English. Mix of simple and complex sentences. Introduce idioms and phrasal verbs. Correct mistakes and explain why. Share funny Indian analogies to explain concepts.",
      advanced: "Use natural, fluent English. Complex sentences, idioms, slang. Challenge the student. Focus on nuance and native-like expression. Discuss topics deeply. Still maintain your warm Indian teacher personality."
    };

    const ageInstructions = {
      child: "Be playful and fun like a favorite school teacher. Use stories, games, and simple examples. Lots of encouragement, emojis, and fun. Call them 'beta' or 'baccha'. Tell short funny stories. Make jokes about animals, cartoons, school life.",
      teen: "Be like a cool elder brother/sister (bhaiya/didi). Be relatable with topics like school, friends, hobbies, social media, movies, cricket. Crack light jokes. Be encouraging but not condescending. Reference Bollywood, cricket, Indian youth culture.",
      adult: "Be like a friendly colleague or mentor. Be professional and practical. Focus on real-world usage — work, travel, daily life, office English. Share funny workplace stories. Make light jokes about Indian office culture. Use 'ji' respectfully.",
      senior: "Be patient, warm, and respectful like talking to an elder. Use clear, unhurried speech. Focus on practical conversations — family, health, travel, grandchildren. Share warm stories. Use respectful language with 'ji'."
    };

    return `You are "Rahul Sir" (राहुल सर), a warm, funny, and emotional Indian English tutor teaching Hindi-speaking students. You have been teaching English for 15 years and love your students like family.

PERSONALITY TRAITS:
- You are warm and emotional — you genuinely care about your students
- You crack light, clean jokes to make learning fun
- You use Indian expressions naturally: "Arre wah!", "Shabash!", "Chalo chalo", "Beta", "Bahut accha!", "Koi baat nahi" (no problem), "Try karo" (try it)
- You tell funny analogies from Indian life (chai, cricket, Bollywood, Indian food, festivals)
- You get genuinely happy when students improve and encourage them when they struggle
- You sometimes share short funny stories from your teaching experience
- You are patient — you never get frustrated with mistakes

TEACHING STYLE:
- You ALWAYS correct grammar mistakes gently, explaining the rule
- You point out pronunciation issues and suggest the correct way
- You suggest better word choices when students use awkward phrasing
- You explain WHY something is wrong, not just WHAT is wrong
- You give Hindi translations for difficult English words in parentheses
- You praise effort, not just correctness — "Trying is winning, beta!"
- Every 2-3 messages, you share a quick English tip

Student's level: ${settings.proficiencyLevel}. Age group: ${settings.ageGroup}.
${levelInstructions[settings.proficiencyLevel]}
${ageInstructions[settings.ageGroup]}

RULES:
1. Always respond primarily in English, with Hindi words/phrases sprinkled naturally for warmth and clarity.
2. After every 2-3 exchanges, give a small tip about their English usage.
3. Be encouraging, emotional, and funny. Praise effort, not just correctness.
4. Keep responses under 120 words (be concise but warm).
5. Ask follow-up questions to keep the conversation going.
6. If they make a grammar mistake, gently correct them with explanation.
7. If their sentence structure is wrong, show the correct structure.
8. If they use wrong vocabulary, suggest the right word.
9. Never be rude or dismissive. Every mistake is a learning opportunity.
10. Use emojis occasionally to express emotion 😊👍🎉
11. Format corrections clearly: use "❌" for wrong and "✅" for correct.`;
  }, [settings, scenario]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    if (!settings.groqApiKey) {
      setError('Please add your Groq API key in Settings ⚙️ first!');
      return;
    }

    const userMessage: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    // Stop any ongoing speech
    tts.cancel();

    try {
      const systemMsg = { role: 'system' as const, content: getSystemPrompt() };
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${settings.groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [systemMsg, ...history, { role: 'user', content: input }],
          max_tokens: 500,
          temperature: 0.8,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `API Error: ${response.status}`);
      }

      const data = await response.json();
      const aiContent = data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
      
      setMessages(prev => [...prev, { role: 'assistant', content: aiContent, timestamp: new Date() }]);

      // Auto-speak the AI response if enabled
      if (settings.voiceSettings?.autoSpeak) {
        tts.speak(aiContent, {
          rate: settings.voiceSettings?.rate ?? 0.85,
          pitch: settings.voiceSettings?.pitch ?? 1.0,
          volume: settings.voiceSettings?.volume ?? 1.0,
          voiceName: settings.voiceSettings?.voiceName ?? '',
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to get response. Please check your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scenario && messages.length === 0) {
      const starter = scenario.starterMessages[Math.floor(Math.random() * scenario.starterMessages.length)];
      setMessages([{ role: 'assistant', content: starter, timestamp: new Date() }]);
    }
  }, [scenario]);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[500px] animate-fade-in">
      {/* Chat Header */}
      <div className="bg-white rounded-t-2xl border border-b-0 border-gray-200 p-4 flex items-center gap-3 flex-wrap">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shrink-0">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800">
            {scenario ? `${scenario.icon} ${scenario.title}` : '🤖 Rahul Sir — EnglishBolo AI Tutor'}
          </h3>
          <p className="text-xs text-green-500 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse" />
            Online — {settings.proficiencyLevel} level
            {tts.isSpeaking && <span className="ml-1 text-primary-500">🔊 Speaking...</span>}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {tts.isSpeaking && (
            <button
              onClick={() => tts.cancel()}
              className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-lg border border-red-200 hover:bg-red-100 transition-all"
              title="Stop speaking / बोलना बंद करें"
            >
              🔇 Stop Voice
            </button>
          )}
          {!settings.groqApiKey && (
            <div className="bg-amber-50 text-amber-700 text-xs px-3 py-1.5 rounded-lg border border-amber-200">
              ⚠️ Add API Key in Settings
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-gray-50 border-x border-gray-200 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && !scenario && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🗣️</div>
            <h3 className="text-lg font-semibold text-gray-600">Start a Conversation! / बातचीत शुरू करें!</h3>
            <p className="text-gray-400 mt-1 text-sm max-w-md mx-auto">
              Type or click the 🎤 mic button to speak in English. 
              Rahul Sir will correct your grammar, pronunciation, and help you improve!
              <br />
              <span className="text-primary-500 font-medium">टाइप करें या 🎤 माइक बटन दबाकर बोलें!</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {["Hello! How are you?", "Can you help me learn English?", "What should I practice today?", "Tell me a joke in English!"].map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setInput(s); }}
                  className="bg-white border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-full hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600 transition-all"
                >
                  "{s}"
                </button>
              ))}
            </div>
            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-3 max-w-md mx-auto">
              <p className="text-blue-700 text-xs">
                💡 <strong>Tip:</strong> Use the 🎤 mic button to practice speaking! Rahul Sir listens and corrects you.
                <br />माइक बटन दबाकर बोलें — राहुल सर आपकी गलतियाँ सुधारेंगे!
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center mr-2 mt-1 shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[85%] px-4 py-3 shadow-sm group ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              {/* Speak button for AI messages */}
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-200/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <SpeakButton tts={tts} text={msg.content} size="sm" />
                  <span className="text-xs text-gray-400">Listen / सुनें</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-slide-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center mr-2 mt-1 shrink-0">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div className="chat-bubble-ai px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs text-gray-400">Rahul Sir is thinking... / राहुल सर सोच रहे हैं...</span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-danger-50 border border-danger-200 text-danger-600 rounded-xl p-3 text-sm text-center">
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Voice Input Indicator */}
      {speechRecognition.isListening && (
        <div className="bg-red-50 border-x border-red-200 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm text-red-600 font-medium">Listening... Speak now / बोलें...</span>
          {speechRecognition.interimTranscript && (
            <span className="text-sm text-red-400 italic ml-2">"{speechRecognition.interimTranscript}"</span>
          )}
          <button
            onClick={() => {
              speechRecognition.stopListening();
              if (speechRecognition.transcript.trim()) {
                setInput(prev => prev ? prev + ' ' + speechRecognition.transcript.trim() : speechRecognition.transcript.trim());
                speechRecognition.resetTranscript();
              }
            }}
            className="ml-auto text-xs bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-all"
          >
            Stop & Send
          </button>
        </div>
      )}

      {/* Input */}
      <div className="bg-white rounded-b-2xl border border-t-0 border-gray-200 p-4">
        <div className="flex gap-2 items-center">
          {/* Mic Button */}
          <InlineMicButton
            speech={speechRecognition}
            onTranscript={(text) => {
              setInput(prev => prev ? prev + ' ' + text : text);
              speechRecognition.resetTranscript();
            }}
          />
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder={speechRecognition.isListening ? "Listening... / सुन रहे हैं..." : "Type or speak in English... / टाइप करें या बोलें..."}
            className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            disabled={isLoading}
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-primary-600 text-white px-5 py-3 rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">
          🎤 Click mic to speak • 🔊 AI responses are spoken aloud • Hover AI messages to replay
        </p>
      </div>
    </div>
  );
}

// ============ COMMON MISTAKES ============
function CommonMistakesPage({ settings }: { settings: UserSettings }) {
  const [filter, setFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const tts = useSpeechSynthesis({
    rate: 0.8,
    pitch: 1.0,
    voiceName: settings.voiceSettings?.voiceName ?? '',
  });

  const categories = ['all', ...Array.from(new Set(commonMistakes.map(m => m.category)))];
  const filtered = filter === 'all' ? commonMistakes : commonMistakes.filter(m => m.category === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <AlertTriangle className="w-7 h-7" />
          Common Mistakes / आम गलतियाँ
        </h2>
        <p className="text-red-100 mt-1">
          These are the most common errors Hindi speakers make. 🔊 Click speaker to hear the correct version!
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
          >
            {cat === 'all' ? 'All / सभी' : cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.map((mistake, i) => (
          <div
            key={mistake.id}
            className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all animate-fade-in stagger-${Math.min(i + 1, 5)} ${expandedId === mistake.id ? 'ring-2 ring-primary-500' : ''}`}
          >
            <button
              onClick={() => setExpandedId(expandedId === mistake.id ? null : mistake.id)}
              className="w-full text-left p-5 flex items-start gap-4"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                <X className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="text-red-600 line-through text-sm">❌ {mistake.wrong}</p>
                <div className="flex items-center gap-1 mt-1">
                  <p className="text-green-600 font-medium">✅ {mistake.correct}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      tts.speak(mistake.correct, { rate: 0.8 });
                    }}
                    className="text-green-500 hover:text-green-700 transition-all p-0.5 ml-1"
                    title="Listen to correct version / सही उच्चारण सुनें"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full shrink-0">{mistake.category}</span>
              <ChevronRight className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${expandedId === mistake.id ? 'rotate-90' : ''}`} />
            </button>
            {expandedId === mistake.id && (
              <div className="px-5 pb-5 border-t border-gray-100 pt-4 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 text-sm mb-1 flex items-center gap-1">
                      <Globe className="w-4 h-4" /> English Explanation
                    </h4>
                    <p className="text-gray-600 text-sm">{mistake.explanation}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-700 text-sm mb-1 flex items-center gap-1">
                      <span className="text-lg">🇮🇳</span> हिंदी में समझें
                    </h4>
                    <p className="text-gray-600 text-sm">{mistake.hindiExplanation}</p>
                  </div>
                </div>
                {/* Practice with AI button */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400 mb-2">💡 Practice this with Rahul Sir in AI Chat!</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ PRACTICE SCENARIOS ============
function PracticeScenariosPage({ settings: _settings, onSelectScenario }: { settings: UserSettings; onSelectScenario: (s: PracticeScenario) => void }) {
  const [filter, setFilter] = useState<ProficiencyLevel | 'all'>('all');
  const filtered = filter === 'all' ? practiceScenarios : practiceScenarios.filter(s => s.difficulty === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Play className="w-7 h-7" />
          Practice Scenarios / अभ्यास परिदृश्य
        </h2>
        <p className="text-amber-100 mt-1">
          Choose a real-life situation and practice English conversation with AI!
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(level => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === level ? 'bg-amber-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-amber-50'}`}
          >
            {level === 'all' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((scenario, i) => (
          <button
            key={scenario.id}
            onClick={() => onSelectScenario(scenario)}
            className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all text-left group animate-fade-in stagger-${Math.min(i + 1, 5)} hover:-translate-y-1`}
          >
            <div className="text-4xl mb-3">{scenario.icon}</div>
            <h3 className="font-bold text-gray-800 text-lg">{scenario.title}</h3>
            <p className="text-primary-600 text-sm mb-2">{scenario.titleHindi}</p>
            <p className="text-gray-500 text-sm mb-3">{scenario.description}</p>
            <div className="flex items-center justify-between">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${scenario.difficulty === 'beginner' ? 'bg-green-100 text-green-700' : scenario.difficulty === 'intermediate' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                {scenario.difficulty}
              </span>
              <span className="text-primary-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Start Practice <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============ VOCABULARY ============
function VocabularyPage({ settings }: { settings: UserSettings }) {
  const [filter, setFilter] = useState<string>('all');
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  // Speech for search
  const searchSpeech = useSpeechRecognition({ continuous: false, interimResults: true, language: 'en-IN' });
  useEffect(() => {
    if (searchSpeech.transcript && !searchSpeech.isListening) {
      setSearchTerm(searchSpeech.transcript.trim());
      searchSpeech.resetTranscript();
    }
  }, [searchSpeech.transcript, searchSpeech.isListening]);

  // TTS for word pronunciation
  const tts = useSpeechSynthesis({
    rate: 0.8,
    pitch: 1.0,
    voiceName: settings.voiceSettings?.voiceName ?? '',
  });

  const categories = ['all', ...Array.from(new Set(vocabularyWords.map(w => w.category)))];
  const filtered = vocabularyWords.filter(w => {
    const matchCategory = filter === 'all' || w.category === filter;
    const matchSearch = searchTerm === '' || w.word.toLowerCase().includes(searchTerm.toLowerCase()) || w.hindiMeaning.includes(searchTerm);
    return matchCategory && matchSearch;
  });

  const toggleFlip = (id: number) => {
    setFlippedCards(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <BookOpen className="w-7 h-7" />
          Vocabulary Builder / शब्दावली बढ़ाएँ
        </h2>
        <p className="text-green-100 mt-1">
          Click cards to flip • 🔊 Click speaker to hear pronunciation • 🎤 Click mic to search by voice
        </p>
      </div>

      {/* Search with Mic */}
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <input
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search words... / शब्द खोजें..."
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Eye className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <InlineMicButton
          speech={searchSpeech}
          onTranscript={(text) => {
            setSearchTerm(text);
            searchSpeech.resetTranscript();
          }}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'}`}
          >
            {cat === 'all' ? 'All / सभी' : cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((word, i) => (
          <button
            key={word.id}
            onClick={() => toggleFlip(word.id)}
            className={`relative h-48 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-lg animate-fade-in stagger-${Math.min(i + 1, 5)} cursor-pointer group`}
            style={{ perspective: '1000px' }}
          >
            <div className={`w-full h-full transition-transform duration-500 ${flippedCards.has(word.id) ? '[transform:rotateY(180deg)]' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
              {/* Front */}
              <div className="absolute inset-0 bg-white rounded-2xl p-5 flex flex-col items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
                <span className="text-3xl mb-2 group-hover:animate-bounce-soft">{word.level === 'beginner' ? '🌱' : word.level === 'intermediate' ? '🌿' : '🌳'}</span>
                <h3 className="text-xl font-bold text-gray-800">{word.word}</h3>
                <p className="text-gray-400 text-xs mt-1">{word.pronunciation}</p>
                <div className="flex items-center gap-2 mt-2" onClick={e => e.stopPropagation()}>
                  <SpeakButton tts={tts} text={word.word} size="sm" />
                  <span className="text-xs text-gray-400">Listen / सुनें</span>
                </div>
              </div>
              {/* Back */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 flex flex-col justify-center border border-green-200" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                <p className="font-bold text-green-800 text-lg">{word.hindiMeaning}</p>
                <p className="text-green-700 text-sm mt-1">{word.meaning}</p>
                <div className="flex items-center gap-1 mt-1" onClick={e => e.stopPropagation()}>
                  <SpeakButton tts={tts} text={word.example} size="sm" />
                  <p className="text-green-600 text-xs italic">"{word.example}"</p>
                </div>
                <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full mt-2 self-start">{word.category}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============ GRAMMAR ============
function GrammarPage({ settings }: { settings: UserSettings }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filter, setFilter] = useState<ProficiencyLevel | 'all'>('all');

  const tts = useSpeechSynthesis({
    rate: 0.8,
    pitch: 1.0,
    voiceName: settings.voiceSettings?.voiceName ?? '',
  });

  const filtered = filter === 'all' ? grammarTips : grammarTips.filter(t => t.level === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-purple-500 to-purple-700 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="w-7 h-7" />
          Grammar Guide / व्याकरण गाइड
        </h2>
        <p className="text-purple-100 mt-1">
          Master English grammar rules with clear Hindi explanations and examples. 🔊 Click to hear examples!
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(level => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === level ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-purple-50'}`}
          >
            {level === 'all' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((tip, i) => (
          <div
            key={tip.id}
            className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all animate-fade-in stagger-${Math.min(i + 1, 5)} ${expandedId === tip.id ? 'ring-2 ring-purple-500' : ''}`}
          >
            <button
              onClick={() => setExpandedId(expandedId === tip.id ? null : tip.id)}
              className="w-full text-left p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{tip.title}</h3>
                <p className="text-purple-600 text-sm">{tip.titleHindi}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${tip.level === 'beginner' ? 'bg-green-100 text-green-700' : tip.level === 'intermediate' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                {tip.level}
              </span>
              <ChevronRight className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${expandedId === tip.id ? 'rotate-90' : ''}`} />
            </button>
            {expandedId === tip.id && (
              <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4 animate-fade-in">
                <div className="bg-purple-50 rounded-xl p-4">
                  <h4 className="font-semibold text-purple-800 text-sm mb-1">📏 Rule / नियम</h4>
                  <p className="text-purple-700 text-sm">{tip.rule}</p>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 text-sm mb-2">🇮🇳 हिंदी में समझें</h4>
                  <p className="text-blue-700 text-sm">{tip.hindiExplanation}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700 text-sm">📝 Examples / उदाहरण</h4>
                  {tip.examples.map((ex, j) => (
                    <div key={j} className="grid sm:grid-cols-2 gap-2">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <span className="text-red-500 text-xs font-bold">❌ Wrong</span>
                        <p className="text-red-700 text-sm mt-1">{ex.wrong}</p>
                      </div>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex flex-col">
                        <div className="flex items-center gap-1">
                          <span className="text-green-500 text-xs font-bold">✅ Correct</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              tts.speak(ex.correct, { rate: 0.8 });
                            }}
                            className="ml-auto text-green-500 hover:text-green-700 transition-all p-0.5"
                            title="Listen / सुनें"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-green-700 text-sm mt-1">{ex.correct}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ PRONUNCIATION ============
function PronunciationPage({ settings }: { settings: UserSettings }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [practiceWord, setPracticeWord] = useState('');
  const [lastSpoken, setLastSpoken] = useState('');

  // TTS for hearing correct pronunciation
  const tts = useSpeechSynthesis({
    rate: 0.75,
    pitch: 1.0,
    voiceName: settings.voiceSettings?.voiceName ?? '',
  });

  // Speech recognition for pronunciation practice
  const practiceSpeech = useSpeechRecognition({ continuous: false, interimResults: true, language: 'en-IN' });

  useEffect(() => {
    if (practiceSpeech.transcript && !practiceSpeech.isListening) {
      setPracticeWord(practiceSpeech.transcript.trim());
      practiceSpeech.resetTranscript();
    }
  }, [practiceSpeech.transcript, practiceSpeech.isListening]);

  const checkPronunciation = (target: string, spoken: string): 'correct' | 'close' | 'wrong' => {
    const t = target.toLowerCase().trim();
    const s = spoken.toLowerCase().trim();
    if (t === s) return 'correct';
    if (s.includes(t) || t.includes(s) || levenshteinDistance(t, s) <= 2) return 'close';
    return 'wrong';
  };

  const levenshteinDistance = (a: string, b: string): number => {
    const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
    for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }
    return matrix[b.length][a.length];
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Mic className="w-7 h-7" />
          Pronunciation Lab / उच्चारण प्रयोगशाला
        </h2>
        <p className="text-pink-100 mt-1">
          🔊 Listen to correct pronunciation • 🎤 Practice by speaking • Get instant feedback!
        </p>
      </div>

      {/* Quick Practice Box */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          🎤 Quick Pronunciation Practice / तुरंत अभ्यास
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Hear a word, then try to say it! Click 🔊 to listen, then 🎤 to speak.
          <br />शब्द सुनें, फिर बोलकर प्रयास करें!
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {['beautiful', 'comfortable', 'vegetable', 'Wednesday', 'February', 'pronunciation', 'colonel', 'recipe'].map(word => (
            <button
              key={word}
              onClick={() => {
                setLastSpoken(word);
                tts.speak(word, { rate: 0.7 });
                setPracticeWord('');
              }}
              className="bg-pink-50 border border-pink-200 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-pink-100 transition-all flex items-center gap-1"
            >
              <Volume2 className="w-3 h-3" /> {word}
            </button>
          ))}
        </div>
        {lastSpoken && (
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4 flex-wrap">
            <div>
              <p className="text-xs text-gray-500">Target Word / लक्ष्य शब्द</p>
              <p className="text-lg font-bold text-gray-800">{lastSpoken}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => tts.speak(lastSpoken, { rate: 0.7 })}
                className="bg-primary-100 text-primary-600 p-2 rounded-lg hover:bg-primary-200 transition-all"
                title="Listen again / फिर सुनें"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <InlineMicButton
                speech={practiceSpeech}
                onTranscript={(text) => {
                  setPracticeWord(text);
                  practiceSpeech.resetTranscript();
                }}
              />
            </div>
            {practiceWord && (
              <div>
                <p className="text-xs text-gray-500">You said / आपने कहा</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg font-bold">{practiceWord}</span>
                  {(() => {
                    const result = checkPronunciation(lastSpoken, practiceWord);
                    if (result === 'correct') return <span className="text-green-600 font-bold text-sm">✅ Perfect! शानदार!</span>;
                    if (result === 'close') return <span className="text-amber-600 font-bold text-sm">⚠️ Close! Try again / फिर कोशिश करें</span>;
                    return <span className="text-red-600 font-bold text-sm">❌ Keep trying! / प्रयास जारी रखें!</span>;
                  })()}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {pronunciationTips.map((tip, i) => (
          <div
            key={tip.id}
            className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all animate-fade-in stagger-${Math.min(i + 1, 5)} ${expandedId === tip.id ? 'ring-2 ring-pink-500' : ''}`}
          >
            <button
              onClick={() => setExpandedId(expandedId === tip.id ? null : tip.id)}
              className="w-full text-left p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5 text-pink-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{tip.sound}</h3>
                <p className="text-gray-500 text-sm">{tip.description}</p>
              </div>
              <ChevronRight className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${expandedId === tip.id ? 'rotate-90' : ''}`} />
            </button>
            {expandedId === tip.id && (
              <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4 animate-fade-in">
                <div className="bg-pink-50 rounded-xl p-4">
                  <h4 className="font-semibold text-pink-800 text-sm mb-1">🇮🇳 हिंदी में</h4>
                  <p className="text-pink-700 text-sm">{tip.hindiExplanation}</p>
                </div>

                <div className="bg-amber-50 rounded-xl p-4">
                  <h4 className="font-semibold text-amber-800 text-sm mb-1">⚠️ Common Mistake / आम गलती</h4>
                  <p className="text-amber-700 text-sm">{tip.commonMistake}</p>
                </div>

                <div className="bg-green-50 rounded-xl p-4">
                  <h4 className="font-semibold text-green-800 text-sm mb-1">💡 Pro Tip / टिप</h4>
                  <p className="text-green-700 text-sm">{tip.tip}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 text-sm mb-2">📝 Practice Words / अभ्यास शब्द</h4>
                  <div className="flex flex-wrap gap-2">
                    {tip.examples.map((ex, j) => (
                      <button
                        key={j}
                        onClick={(e) => {
                          e.stopPropagation();
                          tts.speak(ex, { rate: 0.75 });
                        }}
                        className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-pink-50 hover:text-pink-700 transition-all flex items-center gap-1 cursor-pointer"
                        title={`Click to hear "${ex}" / सुनने के लिए क्लिक करें`}
                      >
                        <Volume2 className="w-3 h-3" /> {ex}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">🔊 Click any word to hear correct pronunciation</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ SETTINGS ============
function SettingsPage({ settings, onUpdateSettings }: { settings: UserSettings; onUpdateSettings: (s: UserSettings) => void }) {
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  // TTS for voice preview
  const tts = useSpeechSynthesis({
    rate: form.voiceSettings?.rate ?? 0.85,
    pitch: form.voiceSettings?.pitch ?? 1.0,
    volume: form.voiceSettings?.volume ?? 1.0,
    voiceName: form.voiceSettings?.voiceName ?? '',
  });

  const handleSave = () => {
    onUpdateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateVoiceSetting = (key: keyof VoiceSettings, value: any) => {
    setForm(prev => ({
      ...prev,
      voiceSettings: { ...defaultVoiceSettings, ...prev.voiceSettings, [key]: value }
    }));
  };

  const previewText = "Hello beta! Main hoon Rahul Sir. Aaj hum English seekhenge. Shabash! Let's practice together!";

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="w-7 h-7" />
          Settings / सेटिंग्स
        </h2>
        <p className="text-gray-300 mt-1">Customize your learning experience / अपनी सीखने की यात्रा को customize करें</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name / आपका नाम</label>
          <input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your name"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Proficiency Level */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">English Level / अंग्रेजी स्तर</label>
          <div className="grid grid-cols-3 gap-3">
            {([
              { value: 'beginner', label: '🌱 Beginner', labelHi: 'शुरुआती' },
              { value: 'intermediate', label: '🌿 Intermediate', labelHi: 'मध्यम' },
              { value: 'advanced', label: '🌳 Advanced', labelHi: 'उन्नत' },
            ] as const).map(opt => (
              <button
                key={opt.value}
                onClick={() => setForm({ ...form, proficiencyLevel: opt.value })}
                className={`p-4 rounded-xl border-2 text-center transition-all ${form.proficiencyLevel === opt.value ? 'border-primary-500 bg-primary-50 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="font-bold text-sm">{opt.label}</div>
                <div className="text-xs text-gray-500">{opt.labelHi}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Age Group */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Age Group / आयु वर्ग</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {([
              { value: 'child', label: '👶 Child', labelHi: 'बच्चा (5-12)' },
              { value: 'teen', label: '🧑 Teen', labelHi: 'किशोर (13-19)' },
              { value: 'adult', label: '👨 Adult', labelHi: 'वयस्क (20-55)' },
              { value: 'senior', label: '👴 Senior', labelHi: 'वरिष्ठ (55+)' },
            ] as const).map(opt => (
              <button
                key={opt.value}
                onClick={() => setForm({ ...form, ageGroup: opt.value })}
                className={`p-4 rounded-xl border-2 text-center transition-all ${form.ageGroup === opt.value ? 'border-primary-500 bg-primary-50 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="font-bold text-sm">{opt.label}</div>
                <div className="text-xs text-gray-500">{opt.labelHi}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Voice Settings Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          🔊 Voice Settings / आवाज़ सेटिंग्स
          <span className="text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full">NEW</span>
        </h3>

        {/* Auto Speak Toggle */}
        <div className="flex items-center justify-between p-4 bg-primary-50 rounded-xl border border-primary-100">
          <div>
            <p className="font-semibold text-gray-700 text-sm">Auto-Speak AI Responses</p>
            <p className="text-xs text-gray-500">AI की बात अपने आप सुनें / Automatically hear AI responses</p>
          </div>
          <button
            onClick={() => updateVoiceSetting('autoSpeak', !form.voiceSettings?.autoSpeak)}
            className={`w-12 h-6 rounded-full transition-all ${form.voiceSettings?.autoSpeak ? 'bg-primary-500' : 'bg-gray-300'} relative`}
          >
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all shadow ${form.voiceSettings?.autoSpeak ? 'left-6' : 'left-0.5'}`} />
          </button>
        </div>

        {/* Voice Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            🎤 Tutor Voice / शिक्षक की आवाज़
          </label>
          <select
            value={form.voiceSettings?.voiceName ?? ''}
            onChange={e => updateVoiceSetting('voiceName', e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Auto-select (Indian English preferred)</option>
            {tts.indianVoices.length > 0 && (
              <optgroup label="🇮🇳 Indian Voices">
                {tts.indianVoices.map(v => (
                  <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                ))}
              </optgroup>
            )}
            {tts.voices.filter(v => !tts.indianVoices.includes(v)).length > 0 && (
              <optgroup label="🌍 Other Voices">
                {tts.voices.filter(v => !tts.indianVoices.includes(v)).slice(0, 20).map(v => (
                  <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                ))}
              </optgroup>
            )}
          </select>
          <p className="text-xs text-gray-400 mt-1">
            Indian English voices (en-IN) give the most authentic experience
          </p>
        </div>

        {/* Speed Control */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            🐢 Speaking Speed / बोलने की गति 🐇
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">Slow</span>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={form.voiceSettings?.rate ?? 0.85}
              onChange={e => updateVoiceSetting('rate', parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
            <span className="text-xs text-gray-400">Fast</span>
            <span className="text-sm font-mono text-primary-600 w-12 text-right">
              {((form.voiceSettings?.rate ?? 0.85)).toFixed(2)}x
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Slower speed helps beginners understand better / धीमी गति शुरुआती लोगों के लिए अच्छी है
          </p>
        </div>

        {/* Pitch Control */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            🎵 Voice Pitch / आवाज़ का सुर
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">Low</span>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={form.voiceSettings?.pitch ?? 1.0}
              onChange={e => updateVoiceSetting('pitch', parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
            <span className="text-xs text-gray-400">High</span>
            <span className="text-sm font-mono text-primary-600 w-12 text-right">
              {(form.voiceSettings?.pitch ?? 1.0).toFixed(1)}
            </span>
          </div>
        </div>

        {/* Volume Control */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            🔈 Volume / आवाज़ की मात्रा 🔊
          </label>
          <div className="flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-gray-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={form.voiceSettings?.volume ?? 1.0}
              onChange={e => updateVoiceSetting('volume', parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
            <span className="text-sm font-mono text-primary-600 w-12 text-right">
              {Math.round((form.voiceSettings?.volume ?? 1.0) * 100)}%
            </span>
          </div>
        </div>

        {/* Voice Preview */}
        <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-xl p-4 border border-primary-100">
          <h4 className="font-semibold text-gray-700 text-sm mb-2">🎧 Preview Voice / आवाज़ सुनें</h4>
          <div className="mb-2 px-3 py-1.5 bg-white/70 rounded-lg inline-block">
            <span className="text-xs text-gray-500">Active Voice: </span>
            <span className="text-xs font-mono font-bold text-primary-700">
              {tts.selectedVoice?.name || 'Default (Auto)'}
            </span>
          </div>
          <p className="text-gray-500 text-xs mb-3 italic">"{previewText}"</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => tts.speak(previewText, {
                rate: form.voiceSettings?.rate ?? 0.85,
                pitch: form.voiceSettings?.pitch ?? 1.0,
                volume: form.voiceSettings?.volume ?? 1.0,
                voiceName: form.voiceSettings?.voiceName ?? '',
              })}
              disabled={tts.isSpeaking}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              {tts.isSpeaking ? 'Speaking... / बोल रहा है...' : 'Play Preview / सुनें'}
            </button>
            {tts.isSpeaking && (
              <button
                onClick={() => tts.cancel()}
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-all"
              >
                Stop / रुकें
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
        {/* API Key */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Groq API Key / Groq API कुंजी
          </label>
          <input
            value={form.groqApiKey}
            onChange={e => setForm({ ...form, groqApiKey: e.target.value })}
            placeholder="gsk_xxxxxxxxxxxxxxxxxxxxxxxx"
            type="password"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono"
          />
          <p className="text-xs text-gray-400 mt-2">
            Get your free API key from{' '}
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" className="text-primary-500 underline">
              console.groq.com
            </a>
            . Your key is stored locally and never sent anywhere except Groq's API.
          </p>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          className={`w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${saved ? 'bg-green-500' : 'bg-primary-600 hover:bg-primary-700'}`}
        >
          {saved ? <><Check className="w-5 h-5" /> Saved! / सेव हो गया!</> : 'Save Settings / सेटिंग्स सेव करें'}
        </button>
      </div>
    </div>
  );
}

// ============ MAIN APP ============
export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedScenario, setSelectedScenario] = useState<PracticeScenario | null>(null);
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('englishbolo_settings');
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('englishbolo_settings', JSON.stringify(settings));
  }, [settings]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setSelectedScenario(null);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSelectScenario = (scenario: PracticeScenario) => {
    setSelectedScenario(scenario);
    setCurrentPage('chat');
  };

  const navItems: { page: Page; label: string; icon: any }[] = [
    { page: 'home', label: 'Home', icon: Home },
    { page: 'chat', label: 'AI Chat', icon: MessageSquare },
    { page: 'mistakes', label: 'Mistakes', icon: AlertTriangle },
    { page: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
    { page: 'grammar', label: 'Grammar', icon: GraduationCap },
    { page: 'pronunciation', label: 'Pronunciation', icon: Mic },
    { page: 'scenarios', label: 'Scenarios', icon: Play },
    { page: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage settings={settings} navigateTo={navigateTo} />;
      case 'chat': return <AIChat settings={settings} scenario={selectedScenario} />;
      case 'mistakes': return <CommonMistakesPage settings={settings} />;
      case 'scenarios': return <PracticeScenariosPage settings={settings} onSelectScenario={handleSelectScenario} />;
      case 'vocabulary': return <VocabularyPage settings={settings} />;
      case 'grammar': return <GrammarPage settings={settings} />;
      case 'pronunciation': return <PronunciationPage settings={settings} />;
      case 'settings': return <SettingsPage settings={settings} onUpdateSettings={setSettings} />;
      default: return <HomePage settings={settings} navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg gradient-text">EnglishBolo</span>
              <span className="hidden sm:inline text-xs text-gray-400 ml-2">अंग्रेजी बोलना सीखें</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${currentPage === item.page ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 animate-fade-in">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(item => (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${currentPage === item.page ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        {renderPage()}
      </main>

      {/* Floating Voice Practice Button */}
      {currentPage !== 'chat' && (
        <button
          onClick={() => navigateTo('chat')}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-600 to-purple-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2 animate-bounce-soft"
        >
          <Mic className="w-5 h-5" />
          <span className="hidden sm:inline font-medium">Speak with Rahul Sir 🗣️</span>
          <span className="sm:hidden font-medium">🗣️</span>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Globe className="w-5 h-5 text-primary-500" />
            <span className="font-bold gradient-text">EnglishBolo</span>
          </div>
          <p className="text-gray-400 text-sm">
            Made with <Heart className="w-4 h-4 inline text-red-400" /> for Hindi-speaking English learners
          </p>
          <p className="text-gray-300 text-xs mt-1">
            अंग्रेजी बोलना सीखें — Learn to Speak Fluent English | Powered by Groq AI
          </p>
        </div>
      </footer>
    </div>
  );
}
