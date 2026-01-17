'use client';

import { useState } from 'react';

// AGENT: phase4-vite
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase4Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase4';
const task = 'Vite Dev Server Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Read roadmap & Phase 1' },
  { icon: '✓', text: 'Analyze VK routing' },
  { icon: '✓', text: 'Research Vite HMR 2026' },
  { icon: '✓', text: 'Write architecture doc' },
  { icon: '✓', text: 'Commit work' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Completed! Created phase-4-vite-server-tab.tsx with full architecture: path-based routing, volume layout, HMR config, code examples.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '18:25', text: 'Read Phase 1 format from phase-1-fork-deploy-tab.tsx' },
  { time: '18:26', text: 'Read roadmap-data.ts - extracted Phase 4 tasks and architecture decisions' },
  { time: '18:27', text: 'Analyzed VK Rust routes in crates/server/src/routes/mod.rs' },
  { time: '18:28', text: 'Web search: Vite HMR configuration - hmr.path, hmr.clientPort, protocol' },
  { time: '18:29', text: 'Fetched Vite docs - confirmed path-based HMR works with wss protocol' },
  { time: '18:30', text: 'Web search: Fly.io single port routing patterns' },
  { time: '18:32', text: 'Created phase-4-vite-server-tab.tsx with complete architecture' },
  { time: '18:33', text: 'Updated agent card, committing work' },
];
// ======================================

export function AgentPhase4Card() {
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
