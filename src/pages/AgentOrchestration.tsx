import { AgentPhase2Card } from '@/components/agent-orchestration/AgentPhase2Card';
import { AgentPhase3Card } from '@/components/agent-orchestration/AgentPhase3Card';
import { AgentPhase4Card } from '@/components/agent-orchestration/AgentPhase4Card';
import { AgentPhase5Card } from '@/components/agent-orchestration/AgentPhase5Card';
import { AgentPhase6Card } from '@/components/agent-orchestration/AgentPhase6Card';

export default function AgentOrchestrationPage() {
  return (
    <div className="min-h-screen bg-[#121212] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">Orchestration Dashboard</h1>
          <p className="text-gray-400 text-sm">My Jarvis on VK - Phase 2-6 Architecture Docs</p>
        </div>
        {/* Agent Table */}
        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-2 bg-[#252525] border-b border-[#333] text-xs text-gray-400 font-medium uppercase tracking-wide">
            <div>Status</div>
            <div>Agent</div>
            <div>Task</div>
            <div>Progress</div>
            <div>Current Status</div>
          </div>
          {/* Agent Cards */}
          <div className="divide-y divide-[#333]">
            <AgentPhase2Card />
            <AgentPhase3Card />
            <AgentPhase4Card />
            <AgentPhase5Card />
            <AgentPhase6Card />
          </div>
        </div>
        {/* Legend */}
        <div className="mt-4 flex gap-6">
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
