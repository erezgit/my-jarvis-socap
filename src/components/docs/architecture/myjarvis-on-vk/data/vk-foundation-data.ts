// VK inheritance table - used by vk-foundation-tab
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

// Database tables from VK
export const vkTables = [
  { name: "projects", purpose: "Top-level grouping", key: "user_id (NEW)", color: "#58a6ff" },
  { name: "tasks", purpose: "Conversations/tickets", key: "project_id", color: "#3fb950" },
  { name: "workspaces", purpose: "Agent execution context", key: "task_id", color: "#a78bfa" },
  { name: "sessions", purpose: "Agent conversation thread", key: "workspace_id", color: "#f0883e" },
  { name: "execution_processes", purpose: "Individual agent runs", key: "session_id", color: "#f85149" },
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
