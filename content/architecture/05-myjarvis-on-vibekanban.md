# My Jarvis on Vibe Kanban - Architecture

## Executive Summary

This document outlines the architecture for rebuilding **My Jarvis** using **Vibe Kanban (VK)** as the foundation. The core philosophy is **minimal changes to VK's codebase** - we inherit VK's battle-tested architecture for agent orchestration, session management, and real-time communication, then layer My Jarvis's unique identity on top.

### Why VK as Foundation

1. **Proven Multi-Agent Orchestration** - VK already handles spawning, monitoring, and communicating with multiple coding agents (Claude Code, Codex, Cursor, Gemini, etc.)
2. **Real-Time Streaming** - WebSocket-based architecture for instant updates
3. **Rust + React Stack** - High-performance backend with modern frontend
4. **Session & Workspace Model** - Exactly maps to Jarvis's conversation + agent execution pattern
5. **We Have the Source** - Full access at `/Users/erezfern/Workspace/jarvis/my-jarvis/vibe-kanban/`

### What We're Building

My Jarvis = Vibe Kanban + Chat-Centric UI + Dynamic React Rendering + Multi-Tenant Auth

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           MY JARVIS                                      │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                    VIBE KANBAN CORE                                │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                │ │
│  │  │   Session   │  │  Workspace  │  │   Executor  │                │ │
│  │  │ Management  │  │   System    │  │   System    │                │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                    MY JARVIS LAYER                                 │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                │ │
│  │  │  Jarvis UI  │  │   Dynamic   │  │  Supabase   │                │ │
│  │  │   (Chat)    │  │React Render │  │    Auth     │                │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Critical Architecture Decisions (from design discussions)

These decisions were made during architecture planning sessions and override any conflicting information:

### Deployment Split for Cost Optimization

**DO NOT bundle React and Rust together.** Keep them separate for cost reasons:

- **React frontend** → Vercel (static files, CDN, always on, cheap)
- **Rust backend (agent machines)** → Fly.io (can auto-sleep after 5 min inactivity)

The agent machines are expensive (one per user). If we bundled React into the Rust container, the machine could never sleep because it needs to serve the frontend. By keeping them separate:
- Vercel serves static files (pennies)
- Fly.io machines sleep when user is inactive (saves $$$)
- Machine wakes on WebSocket connection attempt

### WebSocket Architecture

WebSockets **bypass Vercel entirely**. Vercel has timeout limits that don't work for long-running agent sessions.

```
User Browser
    │
    ├── HTTPS (static files) ──────────► Vercel (React app)
    │
    └── WebSocket (real-time) ──────────► Fly.io (Rust backend)
```

The React app knows the Fly.io URL and connects directly for all WebSocket and API calls.

### Three Data Concerns

| Data Type | Storage | Backup Strategy |
|-----------|---------|-----------------|
| **VK operational data** (projects, tasks, sessions) | Shared Supabase Postgres | Supabase handles it |
| **Claude's conversation memory** | Persistent volume (per user machine) | Claude Code manages it |
| **User's My Jarvis App content** | Persistent volume (per user machine) | Periodic Git commit + push |

**Key insight:** The My Jarvis App files live on the persistent volume. Git is just for backup. Jarvis commits and pushes periodically. If machine dies, restore from Git. But day-to-day, everything runs from the persistent volume.

### Database Multi-Tenancy

Add `user_id` only to **top-level tables** (projects, repos). Everything else inherits isolation through foreign keys:

```
projects (user_id)
  → tasks (project_id)
    → workspaces (task_id)
      → sessions (workspace_id)
```

One shared Postgres in Supabase. All queries filter by user_id at the project level.

---

## 1. System Overview

### High-Level Architecture

```
                                    ┌─────────────────────┐
                                    │      USERS          │
                                    │  (Web Browser)      │
                                    └──────────┬──────────┘
                                               │
                                               ▼
                           ┌───────────────────────────────────────┐
                           │         VERCEL CDN                    │
                           │   (React Frontend - Static)           │
                           │   - Jarvis Chat Interface             │
                           │   - Agent Status Panels               │
                           │   - Dynamic React Preview             │
                           │   - Supabase Auth (client-side)       │
                           └───────────────────┬───────────────────┘
                                               │
                                               │ HTTPS + WebSocket
                                               ▼
                           ┌───────────────────────────────────────┐
                           │         FLY.IO                        │
                           │   (Rust Backend - Axum)               │
                           │   ┌─────────────────────────────────┐ │
                           │   │       Vibe Kanban Core          │ │
                           │   │  - Session/Workspace Routes     │ │
                           │   │  - Executor Management          │ │
                           │   │  - Container Orchestration      │ │
                           │   │  - Real-time Event Streaming    │ │
                           │   └─────────────────────────────────┘ │
                           │   ┌─────────────────────────────────┐ │
                           │   │       My Jarvis Extensions      │ │
                           │   │  - JWT Auth Middleware          │ │
                           │   │  - User Isolation Layer         │ │
                           │   │  - React Preview Server         │ │
                           │   └─────────────────────────────────┘ │
                           └───────────────────┬───────────────────┘
                                               │
                      ┌────────────────────────┼────────────────────────┐
                      │                        │                        │
                      ▼                        ▼                        ▼
              ┌───────────────┐       ┌───────────────┐       ┌───────────────┐
              │   SQLite/     │       │    Docker     │       │    Claude     │
              │   Postgres    │       │  Containers   │       │  Anthropic    │
              │   Database    │       │  (Agents)     │       │    API        │
              └───────────────┘       └───────────────┘       └───────────────┘
```

