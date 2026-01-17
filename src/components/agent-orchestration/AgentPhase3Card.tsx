'use client';

import { useState } from 'react';

// AGENT: phase3-213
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
const task = 'React-to-Fly Connection';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Dynamic URL config' },
  { icon: '✓', text: 'JWT token passing' },
  { icon: '✓', text: 'WebSocket setup' },
  { icon: '✓', text: 'Connection manager' },
  { icon: '✓', text: 'Test connection' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Phase 3 implementation complete. ApiProvider, useApiConfig, WebSocketClient ready.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '20:45', text: 'Started Phase 3 implementation' },
  { time: '20:46', text: 'Read existing config.ts, api.ts patterns' },
  { time: '20:50', text: 'Created lib/ApiProvider.tsx with dynamic fly_app_url context' },
  { time: '20:51', text: 'Created hooks/useApiConfig.ts with helpers' },
  { time: '20:52', text: 'Updated lib/config.ts with runtime URL support' },
  { time: '20:53', text: 'Created lib/WebSocketClient.ts with reconnection' },
  { time: '20:55', text: 'Added ApiProvider to App.tsx wrapper' },
  { time: '20:56', text: 'Updated phase doc tasks to done' },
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
