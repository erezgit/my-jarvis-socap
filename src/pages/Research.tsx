import { Search, FileText, FileCode, Lightbulb, CheckCircle2, BookOpen, Sparkles, Code2, FolderCode } from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";
import { useState } from "react";

// Research entries - agents add new entries here
// ====== AGENTS ADD RESEARCH ENTRIES HERE ======
const researchEntries: {
  id: string;
  title: string;
  date: string;
  agent: string;
  summary: string;
  findings: string[];
  codeRefs?: { file: string; lines: string; description: string }[];
}[] = [
  {
    id: 'apache-2-vk-licensing-research',
    title: 'Apache 2.0 & Vibe Kanban Licensing Analysis',
    date: '2026-01-22',
    agent: 'Atlas',
    summary: 'YES - You can absolutely use Vibe Kanban as the base for My Jarvis commercial product. VK is Apache 2.0 licensed, which explicitly allows commercial use, modification, and proprietary derivative works. AG Grid purchase ($160/year) has no licensing conflict.',
    findings: [
      'VIBE KANBAN LICENSE CONFIRMED: VK is Apache 2.0 licensed (verified at github.com/BloopAI/vibe-kanban/blob/main/LICENSE). Apache 2.0 is a permissive license that explicitly allows commercial use.',
      'COMMERCIAL USE IS EXPLICITLY PERMITTED: "You can incorporate Apache-licensed code into proprietary software, modify it, and sell it" - this is the core grant of Apache 2.0.',
      'DERIVATIVE WORKS CAN BE PROPRIETARY: Unlike copyleft licenses (GPL), Apache 2.0 does NOT require your modifications to be open-sourced. You can keep your "secret sauce" proprietary.',
      'PATENT PROTECTION INCLUDED: Apache 2.0 grants patent rights from contributors, protecting you from patent litigation. "The user is granted a patent license from each contributor to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work."',
      'REAL-WORLD PRECEDENT: Major companies use Apache 2.0 projects commercially: AWS uses OpenSearch (Apache 2.0 fork of Elasticsearch), Kubernetes is Apache 2.0 (used by every cloud provider), TensorFlow is Apache 2.0.',
      'ATTRIBUTION REQUIREMENTS (what you MUST do): 1) Include copy of Apache 2.0 LICENSE file, 2) Preserve original copyright notices, 3) If VK has a NOTICE file, include it, 4) State any significant modifications you made.',
      'WHERE TO PUT ATTRIBUTION: Either in a NOTICE/LICENSE file in your distribution, OR in documentation, OR in an "About" screen where third-party notices normally appear.',
      'AG GRID COMPATIBILITY: No conflict. AG Grid Community is MIT (compatible with Apache 2.0). AG Grid Enterprise is commercial/EULA which is completely separate. You purchase a license for AG Grid, comply with Apache 2.0 for VK - they don\'t interact.',
      'VK TERMS OF SERVICE: vibekanban.com/terms confirms VK is "free and open source" - you only pay for underlying AI services (Claude, etc.), not for VK itself.',
      'BLOOP AI LIMITED OWNS THE SERVICE: Company registered in England/Wales (13362018). The IP belongs to them, but Apache 2.0 license grants you broad rights to use.',
      'NO TRADEMARK RIGHTS: Apache 2.0 explicitly does NOT grant trademark rights. You cannot call your product "Vibe Kanban" or use their branding. My Jarvis naming is fine.',
      'MODIFICATION DISCLOSURE: You must state significant changes made (not release source code, just describe changes). This is typically done in a NOTICE file or changelog.',
      'APACHE 2.0 IS THE MOST POPULAR LICENSE: According to Mend.io research, 30% of open source projects use Apache 2.0. It\'s trusted by both developers and enterprises.',
      'PATENT TERMINATION CLAUSE: If you sue anyone claiming the software infringes patents, your license terminates. This is a defensive measure - don\'t sue and you\'re fine.',
      'NO KNOWN LEGAL ISSUES: No major lawsuits or legal problems found with Apache 2.0 in 2025-2026. It\'s a well-tested, mature license since 2004.',
    ],
  },
  {
    id: 'vk-session-workspace',
    title: 'VK Session vs Workspace Architecture',
    date: '2026-01-22',
    agent: 'Atlas',
    summary: 'Deep analysis of how VK structures Tasks, Workspaces, Sessions, and Worktrees. Discovered that the + button flow differs between Normal mode (creates git worktree) and Jarvis mode (skip_worktree: true to work on main).',
    findings: [
      'TASK: Top-level entity containing title/description. Created via tasksApi.createAndStart(). Has a project_id and status.',
      'WORKSPACE: Container for git work. One Task can have multiple Workspaces (attempts). Has branch name, container_ref (file path), and is stored in DB as task_attempts.',
      'SESSION: Chat conversation within a Workspace. Multiple sessions per workspace. Has executor (agent type). Sessions API: /api/sessions. Follow-ups go to specific session.',
      'WORKTREE: Git feature for parallel branches. VK creates worktrees in temp dirs for isolation. The Workspace.branch field names the worktree branch.',
      'The + button calls navigateToCreate() from WorkspaceContext.tsx. In Jarvis mode, it navigates to existing workspace with ?newSession=true instead of /workspaces/create.',
      'skip_worktree mode: When isJarvisMode=true, CreateChatBoxContainer passes skip_worktree: true and main_working_dir: /data/app. This skips git worktree creation.',
      'Jarvis Mode is set via VITE_JARVIS_MODE env var, NOT persisted in local storage. Check useLayoutStore.ts:61-66.',
      'Session switching: useWorkspaceSessions hook manages which session is selected. Sessions are ordered by most recently used. startNewSession() enters new session mode.',
      'Workspace creation flow: CreateChatBoxContainer → useCreateWorkspace → tasksApi.createAndStart() → backend creates Task + Workspace + Session → navigates to /workspaces/{id}.',
    ],
    codeRefs: [
      { file: 'my-jarvis-web-vk/src/components/ui-new/views/JarvisNavbar.tsx', lines: '64-67', description: 'Plus button click handler calls navigateToCreate() then sets view to chat' },
      { file: 'my-jarvis-web-vk/src/contexts/WorkspaceContext.tsx', lines: '145-158', description: 'navigateToCreate(): In Jarvis mode goes to existing workspace with ?newSession=true, otherwise /workspaces/create' },
      { file: 'my-jarvis-web-vk/src/contexts/WorkspaceContext.tsx', lines: '110-118', description: 'Handles ?newSession=true by calling startNewSession() and clearing the URL param' },
      { file: 'my-jarvis-web-vk/src/hooks/useWorkspaceSessions.ts', lines: '33-100', description: 'Session management hook with selection state, startNewSession(), and session loading' },
      { file: 'my-jarvis-web-vk/src/components/ui-new/containers/CreateChatBoxContainer.tsx', lines: '168-170', description: 'skip_worktree and main_working_dir set when isJarvisMode is true' },
      { file: 'my-jarvis-web-vk/src/stores/useLayoutStore.ts', lines: '61-66', description: 'isJarvisMode reads from VITE_JARVIS_MODE env var at startup, not persisted' },
      { file: 'my-jarvis-web-vk/shared/types.ts', lines: '81-85', description: 'Workspace and Session type definitions from Rust backend' },
      { file: 'my-jarvis-web-vk/src/hooks/useCreateWorkspace.ts', lines: '14-17', description: 'Mutation calls tasksApi.createAndStart then fetches workspaces to get new ID' },
    ],
  },
  {
    id: 'plus-button-vs-new-session',
    title: 'Plus Button vs New Session Deep Dive',
    date: '2026-01-22',
    agent: 'Atlas',
    summary: 'The + button and "New Session" in the session dropdown are IDENTICAL in behavior. Both call startNewSession() which only sets client-side UI state. No database write happens until the user sends their first message.',
    findings: [
      'BOTH PATHS ARE IDENTICAL: + button (via navigateToCreate → ?newSession=true → startNewSession()) and session dropdown "New Session" button (directly calls startNewSession()) converge to the same function.',
      'startNewSession() is CLIENT-SIDE ONLY: It just sets selection state to { mode: "new" }. No API call, no database write. See useWorkspaceSessions.ts:86-88.',
      'SESSION CREATION HAPPENS ON FIRST MESSAGE: When user sends a message in isNewSessionMode=true, useSessionSend calls useCreateSession mutation which: 1) Creates session via sessionsApi.create(), 2) Sends first message via sessionsApi.followUp(). See useCreateSession.ts:26-42.',
      'DATABASE WRITES: sessionsApi.create() writes the Session row with workspace_id and executor. Then sessionsApi.followUp() creates the first execution process.',
      'isNewSessionMode is a DERIVED VALUE: Computed from selection.mode === "new". When a session is created, onSelectSession is called which sets selection to { mode: "existing", sessionId }.',
      'NO DIFFERENCE IN DATABASE CREATION: Both paths result in identical Session rows being created when the user sends their first message.',
      'THE + BUTTON DOES ONE EXTRA THING IN JARVIS MODE: It navigates to the workspace URL with ?newSession=true param, which is then detected and calls startNewSession(). The session dropdown skips this navigation since you are already on the workspace.',
    ],
    codeRefs: [
      { file: 'my-jarvis-web-vk/src/contexts/WorkspaceContext.tsx', lines: '145-158', description: 'navigateToCreate(): In Jarvis mode, navigates to workspace with ?newSession=true' },
      { file: 'my-jarvis-web-vk/src/contexts/WorkspaceContext.tsx', lines: '109-118', description: 'useEffect detects ?newSession=true and calls startNewSession(), then clears URL param' },
      { file: 'my-jarvis-web-vk/src/hooks/useWorkspaceSessions.ts', lines: '86-88', description: 'startNewSession() just sets selection to { mode: "new" } - no API call!' },
      { file: 'my-jarvis-web-vk/src/hooks/useSessionSend.ts', lines: '58-79', description: 'When isNewSessionMode=true, send() calls createSession mutation instead of followUp' },
      { file: 'my-jarvis-web-vk/src/hooks/useCreateSession.ts', lines: '19-51', description: 'Creates session via API, sends first message as follow-up, invalidates session cache' },
      { file: 'my-jarvis-web-vk/src/components/ui-new/primitives/SessionChatBox.tsx', lines: '583-589', description: 'Session dropdown "New Session" menu item calls onNewSession which is startNewSession' },
      { file: 'my-jarvis-web-vk/src/components/ui-new/containers/SessionChatBoxContainer.tsx', lines: '550-551', description: 'onNewSession prop maps to onStartNewSession from props (which is startNewSession)' },
    ],
  },
  {
    id: 'vk-overview-research',
    title: 'Vibe Kanban Overview',
    date: '2026-01-22',
    agent: 'Atlas',
    summary: 'High-level overview of what Vibe Kanban is, its architecture, tech stack, and how it orchestrates AI coding agents. VK is an open-source tool that enables developers to manage and orchestrate multiple AI coding agents (Claude Code, Gemini CLI, Codex, Cursor, etc.) from a single dashboard.',
    findings: [
      'WHAT IS VK: Vibe Kanban is an orchestration tool for AI coding agents. It enables switching between agents, running them in parallel/sequence, reviewing work, starting dev servers, and tracking task status.',
      'PROBLEM IT SOLVES: As AI agents write more code, engineers spend more time planning/reviewing/orchestrating. VK centralizes this workflow instead of managing each agent separately.',
      'TECH STACK - BACKEND: Rust with Axum web framework. SQLite database via sqlx. Uses tokio for async. The server binary is in crates/server.',
      'TECH STACK - FRONTEND: React + TypeScript + Vite. Uses TailwindCSS, React Router, TanStack Query, Zustand for state. Located in frontend/ directory.',
      'WORKSPACE STRUCTURE: crates/ contains Rust modules (server, db, executors, services, utils, deployment, remote, review). frontend/ has the React app. docs/ has documentation.',
      'DATA MODEL: Projects contain Tasks. Tasks have Workspaces (attempts). Workspaces have Sessions (conversations). Sessions have ExecutionProcesses (agent runs). Each level has its own DB table.',
      'SUPPORTED AGENTS: ClaudeCode, Amp, Gemini, Codex, Opencode, CursorAgent, QwenCode, Copilot, Droid. Each has its own executor implementation in crates/executors/src/executors/.',
      'MCP INTEGRATION: VK exposes an MCP server (task_server.rs) that provides tools: list_projects, list_repos, list_tasks, create_task, get_task, update_task, delete_task, start_workspace_session. This allows agents to interact with VK.',
      'API STRUCTURE: REST API under /api with routes for: projects, tasks, task_attempts, sessions, containers, execution_processes, tags, repos, filesystem, approvals, events.',
      'GIT WORKTREES: VK creates isolated git worktrees for each workspace. This allows parallel work on different branches without conflicts. Worktrees are cleaned up after 72 hours of inactivity.',
      'AGENT EXECUTION: ExecutionProcess tracks each agent run with status (running/completed/failed/killed), run_reason (setupscript/cleanupscript/codingagent/devserver), and logs.',
      'SESSION FOLLOW-UPS: Sessions support follow-up messages via /api/sessions/{id}/follow-up. This enables multi-turn conversations with agents.',
    ],
    codeRefs: [
      { file: 'vibe-kanban/Cargo.toml', lines: '1-13', description: 'Workspace definition showing all Rust crates: server, db, executors, services, utils, deployment, remote, review' },
      { file: 'vibe-kanban/crates/server/src/main.rs', lines: '28-143', description: 'Main server startup: creates deployment, starts Axum server, handles graceful shutdown' },
      { file: 'vibe-kanban/crates/server/src/routes/mod.rs', lines: '29-57', description: 'API router setup with all route modules: projects, tasks, sessions, containers, etc.' },
      { file: 'vibe-kanban/crates/server/src/mcp/task_server.rs', lines: '1-200', description: 'MCP server implementation with tool definitions for project/task management' },
      { file: 'vibe-kanban/crates/db/src/models/', lines: '-', description: 'Database models: workspace.rs, session.rs, task.rs, project.rs define the data structures' },
      { file: 'vibe-kanban/crates/executors/src/executors/mod.rs', lines: '90-100', description: 'CodingAgent enum listing all supported agents: ClaudeCode, Amp, Gemini, Codex, etc.' },
      { file: 'vibe-kanban/frontend/package.json', lines: '1-50', description: 'Frontend dependencies: React, Vite, TailwindCSS, TanStack Query, Zustand, React Router' },
    ],
  },
  {
    id: 'web-agent-mcp-investigation',
    title: 'Web Agent MCP Investigation - Why Web Jarvis Cannot Dispatch Sub-Agents',
    date: '2026-01-23',
    agent: 'Nova',
    summary: 'ROOT CAUSE FOUND: Web Jarvis on Fly.io cannot dispatch sub-agents because the .mcp.json file is MISSING from /data/app/. Claude Code loads MCP server configs from two locations: ~/.claude.json (user-level) and .mcp.json (project-level). The Fly.io setup creates ~/.claude.json with MCP config in start.sh, BUT Claude Code overwrites this file with its own format, losing the mcpServers configuration. The solution is to add a persistent .mcp.json file to /data/app/ that defines the vibe_kanban MCP server.',
    findings: [
      'DISCOVERY 1: The .claude.json on Fly.io (/data/.claude.json since HOME=/data) exists but does NOT contain the mcpServers configuration. Claude Code has overwritten the initial config from start.sh with its own cached stats and feature flags.',
      'DISCOVERY 2: start.sh attempts to create ~/.claude.json with MCP config (lines 21-41), but only IF the file does not exist. Since Claude Code creates/modifies this file on first run, the MCP config gets lost.',
      'DISCOVERY 3: NO .mcp.json file exists in /data/app/ on Fly.io. This is the project-scoped MCP config file that Claude Code reads.',
      'DISCOVERY 4: Local Jarvis works because: (1) ~/.claude.json has mcpServers.vibe_kanban at the root level, and (2) the jarvis repo has .mcp.json with vibe_kanban config pointing to localhost:3102.',
      'DISCOVERY 5: Claude Code MCP config hierarchy has THREE scopes: Local (project-specific in ~/.claude.json), Project (shared in .mcp.json at repo root), User (global in ~/.claude.json). All three are read at session start.',
      'DISCOVERY 6: The VK backend on Fly.io runs on port 3100 (see Dockerfile line 101: PORT=3100). The MCP server should connect to http://localhost:3100 inside the container.',
      'DISCOVERY 7: vibe-kanban NPM package is installed globally in the container (Dockerfile line 80: npm install -g vibe-kanban). The MCP server command npx -y vibe-kanban --mcp should work.',
      'DISCOVERY 8: The VK MCP server is NOT a background process. It is spawned by Claude Code on-demand when a session starts, based on the mcpServers config in either ~/.claude.json or .mcp.json.',
      'ROOT CAUSE: Web agents cannot dispatch sub-agents because they have no MCP tools available. No MCP tools = no mcp__vibe_kanban__* functions.',
      'SOLUTION: Add .mcp.json to /data/app/ on Fly.io with the vibe_kanban MCP server config pointing to http://localhost:3100. This can be done via: (1) fly sftp to upload the file, (2) add it to the my-jarvis-app repo and redeploy, or (3) create it in start.sh before Vite starts.',
    ],
    codeRefs: [
      { file: 'my-jarvis-agent-vk/start.sh', lines: '21-41', description: 'Creates ~/.claude.json with MCP config only if file does not exist - but Claude Code overwrites it' },
      { file: 'my-jarvis-agent-vk/Dockerfile', lines: '74', description: 'ENV HOME=/data - makes ~/.claude.json actually /data/.claude.json' },
      { file: 'my-jarvis-agent-vk/Dockerfile', lines: '80', description: 'npm install -g vibe-kanban - installs VK MCP globally' },
      { file: 'my-jarvis-agent-vk/Dockerfile', lines: '100-101', description: 'PORT=3100 - VK backend runs on this port' },
      { file: 'jarvis/.mcp.json', lines: '2-9', description: 'Local .mcp.json shows correct vibe_kanban config structure with VK_API_BASE_URL env var' },
    ],
  },
  {
    id: 'mcp-architecture-comparison',
    title: 'MCP Architecture Comparison: Filesystem Config vs Backend-Embedded',
    date: '2026-01-23',
    agent: 'Nova',
    summary: 'CRITICAL FINDING: my-jarvis-agent and my-jarvis-agent-vk use FUNDAMENTALLY DIFFERENT MCP architectures. The original my-jarvis-agent uses Strategy B (Backend-Embedded) - MCP servers are created IN-PROCESS using @anthropic-ai/claude-agent-sdk createSdkMcpServer() and passed directly to the query() function. The VK-based my-jarvis-agent-vk uses Strategy A (Filesystem Config) - MCP servers are defined in JSON config files read by Claude Code CLI. The previous investigation correctly identified the filesystem approach for VK. Voice MCP was NEVER a separate file - it was always backend logic.',
    findings: [
      'STRATEGY A (Filesystem Config - used by my-jarvis-agent-vk): MCP servers defined in .claude.json or .mcp.json. Claude Code CLI reads these files at startup. Config specifies "command" and "args" for subprocess MCP servers, or "type":"http" for remote servers.',
      'STRATEGY B (Backend-Embedded - used by my-jarvis-agent): MCP servers created in TypeScript using createSdkMcpServer() from @anthropic-ai/claude-agent-sdk. Servers passed directly to query() options as mcpServers object. No filesystem config needed.',
      'MY-JARVIS-AGENT COMPOSIO IMPLEMENTATION: Uses createSdkMcpServer() in lib/claude-webui-server/services/composio-triggers.ts. The MCP server is a JavaScript object with tools defined using tool() function and zod schemas. Passed to query() at chat time.',
      'MY-JARVIS-AGENT SUPABASE IMPLEMENTATION: Same pattern - createSdkMcpServer() in lib/claude-webui-server/services/supabase-triggers.ts. Both Composio and Supabase MCP servers are combined in mcpServers object passed to query() in chat.ts.',
      'VOICE MCP WAS NEVER A FILE: Voice generation in my-jarvis-agent is NOT an MCP server at all. It is backend logic in voiceGenerator.ts called directly in the chat handler. The user was mistaken about "voice MCP in the user folder."',
      'JARVIS-TOOLS MCP IN .CLAUDE.JSON: The .claude.json in my-jarvis-agent does reference a jarvis-mcp-server.js, but this is a DIFFERENT use case - it is for tools used BY Claude Code when running in the container, not for the web agent dispatch.',
      'MY-JARVIS-AGENT-VK USES DIFFERENT ARCHITECTURE: VK is a Rust backend that spawns Claude Code CLI as subprocess. It cannot use the claude-agent-sdk approach because it is not a Node.js/TypeScript process calling query().',
      'VK MCP CONFIG SOURCES: VK reads default_mcp.json (compiled into binary via include_str!) which defines vibe_kanban, context7, playwright, exa, and chrome_devtools. These are STDIO/HTTP MCP servers spawned as subprocesses.',
      'VK START.SH CREATES .CLAUDE.JSON: The start.sh script creates ~/.claude.json with mcpServers.vibe_kanban config. But Claude Code can overwrite this file, losing the MCP config.',
      'THE TWO APPROACHES ARE COMPLEMENTARY: Strategy A is for CLI-based agents (Claude Code spawned as subprocess). Strategy B is for SDK-based agents (direct API calls with claude-agent-sdk). VK spawns CLI, my-jarvis-agent uses SDK.',
      'PREVIOUS INVESTIGATION WAS CORRECT FOR VK: Adding .mcp.json to /data/app IS the right solution for my-jarvis-agent-vk because VK runs Claude Code CLI, which reads filesystem configs.',
      'FOR CUSTOM MCP SERVERS IN VK: Options are (1) Add to default_mcp.json and rebuild, (2) Add to .claude.json/.mcp.json in workspace, (3) Create HTTP MCP server and add URL to config.',
      'KEY INSIGHT: The confusion arose because there are TWO different products (my-jarvis-agent vs my-jarvis-agent-vk) using TWO different approaches. The original my-jarvis-agent bypasses the CLI entirely.',
    ],
    codeRefs: [
      { file: 'my-jarvis-agent/lib/claude-webui-server/services/composio-triggers.ts', lines: '1-10', description: 'Backend-embedded MCP: createSdkMcpServer() creates MCP server in-process' },
      { file: 'my-jarvis-agent/lib/claude-webui-server/services/supabase-triggers.ts', lines: '1-10', description: 'Backend-embedded MCP: Same pattern for Supabase trigger storage' },
      { file: 'my-jarvis-agent/lib/claude-webui-server/handlers/chat.ts', lines: '104-146', description: 'mcpServers object built with composio, composioTriggers, supabaseTriggers and passed to query()' },
      { file: 'my-jarvis-agent/.claude.json', lines: '1-27', description: 'Filesystem config for jarvis-tools MCP server (different use case - for Claude Code in container)' },
      { file: 'my-jarvis-agent-vk/crates/executors/default_mcp.json', lines: '1-72', description: 'VK default MCP servers: vibe_kanban, context7, playwright, exa, chrome_devtools' },
      { file: 'my-jarvis-agent-vk/crates/executors/src/mcp_config.rs', lines: '14-17', description: 'VK loads default_mcp.json via include_str! and PRECONFIGURED_MCP_SERVERS LazyLock' },
      { file: 'my-jarvis-agent-vk/start.sh', lines: '21-41', description: 'Creates ~/.claude.json with vibe_kanban MCP config on startup' },
      { file: 'my-jarvis-agent-vk/crates/executors/src/executors/claude.rs', lines: '211-212', description: 'default_mcp_config_path returns ~/.claude.json - used for filesystem config' },
    ],
  },
];
// =============================================

