"use client";

import { useState } from "react";
import {
  Server,
  Database,
  Layers,
  GitBranch,
  Code,
  Globe,
  ArrowRight,
  Box,
  Cpu,
  Play,
  MessageSquare,
  Users,
  FileCode,
  Zap,
  Clock,
  Layout,
  Bot,
  Shield,
  Key,
  Eye,
  RefreshCw,
  Cloud,
  Monitor,
  Workflow,
  CheckCircle,
  Settings,
  ArrowDown,
  AlertTriangle,
} from "lucide-react";

type ViewId =
  | "overview"
  | "decisions"
  | "vk-foundation"
  | "chat-interface"
  | "agents"
  | "react-preview"
  | "multi-tenant"
  | "auth"
  | "roadmap"
  | "jarvis-on-main";

// Core concept points
const coreConceptPoints = [
  {
    title: "VK Foundation",
    description: "Built on Vibe Kanban's proven session, workspace, and executor architecture",
    icon: Layers,
    color: "#f0883e",
  },
  {
    title: "Chat-Centric UI",
    description: "Single Jarvis chat interface replaces kanban board focus",
    icon: MessageSquare,
    color: "#58a6ff",
  },
  {
    title: "Parallel Agents",
    description: "Multiple coding agents run simultaneously, visible in side panels",
    icon: Bot,
    color: "#3fb950",
  },
  {
    title: "Live React Preview",
    description: "Dynamic React app rendering with Vite hot reload",
    icon: Monitor,
    color: "#a78bfa",
  },
  {
    title: "Multi-Tenant Auth",
    description: "Supabase authentication with user isolation via user_id",
    icon: Shield,
    color: "#f85149",
  },
];

// VK inheritance table
const vkInheritance = {
  keep: [
    { item: "Database Schema", detail: "tasks, workspaces, sessions, execution_processes" },
    { item: "Executor System", detail: "Claude Code, Codex, Gemini, Cursor, etc." },
    { item: "Container Management", detail: "Docker orchestration for agent isolation" },
    { item: "Real-time Streaming", detail: "WebSocket event system" },
    { item: "Git Operations", detail: "Branch management, diff streaming" },
    { item: "Log Processing", detail: "Normalized log parsing and streaming" },
  ],
  modify: [
    { item: "UI Layout", from: "Kanban board", to: "Chat-centric interface" },
    { item: "Auth", from: "Local-only", to: "Supabase multi-tenant" },
    { item: "User Model", from: "Single user", to: "User isolation via user_id" },
    { item: "Navigation", from: "Task-based", to: "Conversation-based" },
    { item: "Preview", from: "File tree + code", to: "Live React app" },
  ],
};

// VK to Jarvis concept mapping
const conceptMapping = [
  { vk: "Project", jarvis: "User Account", color: "#58a6ff" },
  { vk: "Task", jarvis: "Conversation", color: "#3fb950" },
  { vk: "Workspace", jarvis: "Agent Context", color: "#a78bfa" },
  { vk: "Session", jarvis: "Agent Dispatch", color: "#f0883e" },
  { vk: "Execution Process", jarvis: "Agent Action", color: "#f85149" },
];

// Task status mapping
const statusMapping = [
  { status: "todo", meaning: "Draft conversation (not started)", color: "#6e7681" },
  { status: "inprogress", meaning: "Active conversation with running agents", color: "#58a6ff" },
  { status: "inreview", meaning: "Waiting for user review", color: "#f0883e" },
  { status: "done", meaning: "Completed conversation", color: "#3fb950" },
  { status: "cancelled", meaning: "Abandoned/deleted conversation", color: "#f85149" },
];

// Database tables from VK
const vkTables = [
  { name: "projects", purpose: "Top-level grouping", key: "user_id (NEW)", color: "#58a6ff" },
  { name: "tasks", purpose: "Conversations/tickets", key: "project_id", color: "#3fb950" },
  { name: "workspaces", purpose: "Agent execution context", key: "task_id", color: "#a78bfa" },
  { name: "sessions", purpose: "Agent conversation thread", key: "workspace_id", color: "#f0883e" },
  { name: "execution_processes", purpose: "Individual agent runs", key: "session_id", color: "#f85149" },
];

// Executor types
const executors = [
  { name: "Claude Code", key: "CLAUDE_CODE", status: "Primary", color: "#f0883e" },
  { name: "Codex", key: "CODEX", status: "Supported", color: "#3fb950" },
  { name: "Gemini", key: "GEMINI", status: "Supported", color: "#58a6ff" },
  { name: "Cursor", key: "CURSOR_AGENT", status: "Supported", color: "#a78bfa" },
  { name: "Opencode", key: "OPENCODE", status: "Supported", color: "#6e7681" },
];

// React preview options
const previewOptions = [
  {
    name: "Vite Dev Server",
    recommended: true,
    pros: ["Fastest hot reload (<100ms)", "Full React features", "Standard dev experience"],
    cons: ["Requires Node.js alongside Rust", "Memory overhead per user"],
    color: "#3fb950",
  },
  {
    name: "In-Browser (Sandpack)",
    recommended: false,
    pros: ["No server-side process", "Works in any browser", "Battle-tested"],
    cons: ["Limited to ~5000 files", "No Node.js APIs", "Slower initial load"],
    color: "#58a6ff",
  },
  {
    name: "iframe + Hot Reload",
    recommended: false,
    pros: ["Complete isolation", "Full React support", "Easy to implement"],
    cons: ["Cross-origin restrictions", "Auth complexity", "More resources"],
    color: "#a78bfa",
  },
];

// Auth flow steps
const authFlow = [
  { step: 1, title: "User Login", detail: "Supabase Auth (Google, GitHub, Magic Link)", color: "#58a6ff" },
  { step: 2, title: "JWT Returned", detail: "Frontend stores token, sets auth header", color: "#3fb950" },
  { step: 3, title: "API Calls", detail: "Authorization: Bearer <jwt>", color: "#a78bfa" },
  { step: 4, title: "Backend Validates", detail: "Rust validates JWT, extracts user_id", color: "#f0883e" },
  { step: 5, title: "Filter by User", detail: "All queries include WHERE user_id = $1", color: "#f85149" },
];

