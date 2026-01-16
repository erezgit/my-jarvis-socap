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
const task = 'Test the new agent dispatch workflow';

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
    <div className="px-4 py-3 hover:bg-[#222]">
      <div className="grid grid-cols-[100px_1fr_100px] gap-4 items-center">
        {/* Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <span className="text-xs text-gray-400 capitalize">{status}</span>
        </div>

        {/* Agent / Task */}
        <div>
          <span className="text-white font-medium">{agentName}</span>
          {task && <span className="text-gray-500 ml-2">— {task}</span>}
        </div>

        {/* Logs Toggle */}
        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-blue-400 hover:text-blue-300"
          >
            {expanded ? 'Hide' : `Show (${log.length})`}
          </button>
        </div>
      </div>

      {/* Expanded Logs */}
      {expanded && log.length > 0 && (
        <div className="mt-3 ml-[100px] pl-4 border-l border-[#333]">
          <div className="space-y-1 text-xs font-mono max-h-48 overflow-y-auto">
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
