"use client";

import { useState } from "react";
import {
  Map,
  AlertTriangle,
  Bug,
  BarChart3,
  FileText,
  Search,
  ClipboardList,
  Play,
  CheckCircle,
  XCircle,
  Lightbulb,
  Target,
  Users,
  Building2,
  Database,
  Server,
  Zap,
  Clock,
  Calendar,
  TrendingUp,
  Shield,
  TestTube,
  UserCheck,
  Code,
  ArrowRight,
  Folder,
  MessageSquare,
  Settings,
  Layers,
  GitBranch,
  Eye,
  Rocket,
  Sparkles,
  BookOpen,
  HelpCircle
} from "lucide-react";

type ViewId = "vision" | "critical" | "methodology" | "crm" | "development" | "metrics" | "testing";

// Critical Issues Data
const criticalIssues = [
  {
    id: "file-tree",
    title: "File Tree Update Bug",
    priority: 1,
    icon: Bug,
    color: "#f85149",
    problem: "File tree panel does not reliably update after file operations (create, delete, rename). Users must manually refresh or collapse/expand folders to see changes.",
    impact: [
      "Poor user experience - users don't trust the UI",
      "Confusion about whether operations succeeded",
      "Workflow interruption requiring manual refresh"
    ],
    status: "Under Investigation",
    investigation: [
      "Check file watcher event handling in tree component",
      "Review state management for file system changes",
      "Test across different file operation scenarios",
      "Examine debouncing/throttling of refresh calls"
    ]
  },
  {
    id: "progress-bar",
    title: "Progress Bar Issues",
    priority: 1,
    icon: BarChart3,
    color: "#f0883e",
    problem: "Progress indicators show inconsistent states - sometimes stuck at partial completion, other times jumping erratically. Visual feedback does not match actual operation progress.",
    impact: [
      "Users cannot gauge operation completion time",
      "Uncertainty about whether operations are stalled",
      "Frustration with unreliable visual feedback"
    ],
    status: "Needs Root Cause Analysis",
    investigation: [
      "Audit progress calculation logic",
      "Review async operation tracking",
      "Test with various file sizes and counts",
      "Check for race conditions in state updates"
    ]
  }
];

// Claude MD Methodology Data
const methodologyPhases = {
  currentState: {
    title: "Current State",
    description: "CLAUDE.md works well for single-session tasks but struggles with multi-session complex projects. Users often restart explanations.",
    pain: [
      "Context lost between sessions",
      "Inconsistent ticket creation",
      "No standardized discovery process"
    ]
  },
  desiredState: {
    title: "Desired Methodology",
    description: "A structured 3-phase approach that ensures thorough understanding before action, with persistent context across sessions."
  },
  phases: [
    {
      id: "discovery",
      title: "Discovery Phase",
      icon: Search,
      color: "#a78bfa",
      description: "Deep understanding before any planning or execution",
      questionsFramework: {
        title: "Questions Framework",
        categories: [
          {
            name: "Context Questions",
            questions: [
              "What problem are we solving?",
              "Who are the stakeholders?",
              "What does success look like?"
            ]
          },
          {
            name: "Scope Questions",
            questions: [
              "What's in scope vs out of scope?",
              "What are the constraints?",
              "What's the timeline?"
            ]
          },
          {
            name: "Technical Questions",
            questions: [
              "What existing systems are involved?",
              "What integrations are needed?",
              "What are the technical risks?"
            ]
          }
        ]
      }
    },
    {
      id: "planning",
      title: "Requirements & Planning Phase",
      icon: ClipboardList,
      color: "#58a6ff",
      description: "Structured planning with clear deliverables",
      outputs: [
        "Formal requirements document",
        "Phased roadmap with milestones",
        "Risk assessment and mitigation",
        "Resource allocation plan",
        "Success criteria definition"
      ]
    },
    {
      id: "execution",
      title: "Execution Phase",
      icon: Play,
      color: "#3fb950",
      description: "Systematic implementation with progress tracking",
      outputs: [
        "Iterative development cycles",
        "Regular progress updates",
        "Blocker identification and resolution",
        "Quality checkpoints",
        "Documentation as we go"
      ]
    }
  ],
  implementationRequirements: [
    "Mandatory ticket creation for all multi-session work",
    "Standardized roadmap templates",
    "Progress persistence in ticket files",
    "Session handoff documentation",
    "Automatic context loading on session start"
  ]
};

