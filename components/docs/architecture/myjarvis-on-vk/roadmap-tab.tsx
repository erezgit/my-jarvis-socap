"use client";

import { CheckCircle, Clock, Zap, FileCode, AlertTriangle, Target, GitBranch } from "lucide-react";
import { roadmapPhases, allOnMainDecision } from "./data";

// Type for the extended phase data
interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  status?: string;
  tasks: string[];
  deliverable: string;
  dependencies?: string[];
  keyFiles?: string[];
  keyComponents?: string[];
  keyInsight?: string;
  keyPattern?: string;
  innovation?: string;
  architecture?: string;
  costNote?: string;
  executors?: string[];
  goal?: string;
  color: string;
}

export default function RoadmapTab() {
  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "current":
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium flex items-center gap-1">
            <Zap className="w-3 h-3" /> Current
          </span>
        );
      case "next":
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] font-medium flex items-center gap-1">
            <Clock className="w-3 h-3" /> Up Next
          </span>
        );
      default:
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-[#6e7681]/20 text-[#6e7681] font-medium">
            Planned
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* KEY DECISION: Everything on Main */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#3fb950]/20 rounded-lg">
            <GitBranch className="w-6 h-6 text-[#3fb950]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-[#3fb950]">{allOnMainDecision.title}</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
                SIMPLIFIED • Jan 15, 2026
              </span>
            </div>
            <p className="text-sm text-[#8b949e] mb-4">{allOnMainDecision.subtitle}</p>
            <div className="grid grid-cols-4 gap-3">
              {allOnMainDecision.rationale.map((reason, i) => (
                <div key={i} className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                  <div className="text-xs text-[#e6edf3]">{reason}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-[#f0883e]/10 rounded-lg p-3">
              <div className="flex items-center gap-2 text-xs">
                <Zap className="w-4 h-4 text-[#f0883e]" />
                <span className="text-[#f0883e] font-medium">Key Decision:</span>
                <span className="text-[#e6edf3]">{allOnMainDecision.keyDecision}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Timeline</h2>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {(roadmapPhases as RoadmapPhase[]).map((phase, i) => (
            <div key={phase.phase} className="flex items-center gap-2">
              <div
                className="px-3 py-2 rounded-lg text-center min-w-[100px] border"
                style={{
                  backgroundColor: `${phase.color}10`,
                  borderColor: phase.status === "current" ? phase.color : "transparent",
                }}
              >
                <div className="text-xs font-bold" style={{ color: phase.color }}>
                  {phase.phase}
                </div>
                <div className="text-[10px] text-[#6e7681] mt-1">{phase.duration}</div>
              </div>
              {i < roadmapPhases.length - 1 && (
                <div className="text-[#6e7681]">&rarr;</div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-6 text-xs text-[#6e7681]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3fb950]"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#58a6ff]"></div>
            <span>Up Next</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#6e7681]"></div>
            <span>Planned</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Target className="w-4 h-4 text-[#f85149]" />
            <span className="text-[#f85149]">Goal: 100 users @ $10-20/mo in 3 months</span>
          </div>
        </div>
      </section>

      {/* Phase Details */}
      {(roadmapPhases as RoadmapPhase[]).map((phase) => (
        <section
          key={phase.phase}
          className={`bg-[#1e1e1e] rounded-xl p-6 ${
            phase.status === "current" ? "ring-2 ring-[#3fb950]/50" : ""
          }`}
        >
          {/* Header */}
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
            <div className="flex items-center gap-3">
              {getStatusBadge(phase.status)}
              <span className="text-xs text-[#6e7681] bg-[#252525] px-3 py-1 rounded">
                {phase.duration}
              </span>
            </div>
          </div>

          {/* Dependencies */}
          {phase.dependencies && phase.dependencies.length > 0 && (
            <div className="mb-4 flex items-center gap-2 text-xs">
              <span className="text-[#6e7681]">Requires:</span>
              {phase.dependencies.map((dep) => (
                <span key={dep} className="bg-[#252525] px-2 py-1 rounded text-[#8b949e]">
                  {dep}
                </span>
              ))}
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Tasks */}
            <div>
              <h3 className="text-sm text-[#8b949e] mb-3">Tasks:</h3>
              <div className="space-y-2">
                {phase.tasks.map((task, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#e6edf3]">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[#6e7681] flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: `${phase.color}20` }}
                    >
                      {i + 1}
                    </div>
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverable + Extras */}
            <div className="space-y-4">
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

              {/* Key Files */}
              {phase.keyFiles && phase.keyFiles.length > 0 && (
                <div>
                  <h3 className="text-xs text-[#6e7681] mb-2 flex items-center gap-1">
                    <FileCode className="w-3 h-3" /> Key Files:
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {phase.keyFiles.map((file) => (
                      <code key={file} className="text-[10px] bg-[#252525] px-2 py-1 rounded text-[#58a6ff]">
                        {file}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Components */}
              {phase.keyComponents && phase.keyComponents.length > 0 && (
                <div>
                  <h3 className="text-xs text-[#6e7681] mb-2">Key Components:</h3>
                  <div className="flex flex-wrap gap-1">
                    {phase.keyComponents.map((comp) => (
                      <code key={comp} className="text-[10px] bg-[#3fb950]/10 px-2 py-1 rounded text-[#3fb950]">
                        {comp}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              {/* Executors */}
              {phase.executors && phase.executors.length > 0 && (
                <div>
                  <h3 className="text-xs text-[#6e7681] mb-2">Supported Executors:</h3>
                  <div className="flex flex-wrap gap-1">
                    {phase.executors.map((exec) => (
                      <code key={exec} className="text-[10px] bg-[#f0883e]/10 px-2 py-1 rounded text-[#f0883e]">
                        {exec}
                      </code>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Key Insight / Pattern / Innovation */}
          {(phase.keyInsight || phase.keyPattern || phase.innovation || phase.architecture || phase.costNote || phase.goal) && (
            <div className="mt-4 space-y-2">
              {phase.keyInsight && (
                <div className="bg-[#58a6ff]/10 rounded-lg p-3 flex items-start gap-2">
                  <Zap className="w-4 h-4 text-[#58a6ff] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#58a6ff] font-medium">Key Insight: </span>
                    <span className="text-[#8b949e]">{phase.keyInsight}</span>
                  </div>
                </div>
              )}
              {phase.keyPattern && (
                <div className="bg-[#a78bfa]/10 rounded-lg p-3 flex items-start gap-2">
                  <FileCode className="w-4 h-4 text-[#a78bfa] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#a78bfa] font-medium">Data Pattern: </span>
                    <span className="text-[#8b949e]">{phase.keyPattern}</span>
                  </div>
                </div>
              )}
              {phase.innovation && (
                <div className="bg-[#f59e0b]/10 rounded-lg p-3 flex items-start gap-2">
                  <Zap className="w-4 h-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#f59e0b] font-medium">Innovation: </span>
                    <span className="text-[#8b949e]">{phase.innovation}</span>
                  </div>
                </div>
              )}
              {phase.architecture && (
                <div className="bg-[#3ecf8e]/10 rounded-lg p-3 flex items-start gap-2">
                  <FileCode className="w-4 h-4 text-[#3ecf8e] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#3ecf8e] font-medium">Architecture: </span>
                    <span className="text-[#8b949e]">{phase.architecture}</span>
                  </div>
                </div>
              )}
              {phase.costNote && (
                <div className="bg-[#f85149]/10 rounded-lg p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#f85149] font-medium">Cost Note: </span>
                    <span className="text-[#8b949e]">{phase.costNote}</span>
                  </div>
                </div>
              )}
              {phase.goal && (
                <div className="bg-[#f85149]/10 rounded-lg p-3 flex items-start gap-2">
                  <Target className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="text-[#f85149] font-medium">Goal: </span>
                    <span className="text-[#8b949e]">{phase.goal}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      ))}

      {/* Summary */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Implementation Summary</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#e6edf3]">8</div>
            <div className="text-xs text-[#6e7681]">Phases</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#e6edf3]">~7</div>
            <div className="text-xs text-[#6e7681]">Weeks Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#e6edf3]">100+</div>
            <div className="text-xs text-[#6e7681]">Target Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#e6edf3]">$10-20</div>
            <div className="text-xs text-[#6e7681]">Per Month</div>
          </div>
        </div>
        <div className="mt-4 text-sm text-[#8b949e] text-center">
          VK Foundation + Chat UI + Auth + Agents + Live Preview + Deploy + Polish = My Jarvis
        </div>
      </section>
    </div>
  );
}
