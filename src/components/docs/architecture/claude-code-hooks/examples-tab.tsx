"use client";

export default function ExamplesTab() {
  return (
    <div className="space-y-6">
      {/* Auto-formatting */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Auto-format After Edits</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "PostToolUse": [{
    "matcher": "Edit|Write",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.file_path' | xargs -I{} npx prettier --write {}"
    }]
  }]
}`}
          </pre>
        </div>
      </section>

      {/* Block Dangerous Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">Block Dangerous Commands</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "PreToolUse": [{
    "matcher": "Bash",
    "hooks": [{
      "type": "command",
      "command": "jq -r '.tool_input.command' | grep -q 'rm -rf' && exit 2"
    }]
  }]
}`}
          </pre>
        </div>
      </section>

      {/* Quality Gate */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Quality Gate Before Stopping</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "Stop": [{
    "hooks": [{
      "type": "prompt",
      "prompt": "Verify: 1) Tests run? 2) Build passed? Return 'approve' or 'block' with reason."
    }]
  }]
}`}
          </pre>
        </div>
      </section>

      {/* Context Injection */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Context Injection on Session Start</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`{
  "SessionStart": [{
    "matcher": "startup",
    "hooks": [{
      "type": "command",
      "command": "git log --oneline -5 && echo '---' && cat .claude/context.md"
    }]
  }]
}`}
          </pre>
        </div>
      </section>

      {/* Voice on Stop Script */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Voice Output on Stop (for Jarvis)</h2>
        <p className="text-sm text-[#8b949e] mb-4">voice-on-stop.sh script:</p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`#!/bin/bash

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

    # Call voice tool
    /Users/erezfern/Workspace/jarvis/.claude/skills/voice/jarvis_voice.sh --voice echo "$SPEAK_TEXT"
fi

exit 0`}
          </pre>
        </div>
      </section>
    </div>
  );
}
