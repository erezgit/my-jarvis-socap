"use client";

import { useState } from "react";
import {
  Brain,
  Folder,
  FileText,
  Ticket,
  RefreshCw,
  Zap,
  Users,
  Layers,
  ArrowRight,
  CheckCircle,
  XCircle,
  Rocket,
  Clock,
  Target,
  Sparkles,
  Shield,
  Building2,
  Play,
  Settings,
  GitBranch,
  MessageSquare,
  Database,
  BookOpen
} from "lucide-react";

type ViewId = "problem" | "framework" | "persistence" | "benefits" | "implementation" | "getting-started";

// Framework pillars data
const frameworkPillars = [
  {
    id: "initialization",
    number: 1,
    title: "Initialization Foundation",
    icon: Zap,
    color: "#f0883e",
    description: "The critical first step that establishes Jarvis's operating context",
    capabilities: [
      { name: "Identity", description: "Gives Jarvis its persona, purpose, and behavioral guidelines" },
      { name: "Tool Access", description: "Provides access to MCP servers, file systems, and external services" },
      { name: "Context Setting", description: "Loads project state, user preferences, and active work items" }
    ]
  },
  {
    id: "workspace",
    number: 2,
    title: "Project Structure: The Agent Workspace",
    icon: Folder,
    color: "#a78bfa",
    description: "A standardized directory structure that maintains persistent context",
    structure: [
      { path: "agent-workspace/", description: "Root directory for all agent-related content", isRoot: true },
      { path: "agents/", description: "Agent configurations, CLAUDE.md files, and behavioral definitions" },
      { path: "docs/", description: "Project documentation, guides, and reference materials" },
      { path: "tickets/", description: "Task definitions, roadmaps, and work-in-progress tracking" }
    ]
  },
  {
    id: "tickets",
    number: 3,
    title: "The Ticket-Driven Development System",
    icon: Ticket,
    color: "#3fb950",
    description: "A structured approach to task management that maintains continuity",
    workflow: [
      { step: 1, action: "Create", description: "Define task with clear objectives and acceptance criteria" },
      { step: 2, action: "Plan", description: "Generate roadmap with phases, milestones, and deliverables" },
      { step: 3, action: "Execute", description: "Work through tasks, updating progress in real-time" },
      { step: 4, action: "Document", description: "Capture decisions, blockers, and outcomes for future reference" }
    ]
  },
  {
    id: "continuity",
    number: 4,
    title: "The Initialization Procedure",
    icon: RefreshCw,
    color: "#58a6ff",
    description: "Achieving continuity across sessions through structured initialization",
    subtitle: "The 3-Step Process",
    steps: [
      {
        number: 1,
        title: "Load CLAUDE.md",
        description: "Read the behavioral DNA file to establish identity and rules",
        critical: true
      },
      {
        number: 2,
        title: "Read Active Ticket",
        description: "Load the current ticket's roadmap and progress state",
        critical: true
      },
      {
        number: 3,
        title: "Resume Context",
        description: "Pick up exactly where the previous session left off",
        critical: false
      }
    ]
  }
];

// Before/After comparison
const persistenceComparison = {
  before: {
    title: "Before Jarvis Methodology",
    icon: XCircle,
    color: "#f85149",
    points: [
      "Each session starts completely fresh",
      "Previous work context is lost",
      "Repeated explanations required",
      "No memory of decisions made",
      "Project knowledge disappears",
      "Inconsistent behavior across sessions"
    ]
  },
  after: {
    title: "With Jarvis Methodology",
    icon: CheckCircle,
    color: "#3fb950",
    points: [
      "Sessions resume from exact stopping point",
      "Full project context maintained",
      "Decisions and rationale preserved",
      "Consistent behavior through CLAUDE.md",
      "Accumulated knowledge persists",
      "Seamless continuity across sessions"
    ]
  }
};

// Key benefits
const keyBenefits = [
  {
    id: "efficiency",
    title: "Dramatic Resource Efficiency",
    icon: Zap,
    color: "#f0883e",
    description: "Eliminate the overhead of re-explaining context every session",
    metrics: [
      "90% reduction in context-setting time",
      "Instant resumption of complex tasks",
      "No repeated work due to lost context"
    ]
  },
  {
    id: "collaboration",
    title: "Enhanced Collaboration",
    icon: Users,
    color: "#a78bfa",
    description: "Multiple team members can work with the same AI context",
    metrics: [
      "Shared project understanding",
      "Consistent AI behavior across team",
      "Knowledge transfer through tickets"
    ]
  },
  {
    id: "scalability",
    title: "Scalable AI Integration",
    icon: Layers,
    color: "#58a6ff",
    description: "Grow from single projects to enterprise-wide AI assistance",
    metrics: [
      "Standardized patterns across projects",
      "Reusable agent configurations",
      "Organizational knowledge capture"
    ]
  }
];

