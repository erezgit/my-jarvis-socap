"use client";

import { useState } from "react";
import {
  Cpu,
  Zap,
  Clock,
  FileText,
  Users,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Rocket,
  Building,
  Target,
  Lightbulb,
  Brain,
  Sparkles,
  BarChart3,
  Gauge,
  Award,
  Layers,
  Box,
  GitBranch,
  Shield,
  Database,
  Play,
  Flag,
} from "lucide-react";

type ViewId = "benefits" | "strategic" | "applications" | "roadmap" | "metrics";

// Immediate Benefits
const immediateBenefits = [
  {
    id: "resource-multiplication",
    title: "Resource Multiplication",
    icon: Users,
    color: "#3fb950",
    description: "AI amplifies individual and team capabilities exponentially",
    details: [
      "Single developer productivity multiplied by AI assistance",
      "Parallel processing of multiple tasks simultaneously",
      "24/7 availability for routine operations",
      "Reduced dependency on specialized expertise",
      "Scale output without scaling headcount",
    ],
  },
  {
    id: "faster-development",
    title: "Faster Development Cycles",
    icon: Rocket,
    color: "#58a6ff",
    description: "Accelerate time-to-market with AI-powered development",
    details: [
      "Automated code generation and boilerplate",
      "Instant code reviews and suggestions",
      "Rapid prototyping and iteration",
      "Reduced debugging time with AI analysis",
      "Streamlined testing and QA processes",
    ],
  },
  {
    id: "better-documentation",
    title: "Better Documentation",
    icon: FileText,
    color: "#a78bfa",
    description: "Comprehensive, consistent, and always up-to-date docs",
    details: [
      "Auto-generated documentation from code",
      "Consistent formatting and structure",
      "Real-time updates as code evolves",
      "Multi-format output (markdown, HTML, PDF)",
      "Searchable knowledge base creation",
    ],
  },
];

// Strategic Advantages
const strategicAdvantages = [
  {
    id: "competitive-edge",
    title: "Competitive Edge",
    icon: Target,
    color: "#f0883e",
    description: "Stay ahead of competitors with AI-first development",
    benefits: [
      "First-mover advantage in AI integration",
      "Ability to tackle complex projects others cannot",
      "Faster response to market demands",
      "Higher quality deliverables",
    ],
  },
  {
    id: "team-scalability",
    title: "Team Scalability",
    icon: TrendingUp,
    color: "#3fb950",
    description: "Scale impact without proportional headcount growth",
    benefits: [
      "Do more with existing team size",
      "Reduce hiring pressure for routine tasks",
      "Focus human talent on high-value work",
      "Flexible capacity for project surges",
    ],
  },
  {
    id: "innovation-acceleration",
    title: "Innovation Acceleration",
    icon: Lightbulb,
    color: "#58a6ff",
    description: "Free up creative capacity for breakthrough ideas",
    benefits: [
      "More time for R&D and experimentation",
      "Rapid validation of new concepts",
      "AI-assisted brainstorming and ideation",
      "Lower cost of exploration",
    ],
  },
];

// Project-Specific Applications
const projectApplications = [
  {
    id: "quarium",
    name: "QUArium",
    icon: Database,
    color: "#58a6ff",
    description: "AI-enhanced data management and visualization platform",
    applications: [
      "Automated data pipeline documentation",
      "Intelligent query optimization suggestions",
      "Real-time data quality monitoring",
      "Natural language to SQL conversion",
      "Automated report generation",
    ],
    impact: "40% faster data operations",
  },
  {
    id: "cs-portal",
    name: "CS Portal",
    icon: Shield,
    color: "#3fb950",
    description: "Customer success portal with AI-powered insights",
    applications: [
      "AI-driven customer health scoring",
      "Automated ticket classification and routing",
      "Predictive churn analysis",
      "Smart knowledge base suggestions",
      "Personalized customer communication",
    ],
    impact: "50% improved response time",
  },
  {
    id: "qualibs",
    name: "QUALibs",
    icon: Box,
    color: "#a78bfa",
    description: "Shared component library with AI documentation",
    applications: [
      "Auto-generated component documentation",
      "Usage pattern analysis and suggestions",
      "Automated accessibility audits",
      "Code example generation",
      "Version migration assistance",
    ],
    impact: "60% faster component adoption",
  },
];

