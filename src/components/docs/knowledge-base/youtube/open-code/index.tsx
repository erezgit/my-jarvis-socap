"use client";

import { useState } from "react";
import { Youtube, FileText, Sparkles, ExternalLink } from "lucide-react";
import TranscriptTab from "./transcript-tab";
import SummaryTab from "./summary-tab";

type ViewId = "summary" | "transcript";

export default function OpenCodeInterview() {
  const [activeView, setActiveView] = useState<ViewId>("summary");

  const views = [
    { id: "summary" as ViewId, label: "Summary", icon: Sparkles },
    { id: "transcript" as ViewId, label: "Full Transcript", icon: FileText },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "summary": return <SummaryTab />;
      case "transcript": return <TranscriptTab />;
      default: return <SummaryTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#ff0000]/20 text-[#ff0000]">
              <Youtube className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Open Code: Interview with Dax</h1>
              <p className="text-sm text-[#6e7681]">Open source AI coding agent - Creator interview</p>
            </div>
          </div>
          <a
            href="https://www.youtube.com/watch?v=kKGeOE641b0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full hover:bg-[#252525] transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Watch on YouTube
          </a>
        </div>

        {/* Video Info Banner */}
        <div className="bg-[#ff0000]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#ff6b6b] italic font-medium">
            &quot;Open Code is the open source alternative to Claude Code - use any model, any provider&quot;
          </p>
        </div>

        {/* Metadata */}
        <div className="flex gap-4 text-sm text-[#8b949e]">
          <span className="flex items-center gap-2">
            <span className="font-medium text-[#e6edf3]">Host:</span> Nuno (PHP/Laravel creator)
          </span>
          <span className="flex items-center gap-2">
            <span className="font-medium text-[#e6edf3]">Guest:</span> Dax Red (Open Code / Anomaly)
          </span>
          <span className="flex items-center gap-2">
            <span className="font-medium text-[#e6edf3]">Date:</span> January 2026
          </span>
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
