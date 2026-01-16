"use client";

import { useState } from "react";
import {
  GitBranch,
  Layers,
  Code,
  Cpu,
  Users,
  Scale,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ExternalLink,
  ArrowLeft,
  Server,
  Database,
  Workflow,
  Box,
  Settings,
  Award,
} from "lucide-react";
import Link from "next/link";

type ViewId = "overview" | "architecture" | "features" | "comparison" | "recommendation";

// Platform data
const platforms = {
  vibeKanban: {
    name: "Vibe Kanban",
    tagline: "Orchestrate AI Coding Agents",
    website: "https://www.vibekanban.com/",
    github: "https://github.com/BloopAI/vibe-kanban",
    color: "#a78bfa",
    company: "BloopAI (Y Combinator backed)",
    founders: "Louis & Gabriel",
    license: "Apache 2.0",
    language: "Rust (backend) + TypeScript/React (frontend)",
    launchDate: "July 2025",
    category: "AI Agent Orchestration Platform",
  },
  claudeFlow: {
    name: "Claude Flow",
    tagline: "Leading Agent Orchestration Platform for Claude",
    website: "https://claude-flow.ruv.io/",
    github: "https://github.com/ruvnet/claude-flow",
    color: "#58a6ff",
    company: "Independent (by Reuven Cohen / ruvnet)",
    founders: "Reuven 'Ruv' Cohen",
    license: "MIT",
    language: "TypeScript/Node.js",
    launchDate: "2024",
    category: "CLI Tool + MCP Server",
  },
};

// Key differences
const keyDifferences = [
  {
    category: "Primary Purpose",
    vibeKanban: "Visual Kanban board for managing AI coding agents with task tracking and review workflows",
    claudeFlow: "CLI-based multi-agent swarm orchestration with hive-mind coordination",
    verdict: "Different tools for different use cases",
  },
  {
    category: "Architecture Type",
    vibeKanban: "Full-stack application (Rust backend + React frontend + SQLite)",
    claudeFlow: "CLI tool + MCP server (Node.js-based)",
    verdict: "VK is more complete; CF is more modular",
  },
  {
    category: "Agent Model",
    vibeKanban: "One agent per task in isolated git worktrees",
    claudeFlow: "Multi-agent swarms with queen/worker hierarchy",
    verdict: "CF more sophisticated for complex orchestration",
  },
  {
    category: "User Interface",
    vibeKanban: "Visual Kanban board in browser + VS Code extension",
    claudeFlow: "CLI commands + Web UI (optional)",
    verdict: "VK has better visual experience",
  },
  {
    category: "Git Integration",
    vibeKanban: "Built-in git worktrees, PR creation, merge handling",
    claudeFlow: "GitHub integration via MCP tools",
    verdict: "VK has superior git workflow support",
  },
  {
    category: "Backing/Support",
    vibeKanban: "Y Combinator backed startup with dedicated team",
    claudeFlow: "Solo developer passion project",
    verdict: "VK has more sustainable support model",
  },
];

// Feature comparison
const featureComparison = [
  { feature: "Visual Task Management", vibeKanban: true, claudeFlow: false },
  { feature: "Multi-Agent Swarms", vibeKanban: false, claudeFlow: true },
  { feature: "Git Worktree Isolation", vibeKanban: true, claudeFlow: false },
  { feature: "Code Review Workflow", vibeKanban: true, claudeFlow: false },
  { feature: "MCP Server Support", vibeKanban: true, claudeFlow: true },
  { feature: "WebSocket Real-time Updates", vibeKanban: true, claudeFlow: true },
  { feature: "Persistent Memory System", vibeKanban: true, claudeFlow: true },
  { feature: "VS Code Extension", vibeKanban: true, claudeFlow: false },
  { feature: "Hive-Mind Coordination", vibeKanban: false, claudeFlow: true },
  { feature: "64+ Specialized Agents", vibeKanban: false, claudeFlow: true },
  { feature: "GitHub PR Integration", vibeKanban: true, claudeFlow: true },
  { feature: "Apache 2.0 License", vibeKanban: true, claudeFlow: false },
  { feature: "Y Combinator Backed", vibeKanban: true, claudeFlow: false },
  { feature: "Can Fork/Extend Easily", vibeKanban: true, claudeFlow: true },
];