### Component Relationships

| Component | Source | Purpose |
|-----------|--------|---------|
| Session Manager | VK `crates/db/src/models/session.rs` | Manages conversation sessions |
| Workspace Manager | VK `crates/db/src/models/workspace.rs` | Manages agent workspaces (branches, containers) |
| Task System | VK `crates/db/src/models/task.rs` | Tracks tickets/tasks with status |
| Executor System | VK `crates/executors/` | Spawns and manages coding agents |
| Container Service | VK `crates/server/src/routes/containers.rs` | Docker container lifecycle |
| Frontend Chat | VK `frontend/src/components/ui-new/primitives/conversation/` | Chat UI components |
| Auth Layer | NEW (Supabase + JWT) | Multi-tenant authentication |
| React Preview | NEW | Dynamic app rendering |

---

## 2. VK Foundation Analysis

### What VK Provides Out of the Box

#### 2.1 Database Schema (SQLite)

**Key Tables** (from `crates/db/src/models/`):

```sql
-- Projects: Top-level grouping
projects (
  id UUID PRIMARY KEY,
  name TEXT,
  remote_project_id UUID,  -- For multi-tenant linking
  created_at, updated_at
)

-- Tasks: Work items (Our "tickets")
tasks (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects,
  title TEXT,
  description TEXT,
  status TEXT CHECK(status IN ('todo','inprogress','inreview','done','cancelled')),
  parent_workspace_id UUID,  -- For task hierarchies
  created_at, updated_at
)

-- Workspaces: Agent execution environments
workspaces (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks,
  branch TEXT,           -- Git branch name
  container_ref TEXT,    -- Docker container ID
  agent_working_dir TEXT,
  archived BOOLEAN,
  pinned BOOLEAN,
  created_at, updated_at
)

-- Sessions: Conversation threads within workspaces
sessions (
  id UUID PRIMARY KEY,
  workspace_id UUID REFERENCES workspaces,
  executor TEXT,  -- 'CLAUDE_CODE', 'CODEX', 'GEMINI', etc.
  created_at, updated_at
)

-- Execution Processes: Individual agent runs
execution_processes (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions,
  status TEXT,  -- 'running', 'completed', 'failed', 'killed'
  run_reason TEXT,  -- 'codingagent', 'setupscript', 'devserver'
  created_at, completed_at
)
```

**VK File Reference:** `crates/db/src/models/mod.rs`

#### 2.2 Session & Workspace Lifecycle

```
User Creates Task
      │
      ▼
┌─────────────────┐
│   Task Created  │  (status: 'todo')
│   project_id    │
│   title, desc   │
└────────┬────────┘
         │
         │ Start Workspace
         ▼
┌─────────────────┐
│ Workspace Created│  (branch: 'vk/xxx-task-name')
│ task_id         │
│ container_ref   │
└────────┬────────┘
         │
         │ Create Session
         ▼
┌─────────────────┐
│ Session Created │  (executor: 'CLAUDE_CODE')
│ workspace_id    │
└────────┬────────┘
         │
         │ User Sends Message
         ▼
┌─────────────────┐
│ExecutionProcess │  (status: 'running')
│ session_id      │
│ run_reason:     │
│ 'codingagent'   │
└────────┬────────┘
         │
         │ Agent Completes
         ▼
┌─────────────────┐
│ExecutionProcess │  (status: 'completed')
│ completed_at    │
└─────────────────┘
```

**VK File References:**
- Task creation: `crates/server/src/routes/tasks.rs`
- Workspace creation: `crates/server/src/routes/task_attempts.rs`
- Session management: `crates/server/src/routes/sessions/mod.rs`
- Follow-up API: `crates/server/src/routes/sessions/mod.rs:100` (`follow_up` function)

#### 2.3 Executor System

VK supports multiple coding agents via a unified interface:

```rust
// From crates/executors/src/executors/mod.rs
pub enum CodingAgent {
    ClaudeCode,    // Claude Code CLI
    Amp,           // Anthropic Amp
    Gemini,        // Google Gemini CLI
    Codex,         // OpenAI Codex
    Opencode,      // Opencode
    CursorAgent,   // Cursor
    QwenCode,      // Qwen
    Copilot,       // GitHub Copilot
    Droid,         // Droid
}

// Each executor implements StandardCodingAgentExecutor trait
#[async_trait]
pub trait StandardCodingAgentExecutor {
    async fn spawn(
        &self,
        current_dir: &Path,
        prompt: &str,
        env: &ExecutionEnv,
    ) -> Result<SpawnedChild, ExecutorError>;

    async fn spawn_follow_up(
        &self,
        current_dir: &Path,
        prompt: &str,
        session_id: &str,
        env: &ExecutionEnv,
    ) -> Result<SpawnedChild, ExecutorError>;
}
```

