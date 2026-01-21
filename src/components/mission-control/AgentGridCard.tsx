'use client';

import { Orb, oceanDepthsPreset, emeraldPreset } from 'react-ai-orb';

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
type AgentStatus = 'idle' | 'working' | 'error';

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
}

export function AgentGridCard({
  name,
  status = 'idle',
  taskLabel = '',
  statusText = '',
  steps = [],
}: AgentGridCardProps) {
  const preset = statusPresets[status];
  const speed = statusSpeeds[status];

  return (
    <div className="bg-[#1e1e1e] rounded-xl p-5 cursor-pointer hover:bg-[#222] transition-all duration-200 h-[calc(45vh-50px)] flex flex-col">
      {/* Orb and Name - left aligned */}
      <div className="flex items-center gap-3">
        <div className="w-6 h-6">
          <Orb
            {...preset}
            size={0.28}
            animationSpeedBase={speed}
          />
        </div>
        <div>
          <h3 className="text-white font-semibold text-base">{name}</h3>
          {taskLabel && <p className="text-gray-500 text-xs">{taskLabel}</p>}
        </div>
      </div>

      {/* Status Text */}
      {statusText && (
        <p className="text-gray-400 text-xs mt-4 leading-relaxed">{statusText}</p>
      )}

      {/* Steps */}
      {steps.length > 0 && (
        <div className="mt-4 space-y-1.5 flex-1">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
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
    </div>
  );
}
