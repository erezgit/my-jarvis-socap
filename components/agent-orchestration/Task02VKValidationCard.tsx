'use client';

import { useState } from 'react';

// TASK: 02-vk-validation
// Validate VK is the right choice vs alternatives
//
// KEY COMPETITOR: Claude Code Agentrooms (https://claudecode.run)
// - Multi-agent orchestration platform for collaborative development
// - Hub-and-spoke model: React frontend + Deno orchestrator (localhost:8080) + agent network
// - @agent-name syntax to route tasks to specialized agents
// - Uses existing Claude subscription (no separate API keys)
// - Supports local + remote agents (hybrid deployment)
// - File-based inter-agent communication
// - Desktop apps: Electron for Windows/macOS/Linux
// - GitHub: baryhuang/claude-code-by-agents
//
// COMPARISON POINTS:
// - VK: Worktree-based isolation, SQLite sessions, REST follow-up API
// - Agentrooms: HTTP endpoints per agent, file-based dependencies, Deno backend
// - Both: Multi-agent, desktop apps, orchestration
// - Key difference: VK uses Claude Code CLI directly, Agentrooms wraps it

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'idle';
const agentName = 'VK Validation';
const task = 'Confirm VK vs alternatives';

const steps = [
  { icon: '○', text: 'Deep dive Agentrooms arch' },
  { icon: '○', text: 'Compare orchestration models' },
  { icon: '○', text: 'Evaluate chat/UX approaches' },
  { icon: '○', text: 'Check stability & maturity' },
  { icon: '○', text: 'Make recommendation' },
];

const currentStatus = 'Waiting. Compare VK vs Claude Code Agentrooms (claudecode.run) - both are multi-agent orchestration platforms.';

const log: Array<{time: string, text: string}> = [];
// ======================================

export function Task02VKValidationCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="cursor-pointer hover:bg-[#222] transition-colors"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-3 items-start">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <span className="text-xs text-gray-400 capitalize">{status}</span>
        </div>
        <div className="text-white font-medium text-sm">{agentName}</div>
        <div className="text-gray-300 text-sm">{task}</div>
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
        <div className="text-sm text-gray-300 leading-relaxed">{currentStatus}</div>
      </div>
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
