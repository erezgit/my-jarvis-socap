"use client";

import { CheckCircle2, Rocket, Sparkles, Map, MessageSquare, FileText, Volume2, Shield, Target, Code, Zap, Users, Bot, ArrowRight } from "lucide-react";

// Current features (shipped)
const shippedFeatures = [
  {
    category: "Core Chat",
    color: "#3fb950",
    icon: MessageSquare,
    items: ["Chat interface with Claude", "Streaming responses", "Chat history persistence"]
  },
  {
    category: "File Management",
    color: "#58a6ff",
    icon: FileText,
    items: ["File tree navigation", "Document preview", "File upload"]
  },
  {
    category: "Voice",
    color: "#a78bfa",
    icon: Volume2,
    items: ["Text-to-speech (ElevenLabs)", "Voice input"]
  },
  {
    category: "Authentication",
    color: "#f0883e",
    icon: Shield,
    items: ["Supabase auth integration", "User workspaces"]
  }
];

// MVP features (in progress)
const mvpFeatures = [
  {
    category: "Methodology Framework",
    color: "#58a6ff",
    icon: Target,
    items: ["Structured discovery phase", "Planning templates", "Execution tracking"]
  },
  {
    category: "Ticket System",
    color: "#3fb950",
    icon: FileText,
    items: ["Ticket creation from chat", "Status tracking", "Progress visualization"]
  },
  {
    category: "Enhanced Documents",
    color: "#f0883e",
    icon: Code,
    items: ["MDX component support", "Interactive elements", "Real-time updates"]
  },
  {
    category: "User Experience",
    color: "#a78bfa",
    icon: Users,
    items: ["Onboarding flow", "Domain-specific templates", "User preferences"]
  }
];

// Future vision ideas
const futureIdeas = [
  {
    title: "Recursive Self-Improvement",
    desc: "Jarvis running inside Jarvis - the agent can modify its own dashboard and create new pages",
    color: "#a78bfa",
    icon: Sparkles
  },
  {
    title: "Multi-Agent System",
    desc: "Multiple specialized agents working together. Orchestrator dispatches to specialists",
    color: "#f0883e",
    icon: Bot
  },
  {
    title: "Tool Marketplace",
    desc: "Users can create, share, and install custom tools and workflows",
    color: "#3fb950",
    icon: Code
  }
];

export default function RoadmapPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Product Roadmap</h1>
              <p className="text-sm text-[#6e7681]">Development phases & feature planning</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Q1 2025
          </div>
        </div>

        {/* Timeline Visual */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center justify-center gap-4">
            {[
              { label: "Current", status: "Shipped", color: "#3fb950" },
              { label: "MVP", status: "In Progress", color: "#58a6ff" },
              { label: "Future", status: "Planned", color: "#a78bfa" }
            ].map((phase, i, arr) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className="px-6 py-4 rounded-xl text-center min-w-32"
                  style={{ backgroundColor: `${phase.color}15`, border: `2px solid ${phase.color}` }}
                >
                  <div className="text-lg font-bold" style={{ color: phase.color }}>{phase.label}</div>
                  <div className="text-xs text-[#6e7681]">{phase.status}</div>
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-5 h-5 text-[#6e7681]" />}
              </div>
            ))}
          </div>
        </section>

        {/* ==================== CURRENT STATE ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            </div>
            <h2 className="text-lg font-semibold text-[#3fb950]">Current State</h2>
            <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full ml-auto">
              Shipped
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {shippedFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="bg-[#1e1e1e] rounded-xl p-5 border-2"
                  style={{ borderColor: feature.color }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${feature.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: feature.color }} />
                    </div>
                    <h3 className="text-sm font-bold" style={{ color: feature.color }}>{feature.category}</h3>
                  </div>
                  <div className="space-y-2">
                    {feature.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-[#3fb950] flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <span className="text-xs text-[#8b949e]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== MVP ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-[#58a6ff]" />
            </div>
            <h2 className="text-lg font-semibold text-[#58a6ff]">MVP</h2>
            <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-1 rounded-full ml-auto">
              In Progress
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {mvpFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl p-5 border-l-4 bg-[#1e1e1e]"
                  style={{ borderColor: feature.color }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${feature.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: feature.color }} />
                    </div>
                    <h3 className="text-sm font-bold" style={{ color: feature.color }}>{feature.category}</h3>
                  </div>
                  <div className="space-y-2">
                    {feature.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border border-[#6e7681]" />
                        <span className="text-xs text-[#8b949e]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== FUTURE VISION ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-[#a78bfa]">Future Vision</h2>
            <span className="text-xs bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-1 rounded-full ml-auto">
              Planned
            </span>
          </div>

          {/* Vision Statement */}
          <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-5 mb-6 text-center">
            <p className="text-sm text-[#a78bfa] italic">
              &quot;A self-improving AI assistant that can modify its own interface, create new tools, and collaborate across teams.&quot;
            </p>
          </div>

          {/* Planned Features */}
          <div className="bg-[#1e1e1e] rounded-xl p-5 mb-6">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Planned Features</h3>
            <div className="grid grid-cols-5 gap-3">
              {[
                "Jarvis inside Jarvis",
                "Multi-agent orchestration",
                "Custom tool creation",
                "Team collaboration",
                "Plugin ecosystem"
              ].map((feature, i) => (
                <div key={i} className="bg-[#252525] rounded-lg p-3 text-center">
                  <div className="w-4 h-4 rounded border border-[#6e7681] mx-auto mb-2" />
                  <span className="text-xs text-[#8b949e]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideas to Explore */}
          <div className="grid grid-cols-3 gap-4">
            {futureIdeas.map((idea, i) => {
              const Icon = idea.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl p-5 border-2 transition-all hover:scale-[1.02]"
                  style={{ backgroundColor: `${idea.color}10`, borderColor: `${idea.color}50` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${idea.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: idea.color }} />
                    </div>
                    <h3 className="text-sm font-bold" style={{ color: idea.color }}>{idea.title}</h3>
                  </div>
                  <p className="text-xs text-[#8b949e]">{idea.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Progress Summary */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">Development Progress</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { label: "Current", value: "10", sub: "features shipped", color: "#3fb950", percent: 100 },
              { label: "MVP", value: "12", sub: "features planned", color: "#58a6ff", percent: 35 },
              { label: "Future", value: "5", sub: "ideas to explore", color: "#a78bfa", percent: 0 }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-sm text-[#8b949e] mb-3">{stat.sub}</div>
                <div className="h-2 bg-[#252525] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${stat.percent}%`, backgroundColor: stat.color }}
                  />
                </div>
                <div className="text-xs text-[#6e7681] mt-1">{stat.percent}% complete</div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Quote */}
        <section className="bg-[#0d1117] rounded-xl p-6 text-center border border-[#333]">
          <p className="text-[#8b949e] italic">
            &quot;The Jarvis methodology transforms how teams work with AI - from occasional chat assistance to continuous collaborative development.&quot;
          </p>
        </section>
      </div>
    </div>
  );
}
