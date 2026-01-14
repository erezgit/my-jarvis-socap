---
id: "vibe-kanban"
title: "Vibe Kanban Architecture"
subtitle: "Task management and agent orchestration system"
order: 5
---

# Vibe Kanban Architecture

**Purpose:** Task management and multi-agent orchestration via Vibe Kanban
**Scope:** REST API, MCP integration, database schema, and notification systems
**Last Updated:** January 5, 2026

---

## System Overview

1. Full-stack Rust backend (Axum) + TypeScript/React frontend (Vite)
2. SQLite database with SQLx for persistence (projects, tasks, sessions, execution logs)
3. REST API at `localhost:3100` with undocumented `/api/sessions/{id}/follow-up` endpoint
4. MCP Server exposes tools for external LLM integration (list_tasks, create_task, etc.)
5. Git worktrees for isolated agent execution - each task gets its own branch

---

## Repository Location

**Fork:** https://github.com/erezgit/vibe-kanban
**Local:** `/Users/erezfern/Workspace/my-jarvis/spaces/my-jarvis-desktop/projects/vibe-kanban`
**Upstream:** https://github.com/BloopAI/vibe-kanban

---

## Project Structure

```
vibe-kanban/
├── crates/                    # Rust backend (51.7% of codebase)
│   ├── server/               # Main HTTP server (Axum)
│   │   ├── src/
│   │   │   ├── main.rs       # Entry point
│   │   │   ├── routes/       # API endpoints
│   │   │   │   ├── sessions/ # Session management + follow-up API
│   │   │   │   ├── task_attempts/
│   │   │   │   └── ...
│   │   │   ├── mcp/          # MCP server implementation
│   │   │   └── middleware/
│   │   └── bin/              # Binaries (type generation)
│   ├── db/                   # SQLx models + migrations
│   │   ├── src/models/       # Data models (session, workspace, task, etc.)
│   │   └── migrations/       # SQL migrations
│   ├── executors/            # Agent executors (Claude, Codex, Gemini, etc.)
│   │   └── src/
│   │       ├── executors/    # Per-agent implementations
│   │       └── actions/      # Execution actions (follow-up, initial request)
│   ├── services/             # Business logic services
│   ├── utils/                # Shared utilities
│   ├── deployment/           # Deployment logic
│   ├── local-deployment/     # Local container management
│   ├── remote/               # Remote deployment
│   └── review/               # Code review service
├── frontend/                 # React + TypeScript (45.4% of codebase)
│   └── src/
│       ├── components/       # UI components
│       ├── pages/            # Page components
│       │   └── settings/     # Settings including notifications
│       ├── hooks/            # React hooks
│       ├── contexts/         # React contexts
│       ├── stores/           # State management
│       └── types/            # TypeScript types
├── shared/                   # Generated types (Rust → TypeScript via ts-rs)
├── remote-frontend/          # Remote deployment UI
├── npx-cli/                  # npm package wrapper
├── docs/                     # Documentation
└── scripts/                  # Build/dev scripts
```

---

## Key Technologies

| Layer | Technology | Purpose |
|-------|------------|---------|
| Backend | Rust + Axum | HTTP server, API routes |
| Database | SQLite + SQLx | Persistence, migrations |
| Frontend | React + TypeScript + Vite | Web UI |
| Styling | Tailwind CSS | UI styling |
| Types | ts-rs | Rust → TypeScript type generation |
| Package | npm (npx) | Distribution via npx vibe-kanban |

---

## REST API Endpoints (Key for Our Integration)

### Documented (via MCP)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/projects` | GET | List all projects |
| `/api/tasks` | GET/POST | List/create tasks |
| `/api/tasks/{id}` | GET/PUT/DELETE | Task CRUD |
| `/api/workspaces` | POST | Create workspace for task |

### Undocumented (Internal - We Discovered)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/sessions/{id}/follow-up` | POST | **Send message to running agent** |
| `/api/sessions/{id}/queue` | GET/POST/DELETE | Message queue management |
| `/api/execution-processes/{id}/raw-logs/ws` | WS | WebSocket for raw logs |
| `/api/execution-processes/{id}/normalized-logs/ws` | WS | WebSocket for normalized logs |

### Follow-Up API (Critical for Orchestration)

**Endpoint:** `POST /api/sessions/{session_id}/follow-up`

**Request:**
```json
{
  "prompt": "Your message to the agent",
  "variant": "optional-executor-variant",
  "retry_process_id": "optional-uuid-to-retry-from",
  "force_when_dirty": false,
  "perform_git_reset": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "execution-process-uuid",
    "session_id": "session-uuid",
    "status": "running"
  }
}
```

