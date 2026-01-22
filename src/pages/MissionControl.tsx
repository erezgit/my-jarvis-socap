'use client';

import { AtlasCard } from '../components/mission-control/AtlasCard';
import { NovaCard } from '../components/mission-control/NovaCard';
import { EchoCard } from '../components/mission-control/EchoCard';
import { BoltCard } from '../components/mission-control/BoltCard';
import { LunaCard } from '../components/mission-control/LunaCard';
import { FrostCard } from '../components/mission-control/FrostCard';

export default function MissionControl() {
  return (
    <div className="h-screen bg-[#121212] p-6 pt-5 overflow-hidden">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-white mb-1">Mission Control</h1>
          <p className="text-gray-500 text-sm">Your AI workforce at a glance</p>
        </div>

        {/* 3x2 Grid - fills remaining space */}
        <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-4">
          <AtlasCard />
          <NovaCard />
          <EchoCard />
          <BoltCard />
          <LunaCard />
          <FrostCard />
        </div>
      </div>
    </div>
  );
}
