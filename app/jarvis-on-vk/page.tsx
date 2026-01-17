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

// Dynamic imports - Core 5 docs
const SystemOverviewTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/system-overview-tab"), { loading: LoadingSpinner });
const RoadmapTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/roadmap-tab"), { loading: LoadingSpinner });
const UiArchitectureTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/ui-architecture-tab"), { loading: LoadingSpinner });
const ReactPreviewTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/react-preview-tab"), { loading: LoadingSpinner });
const AuthBackendTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/auth-backend-tab"), { loading: LoadingSpinner });
const Phase1ImplementationLog = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/phase-1-implementation-log"), { loading: LoadingSpinner });

// Dynamic imports - Archived docs
const AgentsTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/agents-tab"), { loading: LoadingSpinner });
const MultiTenantTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/multi-tenant-tab"), { loading: LoadingSpinner });
const JarvisOnMainTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/jarvis-on-main-tab"), { loading: LoadingSpinner });
const RoadmapAnalysisTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/roadmap-analysis-tab"), { loading: LoadingSpinner });
const VkVsAgentroomsTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/vk-vs-agentrooms-tab"), { loading: LoadingSpinner });
const PlatformStrategyTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/platform-strategy-tab"), { loading: LoadingSpinner });
const TauriStrategyTab = dynamic(() => import("@/components/docs/architecture/myjarvis-on-vk/archive/tauri-strategy-tab"), { loading: LoadingSpinner });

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
  // Core 5 Docs - Always at top
  { type: 'label', title: 'Core Architecture' },
  { id: "system-overview", title: "System Overview", icon: Layers, color: "#3fb950" },
  { id: "roadmap", title: "Roadmap", icon: Workflow, color: "#3fb950" },
  { id: "ui-architecture", title: "UI Architecture", icon: Monitor, color: "#3fb950" },
  { id: "react-preview", title: "React Preview", icon: Zap, color: "#3fb950" },
  { id: "auth-backend", title: "Auth & Backend", icon: Shield, color: "#3fb950" },

  // Phase 1 Implementation (current work)
  { type: 'label', title: 'Phase 1: Fork & Deploy' },
  { id: "phase-1-impl-log", title: "Implementation Log", icon: GitBranch, color: "#58a6ff" },

  // Research section
  { type: 'label', title: 'Research' },
  { id: "live-reload-production", title: "Live Reload (Prod)", icon: RefreshCw, color: "#f0883e" },
  { id: "vk-vs-cf-analysis", title: "VK vs Claude Flow", icon: Scale, color: "#f59e0b" },
  { id: "cc-orchestrators", title: "CC Orchestrators", icon: Users, color: "#f59e0b" },

  // Developer Tools section
  { type: 'label', title: 'Developer Tools' },
  { id: "vibe-kanban", title: "Vibe Kanban", icon: ListTodo, color: "#a78bfa" },
  { id: "orchestration-patterns", title: "Orchestration Patterns", icon: Workflow, color: "#a78bfa" },
  { id: "claude-code-hooks", title: "Claude Code Hooks", icon: Anchor, color: "#f59e0b" },
  { id: "supabase-best-practices", title: "Supabase Best Practices", icon: Database, color: "#3ecf8e" },

  // Archived section
  { type: 'label', title: 'Archive' },
  { id: "agents", title: "Agents (old)", icon: Bot, color: "#6e7681" },
  { id: "multi-tenant", title: "Multi-Tenant", icon: Users, color: "#6e7681" },
  { id: "jarvis-on-main", title: "Jarvis on Main", icon: GitBranch, color: "#6e7681" },
  { id: "roadmap-analysis", title: "Roadmap Analysis", icon: Target, color: "#6e7681" },
  { id: "platform-strategy", title: "Platform Strategy", icon: Smartphone, color: "#6e7681" },
  { id: "tauri-strategy", title: "Tauri Strategy", icon: Monitor, color: "#6e7681" },
  { id: "tauri-architecture", title: "Tauri Desktop", icon: Monitor, color: "#6e7681" },
  { id: "vk-vs-agentrooms", title: "VK vs AgentRooms", icon: Scale, color: "#6e7681" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  // Core 5 docs
  "system-overview": SystemOverviewTab,
  "roadmap": RoadmapTab,
  "ui-architecture": UiArchitectureTab,
  "react-preview": ReactPreviewTab,
  "auth-backend": AuthBackendTab,
  // Phase 1 Implementation
  "phase-1-impl-log": Phase1ImplementationLog,
  // Archived docs
  "agents": AgentsTab,
  "multi-tenant": MultiTenantTab,
  "jarvis-on-main": JarvisOnMainTab,
  "roadmap-analysis": RoadmapAnalysisTab,
  "platform-strategy": PlatformStrategyTab,
  "tauri-strategy": TauriStrategyTab,
  "vk-vs-agentrooms": VkVsAgentroomsTab,
  // Research & Tools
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
  const [selectedDoc, setSelectedDoc] = useState("system-overview");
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
            <h1 className="text-lg font-bold text-[#e6edf3]">Jarvis on VK Implementation</h1>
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
