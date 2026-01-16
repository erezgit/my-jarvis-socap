"use client";

import { architectureDetails } from "./data";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Vibe Kanban Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#a78bfa]">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Vibe Kanban Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-4">{architectureDetails.vibeKanban.dataFlow}</p>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {architectureDetails.vibeKanban.components.map((comp) => {
            const Icon = comp.icon;
            return (
              <div key={comp.name} className="bg-[#252525] rounded-lg p-3 text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <div className="text-xs font-medium text-[#e6edf3]">{comp.name}</div>
                <div className="text-xs text-[#6e7681] mt-1">{comp.desc}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs">
          <div className="text-[#6e7681] mb-2">// Architecture Pattern</div>
          <div className="text-[#e6edf3]">
            <span className="text-[#a78bfa]">Frontend</span> (React/TypeScript) →{" "}
            <span className="text-[#a78bfa]">Backend</span> (Rust/Axum) →{" "}
            <span className="text-[#a78bfa]">SQLite</span> (Workflow State)
          </div>
          <div className="text-[#e6edf3] mt-2">
            <span className="text-[#3fb950]">Git Worktrees</span> (Code Isolation) →{" "}
            <span className="text-[#3fb950]">Agents</span> (Claude/Gemini/Codex) →{" "}
            <span className="text-[#3fb950]">MCP</span> (Tools)
          </div>
        </div>
      </section>

      {/* Claude Flow Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#58a6ff]">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Claude Flow Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-4">{architectureDetails.claudeFlow.dataFlow}</p>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {architectureDetails.claudeFlow.components.map((comp) => {
            const Icon = comp.icon;
            return (
              <div key={comp.name} className="bg-[#252525] rounded-lg p-3 text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <div className="text-xs font-medium text-[#e6edf3]">{comp.name}</div>
                <div className="text-xs text-[#6e7681] mt-1">{comp.desc}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs">
          <div className="text-[#6e7681] mb-2">// Swarm Topology</div>
          <div className="text-[#e6edf3]">
            <span className="text-[#58a6ff]">Queen Agent</span> (Coordinator) →{" "}
            <span className="text-[#58a6ff]">Worker Agents</span> (8 types) →{" "}
            <span className="text-[#58a6ff]">Shared Memory</span>
          </div>
          <div className="text-[#e6edf3] mt-2">
            Topologies: <span className="text-[#3fb950]">hierarchical</span> |{" "}
            <span className="text-[#3fb950]">mesh</span> |{" "}
            <span className="text-[#3fb950]">ring</span> |{" "}
            <span className="text-[#3fb950]">star</span>
          </div>
        </div>
      </section>

      {/* Architectural Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Architectural Comparison</h2>
        <div className="space-y-4">
          {[
            {
              aspect: "Data Storage",
              vk: "SQLite for workflow, Git for code state",
              cf: "SQLite (.swarm/memory.db) + AgentDB vector store",
            },
            {
              aspect: "Communication",
              vk: "WebSocket for real-time updates, REST for operations",
              cf: "MCP protocol + CLI commands",
            },
            {
              aspect: "Agent Isolation",
              vk: "Git worktrees provide complete code isolation",
              cf: "Shared memory with coordination protocols",
            },
            {
              aspect: "Extensibility",
              vk: "Plugin architecture for new executors, MCP client/server",
              cf: "100+ MCP tools, custom agent types",
            },
          ].map((item) => (
            <div key={item.aspect} className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-[#e6edf3] font-medium">{item.aspect}</div>
              <div className="text-[#a78bfa] bg-[#a78bfa]/10 rounded-lg p-2 text-xs">{item.vk}</div>
              <div className="text-[#58a6ff] bg-[#58a6ff]/10 rounded-lg p-2 text-xs">{item.cf}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
