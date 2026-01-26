import { useState, lazy, Suspense } from "react";
import {
  Zap,
  Layers,
  Monitor,
  Shield,
  Workflow,
  GitBranch,
  GitFork,
  RefreshCw,
  Anchor,
  Database,
  Loader2,
  Terminal,
  Bug,
  Palette,
  Rocket,
  Smartphone,
} from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";

// Loading component for lazy imports
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <Loader2 className="w-8 h-8 text-[#6e7681] animate-spin" />
  </div>
);

// Lazy imports - Core docs
const SystemOverviewTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/system-overview-tab"));
const RoadmapTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/roadmap-tab"));
const Phase1ForkDeployTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-1-fork-deploy-tab"));
const Phase2AuthUserTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-2-auth-user-tab"));
const Phase3ReactFlyTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-3-react-fly-tab"));
const Phase4ViteServerTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-4-vite-server-tab"));
const Phase5AgentWriteTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-5-agent-write-tab"));
const Phase6TerminalTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-6-terminal-tab"));
const Phase7ChatUITab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-7-chat-ui-customization-tab"));
const Phase8DirectModeTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-8-direct-mode-agent-dispatch-tab"));
const Phase9PersistentVolumeTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-9-persistent-volume-tab"));
const Phase10_5MobileUIPolishTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/phase-10-5-mobile-ui-polish-tab"));
const DeploymentProcessTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/deployment-process-tab"));
const WorktreeArchitectureTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/worktree-architecture-tab"));
const VkNewDesignMigrationTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/vk-new-design-migration"));
const UiArchitectureTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/ui-architecture-tab"));
const ReactPreviewTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/react-preview-tab"));
const AuthBackendTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/auth-backend-tab"));

// Lazy imports - Research docs
const LiveReloadProduction = lazy(() => import("../components/docs/architecture/live-reload-production/index"));
const OrchestrationPatterns = lazy(() => import("../components/docs/architecture/orchestration-patterns/index"));
const ClaudeCodeHooks = lazy(() => import("../components/docs/architecture/claude-code-hooks"));
const SupabaseBestPractices = lazy(() => import("../components/docs/architecture/supabase-best-practices"));
const JarvisOnMainTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/archive/jarvis-on-main-tab"));
const TauriStrategyTab = lazy(() => import("../components/docs/architecture/myjarvis-on-vk/archive/tauri-strategy-tab"));

// Types for document items (labels vs clickable docs)
type LabelItem = { type: 'label'; title: string };
type DocItem = { type?: 'doc'; id: string; title: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; color: string };
type DocumentItem = LabelItem | DocItem;

// Document definitions with labels for organization
const documents: DocumentItem[] = [
  // Core Docs - Always at top
  { type: 'label', title: 'Core Architecture' },
  { id: "system-overview", title: "System Overview", icon: Layers, color: "#3fb950" },
  { id: "roadmap", title: "Roadmap", icon: Workflow, color: "#3fb950" },
  { id: "phase-1-fork-deploy", title: "Phase 1: Fork & Deploy", icon: GitFork, color: "#58a6ff" },
  { id: "phase-2-auth-user", title: "Phase 2: Auth & User Setup", icon: Shield, color: "#3fb950" },
  { id: "phase-3-react-fly", title: "Phase 3: React-to-Fly", icon: Zap, color: "#a78bfa" },
  { id: "phase-4-vite-server", title: "Phase 4: Vite Dev Server", icon: RefreshCw, color: "#f59e0b" },
  { id: "phase-5-agent-write", title: "Phase 5: Agent Write Flow", icon: GitBranch, color: "#3ecf8e" },
  { id: "phase-6-terminal", title: "Phase 6: Terminal Integration", icon: Terminal, color: "#f0883e" },
  { id: "phase-7-chat-ui", title: "Phase 7: Chat UI Customization", icon: Palette, color: "#ec4899" },
  { id: "phase-8-direct-mode", title: "Phase 8: Direct Mode Agent Dispatch", icon: Zap, color: "#f59e0b" },
  { id: "phase-9-persistent-volume", title: "Phase 9: Persistent Volume Setup", icon: Database, color: "#f85149" },
  { id: "phase-10-5-mobile-ui", title: "Phase 10.5: Mobile UI Polish", icon: Smartphone, color: "#f59e0b" },
  { id: "deployment-process", title: "Deployment Process", icon: Rocket, color: "#3fb950" },
  { id: "vk-new-design-migration", title: "VK New Design Migration", icon: Palette, color: "#a78bfa" },
  { id: "ui-architecture", title: "UI Architecture", icon: Monitor, color: "#6e7681" },
  { id: "react-preview", title: "React Preview", icon: Zap, color: "#6e7681" },
  { id: "auth-backend", title: "Auth & Backend", icon: Shield, color: "#6e7681" },
  // Research section - reference docs for later phases
  { type: 'label', title: 'Research' },
  { id: "worktree-architecture", title: "Worktree Architecture", icon: Bug, color: "#58a6ff" },
  { id: "live-reload-production", title: "Live Reload (Prod)", icon: RefreshCw, color: "#f0883e" },
  { id: "orchestration-patterns", title: "Orchestration Patterns", icon: Workflow, color: "#a78bfa" },
  { id: "claude-code-hooks", title: "Claude Code Hooks", icon: Anchor, color: "#f59e0b" },
  { id: "supabase-best-practices", title: "Supabase Best Practices", icon: Database, color: "#3ecf8e" },
  { id: "jarvis-on-main", title: "Jarvis on Main", icon: GitBranch, color: "#58a6ff" },
  { id: "tauri-strategy", title: "Tauri Strategy", icon: Monitor, color: "#a78bfa" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  // Core docs
  "system-overview": SystemOverviewTab,
  "roadmap": RoadmapTab,
  "phase-1-fork-deploy": Phase1ForkDeployTab,
  "phase-2-auth-user": Phase2AuthUserTab,
  "phase-3-react-fly": Phase3ReactFlyTab,
  "phase-4-vite-server": Phase4ViteServerTab,
  "phase-5-agent-write": Phase5AgentWriteTab,
  "phase-6-terminal": Phase6TerminalTab,
  "phase-7-chat-ui": Phase7ChatUITab,
  "phase-8-direct-mode": Phase8DirectModeTab,
  "phase-9-persistent-volume": Phase9PersistentVolumeTab,
  "phase-10-5-mobile-ui": Phase10_5MobileUIPolishTab,
  "deployment-process": DeploymentProcessTab,
  "vk-new-design-migration": VkNewDesignMigrationTab,
  "ui-architecture": UiArchitectureTab,
  "react-preview": ReactPreviewTab,
  "auth-backend": AuthBackendTab,
  // Research docs
  "worktree-architecture": WorktreeArchitectureTab,
  "live-reload-production": LiveReloadProduction,
  "orchestration-patterns": OrchestrationPatterns,
  "claude-code-hooks": ClaudeCodeHooks,
  "supabase-best-practices": SupabaseBestPractices,
  "jarvis-on-main": JarvisOnMainTab,
  "tauri-strategy": TauriStrategyTab,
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
      <div className="hidden md:block w-64 flex-shrink-0 bg-[#161616] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 mb-2">
          <div className="p-2 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Jarvis on VK Implementation</h1>
            <p className="text-xs text-[#6e7681]">Implementation roadmap</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc={selectedDoc} onSelect={setSelectedDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#121212]">
        <div className="p-8">
          <div className="max-w-6xl mx-auto">
            <Suspense fallback={<LoadingSpinner />}>
              <SelectedComponent />
            </Suspense>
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
