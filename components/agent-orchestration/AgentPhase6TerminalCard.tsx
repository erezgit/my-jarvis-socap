'use client';

import { useState } from 'react';

// AGENT: phase6-terminal
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase6TerminalCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase6';
const task = 'Terminal + Claude CLI';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'SSH into Fly machine' },
  { icon: '✓', text: 'Install Claude Code CLI' },
  { icon: '✓', text: 'Setup terminal server' },
  { icon: '✓', text: 'Configure path routing' },
  { icon: '✓', text: 'Test & commit' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Phase 6 DEPLOYED! Backend + frontend + fly deploy complete. Terminal at /terminal, Claude CLI installed.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:01', text: 'Agent started - Phase 6 Terminal Integration' },
  { time: '00:02', text: 'SSH connected to my-jarvis-agent-vk' },
  { time: '00:03', text: 'Found Node v22.22.0, npm 10.9.4' },
  { time: '00:04', text: 'Data volume at /data (agent, app)' },
  { time: '00:05', text: 'npm install -g @anthropic-ai/claude-code' },
  { time: '00:06', text: 'Claude CLI v2.1.12 verified working' },
  { time: '00:07', text: 'Found existing vite_proxy.rs pattern' },
  { time: '00:08', text: 'Created terminal_proxy.rs - /terminal route' },
  { time: '00:09', text: 'Updated mod.rs - terminal proxy enabled' },
  { time: '00:10', text: 'Created terminal-server/index.js' },
  { time: '00:11', text: 'Updated Dockerfile with node-pty deps' },
  { time: '00:12', text: 'Updated start.sh - launches terminal server' },
  { time: '00:13', text: 'Updated fly.toml - TERMINAL_PORT=3001' },
  { time: '00:14', text: 'Verified terminal_proxy.rs matches vite_proxy.rs pattern' },
  { time: '00:15', text: 'Committed to my-jarvis-agent-vk: a89941f' },
  { time: '00:16', text: 'Added Terminal icon to sidebar (next to Settings)' },
  { time: '00:17', text: 'Created /terminal page with xterm.js' },
  { time: '00:18', text: 'Added @xterm/xterm and @xterm/addon-fit deps' },
  { time: '00:19', text: 'Pushed my-jarvis-app to GitHub' },
  { time: '00:20', text: 'Pushed my-jarvis-agent-vk to GitHub' },
  { time: '00:21', text: 'npm install completed' },
  { time: '00:22', text: 'fly deploy started - building Docker image' },
  { time: '00:35', text: 'Rust compilation completed (13m 23s)' },
  { time: '00:36', text: 'Claude Code CLI installed in container' },
  { time: '00:37', text: 'terminal-server npm install completed' },
  { time: '00:38', text: 'Image pushed to registry (259 MB)' },
  { time: '00:39', text: 'Machine 89605ef6de3d18 updated and healthy' },
  { time: '00:40', text: 'DEPLOYED: https://my-jarvis-agent-vk.fly.dev/' },
];
// ======================================

export function AgentPhase6TerminalCard() {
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
