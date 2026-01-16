"use client";

import { useState } from "react";
import {
  Layers,
  Zap,
  Box,
  Terminal,
  Monitor,
  Scale,
  Award,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import CCMirrorTab from "./cc-mirror-tab";
import CcswarmTab from "./ccswarm-tab";
import CodeConductorTab from "./code-conductor-tab";
import AgentroomsTab from "./agentrooms-tab";
import ComparisonTab from "./comparison-tab";
import RecommendationTab from "./recommendation-tab";

type ViewId = "overview" | "cc-mirror" | "ccswarm" | "code-conductor" | "agentrooms" | "comparison" | "recommendation";

export default function ClaudeCodeOrchestrators() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "cc-mirror" as ViewId, label: "CC Mirror", icon: Zap },
    { id: "ccswarm" as ViewId, label: "ccswarm", icon: Box },
    { id: "code-conductor" as ViewId, label: "Code Conductor", icon: Terminal },
    { id: "agentrooms" as ViewId, label: "Agentrooms", icon: Monitor },
    { id: "comparison" as ViewId, label: "Comparison", icon: Scale },
    { id: "recommendation" as ViewId, label: "Recommendation", icon: Award },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "cc-mirror":
        return <CCMirrorTab />;
      case "ccswarm":
        return <CcswarmTab />;
      case "code-conductor":
        return <CodeConductorTab />;
      case "agentrooms":
        return <AgentroomsTab />;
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
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Claude Code Orchestrators</h1>
              <p className="text-sm text-[#6e7681]">Deep Research & Comparison Analysis</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Research Analysis - Jan 2026
          </div>
        </div>

        {/* Executive Summary Banner */}
        <div className="bg-gradient-to-r from-[#f59e0b]/10 to-[#8b5cf6]/10 rounded-xl p-4 border border-[#333]">
          <p className="text-lg text-[#e6edf3] text-center font-medium">
            Four tools for multi-agent Claude Code orchestration, each with unique strengths:
          </p>
          <div className="flex justify-center gap-6 mt-3">
            <div className="text-center">
              <span className="text-[#f59e0b] font-semibold">CC Mirror</span>
              <p className="text-xs text-[#6e7681]">Native Conductor</p>
            </div>
            <div className="text-[#6e7681]">|</div>
            <div className="text-center">
              <span className="text-[#f97316] font-semibold">ccswarm</span>
              <p className="text-xs text-[#6e7681]">Rust Performance</p>
            </div>
            <div className="text-[#6e7681]">|</div>
            <div className="text-center">
              <span className="text-[#3b82f6] font-semibold">Code Conductor</span>
              <p className="text-xs text-[#6e7681]">GitHub Native</p>
            </div>
            <div className="text-[#6e7681]">|</div>
            <div className="text-center">
              <span className="text-[#8b5cf6] font-semibold">Agentrooms</span>
              <p className="text-xs text-[#6e7681]">Desktop App</p>
            </div>
          </div>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
          {views.map((view) => {
            const Icon = view.icon;
            const colorMap: { [key: string]: string } = {
              "overview": "#e6edf3",
              "cc-mirror": "#f59e0b",
              "ccswarm": "#f97316",
              "code-conductor": "#3b82f6",
              "agentrooms": "#8b5cf6",
              "comparison": "#f59e0b",
              "recommendation": "#3fb950",
            };
            const activeColor = colorMap[view.id];

            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
                style={activeView === view.id ? { color: activeColor } : {}}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {renderTab()}

        {/* Sources Footer */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Research Sources</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <h4 className="text-[#6e7681] mb-2">GitHub Repositories</h4>
              <ul className="space-y-1">
                <li><a href="https://github.com/numman-ali/cc-mirror" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">numman-ali/cc-mirror</a></li>
                <li><a href="https://github.com/nwiizo/ccswarm" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">nwiizo/ccswarm</a></li>
                <li><a href="https://github.com/ryanmac/code-conductor" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">ryanmac/code-conductor</a></li>
                <li><a href="https://github.com/baryhuang/claude-code-by-agents" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">baryhuang/claude-code-by-agents</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#6e7681] mb-2">Related Resources</h4>
              <ul className="space-y-1">
                <li><a href="https://crates.io/crates/ccswarm" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">ccswarm on crates.io</a></li>
                <li><a href="https://claudecode.run/" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">claudecode.run (Agentrooms)</a></li>
                <li><a href="https://www.theunwindai.com/p/claude-code-s-hidden-multi-agent-orchestration-now-open-source" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">TheUnwindAI: Hidden Orchestration</a></li>
                <li><a href="https://code.claude.com/docs/en/sub-agents" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">Claude Code Sub-agents Docs</a></li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