// Implementation phases
const roadmapPhases = [
  {
    phase: "Phase 1",
    title: "Core Chat + Auth",
    duration: "Week 1-2",
    tasks: [
      "Fork VK frontend, restructure to chat-centric layout",
      "Add Supabase auth to React frontend",
      "Add user_id column to projects table",
      "Create auth middleware for Rust backend",
      "Deploy frontend to Vercel, backend to Fly.io",
    ],
    deliverable: "Users can log in and have basic conversation with Jarvis",
    color: "#58a6ff",
  },
  {
    phase: "Phase 2",
    title: "Agent Panels",
    duration: "Week 3-4",
    tasks: [
      "Create ActiveAgentsPanel component",
      "Modify WorkspacesLayout for chat + agents",
      "Implement agent status streaming",
      "Add agent dispatch UI from Jarvis chat",
      "Implement conversation history sidebar",
    ],
    deliverable: "Users can dispatch multiple agents and see their progress",
    color: "#3fb950",
  },
  {
    phase: "Phase 3",
    title: "Dynamic React Rendering",
    duration: "Week 5-6",
    tasks: [
      "Set up Vite preview server management",
      "Create PreviewContainer component with iframe",
      "Implement file change → preview refresh pipeline",
      "Add component list derived from workspace",
      "Implement workspace isolation for previews",
    ],
    deliverable: "Users see React app update live as agents make changes",
    color: "#a78bfa",
  },
  {
    phase: "Phase 4",
    title: "Multi-Tenant Production",
    duration: "Week 7-8",
    tasks: [
      "Load testing and optimization",
      "Workspace cleanup automation",
      "Rate limiting and usage quotas",
      "Billing integration (Stripe)",
      "Monitoring and alerting",
    ],
    deliverable: "Production launch with paying users",
    color: "#f0883e",
  },
];

// Critical Architecture Decisions (from design discussions)
const criticalDecisions = [
  {
    title: "Deployment Split for Cost",
    description: "DO NOT bundle React and Rust together. Keep separate so agent machines can auto-sleep.",
    details: [
      "React frontend → Vercel (static files, CDN, always on, cheap)",
      "Rust backend → Fly.io (can auto-sleep after 5 min inactivity)",
      "Machine wakes on WebSocket connection attempt",
    ],
    color: "#3fb950",
    icon: Cloud,
  },
  {
    title: "WebSocket Bypass",
    description: "WebSockets bypass Vercel entirely - connect directly to Fly.io.",
    details: [
      "Vercel serves static React files (HTML, CSS, JS)",
      "React app connects WebSocket directly to Fly.io backend",
      "Vercel has timeout limits that don't work for long agent sessions",
    ],
    color: "#58a6ff",
    icon: Zap,
  },
  {
    title: "Keep SQLite Local (Simple)",
    description: "VK's SQLite stays with the agent machine. No external database needed.",
    details: [
      "VK operational data (projects, tasks, sessions) → Local SQLite on persistent volume",
      "Claude's conversation memory → Same persistent volume",
      "User's My Jarvis App content → Persistent volume + periodic Git backup",
      "Add Supabase later ONLY if we need cross-user admin/billing visibility",
    ],
    color: "#a78bfa",
    icon: Database,
  },
  {
    title: "Git for User Content Backup",
    description: "My Jarvis App files live on persistent volume, Git is just for backup.",
    details: [
      "Jarvis commits and pushes periodically to private Git repo",
      "If machine dies, restore from Git",
      "Day-to-day operation runs from persistent volume",
    ],
    color: "#f0883e",
    icon: GitBranch,
  },
  {
    title: "Multi-Tenancy via Top-Level Tables",
    description: "Add user_id only to top-level tables, everything else inherits via foreign keys.",
    details: [
      "projects (user_id) → tasks (project_id) → workspaces (task_id) → sessions",
      "One shared Postgres in Supabase",
      "All queries filter by user_id at project level",
    ],
    color: "#f85149",
    icon: Users,
  },
];

// VK file references
const vkFileRefs = [
  { feature: "Session Management", path: "crates/db/src/models/session.rs", funcs: "find_by_workspace_id, create" },
  { feature: "Workspace Management", path: "crates/db/src/models/workspace.rs", funcs: "load_context, create, find_by_id_with_status" },
  { feature: "Task CRUD", path: "crates/db/src/models/task.rs", funcs: "find_by_project_id_with_attempt_status, create" },
  { feature: "Follow-up API", path: "crates/server/src/routes/sessions/mod.rs", funcs: "follow_up (line 100)" },
  { feature: "Executor System", path: "crates/executors/src/executors/mod.rs", funcs: "CodingAgent enum, StandardCodingAgentExecutor" },
  { feature: "Claude Executor", path: "crates/executors/src/executors/claude.rs", funcs: "spawn, spawn_follow_up" },
  { feature: "Chat Components", path: "frontend/src/components/ui-new/primitives/conversation/", funcs: "ChatUserMessage, ChatAssistantMessage" },
  { feature: "Layout", path: "frontend/src/components/ui-new/containers/WorkspacesLayout.tsx", funcs: "Main layout component" },
];

// ========== JARVIS ON MAIN DATA ==========

// Research summary based on deep dive into VK codebase (Jan 2026)
const researchSummary = {
  title: "VK Deep Dive: Running Jarvis on Main Branch",
  subtitle: "Comprehensive analysis of VK source code to understand worktree creation and how to bypass it",
  keyInsight: "The container_ref field is just a path string - VK doesn't actually care if it's a worktree or the main repo",
  verdict: "FEASIBLE with minimal changes",
  confidenceScore: "8/10",
};