**Source:** `crates/server/src/routes/sessions/mod.rs:100-251`

---

## Database Schema (SQLite)

**Location:** `~/Library/Application Support/ai.bloop.vibe-kanban/db.sqlite`

### Key Tables

| Table | Purpose |
|-------|---------|
| `projects` | Project metadata |
| `tasks` | Task definitions |
| `workspaces` | Git worktree associations |
| `sessions` | Agent sessions (tied to workspaces) |
| `execution_processes` | Individual execution runs |
| `execution_process_logs` | JSONL conversation logs |
| `coding_agent_turns` | Summarized agent turns |
| `scratches` | Draft messages, follow-up drafts |

### Getting Session ID from Task

```sql
SELECT lower(printf('%s-%s-%s-%s-%s',
  substr(hex(s.id),1,8),
  substr(hex(s.id),9,4),
  substr(hex(s.id),13,4),
  substr(hex(s.id),17,4),
  substr(hex(s.id),21,12)
))
FROM sessions s
JOIN workspaces w ON s.workspace_id = w.id
WHERE w.task_id = X'TASK_ID_HEX'
ORDER BY s.created_at DESC LIMIT 1;
```

---

## Notification System (Current State)

### What Exists

| Feature | Location | How It Works |
|---------|----------|--------------|
| Sound notifications | `frontend/src/pages/settings/GeneralSettings.tsx` | Browser plays audio file when task completes |
| Push notifications | Same file | Browser Notification API |

### What Doesn't Exist (Yet)

- **No cross-session messaging** - agents can't notify each other
- **No webhook callbacks** - no external notification on completion
- **No script execution hook** - can't run arbitrary script on notification

### Relevant PRs (Not Merged)

| PR | Feature | Status |
|----|---------|--------|
| #1716 | Browser notifications + **script execution** | Open |
| #1109 | Webhook notifications (Slack, Discord, etc.) | Draft |
| #1642 | ntfy push notifications | Open |

---

## Agent Executors

Each agent type has its own executor in `crates/executors/src/executors/`:

| Agent | File | Notes |
|-------|------|-------|
| Claude Code | `claude.rs` | Primary executor |
| OpenAI Codex | `codex.rs` + `codex/` | Multi-file implementation |
| Gemini CLI | `gemini.rs` | Google's agent |
| Cursor Agent | `cursor.rs` | Cursor IDE agent |
| Amp | `amp.rs` | Sourcegraph agent |
| Copilot | `copilot.rs` | GitHub Copilot |
| OpenCode | `opencode.rs` | Open source agent |
| Qwen Code | `qwen.rs` | Alibaba's agent |
| Droid | `droid.rs` | Factory Droid agent |

### Follow-Up Execution

**File:** `crates/executors/src/actions/coding_agent_follow_up.rs`

When a follow-up message is sent:

1. Load executor profile from previous execution
2. Get agent session ID from last coding agent turn
3. Spawn follow-up process with prompt + session context
4. Agent maintains conversation history

---

## Building & Running

### Development

```bash
# Install dependencies
pnpm install

# Run dev (frontend + backend)
pnpm run dev

# Backend only (watch mode)
pnpm run backend:dev:watch

# Frontend only
pnpm run frontend:dev

# Type generation (Rust → TypeScript)
pnpm run generate-types
```

### Production Build

```bash
# Build npx package
pnpm run build:npx

# Package for npm
cd npx-cli && pnpm pack
```

### Running Our Fork

```bash
cd /Users/erezfern/Workspace/my-jarvis/spaces/my-jarvis-desktop/projects/vibe-kanban

# Option 1: Dev mode
pnpm run dev

# Option 2: Build and run
cargo build --release
./target/release/vibe-kanban
```

---

## Potential Modification Points

### Adding Notification Script Hook (Like PR #1716)

1. **Config:** Add `notification_script` field to config schema
   - `crates/server/src/` - Rust types
   - `shared/types.ts` - TypeScript types (auto-generated)

2. **Frontend:** Add UI in `frontend/src/pages/settings/GeneralSettings.tsx`
   - Text input for script path
   - Environment variables display

3. **Backend:** Add script execution in notification trigger
   - Find where notifications are triggered (task completion events)
   - Execute script with VK_ environment variables

### Adding Cross-Session Messaging

1. **New MCP Tool:** `send_session_message`
   - Add to `crates/server/src/mcp/`
   - Register in tool list

2. **Event Subscription:** Allow sessions to subscribe to task events
   - Add event bus or pub/sub in `crates/services/`
   - Trigger on task status changes
