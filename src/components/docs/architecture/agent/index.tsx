"use client";

import { useState } from "react";
import {
  Bot,
  Server,
  Cpu,
  Volume2,
  Network,
  Wrench,
  HardDrive,
  Container,
  Cloud,
  Shield,
  FolderOpen,
  LayoutTemplate,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import ServerTab from "./server-tab";
import ClaudeSdkTab from "./claude-sdk-tab";
import VoiceTab from "./voice-tab";
import ComposioTab from "./composio-tab";
import McpTab from "./mcp-tab";
import StorageTab from "./storage-tab";
import LifecycleTab from "./lifecycle-tab";
import DeploymentTab from "./deployment-tab";
import TemplateTab from "./template-tab";

type ViewId = "overview" | "server" | "claude-sdk" | "voice" | "composio" | "mcp" | "storage" | "lifecycle" | "deployment" | "template";

// 7 Core responsibilities for the agent domain - My Jarvis specific
export const coreResponsibilities = [
  {
    id: "claude-sdk",
    title: "Claude Agent SDK",
    description: "Direct integration with Anthropic's Agent SDK for AI processing",
    icon: Bot,
    color: "#a78bfa",
  },
  {
    id: "auth-middleware",
    title: "Auth Middleware",
    description: "JWT token validation and session context management",
    icon: Shield,
    color: "#f0883e",
  },
  {
    id: "streaming",
    title: "Streaming NDJSON",
    description: "Real-time AI output with streaming responses",
    icon: Network,
    color: "#58a6ff",
  },
  {
    id: "voice",
    title: "Auto Voice Gen",
    description: "Backend-first voice for ALL assistant messages",
    icon: Volume2,
    color: "#3fb950",
  },
  {
    id: "composio",
    title: "Composio Router",
    description: "Dynamic MCP sessions for 500+ app integrations",
    icon: Network,
    color: "#d2a8ff",
  },
  {
    id: "file-ops",
    title: "File Operations",
    description: "Direct manipulation of workspace files",
    icon: FolderOpen,
    color: "#79c0ff",
  },
  {
    id: "hono-server",
    title: "Express/Hono",
    description: "HTTP server handling API routes and proxy",
    icon: Server,
    color: "#f85149",
  },
];

// File locations for agent codebase (relative to my-jarvis-agent/)
export const fileLocations = [
  { path: "lib/claude-webui-server/", desc: "Main server code", color: "#58a6ff" },
  { path: "lib/claude-webui-server/middleware/auth.ts", desc: "JWT validation middleware", color: "#3fb950" },
  { path: "lib/claude-webui-server/handlers/chat.ts", desc: "Chat request handling", color: "#a78bfa" },
  { path: "lib/claude-webui-server/cli/validation.ts", desc: "Claude CLI detection", color: "#f0883e" },
  { path: "lib/claude-webui-server/app.ts", desc: "Hono app configuration", color: "#d2a8ff" },
  { path: "lib/claude-webui-server/middleware/keepalive.ts", desc: "Activity monitoring", color: "#79c0ff" },
  { path: "lib/claude-webui-server/utils/voiceGenerator.ts", desc: "OpenAI TTS integration", color: "#3fb950" },
];

export default function Agent() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Bot },
    { id: "server" as ViewId, label: "Server", icon: Server },
    { id: "claude-sdk" as ViewId, label: "Claude SDK", icon: Cpu },
    { id: "voice" as ViewId, label: "Voice", icon: Volume2 },
    { id: "composio" as ViewId, label: "Composio", icon: Network },
    { id: "mcp" as ViewId, label: "MCP Tools", icon: Wrench },
    { id: "storage" as ViewId, label: "Storage", icon: HardDrive },
    { id: "lifecycle" as ViewId, label: "Lifecycle", icon: Container },
    { id: "deployment" as ViewId, label: "Deployment", icon: Cloud },
    { id: "template" as ViewId, label: "Template", icon: LayoutTemplate },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "server":
        return <ServerTab />;
      case "claude-sdk":
        return <ClaudeSdkTab />;
      case "voice":
        return <VoiceTab />;
      case "composio":
        return <ComposioTab />;
      case "mcp":
        return <McpTab />;
      case "storage":
        return <StorageTab />;
      case "lifecycle":
        return <LifecycleTab />;
      case "deployment":
        return <DeploymentTab />;
      case "template":
        return <TemplateTab />;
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
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">AI Agent Architecture</h1>
              <p className="text-sm text-[#6e7681]">My Jarvis Agent - Pre-deployed Fly.io Static Apps</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Express/Hono + Claude Agent SDK
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Pre-deployed agents with JWT auth, streaming NDJSON, backend-first voice, and database-driven routing&quot;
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

        {/* Render active tab */}
        {renderTab()}
      </div>
    </div>
  );
}
