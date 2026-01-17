"use client";

import { useState } from "react";
import {
  Layout,
  Layers,
  Database,
  Radio,
  Users,
  Smartphone,
  Zap,
  Shield,
} from "lucide-react";
import OverviewTab from "./overview-tab";
import ComponentsTab from "./components-tab";
import StateTab from "./state-tab";
import StreamingTab from "./streaming-tab";
import AdminTab from "./admin-tab";
import ResponsiveTab from "./responsive-tab";
import PerformanceTab from "./performance-tab";
import SecurityTab from "./security-tab";

type ViewId =
  | "overview"
  | "components"
  | "state"
  | "streaming"
  | "admin"
  | "responsive"
  | "performance"
  | "security";

export default function Frontend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layout },
    { id: "components" as ViewId, label: "Components", icon: Layers },
    { id: "state" as ViewId, label: "State", icon: Database },
    { id: "streaming" as ViewId, label: "Streaming", icon: Radio },
    { id: "admin" as ViewId, label: "Admin", icon: Users },
    { id: "responsive" as ViewId, label: "Responsive", icon: Smartphone },
    { id: "performance" as ViewId, label: "Performance", icon: Zap },
    { id: "security" as ViewId, label: "Security", icon: Shield },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview": return <OverviewTab />;
      case "components": return <ComponentsTab />;
      case "state": return <StateTab />;
      case "streaming": return <StreamingTab />;
      case "admin": return <AdminTab />;
      case "responsive": return <ResponsiveTab />;
      case "performance": return <PerformanceTab />;
      case "security": return <SecurityTab />;
      default: return <OverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Layout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">
                Frontend Architecture
              </h1>
              <p className="text-sm text-[#6e7681]">
                Next.js 15 + React 19 with responsive layout and real-time streaming
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            my-jarvis-web
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Professional development environment interface with real-time AI streaming
            and unified text + voice message components&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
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
