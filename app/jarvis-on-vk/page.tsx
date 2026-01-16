"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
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
  RefreshCw,
  ListTodo,
  Anchor,
  Database,
  Loader2,
} from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Loading component for dynamic imports
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <Loader2 className="w-8 h-8 text-[#6e7681] animate-spin" />
  </div>
);

// Dynamic imports - components only load when selected
const OverviewTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/overview-tab"), { loading: LoadingSpinner });
const KeyDecisionsTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/key-decisions-tab"), { loading: LoadingSpinner });
const VkFoundationTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/vk-foundation-tab"), { loading: LoadingSpinner });
const ChatInterfaceTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/chat-interface-tab"), { loading: LoadingSpinner });
const AgentsTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/agents-tab"), { loading: LoadingSpinner });
const ReactPreviewTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/react-preview-tab"), { loading: LoadingSpinner });
const MultiTenantTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/multi-tenant-tab"), { loading: LoadingSpinner });
const AuthTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/auth-tab"), { loading: LoadingSpinner });
const RoadmapTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/roadmap-tab"), { loading: LoadingSpinner });
const JarvisOnMainTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/jarvis-on-main-tab"), { loading: LoadingSpinner });
const RoadmapAnalysisTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/roadmap-analysis-tab"), { loading: LoadingSpinner });
const VkVsAgentroomsTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/vk-vs-agentrooms-tab"), { loading: LoadingSpinner });
const PlatformStrategyTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/platform-strategy-tab"), { loading: LoadingSpinner });
const TauriStrategyTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/tauri-strategy-tab"), { loading: LoadingSpinner });

// Moved from Architecture page - also dynamic
const VibeKanban = dynamic(() => import("@/components/docs/architecture/vibe-kanban/index"), { loading: LoadingSpinner });
const ClaudeCodeHooks = dynamic(() => import("@/components/docs/architecture/claude-code-hooks"), { loading: LoadingSpinner });
const SupabaseBestPractices = dynamic(() => import("@/components/docs/architecture/supabase-best-practices"), { loading: LoadingSpinner });
const VkVsClaudeFlow = dynamic(() => import("@/components/docs/architecture/vk-vs-claudeflow"), { loading: LoadingSpinner });
const ClaudeCodeOrchestrators = dynamic(() => import("@/components/docs/architecture/claude-code-orchestrators"), { loading: LoadingSpinner });
const OrchestrationPatterns = dynamic(() => import("@/components/docs/architecture/orchestration-patterns/index"), { loading: LoadingSpinner });
const TauriArchitecture = dynamic(() => import("@/components/docs/architecture/tauri-architecture/index"), { loading: LoadingSpinner });
const LiveReloadProduction = dynamic(() => import("@/components/docs/architecture/live-reload-production/index"), { loading: LoadingSpinner });

// Types for document items (labels vs clickable docs)
type LabelItem = { type: 'label'; title: string };
type DocItem = { type?: 'doc'; id: string; title: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; color: string };
type DocumentItem = LabelItem | DocItem;

// Document definitions with labels for organization
const documents: DocumentItem[] = [
  // Planning section - at top for quick access to implementation checklist
  { type: 'label', title: 'Planning' },
  { id: "roadmap", title: "Roadmap", icon: Workflow, color: "#3fb950" },
  { id: "roadmap-analysis", title: "Roadmap Analysis", icon: Target, color: "#f59e0b" },
  { id: "platform-strategy", title: "Platform Strategy", icon: Smartphone, color: "#f59e0b" },

  // Architecture - Core (5 docs max)
  { type: 'label', title: 'Architecture' },
  { id: "overview", title: "Overview", icon: Layers, color: "#f59e0b" },
  { id: "vk-foundation", title: "VK Foundation", icon: Zap, color: "#f59e0b" },
  { id: "key-decisions", title: "Key Decisions", icon: AlertTriangle, color: "#f59e0b" },
  { id: "multi-tenant", title: "Multi-Tenant", icon: Users, color: "#f59e0b" },
  { id: "auth", title: "Authentication", icon: Shield, color: "#f59e0b" },

  // Architecture - Features (4 docs)
  { type: 'label', title: 'Features' },
  { id: "agents", title: "Agents", icon: Bot, color: "#f59e0b" },
  { id: "jarvis-on-main", title: "Jarvis on Main", icon: GitBranch, color: "#f59e0b" },
  { id: "chat-interface", title: "Chat Interface", icon: MessageSquare, color: "#f59e0b" },
  { id: "react-preview", title: "React Preview", icon: Monitor, color: "#f59e0b" },

  // Research section
  { type: 'label', title: 'Research' },
  { id: "live-reload-production", title: "Live Reload (Prod)", icon: RefreshCw, color: "#f0883e" },
  { id: "vk-vs-cf-analysis", title: "VK vs Claude Flow", icon: Scale, color: "#f59e0b" },
  { id: "cc-orchestrators", title: "CC Orchestrators", icon: Users, color: "#f59e0b" },
  { id: "vk-vs-agentrooms", title: "VK vs AgentRooms", icon: Scale, color: "#f59e0b" },

  // Desktop section
  { type: 'label', title: 'Desktop' },
  { id: "tauri-strategy", title: "Tauri Strategy", icon: Monitor, color: "#3fb950" },
  { id: "tauri-architecture", title: "Tauri Desktop", icon: Monitor, color: "#3fb950" },

  // Developer Tools section
  { type: 'label', title: 'Developer Tools' },
  { id: "vibe-kanban", title: "Vibe Kanban", icon: ListTodo, color: "#a78bfa" },
  { id: "orchestration-patterns", title: "Orchestration Patterns", icon: Workflow, color: "#a78bfa" },
  { id: "claude-code-hooks", title: "Claude Code Hooks", icon: Anchor, color: "#f59e0b" },
  { id: "supabase-best-practices", title: "Supabase Best Practices", icon: Database, color: "#3ecf8e" },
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
  // Moved from Architecture
  "vibe-kanban": VibeKanban,
  "orchestration-patterns": OrchestrationPatterns,
  "claude-code-hooks": ClaudeCodeHooks,
  "supabase-best-practices": SupabaseBestPractices,
  "vk-vs-cf-analysis": VkVsClaudeFlow,
  "cc-orchestrators": ClaudeCodeOrchestrators,
  "tauri-architecture": TauriArchitecture,
  "live-reload-production": LiveReloadProduction,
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
      {documents.map((item, index) => {
        // Render label
        if (item.type === 'label') {
          return (
            <div
              key={`label-${index}`}
              className="pt-4 pb-2 first:pt-0"
            >
              <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
                {item.title}
              </span>
            </div>
          );
        }

        // Render document button
        const doc = item as DocItem;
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
  const [selectedDoc, setSelectedDoc] = useState("roadmap");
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
