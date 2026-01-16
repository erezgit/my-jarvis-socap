"use client";

import { Monitor, Check, X, GitBranch, ExternalLink, Cloud, Users, AtSign, Settings } from "lucide-react";
import { tools, architectureDetails, prosAndCons } from "./data";

export default function AgentroomsTab() {
  const tool = tools.agentrooms;
  const architecture = architectureDetails.agentrooms;
  const { pros, cons } = prosAndCons.agentrooms;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#8b5cf6]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#8b5cf6]/20 flex items-center justify-center">
              <Monitor className="w-7 h-7 text-[#8b5cf6]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#e6edf3]">{tool.name}</h2>
              <p className="text-sm text-[#8b5cf6]">{tool.tagline}</p>
              <p className="text-xs text-[#6e7681] mt-1">by {tool.creator}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={tool.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#8b5cf6]/20 text-[#8b5cf6] px-4 py-2 rounded-lg text-sm hover:bg-[#8b5cf6]/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Website
            </a>
            <a
              href={tool.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#252525] text-[#e6edf3] px-4 py-2 rounded-lg text-sm hover:bg-[#333] transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6e7681]">License</div>
            <div className="text-sm text-[#3fb950] font-medium">{tool.license}</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6e7681]">Language</div>
            <div className="text-sm text-[#e6edf3] font-medium">{tool.language}</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6e7681]">Category</div>
            <div className="text-sm text-[#8b5cf6] font-medium">{tool.category}</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6e7681]">Activity</div>
            <div className="text-sm text-[#e6edf3] font-medium">{tool.activity}</div>
          </div>
        </div>
      </div>

      {/* Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#8b5cf6]" />
          {architecture.title}
        </h3>
        <p className="text-sm text-[#8b949e] mb-4">{architecture.description}</p>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Workflow</h4>
          <p className="text-xs text-[#8b949e] font-mono">{architecture.workflow}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {architecture.components.map((comp, idx) => (
            <div key={idx} className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{comp.name}</h4>
              <p className="text-xs text-[#6e7681]">{comp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* @mentions Feature */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AtSign className="w-5 h-5 text-[#8b5cf6]" />
          @mentions Agent Routing
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Single Agent Task</h4>
            <code className="text-xs bg-[#1a1a1a] p-2 rounded block mb-2">
              @api-agent add user authentication
            </code>
            <p className="text-xs text-[#6e7681]">Direct HTTP call to agent endpoint. No coordination overhead.</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Multi-Agent Task</h4>
            <code className="text-xs bg-[#1a1a1a] p-2 rounded block mb-2">
              Create full auth system with frontend and backend
            </code>
            <p className="text-xs text-[#6e7681]">Orchestrator analyzes, creates execution plan, coordinates agents</p>
          </div>
        </div>
      </section>

      {/* Local + Remote Agents */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#8b5cf6]" />
          Local + Remote Agent Support
        </h3>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#8b5cf6] mb-3">Architecture Diagram</h4>
          <div className="text-xs font-mono space-y-1 text-[#8b949e]">
            <div>Frontend (Electron)</div>
            <div className="pl-4">↓</div>
            <div>Main Backend (Orchestrator) - localhost:8080</div>
            <div className="pl-4">↓</div>
            <div className="grid grid-cols-2 gap-2 pl-4">
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#3fb950]">Local Agent 1</span><br />localhost:8081
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#3fb950]">Local Agent 2</span><br />localhost:8082
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">Remote Agent</span><br />mac-mini.local:8081
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">Cloud Agent</span><br />cloud-instance:8081
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3fb950] mb-2">Local Agents</h4>
            <p className="text-xs text-[#6e7681]">Run multiple Claude Code instances on localhost with different ports</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">Remote Agents</h4>
            <p className="text-xs text-[#6e7681]">Connect to Mac Mini, cloud instances, or any machine with agents running</p>
          </div>
        </div>
      </section>

      {/* Setup Instructions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#8b5cf6]" />
          Installation & Setup
        </h3>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Desktop App Installation</h4>
            <p className="text-xs text-[#6e7681] mb-2">Download pre-built apps from GitHub releases:</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">Windows</span>
                <p className="text-[#6e7681]">.exe installer</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">macOS</span>
                <p className="text-[#6e7681]">Intel + Apple Silicon</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">Linux</span>
                <p className="text-[#6e7681]">x64 + ARM64</p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Backend Setup</h4>
            <div className="space-y-2 text-xs font-mono">
              <code className="block bg-[#1a1a1a] p-2 rounded">cd backend && deno task dev</code>
              <p className="text-[#6e7681]">Runs orchestrator on http://localhost:8080</p>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">No API Key Needed</h4>
            <p className="text-xs text-[#6e7681]">Uses your existing Claude subscription via Claude CLI OAuth authentication. Requests count against your Pro, Team, or Enterprise plan.</p>
          </div>
        </div>
      </section>

      {/* Unique Feature */}
      <section className="bg-gradient-to-r from-[#8b5cf6]/10 to-[#6366f1]/10 rounded-xl p-6 border border-[#8b5cf6]/30">
        <h3 className="text-lg font-semibold text-[#8b5cf6] mb-3">Unique: Remote Agent Coordination</h3>
        <p className="text-sm text-[#8b949e]">
          Claude Code Agentrooms is the <strong className="text-[#e6edf3]">only tool</strong> in this comparison that natively supports
          coordinating agents across multiple machines. Mix local agents with Mac Mini servers, cloud instances, or any machine
          running Claude Code. Perfect for distributed teams or when you need to leverage multiple machines&apos; compute power.
        </p>
      </section>

      {/* Pros and Cons */}
      <section className="grid grid-cols-2 gap-6">
        <div className="bg-[#1e1e1e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
            <Check className="w-5 h-5" />
            Strengths
          </h3>
          <ul className="space-y-2">
            {pros.map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <Check className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <span className="text-[#8b949e]">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#f85149] mb-4 flex items-center gap-2">
            <X className="w-5 h-5" />
            Limitations
          </h3>
          <ul className="space-y-2">
            {cons.map((con, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <X className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span className="text-[#8b949e]">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creator's Other Projects */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Related Projects by Bary Huang</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-1">applescript-mcp</h4>
            <p className="text-xs text-[#6e7681]">MCP server for Mac control</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-1">mcp-openmemory</h4>
            <p className="text-xs text-[#6e7681]">Persistent memory for Claude</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-1">agentic-mcp-client</h4>
            <p className="text-xs text-[#6e7681]">First open-source standalone agent runner</p>
          </div>
        </div>
      </section>
    </div>
  );
}
