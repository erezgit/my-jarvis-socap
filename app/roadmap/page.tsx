"use client";

import { useState } from "react";
import { Map, CheckCircle2, Rocket, Sparkles } from "lucide-react";

interface Feature {
  text: string;
  done: boolean;
}

interface Phase {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof CheckCircle2;
  iconColor: string;
  features: Feature[];
  description: React.ReactNode;
}

const phases: Phase[] = [
  {
    id: "current",
    title: "Current State",
    subtitle: "What we have now",
    icon: CheckCircle2,
    iconColor: "text-[#3fb950]",
    features: [
      { text: "My Jarvis App deployed (Next.js)", done: true },
      { text: "Claude Code chat interface", done: true },
      { text: "Claude Agent SDK integration", done: true },
      { text: "File preview panel", done: true },
      { text: "File tree navigation", done: true },
      { text: "Talk to the agent (text chat)", done: true },
      { text: "File upload functionality", done: true },
      { text: "Voice responses (TTS)", done: true },
      { text: "Double-click to add file to chat", done: true },
      { text: "Vibe Kanban MCP integration", done: true },
      { text: "Composio MCP for external apps", done: true },
    ],
    description: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Foundation Complete</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          The core infrastructure is in place. Users can interact with a Claude-powered agent through a web interface with file management capabilities.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Tech Stack</h3>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] space-y-1">
          <div>Frontend: Next.js + React + Tailwind</div>
          <div>Backend: Hono.js + Claude Agent SDK</div>
          <div>Deployment: Fly.io (per-user containers)</div>
          <div>MCP Servers: Vibe Kanban, Composio</div>
        </div>
      </>
    ),
  },
  {
    id: "mvp",
    title: "MVP",
    subtitle: "Next development sprint",
    icon: Rocket,
    iconColor: "text-[#58a6ff]",
    features: [
      { text: "Automatic Opus/Sonnet switching", done: false },
      { text: "Memory system (persistent context)", done: false },
      { text: "Internal voice recording (replace Wispr Flow)", done: false },
      { text: "Background agent execution (via Vibe Kanban)", done: false },
      { text: "Auto-save memory in background", done: false },
    ],
    description: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Transform from a chat interface into an intelligent assistant that remembers context, optimizes costs, and can work autonomously.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Key Capabilities</h3>
        <div className="space-y-3">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#58a6ff] mb-1">Model Switching</h4>
            <p className="text-xs text-[#8b949e]">Use Opus for complex tasks, Sonnet for simple ones. Automatic detection based on task complexity.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#58a6ff] mb-1">Memory System</h4>
            <p className="text-xs text-[#8b949e]">Persistent user profile, project tracking, session summaries. Branch: feature/memory-system ready for merge.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#58a6ff] mb-1">Voice Input</h4>
            <p className="text-xs text-[#8b949e]">Built-in voice recording to replace external tools like Wispr Flow. Native browser API integration.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#58a6ff] mb-1">Background Agents</h4>
            <p className="text-xs text-[#8b949e]">Jarvis can dispatch agents via Vibe Kanban to work on tasks in parallel while you continue chatting.</p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: "future",
    title: "Future Vision",
    subtitle: "Long-term possibilities",
    icon: Sparkles,
    iconColor: "text-[#a78bfa]",
    features: [
      { text: "My Jarvis App inside My Jarvis", done: false },
      { text: "Multi-agent orchestration", done: false },
      { text: "Custom tool creation", done: false },
      { text: "Team collaboration features", done: false },
      { text: "Plugin ecosystem", done: false },
    ],
    description: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Vision</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          A self-improving AI assistant that can modify its own interface, create new tools, and collaborate across teams.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Ideas to Explore</h3>
        <div className="space-y-3">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#a78bfa] mb-1">Recursive Self-Improvement</h4>
            <p className="text-xs text-[#8b949e]">My Jarvis App running inside My Jarvis - the agent can modify its own dashboard and create new pages.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#a78bfa] mb-1">Multi-Agent System</h4>
            <p className="text-xs text-[#8b949e]">Multiple specialized agents working together. Orchestrator dispatches to specialists.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <h4 className="text-sm font-medium text-[#a78bfa] mb-1">Tool Marketplace</h4>
            <p className="text-xs text-[#8b949e]">Users can create, share, and install custom tools and workflows.</p>
          </div>
        </div>
      </>
    ),
  },
];

export default function RoadmapPage() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>(phases[0].id);
  const selectedPhase = phases.find((p) => p.id === selectedPhaseId) || phases[0];

  return (
    <div className="flex h-full">
      {/* Left Panel - Phase List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Roadmap</h1>
          <p className="text-sm text-[#6e7681] mt-1">Product development phases</p>
        </div>

        {/* Phase List */}
        <div className="flex-1 overflow-y-auto">
          {phases.map((phase) => {
            const Icon = phase.icon;
            const completedCount = phase.features.filter((f) => f.done).length;
            const totalCount = phase.features.length;

            return (
              <button
                key={phase.id}
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                  selectedPhaseId === phase.id
                    ? "bg-[#252525]"
                    : "hover:bg-[#1e1e1e]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center ${phase.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#e6edf3]">
                      {phase.title}
                    </div>
                    <div className="text-xs text-[#6e7681] mt-0.5">
                      {phase.subtitle}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-[#333] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            phase.id === "current"
                              ? "bg-[#3fb950]"
                              : phase.id === "mvp"
                              ? "bg-[#58a6ff]"
                              : "bg-[#a78bfa]"
                          }`}
                          style={{ width: `${(completedCount / totalCount) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-[#6e7681]">
                        {completedCount}/{totalCount}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Panel - Phase Details */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Phase Header */}
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-[#252525] ${selectedPhase.iconColor}`}>
                <selectedPhase.icon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#60a5fa]">
                  {selectedPhase.title}
                </h1>
                <span className="text-sm text-[#6e7681]">{selectedPhase.subtitle}</span>
              </div>
            </div>

            {/* Features Checklist */}
            <section className="bg-[#1e1e1e] rounded-lg p-4">
              <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Features</h2>
              <div className="space-y-3">
                {selectedPhase.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className={`text-lg ${feature.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                      {feature.done ? "✓" : "○"}
                    </span>
                    <span className={`text-sm ${feature.done ? "text-[#8b949e]" : "text-[#e6edf3]"}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Description */}
            <section className="bg-[#1e1e1e] rounded-lg p-4">
              <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Details</h2>
              {selectedPhase.description}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
