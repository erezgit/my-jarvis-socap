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
const task = 'Agent Room research';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Search Agent Room concept' },
  { icon: '✓', text: 'Find pricing models' },
  { icon: '✓', text: 'Research alternatives' },
  { icon: '✓', text: 'Check API integrations' },
  { icon: '✓', text: 'Compile findings' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'Research complete. "Agent Room" = multi-agent collaboration spaces. Found claudecode.run, Prompt Index, top frameworks (LangGraph, CrewAI, AutoGen), and market heading to $50B by 2030.';

// Full log for expanded view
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
