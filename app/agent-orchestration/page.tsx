'use client';

import { ResearcherCard } from '@/components/agent-orchestration/ResearcherCard';
import { ImplementerCard } from '@/components/agent-orchestration/ImplementerCard';
import { ExplorerCard } from '@/components/agent-orchestration/ExplorerCard';
import { AgentScoutCard } from '@/components/agent-orchestration/AgentScoutCard';

export default function AgentOrchestrationPage() {
  return (
    <div className="min-h-screen bg-[#121212] p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Agent Orchestration</h1>
          <p className="text-gray-400 text-sm">Real-time view of dispatched agents</p>
        </div>

        {/* Agent Table */}
        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[100px_1fr_100px] gap-4 px-4 py-3 bg-[#252525] border-b border-[#333] text-sm text-gray-400 font-medium">
            <div>Status</div>
            <div>Agent / Task</div>
            <div>Logs</div>
          </div>

          {/* Agent Rows */}
          <div className="divide-y divide-[#333]">
            <AgentScoutCard />
            <ResearcherCard />
            <ImplementerCard />
            <ExplorerCard />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-500" />
            <span className="text-xs text-gray-500">Idle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">Working</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-xs text-gray-500">Done</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-xs text-gray-500">Error</span>
          </div>
        </div>
      </div>
    </div>
  );
}
