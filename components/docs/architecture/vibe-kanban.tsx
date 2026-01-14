"use client";

export default function ArchitectureVibeKanban() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Vibe Kanban Architecture</h1>
        <p className="text-gray-400">Task management and agent orchestration system</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">System Overview</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-2">
          <li>Full-stack Rust backend (Axum) + TypeScript/React frontend (Vite)</li>
          <li>SQLite database with SQLx for persistence</li>
          <li>REST API at localhost:3100</li>
          <li>MCP Server exposes tools for external LLM integration</li>
          <li>Git worktrees for isolated agent execution</li>
        </ol>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Technologies</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Layer</th>
                <th className="text-left py-2 text-gray-300">Technology</th>
                <th className="text-left py-2 text-gray-300">Purpose</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">Backend</td>
                <td className="py-2">Rust + Axum</td>
                <td className="py-2">HTTP server, API routes</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Database</td>
                <td className="py-2">SQLite + SQLx</td>
                <td className="py-2">Persistence, migrations</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Frontend</td>
                <td className="py-2">React + TypeScript + Vite</td>
                <td className="py-2">Web UI</td>
              </tr>
              <tr>
                <td className="py-2">Package</td>
                <td className="py-2">npm (npx)</td>
                <td className="py-2">Distribution via npx vibe-kanban</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">REST API Endpoints</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Endpoint</th>
                <th className="text-left py-2 text-gray-300">Method</th>
                <th className="text-left py-2 text-gray-300">Description</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">/api/projects</td>
                <td className="py-2">GET</td>
                <td className="py-2">List all projects</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">/api/tasks</td>
                <td className="py-2">GET/POST</td>
                <td className="py-2">List/create tasks</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">/api/tasks/&#123;id&#125;</td>
                <td className="py-2">GET/PUT/DELETE</td>
                <td className="py-2">Task CRUD</td>
              </tr>
              <tr>
                <td className="py-2">/api/workspaces</td>
                <td className="py-2">POST</td>
                <td className="py-2">Create workspace for task</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Agent Executors</h2>
        <p className="text-gray-300 mb-4">Each agent type has its own executor:</p>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-[#3fb950]">Claude Code</span>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-gray-300">Gemini CLI</span>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-gray-300">OpenAI Codex</span>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-gray-300">Cursor Agent</span>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-gray-300">Amp</span>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <span className="text-gray-300">Copilot</span>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Database Schema</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Table</th>
                <th className="text-left py-2 text-gray-300">Purpose</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">projects</td>
                <td className="py-2">Project metadata</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">tasks</td>
                <td className="py-2">Task definitions</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">workspaces</td>
                <td className="py-2">Git worktree associations</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">sessions</td>
                <td className="py-2">Agent sessions</td>
              </tr>
              <tr>
                <td className="py-2">execution_processes</td>
                <td className="py-2">Individual execution runs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
