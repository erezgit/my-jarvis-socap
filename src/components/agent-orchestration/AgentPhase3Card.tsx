'use client';

import { useState } from 'react';

// AGENT: phase3-connection
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase3Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase3';
const task = 'React-to-Fly Connection Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Read roadmap & Phase 1' },
  { icon: '✓', text: 'Analyze VK API client' },
  { icon: '✓', text: 'Research WebSocket 2026' },
  { icon: '✓', text: 'Write architecture doc' },
  { icon: '✓', text: 'Commit work' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Architecture document complete! Created phase-3-react-fly-tab.tsx with ApiProvider, dynamic API client, WebSocket patterns, and code examples.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '20:15', text: 'Started - reading Phase 1 format' },
  { time: '20:18', text: 'Read roadmap-data.ts for Phase 3 tasks' },
  { time: '20:20', text: 'Analyzed VK lib/api.ts - found makeRequest pattern' },
  { time: '20:22', text: 'Studied useJsonPatchWsStream.ts and useLogStream.ts' },
  { time: '20:24', text: 'Researched React Context API patterns for dynamic config' },
  { time: '20:30', text: 'Created phase-3-react-fly-tab.tsx' },
  { time: '20:32', text: 'Updated agent card with progress' },
];
// ======================================

export function AgentPhase3Card() {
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
