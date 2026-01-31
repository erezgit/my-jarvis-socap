"use client";

import { useState } from "react";
import {
  Map,
  FileText,
  GitBranch,
  TestTube,
  ScrollText,
  AlertTriangle,
  Rocket,
  Zap,
} from "lucide-react";
import RoadmapTab from "./roadmap-tab";
import ProductTab from "./product-tab";
import ArchitectureTab from "./architecture-tab";
import TestingTab from "./testing-tab";
import LogTab from "./log-tab";
import ResearchFindingsTab from "./research-findings-tab";
import WakeUpUXTab from "./wake-up-ux-tab";

type ViewId = "roadmap" | "product" | "architecture" | "root-cause" | "log" | "research" | "wake-up";

export default function Ticket001ViteIntegration() {
  const [activeView, setActiveView] = useState<ViewId>("roadmap");

  const views = [
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Map },
    { id: "product" as ViewId, label: "Product", icon: FileText },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "wake-up" as ViewId, label: "Wake-Up UX", icon: Zap },
    { id: "root-cause" as ViewId, label: "Root Cause", icon: AlertTriangle },
    { id: "log" as ViewId, label: "Log", icon: ScrollText },
    { id: "research" as ViewId, label: "Research", icon: TestTube },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "roadmap": return <RoadmapTab />;
      case "product": return <ProductTab />;
      case "architecture": return <ArchitectureTab />;
      case "wake-up": return <WakeUpUXTab />;
      case "root-cause": return <TestingTab />;
      case "log": return <LogTab />;
      case "research": return <ResearchFindingsTab />;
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
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-0.5 rounded">
                  TICKET-001
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">
                  Vite Integration & Create New App
                </h1>
              </div>
              <p className="text-sm text-[#6e7681]">
                Enable live React dashboards with HMR for all users (consolidates TK001-005)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full">
              ✅ Complete
            </span>
          </div>
        </div>

        {/* Goal Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4">
          <p className="text-lg text-[#a78bfa] italic font-medium text-center">
            "The app is Jarvis's canvas. File edits = instant UI control."
          </p>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">Vite Integrated</div>
          </div>
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">Iframe Works</div>
          </div>
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">Provisioning Works</div>
          </div>
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">HMR Works</div>
          </div>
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
