import { Volume2, Pause, Play } from 'lucide-react';
import { UseSpeechSynthesisReturn } from '../hooks/useSpeechSynthesis';

interface SpeakButtonProps {
  tts: UseSpeechSynthesisReturn;
  text: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SpeakButton({ tts, text, size = 'sm', className = '' }: SpeakButtonProps) {
  const { isSpeaking, isPaused, speak, cancel, pause, resume, isSupported } = tts;

  if (!isSupported) return null;

  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking && !isPaused) {
      pause();
    } else if (isPaused) {
      resume();
    } else {
      speak(text);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    cancel();
  };

  return (
    <button
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      className={`
        p-1.5 rounded-lg transition-all shrink-0
        ${isSpeaking && !isPaused
          ? 'bg-primary-100 text-primary-600 animate-pulse'
          : isPaused
            ? 'bg-amber-100 text-amber-600'
            : 'text-gray-400 hover:text-primary-500 hover:bg-primary-50'
        }
        ${className}
      `}
      title={
        isSpeaking && !isPaused ? 'Pause / रोकें' :
        isPaused ? 'Resume / जारी रखें' :
        'Listen / सुनें'
      }
    >
      {isSpeaking && !isPaused ? (
        <Pause className={iconSize} />
      ) : isPaused ? (
        <Play className={iconSize} />
      ) : (
        <Volume2 className={iconSize} />
      )}
    </button>
  );
}
