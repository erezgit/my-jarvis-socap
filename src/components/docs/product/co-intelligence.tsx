"use client";

import { useState } from "react";
import {
  Mic,
  MessageSquare,
  MousePointer,
  Target,
  Compass,
  Play,
  Users,
  User,
  Briefcase,
  Code,
  FlaskConical,
  Layers,
  Rocket,
  Building,
  Scale,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  Heart,
  Zap,
  Brain,
  HandHelping,
  Calendar,
  ListChecks,
  GitBranch
} from "lucide-react";
import ProcessEvolutionDiagram from "../architecture/co-intelligence/ProcessEvolutionDiagram";

type ViewId = "voice-first" | "no-buttons" | "methodology" | "personas" | "phases" | "next-actions" | "process-flow";

// Voice-First Philosophy Data
const voiceFirstPrinciples = [
  {
    id: "core-tenet",
    title: "Core Tenet",
    icon: Mic,
    color: "#a78bfa",
    description: "Voice as the primary interaction modality",
    details: [
      "Speech is the most natural human communication method",
      "Reduces cognitive load compared to typing",
      "Enables hands-free, eyes-free interaction",
      "Supports accessibility for diverse user needs",
      "Creates more personal, engaging experiences"
    ]
  },
  {
    id: "natural-conversation",
    title: "Natural Conversation",
    icon: MessageSquare,
    color: "#3fb950",
    description: "Human-like dialogue patterns",
    details: [
      "No robotic or scripted responses",
      "Context-aware conversation flow",
      "Natural turn-taking and interruption handling",
      "Emotional intelligence in responses",
      "Remembers conversation history within sessions"
    ]
  },
  {
    id: "reduced-friction",
    title: "Reduced Friction",
    icon: Zap,
    color: "#f0883e",
    description: "Minimal barriers to task completion",
    details: [
      "No login walls or complex onboarding",
      "Immediate value from first interaction",
      "Skip unnecessary confirmations",
      "Smart defaults reduce decision fatigue",
      "Progressive disclosure of advanced features"
    ]
  },
  {
    id: "better-context",
    title: "Better Context",
    icon: Brain,
    color: "#58a6ff",
    description: "Rich understanding of user intent",
    details: [
      "Voice carries tone, emotion, and urgency",
      "Natural language captures nuance",
      "Context from previous interactions",
      "Understanding of implicit preferences",
      "Adapts to user's communication style"
    ]
  }
];

// No-Buttons Design Philosophy
const currentUIElements = [
  { element: "Voice Input Button", purpose: "Primary interaction trigger", status: "essential" },
  { element: "Settings Gear", purpose: "Configuration access", status: "minimal" },
  { element: "Conversation History", purpose: "Review past interactions", status: "minimal" },
  { element: "Help Icon", purpose: "Onboarding guidance", status: "minimal" }
];

const noButtonsRationale = [
  {
    title: "Cognitive Load Reduction",
    description: "Every button is a decision point. Fewer buttons mean faster, more intuitive interaction.",
    icon: Brain
  },
  {
    title: "Voice-Native Design",
    description: "If it can be said, it shouldn't need to be clicked. Voice handles complexity naturally.",
    icon: Mic
  },
  {
    title: "Accessibility First",
    description: "Minimal visual interface benefits users with motor or visual impairments.",
    icon: Heart
  },
  {
    title: "Focus on Conversation",
    description: "The AI conversation is the product. UI should support, not distract from it.",
    icon: MessageSquare
  }
];

