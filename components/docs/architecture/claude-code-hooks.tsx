"use client";

import { useState } from "react";
import {
  Anchor,
  FileCode,
  Settings,
  Play,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Terminal,
  Code,
  Clock,
  Zap,
  Volume2,
  Shield,
  Bug,
  BookOpen,
  Layers,
  ArrowRight,
  MessageSquare,
  Bell,
} from "lucide-react";

type ViewId =
  | "overview"
  | "hooks"
  | "configuration"
  | "voice"
  | "examples"
  | "limitations";

// Hook Events Summary
const hookEvents = [
  {
    name: "PreToolUse",
    when: "Before tool execution",
    useCases: "Validation, modification, approval/denial",
    color: "#f0883e",
  },
  {
    name: "PostToolUse",
    when: "After tool completes successfully",
    useCases: "Formatting, logging, feedback",
    color: "#3fb950",
  },
  {
    name: "PermissionRequest",
    when: "When permission dialog would show",
    useCases: "Auto-approve/deny tools (v2.0.45+)",
    color: "#58a6ff",
  },
  {
    name: "UserPromptSubmit",
    when: "User submits a prompt",
    useCases: "Context injection, validation",
    color: "#a78bfa",
  },
  {
    name: "SessionStart",
    when: "Session begins/resumes",
    useCases: "Load context, environment setup",
    color: "#f85149",
  },
  {
    name: "Stop",
    when: "Claude finishes responding",
    useCases: "Quality gates, notifications",
    color: "#f59e0b",
  },
  {
    name: "SubagentStop",
    when: "Subagent completes",
    useCases: "Subagent validation",
    color: "#6e7681",
  },
  {
    name: "PreCompact",
    when: "Before context compaction",
    useCases: "Backup, preserve critical info",
    color: "#ec4899",
  },
  {
    name: "Notification",
    when: "Claude sends notifications",
    useCases: "Custom alerts, logging",
    color: "#14b8a6",
  },
];

// Configuration file locations
const configLocations = [
  {
    file: "~/.claude/settings.json",
    scope: "User (global)",
    committed: "N/A",
    color: "#58a6ff",
  },
  {
    file: ".claude/settings.json",
    scope: "Project (shared)",
    committed: "Yes",
    color: "#3fb950",
  },
  {
    file: ".claude/settings.local.json",
    scope: "Project (local)",
    committed: "No",
    color: "#f0883e",
  },
  {
    file: "plugins/hooks.json",
    scope: "Plugin",
    committed: "Yes",
    color: "#a78bfa",
  },
];

// Matcher patterns
const matcherPatterns = [
  { pattern: '"Write"', matches: "Write tool only (exact match)" },
  { pattern: '"Write|Edit"', matches: "Write OR Edit tools" },
  { pattern: '"*"', matches: "All tools" },
  { pattern: '""', matches: "All tools (empty)" },
  { pattern: '"Bash.*"', matches: 'Tools starting with "Bash"' },
  { pattern: '"mcp__.*"', matches: "All MCP tools (regex)" },
];

// Exit codes
const exitCodes = [
  {
    code: "0",
    meaning: "Success",
    behavior: "stdout shown in transcript",
    color: "#3fb950",
  },
  {
    code: "2",
    meaning: "Blocking error",
    behavior: "stderr fed to Claude, blocks per-event rules",
    color: "#f85149",
  },
  {
    code: "Other",
    meaning: "Non-blocking error",
    behavior: "stderr shown to user, execution continues",
    color: "#f0883e",
  },
];

// Voice integration hooks
const voiceHooks = [
  {
    hook: "Stop",
    suitability: "BEST",
    notes: "Fires after every Claude response",
    color: "#3fb950",
  },
  {
    hook: "SubagentStop",
    suitability: "Good",
    notes: "For subagent responses",
    color: "#58a6ff",
  },
  {
    hook: "PostToolUse",
    suitability: "Limited",
    notes: "Only fires for tool use, not text responses",
    color: "#f0883e",
  },
  {
    hook: "Notification",
    suitability: "Partial",
    notes: "Only for permission/idle notifications",
    color: "#6e7681",
  },
];

// Known issues
const knownIssues = [
  { issue: "Template variables not replaced", workaround: "Use stdin JSON instead" },
  { issue: "Hooks not loading on first run", workaround: "Restart Claude Code" },
  { issue: "VSCode extension different behavior", workaround: "Use CLI for consistent behavior" },
  { issue: "PermissionRequest race condition", workaround: "Use PreToolUse instead" },
  { issue: "60-second idle notification unreliable", workaround: "Use permission_prompt only" },
  { issue: "Hooks can self-modify", workaround: "No workaround (by design)" },
];

// Limitations
const limitations = [
  "Cannot protect themselves - Claude can modify hook scripts via Edit/Write",
  "Cannot chain sequentially - All matching hooks run in parallel",
  "Cannot see each other's output - No inter-hook communication",
  "Cannot access Claude's internal state - Only event-specific data",
  "Cannot run indefinitely - 60s default timeout (max configurable)",
];

