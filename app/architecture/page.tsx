"use client";

import { Box, Layout, Server, Cpu, ListTodo, ArrowRight, Database, Globe, Zap, Shield, Code, Layers, GitBranch, Terminal } from "lucide-react";

// System components data
const systemComponents = [
  {
    name: "Frontend",
    icon: Layout,
    color: "#3fb950",
    tech: "Next.js 15 + React 19",
    items: ["App Router", "Tailwind CSS", "Server Components"]
  },
  {
    name: "Backend",
    icon: Server,
    color: "#58a6ff",
    tech: "Next.js API Routes",
    items: ["Claude SDK", "File Operations", "Auth"]
  },
  {
    name: "Agent",
    icon: Cpu,
    color: "#f0883e",
    tech: "Claude 3.5 Sonnet",
    items: ["Tool Use", "Streaming", "Voice"]
  },
  {
    name: "Storage",
    icon: Database,
    color: "#a78bfa",
    tech: "File System + Supabase",
    items: ["Workspaces", "Auth", "History"]
  }
];

// API endpoints
const apiEndpoints = [
  { endpoint: "/api/chat", method: "POST", purpose: "Claude agent interactions", color: "#3fb950" },
  { endpoint: "/api/files", method: "GET/POST", purpose: "File system operations", color: "#58a6ff" },
  { endpoint: "/api/voice", method: "POST", purpose: "Voice synthesis", color: "#a78bfa" },
  { endpoint: "/api/auth", method: "POST", purpose: "Authentication", color: "#f0883e" }
];

// Agent tools
const agentTools = [
  { category: "File Operations", color: "#3fb950", tools: ["create_file", "read_file", "update_file", "list_files"] },
  { category: "Workspace", color: "#58a6ff", tools: ["create_folder", "move_file", "delete_file"] }
];

// Vibe Kanban tech stack
const vibeKanbanStack = [
  { layer: "Backend", tech: "Rust + Axum", purpose: "HTTP server, API routes", color: "#f0883e" },
  { layer: "Database", tech: "SQLite + SQLx", purpose: "Persistence, migrations", color: "#3fb950" },
  { layer: "Frontend", tech: "React + Vite", purpose: "Web UI", color: "#58a6ff" },
  { layer: "Package", tech: "npm (npx)", purpose: "Distribution", color: "#a78bfa" }
];

// Agent executors
const executors = [
  { name: "Claude Code", active: true },
  { name: "Gemini CLI", active: false },
  { name: "OpenAI Codex", active: false },
  { name: "Cursor Agent", active: false },
  { name: "Amp", active: false },
  { name: "Copilot", active: false }
];

