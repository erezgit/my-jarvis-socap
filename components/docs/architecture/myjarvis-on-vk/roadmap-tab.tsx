"use client";

import { CheckCircle } from "lucide-react";
import { roadmapPhases } from "./data";

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
      {roadmapPhases.map((phase) => (
        <section key={phase.phase} className="bg-[#1e1e1e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span
                className="text-sm font-bold px-3 py-1 rounded"
                style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
              >
                {phase.phase}
              </span>
              <h2 className="text-lg font-semibold text-[#e6edf3]">{phase.title}</h2>
            </div>
            <span className="text-xs text-[#6e7681] bg-[#252525] px-3 py-1 rounded">
              {phase.duration}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm text-[#8b949e] mb-3">Tasks:</h3>
              <div className="space-y-2">
                {phase.tasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#e6edf3]">
                    <div className="w-5 h-5 rounded-full bg-[#252525] flex items-center justify-center text-[#6e7681]">
                      {i + 1}
                    </div>
                    {task}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm text-[#8b949e] mb-3">Deliverable:</h3>
              <div
                className="bg-[#252525] rounded-lg p-4 border-l-4"
                style={{ borderColor: phase.color }}
              >
                <CheckCircle className="w-4 h-4 mb-2" style={{ color: phase.color }} />
                <p className="text-sm text-[#e6edf3]">{phase.deliverable}</p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
