"use client";

import { useState } from "react";
import {
  Layers,
  Monitor,
  Shield,
  Zap,
  FolderArchive,
  ChevronDown,
  ChevronRight,
  Bot,
  Users,
  GitBranch,
  Workflow,
  Target,
  Scale,
  Smartphone,
  Package,
  GitFork,
} from "lucide-react";

// Core docs
import SystemOverviewTab from "./system-overview-tab";
import RoadmapTab from "./roadmap-tab";
import Phase1ForkDeployTab from "./phase-1-fork-deploy-tab";
import UiArchitectureTab from "./ui-architecture-tab";
import ReactPreviewTab from "./react-preview-tab";
import AuthBackendTab from "./auth-backend-tab";

// Archived docs
import AgentsTab from "./archive/agents-tab";
import MultiTenantTab from "./archive/multi-tenant-tab";
import JarvisOnMainTab from "./archive/jarvis-on-main-tab";
import RoadmapAnalysisTab from "./archive/roadmap-analysis-tab";
import PlatformStrategyTab from "./archive/platform-strategy-tab";
import TauriStrategyTab from "./archive/tauri-strategy-tab";
import VkVsAgentroomsTab from "./archive/vk-vs-agentrooms-tab";

type ViewId =
  | "system-overview"
  | "roadmap"
  | "phase-1"
  | "ui-architecture"
  | "react-preview"
  | "auth-backend"
  // Archived
  | "agents"
  | "multi-tenant"
  | "jarvis-on-main"
  | "roadmap-analysis"
  | "platform-strategy"
  | "tauri-strategy"
  | "vk-vs-agentrooms";

export default function MyJarvisOnVK() {
  const [activeView, setActiveView] = useState<ViewId>("system-overview");
  const [archiveExpanded, setArchiveExpanded] = useState(false);

  // Core docs - always visible
  const coreViews = [
    { id: "system-overview" as ViewId, label: "System Overview", icon: Layers },
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Workflow },
    { id: "phase-1" as ViewId, label: "Phase 1: Fork & Deploy", icon: GitFork },
    { id: "ui-architecture" as ViewId, label: "UI Architecture", icon: Monitor },
    { id: "react-preview" as ViewId, label: "React Preview", icon: Zap },
    { id: "auth-backend" as ViewId, label: "Auth & Backend", icon: Shield },
  ];

  // Archived docs - hidden by default
  const archivedViews = [
    { id: "agents" as ViewId, label: "Agents (old)", icon: Bot },
    { id: "multi-tenant" as ViewId, label: "Multi-Tenant", icon: Users },
    { id: "jarvis-on-main" as ViewId, label: "Jarvis on Main", icon: GitBranch },
    { id: "roadmap-analysis" as ViewId, label: "Roadmap Analysis", icon: Target },
    { id: "platform-strategy" as ViewId, label: "Platform Strategy", icon: Smartphone },
    { id: "tauri-strategy" as ViewId, label: "Tauri Simplified", icon: Package },
    { id: "vk-vs-agentrooms" as ViewId, label: "VK vs Agentrooms", icon: Scale },
  ];

  const isArchived = archivedViews.some(v => v.id === activeView);

  const renderTab = () => {
    switch (activeView) {
      // Core docs
      case "system-overview":
        return <SystemOverviewTab />;
      case "phase-1":
        return <Phase1ForkDeployTab />;
      case "ui-architecture":
        return <UiArchitectureTab />;
      case "react-preview":
        return <ReactPreviewTab />;
      case "auth-backend":
        return <AuthBackendTab />;
      // Archived
      case "agents":
        return <AgentsTab />;
      case "multi-tenant":
        return <MultiTenantTab />;
      case "jarvis-on-main":
        return <JarvisOnMainTab />;
      case "roadmap":
        return <RoadmapTab />;
      case "roadmap-analysis":
        return <RoadmapAnalysisTab />;
      case "platform-strategy":
        return <PlatformStrategyTab />;
      case "tauri-strategy":
        return <TauriStrategyTab />;
      case "vk-vs-agentrooms":
        return <VkVsAgentroomsTab />;
      default:
        return <SystemOverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">My Jarvis on Vibe Kanban</h1>
              <p className="text-sm text-[#6e7681]">Architecture for rebuilding My Jarvis using VK as foundation</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            6 Core Docs + 7 Archived
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Minimal changes to VK&apos;s codebase - inherit architecture, layer Jarvis identity on top&quot;
          </p>
        </div>

        {/* Core Tabs - Always Visible */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
            {coreViews.map((view) => {
              const Icon = view.icon;
              return (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeView === view.id && !isArchived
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

          {/* Archive Section - Expandable */}
          <div className="bg-[#1a1a1a] rounded-lg overflow-hidden">
            <button
              onClick={() => setArchiveExpanded(!archiveExpanded)}
              className="flex items-center gap-2 px-4 py-2 w-full text-left text-sm text-[#6e7681] hover:text-[#8b949e] transition-colors"
            >
              {archiveExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <FolderArchive className="w-4 h-4" />
              <span>Archive ({archivedViews.length} docs)</span>
              {isArchived && (
                <span className="ml-2 text-xs bg-[#f0883e]/20 text-[#f0883e] px-2 py-0.5 rounded">
                  viewing archived
                </span>
              )}
            </button>

            {archiveExpanded && (
              <div className="flex flex-wrap gap-2 px-4 pb-3">
                {archivedViews.map((view) => {
                  const Icon = view.icon;
                  return (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                        activeView === view.id
                          ? "bg-[#252525] text-[#f0883e]"
                          : "text-[#6e7681] hover:text-[#8b949e] bg-[#252525]/50"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      {view.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Archived Content Notice */}
        {isArchived && (
          <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 flex items-center gap-3">
            <FolderArchive className="w-5 h-5 text-[#f0883e]" />
            <div>
              <span className="text-sm text-[#f0883e] font-medium">Archived Document</span>
              <span className="text-xs text-[#6e7681] ml-2">
                This content has been consolidated into the core docs but is preserved for reference.
              </span>
            </div>
          </div>
        )}

        {/* Tab Content */}
        {renderTab()}
      </div>
    </div>
  );
}
