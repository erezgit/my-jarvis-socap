'use client';

import { useState } from 'react';

// AGENT: phase1-211
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase1Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'working';
const agentName = 'Phase1';
const task = 'Fork & Deploy VK Base';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Extract frontend' },
  { icon: '✓', text: 'Extract backend' },
  { icon: '✓', text: 'Deploy to Vercel' },
  { icon: '✓', text: 'Deploy to Fly.io' },
  { icon: '→', text: 'Configure CORS/WS' },
  { icon: '○', text: 'Verify connection' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Both live! Need CORS/WebSocket config for frontend→backend connection.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '17:45', text: 'Started Phase 1 - Fork & Deploy VK Base' },
  { time: '17:52', text: 'Frontend: 537 files → my-jarvis-web-vk' },
  { time: '17:54', text: 'Backend: 545 files → my-jarvis-agent-vk' },
  { time: '18:01', text: 'Vercel LIVE: my-jarvis-web-vk.vercel.app' },
  { time: '18:02', text: 'Fly.io app + volume created' },
  { time: '18:14', text: 'Build 1 failed - Dockerfile missing COPY assets' },
  { time: '18:20', text: 'Build 2 failed - same issue, assets in repo but not copied' },
  { time: '18:21', text: 'Fixed Dockerfile, build 3 in progress...' },
  { time: '18:35', text: 'Build 3 SUCCESS! 13m compile, image pushed' },
  { time: '18:36', text: 'Fly.io LIVE: my-jarvis-agent-vk.fly.dev (health: 200)' },
  { time: '18:55', text: 'Status corrected - CORS/WebSocket config remaining' },
];
// ======================================

export function AgentPhase1Card() {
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
