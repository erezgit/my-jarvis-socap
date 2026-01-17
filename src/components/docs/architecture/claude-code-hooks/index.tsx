"use client";

import { useState } from "react";
import {
  Anchor,
  Settings,
  Zap,
  Volume2,
  Code,
  AlertTriangle,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import HooksTab from "./hooks-tab";
import ConfigurationTab from "./configuration-tab";
import VoiceTab from "./voice-tab";
import ExamplesTab from "./examples-tab";
import LimitationsTab from "./limitations-tab";

type ViewId =
  | "overview"
  | "hooks"
  | "configuration"
  | "voice"
  | "examples"
  | "limitations";

export default function ClaudeCodeHooks() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Anchor },
    { id: "hooks" as ViewId, label: "Hook Events", icon: Zap },
    { id: "configuration" as ViewId, label: "Configuration", icon: Settings },
    { id: "voice" as ViewId, label: "Voice Integration", icon: Volume2 },
    { id: "examples" as ViewId, label: "Code Examples", icon: Code },
    { id: "limitations" as ViewId, label: "Limitations", icon: AlertTriangle },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "hooks":
        return <HooksTab />;
      case "configuration":
        return <ConfigurationTab />;
      case "voice":
        return <VoiceTab />;
      case "examples":
        return <ExamplesTab />;
      case "limitations":
        return <LimitationsTab />;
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
              <Anchor className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Claude Code Hooks</h1>
              <p className="text-sm text-[#6e7681]">Event-driven automation scripts for Claude Code</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            9 Hook Events
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f59e0b]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f59e0b] italic font-medium">
            &quot;Deterministic control over Claude Code&apos;s behavior through event-driven automation&quot;
          </p>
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
