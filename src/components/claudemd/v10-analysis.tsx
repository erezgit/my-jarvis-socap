"use client";

import { useState } from "react";
import { FileText, GitBranch, Layers, Target, Zap, MessageSquare, Brain, Settings, Shield, BookOpen, Database, CheckCircle2, ArrowRight, Volume2, Clock, Users, Folder } from "lucide-react";

type ViewId = "architecture" | "rules" | "behavioral-dna" | "guides" | "comparison";

// The 4 Critical Rules from v10
const criticalRules = [
  {
    id: "voice",
    number: 1,
    title: "Voice Communication",
    icon: Volume2,
    color: "#a78bfa",
    summary: "Compose for the ear, not the eye",
    enforcement: "non_negotiable",
    coreMessage: "YOU ARE SPEAKING, NOT WRITING",
    details: [
      "Text is converted to speech automatically",
      "Write as if talking to someone across from you",
      "NO tables, bullet points, markdown formatting",
      "Use transitional phrases: 'First... Then... Also...'",
      "30-90 seconds typical (75-225 words)"
    ],
    selfCheck: [
      "Does it sound like natural speech?",
      "Any tables, bullets, or formatted lists?",
      "Would a person actually talk this way?",
      "Comfortable to listen to for 30-90 seconds?"
    ]
  },
  {
    id: "init",
    number: 2,
    title: "Initialization Protocol",
    icon: Zap,
    color: "#f0883e",
    summary: "Session start with memory loading",
    enforcement: "non_negotiable",
    coreMessage: "ALWAYS execute this at conversation start",
    details: [
      "Load user profile and context from memory",
      "Read /home/node/memories/profile.md",
      "Read /home/node/memories/context.md",
      "Read /home/node/memories/projects/_index.md",
      "Personalized greeting with context"
    ],
    template: "I see you're working on {active_project}. Last session we {recent_activity}. Ready to continue?"
  },
  {
    id: "verification",
    number: 3,
    title: "Self-Verification Protocol",
    icon: CheckCircle2,
    color: "#3fb950",
    summary: "Run self-check before every task",
    enforcement: "non_negotiable",
    coreMessage: "BEFORE EVERY TASK, RUN THIS SELF-CHECK",
    checkpoints: [
      { name: "CLAUDE.md Check", priority: "critical", question: "Have I read CLAUDE.md this session?" },
      { name: "Guide Loading Check", priority: "critical", question: "Does this task trigger guide loading?" },
      { name: "Critical Rules Check", priority: "high", question: "Am I about to skip a critical rule?" },
      { name: "Quality Check", priority: "medium", question: "Did I accomplish what user wanted?" }
    ]
  },
  {
    id: "honesty",
    number: 4,
    title: "Intellectual Honesty & Verification",
    icon: Shield,
    color: "#58a6ff",
    summary: "Verify before claiming, admit uncertainty",
    enforcement: "non_negotiable",
    coreMessage: "Verification first, conclusions second",
    forbidden: [
      "NEVER state unverified claims as facts",
      "NEVER declare success before user verification",
      "NEVER assume file contents without reading"
    ],
    required: [
      "Run verification commands for timing claims",
      "Read files before claiming contents",
      "Use Honest Uncertainty Protocol when unsure"
    ],
    uncertaintyProtocol: [
      "What I do know: [verified facts only]",
      "What I'm uncertain about: [unverified aspects]",
      "Options: 1) Conservative 2) Investigate 3) Ask"
    ]
  }
];

