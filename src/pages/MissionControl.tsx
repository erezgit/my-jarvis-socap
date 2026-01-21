'use client';

import { AgentGridCard } from '../components/mission-control/AgentGridCard';

// Demo data with status text and steps
const agents = [
  {
    name: 'Atlas',
    status: 'working' as const,
    statusText: 'Researching Claude Code hooks API for pre-tool validation',
    steps: [
      { done: true, text: 'Read hooks documentation' },
      { done: true, text: 'Found PreToolUse pattern' },
      { done: false, text: 'Write example hook' },
      { done: false, text: 'Test with Edit tool' },
      { done: false, text: 'Document findings' },
    ],
  },
  {
    name: 'Nova',
    status: 'working' as const,
    statusText: 'Building the Mission Control grid view with living orbs',
    steps: [
      { done: true, text: 'Create AgentGridCard' },
      { done: true, text: 'Add Orb component' },
      { done: true, text: 'Style the layout' },
      { done: false, text: 'Add interactions' },
      { done: false, text: 'Connect to VK API' },
    ],
  },
  {
    name: 'Echo',
    status: 'idle' as const,
    statusText: 'Ready for QA tasks',
    steps: [
      { done: false, text: 'Awaiting assignment' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
    ],
  },
  {
    name: 'Bolt',
    status: 'idle' as const,
    statusText: 'Deployment pipeline ready',
    steps: [
      { done: false, text: 'Awaiting assignment' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
    ],
  },
  {
    name: 'Luna',
    status: 'error' as const,
    statusText: 'Stuck on memory migration - missing schema',
    steps: [
      { done: true, text: 'Read old memory format' },
      { done: true, text: 'Parse markdown files' },
      { done: false, text: 'Convert to React' },
      { done: false, text: 'Blocked: schema unclear' },
      { done: false, text: 'Waiting for clarification' },
    ],
  },
  {
    name: 'Frost',
    status: 'idle' as const,
    statusText: 'UI/UX improvements queued',
    steps: [
      { done: false, text: 'Awaiting assignment' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
      { done: false, text: '-' },
    ],
  },
];

export default function MissionControl() {
  return (
    <div className="min-h-screen bg-[#121212] p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Mission Control</h1>
          <p className="text-gray-500">Your AI workforce at a glance</p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-3 gap-5">
          {agents.map((agent) => (
            <AgentGridCard
              key={agent.name}
              name={agent.name}
              status={agent.status}
              statusText={agent.statusText}
              steps={agent.steps}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
