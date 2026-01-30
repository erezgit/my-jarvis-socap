"use client";

import { useState } from "react";
import {
  Map,
  FileText,
  GitBranch,
  TestTube,
  ScrollText,
  BookOpen,
} from "lucide-react";
import RoadmapTab from "./roadmap-tab";
import ProductTab from "./product-tab";
import ArchitectureTab from "./architecture-tab";
import TestingTab from "./testing-tab";
import LogTab from "./log-tab";
import ResearchFindingsTab from "./research-findings-tab";

type ViewId = "roadmap" | "product" | "architecture" | "research" | "testing" | "log";

export default function Ticket001ViteIntegration() {
  const [activeView, setActiveView] = useState<ViewId>("roadmap");

  const views = [
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Map },
    { id: "product" as ViewId, label: "Product", icon: FileText },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "research" as ViewId, label: "Research", icon: BookOpen },
    { id: "testing" as ViewId, label: "Testing", icon: TestTube },
    { id: "log" as ViewId, label: "Log", icon: ScrollText },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "roadmap": return <RoadmapTab />;
      case "product": return <ProductTab />;
      case "architecture": return <ArchitectureTab />;
      case "research": return <ResearchFindingsTab />;
      case "testing": return <TestingTab />;
      case "log": return <LogTab />;
      default: return <RoadmapTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <GitBranch className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-0.5 rounded">
                  TICKET-001
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">Vite Integration</h1>
              </div>
              <p className="text-sm text-[#6e7681]">Bring my-jarvis-app into my-jarvis-web via Vite dev server</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded-full">
              In Progress
            </span>
          </div>
        </div>

        {/* Goal Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            "Let Jarvis control a live React dashboard in an iframe with instant HMR updates"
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
