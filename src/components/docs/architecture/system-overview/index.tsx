"use client";

import { useState } from "react";
import {
  Server,
  Target,
  GitBranch,
  Cpu,
  Layers,
  Settings,
  UserPlus,
  Activity,
} from "lucide-react";
import PhilosophyTab from "./philosophy-tab";
import ArchitectureTab from "./architecture-tab";
import TechnologyTab from "./technology-tab";
import ConceptsTab from "./concepts-tab";
import DecisionsTab from "./decisions-tab";
import AdminTab from "./admin-tab";
import MetricsTab from "./metrics-tab";

type ViewId = "philosophy" | "architecture" | "technology" | "concepts" | "decisions" | "admin" | "metrics";

export default function SystemOverview() {
  const [activeView, setActiveView] = useState<ViewId>("philosophy");

  const views = [
    { id: "philosophy" as ViewId, label: "Philosophy", icon: Target },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "technology" as ViewId, label: "Technology", icon: Cpu },
    { id: "concepts" as ViewId, label: "Concepts", icon: Layers },
    { id: "decisions" as ViewId, label: "Decisions", icon: Settings },
    { id: "admin" as ViewId, label: "Provisioning", icon: UserPlus },
    { id: "metrics" as ViewId, label: "Metrics", icon: Activity },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "philosophy": return <PhilosophyTab />;
      case "architecture": return <ArchitectureTab />;
      case "technology": return <TechnologyTab />;
      case "concepts": return <ConceptsTab />;
      case "decisions": return <DecisionsTab />;
      case "admin": return <AdminTab />;
      case "metrics": return <MetricsTab />;
      default: return <PhilosophyTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">System Overview</h1>
              <p className="text-sm text-[#6e7681]">My Jarvis Architecture & Design Philosophy</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Static Apps Architecture
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#58a6ff]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Distributed AI-powered development environment with simplicity through separation of concerns&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit flex-wrap">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {renderTab()}
      </div>
    </div>
  );
}
