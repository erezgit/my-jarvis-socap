"use client";

import { Terminal, Check, X, GitBranch, Github, Workflow, AlertTriangle, Settings } from "lucide-react";
import { tools, architectureDetails, prosAndCons } from "./data";

export default function CodeConductorTab() {
  const tool = tools.codeConductor;
  const architecture = architectureDetails.codeConductor;
  const { pros, cons } = prosAndCons.codeConductor;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#3b82f6]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#3b82f6]/20 flex items-center justify-center">
              <Terminal className="w-7 h-7 text-[#3b82f6]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#e6edf3]">{tool.name}</h2>
              <p className="text-sm text-[#3b82f6]">{tool.tagline}</p>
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
            <div className="text-sm text-[#3b82f6] font-medium">{tool.category}</div>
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
          <Github className="w-5 h-5 text-[#3b82f6]" />
          {architecture.title}
        </h3>
        <p className="text-sm text-[#8b949e] mb-4">{architecture.description}</p>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Workflow</h4>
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

      {/* How It Works */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Workflow className="w-5 h-5 text-[#3b82f6]" />
          Fully Autonomous Workflow
        </h3>

        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">1</div>
              <h4 className="text-sm font-medium text-[#3b82f6] mb-1">Create Issue</h4>
              <p className="text-xs text-[#6e7681]">Add conductor:task label</p>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">2</div>
              <h4 className="text-sm font-medium text-[#3b82f6] mb-1">Agent Claims</h4>
              <p className="text-xs text-[#6e7681]">Autonomous task pickup</p>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">3</div>
              <h4 className="text-sm font-medium text-[#3b82f6] mb-1">Worktree Created</h4>
              <p className="text-xs text-[#6e7681]">Isolated environment</p>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">4</div>
              <h4 className="text-sm font-medium text-[#3b82f6] mb-1">PR Created</h4>
              <p className="text-xs text-[#6e7681]">Automatic submission</p>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Quick Start</h4>
            <code className="text-xs text-[#8b949e] block bg-[#1a1a1a] p-3 rounded-lg">
              bash &lt;(curl -fsSL https://raw.githubusercontent.com/ryanmac/code-conductor/main/conductor-init.sh)
            </code>
            <p className="text-xs text-[#6e7681] mt-2">Auto-detects your stack (React, Python, Go, etc.) and configures everything. No GitHub tokens needed.</p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Usage Example</h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#6e7681]"># Create a task</span><br />
                <span className="text-[#e6edf3]">gh issue create --label &quot;conductor:task&quot; --title &quot;Add dark mode&quot;</span>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#6e7681]"># Launch agents</span><br />
                <span className="text-[#e6edf3]">./conductor start frontend</span><br />
                <span className="text-[#e6edf3]">./conductor start backend</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#3b82f6]" />
          Key Features
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">GitHub-Native</h4>
            <p className="text-xs text-[#6e7681]">Uses built-in $github.token authentication. No manual token setup required.</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Stack Auto-Detection</h4>
            <p className="text-xs text-[#6e7681]">Installer detects React, Python, Go, Vue, etc. and configures appropriately</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Zero Conflicts</h4>
            <p className="text-xs text-[#6e7681]">Each agent works in isolated git worktree - multiple agents, no merge conflicts</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">AI Code Review</h4>
            <p className="text-xs text-[#6e7681]">Automatic code reviews run on all pull requests</p>
          </div>
        </div>
      </section>

      {/* Known Issues Warning */}
      <section className="bg-gradient-to-r from-[#f59e0b]/10 to-[#f85149]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h3 className="text-lg font-semibold text-[#f59e0b] mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Known Issues & Limitations
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Platform:</strong> Conductor.build app is Mac-only (Apple Silicon required)</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Python Required:</strong> Python 3.9-3.12 needed for orchestration scripts</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">SDK Bug:</strong> Known regression in Claude Agent SDK with async subagents</p>
          </div>
          <div>
            <p className="text-[#8b949e]"><strong className="text-[#e6edf3]">Permissions:</strong> Full read-write GitHub access raised privacy concerns</p>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-4">
          The team is working on Intel Mac support and GitHub App authentication for finer-grained permissions.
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

      {/* Best For */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Best For</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-1">GitHub-First Teams</h4>
            <p className="text-xs text-[#6e7681]">Native issue/PR workflow integration</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-1">Hands-Off Automation</h4>
            <p className="text-xs text-[#6e7681]">Fully autonomous agent operation</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-1">Parallel Development</h4>
            <p className="text-xs text-[#6e7681]">Multiple features simultaneously</p>
          </div>
        </div>
      </section>
    </div>
  );
}
