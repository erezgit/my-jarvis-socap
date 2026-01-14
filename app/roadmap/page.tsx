"use client";

import { useState } from "react";
import { Map, CheckCircle2, Rocket, Sparkles, FileText } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Import document components
import Current from "@/components/docs/roadmap/current";
import Mvp from "@/components/docs/roadmap/mvp";
import Future from "@/components/docs/roadmap/future";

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
  const { fileListOpen, openFileList, closeFileList } = useMobileNav();
  const SelectedComponent = componentMap[selectedDoc];

  const handleSelectDoc = (id: string) => {
    setSelectedDoc(id);
    closeFileList();
  };

  const selectedDocTitle = documents.find(d => d.id === selectedDoc)?.title || "Document";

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
        {/* Mobile sub-header with document selector */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[#333] bg-[#1a1a1a] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Map className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#e6edf3]">Roadmap</span>
          </div>
          <button
            onClick={openFileList}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#252525] text-[#8b949e] hover:text-white transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm">{selectedDocTitle}</span>
          </button>
        </div>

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
