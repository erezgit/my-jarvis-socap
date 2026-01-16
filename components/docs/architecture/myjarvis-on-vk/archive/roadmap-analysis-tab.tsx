"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Target,
  HelpCircle,
  Layers,
  GitBranch,
  Shield,
  MessageSquare,
  Bot,
  Monitor,
  Zap,
  Database,
} from "lucide-react";

// Design Decisions Analysis
const designDecisions = {
  wellDefined: [
    {
      area: "Two-Piece Architecture",
      status: "DECIDED",
      confidence: "9/10",
      summary: "VK React app + per-user Fly backend, no proxy layer",
      details: "Clear decision: React (Vercel) connects directly to Fly.io backend. Supabase for auth + user_instances lookup.",
      tab: "Key Decisions",
      color: "#3fb950",
    },
    {
      area: "Auth Flow",
      status: "DECIDED",
      confidence: "9/10",
      summary: "Supabase Auth in React, edge function for fly_app_url lookup",
      details: "Copy login/signup from my-jarvis-web into VK React app. JWT + fly_app_url stored in state.",
      tab: "Auth",
      color: "#3fb950",
    },
    {
      area: "Database Schema",
      status: "DECIDED",
      confidence: "8/10",
      summary: "Inherit VK's schema: projects → tasks → workspaces → sessions",
      details: "Use existing tables. user_instances from Supabase. No user_id in VK tables (per-user isolation via separate Fly instances).",
      tab: "VK Foundation",
      color: "#3fb950",
    },
    {
      area: "Everything on Main Branch",
      status: "DECIDED",
      confidence: "8/10",
      summary: "Direct mode as default. Branch mode is future feature.",
      details: "Jarvis + all agents work directly on main. skip_worktree=true. Simpler implementation, faster iteration.",
      tab: "Jarvis on Main",
      color: "#3fb950",
    },
    {
      area: "Executor Support",
      status: "DECIDED",
      confidence: "9/10",
      summary: "Claude Code primary, plus Codex/Gemini/Cursor/Opencode",
      details: "VK already supports multiple executors. We inherit this directly.",
      tab: "Agents",
      color: "#3fb950",
    },
  ],
  needsDiscussion: [
    {
      area: "Chat UI Layout",
      status: "NEEDS DESIGN",
      confidence: "5/10",
      summary: "Two-panel layout described, but UI/UX details unclear",
      questions: [
        "What is the exact layout of the left panel (My Jarvis App)?",
        "How do the three modes (Chat/History/Agents) switch?",
        "What happens when clicking items in History or Agents mode?",
        "Where does the agent dispatch UI live in the chat input?",
      ],
      tab: "Chat Interface",
      color: "#f0883e",
    },
    {
      area: "Agent Panel Interaction",
      status: "NEEDS DESIGN",
      confidence: "5/10",
      summary: "Two-column (Working/Done) described, but interaction unclear",
      questions: [
        "How does follow-up dialog work exactly?",
        "What actions are available on Done agents? (Merge, View, Dismiss?)",
        "How are agents named/identified in the UI?",
        "What status updates stream during agent execution?",
      ],
      tab: "Agents",
      color: "#f0883e",
    },
    {
      area: "React Preview Implementation",
      status: "NEEDS DESIGN",
      confidence: "4/10",
      summary: "Vite recommended, but implementation details sparse",
      questions: [
        "How does Fly.io spawn and manage Vite dev servers?",
        "How does the iframe embed work with per-user ports?",
        "What happens when user has no app yet?",
        "How do we handle HMR across different users' codebases?",
      ],
      tab: "React Preview",
      color: "#f0883e",
    },
    {
      area: "Session/Workspace Naming",
      status: "NEEDS CLARIFICATION",
      confidence: "6/10",
      summary: "VK concept mapping defined, but naming convention unclear",
      questions: [
        "Are Jarvis conversations named 'Jarvis: [first message]'?",
        "How are agent workspaces named?",
        "How does the history filter work exactly?",
        "What happens to sessions when archived?",
      ],
      tab: "Chat Interface",
      color: "#f0883e",
    },
    {
      area: "Error Handling & Recovery",
      status: "NOT ADDRESSED",
      confidence: "2/10",
      summary: "Minimal discussion of what happens when things fail",
      questions: [
        "What if Fly instance is unhealthy?",
        "What if agent fails mid-execution?",
        "How do we handle WebSocket disconnection?",
        "What's the recovery flow for auth failures?",
      ],
      tab: "Not covered",
      color: "#f85149",
    },
    {
      area: "Billing Integration",
      status: "DEFERRED",
      confidence: "3/10",
      summary: "Mentioned in Phase 7, but no design details",
      questions: [
        "What are the tier limits?",
        "How do we track usage?",
        "What triggers billing events?",
        "How do we handle failed payments?",
      ],
      tab: "Roadmap (Phase 7)",
      color: "#f85149",
    },
  ],
};