// Structured Methodology
const methodologyFlow = [
  {
    id: "discovery",
    name: "Discovery",
    icon: Compass,
    color: "#a78bfa",
    description: "Understanding user needs and context",
    activities: [
      "Initial conversation and rapport building",
      "Identify user goals and pain points",
      "Assess current situation and constraints",
      "Gather relevant background information"
    ]
  },
  {
    id: "planning",
    name: "Planning",
    icon: Target,
    color: "#f0883e",
    description: "Structuring approach and setting expectations",
    activities: [
      "Break down goals into actionable steps",
      "Prioritize based on impact and feasibility",
      "Set realistic timelines and milestones",
      "Identify resources and dependencies"
    ]
  },
  {
    id: "execution",
    name: "Execution",
    icon: Play,
    color: "#3fb950",
    description: "Taking action and delivering results",
    activities: [
      "Execute planned steps systematically",
      "Provide real-time feedback and updates",
      "Adapt to new information or obstacles",
      "Celebrate wins and learn from setbacks"
    ]
  }
];

// User Personas
const userPersonas = [
  {
    id: "max-user",
    name: "Max User (Erez)",
    role: "Power User / Product Owner",
    icon: User,
    color: "#a78bfa",
    characteristics: [
      "Deep product understanding",
      "High technical fluency",
      "Iterative, experimental approach",
      "Values speed and efficiency"
    ],
    methodologyAdaptation: [
      "Skip basic explanations",
      "Direct to execution mode",
      "Accept shorthand commands",
      "Proactive suggestions enabled"
    ]
  },
  {
    id: "therapists",
    name: "Therapists (Lilah, Daniel)",
    role: "Clinical Professionals",
    icon: Heart,
    color: "#f85149",
    characteristics: [
      "Focus on client outcomes",
      "Need structured workflows",
      "Value documentation",
      "Limited tech time"
    ],
    methodologyAdaptation: [
      "Guided step-by-step flows",
      "Clear clinical terminology",
      "Automatic session notes",
      "Privacy-first interactions"
    ]
  },
  {
    id: "engineers",
    name: "Engineers (Elad)",
    role: "Technical Implementation",
    icon: Code,
    color: "#58a6ff",
    characteristics: [
      "Detail-oriented",
      "Systems thinking",
      "Prefers precise specifications",
      "Values reproducibility"
    ],
    methodologyAdaptation: [
      "Technical deep-dives available",
      "API and integration focus",
      "Debug mode accessible",
      "Code examples when relevant"
    ]
  },
  {
    id: "managers",
    name: "Managers (Guy, Tamar)",
    role: "Operations & Strategy",
    icon: Briefcase,
    color: "#f0883e",
    characteristics: [
      "Big picture focus",
      "Resource allocation mindset",
      "Need metrics and reporting",
      "Cross-functional coordination"
    ],
    methodologyAdaptation: [
      "Executive summaries first",
      "Dashboard-style updates",
      "Team coordination features",
      "Progress tracking emphasis"
    ]
  },
  {
    id: "researchers",
    name: "Researchers (Iddo)",
    role: "Research & Analysis",
    icon: FlaskConical,
    color: "#3fb950",
    characteristics: [
      "Evidence-based approach",
      "Hypothesis-driven thinking",
      "Values data integrity",
      "Longitudinal perspective"
    ],
    methodologyAdaptation: [
      "Cite sources and evidence",
      "Support data collection",
      "Enable hypothesis testing",
      "Maintain audit trails"
    ]
  }
];

// Implementation Phases
const implementationPhases = [
  {
    id: "phase-1",
    name: "Phase 1: Foundation",
    status: "Current",
    color: "#3fb950",
    icon: Layers,
    timeline: "Now",
    description: "Core infrastructure and basic voice interaction",
    deliverables: [
      "Voice input/output pipeline",
      "Basic conversation handling",
      "User authentication",
      "Session management",
      "Initial memory system"
    ]
  },
  {
    id: "phase-2",
    name: "Phase 2: Methodology",
    status: "Next",
    color: "#58a6ff",
    icon: Target,
    timeline: "Q1 2025",
    description: "Structured interaction patterns and persona adaptation",
    deliverables: [
      "Discovery-Planning-Execution flow",
      "Persona detection and adaptation",
      "Guided workflow templates",
      "Progress tracking",
      "Contextual prompting"
    ]
  },
  {
    id: "phase-3",
    name: "Phase 3: CRM MVP",
    status: "Following",
    color: "#a78bfa",
    icon: Building,
    timeline: "Q2 2025",
    description: "Customer relationship management features",
    deliverables: [
      "Contact management",
      "Interaction history",
      "Task and follow-up tracking",
      "Basic reporting",
      "Integration APIs"
    ]
  },
  {
    id: "phase-4",
    name: "Phase 4: Scale",
    status: "Future",
    color: "#f0883e",
    icon: Scale,
    timeline: "Q3-Q4 2025",
    description: "Enterprise features and platform growth",
    deliverables: [
      "Multi-tenant architecture",
      "Advanced analytics",
      "Custom workflow builder",
      "Third-party integrations",
      "White-label options"
    ]
  }
];