// CRM Opportunity Data
const crmData = {
  vision: "Transform My Jarvis App into a personal relationship management hub that helps users maintain meaningful connections with their network.",
  principles: [
    { name: "Privacy First", description: "All data stored locally, user owns their information" },
    { name: "Low Friction", description: "Quick capture, easy retrieval, minimal maintenance" },
    { name: "AI-Augmented", description: "Smart suggestions, not automation" },
    { name: "Relationship-Centric", description: "Focus on people, not transactions" }
  ],
  useCases: [
    {
      title: "Meeting Prep",
      description: "Before a meeting, quickly review history with a contact - last conversations, shared interests, pending items",
      icon: Users
    },
    {
      title: "Follow-up Reminders",
      description: "AI suggests when to reconnect based on interaction patterns and relationship importance",
      icon: Clock
    },
    {
      title: "Context Capture",
      description: "Quick notes after conversations - what was discussed, action items, personal details shared",
      icon: MessageSquare
    },
    {
      title: "Network Insights",
      description: "Understand your network - who you're neglecting, who might help with current projects",
      icon: TrendingUp
    },
    {
      title: "Relationship Health",
      description: "Track relationship strength over time, get alerts when connections are fading",
      icon: Target
    }
  ],
  architectureOptions: [
    {
      id: "document",
      title: "Option A: Document-Based CRM",
      color: "#58a6ff",
      description: "Store all contact data in markdown files within the agent-workspace",
      pros: [
        "Fully portable - just files",
        "Version controlled with git",
        "Human readable/editable",
        "No external dependencies"
      ],
      cons: [
        "Limited query capability",
        "No relational data",
        "Scaling challenges with large networks"
      ]
    },
    {
      id: "database",
      title: "Option B: Database + MCP Integration",
      color: "#a78bfa",
      description: "Use SQLite or similar for structured storage, exposed via MCP server",
      pros: [
        "Full query capability",
        "Relational data support",
        "Better performance at scale",
        "Complex filtering/sorting"
      ],
      cons: [
        "Additional infrastructure",
        "Less portable",
        "Requires MCP server maintenance"
      ]
    },
    {
      id: "hybrid",
      title: "Recommended: Hybrid Approach",
      color: "#3fb950",
      description: "Documents for content and context, lightweight database for indexing and queries",
      approach: [
        "Markdown files for rich contact notes and history",
        "SQLite for relationship metadata and fast queries",
        "MCP server for AI access to both systems",
        "Sync layer to keep document and DB in alignment"
      ]
    }
  ]
};

// Development Requirements Data
const developmentRequirements = [
  {
    id: "sprint1",
    title: "Immediate (Sprint 1)",
    timeline: "Week 1-2",
    color: "#f85149",
    icon: Zap,
    items: [
      "Fix file tree update bug",
      "Address progress bar inconsistencies",
      "Implement basic error logging",
      "Add user feedback mechanism for bugs"
    ]
  },
  {
    id: "sprint23",
    title: "Short Term (Sprint 2-3)",
    timeline: "Week 3-6",
    color: "#f0883e",
    icon: Clock,
    items: [
      "Implement discovery phase workflow",
      "Create standardized roadmap templates",
      "Add session context persistence",
      "Build ticket creation automation"
    ]
  },
  {
    id: "sprint46",
    title: "Medium Term (Sprint 4-6)",
    timeline: "Week 7-12",
    color: "#58a6ff",
    icon: Calendar,
    items: [
      "Build CRM document structure",
      "Create contact management UI",
      "Implement relationship tracking",
      "Add AI-powered suggestions"
    ]
  },
  {
    id: "longterm",
    title: "Long Term",
    timeline: "Quarter 2+",
    color: "#a78bfa",
    icon: Rocket,
    items: [
      "Full CRM hybrid architecture",
      "Network visualization",
      "Integration with external tools",
      "Enterprise features and multi-user support"
    ]
  }
];

