"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Map, CheckCircle2, Rocket, Sparkles, Loader2 } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Loading component
const DocLoader = () => (
  <div className="flex items-center justify-center h-64">
    <Loader2 className="w-8 h-8 text-[#6e7681] animate-spin" />
  </div>
);

// Lazy load document components
const Current = dynamic(() => import("@/components/docs/roadmap/current"), { loading: DocLoader });
const Mvp = dynamic(() => import("@/components/docs/roadmap/mvp"), { loading: DocLoader });
const Future = dynamic(() => import("@/components/docs/roadmap/future"), { loading: DocLoader });

// Document definitions
const documents = [
  { id: "current", title: "Current State", icon: CheckCircle2, color: "#3fb950" },
  { id: "mvp", title: "MVP", icon: Rocket, color: "#58a6ff" },
  { id: "future", title: "Future Vision", icon: Sparkles, color: "#a78bfa" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "current": Current,
  "mvp": Mvp,
  "future": Future,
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
    <div className="space-y-1">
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

export default function RoadmapPage() {
  const [selectedDoc, setSelectedDoc] = useState("current");
  const { fileListOpen, closeFileList } = useMobileNav();
  const SelectedComponent = componentMap[selectedDoc];

  const handleSelectDoc = (id: string) => {
    setSelectedDoc(id);
    closeFileList();
  };

  return (
    <div className="h-full flex">
      {/* Left Sidebar - hidden on mobile */}
      <div className="hidden md:block w-64 flex-shrink-0 bg-[#1a1a1a] border-r border-[#333] p-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#333]">
          <div className="p-2 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Roadmap</h1>
            <p className="text-xs text-[#6e7681]">Development phases</p>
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
        <div className="p-4">
          <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
        </div>
      </MobileSheet>
    </div>
  );
}