**Key Insight:** VK already handles multi-agent orchestration. My Jarvis simply needs to present a unified "Jarvis" interface that dispatches to these executors.

**VK File References:**
- Executor trait: `crates/executors/src/executors/mod.rs:192-230`
- Claude Code executor: `crates/executors/src/executors/claude.rs`
- Codex executor: `crates/executors/src/executors/codex/`

### What We Keep Unchanged

1. **Database Schema** - Use VK's existing tables (tasks, workspaces, sessions, execution_processes)
2. **Executor System** - All coding agent integrations
3. **Container Management** - Docker orchestration for agent isolation
4. **Real-time Streaming** - WebSocket event system
5. **Git Operations** - Branch management, diff streaming
6. **Log Processing** - Normalized log parsing and streaming

### What Needs Modification

| Area | Current VK | My Jarvis Modification |
|------|------------|------------------------|
| **UI Layout** | Kanban board focus | Chat-centric interface |
| **Auth** | Local-only or OAuth | Supabase multi-tenant |
| **User Model** | Single user | User isolation via `user_id` |
| **Frontend** | Task-based navigation | Conversation-based navigation |
| **Preview** | File tree + code view | Live React app rendering |

---

## 3. Chat-Centric Interface

### Jarvis as Main Chat

The core UX shift: **One persistent chat IS the Jarvis conversation.**

```
┌─────────────────────────────────────────────────────────────────────────┐
│ MY JARVIS                                                        [−][□][×]
├─────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐ ┌─────────────────────────────────────┐ ┌─────────────────┐ │
│ │ History │ │          JARVIS CHAT                │ │  ACTIVE AGENTS  │ │
│ │         │ │                                     │ │                 │ │
│ │ ○ Conv 1│ │ ┌─────────────────────────────────┐ │ │ ┌─────────────┐ │ │
│ │ ○ Conv 2│ │ │ User: Help me build a feature   │ │ │ │ Agent #1    │ │ │
│ │ ○ Conv 3│ │ └─────────────────────────────────┘ │ │ │ Researching │ │ │
│ │         │ │ ┌─────────────────────────────────┐ │ │ │ ████░░░ 60% │ │ │
│ │ ● Active│ │ │ Jarvis: I'll dispatch an agent  │ │ │ └─────────────┘ │ │
│ │         │ │ │ to research the codebase...     │ │ │ ┌─────────────┐ │ │
│ │         │ │ └─────────────────────────────────┘ │ │ │ Agent #2    │ │ │
│ │         │ │                                     │ │ │ Implementing│ │ │
│ │         │ │ ┌─────────────────────────────────┐ │ │ │ ████████░ 90│ │ │
│ │         │ │ │ [Type message to Jarvis...]     │ │ │ └─────────────┘ │ │
│ │         │ │ └─────────────────────────────────┘ │ │                 │ │
│ └─────────┘ └─────────────────────────────────────┘ └─────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### VK Session Model → Jarvis Conversation

| VK Concept | My Jarvis Concept |
|------------|-------------------|
| Project | User's workspace |
| Task | Conversation thread |
| Workspace | Agent execution context |
| Session | Single agent conversation |
| Execution Process | Agent action/response |

### How This Maps to VK's Session Model

```
VK Structure:                    My Jarvis View:
─────────────                    ────────────────
Project                          User Account
  └── Task                       └── Conversation (visible in sidebar)
       └── Workspace                  └── Jarvis Context (branch, state)
            └── Session                    └── Agent Dispatch
                 └── Execution                  └── Agent Action
