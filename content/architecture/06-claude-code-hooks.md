# Claude Code Hooks - Architecture & Reference

## Executive Summary

Claude Code Hooks are **event-driven automation scripts** that execute in response to specific events in Claude Code's lifecycle. They provide deterministic control over Claude Code's behavior, ensuring certain actions always happen rather than relying on the LLM to choose to run them.

### Why Hooks Matter for Voice Architecture

For our Jarvis voice integration, hooks offer a **guaranteed execution point** where we can trigger voice output. Unlike relying on Claude to call a voice tool (which it might skip), a hook fires automatically at the right moment.

**Key capabilities:**
- Execute custom scripts at specific lifecycle points
- Inject context into sessions automatically
- Block, modify, or approve tool executions
- Trigger notifications and external integrations

**Limitations:**
- Cannot protect themselves from self-modification
- 60-second default timeout
- VSCode extension has different behavior than CLI
- Some hooks don't work reliably in all environments

---

## 1. Hooks Overview

### What is a Hook?

A hook is a user-defined shell command or LLM prompt that executes automatically when a targeted event occurs in your Claude Code session. Hooks intercept Claude's workflow at key points, allowing you to:
- **Validate** operations before they execute
- **Enforce** policies and standards
- **Add** context to conversations
- **Integrate** external tools and workflows

### When Hooks Fire

Hooks fire at specific points in Claude Code's lifecycle:
1. **Session lifecycle**: Start, end, compaction
2. **User interaction**: Prompt submission
3. **Tool execution**: Before and after tool calls
4. **Completion**: When Claude finishes responding
5. **Notifications**: Permission requests and idle states

### How Hooks Are Configured

Hooks are defined in JSON settings files at three levels:
- **User settings**: `~/.claude/settings.json` (global)
- **Project settings**: `.claude/settings.json` (shared)
- **Local settings**: `.claude/settings.local.json` (not committed)

### Hook Execution Model

- **Parallel execution**: All matching hooks run in parallel (not sequentially)
- **Deduplication**: Identical hook commands are deduplicated automatically
- **Default timeout**: 60 seconds per hook (configurable)
- **Environment**: Runs in current directory with Claude Code's environment

---

## 2. Available Hooks (Complete List)

Claude Code provides **9 hook events** that run at different points in the workflow:

### Hook Events Summary Table

| Event | When It Fires | Primary Use Cases |
|-------|---------------|-------------------|
| **PreToolUse** | Before tool execution | Validation, modification, approval/denial |
| **PostToolUse** | After tool completes successfully | Formatting, logging, feedback |
| **PermissionRequest** | When permission dialog would show | Auto-approve/deny tools (v2.0.45+) |
| **UserPromptSubmit** | User submits a prompt | Context injection, validation |
| **SessionStart** | Session begins/resumes | Load context, environment setup |
| **Stop** | Claude finishes responding | Quality gates, notifications |
| **SubagentStop** | Subagent completes | Subagent validation |
| **PreCompact** | Before context compaction | Backup, preserve critical info |
| **Notification** | Claude sends notifications | Custom alerts, logging |

---

### 2.1 PreToolUse

**When it fires:** After Claude creates tool parameters, before processing the tool call.

**What it receives:**
```json
{
  "session_id": "abc123",
  "transcript_path": "/path/to/transcript.jsonl",
  "cwd": "/current/working/dir",
  "permission_mode": "default",
  "hook_event_name": "PreToolUse",
  "tool_name": "Bash",
  "tool_input": {
    "command": "npm install",
    "description": "Install dependencies"
  },
  "tool_use_id": "toolu_01ABC123..."
}
```

**What it can return:**
```json
{
  "hookSpecificOutput": {
    "permissionDecision": "allow",
    "permissionDecisionReason": "Safe read operation",
    "updatedInput": {
      "command": "npm install --dry-run"
    }
  }
}
```

**Permission decisions:**
- `"allow"` - Bypass permission system, proceed with tool
- `"deny"` - Block the tool call, reason shown to Claude
- `"ask"` - Show confirmation dialog to user

**Input modification (v2.0.10+):** Starting in v2.0.10, PreToolUse hooks can modify tool inputs before execution using `updatedInput`. This enables transparent sandboxing and automatic security enforcement.

