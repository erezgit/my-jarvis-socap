"use client";

import { Bot, Wrench, Settings, Terminal, ArrowRight } from "lucide-react";

const mcpToolCategories = [
  {
    category: "File System",
    color: "#58a6ff",
    tools: ["Read", "Write", "Edit", "Glob", "Grep", "LS"],
  },
  {
    category: "Development",
    color: "#3fb950",
    tools: ["Bash", "Task", "NotebookEdit", "TodoWrite"],
  },
  {
    category: "Voice Generation",
    color: "#a78bfa",
    tools: ["GenerateVoice", "ListVoices", "GetVoiceStatus"],
  },
];

const terminalCode = `// Terminal WebSocket handler
app.get('/terminal', upgradeWebSocket((c) => {
  const pty = spawn('bash', [], {
    cwd: '/home/node',
    env: process.env
  })

  // Bidirectional stream between WebSocket and terminal process
  return {
    onMessage: (event) => pty.write(event.data),
    onClose: () => pty.kill()
  }
}))`;

export default function McpTab() {
  return (
    <div className="space-y-6">
      {/* Model Context Protocol */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">Model Context Protocol (MCP)</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Standardized protocol for Claude to interact with external tools and services through
          structured tool definitions and execution handlers.
        </p>

        <div className="bg-[#1e1e1e] rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            {[
              { label: "Claude", icon: Bot, color: "#a78bfa" },
              { label: "MCP Protocol", icon: Wrench, color: "#f85149" },
              { label: "Tool Handler", icon: Settings, color: "#3fb950" },
              { label: "Execution", icon: Terminal, color: "#58a6ff" },
            ].map((item, i, arr) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 flex-1">
                  <div className="text-center flex-1">
                    <div
                      className="rounded-lg p-3 mb-2"
                      style={{ backgroundColor: `${item.color}10`, border: `1px solid ${item.color}30` }}
                    >
                      <Icon className="w-5 h-5 mx-auto" style={{ color: item.color }} />
                    </div>
                    <div className="text-xs" style={{ color: item.color }}>{item.label}</div>
                  </div>
                  {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">MCP Tool Categories</h2>

        <div className="grid grid-cols-3 gap-6">
          {mcpToolCategories.map((cat) => (
            <div
              key={cat.category}
              className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
              style={{ borderColor: cat.color }}
            >
              <h3 className="text-sm font-medium mb-4" style={{ color: cat.color }}>
                {cat.category} Tools
              </h3>
              <div className="space-y-2">
                {cat.tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                  >
                    <Wrench className="w-3 h-3" style={{ color: cat.color }} />
                    <code className="text-xs text-[#8b949e] font-mono">{tool}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Terminal Integration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Terminal WebSocket Integration</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/lib/terminal/</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {terminalCode}
          </pre>
        </div>
      </section>
    </div>
  );
}
