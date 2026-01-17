"use client";

import { Volume2 } from "lucide-react";
import { voiceHooks } from "./data";

export default function VoiceTab() {
  return (
    <div className="space-y-6">
      {/* Why Hooks Matter for Voice */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Why Hooks Matter for Voice</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          For Jarvis voice integration, hooks offer a <span className="text-[#f59e0b] font-medium">guaranteed execution point</span> where we can trigger voice output. Unlike relying on Claude to call a voice tool (which it might skip), a hook fires automatically at the right moment.
        </p>

        <div className="bg-[#f59e0b]/10 rounded-lg p-4 border border-[#f59e0b]/30">
          <div className="flex items-center gap-3 mb-2">
            <Volume2 className="w-5 h-5 text-[#f59e0b]" />
            <span className="text-sm font-medium text-[#f59e0b]">Key Insight</span>
          </div>
          <p className="text-sm text-[#8b949e]">
            The <code className="text-[#f59e0b]">Stop</code> hook is the ideal location for guaranteed voice output - it fires after every Claude response without fail.
          </p>
        </div>
      </section>

      {/* Hook Suitability for Voice */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Relevant Hooks for Voice Output</h2>

        <div className="space-y-3">
          {voiceHooks.map((hook) => (
            <div
              key={hook.hook}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: hook.color }}
            >
              <code className="text-sm font-mono font-bold w-32" style={{ color: hook.color }}>
                {hook.hook}
              </code>
              <span
                className={`text-xs px-2 py-1 rounded w-20 text-center ${
                  hook.suitability === "BEST"
                    ? "bg-[#3fb950]/20 text-[#3fb950]"
                    : hook.suitability === "Good"
                    ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                    : "bg-[#6e7681]/20 text-[#6e7681]"
                }`}
              >
                {hook.suitability}
              </span>
              <span className="text-sm text-[#8b949e] flex-1">{hook.notes}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Voice Hook Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Recommended Voice Hook Configuration</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "/Users/erezfern/Workspace/jarvis/.claude/skills/voice/voice-on-stop.sh",
            "timeout": 30
          }
        ]
      }
    ]
  }
}`}
          </pre>
        </div>
      </section>

      {/* Implementation Strategy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Strategy</h2>
        <div className="space-y-3">
          {[
            { step: 1, desc: "Stop hook receives session info including transcript_path" },
            { step: 2, desc: "Script reads last Claude response from transcript" },
            { step: 3, desc: "Script extracts text content from response" },
            { step: 4, desc: "Script calls voice MCP server to speak the text" },
            { step: 5, desc: "Exit code 0 allows Claude to proceed" },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
            >
              <div className="w-8 h-8 rounded-full bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b] font-bold">
                {item.step}
              </div>
              <span className="text-sm text-[#e6edf3]">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Fallback Strategies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Fallback Strategies</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "PostToolUse on voice tool", desc: "Ensure voice tool was called", color: "#58a6ff" },
            { title: "UserPromptSubmit injection", desc: 'Add "speak your response" to every prompt', color: "#3fb950" },
            { title: "Custom MCP server", desc: "Create server that hooks into response flow", color: "#a78bfa" },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{ borderColor: item.color }}
            >
              <h3 className="text-sm font-medium mb-2" style={{ color: item.color }}>
                {item.title}
              </h3>
              <p className="text-xs text-[#6e7681]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
