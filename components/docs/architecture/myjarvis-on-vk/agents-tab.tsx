"use client";

import { Bot } from "lucide-react";
import { executors } from "./data";

export default function AgentsTab() {
  return (
    <div className="space-y-6">
      {/* Supported Executors */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Supported Executors</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK already supports multiple coding agents. Jarvis orchestrates them all.
        </p>
        <div className="space-y-3">
          {executors.map((exec) => (
            <div
              key={exec.key}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: exec.color }}
            >
              <Bot className="w-5 h-5" style={{ color: exec.color }} />
              <div className="w-32">
                <span className="text-sm font-medium" style={{ color: exec.color }}>{exec.name}</span>
              </div>
              <code className="text-xs font-mono bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
                {exec.key}
              </code>
              <div className="ml-auto">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    exec.status === "Primary"
                      ? "bg-[#f0883e]/20 text-[#f0883e]"
                      : "bg-[#3fb950]/20 text-[#3fb950]"
                  }`}
                >
                  {exec.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallel Execution */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Parallel Agent Execution</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK supports multiple workspaces per task. Each can run a different agent simultaneously.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`// Dispatch multiple agents in parallel
async function dispatchAgents(conversationId, tasks) {
  return Promise.all(tasks.map(async (agentTask, index) => {
    // Create separate workspace for each agent
    const workspace = await createWorkspace({
      task_id: conversationId,
      branch: \`jarvis/\${conversationId.slice(0,8)}-agent-\${index}\`
    });

    // Create session with specified executor
    const session = await createSession({
      workspace_id: workspace.id,
      executor: agentTask.executor || 'CLAUDE_CODE'
    });

    // Start agent execution
    return sendFollowUp(session.id, agentTask.prompt);
  }));
}`}
          </pre>
        </div>
      </section>

      {/* Agent Panel Design */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Agent Panel Component</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#3fb950]" />
                <span className="text-sm text-[#3fb950]">Agent: Research</span>
              </div>
              <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">Running</span>
            </div>
            <div className="space-y-1 text-xs text-[#6e7681] mb-3">
              <div>&gt; Searching codebase for patterns...</div>
              <div>&gt; Found 15 relevant files</div>
              <div>&gt; Analyzing authentication module...</div>
            </div>
            <div className="h-1.5 bg-[#1e1e1e] rounded">
              <div className="h-1.5 bg-[#3fb950] rounded w-[65%]"></div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#a78bfa]" />
                <span className="text-sm text-[#a78bfa]">Agent: Implementation</span>
              </div>
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">Completed ✓</span>
            </div>
            <div className="text-xs text-[#6e7681] mb-3">
              Created 3 files, modified 2 files
            </div>
            <div className="flex gap-2">
              <button className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-3 py-1 rounded">View Changes</button>
              <button className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-3 py-1 rounded">Merge</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
