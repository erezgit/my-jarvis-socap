import { useState, useEffect } from "react";
import { Mic } from "lucide-react";
import { useVoiceRecorder, RecorderState } from "../hooks/useVoiceRecorder";

// Waveform component - fits inside the circle button
function Waveform({ isActive }: { isActive: boolean }) {
  const [bars, setBars] = useState<number[]>([0.5, 0.6, 0.7, 0.6, 0.5]);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setBars(prev => prev.map((_, i) => {
        // Subtle variation - center bars slightly taller
        const base = i === 2 ? 0.55 : i === 1 || i === 3 ? 0.45 : 0.35;
        return base + Math.random() * 0.3;
      }));
    }, 150);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex items-center justify-center gap-[1.5px] h-3.5">
      {bars.map((height, i) => (
        <div
          key={i}
          className="w-[2px] bg-[#e6edf3] rounded-full transition-all duration-150"
          style={{ height: isActive ? `${height * 100}%` : '30%' }}
        />
      ))}
    </div>
  );
}

interface VoiceInputProps {
  onTranscription: (text: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
  className?: string;
}

export function VoiceInput({
  onTranscription,
  onError,
  disabled = false,
  className = ""
}: VoiceInputProps) {
  const {
    state,
    error,
    toggleRecording,
  } = useVoiceRecorder({
    onTranscription,
    onError,
  });

  // Report errors to parent
  useEffect(() => {
    if (error && onError) {
      onError(error);
    }
  }, [error, onError]);

  const isDisabled = disabled || state === "processing";

  return (
    <button
      onClick={toggleRecording}
      disabled={isDisabled}
      title={
        state === "idle" ? "Click to start recording" :
        state === "recording" ? "Click to stop recording" :
        "Processing..."
      }
      className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all ${
        state === "recording"
          ? "bg-[#252525] text-[#e6edf3]"
          : "bg-[#252525] hover:bg-[#333] text-[#6e7681] hover:text-[#e6edf3]"
      } ${isDisabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {/* Processing spinner - blue/purple gradient */}
      {state === "processing" && (
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0%, #58a6ff 25%, #a78bfa 50%, transparent 50%)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
          }}
        />
      )}

      {/* Icon: waveform when recording, mic otherwise */}
      {state === "recording" ? (
        <Waveform isActive={true} />
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </button>
  );
}

export default VoiceInput;
