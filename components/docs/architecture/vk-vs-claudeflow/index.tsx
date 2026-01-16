"use client";

import { useState } from "react";
import {
  Scale,
  Layers,
  GitBranch,
  Settings,
  Award,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import ArchitectureTab from "./architecture-tab";
import FeaturesTab from "./features-tab";
import ComparisonTab from "./comparison-tab";
import RecommendationTab from "./recommendation-tab";

type ViewId = "overview" | "architecture" | "features" | "comparison" | "recommendation";

export default function VkVsClaudeFlow() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "features" as ViewId, label: "Features", icon: Settings },
    { id: "comparison" as ViewId, label: "Comparison", icon: Scale },
    { id: "recommendation" as ViewId, label: "Recommendation", icon: Award },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "architecture":
        return <ArchitectureTab />;
      case "features":
        return <FeaturesTab />;
      case "comparison":
        return <ComparisonTab />;
      case "recommendation":
        return <RecommendationTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Vibe Kanban vs Claude Flow</h1>
              <p className="text-sm text-[#6e7681]">Deep Research & Comparison Analysis</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Research Analysis • Jan 2026
          </div>
        </div>

        {/* Executive Summary Banner */}
        <div className="bg-gradient-to-r from-[#a78bfa]/10 to-[#58a6ff]/10 rounded-xl p-4 border border-[#333]">
          <p className="text-lg text-[#e6edf3] text-center font-medium">
            Two different tools for AI agent orchestration with distinct philosophies:
          </p>
          <div className="flex justify-center gap-8 mt-3">
            <div className="text-center">
              <span className="text-[#a78bfa] font-semibold">Vibe Kanban</span>
              <p className="text-xs text-[#6e7681]">Visual Task Management</p>
            </div>
            <div className="text-[#6e7681]">vs</div>
            <div className="text-center">
              <span className="text-[#58a6ff] font-semibold">Claude Flow</span>
              <p className="text-xs text-[#6e7681]">Swarm Orchestration</p>
            </div>
          </div>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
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

        {/* Tab Content */}
        {renderTab()}
      </div>
    </div>
  );
}
