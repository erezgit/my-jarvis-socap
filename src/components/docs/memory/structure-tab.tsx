"use client";

import { Zap, Calendar, CheckCircle2, GitBranch, Layers, Server } from "lucide-react";

const architectureDecisions = [
  {
    date: "Jan 30, 2026",
    title: "WebSocket Message Type Preservation",
    rationale: "Vite HMR sends TEXT frames (JSON). Node.js ws library receives as Buffer. Sending Buffer = BINARY frame. Browser gets Blob, can't JSON.parse.",
    outcome: "vite-proxy-handler.ts checks isBinary param, converts Buffer→string for text messages. Pattern: data.toString() for text, raw data for binary.",
    color: "#f59e0b"
  },
  {
    date: "Jan 21, 2026",
    title: "Jarvis skill 5-step session start",
    rationale: "Session start was inconsistent. Need clear procedure: read memory, read system overview, find current phase, recommend next steps, discuss.",
    outcome: "SKILL.md updated with 5 steps. Jarvis now reads Memory → System Overview → Roadmap → Current Phase → Recommends next action.",
    color: "#ec4899"
  },
  {
    date: "Jan 21, 2026",
    title: "Roadmap phases reordered (8/9 swap)",
    rationale: "Phase 8 file was 'Direct Mode Agent Dispatch' but roadmap had 'Voice Message Integration'. Files and roadmap must match.",
    outcome: "Phase 8 = Direct Mode Agent Dispatch (completed), Phase 9 = Voice Message Integration (planned).",
    color: "#a78bfa"
  },
  {
    date: "Jan 21, 2026",
    title: "Memory lives in React, not markdown",
    rationale: "Structured React components > flat text. Three layers: Narrative (story), Structure (decisions), Reference (facts). VK database has session history - no need to duplicate.",
    outcome: "Created Memory page with architecture diagram and three tabs. Deleted memory skill folder. Updated CLAUDE.md with Update Memory procedure.",
    color: "#f472b6"
  },
  {
    date: "Jan 21, 2026",
    title: "Cargo-chef for Fly.io builds",
    rationale: "Rust compilation took 40+ minutes. cargo-chef caches compiled dependencies separately from our code.",
    outcome: "Four-stage Dockerfile: install cargo-chef → create recipe → compile deps → build code. Rebuilds now 2-4 minutes.",
    color: "#58a6ff"
  },
  {
    date: "Jan 20, 2026",
    title: "Skip_Worktree for Jarvis Mode",
    rationale: "Jarvis is chat-centric. Users don't need git branches for each conversation. Single workspace pointing to /data/app is simpler.",
    outcome: "Backend detects branch='main' → uses /data/app directly. No worktree overhead.",
    color: "#3fb950"
  },
  {
    date: "Jan 19, 2026",
    title: "All Agents Use Direct Mode Only",
    rationale: "my-jarvis/ folder is gitignored from jarvis repo. Worktrees only contain tracked files. Agents need access to gitignored folders.",
    outcome: "Agents work via absolute paths to main repo, ignoring VK worktrees.",
    color: "#f0883e"
  },
  {
    date: "Jan 17, 2026",
    title: "Fork VK Instead of Building from Scratch",
    rationale: "VK has the hard problems solved: streaming, session management, agent lifecycle. Building from scratch would take months.",
    outcome: "my-jarvis-web-vk + my-jarvis-agent-vk forks deployed to Vercel + Fly.io",
    color: "#a78bfa"
  },
  {
    date: "Jan 14, 2026",
    title: "30-Second Orchestrator Rule",
    rationale: "Jarvis is an orchestrator with workers. If work takes > 30 seconds, I'm doing execution instead of coordination.",
    outcome: "Clear boundary: dispatch agents for execution, stay for discussion/planning.",
    color: "#f85149"
  },
  {
    date: "Jan 11, 2026",
    title: "Two-Piece Architecture: Supabase + VK",
    rationale: "Authentication/user management separate from agent runtime. Each user gets their own VK instance.",
    outcome: "Supabase Auth Gate → get-user-instance edge function → user's Fly.io VK",
    color: "#6e7681"
  },
];

const systemArchitecture = [
  {
    layer: "Frontend",
    components: ["my-jarvis-web-vk (Vercel)", "React + TypeScript", "Jarvis Mode UI"],
    color: "#58a6ff"
  },
  {
    layer: "Backend",
    components: ["my-jarvis-agent-vk (Fly.io)", "Rust + Axum", "Container orchestration"],
    color: "#3fb950"
  },
  {
    layer: "Auth",
    components: ["Supabase", "Edge functions", "User → Instance mapping"],
    color: "#f0883e"
  },
  {
    layer: "Local Dev",
    components: ["my-jarvis-app (localhost:3200)", "Dashboard & Memory", "Ticket tracking"],
    color: "#a78bfa"
  },
];

export default function StructureTab() {
  return (
    <div className="space-y-6">
      {/* System Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Layers className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">System Architecture</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {systemArchitecture.map((layer, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4" style={{ borderColor: layer.color }}>
              <h3 className="text-sm font-medium mb-2" style={{ color: layer.color }}>{layer.layer}</h3>
              <div className="space-y-1">
                {layer.components.map((comp, j) => (
                  <div key={j} className="text-xs text-[#8b949e] font-mono">{comp}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <GitBranch className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Data Flow</h2>
        </div>

        <div className="bg-[#252525] rounded-lg p-4">
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#58a6ff]">User</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#f0883e]">Supabase Auth</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#3fb950]">Edge Function</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#a78bfa]">fly_app_url</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#58a6ff]">Chat Message</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#3fb950]">WebSocket</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#f0883e]">Axum Backend</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#a78bfa]">Claude API</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#58a6ff]">Agent Dispatch</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#3fb950]">MCP Tools</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#f0883e]">VK Session</span>
              <span className="text-[#6e7681]">→</span>
              <span className="text-[#a78bfa]">Worker Agent</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Architecture Decisions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Key Architecture Decisions</h2>
        </div>

        <div className="space-y-4">
          {architectureDecisions.map((decision, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4" style={{ borderColor: decision.color }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-2 text-xs text-[#6e7681]">
                  <Calendar className="w-3 h-3" />
                  {decision.date}
                </div>
                <span className="text-sm font-medium" style={{ color: decision.color }}>
                  {decision.title}
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="text-xs text-[#6e7681] mb-1">Rationale</div>
                  <div className="text-sm text-[#8b949e]">{decision.rationale}</div>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#3fb950] mb-1">Outcome</div>
                    <div className="text-sm text-[#e6edf3]">{decision.outcome}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Server className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Key Files by Feature</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Jarvis Mode (Frontend)</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>WorkspaceContext.tsx</div>
              <div>useAutoCreateJarvisWorkspace.ts</div>
              <div>WorkspacesLayout.tsx</div>
              <div>JarvisNavbar.tsx</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Skip_Worktree (Backend)</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>container.rs - Main logic</div>
              <div>tasks.rs - API endpoint</div>
              <div>task_attempts.rs - Processing</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Memory System</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>memory/index.tsx - Hub</div>
              <div>memory/narrative-tab.tsx</div>
              <div>memory/structure-tab.tsx</div>
              <div>memory/reference-tab.tsx</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">VK Database</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>sessions - conversation sessions</div>
              <div>workspaces - workspace containers</div>
              <div>coding_agent_turns - prompts/summaries</div>
              <div>execution_processes - agent runs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Last updated: January 30, 2026 - WebSocket message type preservation decision (HMR fix)
      </div>
    </div>
  );
}