// Architecture details
const architectureDetails = {
  vibeKanban: {
    components: [
      { name: "Rust Backend", desc: "Axum web framework with SQLx for database", icon: Server },
      { name: "React Frontend", desc: "TypeScript with real-time WebSocket updates", icon: Layers },
      { name: "SQLite Database", desc: "Local-first data with db.sqlite", icon: Database },
      { name: "Git Integration", desc: "Dual git2 library + CLI for worktrees", icon: GitBranch },
      { name: "MCP Protocol", desc: "Both client and server implementation", icon: Workflow },
    ],
    dataFlow: "Git manages code state, SQLite manages workflow state",
    scalability: "Per-user isolation, parallel agent execution in separate worktrees",
  },
  claudeFlow: {
    components: [
      { name: "Node.js CLI", desc: "npm package with 140+ subcommands", icon: Code },
      { name: "MCP Server", desc: "100+ tools for swarm orchestration", icon: Server },
      { name: "SQLite Memory", desc: ".swarm/memory.db for persistence", icon: Database },
      { name: "AgentDB", desc: "96x-164x faster vector search (optional)", icon: Cpu },
      { name: "Hive-Mind System", desc: "Queen-led hierarchical coordination", icon: Users },
    ],
    dataFlow: "Swarm → Agents → Memory → LLM Providers with learning loop",
    scalability: "Up to 64 agents in coordinated swarms with various topologies",
  },
};

// Pros and Cons
const prosAndCons = {
  vibeKanban: {
    pros: [
      "Y Combinator backed with professional team",
      "Excellent visual interface for task management",
      "Superior git worktree isolation prevents conflicts",
      "Built-in code review with line-by-line diffs",
      "VS Code extension for IDE integration",
      "Apache 2.0 license allows commercial use",
      "Active community on Discord and GitHub",
      "Supports 8+ coding agents (Claude, Gemini, Codex, etc.)",
    ],
    cons: [
      "No multi-agent swarm coordination within tasks",
      "Rust backend requires Rust knowledge to extend deeply",
      "Relatively new (July 2025 launch)",
      "Limited to coding-focused agent orchestration",
      "Requires understanding of git worktrees",
    ],
  },
  claudeFlow: {
    pros: [
      "Sophisticated multi-agent swarm architecture",
      "64+ specialized agents for different tasks",
      "Hive-mind coordination with learning capabilities",
      "MIT license is highly permissive",
      "Extensive MCP tool suite (100+ tools)",
      "AgentDB provides fast vector search",
      "Active development with frequent releases",
    ],
    cons: [
      "Solo developer project - sustainability concerns",
      "CLI-focused may not suit all users",
      "Less visual feedback than Vibe Kanban",
      "Complexity can be overwhelming for beginners",
      "Documentation scattered across wiki pages",
      "Some hooks described as 'fire-and-forget'",
    ],
  },
};

// Use case recommendations
const useCases = [
  {
    scenario: "Managing daily AI-assisted development tasks",
    recommendation: "Vibe Kanban",
    reason: "Visual task tracking, code review workflow, and git integration provide excellent developer experience",
  },
  {
    scenario: "Complex multi-agent research or analysis",
    recommendation: "Claude Flow",
    reason: "Hive-mind swarms with specialized agents can tackle complex, multi-faceted problems",
  },
  {
    scenario: "Team collaboration on AI-generated code",
    recommendation: "Vibe Kanban",
    reason: "PR integration, code review, and visual board facilitate team workflows",
  },
  {
    scenario: "Building custom AI orchestration system",
    recommendation: "Either (depends on language preference)",
    reason: "VK for Rust/React stack, CF for Node.js/CLI approach",
  },
  {
    scenario: "Enterprise/production deployment",
    recommendation: "Vibe Kanban",
    reason: "YC backing provides more confidence in long-term support and stability",
  },
  {
    scenario: "Experimental AI agent research",
    recommendation: "Claude Flow",
    reason: "More experimental features, swarm topologies, and rapid iteration",
  },
];

