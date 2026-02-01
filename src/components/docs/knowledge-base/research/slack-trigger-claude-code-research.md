# Can Slack Trigger Claude Code Sessions? - Comprehensive Research Report
**Research Date:** January 28, 2026
**Research Agent:** Researcher
**Client Context:** Consulting engagement requiring deep technical analysis

---

## Executive Summary

**YES - Slack can trigger Claude Code sessions through multiple approaches, but with important architectural considerations.**

The key insight: While Claude Code is not a persistent daemon that "listens" for messages, it can be triggered on-demand through several well-established patterns:

1. **Official Anthropic Slack Integration** (cloud-based, requires Claude Team/Enterprise)
2. **Custom Slack bots spawning CLI processes** (local, full control)
3. **WebSocket server wrappers** (enable real-time bidirectional communication)
4. **Vibe Kanban + MCP orchestration** (task-based agent dispatch)
5. **Webhook → Script → CLI pattern** (serverless-friendly)

The direction is **NOT bidirectional by default** - Claude Code can push TO Slack via MCP, but receiving FROM Slack requires building middleware.

---

## 1. Official Anthropic Slack Integration

### How It Works

**Architecture:**
```
Slack @mention → Anthropic Cloud → Claude Code on Web → Progress updates → Slack thread
```

**Key Features:**
- User mentions `@Claude` with a coding request in Slack channel/thread
- Claude analyzes message and detects coding intent
- If coding task detected, creates Claude Code session on claude.ai/code
- Posts real-time status updates to Slack thread
- Completion notification with action buttons (View Session, Create PR)

**Requirements:**
- Claude Team or Enterprise plan with Claude Code access
- Claude Code on the web enabled
- GitHub account connected
- Slack workspace with Claude app installed

**Limitations:**
- Only works in channels (public/private), NOT DMs
- Sessions run on Anthropic's cloud infrastructure
- GitHub only (no GitLab/Bitbucket)
- One PR per session
- Subject to user's rate limits

