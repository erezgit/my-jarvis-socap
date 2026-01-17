"use client";

import { ExternalLink, Lightbulb } from "lucide-react";
import { industryPatterns, researchSources, keyInsights } from "./data";

export default function IndustryTab() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Industry Orchestration Patterns</h2>
        <p className="text-sm text-[#8b949e]">
          Patterns identified from research on multi-agent systems, including frameworks like
          ADK, CrewAI, AutoGen, LangGraph, and production systems from Anthropic, Microsoft, and Cursor.
        </p>
      </section>

      {/* Pattern Grid */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Common Patterns</h2>

        <div className="grid grid-cols-2 gap-4">
          {industryPatterns.map((pattern) => (
            <div
              key={pattern.name}
              className="bg-[#252525] rounded-lg p-4"
              style={{ borderTop: `3px solid ${pattern.color}` }}
            >
              <h3 className="text-sm font-semibold text-[#e6edf3] mb-2">{pattern.name}</h3>
              <p className="text-xs text-[#8b949e] mb-3">{pattern.description}</p>

              <div className="mb-3">
                <span className="text-xs text-[#6e7681]">Frameworks: </span>
                <span className="text-xs text-[#58a6ff]">{pattern.frameworks.join(", ")}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {pattern.characteristics.map((char) => (
                  <span
                    key={char}
                    className="text-xs px-2 py-0.5 rounded-full bg-[#1e1e1e] text-[#8b949e]"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Insights */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-[#f0883e]" />
          Key Insights from Research
        </h2>

        <div className="space-y-4">
          {keyInsights.map((item) => (
            <div key={item.source} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-20 flex-shrink-0">
                  <span className="text-xs font-medium text-[#58a6ff] bg-[#58a6ff]/10 px-2 py-1 rounded">
                    {item.source}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#e6edf3] mb-2">&quot;{item.insight}&quot;</p>
                  <p className="text-xs text-[#8b949e]">
                    <strong className="text-[#f0883e]">→</strong> {item.implication}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Research Sources */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Research Sources</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#8b949e] border-b border-[#333]">
                <th className="pb-3 pr-4">Source</th>
                <th className="pb-3 pr-4">URL</th>
                <th className="pb-3">Key Finding</th>
              </tr>
            </thead>
            <tbody className="text-[#e6edf3]">
              {researchSources.map((source) => (
                <tr key={source.name} className="border-b border-[#252525]">
                  <td className="py-3 pr-4 font-medium text-[#58a6ff]">{source.name}</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs text-[#6e7681] flex items-center gap-1">
                      {source.url}
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </td>
                  <td className="py-3 text-xs text-[#8b949e]">{source.finding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Performance Insights */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Performance Data</h2>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#3fb950] mb-1">90%</div>
            <div className="text-xs text-[#8b949e]">Better performance</div>
            <div className="text-xs text-[#6e7681] mt-1">Anthropic multi-agent vs single</div>
          </div>
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#58a6ff] mb-1">2.2x</div>
            <div className="text-xs text-[#8b949e]">Speedup</div>
            <div className="text-xs text-[#6e7681] mt-1">M1-Parallel with early termination</div>
          </div>
          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#f0883e] mb-1">15x</div>
            <div className="text-xs text-[#8b949e]">More tokens</div>
            <div className="text-xs text-[#6e7681] mt-1">Multi-agent vs chat (cost trade-off)</div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-[#f85149]/10 rounded-lg">
          <p className="text-xs text-[#8b949e]">
            <strong className="text-[#f85149]">Token Economics:</strong> Anthropic found multi-agent uses ~15x more
            tokens than chat. Economic viability requires high-value tasks. Three factors explain 95% of variance:
            token usage (80%), tool calls, and model choice.
          </p>
        </div>
      </section>

      {/* Framework Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Framework Landscape (2026)</h2>

        <div className="grid grid-cols-4 gap-3">
          {[
            { name: "CrewAI", desc: "Crews + Flows", stat: "12M+ runs/day", color: "#3fb950" },
            { name: "LangGraph", desc: "Graph-based", stat: "Used by Replit", color: "#58a6ff" },
            { name: "AutoGen", desc: "Conversational", stat: "Microsoft", color: "#a78bfa" },
            { name: "ADK", desc: "Workflow agents", stat: "Google", color: "#f0883e" },
          ].map((fw) => (
            <div
              key={fw.name}
              className="bg-[#252525] rounded-lg p-3 text-center"
              style={{ borderTop: `2px solid ${fw.color}` }}
            >
              <div className="text-sm font-medium text-[#e6edf3] mb-1">{fw.name}</div>
              <div className="text-xs text-[#8b949e] mb-2">{fw.desc}</div>
              <div className="text-xs text-[#6e7681]">{fw.stat}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
