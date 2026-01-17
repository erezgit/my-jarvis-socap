"use client";

import { FileCode, ArrowRight, AlertTriangle } from "lucide-react";
import { configLocations, matcherPatterns, exitCodes } from "./data";

export default function ConfigurationTab() {
  return (
    <div className="space-y-6">
      {/* Configuration Locations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Configuration File Locations</h2>

        <div className="space-y-3">
          {configLocations.map((config) => (
            <div
              key={config.file}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: config.color }}
            >
              <FileCode className="w-5 h-5" style={{ color: config.color }} />
              <code className="text-sm font-mono text-[#e6edf3] flex-1">{config.file}</code>
              <span className="text-sm text-[#8b949e] w-32">{config.scope}</span>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  config.committed === "Yes"
                    ? "bg-[#3fb950]/20 text-[#3fb950]"
                    : config.committed === "No"
                    ? "bg-[#f85149]/20 text-[#f85149]"
                    : "bg-[#6e7681]/20 text-[#6e7681]"
                }`}
              >
                {config.committed === "N/A" ? "Global" : config.committed === "Yes" ? "Committed" : "Not Committed"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Configuration Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Configuration Structure</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Settings Format (Direct)</h3>
            <p className="text-xs text-[#6e7681] mb-3">For .claude/settings.json</p>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "hooks": {
    "EventName": [...]
  }
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Plugin Format (Wrapper)</h3>
            <p className="text-xs text-[#6e7681] mb-3">For plugins/hooks.json</p>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "description": "Optional",
  "hooks": {
    "EventName": [...]
  }
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Environment Variables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Environment Variables</h2>
        <p className="text-sm text-[#8b949e] mb-4">Available in all command hooks:</p>
        <div className="space-y-2">
          {[
            { var: "$CLAUDE_PROJECT_DIR", desc: "Project root path" },
            { var: "$CLAUDE_PLUGIN_ROOT", desc: "Plugin directory (use for portable paths)" },
            { var: "$CLAUDE_ENV_FILE", desc: "SessionStart only: persist env vars here" },
            { var: "$CLAUDE_CODE_REMOTE", desc: "Set if running in remote context" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <code className="text-sm font-mono text-[#f59e0b] w-48">{item.var}</code>
              <span className="text-sm text-[#8b949e]">{item.desc}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-[#f59e0b]/10 rounded-lg p-4 border border-[#f59e0b]/30">
          <p className="text-xs text-[#f59e0b]">
            <strong>Best Practice:</strong> Always use {`\${CLAUDE_PLUGIN_ROOT}`} in plugin hook commands for portability
          </p>
        </div>
      </section>

      {/* Hook Lifecycle */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Hook Lifecycle</h2>
        <div className="bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/30 mb-4">
          <p className="text-sm text-[#f85149]">
            <strong>Important:</strong> Hooks are loaded when Claude Code session starts. Changes require restarting Claude Code.
          </p>
        </div>
        <div className="space-y-2">
          {[
            "Editing hooks.json won't affect current session",
            "Adding new hook scripts won't be recognized",
            "Must restart: exit and run 'claude' again",
            "Use /hooks command to review loaded hooks",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Hook Types */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Hook Types</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Command Hooks (Deterministic)</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded">
{`{
  "type": "command",
  "command": "bash /path/to/script.sh",
  "timeout": 60
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Prompt Hooks (LLM-driven)</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded">
{`{
  "type": "prompt",
  "prompt": "Evaluate if appropriate",
  "timeout": 30
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Matcher Patterns */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Matcher Patterns</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Note: Matchers are case-sensitive. &quot;bash&quot; will NOT match &quot;Bash&quot;.
        </p>

        <div className="space-y-2">
          {matcherPatterns.map((pattern, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <code className="text-sm font-mono text-[#f59e0b] w-32">{pattern.pattern}</code>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <span className="text-sm text-[#8b949e]">{pattern.matches}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Exit Codes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Exit Codes</h2>

        <div className="space-y-3">
          {exitCodes.map((code) => (
            <div
              key={code.code}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: code.color }}
            >
              <code
                className="text-lg font-mono font-bold w-16 text-center"
                style={{ color: code.color }}
              >
                {code.code}
              </code>
              <span className="text-sm font-medium text-[#e6edf3] w-32">{code.meaning}</span>
              <span className="text-sm text-[#6e7681]">{code.behavior}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