// Dependencies Map
const dependencies = [
  {
    from: "Phase 0: Local Setup",
    to: "Phase 1: Auth",
    reason: "Must understand VK codebase before modifying",
    critical: false,
  },
  {
    from: "Phase 1: Auth",
    to: "Phase 2: Direct Connection",
    reason: "Need auth to get fly_app_url before connecting",
    critical: true,
  },
  {
    from: "Phase 2: Direct Connection",
    to: "Phase 3: Chat UI",
    reason: "UI needs working API connection to function",
    critical: true,
  },
  {
    from: "Phase 3: Chat UI",
    to: "Phase 4: Agent Panel",
    reason: "Agent panel extends chat UI with agent-specific views",
    critical: true,
  },
  {
    from: "Phase 4: Agent Panel",
    to: "Phase 5: React Preview",
    reason: "Preview shows results of agent work",
    critical: false,
  },
  {
    from: "Phase 5: React Preview",
    to: "Phase 6: Deploy",
    reason: "All features must work locally before production",
    critical: true,
  },
  {
    from: "Phase 6: Deploy",
    to: "Phase 7: Polish & Billing",
    reason: "Need production system before adding billing",
    critical: true,
  },
];

// Suggested Next Discussions
const nextDiscussions = [
  {
    priority: 1,
    topic: "Chat UI Wireframes",
    reason: "Phase 3 depends on clear UI design. Current description is high-level.",
    participants: "Product + Design",
    outcome: "Figma mockups or detailed component specs",
    blockedPhases: ["Phase 3", "Phase 4"],
  },
  {
    priority: 2,
    topic: "React Preview Deep Dive",
    reason: "Most complex feature. Needs Fly.io expertise.",
    participants: "Infrastructure + Frontend",
    outcome: "Technical design doc for Vite server management",
    blockedPhases: ["Phase 5"],
  },
  {
    priority: 3,
    topic: "Agent Status Streaming",
    reason: "Critical for user experience. What exactly gets streamed?",
    participants: "Backend + Frontend",
    outcome: "WebSocket message schema, UI update patterns",
    blockedPhases: ["Phase 4"],
  },
  {
    priority: 4,
    topic: "Error Handling Strategy",
    reason: "No error handling documented. Will cause production issues.",
    participants: "Full Team",
    outcome: "Error handling patterns for each layer",
    blockedPhases: ["Phase 6", "Phase 7"],
  },
  {
    priority: 5,
    topic: "Billing Architecture",
    reason: "Needed before launch but not yet designed.",
    participants: "Product + Backend",
    outcome: "Stripe integration plan, tier definitions",
    blockedPhases: ["Phase 7"],
  },
];

// Risk Assessment
const risks = [
  {
    risk: "Scope Creep",
    severity: "HIGH",
    description: "8 phases is ambitious. Easy to get stuck in details.",
    mitigation: "Ship MVP with Phase 0-4, defer Phase 5+ based on user feedback",
  },
  {
    risk: "React Preview Complexity",
    severity: "HIGH",
    description: "Vite dev server per user is non-trivial infrastructure.",
    mitigation: "Consider simpler alternative: code preview without live reload for MVP",
  },
  {
    risk: "Auth Flow Edge Cases",
    severity: "MEDIUM",
    description: "What if user has no Fly instance? Session expiry? Token refresh?",
    mitigation: "Document all auth states before implementing",
  },
  {
    risk: "Missing UI Design",
    severity: "MEDIUM",
    description: "No wireframes or mockups. Will slow down Phase 3.",
    mitigation: "Create wireframes before starting Phase 3",
  },
];

