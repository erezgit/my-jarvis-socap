"use client";

import { Bot, Wifi, Wrench, CheckCircle2 } from "lucide-react";

const cliValidationCode = `async function validateClaudeCli(runtime: NodeRuntime, providedPath?: string) {
  // Try provided path first, then search common locations
  const candidates = [
    providedPath,
    '/usr/local/bin/claude',
    'claude',
    await runtime.findExecutable('claude')
  ].filter(Boolean)

  for (const candidate of candidates) {
    const result = await runtime.runCommand(candidate, ['--version'])
    if (result.success && result.stdout.includes('claude-cli')) {
      return candidate
    }
  }

  throw new Error('Claude CLI not found - required for AI processing')
}`;

const tokenExtractionCode = `// Token extraction from Claude SDK stream
if (streamData.type === 'claude_json' && streamData.data?.usage) {
  const tokenUpdate = {
    type: 'token_update',
    sessionId: request.sessionId,
    usage: streamData.data.usage
  }

  // Stream token data back to Next.js for database persistence
  yield JSON.stringify(tokenUpdate) + '\\n'
}`;

export default function ClaudeSdkTab() {
  return (
    <div className="space-y-6">
      {/* Agent SDK Implementation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Agent SDK Implementation</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Core Dependency: <code className="text-[#a78bfa] bg-[#252525] px-1 rounded">@anthropic-ai/claude-agent-sdk@^0.1.42</code>
          <br />
          Pattern: WebUI server proxy to Claude CLI with streaming responses
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="w-5 h-5 text-[#a78bfa]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Claude Client</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-3">Official Anthropic SDK client</p>
            <div className="bg-[#252525] rounded p-2">
              <code className="text-xs text-[#8b949e] font-mono">
                new Anthropic(&#123; apiKey &#125;)
              </code>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Wifi className="w-5 h-5 text-[#58a6ff]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Streaming NDJSON</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-3">Real-time response streaming</p>
            <div className="bg-[#252525] rounded p-2">
              <code className="text-xs text-[#8b949e] font-mono">
                stream: true
              </code>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Wrench className="w-5 h-5 text-[#3fb950]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">MCP Tool Use</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-3">Tool definitions & execution</p>
            <div className="bg-[#252525] rounded p-2">
              <code className="text-xs text-[#8b949e] font-mono">
                tools: mcpTools
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* CLI Validation & Path Detection */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">CLI Validation &amp; Path Detection</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/claude-webui-server/cli/validation.ts</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {cliValidationCode}
          </pre>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Search Locations</h4>
            <div className="space-y-2 text-xs text-[#8b949e] font-mono">
              <div>/usr/local/bin/claude</div>
              <div>/home/node/.local/bin/claude</div>
              <div>$HOME/.claude/bin/claude</div>
              <div>npx @anthropic-ai/claude-cli</div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Validation Checks</h4>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                Binary exists and is executable
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                Version command succeeds
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                API key configured
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                MCP tools available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Token Usage Tracking */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Token Usage Tracking Integration</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Real-time token extraction from Claude SDK responses streamed back to Next.js for database persistence.
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {tokenExtractionCode}
          </pre>
        </div>
      </section>
    </div>
  );
}