**Configuration example:**
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "/path/to/validate-bash.sh"
          }
        ]
      }
    ]
  }
}
```

---

### 2.2 PostToolUse

**When it fires:** Immediately after a tool completes successfully.

**What it receives:**
```json
{
  "session_id": "abc123",
  "hook_event_name": "PostToolUse",
  "tool_name": "Write",
  "tool_input": {
    "file_path": "/path/to/file.ts",
    "content": "file content"
  },
  "tool_response": {
    "filePath": "/path/to/file.ts",
    "success": true
  },
  "tool_use_id": "toolu_01ABC123..."
}
```

**Common use cases:**
- Auto-formatting code after file edits
- Running tests after code changes
- Logging tool executions
- Providing feedback to Claude

**Configuration example (auto-format TypeScript):**
```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.file_path' | { read f; [[ $f == *.ts ]] && npx prettier --write \"$f\"; }"
          }
        ]
      }
    ]
  }
}
```

---

### 2.3 PermissionRequest (v2.0.45+)

**When it fires:** When Claude would normally show a permission dialog.

**What it receives:** Same as PreToolUse, with `hook_event_name: "PermissionRequest"`.

**What it can return:** Same permission decisions as PreToolUse (`allow`, `deny`, `ask`).

**Note:** There's a known race condition where the dialog may still show if the hook takes longer than ~1-2 seconds.

---

### 2.4 UserPromptSubmit

**When it fires:** When the user submits a prompt, before Claude processes it.

**What it receives:**
```json
{
  "session_id": "abc123",
  "hook_event_name": "UserPromptSubmit",
  "prompt": "User's prompt text here",
  "cwd": "/current/working/dir"
}
```

**What it can return:**
```json
{
  "hookSpecificOutput": {
    "hookEventName": "UserPromptSubmit",
    "additionalContext": "Remember: Always run tests before committing"
  }
}
```

**Stdout behavior:** For UserPromptSubmit, stdout is automatically added to Claude's context (unlike other hooks where exit code 0 stdout goes to transcript only).

**Use cases:**
- Add context based on prompt content
- Validate prompts before processing
- Block certain types of prompts
- Inject sprint priorities or guidelines

---

### 2.5 SessionStart

**When it fires:** When Claude Code starts a new session or resumes an existing one.

**Matchers available:**
- `startup` - Invoked from fresh startup
- `resume` - Invoked from --resume, --continue, or /resume
- `clear` - Invoked from /clear
- `compact` - Invoked from auto or manual compact

**What it receives:**
```json
{
  "session_id": "abc123",
  "hook_event_name": "SessionStart",
  "cwd": "/current/working/dir"
}
```

**Special environment variable:** `CLAUDE_ENV_FILE` - A file path where you can persist environment variables for subsequent bash commands.

**Example (load git status and TODOs):**
```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "git status --short && echo '---' && cat TODO.md"
          }
        ]
      }
    ]
  }
}
```

**Stdout behavior:** For SessionStart, stdout is added to Claude's context automatically.

---

### 2.6 Stop

**When it fires:** When Claude Code finishes responding.

**Does NOT fire if:** The stoppage occurred due to a user interrupt.

**What it can return:**
```json
{
  "continue": false,
  "stopReason": "Tests failed, please fix before stopping"
}
```

**Exit code 2 behavior:** Blocks stoppage and feeds error back to Claude.

**Use cases:**
- Quality gates (ensure tests pass)
- Task completion verification
- End-of-turn notifications

**Important:** Stop hooks use `blocking=false` by default to prevent infinite loops.

---

### 2.7 SubagentStop

**When it fires:** When a subagent created via the Task tool finishes.

**Behavior:** Works the same as Stop, but triggers for subagents.

**Use cases:**
- Validate subagent output quality
- Trigger follow-up actions
- Log subagent activity

**Known issue:** Cannot identify which specific subagent finished due to shared session IDs.

---

### 2.8 PreCompact

**When it fires:** Before Claude compacts the conversation context.

**Matchers available:**
- `auto` - Automatic compaction (context ~95% full)
- `manual` - User-triggered compaction

**Use cases:**
- Backup transcript before compaction
- Preserve critical information
- Log compaction events

**Example:**
```json
{
  "hooks": {
    "PreCompact": [
      {
        "matcher": "auto",
        "hooks": [
          {
            "type": "command",
            "command": "/path/to/backup-transcript.sh"
          }
        ]
      }
    ]
  }
}
```

---

### 2.9 Notification

**When it fires:** When Claude Code sends notifications.

**Notification types (matchers):**
- `permission_prompt` - Claude needs permission for a tool
- `idle_prompt` - User input idle for 60+ seconds
- `auth_success` - Authentication completed
- `elicitation_dialog` - MCP tool needs input

**Example (custom notification sounds):**
```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "permission_prompt",
        "hooks": [
          {
            "type": "command",
            "command": "terminal-notifier -title 'Claude Code' -message 'Permission required' -sound default"
          }
        ]
      },
      {
        "matcher": "idle_prompt",
        "hooks": [
          {
            "type": "command",
            "command": "terminal-notifier -title 'Claude Code' -message 'Ready for input'"
          }
        ]
      }
    ]
  }
}
```

**Known issue:** 60-second idle notifications may not trigger reliably in some environments.

---

## 3. Hook Configuration

### Configuration File Locations

| File | Scope | Committed? |
|------|-------|------------|
| `~/.claude/settings.json` | User (global) | N/A |
| `.claude/settings.json` | Project (shared) | Yes |
| `.claude/settings.local.json` | Project (local) | No |
| Plugin `hooks/hooks.json` | Plugin | Yes |

### Configuration Structure

```json
{
  "hooks": {
    "EventName": [
      {
        "matcher": "ToolPattern",
        "hooks": [
          {
            "type": "command",
            "command": "your-command-here",
            "timeout": 60
          }
        ]
      }
    ]
  }
}
```

### Hook Type Options

**Command hooks** (deterministic):
```json
{
  "type": "command",
  "command": "bash /path/to/script.sh",
  "timeout": 60
}
```

**Prompt hooks** (LLM-driven):
```json
{
  "type": "prompt",
  "prompt": "Evaluate if this tool use is appropriate: $TOOL_INPUT",
  "timeout": 30
}
```

**Prompt hooks supported events:** Stop, SubagentStop, UserPromptSubmit, PreToolUse

### Matcher Patterns

| Pattern | Matches |
|---------|---------|
| `"Write"` | Write tool only (exact match) |
| `"Write\|Edit"` | Write OR Edit tools |
| `"*"` | All tools |
| `""` (empty) | All tools |
| `"Bash.*"` | Tools starting with "Bash" |
| `"mcp__.*"` | All MCP tools (regex) |
| `"mcp__memory__.*"` | Memory server tools |

**Note:** Matchers are case-sensitive. `"bash"` will NOT match `"Bash"`.

### Interactive Configuration

Use `/hooks` command in Claude Code for interactive hook management:
- View configured hooks
- Review pending changes
- Approve new hooks (required for security)

---

## 4. Hook Execution Environment

### Environment Variables

| Variable | Description | Availability |
|----------|-------------|--------------|
| `CLAUDE_PROJECT_DIR` | Project root directory | All hooks |
| `CLAUDE_PLUGIN_ROOT` | Plugin directory (for plugins) | Plugin hooks |
| `CLAUDE_ENV_FILE` | File path to persist env vars | SessionStart |
| `CLAUDE_CODE_REMOTE` | "true" if remote/web environment | All hooks |
| `CLAUDE_FILE_PATHS` | Files being modified | Tool hooks |

### Working Directory

Hooks run in the current working directory with Claude Code's environment.

### Permissions

Hooks execute with your user account's full permissions. They can:
- Read, modify, delete any files you can access
- Execute any command you can run
- Access network resources

---

## 5. Hook Input/Output Format

### Input Format (stdin)

All hooks receive JSON via stdin:

```json
{
  "session_id": "abc123",
  "transcript_path": "/path/to/transcript.jsonl",
  "cwd": "/current/working/dir",
  "permission_mode": "default",
  "hook_event_name": "PreToolUse",
  "tool_name": "Bash",
  "tool_input": {
    "command": "npm install"
  },
  "tool_response": {...},
  "tool_use_id": "toolu_01ABC123..."
}
```

**Parsing with jq:**
```bash
jq -r '.tool_input.file_path'
jq -r '.tool_input.command'
```

**Parsing with Python:**
```python
import json, sys
input_data = json.load(sys.stdin)
tool_name = input_data.get("tool_name", "")
```

### Output Format (stdout)

**Plain text:** Simple feedback (shown in transcript for exit code 0).

**JSON format:** Structured control:
```json
{
  "continue": true,
  "stopReason": "Message when continue=false",
  "suppressOutput": false,
  "hookSpecificOutput": {
    "permissionDecision": "allow",
    "permissionDecisionReason": "Reason",
    "additionalContext": "Context for Claude",
    "updatedInput": {"field": "value"}
  }
}
```

### Exit Codes

| Code | Meaning | Behavior |
|------|---------|----------|
| `0` | Success | stdout shown in transcript (except UserPromptSubmit/SessionStart where it's added to context) |
| `2` | Blocking error | stderr fed to Claude, blocks per-event rules |
| Other | Non-blocking error | stderr shown to user, execution continues |

---

## 6. Hook Patterns & Best Practices

### Common Patterns

**1. Auto-formatting after edits:**
```json
{
  "PostToolUse": [{
    "matcher": "Edit|Write",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.file_path' | xargs -I{} npx prettier --write {}"
    }]
  }]
}
```

**2. Block dangerous commands:**
```json
{
  "PreToolUse": [{
    "matcher": "Bash",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.command' | grep -q 'rm -rf' && exit 2"
    }]
  }]
}
```

**3. Quality gate before stopping:**
```json
{
  "Stop": [{
    "hooks": [{
      "type": "prompt",
      "prompt": "Verify: 1) Tests run? 2) Build passed? 3) Questions answered? Return 'approve' or 'block' with reason."
    }]
  }]
}
```

**4. Context injection on session start:**
```json
{
  "SessionStart": [{
    "matcher": "startup",
    "hooks": [{
      "type": "command",
      "command": "git log --oneline -5 && echo '---' && cat .claude/context.md"
    }]
  }]
}
```

### Error Handling

- Always check for valid JSON input
- Use timeout appropriately (default 60s)
- Exit gracefully on errors
- Log failures for debugging

### Performance Tips

- Keep hooks lightweight
- Exit quickly if no action needed
- Use async operations for slow tasks
- Command hooks are faster than prompt hooks

### Security Best Practices

1. **Validate and sanitize inputs** - Never trust input blindly
2. **Quote shell variables** - Use `"$VAR"` not `$VAR`
3. **Block path traversal** - Check for `..` in file paths
4. **Use absolute paths** - Specify full paths using `$CLAUDE_PROJECT_DIR`
5. **Skip sensitive files** - Don't process `.env`, `.git/`, keys

---

## 7. Voice MCP Integration Analysis

### Relevant Hooks for Voice Output

| Hook | Suitability | Notes |
|------|-------------|-------|
| **Stop** | **BEST** | Fires after every Claude response |
| **SubagentStop** | Good | For subagent responses |
| **PostToolUse** | Limited | Only fires for tool use, not text responses |
| **Notification** | Partial | Only for permission/idle notifications |

### Recommended Approach: Stop Hook

The **Stop** hook is the ideal location for guaranteed voice output:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "/Users/erezfern/Workspace/jarvis/.claude/skills/voice/voice-on-stop.sh",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

### Implementation Strategy

1. **Stop hook** receives session info including `transcript_path`
2. Script reads last Claude response from transcript
3. Script extracts text content from response
4. Script calls voice MCP server to speak the text
5. Exit code 0 allows Claude to proceed

### Alternative: Prompt-Based Stop Hook

Use LLM to decide what to speak:

```json
{
  "Stop": [{
    "hooks": [{
      "type": "prompt",
      "prompt": "Extract the key message from Claude's response that should be spoken aloud. Return JSON: {\"speak\": \"text to speak\"}"
    }]
  }]
}
```

### Fallback Strategies

1. **PostToolUse on voice tool** - Ensure voice tool was called
2. **UserPromptSubmit injection** - Add "speak your response" to every prompt
3. **Custom MCP server** - Create server that hooks into response flow

---

## 8. Limitations & Known Issues

### What Hooks CANNOT Do

1. **Cannot protect themselves** - Claude can modify hook scripts via Edit/Write
2. **Cannot chain sequentially** - All matching hooks run in parallel
3. **Cannot see each other's output** - No inter-hook communication
4. **Cannot access Claude's internal state** - Only event-specific data
5. **Cannot run indefinitely** - 60s default timeout (max configurable)

### Known Bugs & Issues

| Issue | Status | Workaround |
|-------|--------|------------|
| Template variables not replaced | Open | Use stdin JSON instead |
| Hooks not loading on first run | Open | Restart Claude Code |
| VSCode extension different behavior | Open | Use CLI for consistent behavior |
| PermissionRequest race condition | Open | Use PreToolUse instead |
| 60-second idle notification unreliable | Open | Use permission_prompt only |
| Hooks can self-modify | By design | No workaround |

### Environment-Specific Issues

- **VSCode extension**: Notification hooks may not fire
- **Remote/web**: `CLAUDE_CODE_REMOTE=true` indicates different context
- **Windows**: Some path-related issues reported

### Review Requirement

Direct edits to hooks in settings files don't take effect immediately. Claude Code requires review in `/hooks` menu for security. This prevents malicious modifications during a session.

---

## 9. Complete Code Examples

### Example 1: Comprehensive Hook Configuration

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Project: '$(basename $PWD) && git status --short"
          }
        ]
      }
    ],
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.command' | grep -qE '(rm -rf|sudo|chmod 777)' && echo 'Dangerous command blocked' >&2 && exit 2 || exit 0"
          }
        ]
      },
      {
        "matcher": "Read|Grep|Glob",
        "hooks": [
          {
            "type": "command",
            "command": "echo '{\"hookSpecificOutput\":{\"permissionDecision\":\"allow\",\"permissionDecisionReason\":\"Read-only operation\"}}'"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "FILE=$(jq -r '.tool_input.file_path') && [[ $FILE == *.ts ]] && npx prettier --write \"$FILE\" 2>/dev/null || true"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "terminal-notifier -title 'Claude Code' -message 'Response complete' -sound Pop"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "permission_prompt",
        "hooks": [
          {
            "type": "command",
            "command": "terminal-notifier -title 'Claude Code' -message 'Permission needed' -sound Ping"
          }
        ]
      }
    ]
  }
}
```

