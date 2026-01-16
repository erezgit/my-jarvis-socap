"use client";

import {
  Check,
  X,
  Scale,
  Server,
  Database,
  Users,
  Bot,
  GitBranch,
  Layout,
  ArrowRight,
  Trophy,
  AlertTriangle,
  Zap,
  Cloud,
  MessageSquare,
  Globe,
} from "lucide-react";

// Comparison data inline since it's specific to this comparison
const architectureComparison = [
  {
    aspect: "Backend",
    vk: { text: "Rust + Axum (high performance)", color: "#f0883e" },
    agentrooms: { text: "Deno + TypeScript", color: "#8b5cf6" },
    winner: "vk",
    reason: "Rust provides memory safety + zero-cost abstractions for performance",
  },
  {
    aspect: "Frontend",
    vk: { text: "React + Vite (standard tooling)", color: "#3fb950" },
    agentrooms: { text: "React + Electron (desktop-first)", color: "#8b5cf6" },
    winner: "tie",
    reason: "Both use React; VK is web-native, Agentrooms is desktop-native",
  },
  {
    aspect: "Database",
    vk: { text: "SQLite with full schema", color: "#58a6ff" },
    agentrooms: { text: "No persistent DB (file-based)", color: "#8b5cf6" },
    winner: "vk",
    reason: "VK has proper data modeling; Agentrooms uses file coordination",
  },
  {
    aspect: "Agent Isolation",
    vk: { text: "Git worktrees per agent", color: "#a78bfa" },
    agentrooms: { text: "Separate directories per agent", color: "#8b5cf6" },
    winner: "vk",
    reason: "Worktrees provide real git isolation + branch management",
  },
  {
    aspect: "Real-time Streaming",
    vk: { text: "WebSocket with full event system", color: "#f0883e" },
    agentrooms: { text: "HTTP polling + basic events", color: "#8b5cf6" },
    winner: "vk",
    reason: "VK has production-grade streaming with typed events",
  },
];

const orchestrationComparison = [
  {
    aspect: "Agent Dispatch",
    vk: { text: "REST API + MCP tool", benefit: "Programmable, scriptable" },
    agentrooms: { text: "@mentions in chat", benefit: "Intuitive for users" },
  },
  {
    aspect: "Follow-up",
    vk: { text: "Session follow-up API", benefit: "Multi-turn conversations" },
    agentrooms: { text: "New request each time", benefit: "Simpler model" },
  },
  {
    aspect: "Coordination",
    vk: { text: "Single orchestrator pattern", benefit: "Centralized control" },
    agentrooms: { text: "Hub-and-spoke HTTP", benefit: "Distributed agents" },
  },
  {
    aspect: "Remote Agents",
    vk: { text: "Not supported (local only)", benefit: "Simpler deployment" },
    agentrooms: { text: "Full remote support", benefit: "Multi-machine setup" },
  },
];

const featureMatrix = [
  { feature: "Multi-executor support (Claude, Codex, Gemini)", vk: true, agentrooms: false },
  { feature: "Git worktree isolation", vk: true, agentrooms: false },
  { feature: "SQLite persistent storage", vk: true, agentrooms: false },
  { feature: "WebSocket real-time streaming", vk: true, agentrooms: false },
  { feature: "Session follow-up API", vk: true, agentrooms: false },
  { feature: "Cross-platform desktop app", vk: true, agentrooms: true },
  { feature: "Production-ready (used by companies)", vk: true, agentrooms: false },
  { feature: "@mentions agent routing", vk: false, agentrooms: true },
  { feature: "Remote agent support", vk: false, agentrooms: true },
  { feature: "No API key needed", vk: false, agentrooms: true },
  { feature: "Visual agent configuration UI", vk: true, agentrooms: true },
  { feature: "Full code available (open source)", vk: true, agentrooms: true },
];

const stabilityComparison = {
  vk: {
    stars: "3,500+",
    commits: "2,000+",
    age: "18+ months",
    maintainer: "Company (Bloop)",
    activity: "Very Active",
    releases: "Regular",
    testCoverage: "Comprehensive",
    issues: "Well-managed",
    productionUse: "Yes (enterprise)",
  },
  agentrooms: {
    stars: "737",
    commits: "541",
    age: "6 months",
    maintainer: "Solo developer",
    activity: "Active",
    releases: "7 releases",
    testCoverage: "Unknown",
    issues: "13 open",
    productionUse: "Unknown",
  },
};

