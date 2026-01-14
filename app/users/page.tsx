"use client";

import { useState } from "react";
import { Users, BarChart3, Settings } from "lucide-react";

// Import document components
import Analytics from "@/components/docs/users/analytics";
import Management from "@/components/docs/users/management";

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

export default function UsersPage() {
  const [selectedDoc, setSelectedDoc] = useState("analytics");
  const SelectedComponent = componentMap[selectedDoc];

  return (
    <div className="h-full flex">
      {/* Left Sidebar */}
      <div className="w-64 flex-shrink-0 bg-[#0d1117] border-r border-[#333] p-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#333]">
          <div className="p-2 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Users</h1>
            <p className="text-xs text-[#6e7681]">Analytics & management</p>
          </div>
        </div>

        {/* Document List */}
        <div className="space-y-1">
          {documents.map((doc) => {
            const Icon = doc.icon;
            const isSelected = selectedDoc === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc.id)}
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
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#0d1117]">
        <SelectedComponent />
      </div>
    </div>
  );
}
