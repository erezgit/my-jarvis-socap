import { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronRight, Archive } from "lucide-react";
import { roadmapPhases, RoadmapPhase } from "./data/roadmap-data";

// Status badge colors
const statusColors: Record<string, { bg: string; text: string }> = {
  completed: { bg: "bg-[#3fb950]/20", text: "text-[#3fb950]" },
  current: { bg: "bg-[#a78bfa]/20", text: "text-[#a78bfa]" },
  next: { bg: "bg-[#f0883e]/20", text: "text-[#f0883e]" },
  planned: { bg: "bg-[#6e7681]/20", text: "text-[#6e7681]" },
};

export default function RoadmapTab() {
  // Separate active and archived phases
  const activePhases = (roadmapPhases as RoadmapPhase[]).filter(p => !p.archived);
  const archivedPhases = (roadmapPhases as RoadmapPhase[]).filter(p => p.archived);

  // Track which phases are expanded - current phase starts expanded
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(() => {
    const currentPhase = activePhases.find(p => p.status === "current");
    return new Set(currentPhase ? [currentPhase.phase] : []);
  });

  // Track if archive section is expanded (collapsed by default)
  const [archiveExpanded, setArchiveExpanded] = useState(false);

  const togglePhase = (phase: string) => {
    setExpandedPhases(prev => {
      const next = new Set(prev);
      if (next.has(phase)) {
        next.delete(phase);
      } else {
        next.add(phase);
      }
      return next;
    });
  };

  // Reusable phase row component
  const PhaseRow = ({ phase }: { phase: RoadmapPhase }) => {
    const isExpanded = expandedPhases.has(phase.phase);
    const statusStyle = statusColors[phase.status || "planned"];
    const completedCount = phase.tasks.filter(t => t.done).length;
    const totalCount = phase.tasks.length;

    return (
      <div className="rounded-lg overflow-hidden">
        {/* Phase Header - Clickable */}
        <button
          onClick={() => togglePhase(phase.phase)}
          className="w-full flex items-center gap-3 px-4 py-3 bg-[#1e1e1e] hover:bg-[#252525] transition-colors"
        >
          {/* Expand/Collapse Icon */}
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-[#6e7681]" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#6e7681]" />
          )}

          {/* Phase Number */}
          <span className="text-sm font-bold" style={{ color: phase.color }}>
            {phase.phase}
          </span>

          {/* Phase Title */}
          <span className="text-sm text-[#e6edf3] font-medium">{phase.title}</span>

          {/* Status Badge */}
          {phase.status && (
            <span className={`text-xs px-2 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text}`}>
              {phase.status}
            </span>
          )}

          {/* Task Progress */}
          <span className="text-xs text-[#6e7681]">
            {completedCount}/{totalCount}
          </span>

          {/* Duration */}
          <span className="text-xs text-[#6e7681] ml-auto">{phase.duration}</span>
        </button>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="px-6 py-4 bg-[#1e1e1e] space-y-4">
            {/* Key Insight */}
            {phase.keyInsight && (
              <div className="p-3 bg-[#252525] rounded-lg border-l-2 border-[#60a5fa]">
                <p className="text-sm text-[#8b949e]">
                  <span className="text-[#60a5fa] font-medium">Key Insight: </span>
                  {phase.keyInsight}
                </p>
              </div>
            )}

            {/* Environments (for Phase 10) */}
            {phase.environments && (
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-[#252525] rounded-lg border border-[#f59e0b]/30">
                  <h4 className="text-sm font-semibold text-[#f59e0b] mb-2">DEV Environment</h4>
                  <p className="text-xs text-[#8b949e]">Web: {phase.environments.dev.web}</p>
                  <p className="text-xs text-[#8b949e]">Agent: {phase.environments.dev.agent}</p>
                  <p className="text-xs text-[#6e7681] mt-1">{phase.environments.dev.purpose}</p>
                </div>
                <div className="p-3 bg-[#252525] rounded-lg border border-[#3fb950]/30">
                  <h4 className="text-sm font-semibold text-[#3fb950] mb-2">PROD Environment</h4>
                  <p className="text-xs text-[#8b949e]">Web: {phase.environments.prod.web}</p>
                  <p className="text-xs text-[#8b949e]">Agent: {phase.environments.prod.agent}</p>
                  <p className="text-xs text-[#6e7681] mt-1">{phase.environments.prod.purpose}</p>
                </div>
              </div>
            )}

            {/* Task List */}
            <div className="space-y-2">
              {phase.tasks.map((task, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
                >
                  {task.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${task.done ? 'text-[#8b949e]' : 'text-[#e6edf3]'}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Deliverable */}
            <div className="pt-2 border-t border-[#333]">
              <p className="text-sm text-[#8b949e]">
                <span className="text-[#3fb950] font-medium">Deliverable: </span>
                {phase.deliverable}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Clean Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#e6edf3]">Implementation Roadmap</h1>
        <p className="text-sm text-[#6e7681] mt-1">My Jarvis on Vibe Kanban</p>
      </div>

      {/* Active Phases */}
      <div className="space-y-2">
        {activePhases.map((phase) => (
          <PhaseRow key={phase.phase} phase={phase} />
        ))}
      </div>

      {/* Archive Section Divider */}
      {archivedPhases.length > 0 && (
        <>
          <div className="border-t border-[#333] my-6" />

          {/* Archive Header - Clickable */}
          <button
            onClick={() => setArchiveExpanded(!archiveExpanded)}
            className="w-full flex items-center gap-3 px-4 py-3 bg-[#161616] hover:bg-[#1e1e1e] rounded-lg transition-colors"
          >
            {archiveExpanded ? (
              <ChevronDown className="w-4 h-4 text-[#6e7681]" />
            ) : (
              <ChevronRight className="w-4 h-4 text-[#6e7681]" />
            )}
            <Archive className="w-4 h-4 text-[#6e7681]" />
            <span className="text-sm text-[#6e7681] font-medium">
              Archived Phases ({archivedPhases.length} completed)
            </span>
          </button>

          {/* Archived Phases List */}
          {archiveExpanded && (
            <div className="space-y-2 mt-2">
              {archivedPhases.map((phase) => (
                <PhaseRow key={phase.phase} phase={phase} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
