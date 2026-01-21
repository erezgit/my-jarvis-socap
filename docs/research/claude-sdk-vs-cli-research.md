# Claude Agent SDK vs Claude Code CLI: Deep Research Analysis

**Research Date:** January 22, 2026
**Research Agent:** Atlas
**Purpose:** Architectural decision research for Jarvis/Vibe Kanban agent orchestration

---

## 1. Executive Summary

The Claude Agent SDK and Claude Code CLI represent two related but distinct approaches to building with Anthropic's Claude technology. The **Claude Agent SDK** (formerly Claude Code SDK) is a programmatic library available in Python and TypeScript that provides the full agent harness powering Claude Code—including the agent loop, tool execution, context management, and MCP integration—as an embeddable, customizable framework. The **Claude Code CLI** is a ready-to-use terminal application that serves as an agentic coding assistant, built on top of this same infrastructure but packaged as an interactive developer tool.

A critical architectural insight: **The Claude Code CLI is bundled within the Agent SDK packages**. When you install `claude-agent-sdk` (Python) or `@anthropic-ai/claude-agent-sdk` (TypeScript), the CLI comes included. This means the SDK doesn't just wrap the CLI—it provides a programmatic interface to the same capabilities while also including the CLI for direct use. The relationship is symbiotic: lessons learned in Claude Code transfer directly to the Agent SDK and vice versa.

For agent orchestration systems like Vibe Kanban, the choice between these approaches has significant implications. Vibe Kanban currently uses the **CLI directly** (not the SDK), intercepting CLI logs via streaming JSON output (`--output-format stream-json`) to get real-time status updates. This approach is **deliberately generic**—it works with any coding agent that outputs structured logs (Claude Code, Codex, Gemini CLI, etc.). However, using the SDK would provide deeper integration capabilities including custom hooks, programmatic tool control, session resumption, and tighter error handling—at the cost of being Claude-specific.

---

## 2. SDK Capabilities (Detailed)

### 2.1 Core Architecture

The Claude Agent SDK is described as "the infrastructure behind Claude Code, exposed as a library." It provides:

- **Automated Agent Loop**: The SDK handles the entire think→act→observe→correct cycle automatically, managing tool calls, result feeding, and iteration until completion.
- **Built-in Tools**: Read, Write, Edit, Bash, Glob, Grep, WebSearch, and more are ready to use immediately.
- **Context Management**: Automatic compaction summarizes conversations when approaching token limits (~92% utilization triggers compression).
- **MCP Integration**: Both as a client (connecting to external MCP servers) and host (allowing creation of in-process custom tools).

### 2.2 Available SDKs

| SDK | Package | Status |
|-----|---------|--------|
| **Python** | `claude-agent-sdk` (PyPI) | v0.1.20+ |
| **TypeScript** | `@anthropic-ai/claude-agent-sdk` (npm) | v0.2.12+ |
| **Elixir** | `claude_agent_sdk` (Hex) | v0.8.x (community) |
| **Go** | `claude-agent-sdk-go` (GitHub) | Community |

### 2.3 Two API Patterns

**1. `query()` Function** - Simpler, stateless calls:
```python
async for message in query(prompt="What is 2 + 2?"):
    if isinstance(message, AssistantMessage):
        for block in message.content:
            if isinstance(block, TextBlock):
                print(block.text)
```

**2. `ClaudeSDKClient`** - Full-featured, supports sessions, custom tools, hooks:
```python
client = ClaudeSDKClient(options)
async for message in client.query("Build a REST API"):
    handle_message(message)
```

### 2.4 Streaming Mode (Primary Interface)

Streaming input mode is the **preferred** way to use the SDK. It enables:
- Attaching images directly to messages
- Sending multiple sequential messages with interruption support
- Full tool access and custom MCP servers
- Lifecycle hooks at key execution points
- Real-time response streaming
- Natural multi-turn context maintenance

### 2.5 Session Management

The SDK maintains conversational state and executes commands in a persistent environment:

- **Session Resumption**: Continue conversations with `resume` option + session ID
- **Session Forking**: Create branches from any point with `fork_session` option
- **Session Persistence**: SQLite database in `~/.claude` stores sessions, messages, metadata
- **File Checkpointing**: Track file changes to enable rewinding to previous states

### 2.6 Custom Tools (In-Process MCP)