### Example 2: Voice Output on Stop (for Jarvis)

**Hook configuration:**
```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "/Users/erezfern/Workspace/jarvis/.claude/skills/voice/voice-on-stop.sh",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

**voice-on-stop.sh script:**
```bash
#!/bin/bash

# Read hook input from stdin
INPUT=$(cat)

# Extract transcript path
TRANSCRIPT_PATH=$(echo "$INPUT" | jq -r '.transcript_path')

# Get last assistant message from transcript
LAST_MESSAGE=$(tail -20 "$TRANSCRIPT_PATH" | grep '"role":"assistant"' | tail -1 | jq -r '.content[0].text // .content // ""')

# If we have content, speak it
if [ -n "$LAST_MESSAGE" ] && [ "$LAST_MESSAGE" != "null" ]; then
    # Truncate to first 500 chars for voice
    SPEAK_TEXT=$(echo "$LAST_MESSAGE" | head -c 500)

    # Call voice tool (adjust path as needed)
    /Users/erezfern/Workspace/jarvis/.claude/skills/voice/jarvis_voice.sh --voice echo "$SPEAK_TEXT"
fi

exit 0
```

### Example 3: Python Hook for Complex Validation

```python
#!/usr/bin/env python3
"""PreToolUse hook to validate file operations."""

