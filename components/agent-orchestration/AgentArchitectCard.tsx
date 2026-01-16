'use client';

import { useState } from 'react';

// AGENT: architect-001
// This file is edited directly by the agent to update status
// CARD FILE: AgentArchitectCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Architect';
const task = 'Orchestration patterns research + docs';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Research patterns' },
  { icon: '✓', text: 'Study VK architecture' },
  { icon: '✓', text: 'Create tab structure' },
  { icon: '✓', text: 'Write 5 tab sections' },
  { icon: '✓', text: 'Wire to architecture page' },
  { icon: '✓', text: 'Commit and finish' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Complete! Created 7 files with 1362 lines. 5 tabs: Our Workflow, Designs, Industry, Infrastructure, Recommendations. View at Architecture → Orchestration Patterns.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00', text: 'Agent started - reading card file and vibe-kanban structure' },
  { time: '00:01', text: 'Beginning web research on orchestration patterns' },
  { time: '00:03', text: 'Searched: agent orchestration patterns 2026' },
  { time: '00:04', text: 'Searched: multi-agent workflow architectures' },
  { time: '00:05', text: 'Searched: LLM agent team structures' },
  { time: '00:06', text: 'Searched: AI agent coordination strategies' },
  { time: '00:07', text: 'Searched: parallel agent execution patterns' },
  { time: '00:08', text: 'Created data.ts with all research data' },
  { time: '00:10', text: 'Created our-workflow-tab.tsx' },
  { time: '00:11', text: 'Created designs-tab.tsx with 4 design patterns' },
  { time: '00:12', text: 'Created industry-tab.tsx with research findings' },
  { time: '00:13', text: 'Created infrastructure-tab.tsx' },
  { time: '00:14', text: 'Created recommendations-tab.tsx' },
  { time: '00:15', text: 'Created index.tsx main component' },
  { time: '00:16', text: 'Wired component to architecture page' },
  { time: '00:17', text: 'Committed: 9 files, 1362 insertions' },
];
// ======================================

export function AgentArchitectCard() {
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