Custom tools are implemented as in-process MCP servers, eliminating subprocess overhead:

```typescript
const customServer = createSdkMcpServer({
  name: "my-custom-tools",
  version: "1.0.0",
  tools: [
    tool("get_weather", "Get temperature", {...}, async (args) => {...})
  ]
});
```

Benefits over external MCP servers:
- No subprocess management
- Better performance (no IPC overhead)
- Simpler deployment (single process)

### 2.7 Permission System

Fine-grained control over agent capabilities:

| Mode | Behavior |
|------|----------|
| `default` | Prompts for each tool use |
| `acceptEdits` | Auto-approves file operations |
| `plan` | Read-only, no tool execution |
| `bypassPermissions` | Full access (use with extreme caution) |

Permission rules checked in order: deny → allow → ask

### 2.8 Hooks System

Lifecycle hooks for injecting custom logic:

| Hook | Trigger |
|------|---------|
| `PreToolUse` | Before tool execution |
| `PostToolUse` | After successful tool completion |
| `SessionStart` | At session initialization |
| `Notification` | When Claude sends alerts |
| `Stop` | When agent finishes response |
| `UserPromptSubmit` | On user input |

### 2.9 Subagent System

Built-in subagent types:
- **Explore**: Read-only codebase search specialist
- **Plan**: Architecture and planning without modifications
- **General-purpose**: Full capabilities for complex multi-step tasks

Custom subagents defined via Markdown + YAML frontmatter in `.claude/agents/`.

**Critical Limitation**: Subagents cannot spawn other subagents (no nested delegation).

### 2.10 Context Compaction

Automatic context management prevents overflow:

1. Monitors token usage after each API response
2. Triggers compaction when exceeding configurable threshold
3. Claude generates structured summary (completed work, status, next steps)
4. History replaced with single summary message

Configuration: `context_token_threshold` parameter, custom summary prompts available.

---

## 3. CLI Capabilities (Detailed)

### 3.1 Architecture Overview

Claude Code ships as a **single 10.5MB cli.js file** containing:
- Node.js application (agent logic, UI components, tool implementations)
- Vendored ripgrep binaries (platform-specific for fast file search)
- Tree-sitter WASM modules (code structure parsing)

**Tech Stack**: TypeScript, React, Ink, Yoga, Bun

### 3.2 Layered Architecture

```
┌─────────────────────────────────────────────┐
│         Presentation Layer                   │
│   React/Ink UI, Status Bar, Input Handler   │
├─────────────────────────────────────────────┤
│            Core Services                     │
│  Agent Loop (nO), Session State, Tool       │
│  Registry, Permissions, Message Queue (h2A) │
├─────────────────────────────────────────────┤
│          Integration Layer                   │
│  Anthropic API Client, Tool Executors,      │
│  MCP Servers, File System Access            │
└─────────────────────────────────────────────┘
```

### 3.3 Master Agent Loop

The core "nO" loop implements a classic while-loop pattern:
1. Receive user input or tool result
2. Send to Claude API with tool definitions
3. Process response: extract tool calls or text
4. If tool call: execute, feed result back, loop
5. If no tool call: present response, wait for input

The "h2A" async message queue enables real-time steering during execution.

### 3.4 Tool System

Tools are loaded dynamically from MCP configuration:

**Reading/Discovery**: View (read files), Glob (wildcard search), GrepTool (regex search)
**Editing**: Edit (patches/diffs), Write/Replace (whole-file operations)
**Execution**: Bash (command execution with sandboxing)
**Planning**: TodoWrite (structured task lists)

Claude matches task needs to tool descriptions and constructs structured requests.

### 3.5 Client-Server Architecture

- **Local Executor**: Claude Code runs locally, executes tools on your machine
- **Remote Intelligence**: Claude model runs on Anthropic's servers
- **Selective Upload**: Only requested files/outputs sent through API
- **Lightweight Installation**: No model weights or local inference needed

### 3.6 Programmatic Usage Modes

**Interactive Mode** (default):
```bash
claude
```

**Headless/Print Mode** (for automation):
```bash
claude -p "Review this code for bugs" --output-format json
```

**Stream-JSON Mode** (for real-time parsing):
```bash
claude -p "Build a feature" --output-format stream-json
```

### 3.7 CLI Output Formats

