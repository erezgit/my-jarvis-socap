"use client";

export default function Ticket202() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #202: Vibe Kanban Deep Research</h1>
          <span className="px-3 py-1 rounded-xl bg-[#3fb950]/20 text-[#3fb950] text-sm">Complete</span>
        </div>
        <p className="text-gray-400 mt-2">Deep dive into Vibe Kanban architecture</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Comprehensive research into Vibe Kanban&apos;s architecture, API, and integration capabilities.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Discoveries</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Rust backend with Axum framework</li>
          <li>SQLite database with SQLx</li>
          <li>MCP server for LLM integration</li>
          <li>Git worktrees for task isolation</li>
          <li>Undocumented follow-up API endpoint</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Architecture Insights</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Component</th>
                <th className="text-left py-2 text-gray-300">Technology</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">Backend</td>
                <td className="py-2">Rust + Axum</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Database</td>
                <td className="py-2">SQLite</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Frontend</td>
                <td className="py-2">React + Vite</td>
              </tr>
              <tr>
                <td className="py-2">Integration</td>
                <td className="py-2">MCP Server</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
