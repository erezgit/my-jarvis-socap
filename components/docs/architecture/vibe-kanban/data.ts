import {
  Server,
  Database,
  Layout,
  CircuitBoard,
  Bot,
  GitBranch,
  HardDrive,
  Globe,
  Package,
  Code,
  FolderTree,
  FileCode,
  Layers,
  Terminal,
} from "lucide-react";

// System Overview Points
export const systemOverviewPoints = [
  {
    title: "Rust-based Backend",
    description: "High-performance server built with Rust and the Axum web framework",
    icon: Server,
    color: "#f0883e",
  },
  {
    title: "SQLite Database",
    description: "Lightweight, file-based database with SQLx for async operations",
    icon: Database,
    color: "#58a6ff",
  },
  {
    title: "React + TypeScript Frontend",
    description: "Modern frontend built with React, TypeScript, and Vite for fast development",
    icon: Layout,
    color: "#3fb950",
  },
  {
    title: "MCP Protocol Support",
    description: "Model Context Protocol integration for AI agent communication",
    icon: CircuitBoard,
    color: "#a78bfa",
  },
  {
    title: "Multi-Agent Orchestration",
    description: "Support for multiple AI coding agents including Claude Code, Codex, and Gemini",
    icon: Bot,
    color: "#f85149",
  },
];

// Repository Locations
export const repoLocations = [
  {
    name: "Fork",
    path: "github.com/YOUR_USERNAME/vibe-kanban",
    description: "Your personal fork for contributions",
    icon: GitBranch,
    color: "#3fb950",
  },
  {
    name: "Local",
    path: "~/projects/vibe-kanban",
    description: "Local development clone",
    icon: HardDrive,
    color: "#58a6ff",
  },
  {
    name: "Upstream",
    path: "github.com/anthropics/vibe-kanban",
    description: "Original Anthropic repository",
    icon: Globe,
    color: "#a78bfa",
  },
];

// Project Structure
export const projectStructure = [
  { path: "crates/", description: "Rust workspace crates", indent: 0, icon: Package },
  { path: "  vibe-kanban-api/", description: "Main API server", indent: 1, icon: Server },
  { path: "  vibe-kanban-types/", description: "Shared type definitions", indent: 1, icon: Code },
  { path: "  vibe-kanban-db/", description: "Database layer", indent: 1, icon: Database },
  { path: "frontend/", description: "React + Vite frontend", indent: 0, icon: Layout },
  { path: "  src/", description: "Source code", indent: 1, icon: FileCode },
  { path: "  public/", description: "Static assets", indent: 1, icon: FolderTree },
  { path: "shared/", description: "Shared utilities", indent: 0, icon: Layers },
  { path: "migrations/", description: "SQLite migrations", indent: 0, icon: Database },
  { path: "scripts/", description: "Build and utility scripts", indent: 0, icon: Terminal },
];

// Key Technologies
export const keyTechnologies = [
  { category: "Backend", tech: "Rust + Axum", description: "High-performance async web framework", color: "#f0883e" },
  { category: "Database", tech: "SQLite + SQLx", description: "Async SQLite with compile-time query verification", color: "#58a6ff" },
  { category: "Frontend", tech: "React + TypeScript + Vite", description: "Modern frontend stack with fast HMR", color: "#3fb950" },
  { category: "API Format", tech: "REST + JSON", description: "Standard REST API with JSON payloads", color: "#a78bfa" },
  { category: "Agent Protocol", tech: "MCP (Model Context Protocol)", description: "Standardized AI agent communication", color: "#f85149" },
  { category: "Build System", tech: "Cargo + npm", description: "Rust and JavaScript build tooling", color: "#6e7681" },
];

// REST API Endpoints - Documented via MCP
export const documentedEndpoints = [
  { method: "GET", path: "/api/projects", description: "List all projects" },
  { method: "POST", path: "/api/projects", description: "Create a new project" },
  { method: "GET", path: "/api/projects/:id", description: "Get project details" },
  { method: "GET", path: "/api/tasks", description: "List tasks (with filters)" },
  { method: "POST", path: "/api/tasks", description: "Create a new task" },
  { method: "PATCH", path: "/api/tasks/:id", description: "Update task status/details" },
  { method: "DELETE", path: "/api/tasks/:id", description: "Delete a task" },
  { method: "GET", path: "/api/repos", description: "List repositories" },
  { method: "POST", path: "/api/workspaces", description: "Start workspace session" },
];

// Undocumented Internal Endpoints
export const internalEndpoints = [
  { method: "GET", path: "/api/health", description: "Health check endpoint" },
  { method: "GET", path: "/api/sessions", description: "List active sessions" },
  { method: "POST", path: "/api/follow-up", description: "Send follow-up to session" },
  { method: "WS", path: "/ws/session/:id", description: "WebSocket for session updates" },
];

// Database Tables
export const databaseTables = [
  { name: "projects", description: "Kanban projects/boards", columns: ["id", "name", "description", "created_at"], color: "#58a6ff" },
  { name: "tasks", description: "Individual task/ticket items", columns: ["id", "project_id", "title", "status", "description"], color: "#3fb950" },
  { name: "workspaces", description: "Agent workspace configurations", columns: ["id", "task_id", "container_ref", "branch", "archived"], color: "#a78bfa" },
  { name: "sessions", description: "Active agent execution sessions", columns: ["id", "workspace_id", "executor", "status", "started_at"], color: "#f0883e" },
  { name: "repos", description: "Repository configurations", columns: ["id", "project_id", "url", "default_branch"], color: "#f85149" },
  { name: "execution_process_logs", description: "Chat history stored as JSONL", columns: ["execution_id", "logs", "byte_size", "inserted_at"], color: "#f0883e" },
];