export default function ArchitecturePage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">System Architecture</h1>
              <p className="text-sm text-[#6e7681]">Technical reference and design principles</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Next.js 15 + Claude SDK
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;UI is a dumb renderer, Agent is the brain, File system is the source of truth.&quot;
          </p>
        </div>

        {/* ==================== SYSTEM OVERVIEW ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">System Components</h2>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-8">
            {systemComponents.map((comp) => {
              const Icon = comp.icon;
              return (
                <div
                  key={comp.name}
                  className="rounded-xl p-5 border-2 transition-all hover:scale-[1.02]"
                  style={{
                    backgroundColor: `${comp.color}10`,
                    borderColor: comp.color
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${comp.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: comp.color }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold" style={{ color: comp.color }}>{comp.name}</h3>
                      <p className="text-xs text-[#6e7681]">{comp.tech}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {comp.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <span style={{ color: comp.color }}>•</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Data Flow */}
          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <h3 className="text-sm font-medium text-[#6e7681] mb-4 text-center">Data Flow</h3>
            <div className="flex items-center justify-center gap-3">
              {[
                { label: "User Input", color: "#6e7681" },
                { label: "API Route", color: "#58a6ff" },
                { label: "Claude Agent", color: "#f0883e" },
                { label: "Tool Execution", color: "#3fb950" },
                { label: "UI Update", color: "#a78bfa" }
              ].map((step, i, arr) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="px-4 py-2 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: `${step.color}15`,
                      color: step.color,
                      border: `1px solid ${step.color}40`
                    }}
                  >
                    {step.label}
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== FRONTEND ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
              <Layout className="w-4 h-4 text-[#3fb950]" />
            </div>
            <h2 className="text-lg font-semibold text-[#3fb950]">Frontend Architecture</h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Tech Stack */}
            <div className="bg-[#1e1e1e] rounded-lg p-5">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Technology Stack</h3>
              <div className="space-y-3">
                {[
                  { label: "Framework", value: "Next.js 15 with App Router", icon: Globe },
                  { label: "UI Library", value: "React 19", icon: Code },
                  { label: "Styling", value: "Tailwind CSS", icon: Layout },
                  { label: "Icons", value: "Lucide React", icon: Zap }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#3fb950]" />
                      <span className="text-xs text-[#6e7681] w-20">{item.label}</span>
                      <span className="text-sm text-[#e6edf3]">{item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Layout Structure */}
            <div className="bg-[#1e1e1e] rounded-lg p-5">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Layout Structure</h3>
              <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
                <div className="text-[#6e7681]">app/</div>
                <div className="ml-4 text-[#3fb950]">├── layout.tsx <span className="text-[#6e7681]"># Root + sidebar</span></div>
                <div className="ml-4 text-[#58a6ff]">├── page.tsx <span className="text-[#6e7681]"># Dashboard</span></div>
                <div className="ml-4 text-[#a78bfa]">├── architecture/</div>
                <div className="ml-4 text-[#a78bfa]">├── product/</div>
                <div className="ml-4 text-[#a78bfa]">├── roadmap/</div>
                <div className="ml-4 text-[#f0883e]">├── tickets/</div>
                <div className="ml-4 text-[#f0883e]">└── users/</div>
              </div>
            </div>
          </div>

          {/* Color System */}
          <div className="mt-6 bg-[#1e1e1e] rounded-lg p-5">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Color System</h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { color: "#60a5fa", name: "Primary", usage: "Accent, headings" },
                { color: "#3fb950", name: "Success", usage: "Completed, positive" },
                { color: "#f87171", name: "Error", usage: "Warnings, errors" },
                { color: "#a78bfa", name: "Purple", usage: "Special, highlights" }
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: c.color }} />
                  <div>
                    <div className="text-sm font-medium" style={{ color: c.color }}>{c.name}</div>
                    <div className="text-xs text-[#6e7681]">{c.usage}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== BACKEND ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center">
              <Server className="w-4 h-4 text-[#58a6ff]" />
            </div>
            <h2 className="text-lg font-semibold text-[#58a6ff]">Backend Architecture</h2>
          </div>

          {/* API Endpoints */}
          <div className="bg-[#1e1e1e] rounded-lg p-5 mb-6">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">API Endpoints</h3>
            <div className="space-y-2">
              {apiEndpoints.map((api, i) => (
                <div key={i} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
                  <code className="text-sm font-mono" style={{ color: api.color }}>{api.endpoint}</code>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#333] text-[#8b949e]">{api.method}</span>
                  <span className="text-xs text-[#6e7681] flex-1">{api.purpose}</span>
                </div>
              ))}
            </div>
          </div>

          {/* External Services */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: "Anthropic", desc: "Claude 3.5 Sonnet API", color: "#f0883e", icon: Cpu },
              { name: "Supabase", desc: "Auth + Database", color: "#3fb950", icon: Database },
              { name: "ElevenLabs", desc: "Voice Synthesis", color: "#a78bfa", icon: Zap },
              { name: "File System", desc: "Local Storage", color: "#58a6ff", icon: Server }
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                  style={{ borderColor: service.color }}
                >
                  <Icon className="w-5 h-5 mb-2" style={{ color: service.color }} />
                  <h4 className="text-sm font-medium text-[#e6edf3]">{service.name}</h4>
                  <p className="text-xs text-[#6e7681]">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== AGENT ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-[#f0883e]" />
            </div>
            <h2 className="text-lg font-semibold text-[#f0883e]">Agent Architecture</h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Claude Config */}
            <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-5">
              <h3 className="text-sm font-medium text-[#f0883e] mb-4">Claude Integration</h3>
              <div className="space-y-3">
                {[
                  { label: "Model", value: "claude-3-5-sonnet-20241022" },
                  { label: "Max Tokens", value: "4096 for responses" },
                  { label: "Streaming", value: "Enabled" },
                  { label: "System Prompt", value: "Jarvis persona" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-xs text-[#8b949e]">{item.label}</span>
                    <span className="text-sm text-[#e6edf3] font-mono">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Tools */}
            <div className="space-y-4">
              {agentTools.map((cat, i) => (
                <div key={i} className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium mb-3" style={{ color: cat.color }}>{cat.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.tools.map((tool, j) => (
                      <span
                        key={j}
                        className="text-xs px-2 py-1 rounded font-mono"
                        style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation Flow */}
          <div className="mt-6 bg-[#1e1e1e] rounded-xl p-6">
            <h3 className="text-sm font-medium text-[#6e7681] mb-4 text-center">Conversation Flow</h3>
            <div className="flex items-center justify-center gap-3">
              {[
                { label: "User Message", icon: Terminal, color: "#6e7681" },
                { label: "Claude API", icon: Cpu, color: "#f0883e" },
                { label: "Tool Calls", icon: Code, color: "#3fb950" },
                { label: "Response", icon: Zap, color: "#58a6ff" },
                { label: "Voice", icon: Shield, color: "#a78bfa" }
              ].map((step, i, arr) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="flex flex-col items-center gap-2 px-4 py-3 rounded-lg"
                      style={{
                        backgroundColor: `${step.color}15`,
                        border: `1px solid ${step.color}40`
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: step.color }} />
                      <span className="text-xs" style={{ color: step.color }}>{step.label}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== VIBE KANBAN ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center">
              <ListTodo className="w-4 h-4 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-[#a78bfa]">Vibe Kanban Architecture</h2>
            <span className="text-xs bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-1 rounded-full ml-auto">
              npx vibe-kanban
            </span>
          </div>

          {/* Tech Stack Table */}
          <div className="bg-[#1e1e1e] rounded-lg overflow-hidden mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#252525]">
                  <th className="text-left py-3 px-4 text-[#6e7681] font-medium">Layer</th>
                  <th className="text-left py-3 px-4 text-[#6e7681] font-medium">Technology</th>
                  <th className="text-left py-3 px-4 text-[#6e7681] font-medium">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {vibeKanbanStack.map((row, i) => (
                  <tr key={i} className="border-t border-[#333]">
                    <td className="py-3 px-4">
                      <span className="text-sm font-medium" style={{ color: row.color }}>{row.layer}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[#e6edf3]">{row.tech}</td>
                    <td className="py-3 px-4 text-[#8b949e]">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Agent Executors */}
          <div className="bg-[#1e1e1e] rounded-lg p-5">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Agent Executors</h3>
            <div className="grid grid-cols-6 gap-3">
              {executors.map((exec, i) => (
                <div
                  key={i}
                  className={`rounded-lg p-3 text-center ${
                    exec.active
                      ? "bg-[#3fb950]/20 border border-[#3fb950]"
                      : "bg-[#252525] border border-[#333]"
                  }`}
                >
                  <span className={`text-xs font-medium ${exec.active ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                    {exec.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Database Schema */}
          <div className="mt-6 grid grid-cols-5 gap-3">
            {[
              { name: "projects", desc: "Project metadata" },
              { name: "tasks", desc: "Task definitions" },
              { name: "workspaces", desc: "Git worktrees" },
              { name: "sessions", desc: "Agent sessions" },
              { name: "execution_processes", desc: "Execution runs" }
            ].map((table, i) => (
              <div key={i} className="bg-[#252525] rounded-lg p-3 border-l-2 border-[#a78bfa]">
                <div className="text-xs font-mono text-[#a78bfa]">{table.name}</div>
                <div className="text-xs text-[#6e7681] mt-1">{table.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Design Decisions */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Design Decisions</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { title: "File-based content", desc: "Documents stored as files, not database records", color: "#3fb950" },
              { title: "Streaming-first", desc: "All AI responses streamed for responsiveness", color: "#58a6ff" },
              { title: "Voice-optional", desc: "Voice enhances but doesn't require different code paths", color: "#a78bfa" },
              { title: "MDX for documents", desc: "Markdown + React components for rich content", color: "#f0883e" }
            ].map((decision, i) => (
              <div
                key={i}
                className="bg-[#252525] rounded-lg p-4 border-t-2"
                style={{ borderColor: decision.color }}
              >
                <h3 className="text-sm font-medium" style={{ color: decision.color }}>{decision.title}</h3>
                <p className="text-xs text-[#8b949e] mt-2">{decision.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