export default function ClaudeCodeHooks() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Anchor },
    { id: "hooks" as ViewId, label: "Hook Events", icon: Zap },
    { id: "configuration" as ViewId, label: "Configuration", icon: Settings },
    { id: "voice" as ViewId, label: "Voice Integration", icon: Volume2 },
    { id: "examples" as ViewId, label: "Code Examples", icon: Code },
    { id: "limitations" as ViewId, label: "Limitations", icon: AlertTriangle },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
              <Anchor className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Claude Code Hooks</h1>
              <p className="text-sm text-[#6e7681]">Event-driven automation scripts for Claude Code</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            9 Hook Events
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f59e0b]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f59e0b] italic font-medium">
            &quot;Deterministic control over Claude Code&apos;s behavior through event-driven automation&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Overview View */}
        {activeView === "overview" && (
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
                  { icon: CheckCircle, title: "Enforce", desc: "Policies and standards", color: "#3fb950" },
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
                      <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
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
        )}

        {/* Hook Events View */}
        {activeView === "hooks" && (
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
                        <CheckCircle className="w-3 h-3 text-[#3fb950]" />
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
        )}

        {/* Configuration View */}
        {activeView === "configuration" && (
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
        )}

        {/* Voice Integration View */}
        {activeView === "voice" && (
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
        )}

        {/* Code Examples View */}
        {activeView === "examples" && (
          <div className="space-y-6">
            {/* Auto-formatting */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Auto-format After Edits</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "PostToolUse": [{
    "matcher": "Edit|Write",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.file_path' | xargs -I{} npx prettier --write {}"
    }]
  }]
}`}
                </pre>
              </div>
            </section>

            {/* Block Dangerous Commands */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">Block Dangerous Commands</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "PreToolUse": [{
    "matcher": "Bash",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.command' | grep -q 'rm -rf' && exit 2"
    }]
  }]
}`}
                </pre>
              </div>
            </section>

            {/* Quality Gate */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Quality Gate Before Stopping</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "Stop": [{
    "hooks": [{
      "type": "prompt",
      "prompt": "Verify: 1) Tests run? 2) Build passed? Return 'approve' or 'block' with reason."
    }]
  }]
}`}
                </pre>
              </div>
            </section>

            {/* Context Injection */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Context Injection on Session Start</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "SessionStart": [{
    "matcher": "startup",
    "hooks": [{
      "type": "command",
      "command": "git log --oneline -5 && echo '---' && cat .claude/context.md"
    }]
  }]
}`}
                </pre>
              </div>
            </section>

            {/* Voice on Stop Script */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Voice Output on Stop (for Jarvis)</h2>
              <p className="text-sm text-[#8b949e] mb-4">voice-on-stop.sh script:</p>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`#!/bin/bash

# Read hook input from stdin
INPUT=$(cat)

# Extract transcript path
TRANSCRIPT_PATH=$(echo "$INPUT" | jq -r '.transcript_path')

# Get last assistant message from transcript
LAST_MESSAGE=$(tail -20 "$TRANSCRIPT_PATH" | grep '"role":"assistant"' | tail -1 | jq -r '.content[0].text // .content // ""')

# If we have content, speak it
if [ -n "$LAST_MESSAGE" ] && [ "$LAST_MESSAGE" != "null" ]; then
    # Truncate to first 500 chars for voice
    SPEAK_TEXT=$(echo "$LAST_MESSAGE" | head -c 500)

    # Call voice tool
    /Users/erezfern/Workspace/jarvis/.claude/skills/voice/jarvis_voice.sh --voice echo "$SPEAK_TEXT"
fi

exit 0`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Limitations View */}
        {activeView === "limitations" && (
          <div className="space-y-6">
            {/* What Hooks Cannot Do */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">What Hooks Cannot Do</h2>

              <div className="space-y-2">
                {limitations.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                    <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
                    <span className="text-sm text-[#e6edf3]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Known Issues */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Known Bugs & Issues</h2>

              <div className="space-y-3">
                {knownIssues.map((item, i) => (
                  <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
                    <div className="flex items-center gap-2 mb-2">
                      <Bug className="w-4 h-4 text-[#f0883e]" />
                      <span className="text-sm font-medium text-[#e6edf3]">{item.issue}</span>
                    </div>
                    <div className="flex items-center gap-2 ml-6">
                      <ArrowRight className="w-3 h-3 text-[#6e7681]" />
                      <span className="text-xs text-[#8b949e]">{item.workaround}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Environment-Specific Issues */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Environment-Specific Issues</h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { env: "VSCode Extension", issue: "Notification hooks may not fire", color: "#58a6ff" },
                  { env: "Remote/Web", issue: "CLAUDE_CODE_REMOTE=true indicates different context", color: "#3fb950" },
                  { env: "Windows", issue: "Some path-related issues reported", color: "#f0883e" },
                ].map((item) => (
                  <div
                    key={item.env}
                    className="bg-[#252525] rounded-lg p-4 border-t-2"
                    style={{ borderColor: item.color }}
                  >
                    <h3 className="text-sm font-medium mb-2" style={{ color: item.color }}>
                      {item.env}
                    </h3>
                    <p className="text-xs text-[#6e7681]">{item.issue}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Security Considerations */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
              <div className="space-y-2">
                {[
                  "Validate and sanitize inputs - Never trust input blindly",
                  'Quote shell variables - Use "$VAR" not $VAR',
                  "Block path traversal - Check for '..' in file paths",
                  "Use absolute paths - Specify full paths using $CLAUDE_PROJECT_DIR",
                  "Skip sensitive files - Don't process .env, .git/, keys",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                    <Shield className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                    <span className="text-sm text-[#e6edf3]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* References */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">References</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Official Documentation</h3>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div>code.claude.com/docs/en/hooks</div>
                    <div>github.com/anthropics/claude-code</div>
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">Community Resources</h3>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div>github.com/disler/claude-code-hooks-mastery</div>
                    <div>github.com/hesreallyhim/awesome-claude-code</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
