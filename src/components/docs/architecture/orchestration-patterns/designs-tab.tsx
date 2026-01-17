"use client";

import { Check, X } from "lucide-react";
import { orchestrationDesigns } from "./data";

export default function DesignsTab() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Orchestration Design Patterns</h2>
        <p className="text-sm text-[#8b949e]">
          Four approaches to organizing agent work, from simple to complex. Each has trade-offs
          between coordination overhead and parallel execution capability.
        </p>
      </section>

      {/* Design Cards */}
      {orchestrationDesigns.map((design) => (
        <section
          key={design.id}
          className="bg-[#1e1e1e] rounded-xl p-6"
          style={{ borderLeft: `4px solid ${design.color}` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: `${design.color}20`, color: design.color }}
                >
                  {design.id}
                </span>
                <h3 className="text-lg font-semibold text-[#e6edf3]">{design.name}</h3>
              </div>
              <p className="text-sm text-[#8b949e] ml-11">{design.description}</p>
            </div>
          </div>

          {/* Diagram */}
          <div className="bg-[#0d1117] rounded-lg p-4 mb-4 overflow-x-auto">
            <pre className="text-xs text-[#8b949e] font-mono whitespace-pre">{design.diagram}</pre>
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#3fb950]/10 rounded-lg p-3">
              <h4 className="text-sm font-medium text-[#3fb950] mb-2 flex items-center gap-2">
                <Check className="w-4 h-4" /> Pros
              </h4>
              <ul className="text-xs text-[#8b949e] space-y-1">
                {design.pros.map((pro) => (
                  <li key={pro}>• {pro}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#f85149]/10 rounded-lg p-3">
              <h4 className="text-sm font-medium text-[#f85149] mb-2 flex items-center gap-2">
                <X className="w-4 h-4" /> Cons
              </h4>
              <ul className="text-xs text-[#8b949e] space-y-1">
                {design.cons.map((con) => (
                  <li key={con}>• {con}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Use Case */}
          <div className="bg-[#252525] rounded-lg p-3">
            <span className="text-xs text-[#6e7681]">Best for: </span>
            <span className="text-xs text-[#e6edf3]">{design.useCase}</span>
          </div>
        </section>
      ))}

      {/* Comparison Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Quick Comparison</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#8b949e] border-b border-[#333]">
                <th className="pb-3 pr-4">Design</th>
                <th className="pb-3 pr-4">Parallelism</th>
                <th className="pb-3 pr-4">Coordination</th>
                <th className="pb-3 pr-4">Context Sharing</th>
                <th className="pb-3">Complexity</th>
              </tr>
            </thead>
            <tbody className="text-[#e6edf3]">
              <tr className="border-b border-[#252525]">
                <td className="py-3 pr-4 text-[#58a6ff]">A: Single Agent</td>
                <td className="py-3 pr-4">None</td>
                <td className="py-3 pr-4">None needed</td>
                <td className="py-3 pr-4">Full</td>
                <td className="py-3">⭐</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 pr-4 text-[#3fb950]">B: Parallel Features</td>
                <td className="py-3 pr-4">High</td>
                <td className="py-3 pr-4">Merge only</td>
                <td className="py-3 pr-4">None</td>
                <td className="py-3">⭐⭐</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 pr-4 text-[#a78bfa]">C: Phase Specialists</td>
                <td className="py-3 pr-4">Low</td>
                <td className="py-3 pr-4">Handoffs</td>
                <td className="py-3 pr-4">Via roadmap</td>
                <td className="py-3">⭐⭐⭐</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-[#f0883e]">D: Hybrid Orchestrator</td>
                <td className="py-3 pr-4">High</td>
                <td className="py-3 pr-4">Lead agent</td>
                <td className="py-3 pr-4">Synthesized</td>
                <td className="py-3">⭐⭐⭐⭐</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
