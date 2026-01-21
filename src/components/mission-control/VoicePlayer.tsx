import { useState, useRef, useEffect, memo } from 'react';
import { Play, Pause } from 'lucide-react';

interface VoicePlayerProps {
  audioPath?: string;
  isNew?: boolean; // Green when true (unplayed), gray when false (played)
  className?: string;
}

/**
 * Voice player component for agent cards.
 * - Green play button when isNew=true (new unplayed audio)
 * - Gray button when isNew=false or no audio
 *
 * Agent sets isNew=true when attaching audio.
 * After user plays, button turns gray (isNew state managed by parent via HMR).
 */
const VoicePlayer = memo(function VoicePlayer({
  audioPath,
  isNew = false,
  className = '',
}: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasBeenPlayed, setHasBeenPlayed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const hasAudio = Boolean(audioPath);
  // Show green only if: has audio AND isNew AND hasn't been played this session
  const showGreen = hasAudio && isNew && !hasBeenPlayed;

  // Use requestAnimationFrame for smooth progress updates
  useEffect(() => {
    let animationFrameId: number;

    const updateProgress = () => {
      if (audioRef.current && isPlaying) {
        setCurrentTime(audioRef.current.currentTime);
        animationFrameId = requestAnimationFrame(updateProgress);
      }
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(updateProgress);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPlaying]);

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current || !audioPath) {
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Play/Pause button - green when new unplayed audio, gray otherwise */}
      <button
        onClick={handlePlayPause}
        disabled={!hasAudio}
        className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
          showGreen
            ? 'bg-green-600 hover:bg-green-500 text-white'
            : hasAudio
              ? 'bg-[#3a3a3a] hover:bg-[#4a4a4a] text-gray-300'
              : 'bg-[#2a2a2a] text-gray-500 cursor-not-allowed'
        }`}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
      </button>

      {/* Progress slider and time display */}
      <div className="flex-1 flex items-center gap-2">
        <span className="text-xs text-gray-500 min-w-[32px]">
          {formatTime(currentTime)}
        </span>

        {/* Custom slider with green progress */}
        <div className="flex-1 relative h-1.5 bg-[#2a2a2a] rounded-full">
          <div
            className="absolute h-full bg-green-600 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={handleSliderChange}
            disabled={!hasAudio}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
        </div>

        <span className="text-xs text-gray-500 min-w-[32px]">
          {formatTime(duration)}
        </span>
      </div>

      {/* Hidden audio element */}
      {audioPath && (
        <audio
          ref={audioRef}
          src={audioPath}
          onEnded={() => setIsPlaying(false)}
          onPlay={() => {
            setIsPlaying(true);
            setHasBeenPlayed(true); // Mark as played - button turns gray
          }}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={handleLoadedMetadata}
          preload="auto"
          style={{ display: 'none' }}
        />
      )}
    </div>
  );
});

export { VoicePlayer };