// Key code locations for Jarvis on Main modification
const jarvisOnMainCodeLocations = [
  {
    file: "crates/local-deployment/src/container.rs",
    component: "LocalContainerService",
    purpose: "The heart of workspace orchestration. The create() method calls WorkspaceManager::create_workspace() which creates worktrees.",
    keyFunctions: ["create() (line 912)", "workspace_to_current_dir() (line 908)", "ensure_container_exists() (line 979)", "start_execution_inner() (line 1049)"],
    changes: "Add conditional: if workspace.skip_worktree, return main repo path directly instead of calling WorkspaceManager::create_workspace()",
    priority: "CRITICAL",
    color: "#f85149",
    lineNumbers: { create: 912, workspaceToDir: 908, ensure: 979, startExec: 1049 },
  },
  {
    file: "crates/services/src/services/workspace_manager.rs",
    component: "WorkspaceManager",
    purpose: "Creates the container directory with worktrees for all project repos. Calls WorktreeManager for each repo.",
    keyFunctions: ["create_workspace() (line 59)", "ensure_workspace_exists() (line 141)", "cleanup_workspace() (line 177)"],
    changes: "Add skip_worktree parameter. If true, return main repo paths without creating worktrees. Handle cleanup gracefully when no worktree exists.",
    priority: "HIGH",
    color: "#f0883e",
    lineNumbers: { create: 59, ensure: 141, cleanup: 177 },
  },
  {
    file: "crates/services/src/services/worktree_manager.rs",
    component: "WorktreeManager",
    purpose: "Low-level git worktree operations. Uses thread-safe locking to prevent race conditions. This is where actual git worktree add runs.",
    keyFunctions: ["create_worktree() (line 58)", "ensure_worktree_exists() (line 90)", "comprehensive_worktree_cleanup() (line 224)", "cleanup_worktree() (line 419)"],
    changes: "No changes needed here - we skip this layer entirely when running on main",
    priority: "NONE",
    color: "#3fb950",
    lineNumbers: { create: 58, ensure: 90, cleanup: 224 },
  },
  {
    file: "crates/server/src/routes/task_attempts.rs",
    component: "create_task_attempt API",
    purpose: "REST endpoint that creates workspaces. Generates branch name from workspace ID + task title via git_branch_from_workspace().",
    keyFunctions: ["create_task_attempt() (line 163)", "git_branch_from_workspace()"],
    changes: "Accept skip_worktree parameter in request body. Pass it to Workspace::create(). If true, set branch='main' instead of generated name.",
    priority: "HIGH",
    color: "#f0883e",
  },
  {
    file: "crates/db/src/models/workspace.rs",
    component: "Workspace model",
    purpose: "SQLite model. container_ref stores the path where agent runs. branch stores git branch name.",
    keyFunctions: ["create() (line 374)", "update_container_ref() (line 224)", "clear_container_ref() (line 241)"],
    changes: "No schema change needed! container_ref can already store any path. Just set it to main repo path instead of worktree path.",
    priority: "MEDIUM",
    color: "#58a6ff",
    lineNumbers: { create: 374, updateRef: 224 },
  },
  {
    file: "crates/executors/src/executors/claude.rs",
    component: "ClaudeCode Executor",
    purpose: "Spawns Claude Code process. Receives current_dir from container service and passes to Command::current_dir().",
    keyFunctions: ["spawn() (line 166)", "spawn_follow_up() (line 178)", "spawn_internal() (line 234)"],
    changes: "NONE - This layer is path-agnostic. It just runs the agent in whatever directory it receives.",
    priority: "NONE",
    color: "#3fb950",
    lineNumbers: { spawn: 166, followUp: 178, internal: 234 },
  },
  {
    file: "crates/executors/src/actions/coding_agent_initial.rs",
    component: "CodingAgentInitialRequest",
    purpose: "Wraps the initial agent request. Has effective_dir() that can prepend agent_working_dir to current_dir.",
    keyFunctions: ["effective_dir() (line 33)", "spawn() (line 43)"],
    changes: "NONE - Already supports custom working directory via agent_working_dir field.",
    priority: "NONE",
    color: "#3fb950",
    lineNumbers: { effectiveDir: 33, spawn: 43 },
  },
];

// Worktree creation flow - traced through VK source code (Jan 2026)
const worktreeCreationFlow = [
  { step: 1, action: "POST /api/task_attempts", file: "task_attempts.rs:163", detail: "API endpoint receives request, generates branch name via git_branch_from_workspace()" },
  { step: 2, action: "Workspace::create()", file: "workspace.rs:374", detail: "Inserts DB row with branch name, container_ref=NULL initially" },
  { step: 3, action: "deployment.container().start_workspace()", file: "task_attempts.rs:195", detail: "Triggers workspace/container creation flow" },
  { step: 4, action: "LocalContainerService::create()", file: "container.rs:912", detail: "Heart of workspace creation - calls WorkspaceManager" },
  { step: 5, action: "WorkspaceManager::create_workspace()", file: "workspace_manager.rs:59", detail: "Creates workspace dir, calls WorktreeManager for each repo" },
  { step: 6, action: "WorktreeManager::create_worktree()", file: "worktree_manager.rs:58", detail: "Runs 'git worktree add' with thread-safe locking" },
  { step: 7, action: "workspace.update_container_ref()", file: "workspace.rs:224", detail: "Stores worktree path in database - THIS IS THE KEY POINT" },
  { step: 8, action: "spawn() with current_dir", file: "claude.rs:166", detail: "Executor uses container_ref as Command::current_dir() - path-agnostic" },
];

// Risks and mitigations
const jarvisOnMainRisks = [
  {
    risk: "Git conflicts from parallel agents",
    severity: "HIGH",
    description: "Multiple agents working on main could create conflicting commits",
    mitigation: "Only one Jarvis session active at a time, or use git stash between operations",
    color: "#f85149",
  },
  {
    risk: "No rollback isolation",
    severity: "MEDIUM",
    description: "Bad agent changes directly affect main branch - can't just delete worktree",
    mitigation: "Implement soft rollback via git reset --hard HEAD~N or manual review before commit",
    color: "#f0883e",
  },
  {
    risk: "VK UI expects worktrees",
    severity: "MEDIUM",
    description: "VK frontend may show worktree-specific information (branch badges, etc.)",
    mitigation: "Set branch='main' in workspace - UI will adapt",
    color: "#f0883e",
  },
  {
    risk: "Cleanup logic may break",
    severity: "LOW",
    description: "cleanup_workspace() tries to remove worktree that doesn't exist",
    mitigation: "Add null check - if no worktree was created, skip worktree removal",
    color: "#58a6ff",
  },
  {
    risk: "ensure_workspace_exists fails",
    severity: "LOW",
    description: "Function checks if worktree exists, may try to recreate it",
    mitigation: "Check if container_ref is main repo path, skip worktree verification",
    color: "#58a6ff",
  },
];

// Implementation steps
const jarvisOnMainSteps = [
  {
    step: 1,
    title: "Add skip_worktree flag to CreateWorkspace",
    file: "workspace.rs",
    code: `pub struct CreateWorkspace {
  pub branch: String,
  pub agent_working_dir: Option<String>,
  pub skip_worktree: Option<bool>,  // NEW
}`,
    color: "#58a6ff",
  },
  {
    step: 2,
    title: "Modify WorkspaceManager::create_workspace",
    file: "workspace_manager.rs",
    code: `pub async fn create_workspace(..., skip_worktree: bool) {
  if skip_worktree {
    // Return main repo path directly
    return Ok(CreatedWorkspace {
      path: main_repo_path,
      branch: "main".to_string(),
    });
  }
  // Existing worktree creation logic
  ...
}`,
    color: "#3fb950",
  },
  {
    step: 3,
    title: "Update LocalContainerService::create",
    file: "container.rs",
    code: `async fn create(&self, workspace: &Workspace) -> Result<ContainerRef> {
  let skip = workspace.skip_worktree.unwrap_or(false);

  if skip {
    // Just return main repo path
    let main_path = self.main_repo_path();
    Ok(ContainerRef(main_path.to_string()))
  } else {
    // Existing worktree logic
    WorkspaceManager::create_workspace(...)
  }
}`,
    color: "#a78bfa",
  },
  {
    step: 4,
    title: "Add skip logic to cleanup_workspace",
    file: "workspace_manager.rs",
    code: `pub async fn cleanup_workspace(workspace: &Workspace) {
  // Skip cleanup if no worktree was created
  if workspace.container_ref == Some(main_repo_path) {
    return Ok(()); // Nothing to clean up
  }
  // Existing worktree removal logic
  ...
}`,
    color: "#f0883e",
  },
  {
    step: 5,
    title: "Update MCP/API to pass flag",
    file: "task_attempts.rs",
    code: `// In create_task_attempt
let workspace = Workspace::create(
  pool,
  &CreateWorkspace {
    branch: if skip_worktree { "main" } else { git_branch_name },
    skip_worktree: Some(request.skip_worktree),
    ...
  },
  ...
).await?;`,
    color: "#f85149",
  },
];