// Success Metrics Data
const successMetrics = {
  technical: {
    title: "Technical Metrics",
    icon: Code,
    color: "#58a6ff",
    metrics: [
      { name: "File tree refresh latency", target: "< 100ms" },
      { name: "Progress bar accuracy", target: "> 95%" },
      { name: "Session context load time", target: "< 2s" },
      { name: "Error rate", target: "< 0.1%" }
    ]
  },
  userExperience: {
    title: "User Experience Metrics",
    icon: Users,
    color: "#3fb950",
    metrics: [
      { name: "Task completion rate", target: "> 90%" },
      { name: "Session resumption success", target: "> 95%" },
      { name: "User satisfaction score", target: "> 4.5/5" },
      { name: "Context re-explanation frequency", target: "< 10%" }
    ]
  },
  business: {
    title: "Business Metrics",
    icon: TrendingUp,
    color: "#f0883e",
    metrics: [
      { name: "User retention (30-day)", target: "> 80%" },
      { name: "Feature adoption rate", target: "> 60%" },
      { name: "Support ticket reduction", target: "> 40%" },
      { name: "Net Promoter Score", target: "> 50" }
    ]
  }
};

// Testing Strategy Data
const testingStrategy = {
  userTesting: {
    title: "User Testing",
    icon: UserCheck,
    color: "#a78bfa",
    categories: [
      {
        name: "Usability Testing",
        items: [
          "Task completion scenarios",
          "Navigation flow testing",
          "Error recovery testing",
          "First-time user experience"
        ]
      },
      {
        name: "Acceptance Testing",
        items: [
          "Feature requirement validation",
          "Edge case handling",
          "Cross-browser compatibility",
          "Accessibility compliance"
        ]
      }
    ]
  },
  technicalTesting: {
    title: "Technical Testing",
    icon: TestTube,
    color: "#58a6ff",
    categories: [
      {
        name: "Unit Testing",
        items: [
          "Component-level tests",
          "Utility function coverage",
          "State management tests",
          "Hook behavior validation"
        ]
      },
      {
        name: "Integration Testing",
        items: [
          "File system operations",
          "MCP server communication",
          "Session persistence",
          "Multi-component workflows"
        ]
      },
      {
        name: "Performance Testing",
        items: [
          "Load time benchmarks",
          "Memory usage profiling",
          "File operation throughput",
          "Concurrent user simulation"
        ]
      }
    ]
  }
};