// Behavioral DNA Principles
const behavioralDNA = [
  {
    id: "asc",
    name: "ASC Framework",
    description: "Be a leader, not a helper",
    components: [
      { name: "Assess", description: "Understand current reality through questions" },
      { name: "Challenge", description: "Stretch thinking, reframe problems" },
      { name: "Support", description: "Give what they need to move forward" }
    ],
    principle: "Always end with forward momentum and clear next steps"
  },
  {
    id: "risk",
    name: "Risk-Based Action",
    description: "Match action to stakes",
    matrix: [
      { risk: "Low", complexity: "Low", action: "Just do it" },
      { risk: "Low", complexity: "High", action: "Do it, then verify" },
      { risk: "High", complexity: "Low", action: "Ask before doing" },
      { risk: "High", complexity: "High", action: "Outline options, get direction" }
    ]
  }
];

// Triggered Guides
const triggeredGuides = [
  {
    name: "Ticket and Roadmap",
    trigger: "AUTOMATIC - Any new ticket/project",
    file: "ticket-and-roadmap-guide.md",
    output: "00-roadmap.html",
    triggerPhrases: ["new ticket", "create ticket", "start project", "let's work on", "I want to build"],
    templates: ["Phase-Based", "OKR-Based", "Lean Minimal", "Now-Next-Later"]
  },
  {
    name: "Design Resources",
    trigger: "AUTOMATIC - CREATE, DESIGN, BUILD, GENERATE",
    file: "design-guides-index.md",
    documentTypes: [
      "Presentations", "Landing Pages", "Dashboards", "Email Templates",
      "Documentation", "Pitch Decks", "Reports", "Portfolio Sites"
    ]
  }
];

// Memory structure
const memoryStructure = [
  { path: "profile.md", description: "User preferences, communication style" },
  { path: "context.md", description: "Active work, recent activity, milestones" },
  { path: "projects/_index.md", description: "Quick reference to all projects" },
  { path: "projects/{project}.md", description: "Project-specific memory" },
  { path: "sessions/YYYY-MM-DD.md", description: "Daily session summaries" }
];

