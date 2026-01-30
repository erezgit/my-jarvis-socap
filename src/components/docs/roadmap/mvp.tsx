"use client";

import {
  Rocket,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  Database,
  Mic,
  FileText,
  BookOpen,
  Users,
  UserPlus,
  Download,
} from "lucide-react";

type FeatureStatus = "todo" | "in_progress" | "done";

interface Feature {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  status: FeatureStatus;
  note?: string;
}

// MVP Feature Checklist with Kanban status
const mvpFeatures: Feature[] = [
  { id: "opus-sonnet", label: "Automatic Opus/Sonnet switching", icon: Cpu, status: "done", note: "Ticket 003" },
  { id: "auto-memory", label: "Auto memory system via Vibe Kanban", icon: Database, status: "todo" },
  { id: "voice-recording", label: "Internal voice recording (replace Wispr Flow)", icon: Mic, status: "todo" },
  { id: "pdf-reading", label: "Fix large PDF reading", icon: FileText, status: "todo" },
  { id: "claude-md", label: "Define general purpose CLAUDE.md and skills", icon: BookOpen, status: "in_progress" },
  { id: "user-skills", label: "Define general skills for users", icon: Users, status: "todo" },
  { id: "onboarding", label: "Define new user onboarding", icon: UserPlus, status: "todo" },
  { id: "file-download", label: "Download any file from Jarvis", icon: Download, status: "todo" },
];

// Group features by status
const todoFeatures = mvpFeatures.filter(f => f.status === "todo");
const inProgressFeatures = mvpFeatures.filter(f => f.status === "in_progress");
const doneFeatures = mvpFeatures.filter(f => f.status === "done");

// Progress calculation
const totalFeatures = mvpFeatures.length;
const completedFeatures = doneFeatures.length;
const progressPercent = Math.round((completedFeatures / totalFeatures) * 100);

// Column component
function KanbanColumn({
  title,
  features,
  color,
  icon: Icon
}: {
  title: string;
  features: Feature[];
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex-1 min-w-0">
      {/* Column Header */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#333]">
        <Icon className="w-4 h-4" style={{ color }} />
        <span className="text-sm font-medium" style={{ color }}>{title}</span>
        <span className="text-xs text-[#6e7681] bg-[#252525] px-2 py-0.5 rounded-full ml-auto">
          {features.length}
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-2">
        {features.length === 0 ? (
          <div className="text-xs text-[#6e7681] text-center py-4 bg-[#1a1a1a] rounded-lg border border-dashed border-[#333]">
            No items
          </div>
        ) : (
          features.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <div
                key={feature.id}
                className="bg-[#1e1e1e] rounded-lg p-3 border border-[#333] hover:border-[#444] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded bg-[#252525] flex-shrink-0">
                    <FeatureIcon className="w-3.5 h-3.5 text-[#8b949e]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#e6edf3] leading-tight">{feature.label}</p>
                    {feature.note && (
                      <p className="text-xs text-[#6e7681] mt-1">{feature.note}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function MVP() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">MVP Features</h1>
              <p className="text-sm text-[#6e7681]">Transform from chat interface into intelligent assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-lg font-bold text-[#e6edf3]">{progressPercent}%</div>
              <div className="text-xs text-[#6e7681]">{completedFeatures}/{totalFeatures} done</div>
            </div>
            <div className="w-16 h-16 relative">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#252525"
                  strokeWidth="4"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#3fb950"
                  strokeWidth="4"
                  strokeDasharray={`${progressPercent * 1.76} 176`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-3 gap-6">
          <KanbanColumn
            title="Todo"
            features={todoFeatures}
            color="#6e7681"
            icon={Circle}
          />
          <KanbanColumn
            title="In Progress"
            features={inProgressFeatures}
            color="#f59e0b"
            icon={Clock}
          />
          <KanbanColumn
            title="Done"
            features={doneFeatures}
            color="#3fb950"
            icon={CheckCircle2}
          />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#333]">
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#6e7681]">{todoFeatures.length}</div>
            <div className="text-xs text-[#6e7681]">Remaining</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#f59e0b]">{inProgressFeatures.length}</div>
            <div className="text-xs text-[#6e7681]">In Progress</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#3fb950]">{doneFeatures.length}</div>
            <div className="text-xs text-[#6e7681]">Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
}
