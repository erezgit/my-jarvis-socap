"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Users, BarChart3, Settings } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Loading component for lazy-loaded docs
function DocLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-[#6e7681]">Loading...</div>
    </div>
  );
}

// Lazy load document components - only loads when selected
const Analytics = dynamic(() => import("@/components/docs/users/analytics"), { loading: DocLoader });
const Management = dynamic(() => import("@/components/docs/users/management"), { loading: DocLoader });

// Document definitions
const documents = [
  { id: "analytics", title: "Analytics", icon: BarChart3, color: "#3fb950" },
  { id: "management", title: "Management", icon: Settings, color: "#58a6ff" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "analytics": Analytics,
  "management": Management,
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

export default function UsersPage() {
  const [selectedDoc, setSelectedDoc] = useState("analytics");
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
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Users</h1>
            <p className="text-xs text-[#6e7681]">Analytics & management</p>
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
