'use client';

import { Orb } from 'react-ai-orb';

// Custom color presets for each agent
const createColorPreset = (primary: string, secondary: string, accent: string) => ({
  colorStops: [
    { color: primary, position: 0 },
    { color: secondary, position: 0.5 },
    { color: accent, position: 1 },
  ],
  glowColor: primary,
  coreColor: secondary,
  pulseColor: accent,
});

// Agent color presets - living, animated orbs
export const agentPresets = {
  blue: createColorPreset('#3b82f6', '#1d4ed8', '#60a5fa'),
  green: createColorPreset('#22c55e', '#16a34a', '#4ade80'),
  purple: createColorPreset('#a855f7', '#7c3aed', '#c084fc'),
  orange: createColorPreset('#f97316', '#ea580c', '#fb923c'),
  pink: createColorPreset('#ec4899', '#db2777', '#f472b6'),
  cyan: createColorPreset('#06b6d4', '#0891b2', '#22d3ee'),
};

export type AgentColor = keyof typeof agentPresets;

interface AgentGridCardProps {
  name: string;
  color: AgentColor;
  status: 'idle' | 'working' | 'done' | 'error';
  task?: string;
  currentAction?: string;
}

export function AgentGridCard({
  name,
  color,
  status = 'idle',
  task = 'Awaiting assignment',
  currentAction,
}: AgentGridCardProps) {
  const preset = agentPresets[color];

  // Animation speed based on status
  const speed = status === 'working' ? 0.6 : status === 'idle' ? 0.15 : 0.3;

  const statusText = {
    idle: 'Idle',
    working: 'Working',
    done: 'Done',
    error: 'Error'
  };

  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 cursor-pointer hover:bg-[#222] transition-all duration-200 h-64 flex flex-col">
      {/* Centered Orb */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-20 h-20">
          <Orb
            {...preset}
            size={0.9}
            animationSpeedBase={speed}
          />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="text-center mt-4">
        <h3 className="text-white font-semibold text-lg mb-1">{name}</h3>
        <span className={`text-xs font-medium ${
          status === 'idle' ? 'text-gray-500' :
          status === 'working' ? 'text-green-400' :
          status === 'done' ? 'text-blue-400' :
          'text-red-400'
        }`}>
          {statusText[status]}
        </span>
        <p className="text-gray-500 text-sm mt-2 line-clamp-1">{task}</p>
        {currentAction && status === 'working' && (
          <p className="text-gray-400 text-xs mt-1 line-clamp-1">{currentAction}</p>
        )}
      </div>
    </div>
  );
}