| Format | Use Case |
|--------|----------|
| `text` | Human-readable output |
| `json` | Programmatic processing |
| `stream-json` | Real-time streaming (NDJSON) |

### 3.8 Key CLI Flags

| Flag | Purpose |
|------|---------|
| `-p, --print` | Non-interactive single prompt mode |
| `--output-format` | Control output structure |
| `--continue` | Resume most recent conversation |
| `--resume <id>` | Resume specific session |
| `--allowedTools` | Restrict available tools |
| `--append-system-prompt` | Add custom instructions |

### 3.9 Sandboxing

OS-level sandboxing using Linux bubblewrap / macOS seatbelt:
- **Filesystem isolation**: Restrict to specific directories
- **Network isolation**: Block unauthorized connections
- Prevents exfiltration even from successful prompt injection

---

## 4. Feature Comparison Table

| Feature | Agent SDK | CLI (Direct) |
|---------|-----------|--------------|
| **Programming Languages** | Python, TypeScript | Any (via subprocess) |
| **Agent Loop** | Built-in, automatic | Built-in |
| **Streaming Messages** | Native AsyncIterator | JSON Lines parsing |
| **Custom Tools** | In-process MCP servers | External MCP config |
| **Hooks/Callbacks** | Python/TS functions | Shell commands only |
| **Session Management** | Programmatic resume/fork | CLI flags |
| **Context Compaction** | Configurable threshold | Automatic at 92% |
| **Permission Control** | Code-level rules | CLI flags + config |
| **Multi-Agent Support** | Subagent spawning | Subprocess isolation |
| **Error Handling** | Try/catch, callbacks | Exit codes, stderr |
| **Type Safety** | Full (TS) / Partial (Py) | None (string parsing) |
| **Authentication** | API key, Bedrock, Vertex | OAuth, API key |
| **Bundled CLI** | Yes (included in package) | Is the package |
| **Generic Agent Support** | Claude only | Pattern works for any |
| **IDE Integration** | Must build | VS Code extension |
| **Development Velocity** | High (tight integration) | Moderate (parsing) |

---

## 5. Use Case Analysis

### 5.1 When to Use the SDK

**Best For:**
- Building production agents with Claude that need custom workflows
- Applications requiring fine-grained permission control
- Systems needing programmatic session management (resume, fork)
- Use cases with custom tool requirements (in-process MCP)
- Multi-turn conversational agents maintaining state
- Applications where type safety is important
- Tight integration with existing Python/TypeScript codebases

**Examples:**
- Contract review agent with legal-focused system prompt
- Customer support agent with escalation workflows
- Finance portfolio analyzer with API integrations
- DevOps agent monitoring production systems

### 5.2 When to Use the CLI (Direct)

**Best For:**
- Quick scripting and automation tasks
- CI/CD pipeline integration
- Generic orchestration supporting multiple agent types
- When output format flexibility is key
- Rapid prototyping before productionizing
- Systems that need to swap agents without code changes

**Examples:**
- Vibe Kanban (multi-agent orchestrator)
- Build scripts with code review step
- Pre-commit hooks
- Shell-based workflow automation

### 5.3 Hybrid Approach

Many production systems use both:
- SDK for Claude-specific deep integrations
- CLI for generic agent dispatch and monitoring

---

## 6. Implications for Vibe Kanban / Jarvis

### 6.1 Current Vibe Kanban Architecture

Vibe Kanban uses the **CLI directly** with `--output-format stream-json`:

**Advantages:**
- **Agent-agnostic**: Works with Claude Code, Codex, Gemini CLI, Amp, etc.
- **Simple integration**: Just spawn process, parse NDJSON
- **Isolation**: Each task in separate git worktree
- **No lock-in**: Switch agents without code changes

**Disadvantages:**
- **Parsing complexity**: Must handle NDJSON stream, various message types
- **Limited hooks**: Can't inject logic at tool execution time
- **Error handling**: Exit codes and stderr only
- **Session management**: Must track externally

### 6.2 What SDK Would Provide

If Vibe Kanban used the SDK (for Claude specifically):

**New Capabilities:**
- Programmatic session resume without CLI flag parsing
- Custom hooks for monitoring/logging at tool execution
- In-process custom tools for Vibe Kanban-specific operations
- Type-safe message handling (TypeScript SDK)
- Direct permission control per task
- Subagent spawning from orchestrator code

