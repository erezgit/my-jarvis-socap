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
const agentName = 'Phase4-2';
const task = 'Vite Dev Server (retry)';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Clone my-jarvis-app' },
  { icon: '✓', text: 'Configure Vite HMR' },
  { icon: '✓', text: 'Update start.sh' },
  { icon: '✓', text: 'Test Vite runs' },
  { icon: '✓', text: 'Commit & deploy' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'DONE! Vite dev server running on Fly. Visit https://my-jarvis-agent-vk.fly.dev/';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: 'Jan 19', text: 'Reset for retry - previous work was lost (not committed)' },
  { time: '10:50', text: 'Agent started - reading Phase 4 requirements' },
  { time: '10:51', text: 'Found vite_proxy.rs already implemented - good!' },
  { time: '10:52', text: 'Git clone failed - repo is private' },
  { time: '10:53', text: 'Created tarball and uploaded via sftp' },
  { time: '10:54', text: 'Extracted to /data/app/ - files in place!' },
  { time: '10:55', text: 'Updated vite.config.ts with HMR settings' },
  { time: '10:56', text: 'Updated start.sh to launch Vite' },
  { time: '10:56', text: 'Enabled VITE_PORT in fly.toml' },
  { time: '11:02', text: 'Fixed file permissions with chown' },
  { time: '11:03', text: 'Restarted machine - Vite running on port 5173!' },
  { time: '11:04', text: 'Verified: VK (3100), Vite (5173), Terminal (3001) all running' },
  { time: '11:05', text: 'Committed to both repos and pushed!' },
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
