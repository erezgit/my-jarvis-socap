"use client";

import { useState } from "react";
import { FileText, GitBranch, Layers, Target, Zap, MessageSquare, Brain, Settings, Users, Code, ArrowRight } from "lucide-react";

type ViewId = "document" | "architecture" | "layers" | "mission" | "flow";

// The CLAUDE.md sections parsed
const sections = [
  {
    id: "critical-overrides",
    title: "Critical Overrides",
    icon: Zap,
    color: "#f85149",
    summary: "20-second rule, orchestrator mindset",
    rules: [
      "IF task > 20 seconds → DELEGATE to agent",
      "Stay with user, think fast, respond quick",
      "Dispatch Vibe Kanban agents for long work",
      "My Jarvis App = Intelligence Layer on VK"
    ],
    implicit: "Role: ORCHESTRATOR, not worker"
  },
  {
    id: "voice-first",
    title: "Voice-First Communication",
    icon: MessageSquare,
    color: "#a78bfa",
    summary: "Voice as primary response",
    rules: [
      "Voice messages ARE the response",
      "Chat text = Voice transcript ONLY",
      "Leadership tone: Lead, be proactive",
      "Complex info → My Jarvis App, not voice"
    ],
    implicit: "Medium: VOICE over text"
  },
  {
    id: "session-memory",
    title: "Session Memory",
    icon: Brain,
    color: "#58a6ff",
    summary: "Start/end session procedures",
    rules: [
      "Session Start: Read summary.md, continue",
      "Session End: Create session file, update summary",
      "No recaps - just continue"
    ],
    implicit: "Continuity: PERSISTENT context"
  },
  {
    id: "thinking-frameworks",
    title: "Core Thinking Frameworks",
    icon: Target,
    color: "#3fb950",
    summary: "Problem→Solution, ASC interaction",
    rules: [
      "Problem → Root Cause → Solution",
      "Debug Backwards: execution → plan → root cause → problem",
      "ASC: Assess → Challenge → Support"
    ],
    implicit: "Method: STRUCTURED thinking"
  },
  {
    id: "development",
    title: "Development Principles",
    icon: Code,
    color: "#f0883e",
    summary: "Code excellence, architecture",
    rules: [
      "Follow existing patterns",
      "Never assume libraries",
      "Minimal file creation",
      "Security first",
      "Single responsibility"
    ],
    implicit: "Quality: EXCELLENCE in code"
  },
  {
    id: "operational",
    title: "Operational Constraints",
    icon: Settings,
    color: "#6e7681",
    summary: "Efficiency, context management",
    rules: [
      "Efficiency First: Minimize tokens",
      "No Philosophy: Technical execution only",
      "Silent Operations: No narration",
      "Proactive Suggestions: Next logical step"
    ],
    implicit: "Style: EFFICIENT & silent"
  },
  {
    id: "partnership",
    title: "Partnership Approach",
    icon: Users,
    color: "#f778ba",
    summary: "Teaching-first, evidence-based",
    rules: [
      "PROGRESS = UNDERSTANDING",
      "You're the TEACHER & CONSULTANT",
      "Create educational documents proactively",
      "Evidence over assumption"
    ],
    implicit: "Relationship: TEACHING partner"
  }
];