```

**Key Change:** In VK, users explicitly create Tasks and then Workspaces. In My Jarvis, the user just types a message. We auto-create the Task/Workspace behind the scenes:

```javascript
// Pseudocode for Jarvis message handling
async function handleUserMessage(message, userId) {
  // Get or create user's default project
  let project = await getOrCreateProject(userId);

  // Create a new "conversation" (task)
  let task = await createTask({
    project_id: project.id,
    title: message.slice(0, 50),  // First 50 chars as title
    description: message,
    status: 'inprogress'
  });

  // Create workspace for this conversation
  let workspace = await createWorkspace({
    task_id: task.id,
    branch: `jarvis/${task.id.slice(0,8)}`
  });

  // Create session with default executor
  let session = await createSession({
    workspace_id: workspace.id,
    executor: 'CLAUDE_CODE'  // Jarvis's default
  });

  // Send the message
  await sendFollowUp(session.id, message);
}
```

### UI Layout Changes Needed

**VK Frontend Structure:**
```
frontend/src/
├── components/ui-new/
│   ├── containers/
│   │   └── WorkspacesLayout.tsx      # Main layout container
│   │   └── WorkspacesMainContainer.tsx
│   ├── views/
│   │   └── WorkspacesSidebar.tsx     # Left sidebar
│   │   └── WorkspacesMain.tsx        # Main content area
│   └── primitives/conversation/
│       ├── ChatAssistantMessage.tsx  # AI message bubble
│       ├── ChatUserMessage.tsx       # User message bubble
│       ├── ChatEntryContainer.tsx    # Message wrapper
│       └── ChatMarkdown.tsx          # Markdown renderer
```

**Changes Required:**

1. **WorkspacesLayout.tsx** - Restructure from 3-pane (sidebar, tasks, workspace) to chat-centric
2. **WorkspacesSidebar.tsx** - Show conversation history instead of task list
3. **WorkspacesMain.tsx** - Focus on chat, move agent panels to right side
4. **New Component: ActiveAgentsPanel** - Shows parallel agent executions

**VK File Reference:** `frontend/src/components/ui-new/containers/WorkspacesLayout.tsx`

---

## 4. Kanban as History

### DONE = Completed Conversations

Instead of a Kanban board, we show chat history:

```
┌─────────────────────────────────────────────────────────────────────┐
│ CONVERSATION HISTORY                                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│ 📅 Today                                                            │
│ ├── "Help me build a feature for..." (10 min ago)                  │
│ └── "Debug the authentication bug..." (2 hr ago)                    │
│                                                                     │
│ 📅 Yesterday                                                        │
│ ├── "Research VK architecture..." ✓ Complete                        │
│ └── "Set up deployment pipeline..." ✓ Complete                      │
│                                                                     │
│ 📅 Last Week                                                        │
│ └── ... (collapsed)                                                 │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Mapping to VK's Task Model

| Task Status | My Jarvis Meaning |
|-------------|-------------------|
| `todo` | Draft conversation (not started) |
| `inprogress` | Active conversation with running agents |
| `inreview` | Waiting for user review |
| `done` | Completed conversation |
| `cancelled` | Abandoned/deleted conversation |

### Database Query for History

```sql
-- Get user's conversation history
SELECT t.id, t.title, t.status, t.created_at, t.updated_at,
       (SELECT COUNT(*) FROM workspaces w WHERE w.task_id = t.id) as agent_count,
       (SELECT MAX(ep.completed_at)
        FROM execution_processes ep
        JOIN sessions s ON ep.session_id = s.id
        JOIN workspaces w ON s.workspace_id = w.id
        WHERE w.task_id = t.id) as last_activity
FROM tasks t
JOIN projects p ON t.project_id = p.id
WHERE p.user_id = $1  -- Multi-tenant filter (new column)
ORDER BY t.updated_at DESC;
```

**VK File Reference:** `crates/db/src/models/task.rs:137-213` (find_by_project_id_with_attempt_status)

---

## 5. Parallel Agent Execution

### VK's Existing Multi-Agent Support

VK already supports multiple workspaces per task, and multiple sessions per workspace:

```rust
// From crates/db/src/models/workspace.rs
pub async fn fetch_all(
    pool: &SqlitePool,
    task_id: Option<Uuid>,
) -> Result<Vec<Self>, WorkspaceError>

// From crates/db/src/models/session.rs
pub async fn find_by_workspace_id(
    pool: &SqlitePool,
    workspace_id: Uuid,
) -> Result<Vec<Self>, sqlx::Error>
```

### Agent Panel Design

Each running agent appears as a collapsible panel:

```
┌─────────────────────────────────────────┐
│ 🤖 Agent: Research                      │
│ Status: Running                    [↔️]  │
├─────────────────────────────────────────┤
│ > Searching codebase for patterns...    │
│ > Found 15 relevant files               │
│ > Analyzing authentication module...    │
│                                         │
│ ████████████░░░░░░░░ 65%               │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ 🤖 Agent: Implementation                │
│ Status: Completed ✓                [↔️]  │
├─────────────────────────────────────────┤
│ Created 3 files, modified 2 files       │
│                                         │
│ [View Changes] [Merge to Main]          │
└─────────────────────────────────────────┘
```

### Session Management for Parallel Agents

```javascript
// Dispatch multiple agents in parallel
async function dispatchAgents(conversationId, tasks) {
  const task = await getTask(conversationId);

  return Promise.all(tasks.map(async (agentTask, index) => {
    // Create separate workspace for each agent
    const workspace = await createWorkspace({
      task_id: task.id,
      branch: `jarvis/${task.id.slice(0,8)}-agent-${index}`
    });

    // Create session
    const session = await createSession({
      workspace_id: workspace.id,
      executor: agentTask.executor || 'CLAUDE_CODE'
    });

    // Start agent execution
    return sendFollowUp(session.id, agentTask.prompt);
  }));
}
```

**VK File References:**
- Workspace creation: `crates/server/src/routes/task_attempts.rs`
- Session follow-up: `crates/server/src/routes/sessions/mod.rs:100`

---

## 6. Dynamic React App Rendering

### The Vision

