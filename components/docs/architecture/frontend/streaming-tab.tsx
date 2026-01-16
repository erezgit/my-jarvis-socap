"use client";

import { Server, Radio, Terminal, MessageSquare, ArrowRight, Workflow, FolderTree, Volume2, Play } from "lucide-react";

const streamingCode = `// BackendMessageProcessor - NDJSON stream handling
async function processStream(response: Response) {
  const reader = response.body?.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\\n')
    buffer = lines.pop() || ''

    for (const line of lines) {
      if (!line.trim()) continue
      const message = JSON.parse(line)

      switch (message.type) {
        case 'text':
          appendToCurrentMessage(message.content)
          break
        case 'tool_use':
          showToolApprovalPrompt(message.tool)
          break
        case 'file_change':
          invalidateFileTreeQuery()
          break
        case 'voice':
          preloadVoiceAudio(message.audioUrl)
          break
      }
    }
  }
}`;

export default function StreamingTab() {
  return (
    <div className="space-y-6">
      {/* NDJSON Streaming Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-6">
          NDJSON Streaming Architecture
        </h2>

        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="bg-[#252525] rounded-lg p-3 text-center w-32">
            <Server className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
            <div className="text-xs text-[#e6edf3]">My Jarvis Agent</div>
            <div className="text-xs text-[#6e7681]">Claude SDK</div>
          </div>

          <div className="flex flex-col items-center">
            <ArrowRight className="w-4 h-4 text-[#f0883e]" />
            <div className="text-xs text-[#f0883e]">NDJSON</div>
          </div>

          <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center w-36">
            <Radio className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
            <div className="text-xs text-[#f0883e]">Static Proxy</div>
            <div className="text-xs text-[#6e7681]">JWT + duplex</div>
          </div>

          <div className="flex flex-col items-center">
            <ArrowRight className="w-4 h-4 text-[#58a6ff]" />
            <div className="text-xs text-[#58a6ff]">Stream</div>
          </div>

          <div className="bg-[#58a6ff]/10 rounded-lg p-3 text-center w-40">
            <Terminal className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
            <div className="text-xs text-[#58a6ff]">BackendMessageProcessor</div>
            <div className="text-xs text-[#6e7681]">Parse + dispatch</div>
          </div>

          <div className="flex flex-col items-center">
            <ArrowRight className="w-4 h-4 text-[#3fb950]" />
            <div className="text-xs text-[#3fb950]">Update</div>
          </div>

          <div className="bg-[#3fb950]/10 rounded-lg p-3 text-center w-32">
            <MessageSquare className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
            <div className="text-xs text-[#3fb950]">Chat UI</div>
            <div className="text-xs text-[#6e7681]">Text + Voice</div>
          </div>
        </div>

        {/* Message Types */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#58a6ff]">text</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Streaming AI response tokens for immediate display
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <div className="flex items-center gap-2 mb-2">
              <Workflow className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">tool_use</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Tool operation progress and approval prompts
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <div className="flex items-center gap-2 mb-2">
              <FolderTree className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">file_change</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Triggers automatic file tree cache invalidation
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <div className="flex items-center gap-2 mb-2">
              <Volume2 className="w-4 h-4 text-[#f0883e]" />
              <span className="text-sm font-medium text-[#f0883e]">voice</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Audio URL for preloading voice playback
            </p>
          </div>
        </div>
      </section>

      {/* Unified Text + Voice */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
          Unified Text + Voice Components
        </h2>
        <div className="bg-[#1e1e1e] rounded-lg p-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-[#58a6ff]">Assistant Message</span>
                <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">
                  Voice Ready
                </span>
              </div>
              <div className="bg-[#252525] rounded-lg p-4 mb-3">
                <p className="text-sm text-[#8b949e]">
                  Every assistant message displays both text content and voice controls as a single
                  inseparable unit. Voice is automatically generated for all AI responses.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff] text-xs">
                  <Play className="w-3 h-3" />
                  Play Voice
                </button>
                <div className="flex-1 h-6 bg-[#252525] rounded flex items-center px-2">
                  <div className="flex gap-0.5">
                    {[...Array(30)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-[#58a6ff]/40 rounded-sm"
                        style={{ height: `${Math.random() * 16 + 4}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NDJSON Streaming Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
          BackendMessageProcessor Implementation
        </h2>
        <pre className="bg-[#1a1a1a] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {streamingCode}
        </pre>
      </section>
    </div>
  );
}
