'use client';

import { useState } from 'react';

interface AgentGridCardProps {
  name: string;
  orbColor: string;
  status: 'idle' | 'working' | 'done' | 'error';
  task?: string;
  progress?: number;
}

export function AgentGridCard({
  name,
  orbColor,
  status = 'idle',
  task = 'Awaiting assignment',
  progress = 0
}: AgentGridCardProps) {
  const [expanded, setExpanded] = useState(false);

  const statusText = {
    idle: 'Idle',
    working: 'Working',
    done: 'Done',
    error: 'Error'
  };

  return (
    <div
      className="bg-[#252525] rounded-xl p-5 cursor-pointer hover:bg-[#2a2a2a] transition-all duration-200 border border-[#333] hover:border-[#444]"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header with Orb and Name */}
      <div className="flex items-center gap-4 mb-4">
        {/* Animated Orb */}
        <div className="relative">
          <div
            className={`w-10 h-10 rounded-full ${status === 'working' ? 'animate-pulse' : ''}`}
            style={{
              backgroundColor: orbColor,
              boxShadow: `0 0 20px ${orbColor}40, 0 0 40px ${orbColor}20`
            }}
          />
          {/* Inner glow */}
          <div
            className="absolute inset-2 rounded-full opacity-60"
            style={{
              background: `radial-gradient(circle, white 0%, transparent 70%)`
            }}
          />
        </div>

        {/* Name and Status */}
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg">{name}</h3>
          <span className={`text-xs font-medium ${
            status === 'idle' ? 'text-gray-500' :
            status === 'working' ? 'text-green-400' :
            status === 'done' ? 'text-blue-400' :
            'text-red-400'
          }`}>
            {statusText[status]}
          </span>
        </div>
      </div>

      {/* Task Description */}
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{task}</p>

      {/* Progress Bar */}
      {status === 'working' && (
        <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: orbColor
            }}
          />
        </div>
      )}

      {/* Expanded View */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-[#333]">
          <div className="text-xs text-gray-500">
            Click to dispatch or view details
          </div>
        </div>
      )}
    </div>
  );
}
