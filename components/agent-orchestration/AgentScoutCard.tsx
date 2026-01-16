'use client';

import { useState } from 'react';

// AGENT: scout-001
// This file is edited directly by the agent to update status
// CARD FILE: AgentScoutCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Scout';
const task = 'Test dispatch workflow';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Update card to working' },
  { icon: '✓', text: 'Run web search' },
  { icon: '✓', text: 'Extract findings' },
  { icon: '✓', text: 'Update card to done' },
  { icon: '✓', text: 'Commit changes' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Completed successfully. Found 10+ sources on Claude Code orchestration patterns including Fan-Out, Pipeline, and Map-Reduce.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:00:01', text: 'Starting: Test dispatch workflow' },
  { time: '00:00:15', text: 'Running web search: Claude Code agent orchestration patterns' },
  { time: '00:00:25', text: 'Found: Claude Agent SDK supports subagents (Explore, Plan, general-purpose)' },
  { time: '00:00:30', text: 'Found: Multi-agent patterns - Fan-Out, Pipeline, Map-Reduce' },
  { time: '00:00:35', text: 'Found: Claude Code 2.1.0 adds hooks, hot reload, forked sub-agent context' },
  { time: '00:00:45', text: 'DONE: Self-updating workflow test successful. Found 10+ sources on orchestration.' },
];
// ======================================

export function AgentScoutCard() {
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
