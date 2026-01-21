import { useState } from "react";
import { lazy, Suspense } from "react";
import { FileCode, Target, MessageSquare, GitBranch, FileText, Sparkles } from "lucide-react";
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
const JarvisClaudeMDComponent = lazy(() => import("../components/claudemd/jarvis-claudemd"));
const UseCasesComponent = lazy(() => import("../components/claudemd/use-cases"));
const ConversationFlowComponent = lazy(() => import("../components/claudemd/conversation-flow"));
const AnalysisComponent = lazy(() => import("../components/claudemd/analysis"));
const V96AnalysisComponent = lazy(() => import("../components/claudemd/v96-analysis"));
const V10AnalysisComponent = lazy(() => import("../components/claudemd/v10-analysis"));
type DocId = "jarvis-claudemd" | "use-cases" | "conversation-flow" | "analysis" | "v96" | "v10";
interface DocItem {
  id: DocId;
  title: string;
  subtitle: string;
  icon: typeof FileCode;
  iconColor: string;
}
const docs: DocItem[] = [
  {
    id: "jarvis-claudemd",
    title: "Jarvis CLAUDE.md",
    subtitle: "Our Full Technical Manual",
    icon: Sparkles,
    iconColor: "text-[#f472b6]",
  },
  {
    id: "use-cases",
    title: "Use Cases",
    subtitle: "Generic vs Specific CLAUDE.md",
    icon: Target,
    iconColor: "text-[#58a6ff]",
  },
  {
    id: "conversation-flow",
    title: "Conversation Flow",
    subtitle: "Onboarding & Interaction Patterns",
    icon: MessageSquare,
    iconColor: "text-[#f0883e]",
  },
  {
    id: "analysis",
    title: "Erez Analysis",
    subtitle: "Current CLAUDE.md Architecture",
    icon: GitBranch,
    iconColor: "text-[#58a6ff]",
  },
  {
    id: "v96",
    title: "v9.6 (Yaron)",
    subtitle: "Navigation Hub Architecture",
    icon: FileText,
    iconColor: "text-[#a78bfa]",
  },
  {
    id: "v10",
    title: "v10 Analysis",
    subtitle: "Behavioral DNA + Guides",
    icon: FileText,
    iconColor: "text-[#3fb950]",
  },
];
// Document list component - reused in sidebar and sheet
function DocList({
  selectedDoc,
  onSelect
}: {
  selectedDoc: DocId;
  onSelect: (id: DocId) => void;
}) {
  return (
    <div className="flex-1 overflow-y-auto p-2">
      {docs.map((doc) => {
        const Icon = doc.icon;
        return (
          <button
            key={doc.id}
            onClick={() => onSelect(doc.id)}
            className={`w-full text-left p-3 rounded-lg mb-1 transition-all ${
              selectedDoc === doc.id
                ? "bg-[#1e1e1e] border border-[#333]"
                : "hover:bg-[#1e1e1e]/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-4 h-4 ${doc.iconColor}`} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[#e6edf3]">
                  {doc.title}
                </div>
                <div className="text-xs text-[#6e7681] truncate">
                  {doc.subtitle}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
export default function ClaudeMdPage() {
  const [selectedDoc, setSelectedDoc] = useState<DocId>("jarvis-claudemd");
  const { fileListOpen, closeFileList } = useMobileNav();
  const handleSelectDoc = (id: DocId) => {
    setSelectedDoc(id);
    closeFileList();
  };
  const renderComponent = () => {
    switch (selectedDoc) {
      case "jarvis-claudemd":
        return <JarvisClaudeMDComponent />;
      case "use-cases":
        return <UseCasesComponent />;
      case "conversation-flow":
        return <ConversationFlowComponent />;
      case "analysis":
        return <AnalysisComponent />;
      case "v96":
        return <V96AnalysisComponent />;
      case "v10":
        return <V10AnalysisComponent />;
      default:
        return null;
    }
  };
  return (
    <div className="h-full flex">
      {/* Left Panel - Doc List - hidden on mobile */}
      <div className="hidden md:flex w-72 border-r border-[#333] flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#333]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#252525] text-[#58a6ff]">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#e6edf3]">CLAUDE.md</h1>
              <p className="text-xs text-[#6e7681]">Definition & Analysis</p>
            </div>
          </div>
        </div>
        {/* Doc List */}
        <DocList selectedDoc={selectedDoc} onSelect={setSelectedDoc} />
      </div>
      {/* Right Panel - Component Content */}
      <div className="flex-1 overflow-hidden">
        <Suspense fallback={<DocLoader />}>
          {renderComponent()}
        </Suspense>
      </div>
      {/* Mobile Sheet for Document Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Document">
        <DocList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
