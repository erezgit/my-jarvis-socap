"use client";

import { Box, Check, X, GitBranch, Terminal, Cpu, Shield, Users, Activity } from "lucide-react";
import { tools, architectureDetails, prosAndCons } from "./data";

export default function CcswarmTab() {
  const tool = tools.ccswarm;
  const architecture = architectureDetails.ccswarm;
  const { pros, cons } = prosAndCons.ccswarm;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#f97316]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#f97316]/20 flex items-center justify-center">
              <Box className="w-7 h-7 text-[#f97316]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#e6edf3]">{tool.name}</h2>
              <p className="text-sm text-[#f97316]">{tool.tagline}</p>
              <p className="text-xs text-[#6e7681] mt-1">by {tool.creator}</p>
            </div>
          </div>
          <div className="flex gap-2">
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
            <div className="text-sm text-[#f97316] font-medium">{tool.category}</div>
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
          <Cpu className="w-5 h-5 text-[#f97316]" />
          {architecture.title}
        </h3>
        <p className="text-sm text-[#8b949e] mb-4">{architecture.description}</p>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#f97316] mb-2">Workflow</h4>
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

      {/* Specialized Agents */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#f97316]" />
          Specialized Agent Roles
        </h3>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Frontend Agent</h4>
            <p className="text-xs text-[#6e7681]">React, Vue, UI development, component architecture</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#10b981] mb-2">Backend Agent</h4>
            <p className="text-xs text-[#6e7681]">APIs, database architecture, server logic</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">DevOps Agent</h4>
            <p className="text-xs text-[#6e7681]">Docker, CI/CD, infrastructure automation</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">QA Agent</h4>
            <p className="text-xs text-[#6e7681]">Testing, quality assurance, coverage analysis</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#ec4899] mb-2">Search Agent</h4>
            <p className="text-xs text-[#6e7681]">Web research via Gemini CLI integration</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">Master Agent</h4>
            <p className="text-xs text-[#6e7681]">Orchestration, delegation, progress analysis</p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#f97316]" />
          Key Features
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">Session Persistence</h4>
            <p className="text-xs text-[#6e7681]">93% token reduction through intelligent conversation history compression and session reuse</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">Claude ACP Integration</h4>
            <p className="text-xs text-[#6e7681]">WebSocket communication at ws://localhost:9100 with JSON-RPC 2.0</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">Self-Reflection Engine</h4>
            <p className="text-xs text-[#6e7681]">Agents analyze and propose improvements based on task completion patterns</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">Sangha System</h4>
            <p className="text-xs text-[#6e7681]">Democratic decision-making for agent improvements via consensus algorithms</p>
          </div>
        </div>
      </section>

      {/* Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#f97316]" />
          Essential Commands
        </h3>

        <div className="space-y-3">
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">cargo install ccswarm</code>
            <p className="text-xs text-[#6e7681] mt-1">Install from crates.io</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm setup</code>
            <p className="text-xs text-[#6e7681] mt-1">Interactive setup wizard</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm init --name &quot;Project&quot;</code>
            <p className="text-xs text-[#6e7681] mt-1">Initialize project</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm start</code>
            <p className="text-xs text-[#6e7681] mt-1">Begin orchestration</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm tui</code>
            <p className="text-xs text-[#6e7681] mt-1">Launch Terminal UI for monitoring</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm auto-create &quot;Create TODO app&quot; --output ./app</code>
            <p className="text-xs text-[#6e7681] mt-1">Generate complete applications from description</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <code className="text-xs text-[#f97316]">ccswarm delegate task &quot;description&quot; --agent backend</code>
            <p className="text-xs text-[#6e7681] mt-1">Delegate task to specific agent</p>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="bg-gradient-to-r from-[#f97316]/10 to-[#f59e0b]/10 rounded-xl p-6 border border-[#f97316]/30">
        <h3 className="text-lg font-semibold text-[#f97316] mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Security & Quality Features
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">OWASP Top 10 Scanning:</strong> Comprehensive vulnerability detection during development</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Quality Review:</strong> LLM-based evaluation across 8 dimensions</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Risk Assessment:</strong> 1-10 scale scoring for auto-accept mode</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Audit Trails:</strong> Comprehensive logging of all agent actions</p>
          </div>
        </div>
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
    </div>
  );
}
