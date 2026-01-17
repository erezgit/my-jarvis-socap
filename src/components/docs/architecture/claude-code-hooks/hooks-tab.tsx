"use client";

import { CheckCircle2, AlertTriangle } from "lucide-react";
import { hookEvents } from "./data";

export default function HooksTab() {
  return (
    <div className="space-y-6">
      {/* All Hook Events */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">All 9 Hook Events</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Claude Code provides 9 hook events that run at different points in the workflow.
        </p>

        <div className="space-y-3">
          {hookEvents.map((event) => (
            <div
              key={event.name}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: event.color }}
            >
              <div className="w-36">
                <span
                  className="text-sm font-mono font-bold"
                  style={{ color: event.color }}
                >
                  {event.name}
                </span>
              </div>
              <div className="w-64 text-sm text-[#8b949e]">{event.when}</div>
              <div className="flex-1 text-sm text-[#6e7681]">{event.useCases}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PreToolUse Detail */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">PreToolUse (Most Powerful)</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Fires after Claude creates tool parameters, before processing the tool call.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">What It Receives</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "session_id": "abc123",
  "hook_event_name": "PreToolUse",
  "tool_name": "Bash",
  "tool_input": {
    "command": "npm install"
  },
  "tool_use_id": "toolu_01ABC..."
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">What It Can Return</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "hookSpecificOutput": {
    "permissionDecision": "allow",
    "permissionDecisionReason": "Safe",
    "updatedInput": {
      "command": "npm install --dry-run"
    }
  }
}`}
            </pre>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { decision: "allow", desc: "Bypass permission, proceed", color: "#3fb950" },
            { decision: "deny", desc: "Block the tool call", color: "#f85149" },
            { decision: "ask", desc: "Show confirmation dialog", color: "#f0883e" },
          ].map((item) => (
            <div
              key={item.decision}
              className="bg-[#252525] rounded-lg p-3 text-center"
              style={{ borderTop: `2px solid ${item.color}` }}
            >
              <code className="text-sm font-mono" style={{ color: item.color }}>
                &quot;{item.decision}&quot;
              </code>
              <p className="text-xs text-[#6e7681] mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stop Hook Detail */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Stop (Best for Voice)</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Fires when Claude Code finishes responding. Does NOT fire on user interrupt.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Use Cases</h3>
            <div className="space-y-2">
              {[
                "Quality gates (ensure tests pass)",
                "Task completion verification",
                "End-of-turn notifications",
                "Voice output triggering",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                  <span className="text-xs text-[#8b949e]">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-3">Important Notes</h3>
            <div className="space-y-2">
              {[
                "Exit code 2 blocks stoppage and feeds error back",
                "Uses blocking=false by default to prevent loops",
                "Can return continue=false with stopReason",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <AlertTriangle className="w-3 h-3 text-[#f0883e]" />
                  <span className="text-xs text-[#8b949e]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
