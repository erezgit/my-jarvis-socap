'use client';

import { AgentGridCard } from '../components/mission-control/AgentGridCard';

// Define the 6 agents with their unique orb colors
const agents = [
  {
    name: 'Atlas',
    orbColor: '#3b82f6', // Blue
    status: 'idle' as const,
    task: 'Research & Analysis',
  },
  {
    name: 'Nova',
    orbColor: '#22c55e', // Green
    status: 'idle' as const,
    task: 'Code Implementation',
  },
  {
    name: 'Echo',
    orbColor: '#a855f7', // Purple
    status: 'idle' as const,
    task: 'Testing & QA',
  },
  {
    name: 'Bolt',
    orbColor: '#f97316', // Orange
    status: 'idle' as const,
    task: 'DevOps & Deployment',
  },
  {
    name: 'Luna',
    orbColor: '#ec4899', // Pink
    status: 'idle' as const,
    task: 'Documentation',
  },
  {
    name: 'Frost',
    orbColor: '#06b6d4', // Cyan
    status: 'idle' as const,
    task: 'UI/UX Design',
  },
];

export default function MissionControl() {
  return (
    <div className="min-h-screen bg-[#121212] p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Mission Control</h1>
          <p className="text-gray-500">Your AI workforce at a glance</p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentGridCard
              key={agent.name}
              name={agent.name}
              orbColor={agent.orbColor}
              status={agent.status}
              task={agent.task}
              progress={0}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          Click any agent card to dispatch or view details
        </div>
      </div>
    </div>
  );
}
