'use client';

import { AgentGridCard, AgentColor } from '../components/mission-control/AgentGridCard';

// Demo data - 6 agents with different statuses to show how it looks
const agents: Array<{
  name: string;
  color: AgentColor;
  status: 'idle' | 'working' | 'done' | 'error';
  task: string;
  currentAction?: string;
}> = [
  {
    name: 'Atlas',
    color: 'blue',
    status: 'working',
    task: 'Researching Claude Code hooks API',
    currentAction: 'Reading documentation...',
  },
  {
    name: 'Nova',
    color: 'green',
    status: 'working',
    task: 'Building Mission Control grid',
    currentAction: 'Writing AgentGridCard.tsx',
  },
  {
    name: 'Echo',
    color: 'purple',
    status: 'done',
    task: 'Fixed WebSocket proxy headers',
  },
  {
    name: 'Bolt',
    color: 'orange',
    status: 'idle',
    task: 'Awaiting deployment task',
  },
  {
    name: 'Luna',
    color: 'pink',
    status: 'idle',
    task: 'Ready for documentation',
  },
  {
    name: 'Frost',
    color: 'cyan',
    status: 'error',
    task: 'Memory migration failed',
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
              color={agent.color}
              status={agent.status}
              task={agent.task}
              currentAction={agent.currentAction}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