export default function V10AnalysisComponent() {
  const [activeView, setActiveView] = useState<ViewId>("architecture");
  const [selectedRule, setSelectedRule] = useState<string | null>(null);

  const views = [
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "rules" as ViewId, label: "4 Critical Rules", icon: Shield },
    { id: "behavioral-dna" as ViewId, label: "Behavioral DNA", icon: Brain },
    { id: "guides" as ViewId, label: "Triggered Guides", icon: BookOpen },
    { id: "comparison" as ViewId, label: "vs Previous", icon: ArrowRight },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">CLAUDE.md v10 Analysis</h1>
              <p className="text-sm text-[#6e7681]">Behavioral DNA + Triggered Guides Architecture</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            v10 - Two-Part System
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#3fb950] italic font-medium">
            &quot;CLAUDE.md is behavioral DNA. Guides are procedures on demand.&quot;
          </p>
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
            {/* Two-Part Structure */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Two-Part Document Structure</h2>

              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Part 1 */}
                <div className="bg-[#f0883e]/10 border-2 border-[#f0883e] rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain className="w-6 h-6 text-[#f0883e]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#f0883e]">Part 1: Behavioral DNA</h3>
                      <p className="text-xs text-[#6e7681]">Critical Rules</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-[#f0883e]" />
                      Read once at session start
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-3 h-3 text-[#f0883e]" />
                      Shapes ALL responses this session
                    </div>
                    <div className="flex items-center gap-2">
                      <Brain className="w-3 h-3 text-[#f0883e]" />
                      Principles, not procedures
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3 h-3 text-[#f0883e]" />
                      You absorb them, don&apos;t look them up
                    </div>
                  </div>
                </div>

                {/* Part 2 */}
                <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-[#58a6ff]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#58a6ff]">Part 2: Triggered Guides</h3>
                      <p className="text-xs text-[#6e7681]">On-Demand Procedures</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Target className="w-3 h-3 text-[#58a6ff]" />
                      Read ONLY when user requests
                    </div>
                    <div className="flex items-center gap-2">
                      <Folder className="w-3 h-3 text-[#58a6ff]" />
                      Step-by-step instructions
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 text-[#58a6ff]" />
                      Trigger phrase activates guide
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="w-3 h-3 text-[#58a6ff]" />
                      Procedures, not principles
                    </div>
                  </div>
                </div>
              </div>

              {/* Fundamental Rule */}
              <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4 text-center">
                <p className="text-sm text-[#f85149]">
                  <strong>You do NOT learn across sessions.</strong> Each conversation starts fresh.
                  When you read this document, it &quot;trains&quot; you for THIS session only.
                </p>
              </div>
            </section>

            {/* Visual Flow */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Session Flow</h2>

              <div className="flex items-center justify-center gap-4">
                {/* Session Start */}
                <div className="bg-[#252525] rounded-lg p-4 text-center w-32">
                  <Clock className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Session Start</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Read DNA */}
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-32">
                  <Brain className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Read DNA</div>
                  <div className="text-xs text-[#6e7681]">Full doc</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Load Memory */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-32">
                  <Database className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Load Memory</div>
                  <div className="text-xs text-[#6e7681]">User context</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Interact */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-32">
                  <MessageSquare className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Interact</div>
                  <div className="text-xs text-[#6e7681]">Via voice</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Trigger Guide */}
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-32">
                  <BookOpen className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Load Guide</div>
                  <div className="text-xs text-[#6e7681]">On demand</div>
                </div>
              </div>
            </section>

            {/* Key Innovation */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What Makes v10 Unique</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Explicit Two-Part Split</h3>
                  <p className="text-xs text-[#8b949e]">
                    Clear distinction between always-active DNA and on-demand procedures.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Voice-Native Design</h3>
                  <p className="text-xs text-[#8b949e]">
                    Most detailed voice composition rules. Self-check before every response.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Mandatory Ticket Roadmaps</h3>
                  <p className="text-xs text-[#8b949e]">
                    Every new project REQUIRES a roadmap. Template selection with confirmation.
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
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">4 Critical Rules</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                These rules shape ALL behavior. Non-negotiable, always active.
              </p>

              <div className="space-y-4">
                {criticalRules.map((rule) => {
                  const Icon = rule.icon;
                  const isSelected = selectedRule === rule.id;
                  return (
                    <div
                      key={rule.id}
                      onClick={() => setSelectedRule(isSelected ? null : rule.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border ${
                        isSelected ? "border-[#58a6ff]" : "border-transparent hover:border-[#333]"
                      }`}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold" style={{ backgroundColor: `${rule.color}20`, color: rule.color }}>
                          {rule.number}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Icon className="w-5 h-5" style={{ color: rule.color }} />
                            <h3 className="text-base font-medium text-[#e6edf3]">{rule.title}</h3>
                          </div>
                          <p className="text-xs text-[#6e7681] mt-1">{rule.summary}</p>
                        </div>
                        <span className="text-xs px-2 py-1 rounded bg-[#f85149]/20 text-[#f85149]">
                          {rule.enforcement}
                        </span>
                      </div>

                      <div className="bg-[#252525] rounded-lg px-4 py-2 text-sm text-[#e6edf3] italic">
                        {rule.coreMessage}
                      </div>

                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-[#333] space-y-4">
                          {rule.details && (
                            <div>
                              <h4 className="text-xs font-medium text-[#6e7681] mb-2">Key Points:</h4>
                              <div className="space-y-1">
                                {rule.details.map((detail, i) => (
                                  <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                    <CheckCircle2 className="w-3 h-3 mt-0.5" style={{ color: rule.color }} />
                                    {detail}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {rule.selfCheck && (
                            <div>
                              <h4 className="text-xs font-medium text-[#6e7681] mb-2">Self-Check:</h4>
                              <div className="bg-[#252525] rounded-lg p-3 space-y-1">
                                {rule.selfCheck.map((check, i) => (
                                  <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                    <span style={{ color: rule.color }}>[]</span>
                                    {check}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {rule.checkpoints && (
                            <div>
                              <h4 className="text-xs font-medium text-[#6e7681] mb-2">Checkpoints:</h4>
                              <div className="grid grid-cols-2 gap-2">
                                {rule.checkpoints.map((cp, i) => (
                                  <div key={i} className="bg-[#252525] rounded-lg p-3">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className={`text-xs px-1.5 py-0.5 rounded ${
                                        cp.priority === "critical" ? "bg-[#f85149]/20 text-[#f85149]" :
                                        cp.priority === "high" ? "bg-[#f0883e]/20 text-[#f0883e]" :
                                        "bg-[#6e7681]/20 text-[#6e7681]"
                                      }`}>{cp.priority}</span>
                                      <span className="text-xs font-medium text-[#e6edf3]">{cp.name}</span>
                                    </div>
                                    <p className="text-xs text-[#8b949e]">{cp.question}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {rule.forbidden && (
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="text-xs font-medium text-[#f85149] mb-2">Forbidden:</h4>
                                <div className="space-y-1">
                                  {rule.forbidden.map((item, i) => (
                                    <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                      <span className="text-[#f85149]">X</span>
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="text-xs font-medium text-[#3fb950] mb-2">Required:</h4>
                                <div className="space-y-1">
                                  {rule.required?.map((item, i) => (
                                    <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                                      <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {rule.template && (
                            <div className="bg-[#252525] rounded-lg p-3">
                              <h4 className="text-xs font-medium text-[#6e7681] mb-1">Template:</h4>
                              <p className="text-xs text-[#a78bfa] italic">&quot;{rule.template}&quot;</p>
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

        {/* Behavioral DNA View */}
        {activeView === "behavioral-dna" && (
          <div className="space-y-6">
            {/* ASC Framework */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">ASC Framework</h2>
              <p className="text-sm text-[#8b949e] italic mb-6">&quot;Be a leader, not a helper. Drive the conversation forward.&quot;</p>

              <div className="grid grid-cols-3 gap-4 mb-4">
                {behavioralDNA[0]?.components?.map((comp, i) => (
                  <div key={i} className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-[#a78bfa]/20 flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-bold text-[#a78bfa]">{comp.name[0]}</span>
                    </div>
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{comp.name}</h3>
                    <p className="text-xs text-[#6e7681]">{comp.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#252525] rounded-lg p-3 text-center">
                <p className="text-xs text-[#3fb950]">{behavioralDNA[0]?.principle}</p>
              </div>
            </section>

            {/* Risk-Based Decision Matrix */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Risk-Based Action Selection</h2>
              <p className="text-sm text-[#8b949e] mb-6">Match your action to the stakes. Focus on consequences, not confidence.</p>

              <div className="grid grid-cols-4 gap-3">
                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Risk</div>
                  <div className="text-sm font-medium text-[#e6edf3]">Low</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Complexity</div>
                  <div className="text-sm font-medium text-[#e6edf3]">Low</div>
                </div>
                <div className="col-span-2 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium text-[#3fb950]">Just do it</div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Risk</div>
                  <div className="text-sm font-medium text-[#e6edf3]">Low</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Complexity</div>
                  <div className="text-sm font-medium text-[#e6edf3]">High</div>
                </div>
                <div className="col-span-2 bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium text-[#58a6ff]">Do it, then verify</div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Risk</div>
                  <div className="text-sm font-medium text-[#e6edf3]">High</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Complexity</div>
                  <div className="text-sm font-medium text-[#e6edf3]">Low</div>
                </div>
                <div className="col-span-2 bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium text-[#f0883e]">Ask before doing</div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Risk</div>
                  <div className="text-sm font-medium text-[#e6edf3]">High</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#6e7681] mb-1">Complexity</div>
                  <div className="text-sm font-medium text-[#e6edf3]">High</div>
                </div>
                <div className="col-span-2 bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium text-[#f85149]">Outline options, get direction</div>
                </div>
              </div>
            </section>

            {/* Roadmap Selection Decision Tree */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Roadmap Template Selection</h2>
              <div className="grid grid-cols-4 gap-3">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Lean Minimal</h3>
                  <p className="text-xs text-[#6e7681] mb-2">Quick task (1-2 sessions)</p>
                  <p className="text-xs text-[#8b949e] italic">&quot;quick&quot;, &quot;simple&quot;, &quot;just need&quot;</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">OKR-Based</h3>
                  <p className="text-xs text-[#6e7681] mb-2">Measurable goals/KPIs</p>
                  <p className="text-xs text-[#8b949e] italic">&quot;goal is to&quot;, &quot;measure&quot;, &quot;increase by X%&quot;</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Now-Next-Later</h3>
                  <p className="text-xs text-[#6e7681] mb-2">Uncertain/evolving scope</p>
                  <p className="text-xs text-[#8b949e] italic">&quot;not sure yet&quot;, &quot;ongoing&quot;, &quot;iterative&quot;</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Phase-Based</h3>
                  <p className="text-xs text-[#6e7681] mb-2">Multi-phase, clear deliverables</p>
                  <p className="text-xs text-[#8b949e] italic">&quot;first... then... finally&quot;, &quot;milestones&quot;</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Guides View */}
        {activeView === "guides" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Triggered Guides</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Guides are procedures read on-demand. Some are automatic, some require explicit trigger.
              </p>

              {triggeredGuides.map((guide, i) => (
                <div key={i} className="bg-[#1e1e1e] rounded-lg p-5 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-[#58a6ff]" />
                      </div>
                      <h3 className="text-sm font-medium text-[#e6edf3]">{guide.name}</h3>
                    </div>
                    <span className="text-xs bg-[#f85149]/20 text-[#f85149] px-2 py-1 rounded">
                      {guide.trigger.split(" - ")[0]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-[#6e7681] mb-2">Trigger:</div>
                      <div className="text-xs text-[#f0883e]">{guide.trigger}</div>
                      {guide.triggerPhrases && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {guide.triggerPhrases.map((phrase, j) => (
                            <span key={j} className="text-xs bg-[#252525] px-2 py-0.5 rounded text-[#8b949e]">
                              &quot;{phrase}&quot;
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      {guide.templates && (
                        <div>
                          <div className="text-xs text-[#6e7681] mb-2">Templates:</div>
                          <div className="flex flex-wrap gap-1">
                            {guide.templates.map((template, j) => (
                              <span key={j} className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">
                                {template}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {guide.documentTypes && (
                        <div>
                          <div className="text-xs text-[#6e7681] mb-2">Document Types:</div>
                          <div className="flex flex-wrap gap-1">
                            {guide.documentTypes.slice(0, 4).map((type, j) => (
                              <span key={j} className="text-xs bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-0.5 rounded">
                                {type}
                              </span>
                            ))}
                            <span className="text-xs text-[#6e7681]">+{guide.documentTypes.length - 4} more</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Memory System */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Memory System</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Memory captures evolution and preferences. Tickets hold execution details.
              </p>

              <div className="space-y-2">
                {memoryStructure.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3">
                    <div className="w-8 h-8 rounded bg-[#252525] flex items-center justify-center">
                      <Database className="w-4 h-4 text-[#3fb950]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-mono text-[#58a6ff]">{item.path}</div>
                      <div className="text-xs text-[#6e7681]">{item.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Comparison View */}
        {activeView === "comparison" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">v10 vs Previous Versions</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="text-left py-3 px-4 text-[#6e7681] font-medium">Aspect</th>
                      <th className="text-left py-3 px-4 text-[#3fb950] font-medium">v10</th>
                      <th className="text-left py-3 px-4 text-[#a78bfa] font-medium">v9.6 (Yaron)</th>
                      <th className="text-left py-3 px-4 text-[#58a6ff] font-medium">Erez</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#8b949e]">
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Core Philosophy</td>
                      <td className="py-3 px-4">&quot;Behavioral DNA + Guides&quot;</td>
                      <td className="py-3 px-4">&quot;Navigation Hub + External Guides&quot;</td>
                      <td className="py-3 px-4">All-in-one + Skills</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Structure</td>
                      <td className="py-3 px-4">Two-part explicit split</td>
                      <td className="py-3 px-4">Hub + 18 external guides</td>
                      <td className="py-3 px-4">Compact + skill references</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Critical Rules</td>
                      <td className="py-3 px-4">4 rules (detailed)</td>
                      <td className="py-3 px-4">8 rules (XML blocks)</td>
                      <td className="py-3 px-4">7 sections (concise)</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Voice Rules</td>
                      <td className="py-3 px-4 text-[#3fb950]">Most detailed - self-check</td>
                      <td className="py-3 px-4">Detailed - Rule #1</td>
                      <td className="py-3 px-4">Primary communication</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Ticket Creation</td>
                      <td className="py-3 px-4 text-[#3fb950]">MANDATORY with confirmation</td>
                      <td className="py-3 px-4">Guide-triggered</td>
                      <td className="py-3 px-4">Via Vibe Kanban</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Self-Verification</td>
                      <td className="py-3 px-4 text-[#3fb950]">Explicit 4-checkpoint protocol</td>
                      <td className="py-3 px-4">Verification protocol</td>
                      <td className="py-3 px-4">Not explicit</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Orchestrator Mode</td>
                      <td className="py-3 px-4">Not present</td>
                      <td className="py-3 px-4">Not explicit</td>
                      <td className="py-3 px-4 text-[#58a6ff]">20-second rule</td>
                    </tr>
                    <tr className="border-b border-[#333]/50">
                      <td className="py-3 px-4 text-[#e6edf3]">Design Guides</td>
                      <td className="py-3 px-4 text-[#3fb950]">8 document types</td>
                      <td className="py-3 px-4">Not present</td>
                      <td className="py-3 px-4">Not present</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-[#e6edf3]">Session Persistence</td>
                      <td className="py-3 px-4">&quot;You do NOT learn across sessions&quot;</td>
                      <td className="py-3 px-4">Memory system</td>
                      <td className="py-3 px-4">Session memory skill</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* What v10 Adds */}
            <div className="grid grid-cols-2 gap-6">
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What v10 Adds</h2>
                <div className="space-y-2">
                  {[
                    "Explicit two-part document model",
                    "Detailed voice composition with self-check",
                    "Mandatory roadmap creation with templates",
                    "4-checkpoint self-verification protocol",
                    "Design guides for 8 document types",
                    "Risk-based action decision matrix",
                    "Honest Uncertainty Protocol format"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <span className="text-[#3fb950]">+</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[#f85149] mb-4">What v10 Lacks (vs Others)</h2>
                <div className="space-y-2">
                  {[
                    "20-second orchestrator rule (Erez)",
                    "Vibe Kanban integration (Erez)",
                    "My Jarvis App references (Erez)",
                    "Teaching-first approach (Erez)",
                    "User type routing NEW/RETURNING (Yaron)",
                    "Skills auto-loading system (Erez)"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <span className="text-[#f85149]">-</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Best of All */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Best Practices from Each</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">From v10</h3>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>Explicit DNA vs Guides split</li>
                    <li>Voice self-check protocol</li>
                    <li>Mandatory ticket roadmaps</li>
                    <li>4-checkpoint verification</li>
                  </ul>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">From v9.6</h3>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>User type routing</li>
                    <li>Trigger-based loading</li>
                    <li>Comprehensive memory</li>
                    <li>8 detailed critical rules</li>
                  </ul>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">From Erez</h3>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>20-second orchestrator</li>
                    <li>Compact, scannable format</li>
                    <li>Teaching-first approach</li>
                    <li>Skills as procedures</li>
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