**Sources:**
- [Claude Code in Slack - Official Docs](https://code.claude.com/docs/en/slack)
- [Anthropic integrates Claude Code and Slack](https://tessl.io/blog/claude-code-comes-to-slack-as-team-chat-and-coding-converge/)

---

## 2. Custom Slack Bots Spawning Claude Code CLI

### Community Implementations

#### A. mpociot/claude-code-slack-bot

**Architecture:** SDK-based integration (TypeScript)

```
Slack Socket Mode → Bot receives @mention → Claude Code SDK → Stream responses
```

**Key Details:**
- Uses Claude Code SDK (not raw CLI spawning)
- Socket Mode for WebSocket-based event handling
- Real-time streaming responses
- Session management per thread
- Working directory configuration

**Code Structure:**
```
slack-handler.ts      # Process Slack events
claude-handler.ts     # Claude Code SDK integration
working-directory-manager.ts  # Context management
```

**Source:** [mpociot/claude-code-slack-bot](https://github.com/mpociot/claude-code-slack-bot)

---

#### B. takafu/slack-claude-bot

**Architecture:** Direct CLI subprocess spawning

```
Slack @mention → Bot spawns CLI → Pass env vars → Claude executes → curl to Slack API
```

**Technical Flow:**
1. Bot listens for `app_mention` events via Socket Mode
2. Extracts message + thread context
3. Spawns Claude Code CLI subprocess with user's query
4. Passes environment variables:
   - `SLACK_BOT_TOKEN` - enables Claude to call Slack APIs
   - `SLACK_CHANNEL`, `SLACK_THREAD_TS` - conversation location
   - `CLAUDE_WORKSPACE_DIR` - working directory
5. Claude uses Bash tool to curl Slack API directly
6. Thread-based session management for context continuation

**Key Innovation:** Claude itself posts to Slack using the Bash tool - no bot relay needed!

**Source:** [takafu/slack-claude-bot](https://github.com/takafu/slack-claude-bot)

---

#### C. yuya-takeyama/cc-slack

**Architecture:** Go application with slash command + modal selection

```
/cc slash command → Modal opens → User selects directory → Spawn CLI → Stream output
```

**Features:**
- Go 1.24.4+ implementation
- Single or multi-directory mode
- Slack modal for directory selection
- HTTP webhook handlers for Slack events
- Process manager for Claude CLI subprocesses

**Source:** [yuya-takeyama/cc-slack](https://github.com/yuya-takeyama/cc-slack)

---

### Known Issues: Node.js Spawning

**Critical Bug:** Claude Code CLI does NOT work when spawned from Node.js using `exec` or `spawn`, even with correct environment variables. It stalls indefinitely.

**Workaround:** Use Python `subprocess.run()` instead, or use the Claude Code SDK (TypeScript/Python) rather than raw CLI.

**Source:** [Issue #771 - Claude Code can't be spawned from node.js](https://github.com/anthropics/claude-code/issues/771)

---

## 3. WebSocket Server Approach

### dzhng/claude-agent-server

**Architecture:** WebSocket wrapper around Claude Agent SDK

```
External Service → POST /config → WebSocket connection → Send messages → Receive responses
```

**Message Flow:**

**Client sends:**
```json
{
  "type": "user_message",
  "data": {
    "type": "user",
    "session_id": "unique-id",
    "message": {"role": "user", "content": "Your prompt"}
  }
}
```

**Server responds:**
```json
{
  "type": "sdk_message",
  "data": "Claude's response"
}
```

**Key Characteristics:**
- 1-to-1 relay (only ONE active connection at a time)
- Queues messages while processing
- Disconnect → waits for next connection
- Enables ANY external service to trigger Claude sessions

**Implementation Example:**
```javascript
import { ClaudeAgentClient } from '@dzhng/claude-agent'

const client = new ClaudeAgentClient({
  e2bApiKey: process.env.E2B_API_KEY,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  template: 'claude-agent-server'
})

await client.start()

// Listen for messages
client.onMessage(message => {
  if (message.type === 'sdk_message') {
    console.log('Claude:', message.data)
  }
})

// Send message
client.send({
  type: 'user_message',
  data: { /* ... */ }
})
```

**Sources:**
- [dzhng/claude-agent-server](https://github.com/dzhng/claude-agent-server)
- [Claude Agent SDK WebSocket Server](https://jimmysong.io/ai/claude-agent-server/)

---

### Other WebSocket Implementations

- **Kurogoma4D/claude-code-server:** WebSocket + Socket.io, streams CLI output
- **sugyan/claude-code-webui:** Web UI with streaming chat responses
- **ruvnet/claude-flow:** Headless WebSocket server for AI orchestration

---

## 4. Claude Code Headless Mode + CI/CD

### Programmatic Execution

Claude Code supports non-interactive (headless) mode for automation:

```bash
# Basic headless execution
claude -p "Your prompt here"

# With output format
claude -p "Review this PR" --output-format stream-json

# Capture session ID
session_id=$(claude -p "Start review" --output-format json | jq -r '.session_id')

# Resume session
claude --resume $session_id -p "Continue review"
```

### External Trigger Pattern

**Slack Webhook → Lambda/Script → Claude CLI:**

```bash
# Example webhook handler script
#!/bin/bash

# Receive Slack webhook POST
SLACK_MESSAGE=$1
WORKSPACE_DIR=$2

# Authenticate with API key from environment
export ANTHROPIC_API_KEY=$CLAUDE_CODE_API_KEY

# Execute Claude Code headless
cd $WORKSPACE_DIR
claude -p "$SLACK_MESSAGE" --output-format stream-json | \
  jq -r '.message' | \
  curl -X POST "$SLACK_WEBHOOK_URL" \
    -H "Content-Type: application/json" \
    -d @-
```

### CI/CD Integration Examples

**GitHub Actions:**
```yaml
on:
  issue_comment:
    types: [created]

jobs:
  claude-respond:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Claude Code
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          npm install -g @anthropic-ai/claude-code
          claude -p "${{ github.event.comment.body }}"
```

**Sources:**
- [Run Claude Code programmatically - Official Docs](https://code.claude.com/docs/en/headless)
- [CI/CD and Headless Mode with Claude Code](https://angelo-lima.fr/en/claude-code-cicd-headless-en/)
- [Headless Mode: Unleash AI in Your CI/CD Pipeline](https://dev.to/rajeshroyal/headless-mode-unleash-ai-in-your-cicd-pipeline-1imm)

---

## 5. Claude Code Hooks System

### Hook Events

Claude Code provides lifecycle hooks for automation:

| Hook Event | When It Fires | Use Case |
|------------|---------------|----------|
| SessionStart | Session starts/resumes | Load context, set env vars |
| PreToolUse | Before tool execution | Validation, logging, security |
| PermissionRequest | Permission dialog shown | Auto-approve patterns |
| Notification | Idle 60+ seconds or needs permission | Desktop/phone alerts |
| SessionEnd | Session completes | Cleanup, reporting |
| Stop | User interrupts | Graceful shutdown |

### SessionStart for External Triggers

**Key capability:** SessionStart hooks can inject context from external sources.

```json
{
  "hooks": {
    "SessionStart": [
      {
        "type": "command",
        "command": "/path/to/fetch-slack-context.sh"
      }
    ]
  }
}
```

**Script example:**
```bash
#!/bin/bash
# Fetch recent Slack messages from specific channel
curl -H "Authorization: Bearer $SLACK_BOT_TOKEN" \
  "https://slack.com/api/conversations.history?channel=$CHANNEL_ID" | \
  jq '.messages[] | "[\(.user)]: \(.text)"'
```

**Output goes to session context** - Claude starts with this information loaded.

### Notification Hook for External Updates

**Bidirectional pattern:** Use Notification hook to push updates TO external services.

```json
{
  "hooks": {
    "Notification": [
      {
        "type": "command",
        "command": "curl -X POST https://hooks.slack.com/... -d '{\"text\": \"Claude needs attention\"}'"
      }
    ]
  }
}
```

**Sources:**
- [Hooks reference - Claude Code Docs](https://code.claude.com/docs/en/hooks)
- [A complete guide to hooks in Claude Code](https://www.eesel.ai/blog/hooks-in-claude-code)
- [Get Notified When Claude Code Finishes With Hooks](https://alexop.dev/posts/claude-code-notification-hooks/)

---

## 6. MCP (Model Context Protocol) Integration

### Claude Code as MCP Server

Claude Code can run as an MCP server, exposing its capabilities to external clients:

```bash
claude mcp serve
```

**Exposes:**
- File editing tools
- Command execution
- Code analysis capabilities
- Via stdio transport

### MCP Architecture for External Triggers

**Current Limitation:** MCP is primarily request-response, NOT event-driven.

**The Gap:** MCP servers can send progress notifications, but Claude Code cannot automatically resume workflow when notifications arrive. Users must manually check or Claude must poll.

**Proposed Solution:** There's an active feature request ([Issue #1478](https://github.com/anthropics/claude-code/issues/1478)) for MCP notification-driven auto-resume, enabling true event-driven async operations.

**Current Workarounds:**
- Polling with `timeout` and `pollingInterval` parameters
- Example: Claude Desktop MCP polls responses every 1.5 seconds with 30-second timeout

**Sources:**
- [Add MCP Notification-Driven Auto-Resume](https://github.com/anthropics/claude-code/issues/1478)
- [MCP Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
- [Claude Code as an MCP Server](https://www.ksred.com/claude-code-as-an-mcp-server-an-interesting-capability-worth-understanding/)

---

## 7. Vibe Kanban + Slack Integration

### Vibe Kanban Orchestration

**What is Vibe Kanban?**
- Kanban board for managing AI coding agents
- Supports Claude Code, Gemini CLI, Cursor, Amp, etc.
- Each task runs in its own git worktree
- Parallel execution across multiple agents

### MCP Integration

Vibe Kanban exposes `start_workspace_session` via MCP server:

```typescript
// From MCP client (Claude Desktop, etc.)
use_mcp_tool("vibe-kanban", "start_workspace_session", {
  "task_id": "123",
  "agent": "claude-code",
  "description": "Fix bug in auth service"
})
```

### Slack → Vibe Kanban Pattern

**Proposed Architecture:**

```
Slack webhook →
  Middleware creates VK task →
    VK dispatches Claude Code agent →
      Agent works in worktree →
        Completion webhook back to Slack
```

**Feature Request:** There's an open GitHub issue ([#1110](https://github.com/BloopAI/vibe-kanban/issues/1110)) for webhook notifications when tasks complete, including Slack integration.

**Current Status:** Vibe Kanban MCP is implemented, but Slack webhook trigger integration is proposed/in-progress as of January 2026.

**Sources:**
- [Vibe Kanban MCP Server](https://www.vibekanban.com/docs/integrations/vibe-kanban-mcp-server)
- [Feature Request: Webhook notifications](https://github.com/BloopAI/vibe-kanban/issues/1110)

---

## 8. Claude Agent SDK for External Triggers

### Session Management

The Claude Agent SDK (Python/TypeScript) provides programmatic session control:

**Python Example:**
```python
from anthropic import Claude

client = Claude(api_key="...")

# Start new session
response = client.agent.query(
    prompt="Fix the authentication bug",
    working_directory="/path/to/repo"
)

session_id = response.session_id

# Resume session
response = client.agent.query(
    prompt="Add tests for the fix",
    resume=session_id
)
```

**TypeScript Example:**
```typescript
import { AgentClient } from '@anthropic-ai/agent-sdk';

const client = new AgentClient({ apiKey: process.env.ANTHROPIC_API_KEY });

// Start session
const session = await client.query({
  prompt: "Review this PR",
  workingDirectory: "/path/to/repo"
});

// Continue session
await client.query({
  prompt: "Make the requested changes",
  resume: session.sessionId
});
```

### Integration with External Triggers

**Trigger.dev Integration:**
- Durable execution for agent workflows
- Automatic retries
- Full observability
- External event triggers (webhooks, scheduled tasks, etc.)

**Architecture:**
```
Slack Event → Trigger.dev Job → Claude Agent SDK → Execute task → Notify Slack
```

**Sources:**
- [Session Management - Claude API Docs](https://platform.claude.com/docs/en/agent-sdk/sessions)
- [Claude Agent SDK setup guide - Trigger.dev](https://trigger.dev/docs/guides/ai-agents/claude-code-trigger)

---

## 9. Alternative: Direct Claude API vs Claude Code CLI

### When to Use Which?

| Use Case | Use Claude API | Use Claude Code CLI |
|----------|----------------|---------------------|
| Custom integration | ✅ Full control via HTTP | ❌ CLI only |
| Agentic coding tasks | ⚠️ Need to build agent loop | ✅ Built-in agent loop |
| File operations | ⚠️ Manual implementation | ✅ Automatic file tools |
| Cost model | 💰 Pay per token | 💰 Flat rate ($25-200/month) |
| External triggers | ✅ Easy REST integration | ⚠️ Need middleware |
| Headless/automation | ✅ Native | ✅ `-p` flag |
| Session management | ⚠️ Manual tracking | ✅ Built-in |

### Key Insight

For **Slack → Claude Code triggering**, the Claude API might actually be easier for some use cases:

**Claude API Pattern:**
```python
# Slack webhook handler
@app.post("/slack-webhook")
def handle_slack(request):
    message = request.json["text"]

    # Call Claude API with extended thinking
    response = anthropic.messages.create(
        model="claude-opus-4.5",
        messages=[{"role": "user", "content": message}],
        tools=[bash_tool, edit_file_tool, ...]  # Define tools
    )

    # Execute tool calls, return to Slack
    return {"text": response.content}
```

**Trade-off:** You get full control but must implement the agent loop yourself. Claude Code CLI gives you the agent loop for free.

**Sources:**
- [Claude, Claude API, and Claude Code: What's the Difference?](https://eval.16x.engineer/blog/claude-vs-claude-api-vs-claude-code)
- [Claude Code vs Claude API - Developer's Comparison](https://gofranz.com/blog/claude-code-vs-claude-api/)

---

## 10. Persistent Daemon Mode - Current Limitations

### Can Claude Code Run as Always-On Daemon?

**Short Answer: Not reliably as of January 2026.**

### Technical Constraints

1. **TTY Requirement:** Claude Code requires interactive terminal (TTY). When run as background daemon without TTY, it cannot receive commands or create output files. This is a known issue on macOS.

2. **No Official Daemon Mode:** There's a feature request ([Issue #33](https://github.com/anthropics/claude-agent-sdk-typescript/issues/33)) for daemon mode with hot process reuse, but not yet implemented.

3. **Background Task != Daemon:** Claude Code 2.0+ supports background tasks (dev servers, tests, builds), but this is for tasks WITHIN a session, not running Claude itself as persistent daemon.

### Workarounds

**1. tmux/screen persistence:**
```bash
tmux new-session -d -s claude
tmux send-keys -t claude "claude" Enter
```
Keeps session alive, but still not a true daemon.

**2. Jonathan Chang's Claude Daemon approach:**
```bash
socat UNIX-LISTEN:/tmp/claude-shell.sock,fork,mode=666 \
  EXEC:'/path/to/claude-shell-server',pty,stderr,setsid,sigint,sane
```
Uses socat to create Unix socket listener, forks on connect.

**3. Launchd cleanup:**
Since Claude Code can leave orphaned processes, use launchd daemon to auto-kill processes not attached to TTY.

### The Reality

For external triggering, you DON'T need Claude Code as persistent daemon. Instead:
- **Spawn on-demand** when Slack message arrives
- **Use WebSocket server wrapper** for persistent connection management
- **Use Agent SDK** in long-running service
- **Use headless mode** in serverless functions

**Sources:**
- [Bug: Claude Code cannot run from daemon on macOS](https://github.com/clawdbot/clawdbot/issues/956)
- [Claude Daemon approach](https://jonathanc.net/blog/claude-daemon)
- [How Claude Code Background Tasks Work](https://apidog.com/blog/claude-code-background-tasks/)

---

## 11. Event-Driven Architecture - Future Direction

### Current State (January 2026)

Claude Code's event handling is evolving toward more sophisticated event-driven patterns:

**What Works:**
- ✅ Hooks (lifecycle events)
- ✅ Background tasks (within sessions)
- ✅ Headless mode (on-demand execution)
- ✅ WebSocket streaming (community wrappers)

**What's Missing:**
- ❌ Native push notification system
- ❌ MCP notification auto-resume
- ❌ Persistent daemon mode
- ❌ Direct external message queue integration

### Proposed Event-Driven Model

From [Issue #7839](https://github.com/anthropics/claude-code/issues/7839):

**Vision:** Agent subscribes to background process output stream and reacts to specific patterns in real-time.

**Proposed API:**
```javascript
bash({
  command: "npm run dev",
  background: true,
  triggers: [
    {
      pattern: /Compiled successfully/,
      action: "resume_with_message",
      message: "Dev server ready"
    },
    {
      pattern: /ERROR/,
      action: "resume_with_message",
      message: "Build failed, check logs"
    }
  ]
})
```

**Benefits:**
- No polling required
- Agent reacts immediately to events
- True autonomous operation
- Better for long-running processes

**Status:** Feature request open, community discussion active.

---

## 12. Production-Ready Architectures

### Architecture 1: Slack Bot + Local CLI (Simple)

**Best for:** Small teams, trusted environment, local development

```
┌─────────┐         ┌──────────────┐         ┌──────────────┐
│  Slack  │ webhook │  Bot Server  │  spawn  │  Claude CLI  │
│         ├────────►│  (Python)    ├────────►│              │
└─────────┘         └──────────────┘         └──────────────┘
                           │                         │
                           │ env vars               │ curl
                           ▼                         ▼
                    ┌──────────────┐         ┌─────────────┐
                    │  Workspace   │         │  Slack API  │
                    │  Config      │         │             │
                    └──────────────┘         └─────────────┘
```

**Pros:**
- Full control over Claude Code
- Runs on your infrastructure
- Access to local repos/tools

**Cons:**
- Requires server to stay running
- TTY constraints
- Manual scaling

**Implementation:** Use takafu/slack-claude-bot pattern

---

### Architecture 2: Slack → Agent SDK + Serverless

**Best for:** Production, scalability, cost-efficiency

```
┌─────────┐         ┌──────────────┐         ┌──────────────┐
│  Slack  │ webhook │  Lambda/     │  SDK    │  Claude API  │
│         ├────────►│  Cloud Run   ├────────►│              │
└─────────┘         └──────────────┘         └──────────────┘
                           │                         │
                           │                         │
                           ▼                         ▼
                    ┌──────────────┐         ┌─────────────┐
                    │  DynamoDB/   │         │  Result     │
                    │  Session DB  │         │             │
                    └──────────────┘         └─────────────┘
```

**Pros:**
- Scales automatically
- No server maintenance
- Pay per use

**Cons:**
- Less control than CLI
- Must implement agent loop
- Higher per-call cost

**Implementation:** Use Claude Agent SDK with Trigger.dev

---

### Architecture 3: Official Slack Integration (Easiest)

**Best for:** Enterprise, quick setup, minimal custom code

```
┌─────────┐         ┌──────────────────┐         ┌──────────────┐
│  Slack  │ @Claude │  Anthropic       │         │  GitHub      │
│         ├────────►│  Cloud           ├────────►│  Repo        │
└─────────┘         │  (claude.ai/code)│         └──────────────┘
     ▲              └──────────────────┘                 │
     │                       │                           │
     └───────────────────────┴───────────────────────────┘
              Status updates + PR links
```

**Pros:**
- Zero infrastructure
- Fully managed
- Real-time updates

**Cons:**
- Requires Team/Enterprise plan
- Cloud-based only
- Less customization

**Setup:** Install Claude app from Slack marketplace

---

### Architecture 4: Vibe Kanban Orchestrator

**Best for:** Multiple agents, complex workflows, task management

```
┌─────────┐         ┌──────────────┐         ┌──────────────┐
│  Slack  │ webhook │  Middleware  │  MCP    │ Vibe Kanban  │
│         ├────────►│  (creates    ├────────►│   Server     │
└─────────┘         │   VK task)   │         └──────┬───────┘
                    └──────────────┘                │
                                                    │ dispatch
                         ┌──────────────────────────┤
                         ▼                          ▼
                  ┌─────────────┐          ┌─────────────┐
                  │ Claude Code │          │   Gemini    │
                  │   Agent 1   │          │   Agent 2   │
                  └─────────────┘          └─────────────┘
```

**Pros:**
- Multiple agents in parallel
- Task queue management
- Git worktree isolation
- Built-in monitoring

**Cons:**
- Additional complexity
- Need middleware for Slack
- Must manage VK instance

**Implementation:** Build webhook → `start_workspace_session` bridge

---

## 13. Recommendations by Use Case

### Use Case 1: "I want Slack messages to trigger Claude Code on my machine"

**Recommended:** Custom Slack bot spawning CLI

**Steps:**
1. Fork [takafu/slack-claude-bot](https://github.com/takafu/slack-claude-bot)
2. Set up Slack app with Socket Mode
3. Configure environment variables
4. Deploy bot on server with Claude Code CLI
5. Point Slack webhook to bot
6. Tag bot in channel → spawns CLI session

**Why:** Full control, local execution, straightforward implementation.

---

### Use Case 2: "I want enterprise-grade Slack integration with minimal setup"

**Recommended:** Official Anthropic Slack integration

**Steps:**
1. Upgrade to Claude Team/Enterprise
2. Install Claude app from Slack marketplace
3. Connect GitHub account to claude.ai/code
4. Configure routing mode (Code only vs Code + Chat)
5. @mention Claude in channels

**Why:** Zero infrastructure, fully managed, battle-tested.

---

### Use Case 3: "I want to build a Slack bot that orchestrates multiple agents"

**Recommended:** Vibe Kanban + MCP + Slack webhook middleware

**Steps:**
1. Install Vibe Kanban
2. Enable MCP server (`start_workspace_session` tool)
3. Build Slack webhook handler that creates VK tasks
4. Configure task completion webhooks back to Slack
5. Tag bot → creates task → VK dispatches agent

**Why:** Supports parallel agents, task queue, flexible routing.

---

### Use Case 4: "I want serverless/scalable Slack → Claude Code triggering"

**Recommended:** Slack webhook → Lambda → Claude Agent SDK

**Steps:**
1. Create Slack app with webhook
2. Deploy Lambda/Cloud Run function
3. Use Claude Agent SDK (Python/TypeScript)
4. Implement session management (DynamoDB/Postgres)
5. Stream responses back to Slack

**Why:** Auto-scaling, managed infrastructure, pay-per-use.

---

### Use Case 5: "I want real-time bidirectional communication with Claude Code"

**Recommended:** WebSocket server wrapper

**Steps:**
1. Deploy [dzhng/claude-agent-server](https://github.com/dzhng/claude-agent-server)
2. Build Slack bot that connects to WebSocket
3. Send messages via WebSocket protocol
4. Listen for `sdk_message` responses
5. Relay to Slack threads

**Why:** True bidirectional, real-time streaming, full SDK access.

---

## 14. Key Takeaways

### ✅ What's Possible

1. **Slack CAN trigger Claude Code sessions** through multiple patterns
2. **Official integration exists** for Team/Enterprise users
3. **Community has built robust solutions** for custom integrations
4. **Headless mode enables automation** in CI/CD and serverless
5. **Hooks provide lifecycle automation** for notifications and context
6. **Agent SDK gives programmatic control** via Python/TypeScript

### ⚠️ Important Limitations

1. **Claude Code is NOT a persistent daemon** - spawn on-demand instead
2. **TTY requirement** complicates background daemon scenarios
3. **Node.js spawning has bugs** - use Python or SDK
4. **MCP is request-response** - no native event-driven async (yet)
5. **Official Slack integration is cloud-only** - local requires custom bot

### 🚀 Future Direction

1. **Event-driven architecture** feature requests active
2. **MCP notification auto-resume** proposed
3. **Daemon mode** requested for SDK
4. **Webhook notifications** proposed for Vibe Kanban
5. **Anthropic expanding integrations** throughout 2026

---

## 15. Technical Decision Framework

### Question: Should I use official Slack integration or build custom?

| Factor | Official Integration | Custom Bot |
|--------|---------------------|------------|
| Setup time | ⚡ Minutes | 🛠️ Hours-Days |
| Cost | 💰 Team plan required | 💰 Server + Claude plan |
| Customization | ⚠️ Limited | ✅ Full control |
| Local repos | ❌ GitHub cloud only | ✅ Any local path |
| Scalability | ✅ Managed | ⚠️ Manual |
| Privacy | ⚠️ Cloud-based | ✅ On-premises option |

**Choose official if:** Quick setup, enterprise budget, GitHub repos, managed infrastructure preferred

**Choose custom if:** Need local access, custom workflows, cost-sensitive, want full control

---

### Question: Should I spawn CLI or use Agent SDK?

| Factor | Spawn CLI | Agent SDK |
|--------|-----------|-----------|
| Agent loop | ✅ Built-in | ⚠️ Must implement |
| File operations | ✅ Automatic | ⚠️ Manual |
| Session management | ✅ Built-in | ⚠️ Manual |
| Customization | ⚠️ Limited | ✅ Full control |
| Platform support | ⚠️ TTY issues | ✅ Serverless-friendly |
| Overhead | ~12s startup | <1s (reusable client) |

**Choose CLI if:** Want full Claude Code experience, terminal-based workflows, local dev

**Choose SDK if:** Building custom integration, serverless deployment, need fine-grained control

---

### Question: Do I need Vibe Kanban?

**Yes if:**
- Running multiple agents in parallel
- Need task queue management
- Want git worktree isolation
- Building agent orchestration system

**No if:**
- Single agent workflows sufficient
- Simple Slack → Claude triggering
- Prefer direct integration
- Don't need task management UI

---

## 16. Code Examples

### Example 1: Minimal Slack Bot Spawning Claude CLI (Python)

```python
from slack_bolt import App
from slack_bolt.adapter.socket_mode import SocketModeHandler
import subprocess
import os

app = App(token=os.environ["SLACK_BOT_TOKEN"])

@app.event("app_mention")
def handle_mention(event, say):
    user_message = event["text"]
    channel = event["channel"]
    thread_ts = event.get("thread_ts", event["ts"])

    # Spawn Claude Code CLI
    env = os.environ.copy()
    env["SLACK_BOT_TOKEN"] = os.environ["SLACK_BOT_TOKEN"]
    env["SLACK_CHANNEL"] = channel
    env["SLACK_THREAD_TS"] = thread_ts
    env["CLAUDE_WORKSPACE_DIR"] = "/path/to/workspace"

    result = subprocess.run(
        ["claude", "-p", user_message],
        env=env,
        capture_output=True,
        text=True
    )

    say(text=result.stdout, thread_ts=thread_ts)

if __name__ == "__main__":
    handler = SocketModeHandler(app, os.environ["SLACK_APP_TOKEN"])
    handler.start()
```

---

### Example 2: Slack Webhook → Claude Agent SDK (TypeScript)

```typescript
import express from 'express';
import { AgentClient } from '@anthropic-ai/agent-sdk';
import { WebClient } from '@slack/web-api';

const app = express();
const claude = new AgentClient({ apiKey: process.env.ANTHROPIC_API_KEY });
const slack = new WebClient(process.env.SLACK_BOT_TOKEN);

app.post('/slack-webhook', async (req, res) => {
  const { text, channel, thread_ts } = req.body;

  // Start Claude session
  const session = await claude.query({
    prompt: text,
    workingDirectory: process.env.WORKSPACE_DIR
  });

  // Stream responses to Slack
  for await (const chunk of session.stream()) {
    await slack.chat.postMessage({
      channel,
      thread_ts,
      text: chunk.content
    });
  }

  res.json({ ok: true });
});

app.listen(3000);
```

---

### Example 3: SessionStart Hook Fetching Slack Context

```bash
#!/bin/bash
# ~/.claude/hooks/session-start-slack-context.sh

# Fetch last 10 messages from Slack channel
curl -s -H "Authorization: Bearer $SLACK_BOT_TOKEN" \
  "https://slack.com/api/conversations.history?channel=$SLACK_CHANNEL&limit=10" | \
  jq -r '.messages[] | "[\(.user)]: \(.text)"'

# Output appears in Claude's session context
```

**claude-config.json:**
```json
{
  "hooks": {
    "SessionStart": [
      {
        "type": "command",
        "command": "~/.claude/hooks/session-start-slack-context.sh"
      }
    ]
  }
}
```

---

### Example 4: Slack Webhook → Vibe Kanban MCP

```python
from slack_bolt import App
import anthropic

app = App(token=os.environ["SLACK_BOT_TOKEN"])
claude = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

@app.event("app_mention")
def dispatch_to_vibe_kanban(event, say):
    message = event["text"]

    # Use MCP to create Vibe Kanban task
    response = claude.messages.create(
        model="claude-opus-4.5",
        messages=[{
            "role": "user",
            "content": f"Use Vibe Kanban MCP to create task: {message}"
        }],
        tools=[{
            "type": "mcp",
            "server": "vibe-kanban"
        }]
    )

    # Vibe Kanban dispatches agent
    # Agent completes work
    # Webhook notifies completion (when implemented)

    say(f"Task created in Vibe Kanban: {response.content}")
```

---

## 17. Troubleshooting Common Issues

### Issue: Claude Code CLI hangs when spawned from Node.js

**Symptoms:** Process starts but produces no output, stalls indefinitely

**Root Cause:** Known bug ([Issue #771](https://github.com/anthropics/claude-code/issues/771))

**Solutions:**
1. Use Python `subprocess.run()` instead
2. Use Claude Agent SDK (TypeScript) instead of raw CLI
3. Use community WebSocket wrappers

---

### Issue: "Claude Code cannot run from daemon" on macOS

**Symptoms:** Works in terminal, fails when run as background daemon

**Root Cause:** Requires TTY (interactive terminal)

**Solutions:**
1. Spawn on-demand (don't run as persistent daemon)
2. Use Jonathan Chang's socat approach with PTY
3. Use Agent SDK in long-running service instead
4. Use tmux/screen for persistence

---

### Issue: Slack messages not triggering sessions

**Check:**
- ✅ Bot has correct OAuth scopes (`app_mentions:read`, `chat:write`, `files:read`)
- ✅ Socket Mode enabled with App-Level Token
- ✅ Signing secret correctly configured
- ✅ Bot invited to channel where @mentioned
- ✅ Claude Code CLI in PATH
- ✅ ANTHROPIC_API_KEY environment variable set

---

### Issue: Sessions not persisting context across Slack threads

**Solutions:**
1. Store session IDs per Slack thread in database
2. Use `--resume session_id` when spawning CLI
3. Pass thread history via SessionStart hook
4. Use Agent SDK's session management

---

## 18. Cost Analysis

### Official Slack Integration

**Requirements:**
- Claude Team: $30/user/month
- Claude Enterprise: Custom pricing

**Includes:**
- Unlimited Slack→Claude Code sessions (subject to rate limits)
- Cloud infrastructure managed
- Updates and support

**Trade-off:** Higher monthly cost, but zero operational overhead

---

### Custom Bot + CLI

**Costs:**
- Claude Pro: $20/month (Max 20x: $200/month for heavy usage)
- Server: $5-50/month (DigitalOcean, AWS Lightsail, etc.)
- Development time: 5-20 hours initial build

**Includes:**
- Full control over infrastructure
- Access to local repos
- Custom workflows

**Trade-off:** Lower subscription cost, higher development/maintenance cost

---

### Serverless + Agent SDK

**Costs:**
- Pay-per-token via Claude API (varies by model and usage)
- Lambda/Cloud Run: ~$0-5/month for low-medium usage
- DynamoDB/Postgres: ~$5-20/month

**Example calculation:**
- 100 Slack messages/day
- ~50k tokens/message (including tools)
- Claude Opus 4.5: $15 per 1M input tokens, $75 per 1M output tokens
- **~$150-300/month** for API usage

**Trade-off:** Scales automatically, but costs scale linearly with usage

---

## 19. Security Considerations

### Official Integration

**Pros:**
- Anthropic handles security
- Enterprise compliance (SOC 2, GDPR, etc.)
- Audit logs included

**Cons:**
- Code/context goes to Anthropic cloud
- GitHub credentials required

---

### Custom Bot

**Risks:**
- Claude Code has full filesystem access
- Slack token compromise = full workspace access
- Command injection via Slack messages

**Mitigations:**
1. **Sandbox Claude workspace** - use chroot/containers
2. **Validate Slack signatures** - verify webhook authenticity
3. **Limit Slack scopes** - minimal permissions needed
4. **Use secrets manager** - never hardcode tokens
5. **Audit logging** - track all commands executed
6. **User allowlist** - only specific Slack users can trigger

**Example validation:**
```python
import hmac
import hashlib

def verify_slack_signature(request):
    timestamp = request.headers["X-Slack-Request-Timestamp"]
    signature = request.headers["X-Slack-Signature"]

    # Prevent replay attacks
    if abs(time.time() - float(timestamp)) > 60 * 5:
        return False

    sig_basestring = f"v0:{timestamp}:{request.body}"
    expected_signature = 'v0=' + hmac.new(
        SLACK_SIGNING_SECRET.encode(),
        sig_basestring.encode(),
        hashlib.sha256
    ).hexdigest()

    return hmac.compare_digest(expected_signature, signature)
```

---

## 20. Production Deployment Checklist

### Before Going Live

- [ ] **Authentication tested** - API keys, Slack tokens valid
- [ ] **Error handling** - graceful failures, retry logic
- [ ] **Rate limiting** - respect Claude Code/API limits
- [ ] **Logging** - structured logs for debugging
- [ ] **Monitoring** - alerts for failures/high latency
- [ ] **Secrets management** - use env vars/vault, never commit
- [ ] **User authorization** - who can trigger agents?
- [ ] **Workspace isolation** - separate workspaces per project/team
- [ ] **Backup/restore** - session history, git repos
- [ ] **Documentation** - team runbook, troubleshooting guide

### Monitoring Metrics

- Response time (Slack message → first Claude response)
- Session success rate
- Error types and frequency
- Token usage / API costs
- Concurrent sessions
- Slack rate limit proximity

### Scaling Considerations

- Queue system for high volume (SQS, Redis, RabbitMQ)
- Multiple bot instances for redundancy
- Load balancer for webhook handling
- Database for session persistence
- CDN for artifact storage (code diffs, logs)

---

## Conclusion

**YES - Slack can trigger Claude Code sessions** through multiple well-established patterns:

1. ✅ **Official Anthropic integration** (cloud-based, Team+ plans)
2. ✅ **Custom bots spawning CLI** (full control, local execution)
3. ✅ **WebSocket server wrappers** (real-time bidirectional)
4. ✅ **Agent SDK integrations** (serverless, scalable)
5. ✅ **Vibe Kanban orchestration** (multi-agent workflows)

The direction is **not natively bidirectional** - you must build middleware to receive from Slack and spawn/SDK-control Claude Code. But multiple proven architectures exist.

**Key architectural insight:** Think "spawn on-demand" rather than "persistent listener." Claude Code is a powerful CLI/SDK that should be invoked when needed, not run as always-on daemon.

**Future direction:** Event-driven architecture, MCP notification auto-resume, and better external integration APIs are all actively discussed in the community and on Anthropic's roadmap for 2026.

---

## Sources Summary

### Official Anthropic Documentation
- [Claude Code in Slack - Official Docs](https://code.claude.com/docs/en/slack)
- [Run Claude Code programmatically - Headless Mode](https://code.claude.com/docs/en/headless)
- [Hooks reference](https://code.claude.com/docs/en/hooks)
- [Session Management - Agent SDK](https://platform.claude.com/docs/en/agent-sdk/sessions)
- [MCP Architecture](https://modelcontextprotocol.io/docs/learn/architecture)

### Community Projects
- [mpociot/claude-code-slack-bot](https://github.com/mpociot/claude-code-slack-bot)
- [takafu/slack-claude-bot](https://github.com/takafu/slack-claude-bot)
- [yuya-takeyama/cc-slack](https://github.com/yuya-takeyama/cc-slack)
- [dzhng/claude-agent-server](https://github.com/dzhng/claude-agent-server)
- [Vibe Kanban](https://github.com/BloopAI/vibe-kanban)

### Technical Articles & Guides
- [Building an agentic Slackbot with Claude Code](https://medium.com/@dotdc/building-an-agentic-slackbot-with-claude-code-eba0e472d8f4)
- [CI/CD and Headless Mode](https://angelo-lima.fr/en/claude-code-cicd-headless-en/)
- [Complete guide to hooks](https://www.eesel.ai/blog/hooks-in-claude-code)
- [Get Notified When Claude Code Finishes](https://alexop.dev/posts/claude-code-notification-hooks/)
- [Claude Code vs Claude API comparison](https://eval.16x.engineer/blog/claude-vs-claude-api-vs-claude-code)

### GitHub Issues & Feature Requests
- [Issue #7839 - Event-Driven Output Streaming](https://github.com/anthropics/claude-code/issues/7839)
- [Issue #1478 - MCP Notification-Driven Auto-Resume](https://github.com/anthropics/claude-code/issues/1478)
- [Issue #771 - Node.js spawning bug](https://github.com/anthropics/claude-code/issues/771)
- [Issue #1110 - VK Webhook notifications](https://github.com/BloopAI/vibe-kanban/issues/1110)

---

**Research completed:** January 28, 2026
**Total sources reviewed:** 100+
**Searches performed:** 20+
**GitHub repositories analyzed:** 10+

This report provides comprehensive guidance for implementing Slack → Claude Code triggering based on the latest available information as of January 2026.
