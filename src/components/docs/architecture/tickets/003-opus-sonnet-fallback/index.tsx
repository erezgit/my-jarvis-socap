"use client";

import { useState } from "react";
import {
  Map,
  GitBranch,
  RefreshCw,
} from "lucide-react";
import RoadmapTab from "./roadmap-tab";
import ArchitectureTab from "./architecture-tab";

type ViewId = "roadmap" | "architecture";

export default function Ticket003OpusSonnetFallback() {
  const [activeView, setActiveView] = useState<ViewId>("roadmap");

  const views = [
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Map },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "roadmap": return <RoadmapTab />;
      case "architecture": return <ArchitectureTab />;
      default: return <RoadmapTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">
                  TICKET-003
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">Opus/Sonnet Auto-Fallback</h1>
              </div>
              <p className="text-sm text-[#6e7681]">Automatic model switching when Opus limit is reached</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full">
              Ready
            </span>
          </div>
        </div>

        {/* Goal Banner */}
        <div className="bg-[#3fb950]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#3fb950] italic font-medium">
            "When Opus runs out, seamlessly fall back to Sonnet without user intervention"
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
