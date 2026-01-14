"use client";

export default function Ticket203() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #203: Multi-Agent Alternatives Research</h1>
          <span className="px-3 py-1 rounded-xl bg-[#3fb950]/20 text-[#3fb950] text-sm">Complete</span>
        </div>
        <p className="text-gray-400 mt-2">Research on multi-agent orchestration alternatives</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Evaluated alternatives to Vibe Kanban for multi-agent orchestration.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Options Evaluated</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-[#3fb950] pl-4">
            <h3 className="text-lg font-medium text-[#3fb950]">Vibe Kanban (Selected)</h3>
            <p className="text-gray-400 text-sm">Best fit for our use case</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
              <li>Git worktree isolation</li>
              <li>MCP integration</li>
              <li>Multiple agent executors</li>
            </ul>
          </div>

          <div className="border-l-4 border-gray-500 pl-4">
            <h3 className="text-lg font-medium text-gray-400">LangGraph</h3>
            <p className="text-gray-400 text-sm">Python-focused, less suitable</p>
          </div>

          <div className="border-l-4 border-gray-500 pl-4">
            <h3 className="text-lg font-medium text-gray-400">AutoGen</h3>
            <p className="text-gray-400 text-sm">Microsoft solution, heavy dependencies</p>
          </div>

          <div className="border-l-4 border-gray-500 pl-4">
            <h3 className="text-lg font-medium text-gray-400">Custom Solution</h3>
            <p className="text-gray-400 text-sm">Too much development overhead</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Conclusion</h2>
        <p className="text-gray-300">
          Vibe Kanban provides the best balance of features, integration capabilities, and development velocity for our needs.
        </p>
      </section>
    </div>
  );
}
