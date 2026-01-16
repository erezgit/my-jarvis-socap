"use client";

import { AlertTriangle } from "lucide-react";
import { keyDifferences, useCases } from "./data";

export default function ComparisonTab() {
  return (
    <div className="space-y-6">
      {/* Key Differences Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Differences Analysis</h2>
        <div className="space-y-4">
          {keyDifferences.map((diff) => (
            <div key={diff.category} className="bg-[#252525] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-3">{diff.category}</h3>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div className="bg-[#a78bfa]/10 rounded-lg p-3 border-l-2 border-[#a78bfa]">
                  <div className="text-xs text-[#a78bfa] font-medium mb-1">Vibe Kanban</div>
                  <div className="text-xs text-[#8b949e]">{diff.vibeKanban}</div>
                </div>
                <div className="bg-[#58a6ff]/10 rounded-lg p-3 border-l-2 border-[#58a6ff]">
                  <div className="text-xs text-[#58a6ff] font-medium mb-1">Claude Flow</div>
                  <div className="text-xs text-[#8b949e]">{diff.claudeFlow}</div>
                </div>
              </div>
              <div className="text-xs text-[#f0883e] italic flex items-center gap-2">
                <AlertTriangle className="w-3 h-3" />
                {diff.verdict}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Use Case Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Use Case Recommendations</h2>
        <div className="space-y-3">
          {useCases.map((useCase, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{useCase.scenario}</h3>
                <p className="text-xs text-[#6e7681]">{useCase.reason}</p>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  useCase.recommendation === "Vibe Kanban"
                    ? "bg-[#a78bfa]/20 text-[#a78bfa]"
                    : useCase.recommendation === "Claude Flow"
                    ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                    : "bg-[#f0883e]/20 text-[#f0883e]"
                }`}
              >
                {useCase.recommendation}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
