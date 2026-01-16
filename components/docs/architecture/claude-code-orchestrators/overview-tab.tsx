"use client";

import { ExternalLink, GitBranch, Zap, Box, Terminal, Monitor } from "lucide-react";
import { tools, keyDifferences, questionsAnswered } from "./data";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Tool Cards Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* CC Mirror Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border-l-4 border-[#f59e0b]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e6edf3]">{tools.ccMirror.name}</h2>
              <p className="text-xs text-[#f59e0b]">{tools.ccMirror.tagline}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Creator</span>
              <span className="text-[#e6edf3]">{tools.ccMirror.creator}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{tools.ccMirror.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Language</span>
              <span className="text-[#e6edf3] text-xs">{tools.ccMirror.language}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={tools.ccMirror.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#f59e0b]/20 text-[#f59e0b] py-2 rounded-lg text-sm hover:bg-[#f59e0b]/30 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* ccswarm Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border-l-4 border-[#f97316]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#f97316]/20 flex items-center justify-center">
              <Box className="w-5 h-5 text-[#f97316]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e6edf3]">{tools.ccswarm.name}</h2>
              <p className="text-xs text-[#f97316]">{tools.ccswarm.tagline}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Creator</span>
              <span className="text-[#e6edf3]">{tools.ccswarm.creator}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{tools.ccswarm.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Language</span>
              <span className="text-[#e6edf3] text-xs">{tools.ccswarm.language}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={tools.ccswarm.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#f97316]/20 text-[#f97316] py-2 rounded-lg text-sm hover:bg-[#f97316]/30 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Code Conductor Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border-l-4 border-[#3b82f6]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3b82f6]/20 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-[#3b82f6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e6edf3]">{tools.codeConductor.name}</h2>
              <p className="text-xs text-[#3b82f6]">{tools.codeConductor.tagline}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Creator</span>
              <span className="text-[#e6edf3]">{tools.codeConductor.creator}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{tools.codeConductor.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Language</span>
              <span className="text-[#e6edf3] text-xs">{tools.codeConductor.language}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={tools.codeConductor.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#3b82f6]/20 text-[#3b82f6] py-2 rounded-lg text-sm hover:bg-[#3b82f6]/30 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Agentrooms Card */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border-l-4 border-[#8b5cf6]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#8b5cf6]/20 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-[#8b5cf6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e6edf3]">{tools.agentrooms.name}</h2>
              <p className="text-xs text-[#8b5cf6]">{tools.agentrooms.tagline}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Creator</span>
              <span className="text-[#e6edf3]">{tools.agentrooms.creator}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">License</span>
              <span className="text-[#3fb950]">{tools.agentrooms.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6e7681]">Language</span>
              <span className="text-[#e6edf3] text-xs">{tools.agentrooms.language}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <a
              href={tools.agentrooms.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#8b5cf6]/20 text-[#8b5cf6] py-2 rounded-lg text-sm hover:bg-[#8b5cf6]/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Website
            </a>
            <a
              href={tools.agentrooms.github}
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
          {questionsAnswered.slice(0, 4).map((qa, idx) => (
            <div key={idx} className="bg-[#252525] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#f59e0b] mb-2">{qa.question}</h3>
              <p className="text-xs text-[#8b949e]">{qa.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">At a Glance</h2>
        <div className="space-y-3">
          {keyDifferences.map((diff) => (
            <div key={diff.category} className="grid grid-cols-5 gap-2 items-start text-xs">
              <div className="text-[#6e7681] font-medium py-2">{diff.category}</div>
              <div className="text-[#f59e0b] bg-[#f59e0b]/10 rounded-lg p-2">{diff.ccMirror}</div>
              <div className="text-[#f97316] bg-[#f97316]/10 rounded-lg p-2">{diff.ccswarm}</div>
              <div className="text-[#3b82f6] bg-[#3b82f6]/10 rounded-lg p-2">{diff.codeConductor}</div>
              <div className="text-[#8b5cf6] bg-[#8b5cf6]/10 rounded-lg p-2">{diff.agentrooms}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
