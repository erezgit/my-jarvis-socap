"use client";

import { Award, Box, CheckCircle2, AlertTriangle } from "lucide-react";
import { platforms, implementationPhases } from "./data";

export default function RecommendationTab() {
  return (
    <div className="space-y-6">
      {/* Final Recommendation */}
      <section className="bg-gradient-to-r from-[#a78bfa]/20 to-[#3fb950]/20 rounded-xl p-6 border border-[#333]">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-8 h-8 text-[#3fb950]" />
          <h2 className="text-xl font-bold text-[#e6edf3]">Recommendation for My Jarvis</h2>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-6 mb-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-xl bg-[#a78bfa]/20 flex items-center justify-center">
              <Box className="w-8 h-8 text-[#a78bfa]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#a78bfa]">Vibe Kanban</h3>
              <p className="text-sm text-[#8b949e]">Recommended as the foundation for My Jarvis</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#3fb950] mb-2">Why Vibe Kanban?</h4>
              <ul className="space-y-2 text-xs text-[#8b949e]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">Y Combinator backing</strong> provides confidence in long-term sustainability and support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">Visual task management</strong> aligns with My Jarvis&apos;s goal of helping users manage AI-assisted work</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">Git worktree isolation</strong> provides clean separation of work - critical for multi-task scenarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">Apache 2.0 license</strong> allows commercial use and modification without restrictions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">Full-stack solution</strong> (Rust backend + React frontend) provides a complete codebase to build upon</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#e6edf3]">MCP integration</strong> already built in - can expose My Jarvis as an MCP server</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#f0883e] mb-2">Considerations</h4>
              <ul className="space-y-2 text-xs text-[#8b949e]">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                  <span>Rust backend requires learning Rust to extend deeply, though React frontend is more accessible</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                  <span>No built-in multi-agent swarm coordination - agents work independently</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#f0883e] flex-shrink-0 mt-0.5" />
                  <span>May need to add Claude Flow concepts later if swarm coordination becomes needed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* What about Claude Flow? */}
        <div className="bg-[#1e1e1e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#58a6ff] mb-3">What About Claude Flow?</h3>
          <p className="text-sm text-[#8b949e] mb-4">
            Claude Flow is impressive technology, but better suited for different use cases:
          </p>
          <ul className="space-y-2 text-xs text-[#8b949e]">
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff]">-</span>
              <span>Consider it for <strong className="text-[#e6edf3]">research projects</strong> requiring complex multi-agent coordination</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff]">-</span>
              <span>Could be added as an <strong className="text-[#e6edf3]">optional MCP server</strong> for advanced swarm features later</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff]">-</span>
              <span>Solo developer project means <strong className="text-[#e6edf3]">sustainability risk</strong> for a core dependency</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Implementation Path */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Suggested Implementation Path</h2>
        <div className="space-y-4">
          {implementationPhases.map((phase, i) => (
            <div key={i} className="flex gap-4">
              <div
                className="w-24 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
              >
                {phase.phase}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-[#e6edf3] mb-2">{phase.title}</h4>
                <ul className="space-y-1">
                  {phase.tasks.map((task, j) => (
                    <li key={j} className="text-xs text-[#6e7681] flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: phase.color }} />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Research Sources</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <h3 className="text-[#a78bfa] font-medium mb-2">Vibe Kanban</h3>
            <ul className="space-y-1 text-[#6e7681]">
              <li><a href="https://www.vibekanban.com/" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Official Website</a></li>
              <li><a href="https://github.com/BloopAI/vibe-kanban" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
              <li><a href="https://www.vibekanban.com/docs" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Documentation</a></li>
              <li><a href="https://news.ycombinator.com/item?id=44533004" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Hacker News Discussion</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[#58a6ff] font-medium mb-2">Claude Flow</h3>
            <ul className="space-y-1 text-[#6e7681]">
              <li><a href="https://claude-flow.ruv.io/" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Official Website</a></li>
              <li><a href="https://github.com/ruvnet/claude-flow" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">GitHub Repository</a></li>
              <li><a href="https://github.com/ruvnet/claude-flow/wiki" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">Wiki Documentation</a></li>
              <li><a href="https://www.npmjs.com/package/claude-flow" className="hover:text-[#e6edf3]" target="_blank" rel="noopener noreferrer">npm Package</a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