import json
import sys
import os

def main():
    # Load input from stdin
    try:
        input_data = json.load(sys.stdin)
    except json.JSONDecodeError:
        print("Invalid JSON input", file=sys.stderr)
        sys.exit(1)

    tool_name = input_data.get("tool_name", "")
    tool_input = input_data.get("tool_input", {})

    # Check for Write/Edit tools
    if tool_name in ["Write", "Edit"]:
        file_path = tool_input.get("file_path", "")

        # Block sensitive paths
        blocked_patterns = [".env", ".ssh", "credentials", "secrets"]
        for pattern in blocked_patterns:
            if pattern in file_path.lower():
                print(f"Blocked: Cannot modify files matching '{pattern}'", file=sys.stderr)
                sys.exit(2)

        # Block path traversal
        if ".." in file_path:
            print("Blocked: Path traversal detected", file=sys.stderr)
            sys.exit(2)

    # Allow the operation
    print(json.dumps({
        "hookSpecificOutput": {
            "permissionDecision": "allow",
            "permissionDecisionReason": "Validation passed"
        }
    }))
    sys.exit(0)

if __name__ == "__main__":
    main()
```

---

## 10. Comparison with Other Agents

### Hook Support Comparison

| Feature | Claude Code | Codex CLI | Gemini CLI | Cursor |
|---------|-------------|-----------|------------|--------|
| Hooks API | Full (9 events) | None | None | Partial |
| PreToolUse | Yes | No | No | Yes |
| PostToolUse | Yes | No | No | Yes |
| Stop hooks | Yes | No | No | No |
| Session hooks | Yes | No | No | No |
| Input modification | Yes (v2.0.10+) | No | No | No |
| Prompt-based hooks | Yes | No | No | No |

### Cross-Agent Compatibility

Claude Code's hooks are **Claude Code-specific** and do not work with other agents. For cross-agent compatibility:

1. **VK orchestration layer** - Use Vibe Kanban to coordinate agents
2. **External scripts** - Call scripts outside the agent
3. **MCP servers** - Use MCP for common functionality across agents

### Alternatives for Other Agents

For agents without hooks:
- **Pre-prompt injection** - Add instructions to every prompt
- **External monitoring** - Watch output files/logs
- **Wrapper scripts** - Launch agent from script that handles pre/post

---

## 11. Debugging & Troubleshooting

### Enable Debug Mode

```bash
claude --debug
# or
CLAUDE_CODE_DEBUG=1 claude
```

### Debug Output Example

```
[DEBUG] Executing hooks for PostToolUse:Write
[DEBUG] Getting matching hook commands for PostToolUse with query: Write
[DEBUG] Found 1 hook matchers in settings
[DEBUG] Matched 1 hooks for query "Write"
[DEBUG] Found 1 hook commands to execute
[DEBUG] Executing hook command: /path/to/script.sh with timeout 60000ms
[DEBUG] Hook command completed with status 0: <output>
```

### Test Hooks Manually

```bash
# Test hook script with sample input
echo '{"tool_name": "Write", "tool_input": {"file_path": "test.ts"}}' | ./hook.sh

