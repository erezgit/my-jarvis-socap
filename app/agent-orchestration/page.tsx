'use client';

// Agent Orchestration Dashboard - currently no active agents
// Last updated: Jan 17, 2026

export default function AgentOrchestrationPage() {
  return (
    <div className="min-h-screen bg-[#121212] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">Orchestration Dashboard</h1>
          <p className="text-gray-400 text-sm">My Jarvis on VK - Agent Monitoring</p>
        </div>

        {/* No Active Agents */}
        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg p-8 text-center">
          <div className="text-gray-500 mb-4">
            <svg className="w-12 h-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-lg font-medium text-gray-400">No Active Agents</p>
            <p className="text-sm text-gray-600 mt-2">
              Agent cards will appear here when tasks are dispatched.
            </p>
          </div>

          {/* Current Status */}
          <div className="mt-6 pt-6 border-t border-[#333]">
            <p className="text-sm text-gray-500">
              <span className="font-medium text-[#58a6ff]">Phase 1: Fork & Deploy</span> is in progress.
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Working directly - no agents dispatched for this phase.
            </p>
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
