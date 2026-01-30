"use client";

import { CheckCircle2, Circle } from "lucide-react";

interface Task {
  name: string;
  done: boolean;
}

interface Phase {
  id: number;
  title: string;
  status: "complete" | "current" | "upcoming";
  tasks: Task[];
}

const phases: Phase[] = [
  {
    id: 1,
    title: "Add Model State Management",
    status: "current",
    tasks: [
      { name: "Create userModelOverride Map in chat.ts", done: false },
      { name: "Add isRateLimitError() helper function", done: false },
      { name: "Add time-based reset logic (2.5 hours)", done: false },
    ],
  },
  {
    id: 2,
    title: "Implement Fallback Logic",
    status: "upcoming",
    tasks: [
      { name: "Check model state before each query", done: false },
      { name: "Catch 429 errors and switch to Sonnet", done: false },
      { name: "Log model switches for observability", done: false },
    ],
  },
  {
    id: 3,
    title: "Deploy & Monitor",
    status: "upcoming",
    tasks: [
      { name: "Deploy to Fly.io", done: false },
      { name: "Monitor logs for model switches", done: false },
      { name: "Validate with real usage patterns", done: false },
    ],
  },
];

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
      {/* Problem Statement */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Problem Statement</h2>
        <div className="space-y-3 text-sm text-[#8b949e]">
          <p>
            <span className="text-[#f59e0b] font-medium">Issue:</span> Users authenticate via terminal login (OAuth),
            which ties their Opus quota to their Anthropic subscription. When Opus runs out, the API returns a
            429 rate limit error, and the chat stops working.
          </p>
          <p>
            <span className="text-[#3fb950] font-medium">Goal:</span> Automatically switch to Sonnet when Opus
            is exhausted, just like Claude Code CLI does with its "default" model setting.
          </p>
        </div>
      </section>

      {/* Why Not Use SDK's fallback_model */}
      <section className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Why Not Use SDK's fallback_model?</h2>
        <div className="space-y-2 text-sm text-[#8b949e]">
          <p>The Claude Agent SDK supports <code className="text-[#e6edf3]">fallback_model</code> configuration, but:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li><span className="text-[#f85149]">Bug #8413:</span> Fallback only triggers on 529 (server overloaded)</li>
            <li>It does NOT trigger on 429 (your account's rate limit)</li>
            <li>We need to handle 429 errors ourselves</li>
          </ul>
        </div>
      </section>

      {/* Implementation Phases */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Implementation Phases</h2>
        <div className="space-y-6">
          {phases.map((phase) => (
            <div
              key={phase.id}
              className={`rounded-lg p-4 ${
                phase.status === "current"
                  ? "bg-[#3fb950]/10 border border-[#3fb950]/30"
                  : phase.status === "complete"
                  ? "bg-[#252525] border border-[#3fb950]"
                  : "bg-[#252525] border border-[#333]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-[#e6edf3] flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    phase.status === "current"
                      ? "bg-[#3fb950]/20 text-[#3fb950]"
                      : phase.status === "complete"
                      ? "bg-[#3fb950] text-white"
                      : "bg-[#333] text-[#6e7681]"
                  }`}>
                    Phase {phase.id}
                  </span>
                  {phase.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {phase.tasks.map((task, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    {task.done ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#6e7681]" />
                    )}
                    <span className={task.done ? "text-[#8b949e] line-through" : "text-[#e6edf3]"}>
                      {task.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Solution Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Solution Overview</h2>
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">1</div>
              <div className="text-[#58a6ff] font-medium">Try Opus</div>
              <div className="text-xs text-[#6e7681] mt-1">Default for all users</div>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">2</div>
              <div className="text-[#f59e0b] font-medium">Catch 429</div>
              <div className="text-xs text-[#6e7681] mt-1">Detect rate limit error</div>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">3</div>
              <div className="text-[#3fb950] font-medium">Use Sonnet</div>
              <div className="text-xs text-[#6e7681] mt-1">Flag user, retry, remember</div>
            </div>
          </div>

          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4">
            <div className="text-[#58a6ff] font-medium mb-2">Auto-Reset</div>
            <div className="text-[#8b949e]">
              Every 2.5 hours (half of Anthropic's 5-hour rolling window), we try Opus again.
              This ensures users get back to Opus as soon as their quota resets.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
