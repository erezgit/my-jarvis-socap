'use client';

import { useState } from 'react';

// AGENT: tauri-architect-001
// This file is edited directly by the agent to update status
// CARD FILE: TauriArchitectCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'TauriArchitect';
const task = 'SaaS vs Desktop Analysis';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Map all system layers' },
  { icon: '✓', text: 'Identify deviations' },
  { icon: '✓', text: 'Assess code changes' },
  { icon: '✓', text: 'Find blockers/risks' },
  { icon: '✓', text: 'Write architecture doc' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'DONE: Created comprehensive architecture doc at components/docs/architecture/tauri-architecture/ with 3 tabs: Overview (70% reuse, 4-6 weeks), Layer Deviations (10 layers analyzed), Implementation Plan (5 phases). Ready for review.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - analyzing SaaS vs Desktop architecture' },
  { time: '00:01', text: 'Locating my-jarvis-web and my-jarvis-agent codebases...' },
  { time: '00:02', text: 'Read package.json for both web and agent' },
  { time: '00:03', text: 'Analyzed deployment.ts configs - Electron legacy removed' },
  { time: '00:04', text: 'Read Supabase client and auth flow' },
  { time: '00:05', text: 'Analyzed chat route and static-proxy.ts' },
  { time: '00:06', text: 'Read terminal WebSocket server (node-pty)' },
  { time: '00:07', text: 'Read Dockerfile and fly.toml - Docker-based deployment' },
  { time: '00:08', text: 'Analyzed database.types.ts - Supabase schema' },
  { time: '00:09', text: 'Read auth middleware - JWT + in-memory sessions' },
  { time: '00:10', text: 'Read voiceGenerator.ts - OpenAI TTS direct call' },
  { time: '00:11', text: 'All layers mapped. Beginning deviation analysis...' },
  { time: '00:15', text: 'Created overview-tab.tsx - exec summary, architecture comparison' },
  { time: '00:20', text: 'Created deviations-tab.tsx - 10 layers with effort/status' },
  { time: '00:25', text: 'Created implementation-tab.tsx - 5 phase plan with timeline' },
  { time: '00:30', text: 'Created index.tsx - main tabbed component' },
  { time: '00:35', text: 'ALL DONE - Documentation complete' },
];
// ======================================

export function TauriArchitectCard() {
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
