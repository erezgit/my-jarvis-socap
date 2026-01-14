"use client";

import {
  Rocket,
  Square,
  Sparkles,
  Brain,
  Mic,
  FileText,
  BookOpen,
  Users,
  UserPlus,
  Download,
  Cpu,
  Database,
  Zap
} from "lucide-react";

// MVP Feature Checklist
const mvpFeatures = [
  { id: "opus-sonnet", label: "Automatic Opus/Sonnet switching", icon: Cpu },
  { id: "auto-memory", label: "Auto memory system via Vibe Kanban", icon: Database },
  { id: "voice-recording", label: "Internal voice recording (replace Wispr Flow)", icon: Mic },
  { id: "pdf-reading", label: "Fix large PDF reading", icon: FileText },
  { id: "claude-md", label: "Define general purpose CLAUDE.md and skills", icon: BookOpen },
  { id: "user-skills", label: "Define general skills for users", icon: Users },
  { id: "onboarding", label: "Define new user onboarding", icon: UserPlus },
  { id: "file-download", label: "Download any file from Jarvis", icon: Download },
];

// Key Capabilities
const keyCapabilities = [
  {
    id: "model-switching",
    title: "Model Switching",
    description: "Use Opus for complex tasks, Sonnet for simple ones",
    icon: Zap,
    color: "#58a6ff",
  },
  {
    id: "memory-system",
    title: "Memory System",
    description: "Persistent user profile, project tracking, session summaries",
    icon: Brain,
    color: "#a78bfa",
  },
  {
    id: "voice-input",
    title: "Voice Input",
    description: "Built-in voice recording to replace external tools",
    icon: Mic,
    color: "#3fb950",
  },
];

export default function MVP() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">MVP</h1>
              <p className="text-sm text-[#6e7681]">Transform from chat interface into intelligent assistant</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Phase 1
          </div>
        </div>

        {/* Vision Statement */}
        <section className="bg-gradient-to-r from-[#58a6ff]/10 to-[#a78bfa]/10 border border-[#58a6ff]/30 rounded-xl p-8 text-center">
          <Sparkles className="w-10 h-10 text-[#58a6ff] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#e6edf3] mb-4">MVP Vision</h2>
          <p className="text-lg text-[#8b949e] max-w-3xl mx-auto leading-relaxed">
            Transform My Jarvis App from a simple chat interface into an intelligent assistant
            that learns, remembers, and adapts to each user's unique workflow and preferences.
          </p>
        </section>

        {/* Features Checklist */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Features Checklist</h2>
          <div className="grid grid-cols-2 gap-3">
            {mvpFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border border-[#333] hover:border-[#58a6ff]/50 transition-colors"
                >
                  <div className="flex items-center justify-center w-5 h-5 flex-shrink-0">
                    <Square className="w-4 h-4 text-[#6e7681]" />
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-md bg-[#252525]">
                      <Icon className="w-4 h-4 text-[#58a6ff]" />
                    </div>
                    <span className="text-sm text-[#8b949e]">{feature.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Key Capabilities */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Key Capabilities</h2>
          <div className="grid grid-cols-3 gap-4">
            {keyCapabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <div
                  key={capability.id}
                  className="bg-[#1e1e1e] rounded-lg p-5"
                  style={{ borderTop: `4px solid ${capability.color}` }}
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${capability.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: capability.color }} />
                  </div>
                  <h3
                    className="text-base font-medium mb-2"
                    style={{ color: capability.color }}
                  >
                    {capability.title}
                  </h3>
                  <p className="text-sm text-[#8b949e]">{capability.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Progress Indicator */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#e6edf3]">Progress</h2>
            <span className="text-sm text-[#6e7681]">0 / {mvpFeatures.length} completed</span>
          </div>
          <div className="w-full h-2 bg-[#252525] rounded-full overflow-hidden">
            <div className="h-full bg-[#58a6ff] rounded-full" style={{ width: "0%" }} />
          </div>
          <p className="text-xs text-[#6e7681] mt-3 text-center">
            MVP features are pending implementation
          </p>
        </section>
      </div>
    </div>
  );
}
