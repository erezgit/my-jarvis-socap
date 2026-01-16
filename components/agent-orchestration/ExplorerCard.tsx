'use client';

import { useState } from 'react';

// AGENT: explorer
// This file is edited directly by the Explorer agent to update status

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Explorer';
const task = 'Background agents research';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Search run_in_background' },
  { icon: '✓', text: 'Find async patterns' },
  { icon: '✓', text: 'Check worktree isolation' },
  { icon: '✓', text: 'Research SDK features' },
  { icon: '✓', text: 'Document lifecycle' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Research complete. Found: run_in_background param, Ctrl+B for backgrounding, git worktrees for isolation, Agent SDK subagents, and session persistence at ~/.claude/projects/.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '15:42:00', text: 'Starting: Background agents research (10 searches)' },
  { time: '15:42:15', text: 'Search 1: run_in_background param for Bash & Task tools. Ctrl+B to background running tasks. /bashes command to manage.' },
  { time: '15:42:35', text: 'Search 2: v2.0.64 async agents can wake main agent. Subagents continue after main completes. True orchestration workflows.' },
  { time: '15:42:55', text: 'Search 3: Parallel patterns - git worktrees for isolation, context isolation per subagent, pipeline vs parallel modes.' },
  { time: '15:43:15', text: 'Search 4: Git worktrees key for parallel agents. /fork and /tasks commands proposed. Tools: Claude Squad, Vibe Kanban, CCPM.' },
  { time: '15:43:35', text: 'Search 5: Agent SDK - define subagents via code, .claude/agents/*.md, or /agents command. Built-in general-purpose subagent.' },
  { time: '15:43:55', text: 'Search 6: CC Mirror exposes builtin orchestrator. Claude-Flow for swarms. Fan-Out, Pipeline, Map-Reduce patterns.' },
  { time: '15:44:15', text: 'Search 7: Background process mgmt: Ctrl+B, K to kill, /bashes status. Real-time log monitoring. Circuit breaker patterns.' },
  { time: '15:44:35', text: 'Search 8: Conductor pattern: task JSON + blockedBy/blocks deps. Programmatic Tool Calling for code-based orchestration.' },
  { time: '15:44:55', text: 'Search 9: Sessions persist to ~/.claude/projects/. Resume with -r or --resume. Subagents retain full history on resume.' },
  { time: '15:45:15', text: 'Search 10: Lifecycle hooks: Stop, SubagentStop, SessionEnd. KillShell bug can crash CC. 30-day cleanup period.' },
  { time: '15:45:30', text: '✅ DONE: 10 searches completed. Key findings documented above.' },
];
// ======================================

export function ExplorerCard() {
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