**Tradeoffs:**
- Claude-specific (loses agent genericity)
- Tighter coupling to Anthropic ecosystem
- More complex codebase (SDK integration vs subprocess)

### 6.3 For Jarvis Specifically

**Current Architecture (CLI-based via Vibe Kanban):**
- Jarvis dispatches agents via VK's MCP interface
- Worktrees provide isolation
- Follow-up messages via REST API to VK sessions
- Works well for orchestration pattern

**SDK Would Enable:**
- Direct agent spawning without VK dependency
- Custom memory persistence hooks
- Jarvis-specific tools embedded in agents
- Tighter feedback loops for agent monitoring

**Recommendation for Jarvis:**
Continue using Vibe Kanban + CLI approach for now, but consider SDK for:
1. High-frequency agent tasks needing tight integration
2. Custom tool requirements beyond MCP
3. If/when multi-agent Claude-only workflows become primary

### 6.4 Agent Orchestration Patterns

**Current Best Practice (VK/Jarvis):**
1. Create VK task with instructions
2. Dispatch via `start_workspace_session`
3. Agent works in worktree
4. Monitor via SQLite queries or follow-up API
5. Merge results when complete

**SDK-Enhanced Pattern:**
1. Create SDK client with custom system prompt
2. Configure permissions and allowed tools
3. Use async generator for real-time monitoring
4. Inject hooks for logging, validation
5. Programmatic session resume for follow-ups

---

## 7. Recommendation

### 7.1 For Vibe Kanban Users (General)

**Stay with CLI approach** if:
- You use multiple agent types (Codex, Gemini, etc.)
- Agent-agnostic orchestration is valuable
- Your integration needs are primarily launch + monitor

**Consider SDK migration** if:
- You're Claude-only
- You need custom tools embedded in agent runtime
- Session management complexity is growing
- Type safety is important to your codebase

### 7.2 For Jarvis Specifically

**Recommended: Hybrid approach**

1. **Keep Vibe Kanban for standard agent dispatch**: The existing architecture works well for typical ticket work. VK provides worktree isolation, parallel execution, and agent-agnostic support.

2. **Consider SDK for specialized Jarvis features**:
   - Direct dashboard card updates from agent (custom tool)
   - Memory synchronization hooks
   - Jarvis-specific subagents with tight integration

3. **Evaluate CC Mirror**: The recently open-sourced multi-agent orchestration system from Claude Code team could inform architecture decisions—it provides task decomposition with dependency graphs and background agent execution.

### 7.3 Summary Decision Matrix

| Scenario | Recommendation |
|----------|----------------|
| Multi-agent orchestrator | CLI + stream-json |
| Claude-only production agent | SDK |
| Prototyping | CLI (faster start) |
| Custom tool-heavy workflows | SDK |
| CI/CD integration | CLI |
| Session-heavy workflows | SDK |
| Generic agent platform | CLI |
| Embedded agent in app | SDK |

---

## 8. Sources

