"use client";

import { Bot } from "lucide-react";
import { agentExecutors } from "./data";

export default function ExecutorsTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Agent Executors</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Supported AI coding agents that can be orchestrated through Vibe Kanban.
        </p>

        <div className="space-y-3">
          {agentExecutors.map((executor) => (
            <div
              key={executor.key}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
              style={{ borderColor: executor.color }}
            >
              <div className="w-32">
                <Bot className="w-5 h-5 inline mr-2" style={{ color: executor.color }} />
                <span className="text-sm font-medium" style={{ color: executor.color }}>
                  {executor.name}
                </span>
              </div>
              <div className="w-32">
                <code className="text-xs font-mono bg-[#252525] px-2 py-1 rounded text-[#8b949e]">
                  {executor.key}
                </code>
              </div>
              <div className="flex-1 text-sm text-[#6e7681]">{executor.description}</div>
              <div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    executor.status === "Supported"
                      ? "bg-[#3fb950]/20 text-[#3fb950]"
                      : executor.status === "Experimental"
                      ? "bg-[#f0883e]/20 text-[#f0883e]"
                      : "bg-[#6e7681]/20 text-[#6e7681]"
                  }`}
                >
                  {executor.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Executor Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Executor Configuration</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Start workspace session with executor
POST /api/workspaces
{
  "task_id": "uuid",
  "executor": "CLAUDE_CODE",  // or CODEX, GEMINI, etc.
  "repos": [
    {
      "repo_id": "uuid",
      "base_branch": "main"
    }
  ],
  "variant": null  // Optional executor variant
}`}
          </pre>
        </div>
      </section>
    </div>
  );
}
