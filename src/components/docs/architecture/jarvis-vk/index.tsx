import { useState } from "react";
import {
  Server,
  Globe,
  Cpu,
  FileText,
  GitBranch,
} from "lucide-react";
import SystemOverviewTab from "./system-overview-tab";
import WebArchitectureTab from "./web-architecture-tab";
import AgentArchitectureTab from "./agent-architecture-tab";
import ImplementationLogTab from "./implementation-log-tab";
import WorktreesTab from "./worktrees-tab";

type ViewId = "system-overview" | "web-architecture" | "agent-architecture" | "worktrees" | "implementation-log";

export default function JarvisVKArchitecture() {
  const [activeView, setActiveView] = useState<ViewId>("system-overview");

  const views = [
    { id: "system-overview" as ViewId, label: "System Overview", icon: Server },
    { id: "web-architecture" as ViewId, label: "Web Architecture", icon: Globe },
    { id: "agent-architecture" as ViewId, label: "Agent Architecture", icon: Cpu },
    { id: "worktrees" as ViewId, label: "Worktrees", icon: GitBranch },
    { id: "implementation-log" as ViewId, label: "Implementation Log", icon: FileText },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "system-overview": return <SystemOverviewTab />;
      case "web-architecture": return <WebArchitectureTab />;
      case "agent-architecture": return <AgentArchitectureTab />;
      case "worktrees": return <WorktreesTab />;
      case "implementation-log": return <ImplementationLogTab />;
      default: return <SystemOverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Jarvis VK Architecture</h1>
              <p className="text-sm text-[#6e7681]">Vibe Kanban Deployment Architecture</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Vercel + Fly.io
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f0883e]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f0883e] italic font-medium">
            &quot;Distributed architecture: Vercel frontend + Fly.io backend with SQLite persistence&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit flex-wrap">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {renderTab()}
      </div>
    </div>
  );
}
