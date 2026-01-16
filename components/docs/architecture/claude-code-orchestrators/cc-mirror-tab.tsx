"use client";

import { Zap, Check, X, ExternalLink, GitBranch, Terminal, Workflow, Users } from "lucide-react";
import { tools, architectureDetails, prosAndCons } from "./data";

export default function CCMirrorTab() {
  const tool = tools.ccMirror;
  const architecture = architectureDetails.ccMirror;
  const { pros, cons } = prosAndCons.ccMirror;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#f59e0b]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#f59e0b]/20 flex items-center justify-center">
              <Zap className="w-7 h-7 text-[#f59e0b]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#e6edf3]">{tool.name}</h2>
              <p className="text-sm text-[#f59e0b]">{tool.tagline}</p>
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
            <div className="text-sm text-[#f59e0b] font-medium">{tool.category}</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6e7681]">Activity</div>
            <div className="text-sm text-[#e6edf3] font-medium">{tool.activity}</div>
          </div>
        </div>
      </div>

      {/* The Conductor Pattern */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Workflow className="w-5 h-5 text-[#f59e0b]" />
          {architecture.title}
        </h3>
        <p className="text-sm text-[#8b949e] mb-4">{architecture.description}</p>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#f59e0b] mb-2">Workflow Pattern</h4>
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
          <Terminal className="w-5 h-5 text-[#f59e0b]" />
          How It Works
        </h3>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">Quick Start</h4>
            <code className="text-xs text-[#8b949e] block bg-[#1a1a1a] p-3 rounded-lg">
              npx cc-mirror quick --provider mirror --name mclaude
            </code>
            <p className="text-xs text-[#6e7681] mt-2">Creates an isolated Claude Code instance with team mode enabled</p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">Team Mode Tools</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">TaskCreate</span> - Create tasks with dependencies
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">TaskGet</span> - Retrieve full task details
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">TaskUpdate</span> - Update status, add comments
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded">
                <span className="text-[#f59e0b]">TaskList</span> - List all tasks with summaries
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">Supported Providers</h4>
            <div className="grid grid-cols-5 gap-2 text-xs">
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">mirror</span>
                <p className="text-[#6e7681]">Claude</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">zai</span>
                <p className="text-[#6e7681]">GLM-4.7</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">minimax</span>
                <p className="text-[#6e7681]">M2.1</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">openrouter</span>
                <p className="text-[#6e7681]">100+ models</p>
              </div>
              <div className="bg-[#1a1a1a] p-2 rounded text-center">
                <span className="text-[#e6edf3]">ccrouter</span>
                <p className="text-[#6e7681]">Local LLMs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insight */}
      <section className="bg-gradient-to-r from-[#f59e0b]/10 to-[#f97316]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h3 className="text-lg font-semibold text-[#f59e0b] mb-3">Key Insight: Hidden Claude Code Feature</h3>
        <p className="text-sm text-[#8b949e]">
          Buried inside the official Claude Code codebase is a complete multi-agent orchestration system - fully built,
          extensively tested, just waiting behind a single disabled function. CC Mirror unlocks this native capability
          without adding external dependencies or abstractions. The orchestrator skill teaches Claude proven patterns
          (Fan-Out, Pipeline, Map-Reduce) and transforms it into &quot;The Conductor&quot; - focused on absorbing complexity
          and radiating simplicity.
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

      {/* Use Case Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#f59e0b]" />
          Example: Building a REST API
        </h3>
        <div className="bg-[#252525] rounded-lg p-4">
          <p className="text-sm text-[#8b949e] mb-4">
            When you request &quot;Build me a REST API for todo management with tests,&quot; The Conductor:
          </p>
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <div className="text-[#f59e0b] font-medium mb-1">1. Clarify</div>
              <p className="text-[#6e7681]">Asks clarifying questions</p>
            </div>
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <div className="text-[#f59e0b] font-medium mb-1">2. Decompose</div>
              <p className="text-[#6e7681]">Creates task graph with dependencies</p>
            </div>
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <div className="text-[#f59e0b] font-medium mb-1">3. Execute</div>
              <p className="text-[#6e7681]">Spawns background agents in parallel</p>
            </div>
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <div className="text-[#f59e0b] font-medium mb-1">4. Deliver</div>
              <p className="text-[#6e7681]">Synthesizes results and presents</p>
            </div>
          </div>
          <div className="mt-4 text-xs text-[#6e7681]">
            <strong className="text-[#e6edf3]">Tasks created:</strong> Database schema (no blockers) → API routes (blocked by schema) → Test setup (parallel) → Integration tests (blocked by routes)
          </div>
        </div>
      </section>
    </div>
  );
}
