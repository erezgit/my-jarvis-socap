"use client";

import { useState } from "react";
import {
  Map,
  FileText,
  GitBranch,
  Store,
} from "lucide-react";
import RoadmapTab from "./roadmap-tab";
import ProductTab from "./product-tab";
import ArchitectureTab from "./architecture-tab";

type ViewId = "roadmap" | "product" | "architecture";

export default function Ticket002AppStoreTemplates() {
  const [activeView, setActiveView] = useState<ViewId>("roadmap");

  const views = [
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Map },
    { id: "product" as ViewId, label: "Vision", icon: FileText },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "roadmap": return <RoadmapTab />;
      case "product": return <ProductTab />;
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
            <div className="p-3 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">
                  TICKET-002
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">App Store & Templates</h1>
              </div>
              <p className="text-sm text-[#6e7681]">Create the my-jarvis-app-store with user templates</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full">
              In Progress
            </span>
          </div>
        </div>

        {/* Goal Banner */}
        <div className="bg-[#f59e0b]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f59e0b] italic font-medium">
            "Transform My Jarvis into a platform where users customize templates that become apps in a marketplace"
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
