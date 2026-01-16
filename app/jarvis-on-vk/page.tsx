"use client";

import { useState } from "react";
import {
  Zap,
  Layers,
  AlertTriangle,
  MessageSquare,
  Bot,
  Monitor,
  Users,
  Shield,
  Workflow,
  GitBranch,
  Target,
  Scale,
  Smartphone,
} from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Import tab components from existing location
import OverviewTab from "@/components/docs/architecture/myjarvis-on-vk/overview-tab";
import KeyDecisionsTab from "@/components/docs/architecture/myjarvis-on-vk/key-decisions-tab";
import VkFoundationTab from "@/components/docs/architecture/myjarvis-on-vk/vk-foundation-tab";
import ChatInterfaceTab from "@/components/docs/architecture/myjarvis-on-vk/chat-interface-tab";
import AgentsTab from "@/components/docs/architecture/myjarvis-on-vk/agents-tab";
import ReactPreviewTab from "@/components/docs/architecture/myjarvis-on-vk/react-preview-tab";
import MultiTenantTab from "@/components/docs/architecture/myjarvis-on-vk/multi-tenant-tab";
import AuthTab from "@/components/docs/architecture/myjarvis-on-vk/auth-tab";
import RoadmapTab from "@/components/docs/architecture/myjarvis-on-vk/roadmap-tab";
import JarvisOnMainTab from "@/components/docs/architecture/myjarvis-on-vk/jarvis-on-main-tab";
import RoadmapAnalysisTab from "@/components/docs/architecture/myjarvis-on-vk/roadmap-analysis-tab";
import VkVsAgentroomsTab from "@/components/docs/architecture/myjarvis-on-vk/vk-vs-agentrooms-tab";
import PlatformStrategyTab from "@/components/docs/architecture/myjarvis-on-vk/platform-strategy-tab";
import TauriStrategyTab from "@/components/docs/architecture/myjarvis-on-vk/tauri-strategy-tab";

// Document definitions with icons
const documents = [
  { id: "overview", title: "Overview", icon: Layers, color: "#f59e0b" },
  { id: "vk-foundation", title: "VK Foundation", icon: Zap, color: "#f59e0b" },
  { id: "key-decisions", title: "Key Decisions", icon: AlertTriangle, color: "#f59e0b" },
  { id: "roadmap", title: "Roadmap", icon: Workflow, color: "#f59e0b" },
  { id: "roadmap-analysis", title: "Roadmap Analysis", icon: Target, color: "#f59e0b" },
  { id: "platform-strategy", title: "Platform Strategy", icon: Smartphone, color: "#f59e0b" },
  { id: "tauri-strategy", title: "Tauri Strategy", icon: Monitor, color: "#3fb950" },
  { id: "auth", title: "Authentication", icon: Shield, color: "#f59e0b" },
  { id: "multi-tenant", title: "Multi-Tenant", icon: Users, color: "#f59e0b" },
  { id: "agents", title: "Agents", icon: Bot, color: "#f59e0b" },
  { id: "jarvis-on-main", title: "Jarvis on Main", icon: GitBranch, color: "#f59e0b" },
  { id: "chat-interface", title: "Chat Interface", icon: MessageSquare, color: "#f59e0b" },
  { id: "react-preview", title: "React Preview", icon: Monitor, color: "#f59e0b" },
  { id: "vk-vs-agentrooms", title: "VK vs AgentRooms", icon: Scale, color: "#f59e0b" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "overview": OverviewTab,
  "vk-foundation": VkFoundationTab,
  "key-decisions": KeyDecisionsTab,
  "roadmap": RoadmapTab,
  "roadmap-analysis": RoadmapAnalysisTab,
  "platform-strategy": PlatformStrategyTab,
  "tauri-strategy": TauriStrategyTab,
  "auth": AuthTab,
  "multi-tenant": MultiTenantTab,
  "agents": AgentsTab,
  "jarvis-on-main": JarvisOnMainTab,
  "chat-interface": ChatInterfaceTab,
  "react-preview": ReactPreviewTab,
  "vk-vs-agentrooms": VkVsAgentroomsTab,
};

// Document list component - reused in sidebar and sheet
function DocumentList({
  selectedDoc,
  onSelect
}: {
  selectedDoc: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-1 p-4">
      {documents.map((doc) => {
        const Icon = doc.icon;
        const isSelected = selectedDoc === doc.id;
        return (
          <button
            key={doc.id}
            onClick={() => onSelect(doc.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
              isSelected
                ? "bg-[#1e1e1e] border border-[#333]"
                : "hover:bg-[#1e1e1e]/50"
            }`}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: isSelected ? `${doc.color}20` : "transparent" }}
            >
              <Icon
                className="w-4 h-4"
                style={{ color: isSelected ? doc.color : "#6e7681" }}
              />
            </div>
            <span
              className={`text-sm ${
                isSelected ? "text-[#e6edf3] font-medium" : "text-[#8b949e]"
              }`}
            >
              {doc.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function JarvisOnVKPage() {
  const [selectedDoc, setSelectedDoc] = useState("overview");
  const { fileListOpen, closeFileList } = useMobileNav();
  const SelectedComponent = componentMap[selectedDoc];

  const handleSelectDoc = (id: string) => {
    setSelectedDoc(id);
    closeFileList();
  };

  return (
    <div className="h-full flex">
      {/* Left Sidebar - hidden on mobile */}
      <div className="hidden md:block w-64 flex-shrink-0 bg-[#1a1a1a] border-r border-[#333] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 mb-2 border-b border-[#333]">
          <div className="p-2 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Jarvis on VK</h1>
            <p className="text-xs text-[#6e7681]">Knowledge base</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc={selectedDoc} onSelect={setSelectedDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#1a1a1a]">
        <div className="p-8">
          <div className="max-w-6xl mx-auto">
            <SelectedComponent />
          </div>
        </div>
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
