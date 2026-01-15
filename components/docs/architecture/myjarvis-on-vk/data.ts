import {
  Layers,
  MessageSquare,
  Bot,
  Monitor,
  Shield,
  Cloud,
  Zap,
  Database,
  GitBranch,
  Users,
} from "lucide-react";

// Core concept points
export const coreConceptPoints = [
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
export const vkInheritance = {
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
export const conceptMapping = [
  { vk: "Project", jarvis: "User Account", color: "#58a6ff" },
  { vk: "Task", jarvis: "Conversation", color: "#3fb950" },
  { vk: "Workspace", jarvis: "Agent Context", color: "#a78bfa" },
  { vk: "Session", jarvis: "Agent Dispatch", color: "#f0883e" },
  { vk: "Execution Process", jarvis: "Agent Action", color: "#f85149" },
];

// Task status mapping
export const statusMapping = [
  { status: "todo", meaning: "Draft conversation (not started)", color: "#6e7681" },
  { status: "inprogress", meaning: "Active conversation with running agents", color: "#58a6ff" },
  { status: "inreview", meaning: "Waiting for user review", color: "#f0883e" },
  { status: "done", meaning: "Completed conversation", color: "#3fb950" },
  { status: "cancelled", meaning: "Abandoned/deleted conversation", color: "#f85149" },
];

// Database tables from VK
export const vkTables = [
  { name: "projects", purpose: "Top-level grouping", key: "user_id (NEW)", color: "#58a6ff" },
  { name: "tasks", purpose: "Conversations/tickets", key: "project_id", color: "#3fb950" },
  { name: "workspaces", purpose: "Agent execution context", key: "task_id", color: "#a78bfa" },
  { name: "sessions", purpose: "Agent conversation thread", key: "workspace_id", color: "#f0883e" },
  { name: "execution_processes", purpose: "Individual agent runs", key: "session_id", color: "#f85149" },
];

// Executor types
export const executors = [
  { name: "Claude Code", key: "CLAUDE_CODE", status: "Primary", color: "#f0883e" },
  { name: "Codex", key: "CODEX", status: "Supported", color: "#3fb950" },
  { name: "Gemini", key: "GEMINI", status: "Supported", color: "#58a6ff" },
  { name: "Cursor", key: "CURSOR_AGENT", status: "Supported", color: "#a78bfa" },
  { name: "Opencode", key: "OPENCODE", status: "Supported", color: "#6e7681" },
];

// React preview options
export const previewOptions = [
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
export const authFlow = [
  { step: 1, title: "User Login", detail: "Supabase Auth (Google, GitHub, Magic Link)", color: "#58a6ff" },
  { step: 2, title: "JWT Returned", detail: "Frontend stores token, sets auth header", color: "#3fb950" },
  { step: 3, title: "API Calls", detail: "Authorization: Bearer <jwt>", color: "#a78bfa" },
  { step: 4, title: "Backend Validates", detail: "Rust validates JWT, extracts user_id", color: "#f0883e" },
  { step: 5, title: "Filter by User", detail: "All queries include WHERE user_id = $1", color: "#f85149" },
];

// Implementation phases
export const roadmapPhases = [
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
export const criticalDecisions = [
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
export const vkFileRefs = [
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
export const researchSummary = {
  title: "VK Deep Dive: Running Jarvis on Main Branch",
  subtitle: "Comprehensive analysis of VK source code to understand worktree creation and how to bypass it",
  keyInsight: "The container_ref field is just a path string - VK doesn't actually care if it's a worktree or the main repo",
  verdict: "FEASIBLE with minimal changes",
  confidenceScore: "8/10",
};

// Key code locations for Jarvis on Main modification
export const jarvisOnMainCodeLocations = [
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
export const worktreeCreationFlow = [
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
export const jarvisOnMainRisks = [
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
export const jarvisOnMainSteps = [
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
export const safetyAssessment = {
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
