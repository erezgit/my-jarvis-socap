import { Server } from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";
import JarvisVKArchitecture from "../components/docs/architecture/jarvis-vk/index";

// Document list component - reused in sidebar and sheet
function DocumentList({
  selectedDoc,
  onSelect
}: {
  selectedDoc: string;
  onSelect: (id: string) => void;
}) {
  const isSelected = selectedDoc === "jarvis-vk";

  return (
    <div className="space-y-1 p-4">
      <div className="pt-4 pb-2 first:pt-0">
        <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
          Jarvis VK Architecture
        </span>
      </div>
      <button
        onClick={() => onSelect("jarvis-vk")}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
          isSelected
            ? "bg-[#1e1e1e] border border-[#333]"
            : "hover:bg-[#1e1e1e]/50"
        }`}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: isSelected ? "#f0883e20" : "transparent" }}
        >
          <Server
            className="w-4 h-4"
            style={{ color: isSelected ? "#f0883e" : "#6e7681" }}
          />
        </div>
        <span
          className={`text-sm ${
            isSelected ? "text-[#e6edf3] font-medium" : "text-[#8b949e]"
          }`}
        >
          Architecture Overview
        </span>
      </button>
    </div>
  );
}

export default function JarvisVKPage() {
  const { fileListOpen, closeFileList } = useMobileNav();

  const handleSelectDoc = (id: string) => {
    closeFileList();
  };

  return (
    <div className="h-full flex">
      {/* Left Sidebar - hidden on mobile */}
      <div className="hidden md:block w-64 flex-shrink-0 bg-[#1a1a1a] border-r border-[#333] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 mb-2 border-b border-[#333]">
          <div className="p-2 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Jarvis VK</h1>
            <p className="text-xs text-[#6e7681]">Architecture docs</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc="jarvis-vk" onSelect={handleSelectDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#1a1a1a]">
        <JarvisVKArchitecture />
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocumentList selectedDoc="jarvis-vk" onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
