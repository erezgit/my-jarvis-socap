'use client';

import { useState } from 'react';

// AGENT: tauri-strategy-001
// This file is edited directly by the agent to update status
// CARD FILE: TauriStrategyCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'TauriStrategy';
const task = 'Simplified Deviations Doc';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Create tauri-strategy-tab.tsx' },
  { icon: '✓', text: 'Document simplified deviations' },
  { icon: '✓', text: 'Add adapter architecture' },
  { icon: '✓', text: 'Update myjarvis-on-vk index' },
  { icon: '✓', text: 'Commit changes' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Complete: Created tauri-strategy-tab.tsx documenting that only 2 deviations exist (FileSystemAdapter + TerminalAdapter). Index updated with new tab.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - creating Tauri strategy documentation' },
  { time: '00:01', text: 'Found existing tab pattern in myjarvis-on-vk folder' },
  { time: '00:02', text: 'Created tauri-strategy-tab.tsx with full content' },
  { time: '00:03', text: 'Documented 4 assumptions vs reality (auth, db = no deviation)' },
  { time: '00:04', text: 'Added FileSystemAdapter and TerminalAdapter as only 2 deviations' },
  { time: '00:05', text: 'Created visual architecture diagram showing 100% shared layers' },
  { time: '00:06', text: 'Updated index.tsx - added import, ViewId, tab entry, and switch case' },
  { time: '00:07', text: 'File already existed - checking if index changes staged correctly' },
  { time: '00:08', text: 'Task complete - tauri-strategy-tab.tsx was previously committed in dfe0a02' },
];
// ======================================

export function TauriStrategyCard() {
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