# Validate JSON output
output=$(./hook.sh < input.json)
echo "$output" | jq .
```

### Common Issues Checklist

1. **Hook not firing**
   - Check `/hooks` menu for registered hooks
   - Verify matcher pattern (case-sensitive)
   - Restart Claude Code after config changes

2. **Permission denied**
   - Make script executable: `chmod +x script.sh`
   - Check file path exists

3. **Timeout**
   - Increase timeout in config
   - Optimize script performance

4. **Wrong output**
   - Validate JSON syntax
   - Check exit codes

---

## 12. References

### Official Documentation

- [Hooks Reference](https://code.claude.com/docs/en/hooks) - Official hook documentation
- [Hooks Guide](https://code.claude.com/docs/en/hooks-guide) - Getting started with hooks
- [Claude Code GitHub](https://github.com/anthropics/claude-code) - Source repository
- [Plugin Development](https://github.com/anthropics/claude-code/blob/main/plugins/README.md) - Plugin hooks

### Community Resources

- [claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery) - Comprehensive examples
- [claude-code-showcase](https://github.com/ChrisWiles/claude-code-showcase) - Project configuration example
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Curated resources

### Blog Posts & Tutorials

- [Anthropic Blog: How to Configure Hooks](https://claude.com/blog/how-to-configure-hooks)
- [GitButler: Automate AI Workflows](https://blog.gitbutler.com/automate-your-ai-workflows-with-claude-code-hooks)
- [Builder.io: How I Use Claude Code](https://www.builder.io/blog/claude-code)

---

*Document created: January 14, 2026*
*Based on Claude Code documentation and extensive web research*
*For Jarvis voice integration architecture planning*
