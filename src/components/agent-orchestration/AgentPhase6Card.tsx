'use client';

import { useState } from 'react';

// AGENT: phase6-terminal
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase6Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase6';
const task = 'Terminal Integration Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Study my-jarvis-desktop terminal' },
  { icon: '✓', text: 'Study my-jarvis-agent terminal' },
  { icon: '✓', text: 'Analyze WebSocket paths' },
  { icon: '✓', text: 'Write Phase 6 architecture doc' },
  { icon: '✓', text: 'Commit work' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'COMPLETE: Created phase-6-terminal-tab.tsx (718 lines). Updated roadmap-data.ts and JarvisOnVK.tsx. Committed: 445985a. Phase 6 now documents terminal integration with 3 WebSocket paths.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:01', text: 'Started - reading my-jarvis-desktop terminal-handler-http.ts' },
  { time: '00:02', text: 'Found: WebSocketServer with node-pty, /terminal path routing' },
  { time: '00:03', text: 'Found: TerminalComponent.tsx with xterm.js + FitAddon' },
  { time: '00:04', text: 'Read my-jarvis-agent terminal-websocket-server.ts - same pattern' },
  { time: '00:05', text: 'Studied Phase 4/5 tab structure - have template ready' },
  { time: '00:06', text: 'Architecture: Port 443 → 3 paths: /api/*, /vite-ws, /terminal' },
  { time: '00:07', text: 'Created phase-6-terminal-tab.tsx - 500+ lines' },
  { time: '00:08', text: 'Updated roadmap-data.ts with Terminal Integration details' },
  { time: '00:09', text: 'Updated JarvisOnVK.tsx: import, document entry, component map' },
  { time: '00:10', text: 'Committed: 445985a - 4 files, 718 insertions' },
];
// ======================================

export function AgentPhase6Card() {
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