// Implementation Roadmap
const implementationPhases = [
  {
    id: "phase-1",
    name: "Phase 1: Pilot",
    status: "Current",
    color: "#3fb950",
    icon: Play,
    timeline: "Weeks 1-4",
    description: "Initial deployment with core team",
    deliverables: [
      "Set up AI development environment",
      "Train pilot team on AI tools",
      "Integrate with existing workflows",
      "Establish baseline metrics",
      "Document best practices",
    ],
    milestones: ["Environment ready", "Team trained", "First AI-assisted release"],
  },
  {
    id: "phase-2",
    name: "Phase 2: Expansion",
    status: "Next",
    color: "#58a6ff",
    icon: GitBranch,
    timeline: "Weeks 5-12",
    description: "Broader team adoption and workflow integration",
    deliverables: [
      "Roll out to all development teams",
      "Customize AI prompts per project",
      "Integrate with CI/CD pipelines",
      "Automated documentation workflows",
      "Cross-team knowledge sharing",
    ],
    milestones: ["Full team adoption", "Pipeline integration", "Documentation automation"],
  },
  {
    id: "phase-3",
    name: "Phase 3: Enterprise",
    status: "Future",
    color: "#a78bfa",
    icon: Building,
    timeline: "Weeks 13-24",
    description: "Organization-wide AI transformation",
    deliverables: [
      "Enterprise governance framework",
      "Custom AI model fine-tuning",
      "Advanced analytics dashboard",
      "Third-party integrations",
      "Self-service AI capabilities",
    ],
    milestones: ["Enterprise rollout", "Custom models", "Full automation"],
  },
];

// Success Metrics
const productivityMetrics = [
  {
    metric: "Documentation Time",
    reduction: "50%",
    icon: FileText,
    color: "#3fb950",
    description: "Reduction in time spent on documentation tasks",
  },
  {
    metric: "Onboarding Speed",
    reduction: "30%",
    icon: Users,
    color: "#58a6ff",
    description: "Faster new developer onboarding",
  },
  {
    metric: "Context Switching",
    reduction: "40%",
    icon: Brain,
    color: "#a78bfa",
    description: "Less time lost to context switching",
  },
];

const qualityMetrics = [
  {
    metric: "Documentation Consistency",
    status: "Improved",
    icon: CheckCircle,
    color: "#3fb950",
    description: "Standardized format and style across all docs",
  },
  {
    metric: "Knowledge Retention",
    status: "Better",
    icon: Database,
    color: "#58a6ff",
    description: "More institutional knowledge captured and preserved",
  },
  {
    metric: "Knowledge Loss",
    status: "Reduced",
    icon: Shield,
    color: "#a78bfa",
    description: "Less information lost during team transitions",
  },
];

const innovationMetrics = [
  {
    metric: "Creative Work Time",
    status: "More",
    icon: Sparkles,
    color: "#f0883e",
    description: "More time available for creative and strategic work",
  },
  {
    metric: "Idea Capture",
    status: "Better",
    icon: Lightbulb,
    color: "#58a6ff",
    description: "Improved capture and documentation of new ideas",
  },
  {
    metric: "Prototype-to-Production",
    status: "Faster",
    icon: Rocket,
    color: "#3fb950",
    description: "Faster journey from concept to deployed feature",
  },
];