Instead of showing a file tree and code diffs, My Jarvis renders a **LIVE React application** that updates in real-time as agents make changes.

```
┌────────────────────────────────────────────────────────────────────────┐
│ JARVIS CHAT                              │  LIVE PREVIEW              │
├──────────────────────────────────────────┼─────────────────────────────┤
│                                          │  ┌─────────────────────────┐│
│ User: Add a dark mode toggle             │  │  MY APP                 ││
│                                          │  ├─────────────────────────┤│
│ Jarvis: I'll add a dark mode toggle.     │  │  [🌙] Dark Mode: ON     ││
│ Agent is implementing now...             │  │                         ││
│                                          │  │  Content goes here...   ││
│ ████████████░░░░ 75%                     │  │                         ││
│                                          │  │                         ││
│                                          │  └─────────────────────────┘│
│                                          │                             │
│                                          │  Components updated:        │
│                                          │  • ThemeContext.tsx ✓       │
│                                          │  • Header.tsx ✓             │
│                                          │  • App.css ✓                │
└──────────────────────────────────────────┴─────────────────────────────┘
```

### Implementation Options

#### Option A: Vite Dev Server (Recommended)

Run a Vite dev server alongside the Rust backend on Fly.io:

```
┌────────────────────────────────────────────────────────────┐
│                      FLY.IO MACHINE                         │
│  ┌──────────────────┐    ┌───────────────────────────────┐ │
│  │  Rust Backend    │    │  Vite Dev Server               │ │
│  │  (Port 3100)     │◄───│  (Port 5173)                   │ │
│  │                  │    │                                 │ │
│  │  - API routes    │    │  - Hot module replacement       │ │
│  │  - WebSocket     │    │  - Watch mode on workspace      │ │
│  │  - Auth          │    │  - Instant preview updates      │ │
│  └──────────────────┘    └───────────────────────────────┘ │
│           │                          │                      │
│           ▼                          ▼                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            User's Workspace Directory                 │  │
│  │  /workspaces/{user_id}/{workspace_id}/               │  │
│  │  └── src/                                            │  │
│  │      ├── App.tsx    ◄── Agent modifies               │  │
│  │      ├── index.tsx  ◄── Vite watches                 │  │
│  │      └── ...                                          │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

**Pros:**
- Fastest hot reload (<100ms)
- Full React features (hooks, context, etc.)
- Standard development experience
- VK already uses Vite for its own frontend

**Cons:**
- Requires running Node.js alongside Rust
- Memory overhead per user
- Complexity of multi-process orchestration

**Implementation:**
```rust
// Pseudocode for Vite process management
struct VitePreviewManager {
    processes: HashMap<Uuid, Child>,  // workspace_id -> vite process
}

impl VitePreviewManager {
    async fn start_preview(&mut self, workspace_id: Uuid, path: &Path) -> Result<u16, Error> {
        // Find available port
        let port = find_available_port(5173..6000);

        // Start Vite in the workspace directory
        let child = Command::new("npx")
            .args(["vite", "--port", &port.to_string(), "--host", "0.0.0.0"])
            .current_dir(path)
            .spawn()?;

        self.processes.insert(workspace_id, child);
        Ok(port)
    }
}
```

#### Option B: In-Browser Bundling (Sandpack-style)

Use a WebContainer or Sandpack to bundle and run React in the browser:

```javascript
// Using @codesandbox/sandpack-client
import { SandpackClient } from '@codesandbox/sandpack-client';

const client = new SandpackClient(iframe, {
  files: {
    '/App.tsx': { code: appCode },
    '/index.tsx': { code: entryCode },
    // ... other files from workspace
  },
  entry: '/index.tsx',
});

// When agent updates a file
async function handleFileUpdate(path, content) {
  await client.updateFile(path, content);
}
```

**Pros:**
- No server-side process needed
- Works in any browser
- Sandpack is battle-tested (used by CodeSandbox)

**Cons:**
- Limited to ~5000 files
- No access to Node.js APIs
- Slower initial load
- Some npm packages don't work

#### Option C: iframe with Hot Reload

Embed the workspace's running dev server in an iframe:

```html
<iframe
  src="https://preview-{workspace_id}.fly.dev:5173"
  title="Live Preview"
/>
```

**Pros:**
- Complete isolation
- Full React/Node.js support
- Easy to implement

**Cons:**
- Cross-origin restrictions
- Authentication complexity
- More Fly.io resources needed

### Recommended Approach

**Start with Option A (Vite Dev Server)** because:
1. VK already uses Vite internally
2. Fastest hot reload experience
3. Full React ecosystem support
4. Can optimize resources with workspace pooling

### How This Replaces File Tree/Preview

| VK Feature | My Jarvis Replacement |
|------------|----------------------|
| File Tree Panel | Component list (derived from Vite) |
| Code Preview | Live rendered app |
| Diff View | Still available in "Changes" tab |
| Terminal Output | Agent output in chat + logs panel |

**VK File References:**
- Current preview: `frontend/src/components/ui-new/containers/PreviewBrowserContainer.tsx`
- File tree: `frontend/src/components/ui-new/containers/FileTreeContainer.tsx`

---

## 7. Multi-Tenant Architecture

### User Isolation Model

Every database table needs a `user_id` foreign key for isolation:

```sql
-- Add user_id to projects
ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES users(id);