const recommendation = {
  verdict: "Vibe Kanban",
  confidence: "9/10",
  reasons: [
    "Battle-tested Rust backend with production-grade architecture",
    "Full SQLite schema for data persistence and recovery",
    "Git worktree isolation - agents can't corrupt each other's work",
    "Session follow-up API - enables Jarvis orchestration pattern",
    "Multi-executor support - not locked to Claude only",
    "Active development by funded company (not solo developer)",
  ],
  agentroomsStrengths: [
    "Remote agent support - unique capability for distributed setups",
    "@mentions syntax - intuitive for chat-based interaction",
    "No separate API key - uses Claude CLI auth seamlessly",
    "Visual agent configuration - easy add/remove agents",
  ],
  whenToChooseAgentrooms: [
    "Need to coordinate agents across multiple physical machines",
    "Team members prefer desktop app over web interface",
    "Want simple @agent-name routing without REST APIs",
    "Already using Claude CLI extensively",
  ],
  whenToChooseVK: [
    "Need production-grade reliability (enterprise use)",
    "Want git worktree isolation for agent safety",
    "Building on top of the foundation (like My Jarvis)",
    "Need session follow-up for orchestrator patterns",
    "Want multi-executor flexibility (Claude, Codex, etc.)",
  ],
};

export default function VkVsAgentroomsTab() {
  const vkFeatureCount = featureMatrix.filter(f => f.vk).length;
  const arFeatureCount = featureMatrix.filter(f => f.agentrooms).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#f0883e]/20 to-[#8b5cf6]/20 rounded-xl p-6 border border-[#333]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Scale className="w-8 h-8 text-[#f59e0b]" />
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">VK vs Agentrooms Comparison</h2>
              <p className="text-sm text-[#8b949e]">Deep analysis of orchestration platforms for My Jarvis</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-[#6e7681]">Analysis Date</div>
            <div className="text-sm text-[#e6edf3]">January 16, 2026</div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#f0883e]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-[#f0883e]/20">
              <Bot className="w-5 h-5 text-[#f0883e]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#f0883e]">Vibe Kanban</h3>
              <p className="text-xs text-[#6e7681]">by Bloop (Company)</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.vk.stars}</div>
              <div className="text-xs text-[#6e7681]">Stars</div>
            </div>
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.vk.commits}</div>
              <div className="text-xs text-[#6e7681]">Commits</div>
            </div>
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.vk.age}</div>
              <div className="text-xs text-[#6e7681]">Age</div>
            </div>
          </div>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#8b5cf6]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-[#8b5cf6]/20">
              <MessageSquare className="w-5 h-5 text-[#8b5cf6]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#8b5cf6]">Agentrooms</h3>
              <p className="text-xs text-[#6e7681]">by Bary Huang (Solo)</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.agentrooms.stars}</div>
              <div className="text-xs text-[#6e7681]">Stars</div>
            </div>
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.agentrooms.commits}</div>
              <div className="text-xs text-[#6e7681]">Commits</div>
            </div>
            <div className="bg-[#252525] rounded p-2">
              <div className="text-lg font-bold text-[#e6edf3]">{stabilityComparison.agentrooms.age}</div>
              <div className="text-xs text-[#6e7681]">Age</div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#58a6ff]" />
          Architecture Comparison
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium w-1/4">Aspect</th>
                <th className="text-left py-3 px-2 text-[#f0883e] font-medium w-1/4">Vibe Kanban</th>
                <th className="text-left py-3 px-2 text-[#8b5cf6] font-medium w-1/4">Agentrooms</th>
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium w-1/4">Winner & Why</th>
              </tr>
            </thead>
            <tbody>
              {architectureComparison.map((row, idx) => (
                <tr key={idx} className="border-b border-[#252525] hover:bg-[#252525]/50 transition-colors">
                  <td className="py-3 px-2 text-[#e6edf3] font-medium">{row.aspect}</td>
                  <td className="py-3 px-2">
                    <span style={{ color: row.vk.color }}>{row.vk.text}</span>
                  </td>
                  <td className="py-3 px-2">
                    <span style={{ color: row.agentrooms.color }}>{row.agentrooms.text}</span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      {row.winner === "vk" && <Trophy className="w-4 h-4 text-[#f0883e]" />}
                      {row.winner === "agentrooms" && <Trophy className="w-4 h-4 text-[#8b5cf6]" />}
                      {row.winner === "tie" && <Scale className="w-4 h-4 text-[#6e7681]" />}
                      <span className="text-xs text-[#8b949e]">{row.reason}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Architecture Diagrams Side by Side */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-[#1e1e1e] rounded-xl p-6">
          <h4 className="text-sm font-semibold text-[#f0883e] mb-4 text-center">VK Architecture</h4>
          <div className="space-y-2 text-xs font-mono">
            <div className="bg-[#252525] p-2 rounded text-center text-[#3fb950]">React + Vite (Frontend)</div>
            <div className="text-center text-[#6e7681]">↓ REST + WebSocket</div>
            <div className="bg-[#252525] p-2 rounded text-center text-[#f0883e]">Rust + Axum (API Server)</div>
            <div className="text-center text-[#6e7681]">↓ SQL</div>
            <div className="bg-[#252525] p-2 rounded text-center text-[#58a6ff]">SQLite (Database)</div>
            <div className="text-center text-[#6e7681]">↓ Executors</div>
            <div className="bg-[#252525] p-2 rounded text-center text-[#a78bfa]">Git Worktrees (Isolation)</div>
            <div className="text-center text-[#6e7681]">↓ CLI</div>
            <div className="grid grid-cols-3 gap-1">
              <div className="bg-[#1a1a1a] p-1 rounded text-center text-[#3fb950] text-[10px]">Claude</div>
              <div className="bg-[#1a1a1a] p-1 rounded text-center text-[#58a6ff] text-[10px]">Codex</div>
              <div className="bg-[#1a1a1a] p-1 rounded text-center text-[#a78bfa] text-[10px]">Gemini</div>
            </div>
          </div>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-6">
          <h4 className="text-sm font-semibold text-[#8b5cf6] mb-4 text-center">Agentrooms Architecture</h4>
          <div className="space-y-2 text-xs font-mono">
            <div className="bg-[#252525] p-2 rounded text-center text-[#8b5cf6]">Electron App (Desktop)</div>
            <div className="text-center text-[#6e7681]">↓ HTTP</div>
            <div className="bg-[#252525] p-2 rounded text-center text-[#f59e0b]">Deno Orchestrator (:8080)</div>
            <div className="text-center text-[#6e7681]">↓ HTTP (file-based deps)</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#252525] p-2 rounded text-center">
                <div className="text-[#3fb950]">Local Agents</div>
                <div className="text-[#6e7681]">:8081, :8082</div>
              </div>
              <div className="bg-[#252525] p-2 rounded text-center">
                <div className="text-[#f59e0b]">Remote Agents</div>
                <div className="text-[#6e7681]">any host:port</div>
              </div>
            </div>
            <div className="text-center text-[#6e7681]">↓ Claude CLI</div>
            <div className="bg-[#1a1a1a] p-2 rounded text-center text-[#8b5cf6]">Claude Code (only)</div>
          </div>
        </div>
      </section>

      {/* Feature Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layout className="w-5 h-5 text-[#3fb950]" />
          Feature Matrix
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium">Feature</th>
                <th className="text-center py-3 px-2 text-[#f0883e] font-medium w-24">VK</th>
                <th className="text-center py-3 px-2 text-[#8b5cf6] font-medium w-24">Agentrooms</th>
              </tr>
            </thead>
            <tbody>
              {featureMatrix.map((row, idx) => (
                <tr key={idx} className="border-b border-[#252525] hover:bg-[#252525]/50 transition-colors">
                  <td className="py-2 px-2 text-[#e6edf3]">{row.feature}</td>
                  <td className="text-center py-2 px-2">
                    {row.vk ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-2 px-2">
                    {row.agentrooms ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Feature Summary */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#f0883e]">
            <div className="text-3xl font-bold text-[#f0883e]">{vkFeatureCount}</div>
            <div className="text-sm text-[#6e7681]">Vibe Kanban</div>
            <div className="text-xs text-[#8b949e]">of {featureMatrix.length} features</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#8b5cf6]">
            <div className="text-3xl font-bold text-[#8b5cf6]">{arFeatureCount}</div>
            <div className="text-sm text-[#6e7681]">Agentrooms</div>
            <div className="text-xs text-[#8b949e]">of {featureMatrix.length} features</div>
          </div>
        </div>
      </section>

      {/* Orchestration Models */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Bot className="w-5 h-5 text-[#a78bfa]" />
          Orchestration Model Comparison
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {orchestrationComparison.map((item, idx) => (
            <div key={idx} className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#e6edf3] mb-3">{item.aspect}</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#f0883e] mt-1.5" />
                  <div>
                    <div className="text-xs text-[#f0883e]">VK: {item.vk.text}</div>
                    <div className="text-xs text-[#6e7681]">{item.vk.benefit}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#8b5cf6] mt-1.5" />
                  <div>
                    <div className="text-xs text-[#8b5cf6]">AR: {item.agentrooms.text}</div>
                    <div className="text-xs text-[#6e7681]">{item.agentrooms.benefit}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stability & Maturity */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f59e0b]" />
          Stability & Maturity Analysis
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-[#f0883e] mb-3">Vibe Kanban</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Maintainer</span>
                <span className="text-[#3fb950]">{stabilityComparison.vk.maintainer}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Activity Level</span>
                <span className="text-[#3fb950]">{stabilityComparison.vk.activity}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Test Coverage</span>
                <span className="text-[#3fb950]">{stabilityComparison.vk.testCoverage}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Production Use</span>
                <span className="text-[#3fb950]">{stabilityComparison.vk.productionUse}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Issue Management</span>
                <span className="text-[#3fb950]">{stabilityComparison.vk.issues}</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-3">Agentrooms</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Maintainer</span>
                <span className="text-[#f59e0b]">{stabilityComparison.agentrooms.maintainer}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Activity Level</span>
                <span className="text-[#3fb950]">{stabilityComparison.agentrooms.activity}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Test Coverage</span>
                <span className="text-[#f59e0b]">{stabilityComparison.agentrooms.testCoverage}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Production Use</span>
                <span className="text-[#f59e0b]">{stabilityComparison.agentrooms.productionUse}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#8b949e]">Open Issues</span>
                <span className="text-[#f59e0b]">{stabilityComparison.agentrooms.issues}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendation */}
      <section className="bg-gradient-to-r from-[#3fb950]/10 to-[#58a6ff]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 rounded-lg bg-[#3fb950]/20">
            <Trophy className="w-6 h-6 text-[#3fb950]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#3fb950]">Recommendation: {recommendation.verdict}</h3>
            <div className="text-sm text-[#8b949e]">Confidence: {recommendation.confidence}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Why VK for My Jarvis:</h4>
            <ul className="space-y-1">
              {recommendation.reasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs">
                  <Check className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                  <span className="text-[#8b949e]">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Agentrooms Unique Strengths:</h4>
            <ul className="space-y-1">
              {recommendation.agentroomsStrengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs">
                  <Zap className="w-4 h-4 text-[#8b5cf6] mt-0.5 flex-shrink-0" />
                  <span className="text-[#8b949e]">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">When to Choose Each</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
            <h4 className="text-sm font-medium text-[#f0883e] mb-3">Choose VK When:</h4>
            <ul className="space-y-2">
              {recommendation.whenToChooseVK.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs">
                  <Check className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                  <span className="text-[#8b949e]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#8b5cf6]">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-3">Choose Agentrooms When:</h4>
            <ul className="space-y-2">
              {recommendation.whenToChooseAgentrooms.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs">
                  <Cloud className="w-4 h-4 text-[#8b5cf6] mt-0.5 flex-shrink-0" />
                  <span className="text-[#8b949e]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final Verdict */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 text-center">
        <h3 className="text-xl font-bold text-[#e6edf3] mb-2">Final Verdict</h3>
        <p className="text-sm text-[#8b949e] mb-4 max-w-2xl mx-auto">
          <strong className="text-[#f0883e]">Vibe Kanban is the right choice</strong> for My Jarvis.
          Its production-grade Rust backend, SQLite persistence, git worktree isolation, and session follow-up API
          provide the foundation we need. Agentrooms is interesting for its remote agent support,
          but VK&apos;s maturity and architecture better match our orchestrator pattern.
        </p>
        <div className="flex justify-center gap-4">
          <div className="bg-[#3fb950]/20 text-[#3fb950] px-4 py-2 rounded-lg text-sm font-medium">
            ✓ VK Validated for My Jarvis
          </div>
        </div>
      </section>
    </div>
  );
}
