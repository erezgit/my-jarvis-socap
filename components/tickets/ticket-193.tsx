"use client";

export default function Ticket193() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #193: Vibe Kanban Orchestration</h1>
          <span className="px-3 py-1 rounded-xl bg-blue-500/20 text-blue-400 text-sm">In Progress</span>
        </div>
        <p className="text-gray-400 mt-2">Multi-agent task orchestration system</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Implementing task orchestration using Vibe Kanban to manage multiple agent executions.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Architecture</h2>
        <div className="flex items-center gap-4 text-gray-300 flex-wrap">
          <span className="bg-[#1a1a1a] px-3 py-2 rounded">Task Creation</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-3 py-2 rounded">Workspace Setup</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-3 py-2 rounded">Agent Execution</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-3 py-2 rounded">Result Collection</span>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Components</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Task queue management</li>
          <li>Git worktree isolation</li>
          <li>Agent executor selection</li>
          <li>Result aggregation</li>
        </ul>
      </section>
    </div>
  );
}
