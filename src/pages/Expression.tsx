import { useState } from "react";
import { lazy, Suspense } from "react";
import { Sparkles, Users, Brain, Palette, Play, Video } from "lucide-react";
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

// Lazy load document components
const OrchestraTab = lazy(() => import("../components/docs/expression/orchestra-tab"));
const KnowledgeTab = lazy(() => import("../components/docs/expression/knowledge-tab"));
const ModalitiesTab = lazy(() => import("../components/docs/expression/modalities-tab"));
const PlaygroundTab = lazy(() => import("../components/docs/expression/playground-tab"));
const RemotionTab = lazy(() => import("../components/docs/expression/remotion-tab"));

// Document definitions - Three dimensions of Jarvis expression
const documents = [
  {
    id: "orchestra",
    title: "Orchestra",
    subtitle: "Multi-Agent Visual Experience",
    icon: Users,
    color: "#f59e0b"
  },
  {
    id: "knowledge",
    title: "Knowledge",
    subtitle: "Rich Visual Communication",
    icon: Brain,
    color: "#3fb950"
  },
  {
    id: "modalities",
    title: "Modalities",
    subtitle: "Images, Video, 3D Avatars",
    icon: Palette,
    color: "#a78bfa"
  },
  {
    id: "playground",
    title: "Playground",
    subtitle: "Test the Orb Live",
    icon: Play,
    color: "#58a6ff"
  },
  {
    id: "remotion",
    title: "Remotion",
    subtitle: "Programmatic Video Creation",
    icon: Video,
    color: "#ec4899"
  },
];

// Component map
const componentMap: Record<string, React.ComponentType> = {
  "orchestra": OrchestraTab,
  "knowledge": KnowledgeTab,
  "modalities": ModalitiesTab,
  "playground": PlaygroundTab,
  "remotion": RemotionTab,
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
            <div>
              <span
                className={`text-sm block ${
                  isSelected ? "text-[#e6edf3] font-medium" : "text-[#8b949e]"
                }`}
              >
                {doc.title}
              </span>
              <span className="text-xs text-[#6e7681]">{doc.subtitle}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default function ExpressionPage() {
  const [selectedDoc, setSelectedDoc] = useState("orchestra");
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
          <div className="p-2 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Expression</h1>
            <p className="text-xs text-[#6e7681]">How Jarvis communicates</p>
          </div>
        </div>

        {/* Vision Statement */}
        <div className="px-4 pb-4">
          <p className="text-xs text-[#8b949e] italic">
            "Three dimensions of evolution: orchestrating visual experiences,
            enriching knowledge display, and expanding into new modalities."
          </p>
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
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Dimension">
        <DocumentList selectedDoc={selectedDoc} onSelect={handleSelectDoc} />
      </MobileSheet>
    </div>
  );
}
