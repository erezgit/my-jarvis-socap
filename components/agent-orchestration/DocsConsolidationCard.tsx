'use client';

import { useState } from 'react';

// AGENT: docs-consolidation
// This file is edited directly by the agent to update status
// CARD FILE: DocsConsolidationCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Archivist';
const task = 'Consolidate VK Docs';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Analyze all 16 tab files' },
  { icon: '✓', text: 'Create 4 core docs' },
  { icon: '✓', text: 'Move 8 to archive folder' },
  { icon: '✓', text: 'Update index with expand' },
  { icon: '✓', text: 'Commit changes' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'DONE! 16 tabs consolidated to 4 core + 8 archived';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - analyzing 16 tab files' },
  { time: '01:30', text: 'Read all 16 tabs and 8 data files' },
  { time: '02:00', text: 'Created system-overview-tab.tsx' },
  { time: '03:30', text: 'Created ui-architecture-tab.tsx' },
  { time: '04:30', text: 'Created auth-backend-tab.tsx' },
  { time: '05:00', text: 'Moved 8 files to archive folder' },
  { time: '05:30', text: 'Updated index.tsx with expandable archive' },
  { time: '06:00', text: 'Fixed import paths in archived files' },
  { time: '06:30', text: 'Committed all changes to git' },
  { time: '07:00', text: '✓ TASK COMPLETE' },
];
// ======================================

export function DocsConsolidationCard() {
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
