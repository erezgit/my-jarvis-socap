"use client";

import { ExternalLink, GitBranch, Box, Workflow } from "lucide-react";
import { platforms, keyDifferences } from "./data";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Platform Cards */}
      <div className="grid grid-cols-2 gap-6">
        {/* Vibe Kanban Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center">
              <Box className="w-6 h-6 text-[#a78bfa]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">{platforms.vibeKanban.name}</h2>
              <p className="text-xs text-[#a78bfa]">{platforms.vibeKanban.tagline}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Company</span>
              <span className="text-[#e6edf3]">{platforms.vibeKanban.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{platforms.vibeKanban.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Tech Stack</span>
              <span className="text-[#e6edf3] text-xs">{platforms.vibeKanban.language}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Category</span>
              <span className="text-[#a78bfa]">{platforms.vibeKanban.category}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={platforms.vibeKanban.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#a78bfa]/20 text-[#a78bfa] py-2 rounded-lg text-sm hover:bg-[#a78bfa]/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Website
            </a>
            <a
              href={platforms.vibeKanban.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#252525] text-[#e6edf3] py-2 rounded-lg text-sm hover:bg-[#333] transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Claude Flow Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#58a6ff]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
              <Workflow className="w-6 h-6 text-[#58a6ff]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">{platforms.claudeFlow.name}</h2>
              <p className="text-xs text-[#58a6ff]">{platforms.claudeFlow.tagline}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Company</span>
              <span className="text-[#e6edf3]">{platforms.claudeFlow.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{platforms.claudeFlow.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Tech Stack</span>
              <span className="text-[#e6edf3] text-xs">{platforms.claudeFlow.language}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Category</span>
              <span className="text-[#58a6ff]">{platforms.claudeFlow.category}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={platforms.claudeFlow.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#58a6ff]/20 text-[#58a6ff] py-2 rounded-lg text-sm hover:bg-[#58a6ff]/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Website
            </a>
            <a
              href={platforms.claudeFlow.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#252525] text-[#e6edf3] py-2 rounded-lg text-sm hover:bg-[#333] transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Key Questions Answered */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Questions Answered</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Are these the same category of tool?</h3>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">No.</strong> Vibe Kanban is a visual task management board for AI agents.
              Claude Flow is a CLI-based swarm orchestration platform. They solve different problems.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which one can we fork/extend?</h3>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Both.</strong> Vibe Kanban is Apache 2.0 (Rust/React).
              Claude Flow is MIT (Node.js). Both allow commercial use and modification.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which supports multi-agent better?</h3>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Claude Flow.</strong> It has sophisticated hive-mind swarms with 64+ agents.
              Vibe Kanban runs agents in parallel but they don&apos;t coordinate with each other.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Which is more actively maintained?</h3>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Both are active.</strong> Vibe Kanban has YC backing and a team.
              Claude Flow has rapid solo development with frequent releases.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">At a Glance</h2>
        <div className="space-y-3">
          {keyDifferences.slice(0, 4).map((diff) => (
            <div key={diff.category} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="text-[#6e7681] font-medium">{diff.category}</div>
              <div className="text-[#a78bfa] bg-[#a78bfa]/10 rounded-lg p-2 text-xs">{diff.vibeKanban}</div>
              <div className="text-[#58a6ff] bg-[#58a6ff]/10 rounded-lg p-2 text-xs">{diff.claudeFlow}</div>
              <div className="text-[#8b949e] italic text-xs">{diff.verdict}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