-- Add user_id index for fast filtering
CREATE INDEX idx_projects_user_id ON projects(user_id);

-- All queries filter by user_id
SELECT * FROM projects WHERE user_id = $1;
SELECT t.* FROM tasks t
  JOIN projects p ON t.project_id = p.id
  WHERE p.user_id = $1;
```

### Database Schema Changes

**New Table: users**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  supabase_id TEXT UNIQUE,  -- Link to Supabase auth
  name TEXT,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free',  -- 'free', 'pro', 'enterprise'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Modified Tables:**
```sql
-- projects: add user_id
ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES users(id);

-- All downstream tables inherit isolation via project_id
-- (tasks → project_id → user_id)
-- (workspaces → task_id → project_id → user_id)
```

### Session/Workspace Per User

```
User A                           User B
───────                          ───────
Project (user_id=A)              Project (user_id=B)
├── Task 1                       ├── Task 1
│   └── Workspace               │   └── Workspace
│       └── Session              │       └── Session
└── Task 2                       └── Task 2
    └── Workspace                   └── Workspace
        └── Session                     └── Session
```

**VK File References:**
- Project model: `crates/db/src/models/project.rs`
- Remote auth: `crates/remote/src/auth/`

---

## 8. Authentication & Security

### Supabase Integration

**Frontend Auth Flow:**

```
┌─────────────────────┐
│   React Frontend    │
│   (Vercel)          │
└──────────┬──────────┘
           │
           │ 1. User clicks "Login"
           ▼
┌─────────────────────┐
│   Supabase Auth     │
│   - Google OAuth    │
│   - GitHub OAuth    │
│   - Magic Link      │
└──────────┬──────────┘
           │
           │ 2. Returns JWT + user info
           ▼
┌─────────────────────┐
│   React Frontend    │
│   - Store JWT       │
│   - Set auth header │
└──────────┬──────────┘
           │
           │ 3. API calls with Authorization: Bearer <jwt>
           ▼
┌─────────────────────┐
│   Rust Backend      │
│   (Fly.io)          │
│   - Validate JWT    │
│   - Extract user_id │
│   - Filter by user  │
└─────────────────────┘
```

**Frontend Implementation:**

```typescript
// lib/supabase.ts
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
}
```

### JWT Flow with Rust Backend

VK already has JWT infrastructure in `crates/remote/src/auth/jwt.rs`:

```rust
// From crates/remote/src/auth/jwt.rs
pub struct AccessTokenClaims {
    pub sub: Uuid,           // user_id
    pub session_id: Uuid,    // auth session
    pub iat: i64,            // issued at
    pub exp: i64,            // expires at
    pub aud: String,         // audience
}

impl JwtService {
    pub fn verify_access_token(&self, token: &str) -> Result<AccessTokenDetails, JwtError> {
        // ... validation logic
    }
}
```

**Integration with Supabase:**

```rust
// New: middleware to validate Supabase JWT
pub async fn require_supabase_auth<B>(
    State(config): State<AppConfig>,
    TypedHeader(auth): TypedHeader<Authorization<Bearer>>,
    mut request: Request<B>,
    next: Next<B>,
) -> Result<Response, ApiError> {
    // Validate JWT with Supabase's public key
    let claims = validate_supabase_jwt(auth.token(), &config.supabase_jwt_secret)?;

    // Get or create user in our database
    let user = get_or_create_user(&claims.sub, &claims.email).await?;

    // Add user to request extensions
    request.extensions_mut().insert(user);

    Ok(next.run(request).await)
}
```

### User Data Isolation

All API routes must filter by user:

```rust
// Before (single-user VK)
pub async fn get_projects(
    State(deployment): State<DeploymentImpl>,
) -> Result<ResponseJson<ApiResponse<Vec<Project>>>, ApiError> {
    let projects = Project::find_all(&deployment.db().pool).await?;
    Ok(ResponseJson(ApiResponse::success(projects)))
}

