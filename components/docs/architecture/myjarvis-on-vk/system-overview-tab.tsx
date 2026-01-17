"use client";

import {
  Users,
  Layout,
  Shield,
  Cloud,
  Bot,
  ArrowRight,
  CheckCircle2,
  Globe,
  Server,
  Zap,
  Database,
  GitBranch,
  Layers,
  MessageSquare,
  Monitor,
  Radio,
  RefreshCw,
} from "lucide-react";

// Core concept points - UPDATED based on Jan 17, 2026 architecture discussion
const coreConceptPoints = [
  {
    title: "VK Foundation",
    description: "Built on Vibe Kanban's proven session, workspace, and executor architecture",
    icon: Layers,
    color: "#f0883e",
  },
  {
    title: "Chat-Centric UI",
    description: "Single Jarvis chat interface replaces kanban board focus",
    icon: MessageSquare,
    color: "#58a6ff",
  },
  {
    title: "Parallel Agents",
    description: "Multiple coding agents run simultaneously, visible in side panels",
    icon: Bot,
    color: "#3fb950",
  },
  {
    title: "Live React Dashboard",
    description: "Personal My Jarvis App per user - Jarvis controls the UI, user sees knowledge work",
    icon: Monitor,
    color: "#a78bfa",
  },
  {
    title: "Single Machine",
    description: "Agent + Vite dev server on same Fly machine. Two ports, auto-stop/wake.",
    icon: Server,
    color: "#f85149",
  },
];

// NEW: The key architectural insight - NOT Lovable/Bolt model
const architectureInsight = {
  title: "My Jarvis is NOT a Code Builder",
  notThis: [
    "User builds apps (Lovable/Bolt model)",
    "Preview shows user-generated code",
    "Ephemeral sandboxes for code execution",
    "AI generates code for user to deploy",
  ],
  butThis: [
    "Jarvis controls a personal dashboard for each user",
    "User does knowledge work (research, planning, analysis)",
    "Jarvis updates the UI to display results",
    "The app IS the interface between Jarvis and user",
  ],
  keyQuote: "Each user gets their own My Jarvis app. Jarvis writes to it. User sees it instantly via Vite HMR.",
};

// VK inheritance table - from vk-foundation
const vkInheritance = {
  keep: [
    { item: "Database Schema", detail: "tasks, workspaces, sessions, execution_processes" },
    { item: "Executor System", detail: "Claude Code, Codex, Gemini, Cursor, etc." },
    { item: "Container Management", detail: "Docker orchestration for agent isolation" },
    { item: "Real-time Streaming", detail: "WebSocket event system" },
    { item: "Git Operations", detail: "Branch management, diff streaming" },
    { item: "Log Processing", detail: "Normalized log parsing and streaming" },
  ],
  modify: [
    { item: "UI Layout", from: "Kanban board", to: "Chat-centric interface" },
    { item: "Auth", from: "Local-only", to: "Supabase multi-tenant" },
    { item: "User Model", from: "Single user", to: "User isolation via user_id" },
    { item: "Navigation", from: "Task-based", to: "Conversation-based" },
    { item: "Preview", from: "File tree + code", to: "Live React app" },
  ],
};

// Database tables from VK
const vkTables = [
  { name: "projects", purpose: "Top-level grouping", key: "user_id (NEW)", color: "#58a6ff" },
  { name: "tasks", purpose: "Conversations/tickets", key: "project_id", color: "#3fb950" },
  { name: "workspaces", purpose: "Agent execution context", key: "task_id", color: "#a78bfa" },
  { name: "sessions", purpose: "Agent conversation thread", key: "workspace_id", color: "#f0883e" },
  { name: "execution_processes", purpose: "Individual agent runs", key: "session_id", color: "#f85149" },
];

// Critical Architecture Decisions - UPDATED Jan 17, 2026
const criticalDecisions = [
  {
    title: "Single Fly Machine = Agent + Preview",
    description: "One machine per user runs BOTH the Vibe Kanban agent AND the My Jarvis App dev server.",
    details: [
      "Port 3100: Vibe Kanban agent (Rust/Axum) - handles chat, agent orchestration",
      "Port 3000: Vite dev server - serves the user's personal My Jarvis App",
      "Same persistent volume stores agent workspace AND app codebase",
      "Auto-stop after 5 min, wake in 2-3 seconds when user returns",
    ],
    color: "#3fb950",
    icon: Server,
  },
  {
    title: "Two WebSockets, Different Purposes",
    description: "Each WebSocket handles one concern. No mixing. Clean separation.",
    details: [
      "WebSocket 1 (VK): Chat messages, agent status, user commands → Control channel",
      "WebSocket 2 (Vite HMR): File change detection, hot module replacement → Preview updates",
      "Browser connects to both independently via iframe embedding",
      "Fly.io handles WebSocket upgrade headers automatically",
    ],
    color: "#58a6ff",
    icon: Radio,
  },
  {
    title: "Vite Dev Server for Preview (Lovable Pattern)",
    description: "Exactly how Lovable does it. Dev server + iframe = instant updates.",
    details: [
      "Vite detects file changes via filesystem watch",
      "HMR pushes updates through its WebSocket (<100ms latency)",
      "iframe loads user's personal My Jarvis App from Fly URL",
      "Agent writes file → Vite reloads → User sees change instantly",
    ],
    color: "#a78bfa",
    icon: RefreshCw,
  },
  {
    title: "NOT E2B - Fly.io for Persistence",
    description: "E2B is ephemeral sandboxes ($22/user/mo if always-on). Fly.io is persistent ($2-5/user/mo).",
    details: [
      "E2B charges per-second - designed for short tasks, not personal dashboards",
      "Fly.io: fixed cost, persistent volume, auto-stop, perfect for our use case",
      "Each user's My Jarvis App persists and evolves over time",
      "Lovable uses Fly.io for exactly this reason",
    ],
    color: "#f0883e",
    icon: Database,
  },
];

