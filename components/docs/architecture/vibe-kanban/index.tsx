"use client";

import { useState } from "react";
import {
  Server,
  FolderTree,
  Cpu,
  Globe,
  Database,
  History,
  Bell,
  Bot,
  Play,
  Wrench,
  Box,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import StructureTab from "./structure-tab";
import TechnologyTab from "./technology-tab";
import ApiTab from "./api-tab";
import DatabaseTab from "./database-tab";
import ChatStorageTab from "./chat-storage-tab";
import NotificationsTab from "./notifications-tab";
import ExecutorsTab from "./executors-tab";
import BuildingTab from "./building-tab";
import ModificationsTab from "./modifications-tab";

type ViewId =
  | "overview"
  | "structure"
  | "technology"
  | "api"
  | "database"
  | "chat-storage"
  | "notifications"
  | "executors"
  | "building"
  | "modifications";

export default function VibeKanban() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Server },
    { id: "structure" as ViewId, label: "Structure", icon: FolderTree },
    { id: "technology" as ViewId, label: "Technology", icon: Cpu },
    { id: "api" as ViewId, label: "REST API", icon: Globe },
    { id: "database" as ViewId, label: "Database", icon: Database },
    { id: "chat-storage" as ViewId, label: "Chat Storage", icon: History },
    { id: "notifications" as ViewId, label: "Notifications", icon: Bell },
    { id: "executors" as ViewId, label: "Executors", icon: Bot },
    { id: "building" as ViewId, label: "Building", icon: Play },
    { id: "modifications" as ViewId, label: "Modifications", icon: Wrench },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "structure":
        return <StructureTab />;
      case "technology":
        return <TechnologyTab />;
      case "api":
        return <ApiTab />;
      case "database":
        return <DatabaseTab />;
      case "chat-storage":
        return <ChatStorageTab />;
      case "notifications":
        return <NotificationsTab />;
      case "executors":
        return <ExecutorsTab />;
      case "building":
        return <BuildingTab />;
      case "modifications":
        return <ModificationsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f0883e]/20 text-[#f0883e]">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Vibe Kanban Architecture</h1>
              <p className="text-sm text-[#6e7681]">AI-powered task management and agent orchestration system</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Rust + React + SQLite
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#f0883e]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#f0883e] italic font-medium">
            &quot;Orchestrating AI coding agents through a visual kanban interface&quot;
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

        {/* Tab Content */}
        {renderTab()}
      </div>
    </div>
  );
}
