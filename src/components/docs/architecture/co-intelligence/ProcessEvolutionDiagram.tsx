"use client";

import { useState } from "react";
import {
  Search,
  Bug,
  Target,
  Users,
  Play,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
  ArrowDown,
  MessageSquare,
  Eye,
  GitMerge,
  Trash2,
  Brain,
  Lightbulb,
  XCircle,
  Zap
} from "lucide-react";

type PhaseId = "discovery" | "root-cause" | "planning" | "dispatch" | "monitoring" | "integration";

// Process phases extracted from session history analysis
const processPhases = [
  {
    id: "discovery" as PhaseId,
    name: "Discovery",
    icon: Search,
    color: "#a78bfa",
    description: "User raises issue or question",
    humanActions: [
      "Report a problem or ask a question",
      "Share context (screenshots, errors, logs)",
      "Express intent or goal"
    ],
    jarvisActions: [
      "Read relevant code/files",
      "Query databases for context",
      "Analyze existing architecture"
    ],
    triggers: [
      "\"Look, I'm seeing this error...\"",
      "\"Can you help me understand...\"",
      "\"I want to add a feature that...\""
    ],
    exitCondition: "Problem/goal is clearly defined"
  },
  {
    id: "root-cause" as PhaseId,
    name: "Root Cause Analysis",
    icon: Bug,
    color: "#f85149",
    description: "Systematic debugging and investigation",
    humanActions: [
      "Provide additional context when asked",
      "Validate hypotheses",
      "Share more error details"
    ],
    jarvisActions: [
      "Multiple web searches for solutions",
      "Read configuration files",
      "Compare with working examples",
      "Form and test hypotheses"
    ],
    triggers: [
      "\"Why is it not showing?\"",
      "\"What's going on?\"",
      "\"Do another analysis...\""
    ],
    exitCondition: "Root cause identified and understood"
  },
  {
    id: "planning" as PhaseId,
    name: "Planning",
    icon: Target,
    color: "#f0883e",
    description: "Discuss approach and validate architecture",
    humanActions: [
      "Approve or reject proposed approach",
      "Clarify requirements",
      "Ask clarifying questions"
    ],
    jarvisActions: [
      "Propose implementation strategy",
      "Research best practices (10+ web searches)",
      "Create diagrams/documentation",
      "Present options with tradeoffs"
    ],
    triggers: [
      "\"Take me through step-by-step...\"",
      "\"What's the best practice?\"",
      "\"Let's clarify...\""
    ],
    exitCondition: "Approach agreed upon by human"
  },
  {
    id: "dispatch" as PhaseId,
    name: "Agent Dispatch",
    icon: Users,
    color: "#3fb950",
    description: "Delegate work to agents (> 30 sec rule)",
    humanActions: [
      "Confirm agent should be dispatched",
      "Review task description",
      "Provide any missing context"
    ],
    jarvisActions: [
      "Create dashboard card first",
      "Write detailed agent prompt (Direct Mode)",
      "Create VK task via MCP",
      "Call start_workspace_session"
    ],
    triggers: [
      "\"Send an agent for this\"",
      "\"Let's have an agent do this\"",
      "Work estimated > 30 seconds"
    ],
    exitCondition: "Agent successfully started"
  },
  {
    id: "monitoring" as PhaseId,
    name: "Monitoring & Iteration",
    icon: Eye,
    color: "#58a6ff",
    description: "Track progress and provide corrections",
    humanActions: [
      "Check agent progress",
      "Report issues observed",
      "Request corrections/redirections"
    ],
    jarvisActions: [
      "Send follow-up messages to agent",
      "Check agent card updates",
      "Provide missing files/context",
      "Correct agent if wrong path"
    ],
    triggers: [
      "\"Did the agent actually...\"",
      "\"I don't see that...\"",
      "\"No, no, no, what are you doing?\""
    ],
    exitCondition: "Agent work complete and verified"
  },
  {
    id: "integration" as PhaseId,
    name: "Integration",
    icon: GitMerge,
    color: "#a78bfa",
    description: "Merge work and clean up",
    humanActions: [
      "Verify changes are correct",
      "Confirm ticket can be closed",
      "Test the implementation"
    ],
    jarvisActions: [
      "Merge agent branch to main",
      "Update dashboard card status",
      "Clean up worktrees/branches",
      "Delete VK task if done"
    ],
    triggers: [
      "\"Looks good, merge it\"",
      "\"Clean up everything\"",
      "User confirms satisfaction"
    ],
    exitCondition: "Changes in main, cleanup complete"
  }
];

// Feedback loops extracted from session patterns
const feedbackLoops = [
  {
    from: "monitoring",
    to: "discovery",
    label: "New issues found",
    color: "#f85149"
  },
  {
    from: "monitoring",
    to: "dispatch",
    label: "Retry with corrections",
    color: "#f0883e"
  },
  {
    from: "planning",
    to: "discovery",
    label: "Need more info",
    color: "#58a6ff"
  },
  {
    from: "integration",
    to: "monitoring",
    label: "Verification failed",
    color: "#f85149"
  }
];

