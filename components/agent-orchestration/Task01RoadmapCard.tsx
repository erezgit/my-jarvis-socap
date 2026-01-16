'use client';

import { useState } from 'react';

// TASK: 01-roadmap
// Create the master roadmap for My Jarvis on Vibe Kanban rebuild

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Roadmap';
const task = 'Master roadmap for VK rebuild';

const steps = [
  { icon: '✓', text: 'List all design decisions' },
  { icon: '✓', text: 'Identify dependencies' },
  { icon: '✓', text: 'Sequence into phases' },
  { icon: '✓', text: 'Write roadmap document' },
  { icon: '○', text: 'Get user review' },
];

const currentStatus = 'Complete! Created "Roadmap Analysis" tab with: 5 well-defined areas, 6 areas needing discussion, phase dependencies, and 5 prioritized next discussions.';

const log: Array<{time: string, text: string}> = [
  { time: '19:30', text: 'Started reviewing MyJarvisOnVK architecture document' },
  { time: '19:31', text: 'Read all 10 tabs: Overview, Key Decisions, VK Foundation, Chat Interface, Agents, React Preview, Multi-Tenant, Auth, Roadmap, Jarvis on Main' },
  { time: '19:32', text: 'Identified key decisions and dependencies across tabs' },
  { time: '19:35', text: 'Created roadmap-analysis-tab.tsx with comprehensive analysis' },
  { time: '19:36', text: 'Added Roadmap Analysis tab to architecture document index' },
  { time: '19:37', text: 'Analysis complete: 5 well-defined, 6 need discussion, 5 critical dependencies, 4 risks identified' },
];
// ======================================

export function Task01RoadmapCard() {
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
