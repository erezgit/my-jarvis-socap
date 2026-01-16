"use client";

import { useState } from "react";
import {
  Layers,
  MessageSquare,
  Bot,
  Monitor,
  Users,
  Shield,
  Workflow,
  GitBranch,
  AlertTriangle,
  Zap,
  Target,
  Scale,
  Smartphone,
  Package,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import KeyDecisionsTab from "./key-decisions-tab";
import VkFoundationTab from "./vk-foundation-tab";
import ChatInterfaceTab from "./chat-interface-tab";
import AgentsTab from "./agents-tab";
import ReactPreviewTab from "./react-preview-tab";
import MultiTenantTab from "./multi-tenant-tab";
import AuthTab from "./auth-tab";
import RoadmapTab from "./roadmap-tab";
import JarvisOnMainTab from "./jarvis-on-main-tab";
import RoadmapAnalysisTab from "./roadmap-analysis-tab";
import VkVsAgentroomsTab from "./vk-vs-agentrooms-tab";
import PlatformStrategyTab from "./platform-strategy-tab";
import TauriStrategyTab from "./tauri-strategy-tab";

type ViewId =
  | "overview"
  | "decisions"
  | "vk-foundation"
  | "chat-interface"
  | "agents"
  | "react-preview"
  | "multi-tenant"
  | "auth"
  | "roadmap"
  | "jarvis-on-main"
  | "roadmap-analysis"
  | "vk-vs-agentrooms"
  | "platform-strategy"
  | "tauri-strategy";

export default function MyJarvisOnVK() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "decisions" as ViewId, label: "Key Decisions", icon: AlertTriangle },
    { id: "vk-foundation" as ViewId, label: "VK Foundation", icon: Zap },
    { id: "chat-interface" as ViewId, label: "Chat Interface", icon: MessageSquare },
    { id: "agents" as ViewId, label: "Agents", icon: Bot },
    { id: "react-preview" as ViewId, label: "React Preview", icon: Monitor },
    { id: "multi-tenant" as ViewId, label: "Multi-Tenant", icon: Users },
    { id: "auth" as ViewId, label: "Auth", icon: Shield },
    { id: "roadmap" as ViewId, label: "Roadmap", icon: Workflow },
    { id: "jarvis-on-main" as ViewId, label: "Jarvis on Main", icon: GitBranch },
    { id: "roadmap-analysis" as ViewId, label: "Roadmap Analysis", icon: Target },
    { id: "vk-vs-agentrooms" as ViewId, label: "VK vs Agentrooms", icon: Scale },
    { id: "platform-strategy" as ViewId, label: "Platform Strategy", icon: Smartphone },
    { id: "tauri-strategy" as ViewId, label: "Tauri Simplified", icon: Package },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "decisions":
        return <KeyDecisionsTab />;
      case "vk-foundation":
        return <VkFoundationTab />;
      case "chat-interface":
        return <ChatInterfaceTab />;
      case "agents":
        return <AgentsTab />;
      case "react-preview":
        return <ReactPreviewTab />;
      case "multi-tenant":
        return <MultiTenantTab />;
      case "auth":
        return <AuthTab />;
      case "roadmap":
        return <RoadmapTab />;
      case "jarvis-on-main":
        return <JarvisOnMainTab />;
      case "roadmap-analysis":
        return <RoadmapAnalysisTab />;
      case "vk-vs-agentrooms":
        return <VkVsAgentroomsTab />;
      case "platform-strategy":
        return <PlatformStrategyTab />;
      case "tauri-strategy":
        return <TauriStrategyTab />;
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
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">My Jarvis on Vibe Kanban</h1>
              <p className="text-sm text-[#6e7681]">Architecture for rebuilding My Jarvis using VK as foundation</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            VK + React + Supabase
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Minimal changes to VK&apos;s codebase - inherit architecture, layer Jarvis identity on top&quot;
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
