"use client";

import { Bot, History, Layers, MessageSquare, CheckCircle2, Clock, Archive } from "lucide-react";
import { executors, agentPanelArchitecture } from "../data/agents-data";
import { chatHistoryArchitecture, sessionManagement } from "../data/chat-interface-data";

export default function AgentsTab() {
  return (
    <div className="space-y-6">
      {/* Agent Panel Architecture - NEW */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6 border border-[#a78bfa]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#a78bfa]/20 rounded-lg">
            <Layers className="w-6 h-6 text-[#a78bfa]" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#a78bfa] mb-2">{agentPanelArchitecture.title}</h2>
            <p className="text-sm text-[#8b949e] mb-4">{agentPanelArchitecture.description}</p>

            {/* Tab Layout Visual */}
            <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
              <div className="flex gap-2 mb-4">
                {agentPanelArchitecture.layout.tabs.map((tab, i) => (
                  <div
                    key={tab}
                    className={`px-4 py-2 rounded-t-lg text-sm font-medium ${
                      i === 1 ? 'bg-[#252525] text-[#a78bfa]' : 'bg-[#1a1a1a] text-[#6e7681]'
                    }`}
                  >
                    {tab === 'History' && <History className="w-4 h-4 inline mr-2" />}
                    {tab === 'Agents' && <Bot className="w-4 h-4 inline mr-2" />}
                    {tab}
                  </div>
                ))}
              </div>
              <div className="bg-[#252525] rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-[#3fb950]/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-sm text-[#3fb950] mb-2">
                      <Clock className="w-4 h-4" />
                      Working
                    </div>
                    <div className="space-y-2">
                      <div className="bg-[#1e1e1e] rounded p-2 text-xs text-[#8b949e]">
                        Agent: Research auth patterns
                      </div>
                      <div className="bg-[#1e1e1e] rounded p-2 text-xs text-[#8b949e]">
                        Agent: Update docs
                      </div>
                    </div>
                  </div>
                  <div className="border border-[#6e7681]/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-sm text-[#6e7681] mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Done
                    </div>
                    <div className="space-y-2">
                      <div className="bg-[#1e1e1e] rounded p-2 text-xs text-[#8b949e]">
                        Agent: Fix login bug ✓
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* VK Code Reuse */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1e1e1e] rounded-lg p-3">
                <h3 className="text-xs font-medium text-[#58a6ff] mb-2">VK Components We Reuse</h3>
                {agentPanelArchitecture.vkCodeReuse.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e] mb-1">
                    <code className="text-[#3fb950]">{item.component}</code>
                    <span className="text-[#6e7681]">→ {item.usage}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#1e1e1e] rounded-lg p-3">
                <h3 className="text-xs font-medium text-[#f0883e] mb-2">Filtering Logic</h3>
                <div className="space-y-1 text-xs text-[#8b949e]">
                  <div><span className="text-[#a78bfa]">Jarvis:</span> {agentPanelArchitecture.filtering.jarvisSessions}</div>
                  <div><span className="text-[#3fb950]">Agents:</span> {agentPanelArchitecture.filtering.agentSessions}</div>
                  <div><span className="text-[#58a6ff]">Working:</span> {agentPanelArchitecture.filtering.working}</div>
                  <div><span className="text-[#6e7681]">Done:</span> {agentPanelArchitecture.filtering.done}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat History Architecture - NEW */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#58a6ff]/20 rounded-lg">
            <History className="w-6 h-6 text-[#58a6ff]" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#58a6ff] mb-2">{chatHistoryArchitecture.title}</h2>
            <p className="text-sm text-[#8b949e] mb-4">{chatHistoryArchitecture.description}</p>

            <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 text-xs text-[#f0883e] mb-3">
                <MessageSquare className="w-4 h-4" />
                <span className="font-medium">Key Insight:</span>
                <span className="text-[#e6edf3]">{chatHistoryArchitecture.keyInsight}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2">Mechanism</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div><span className="text-[#58a6ff]">Plus button:</span> {chatHistoryArchitecture.mechanism.newChat}</div>
                    <div><span className="text-[#58a6ff]">History:</span> {chatHistoryArchitecture.mechanism.history}</div>
                    <div><span className="text-[#58a6ff]">Filter:</span> {chatHistoryArchitecture.mechanism.filter}</div>
                    <div><span className="text-[#58a6ff]">Archive when:</span> {chatHistoryArchitecture.mechanism.archiveTrigger}</div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2">VK Components</h4>
                  {chatHistoryArchitecture.vkCodeReuse.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e] mb-1">
                      <code className="text-[#3fb950]">{item.component}</code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Session Flow - NEW */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">{sessionManagement.title}</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          {sessionManagement.archiveTiming}
        </p>

        <div className="space-y-3 mb-6">
          {sessionManagement.sessionFlow.map((item) => (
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

        <div className="grid grid-cols-2 gap-4">
          {Object.entries(sessionManagement.mapping).map(([key, value]) => (
            <div key={key} className="bg-[#252525] rounded-lg p-3">
              <div className="text-xs text-[#58a6ff] font-medium mb-1">{key}</div>
              <div className="text-xs text-[#8b949e]">{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Executors */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Supported Executors</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK already supports multiple coding agents. Jarvis orchestrates them all.
        </p>
        <div className="space-y-3">
          {executors.map((exec) => (
            <div
              key={exec.key}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: exec.color }}
            >
              <Bot className="w-5 h-5" style={{ color: exec.color }} />
              <div className="w-32">
                <span className="text-sm font-medium" style={{ color: exec.color }}>{exec.name}</span>
              </div>
              <code className="text-xs font-mono bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
                {exec.key}
              </code>
              <div className="ml-auto">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    exec.status === "Primary"
                      ? "bg-[#f0883e]/20 text-[#f0883e]"
                      : "bg-[#3fb950]/20 text-[#3fb950]"
                  }`}
                >
                  {exec.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallel Execution */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Parallel Agent Execution</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK supports multiple workspaces per task. Each can run a different agent simultaneously.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`// Dispatch multiple agents in parallel
async function dispatchAgents(conversationId, tasks) {
  return Promise.all(tasks.map(async (agentTask, index) => {
    // Create separate workspace for each agent
    const workspace = await createWorkspace({
      task_id: conversationId,
      branch: \`jarvis/\${conversationId.slice(0,8)}-agent-\${index}\`
    });

    // Create session with specified executor
    const session = await createSession({
      workspace_id: workspace.id,
      executor: agentTask.executor || 'CLAUDE_CODE'
    });

    // Start agent execution
    return sendFollowUp(session.id, agentTask.prompt);
  }));
}`}
          </pre>
        </div>
      </section>

      {/* Agent Panel Design */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Agent Panel Component</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#3fb950]" />
                <span className="text-sm text-[#3fb950]">Agent: Research</span>
              </div>
              <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">Running</span>
            </div>
            <div className="space-y-1 text-xs text-[#6e7681] mb-3">
              <div>&gt; Searching codebase for patterns...</div>
              <div>&gt; Found 15 relevant files</div>
              <div>&gt; Analyzing authentication module...</div>
            </div>
            <div className="h-1.5 bg-[#1e1e1e] rounded">
              <div className="h-1.5 bg-[#3fb950] rounded w-[65%]"></div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border border-[#333]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#a78bfa]" />
                <span className="text-sm text-[#a78bfa]">Agent: Implementation</span>
              </div>
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">Completed ✓</span>
            </div>
            <div className="text-xs text-[#6e7681] mb-3">
              Created 3 files, modified 2 files
            </div>
            <div className="flex gap-2">
              <button className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-3 py-1 rounded">View Changes</button>
              <button className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-3 py-1 rounded">Merge</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
