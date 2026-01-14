"use client";

import { useState } from "react";
import { BookOpen, Map, Brain, FileText, Lightbulb, Atom } from "lucide-react";

import Methodology from "@/components/docs/product/methodology";
import Roadmap from "@/components/docs/product/roadmap";
import CoIntelligence from "@/components/docs/product/co-intelligence";
import ProjectOverview from "@/components/docs/product/project-overview";
import UseCases from "@/components/docs/product/use-cases";
import QuantumMachine from "@/components/docs/product/quantum-machine";

interface DocItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  component: React.ReactNode;
}

const docs: DocItem[] = [
  {
    id: "methodology",
    title: "Methodology",
    subtitle: "Jarvis Methodology Framework",
    icon: <BookOpen className="w-4 h-4" />,
    component: <Methodology />,
  },
  {
    id: "roadmap",
    title: "Roadmap",
    subtitle: "Product requirements & phases",
    icon: <Map className="w-4 h-4" />,
    component: <Roadmap />,
  },
  {
    id: "co-intelligence",
    title: "Co-Intelligence",
    subtitle: "Voice-first philosophy",
    icon: <Brain className="w-4 h-4" />,
    component: <CoIntelligence />,
  },
  {
    id: "project-overview",
    title: "Project Overview",
    subtitle: "What is My Jarvis Desktop?",
    icon: <FileText className="w-4 h-4" />,
    component: <ProjectOverview />,
  },
  {
    id: "use-cases",
    title: "Use Cases",
    subtitle: "Real problems we solve",
    icon: <Lightbulb className="w-4 h-4" />,
    component: <UseCases />,
  },
  {
    id: "quantum-machine",
    title: "Quantum Machine",
    subtitle: "Enterprise application",
    icon: <Atom className="w-4 h-4" />,
    component: <QuantumMachine />,
  },
];

export default function ProductPage() {
  const [selectedDoc, setSelectedDoc] = useState<DocItem>(docs[0]);

  return (
    <div className="flex h-full">
      {/* Left Panel - Doc List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Product</h1>
          <p className="text-sm text-[#6e7681] mt-1">Vision, Strategy & Documentation</p>
        </div>

        {/* Doc List */}
        <div className="flex-1 overflow-y-auto">
          {docs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                selectedDoc.id === doc.id
                  ? "bg-[#252525]"
                  : "hover:bg-[#1e1e1e]"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center mt-1 ${
                  selectedDoc.id === doc.id
                    ? "text-[#58a6ff]"
                    : "text-[#6e7681]"
                }`}>
                  {doc.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#e6edf3] truncate">
                    {doc.title}
                  </div>
                  <div className="text-xs text-[#6e7681] mt-0.5 truncate">
                    {doc.subtitle}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel - Doc Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            {selectedDoc.component}
          </div>
        </div>
      </div>
    </div>
  );
}