### Official Documentation
- [Agent SDK Overview - Claude Docs](https://platform.claude.com/docs/en/agent-sdk/overview)
- [Agent SDK Python Reference](https://platform.claude.com/docs/en/agent-sdk/python)
- [Agent SDK TypeScript Reference](https://platform.claude.com/docs/en/agent-sdk/typescript)
- [CLI Reference - Claude Code Docs](https://code.claude.com/docs/en/cli-reference)
- [Streaming Input Documentation](https://platform.claude.com/docs/en/agent-sdk/streaming-vs-single-mode)
- [MCP in the SDK](https://platform.claude.com/docs/en/agent-sdk/mcp)
- [Custom Tools Documentation](https://platform.claude.com/docs/en/agent-sdk/custom-tools)
- [Session Management](https://platform.claude.com/docs/en/agent-sdk/sessions)
- [Subagents in the SDK](https://platform.claude.com/docs/en/agent-sdk/subagents)
- [Hooks Reference - Claude Code Docs](https://code.claude.com/docs/en/hooks)
- [Secure Deployment](https://platform.claude.com/docs/en/agent-sdk/secure-deployment)
- [Hosting the Agent SDK](https://platform.claude.com/docs/en/agent-sdk/hosting)
- [Configure Permissions](https://platform.claude.com/docs/en/agent-sdk/permissions)
- [Sandboxing - Claude Code Docs](https://code.claude.com/docs/en/sandboxing)
- [Run Claude Code Programmatically](https://code.claude.com/docs/en/headless)
- [Create Custom Subagents](https://code.claude.com/docs/en/sub-agents)
- [Automatic Context Compaction](https://platform.claude.com/cookbook/tool-use-automatic-context-compaction)
- [TypeScript SDK V2 Preview](https://platform.claude.com/docs/en/agent-sdk/typescript-v2-preview)
- [Migrate to Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/migration-guide)

### Anthropic Engineering Blog
- [Building agents with the Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)
- [Building Effective AI Agents](https://www.anthropic.com/research/building-effective-agents)
- [Claude Code: Best practices for agentic coding](https://www.anthropic.com/engineering/claude-code-best-practices)
- [Making Claude Code more secure and autonomous](https://www.anthropic.com/engineering/claude-code-sandboxing)
- [Equipping agents with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [New capabilities for building agents on the Anthropic API](https://www.anthropic.com/news/agent-capabilities-api)

### GitHub Repositories
- [anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)
- [anthropics/claude-agent-sdk-typescript](https://github.com/anthropics/claude-agent-sdk-typescript)
- [anthropics/claude-agent-sdk-demos](https://github.com/anthropics/claude-agent-sdk-demos)
- [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban)
- [ruvnet/claude-flow](https://github.com/ruvnet/claude-flow)
- [wshobson/agents](https://github.com/wshobson/agents)
- [disler/claude-code-is-programmable](https://github.com/disler/claude-code-is-programmable)

### NPM/PyPI Packages
- [@anthropic-ai/claude-agent-sdk (npm)](https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk)
- [claude-agent-sdk (PyPI)](https://pypi.org/project/claude-agent-sdk/)

### Third-Party Analysis
- [Claude Code Internals Part 1: High-Level Architecture](https://kotrotsos.medium.com/claude-code-internals-part-1-high-level-architecture-9881c68c799f)
- [How Claude Code is built - Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/how-claude-code-is-built)
- [Understanding How Claude Code Works - VirtusLab](https://virtuslab.com/blog/ai/how-claude-code-works/)
- [Claude Code: Behind-the-scenes of the master agent loop](https://blog.promptlayer.com/claude-code-behind-the-scenes-of-the-master-agent-loop/)
- [Claude Code vs. Claude Agent SDK: What's the Difference?](https://drlee.io/claude-code-vs-claude-agent-sdk-whats-the-difference-177971c442a9)
- [Agent SDK vs CrewAI vs LangChain: Which One to Use When?](https://www.analyticsvidhya.com/blog/2025/03/agent-sdk-vs-crewai-vs-langchain/)
- [14 AI Agent Frameworks Compared](https://softcery.com/lab/top-14-ai-agent-frameworks-of-2025-a-founders-guide-to-building-smarter-systems)
- [How to build AI agents with MCP: 12 framework comparison](https://clickhouse.com/blog/how-to-build-ai-agents-mcp-12-frameworks)

### Vibe Kanban Resources
- [Vibe Kanban Official Site](https://www.vibekanban.com/)
- [Vibe Kanban - Claude Code Documentation](https://www.vibekanban.com/docs/agents/claude-code)
- [Y Combinator Launch](https://www.ycombinator.com/launches/Nwy-vibe-kanban-10x-your-claude-code-usage)

### Tutorials & Guides
- [Claude Agent SDK Tutorial - DataCamp](https://www.datacamp.com/tutorial/how-to-use-claude-agent-sdk)
- [The Complete Guide to Building Agents with the Claude Agent SDK](https://nader.substack.com/p/the-complete-guide-to-building-agents)
- [How I Use Every Claude Code Feature](https://blog.sshh.io/p/how-i-use-every-claude-code-feature)
- [Best practices for Claude Code subagents](https://www.pubnub.com/blog/best-practices-for-claude-code-sub-agents/)
- [A practical guide to the Python Claude Code SDK](https://www.eesel.ai/blog/python-claude-code-sdk)
- [Claude Agent SDK Best Practices 2025](https://skywork.ai/blog/claude-agent-sdk-best-practices-ai-agents-2025/)

---

*Research completed: January 22, 2026*
*Total web searches conducted: 20+*
*Document prepared for Jarvis architectural decisions*