export default function Roadmap() {
  const [activeView, setActiveView] = useState<ViewId>("vision");
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);
  const [expandedArch, setExpandedArch] = useState<string | null>(null);

  const views = [
    { id: "vision" as ViewId, label: "Vision", icon: Eye },
    { id: "critical" as ViewId, label: "Critical Issues", icon: AlertTriangle },
    { id: "methodology" as ViewId, label: "Methodology", icon: BookOpen },
    { id: "crm" as ViewId, label: "CRM Opportunity", icon: Users },
    { id: "development" as ViewId, label: "Development", icon: Code },
    { id: "metrics" as ViewId, label: "Metrics", icon: TrendingUp },
    { id: "testing" as ViewId, label: "Testing", icon: TestTube },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Product Roadmap</h1>
              <p className="text-sm text-[#6e7681]">Strategic Direction and Development Priorities</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Living Document
          </div>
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

        {/* Vision View */}
        {activeView === "vision" && (
          <div className="space-y-6">
            {/* Vision Statement */}
            <section className="bg-gradient-to-r from-[#58a6ff]/10 to-[#a78bfa]/10 border border-[#58a6ff]/30 rounded-xl p-8 text-center">
              <Sparkles className="w-10 h-10 text-[#58a6ff] mx-auto mb-4" />
              <h2 className="text-xl font-bold text-[#e6edf3] mb-4">Our Vision</h2>
              <p className="text-lg text-[#8b949e] max-w-3xl mx-auto leading-relaxed">
                To create the most effective AI-augmented development environment that eliminates context loss,
                enables seamless session continuity, and transforms how developers collaborate with AI assistants
                on complex, long-running projects.
              </p>
            </section>

            {/* Core Objectives */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Objectives</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-5 border-t-4 border-[#3fb950]">
                  <Shield className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-base font-medium text-[#3fb950] mb-2">Stability First</h3>
                  <p className="text-sm text-[#8b949e]">
                    Resolve critical bugs that undermine user trust and workflow reliability.
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-5 border-t-4 border-[#58a6ff]">
                  <Layers className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-base font-medium text-[#58a6ff] mb-2">Structured Methodology</h3>
                  <p className="text-sm text-[#8b949e]">
                    Implement discovery-first approach for better project understanding.
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-5 border-t-4 border-[#a78bfa]">
                  <Users className="w-6 h-6 text-[#a78bfa] mb-3" />
                  <h3 className="text-base font-medium text-[#a78bfa] mb-2">Relationship Intelligence</h3>
                  <p className="text-sm text-[#8b949e]">
                    Expand into personal CRM to help users maintain their professional network.
                  </p>
                </div>
              </div>
            </section>

            {/* Roadmap Overview */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Strategic Timeline</h2>
              <div className="flex items-center justify-between gap-4">
                {developmentRequirements.map((phase, i) => {
                  const Icon = phase.icon;
                  return (
                    <div key={phase.id} className="flex items-center flex-1">
                      <div className="bg-[#252525] rounded-lg p-4 text-center flex-1" style={{ borderTop: `3px solid ${phase.color}` }}>
                        <Icon className="w-5 h-5 mx-auto mb-2" style={{ color: phase.color }} />
                        <div className="text-sm font-medium text-[#e6edf3]">{phase.title}</div>
                        <div className="text-xs text-[#6e7681] mt-1">{phase.timeline}</div>
                      </div>
                      {i < developmentRequirements.length - 1 && (
                        <ArrowRight className="w-5 h-5 text-[#6e7681] mx-2 flex-shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Critical Issues View */}
        {activeView === "critical" && (
          <div className="space-y-6">
            <section className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#f85149]">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-medium">Priority 1: These issues must be resolved before new feature development</span>
              </div>
            </section>

            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Critical Issues</h2>

              <div className="space-y-4">
                {criticalIssues.map((issue) => {
                  const Icon = issue.icon;
                  const isExpanded = expandedIssue === issue.id;
                  return (
                    <div
                      key={issue.id}
                      className="bg-[#1e1e1e] rounded-lg overflow-hidden cursor-pointer"
                      onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                    >
                      <div className="p-5">
                        <div className="flex items-center gap-4 mb-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${issue.color}20` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: issue.color }} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-base font-medium text-[#e6edf3]">{issue.title}</h3>
                              <span className="text-xs px-2 py-0.5 rounded bg-[#f85149]/20 text-[#f85149]">
                                P{issue.priority}
                              </span>
                            </div>
                            <p className="text-xs text-[#6e7681] mt-1">{issue.status}</p>
                          </div>
                          <ArrowRight className={`w-5 h-5 text-[#6e7681] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                        </div>

                        <div className="bg-[#252525] rounded-lg p-4">
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">Problem</h4>
                          <p className="text-sm text-[#8b949e]">{issue.problem}</p>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-0 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#252525] rounded-lg p-4">
                              <h4 className="text-xs font-medium text-[#f85149] mb-3 flex items-center gap-2">
                                <XCircle className="w-4 h-4" />
                                Impact
                              </h4>
                              <div className="space-y-2">
                                {issue.impact.map((item, i) => (
                                  <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                    <span className="text-[#f85149]">-</span>
                                    {item}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-[#252525] rounded-lg p-4">
                              <h4 className="text-xs font-medium text-[#58a6ff] mb-3 flex items-center gap-2">
                                <Search className="w-4 h-4" />
                                Investigation Needed
                              </h4>
                              <div className="space-y-2">
                                {issue.investigation.map((item, i) => (
                                  <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                    <CheckCircle className="w-3 h-3 mt-1 text-[#58a6ff] flex-shrink-0" />
                                    {item}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Methodology View */}
        {activeView === "methodology" && (
          <div className="space-y-6">
            <section className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#a78bfa]">
                <Lightbulb className="w-5 h-5" />
                <span className="font-medium">Priority 1: CLAUDE.md Methodology Enhancement</span>
              </div>
            </section>

            {/* Current vs Desired State */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">State Analysis</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#f85149]/5 border-2 border-[#f85149]/30 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <XCircle className="w-5 h-5 text-[#f85149]" />
                    <h3 className="text-base font-semibold text-[#f85149]">{methodologyPhases.currentState.title}</h3>
                  </div>
                  <p className="text-sm text-[#8b949e] mb-4">{methodologyPhases.currentState.description}</p>
                  <div className="space-y-2">
                    {methodologyPhases.currentState.pain.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                        <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#3fb950]/5 border-2 border-[#3fb950]/30 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-base font-semibold text-[#3fb950]">{methodologyPhases.desiredState.title}</h3>
                  </div>
                  <p className="text-sm text-[#8b949e]">{methodologyPhases.desiredState.description}</p>
                </div>
              </div>
            </section>

            {/* Three Phases */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Three-Phase Approach</h2>
              <div className="space-y-4">
                {methodologyPhases.phases.map((phase) => {
                  const Icon = phase.icon;
                  return (
                    <div key={phase.id} className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${phase.color}` }}>
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${phase.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: phase.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium" style={{ color: phase.color }}>{phase.title}</h3>
                          <p className="text-sm text-[#8b949e]">{phase.description}</p>
                        </div>
                      </div>

                      {/* Discovery Phase - Questions Framework */}
                      {phase.questionsFramework && (
                        <div className="bg-[#252525] rounded-lg p-4">
                          <h4 className="text-sm font-medium text-[#e6edf3] mb-4">{phase.questionsFramework.title}</h4>
                          <div className="grid grid-cols-3 gap-4">
                            {phase.questionsFramework.categories.map((cat, i) => (
                              <div key={i} className="bg-[#1e1e1e] rounded-lg p-3">
                                <h5 className="text-xs font-medium mb-3" style={{ color: phase.color }}>{cat.name}</h5>
                                <div className="space-y-2">
                                  {cat.questions.map((q, j) => (
                                    <div key={j} className="flex items-start gap-2 text-xs text-[#8b949e]">
                                      <HelpCircle className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: phase.color }} />
                                      {q}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Other phases - Outputs */}
                      {phase.outputs && (
                        <div className="bg-[#252525] rounded-lg p-4">
                          <h4 className="text-xs font-medium text-[#6e7681] mb-3">Key Outputs</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {phase.outputs.map((output, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                                <CheckCircle className="w-4 h-4" style={{ color: phase.color }} />
                                {output}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Implementation Requirements */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Requirements</h2>
              <div className="grid grid-cols-2 gap-3">
                {methodologyPhases.implementationRequirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-4">
                    <CheckCircle className="w-5 h-5 text-[#3fb950] flex-shrink-0" />
                    <span className="text-sm text-[#8b949e]">{req}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* CRM Opportunity View */}
        {activeView === "crm" && (
          <div className="space-y-6">
            <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#3fb950]">
                <Target className="w-5 h-5" />
                <span className="font-medium">Priority 2: Strategic Growth Opportunity</span>
              </div>
            </section>

            {/* Vision */}
            <section className="bg-gradient-to-r from-[#3fb950]/10 to-[#58a6ff]/10 border border-[#3fb950]/30 rounded-xl p-6 text-center">
              <Users className="w-10 h-10 text-[#3fb950] mx-auto mb-4" />
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-3">CRM Vision</h2>
              <p className="text-sm text-[#8b949e] max-w-2xl mx-auto">{crmData.vision}</p>
            </section>

            {/* Key Principles */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Key Principles</h2>
              <div className="grid grid-cols-4 gap-4">
                {crmData.principles.map((principle, i) => (
                  <div key={i} className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-[#3fb950]/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-bold text-[#3fb950]">{i + 1}</span>
                    </div>
                    <h3 className="text-sm font-medium text-[#3fb950] mb-2">{principle.name}</h3>
                    <p className="text-xs text-[#8b949e]">{principle.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Use Cases */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Use Cases</h2>
              <div className="grid grid-cols-2 gap-4">
                {crmData.useCases.map((useCase, i) => {
                  const Icon = useCase.icon;
                  const colors = ["#58a6ff", "#a78bfa", "#3fb950", "#f0883e", "#f85149"];
                  const color = colors[i % colors.length];
                  return (
                    <div key={i} className="bg-[#1e1e1e] rounded-lg p-5 flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color }} />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{useCase.title}</h3>
                        <p className="text-xs text-[#8b949e]">{useCase.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Architecture Options */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Architecture Options</h2>
              <div className="space-y-4">
                {crmData.architectureOptions.map((option) => {
                  const isExpanded = expandedArch === option.id;
                  const isRecommended = option.id === "hybrid";
                  return (
                    <div
                      key={option.id}
                      className={`bg-[#1e1e1e] rounded-lg overflow-hidden cursor-pointer transition-all ${
                        isRecommended ? 'border-2 border-[#3fb950]' : 'border border-[#333]'
                      }`}
                      onClick={() => setExpandedArch(isExpanded ? null : option.id)}
                    >
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {option.id === "document" && <Folder className="w-5 h-5" style={{ color: option.color }} />}
                            {option.id === "database" && <Database className="w-5 h-5" style={{ color: option.color }} />}
                            {option.id === "hybrid" && <Server className="w-5 h-5" style={{ color: option.color }} />}
                            <h3 className="text-base font-medium" style={{ color: option.color }}>{option.title}</h3>
                          </div>
                          {isRecommended && (
                            <span className="text-xs px-2 py-1 rounded bg-[#3fb950]/20 text-[#3fb950]">Recommended</span>
                          )}
                        </div>
                        <p className="text-sm text-[#8b949e]">{option.description}</p>
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-5 space-y-4">
                          {option.pros && option.cons && (
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-[#252525] rounded-lg p-4">
                                <h4 className="text-xs font-medium text-[#3fb950] mb-3 flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4" />
                                  Pros
                                </h4>
                                <div className="space-y-2">
                                  {option.pros.map((item, i) => (
                                    <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                      <span className="text-[#3fb950]">+</span>
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="bg-[#252525] rounded-lg p-4">
                                <h4 className="text-xs font-medium text-[#f85149] mb-3 flex items-center gap-2">
                                  <XCircle className="w-4 h-4" />
                                  Cons
                                </h4>
                                <div className="space-y-2">
                                  {option.cons.map((item, i) => (
                                    <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                      <span className="text-[#f85149]">-</span>
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {option.approach && (
                            <div className="bg-[#252525] rounded-lg p-4">
                              <h4 className="text-xs font-medium text-[#3fb950] mb-3">Hybrid Approach</h4>
                              <div className="grid grid-cols-2 gap-2">
                                {option.approach.map((item, i) => (
                                  <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                    <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                                    {item}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Development View */}
        {activeView === "development" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Development Requirements</h2>

              <div className="space-y-4">
                {developmentRequirements.map((phase) => {
                  const Icon = phase.icon;
                  return (
                    <div key={phase.id} className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${phase.color}` }}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${phase.color}20` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: phase.color }} />
                          </div>
                          <div>
                            <h3 className="text-base font-medium" style={{ color: phase.color }}>{phase.title}</h3>
                            <p className="text-xs text-[#6e7681]">{phase.timeline}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {phase.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                            <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: phase.color }} />
                            <span className="text-sm text-[#8b949e]">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Timeline Visual */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Development Timeline</h2>
              <div className="relative">
                <div className="absolute top-5 left-0 right-0 h-1 bg-[#333] rounded"></div>
                <div className="flex justify-between relative">
                  {developmentRequirements.map((phase, i) => (
                    <div key={phase.id} className="flex flex-col items-center w-1/4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center z-10 mb-3"
                        style={{ backgroundColor: phase.color }}
                      >
                        <span className="text-sm font-bold text-[#0d1117]">{i + 1}</span>
                      </div>
                      <div className="text-xs font-medium text-center" style={{ color: phase.color }}>{phase.title}</div>
                      <div className="text-xs text-[#6e7681] text-center mt-1">{phase.timeline}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Metrics View */}
        {activeView === "metrics" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Success Metrics</h2>

              <div className="space-y-6">
                {/* Technical Metrics */}
                <div className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${successMetrics.technical.color}` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <Code className="w-5 h-5" style={{ color: successMetrics.technical.color }} />
                    <h3 className="text-base font-medium" style={{ color: successMetrics.technical.color }}>
                      {successMetrics.technical.title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {successMetrics.technical.metrics.map((metric, i) => (
                      <div key={i} className="bg-[#252525] rounded-lg p-4 text-center">
                        <div className="text-lg font-bold" style={{ color: successMetrics.technical.color }}>{metric.target}</div>
                        <div className="text-xs text-[#8b949e] mt-1">{metric.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* User Experience Metrics */}
                <div className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${successMetrics.userExperience.color}` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-5 h-5" style={{ color: successMetrics.userExperience.color }} />
                    <h3 className="text-base font-medium" style={{ color: successMetrics.userExperience.color }}>
                      {successMetrics.userExperience.title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {successMetrics.userExperience.metrics.map((metric, i) => (
                      <div key={i} className="bg-[#252525] rounded-lg p-4 text-center">
                        <div className="text-lg font-bold" style={{ color: successMetrics.userExperience.color }}>{metric.target}</div>
                        <div className="text-xs text-[#8b949e] mt-1">{metric.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Business Metrics */}
                <div className="bg-[#1e1e1e] rounded-lg p-5" style={{ borderLeft: `4px solid ${successMetrics.business.color}` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-5 h-5" style={{ color: successMetrics.business.color }} />
                    <h3 className="text-base font-medium" style={{ color: successMetrics.business.color }}>
                      {successMetrics.business.title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {successMetrics.business.metrics.map((metric, i) => (
                      <div key={i} className="bg-[#252525] rounded-lg p-4 text-center">
                        <div className="text-lg font-bold" style={{ color: successMetrics.business.color }}>{metric.target}</div>
                        <div className="text-xs text-[#8b949e] mt-1">{metric.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Testing View */}
        {activeView === "testing" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Testing Strategy</h2>

              <div className="grid grid-cols-2 gap-6">
                {/* User Testing */}
                <div className="bg-[#1e1e1e] rounded-xl p-5" style={{ borderTop: `4px solid ${testingStrategy.userTesting.color}` }}>
                  <div className="flex items-center gap-3 mb-6">
                    <UserCheck className="w-6 h-6" style={{ color: testingStrategy.userTesting.color }} />
                    <h3 className="text-base font-medium" style={{ color: testingStrategy.userTesting.color }}>
                      {testingStrategy.userTesting.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {testingStrategy.userTesting.categories.map((cat, i) => (
                      <div key={i} className="bg-[#252525] rounded-lg p-4">
                        <h4 className="text-sm font-medium text-[#e6edf3] mb-3">{cat.name}</h4>
                        <div className="space-y-2">
                          {cat.items.map((item, j) => (
                            <div key={j} className="flex items-center gap-2 text-sm text-[#8b949e]">
                              <CheckCircle className="w-4 h-4" style={{ color: testingStrategy.userTesting.color }} />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Testing */}
                <div className="bg-[#1e1e1e] rounded-xl p-5" style={{ borderTop: `4px solid ${testingStrategy.technicalTesting.color}` }}>
                  <div className="flex items-center gap-3 mb-6">
                    <TestTube className="w-6 h-6" style={{ color: testingStrategy.technicalTesting.color }} />
                    <h3 className="text-base font-medium" style={{ color: testingStrategy.technicalTesting.color }}>
                      {testingStrategy.technicalTesting.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {testingStrategy.technicalTesting.categories.map((cat, i) => (
                      <div key={i} className="bg-[#252525] rounded-lg p-4">
                        <h4 className="text-sm font-medium text-[#e6edf3] mb-3">{cat.name}</h4>
                        <div className="space-y-2">
                          {cat.items.map((item, j) => (
                            <div key={j} className="flex items-center gap-2 text-sm text-[#8b949e]">
                              <CheckCircle className="w-4 h-4" style={{ color: testingStrategy.technicalTesting.color }} />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Testing Principles */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Testing Principles</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Test Early</h3>
                  <p className="text-xs text-[#8b949e]">
                    Write tests alongside feature development, not after.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Test Often</h3>
                  <p className="text-xs text-[#8b949e]">
                    Run automated tests on every commit via CI/CD.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Test Realistically</h3>
                  <p className="text-xs text-[#8b949e]">
                    Use production-like data and scenarios for meaningful results.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
