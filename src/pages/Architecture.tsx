import { useState, lazy, Suspense } from "react";
import { Box, Layers, Layout, Server, Cpu, GitBranch, Store, RefreshCw, Search, PlayCircle } from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";

// Loading component for lazy-loaded docs
function DocLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-[#6e7681]">Loading...</div>
    </div>
  );
}

// Lazy load document components - only loads when selected
const SystemOverview = lazy(() => import("../components/docs/architecture/system-overview/index"));
const Frontend = lazy(() => import("../components/docs/architecture/frontend/index"));
const Backend = lazy(() => import("../components/docs/architecture/backend/index"));
const Agent = lazy(() => import("../components/docs/architecture/agent/index"));
const Ticket001ViteIntegration = lazy(() => import("../components/docs/architecture/tickets/001-vite-integration/index"));
const Ticket002AppStoreTemplates = lazy(() => import("../components/docs/architecture/tickets/002-app-store-templates/index"));
const Ticket003OpusSonnetFallback = lazy(() => import("../components/docs/architecture/tickets/003-opus-sonnet-fallback/index"));
const Ticket004HmrInvestigation = lazy(() => import("../components/docs/architecture/tickets/004-hmr-investigation/index"));
const Ticket005CreateNewAppFlow = lazy(() => import("../components/docs/architecture/tickets/005-create-new-app-flow/index"));

// Types for document items (labels vs clickable docs)
type LabelItem = { type: 'label'; title: string };
type DocItem = { type?: 'doc'; id: string; title: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; color: string };
type DocumentItem = LabelItem | DocItem;

// Document definitions - Current System + Tickets
const documents: DocumentItem[] = [
  { type: 'label', title: 'Current System' },
  { id: "system-overview", title: "System Overview", icon: Layers, color: "#58a6ff" },
  { id: "frontend", title: "Frontend", icon: Layout, color: "#3fb950" },
  { id: "backend", title: "Backend", icon: Server, color: "#58a6ff" },
  { id: "agent", title: "Agent", icon: Cpu, color: "#f0883e" },
  { type: 'label', title: 'Tickets' },
  { id: "ticket-001", title: "001: Vite Integration", icon: GitBranch, color: "#a78bfa" },
  { id: "ticket-002", title: "002: App Store & Templates", icon: Store, color: "#f59e0b" },
  { id: "ticket-003", title: "003: Opus/Sonnet Fallback", icon: RefreshCw, color: "#3fb950" },
  { id: "ticket-004", title: "004: HMR Investigation", icon: Search, color: "#f59e0b" },
  { id: "ticket-005", title: "005: Create New App Flow", icon: PlayCircle, color: "#3fb950" },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "system-overview": SystemOverview,
  "frontend": Frontend,
  "backend": Backend,
  "agent": Agent,
  "ticket-001": Ticket001ViteIntegration,
  "ticket-002": Ticket002AppStoreTemplates,
  "ticket-003": Ticket003OpusSonnetFallback,
  "ticket-004": Ticket004HmrInvestigation,
  "ticket-005": Ticket005CreateNewAppFlow,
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

export default function ArchitecturePage() {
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
      <div className="flex-1 overflow-y-auto bg-[#121212]">
        <Suspense fallback={<DocLoader />}>
          <SelectedComponent />
        </Suspense>
      </div>

      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