// Key patterns from conversation analysis
const observedPatterns = [
  {
    pattern: "Correction Loop",
    example: "\"No, no, no, what are you doing?\"",
    frequency: "Very frequent",
    meaning: "Human redirects Jarvis when approach is wrong",
    icon: AlertTriangle,
    color: "#f85149"
  },
  {
    pattern: "Clarification Request",
    example: "\"Look, we need to clarify this...\"",
    frequency: "Frequent",
    meaning: "Disambiguation before proceeding",
    icon: MessageSquare,
    color: "#58a6ff"
  },
  {
    pattern: "Validation Ask",
    example: "\"Can you just analyze and explain?\"",
    frequency: "Frequent",
    meaning: "Human wants understanding before action",
    icon: Search,
    color: "#a78bfa"
  },
  {
    pattern: "Restart Request",
    example: "\"Kill it and run it again\"",
    frequency: "Moderate",
    meaning: "Fresh start when stuck",
    icon: RefreshCw,
    color: "#f0883e"
  },
  {
    pattern: "Progress Check",
    example: "\"Did the agent actually...\"",
    frequency: "Frequent",
    meaning: "Human verifies work was done",
    icon: Eye,
    color: "#3fb950"
  },
  {
    pattern: "Direct Instruction",
    example: "\"Just do this specific thing\"",
    frequency: "Moderate",
    meaning: "Human overrides Jarvis's approach",
    icon: Target,
    color: "#f472b6"
  }
];

// Key principles extracted
const keyPrinciples = [
  {
    principle: "Human in the Loop",
    description: "Every major decision point has human approval",
    icon: Users
  },
  {
    principle: "30-Second Rule",
    description: "Work > 30 seconds = dispatch agent, don't do it yourself",
    icon: Zap
  },
  {
    principle: "Direct Mode Always",
    description: "Agents work on main branch, not worktree isolation",
    icon: GitMerge
  },
  {
    principle: "Card Before Agent",
    description: "Create dashboard card BEFORE dispatching agent",
    icon: CheckCircle2
  },
  {
    principle: "Real-time Updates",
    description: "Agent updates its card as it works",
    icon: RefreshCw
  }
];