// Chat History Architecture - Dual Storage
export const chatStorageArchitecture = {
  vkDatabase: {
    title: "VK SQLite Database",
    description: "VK captures Claude's stdout stream and stores it in execution_process_logs table",
    mechanism: "Claude runs with --output-format=stream-json flag, VK captures stdout",
    usedFor: ["Real-time WebSocket streaming to UI", "Page reload persistence", "Chat display in VK interface"],
    table: "execution_process_logs",
    format: "JSONL (JSON Lines)",
  },
  claudeCodeFiles: {
    title: "Claude Code Native Files",
    description: "Claude Code writes its own session files independently",
    location: "~/.claude/projects/[project-hash]/[session-id].jsonl",
    usedFor: ["Claude Code's own session context/memory", "Session resume functionality", "PR review feature (branch matching)"],
    format: "JSONL with full conversation history",
  },
  keyInsight: "The two storage systems are INDEPENDENT and REDUNDANT. VK doesn't read from Claude's files for chat display - it uses its own database. Claude Code doesn't know about VK's database - it uses its own files for context.",
  dataFlow: [
    "Claude Code writes → ~/.claude/projects/*.jsonl (its own files)",
    "Claude Code stdout → VK captures → SQLite DB (for UI display)",
  ],
};

// Notification System Status
export const notificationExists = [
  "Session status change events",
  "Task completion webhooks",
  "Basic logging output",
  "API response status codes",
];

export const notificationMissing = [
  "Cross-session messaging/notifications",
  "Real-time WebSocket push to other sessions",
  "Email/Slack integration for task updates",
  "Agent-to-agent direct communication",
  "Event bus for pub/sub notifications",
];

// Agent Executors
export const agentExecutors = [
  { name: "Claude Code", key: "CLAUDE_CODE", status: "Supported", description: "Anthropic's Claude coding agent", color: "#f0883e" },
  { name: "OpenAI Codex", key: "CODEX", status: "Supported", description: "OpenAI's code generation model", color: "#3fb950" },
  { name: "Gemini CLI", key: "GEMINI", status: "Supported", description: "Google's Gemini for code", color: "#58a6ff" },
  { name: "Cursor Agent", key: "CURSOR_AGENT", status: "Supported", description: "Cursor IDE's AI agent", color: "#a78bfa" },
  { name: "Amp", key: "AMP", status: "Experimental", description: "Sourcegraph's Amp agent", color: "#f85149" },
  { name: "Copilot", key: "COPILOT", status: "Planned", description: "GitHub Copilot integration", color: "#6e7681" },
  { name: "OpenCode", key: "OPENCODE", status: "Supported", description: "Open-source coding agent", color: "#3fb950" },
];

// Build Commands
export const devCommands = [
  { cmd: "cargo run", description: "Start the API server in development mode" },
  { cmd: "cd frontend && npm run dev", description: "Start the frontend dev server with HMR" },
  { cmd: "cargo watch -x run", description: "Auto-restart server on file changes" },
  { cmd: "npm run dev:all", description: "Start both backend and frontend concurrently" },
];

export const prodCommands = [
  { cmd: "cargo build --release", description: "Build optimized backend binary" },
  { cmd: "cd frontend && npm run build", description: "Build production frontend bundle" },
  { cmd: "docker build -t vibe-kanban .", description: "Build Docker container image" },
  { cmd: "docker-compose up -d", description: "Deploy with Docker Compose" },
];

// Modification Points
export const modificationPoints = [
  {
    area: "Notification Hooks",
    file: "crates/vibe-kanban-api/src/handlers/sessions.rs",
    description: "Add event emission when session status changes",
    suggestion: "Implement an event bus or message queue for cross-session notifications",
    color: "#f0883e",
  },
  {
    area: "Cross-Session Messaging",
    file: "crates/vibe-kanban-api/src/handlers/messages.rs",
    description: "Currently only supports intra-session messages",
    suggestion: "Add broadcast endpoint and WebSocket channels for multi-session communication",
    color: "#58a6ff",
  },
  {
    area: "Agent Coordination",
    file: "crates/vibe-kanban-api/src/services/workspace.rs",
    description: "Workspace isolation prevents agent collaboration",
    suggestion: "Implement shared context store and coordination protocol",
    color: "#a78bfa",
  },
  {
    area: "Event Persistence",
    file: "crates/vibe-kanban-db/src/models/events.rs",
    description: "No event log table exists currently",
    suggestion: "Add events table for audit trail and notification replay",
    color: "#3fb950",
  },
];

// Stack Layers
export const stackLayers = [
  { layer: "Presentation", tech: "React + TypeScript + Tailwind", color: "#3fb950" },
  { layer: "API Gateway", tech: "Axum HTTP Server", color: "#f0883e" },
  { layer: "Business Logic", tech: "Rust Services + Handlers", color: "#58a6ff" },
  { layer: "Data Access", tech: "SQLx Async Queries", color: "#a78bfa" },
  { layer: "Storage", tech: "SQLite Database File", color: "#f85149" },
];

// Implementation Roadmap
export const implementationRoadmap = [
  { phase: "Phase 1", task: "Add events table for audit logging", status: "pending", color: "#58a6ff" },
  { phase: "Phase 2", task: "Implement event bus for internal pub/sub", status: "pending", color: "#3fb950" },
  { phase: "Phase 3", task: "Add WebSocket broadcast channels", status: "pending", color: "#a78bfa" },
  { phase: "Phase 4", task: "Enable cross-session messaging API", status: "pending", color: "#f0883e" },
  { phase: "Phase 5", task: "External integrations (Slack, email)", status: "future", color: "#6e7681" },
];
