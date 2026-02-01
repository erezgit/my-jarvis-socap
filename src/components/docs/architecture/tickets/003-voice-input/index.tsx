"use client";

import { useState } from "react";
import { Map, TestTube, Mic, Code } from "lucide-react";
import RoadmapTab from "./roadmap-tab";
import ResearchTab from "./research-tab";
import ArchitectureTab from "./architecture-tab";

type ViewId = "roadmap" | "architecture" | "research";

export default function Ticket003VoiceInput() {
  const [activeView, setActiveView] = useState<ViewId>("roadmap");

  const views = [
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Map },
    { id: "architecture" as ViewId, label: "Architecture", icon: Code },
    { id: "research" as ViewId, label: "Research", icon: TestTube },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "roadmap": return <RoadmapTab />;
      case "architecture": return <ArchitectureTab />;
      case "research": return <ResearchTab />;
      default: return <RoadmapTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#f0883e]/20 text-[#f0883e] px-2 py-0.5 rounded">
                  TICKET-003
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">
                  Voice Input (Wispr Flow-like)
                </h1>
              </div>
              <p className="text-sm text-[#6e7681]">
                Let users speak to Jarvis instead of typing
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full">
              Ready for Implementation
            </span>
          </div>
        </div>

        {/* Goal Banner */}
        <div className="bg-[#f0883e]/10 rounded-xl p-4">
          <p className="text-lg text-[#f0883e] italic font-medium text-center">
            "User speaks → text appears in chat input → conversational AI"
          </p>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">Research Done</div>
          </div>
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#3fb950]">✓</div>
            <div className="text-xs text-[#8b949e]">Architecture</div>
          </div>
          <div className="bg-[#6e7681]/10 border border-[#6e7681]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#6e7681]">○</div>
            <div className="text-xs text-[#8b949e]">Implementation</div>
          </div>
          <div className="bg-[#6e7681]/10 border border-[#6e7681]/30 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#6e7681]">○</div>
            <div className="text-xs text-[#8b949e]">Testing</div>
          </div>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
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
