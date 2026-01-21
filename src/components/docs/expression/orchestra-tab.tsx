"use client";

import { Users, Play, Eye, Gamepad2, Building2, Zap, ArrowRight, Monitor, RefreshCw } from "lucide-react";

// The vision: Multiple agents updating the UI in real-time
// User watches work happen visually - like a living dashboard

export default function OrchestraTab() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#f59e0b]/10 to-[#f59e0b]/5 rounded-xl p-6 border border-[#f59e0b]/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#f59e0b]/20">
            <Users className="w-6 h-6 text-[#f59e0b]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#e6edf3]">Orchestra</h1>
            <p className="text-sm text-[#8b949e]">Multi-Agent Visual Experience</p>
          </div>
        </div>
        <p className="text-sm text-[#e6edf3] leading-relaxed">
          Agents updating the screen in real-time. Users watch work happen.
          The dashboard becomes a living system where multiple Claude Code agents
          work together, each updating their own section of the UI.
        </p>
      </section>

      {/* What We Have Now */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Monitor className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What We Have Now</h2>
        </div>

        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950] mb-4">
          <p className="text-sm text-[#e6edf3] mb-3">
            The Agent Orchestration dashboard already demonstrates this:
          </p>
          <ul className="space-y-2 text-sm text-[#8b949e]">
            <li className="flex items-start gap-2">
              <span className="text-[#3fb950]">•</span>
              Multiple agents running simultaneously
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3fb950]">•</span>
              Each agent has a card that shows real-time progress
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3fb950]">•</span>
              Progress steps update: ✓ done / ○ pending
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3fb950]">•</span>
              User sees things happening on screen in real-time
            </li>
          </ul>
        </div>

        <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/30">
          <p className="text-sm text-[#3fb950] font-medium mb-2">Key Insight</p>
          <p className="text-sm text-[#e6edf3]">
            "We've unveiled just the tip of the iceberg. Four agents running and updating
            different parts of the same screen - imagine what else we can do visually."
          </p>
        </div>
      </section>

      {/* The Vision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Eye className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Vision</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Game-like Experience */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Gamepad2 className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-sm font-medium text-[#f59e0b]">Game-like Experience</span>
            </div>
            <p className="text-sm text-[#8b949e] mb-3">
              Watching agents work becomes engaging - like watching a game.
              Multiple agents doing things, you interact with them, guide them.
            </p>
            <ul className="space-y-1 text-xs text-[#6e7681]">
              <li>• Visual feedback for every action</li>
              <li>• Progress bars, status indicators</li>
              <li>• Real-time collaboration visible</li>
            </ul>
          </div>

          {/* Company Simulation */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">Company Simulation</span>
            </div>
            <p className="text-sm text-[#8b949e] mb-3">
              Like building a little company as a game - but these Claude Codes
              do real-world actions. A team you can watch and direct.
            </p>
            <ul className="space-y-1 text-xs text-[#6e7681]">
              <li>• Agents with specialized roles</li>
              <li>• Jarvis as the orchestrator/CEO</li>
              <li>• User watches or intervenes</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <RefreshCw className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Loop</h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 justify-center py-4">
          {[
            { label: "Jarvis Commands", icon: Zap, color: "#58a6ff" },
            { label: "Agents Execute", icon: Users, color: "#f59e0b" },
            { label: "UI Updates", icon: Monitor, color: "#3fb950" },
            { label: "User Watches", icon: Eye, color: "#a78bfa" },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-2"
                  style={{ backgroundColor: `${step.color}20` }}
                >
                  <step.icon className="w-6 h-6" style={{ color: step.color }} />
                </div>
                <span className="text-xs text-[#8b949e] text-center">{step.label}</span>
              </div>
              {i < 3 && (
                <ArrowRight className="w-4 h-4 text-[#6e7681] hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Possibilities */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Play className="w-5 h-5 text-[#f778ba]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Possibilities</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              title: "Live Dashboard Updates",
              desc: "Agents update metrics, charts, status indicators in real-time",
              status: "now"
            },
            {
              title: "Collaborative Editing",
              desc: "Watch multiple agents work on different parts of a document",
              status: "next"
            },
            {
              title: "Visual Task Flow",
              desc: "See tasks move through stages: todo → in progress → done",
              status: "next"
            },
            {
              title: "Agent Communication",
              desc: "Watch agents talk to each other, coordinate, hand off work",
              status: "future"
            },
            {
              title: "Interactive Direction",
              desc: "Click on an agent card to redirect, guide, or cancel their work",
              status: "future"
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 flex items-start justify-between">
              <div>
                <span className="text-sm font-medium text-[#e6edf3]">{item.title}</span>
                <p className="text-xs text-[#8b949e] mt-1">{item.desc}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                item.status === 'now' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                item.status === 'next' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' :
                'bg-[#6e7681]/20 text-[#6e7681]'
              }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <p className="text-sm text-[#e6edf3] italic text-center">
          "If we can do that simple action - four agents updating different parts of the same screen -
          imagine what else we can do visually for the user."
        </p>
        <p className="text-xs text-[#6e7681] text-center mt-2">— Vision Statement, January 21, 2026</p>
      </section>
    </div>
  );
}
