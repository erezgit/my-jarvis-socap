"use client";

import { ArrowRight, Plus, Archive, History, MessageSquare } from "lucide-react";

// VK to Jarvis concept mapping
const conceptMapping = [
  { vk: "Project", jarvis: "User Account", color: "#58a6ff" },
  { vk: "Task", jarvis: "Conversation", color: "#3fb950" },
  { vk: "Workspace", jarvis: "Agent Context", color: "#a78bfa" },
  { vk: "Session", jarvis: "Agent Dispatch", color: "#f0883e" },
  { vk: "Execution Process", jarvis: "Agent Action", color: "#f85149" },
];

// Task status mapping
const statusMapping = [
  { status: "todo", meaning: "Draft conversation (not started)", color: "#6e7681" },
  { status: "inprogress", meaning: "Active conversation with running agents", color: "#58a6ff" },
  { status: "inreview", meaning: "Waiting for user review", color: "#f0883e" },
  { status: "done", meaning: "Completed conversation", color: "#3fb950" },
  { status: "cancelled", meaning: "Abandoned/deleted conversation", color: "#f85149" },
];

// Session flow
const sessionFlow = [
  { step: 1, action: "User opens My Jarvis", result: "Load or create Jarvis workspace" },
  { step: 2, action: "User sends message", result: "Create session, start execution" },
  { step: 3, action: "User clicks Plus (new chat)", result: "Archive current, create new workspace" },
  { step: 4, action: "User views history", result: "Show archived Jarvis workspaces" },
  { step: 5, action: "User clicks history item", result: "Load that workspace's sessions" },
];

export default function UiArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* UI Layout - Two Main Panels (simplified) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Two-Panel Layout</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Left: My Jarvis App (embedded React app with 3 internal panels). Right: Chat panel with History view.
        </p>
        <div className="bg-[#252525] rounded-xl p-4 border border-[#333]">
          <div className="flex gap-4 h-72">
            {/* LEFT SIDE: My Jarvis App (3 internal panels) */}
            <div className="flex-1 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden">
              <div className="text-xs text-[#f59e0b] bg-[#f59e0b]/10 px-3 py-1.5 border-b border-[#333] font-medium">
                MY JARVIS APP (React/Vite)
              </div>
              <div className="flex h-[calc(100%-28px)]">
                {/* Sidebar */}
                <div className="w-12 bg-[#1e1e1e] border-r border-[#333] p-2">
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-[#58a6ff]/20 rounded flex items-center justify-center">
                      <div className="w-4 h-4 bg-[#58a6ff] rounded-sm"></div>
                    </div>
                    <div className="w-8 h-8 bg-[#252525] rounded"></div>
                    <div className="w-8 h-8 bg-[#252525] rounded"></div>
                  </div>
                </div>
                {/* File List */}
                <div className="w-28 bg-[#1e1e1e] border-r border-[#333] p-2">
                  <div className="text-[10px] text-[#6e7681] mb-2">Files</div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-[#8b949e] bg-[#252525] p-1.5 rounded">ticket-1</div>
                    <div className="text-[10px] text-[#58a6ff] bg-[#58a6ff]/10 p-1.5 rounded border border-[#58a6ff]/30">ticket-2</div>
                    <div className="text-[10px] text-[#8b949e] bg-[#252525] p-1.5 rounded">roadmap</div>
                  </div>
                </div>
                {/* Detail Panel */}
                <div className="flex-1 bg-[#1e1e1e] p-3">
                  <div className="text-[10px] text-[#58a6ff] font-medium mb-2">Ticket Details</div>
                  <div className="space-y-2">
                    <div className="h-2 bg-[#252525] rounded w-3/4"></div>
                    <div className="h-2 bg-[#252525] rounded w-1/2"></div>
                    <div className="h-2 bg-[#252525] rounded w-2/3"></div>
                    <div className="mt-3 p-2 bg-[#252525] rounded">
                      <div className="text-[10px] text-[#6e7681]">Progress steps...</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Chat Panel with History Tab */}
            <div className="w-56 bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden flex flex-col">
              {/* Mode Tabs - simplified: just Chat and History */}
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
          Note: Agents are now a full page accessible from the sidebar, not a tab in the chat panel
        </p>
      </section>

      {/* Plus Button / New Chat Flow */}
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
                {/* Step 1 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <Plus className="w-6 h-6 text-[#3fb950]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Click Plus</div>
                  <div className="text-[10px] text-[#6e7681]">User wants new chat</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                {/* Step 2 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <Archive className="w-6 h-6 text-[#f0883e]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Archive Current</div>
                  <div className="text-[10px] text-[#6e7681]">set_archived(true)</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                {/* Step 3 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <MessageSquare className="w-6 h-6 text-[#58a6ff]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Create New</div>
                  <div className="text-[10px] text-[#6e7681]">New workspace</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                {/* Step 4 */}
                <div className="flex-1 text-center">
                  <div className="w-12 h-12 mx-auto bg-[#252525] rounded-lg flex items-center justify-center mb-2">
                    <History className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Old in History</div>
                  <div className="text-[10px] text-[#6e7681]">Visible in tab</div>
                </div>
              </div>
            </div>

            <div className="bg-[#f0883e]/10 rounded-lg p-3">
              <div className="flex items-center gap-2 text-xs">
                <Archive className="w-4 h-4 text-[#f0883e]" />
                <span className="text-[#f0883e] font-medium">Archive Timing:</span>
                <span className="text-[#e6edf3]">Archive when NEW session sends first message - prevents empty history entries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Descriptions - simplified */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Chat Panel Modes</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <div className="text-sm font-medium text-[#58a6ff] mb-2">Chat Mode</div>
            <p className="text-xs text-[#8b949e]">
              Active conversation with Jarvis. Send messages, receive responses, see agent dispatches in real-time.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <div className="text-sm font-medium text-[#a78bfa] mb-2">History Mode</div>
            <p className="text-xs text-[#8b949e]">
              Browse past conversations. Archived workspaces with &apos;Jarvis:&apos; prefix. Click to load and continue.
            </p>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-4 text-center">
          Agents panel is now a dedicated page accessible from the main sidebar (see Agents Orchestration page)
        </p>
      </section>

      {/* Session Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Session Flow</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Each Jarvis conversation is a workspace. History uses VK&apos;s existing archive mechanism.
        </p>
        <div className="space-y-3">
          {sessionFlow.map((item) => (
            <div key={item.step} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-sm">
                {item.step}
              </div>
              <div className="flex-1">
                <div className="text-sm text-[#e6edf3]">{item.action}</div>
                <div className="text-xs text-[#6e7681]">→ {item.result}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Concept Mapping */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK → Jarvis Concept Mapping</h2>
        <div className="space-y-3">
          {conceptMapping.map((item) => (
            <div key={item.vk} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
              <div className="w-40">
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

      {/* Status Mapping */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Task Status → Conversation State</h2>
        <div className="grid grid-cols-5 gap-3">
          {statusMapping.map((item) => (
            <div
              key={item.status}
              className="bg-[#252525] rounded-lg p-3 border-t-2"
              style={{ borderColor: item.color }}
            >
              <code className="text-xs font-mono font-bold" style={{ color: item.color }}>
                {item.status}
              </code>
              <p className="text-xs text-[#6e7681] mt-2">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