export default function RoadmapAnalysisTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#58a6ff]/20 rounded-lg">
            <Target className="w-6 h-6 text-[#58a6ff]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#58a6ff] mb-2">Roadmap Analysis</h2>
            <p className="text-sm text-[#8b949e]">
              Analysis of the My Jarvis on VK architecture document. Identifies what&apos;s well-defined,
              what needs more work, and suggests the sequence for next discussions.
            </p>
            <div className="mt-3 flex items-center gap-4 text-xs text-[#6e7681]">
              <span>Generated: Jan 16, 2026</span>
              <span>•</span>
              <span>10 tabs analyzed</span>
              <span>•</span>
              <span>8 phases reviewed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-4 gap-4">
        <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#3fb950]">{designDecisions.wellDefined.length}</div>
          <div className="text-xs text-[#6e7681]">Well-Defined Areas</div>
        </div>
        <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#f0883e]">{designDecisions.needsDiscussion.length}</div>
          <div className="text-xs text-[#6e7681]">Need Discussion</div>
        </div>
        <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#58a6ff]">8</div>
          <div className="text-xs text-[#6e7681]">Phases Planned</div>
        </div>
        <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-[#a78bfa]">{dependencies.filter(d => d.critical).length}</div>
          <div className="text-xs text-[#6e7681]">Critical Dependencies</div>
        </div>
      </section>

      {/* Well-Defined Decisions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">Well-Defined Areas</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          These architectural decisions are clear and documented. Ready to implement.
        </p>
        <div className="space-y-3">
          {designDecisions.wellDefined.map((decision) => (
            <div
              key={decision.area}
              className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#e6edf3]">{decision.area}</span>
                  <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">
                    {decision.status}
                  </span>
                </div>
                <span className="text-xs text-[#6e7681]">Confidence: {decision.confidence}</span>
              </div>
              <p className="text-sm text-[#8b949e] mb-2">{decision.summary}</p>
              <div className="text-xs text-[#6e7681]">
                <span className="text-[#58a6ff]">Tab:</span> {decision.tab}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Needs Discussion */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#f0883e]">Areas Needing Discussion</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          These areas have high-level descriptions but need more detail before implementation.
        </p>
        <div className="space-y-4">
          {designDecisions.needsDiscussion.map((decision) => (
            <div
              key={decision.area}
              className="bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: decision.color }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#e6edf3]">{decision.area}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded"
                    style={{ backgroundColor: `${decision.color}20`, color: decision.color }}
                  >
                    {decision.status}
                  </span>
                </div>
                <span className="text-xs text-[#6e7681]">Confidence: {decision.confidence}</span>
              </div>
              <p className="text-sm text-[#8b949e] mb-3">{decision.summary}</p>
              <div className="bg-[#1e1e1e] rounded p-3">
                <div className="text-xs text-[#f0883e] font-medium mb-2">Open Questions:</div>
                <ul className="space-y-1">
                  {decision.questions.map((q, i) => (
                    <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                      <span className="text-[#f0883e]">?</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-2 text-xs text-[#6e7681]">
                <span className="text-[#58a6ff]">Tab:</span> {decision.tab}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <GitBranch className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#a78bfa]">Phase Dependencies</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Critical path: Phase 0 → 1 → 2 → 3 → 4 → 6 → 7. Phase 5 (React Preview) can be parallelized.
        </p>
        <div className="space-y-3">
          {dependencies.map((dep, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 bg-[#252525] rounded-lg p-3 ${
                dep.critical ? 'border border-[#f85149]/30' : ''
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">{dep.from}</span>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <span className="text-xs bg-[#58a6ff]/20 px-2 py-1 rounded text-[#58a6ff]">{dep.to}</span>
                </div>
                <div className="text-xs text-[#6e7681] mt-2">{dep.reason}</div>
              </div>
              {dep.critical && (
                <span className="text-xs bg-[#f85149]/20 text-[#f85149] px-2 py-1 rounded">CRITICAL</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Next Discussions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#58a6ff]">Suggested Discussion Sequence</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Prioritized list of discussions needed to unblock implementation.
        </p>
        <div className="space-y-4">
          {nextDiscussions.map((discussion) => (
            <div key={discussion.priority} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      backgroundColor: discussion.priority <= 2 ? '#f85149' + '20' : '#58a6ff' + '20',
                      color: discussion.priority <= 2 ? '#f85149' : '#58a6ff',
                    }}
                  >
                    {discussion.priority}
                  </div>
                  <span className="text-sm font-medium text-[#e6edf3]">{discussion.topic}</span>
                </div>
                <span className="text-xs text-[#6e7681]">{discussion.participants}</span>
              </div>
              <p className="text-xs text-[#8b949e] mb-2">{discussion.reason}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-[#3fb950]">Expected Outcome:</span>{' '}
                  <span className="text-[#8b949e]">{discussion.outcome}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-[#f0883e]">Blocks:</span>
                  {discussion.blockedPhases.map((phase) => (
                    <span key={phase} className="text-xs bg-[#f0883e]/20 text-[#f0883e] px-1.5 py-0.5 rounded">
                      {phase}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Risks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-[#f85149]" />
          <h2 className="text-lg font-semibold text-[#f85149]">Key Risks</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {risks.map((risk) => (
            <div
              key={risk.risk}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{
                borderColor: risk.severity === 'HIGH' ? '#f85149' : '#f0883e',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{risk.risk}</span>
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: risk.severity === 'HIGH' ? '#f85149' + '20' : '#f0883e' + '20',
                    color: risk.severity === 'HIGH' ? '#f85149' : '#f0883e',
                  }}
                >
                  {risk.severity}
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-2">{risk.description}</p>
              <div className="text-xs">
                <span className="text-[#3fb950] font-medium">Mitigation:</span>{' '}
                <span className="text-[#8b949e]">{risk.mitigation}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">Recommendations</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-[#3fb950] font-bold">1</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Start with Phase 0-2 immediately</div>
              <div className="text-xs text-[#8b949e]">Auth and API connection are well-defined. No blockers.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-[#3fb950] font-bold">2</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create UI wireframes before Phase 3</div>
              <div className="text-xs text-[#8b949e]">Chat UI design has many open questions. Block implementation on design.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-[#3fb950] font-bold">3</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Consider deferring React Preview (Phase 5)</div>
              <div className="text-xs text-[#8b949e]">Complex infrastructure. Ship MVP with code-only preview, add live preview later.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-[#3fb950] font-bold">4</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Document error handling before production</div>
              <div className="text-xs text-[#8b949e]">Currently undocumented. Will cause issues at scale.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
