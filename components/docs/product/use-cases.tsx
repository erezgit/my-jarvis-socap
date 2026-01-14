"use client";

import { useState } from "react";
import {
  Search,
  Building2,
  PenTool,
  FileText,
  BookOpen,
  Calendar,
  Users,
  Ticket,
  FolderOpen,
  Clock,
  Target,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  TrendingUp,
  Repeat,
  Brain,
  Zap,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  BarChart3,
  AlertTriangle,
  Sparkles,
  Database,
  Layers,
  Play
} from "lucide-react";

type ViewId = "problem" | "use-cases" | "patterns" | "success-factors" | "insight";

// The 6 use cases
const useCases = [
  {
    id: "research",
    number: 1,
    title: "Deep Research & Synthesis",
    user: "iddo",
    icon: Search,
    color: "#58a6ff",
    stats: { tickets: 22 },
    problem: "Need to gather, analyze, and synthesize information from multiple sources into coherent insights and actionable recommendations",
    solution: "AI-powered research assistant that can read documents, search information, track research threads across sessions, and produce synthesized reports",
    metrics: [
      "Hours of manual research reduced",
      "Source quality improved",
      "Synthesis accuracy increased"
    ],
    examples: [
      "Market research and competitive analysis",
      "Academic literature review",
      "Technology evaluation and comparison",
      "Strategic option analysis"
    ]
  },
  {
    id: "operations",
    number: 2,
    title: "Business Operations Hub",
    user: "daniel-stern",
    icon: Building2,
    color: "#3fb950",
    stats: { docs: 79 },
    problem: "Managing multiple operational processes, documents, and workflows across a complex organization",
    solution: "Centralized AI operations hub that maintains context across all business processes, tracks decisions, and provides consistent operational support",
    metrics: [
      "Process documentation coverage",
      "Decision traceability improved",
      "Onboarding time reduced"
    ],
    examples: [
      "Standard operating procedures",
      "Process documentation",
      "Workflow automation",
      "Cross-team coordination"
    ]
  },
  {
    id: "content",
    number: 3,
    title: "Content Creation Pipeline",
    user: "liron / Dan Ariely",
    icon: PenTool,
    color: "#a78bfa",
    stats: { tickets: 9, booksChunked: 3 },
    problem: "Creating high-quality content at scale while maintaining voice, consistency, and leveraging existing knowledge assets",
    solution: "Content pipeline that chunks source material, maintains author voice, and produces consistent content across formats and channels",
    metrics: [
      "Content production velocity",
      "Voice consistency score",
      "Source material utilization"
    ],
    examples: [
      "Book content repurposing",
      "Blog and article creation",
      "Social media content",
      "Newsletter production"
    ]
  },
  {
    id: "technical-docs",
    number: 4,
    title: "Technical Documentation",
    user: "elad",
    icon: FileText,
    color: "#f0883e",
    stats: { tickets: 7 },
    problem: "Creating and maintaining accurate, up-to-date technical documentation that reflects actual system behavior",
    solution: "AI documentation assistant that reads code, understands architecture, and produces accurate technical docs with automatic updates",
    metrics: [
      "Documentation coverage",
      "Accuracy vs codebase",
      "Update frequency"
    ],
    examples: [
      "API documentation",
      "Architecture diagrams",
      "Code comments and docstrings",
      "System runbooks"
    ]
  },
  {
    id: "learning",
    number: 5,
    title: "Knowledge Extraction & Learning",
    user: "omer",
    icon: BookOpen,
    color: "#f85149",
    stats: { tickets: 4 },
    problem: "Extracting actionable knowledge from large volumes of information and making it accessible for learning",
    solution: "Knowledge extraction system that distills complex information into digestible learning formats with personalized delivery",
    metrics: [
      "Knowledge retention rate",
      "Learning time reduced",
      "Concept coverage"
    ],
    examples: [
      "Course material digests",
      "Book summaries",
      "Concept explanations",
      "Learning path generation"
    ]
  },
  {
    id: "planning",
    number: 6,
    title: "Organizational Planning",
    user: "tamar",
    icon: Calendar,
    color: "#d29922",
    stats: { tickets: 5 },
    problem: "Strategic planning and coordination across teams, projects, and timelines with clear visibility and accountability",
    solution: "Planning assistant that maintains organizational context, tracks dependencies, and provides planning recommendations based on history",
    metrics: [
      "Planning accuracy",
      "Dependency visibility",
      "Timeline predictability"
    ],
    examples: [
      "Quarterly planning",
      "Resource allocation",
      "Roadmap development",
      "Cross-team coordination"
    ]
  }
];

