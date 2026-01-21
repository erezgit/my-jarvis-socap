"use client";

import { useState } from "react";
import { Brain, Layers, Database, Zap, History, Target } from "lucide-react";
import MemoryArchitectureDiagram from "./memory-architecture-diagram";
import NarrativeTab from "./narrative-tab";
import StructureTab from "./structure-tab";
import ReferenceTab from "./reference-tab";

const tabs = [
  { id: "architecture", label: "Architecture", icon: Layers },
  { id: "narrative", label: "Narrative", icon: History },
  { id: "structure", label: "Structure", icon: Zap },
  { id: "reference", label: "Reference", icon: Database },
];

export default function MemoryHub() {
  const [activeTab, setActiveTab] = useState("architecture");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-[#f472b6]/20 text-[#f472b6]">
            <Brain className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[#e6edf3]">Memory</h1>
        </div>
        <p className="text-[#8b949e]">
          Jarvis's consciousness - stories, structures, and facts that persist across sessions
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 border-b border-[#333] pb-4 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                isActive
                  ? "bg-[#f472b6]/20 text-[#f472b6] border border-[#f472b6]/30"
                  : "text-[#8b949e] hover:bg-[#252525] hover:text-[#e6edf3]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "architecture" && <MemoryArchitectureDiagram />}
        {activeTab === "narrative" && <NarrativeTab />}
        {activeTab === "structure" && <StructureTab />}
        {activeTab === "reference" && <ReferenceTab />}
      </div>
    </div>
  );
}
