"use client";

import { useState } from "react";
import { CheckCircle2, Rocket, Sparkles } from "lucide-react";

import Current from "@/components/docs/roadmap/current";
import Mvp from "@/components/docs/roadmap/mvp";
import Future from "@/components/docs/roadmap/future";

interface DocItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconColor: string;
  component: React.ReactNode;
}

const docs: DocItem[] = [
  {
    id: "current",
    title: "Current State",
    subtitle: "Shipped features",
    icon: <CheckCircle2 className="w-5 h-5" />,
    iconColor: "text-[#3fb950]",
    component: <Current />,
  },
  {
    id: "mvp",
    title: "MVP",
    subtitle: "Core features in progress",
    icon: <Rocket className="w-5 h-5" />,
    iconColor: "text-[#58a6ff]",
    component: <Mvp />,
  },
  {
    id: "future",
    title: "Future Vision",
    subtitle: "Long-term possibilities",
    icon: <Sparkles className="w-5 h-5" />,
    iconColor: "text-[#a78bfa]",
    component: <Future />,
  },
];

export default function RoadmapPage() {
  const [selectedDoc, setSelectedDoc] = useState<DocItem>(docs[0]);

  return (
    <div className="flex h-full">
      {/* Left Panel - Phase List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Roadmap</h1>
          <p className="text-sm text-[#6e7681] mt-1">Product development phases</p>
        </div>

        {/* Phase List */}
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
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center ${doc.iconColor}`}>
                  {doc.icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#e6edf3]">
                    {doc.title}
                  </div>
                  <div className="text-xs text-[#6e7681] mt-0.5">
                    {doc.subtitle}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel - Phase Details */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            {/* Phase Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-3 rounded-lg bg-[#252525] ${selectedDoc.iconColor}`}>
                {selectedDoc.icon}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#60a5fa]">
                  {selectedDoc.title}
                </h1>
                <span className="text-sm text-[#6e7681]">{selectedDoc.subtitle}</span>
              </div>
            </div>

            {/* Content */}
            {selectedDoc.component}
          </div>
        </div>
      </div>
    </div>
  );
}
