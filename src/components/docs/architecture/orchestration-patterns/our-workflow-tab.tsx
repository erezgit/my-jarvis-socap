"use client";

import { ArrowRight, FileText, RefreshCw, User } from "lucide-react";
import { workflowPhases, roadmapStructure } from "./data";

export default function OurWorkflowTab() {
  return (
    <div className="space-y-6">
      {/* Sequential Phases */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Sequential Development Phases</h2>

        <div className="flex items-center justify-between gap-2">
          {workflowPhases.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div key={phase.name} className="flex items-center">
                <div
                  className="bg-[#252525] rounded-lg p-4 text-center w-36"
                  style={{ borderTop: `3px solid ${phase.color}` }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: `${phase.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: phase.color }} />
                  </div>
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{phase.name}</h3>
                  <p className="text-xs text-[#6e7681] mb-2">{phase.description}</p>
                  <div className="text-xs text-[#8b949e] space-y-0.5">
                    {phase.activities.map((activity) => (
                      <div key={activity}>• {activity}</div>
                    ))}
                  </div>
                </div>
                {index < workflowPhases.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#6e7681] mx-1 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Roadmap Document Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Roadmap Document Structure</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Every ticket gets a roadmap document that tracks all phases in one place.
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3 text-[#58a6ff]">
            <FileText className="w-5 h-5" />
            <span className="font-mono text-sm">1-roadmap.md</span>
          </div>
          <div className="space-y-2">
            {roadmapStructure.map((item) => (
              <div
                key={item.section}
                className="flex items-center gap-3 p-2 rounded"
                style={{ backgroundColor: `${item.color}10`, borderLeft: `3px solid ${item.color}` }}
              >
                <span className="text-sm font-medium text-[#e6edf3] w-40">{item.section}</span>
                <span className="text-xs text-[#8b949e]">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Iteration Cycle */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">The Iteration Cycle</h2>

        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center">
            <div className="bg-[#58a6ff]/20 rounded-lg p-4 text-center w-32">
              <span className="text-2xl mb-2 block">📝</span>
              <span className="text-sm text-[#58a6ff]">Create Roadmap</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="flex flex-col items-center">
            <div className="bg-[#3fb950]/20 rounded-lg p-4 text-center w-32">
              <span className="text-2xl mb-2 block">🔍</span>
              <span className="text-sm text-[#3fb950]">Deep Dive Section</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="flex flex-col items-center">
            <div className="bg-[#a78bfa]/20 rounded-lg p-4 text-center w-32">
              <span className="text-2xl mb-2 block">✅</span>
              <span className="text-sm text-[#a78bfa]">Validate</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="flex flex-col items-center">
            <div className="bg-[#f0883e]/20 rounded-lg p-4 text-center w-32">
              <span className="text-2xl mb-2 block">⚡</span>
              <span className="text-sm text-[#f0883e]">Implement</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="flex flex-col items-center">
            <div className="bg-[#f85149]/20 rounded-lg p-4 text-center w-32">
              <span className="text-2xl mb-2 block">🧪</span>
              <span className="text-sm text-[#f85149]">Test</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <div className="flex items-center gap-2 text-[#6e7681]">
            <RefreshCw className="w-4 h-4" />
            <span className="text-xs">Repeat for each section</span>
          </div>
        </div>
      </section>

      {/* User as Bottleneck */}
      <section className="bg-[#f85149]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">Current Constraint: User as Bottleneck</h2>

        <div className="flex items-center gap-6">
          <div className="flex-1 space-y-3">
            <p className="text-sm text-[#e6edf3]">
              In our current workflow, the user reviews everything:
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Every phase transition requires user approval</li>
              <li>• Agent progress depends on user availability</li>
              <li>• Parallel work limited by review capacity</li>
              <li>• Context switching between multiple agent outputs</li>
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <User className="w-12 h-12 text-[#f85149] mx-auto mb-2" />
            <span className="text-sm text-[#e6edf3]">User Reviews</span>
            <div className="text-xs text-[#6e7681] mt-1">All Transitions</div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-[#252525] rounded-lg">
          <p className="text-xs text-[#8b949e]">
            <strong className="text-[#e6edf3]">Opportunity:</strong> Self-updating cards and follow-up API enable
            more autonomous agent operation with visibility but less direct oversight.
          </p>
        </div>
      </section>
    </div>
  );
}
