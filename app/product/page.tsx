"use client";

import { Package, Target, Users, Brain, Lightbulb, Rocket, ArrowRight, Zap, MessageSquare, FileText, CheckCircle, Sparkles, Bot, Code, Map, Atom } from "lucide-react";

// Use cases data
const useCases = [
  {
    title: "Deep Research",
    icon: FileText,
    color: "#58a6ff",
    user: "iddo",
    tickets: 22,
    desc: "Research, synthesize, and produce structured output documents"
  },
  {
    title: "Business Hub",
    icon: Target,
    color: "#3fb950",
    user: "daniel-stern",
    docs: 79,
    desc: "Central brain for all business operations"
  },
  {
    title: "Content Pipeline",
    icon: MessageSquare,
    color: "#f778ba",
    user: "liron",
    tickets: 9,
    desc: "Analyze source material, maintain voice consistency"
  },
  {
    title: "Technical Docs",
    icon: Code,
    color: "#f0883e",
    user: "elad",
    tickets: 7,
    desc: "Learn domain specifics and create comprehensive docs"
  }
];

// Methodology phases
const methodologyPhases = [
  { phase: "Discovery", desc: "Understand problem space", color: "#58a6ff", icon: Target },
  { phase: "Planning", desc: "Structure the approach", color: "#3fb950", icon: FileText },
  { phase: "Execution", desc: "Create & iterate", color: "#a78bfa", icon: Zap }
];

// Key features
const keyFeatures = [
  { title: "Conversational Creation", desc: "Describe what you need - plans, summaries, presentations", color: "#3fb950", icon: MessageSquare },
  { title: "Living Documents", desc: "Dynamic progress bars, task lists, charts that update", color: "#58a6ff", icon: FileText },
  { title: "Intelligent Organization", desc: "Auto folder structures, smart naming, linked documents", color: "#f0883e", icon: Target },
  { title: "Voice-First Interaction", desc: "Speak naturally, receive voice responses, work hands-free", color: "#a78bfa", icon: Zap }
];

// Quantum machine concepts
const quantumConcepts = [
  { metric: "50%", label: "Less documentation time", color: "#3fb950" },
  { metric: "30%", label: "Faster onboarding", color: "#58a6ff" },
  { metric: "40%", label: "Less context switching", color: "#f0883e" }
];