export default function VibeKanbanVsClaudeFlowPage() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "features" as ViewId, label: "Features", icon: Settings },
    { id: "comparison" as ViewId, label: "Comparison", icon: Scale },
    { id: "recommendation" as ViewId, label: "Recommendation", icon: Award },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Back Link */}
        <Link
          href="/architecture"
          className="inline-flex items-center gap-2 text-[#6e7681] hover:text-[#e6edf3] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Architecture</span>
        </Link>

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Vibe Kanban vs Claude Flow</h1>
              <p className="text-sm text-[#6e7681]">Deep Research & Comparison Analysis</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Research Analysis • Jan 2026
          </div>
        </div>

        {/* Executive Summary Banner */}
        <div className="bg-gradient-to-r from-[#a78bfa]/10 to-[#58a6ff]/10 rounded-xl p-4 border border-[#333]">
          <p className="text-lg text-[#e6edf3] text-center font-medium">
            Two different tools for AI agent orchestration with distinct philosophies:
          </p>
          <div className="flex justify-center gap-8 mt-3">
            <div className="text-center">
              <span className="text-[#a78bfa] font-semibold">Vibe Kanban</span>
              <p className="text-xs text-[#6e7681]">Visual Task Management</p>
            </div>
            <div className="text-[#6e7681]">vs</div>
            <div className="text-center">
              <span className="text-[#58a6ff] font-semibold">Claude Flow</span>
              <p className="text-xs text-[#6e7681]">Swarm Orchestration</p>
            </div>
          </div>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit flex-wrap">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Overview View */}
        {activeView === "overview" && (
          <div className="space-y-6">
            {/* Platform Cards */}
            <div className="grid grid-cols-2 gap-6">
              {/* Vibe Kanban Card */}
              <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#a78bfa]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center">
                    <Box className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#e6edf3]">{platforms.vibeKanban.name}</h2>
                    <p className="text-xs text-[#a78bfa]">{platforms.vibeKanban.tagline}</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Company</span>
                    <span className="text-[#e6edf3]">{platforms.vibeKanban.company}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Founders</span>
                    <span className="text-[#e6edf3]">{platforms.vibeKanban.founders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">License</span>
                    <span className="text-[#3fb950]">{platforms.vibeKanban.license}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Tech Stack</span>
                    <span className="text-[#e6edf3] text-xs">{platforms.vibeKanban.language}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Category</span>
                    <span className="text-[#a78bfa]">{platforms.vibeKanban.category}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <a
                    href={platforms.vibeKanban.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#a78bfa]/20 text-[#a78bfa] py-2 rounded-lg text-sm hover:bg-[#a78bfa]/30 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Website
                  </a>
                  <a
                    href={platforms.vibeKanban.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#252525] text-[#e6edf3] py-2 rounded-lg text-sm hover:bg-[#333] transition-colors"
                  >
                    <GitBranch className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>

              {/* Claude Flow Card */}
              <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#58a6ff]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
                    <Workflow className="w-6 h-6 text-[#58a6ff]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#e6edf3]">{platforms.claudeFlow.name}</h2>
                    <p className="text-xs text-[#58a6ff]">{platforms.claudeFlow.tagline}</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Company</span>
                    <span className="text-[#e6edf3]">{platforms.claudeFlow.company}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Founders</span>
                    <span className="text-[#e6edf3]">{platforms.claudeFlow.founders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">License</span>
                    <span className="text-[#3fb950]">{platforms.claudeFlow.license}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Tech Stack</span>
                    <span className="text-[#e6edf3] text-xs">{platforms.claudeFlow.language}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Category</span>
                    <span className="text-[#58a6ff]">{platforms.claudeFlow.category}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <a
                    href={platforms.claudeFlow.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#58a6ff]/20 text-[#58a6ff] py-2 rounded-lg text-sm hover:bg-[#58a6ff]/30 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Website
                  </a>
                  <a
                    href={platforms.claudeFlow.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#252525] text-[#e6edf3] py-2 rounded-lg text-sm hover:bg-[#333] transition-colors"
                  >
                    <GitBranch className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Key Questions Answered */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Questions Answered</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Are these the same category of tool?</h3>
                  <p className="text-xs text-[#8b949e]">
                    <strong className="text-[#e6edf3]">No.</strong> Vibe Kanban is a visual task management board for AI agents.
                    Claude Flow is a CLI-based swarm orchestration platform. They solve different problems.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which one can we fork/extend?</h3>
                  <p className="text-xs text-[#8b949e]">
                    <strong className="text-[#e6edf3]">Both.</strong> Vibe Kanban is Apache 2.0 (Rust/React).
                    Claude Flow is MIT (Node.js). Both allow commercial use and modification.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which supports multi-agent better?</h3>
                  <p className="text-xs text-[#8b949e]">
                    <strong className="text-[#e6edf3]">Claude Flow.</strong> It has sophisticated hive-mind swarms with 64+ agents.
                    Vibe Kanban runs agents in parallel but they don&apos;t coordinate with each other.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which is more actively maintained?</h3>
                  <p className="text-xs text-[#8b949e]">
                    <strong className="text-[#e6edf3]">Both are active.</strong> Vibe Kanban has YC backing and a team.
                    Claude Flow has rapid solo development with frequent releases.
                  </p>
                </div>
              </div>
            </section>

            {/* Quick Comparison */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">At a Glance</h2>
              <div className="space-y-3">
                {keyDifferences.slice(0, 4).map((diff) => (
                  <div key={diff.category} className="grid grid-cols-4 gap-4 items-center text-sm">
                    <div className="text-[#6e7681] font-medium">{diff.category}</div>
                    <div className="text-[#a78bfa] bg-[#a78bfa]/10 rounded-lg p-2 text-xs">{diff.vibeKanban}</div>
                    <div className="text-[#58a6ff] bg-[#58a6ff]/10 rounded-lg p-2 text-xs">{diff.claudeFlow}</div>
                    <div className="text-[#8b949e] italic text-xs">{diff.verdict}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Architecture View */}
        {activeView === "architecture" && (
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
        )}

        {/* Features View */}
        {activeView === "features" && (
          <div className="space-y-6">
            {/* Feature Matrix */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Feature Comparison Matrix</h2>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4 text-sm font-medium text-[#6e7681] pb-2 border-b border-[#333]">
                  <div>Feature</div>
                  <div className="text-center text-[#a78bfa]">Vibe Kanban</div>
                  <div className="text-center text-[#58a6ff]">Claude Flow</div>
                </div>
                {featureComparison.map((item) => (
                  <div key={item.feature} className="grid grid-cols-3 gap-4 text-sm py-2 border-b border-[#252525]">
                    <div className="text-[#e6edf3]">{item.feature}</div>
                    <div className="text-center">
                      {item.vibeKanban ? (
                        <CheckCircle className="w-5 h-5 text-[#3fb950] mx-auto" />
                      ) : (
                        <XCircle className="w-5 h-5 text-[#f85149] mx-auto" />
                      )}
                    </div>
                    <div className="text-center">
                      {item.claudeFlow ? (
                        <CheckCircle className="w-5 h-5 text-[#3fb950] mx-auto" />
                      ) : (
                        <XCircle className="w-5 h-5 text-[#f85149] mx-auto" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pros and Cons */}
            <div className="grid grid-cols-2 gap-6">
              {/* Vibe Kanban Pros/Cons */}
              <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#a78bfa]">
                <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Vibe Kanban</h2>

                <div className="mb-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Pros
                  </h3>
                  <ul className="space-y-1">
                    {prosAndCons.vibeKanban.pros.map((pro, i) => (
                      <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                        <span className="text-[#3fb950]">+</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-[#f85149] mb-2 flex items-center gap-2">
                    <XCircle className="w-4 h-4" /> Cons
                  </h3>
                  <ul className="space-y-1">
                    {prosAndCons.vibeKanban.cons.map((con, i) => (
                      <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                        <span className="text-[#f85149]">-</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Claude Flow Pros/Cons */}
              <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#58a6ff]">
                <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Claude Flow</h2>

                <div className="mb-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Pros
                  </h3>
                  <ul className="space-y-1">
                    {prosAndCons.claudeFlow.pros.map((pro, i) => (
                      <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                        <span className="text-[#3fb950]">+</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-[#f85149] mb-2 flex items-center gap-2">
                    <XCircle className="w-4 h-4" /> Cons
                  </h3>
                  <ul className="space-y-1">
                    {prosAndCons.claudeFlow.cons.map((con, i) => (
                      <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                        <span className="text-[#f85149]">-</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Comparison View */}
        {activeView === "comparison" && (
          <div className="space-y-6">
            {/* Key Differences Table */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Differences Analysis</h2>
              <div className="space-y-4">
                {keyDifferences.map((diff) => (
                  <div key={diff.category} className="bg-[#252525] rounded-lg p-4">
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-3">{diff.category}</h3>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="bg-[#a78bfa]/10 rounded-lg p-3 border-l-2 border-[#a78bfa]">
                        <div className="text-xs text-[#a78bfa] font-medium mb-1">Vibe Kanban</div>
                        <div className="text-xs text-[#8b949e]">{diff.vibeKanban}</div>
                      </div>
                      <div className="bg-[#58a6ff]/10 rounded-lg p-3 border-l-2 border-[#58a6ff]">
                        <div className="text-xs text-[#58a6ff] font-medium mb-1">Claude Flow</div>
                        <div className="text-xs text-[#8b949e]">{diff.claudeFlow}</div>
                      </div>
                    </div>
                    <div className="text-xs text-[#f0883e] italic flex items-center gap-2">
                      <AlertTriangle className="w-3 h-3" />
                      {diff.verdict}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Use Case Matrix */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Use Case Recommendations</h2>
              <div className="space-y-3">
                {useCases.map((useCase, i) => (
                  <div key={i} className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{useCase.scenario}</h3>
                      <p className="text-xs text-[#6e7681]">{useCase.reason}</p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        useCase.recommendation === "Vibe Kanban"
                          ? "bg-[#a78bfa]/20 text-[#a78bfa]"
                          : useCase.recommendation === "Claude Flow"
                          ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                          : "bg-[#f0883e]/20 text-[#f0883e]"
                      }`}
                    >
                      {useCase.recommendation}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Recommendation View */}
        {activeView === "recommendation" && (
          <div className="space-y-6">
            {/* Final Recommendation */}
            <section className="bg-gradient-to-r from-[#a78bfa]/20 to-[#3fb950]/20 rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-[#3fb950]" />
                <h2 className="text-xl font-bold text-[#e6edf3]">Recommendation for My Jarvis</h2>
              </div>

              <div className="bg-[#1e1e1e] rounded-xl p-6 mb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-[#a78bfa]/20 flex items-center justify-center">
                    <Box className="w-8 h-8 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#a78bfa]">Vibe Kanban</h3>
                    <p className="text-sm text-[#8b949e]">Recommended as the foundation for My Jarvis</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#252525] rounded-lg p-4">
                    <h4 className="text-sm font-medium text-[#3fb950] mb-2">Why Vibe Kanban?</h4>
                    <ul className="space-y-2 text-xs text-[#8b949e]">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">Y Combinator backing</strong> provides confidence in long-term sustainability and support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">Visual task management</strong> aligns with My Jarvis&apos;s goal of helping users manage AI-assisted work</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">Git worktree isolation</strong> provides clean separation of work - critical for multi-task scenarios</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">Apache 2.0 license</strong> allows commercial use and modification without restrictions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">Full-stack solution</strong> (Rust backend + React frontend) provides a complete codebase to build upon</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                        <span><strong className="text-[#e6edf3]">MCP integration</strong> already built in - can expose My Jarvis as an MCP server</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[#252525] rounded-lg p-4">
                    <h4 className="text-sm font-medium text-[#f0883e] mb-2">Considerations</h4>
                    <ul className="space-y-2 text-xs text-[#8b949e]">
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                        <span>Rust backend requires learning Rust to extend deeply, though React frontend is more accessible</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                        <span>No built-in multi-agent swarm coordination - agents work independently</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                        <span>May need to add Claude Flow concepts later if swarm coordination becomes needed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* What about Claude Flow? */}
              <div className="bg-[#1e1e1e] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#58a6ff] mb-3">What About Claude Flow?</h3>
                <p className="text-sm text-[#8b949e] mb-4">
                  Claude Flow is impressive technology, but better suited for different use cases:
                </p>
                <ul className="space-y-2 text-xs text-[#8b949e]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#58a6ff]">-</span>
                    <span>Consider it for <strong className="text-[#e6edf3]">research projects</strong> requiring complex multi-agent coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#58a6ff]">-</span>
                    <span>Could be added as an <strong className="text-[#e6edf3]">optional MCP server</strong> for advanced swarm features later</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#58a6ff]">-</span>
                    <span>Solo developer project means <strong className="text-[#e6edf3]">sustainability risk</strong> for a core dependency</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Implementation Path */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Suggested Implementation Path</h2>
              <div className="space-y-4">
                {[
                  {
                    phase: "Phase 1",
                    title: "Study Vibe Kanban Architecture",
                    tasks: ["Clone and run Vibe Kanban locally", "Understand Rust backend patterns", "Map React frontend components to My Jarvis needs"],
                    color: "#58a6ff",
                  },
                  {
                    phase: "Phase 2",
                    title: "Integrate Core Components",
                    tasks: ["Extract git worktree management code", "Adapt task tracking system", "Implement WebSocket real-time updates"],
                    color: "#3fb950",
                  },
                  {
                    phase: "Phase 3",
                    title: "Customize for My Jarvis",
                    tasks: ["Add voice integration layer", "Build Supabase auth integration", "Implement user-specific agent deployment"],
                    color: "#a78bfa",
                  },
                  {
                    phase: "Phase 4",
                    title: "Consider Claude Flow Integration",
                    tasks: ["Evaluate if swarm features needed", "Add as optional MCP server", "Keep architecture flexible for future needs"],
                    color: "#f0883e",
                  },
                ].map((phase, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className="w-24 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
                    >
                      {phase.phase}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-[#e6edf3] mb-2">{phase.title}</h4>
                      <ul className="space-y-1">
                        {phase.tasks.map((task, j) => (
                          <li key={j} className="text-xs text-[#6e7681] flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: phase.color }} />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Sources */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Research Sources</h2>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <h3 className="text-[#a78bfa] font-medium mb-2">Vibe Kanban</h3>
                  <ul className="space-y-1 text-[#6e7681]">
                    <li><a href="https://www.vibekanban.com/" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Official Website</a></li>
                    <li><a href="https://github.com/BloopAI/vibe-kanban" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
                    <li><a href="https://www.vibekanban.com/docs" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Documentation</a></li>
                    <li><a href="https://www.ycombinator.com/companies/vibe-kanban" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Y Combinator Page</a></li>
                    <li><a href="https://news.ycombinator.com/item?id=44533004" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Hacker News Discussion</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-[#58a6ff] font-medium mb-2">Claude Flow</h3>
                  <ul className="space-y-1 text-[#6e7681]">
                    <li><a href="https://claude-flow.ruv.io/" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Official Website</a></li>
                    <li><a href="https://github.com/ruvnet/claude-flow" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
                    <li><a href="https://github.com/ruvnet/claude-flow/wiki" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Wiki Documentation</a></li>
                    <li><a href="https://www.npmjs.com/package/claude-flow" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">npm Package</a></li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
