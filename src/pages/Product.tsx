import { useState } from "react";
import { lazy, Suspense } from "react";
import { Package, FileText, Target, Brain, Briefcase, Cpu, Map, GitBranch } from "lucide-react";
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
const ProjectOverview = lazy(() => import("../components/docs/product/project-overview"));
const Methodology = lazy(() => import("../components/docs/product/methodology"));
const CoIntelligence = lazy(() => import("../components/docs/product/co-intelligence"));
const AgentJourneys = lazy(() => import("../components/docs/product/agent-journeys"));
const UseCases = lazy(() => import("../components/docs/product/use-cases"));
const QuantumMachine = lazy(() => import("../components/docs/product/quantum-machine"));
const Roadmap = lazy(() => import("../components/docs/product/roadmap"));
// Document definitions
const documents = [
  { id: "project-overview", title: "Project Overview", icon: FileText, color: "#58a6ff" },
  { id: "methodology", title: "Methodology", icon: Target, color: "#3fb950" },
  { id: "co-intelligence", title: "Co-Intelligence", icon: Brain, color: "#a78bfa" },
  { id: "agent-journeys", title: "Agent Journeys", icon: GitBranch, color: "#58a6ff" },
  { id: "use-cases", title: "Use Cases", icon: Briefcase, color: "#f0883e" },
  { id: "quantum-machine", title: "Quantum Machine", icon: Cpu, color: "#f778ba" },
  { id: "roadmap", title: "Roadmap", icon: Map, color: "#58a6ff" },
];
// Component map
const componentMap: Record<string, React.ComponentType> = {
  "project-overview": ProjectOverview,
  "methodology": Methodology,
  "co-intelligence": CoIntelligence,
  "agent-journeys": AgentJourneys,
  "use-cases": UseCases,
  "quantum-machine": QuantumMachine,
  "roadmap": Roadmap,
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
export default function ProductPage() {
  const [selectedDoc, setSelectedDoc] = useState("project-overview");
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
          <div className="p-2 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Product</h1>
            <p className="text-xs text-[#6e7681]">Vision & strategy</p>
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