export default function QuantumMachine() {
  const [activeView, setActiveView] = useState<ViewId>("benefits");
  const [selectedBenefit, setSelectedBenefit] = useState<string | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<string | null>("phase-1");

  const views = [
    { id: "benefits" as ViewId, label: "Immediate Benefits", icon: Zap },
    { id: "strategic" as ViewId, label: "Strategic", icon: Target },
    { id: "applications" as ViewId, label: "Applications", icon: Layers },
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Flag },
    { id: "metrics" as ViewId, label: "Metrics", icon: BarChart3 },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Quantum Machine</h1>
              <p className="text-sm text-[#6e7681]">AI-Powered Development Transformation</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Strategy Document
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f0883e] italic font-medium">
            &quot;Multiply your team&apos;s impact with AI-powered development workflows.&quot;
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

        {/* Immediate Benefits View */}
        {activeView === "benefits" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Immediate Benefits</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Tangible improvements you can expect from day one of AI integration.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {immediateBenefits.map((benefit) => {
                  const Icon = benefit.icon;
                  const isSelected = selectedBenefit === benefit.id;
                  return (
                    <div
                      key={benefit.id}
                      onClick={() => setSelectedBenefit(isSelected ? null : benefit.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border-l-4 ${
                        isSelected ? "ring-2 ring-offset-2 ring-offset-[#1e1e1e]" : "hover:bg-[#252525]"
                      }`}
                      style={{
                        borderLeftColor: benefit.color,
                        outlineColor: isSelected ? benefit.color : undefined,
                        boxShadow: isSelected ? `0 0 0 2px #1e1e1e, 0 0 0 4px ${benefit.color}` : undefined,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${benefit.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: benefit.color }} />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#e6edf3]">{benefit.title}</h3>
                        </div>
                      </div>
                      <p className="text-xs text-[#6e7681] mb-4">{benefit.description}</p>
                      {isSelected && (
                        <div className="space-y-2 pt-4 border-t border-[#333]">
                          {benefit.details.map((detail, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                              <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: benefit.color }} />
                              {detail}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Key Insight */}
            <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Zap className="w-6 h-6 text-[#3fb950] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Quick Win</h3>
                  <p className="text-sm text-[#8b949e]">
                    The most immediate impact comes from documentation automation. Teams typically see 50%
                    reduction in documentation time within the first week of adoption, freeing developers
                    to focus on actual coding.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Strategic Advantages View */}
        {activeView === "strategic" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Strategic Advantages</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Long-term competitive benefits of AI-powered development transformation.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {strategicAdvantages.map((advantage) => {
                  const Icon = advantage.icon;
                  return (
                    <div
                      key={advantage.id}
                      className="bg-[#1e1e1e] rounded-xl p-6 border-t-4"
                      style={{ borderTopColor: advantage.color }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${advantage.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: advantage.color }} />
                      </div>
                      <h3 className="text-base font-bold text-[#e6edf3] mb-2">{advantage.title}</h3>
                      <p className="text-xs text-[#6e7681] mb-4">{advantage.description}</p>
                      <div className="space-y-2">
                        {advantage.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                            <ArrowRight className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: advantage.color }} />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Strategic Impact */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Strategic Impact Matrix</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Short-Term (0-3 months)</h3>
                  <p className="text-xs text-[#8b949e]">
                    Immediate productivity gains, faster documentation, reduced manual overhead.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Medium-Term (3-6 months)</h3>
                  <p className="text-xs text-[#8b949e]">
                    Team scalability, accelerated delivery cycles, improved code quality.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Long-Term (6-12 months)</h3>
                  <p className="text-xs text-[#8b949e]">
                    Competitive differentiation, innovation acceleration, market leadership.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Transformational (12+ months)</h3>
                  <p className="text-xs text-[#8b949e]">
                    AI-native organization, industry leadership, new business models.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Project Applications View */}
        {activeView === "applications" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Project-Specific Applications</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                How Quantum Machine transforms each of our key projects.
              </p>

              <div className="space-y-6">
                {projectApplications.map((project) => {
                  const Icon = project.icon;
                  return (
                    <div
                      key={project.id}
                      className="bg-[#1e1e1e] rounded-xl p-6 border-l-4"
                      style={{ borderLeftColor: project.color }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-12 h-12 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${project.color}20` }}
                          >
                            <Icon className="w-6 h-6" style={{ color: project.color }} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-[#e6edf3]">{project.name}</h3>
                            <p className="text-xs text-[#6e7681]">{project.description}</p>
                          </div>
                        </div>
                        <div
                          className="px-4 py-2 rounded-full text-sm font-medium"
                          style={{ backgroundColor: `${project.color}20`, color: project.color }}
                        >
                          {project.impact}
                        </div>
                      </div>
                      <div className="grid grid-cols-5 gap-3">
                        {project.applications.map((app, i) => (
                          <div key={i} className="bg-[#252525] rounded-lg p-3">
                            <div className="flex items-start gap-2 text-xs text-[#8b949e]">
                              <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: project.color }} />
                              {app}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Integration Note */}
            <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Layers className="w-6 h-6 text-[#58a6ff] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#58a6ff] mb-2">Cross-Project Synergies</h3>
                  <p className="text-sm text-[#8b949e]">
                    AI-generated documentation and components from QUALibs can be automatically
                    integrated into QUArium and CS Portal, creating a unified knowledge ecosystem
                    that benefits all projects simultaneously.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Implementation Roadmap View */}
        {activeView === "roadmap" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Implementation Roadmap</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                A phased approach to organization-wide AI transformation.
              </p>

              {/* Timeline */}
              <div className="flex items-center justify-between mb-8 px-4">
                {implementationPhases.map((phase, i) => (
                  <div key={phase.id} className="flex items-center flex-1">
                    <div
                      className="flex flex-col items-center cursor-pointer"
                      onClick={() => setSelectedPhase(phase.id)}
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all`}
                        style={{
                          backgroundColor: `${phase.color}20`,
                          boxShadow: selectedPhase === phase.id ? `0 0 0 2px #0d1117, 0 0 0 4px ${phase.color}` : undefined,
                        }}
                      >
                        <span className="text-base font-bold" style={{ color: phase.color }}>
                          {i + 1}
                        </span>
                      </div>
                      <span className="text-xs text-[#6e7681]">{phase.timeline}</span>
                      <span
                        className="text-xs mt-1 px-2 py-0.5 rounded"
                        style={{
                          backgroundColor:
                            phase.status === "Current"
                              ? "#3fb95020"
                              : phase.status === "Next"
                              ? "#58a6ff20"
                              : "#6e768120",
                          color:
                            phase.status === "Current"
                              ? "#3fb950"
                              : phase.status === "Next"
                              ? "#58a6ff"
                              : "#6e7681",
                        }}
                      >
                        {phase.status}
                      </span>
                    </div>
                    {i < implementationPhases.length - 1 && (
                      <div className="flex-1 h-0.5 bg-[#333] mx-4" />
                    )}
                  </div>
                ))}
              </div>

              {/* Selected Phase Details */}
              {selectedPhase && (
                <div className="space-y-4">
                  {(() => {
                    const phase = implementationPhases.find((p) => p.id === selectedPhase);
                    if (!phase) return null;
                    const Icon = phase.icon;

                    return (
                      <div
                        className="bg-[#1e1e1e] rounded-xl p-6 border-l-4"
                        style={{ borderLeftColor: phase.color }}
                      >
                        <div className="flex items-center gap-4 mb-6">
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${phase.color}20` }}
                          >
                            <Icon className="w-7 h-7" style={{ color: phase.color }} />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-[#e6edf3]">{phase.name}</h3>
                            <p className="text-sm text-[#6e7681]">{phase.description}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-sm font-medium text-[#6e7681] mb-3">Deliverables</h4>
                            <div className="space-y-2">
                              {phase.deliverables.map((deliverable, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                                  <CheckCircle
                                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                                    style={{ color: phase.color }}
                                  />
                                  {deliverable}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-[#6e7681] mb-3">Key Milestones</h4>
                            <div className="space-y-3">
                              {phase.milestones.map((milestone, i) => (
                                <div
                                  key={i}
                                  className="bg-[#252525] rounded-lg p-3 flex items-center gap-3"
                                >
                                  <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                    style={{ backgroundColor: `${phase.color}20` }}
                                  >
                                    <Award className="w-4 h-4" style={{ color: phase.color }} />
                                  </div>
                                  <span className="text-sm text-[#e6edf3]">{milestone}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Success Metrics View */}
        {activeView === "metrics" && (
          <div className="space-y-6">
            {/* Productivity Metrics */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Productivity Metrics</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Measurable improvements in development efficiency.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {productivityMetrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.metric}
                      className="bg-[#1e1e1e] rounded-xl p-6 text-center border-b-4"
                      style={{ borderBottomColor: metric.color }}
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                        style={{ backgroundColor: `${metric.color}20` }}
                      >
                        <Icon className="w-7 h-7" style={{ color: metric.color }} />
                      </div>
                      <div
                        className="text-4xl font-bold mb-2"
                        style={{ color: metric.color }}
                      >
                        {metric.reduction}
                      </div>
                      <h3 className="text-base font-medium text-[#e6edf3] mb-2">{metric.metric}</h3>
                      <p className="text-xs text-[#6e7681]">{metric.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Quality Metrics */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Quality Metrics</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Qualitative improvements in documentation and knowledge management.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {qualityMetrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.metric}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderLeftColor: metric.color }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${metric.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: metric.color }} />
                        </div>
                        <div
                          className="text-lg font-bold"
                          style={{ color: metric.color }}
                        >
                          {metric.status}
                        </div>
                      </div>
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-2">{metric.metric}</h3>
                      <p className="text-xs text-[#6e7681]">{metric.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Innovation Metrics */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Innovation Metrics</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Enabling creativity and accelerating innovation.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {innovationMetrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.metric}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-t-4"
                      style={{ borderTopColor: metric.color }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${metric.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: metric.color }} />
                        </div>
                        <div
                          className="text-lg font-bold"
                          style={{ color: metric.color }}
                        >
                          {metric.status}
                        </div>
                      </div>
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-2">{metric.metric}</h3>
                      <p className="text-xs text-[#6e7681]">{metric.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ROI Summary */}
            <section className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Gauge className="w-6 h-6 text-[#f0883e] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#f0883e] mb-2">ROI Summary</h3>
                  <p className="text-sm text-[#8b949e]">
                    Based on these metrics, teams can expect a significant return on investment within
                    the first quarter of implementation. The combination of 50% documentation time reduction,
                    30% faster onboarding, and improved knowledge retention translates to measurable
                    cost savings and accelerated delivery timelines.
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
