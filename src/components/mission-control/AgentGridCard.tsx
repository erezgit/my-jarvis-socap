'use client';

import { Orb, oceanDepthsPreset, emeraldPreset } from 'react-ai-orb';
import { VoicePlayer } from './VoicePlayer';

// Red/error preset
const errorPreset = {
  colorStops: [
    { color: '#ef4444', position: 0 },
    { color: '#dc2626', position: 0.5 },
    { color: '#f87171', position: 1 },
  ],
  glowColor: '#ef4444',
  coreColor: '#dc2626',
  pulseColor: '#f87171',
};

// Status determines orb color:
// idle = blue (oceanDepthsPreset)
// working = green (emeraldPreset)
// error/stuck = red (errorPreset)
// shutdown = no orb, placeholder skeleton
type AgentStatus = 'idle' | 'working' | 'error' | 'shutdown';

const statusPresets = {
  idle: oceanDepthsPreset,
  working: emeraldPreset,
  error: errorPreset,
};

const statusSpeeds = {
  idle: 0.15,
  working: 0.5,
  error: 0.3,
};

interface Step {
  done: boolean;
  text: string;
}

interface AgentGridCardProps {
  name: string;
  status: AgentStatus;
  taskLabel?: string; // 3 words, starts with action verb
  statusText?: string;
  steps?: Step[];
  voiceAudioPath?: string; // Path to audio file for voice summary
  voiceIsNew?: boolean; // True = green button (unplayed), False = gray (played)
}

export function AgentGridCard({
  name,
  status = 'idle',
  taskLabel = '',
  statusText = '',
  steps = [],
  voiceAudioPath = '',
  voiceIsNew = false,
}: AgentGridCardProps) {
  // Shutdown state shows skeleton placeholder
  if (status === 'shutdown') {
    return (
      <div className="bg-[#1a1a1a] rounded-xl p-5 h-full flex flex-col opacity-50">
        {/* Skeleton header */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-[#2a2a2a]" />
          <div>
            <div className="h-4 w-20 bg-[#2a2a2a] rounded" />
            <div className="h-3 w-28 bg-[#252525] rounded mt-1" />
          </div>
        </div>

        {/* Skeleton paragraph */}
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full bg-[#252525] rounded" />
          <div className="h-3 w-4/5 bg-[#252525] rounded" />
          <div className="h-3 w-3/5 bg-[#252525] rounded" />
        </div>

        {/* Skeleton steps */}
        <div className="mt-4 space-y-2 flex-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#252525]" />
              <div className="h-3 w-32 bg-[#252525] rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const preset = statusPresets[status];
  const speed = statusSpeeds[status];

  // Extract icon from taskLabel if it starts with emoji
  const hasEmoji = taskLabel && /^\p{Emoji}/u.test(taskLabel);
  const icon = hasEmoji ? taskLabel.split(' ')[0] : '📋';
  const title = hasEmoji ? taskLabel.slice(taskLabel.indexOf(' ') + 1) : taskLabel;

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-5 cursor-pointer hover:bg-[#1e1e1e] transition-all duration-200 h-full flex flex-col">
      {/* Orb and Name - left aligned */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-6 h-6">
          <Orb
            {...preset}
            size={0.28}
            animationSpeedBase={speed}
          />
        </div>
        <h3 className="text-white font-semibold text-base">{name}</h3>
      </div>

      {/* Task Box - styled like queue items */}
      {taskLabel && (
        <div className="bg-[#252525] rounded-lg px-3 py-2.5 mb-3">
          <div className="flex items-center gap-3">
            <span className="text-lg flex-shrink-0">{icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium truncate">{title}</p>
              {statusText && (
                <p className="text-xs text-gray-500 mt-0.5 truncate">{statusText}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Steps */}
      {steps.length > 0 && (
        <div className="space-y-1.5 flex-1">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className={step.done ? 'text-green-400' : 'text-gray-600'}>
                {step.done ? '✓' : '○'}
              </span>
              <span className={step.done ? 'text-gray-400' : 'text-gray-500'}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Voice Player - shown at bottom of card */}
      <div className="mt-4">
        <VoicePlayer audioPath={voiceAudioPath} isNew={voiceIsNew} />
      </div>
    </div>
  );
}
