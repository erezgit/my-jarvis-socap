'use client';

import { AtlasCard } from '../components/mission-control/AtlasCard';
import { NovaCard } from '../components/mission-control/NovaCard';
import { EchoCard } from '../components/mission-control/EchoCard';
import { BoltCard } from '../components/mission-control/BoltCard';
import { TaskQueue } from '../components/mission-control/TaskQueue';

export default function MissionControl() {
  return (
    <div className="min-h-screen bg-[#121212] p-6 pt-5 overflow-y-auto">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-white mb-1">Mission Control</h1>
          <p className="text-gray-500 text-sm">Your AI workforce at a glance</p>
        </div>

        {/* Layout: Task Queue (left) + Agent Grid 2x2 (right) */}
        <div className="flex-1 flex gap-4">
          {/* Left Column - Task Queue */}
          <div className="w-72 flex-shrink-0">
            <TaskQueue />
          </div>

          {/* Right Columns - 2x2 Agent Grid */}
          <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4">
            <AtlasCard />
            <NovaCard />
            <EchoCard />
            <BoltCard />
          </div>
        </div>
      </div>
    </div>
  );
}
