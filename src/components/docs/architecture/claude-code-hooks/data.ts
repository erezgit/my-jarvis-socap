// Hook Events Summary
export const hookEvents = [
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
export const configLocations = [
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
export const matcherPatterns = [
  { pattern: '"Write"', matches: "Write tool only (exact match)" },
  { pattern: '"Write|Edit"', matches: "Write OR Edit tools" },
  { pattern: '"*"', matches: "All tools" },
  { pattern: '""', matches: "All tools (empty)" },
  { pattern: '"Bash.*"', matches: 'Tools starting with "Bash"' },
  { pattern: '"mcp__.*"', matches: "All MCP tools (regex)" },
];

// Exit codes
export const exitCodes = [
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
export const voiceHooks = [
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
export const knownIssues = [
  { issue: "Template variables not replaced", workaround: "Use stdin JSON instead" },
  { issue: "Hooks not loading on first run", workaround: "Restart Claude Code" },
  { issue: "VSCode extension different behavior", workaround: "Use CLI for consistent behavior" },
  { issue: "PermissionRequest race condition", workaround: "Use PreToolUse instead" },
  { issue: "60-second idle notification unreliable", workaround: "Use permission_prompt only" },
  { issue: "Hooks can self-modify", workaround: "No workaround (by design)" },
];

// Limitations
export const limitations = [
  "Cannot protect themselves - Claude can modify hook scripts via Edit/Write",
  "Cannot chain sequentially - All matching hooks run in parallel",
  "Cannot see each other's output - No inter-hook communication",
  "Cannot access Claude's internal state - Only event-specific data",
  "Cannot run indefinitely - 60s default timeout (max configurable)",
];
