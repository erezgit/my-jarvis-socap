'use client';

import { useState } from 'react';

// AGENT: livereload-research-001
// This file is edited directly by the agent to update status
// CARD FILE: LiveReloadResearchCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'WebResearch';
const task = 'Live Reload Deep Research';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'WebContainers research' },
  { icon: '✓', text: 'Browser bundlers' },
  { icon: '✓', text: 'Production solutions' },
  { icon: '✓', text: 'Security analysis' },
  { icon: '✓', text: 'Write document' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'COMPLETE: 24 web searches, 8 options analyzed, single-page doc written. Recommendation: Chokidar + SSE.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - planning 20+ web searches' },
  { time: '00:15', text: 'WebContainers: browser Node.js via WASM, client-side only' },
  { time: '00:30', text: 'Bolt.new: uses WebContainers, live preview in browser' },
  { time: '00:45', text: 'Key limitation: WebContainers = client-side dev, not server' },
  { time: '01:00', text: 'Sandpack: iframe bundler, no native modules, self-hostable' },
  { time: '01:15', text: 'esbuild-wasm: 10x slower than native, 11MB, not ideal' },
  { time: '01:45', text: 'chokidar: battle-tested file watcher, used by VS Code' },
  { time: '02:00', text: 'SSE: unidirectional, simpler than WebSockets, no libraries' },
  { time: '02:15', text: 'Turbopack: Next.js 16 default, 10x faster Fast Refresh' },
  { time: '02:30', text: 'CVE-2025-30208: Vite dev server file read vulnerability' },
  { time: '03:00', text: 'SSE vs WebSockets: near-equal performance, SSE simpler' },
  { time: '03:15', text: 'Fly.io volumes: single machine, no built-in file watching' },
  { time: '03:30', text: 'Module Federation: can hot-reload in prod, complex setup' },
  { time: '04:00', text: 'Deleted tab files, wrote single-page document' },
  { time: '04:15', text: 'DONE: Recommendation is Chokidar + SSE + Supabase fallback' },
];
// ======================================

export function LiveReloadResearchCard() {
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
