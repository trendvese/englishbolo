import { Mic, MicOff } from 'lucide-react';
import { UseSpeechRecognitionReturn } from '../hooks/useSpeechRecognition';

interface MicButtonProps {
  speech: UseSpeechRecognitionReturn;
  onTranscript: (text: string) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export function MicButton({ speech, onTranscript, size = 'md', className = '', label }: MicButtonProps) {
  const { isListening, isSupported, startListening, stopListening, transcript, interimTranscript, error } = speech;

  const handleClick = () => {
    if (isListening) {
      stopListening();
      // Send the accumulated transcript
      if (transcript.trim()) {
        onTranscript(transcript.trim());
      }
    } else {
      startListening();
    }
  };

  // When transcript changes while not listening, auto-commit
  const handleCommit = () => {
    if (transcript.trim() && !isListening) {
      onTranscript(transcript.trim());
    }
  };

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  if (!isSupported) {
    return (
      <div className={`flex items-center gap-1 ${className}`} title="Speech recognition not supported in this browser">
        <MicOff className={`${iconSizes[size]} text-gray-300`} />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {isListening && interimTranscript && (
        <div className="hidden sm:block max-w-[200px] px-3 py-1 bg-primary-50 border border-primary-200 rounded-lg text-xs text-primary-600 truncate animate-pulse">
          🎙️ {interimTranscript}
        </div>
      )}
      <button
        onClick={handleClick}
        onDoubleClick={handleCommit}
        className={`
          ${sizeClasses[size]} rounded-full flex items-center justify-center transition-all relative
          ${isListening
            ? 'bg-red-500 text-white shadow-lg shadow-red-300 animate-pulse-glow-red hover:bg-red-600'
            : 'bg-primary-100 text-primary-600 hover:bg-primary-200 hover:shadow-md'
          }
          ${label ? 'gap-2 px-4' : ''}
        `}
        title={isListening ? 'Click to stop recording' : 'Click to speak (बोलने के लिए क्लिक करें)'}
      >
        {isListening ? (
          <div className="relative">
            <Mic className={iconSizes[size]} />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
          </div>
        ) : (
          <Mic className={iconSizes[size]} />
        )}
        {label && <span className="text-sm font-medium">{label}</span>}
      </button>
      {error && (
        <span className="text-xs text-red-500 max-w-[150px]">{error}</span>
      )}
    </div>
  );
}

// A simpler inline mic button for use inside input fields
interface InlineMicButtonProps {
  speech: UseSpeechRecognitionReturn;
  onTranscript: (text: string) => void;
}

export function InlineMicButton({ speech, onTranscript }: InlineMicButtonProps) {
  const { isListening, isSupported, startListening, stopListening, transcript } = speech;

  if (!isSupported) return null;

  const handleClick = () => {
    if (isListening) {
      stopListening();
      if (transcript.trim()) {
        onTranscript(transcript.trim());
      }
    } else {
      startListening();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        p-2 rounded-lg transition-all shrink-0
        ${isListening
          ? 'bg-red-500 text-white animate-pulse'
          : 'text-gray-400 hover:text-primary-500 hover:bg-primary-50'
        }
      `}
      title={isListening ? 'Stop recording / रिकॉर्डिंग बंद करें' : 'Speak / बोलें'}
    >
      {isListening ? (
        <div className="relative">
          <Mic className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-white rounded-full animate-ping" />
        </div>
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </button>
  );
}
