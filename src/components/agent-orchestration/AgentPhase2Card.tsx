'use client';

import { useState } from 'react';

// AGENT: phase2-auth
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase2Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase2';
const task = 'Auth & User Setup Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Read roadmap & Phase 1' },
  { icon: '✓', text: 'Analyze VK auth code' },
  { icon: '✓', text: 'Research Supabase 2026' },
  { icon: '✓', text: 'Write architecture doc' },
  { icon: '✓', text: 'Commit work' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Created phase-2-auth-user-tab.tsx with full auth architecture: Supabase client for Vite, useAuth hook, auth guard, edge function for fly_app_url lookup, code examples, and flow diagrams.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '19:15', text: 'Read Phase 1 doc and roadmap data' },
  { time: '19:18', text: 'Analyzed VK auth code in crates/remote/src/auth/' },
  { time: '19:20', text: 'Read my-jarvis-web login page and supabase client' },
  { time: '19:22', text: 'Researched Vite + Supabase patterns via WebSearch' },
  { time: '19:28', text: 'Created phase-2-auth-user-tab.tsx' },
  { time: '19:30', text: 'Updated agent card status' },
];
// ======================================

export function AgentPhase2Card() {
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
