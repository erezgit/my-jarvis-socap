'use client';

import { useState } from 'react';

// AGENT: live-reload-arch-001
// This file is edited directly by the agent to update status
// CARD FILE: LiveReloadArchCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'LiveReloadArch';
const task = 'Production Live Reload';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Research WebContainers' },
  { icon: '✓', text: 'Research Vite in prod' },
  { icon: '✓', text: 'Analyze file-watch options' },
  { icon: '✓', text: 'Compare approaches' },
  { icon: '✓', text: 'Write architecture doc' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'DONE! Recommend: Chokidar + SSE + Supabase hybrid. Vite HMR is dev-only (CVE-2025-30208). Full docs at /components/docs/architecture/live-reload-production/';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - beginning WebContainers research' },
  { time: '01:30', text: 'WebContainers: browser-based Node.js via WASM, has fs.watch API' },
  { time: '02:00', text: 'Vite: NOT for production (security vulns CVE-2025-30208), HMR dev-only' },
  { time: '02:30', text: 'Chokidar v5 stable, good for file watching on Fly volumes' },
  { time: '03:00', text: 'SSE simpler than WebSocket for one-way server→client updates' },
  { time: '03:30', text: 'Supabase Realtime: works but has scaling limits (100 channels, 200 users/channel)' },
  { time: '04:00', text: 'Module Federation: production issues in 2025, not suitable' },
  { time: '04:30', text: 'Turbopack: Next.js 16 default but for build speed, not live reload' },
  { time: '05:00', text: 'Created overview-tab.tsx with problem/goal/flow diagrams' },
  { time: '06:00', text: 'Created options-tab.tsx with 6 options analyzed in detail' },
  { time: '07:00', text: 'Created recommendation-tab.tsx with implementation plan' },
  { time: '07:30', text: 'Created index.tsx main component with tabs' },
  { time: '08:00', text: 'COMPLETE - All docs committed to git' },
];
// ======================================

export function LiveReloadArchCard() {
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
