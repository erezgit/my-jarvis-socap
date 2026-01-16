"use client";

import {
  Shield,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Layers,
  Zap,
  Clock,
  Terminal,
} from "lucide-react";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* What Are Hooks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What Are Hooks?</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Hooks are user-defined shell commands or LLM prompts that execute automatically when targeted events occur in Claude Code sessions.
        </p>

        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: Shield, title: "Validate", desc: "Operations before they execute", color: "#58a6ff" },
            { icon: CheckCircle2, title: "Enforce", desc: "Policies and standards", color: "#3fb950" },
            { icon: MessageSquare, title: "Add Context", desc: "To conversations", color: "#a78bfa" },
            { icon: Layers, title: "Integrate", desc: "External tools and workflows", color: "#f0883e" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#252525] rounded-lg p-4 text-center border-t-2"
                style={{ borderColor: item.color }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{item.title}</h3>
                <p className="text-xs text-[#6e7681]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* When Hooks Fire */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">When Hooks Fire</h2>
        <div className="grid grid-cols-5 gap-3">
          {[
            { phase: "Session", desc: "Start, end, compaction", color: "#58a6ff" },
            { phase: "User Input", desc: "Prompt submission", color: "#3fb950" },
            { phase: "Tools", desc: "Before and after calls", color: "#f0883e" },
            { phase: "Completion", desc: "When Claude finishes", color: "#a78bfa" },
            { phase: "Notifications", desc: "Permission & idle", color: "#f85149" },
          ].map((item) => (
            <div
              key={item.phase}
              className="bg-[#252525] rounded-lg p-3 text-center"
              style={{ borderLeft: `3px solid ${item.color}` }}
            >
              <div className="text-sm font-medium mb-1" style={{ color: item.color }}>
                {item.phase}
              </div>
              <div className="text-xs text-[#6e7681]">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Capabilities and Limitations */}
      <div className="grid grid-cols-2 gap-6">
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Key Capabilities</h2>
          <div className="space-y-2">
            {[
              "Execute custom scripts at specific lifecycle points",
              "Inject context into sessions automatically",
              "Block, modify, or approve tool executions",
              "Trigger notifications and external integrations",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                <span className="text-sm text-[#e6edf3]">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#f85149] mb-4">Key Limitations</h2>
          <div className="space-y-2">
            {[
              "Cannot protect themselves from self-modification",
              "60-second default timeout",
              "VSCode extension has different behavior than CLI",
              "Some hooks don't work reliably in all environments",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
                <span className="text-sm text-[#e6edf3]">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Execution Model */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Hook Execution Model</h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Parallel", desc: "All matching hooks run in parallel", icon: Zap },
            { label: "Deduplication", desc: "Identical commands are deduplicated", icon: Layers },
            { label: "Timeout", desc: "60 seconds default (configurable)", icon: Clock },
            { label: "Environment", desc: "Runs in current directory", icon: Terminal },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="bg-[#252525] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-[#58a6ff]" />
                  <span className="text-sm font-medium text-[#58a6ff]">{item.label}</span>
                </div>
                <p className="text-xs text-[#6e7681]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
