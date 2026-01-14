import Link from "next/link";

// Sample ticket data - in a real app this would come from a database or API
const ticketData: Record<string, {
  title: string;
  status: string;
  statusColor: string;
  summary: string;
  decisions?: { label: string; value: string }[];
  implementationSteps?: { text: string; done: boolean }[];
  technicalNotes?: string[];
  architectureFlow?: { from: string; action: string; to: string }[];
  codeSnippets?: { title: string; language: string; code: string }[];
  rootCause?: { title: string; description: string };
  solution?: { title: string; description: string; steps?: string[] };
  prompts?: { title: string; userPrompt: string; why: string; code?: string }[];
  testingPlan?: { prompt: string; expected: string; result: string }[];
  streamingFix?: { current: string; fix: string }[];
  files: string[];
  nextSteps: string[];
}> = {
  "203": {
    title: "203-🔎 Multi-Agent Orchestration Alternatives Research",
    status: "Complete",
    statusColor: "bg-[#238636] text-white",
    summary: "Comprehensive research on open-source alternatives to Vibe Kanban for multi-agent orchestration. Our goal: orchestrate multiple AI coding agents working directly on main branch without worktree/merge overhead.\n\nKey finding: Most tools use git worktrees for isolation. Direct main branch work is possible with instruction-based workarounds, but no tool natively supports 'direct mode' like we want.",
    decisions: [
      { label: "Recommendation", value: "Stay with Vibe Kanban + Direct Mode workaround" },
      { label: "Best Alternative", value: "Claude Squad / Claude Flow for pure Claude Code orchestration" },
      { label: "Key Insight", value: "All orchestrators use worktrees - Direct Mode is instruction-based" },
      { label: "Protocol to Watch", value: "A2A (Agent-to-Agent) protocol for future interoperability" },
    ],
    technicalNotes: [
      "VIBE KANBAN: Our current tool. Free, open-source, supports Claude Code/Codex/Gemini. Uses worktrees. We use Direct Mode workaround for main branch work.",
      "CLAUDE SQUAD: Terminal app for parallel Claude Code sessions. Uses tmux + git worktrees. Good for 3-5 parallel tasks. Simpler than VK.",
      "CLAUDE FLOW: Advanced swarm orchestration with 'Queen/Worker' hierarchy. Enterprise-grade. 84.8% SWE-Bench score. More complex than needed.",
      "OPENHANDS: 65K+ GitHub stars. Model-agnostic. Scales to 1000s of agents. Cloud-native. MIT license. Strong alternative for large-scale work.",
      "CREWAI: 30K+ stars. Role-based multi-agent framework. Good for defining 'crews' with specialized roles. Used by PwC, AWS.",
      "LANGGRAPH: Part of LangChain ecosystem. 4.2M monthly downloads. Fastest framework in benchmarks. Graph-based orchestration.",
      "AUTOGEN (Microsoft): Multi-agent conversation framework. v0.4 has async event-driven architecture. Good for research/prototyping.",
      "OPEN SWE: LangChain's async coding agent. Cloud-hosted. Works on multiple tasks in parallel. Good for GitHub issue automation.",
      "GOOSE (Block): Open-source, MCP-native. Supports 25+ LLM providers. Now under Linux Foundation. Extensible architecture.",
      "A2A PROTOCOL: Google's Agent-to-Agent standard. 50+ partners. Under Linux Foundation. Future standard for agent interoperability.",
    ],
    codeSnippets: [
      {
        title: "Comparison Table: Multi-Agent Orchestration Tools",
        language: "markdown",
        code: `| Tool            | Multi-Agent | Direct Mode | Open Source | Maturity | Agent Isolation    |
|-----------------|-------------|-------------|-------------|----------|-------------------|
| Vibe Kanban     | ✅          | ✅ (hack)   | ✅          | Medium   | Git worktrees     |
| Claude Squad    | ✅          | ❌          | ✅          | Medium   | tmux + worktrees  |
| Claude Flow     | ✅          | ❌          | ✅          | High     | Swarm hierarchy   |
| OpenHands       | ✅          | ❌          | ✅ (MIT)    | High     | Sandboxed envs    |
| CrewAI          | ✅          | ❌          | ✅          | High     | Role separation   |
| LangGraph       | ✅          | ❌          | ✅          | High     | Graph nodes       |
| AutoGen         | ✅          | ❌          | ✅          | High     | Message passing   |
| Open SWE        | ✅          | ❌          | ✅          | Medium   | Cloud sandboxes   |
| Goose (Block)   | ✅          | ❌          | ✅ (MIT)    | Medium   | MCP extensions    |
| n8n             | ✅          | N/A         | ✅          | High     | Workflow nodes    |

Legend:
✅ = Supported | ❌ = Not supported | ✅ (hack) = Workaround available`
      },
      {
        title: "Direct Mode Instruction Pattern (Works with any orchestrator)",
        language: "markdown",
        code: `DIRECT MODE - Work on main branch.
WORKING DIRECTORY: /Users/erezfern/Workspace/jarvis

TASK: [description]

INSTRUCTIONS:
- Write directly to WORKING DIRECTORY, NOT worktree
- git add and commit before finishing
- Use absolute paths for all file operations`
      },
    ],
    architectureFlow: [
      { from: "Jarvis", action: "chooses orchestrator", to: "VK / Squad / Flow" },
      { from: "Orchestrator", action: "creates worktree (always)", to: "Agent Worktree" },
      { from: "Agent", action: "reads WORKING DIRECTORY instruction", to: "Target Path" },
      { from: "Agent", action: "writes to main repo (Direct Mode)", to: "Main Branch" },
    ],
    files: [
      "Research sources - 40+ web searches across AI agent ecosystem",
      "CLAUDE.md - Direct Mode pattern documented",
    ],
    nextSteps: [
      "Continue using Vibe Kanban with Direct Mode for most tasks",
      "Evaluate Claude Squad for simpler parallel workflows",
      "Monitor A2A protocol adoption for future interoperability",
      "Consider OpenHands for large-scale agent deployments",
    ],
  },
  "193": {
    title: "193-🎯 Vibe Kanban Orchestration Process",
    status: "In Progress",
    statusColor: "bg-[#238636] text-white",
    summary: "Document the complete Vibe Kanban agent orchestration workflow. This is the step-by-step process for how Jarvis dispatches agents, how agents do work, and how we get their work back.",
    implementationSteps: [
      { text: "Step 1: Create ticket in my-jarvis-app (this file!)", done: true },
      { text: "Step 2: Commit ticket to git - agent clones from committed state", done: false },
      { text: "Step 3: Create VK task via MCP with full instructions", done: false },
      { text: "Step 4: Call start_workspace_session to dispatch agent", done: false },
      { text: "Step 5: VK creates worktree, agent clones repo there", done: false },
      { text: "Step 6: Agent works in worktree, commits to its branch", done: false },
      { text: "Step 7: Jarvis reads worktree files OR sends follow-up messages", done: false },
      { text: "Step 8: When done, merge agent branch to main", done: false },
      { text: "Step 9: After user confirms, cleanup worktree and branch", done: false },
    ],
    technicalNotes: [
      "Agent clones from COMMITTED state - ticket must be committed before dispatch",
      "Each agent gets a worktree at: /path/to/worktree/vk/xxxx-ticket-name",
      "Agent branch format: vk/xxxx-ticket-name (e.g., vk/44f1-192-claude-code)",
      "Worktree is the agent's isolated workspace - delete worktree = kill session",
      "Follow-up API: POST /api/sessions/{session_id}/follow-up to talk to agent",
      "NEVER delete worktree without user confirmation",
    ],
    architectureFlow: [
      { from: "Jarvis", action: "creates ticket in my-jarvis-app", to: "Git Commit" },
      { from: "Jarvis", action: "calls start_workspace_session", to: "Vibe Kanban" },
      { from: "Vibe Kanban", action: "creates worktree + clones repo", to: "Agent Worktree" },
      { from: "Agent", action: "does work, commits to branch", to: "Git Branch" },
      { from: "Jarvis", action: "reads worktree OR sends follow-up", to: "Agent Output" },
      { from: "Jarvis", action: "merges branch to main", to: "Main Branch" },
    ],
    files: [],
    nextSteps: [
      "Complete documentation of each step",
      "Add this to CLAUDE.md as reference",
      "Create visual diagram of the flow",
    ],
  },
  "192": {
    title: "192-🔍 Claude Code Skills Implementation",
    status: "In Progress",
    statusColor: "bg-[#238636] text-white",
    summary: "Set up Claude Code Skills to replace our /guides/ trigger system in CLAUDE.md Section 9. Skills are markdown files that Claude automatically applies based on your request - no manual 'load guide' needed.",
    implementationSteps: [
      { text: "Research complete - understand Skill structure", done: true },
      { text: "Create .claude/skills/ folder in my-jarvis-app", done: true },
      { text: "Create browser-control Skill (AppleScript navigation)", done: true },
      { text: "Create fly-io-operations Skill (from guide 05)", done: false },
      { text: "Create vibe-kanban-orchestration Skill (from guide 06)", done: false },
      { text: "Test Skills trigger automatically", done: false },
      { text: "Remove Section 9 triggers from CLAUDE.md", done: false },
    ],
    technicalNotes: [
      "Skills location: .claude/skills/skill-name/SKILL.md",
      "YAML frontmatter: name, description (triggers activation)",
      "Description is KEY - Claude uses it to decide when to apply Skill",
      "Skills are model-invoked: Claude decides, not user",
      "Personal skills: ~/.claude/skills/ | Project skills: .claude/skills/",
      "Can restrict tools with allowed-tools field",
    ],
    codeSnippets: [
      {
        title: "Skill Structure Example",
        language: "markdown",
        code: `---
name: browser-control
description: Navigate browser tabs, open URLs, control Chrome. Use when user says "open", "show me", "navigate to", or mentions viewing pages.
allowed-tools: Bash
---

# Browser Control

Use AppleScript to control Chrome:

\`\`\`bash
osascript -e 'tell application "Google Chrome" to set URL of active tab of front window to "URL_HERE"'
\`\`\``
      },
    ],
    files: [],
    nextSteps: [
      "Create .claude/skills/browser-control/SKILL.md",
      "Test with 'open ticket 193' - should auto-trigger",
      "Convert remaining guides to Skills",
    ],
  },
  "191": {
    title: "191-🎨 Vite Live Preview",
    status: "Todo",
    statusColor: "bg-[#6e7681] text-white",
    summary: "Implement live Vite preview in the file preview panel for React projects. When the agent creates or modifies React code, users see live updates in an iframe showing the running Vite dev server.",
    decisions: [
      { label: "Location", value: "Preview renders in existing file preview component" },
      { label: "Container", value: "Runs in same container (no separate container)" },
      { label: "Activation", value: "Vite auto-starts when React project is detected" },
    ],
    implementationSteps: [
      { text: "Add Vite dev server to container Dockerfile", done: false },
      { text: "Configure Vite for Docker (usePolling, host 0.0.0.0)", done: false },
      { text: "Expose Vite port (5173) alongside existing ports", done: false },
      { text: "Add iframe component to file preview panel", done: false },
      { text: "Auto-detect React projects and start Vite", done: false },
      { text: "Handle CORS for iframe embedding", done: false },
      { text: "Test cold start performance", done: false },
    ],
    technicalNotes: [
      "File writing already works via Claude SDK - no new API needed",
      "Use usePolling: true in Vite config (Docker volumes don't forward native events)",
      "Cold start realistic: 5-10 seconds (Fly wake 2-3s + container 1-2s + Vite 2-5s)",
      "Memory: ~500MB for Vite process",
      "Multiple ports on Fly.io require dedicated IPv4 (~$2/month extra)",
    ],
    architectureFlow: [
      { from: "Agent", action: "writes file via Claude SDK", to: "User Volume" },
      { from: "Vite", action: "detects change (polling)", to: "HMR Update" },
      { from: "HMR Update", action: "pushes to browser", to: "User's Preview" },
    ],
    codeSnippets: [
      {
        title: "vite.config.ts",
        language: "typescript",
        code: `export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      usePolling: true,
      interval: 100
    }
  }
})`
      },
      {
        title: "Dockerfile addition",
        language: "dockerfile",
        code: `RUN npm install -g vite
EXPOSE 5173`
      },
    ],
    files: [
      "1-roadmap.html - Implementation roadmap and progress",
      "../189-✅-vite-docker-preview-research/2-findings.html - Research with architecture diagram",
    ],
    nextSteps: [
      "Dispatch agent to implement Dockerfile changes",
      "Test Vite in Docker locally first",
      "Deploy to Fly.io and test cold start",
    ],
  },
  "199": {
    title: "199-🔧 Direct Mode Working Directory Fix",
    status: "Phase 2 Complete",
    statusColor: "bg-[#238636] text-white",
    summary: "Enable agents to work directly on main branch by using WORKING DIRECTORY instructions in task descriptions. This is a workaround approach - we don't modify VK's Rust code, we work WITH VK as-is.\n\nKey insight: VK always creates worktrees, but agents CAN write to any path. We tell agents to ignore the worktree and write to main repo instead.",
    decisions: [
      { label: "Approach", value: "Workaround via WORKING DIRECTORY instruction (not VK code modification)" },
      { label: "How it works", value: "Agent runs in worktree but writes files to main repo path" },
      { label: "When to use", value: "Research, docs, configs, quick fixes - 90% of tasks" },
      { label: "Branch Mode still exists", value: "For code changes that need review before merge" },
    ],
    implementationSteps: [
      { text: "Phase 1: Research VK codebase for direct main branch support", done: true },
      { text: "Phase 1: Found no existing flag/option for skipping worktree", done: true },
      { text: "Phase 2: Discovered workaround - agents can write to any path", done: true },
      { text: "Phase 2: Tested WORKING DIRECTORY instruction pattern", done: true },
      { text: "Phase 2: Documented Direct Mode in CLAUDE.md", done: true },
      { text: "Phase 3: Test Direct Mode with more agent dispatches", done: true },
      { text: "Phase 3: Discovered atomic instructions requirement", done: true },
      { text: "Phase 3: Refine instructions based on agent behavior", done: false },
    ],
    technicalNotes: [
      "VK ALWAYS creates a worktree - this is hardcoded in Rust",
      "But agents can write to ANY path, not just their worktree",
      "Direct Mode instruction: 'WORKING DIRECTORY: /Users/erezfern/Workspace/jarvis'",
      "Agent ignores worktree path, writes directly to main repo",
      "Changes appear immediately on main - no merge needed!",
      "Worktree still exists but is unused (agent reads from it, writes elsewhere)",
      "CRITICAL: Direct Mode only works with atomic instructions. Must specify: exact file path, exact before/after text, exact git command. Vague tasks like 'update the ticket' fail - agents need crystal clear single-purpose instructions.",
    ],
    codeSnippets: [
      {
        title: "Direct Mode Task Description Template",
        language: "markdown",
        code: `DIRECT MODE - Work on main branch.
WORKING DIRECTORY: /Users/erezfern/Workspace/jarvis

TASK: [description of what to do]

INSTRUCTIONS:
- Do NOT use voice
- Work directly in /Users/erezfern/Workspace/jarvis, NOT in the VK worktree
- git add and commit before finishing`
      },
    ],
    architectureFlow: [
      { from: "Jarvis", action: "creates VK task with WORKING DIRECTORY", to: "Vibe Kanban" },
      { from: "Vibe Kanban", action: "creates worktree (always)", to: "Agent Worktree" },
      { from: "Agent", action: "reads worktree but writes to WORKING DIRECTORY", to: "Main Repo" },
      { from: "Main Repo", action: "changes appear immediately", to: "Done!" },
    ],
    files: [
      "CLAUDE.md - Direct Mode documented in Agent Dispatch section",
    ],
    nextSteps: [
      "Test Direct Mode with various agent tasks",
      "Monitor for any edge cases or failures",
      "Document best practices for when to use Direct vs Branch mode",
    ],
  },
  "201": {
    title: "201-📚 Direct Mode Research Summary",
    status: "Complete",
    statusColor: "bg-[#238636] text-white",
    summary: "Research findings on how to make VK agents work directly on main branch without merging. Key discovery: VK always creates worktrees, but agents CAN write to any path. We use WORKING DIRECTORY instructions to tell agents where to write.",
    decisions: [
      { label: "Approach", value: "Instruction-based workaround, not VK code modification" },
      { label: "Key Insight", value: "Agents can write to any path, not just their worktree" },
      { label: "Success Factor", value: "Atomic instructions with exact file paths and before/after text" },
    ],
    implementationSteps: [
      { text: "Researched VK Rust codebase - no skip-worktree flag exists", done: true },
      { text: "Discovered agents can write to paths outside worktree", done: true },
      { text: "Tested vague instructions - agent did nothing", done: true },
      { text: "Tested atomic instructions (add checkmark) - SUCCESS", done: true },
      { text: "Tested complex atomic instructions (update ticket) - SUCCESS", done: true },
      { text: "Documented pattern in CLAUDE.md", done: true },
    ],
    technicalNotes: [
      "VK creates worktree at: /tmp/vibe-kanban/worktrees/xxxx-task/repo",
      "Direct Mode instruction: WORKING DIRECTORY: /Users/erezfern/Workspace/jarvis",
      "Agent reads from worktree but writes to WORKING DIRECTORY path",
      "Changes appear on main immediately - no merge needed",
      "CRITICAL: Instructions must be atomic - exact file, exact change, exact git command",
      "Vague instructions like 'update the ticket' fail - agent doesn't know what to change",
    ],
    architectureFlow: [
      { from: "Jarvis", action: "creates task with WORKING DIRECTORY instruction", to: "VK" },
      { from: "VK", action: "creates worktree (always)", to: "Agent Worktree" },
      { from: "Agent", action: "reads task, sees WORKING DIRECTORY", to: "Understands target" },
      { from: "Agent", action: "writes files to WORKING DIRECTORY path", to: "Main Repo" },
      { from: "Agent", action: "runs git commit in WORKING DIRECTORY", to: "Committed to Main" },
    ],
    files: [
      "CLAUDE.md - Direct Mode section documents this pattern",
    ],
    nextSteps: [
      "Use this pattern for all research/docs/config tasks",
      "Use Branch Mode only for code that needs review",
    ],
  },
  "202": {
    title: "202-🔍 Vibe Kanban Deep Research",
    status: "Complete",
    statusColor: "bg-[#238636] text-white",
    summary: "Comprehensive research on Vibe Kanban from official documentation and community sources. Key finding: VK ALWAYS creates worktrees - this is by design for isolation. No native 'direct mode' exists. Our WORKING DIRECTORY workaround is valid but unofficial.\n\nVK is an orchestration layer for AI coding agents, not a replacement for them. It manages parallel agent execution via git worktrees.",
    decisions: [
      { label: "Native Direct Mode", value: "NO - VK always creates worktrees by design" },
      { label: "Skip Worktree Option", value: "NO - No flag, env var, or setting exists" },
      { label: "Our Workaround Valid?", value: "YES - Agents CAN write to any path" },
      { label: "VK Philosophy", value: "Isolation is a prerequisite for autonomy" },
      { label: "Alternative to VK", value: "Run Claude Code directly without VK for main branch work" },
    ],
    implementationSteps: [
      { text: "Fetched vibekanban.com official documentation", done: true },
      { text: "Searched GitHub BloopAI/vibe-kanban for skip-worktree options", done: true },
      { text: "Reviewed all environment variables (only DISABLE_WORKTREE_ORPHAN_CLEANUP exists)", done: true },
      { text: "Searched feature requests - no direct mode requested", done: true },
      { text: "Reviewed architecture - Rust backend, worktree is core design", done: true },
      { text: "Confirmed MCP server integration details", done: true },
      { text: "Documented best practices from official Vibe Guide", done: true },
    ],
    technicalNotes: [
      "VK architecture: Rust backend (50.8%) + TypeScript frontend (46.4%)",
      "Data storage: SQLite for workflow state, Git for code state",
      "Worktree location: ~/.vibe-kanban/workspaces/{workspace_id}/",
      "Branch naming: vk/{hash}-{task-name} (e.g., vk/3f20-fix-login)",
      "Environment var DISABLE_WORKTREE_ORPHAN_CLEANUP exists but only for debugging cleanup",
      "Agents run with --dangerously-skip-permissions or --yolo by default",
      "MCP server command: npx vibe-kanban@latest --mcp",
      "Supported agents: Claude Code, Gemini CLI, Codex, Amp, Cursor CLI, Qwen Code, Opencode, Copilot, Droid",
    ],
    architectureFlow: [
      { from: "User", action: "creates task in VK UI", to: "VK Database (SQLite)" },
      { from: "VK", action: "calls start_workspace_session", to: "Git Service" },
      { from: "Git Service", action: "creates worktree + branch", to: "Isolated Workspace" },
      { from: "VK", action: "launches agent in worktree", to: "Agent Process" },
      { from: "Agent", action: "writes code, commits", to: "Feature Branch" },
      { from: "User", action: "reviews diff, clicks Merge", to: "Main Branch" },
    ],
    codeSnippets: [
      {
        title: "MCP Server Configuration",
        language: "json",
        code: `{
  "mcpServers": {
    "vibe_kanban": {
      "command": "npx",
      "args": ["-y", "vibe-kanban@latest", "--mcp"]
    }
  }
}`
      },
      {
        title: "Available MCP Tools",
        language: "text",
        code: `list_projects - Get all projects
list_tasks - Get tasks (requires project_id)
create_task - Create new task
get_task - Get task details
update_task - Modify task
delete_task - Remove task
start_workspace_session - Launch agent on task`
      },
      {
        title: "Agent Profile Configuration (profiles.json)",
        language: "json",
        code: `{
  "executors": {
    "CLAUDE_CODE": {
      "DEFAULT": { "dangerously_skip_permissions": true },
      "PLAN": { "plan": true },
      "ROUTER": { "claude_code_router": true }
    }
  }
}`
      },
    ],
    files: [
      "vibekanban.com/docs - Official documentation",
      "github.com/BloopAI/vibe-kanban - Source code (14k+ stars)",
      "vibekanban.com/vibe-guide - Best practices guide",
    ],
    nextSteps: [
      "Continue using WORKING DIRECTORY workaround for Direct Mode",
      "Consider running Claude Code directly for main branch work",
      "Monitor VK GitHub for any direct-mode feature requests",
      "Document workaround pattern for team reference",
    ],
  },
  "173": {
    title: "173-⏸️ Streaming & Delay Capabilities",
    status: "Experimenting",
    statusColor: "bg-[#3b3b00] text-[#fbbf24]",
    summary: "Two related issues discovered while building presentation mode:\n1. Streaming batching: Text appears in clumps instead of character-by-character (useState re-render issue)\n2. Delay capability: Agent can't pause between actions because sleep kills the connection\n\nThe agent CAN show file previews (FILE_OPERATION works). The missing piece is timed delays.",
    rootCause: {
      title: "The Problem",
      description: "When agent runs sleep 20, the SSE stream goes silent for 20 seconds. Vercel/proxies have idle timeouts and kill the connection before sleep finishes.\n\nWe have keep-alive pings, but they only fire when chunks are flowing. During sleep, no chunks flow, so no pings."
    },
    solution: {
      title: "Key Insight",
      description: "Replace silent sleep 20 with commands that produce periodic output. The stream stays active, connection stays alive, delay happens."
    },
    prompts: [
      {
        title: "Prompt 1: Countdown Loop",
        userPrompt: "Show me the architecture diagram. Then count down from 20 to 1 out loud, one number per second, using a bash loop that echoes each number. After the countdown, show me the implementation guide.",
        why: "The loop outputs every second, keeping the stream alive. Each echo is a chunk that flows through.",
        code: 'for i in $(seq 20 -1 1); do echo "⏳ $i..."; sleep 1; done'
      },
      {
        title: "Prompt 2: Progress Dots",
        userPrompt: "Display the first slide. Then show me a 20-second progress indicator by printing a dot every second. When done, display the second slide.",
        why: "Continuous output of dots keeps connection alive.",
        code: 'for i in $(seq 1 20); do printf "."; sleep 1; done; echo " Done!"'
      },
      {
        title: "Prompt 3: Ping Localhost",
        userPrompt: "Open the overview document. Run a network connectivity test by pinging localhost 20 times (one per second). After the test completes, open the details document.",
        why: "Ping outputs every second, naturally keeps stream flowing.",
        code: "ping -c 20 localhost"
      },
      {
        title: "Prompt 4: Thinking Out Loud",
        userPrompt: "Show me slide 1. Now I want you to think about the content for 20 seconds - write your thoughts out loud, one sentence every 2 seconds, about what makes this architecture interesting. Then show slide 2.",
        why: "Agent generates text output continuously, no bash needed. Natural delay through conversation."
      }
    ],
    testingPlan: [
      { prompt: "Countdown Loop", expected: "Numbers appear 1/sec, then next file", result: "🔲 Not tested" },
      { prompt: "Progress Dots", expected: "Dots appear 1/sec, then next file", result: "🔲 Not tested" },
      { prompt: "Ping Localhost", expected: "Ping output 1/sec, then next file", result: "🔲 Not tested" },
      { prompt: "Thinking Out Loud", expected: "Agent writes thoughts, then next file", result: "🔲 Not tested" },
    ],
    streamingFix: [
      { current: "useState for messages", fix: "useRef + requestAnimationFrame" },
      { current: "Re-render per chunk", fix: "Render once per frame (60fps)" }
    ],
    files: [
      "1-roadmap.html - This document (consolidated)",
      "2-presentation-mode.html - Full presentation mode architecture",
      "archive/ - Investigation history (6 documents)"
    ],
    nextSteps: [
      "Test the 4 delay prompts in my-jarvis-web",
      "Find which approach works best",
      "Document the winning pattern in agent's CLAUDE.md",
      "Optionally: implement the streaming fix (useRef) later"
    ]
  }
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TicketPage({ params }: PageProps) {
  const { id } = await params;
  const ticket = ticketData[id];

  if (!ticket) {
    return (
      <div className="min-h-screen p-5">
        <Link href="/" className="text-[#58a6ff] hover:underline mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        <div className="bg-card rounded-lg p-6">
          <h1 className="text-xl font-bold text-[#e0e0e0]">Ticket not found</h1>
          <p className="text-[#7d8590] mt-2">Ticket #{id} does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 max-w-[1000px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333] mb-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-[#58a6ff] hover:underline text-sm">
            ← Dashboard
          </Link>
          <h1 className="text-lg font-bold text-[#e0e0e0]">
            {ticket.title} <span className="file-tag ml-2">1-roadmap.html</span>
          </h1>
        </div>
        <span className={`text-xs px-3 py-1 rounded-xl ${ticket.statusColor}`}>
          {ticket.status}
        </span>
      </div>

      {/* Summary Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Summary</h2>
        <div className="whitespace-pre-line text-sm text-[#c9d1d9]">{ticket.summary}</div>
      </div>

      {/* Decisions Section */}
      {ticket.decisions && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Implementation Decisions</h2>
          <div className="bg-[#1a3a1a] border-l-4 border-[#3fb950] rounded-r-lg p-4">
            <div className="text-[#3fb950] text-sm font-semibold mb-3">Confirmed by User</div>
            <ul className="space-y-2">
              {ticket.decisions.map((d, idx) => (
                <li key={idx} className="text-sm text-[#c9d1d9]">
                  <strong className="text-[#8b949e]">{d.label}:</strong> {d.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Implementation Steps Section */}
      {ticket.implementationSteps && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Implementation Steps</h2>
          <div className="space-y-2">
            {ticket.implementationSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-[#333] last:border-0">
                <span className={step.done ? "text-[#3fb950]" : "text-[#6e7681]"}>
                  {step.done ? "✓" : "○"}
                </span>
                <span className={`text-sm ${step.done ? "text-[#7d8590]" : "text-[#c9d1d9]"}`}>
                  {idx + 1}. {step.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Notes Section */}
      {ticket.technicalNotes && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Technical Notes</h2>
          <div className="space-y-3">
            {ticket.technicalNotes.map((note, idx) => (
              <div key={idx} className="bg-[#2d333b] rounded-lg p-3 text-sm text-[#c9d1d9]">
                {note}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Architecture Flow Section */}
      {ticket.architectureFlow && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Architecture Flow</h2>
          <div className="flex flex-wrap items-center gap-2 py-4">
            {ticket.architectureFlow.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="bg-[#1a3a5c] border border-[#58a6ff] rounded-lg px-4 py-2 text-sm text-[#58a6ff] font-medium">
                  {step.from}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[#6e7681] text-xs">{step.action}</span>
                  <span className="text-[#58a6ff]">→</span>
                </div>
                {idx === ticket.architectureFlow!.length - 1 && (
                  <div className="bg-[#1a3a1a] border border-[#3fb950] rounded-lg px-4 py-2 text-sm text-[#3fb950] font-medium">
                    {step.to}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Code Snippets Section */}
      {ticket.codeSnippets && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Code Reference</h2>
          <div className="space-y-4">
            {ticket.codeSnippets.map((snippet, idx) => (
              <div key={idx}>
                <h3 className="text-[#a78bfa] text-sm font-semibold mb-2">{snippet.title}</h3>
                <pre className="code-block overflow-x-auto">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Root Cause Section */}
      {ticket.rootCause && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Root Cause: Why Sleep Kills Connection
          </h2>
          <div className="finding">
            <div className="finding-title">{ticket.rootCause.title}</div>
            <p className="text-sm text-[#c9d1d9] whitespace-pre-line">{ticket.rootCause.description}</p>
          </div>
        </div>
      )}

      {/* Solution Section */}
      {ticket.solution && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Creative Solution: Delay Prompts
          </h2>
          <p className="text-sm text-[#c9d1d9] mb-4">
            Instead of fixing infrastructure, trick the agent with prompts that create delays using commands that <strong>keep outputting</strong>.
          </p>
          <div className="finding success">
            <div className="finding-title">{ticket.solution.title}</div>
            <p className="text-sm text-[#c9d1d9]">{ticket.solution.description}</p>
          </div>

          {/* Prompts */}
          {ticket.prompts?.map((prompt, idx) => (
            <div key={idx} className="mt-6">
              <h3 className="text-[#a78bfa] text-sm font-semibold mb-3">{prompt.title}</h3>
              <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-4">
                <h4 className="text-[#fbbf24] text-sm font-semibold mb-2">User Prompt</h4>
                <div className="code-block text-[#a5d6ff] whitespace-pre-wrap">{prompt.userPrompt}</div>
                <p className="text-[#8b949e] text-[13px] mt-3">
                  <strong>Why it works:</strong> {prompt.why}
                </p>
                {prompt.code && (
                  <div className="code-block mt-3">{prompt.code}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Testing Plan Section */}
      {ticket.testingPlan && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Testing Plan</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Prompt</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Expected Behavior</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Result</th>
              </tr>
            </thead>
            <tbody>
              {ticket.testingPlan.map((row, idx) => (
                <tr key={idx} className="border-b border-[#333]">
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.prompt}</td>
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.expected}</td>
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Streaming Fix Section */}
      {ticket.streamingFix && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Streaming Fix (Separate Issue)
          </h2>
          <p className="text-sm text-[#c9d1d9] mb-4">
            Text appearing in clumps is caused by <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">useState</code> triggering re-renders on every chunk.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Current</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Fix</th>
              </tr>
            </thead>
            <tbody>
              {ticket.streamingFix.map((row, idx) => (
                <tr key={idx} className="border-b border-[#333]">
                  <td className="py-3 px-3 text-[#c9d1d9]"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">{row.current}</code></td>
                  <td className="py-3 px-3 text-[#c9d1d9]"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">{row.fix}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-[#7d8590] mt-4">
            This is a ~4 hour fix in <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">useChatState.ts</code>. See archive/5-quick-fix-detailed.html for code.
          </p>
        </div>
      )}

      {/* Files Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Files</h2>
        <ul className="list-disc pl-6 text-sm text-[#c9d1d9] space-y-2">
          {ticket.files.map((file, idx) => (
            <li key={idx}><strong>{file.split(" - ")[0]}</strong> - {file.split(" - ")[1]}</li>
          ))}
        </ul>
      </div>

      {/* Next Steps Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Next Steps</h2>
        <ol className="list-decimal pl-6 text-sm text-[#c9d1d9] space-y-2">
          {ticket.nextSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