// Document list component
function DocumentList({
  selectedDoc,
  onSelect
}: {
  selectedDoc: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-1 p-4">
      <div className="pt-4 pb-2 first:pt-0">
        <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
          Research Entries
        </span>
      </div>

      {researchEntries.length === 0 ? (
        <div className="px-3 py-4 text-sm text-[#6e7681] italic">
          No research yet. Dispatch Atlas to investigate something.
        </div>
      ) : (
        researchEntries.map((entry) => {
          const isSelected = selectedDoc === entry.id;
          return (
            <button
              key={entry.id}
              onClick={() => onSelect(entry.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                isSelected
                  ? "bg-[#1e1e1e] border border-[#333]"
                  : "hover:bg-[#1e1e1e]/50"
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: isSelected ? "#60a5fa20" : "transparent" }}
              >
                <FileText
                  className="w-4 h-4"
                  style={{ color: isSelected ? "#60a5fa" : "#6e7681" }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm block truncate ${
                    isSelected ? "text-[#e6edf3] font-medium" : "text-[#8b949e]"
                  }`}
                >
                  {entry.title}
                </span>
                <span className="text-xs text-[#6e7681]">{entry.date} · {entry.agent}</span>
              </div>
            </button>
          );
        })
      )}
    </div>
  );
}

// Categorize findings by first word pattern (detect categories like "LICENSE:", "COMMERCIAL:", etc.)
function categorizeFinding(finding: string): { category: string; content: string; color: string } {
  const colonIndex = finding.indexOf(':');
  if (colonIndex > 0 && colonIndex < 40) {
    const potentialCategory = finding.substring(0, colonIndex).toUpperCase();
    // Skip if it looks like a file path or URL
    if (!potentialCategory.includes('/') && !potentialCategory.includes('.')) {
      const content = finding.substring(colonIndex + 1).trim();
      // Assign colors based on category patterns
      let color = '#8b949e';
      if (potentialCategory.includes('LICENSE') || potentialCategory.includes('CONFIRMED')) color = '#3fb950';
      else if (potentialCategory.includes('COMMERCIAL') || potentialCategory.includes('PERMITTED') || potentialCategory.includes('YES')) color = '#3fb950';
      else if (potentialCategory.includes('WHAT') || potentialCategory.includes('TECH') || potentialCategory.includes('PROBLEM')) color = '#60a5fa';
      else if (potentialCategory.includes('NO') || potentialCategory.includes('CRITICAL') || potentialCategory.includes('IMPORTANT')) color = '#f0883e';
      else if (potentialCategory.includes('PATENT') || potentialCategory.includes('LEGAL')) color = '#a78bfa';
      else if (potentialCategory.includes('ATTRIBUTION') || potentialCategory.includes('WHERE')) color = '#f472b6';
      else if (potentialCategory.includes('RULE') || potentialCategory.includes('BOTH')) color = '#58a6ff';
      else color = '#6e7681';

      return { category: potentialCategory, content, color };
    }
  }
  return { category: '', content: finding, color: '#8b949e' };
}

// Research entry detail view
function ResearchDetail({ entry }: { entry: typeof researchEntries[0] | null }) {
  if (!entry) {
    return (
      <div className="h-full flex items-center justify-center text-[#6e7681]">
        <div className="text-center">
          <Search className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p className="text-xl font-semibold text-[#e6edf3]">No research selected</p>
          <p className="text-sm mt-2">Select an entry from the sidebar or dispatch Atlas</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#60a5fa]/20 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-[#60a5fa]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="px-2.5 py-1 bg-[#3fb950]/20 text-[#3fb950] rounded-md text-sm font-medium">
                {entry.agent}
              </span>
              <span className="text-sm text-[#6e7681]">{entry.date}</span>
            </div>
            <h1 className="text-xl font-bold text-[#e6edf3]">{entry.title}</h1>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Summary</h2>
        </div>
        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
          <p className="text-sm text-[#e6edf3] leading-relaxed">{entry.summary}</p>
        </div>
      </section>

      {/* Key Findings Section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Key Findings</h2>
          <span className="ml-auto text-xs text-[#6e7681] bg-[#252525] px-2 py-1 rounded">
            {entry.findings.length} findings
          </span>
        </div>
        <div className="space-y-3">
          {entry.findings.map((finding, i) => {
            const { category, content, color } = categorizeFinding(finding);
            return (
              <div
                key={i}
                className="bg-[#252525] rounded-lg p-4 border-l-4"
                style={{ borderColor: color }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: `${color}20`, color }}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    {category && (
                      <span
                        className="text-xs font-semibold uppercase mb-1 block"
                        style={{ color }}
                      >
                        {category}
                      </span>
                    )}
                    <p className="text-sm text-[#e6edf3] leading-relaxed">{content}</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Code References Section */}
      {entry.codeRefs && entry.codeRefs.length > 0 && (
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Code References</h2>
            <span className="ml-auto text-xs text-[#6e7681] bg-[#252525] px-2 py-1 rounded">
              {entry.codeRefs.length} files
            </span>
          </div>
          <div className="grid gap-3">
            {entry.codeRefs.map((ref, i) => (
              <div
                key={i}
                className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#a78bfa]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center flex-shrink-0">
                    <FolderCode className="w-4 h-4 text-[#a78bfa]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-sm text-[#60a5fa] mb-1 break-all">
                      {ref.file}
                      <span className="text-[#f0883e]">:{ref.lines}</span>
                    </div>
                    <p className="text-sm text-[#8b949e]">{ref.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Research conducted by {entry.agent} agent • {entry.date}
      </div>
    </div>
  );
}

export default function ResearchPage() {
  const { fileListOpen, closeFileList } = useMobileNav();
  const [selectedDoc, setSelectedDoc] = useState<string>(researchEntries[0]?.id || "");

  const handleSelectDoc = (id: string) => {
    setSelectedDoc(id);
    closeFileList();
  };

  const selectedEntry = researchEntries.find(e => e.id === selectedDoc) || null;

  return (
    <div className="h-full flex">
      {/* Left Sidebar - hidden on mobile */}
      <div className="hidden md:block w-64 flex-shrink-0 bg-[#161616] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 mb-2">
          <div className="p-2 rounded-lg bg-[#60a5fa]/20 text-[#60a5fa]">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Research</h1>
            <p className="text-xs text-[#6e7681]">Agent investigations</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#121212]">
        <ResearchDetail entry={selectedEntry} />
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Research Entries">
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