// User journey patterns
const journeyPatterns = [
  {
    id: "research",
    name: "Research Pattern",
    color: "#58a6ff",
    icon: Search,
    stages: ["Gather", "Analyze", "Synthesize", "Report"],
    description: "Start with questions, end with insights",
    typical: "iddo, omer"
  },
  {
    id: "operations",
    name: "Operations Pattern",
    color: "#3fb950",
    icon: Building2,
    stages: ["Document", "Systematize", "Automate", "Optimize"],
    description: "Start with chaos, end with systems",
    typical: "daniel-stern"
  },
  {
    id: "learning",
    name: "Learning Pattern",
    color: "#f85149",
    icon: BookOpen,
    stages: ["Consume", "Distill", "Apply", "Retain"],
    description: "Start with content, end with knowledge",
    typical: "omer"
  },
  {
    id: "planning",
    name: "Planning Pattern",
    color: "#d29922",
    icon: Calendar,
    stages: ["Assess", "Plan", "Execute", "Review"],
    description: "Start with goals, end with outcomes",
    typical: "tamar"
  }
];

// Common success factors
const successFactors = [
  {
    id: "persistence",
    title: "Context Persistence",
    icon: Database,
    color: "#58a6ff",
    description: "All successful use cases leverage the ticket system to maintain context across sessions, eliminating repetitive explanations",
    example: "Daniel's 79 docs built over time, not recreated each session"
  },
  {
    id: "structure",
    title: "Structured Input",
    icon: Layers,
    color: "#a78bfa",
    description: "Users who chunk and organize their input materials see dramatically better output quality and consistency",
    example: "Liron's 3 chunked books enable consistent content extraction"
  },
  {
    id: "iteration",
    title: "Iterative Refinement",
    icon: RefreshCw,
    color: "#3fb950",
    description: "The most successful outcomes come from multiple sessions of refinement, not single-shot interactions",
    example: "Iddo's 22 research tickets represent iterative deepening"
  },
  {
    id: "clear-output",
    title: "Clear Output Goals",
    icon: Target,
    color: "#f0883e",
    description: "Users with defined output formats and success criteria achieve measurably better results",
    example: "Technical docs with specific format requirements"
  }
];

// Core problems
const coreProblems = [
  {
    id: "hard",
    title: "Knowledge Work is Hard",
    icon: Brain,
    color: "#f85149",
    description: "Research, analysis, synthesis, and creation require significant cognitive effort and expertise"
  },
  {
    id: "time",
    title: "Time is Scarce",
    icon: Clock,
    color: "#f0883e",
    description: "Professionals have limited hours but unlimited demands on their knowledge work capacity"
  },
  {
    id: "repetition",
    title: "Repetition is Wasteful",
    icon: Repeat,
    color: "#d29922",
    description: "Re-explaining context, re-doing research, and re-creating content drains productivity"
  }
];