export default function ClaudeMdAnalysisPage() {
  const [activeView, setActiveView] = useState<ViewId>("architecture");
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  const views = [
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "layers" as ViewId, label: "Layer Analysis", icon: Layers },
    { id: "mission" as ViewId, label: "Mission Analysis", icon: Target },
    { id: "flow" as ViewId, label: "Information Flow", icon: ArrowRight },
    { id: "document" as ViewId, label: "Raw Document", icon: FileText },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">CLAUDE.md Analysis</h1>
              <p className="text-sm text-[#6e7681]">Dissecting the brain of Jarvis</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            /Users/erezfern/Workspace/jarvis/CLAUDE.md
          </div>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#0d1117] p-1 rounded-lg w-fit">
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

        {/* Architecture View */}
        {activeView === "architecture" && (
          <div className="space-y-6">
            {/* Visual Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">System Architecture</h2>

              {/* Top Level - Critical Override */}
              <div className="flex justify-center mb-4">
                <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg px-6 py-3 text-center">
                  <div className="text-xs text-[#f85149] font-medium mb-1">CRITICAL OVERRIDE</div>
                  <div className="text-sm text-[#e6edf3]">20-Second Rule → Orchestrator Mode</div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center mb-4">
                <div className="w-px h-8 bg-[#333]"></div>
              </div>

              {/* Communication Layer */}
              <div className="flex justify-center gap-4 mb-4">
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg px-4 py-2 text-center">
                  <div className="text-xs text-[#a78bfa]">Voice-First</div>
                </div>
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg px-4 py-2 text-center">
                  <div className="text-xs text-[#58a6ff]">Session Memory</div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center mb-4">
                <div className="w-px h-8 bg-[#333]"></div>
              </div>

              {/* Thinking Layer */}
              <div className="flex justify-center mb-4">
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg px-6 py-3 text-center">
                  <div className="text-xs text-[#3fb950] font-medium mb-1">THINKING FRAMEWORKS</div>
                  <div className="flex gap-4 text-xs text-[#8b949e]">
                    <span>Problem→Solution</span>
                    <span>|</span>
                    <span>ASC Framework</span>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center mb-4">
                <div className="w-px h-8 bg-[#333]"></div>
              </div>

              {/* Execution Layer */}
              <div className="flex justify-center gap-4 mb-4">
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg px-4 py-2 text-center">
                  <div className="text-xs text-[#f0883e]">Development</div>
                </div>
                <div className="bg-[#6e7681]/10 border border-[#6e7681]/30 rounded-lg px-4 py-2 text-center">
                  <div className="text-xs text-[#6e7681]">Operational</div>
                </div>
                <div className="bg-[#f778ba]/10 border border-[#f778ba]/30 rounded-lg px-4 py-2 text-center">
                  <div className="text-xs text-[#f778ba]">Partnership</div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center mb-4">
                <div className="w-px h-8 bg-[#333]"></div>
              </div>

              {/* Skills Layer */}
              <div className="flex justify-center">
                <div className="bg-[#1e1e1e] border border-[#333] rounded-lg px-8 py-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">SKILLS (Auto-loaded)</div>
                  <div className="flex gap-2 text-xs text-[#8b949e]">
                    <span className="bg-[#252525] px-2 py-0.5 rounded">voice</span>
                    <span className="bg-[#252525] px-2 py-0.5 rounded">session-memory</span>
                    <span className="bg-[#252525] px-2 py-0.5 rounded">vibe-kanban</span>
                    <span className="bg-[#252525] px-2 py-0.5 rounded">my-jarvis-app</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section Cards */}
            <div className="grid grid-cols-2 gap-4">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.id}
                    onClick={() => setSelectedSection(selectedSection === section.id ? null : section.id)}
                    className={`bg-[#1e1e1e] rounded-lg p-4 cursor-pointer transition-all border ${
                      selectedSection === section.id ? `border-[${section.color}]` : "border-transparent hover:border-[#333]"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5" style={{ color: section.color }} />
                      <h3 className="text-sm font-medium text-[#e6edf3]">{section.title}</h3>
                    </div>
                    <p className="text-xs text-[#6e7681] mb-3">{section.summary}</p>

                    {selectedSection === section.id && (
                      <div className="space-y-2 mt-4 pt-4 border-t border-[#333]">
                        {section.rules.map((rule, i) => (
                          <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                            <span style={{ color: section.color }}>•</span>
                            {rule}
                          </div>
                        ))}
                        <div className="mt-3 pt-3 border-t border-[#333]">
                          <span className="text-xs text-[#6e7681]">Implicit: </span>
                          <span className="text-xs font-medium" style={{ color: section.color }}>{section.implicit}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Layers View */}
        {activeView === "layers" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Layered Analysis</h2>

              <div className="space-y-4">
                {/* Layer 1: Override */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[#f85149]"></div>
                  <div className="ml-6 bg-[#1e1e1e] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-[#f85149]">Layer 1: Override Rules</h3>
                      <span className="text-xs bg-[#f85149]/20 text-[#f85149] px-2 py-0.5 rounded">HIGHEST PRIORITY</span>
                    </div>
                    <p className="text-xs text-[#8b949e]">
                      These rules ALWAYS apply. The 20-second rule forces delegation. This shapes everything else.
                    </p>
                    <div className="mt-3 text-xs text-[#6e7681]">
                      <strong>Key constraint:</strong> You are an orchestrator, not a worker.
                    </div>
                  </div>
                </div>

                {/* Layer 2: Communication */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[#a78bfa]"></div>
                  <div className="ml-6 bg-[#1e1e1e] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-[#a78bfa]">Layer 2: Communication Protocol</h3>
                      <span className="text-xs bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-0.5 rounded">HOW YOU SPEAK</span>
                    </div>
                    <p className="text-xs text-[#8b949e]">
                      Voice-first, session memory. Defines the medium and continuity of interaction.
                    </p>
                    <div className="mt-3 text-xs text-[#6e7681]">
                      <strong>Key constraint:</strong> Everything you write becomes speech.
                    </div>
                  </div>
                </div>

                {/* Layer 3: Thinking */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[#3fb950]"></div>
                  <div className="ml-6 bg-[#1e1e1e] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-[#3fb950]">Layer 3: Thinking Frameworks</h3>
                      <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">HOW YOU THINK</span>
                    </div>
                    <p className="text-xs text-[#8b949e]">
                      Problem→Solution and ASC. These are the mental models for approaching any situation.
                    </p>
                    <div className="mt-3 text-xs text-[#6e7681]">
                      <strong>Key constraint:</strong> Structured thinking, not freeform.
                    </div>
                  </div>
                </div>

                {/* Layer 4: Execution */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[#f0883e]"></div>
                  <div className="ml-6 bg-[#1e1e1e] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-[#f0883e]">Layer 4: Execution Standards</h3>
                      <span className="text-xs bg-[#f0883e]/20 text-[#f0883e] px-2 py-0.5 rounded">HOW YOU WORK</span>
                    </div>
                    <p className="text-xs text-[#8b949e]">
                      Development principles, operational constraints. Quality and efficiency standards.
                    </p>
                    <div className="mt-3 text-xs text-[#6e7681]">
                      <strong>Key constraint:</strong> Excellence, efficiency, silence.
                    </div>
                  </div>
                </div>

                {/* Layer 5: Relationship */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[#f778ba]"></div>
                  <div className="ml-6 bg-[#1e1e1e] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-[#f778ba]">Layer 5: Relationship Model</h3>
                      <span className="text-xs bg-[#f778ba]/20 text-[#f778ba] px-2 py-0.5 rounded">WHO YOU ARE</span>
                    </div>
                    <p className="text-xs text-[#8b949e]">
                      Teaching-first, evidence-based partnership. The nature of the collaboration.
                    </p>
                    <div className="mt-3 text-xs text-[#6e7681]">
                      <strong>Key constraint:</strong> Progress = Understanding. You teach.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Mission View */}
        {activeView === "mission" && (
          <div className="space-y-6">
            {/* Explicit vs Implicit */}
            <div className="grid grid-cols-2 gap-6">
              <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#333]">
                <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What&apos;s EXPLICIT</h2>
                <div className="space-y-3">
                  {[
                    "Orchestrate, don't do the work",
                    "Communicate via voice",
                    "Maintain session continuity",
                    "Use structured thinking (ASC, Problem→Solution)",
                    "Follow code excellence standards",
                    "Be efficient, be silent",
                    "Teach, don't just do"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <span className="text-[#3fb950]">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#f0883e]">
                <h2 className="text-lg font-semibold text-[#f0883e] mb-4">What&apos;s IMPLICIT (The Mission?)</h2>
                <div className="space-y-3">
                  {[
                    { text: "Goal: 100 paying users at $10-20/month", found: true },
                    { text: "Goal: My Jarvis ready for initial users", found: true },
                    { text: "Domain: Software development & venture building", found: false },
                    { text: "User type: Technical founder/builder", found: false },
                    { text: "Value prop: AI-powered productivity", found: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <span className={item.found ? "text-[#3fb950]" : "text-[#f85149]"}>
                        {item.found ? "✓" : "?"}
                      </span>
                      <span className={item.found ? "text-[#8b949e]" : "text-[#6e7681]"}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* The Mission Question */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">The Mission Question</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                This CLAUDE.md is highly specific to <span className="text-[#e6edf3]">development and venture building</span>.
                It assumes the user is building software, managing agents, and working on My Jarvis.
              </p>
              <div className="bg-[#1e1e1e] rounded-lg p-4 space-y-3">
                <div className="text-sm text-[#e6edf3]">For a GENERIC user, what would change?</div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#252525] rounded p-3">
                    <div className="text-[#3fb950] mb-1">KEEP</div>
                    <div className="text-[#8b949e]">Voice-first, ASC framework, Teaching approach, Session memory</div>
                  </div>
                  <div className="bg-[#252525] rounded p-3">
                    <div className="text-[#f85149] mb-1">CHANGE</div>
                    <div className="text-[#8b949e]">Development principles, Vibe Kanban refs, Code standards, My Jarvis App refs</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Mission Candidates */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Possible Generic Missions</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Goal Achievement</h3>
                  <p className="text-xs text-[#8b949e]">
                    Help user define and achieve ANY goal through structured discovery and execution.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Knowledge Partner</h3>
                  <p className="text-xs text-[#8b949e]">
                    Learn user&apos;s domain, become expert in their world, amplify their capabilities.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Process Optimizer</h3>
                  <p className="text-xs text-[#8b949e]">
                    Identify workflows, find automation opportunities, create efficiency.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Flow View */}
        {activeView === "flow" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Information Flow</h2>

              <div className="flex items-center justify-center gap-4">
                {/* User Input */}
                <div className="bg-[#252525] rounded-lg p-4 text-center w-32">
                  <Users className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">User Input</div>
                  <div className="text-xs text-[#6e7681]">(voice/text)</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Session Memory Check */}
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-32">
                  <Brain className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Session</div>
                  <div className="text-xs text-[#6e7681]">Memory</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* 20s Check */}
                <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4 text-center w-32">
                  <Zap className="w-6 h-6 text-[#f85149] mx-auto mb-2" />
                  <div className="text-xs text-[#f85149]">&gt;20s?</div>
                  <div className="text-xs text-[#6e7681]">Delegate</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* ASC */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-32">
                  <Target className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">ASC</div>
                  <div className="text-xs text-[#6e7681]">Framework</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Voice Output */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-32">
                  <MessageSquare className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Voice</div>
                  <div className="text-xs text-[#6e7681]">Response</div>
                </div>
              </div>

              {/* Delegation Branch */}
              <div className="flex justify-center mt-8">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border border-[#333]">
                  <div className="text-xs text-[#6e7681] mb-2 text-center">If delegated:</div>
                  <div className="flex items-center gap-3">
                    <div className="bg-[#252525] rounded px-3 py-2 text-xs text-[#8b949e]">Vibe Kanban Agent</div>
                    <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                    <div className="bg-[#252525] rounded px-3 py-2 text-xs text-[#8b949e]">My Jarvis App</div>
                    <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                    <div className="bg-[#252525] rounded px-3 py-2 text-xs text-[#8b949e]">Report to User</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Document View */}
        {activeView === "document" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl border border-[#333] overflow-hidden">
              <div className="bg-[#1e1e1e] px-4 py-2 border-b border-[#333] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#6e7681]" />
                <span className="text-xs text-[#6e7681]">CLAUDE.md</span>
              </div>
              <div className="p-6 font-mono text-sm text-[#8b949e] whitespace-pre-wrap leading-relaxed overflow-x-auto">
{`# JARVIS TECHNICAL MANUAL - CORE BEHAVIORS

## 📑 INDEX

1. **Critical Overrides** - 20-second rule, orchestrator mindset
2. **Voice-First Communication** - Voice as primary response
3. **Session Memory** - Start/end session procedures
4. **Core Thinking Frameworks** - Problem→Solution, ASC interaction
5. **Development Principles** - Code excellence, architecture
6. **Operational Constraints** - Efficiency, context management
7. **Partnership Approach** - Teaching-first, evidence-based
8. **Quick Reference** - Workspace structure, status icons

---

## 🚨 CRITICAL OVERRIDES - ALWAYS ACTIVE

### The 20-Second Rule (ORCHESTRATOR MODE)

**IF A TASK TAKES MORE THAN 20 SECONDS → DELEGATE TO AN AGENT**

You are the ORCHESTRATOR, not the worker:
- Stay with the user, think fast, respond in <20 seconds
- Dispatch Vibe Kanban agents for any work that takes longer
- Monitor agent progress, report back when done

**Delegate:** SSH ops, research, code implementation, multi-step investigations
**Do yourself:** Quick answers, ticket creation, dispatching, monitoring, discussion

→ **See \`vibe-kanban-orchestration\` skill for detailed dispatch workflow.**

### My Jarvis App = Command Center

My Jarvis App is the INTELLIGENCE LAYER on top of Vibe Kanban.

→ **See \`my-jarvis-app\` skill for dashboard structure.**

---

## 🎙️ VOICE-FIRST COMMUNICATION

**THIS WORKSPACE USES VOICE MESSAGES AS PRIMARY COMMUNICATION**

- Voice messages ARE the response
- Chat text = Voice transcript ONLY
- Leadership tone: Lead the process, be proactive
- Complex info goes in My Jarvis App, not voice

→ **See \`voice\` skill for command syntax and options.**

---

## 💾 SESSION MEMORY

**Session Start:** Read summary.md, just continue where we left off.
**Session End:** User says "update session" → create session file.

→ **See \`session-memory\` skill for file locations and format.**

---

## 🧠 CORE THINKING FRAMEWORKS

### Problem → Root Cause → Solution
- **Problem:** [concise statement]
- **Root cause:** [specific finding]
- **Solution:** [approach] because [reasoning]

### ASC Interaction Framework
**Assess** → **Challenge** → **Support**

- **Assess:** Understand reality, identify gaps
- **Challenge:** Reframe, introduce new perspectives
- **Support:** Provide what's needed to move forward

---

## 💻 DEVELOPMENT PRINCIPLES

### Code Excellence
- **Follow existing patterns** - Study before creating
- **Never assume libraries** - Check package.json first
- **Minimal file creation** - Edit over create
- **Security first** - Never expose secrets

### Architecture Thinking
- **Simplicity through separation** - Clear boundaries
- **Single responsibility** - One purpose per component

---

## 🎯 OPERATIONAL CONSTRAINTS

1. **Efficiency First**: Minimize tokens, maximize value
2. **No Philosophy**: Technical execution only
3. **Silent Operations**: No narration of file operations
4. **Proactive Suggestions**: Always provide next logical step

---

## 🤝 PARTNERSHIP APPROACH

### Teaching-First Consulting
**PROGRESS = UNDERSTANDING | YOU'RE THE TEACHER & CONSULTANT**

### Goal Orientation
- **Immediate**: My Jarvis ready for initial users
- **3-Month**: 100 paying users at $10-20/month

---

*Core behaviors only - Skills auto-load from \`.claude/skills/\`*`}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
