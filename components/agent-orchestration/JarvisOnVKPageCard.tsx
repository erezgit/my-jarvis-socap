'use client';

import { useState } from 'react';

// AGENT: jarvis-on-vk-page-001
// This file is edited directly by the agent to update status
// CARD FILE: JarvisOnVKPageCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'JarvisOnVKPage';
const task = 'Create Top-Level Section';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Create /jarvis-on-vk route' },
  { icon: '✓', text: 'Add sidebar nav item' },
  { icon: '✓', text: 'Convert tabs to files' },
  { icon: '✓', text: 'Wire up navigation' },
  { icon: '✓', text: 'Test and commit' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Complete! Build passes, committing changes...';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '14:32', text: 'Started task - reading architecture page pattern' },
  { time: '14:33', text: 'Found 13 tab components to convert' },
  { time: '14:34', text: 'Created app/jarvis-on-vk/page.tsx with sidebar layout' },
  { time: '14:35', text: 'Added Zap icon nav item to sidebar after Dashboard' },
  { time: '14:36', text: 'Tabs already proper components - reusing from myjarvis-on-vk/' },
  { time: '14:37', text: 'Fixed template file breaking build (renamed to .txt)' },
  { time: '14:38', text: 'Build succeeded - /jarvis-on-vk route ready' },
];
// ======================================

export function JarvisOnVKPageCard() {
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