export default function ProcessEvolutionDiagram() {
  const [selectedPhase, setSelectedPhase] = useState<PhaseId | null>(null);
  const [activeView, setActiveView] = useState<"flow" | "patterns" | "principles">("flow");

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#e6edf3]">Human-AI Collaboration Process</h1>
              <p className="text-sm text-[#6e7681]">Extracted from 30+ session turns (Jan 18-21, 2026)</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#252525] px-3 py-1.5 rounded-full">
            Atlas Research
          </div>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#161b22] p-1 rounded-lg w-fit">
          {[
            { id: "flow" as const, label: "Process Flow" },
            { id: "patterns" as const, label: "Observed Patterns" },
            { id: "principles" as const, label: "Key Principles" }
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeView === view.id
                  ? "bg-[#252525] text-[#e6edf3]"
                  : "text-[#6e7681] hover:text-[#e6edf3]"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </section>

      {/* Process Flow View */}
      {activeView === "flow" && (
        <>
          {/* Main Flow Diagram */}
          <section className="bg-[#1e1e1e] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">The Collaboration Cycle</h2>

            {/* Horizontal Flow */}
            <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
              {processPhases.map((phase, i) => {
                const Icon = phase.icon;
                const isSelected = selectedPhase === phase.id;
                return (
                  <div key={phase.id} className="flex items-center">
                    <button
                      onClick={() => setSelectedPhase(isSelected ? null : phase.id)}
                      className={`flex flex-col items-center min-w-[100px] p-4 rounded-xl transition-all ${
                        isSelected
                          ? "bg-[#252525] ring-2"
                          : "hover:bg-[#252525]"
                      }`}
                      style={{
                        ringColor: isSelected ? phase.color : undefined
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                        style={{ backgroundColor: `${phase.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: phase.color }} />
                      </div>
                      <span
                        className="text-xs font-medium text-center"
                        style={{ color: phase.color }}
                      >
                        {phase.name}
                      </span>
                    </button>
                    {i < processPhases.length - 1 && (
                      <ArrowRight className="w-6 h-6 text-[#333] mx-2 flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Feedback Loops Indicator */}
            <div className="bg-[#161b22] rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-[#6e7681] mb-3">
                <RefreshCw className="w-4 h-4" />
                <span className="font-medium">Feedback Loops</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {feedbackLoops.map((loop, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: `${loop.color}20`, color: loop.color }}
                  >
                    <span>{loop.from}</span>
                    <ArrowRight className="w-3 h-3" />
                    <span>{loop.to}</span>
                    <span className="text-[#6e7681]">({loop.label})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Phase Details */}
            {selectedPhase && (
              <div className="bg-[#161b22] rounded-lg p-6 border-l-4"
                   style={{ borderLeftColor: processPhases.find(p => p.id === selectedPhase)?.color }}>
                {(() => {
                  const phase = processPhases.find(p => p.id === selectedPhase)!;
                  const Icon = phase.icon;
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-5 h-5" style={{ color: phase.color }} />
                        <h3 className="text-sm font-bold" style={{ color: phase.color }}>{phase.name}</h3>
                        <span className="text-xs text-[#6e7681]">{phase.description}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-6">
                        {/* Human Actions */}
                        <div>
                          <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-2">
                            <Users className="w-3 h-3" /> Human Actions
                          </h4>
                          <div className="space-y-1">
                            {phase.humanActions.map((action, i) => (
                              <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950] flex-shrink-0" />
                                {action}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Jarvis Actions */}
                        <div>
                          <h4 className="text-xs font-medium text-[#58a6ff] mb-2 flex items-center gap-2">
                            <Brain className="w-3 h-3" /> Jarvis Actions
                          </h4>
                          <div className="space-y-1">
                            {phase.jarvisActions.map((action, i) => (
                              <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#58a6ff] flex-shrink-0" />
                                {action}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Triggers & Exit */}
                        <div>
                          <h4 className="text-xs font-medium text-[#f0883e] mb-2 flex items-center gap-2">
                            <MessageSquare className="w-3 h-3" /> Typical Triggers
                          </h4>
                          <div className="space-y-1 mb-4">
                            {phase.triggers.map((trigger, i) => (
                              <div key={i} className="text-xs text-[#8b949e] italic">
                                {trigger}
                              </div>
                            ))}
                          </div>
                          <h4 className="text-xs font-medium text-[#a78bfa] mb-1">Exit Condition</h4>
                          <div className="text-xs text-[#8b949e]">{phase.exitCondition}</div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {!selectedPhase && (
              <div className="text-center text-sm text-[#6e7681] py-4">
                Click a phase to see details about human and Jarvis actions
              </div>
            )}
          </section>

          {/* Key Insight */}
          <section className="bg-[#3fb950]/10 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-[#3fb950] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Key Insight from Session Analysis</h3>
                <p className="text-sm text-[#8b949e]">
                  The process is <strong className="text-[#e6edf3]">highly iterative</strong> - most sessions don't go linearly through all phases.
                  The most common pattern is: Discovery → Planning → Correction Loop → Planning → Dispatch → Monitoring → Correction → Dispatch again.
                  <strong className="text-[#e6edf3]"> Human corrections ("No, no, no...") are a feature, not a bug</strong> - they keep the collaboration on track.
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Observed Patterns View */}
      {activeView === "patterns" && (
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Observed Communication Patterns</h2>
          <p className="text-sm text-[#6e7681] mb-6">
            Recurring phrases and their meanings extracted from session history
          </p>

          <div className="grid grid-cols-2 gap-4">
            {observedPatterns.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-[#161b22] rounded-lg p-5 border-l-4"
                  style={{ borderLeftColor: item.color }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#e6edf3]">{item.pattern}</h3>
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                      >
                        {item.frequency}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-[#6e7681] italic mb-2 bg-[#252525] p-2 rounded">
                    "{item.example}"
                  </div>
                  <p className="text-xs text-[#8b949e]">{item.meaning}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Key Principles View */}
      {activeView === "principles" && (
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Core Operating Principles</h2>
          <p className="text-sm text-[#6e7681] mb-6">
            Rules that govern the human-AI collaboration
          </p>

          <div className="space-y-4">
            {keyPrinciples.map((item, i) => {
              const Icon = item.icon;
              const colors = ["#a78bfa", "#3fb950", "#58a6ff", "#f0883e", "#f472b6"];
              const color = colors[i % colors.length];
              return (
                <div
                  key={i}
                  className="bg-[#161b22] rounded-lg p-5 flex items-start gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#e6edf3] mb-1">{item.principle}</h3>
                    <p className="text-sm text-[#8b949e]">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* The Meta Pattern */}
          <div className="mt-6 bg-[#f0883e]/10 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Brain className="w-6 h-6 text-[#f0883e] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-[#f0883e] mb-2">The Meta Pattern</h3>
                <p className="text-sm text-[#8b949e]">
                  Jarvis is an <strong className="text-[#e6edf3]">orchestrator with workers</strong>, not an executor.
                  The human provides intent and corrections, Jarvis provides analysis and coordination,
                  agents provide execution. This three-layer model (Human → Orchestrator → Agents) is the core architecture
                  of the collaboration.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
