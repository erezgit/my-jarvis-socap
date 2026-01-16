'use client';

import { useState } from 'react';

// AGENT: researcher
// This file is edited directly by the Researcher agent to update status

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Researcher';
const task = 'Claude Code UI alternatives';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Search top alternatives' },
  { icon: '✓', text: 'Find GUI wrappers' },
  { icon: '✓', text: 'Check official tools' },
  { icon: '✓', text: 'Research open source' },
  { icon: '✓', text: 'Compare options' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Research complete. Found 15+ UI alternatives: Aider, Cline, Cursor, official desktop app, VS Code extension, OpenCode, and various self-hosted options.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '10:15:01', text: 'Starting research on Claude Code UI alternatives...' },
  { time: '10:15:12', text: 'Search 1: Found Aider, Cline, Cursor, Open WebUI, Amp as top alternatives' },
  { time: '10:15:28', text: 'Search 2: GUI wrappers - Claudia/Opcode, CloudCLI, Claude Canvas' },
  { time: '10:15:41', text: 'Search 3: Official desktop app supports Mac/Win/Linux with worktrees' },
  { time: '10:15:55', text: 'Search 4: Official VS Code extension with inline diffs, plan review' },
  { time: '10:16:08', text: 'Search 5: Open source - CloudCLI, opcode, claude-code-webui, Claudia' },
  { time: '10:16:22', text: 'Search 6: Chrome extension in beta, browser automation, no Firefox yet' },
  { time: '10:16:35', text: 'Search 7: Self-hosted UIs - claude-ui (Nuxt), anthropic-gui, Open WebUI' },
  { time: '10:16:48', text: 'Search 8: Docker options - ClaudeBox, official Docker sandbox, devcontainers' },
  { time: '10:17:01', text: 'Search 9: TUI tools - OpenCode (free, 75+ LLMs), Crustly (Rust), Crystal' },
  { time: '10:17:14', text: 'Search 10: 2026 comparison - OpenCode leads open source, Claude Code best for complex tasks' },
  { time: '10:17:20', text: 'Research complete! Found 15+ UI alternatives across all categories.' },
];
// ======================================

export function ResearcherCard() {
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
