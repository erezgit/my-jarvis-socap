"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Layers,
  Layout,
  Server,
  FileText,
  Loader2,
  Box,
} from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Loading component for dynamic imports
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <Loader2 className="w-8 h-8 text-[#6e7681] animate-spin" />
  </div>
);

// Dynamic imports for tab components
const SystemOverviewTab = dynamic(
  () => import("@/components/docs/architecture/jarvis-vk/system-overview-tab"),
  { loading: LoadingSpinner }
);
const WebArchitectureTab = dynamic(
  () => import("@/components/docs/architecture/jarvis-vk/web-architecture-tab"),
  { loading: LoadingSpinner }
);
const AgentArchitectureTab = dynamic(
  () => import("@/components/docs/architecture/jarvis-vk/agent-architecture-tab"),
  { loading: LoadingSpinner }
);
const ImplementationLogTab = dynamic(
  () => import("@/components/docs/architecture/jarvis-vk/implementation-log-tab"),
  { loading: LoadingSpinner }
);

// Types for document items
type DocItem = {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
};

// Document definitions - 4 core docs
const documents: DocItem[] = [
  { id: "system-overview", title: "System Overview", icon: Layers, color: "#3fb950" },
  { id: "web-architecture", title: "My Jarvis Web VK Architecture", icon: Layout, color: "#58a6ff" },
  { id: "agent-architecture", title: "My Jarvis Agent VK Architecture", icon: Server, color: "#f0883e" },
  { id: "implementation-log", title: "Implementation Log", icon: FileText, color: "#a78bfa" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "system-overview": SystemOverviewTab,
  "web-architecture": WebArchitectureTab,
  "agent-architecture": AgentArchitectureTab,
  "implementation-log": ImplementationLogTab,
};

// Document list component - reused in sidebar and sheet
function DocumentList({
  selectedDoc,
  onSelect,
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

export default function JarvisVKPage() {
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
          <div className="p-2 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Jarvis VK Architecture</h1>
            <p className="text-xs text-[#6e7681]">System documentation</p>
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
