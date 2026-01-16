'use client';

import { useState } from 'react';

// AGENT: arch-cleanup-001
// This file is edited directly by the agent to update status
// CARD FILE: ArchCleanupCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'ArchCleanup';
const task = 'Reorganize Architecture Docs';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Add section labels' },
  { icon: '✓', text: 'Clean Architecture page' },
  { icon: '✓', text: 'Move docs to Jarvis on VK' },
  { icon: '✓', text: 'Add imports & test' },
  { icon: '✓', text: 'Commit changes' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Complete! Architecture page has 4 docs, Jarvis on VK has 22 docs in 5 sections.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - read architecture and jarvis-on-vk pages' },
  { time: '00:15', text: 'Created label type system in Architecture page' },
  { time: '00:20', text: 'Cleaned Architecture - kept only Current System docs' },
  { time: '00:35', text: 'Added 8 moved docs to Jarvis on VK with 5 section labels' },
  { time: '00:50', text: 'Fixed type error for icon style prop' },
  { time: '00:55', text: 'Build passed successfully' },
  { time: '01:00', text: 'Committed: 404155d' },
];
// ======================================

export function ArchCleanupCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="cursor-pointer hover:bg-[#222] transition-colors"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Main Row */}
      <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-3 items-start">
        {/* Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <span className="text-xs text-gray-400 capitalize">{status}</span>
        </div>

        {/* Agent */}
        <div className="text-white font-medium text-sm">{agentName}</div>

        {/* Task */}
        <div className="text-gray-300 text-sm">{task}</div>

        {/* Progress Steps */}
        <div className="space-y-0.5">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className={step.icon === '✓' ? 'text-green-400' : step.icon === '→' ? 'text-yellow-400' : 'text-gray-500'}>
                {step.icon}
              </span>
              <span className={step.icon === '✓' ? 'text-gray-400' : step.icon === '→' ? 'text-white' : 'text-gray-500'}>
                {step.text}
              </span>
            </div>
          ))}
        </div>

        {/* Current Status */}
        <div className="text-sm text-gray-300 leading-relaxed">
          {currentStatus}
        </div>
      </div>

      {/* Expanded Logs */}
      {expanded && log.length > 0 && (
        <div className="px-4 pb-3 border-t border-[#333] bg-[#1a1a1a]">
          <div className="pt-3 space-y-1 text-xs font-mono max-h-48 overflow-y-auto">
            {log.map((entry, i) => (
              <div key={i} className="text-gray-400">
                <span className="text-gray-600">[{entry.time}]</span>{' '}
                <span className="text-green-400">{entry.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
