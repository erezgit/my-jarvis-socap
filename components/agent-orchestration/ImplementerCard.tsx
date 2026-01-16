'use client';

import { useState } from 'react';

// AGENT: implementer
// This file is edited directly by the Implementer agent to update status

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Implementer';
const task = 'Researching Agent Room';

const log: Array<{time: string, text: string}> = [
  { time: '16:00:01', text: 'Starting: Agent Room research' },
  { time: '16:00:18', text: 'Search 1: Found claudecode.run - Multi-Agent Development Workspace for task routing to specialized agents' },
  { time: '16:01:45', text: 'Search 2: Found AI Agent Rooms by Prompt Index - multi-agent collaboration with personas, debate features, document upload' },
  { time: '16:02:30', text: 'Search 3: Pricing - AI agents range $0-$50K/mo. Usage-based ($2-4/conversation) or outcome-based ($0.99/resolution)' },
  { time: '16:03:15', text: 'Search 4: Alternatives - Top frameworks: LangGraph (graph workflows), CrewAI (role-based teams), AutoGen (conversations)' },
  { time: '16:04:00', text: 'Search 5: Orchestration - Market to hit $50B by 2030. Key protocols: MCP (Anthropic), A2A (Google). Agent OS emerging.' },
  { time: '16:04:45', text: 'Search 6: Reviews - Top platforms: Lindy, Sintra (no-code), OpenAI Operator, Agentforce (4.5+ stars). 70% faster responses.' },
  { time: '16:05:30', text: 'Search 7: API Integration - OpenAI Responses API, Google Interactions API, Mistral Agents API, Vercel AI SDK 6 (20M downloads)' },
  { time: '16:06:15', text: 'Search 8: Use Cases - 57% agents in production. Customer service: 60-80% faster tickets. Finance: 70-90% faster invoices.' },
  { time: '16:07:00', text: 'Search 9: Docs - IBM Guide, Microsoft 12-lesson course, Botpress beginner guide, Agent.ai marketplace, Google Handbook.' },
  { time: '16:07:45', text: 'Search 10: Prompt Index Agent Rooms - custom personas, debate/collab, doc upload, intelligent moderator, 10K+ community.' },
  { time: '16:08:00', text: '✅ Research complete! 10 searches done. Key finding: "Agent Room" = concept for multi-agent collaboration spaces.' },
];
// ======================================

export function ImplementerCard() {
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
