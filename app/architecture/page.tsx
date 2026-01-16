"use client";

import { useState } from "react";
import { Box, Layers, Layout, Server, Cpu, ListTodo, Zap, Anchor, Database, Scale, Users, Workflow, Monitor, RefreshCw } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Import document components
import SystemOverview from "@/components/docs/architecture/system-overview";
import Frontend from "@/components/docs/architecture/frontend";
import Backend from "@/components/docs/architecture/backend";
import Agent from "@/components/docs/architecture/agent";
import VibeKanban from "@/components/docs/architecture/vibe-kanban/index";
import MyJarvisOnVK from "@/components/docs/architecture/myjarvis-on-vk";
import ClaudeCodeHooks from "@/components/docs/architecture/claude-code-hooks";
import SupabaseBestPractices from "@/components/docs/architecture/supabase-best-practices";
import VkVsClaudeFlow from "@/components/docs/architecture/vk-vs-claudeflow";
import ClaudeCodeOrchestrators from "@/components/docs/architecture/claude-code-orchestrators";
import OrchestrationPatterns from "@/components/docs/architecture/orchestration-patterns/index";
import TauriArchitecture from "@/components/docs/architecture/tauri-architecture/index";
import LiveReloadProduction from "@/components/docs/architecture/live-reload-production/index";

// Document definitions - My Jarvis on VK first (main focus)
const documents = [
  { id: "myjarvis-on-vk", title: "My Jarvis on VK", icon: Zap, color: "#f59e0b" },
  { id: "tauri-architecture", title: "Tauri Desktop", icon: Monitor, color: "#3fb950" },
  { id: "live-reload-production", title: "Live Reload (Prod)", icon: RefreshCw, color: "#f0883e" },
  { id: "vibe-kanban", title: "Vibe Kanban", icon: ListTodo, color: "#a78bfa" },
  { id: "orchestration-patterns", title: "Orchestration Patterns", icon: Workflow, color: "#a78bfa" },
  { id: "system-overview", title: "System Overview", icon: Layers, color: "#58a6ff" },
  { id: "frontend", title: "Frontend", icon: Layout, color: "#3fb950" },
  { id: "backend", title: "Backend", icon: Server, color: "#58a6ff" },
  { id: "agent", title: "Agent", icon: Cpu, color: "#f0883e" },
  { id: "claude-code-hooks", title: "Claude Code Hooks", icon: Anchor, color: "#f59e0b" },
  { id: "supabase-best-practices", title: "Supabase Best Practices", icon: Database, color: "#3ecf8e" },
  { id: "vk-vs-cf-analysis", title: "VK vs Claude Flow", icon: Scale, color: "#f59e0b" },
  { id: "cc-orchestrators", title: "CC Orchestrators", icon: Users, color: "#f59e0b" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "system-overview": SystemOverview,
  "frontend": Frontend,
  "backend": Backend,
  "agent": Agent,
  "vibe-kanban": VibeKanban,
  "orchestration-patterns": OrchestrationPatterns,
  "myjarvis-on-vk": MyJarvisOnVK,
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

export default function ArchitecturePage() {
  const [selectedDoc, setSelectedDoc] = useState("myjarvis-on-vk");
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
          <div className="p-2 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Architecture</h1>
            <p className="text-xs text-[#6e7681]">Technical reference</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc={selectedDoc} onSelect={setSelectedDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#1a1a1a]">
        <SelectedComponent />
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
