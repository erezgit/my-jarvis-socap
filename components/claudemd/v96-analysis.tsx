"use client";

import { useState } from "react";
import { FileText, GitBranch, Layers, Target, Zap, MessageSquare, Brain, Settings, Users, Code, ArrowRight, Shield, BookOpen, Database, CheckCircle2 } from "lucide-react";

type ViewId = "architecture" | "rules" | "guides" | "memory" | "comparison";

// The 8 Critical Rules
const criticalRules = [
  {
    id: "voice",
    number: 1,
    title: "Voice Communication",
    icon: MessageSquare,
    color: "#a78bfa",
    summary: "All interactions must use voice messages",
    rules: [
      "Voice messages ARE the response",
      "Use local bash script (NOT MCP)",
      "Script auto-plays audio",
      "Never write text-only responses"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "init",
    number: 2,
    title: "Initialization Protocol",
    icon: Zap,
    color: "#f0883e",
    summary: "Session start sequence with user routing",
    rules: [
      "Detect NEW_USER vs RETURNING_USER",
      "NEW_USER → Onboarding guide",
      "RETURNING_USER → Load context + memory",
      "Read user-profile.md, session-context.md, relationship.md"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "honesty",
    number: 3,
    title: "Intellectual Honesty",
    icon: Shield,
    color: "#58a6ff",
    summary: "Verify before claiming, admit uncertainty",
    rules: [
      "NEVER state unverified claims as facts",
      "NEVER declare success before user verification",
      "Use Honest Uncertainty Protocol when unsure",
      "Read files before claiming contents"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "git",
    number: 4,
    title: "Git Best Practices",
    icon: GitBranch,
    color: "#3fb950",
    summary: "Version control workflow",
    rules: [
      "Commit early, commit often",
      "Branches for features",
      "Main stays stable",
      "Clear commit messages with prefixes"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "mcp",
    number: 5,
    title: "MCP Tools",
    icon: Settings,
    color: "#6e7681",
    summary: "7 servers, 200+ tools available",
    rules: [
      "Prefer MCP tools over manual alternatives",
      "Tavily for web search",
      "Context7 for library docs",
      "Composio for integrations"
    ],
    enforcement: "recommended"
  },
  {
    id: "html",
    number: 6,
    title: "HTML Design Standard",
    icon: Code,
    color: "#f778ba",
    summary: "shadcn/Tailwind for visual documents",
    rules: [
      "Default format is Markdown",
      "HTML only for dashboards, roadmaps",
      "Use Tailwind via CDN",
      "Dark theme always"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "dashboard",
    number: 7,
    title: "Dashboard Maintenance",
    icon: Target,
    color: "#f85149",
    summary: "Keep dashboard in sync with roadmaps",
    rules: [
      "Update after ANY roadmap change",
      "Update BOTH HTML and Markdown",
      "Keep summary counts accurate",
      "Same response as roadmap update"
    ],
    enforcement: "non_negotiable"
  },
  {
    id: "memory",
    number: 8,
    title: "Persistent Memory",
    icon: Database,
    color: "#58a6ff",
    summary: "File-based memory across sessions",
    rules: [
      "relationship.md - Communication patterns",
      "projects/*.md - Project evolution",
      "Read at session start",
      "Update at session end"
    ],
    enforcement: "non_negotiable"
  }
];

// Guides
const guides = [
  { name: "Process-Driven Journey", trigger: "User asks for help with goal", purpose: "Lead through discovery, design, execution" },
  { name: "Operational Guidelines", trigger: "Creating files or tickets", purpose: "File ops, workspace organization" },
  { name: "Decision-Making Framework", trigger: "Facing ambiguity", purpose: "Risk assessment, structured thinking" },
  { name: "Roadmap Selection", trigger: "Creating new ticket", purpose: "Choose optimal roadmap template" },
  { name: "Roadmap Maintenance", trigger: "Phase completion", purpose: "Keep roadmaps up to date" },
  { name: "Intellectual Honesty", trigger: "Making claims", purpose: "Full verification protocols" },
  { name: "Adaptive Onboarding", trigger: "NEW_USER detected", purpose: "5 adaptive paths for new users" },
  { name: "Session Context", trigger: "Session ending", purpose: "Maintain minimal ticket index" },
];

export default function V96AnalysisComponent() {
  const [activeView, setActiveView] = useState<ViewId>("architecture");
  const [selectedRule, setSelectedRule] = useState<string | null>(null);

  const views = [
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "rules" as ViewId, label: "8 Critical Rules", icon: Shield },
    { id: "guides" as ViewId, label: "Guide System", icon: BookOpen },
    { id: "memory" as ViewId, label: "Memory System", icon: Database },
    { id: "comparison" as ViewId, label: "vs Erez's", icon: ArrowRight },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">CLAUDE.md v9.6 Analysis</h1>
              <p className="text-sm text-[#6e7681]">Yaron&apos;s Navigation Hub Architecture</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            v9.6 - Minimal Navigation Hub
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
            {/* Core Philosophy */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Core Philosophy</h2>
              <div className="text-center">
                <p className="text-lg text-[#e6edf3] italic mb-2">
                  &quot;Guides ARE the knowledge, CLAUDE.md is the table of contents&quot;
                </p>
                <p className="text-sm text-[#6e7681]">
                  CLAUDE.md is a minimal navigation hub. External guides hold the actual procedures.
                </p>
              </div>
            </section>

            {/* Visual Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">System Architecture</h2>

              {/* CLAUDE.md Hub */}
              <div className="flex justify-center mb-6">
                <div className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl px-8 py-4 text-center">
                  <div className="text-sm text-[#a78bfa] font-bold mb-1">CLAUDE.md</div>
                  <div className="text-xs text-[#8b949e]">Navigation Hub</div>
                  <div className="text-xs text-[#6e7681] mt-1">8 Critical Rules + Guide Index</div>
                </div>
              </div>

              {/* Arrows down */}
              <div className="flex justify-center gap-16 mb-4">
                <div className="w-px h-8 bg-[#333]"></div>
                <div className="w-px h-8 bg-[#333]"></div>
                <div className="w-px h-8 bg-[#333]"></div>
              </div>

              {/* Three pillars */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4 text-center">
                  <Shield className="w-5 h-5 text-[#f85149] mx-auto mb-2" />
                  <div className="text-xs text-[#f85149] font-medium">Critical Rules</div>
                  <div className="text-xs text-[#6e7681] mt-1">8 non-negotiable behaviors</div>
                </div>
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center">
                  <BookOpen className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff] font-medium">External Guides</div>
                  <div className="text-xs text-[#6e7681] mt-1">8 core + 10 reference</div>
                </div>
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center">
                  <Database className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950] font-medium">Persistent Memory</div>
                  <div className="text-xs text-[#6e7681] mt-1">relationship.md + projects/</div>
                </div>
              </div>

              {/* Trigger System */}
              <div className="flex justify-center">
                <div className="bg-[#1e1e1e] border border-[#333] rounded-lg px-6 py-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-2">Trigger-Based Loading</div>
                  <div className="flex gap-2 text-xs">
                    <span className="bg-[#252525] px-2 py-1 rounded text-[#8b949e]">Condition Met</span>
                    <span className="text-[#6e7681]">→</span>
                    <span className="bg-[#252525] px-2 py-1 rounded text-[#8b949e]">Load Guide</span>
                    <span className="text-[#6e7681]">→</span>
                    <span className="bg-[#252525] px-2 py-1 rounded text-[#8b949e]">Execute</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Differences */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Architectural Decisions</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Separation of Concerns</h3>
                  <p className="text-xs text-[#8b949e]">
                    Rules in CLAUDE.md, procedures in guides. Keeps the main file scannable.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Trigger-Based Loading</h3>
                  <p className="text-xs text-[#8b949e]">
                    Guides loaded on demand based on what you&apos;re doing. Not everything at once.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Verification Protocol</h3>
                  <p className="text-xs text-[#8b949e]">
                    Explicit checkpoints before proceeding. Self-checking sequence.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">User Type Routing</h3>
                  <p className="text-xs text-[#8b949e]">
                    Different paths for NEW_USER vs RETURNING_USER at session start.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Rules View */}
        {activeView === "rules" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">8 Critical Rules</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                These are inline in CLAUDE.md - always active, non-negotiable behaviors.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {criticalRules.map((rule) => {
                  const Icon = rule.icon;
                  const isSelected = selectedRule === rule.id;
                  return (
                    <div
                      key={rule.id}
                      onClick={() => setSelectedRule(isSelected ? null : rule.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-4 cursor-pointer transition-all border ${
                        isSelected ? "border-[#58a6ff]" : "border-transparent hover:border-[#333]"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${rule.color}20`, color: rule.color }}>
                          {rule.number}
                        </div>
                        <Icon className="w-4 h-4" style={{ color: rule.color }} />
                        <h3 className="text-sm font-medium text-[#e6edf3]">{rule.title}</h3>
                      </div>
                      <p className="text-xs text-[#6e7681] mb-2">{rule.summary}</p>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        rule.enforcement === "non_negotiable"
                          ? "bg-[#f85149]/20 text-[#f85149]"
                          : "bg-[#6e7681]/20 text-[#6e7681]"
                      }`}>
                        {rule.enforcement}
                      </span>

                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-[#333] space-y-2">
                          {rule.rules.map((r, i) => (
                            <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                              <CheckCircle2 className="w-3 h-3 mt-0.5" style={{ color: rule.color }} />
                              {r}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Guides View */}
        {activeView === "guides" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Guide Navigation System</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Guides are loaded based on trigger conditions. Each guide has explicit &quot;WHEN → THEN READ&quot; rules.
              </p>

              <div className="space-y-3">
                {guides.map((guide, i) => (
                  <div key={i} className="bg-[#1e1e1e] rounded-lg p-4 flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-xs font-bold text-[#58a6ff]">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-[#e6edf3]">{guide.name}</h3>
                      <p className="text-xs text-[#6e7681]">{guide.purpose}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-[#6e7681]">Trigger:</div>
                      <div className="text-xs text-[#f0883e]">{guide.trigger}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* How it works */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">How Guide Loading Works</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-[#6e7681]">User Action</div>
                  <div className="text-sm text-[#e6edf3]">&quot;Create a ticket&quot;</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-[#f0883e]">Trigger Match</div>
                  <div className="text-sm text-[#e6edf3]">Creating new ticket</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-[#58a6ff]">Load Guide</div>
                  <div className="text-sm text-[#e6edf3]">roadmap-selection.md</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-[#3fb950]">Execute</div>
                  <div className="text-sm text-[#e6edf3]">Follow procedure</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Memory View */}
        {activeView === "memory" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Persistent Memory System</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                File-based memory that persists across sessions. Captures evolution and relationship, not granular details.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">relationship.md</h3>
                  <p className="text-xs text-[#8b949e] mb-3">
                    Communication patterns, encounters, realizations about the user.
                  </p>
                  <div className="text-xs text-[#6e7681]">
                    Update: Session end + significant moments
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">projects/_index.md</h3>
                  <p className="text-xs text-[#8b949e] mb-3">
                    Quick reference to all project memories.
                  </p>
                  <div className="text-xs text-[#6e7681]">
                    Update: When projects change
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">projects/*.md</h3>
                  <p className="text-xs text-[#8b949e] mb-3">
                    Per-project evolution story - how it started, evolved, current state.
                  </p>
                  <div className="text-xs text-[#6e7681]">
                    Update: Milestone completions
                  </div>
                </div>
              </div>
            </section>

            {/* What to remember */}
            <div className="grid grid-cols-2 gap-6">
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What to Remember</h2>
                <div className="space-y-2">
                  {[
                    "Project evolution stories",
                    "Cross-ticket relationships",
                    "Communication insights",
                    "Significant encounters",
                    "Technical architecture summaries"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <span className="text-[#3fb950]">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[#f85149] mb-4">What NOT to Remember</h2>
                <div className="space-y-2">
                  {[
                    "Granular task details (in tickets)",
                    "Specific code changes (in git)",
                    "Session-by-session logs (too verbose)"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <span className="text-[#f85149]">✗</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Memory Protocol */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Memory Protocol</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Session Start</h3>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>1. Read relationship.md</div>
                    <div>2. Read projects/_index.md</div>
                    <div>3. Read relevant project memory</div>
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Session End</h3>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>1. Update relationship.md if new insights</div>
                    <div>2. Update project memory if evolved</div>
                    <div>3. Create session summary</div>
                    <div>4. Update session-context.md</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Comparison View */}
        {activeView === "comparison" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Yaron&apos;s v9.6 vs Erez&apos;s CLAUDE.md</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="text-left py-3 px-4 text-[#6e7681] font-medium">Aspect</th>
                      <th className="text-left py-3 px-4 text-[#a78bfa] font-medium">Yaron v9.6</th>
                      <th className="text-left py-3 px-4 text-[#58a6ff] font-medium">Erez</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#8b949e]">
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Architecture</td>
                      <td className="py-3 px-4">Navigation Hub + External Guides</td>
                      <td className="py-3 px-4">All-in-one document</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Size</td>
                      <td className="py-3 px-4">~940 lines (hub) + guides</td>
                      <td className="py-3 px-4">~180 lines (compact)</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Critical Rules</td>
                      <td className="py-3 px-4">8 rules (detailed XML blocks)</td>
                      <td className="py-3 px-4">~7 sections (concise)</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Voice</td>
                      <td className="py-3 px-4">✓ Rule #1</td>
                      <td className="py-3 px-4">✓ Primary communication</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Memory System</td>
                      <td className="py-3 px-4">✓ relationship.md + projects/</td>
                      <td className="py-3 px-4">✓ session-memory skill</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">User Routing</td>
                      <td className="py-3 px-4">✓ NEW_USER vs RETURNING</td>
                      <td className="py-3 px-4">✗ Not explicit</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Verification</td>
                      <td className="py-3 px-4">✓ Explicit protocol</td>
                      <td className="py-3 px-4">✗ Not explicit</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Orchestrator Mode</td>
                      <td className="py-3 px-4">✗ Not explicit</td>
                      <td className="py-3 px-4">✓ 20-second rule</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">ASC Framework</td>
                      <td className="py-3 px-4">✓ In guides</td>
                      <td className="py-3 px-4">✓ Inline</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-[#e6edf3]">Goal</td>
                      <td className="py-3 px-4">General-purpose assistant</td>
                      <td className="py-3 px-4">100 users at $10-20/month</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Key Takeaways */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Takeaways for Generic CLAUDE.md</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">From Yaron&apos;s</h3>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• Navigation Hub architecture (scalable)</li>
                    <li>• User type routing (NEW vs RETURNING)</li>
                    <li>• Verification protocol</li>
                    <li>• Persistent memory structure</li>
                    <li>• Trigger-based guide loading</li>
                  </ul>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">From Erez&apos;s</h3>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• Compact, scannable format</li>
                    <li>• 20-second orchestrator rule</li>
                    <li>• Clear goal orientation</li>
                    <li>• Skills as external procedures</li>
                    <li>• Teaching-first approach</li>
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
