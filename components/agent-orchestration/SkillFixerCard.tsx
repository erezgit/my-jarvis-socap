'use client';

import { useState } from 'react';

// AGENT: skill-fixer-001
// This file is edited directly by the agent to update status
// CARD FILE: SkillFixerCard.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'SkillFixer';
const task = 'Fix All Skills';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Fix memory skill' },
  { icon: '✓', text: 'Convert to imperative' },
  { icon: '✓', text: 'Split algorithmic-art' },
  { icon: '✓', text: 'Add references/' },
  { icon: '✓', text: 'Validate all skills' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Done! Fixed 12 skills: YAML frontmatter, imperative descriptions, split large files, added references/.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '00:01', text: 'Agent started - reading skill files' },
  { time: '00:02', text: 'Read all 12 skill files - assessed each' },
  { time: '00:03', text: 'Added YAML frontmatter to memory/SKILL.md' },
  { time: '00:04', text: 'Fixed testing-strategies description' },
  { time: '00:05', text: 'Fixed jarvis description' },
  { time: '00:06', text: 'Fixed composio-integrations description' },
  { time: '00:07', text: 'Fixed fly-io-operations description' },
  { time: '00:08', text: 'Fixed my-jarvis-deployment description' },
  { time: '00:09', text: 'Fixed voice description' },
  { time: '00:10', text: 'Fixed my-jarvis-app description' },
  { time: '00:11', text: 'Created algorithmic-art/references/' },
  { time: '00:12', text: 'Condensed algorithmic-art (405->153 lines)' },
  { time: '00:13', text: 'Created vibe-kanban/references/' },
  { time: '00:14', text: 'Linked advanced-patterns.md reference' },
  { time: '00:15', text: 'Validated all 12 skills - YAML and descriptions OK' },
  { time: '00:16', text: 'Task complete - committing changes' },
];
// ======================================

export function SkillFixerCard() {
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