// Safety assessment
const safetyAssessment = {
  verdict: "FEASIBLE - CHANGES ARE LOCALIZED",
  score: "8/10",
  conditions: [
    "Only one Jarvis session active at a time (prevents git conflicts)",
    "Implement pre-commit review for agent changes",
    "Add emergency rollback command (git reset --hard)",
    "Test thoroughly in development before production",
  ],
  benefits: [
    "No worktree overhead - faster session startup (~5 seconds saved)",
    "Direct changes to main - no merge step needed",
    "Simpler mental model for Direct Mode operations",
    "Reduced disk space (no duplicate repo copies)",
    "Executor layer requires ZERO changes - completely path-agnostic",
  ],
  keyFinding: "container_ref is just a path string - VK doesn't validate if it's a worktree or main repo",
};

export default function MyJarvisOnVK() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "decisions" as ViewId, label: "Key Decisions", icon: AlertTriangle },
    { id: "vk-foundation" as ViewId, label: "VK Foundation", icon: Box },
    { id: "chat-interface" as ViewId, label: "Chat Interface", icon: MessageSquare },
    { id: "agents" as ViewId, label: "Agents", icon: Bot },
    { id: "react-preview" as ViewId, label: "React Preview", icon: Monitor },
    { id: "multi-tenant" as ViewId, label: "Multi-Tenant", icon: Users },
    { id: "auth" as ViewId, label: "Auth", icon: Shield },
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Workflow },
    { id: "jarvis-on-main" as ViewId, label: "Jarvis on Main", icon: GitBranch },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">My Jarvis on Vibe Kanban</h1>
              <p className="text-sm text-[#6e7681]">Architecture for rebuilding My Jarvis using VK as foundation</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            VK + React + Supabase
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Minimal changes to VK&apos;s codebase - inherit architecture, layer Jarvis identity on top&quot;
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
            {/* Core Concepts */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Concepts</h2>
              <div className="grid grid-cols-5 gap-4">
                {coreConceptPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 text-center"
                      style={{ borderColor: point.color }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                        style={{ backgroundColor: `${point.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: point.color }} />
                      </div>
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{point.title}</h3>
                      <p className="text-xs text-[#6e7681]">{point.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* High-Level Architecture */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Users</div>
                  <div className="text-xs text-[#6e7681]">Browser</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-28">
                  <Layout className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Vercel</div>
                  <div className="text-xs text-[#6e7681]">React SPA</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-28">
                  <Shield className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Supabase</div>
                  <div className="text-xs text-[#6e7681]">Auth</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-28">
                  <Cloud className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Fly.io</div>
                  <div className="text-xs text-[#6e7681]">Rust + Axum</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-28">
                  <Bot className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Agents</div>
                  <div className="text-xs text-[#6e7681]">Claude/Codex</div>
                </div>
              </div>
            </section>

            {/* The Equation */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">The Formula</h2>
              <div className="flex items-center justify-center gap-4 text-lg">
                <span className="bg-[#f0883e]/10 text-[#f0883e] px-4 py-2 rounded-lg font-mono">Vibe Kanban</span>
                <span className="text-[#6e7681]">+</span>
                <span className="bg-[#58a6ff]/10 text-[#58a6ff] px-4 py-2 rounded-lg font-mono">Chat UI</span>
                <span className="text-[#6e7681]">+</span>
                <span className="bg-[#a78bfa]/10 text-[#a78bfa] px-4 py-2 rounded-lg font-mono">React Preview</span>
                <span className="text-[#6e7681]">+</span>
                <span className="bg-[#3fb950]/10 text-[#3fb950] px-4 py-2 rounded-lg font-mono">Multi-Tenant</span>
                <span className="text-[#6e7681]">=</span>
                <span className="bg-[#f85149]/10 text-[#f85149] px-4 py-2 rounded-lg font-mono font-bold">My Jarvis</span>
              </div>
            </section>
          </div>
        )}

        {/* Key Decisions View */}
        {activeView === "decisions" && (
          <div className="space-y-6">
            {/* Decisions Grid */}
            <div className="space-y-4">
              {criticalDecisions.map((decision) => {
                const Icon = decision.icon;
                return (
                  <section
                    key={decision.title}
                    className="bg-[#1e1e1e] rounded-xl p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="p-3 rounded-lg flex-shrink-0"
                        style={{ backgroundColor: `${decision.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: decision.color }} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2" style={{ color: decision.color }}>
                          {decision.title}
                        </h3>
                        <p className="text-sm text-[#e6edf3] mb-4">{decision.description}</p>
                        <div className="space-y-2">
                          {decision.details.map((detail, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-[#8b949e]">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Architecture Diagram */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Deployment Architecture</h2>
              <div className="flex items-center justify-center gap-4 text-center">
                <div className="bg-[#3fb950]/10 rounded-lg p-4 w-32">
                  <Globe className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950] font-medium">Vercel</div>
                  <div className="text-xs text-[#6e7681]">React (static)</div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <span className="text-xs text-[#6e7681]">HTTPS</span>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 w-32">
                  <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Browser</div>
                  <div className="text-xs text-[#6e7681]">User</div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <span className="text-xs text-[#58a6ff]">WebSocket</span>
                </div>
                <div className="bg-[#58a6ff]/10 rounded-lg p-4 w-32">
                  <Server className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff] font-medium">Fly.io</div>
                  <div className="text-xs text-[#6e7681]">Rust (sleeps)</div>
                </div>
              </div>
              <p className="text-xs text-[#6e7681] text-center mt-4">
                WebSockets bypass Vercel → connect directly to Fly.io
              </p>
            </section>

            {/* Data Flow */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Data Storage Summary</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">VK Metadata</h3>
                  <p className="text-xs text-[#8b949e] mb-2">Projects, tasks, sessions</p>
                  <div className="text-xs text-[#6e7681]">→ Supabase Postgres</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Claude Memory</h3>
                  <p className="text-xs text-[#8b949e] mb-2">Conversation history</p>
                  <div className="text-xs text-[#6e7681]">→ Persistent Volume</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">User Content</h3>
                  <p className="text-xs text-[#8b949e] mb-2">My Jarvis App files</p>
                  <div className="text-xs text-[#6e7681]">→ Volume + Git backup</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VK Foundation View */}
        {activeView === "vk-foundation" && (
          <div className="space-y-6">
            {/* What We Keep */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What We Keep Unchanged</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                VK&apos;s core architecture is battle-tested. We inherit these systems directly.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {vkInheritance.keep.map((item) => (
                  <div key={item.item} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                    <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                    <div>
                      <span className="text-sm text-[#e6edf3]">{item.item}</span>
                      <span className="text-xs text-[#6e7681] ml-2">({item.detail})</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* What We Modify */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">What We Modify</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Minimal changes to transform VK into My Jarvis.
              </p>
              <div className="space-y-3">
                {vkInheritance.modify.map((item) => (
                  <div key={item.item} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
                    <div className="w-32 text-sm font-medium text-[#f0883e]">{item.item}</div>
                    <div className="flex-1 flex items-center gap-3">
                      <span className="text-sm text-[#6e7681] bg-[#1e1e1e] px-3 py-1 rounded">{item.from}</span>
                      <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                      <span className="text-sm text-[#e6edf3] bg-[#3fb950]/20 px-3 py-1 rounded">{item.to}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Database Tables */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK Database Schema</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                We use VK&apos;s existing tables, adding user_id for multi-tenant isolation.
              </p>
              <div className="flex items-center justify-center gap-2 mb-6">
                {vkTables.map((table, i) => (
                  <div key={table.name} className="flex items-center gap-2">
                    <div
                      className="rounded-lg p-3 text-center"
                      style={{ backgroundColor: `${table.color}10` }}
                    >
                      <span className="text-xs font-mono" style={{ color: table.color }}>{table.name}</span>
                    </div>
                    {i < vkTables.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-3">
                {vkTables.map((table) => (
                  <div
                    key={table.name}
                    className="bg-[#252525] rounded-lg p-3 border-t-2"
                    style={{ borderColor: table.color }}
                  >
                    <div className="text-xs font-mono font-bold mb-1" style={{ color: table.color }}>
                      {table.name}
                    </div>
                    <div className="text-xs text-[#6e7681] mb-2">{table.purpose}</div>
                    <div className="text-xs font-mono text-[#8b949e]">FK: {table.key}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* VK File References */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK Code Reference Map</h2>
              <div className="space-y-2">
                {vkFileRefs.map((ref) => (
                  <div key={ref.feature} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
                    <div className="w-40 text-sm text-[#58a6ff]">{ref.feature}</div>
                    <code className="flex-1 text-xs font-mono text-[#8b949e]">{ref.path}</code>
                    <div className="text-xs text-[#6e7681]">{ref.funcs}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Chat Interface View */}
        {activeView === "chat-interface" && (
          <div className="space-y-6">
            {/* UI Layout - Two Main Panels */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Two-Panel Layout</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Left: My Jarvis App (embedded React app with 3 internal panels). Right: Chat/Agents panel with mode switching.
              </p>
              <div className="bg-[#252525] rounded-xl p-4 border border-[#333]">
                <div className="flex gap-4 h-72">
                  {/* LEFT SIDE: My Jarvis App (3 internal panels) */}
                  <div className="flex-1 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden">
                    <div className="text-xs text-[#f59e0b] bg-[#f59e0b]/10 px-3 py-1.5 border-b border-[#333] font-medium">
                      MY JARVIS APP (React/Vite)
                    </div>
                    <div className="flex h-[calc(100%-28px)]">
                      {/* Sidebar */}
                      <div className="w-12 bg-[#1e1e1e] border-r border-[#333] p-2">
                        <div className="space-y-2">
                          <div className="w-8 h-8 bg-[#58a6ff]/20 rounded flex items-center justify-center">
                            <div className="w-4 h-4 bg-[#58a6ff] rounded-sm"></div>
                          </div>
                          <div className="w-8 h-8 bg-[#252525] rounded"></div>
                          <div className="w-8 h-8 bg-[#252525] rounded"></div>
                        </div>
                      </div>
                      {/* File List */}
                      <div className="w-28 bg-[#1e1e1e] border-r border-[#333] p-2">
                        <div className="text-[10px] text-[#6e7681] mb-2">Files</div>
                        <div className="space-y-1">
                          <div className="text-[10px] text-[#8b949e] bg-[#252525] p-1.5 rounded">ticket-1</div>
                          <div className="text-[10px] text-[#58a6ff] bg-[#58a6ff]/10 p-1.5 rounded border border-[#58a6ff]/30">ticket-2</div>
                          <div className="text-[10px] text-[#8b949e] bg-[#252525] p-1.5 rounded">roadmap</div>
                        </div>
                      </div>
                      {/* Detail Panel */}
                      <div className="flex-1 bg-[#1e1e1e] p-3">
                        <div className="text-[10px] text-[#58a6ff] font-medium mb-2">Ticket Details</div>
                        <div className="space-y-2">
                          <div className="h-2 bg-[#252525] rounded w-3/4"></div>
                          <div className="h-2 bg-[#252525] rounded w-1/2"></div>
                          <div className="h-2 bg-[#252525] rounded w-2/3"></div>
                          <div className="mt-3 p-2 bg-[#252525] rounded">
                            <div className="text-[10px] text-[#6e7681]">Progress steps...</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT SIDE: Chat Panel with Mode Switching */}
                  <div className="w-56 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden flex flex-col">
                    {/* Mode Tabs */}
                    <div className="flex border-b border-[#333]">
                      <div className="flex-1 text-[10px] text-[#58a6ff] bg-[#58a6ff]/10 px-2 py-1.5 text-center border-r border-[#333] font-medium">Chat</div>
                      <div className="flex-1 text-[10px] text-[#6e7681] px-2 py-1.5 text-center border-r border-[#333]">History</div>
                      <div className="flex-1 text-[10px] text-[#6e7681] px-2 py-1.5 text-center">Agents</div>
                    </div>
                    {/* Chat Content (active mode) */}
                    <div className="flex-1 p-3 flex flex-col">
                      <div className="flex-1 space-y-2 overflow-y-auto">
                        <div className="bg-[#252525] rounded p-2 text-[10px] text-[#8b949e] ml-auto w-4/5">
                          Help me build...
                        </div>
                        <div className="bg-[#3fb950]/10 rounded p-2 text-[10px] text-[#3fb950] w-4/5">
                          I&apos;ll dispatch an agent...
                        </div>
                        <div className="bg-[#252525] rounded p-2 text-[10px] text-[#8b949e] ml-auto w-4/5">
                          Great, thanks!
                        </div>
                      </div>
                      <div className="bg-[#252525] rounded p-2 mt-2">
                        <span className="text-[10px] text-[#6e7681]">Message Jarvis...</span>
                      </div>
                    </div>
                    {/* Agent Status Bar (always visible) */}
                    <div className="border-t border-[#333] p-2 bg-[#1e1e1e]">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#3fb950] rounded-full animate-pulse"></div>
                        <span className="text-[10px] text-[#3fb950]">2 agents running</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Mode Descriptions */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Chat Panel Modes</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <div className="text-sm font-medium text-[#58a6ff] mb-2">Chat Mode</div>
                  <p className="text-xs text-[#8b949e]">
                    Active conversation with Jarvis. Send messages, receive responses, see agent dispatches in real-time.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <div className="text-sm font-medium text-[#a78bfa] mb-2">History Mode</div>
                  <p className="text-xs text-[#8b949e]">
                    Browse past conversations. Click to load and continue any previous session.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <div className="text-sm font-medium text-[#3fb950] mb-2">Agents Mode</div>
                  <p className="text-xs text-[#8b949e]">
                    View all running agents. See progress, send follow-ups, dispatch new agents manually.
                  </p>
                </div>
              </div>
            </section>

            {/* Concept Mapping */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK → Jarvis Concept Mapping</h2>
              <div className="space-y-3">
                {conceptMapping.map((item) => (
                  <div key={item.vk} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
                    <div className="w-40">
                      <span className="text-sm font-mono bg-[#1e1e1e] px-3 py-1 rounded text-[#8b949e]">
                        {item.vk}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                    <div className="flex-1">
                      <span
                        className="text-sm font-mono px-3 py-1 rounded"
                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                      >
                        {item.jarvis}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Status Mapping */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Task Status → Conversation State</h2>
              <div className="grid grid-cols-5 gap-3">
                {statusMapping.map((item) => (
                  <div
                    key={item.status}
                    className="bg-[#252525] rounded-lg p-3 border-t-2"
                    style={{ borderColor: item.color }}
                  >
                    <code className="text-xs font-mono font-bold" style={{ color: item.color }}>
                      {item.status}
                    </code>
                    <p className="text-xs text-[#6e7681] mt-2">{item.meaning}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Agents View */}
        {activeView === "agents" && (
          <div className="space-y-6">
            {/* Supported Executors */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Supported Executors</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                VK already supports multiple coding agents. Jarvis orchestrates them all.
              </p>
              <div className="space-y-3">
                {executors.map((exec) => (
                  <div
                    key={exec.key}
                    className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
                    style={{ borderColor: exec.color }}
                  >
                    <Bot className="w-5 h-5" style={{ color: exec.color }} />
                    <div className="w-32">
                      <span className="text-sm font-medium" style={{ color: exec.color }}>{exec.name}</span>
                    </div>
                    <code className="text-xs font-mono bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
                      {exec.key}
                    </code>
                    <div className="ml-auto">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          exec.status === "Primary"
                            ? "bg-[#f0883e]/20 text-[#f0883e]"
                            : "bg-[#3fb950]/20 text-[#3fb950]"
                        }`}
                      >
                        {exec.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Parallel Execution */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Parallel Agent Execution</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                VK supports multiple workspaces per task. Each can run a different agent simultaneously.
              </p>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono">
{`// Dispatch multiple agents in parallel
async function dispatchAgents(conversationId, tasks) {
  return Promise.all(tasks.map(async (agentTask, index) => {
    // Create separate workspace for each agent
    const workspace = await createWorkspace({
      task_id: conversationId,
      branch: \`jarvis/\${conversationId.slice(0,8)}-agent-\${index}\`
    });

    // Create session with specified executor
    const session = await createSession({
      workspace_id: workspace.id,
      executor: agentTask.executor || 'CLAUDE_CODE'
    });

    // Start agent execution
    return sendFollowUp(session.id, agentTask.prompt);
  }));
}`}
                </pre>
              </div>
            </section>

            {/* Agent Panel Design */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Agent Panel Component</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-[#3fb950]" />
                      <span className="text-sm text-[#3fb950]">Agent: Research</span>
                    </div>
                    <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">Running</span>
                  </div>
                  <div className="space-y-1 text-xs text-[#6e7681] mb-3">
                    <div>&gt; Searching codebase for patterns...</div>
                    <div>&gt; Found 15 relevant files</div>
                    <div>&gt; Analyzing authentication module...</div>
                  </div>
                  <div className="h-1.5 bg-[#1e1e1e] rounded">
                    <div className="h-1.5 bg-[#3fb950] rounded w-[65%]"></div>
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-[#a78bfa]" />
                      <span className="text-sm text-[#a78bfa]">Agent: Implementation</span>
                    </div>
                    <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">Completed ✓</span>
                  </div>
                  <div className="text-xs text-[#6e7681] mb-3">
                    Created 3 files, modified 2 files
                  </div>
                  <div className="flex gap-2">
                    <button className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-3 py-1 rounded">View Changes</button>
                    <button className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-3 py-1 rounded">Merge</button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* React Preview View */}
        {activeView === "react-preview" && (
          <div className="space-y-6">
            {/* Vision */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">The Vision: Live React Preview</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Instead of file trees and code diffs, show a LIVE React app that updates as agents work.
              </p>
              <div className="bg-[#252525] rounded-xl p-4 border border-[#333]">
                <div className="flex gap-4 h-48">
                  <div className="flex-1 bg-[#1e1e1e] rounded-lg p-3">
                    <div className="text-xs text-[#58a6ff] mb-2">JARVIS CHAT</div>
                    <div className="space-y-2">
                      <div className="bg-[#252525] rounded p-2 text-xs text-[#8b949e]">Add a dark mode toggle</div>
                      <div className="bg-[#3fb950]/10 rounded p-2 text-xs text-[#3fb950]">Implementing now...</div>
                      <div className="h-1 bg-[#252525] rounded">
                        <div className="h-1 bg-[#3fb950] rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 bg-[#1e1e1e] rounded-lg p-3">
                    <div className="text-xs text-[#a78bfa] mb-2">LIVE PREVIEW</div>
                    <div className="bg-[#252525] rounded p-3 h-32 flex flex-col">
                      <div className="text-xs text-[#e6edf3] mb-2">MY APP</div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs">🌙</span>
                        <span className="text-xs text-[#3fb950]">Dark Mode: ON</span>
                      </div>
                      <div className="flex-1 bg-[#1e1e1e] rounded p-2 text-xs text-[#6e7681]">
                        Content renders here...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Options Comparison */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Options</h2>
              <div className="grid grid-cols-3 gap-4">
                {previewOptions.map((opt) => (
                  <div
                    key={opt.name}
                    className={`bg-[#252525] rounded-lg p-4 border-t-2 ${opt.recommended ? 'ring-1 ring-[#3fb950]/30' : ''}`}
                    style={{ borderColor: opt.color }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium" style={{ color: opt.color }}>{opt.name}</h3>
                      {opt.recommended && (
                        <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">Recommended</span>
                      )}
                    </div>
                    <div className="mb-3">
                      <div className="text-xs text-[#3fb950] mb-1">Pros:</div>
                      <div className="space-y-1">
                        {opt.pros.map((pro, i) => (
                          <div key={i} className="text-xs text-[#8b949e] flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                            {pro}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#f85149] mb-1">Cons:</div>
                      <div className="space-y-1">
                        {opt.cons.map((con, i) => (
                          <div key={i} className="text-xs text-[#8b949e] flex items-center gap-1">
                            <span className="text-[#f85149]">−</span>
                            {con}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Vite Architecture */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Vite Dev Server Architecture</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center">
                  <Server className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Rust Backend</div>
                  <div className="text-xs text-[#6e7681]">Port 3100</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <ArrowDown className="w-4 h-4 text-[#6e7681]" />
                </div>
                <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
                  <Zap className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Vite Dev Server</div>
                  <div className="text-xs text-[#6e7681]">Port 5173</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center">
                  <FileCode className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">User Workspace</div>
                  <div className="text-xs text-[#6e7681]">/workspaces/{'{user_id}'}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
                  <Eye className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">HMR</div>
                  <div className="text-xs text-[#6e7681]">&lt;100ms reload</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Multi-Tenant View */}
        {activeView === "multi-tenant" && (
          <div className="space-y-6">
            {/* User Isolation */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">User Isolation Model</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Add user_id only to top-level tables (projects, repos). Everything else inherits isolation via foreign keys. One shared Supabase Postgres for all users.
              </p>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono">
{`-- Add user_id to projects
ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES users(id);

-- Add index for fast filtering
CREATE INDEX idx_projects_user_id ON projects(user_id);

-- All queries filter by user_id
SELECT * FROM projects WHERE user_id = $1;
SELECT t.* FROM tasks t
  JOIN projects p ON t.project_id = p.id
  WHERE p.user_id = $1;`}
                </pre>
              </div>
            </section>

            {/* Isolation Diagram */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Per-User Data Structure</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="text-sm text-[#3fb950] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    User A
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="text-[#58a6ff]">Project (user_id=A)</div>
                    <div className="ml-4 text-[#6e7681]">├── Task 1</div>
                    <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
                    <div className="ml-4 text-[#6e7681]">└── Task 2</div>
                    <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="text-sm text-[#a78bfa] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    User B
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="text-[#58a6ff]">Project (user_id=B)</div>
                    <div className="ml-4 text-[#6e7681]">├── Task 1</div>
                    <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
                    <div className="ml-4 text-[#6e7681]">└── Task 2</div>
                    <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
                  </div>
                </div>
              </div>
            </section>

            {/* New Users Table */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">New Users Table</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono">
{`CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  supabase_id TEXT UNIQUE,  -- Link to Supabase auth
  name TEXT,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free',  -- 'free', 'pro', 'enterprise'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Auth View */}
        {activeView === "auth" && (
          <div className="space-y-6">
            {/* Auth Flow */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Supabase Auth Flow</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Frontend handles auth with Supabase, backend validates JWT tokens.
              </p>
              <div className="flex items-center justify-center gap-3">
                {authFlow.map((step, i) => (
                  <div key={step.step} className="flex items-center gap-3">
                    <div
                      className="bg-[#252525] rounded-lg p-3 text-center w-32"
                      style={{ borderTop: `2px solid ${step.color}` }}
                    >
                      <div className="text-xs font-bold mb-1" style={{ color: step.color }}>
                        {step.step}. {step.title}
                      </div>
                      <div className="text-xs text-[#6e7681]">{step.detail}</div>
                    </div>
                    {i < authFlow.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                  </div>
                ))}
              </div>
            </section>

            {/* Frontend Auth Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Frontend Implementation</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// hooks/useAuth.ts
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user ?? null)
    );

    return () => subscription.unsubscribe();
  }, []);

  return { user, signIn, signOut };
}`}
                </pre>
              </div>
            </section>

            {/* Backend Middleware */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Backend JWT Middleware</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Rust middleware to validate Supabase JWT
pub async fn require_supabase_auth<B>(
    State(config): State<AppConfig>,
    TypedHeader(auth): TypedHeader<Authorization<Bearer>>,
    mut request: Request<B>,
    next: Next<B>,
) -> Result<Response, ApiError> {
    // Validate JWT with Supabase's public key
    let claims = validate_supabase_jwt(auth.token(), &config.jwt_secret)?;

    // Get or create user in our database
    let user = get_or_create_user(&claims.sub, &claims.email).await?;

    // Add user to request extensions
    request.extensions_mut().insert(user);

    Ok(next.run(request).await)
}`}
                </pre>
              </div>
            </section>

            {/* User-Scoped Routes */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">User-Scoped Route Pattern</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
                  <h3 className="text-sm text-[#f85149] mb-3">Before (VK - single user)</h3>
                  <pre className="text-xs text-[#8b949e] font-mono">
{`pub async fn get_projects() {
  let projects = Project::find_all(pool)
    .await?;
  Ok(projects)
}`}
                  </pre>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h3 className="text-sm text-[#3fb950] mb-3">After (Jarvis - multi-tenant)</h3>
                  <pre className="text-xs text-[#8b949e] font-mono">
{`pub async fn get_projects(
  Extension(user): Extension<User>,
) {
  let projects = Project::find_by_user_id(
    pool, user.id
  ).await?;
  Ok(projects)
}`}
                  </pre>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Roadmap View */}
        {activeView === "roadmap" && (
          <div className="space-y-6">
            {roadmapPhases.map((phase) => (
              <section key={phase.phase} className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm font-bold px-3 py-1 rounded"
                      style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
                    >
                      {phase.phase}
                    </span>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">{phase.title}</h2>
                  </div>
                  <span className="text-xs text-[#6e7681] bg-[#252525] px-3 py-1 rounded">
                    {phase.duration}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm text-[#8b949e] mb-3">Tasks:</h3>
                    <div className="space-y-2">
                      {phase.tasks.map((task, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#e6edf3]">
                          <div className="w-5 h-5 rounded-full bg-[#252525] flex items-center justify-center text-[#6e7681]">
                            {i + 1}
                          </div>
                          {task}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm text-[#8b949e] mb-3">Deliverable:</h3>
                    <div
                      className="bg-[#252525] rounded-lg p-4 border-l-4"
                      style={{ borderColor: phase.color }}
                    >
                      <CheckCircle className="w-4 h-4 mb-2" style={{ color: phase.color }} />
                      <p className="text-sm text-[#e6edf3]">{phase.deliverable}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Jarvis on Main View */}
        {activeView === "jarvis-on-main" && (
          <div className="space-y-6">
            {/* Summary Banner */}
            <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#58a6ff]/20 rounded-lg">
                  <GitBranch className="w-6 h-6 text-[#58a6ff]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-semibold text-[#58a6ff]">{researchSummary.title}</h2>
                    <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
                      {researchSummary.verdict} • Confidence: {researchSummary.confidenceScore}
                    </span>
                  </div>
                  <p className="text-sm text-[#8b949e] mb-3">{researchSummary.subtitle}</p>
                  <div className="bg-[#1e1e1e] rounded-lg p-3">
                    <div className="flex items-center gap-2 text-xs">
                      <Key className="w-4 h-4 text-[#f0883e]" />
                      <span className="text-[#f0883e] font-medium">Key Insight:</span>
                      <span className="text-[#e6edf3]">{researchSummary.keyInsight}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Safety Assessment */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Safety Assessment</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`text-2xl font-bold ${
                      safetyAssessment.score.startsWith('7') ? 'text-[#f0883e]' :
                      safetyAssessment.score.startsWith('8') || safetyAssessment.score.startsWith('9') ? 'text-[#3fb950]' :
                      'text-[#f85149]'
                    }`}>
                      {safetyAssessment.score}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#e6edf3]">{safetyAssessment.verdict}</div>
                      <div className="text-xs text-[#6e7681]">Implementation feasibility score</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm text-[#f0883e] mb-2">Required Conditions:</h3>
                    <div className="space-y-1">
                      {safetyAssessment.conditions.map((condition, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                          <AlertTriangle className="w-3 h-3 text-[#f0883e]" />
                          {condition}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm text-[#3fb950] mb-2">Benefits:</h3>
                    <div className="space-y-1">
                      {safetyAssessment.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                          <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#58a6ff]/10 rounded-lg p-3">
                    <div className="flex items-start gap-2 text-xs">
                      <Eye className="w-4 h-4 text-[#58a6ff] mt-0.5" />
                      <div>
                        <span className="text-[#58a6ff] font-medium">Key Finding: </span>
                        <span className="text-[#e6edf3]">{safetyAssessment.keyFinding}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* How Worktrees Are Created */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Worktree Creation Flow</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Understanding the exact code path helps identify where to make changes.
              </p>
              <div className="space-y-3">
                {worktreeCreationFlow.map((item) => (
                  <div key={item.step} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-sm">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <code className="text-sm font-mono text-[#58a6ff]">{item.action}</code>
                        <span className="text-xs text-[#6e7681] bg-[#1e1e1e] px-2 py-1 rounded">{item.file}</span>
                      </div>
                      <div className="text-xs text-[#8b949e] mt-1">{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Code Locations */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Locations Requiring Changes</h2>
              <div className="space-y-4">
                {jarvisOnMainCodeLocations.map((loc) => (
                  <div
                    key={loc.file}
                    className="bg-[#252525] rounded-lg p-4 border-l-4"
                    style={{ borderColor: loc.color }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono" style={{ color: loc.color }}>{loc.file}</code>
                      <span
                        className="text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: `${loc.color}20`, color: loc.color }}
                      >
                        {loc.priority}
                      </span>
                    </div>
                    <div className="text-sm text-[#e6edf3] mb-2">{loc.component}</div>
                    <div className="text-xs text-[#6e7681] mb-3">{loc.purpose}</div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {loc.keyFunctions.map((fn) => (
                        <code key={fn} className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">{fn}</code>
                      ))}
                    </div>
                    <div className="text-xs text-[#3fb950] bg-[#3fb950]/10 p-2 rounded">
                      <strong>Change needed:</strong> {loc.changes}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Risks and Mitigations */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Risks & Mitigations</h2>
              <div className="space-y-4">
                {jarvisOnMainRisks.map((risk) => (
                  <div
                    key={risk.risk}
                    className="bg-[#252525] rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" style={{ color: risk.color }} />
                        <span className="text-sm font-medium text-[#e6edf3]">{risk.risk}</span>
                      </div>
                      <span
                        className="text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: `${risk.color}20`, color: risk.color }}
                      >
                        {risk.severity}
                      </span>
                    </div>
                    <p className="text-xs text-[#8b949e] mb-2">{risk.description}</p>
                    <div className="text-xs text-[#3fb950] bg-[#3fb950]/10 p-2 rounded flex items-start gap-2">
                      <Shield className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span><strong>Mitigation:</strong> {risk.mitigation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Implementation Steps */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Step-by-Step Implementation</h2>
              <div className="space-y-6">
                {jarvisOnMainSteps.map((step) => (
                  <div key={step.step} className="bg-[#252525] rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                        style={{ backgroundColor: `${step.color}20`, color: step.color }}
                      >
                        {step.step}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#e6edf3]">{step.title}</div>
                        <code className="text-xs text-[#6e7681]">{step.file}</code>
                      </div>
                    </div>
                    <pre className="text-xs text-[#8b949e] font-mono bg-[#1e1e1e] p-3 rounded overflow-x-auto">
                      {step.code}
                    </pre>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Insight Box */}
            <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#3fb950]/20 rounded-lg">
                  <Key className="w-5 h-5 text-[#3fb950]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Key Technical Insight</h3>
                  <p className="text-sm text-[#8b949e]">
                    The <code className="text-[#58a6ff]">container_ref</code> field in the workspace database model is the critical piece.
                    It stores the path where the agent runs. Currently it stores the worktree path, but it could just as easily store
                    the main repository path. The agent executor doesn&apos;t care where the path points - it just uses it as <code className="text-[#58a6ff]">current_dir</code>.
                  </p>
                  <div className="mt-3 p-3 bg-[#1e1e1e] rounded font-mono text-xs text-[#8b949e]">
                    <div className="text-[#6e7681]">// From container.rs - this is all the executor sees:</div>
                    <div className="text-[#58a6ff]">fn workspace_to_current_dir(&self, workspace: &Workspace) -&gt; PathBuf {'{'}</div>
                    <div className="text-[#e6edf3] ml-4">PathBuf::from(workspace.container_ref.clone().unwrap_or_default())</div>
                    <div className="text-[#58a6ff]">{'}'}</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Conclusion</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">This IS Feasible</h3>
                  <ul className="space-y-2 text-xs text-[#8b949e]">
                    <li>• VK architecture supports it - just need to skip worktree creation</li>
                    <li>• Changes are localized to 3-4 files</li>
                    <li>• Agent executors don&apos;t need modification</li>
                    <li>• Can be implemented as opt-in flag</li>
                  </ul>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Cautions</h3>
                  <ul className="space-y-2 text-xs text-[#8b949e]">
                    <li>• Must prevent parallel sessions on main</li>
                    <li>• Need rollback strategy for bad changes</li>
                    <li>• Consider git stash workflow for safety</li>
                    <li>• Test thoroughly before production use</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
