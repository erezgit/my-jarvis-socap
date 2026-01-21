import { AgentSplitScreenCard } from '../components/agent-orchestration/AgentSplitScreenCard';
import { AgentJarvisModeCard } from '../components/agent-orchestration/AgentJarvisModeCard';
import { AgentClaudeCodeResearchCard } from '../components/agent-orchestration/AgentClaudeCodeResearchCard';
import { AgentMissionControlCard } from '../components/agent-orchestration/AgentMissionControlCard';

export default function AgentOrchestrationPage() {
  return (
    <div className="min-h-screen bg-[#121212] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">Orchestration Dashboard</h1>
          <p className="text-gray-400 text-sm">My Jarvis on VK - Phases 1-5 Implementation</p>
        </div>
        {/* Agent Table */}
        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-2 bg-[#222] text-xs text-gray-500 font-medium">
            <div>Status</div>
            <div>Agent</div>
            <div>Task</div>
            <div>Progress</div>
            <div>Current Status</div>
          </div>
          {/* Agent Rows */}
          <AgentMissionControlCard />
          <AgentClaudeCodeResearchCard />
          <AgentJarvisModeCard />
          <AgentSplitScreenCard />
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
