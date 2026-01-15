"use client";

import { useState } from "react";
import {
  Server,
  Database,
  Layers,
  GitBranch,
  FolderTree,
  Code,
  Terminal,
  Globe,
  ArrowRight,
  CheckCircle,
  XCircle,
  Box,
  Cpu,
  Settings,
  Play,
  Wrench,
  Bell,
  MessageSquare,
  Users,
  FileCode,
  Zap,
  Clock,
  AlertTriangle,
  HardDrive,
  Network,
  Layout,
  Bot,
  CircuitBoard,
  Package,
  Table,
  Send,
  RefreshCw,
  History,
  FileJson,
  Split,
} from "lucide-react";

type ViewId =
  | "overview"
  | "structure"
  | "technology"
  | "api"
  | "database"
  | "chat-storage"
  | "notifications"
  | "executors"
  | "building"
  | "modifications";

// System Overview Points
const systemOverviewPoints = [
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
const repoLocations = [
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
const projectStructure = [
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
const keyTechnologies = [
  { category: "Backend", tech: "Rust + Axum", description: "High-performance async web framework", color: "#f0883e" },
  { category: "Database", tech: "SQLite + SQLx", description: "Async SQLite with compile-time query verification", color: "#58a6ff" },
  { category: "Frontend", tech: "React + TypeScript + Vite", description: "Modern frontend stack with fast HMR", color: "#3fb950" },
  { category: "API Format", tech: "REST + JSON", description: "Standard REST API with JSON payloads", color: "#a78bfa" },
  { category: "Agent Protocol", tech: "MCP (Model Context Protocol)", description: "Standardized AI agent communication", color: "#f85149" },
  { category: "Build System", tech: "Cargo + npm", description: "Rust and JavaScript build tooling", color: "#6e7681" },
];

// REST API Endpoints - Documented via MCP
const documentedEndpoints = [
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
const internalEndpoints = [
  { method: "GET", path: "/api/health", description: "Health check endpoint" },
  { method: "GET", path: "/api/sessions", description: "List active sessions" },
  { method: "POST", path: "/api/follow-up", description: "Send follow-up to session" },
  { method: "WS", path: "/ws/session/:id", description: "WebSocket for session updates" },
];

// Database Tables
const databaseTables = [
  { name: "projects", description: "Kanban projects/boards", columns: ["id", "name", "description", "created_at"], color: "#58a6ff" },
  { name: "tasks", description: "Individual task/ticket items", columns: ["id", "project_id", "title", "status", "description"], color: "#3fb950" },
  { name: "workspaces", description: "Agent workspace configurations", columns: ["id", "task_id", "container_ref", "branch", "archived"], color: "#a78bfa" },
  { name: "sessions", description: "Active agent execution sessions", columns: ["id", "workspace_id", "executor", "status", "started_at"], color: "#f0883e" },
  { name: "repos", description: "Repository configurations", columns: ["id", "project_id", "url", "default_branch"], color: "#f85149" },
  { name: "execution_process_logs", description: "Chat history stored as JSONL", columns: ["execution_id", "logs", "byte_size", "inserted_at"], color: "#f0883e" },
];

// Chat History Architecture - Dual Storage
const chatStorageArchitecture = {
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
const notificationExists = [
  "Session status change events",
  "Task completion webhooks",
  "Basic logging output",
  "API response status codes",
];

const notificationMissing = [
  "Cross-session messaging/notifications",
  "Real-time WebSocket push to other sessions",
  "Email/Slack integration for task updates",
  "Agent-to-agent direct communication",
  "Event bus for pub/sub notifications",
];

// Agent Executors
const agentExecutors = [
  { name: "Claude Code", key: "CLAUDE_CODE", status: "Supported", description: "Anthropic's Claude coding agent", color: "#f0883e" },
  { name: "OpenAI Codex", key: "CODEX", status: "Supported", description: "OpenAI's code generation model", color: "#3fb950" },
  { name: "Gemini CLI", key: "GEMINI", status: "Supported", description: "Google's Gemini for code", color: "#58a6ff" },
  { name: "Cursor Agent", key: "CURSOR_AGENT", status: "Supported", description: "Cursor IDE's AI agent", color: "#a78bfa" },
  { name: "Amp", key: "AMP", status: "Experimental", description: "Sourcegraph's Amp agent", color: "#f85149" },
  { name: "Copilot", key: "COPILOT", status: "Planned", description: "GitHub Copilot integration", color: "#6e7681" },
  { name: "OpenCode", key: "OPENCODE", status: "Supported", description: "Open-source coding agent", color: "#3fb950" },
];

// Build Commands
const devCommands = [
  { cmd: "cargo run", description: "Start the API server in development mode" },
  { cmd: "cd frontend && npm run dev", description: "Start the frontend dev server with HMR" },
  { cmd: "cargo watch -x run", description: "Auto-restart server on file changes" },
  { cmd: "npm run dev:all", description: "Start both backend and frontend concurrently" },
];

const prodCommands = [
  { cmd: "cargo build --release", description: "Build optimized backend binary" },
  { cmd: "cd frontend && npm run build", description: "Build production frontend bundle" },
  { cmd: "docker build -t vibe-kanban .", description: "Build Docker container image" },
  { cmd: "docker-compose up -d", description: "Deploy with Docker Compose" },
];

// Modification Points
const modificationPoints = [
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

export default function VibeKanban() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Server },
    { id: "structure" as ViewId, label: "Structure", icon: FolderTree },
    { id: "technology" as ViewId, label: "Technology", icon: Cpu },
    { id: "api" as ViewId, label: "REST API", icon: Globe },
    { id: "database" as ViewId, label: "Database", icon: Database },
    { id: "chat-storage" as ViewId, label: "Chat Storage", icon: History },
    { id: "notifications" as ViewId, label: "Notifications", icon: Bell },
    { id: "executors" as ViewId, label: "Executors", icon: Bot },
    { id: "building" as ViewId, label: "Building", icon: Play },
    { id: "modifications" as ViewId, label: "Modifications", icon: Wrench },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Vibe Kanban Architecture</h1>
              <p className="text-sm text-[#6e7681]">AI-powered task management and agent orchestration system</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Rust + React + SQLite
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f0883e]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f0883e] italic font-medium">
            &quot;Orchestrating AI coding agents through a visual kanban interface&quot;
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
            {/* System Overview */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">System Overview</h2>

              <div className="grid grid-cols-5 gap-4">
                {systemOverviewPoints.map((point) => {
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

            {/* Repository Location */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Repository Location</h2>
              <div className="grid grid-cols-3 gap-4">
                {repoLocations.map((repo) => {
                  const Icon = repo.icon;
                  return (
                    <div
                      key={repo.name}
                      className="bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                      style={{ borderColor: repo.color }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className="w-5 h-5" style={{ color: repo.color }} />
                        <h3 className="text-sm font-medium" style={{ color: repo.color }}>
                          {repo.name}
                        </h3>
                      </div>
                      <code className="text-xs text-[#8b949e] font-mono block mb-2">{repo.path}</code>
                      <p className="text-xs text-[#6e7681]">{repo.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Architecture Diagram */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>

              <div className="flex items-center justify-center gap-6">
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Users</div>
                  <div className="text-xs text-[#6e7681]">Browser</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-28">
                  <Layout className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Frontend</div>
                  <div className="text-xs text-[#6e7681]">React + Vite</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-28">
                  <Server className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">API Server</div>
                  <div className="text-xs text-[#6e7681]">Rust + Axum</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-28">
                  <Database className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">SQLite</div>
                  <div className="text-xs text-[#6e7681]">Database</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-28">
                  <Bot className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">AI Agents</div>
                  <div className="text-xs text-[#6e7681]">MCP Protocol</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Structure View */}
        {activeView === "structure" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Project Structure</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Monorepo structure with Rust backend crates and React frontend.
              </p>

              <div className="bg-[#1e1e1e] rounded-lg p-4 font-mono text-sm">
                {projectStructure.map((item, i) => {
                  const Icon = item.icon;
                  const isFolder = item.path.endsWith("/");
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 py-1.5"
                      style={{ paddingLeft: `${item.indent * 16}px` }}
                    >
                      <Icon
                        className="w-4 h-4 flex-shrink-0"
                        style={{
                          color: isFolder
                            ? item.indent === 0
                              ? "#f0883e"
                              : "#58a6ff"
                            : "#6e7681",
                        }}
                      />
                      <span
                        className={isFolder ? "text-[#e6edf3]" : "text-[#8b949e]"}
                      >
                        {item.path.trim()}
                      </span>
                      <span className="text-[#6e7681] text-xs ml-auto">{item.description}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Crates Detail */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Rust Crates Overview</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <Package className="w-6 h-6 text-[#f0883e] mb-3" />
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">vibe-kanban-api</h3>
                  <p className="text-xs text-[#8b949e]">
                    Main HTTP server with Axum routes, handlers, and middleware.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <Code className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">vibe-kanban-types</h3>
                  <p className="text-xs text-[#8b949e]">
                    Shared type definitions, DTOs, and serialization logic.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <Database className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">vibe-kanban-db</h3>
                  <p className="text-xs text-[#8b949e]">
                    SQLx database layer with queries and migrations.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Technology View */}
        {activeView === "technology" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Technologies</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Technology stack powering the Vibe Kanban system.
              </p>

              <div className="space-y-3">
                {keyTechnologies.map((tech) => (
                  <div
                    key={tech.category}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                    style={{ borderColor: tech.color }}
                  >
                    <div className="w-32">
                      <span
                        className="text-sm font-medium px-3 py-1 rounded"
                        style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
                      >
                        {tech.category}
                      </span>
                    </div>
                    <div className="flex-1">
                      <span className="text-sm text-[#e6edf3] font-mono">{tech.tech}</span>
                    </div>
                    <div className="text-sm text-[#6e7681]">{tech.description}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Stack Visual */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Stack Layers</h2>
              <div className="space-y-3">
                {[
                  { layer: "Presentation", tech: "React + TypeScript + Tailwind", color: "#3fb950" },
                  { layer: "API Gateway", tech: "Axum HTTP Server", color: "#f0883e" },
                  { layer: "Business Logic", tech: "Rust Services + Handlers", color: "#58a6ff" },
                  { layer: "Data Access", tech: "SQLx Async Queries", color: "#a78bfa" },
                  { layer: "Storage", tech: "SQLite Database File", color: "#f85149" },
                ].map((layer, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
                    style={{ borderLeft: `4px solid ${layer.color}` }}
                  >
                    <div className="w-32 text-sm font-medium" style={{ color: layer.color }}>
                      {layer.layer}
                    </div>
                    <div className="text-sm text-[#8b949e]">{layer.tech}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* API View */}
        {activeView === "api" && (
          <div className="space-y-6">
            {/* Documented MCP Endpoints */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Documented via MCP</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                These endpoints are exposed through the Model Context Protocol for AI agent access.
              </p>

              <div className="space-y-2">
                {documentedEndpoints.map((endpoint, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded w-16 text-center ${
                        endpoint.method === "GET"
                          ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                          : endpoint.method === "POST"
                          ? "bg-[#3fb950]/20 text-[#3fb950]"
                          : endpoint.method === "PATCH"
                          ? "bg-[#f0883e]/20 text-[#f0883e]"
                          : "bg-[#f85149]/20 text-[#f85149]"
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <code className="text-sm text-[#e6edf3] font-mono flex-1">{endpoint.path}</code>
                    <span className="text-xs text-[#6e7681]">{endpoint.description}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Undocumented Internal Endpoints */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Undocumented Internal</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Internal endpoints used by the frontend but not exposed via MCP.
              </p>

              <div className="space-y-2">
                {internalEndpoints.map((endpoint, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded w-16 text-center ${
                        endpoint.method === "WS"
                          ? "bg-[#a78bfa]/20 text-[#a78bfa]"
                          : endpoint.method === "GET"
                          ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                          : "bg-[#3fb950]/20 text-[#3fb950]"
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <code className="text-sm text-[#e6edf3] font-mono flex-1">{endpoint.path}</code>
                    <span className="text-xs text-[#6e7681]">{endpoint.description}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Follow-Up API */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Follow-Up API</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Send messages to active agent sessions.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Request Format</h3>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`POST /api/follow-up
{
  "session_id": "uuid",
  "message": "string",
  "priority": "normal|high"
}`}
                  </pre>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">Response Format</h3>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "success": true,
  "message_id": "uuid",
  "queued_at": "timestamp"
}`}
                  </pre>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Database View */}
        {activeView === "database" && (
          <div className="space-y-6">
            {/* Database Location */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Database Schema</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#58a6ff]/10 rounded-lg p-4 flex-1">
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-5 h-5 text-[#58a6ff]" />
                    <div>
                      <span className="text-sm text-[#e6edf3]">SQLite Location:</span>
                      <code className="text-sm text-[#8b949e] font-mono ml-2">./data/vibe-kanban.db</code>
                    </div>
                  </div>
                </div>
                <div className="bg-[#3fb950]/10 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <RefreshCw className="w-5 h-5 text-[#3fb950]" />
                    <span className="text-sm text-[#3fb950]">SQLx Compile-Time Verification</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Tables */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Tables</h2>

              <div className="grid grid-cols-2 gap-4">
                {databaseTables.map((table) => (
                  <div
                    key={table.name}
                    className="bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                    style={{ borderColor: table.color }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Table className="w-4 h-4" style={{ color: table.color }} />
                      <h3 className="text-sm font-mono font-bold" style={{ color: table.color }}>
                        {table.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#6e7681] mb-3">{table.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {table.columns.map((col) => (
                        <span
                          key={col}
                          className="text-xs font-mono px-2 py-0.5 rounded bg-[#252525] text-[#8b949e]"
                        >
                          {col}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Schema Relationships */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Entity Relationships</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#58a6ff]/10 rounded-lg p-3 text-center">
                  <span className="text-xs text-[#58a6ff]">projects</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#3fb950]/10 rounded-lg p-3 text-center">
                  <span className="text-xs text-[#3fb950]">tasks</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#a78bfa]/10 rounded-lg p-3 text-center">
                  <span className="text-xs text-[#a78bfa]">workspaces</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center">
                  <span className="text-xs text-[#f0883e]">sessions</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#6e7681]/10 rounded-lg p-3 text-center">
                  <span className="text-xs text-[#6e7681]">messages</span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Chat Storage View */}
        {activeView === "chat-storage" && (
          <div className="space-y-6">
            {/* Key Insight Banner */}
            <div className="bg-[#f0883e]/10 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Split className="w-5 h-5 text-[#f0883e]" />
                <h3 className="text-lg font-semibold text-[#f0883e]">Dual Storage Architecture</h3>
              </div>
              <p className="text-sm text-[#e6edf3]">
                {chatStorageArchitecture.keyInsight}
              </p>
            </div>

            {/* Two Storage Systems Side by Side */}
            <div className="grid grid-cols-2 gap-6">
              {/* VK Database Storage */}
              <section className="bg-[#1e1e1e] rounded-xl p-6 border-t-4 border-[#58a6ff]">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-[#58a6ff]" />
                  <h2 className="text-lg font-semibold text-[#58a6ff]">{chatStorageArchitecture.vkDatabase.title}</h2>
                </div>
                <p className="text-sm text-[#8b949e] mb-4">
                  {chatStorageArchitecture.vkDatabase.description}
                </p>

                <div className="space-y-3">
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681]">Table:</span>
                    <code className="text-sm text-[#58a6ff] font-mono ml-2">{chatStorageArchitecture.vkDatabase.table}</code>
                  </div>
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681]">Format:</span>
                    <code className="text-sm text-[#3fb950] font-mono ml-2">{chatStorageArchitecture.vkDatabase.format}</code>
                  </div>
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681] block mb-2">Mechanism:</span>
                    <p className="text-xs text-[#e6edf3]">{chatStorageArchitecture.vkDatabase.mechanism}</p>
                  </div>
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681] block mb-2">Used For:</span>
                    <ul className="space-y-1">
                      {chatStorageArchitecture.vkDatabase.usedFor.map((use, i) => (
                        <li key={i} className="text-xs text-[#e6edf3] flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                          {use}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Claude Code Files */}
              <section className="bg-[#1e1e1e] rounded-xl p-6 border-t-4 border-[#a78bfa]">
                <div className="flex items-center gap-3 mb-4">
                  <FileJson className="w-6 h-6 text-[#a78bfa]" />
                  <h2 className="text-lg font-semibold text-[#a78bfa]">{chatStorageArchitecture.claudeCodeFiles.title}</h2>
                </div>
                <p className="text-sm text-[#8b949e] mb-4">
                  {chatStorageArchitecture.claudeCodeFiles.description}
                </p>

                <div className="space-y-3">
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681]">Location:</span>
                    <code className="text-xs text-[#a78bfa] font-mono ml-2 break-all">{chatStorageArchitecture.claudeCodeFiles.location}</code>
                  </div>
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681]">Format:</span>
                    <code className="text-sm text-[#3fb950] font-mono ml-2">{chatStorageArchitecture.claudeCodeFiles.format}</code>
                  </div>
                  <div className="bg-[#252525] rounded-lg p-3">
                    <span className="text-xs text-[#6e7681] block mb-2">Used For:</span>
                    <ul className="space-y-1">
                      {chatStorageArchitecture.claudeCodeFiles.usedFor.map((use, i) => (
                        <li key={i} className="text-xs text-[#e6edf3] flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                          {use}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            {/* Data Flow Diagram */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Data Flow Architecture</h2>

              <div className="flex flex-col items-center gap-4">
                {/* Claude Code at center */}
                <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-48">
                  <Bot className="w-8 h-8 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-sm text-[#f0883e] font-medium">Claude Code</div>
                  <div className="text-xs text-[#6e7681]">Running with --output-format=stream-json</div>
                </div>

                {/* Two arrows going down */}
                <div className="flex items-center gap-16">
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-[#6e7681] mb-2">writes to disk</div>
                    <ArrowRight className="w-5 h-5 text-[#a78bfa] rotate-90" />
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-[#6e7681] mb-2">stdout stream</div>
                    <ArrowRight className="w-5 h-5 text-[#58a6ff] rotate-90" />
                  </div>
                </div>

                {/* Two destinations */}
                <div className="flex items-center gap-8">
                  <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-48">
                    <FileJson className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                    <div className="text-sm text-[#a78bfa]">~/.claude/projects/</div>
                    <div className="text-xs text-[#6e7681]">Claude&apos;s own files</div>
                  </div>
                  <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-48">
                    <Database className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                    <div className="text-sm text-[#58a6ff]">VK SQLite DB</div>
                    <div className="text-xs text-[#6e7681]">execution_process_logs</div>
                  </div>
                </div>

                {/* Usage arrows */}
                <div className="flex items-center gap-8 mt-4">
                  <div className="flex flex-col items-center">
                    <ArrowRight className="w-5 h-5 text-[#a78bfa] rotate-90" />
                    <div className="text-xs text-[#6e7681] mt-2 text-center">
                      Claude Code reads<br />for session context
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <ArrowRight className="w-5 h-5 text-[#58a6ff] rotate-90" />
                    <div className="text-xs text-[#6e7681] mt-2 text-center">
                      VK UI reads<br />for chat display
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why This Matters */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Matters for My Jarvis</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Chat History</h3>
                  <p className="text-xs text-[#8b949e]">
                    We get chat persistence for FREE from VK&apos;s database. No need to parse Claude&apos;s files.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Page Reload</h3>
                  <p className="text-xs text-[#8b949e]">
                    When user reloads page, VK fetches from execution_process_logs table - instant chat restore.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Session Context</h3>
                  <p className="text-xs text-[#8b949e]">
                    Claude Code maintains its own context via its files - VK doesn&apos;t need to manage this.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Notifications View */}
        {activeView === "notifications" && (
          <div className="space-y-6">
            {/* What Exists */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What Exists</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Current notification capabilities in the system.
              </p>

              <div className="space-y-2">
                {notificationExists.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                    <span className="text-sm text-[#e6edf3]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* What Doesn't Exist Yet */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">What Doesn&apos;t Exist Yet</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Missing notification features that would enable better agent coordination.
              </p>

              <div className="space-y-2">
                {notificationMissing.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
                    <span className="text-sm text-[#e6edf3]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Notification Architecture Suggestion */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Suggested Architecture</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-3 text-center">
                  <Bot className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
                  <span className="text-xs text-[#6e7681]">Agent A</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center">
                  <MessageSquare className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <span className="text-xs text-[#f0883e]">Event Bus</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#252525] rounded-lg p-3 text-center">
                  <Bot className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
                  <span className="text-xs text-[#6e7681]">Agent B</span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Executors View */}
        {activeView === "executors" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Agent Executors</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Supported AI coding agents that can be orchestrated through Vibe Kanban.
              </p>

              <div className="space-y-3">
                {agentExecutors.map((executor) => (
                  <div
                    key={executor.key}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                    style={{ borderColor: executor.color }}
                  >
                    <div className="w-32">
                      <Bot className="w-5 h-5 inline mr-2" style={{ color: executor.color }} />
                      <span className="text-sm font-medium" style={{ color: executor.color }}>
                        {executor.name}
                      </span>
                    </div>
                    <div className="w-32">
                      <code className="text-xs font-mono bg-[#252525] px-2 py-1 rounded text-[#8b949e]">
                        {executor.key}
                      </code>
                    </div>
                    <div className="flex-1 text-sm text-[#6e7681]">{executor.description}</div>
                    <div>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          executor.status === "Supported"
                            ? "bg-[#3fb950]/20 text-[#3fb950]"
                            : executor.status === "Experimental"
                            ? "bg-[#f0883e]/20 text-[#f0883e]"
                            : "bg-[#6e7681]/20 text-[#6e7681]"
                        }`}
                      >
                        {executor.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Executor Configuration */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Executor Configuration</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Start workspace session with executor
POST /api/workspaces
{
  "task_id": "uuid",
  "executor": "CLAUDE_CODE",  // or CODEX, GEMINI, etc.
  "repos": [
    {
      "repo_id": "uuid",
      "base_branch": "main"
    }
  ],
  "variant": null  // Optional executor variant
}`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Building View */}
        {activeView === "building" && (
          <div className="space-y-6">
            {/* Development Commands */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Development</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Commands for local development and testing.
              </p>

              <div className="space-y-2">
                {devCommands.map((cmd, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <Terminal className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                    <code className="text-sm text-[#e6edf3] font-mono flex-1">{cmd.cmd}</code>
                    <span className="text-xs text-[#6e7681]">{cmd.description}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Production Commands */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Production Build</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Commands for building and deploying production releases.
              </p>

              <div className="space-y-2">
                {prodCommands.map((cmd, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <Play className="w-4 h-4 text-[#58a6ff] flex-shrink-0" />
                    <code className="text-sm text-[#e6edf3] font-mono flex-1">{cmd.cmd}</code>
                    <span className="text-xs text-[#6e7681]">{cmd.description}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Environment Setup */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Environment Setup</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-3">Prerequisites</h3>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>Rust 1.75+</div>
                    <div>Node.js 18+</div>
                    <div>SQLite 3.40+</div>
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Environment Variables</h3>
                  <div className="space-y-1 text-xs font-mono text-[#8b949e]">
                    <div>DATABASE_URL=./data/vibe-kanban.db</div>
                    <div>RUST_LOG=debug</div>
                    <div>PORT=8080</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Modifications View */}
        {activeView === "modifications" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Potential Modification Points</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Key areas for adding notification hooks and cross-session messaging capabilities.
              </p>

              <div className="space-y-4">
                {modificationPoints.map((point) => (
                  <div
                    key={point.area}
                    className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                    style={{ borderColor: point.color }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Wrench className="w-5 h-5" style={{ color: point.color }} />
                      <h3 className="text-sm font-bold" style={{ color: point.color }}>
                        {point.area}
                      </h3>
                    </div>
                    <div className="mb-3">
                      <code className="text-xs font-mono bg-[#252525] px-2 py-1 rounded text-[#8b949e]">
                        {point.file}
                      </code>
                    </div>
                    <p className="text-sm text-[#6e7681] mb-3">{point.description}</p>
                    <div className="bg-[#252525] rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-3 h-3 text-[#f0883e]" />
                        <span className="text-xs font-medium text-[#f0883e]">Suggestion:</span>
                      </div>
                      <p className="text-xs text-[#8b949e]">{point.suggestion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Implementation Roadmap */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Roadmap</h2>
              <div className="space-y-3">
                {[
                  { phase: "Phase 1", task: "Add events table for audit logging", status: "pending", color: "#58a6ff" },
                  { phase: "Phase 2", task: "Implement event bus for internal pub/sub", status: "pending", color: "#3fb950" },
                  { phase: "Phase 3", task: "Add WebSocket broadcast channels", status: "pending", color: "#a78bfa" },
                  { phase: "Phase 4", task: "Enable cross-session messaging API", status: "pending", color: "#f0883e" },
                  { phase: "Phase 5", task: "External integrations (Slack, email)", status: "future", color: "#6e7681" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
                    style={{ borderLeft: `4px solid ${item.color}` }}
                  >
                    <span
                      className="text-xs font-medium px-2 py-1 rounded"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      {item.phase}
                    </span>
                    <span className="text-sm text-[#e6edf3] flex-1">{item.task}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        item.status === "pending"
                          ? "bg-[#f0883e]/20 text-[#f0883e]"
                          : "bg-[#6e7681]/20 text-[#6e7681]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
