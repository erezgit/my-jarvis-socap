import { Megaphone } from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";
import MarketingHub from "../components/docs/marketing/index";

// Document list component - reused in sidebar and sheet
function DocumentList({
  selectedDoc,
  onSelect
}: {
  selectedDoc: string;
  onSelect: (id: string) => void;
}) {
  const isSelected = selectedDoc === "marketing";

  return (
    <div className="space-y-1 p-4">
      <div className="pt-4 pb-2 first:pt-0">
        <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
          Marketing Hub
        </span>
      </div>
      <button
        onClick={() => onSelect("marketing")}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
          isSelected
            ? "bg-[#1e1e1e] border border-[#333]"
            : "hover:bg-[#1e1e1e]/50"
        }`}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: isSelected ? "#a855f720" : "transparent" }}
        >
          <Megaphone
            className="w-4 h-4"
            style={{ color: isSelected ? "#a855f7" : "#6e7681" }}
          />
        </div>
        <span
          className={`text-sm ${
            isSelected ? "text-[#e6edf3] font-medium" : "text-[#8b949e]"
          }`}
        >
          Marketing Strategy
        </span>
      </button>
    </div>
  );
}

export default function MarketingPage() {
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
          <div className="p-2 rounded-lg bg-[#a855f7]/20 text-[#a855f7]">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Marketing</h1>
            <p className="text-xs text-[#6e7681]">Growth & brand strategy</p>
          </div>
        </div>

        {/* Document List */}
        <DocumentList selectedDoc="marketing" onSelect={handleSelectDoc} />
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#1a1a1a]">
        <MarketingHub />
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocumentList selectedDoc="marketing" onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