// Implementation levels
const implementationLevels = [
  {
    level: "Basic",
    icon: Play,
    color: "#3fb950",
    description: "Single developer, single project",
    features: [
      "CLAUDE.md for agent behavior",
      "Simple ticket structure",
      "Local agent-workspace directory",
      "Manual ticket creation"
    ],
    timeline: "Get started in 30 minutes"
  },
  {
    level: "Advanced",
    icon: Settings,
    color: "#a78bfa",
    description: "Team collaboration, multiple projects",
    features: [
      "Shared agent configurations",
      "Vibe Kanban integration",
      "Automated ticket workflows",
      "Cross-project context sharing"
    ],
    timeline: "Full setup in 2-4 hours"
  },
  {
    level: "Enterprise",
    icon: Building2,
    color: "#f0883e",
    description: "Organization-wide AI integration",
    features: [
      "Centralized agent management",
      "Custom MCP server deployment",
      "Audit trails and compliance",
      "Role-based access control"
    ],
    timeline: "Deployment in 1-2 weeks"
  }
];

// Getting started steps
const gettingStartedSteps = [
  {
    number: 1,
    title: "Create Your Agent Workspace",
    description: "Set up the directory structure for persistent context",
    command: "mkdir -p agent-workspace/{agents,docs,tickets}",
    icon: Folder
  },
  {
    number: 2,
    title: "Configure CLAUDE.md",
    description: "Define your agent's identity, rules, and behavioral guidelines",
    command: "touch agent-workspace/agents/CLAUDE.md",
    icon: FileText
  },
  {
    number: 3,
    title: "Create Your First Ticket",
    description: "Define a task with clear objectives and create a roadmap",
    command: "touch agent-workspace/tickets/001-my-first-task/roadmap.md",
    icon: Ticket
  },
  {
    number: 4,
    title: "Initialize and Begin",
    description: "Start your AI session with the initialization procedure",
    command: "Read CLAUDE.md, then read active ticket roadmap",
    icon: Rocket
  }
];