export default function ProductPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Product Overview</h1>
              <p className="text-sm text-[#6e7681]">Vision, strategy & methodology</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            My Jarvis Desktop
          </div>
        </div>

        {/* Core Vision Banner */}
        <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#3fb950] italic font-medium">
            &quot;A revolutionary knowledge amplification tool that brings AI collaboration to your desktop.&quot;
          </p>
        </div>

        {/* ==================== PROJECT OVERVIEW ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">What Is My Jarvis Desktop?</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Vision */}
            <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#58a6ff]/20 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#58a6ff]">The Vision</h3>
                  <p className="text-xs text-[#6e7681]">What we&apos;re building</p>
                </div>
              </div>
              <p className="text-sm text-[#8b949e]">
                Imagine having a brilliant assistant who not only understands your requests but can instantly create documents,
                visualizations, and interactive content right before your eyes.
              </p>
            </div>

            {/* Who it&apos;s for */}
            <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#3fb950]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#3fb950]">Who It&apos;s For</h3>
                  <p className="text-xs text-[#6e7681]">Our users</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Knowledge Workers", "Researchers", "Project Managers", "Students", "Entrepreneurs"].map((user, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded bg-[#3fb950]/20 text-[#3fb950]">
                    {user}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-4 gap-4">
            {keyFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 transition-all hover:scale-[1.02]"
                  style={{ borderColor: feature.color }}
                >
                  <Icon className="w-5 h-5 mb-2" style={{ color: feature.color }} />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{feature.title}</h4>
                  <p className="text-xs text-[#6e7681]">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* The Jarvis Advantage */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">The Jarvis Advantage</h2>
          <div className="grid grid-cols-5 gap-4">
            {[
              { label: "Zero", sub: "Learning Curve", color: "#3fb950" },
              { label: "Instant", sub: "Gratification", color: "#58a6ff" },
              { label: "Beautiful", sub: "by Default", color: "#f0883e" },
              { label: "Always", sub: "Improving", color: "#a78bfa" },
              { label: "Local", sub: "Your Data", color: "#f778ba" }
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl p-4 text-center"
                style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}40` }}
              >
                <div className="text-lg font-bold" style={{ color: item.color }}>{item.label}</div>
                <div className="text-xs text-[#6e7681]">{item.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== USE CASES ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-[#f0883e]" />
            </div>
            <h2 className="text-lg font-semibold text-[#f0883e]">Real Use Cases</h2>
          </div>

          {/* Problem Statement */}
          <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <span className="text-[#f85149] font-medium">Knowledge Work is Hard</span>
                <p className="text-xs text-[#6e7681] mt-1">Research, synthesis, documentation require sustained effort</p>
              </div>
              <div>
                <span className="text-[#f0883e] font-medium">Time is Scarce</span>
                <p className="text-xs text-[#6e7681] mt-1">Professionals lack time to create and organize</p>
              </div>
              <div>
                <span className="text-[#a78bfa] font-medium">Repetition is Wasteful</span>
                <p className="text-xs text-[#6e7681] mt-1">Same patterns: research → synthesize → document</p>
              </div>
            </div>
          </div>

          {/* Use Case Cards */}
          <div className="grid grid-cols-4 gap-4">
            {useCases.map((useCase, i) => {
              const Icon = useCase.icon;
              return (
                <div
                  key={i}
                  className="bg-[#1e1e1e] rounded-xl p-5 border-l-4 transition-all hover:scale-[1.02]"
                  style={{ borderColor: useCase.color }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${useCase.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: useCase.color }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold" style={{ color: useCase.color }}>{useCase.title}</h3>
                      <p className="text-xs text-[#6e7681]">@{useCase.user}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#8b949e] mb-3">{useCase.desc}</p>
                  <div className="text-xs px-2 py-1 rounded bg-[#252525] text-[#6e7681] inline-block">
                    {useCase.tickets ? `${useCase.tickets} tickets` : `${useCase.docs} docs`}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== CO-INTELLIGENCE ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-[#a78bfa]">Co-Intelligence Framework</h2>
          </div>

          {/* Core Principle */}
          <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-5 mb-6 text-center">
            <p className="text-sm text-[#a78bfa] italic">
              &quot;Talk to Jarvis, don&apos;t type to Jarvis&quot;
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Voice-First */}
            <div className="bg-[#1e1e1e] rounded-xl p-5 border-2 border-[#3fb950]">
              <h3 className="text-sm font-bold text-[#3fb950] mb-3">Voice-First Philosophy</h3>
              <div className="space-y-2">
                {[
                  { label: "Natural", desc: "Like talking on Zoom" },
                  { label: "Fast", desc: "Speaking beats typing" },
                  { label: "Rich", desc: "Voice conveys nuance" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                    <span className="text-xs text-[#e6edf3]">{item.label}</span>
                    <span className="text-xs text-[#6e7681]">- {item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* No-Buttons Design */}
            <div className="bg-[#1e1e1e] rounded-xl p-5 border-2 border-[#58a6ff]">
              <h3 className="text-sm font-bold text-[#58a6ff] mb-3">No-Buttons Design</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                  <span className="text-xs text-[#8b949e]">Chat interface</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                  <span className="text-xs text-[#8b949e]">File tree</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                  <span className="text-xs text-[#8b949e]">Send + Upload</span>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#333]">
                  <span className="text-xs text-[#f85149]">✗</span>
                  <span className="text-xs text-[#f85149]">NO document editing</span>
                </div>
              </div>
              <p className="text-xs text-[#6e7681] mt-3 italic">Forces conversation-driven workflow</p>
            </div>

            {/* Methodology Preview */}
            <div className="bg-[#1e1e1e] rounded-xl p-5 border-2 border-[#a78bfa]">
              <h3 className="text-sm font-bold text-[#a78bfa] mb-3">Structured Methodology</h3>
              <div className="space-y-3">
                {methodologyPhases.map((phase, i) => {
                  const Icon = phase.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${phase.color}20` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: phase.color }} />
                      </div>
                      <div>
                        <span className="text-xs font-medium" style={{ color: phase.color }}>{phase.phase}</span>
                        <p className="text-xs text-[#6e7681]">{phase.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== ROADMAP ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <Map className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Product Roadmap</h2>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              {
                title: "Now",
                color: "#3fb950",
                items: ["Core chat + streaming", "File management", "Voice integration", "Authentication"]
              },
              {
                title: "Next",
                color: "#58a6ff",
                items: ["Methodology framework", "Ticket system", "Enhanced documents", "Onboarding flow"]
              },
              {
                title: "Future",
                color: "#a78bfa",
                items: ["Multi-agent orchestration", "Custom tool creation", "Team collaboration", "Plugin ecosystem"]
              }
            ].map((phase, i) => (
              <div
                key={i}
                className="rounded-xl p-5 border-2"
                style={{ backgroundColor: `${phase.color}10`, borderColor: phase.color }}
              >
                <h3 className="text-lg font-bold mb-4" style={{ color: phase.color }}>{phase.title}</h3>
                <div className="space-y-2">
                  {phase.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: phase.color }} />
                      <span className="text-sm text-[#8b949e]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== QUANTUM MACHINE ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f778ba]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#f778ba]/20 flex items-center justify-center">
              <Atom className="w-4 h-4 text-[#f778ba]" />
            </div>
            <h2 className="text-lg font-semibold text-[#f778ba]">Quantum Machine Opportunity</h2>
            <span className="text-xs bg-[#f778ba]/20 text-[#f778ba] px-2 py-1 rounded-full ml-auto">
              Strategic Vision
            </span>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            {quantumConcepts.map((concept, i) => (
              <div
                key={i}
                className="rounded-xl p-6 text-center"
                style={{ backgroundColor: `${concept.color}15`, border: `2px solid ${concept.color}` }}
              >
                <div className="text-3xl font-bold mb-2" style={{ color: concept.color }}>{concept.metric}</div>
                <div className="text-sm text-[#8b949e]">{concept.label}</div>
              </div>
            ))}
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: "Resource Multiplication", desc: "Achieve more with existing team size", icon: "×", color: "#3fb950" },
              { title: "Faster Development", desc: "Reduced setup and context-switching time", icon: "⚡", color: "#58a6ff" },
              { title: "Better Documentation", desc: "Persistent, accessible project knowledge", icon: "📄", color: "#a78bfa" }
            ].map((benefit, i) => (
              <div
                key={i}
                className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                style={{ borderColor: benefit.color }}
              >
                <div className="text-2xl mb-2">{benefit.icon}</div>
                <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{benefit.title}</h4>
                <p className="text-xs text-[#6e7681]">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Quote */}
        <section className="bg-[#1e1e1e] rounded-xl p-6 text-center">
          <p className="text-[#8b949e] italic">
            &quot;Amplify your capability, not your complexity.&quot;
          </p>
        </section>
      </div>
    </div>
  );
}
