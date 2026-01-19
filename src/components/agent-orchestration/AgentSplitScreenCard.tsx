'use client';

import { useState } from 'react';

// AGENT: split-screen-216
// This file is edited directly by the agent to update status
// CARD FILE: AgentSplitScreenCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Builder';
const task = 'Split-Screen Layout (v2)';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Create JarvisLayout component' },
  { icon: '✓', text: 'Add iframe for My Jarvis App' },
  { icon: '✓', text: 'Implement Allotment split panes' },
  { icon: '✓', text: 'Add drag overlay fix for iframe' },
  { icon: '✓', text: 'Test and commit to main' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Complete! Committed to vibe-kanban main branch. Test at localhost:3400.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '10:45:01', text: 'Agent started, reading codebase structure' },
  { time: '10:45:05', text: 'Allotment already installed in package.json' },
  { time: '10:45:15', text: 'Created JarvisLayout.tsx with Allotment split' },
  { time: '10:45:25', text: 'Added iframe for localhost:3200 in left pane' },
  { time: '10:45:30', text: 'Added drag overlay to prevent mouse capture' },
  { time: '10:45:35', text: 'Wrapped App in main.tsx with JarvisLayout' },
  { time: '10:45:45', text: 'Committed to main: e94c3512' },
];
// ======================================

export function AgentSplitScreenCard() {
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
