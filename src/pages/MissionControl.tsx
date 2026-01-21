'use client';

import { AgentGridCard } from '../components/mission-control/AgentGridCard';

// Demo data with task labels (3 words, action verb first)
const agents = [
  {
    name: 'Atlas',
    status: 'working' as const,
    taskLabel: 'Researching hooks API',
    statusText: 'Researching the Claude Code hooks API to understand how PreToolUse and PostToolUse callbacks work. Looking into validation patterns for blocking dangerous operations before they execute.',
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
    taskLabel: 'Building grid view',
    statusText: 'Building the Mission Control grid view with living orbs that reflect agent state. Each orb uses the react-ai-orb library with custom presets for different statuses.',
    steps: [
      { done: true, text: 'Create AgentGridCard component' },
      { done: true, text: 'Integrate Orb with presets' },
      { done: true, text: 'Style the grid layout' },
      { done: false, text: 'Add click interactions' },
      { done: false, text: 'Connect to VK API' },
    ],
  },
  {
    name: 'Echo',
    status: 'idle' as const,
    taskLabel: 'Awaiting QA tasks',
    statusText: 'Ready and waiting for QA tasks. Can run test suites, validate implementations, check for regressions, and verify that features work as expected across different scenarios.',
    steps: [
      { done: false, text: 'Awaiting task assignment' },
      { done: false, text: 'Will run test suite' },
      { done: false, text: 'Check for regressions' },
      { done: false, text: 'Validate edge cases' },
      { done: false, text: 'Report findings' },
    ],
  },
  {
    name: 'Bolt',
    status: 'idle' as const,
    taskLabel: 'Waiting for deploy',
    statusText: 'Deployment pipeline ready. Can handle Fly.io deployments, Docker builds, environment configuration, and production releases. Waiting for deployment tasks.',
    steps: [
      { done: false, text: 'Awaiting deployment task' },
      { done: false, text: 'Build Docker image' },
      { done: false, text: 'Push to registry' },
      { done: false, text: 'Deploy to Fly.io' },
      { done: false, text: 'Verify health checks' },
    ],
  },
  {
    name: 'Luna',
    status: 'error' as const,
    taskLabel: 'Blocked on schema',
    statusText: 'Stuck on memory migration task. The old memory format used flat markdown files but the new format needs structured React components. Schema is unclear - need clarification on how to map narrative vs reference content.',
    steps: [
      { done: true, text: 'Read old memory format' },
      { done: true, text: 'Parse markdown files' },
      { done: false, text: 'Convert to React components' },
      { done: false, text: 'BLOCKED: schema unclear' },
      { done: false, text: 'Waiting for clarification' },
    ],
  },
  {
    name: 'Frost',
    status: 'idle' as const,
    taskLabel: 'Ready for design',
    statusText: 'UI/UX specialist ready for design tasks. Can improve layouts, add animations, refine color schemes, and ensure consistent styling across the application.',
    steps: [
      { done: false, text: 'Awaiting design task' },
      { done: false, text: 'Review current UI' },
      { done: false, text: 'Propose improvements' },
      { done: false, text: 'Implement changes' },
      { done: false, text: 'Get feedback' },
    ],
  },
];

export default function MissionControl() {
  return (
    <div className="h-screen bg-[#121212] p-6 overflow-hidden">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-white mb-1">Mission Control</h1>
          <p className="text-gray-500 text-sm">Your AI workforce at a glance</p>
        </div>

        {/* 3x2 Grid - fills remaining space */}
        <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-4">
          {agents.map((agent) => (
            <AgentGridCard
              key={agent.name}
              name={agent.name}
              status={agent.status}
              taskLabel={agent.taskLabel}
              statusText={agent.statusText}
              steps={agent.steps}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