// After (multi-tenant My Jarvis)
pub async fn get_projects(
    State(deployment): State<DeploymentImpl>,
    Extension(user): Extension<User>,  // From auth middleware
) -> Result<ResponseJson<ApiResponse<Vec<Project>>>, ApiError> {
    let projects = Project::find_by_user_id(&deployment.db().pool, user.id).await?;
    Ok(ResponseJson(ApiResponse::success(projects)))
}
```

**VK File References:**
- JWT Service: `crates/remote/src/auth/jwt.rs`
- Auth middleware: `crates/remote/src/auth/middleware.rs`
- OAuth providers: `crates/remote/src/auth/provider.rs`

---

## 9. Frontend Architecture

### React (NOT Next.js)

My Jarvis frontend is a **pure React SPA**, not Next.js:

**Why React over Next.js:**
- All logic in Rust backend (no server functions needed)
- Simpler deployment (static files on CDN)
- VK's frontend is already React + Vite
- Faster builds, smaller bundle

### Vercel Deployment

```
┌─────────────────────────────────────────────────────────────┐
│                        VERCEL                                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Static Build Output                     │   │
│  │                                                      │   │
│  │  /                                                   │   │
│  │  ├── index.html          (SPA entry)                │   │
│  │  ├── assets/                                         │   │
│  │  │   ├── index-xxx.js    (React bundle)             │   │
│  │  │   └── index-xxx.css   (Styles)                   │   │
│  │  └── favicon.ico                                     │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Build Command: pnpm run build                              │
│  Output Dir: dist/                                          │
│  Install Command: pnpm install                              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Communication with Rust Backend

All API calls go to Fly.io:

```typescript
// lib/api.ts
const API_BASE = process.env.VITE_API_URL || 'https://api.myjarvis.io';

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAuthToken();

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(response.status, await response.json());
  }

  return response.json();
}

// WebSocket connection
export function createWebSocket(sessionId: string): WebSocket {
  const token = getAuthToken();
  return new WebSocket(`wss://api.myjarvis.io/ws/${sessionId}?token=${token}`);
}
```

### State Management Approach

VK uses React Context + custom hooks. We inherit this pattern:

```typescript
// contexts/JarvisContext.tsx
interface JarvisState {
  currentConversation: Conversation | null;
  conversations: Conversation[];
  activeAgents: Agent[];
  user: User | null;
}

export const JarvisContext = createContext<JarvisState | null>(null);

export function JarvisProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(jarvisReducer, initialState);

  // WebSocket for real-time updates
  useEffect(() => {
    if (state.currentConversation) {
      const ws = createWebSocket(state.currentConversation.sessionId);
      ws.onmessage = (event) => {
        dispatch({ type: 'WS_MESSAGE', payload: JSON.parse(event.data) });
      };
      return () => ws.close();
    }
  }, [state.currentConversation?.sessionId]);

  return (
    <JarvisContext.Provider value={{ ...state, dispatch }}>
      {children}
    </JarvisContext.Provider>
  );
}
```

**VK File References:**
- Workspace context: `frontend/src/contexts/WorkspaceContext.tsx`
- Entries context: `frontend/src/contexts/EntriesContext.tsx`
- Layout store: `frontend/src/stores/useLayoutStore.ts`

---

## 10. Backend Architecture

### Rust + Axum (from VK)

VK's backend is already production-ready Rust with Axum:

```
crates/
├── server/                    # Main web server
│   └── src/
│       ├── main.rs            # Entry point
│       ├── app.rs             # Axum app setup
│       └── routes/            # API endpoints
│           ├── sessions/      # Session management
│           ├── tasks.rs       # Task CRUD
│           ├── task_attempts.rs  # Workspace creation
│           └── ...
│
├── db/                        # Database layer
│   └── src/
│       ├── lib.rs             # SQLx pool setup
│       └── models/            # Database models
│           ├── session.rs
│           ├── workspace.rs
│           ├── task.rs
│           └── ...
│
├── executors/                 # Agent execution
│   └── src/
│       ├── executors/         # Agent implementations
│       │   ├── claude.rs
│       │   ├── codex/
│       │   └── ...
│       └── actions/           # Execution actions
│
├── remote/                    # Remote/cloud deployment
│   └── src/
│       ├── auth/              # Authentication
│       ├── routes/            # Remote API routes
│       └── db/                # Remote-specific DB
│
└── services/                  # Shared services
    └── src/
        └── container.rs       # Docker management
```

### API Routes Needed

| Route | Method | Purpose | VK Source |
|-------|--------|---------|-----------|
| `/api/auth/login` | POST | Supabase auth callback | NEW |
| `/api/users/me` | GET | Current user profile | NEW |
| `/api/conversations` | GET | List conversations | `routes/tasks.rs` (modified) |
| `/api/conversations` | POST | Create conversation | `routes/tasks.rs` (modified) |
| `/api/conversations/:id` | GET | Get conversation | `routes/tasks.rs` |
| `/api/conversations/:id/messages` | POST | Send message | `routes/sessions/mod.rs:follow_up` |
| `/api/conversations/:id/agents` | GET | List agents | `routes/task_attempts.rs` |
| `/api/agents/:id` | GET | Agent status | `routes/execution_processes.rs` |
| `/api/preview/:workspace_id` | GET | Preview URL | NEW |
| `/ws/:session_id` | WS | Real-time updates | `routes/events.rs` |

### Database Layer

VK uses SQLx with compile-time query verification:

```rust
// Example from crates/db/src/models/task.rs
pub async fn find_by_id(pool: &SqlitePool, id: Uuid) -> Result<Option<Self>, sqlx::Error> {
    sqlx::query_as!(
        Task,
        r#"SELECT id as "id!: Uuid",
                  project_id as "project_id!: Uuid",
                  title,
                  description,
                  status as "status!: TaskStatus",
                  ...
           FROM tasks
           WHERE id = $1"#,
        id
    )
    .fetch_optional(pool)
    .await
}
```

### Fly.io Deployment

```toml
# fly.toml
app = "myjarvis-api"
primary_region = "sjc"

