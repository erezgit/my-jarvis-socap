"use client";

import { ArrowRight, CheckCircle2, MessageSquare, History, Plus, Archive, Radio, RefreshCw, Server } from "lucide-react";

// Phase 3: Two-Panel Chat UI - CURRENT
// Content sourced from: ui-architecture-tab.tsx (keeping the beautiful Two-Panel Layout visual!)

// VK to Jarvis concept mapping
const conceptMapping = [
  { vk: "Project", jarvis: "User Account", color: "#58a6ff" },
  { vk: "Task", jarvis: "Conversation", color: "#3fb950" },
  { vk: "Workspace", jarvis: "Agent Context", color: "#a78bfa" },
  { vk: "Session", jarvis: "Agent Dispatch", color: "#f0883e" },
  { vk: "Execution Process", jarvis: "Agent Action", color: "#f85149" },
];

export default function Phase3TwoPanelUiTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6 border border-[#a78bfa]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#a78bfa]">Phase 3: Two-Panel Chat UI</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#a78bfa]/20 text-[#a78bfa] font-medium">
            current
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Replace kanban layout with two-panel design: My Jarvis App iframe (left) + Chat panel (right).
          Chat-centric interface with history and agent status.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          A new UI layout focused on chat interaction with an embedded preview panel.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
            Two-panel layout: iframe (left) + Chat (right)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
            Chat modes: Chat and History
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
            Agent status bar (always visible)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
            VK → Jarvis concept mapping
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#3fb950] font-medium">After Phase 2</span> (direct connection),
          we have working API/WebSocket. Now we need the UI to use them.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 4:</span> Vite dev server integration -
          the iframe needs to load the user's personal My Jarvis App.
        </p>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <p className="text-xs text-[#f59e0b]">
            <strong>Key insight:</strong> The iframe IS the My Jarvis App. No file tree needed anymore.
          </p>
        </div>
      </section>

      {/* 5. VISUAL DIAGRAM - The beautiful Two-Panel Layout (KEPT!) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Two-Panel Layout</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Left: My Jarvis App iframe (served from Vite on port 3000). Right: Chat panel connected to VK on port 3100.
        </p>
        <div className="bg-[#252525] rounded-xl p-4 border border-[#333]">
          <div className="flex gap-4 h-72">
            {/* LEFT SIDE: My Jarvis App as iframe */}
            <div className="flex-1 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden">
              <div className="text-xs text-[#3fb950] bg-[#3fb950]/10 px-3 py-1.5 border-b border-[#333] font-medium flex items-center gap-2">
                <RefreshCw className="w-3 h-3" />
                iframe: user123.fly.dev:3000 (Vite HMR)
              </div>
              <div className="h-[calc(100%-28px)] bg-[#1e1e1e] p-4 flex flex-col items-center justify-center">
                <Server className="w-8 h-8 text-[#3fb950] mb-3" />
                <div className="text-sm text-[#e6edf3] mb-2">My Jarvis App</div>
                <div className="text-xs text-[#6e7681] text-center">
                  Personal dashboard controlled by Jarvis<br/>
                  Updates instantly via Vite HMR<br/>
                  <span className="text-[#3fb950]">&lt;100ms hot reload</span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Chat Panel with History Tab */}
            <div className="w-56 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden flex flex-col">
              {/* Mode Tabs */}
              <div className="flex border-b border-[#333]">
                <div className="flex-1 text-[10px] text-[#58a6ff] bg-[#58a6ff]/10 px-2 py-1.5 text-center border-r border-[#333] font-medium">Chat</div>
                <div className="flex-1 text-[10px] text-[#6e7681] px-2 py-1.5 text-center">History</div>
              </div>
              {/* Chat Content (active mode) */}
              <div className="flex-1 p-3 flex flex-col">
                <div className="flex-1 space-y-2 overflow-y-auto">
                  <div className="bg-[#252525] rounded p-2 text-[10px] text-[#8b949e] ml-auto w-4/5">
                    Help me build...
                  </div>
                  <div className="bg-[#3fb950]/10 rounded p-2 text-[10px] text-[#3fb950] w-4/5">
                    I&apos;ll dispatch an agent...
                  </div>
                  <div className="bg-[#252525] rounded p-2 text-[10px] text-[#8b949e] ml-auto w-4/5">
                    Great, thanks!
                  </div>
                </div>
                <div className="bg-[#252525] rounded p-2 mt-2">
                  <span className="text-[10px] text-[#6e7681]">Message Jarvis...</span>
                </div>
              </div>
              {/* Agent Status Bar (always visible) */}
              <div className="border-t border-[#333] p-2 bg-[#1e1e1e]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#3fb950] rounded-full animate-pulse"></div>
                  <span className="text-[10px] text-[#3fb950]">2 agents running</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3 text-center">
          iframe is self-contained - Vite HMR handles all updates. Main app only needs to embed it.
        </p>
      </section>

      {/* Two WebSocket Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Two Independent WebSockets</h2>
        <p className="text-sm text-[#8b949e] mb-6">Browser connects to both. Each handles one concern. No mixing.</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="rounded-lg p-4 border bg-[#58a6ff]/10 border-[#58a6ff]/30">
            <div className="flex items-center gap-2 mb-3">
              <Radio className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#58a6ff]">VK WebSocket</span>
              <span className="text-xs text-[#6e7681] ml-auto">:3100</span>
            </div>
            <div className="text-xs text-[#e6edf3] mb-2">Control Channel</div>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>• Chat messages</div>
              <div>• Agent status updates</div>
              <div>• User commands</div>
              <div>• Session management</div>
            </div>
          </div>
          <div className="rounded-lg p-4 border bg-[#3fb950]/10 border-[#3fb950]/30">
            <div className="flex items-center gap-2 mb-3">
              <Radio className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">Vite HMR WebSocket</span>
              <span className="text-xs text-[#6e7681] ml-auto">:3000</span>
            </div>
            <div className="text-xs text-[#e6edf3] mb-2">Preview Updates</div>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>• File change detection</div>
              <div>• Hot module replacement</div>
              <div>• Component refresh</div>
              <div>• Instant UI updates</div>
            </div>
          </div>
        </div>

        <div className="bg-[#252525] rounded-lg p-4 text-center">
          <p className="text-sm text-[#f59e0b]">iframe connects directly to Vite. Main app connects to VK. Both work independently.</p>
        </div>
      </section>

      {/* 4. HOW section - Implementation Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Replace kanban layout</div>
              <div className="text-xs text-[#6e7681]">Two-panel: iframe container (left) + chat panel (right)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create chat panel with modes</div>
              <div className="text-xs text-[#6e7681]">Chat mode (active conversation) + History mode (past conversations)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Build iframe container</div>
              <div className="text-xs text-[#6e7681]">Simple component that embeds user's Vite URL</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add agent status bar</div>
              <div className="text-xs text-[#6e7681]">Always visible at bottom of chat, shows running agents</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Implement VK → Jarvis mapping</div>
              <div className="text-xs text-[#6e7681]">Task→Conversation, Workspace→Agent Context</div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Panel Modes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Chat Panel Modes</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#58a6ff]">Chat Mode</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Active conversation with Jarvis. Send messages, receive responses, see agent dispatches in real-time.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <div className="flex items-center gap-2 mb-2">
              <History className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">History Mode</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Browse past conversations. Archived workspaces with 'Jarvis:' prefix. Click to load and continue.
            </p>
          </div>
        </div>
      </section>

      {/* New Chat Flow */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#3fb950]/20 rounded-lg">
            <Plus className="w-6 h-6 text-[#3fb950]" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#3fb950] mb-2">New Chat Button Flow</h2>
            <p className="text-sm text-[#8b949e] mb-4">
              When user clicks Plus to start a new conversation, the current one moves to history.
            </p>

            <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
              <div className="flex items-center gap-6">
                <div className="flex-1 text-center">
                  <div className="w-10 h-10 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <Plus className="w-5 h-5 text-[#3fb950]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Click Plus</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="flex-1 text-center">
                  <div className="w-10 h-10 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <Archive className="w-5 h-5 text-[#f0883e]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Archive Current</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="flex-1 text-center">
                  <div className="w-10 h-10 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Create New</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="flex-1 text-center">
                  <div className="w-10 h-10 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <History className="w-5 h-5 text-[#a78bfa]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Old in History</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VK → Jarvis Concept Mapping */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK → Jarvis Concept Mapping</h2>
        <div className="space-y-2">
          {conceptMapping.map((item) => (
            <div key={item.vk} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <div className="w-36">
                <span className="text-sm font-mono bg-[#1e1e1e] px-3 py-1 rounded text-[#8b949e]">
                  {item.vk}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="flex-1">
                <span
                  className="text-sm font-mono px-3 py-1 rounded"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.jarvis}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono">components/ChatPanel.tsx</div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono">components/PreviewIframe.tsx</div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono">components/ConversationHistory.tsx</div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono">components/AgentStatusBar.tsx</div>
        </div>
      </section>

      {/* 7. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2 text-sm text-[#3fb950]">
            Phase 2: Direct Connection
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#a78bfa]/20 rounded-lg px-3 py-2 text-sm text-[#a78bfa] font-medium">
            Phase 3: Two-Panel UI (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