export default function UseCases() {
  const [activeView, setActiveView] = useState<ViewId>("problem");
  const [expandedUseCase, setExpandedUseCase] = useState<string | null>(null);

  const views = [
    { id: "problem" as ViewId, label: "The Problem", icon: AlertTriangle },
    { id: "use-cases" as ViewId, label: "Use Cases", icon: Users },
    { id: "patterns" as ViewId, label: "Journey Patterns", icon: TrendingUp },
    { id: "success-factors" as ViewId, label: "Success Factors", icon: Sparkles },
    { id: "insight" as ViewId, label: "Key Insight", icon: Lightbulb },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Product Use Cases</h1>
              <p className="text-sm text-[#6e7681]">Real-World Applications of the Jarvis Methodology</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            6 Active Use Cases
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Every use case follows the same pattern: structured input, persistent context, valuable output.&quot;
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
                  <AlertTriangle className="w-5 h-5 text-[#f85149]" />
                </div>
                <h2 className="text-lg font-semibold text-[#f85149]">The Core Problem We Solve</h2>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {coreProblems.map((problem) => {
                  const Icon = problem.icon;
                  return (
                    <div
                      key={problem.id}
                      className="bg-[#1e1e1e] rounded-xl p-5 border-t-4"
                      style={{ borderColor: problem.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${problem.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: problem.color }} />
                        </div>
                      </div>
                      <h3 className="text-base font-semibold text-[#e6edf3] mb-2">{problem.title}</h3>
                      <p className="text-sm text-[#8b949e]">{problem.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* The Intersection */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">Where These Problems Intersect</h2>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-3 text-center w-32">
                  <Brain className="w-5 h-5 text-[#f85149] mx-auto mb-1" />
                  <div className="text-xs text-[#f85149]">Hard Work</div>
                </div>
                <span className="text-2xl text-[#6e7681]">+</span>
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center w-32">
                  <Clock className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <div className="text-xs text-[#f0883e]">No Time</div>
                </div>
                <span className="text-2xl text-[#6e7681]">+</span>
                <div className="bg-[#d29922]/10 border border-[#d29922]/30 rounded-lg p-3 text-center w-32">
                  <Repeat className="w-5 h-5 text-[#d29922] mx-auto mb-1" />
                  <div className="text-xs text-[#d29922]">Wasted Effort</div>
                </div>
                <span className="text-2xl text-[#6e7681]">=</span>
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center w-40">
                  <Zap className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">Need for AI Augmentation</div>
                </div>
              </div>

              <div className="bg-[#252525] rounded-lg p-4 text-center">
                <p className="text-sm text-[#8b949e]">
                  <span className="text-[#3fb950] font-medium">The Jarvis Methodology</span> addresses all three by providing
                  persistent AI assistance that remembers context, accumulates knowledge, and eliminates repetitive work.
                </p>
              </div>
            </section>
          </div>
        )}

        {/* Use Cases View */}
        {activeView === "use-cases" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Use Case Breakdown</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Six distinct use cases demonstrating the methodology in action.
              </p>

              <div className="space-y-4">
                {useCases.map((useCase) => {
                  const Icon = useCase.icon;
                  const isExpanded = expandedUseCase === useCase.id;
                  return (
                    <div
                      key={useCase.id}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border ${
                        isExpanded ? "border-[#58a6ff]" : "border-transparent hover:border-[#333]"
                      }`}
                      style={{ borderColor: isExpanded ? useCase.color : undefined }}
                      onClick={() => setExpandedUseCase(isExpanded ? null : useCase.id)}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                          style={{ backgroundColor: `${useCase.color}20`, color: useCase.color }}
                        >
                          {useCase.number}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Icon className="w-5 h-5" style={{ color: useCase.color }} />
                            <h3 className="text-base font-medium text-[#e6edf3]">{useCase.title}</h3>
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-[#6e7681]">
                              <Users className="w-3 h-3 inline mr-1" />
                              {useCase.user}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: `${useCase.color}20`, color: useCase.color }}>
                              {useCase.stats.tickets && `${useCase.stats.tickets} tickets`}
                              {useCase.stats.docs && `${useCase.stats.docs} docs`}
                              {useCase.stats.booksChunked && `, ${useCase.stats.booksChunked} books chunked`}
                            </span>
                          </div>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-[#6e7681]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#6e7681]" />
                        )}
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-[#333] space-y-4">
                          {/* Problem */}
                          <div className="bg-[#f85149]/5 border border-[#f85149]/20 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="w-4 h-4 text-[#f85149]" />
                              <h4 className="text-sm font-medium text-[#f85149]">Problem</h4>
                            </div>
                            <p className="text-sm text-[#8b949e]">{useCase.problem}</p>
                          </div>

                          {/* Solution */}
                          <div className="bg-[#3fb950]/5 border border-[#3fb950]/20 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Zap className="w-4 h-4 text-[#3fb950]" />
                              <h4 className="text-sm font-medium text-[#3fb950]">Solution</h4>
                            </div>
                            <p className="text-sm text-[#8b949e]">{useCase.solution}</p>
                          </div>

                          {/* Metrics and Examples */}
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-xs font-medium text-[#6e7681] mb-2 flex items-center gap-1">
                                <BarChart3 className="w-3 h-3" /> Metrics
                              </h4>
                              <div className="space-y-1">
                                {useCase.metrics.map((metric, i) => (
                                  <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                                    <TrendingUp className="w-3 h-3 mt-0.5" style={{ color: useCase.color }} />
                                    {metric}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium text-[#6e7681] mb-2 flex items-center gap-1">
                                <FolderOpen className="w-3 h-3" /> Examples
                              </h4>
                              <div className="space-y-1">
                                {useCase.examples.map((example, i) => (
                                  <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                                    <CheckCircle className="w-3 h-3 mt-0.5" style={{ color: useCase.color }} />
                                    {example}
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

            {/* Stats Summary */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">Combined Impact</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#58a6ff] mb-1">6</div>
                  <p className="text-xs text-[#6e7681]">Active Use Cases</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#3fb950] mb-1">126+</div>
                  <p className="text-xs text-[#6e7681]">Total Tickets & Docs</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#a78bfa] mb-1">6</div>
                  <p className="text-xs text-[#6e7681]">Power Users</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#f0883e] mb-1">3</div>
                  <p className="text-xs text-[#6e7681]">Books Processed</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Journey Patterns View */}
        {activeView === "patterns" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">User Journey Patterns</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Four distinct patterns that emerge across all use cases.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {journeyPatterns.map((pattern) => {
                  const Icon = pattern.icon;
                  return (
                    <div
                      key={pattern.id}
                      className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                      style={{ borderColor: pattern.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${pattern.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: pattern.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium" style={{ color: pattern.color }}>{pattern.name}</h3>
                          <p className="text-xs text-[#6e7681]">{pattern.description}</p>
                        </div>
                      </div>

                      {/* Stage Flow */}
                      <div className="flex items-center justify-between mb-4">
                        {pattern.stages.map((stage, i) => (
                          <div key={i} className="flex items-center">
                            <div className="text-center">
                              <div
                                className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
                                style={{ backgroundColor: `${pattern.color}20` }}
                              >
                                <span className="text-xs font-bold" style={{ color: pattern.color }}>{i + 1}</span>
                              </div>
                              <span className="text-xs text-[#8b949e]">{stage}</span>
                            </div>
                            {i < pattern.stages.length - 1 && (
                              <ArrowRight className="w-4 h-4 text-[#6e7681] mx-2" />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="bg-[#252525] rounded-lg p-3">
                        <span className="text-xs text-[#6e7681]">Typical users: </span>
                        <span className="text-xs" style={{ color: pattern.color }}>{pattern.typical}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Pattern Commonalities */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">What All Patterns Share</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center w-36 border border-[#333]">
                  <Play className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Clear Start Point</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#252525] rounded-lg p-4 text-center w-36 border border-[#333]">
                  <RefreshCw className="w-5 h-5 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Iterative Middle</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#252525] rounded-lg p-4 text-center w-36 border border-[#333]">
                  <Target className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Defined Output</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Success Factors View */}
        {activeView === "success-factors" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-[#3fb950]/20">
                  <Sparkles className="w-5 h-5 text-[#3fb950]" />
                </div>
                <h2 className="text-lg font-semibold text-[#3fb950]">Common Success Factors</h2>
              </div>

              <div className="space-y-4">
                {successFactors.map((factor, index) => {
                  const Icon = factor.icon;
                  return (
                    <div
                      key={factor.id}
                      className="bg-[#1e1e1e] rounded-lg p-5"
                      style={{ borderLeft: `4px solid ${factor.color}` }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${factor.color}20` }}
                        >
                          <span className="text-lg font-bold" style={{ color: factor.color }}>{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Icon className="w-5 h-5" style={{ color: factor.color }} />
                            <h3 className="text-base font-medium text-[#e6edf3]">{factor.title}</h3>
                          </div>
                          <p className="text-sm text-[#8b949e] mb-3">{factor.description}</p>
                          <div className="bg-[#252525] rounded-lg p-3">
                            <span className="text-xs text-[#6e7681]">Example: </span>
                            <span className="text-xs" style={{ color: factor.color }}>{factor.example}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Success Formula */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">The Success Formula</h2>
              <div className="flex items-center justify-center gap-3">
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center">
                  <Database className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Persistence</div>
                </div>
                <span className="text-xl text-[#6e7681]">+</span>
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center">
                  <Layers className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Structure</div>
                </div>
                <span className="text-xl text-[#6e7681]">+</span>
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center">
                  <RefreshCw className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Iteration</div>
                </div>
                <span className="text-xl text-[#6e7681]">+</span>
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center">
                  <Target className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Clear Goals</div>
                </div>
                <span className="text-xl text-[#6e7681]">=</span>
                <div className="bg-[#3fb950]/20 border-2 border-[#3fb950] rounded-lg p-4 text-center">
                  <Sparkles className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950] font-bold">Success</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Key Insight View */}
        {activeView === "insight" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-[#a78bfa]/20">
                  <Lightbulb className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <h2 className="text-lg font-semibold text-[#a78bfa]">The Key Insight</h2>
              </div>

              <div className="text-center mb-8">
                <p className="text-xl text-[#e6edf3] font-medium mb-4">
                  Every successful use case follows the same fundamental pattern:
                </p>
              </div>

              {/* The Pattern */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-6 text-center w-48">
                  <div className="w-12 h-12 rounded-full bg-[#58a6ff]/20 flex items-center justify-center mx-auto mb-3">
                    <FolderOpen className="w-6 h-6 text-[#58a6ff]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#58a6ff] mb-1">INPUT</h3>
                  <p className="text-xs text-[#8b949e]">Structured materials, clear requirements</p>
                </div>
                <ArrowRight className="w-8 h-8 text-[#6e7681]" />
                <div className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl p-6 text-center w-48">
                  <div className="w-12 h-12 rounded-full bg-[#a78bfa]/20 flex items-center justify-center mx-auto mb-3">
                    <RefreshCw className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#a78bfa] mb-1">PROCESS</h3>
                  <p className="text-xs text-[#8b949e]">AI-augmented iteration with persistence</p>
                </div>
                <ArrowRight className="w-8 h-8 text-[#6e7681]" />
                <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-6 text-center w-48">
                  <div className="w-12 h-12 rounded-full bg-[#3fb950]/20 flex items-center justify-center mx-auto mb-3">
                    <Target className="w-6 h-6 text-[#3fb950]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#3fb950] mb-1">OUTPUT</h3>
                  <p className="text-xs text-[#8b949e]">Valuable, defined deliverables</p>
                </div>
              </div>

              {/* Explanation */}
              <div className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-[#58a6ff] mb-2">Structured Input</h4>
                    <ul className="text-xs text-[#8b949e] space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                        Chunked source materials
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                        Clear requirements
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                        Defined scope
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#a78bfa] mb-2">Persistent Process</h4>
                    <ul className="text-xs text-[#8b949e] space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#a78bfa]" />
                        Ticket-based tracking
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#a78bfa]" />
                        Cross-session context
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#a78bfa]" />
                        Iterative refinement
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#3fb950] mb-2">Valuable Output</h4>
                    <ul className="text-xs text-[#8b949e] space-y-1">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                        Defined format
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                        Measurable quality
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                        Actionable results
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Final Takeaway */}
            <section className="bg-gradient-to-r from-[#58a6ff]/20 via-[#a78bfa]/20 to-[#3fb950]/20 border border-[#a78bfa]/30 rounded-xl p-6 text-center">
              <Lightbulb className="w-8 h-8 text-[#a78bfa] mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-[#e6edf3] mb-2">The Bottom Line</h3>
              <p className="text-sm text-[#8b949e] max-w-2xl mx-auto mb-4">
                Whether it&apos;s research, operations, content creation, documentation, learning, or planning -
                the pattern remains constant. <span className="text-[#a78bfa] font-medium">Quality input</span> +
                <span className="text-[#a78bfa] font-medium"> persistent AI process</span> +
                <span className="text-[#a78bfa] font-medium"> clear output goals</span> = consistent success.
              </p>
              <div className="bg-[#252525] rounded-lg p-4 inline-block">
                <p className="text-sm text-[#3fb950] italic">
                  &quot;The methodology works not because of the AI, but because of the structure around it.&quot;
                </p>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