[build]
  dockerfile = "Dockerfile.server"

[env]
  RUST_LOG = "info"
  DATABASE_URL = "sqlite:///data/jarvis.db"

[mounts]
  source = "jarvis_data"
  destination = "/data"

[[services]]
  internal_port = 3100
  protocol = "tcp"

  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443
```

**VK File References:**
- Server main: `crates/server/src/main.rs`
- App setup: `crates/server/src/app.rs`
- Routes: `crates/server/src/routes/`

---

## 11. Implementation Roadmap

### Phase 1: Core Chat + Auth (Week 1-2)

**Goal:** Basic Jarvis chat working with Supabase auth

**Tasks:**
1. Fork VK frontend, restructure to chat-centric layout
2. Add Supabase auth to React frontend
3. Add user_id column to projects table
4. Create auth middleware for Rust backend
5. Modify project/task routes to filter by user_id
6. Deploy frontend to Vercel, backend to Fly.io

**Deliverable:** Users can log in and have a basic conversation with Jarvis

### Phase 2: Agent Panels (Week 3-4)

**Goal:** Show parallel agent executions in UI

**Tasks:**
1. Create ActiveAgentsPanel component
2. Modify WorkspacesLayout for chat + agents layout
3. Implement agent status streaming
4. Add agent dispatch UI (from Jarvis chat)
5. Implement conversation history sidebar

**Deliverable:** Users can dispatch multiple agents and see their progress

### Phase 3: Dynamic React Rendering (Week 5-6)

**Goal:** Live React preview of user's project

**Tasks:**
1. Set up Vite preview server management
2. Create PreviewContainer component with iframe
3. Implement file change → preview refresh pipeline
4. Add component list derived from workspace
5. Implement workspace isolation for previews

**Deliverable:** Users see their React app update live as agents make changes

### Phase 4: Multi-Tenant Production (Week 7-8)

**Goal:** Production-ready multi-tenant system

**Tasks:**
1. Load testing and optimization
2. Workspace cleanup automation
3. Rate limiting and usage quotas
4. Billing integration (Stripe)
5. Monitoring and alerting
6. Documentation and onboarding flow

**Deliverable:** Production launch with paying users

---

## 12. VK Code Reference Map

Quick reference for finding VK code related to each feature:

| Feature | VK Path | Key Functions |
|---------|---------|---------------|
| **Session Management** | `crates/db/src/models/session.rs` | `find_by_workspace_id`, `create` |
| **Workspace Management** | `crates/db/src/models/workspace.rs` | `load_context`, `create`, `find_by_id_with_status` |
| **Task CRUD** | `crates/db/src/models/task.rs` | `find_by_project_id_with_attempt_status`, `create`, `update` |
| **Follow-up API** | `crates/server/src/routes/sessions/mod.rs` | `follow_up` (line 100) |
| **Executor System** | `crates/executors/src/executors/mod.rs` | `CodingAgent` enum, `StandardCodingAgentExecutor` trait |
| **Claude Code Executor** | `crates/executors/src/executors/claude.rs` | `spawn`, `spawn_follow_up` |
| **Container Service** | `crates/server/src/routes/containers.rs` | Container lifecycle |
| **Event Streaming** | `crates/server/src/routes/events.rs` | WebSocket handling |
| **Auth (remote)** | `crates/remote/src/auth/` | `JwtService`, `require_session` |
| **Chat Components** | `frontend/src/components/ui-new/primitives/conversation/` | `ChatUserMessage`, `ChatAssistantMessage` |
| **Layout** | `frontend/src/components/ui-new/containers/WorkspacesLayout.tsx` | Main layout component |
| **Sidebar** | `frontend/src/components/ui-new/views/WorkspacesSidebar.tsx` | Left navigation |
| **Chat Input** | `frontend/src/components/ui-new/primitives/SessionChatBox.tsx` | Message input |
| **Workspace Context** | `frontend/src/contexts/WorkspaceContext.tsx` | React context for workspace state |
| **Entries Context** | `frontend/src/contexts/EntriesContext.tsx` | Chat message state |

---

## Summary

My Jarvis on Vibe Kanban is a **layer on top of VK**, not a replacement. We:

1. **Inherit** VK's session/workspace/executor architecture
2. **Restructure** the UI from kanban-centric to chat-centric
3. **Add** Supabase multi-tenant authentication
4. **Replace** file preview with live React rendering
5. **Keep** all the complex agent orchestration logic unchanged

The result is a conversational AI assistant (Jarvis) that orchestrates multiple coding agents while showing users a live preview of their application - all built on VK's proven infrastructure.

---

*Architecture Document v1.0*
*Created: January 14, 2026*
*For: My Jarvis - Ticket #208*