export default function SystemOverviewTab() {
  return (
    <div className="space-y-6">
      {/* KEY INSIGHT: Not Lovable/Bolt - NEW section */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">{architectureInsight.title}</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20">
            <div className="text-sm font-medium text-[#f85149] mb-3">❌ NOT This (Lovable/Bolt)</div>
            <div className="space-y-2">
              {architectureInsight.notThis.map((item, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#f85149]">•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20">
            <div className="text-sm font-medium text-[#3fb950] mb-3">✓ THIS (My Jarvis)</div>
            <div className="space-y-2">
              {architectureInsight.butThis.map((item, i) => (
                <div key={i} className="text-xs text-[#e6edf3] flex items-start gap-2">
                  <span className="text-[#3fb950]">•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-[#252525] rounded-lg p-4 text-center">
          <p className="text-sm text-[#f59e0b] font-medium">&quot;{architectureInsight.keyQuote}&quot;</p>
        </div>
      </section>

      {/* Core Concepts - from overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Concepts</h2>
        <div className="grid grid-cols-5 gap-4">
          {coreConceptPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 text-center"
                style={{ borderColor: point.color }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${point.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: point.color }} />
                </div>
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{point.title}</h3>
                <p className="text-xs text-[#6e7681]">{point.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* High-Level Architecture - from overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
            <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3]">Users</div>
            <div className="text-xs text-[#6e7681]">Browser</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-28">
            <Layout className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Vercel</div>
            <div className="text-xs text-[#6e7681]">React SPA</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-28">
            <Shield className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">Supabase</div>
            <div className="text-xs text-[#6e7681]">Auth</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-28">
            <Cloud className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e]">Fly.io</div>
            <div className="text-xs text-[#6e7681]">Rust + Axum</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-28">
            <Bot className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">Agents</div>
            <div className="text-xs text-[#6e7681]">Claude/Codex</div>
          </div>
        </div>
      </section>

      {/* The Formula - from overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">The Formula</h2>
        <div className="flex items-center justify-center gap-4 text-lg">
          <span className="bg-[#f0883e]/10 text-[#f0883e] px-4 py-2 rounded-lg font-mono">Vibe Kanban</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#58a6ff]/10 text-[#58a6ff] px-4 py-2 rounded-lg font-mono">Chat UI</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#a78bfa]/10 text-[#a78bfa] px-4 py-2 rounded-lg font-mono">React Preview</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#3fb950]/10 text-[#3fb950] px-4 py-2 rounded-lg font-mono">Multi-Tenant</span>
          <span className="text-[#6e7681]">=</span>
          <span className="bg-[#f85149]/10 text-[#f85149] px-4 py-2 rounded-lg font-mono font-bold">My Jarvis</span>
        </div>
      </section>

      {/* What We Keep - from vk-foundation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What We Keep Unchanged from VK</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK&apos;s core architecture is battle-tested. We inherit these systems directly.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {vkInheritance.keep.map((item) => (
            <div key={item.item} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              <div>
                <span className="text-sm text-[#e6edf3]">{item.item}</span>
                <span className="text-xs text-[#6e7681] ml-2">({item.detail})</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Modify - from vk-foundation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">What We Modify</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Minimal changes to transform VK into My Jarvis.
        </p>
        <div className="space-y-3">
          {vkInheritance.modify.map((item) => (
            <div key={item.item} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
              <div className="w-32 text-sm font-medium text-[#f0883e]">{item.item}</div>
              <div className="flex-1 flex items-center gap-3">
                <span className="text-sm text-[#6e7681] bg-[#1e1e1e] px-3 py-1 rounded">{item.from}</span>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <span className="text-sm text-[#e6edf3] bg-[#3fb950]/20 px-3 py-1 rounded">{item.to}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Database Tables - from vk-foundation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK Database Schema</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          We use VK&apos;s existing tables, adding user_id for multi-tenant isolation.
        </p>
        <div className="flex items-center justify-center gap-2 mb-6">
          {vkTables.map((table, i) => (
            <div key={table.name} className="flex items-center gap-2">
              <div
                className="rounded-lg p-3 text-center"
                style={{ backgroundColor: `${table.color}10` }}
              >
                <span className="text-xs font-mono" style={{ color: table.color }}>{table.name}</span>
              </div>
              {i < vkTables.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-3">
          {vkTables.map((table) => (
            <div
              key={table.name}
              className="bg-[#252525] rounded-lg p-3 border-t-2"
              style={{ borderColor: table.color }}
            >
              <div className="text-xs font-mono font-bold mb-1" style={{ color: table.color }}>
                {table.name}
              </div>
              <div className="text-xs text-[#6e7681] mb-2">{table.purpose}</div>
              <div className="text-xs font-mono text-[#8b949e]">FK: {table.key}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Decisions Grid - from key-decisions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Architectural Decisions</h2>
        <div className="space-y-4">
          {criticalDecisions.map((decision) => {
            const Icon = decision.icon;
            return (
              <div
                key={decision.title}
                className="bg-[#252525] rounded-lg p-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: `${decision.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: decision.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-md font-semibold mb-2" style={{ color: decision.color }}>
                      {decision.title}
                    </h3>
                    <p className="text-sm text-[#e6edf3] mb-3">{decision.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {decision.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-[#8b949e]">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Deployment Architecture - UPDATED Jan 17, 2026 */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Single Machine Architecture (per user)</h2>
        <div className="bg-[#252525] rounded-xl p-6">
          {/* Browser and Main App */}
          <div className="flex items-start justify-center gap-8 mb-6">
            <div className="bg-[#1e1e1e] rounded-lg p-4 w-48 text-center">
              <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
              <div className="text-xs text-[#e6edf3] font-medium">User&apos;s Browser</div>
              <div className="text-xs text-[#6e7681] mt-2">Main React App (Vercel)</div>
              <div className="text-xs text-[#6e7681]">+ iframe (My Jarvis App)</div>
            </div>
          </div>

          {/* Arrows to Fly Machine */}
          <div className="flex justify-center gap-24 mb-4">
            <div className="flex flex-col items-center">
              <div className="h-8 w-px bg-[#58a6ff]"></div>
              <span className="text-xs text-[#58a6ff]">WS :3100</span>
              <span className="text-xs text-[#6e7681]">Chat/Agent</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-8 w-px bg-[#3fb950]"></div>
              <span className="text-xs text-[#3fb950]">WS :3000</span>
              <span className="text-xs text-[#6e7681]">Vite HMR</span>
            </div>
          </div>

          {/* Fly Machine */}
          <div className="bg-[#f0883e]/10 rounded-lg p-4 border border-[#f0883e]/30">
            <div className="text-center mb-4">
              <Server className="w-6 h-6 text-[#f0883e] mx-auto mb-1" />
              <div className="text-sm text-[#f0883e] font-medium">Fly.io Machine (user123.fly.dev)</div>
              <div className="text-xs text-[#6e7681]">Auto-stop 5 min | Wake 2-3 sec</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#58a6ff]/10 rounded-lg p-3 border border-[#58a6ff]/20">
                <div className="text-xs text-[#58a6ff] font-medium mb-1">Port 3100: VK Agent</div>
                <div className="text-xs text-[#6e7681]">Rust/Axum backend</div>
                <div className="text-xs text-[#6e7681]">Claude Code executor</div>
                <div className="text-xs text-[#6e7681]">Chat WebSocket</div>
              </div>
              <div className="bg-[#3fb950]/10 rounded-lg p-3 border border-[#3fb950]/20">
                <div className="text-xs text-[#3fb950] font-medium mb-1">Port 3000: Vite Dev</div>
                <div className="text-xs text-[#6e7681]">My Jarvis App</div>
                <div className="text-xs text-[#6e7681]">HMR WebSocket</div>
                <div className="text-xs text-[#6e7681]">&lt;100ms hot reload</div>
              </div>
            </div>

            <div className="mt-4 bg-[#a78bfa]/10 rounded-lg p-3 border border-[#a78bfa]/20">
              <div className="text-xs text-[#a78bfa] font-medium mb-1">Persistent Volume</div>
              <div className="flex gap-4">
                <div className="text-xs text-[#6e7681]">/agent/ - VK workspace</div>
                <div className="text-xs text-[#6e7681]">/app/ - My Jarvis App code</div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] text-center mt-4">
          Same machine, same volume, two ports. Agent writes files → Vite HMR updates → User sees instantly.
        </p>
      </section>

      {/* Data Storage Summary - from key-decisions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Data Storage Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">VK Metadata</h3>
            <p className="text-xs text-[#8b949e] mb-2">Projects, tasks, sessions</p>
            <div className="text-xs text-[#6e7681]">→ Supabase Postgres</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Claude Memory</h3>
            <p className="text-xs text-[#8b949e] mb-2">Conversation history</p>
            <div className="text-xs text-[#6e7681]">→ Persistent Volume</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">User Content</h3>
            <p className="text-xs text-[#8b949e] mb-2">My Jarvis App files</p>
            <div className="text-xs text-[#6e7681]">→ Volume + Git backup</div>
          </div>
        </div>
      </section>
    </div>
  );
}
