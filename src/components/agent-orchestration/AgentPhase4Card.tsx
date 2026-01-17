'use client';

import { useState } from 'react';

// AGENT: phase4-214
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
const task = 'Vite Dev Server';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Single port routing' },
  { icon: '✓', text: 'Vite HMR path config' },
  { icon: '✓', text: 'Rust path router' },
  { icon: '✓', text: 'WebSocket proxy' },
  { icon: '✓', text: 'Code compiles' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'DONE. Phase 4 infrastructure complete: fly.toml, start.sh, Dockerfile, vite_proxy.rs WebSocket proxy, routes/mod.rs path routing. Code compiles successfully. Ready for deployment testing.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '18:45', text: 'Agent started - reading phase doc' },
  { time: '18:46', text: 'Updated fly.toml for single port 443' },
  { time: '18:47', text: 'Created start.sh with Vite launcher' },
  { time: '18:48', text: 'Updated Dockerfile with Node.js 22' },
  { time: '18:49', text: 'Added Cargo deps (hyper, tokio-tungstenite)' },
  { time: '18:50', text: 'Created vite_proxy.rs with WS proxy' },
  { time: '18:51', text: 'Updated routes/mod.rs with path routing' },
  { time: '19:10', text: 'Fixed Utf8Bytes type conversion' },
  { time: '19:12', text: 'Fixed WebSocket split for bidirectional proxy' },
  { time: '19:15', text: 'cargo check SUCCESS - code compiles!' },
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