export default function Methodology() {
  const [activeView, setActiveView] = useState<ViewId>("problem");
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  const views = [
    { id: "problem" as ViewId, label: "The Problem", icon: Brain },
    { id: "framework" as ViewId, label: "Framework", icon: Layers },
    { id: "persistence" as ViewId, label: "Persistence", icon: RefreshCw },
    { id: "benefits" as ViewId, label: "Benefits", icon: Sparkles },
    { id: "implementation" as ViewId, label: "Implementation", icon: Settings },
    { id: "getting-started" as ViewId, label: "Get Started", icon: Rocket },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">The Jarvis Methodology</h1>
              <p className="text-sm text-[#6e7681]">Solving AI Context Limitations Through Structured Persistence</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Documentation
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Context is the key to AI productivity. Persistence is how we unlock it.&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#0d1117] p-1 rounded-lg w-fit flex-wrap">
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

        {/* The Problem View */}
        {activeView === "problem" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-[#f85149]/20">
                  <Brain className="w-5 h-5 text-[#f85149]" />
                </div>
                <h2 className="text-lg font-semibold text-[#f85149]">The Core Problem: Context Limitations</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <p className="text-sm text-[#8b949e]">
                    Large Language Models, despite their remarkable capabilities, face a fundamental limitation:
                    <span className="text-[#f85149] font-medium"> they do not retain memory across sessions</span>.
                  </p>

                  <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-4 border-[#f85149]">
                    <p className="text-sm text-[#e6edf3] italic">
                      Every conversation starts from zero. Previous context, decisions, and progress are completely lost.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-[#e6edf3]">This creates critical challenges:</h3>
                    <div className="space-y-2">
                      {[
                        "Repeated context explanation wastes valuable time",
                        "Complex projects cannot maintain continuity",
                        "Decisions and rationale are forgotten",
                        "Accumulated knowledge disappears between sessions",
                        "Inconsistent AI behavior frustrates users"
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                          <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-xl p-5">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-4">The Session Reset Problem</h3>

                  <div className="space-y-3">
                    {/* Session 1 */}
                    <div className="bg-[#252525] rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-[#3fb950]" />
                        <span className="text-xs font-medium text-[#3fb950]">Session 1</span>
                      </div>
                      <p className="text-xs text-[#8b949e]">
                        User explains project, makes decisions, establishes context...
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="h-1 flex-1 bg-[#3fb950]/30 rounded">
                          <div className="h-1 w-3/4 bg-[#3fb950] rounded"></div>
                        </div>
                        <span className="text-xs text-[#3fb950]">Progress</span>
                      </div>
                    </div>

                    {/* Reset */}
                    <div className="flex items-center justify-center gap-2 py-2">
                      <div className="h-px flex-1 bg-[#f85149]/30"></div>
                      <span className="text-xs text-[#f85149] px-2 py-1 bg-[#f85149]/10 rounded">SESSION ENDS - MEMORY LOST</span>
                      <div className="h-px flex-1 bg-[#f85149]/30"></div>
                    </div>

                    {/* Session 2 */}
                    <div className="bg-[#252525] rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-[#f0883e]" />
                        <span className="text-xs font-medium text-[#f0883e]">Session 2</span>
                      </div>
                      <p className="text-xs text-[#8b949e]">
                        User must re-explain everything from scratch...
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="h-1 flex-1 bg-[#f0883e]/30 rounded">
                          <div className="h-1 w-0 bg-[#f0883e] rounded"></div>
                        </div>
                        <span className="text-xs text-[#f0883e]">Reset to 0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* The Solution Teaser */}
            <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">The Solution: External Persistence</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-4">
                The Jarvis Methodology addresses these limitations not by changing the AI, but by
                <span className="text-[#3fb950] font-medium"> creating a structured external memory system </span>
                that the AI reads at the start of each session.
              </p>
              <div className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-[#3fb950]" />
                <span className="text-sm text-[#3fb950]">Explore the Framework to learn how</span>
              </div>
            </section>
          </div>
        )}

        {/* Framework View */}
        {activeView === "framework" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">The Jarvis Methodology Framework</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Four interconnected pillars that enable persistent AI context across sessions.
              </p>

              <div className="space-y-4">
                {frameworkPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  const isSelected = selectedPillar === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      onClick={() => setSelectedPillar(isSelected ? null : pillar.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border ${
                        isSelected ? `border-[${pillar.color}]` : "border-transparent hover:border-[#333]"
                      }`}
                      style={{ borderColor: isSelected ? pillar.color : undefined }}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                          style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}
                        >
                          {pillar.number}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                            <h3 className="text-base font-medium text-[#e6edf3]">{pillar.title}</h3>
                          </div>
                          <p className="text-xs text-[#6e7681] mt-1">{pillar.description}</p>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-[#333]">
                          {/* Capabilities for Initialization */}
                          {pillar.capabilities && (
                            <div className="grid grid-cols-3 gap-3">
                              {pillar.capabilities.map((cap, i) => (
                                <div key={i} className="bg-[#252525] rounded-lg p-4 text-center">
                                  <h4 className="text-sm font-medium mb-2" style={{ color: pillar.color }}>
                                    {cap.name}
                                  </h4>
                                  <p className="text-xs text-[#8b949e]">{cap.description}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Structure for Workspace */}
                          {pillar.structure && (
                            <div className="space-y-2">
                              {pillar.structure.map((item, i) => (
                                <div
                                  key={i}
                                  className={`flex items-center gap-4 rounded-lg p-3 ${
                                    item.isRoot ? 'bg-[#252525]' : 'bg-[#252525]/50 ml-4'
                                  }`}
                                >
                                  <Folder className="w-4 h-4" style={{ color: pillar.color }} />
                                  <div className="flex-1">
                                    <span className="text-xs font-mono" style={{ color: pillar.color }}>{item.path}</span>
                                    <p className="text-xs text-[#6e7681]">{item.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Workflow for Tickets */}
                          {pillar.workflow && (
                            <div className="flex items-center justify-between">
                              {pillar.workflow.map((item, i) => (
                                <div key={i} className="flex items-center">
                                  <div className="text-center">
                                    <div
                                      className="w-12 h-12 rounded-full flex items-center justify-center mb-2 mx-auto"
                                      style={{ backgroundColor: `${pillar.color}20` }}
                                    >
                                      <span className="text-lg font-bold" style={{ color: pillar.color }}>{item.step}</span>
                                    </div>
                                    <h4 className="text-xs font-medium text-[#e6edf3]">{item.action}</h4>
                                    <p className="text-xs text-[#6e7681] max-w-[100px]">{item.description}</p>
                                  </div>
                                  {i < pillar.workflow.length - 1 && (
                                    <ArrowRight className="w-4 h-4 text-[#6e7681] mx-2" />
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Steps for Continuity */}
                          {pillar.steps && (
                            <div className="space-y-3">
                              <p className="text-xs text-[#6e7681] mb-3">{pillar.subtitle}</p>
                              {pillar.steps.map((step, i) => (
                                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                                  <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                    style={{ backgroundColor: step.critical ? `${pillar.color}20` : '#333' }}
                                  >
                                    <span
                                      className="text-sm font-bold"
                                      style={{ color: step.critical ? pillar.color : '#6e7681' }}
                                    >
                                      {step.number}
                                    </span>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-[#e6edf3]">{step.title}</h4>
                                    <p className="text-xs text-[#6e7681]">{step.description}</p>
                                  </div>
                                  {step.critical && (
                                    <span className="text-xs px-2 py-0.5 rounded bg-[#f85149]/20 text-[#f85149]">
                                      Critical
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Visual Flow */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">How It All Connects</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-32">
                  <Zap className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Initialize</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-32">
                  <Folder className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Load Workspace</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-32">
                  <Ticket className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Read Ticket</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-32">
                  <RefreshCw className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Resume Work</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Persistence View */}
        {activeView === "persistence" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">The Persistence Solution</h2>

              <div className="grid grid-cols-2 gap-6">
                {/* Before */}
                <div className="bg-[#f85149]/5 border-2 border-[#f85149]/30 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <XCircle className="w-6 h-6 text-[#f85149]" />
                    <h3 className="text-base font-semibold text-[#f85149]">{persistenceComparison.before.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {persistenceComparison.before.points.map((point, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#8b949e]">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* After */}
                <div className="bg-[#3fb950]/5 border-2 border-[#3fb950]/30 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-[#3fb950]" />
                    <h3 className="text-base font-semibold text-[#3fb950]">{persistenceComparison.after.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {persistenceComparison.after.points.map((point, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#8b949e]">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* How Persistence Works */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">How Persistence Works</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <FileText className="w-5 h-5 text-[#f0883e] mb-3" />
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">CLAUDE.md</h3>
                  <p className="text-xs text-[#8b949e]">
                    Defines agent identity, behavioral rules, and core principles that persist across all sessions.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <GitBranch className="w-5 h-5 text-[#a78bfa] mb-3" />
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Roadmaps</h3>
                  <p className="text-xs text-[#8b949e]">
                    Track project phases, milestones, and progress to enable seamless session resumption.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <Database className="w-5 h-5 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Ticket State</h3>
                  <p className="text-xs text-[#8b949e]">
                    Captures decisions, blockers, and outcomes to maintain complete project context.
                  </p>
                </div>
              </div>
            </section>

            {/* The Key Insight */}
            <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6 text-center">
              <Shield className="w-8 h-8 text-[#58a6ff] mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-[#58a6ff] mb-2">The Key Insight</h3>
              <p className="text-sm text-[#8b949e] max-w-2xl mx-auto">
                We cannot change the AI&apos;s inherent session limitations. But we can create a structured external
                system that the AI reads at session start, effectively giving it &quot;memory&quot; through file-based persistence.
              </p>
            </section>
          </div>
        )}

        {/* Benefits View */}
        {activeView === "benefits" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Key Benefits for Development Teams</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Transform how your team works with AI through structured context management.
              </p>

              <div className="space-y-4">
                {keyBenefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.id} className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${benefit.color}` }}>
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${benefit.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: benefit.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-medium text-[#e6edf3] mb-2">{benefit.title}</h3>
                          <p className="text-sm text-[#8b949e] mb-4">{benefit.description}</p>
                          <div className="grid grid-cols-3 gap-3">
                            {benefit.metrics.map((metric, i) => (
                              <div key={i} className="bg-[#252525] rounded-lg p-3 flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: benefit.color }} />
                                <span className="text-xs text-[#8b949e]">{metric}</span>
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

            {/* ROI Highlight */}
            <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-[#3fb950] mb-4">Return on Investment</h3>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-[#3fb950] mb-1">90%</div>
                    <p className="text-xs text-[#8b949e]">Reduction in context-setting time</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#a78bfa] mb-1">5x</div>
                    <p className="text-xs text-[#8b949e]">Faster project resumption</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#f0883e] mb-1">100%</div>
                    <p className="text-xs text-[#8b949e]">Decision traceability</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Implementation View */}
        {activeView === "implementation" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Implementation Levels</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Choose the implementation depth that matches your needs.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {implementationLevels.map((level) => {
                  const Icon = level.icon;
                  return (
                    <div
                      key={level.level}
                      className="bg-[#1e1e1e] rounded-xl p-5 border-t-4"
                      style={{ borderColor: level.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${level.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: level.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium" style={{ color: level.color }}>{level.level}</h3>
                          <p className="text-xs text-[#6e7681]">{level.description}</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        {level.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 mt-1 flex-shrink-0" style={{ color: level.color }} />
                            <span className="text-xs text-[#8b949e]">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-[#252525] rounded-lg p-3 text-center">
                        <Clock className="w-4 h-4 mx-auto mb-1" style={{ color: level.color }} />
                        <span className="text-xs text-[#6e7681]">{level.timeline}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recommendation */}
            <section className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <MessageSquare className="w-6 h-6 text-[#a78bfa] flex-shrink-0" />
                <div>
                  <h3 className="text-base font-medium text-[#a78bfa] mb-2">Our Recommendation</h3>
                  <p className="text-sm text-[#8b949e]">
                    Start with the <span className="text-[#3fb950] font-medium">Basic</span> implementation to understand the methodology.
                    Once your team is comfortable, graduate to <span className="text-[#a78bfa] font-medium">Advanced</span> for team collaboration features.
                    <span className="text-[#f0883e] font-medium"> Enterprise</span> is ideal for organizations requiring governance and compliance.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Getting Started View */}
        {activeView === "getting-started" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-6">
                <Rocket className="w-6 h-6 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">Getting Started</h2>
              </div>

              <div className="space-y-4">
                {gettingStartedSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.number} className="flex items-start gap-4 bg-[#1e1e1e] rounded-lg p-5">
                      <div className="w-10 h-10 rounded-full bg-[#3fb950]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-[#3fb950]">{step.number}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="w-4 h-4 text-[#3fb950]" />
                          <h3 className="text-base font-medium text-[#e6edf3]">{step.title}</h3>
                        </div>
                        <p className="text-sm text-[#8b949e] mb-3">{step.description}</p>
                        <div className="bg-[#252525] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
                          {step.command}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Next Steps */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What&apos;s Next?</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border border-[#333] hover:border-[#58a6ff] transition-colors cursor-pointer">
                  <BookOpen className="w-5 h-5 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Read the Docs</h3>
                  <p className="text-xs text-[#6e7681]">Deep dive into configuration options and best practices</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border border-[#333] hover:border-[#a78bfa] transition-colors cursor-pointer">
                  <Users className="w-5 h-5 text-[#a78bfa] mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Join Community</h3>
                  <p className="text-xs text-[#6e7681]">Connect with other teams using the methodology</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border border-[#333] hover:border-[#f0883e] transition-colors cursor-pointer">
                  <Sparkles className="w-5 h-5 text-[#f0883e] mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Explore Templates</h3>
                  <p className="text-xs text-[#6e7681]">Pre-built configurations for common use cases</p>
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-r from-[#3fb950]/20 to-[#58a6ff]/20 border border-[#3fb950]/30 rounded-xl p-6 text-center">
              <h3 className="text-lg font-semibold text-[#e6edf3] mb-2">Ready to Transform Your AI Workflow?</h3>
              <p className="text-sm text-[#8b949e] mb-4">
                Start with the basic implementation today and experience persistent AI context.
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#3fb950] text-[#0d1117] px-4 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-[#3fb950]/90 transition-colors">
                  Get Started Now
                </div>
                <div className="bg-[#252525] text-[#e6edf3] px-4 py-2 rounded-lg text-sm font-medium cursor-pointer hover:bg-[#333] transition-colors border border-[#333]">
                  View Examples
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
