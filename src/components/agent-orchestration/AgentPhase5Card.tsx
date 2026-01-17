'use client';

import { useState } from 'react';

// AGENT: phase5-writeflow
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase5Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase5';
const task = 'Agent Write Flow Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Read roadmap & Phase 1' },
  { icon: '✓', text: 'Analyze VK executors' },
  { icon: '✓', text: 'Research file patterns' },
  { icon: '✓', text: 'Write architecture doc' },
  { icon: '✓', text: 'Commit work' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Phase 5 architecture document completed. Created phase-5-agent-write-tab.tsx with full write flow documentation, CLAUDE.md config, error boundary example, and HMR explanation.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '17:30', text: 'Started reading Phase 1 format' },
  { time: '17:31', text: 'Analyzed roadmap-data.ts for Phase 5 specs' },
  { time: '17:32', text: 'Reviewed VK filesystem.rs and workspace_manager.rs' },
  { time: '17:33', text: 'Researched React error boundary best practices' },
  { time: '17:34', text: 'Beginning architecture document creation' },
  { time: '17:45', text: 'Created phase-5-agent-write-tab.tsx in src/components/' },
  { time: '17:46', text: 'Created phase-5-agent-write-tab.tsx in components/' },
  { time: '17:47', text: 'All tasks completed successfully' },
];
// ======================================

export function AgentPhase5Card() {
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