// Next Actions
const nextActions = [
  {
    priority: "high",
    action: "Complete voice pipeline optimization",
    owner: "Engineering",
    status: "in-progress"
  },
  {
    priority: "high",
    action: "Define persona detection heuristics",
    owner: "Product",
    status: "pending"
  },
  {
    priority: "medium",
    action: "Design Discovery phase conversation flows",
    owner: "Design",
    status: "pending"
  },
  {
    priority: "medium",
    action: "Build methodology state machine",
    owner: "Engineering",
    status: "pending"
  },
  {
    priority: "medium",
    action: "Create therapist workflow templates",
    owner: "Product",
    status: "pending"
  },
  {
    priority: "low",
    action: "Research CRM integration requirements",
    owner: "Research",
    status: "pending"
  },
  {
    priority: "low",
    action: "Evaluate scaling infrastructure options",
    owner: "Engineering",
    status: "pending"
  }
];

export default function CoIntelligence() {
  const [activeView, setActiveView] = useState<ViewId>("process-flow");
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);

  const views = [
    { id: "process-flow" as ViewId, label: "Process Flow", icon: GitBranch },
    { id: "voice-first" as ViewId, label: "Voice-First", icon: Mic },
    { id: "no-buttons" as ViewId, label: "No-Buttons", icon: MousePointer },
    { id: "methodology" as ViewId, label: "Methodology", icon: Compass },
    { id: "personas" as ViewId, label: "Personas", icon: Users },
    { id: "phases" as ViewId, label: "Phases", icon: Rocket },
    { id: "next-actions" as ViewId, label: "Next Actions", icon: ListChecks },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <HandHelping className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Product Co-Intelligence</h1>
              <p className="text-sm text-[#6e7681]">Voice-First AI Assistant Philosophy & Methodology</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Vision Document
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Intelligence that works with you, not for you. Voice-first, friction-free, human-centric.&quot;
          </p>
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

        {/* Process Flow View */}
        {activeView === "process-flow" && (
          <ProcessEvolutionDiagram />
        )}

        {/* Voice-First View */}
        {activeView === "voice-first" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Voice-First Philosophy</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                The fundamental belief that voice is the most natural and powerful interface for human-AI collaboration.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {voiceFirstPrinciples.map((principle) => {
                  const Icon = principle.icon;
                  return (
                    <div
                      key={principle.id}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderLeftColor: principle.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${principle.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: principle.color }} />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#e6edf3]">{principle.title}</h3>
                          <p className="text-xs text-[#6e7681]">{principle.description}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {principle.details.map((detail, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                            <CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: principle.color }} />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Key Insight */}
            <section className="bg-[#3fb950]/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-[#3fb950] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Key Insight</h3>
                  <p className="text-sm text-[#8b949e]">
                    Voice-first is not about removing text input entirely. It&apos;s about designing for voice as the primary
                    modality, with text as a fallback. This shift in thinking changes everything from response formatting
                    to conversation flow design.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* No-Buttons View */}
        {activeView === "no-buttons" && (
          <div className="space-y-6">
            {/* Current UI Elements */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">No-Buttons Design Philosophy</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Minimal visual interface that lets the conversation take center stage.
              </p>

              <h3 className="text-sm font-medium text-[#6e7681] mb-4">Current UI Elements (Minimal)</h3>
              <div className="grid grid-cols-4 gap-4 mb-6">
                {currentUIElements.map((item, i) => (
                  <div
                    key={i}
                    className={`bg-[#1e1e1e] rounded-lg p-4 border ${
                      item.status === "essential" ? "border-[#3fb950]" : "border-[#333]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-[#e6edf3]">{item.element}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          item.status === "essential"
                            ? "bg-[#3fb950]/20 text-[#3fb950]"
                            : "bg-[#6e7681]/20 text-[#6e7681]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681]">{item.purpose}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-medium text-[#6e7681] mb-4">Design Rationale</h3>
              <div className="grid grid-cols-2 gap-4">
                {noButtonsRationale.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="bg-[#1e1e1e] rounded-lg p-4 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#58a6ff]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#58a6ff]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{item.title}</h4>
                        <p className="text-xs text-[#6e7681]">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Design Principle */}
            <section className="bg-[#f0883e]/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <MousePointer className="w-6 h-6 text-[#f0883e] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#f0883e] mb-2">Design Principle</h3>
                  <p className="text-sm text-[#8b949e]">
                    &quot;If you can say it, you shouldn&apos;t have to click it.&quot; Every button we add is a admission
                    that our voice interface isn&apos;t good enough. The goal is zero buttons for core workflows.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Methodology View */}
        {activeView === "methodology" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Structured Methodology</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                A three-phase approach to every interaction: understand, plan, execute.
              </p>

              {/* Flow Visualization */}
              <div className="flex items-center justify-center gap-4 mb-8">
                {methodologyFlow.map((phase, i) => {
                  const Icon = phase.icon;
                  return (
                    <div key={phase.id} className="flex items-center gap-4">
                      <div
                        className="bg-[#1e1e1e] rounded-xl p-6 text-center w-44 border-2"
                        style={{ borderColor: phase.color }}
                      >
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                          style={{ backgroundColor: `${phase.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: phase.color }} />
                        </div>
                        <h3 className="text-sm font-bold mb-1" style={{ color: phase.color }}>
                          {phase.name}
                        </h3>
                        <p className="text-xs text-[#6e7681]">{phase.description}</p>
                      </div>
                      {i < methodologyFlow.length - 1 && (
                        <ArrowRight className="w-6 h-6 text-[#6e7681]" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Phase Details */}
              <div className="grid grid-cols-3 gap-4">
                {methodologyFlow.map((phase) => {
                  const Icon = phase.icon;
                  return (
                    <div
                      key={phase.id}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-t-2"
                      style={{ borderTopColor: phase.color }}
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <Icon className="w-4 h-4" style={{ color: phase.color }} />
                        <h3 className="text-sm font-medium text-[#e6edf3]">{phase.name} Activities</h3>
                      </div>
                      <div className="space-y-2">
                        {phase.activities.map((activity, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                            <Circle className="w-2 h-2 mt-1 flex-shrink-0" style={{ color: phase.color }} />
                            {activity}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Personas View */}
        {activeView === "personas" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">User Personas & Methodology Adaptation</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Different users require different approaches. The methodology adapts to each persona.
              </p>

              <div className="space-y-4">
                {userPersonas.map((persona) => {
                  const Icon = persona.icon;
                  const isSelected = selectedPersona === persona.id;
                  return (
                    <div
                      key={persona.id}
                      onClick={() => setSelectedPersona(isSelected ? null : persona.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border ${
                        isSelected ? "border-[#58a6ff]" : "border-transparent hover:border-[#333]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${persona.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: persona.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-sm font-bold text-[#e6edf3]">{persona.name}</h3>
                            <span
                              className="text-xs px-2 py-0.5 rounded"
                              style={{ backgroundColor: `${persona.color}20`, color: persona.color }}
                            >
                              {persona.role}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 text-[#6e7681] transition-transform ${
                            isSelected ? "rotate-90" : ""
                          }`}
                        />
                      </div>

                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-[#333] grid grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-xs font-medium text-[#6e7681] mb-3">Characteristics</h4>
                            <div className="space-y-2">
                              {persona.characteristics.map((char, i) => (
                                <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                                  <Circle
                                    className="w-2 h-2 mt-1 flex-shrink-0"
                                    style={{ color: persona.color }}
                                  />
                                  {char}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-[#6e7681] mb-3">Methodology Adaptation</h4>
                            <div className="space-y-2">
                              {persona.methodologyAdaptation.map((adapt, i) => (
                                <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                                  <CheckCircle2
                                    className="w-3 h-3 mt-0.5 flex-shrink-0"
                                    style={{ color: persona.color }}
                                  />
                                  {adapt}
                                </div>
                              ))}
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

        {/* Phases View */}
        {activeView === "phases" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Implementation Phases</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                A phased approach to building the co-intelligence platform.
              </p>

              {/* Timeline */}
              <div className="flex items-center justify-between mb-8 px-4">
                {implementationPhases.map((phase, i) => (
                  <div key={phase.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                        style={{ backgroundColor: `${phase.color}20` }}
                      >
                        <span className="text-sm font-bold" style={{ color: phase.color }}>
                          {i + 1}
                        </span>
                      </div>
                      <span className="text-xs text-[#6e7681]">{phase.timeline}</span>
                    </div>
                    {i < implementationPhases.length - 1 && (
                      <div className="flex-1 h-0.5 bg-[#333] mx-4" />
                    )}
                  </div>
                ))}
              </div>

              {/* Phase Cards */}
              <div className="grid grid-cols-2 gap-4">
                {implementationPhases.map((phase) => {
                  const Icon = phase.icon;
                  return (
                    <div
                      key={phase.id}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderLeftColor: phase.color }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${phase.color}20` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: phase.color }} />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-[#e6edf3]">{phase.name}</h3>
                            <p className="text-xs text-[#6e7681]">{phase.description}</p>
                          </div>
                        </div>
                        <span
                          className="text-xs px-2 py-1 rounded"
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
                                : "#6e7681"
                          }}
                        >
                          {phase.status}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {phase.deliverables.map((deliverable, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                            <CheckCircle2
                              className="w-3 h-3 mt-0.5 flex-shrink-0"
                              style={{ color: phase.color }}
                            />
                            {deliverable}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Next Actions View */}
        {activeView === "next-actions" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Next Actions</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Prioritized list of immediate next steps to advance the product.
              </p>

              <div className="space-y-3">
                {nextActions.map((action, i) => (
                  <div
                    key={i}
                    className={`bg-[#1e1e1e] rounded-lg p-4 flex items-center gap-4 border-l-4 ${
                      action.priority === "high"
                        ? "border-l-[#f85149]"
                        : action.priority === "medium"
                        ? "border-l-[#f0883e]"
                        : "border-l-[#6e7681]"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        action.status === "in-progress"
                          ? "bg-[#58a6ff]/20"
                          : "bg-[#252525]"
                      }`}
                    >
                      {action.status === "in-progress" ? (
                        <Play className="w-4 h-4 text-[#58a6ff]" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#6e7681]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#e6edf3]">{action.action}</p>
                    </div>
                    <span className="text-xs text-[#6e7681] bg-[#252525] px-2 py-1 rounded">
                      {action.owner}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        action.priority === "high"
                          ? "bg-[#f85149]/20 text-[#f85149]"
                          : action.priority === "medium"
                          ? "bg-[#f0883e]/20 text-[#f0883e]"
                          : "bg-[#6e7681]/20 text-[#6e7681]"
                      }`}
                    >
                      {action.priority}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Call to Action */}
            <section className="bg-[#58a6ff]/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Calendar className="w-6 h-6 text-[#58a6ff] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#58a6ff] mb-2">Weekly Review</h3>
                  <p className="text-sm text-[#8b949e]">
                    These actions are reviewed and updated weekly. High priority items should be completed
                    or significantly progressed within 1-2 weeks. Medium priority within 2-4 weeks.
                    Low priority items are backlog for when capacity allows.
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
