"use client";

import { useState } from "react";
import {
  Server,
  Globe,
  Database,
  RefreshCw,
  Cloud,
  Users,
  BarChart3,
  Lock,
  ArrowRight,
  Terminal,
  Shield,
  Code,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import StaticTab from "./static-tab";
import DatabaseTab from "./database-tab";
import ProxyTab from "./proxy-tab";
import FlyTab from "./fly-tab";
import ProvisionTab from "./provision-tab";
import TokensTab from "./tokens-tab";
import SecurityTab from "./security-tab";

type ViewId = "overview" | "static" | "database" | "proxy" | "fly" | "provision" | "tokens" | "security";

// Core responsibilities - My Jarvis specific
export const coreResponsibilities = [
  {
    id: "auth",
    title: "Authentication",
    description: "JWT tokens with Supabase Auth integration for user sessions",
    icon: Shield,
    color: "#3fb950",
  },
  {
    id: "static",
    title: "Static Apps Service",
    description: "Database-driven routing to pre-deployed user agents",
    icon: Server,
    color: "#58a6ff",
  },
  {
    id: "proxy",
    title: "Static Proxy",
    description: "Direct URL forwarding with streaming and JWT injection",
    icon: RefreshCw,
    color: "#a78bfa",
  },
  {
    id: "fly",
    title: "Fly.io Client",
    description: "REST + GraphQL API client for machine provisioning",
    icon: Cloud,
    color: "#f0883e",
  },
  {
    id: "tokens",
    title: "Token Tracking",
    description: "Real-time usage extraction and cost persistence",
    icon: BarChart3,
    color: "#f85149",
  },
];

// Key file locations
export const fileLocations = [
  {
    name: "static-apps-service.ts",
    path: "/lib/machines/static-apps-service.ts",
    purpose: "User app lookup and JWT generation",
    color: "#58a6ff",
  },
  {
    name: "static-proxy.ts",
    path: "/lib/desktop/static-proxy.ts",
    purpose: "Direct URL routing to pre-deployed agents",
    color: "#a78bfa",
  },
  {
    name: "database-service.ts",
    path: "/app/lib/database/database-service.ts",
    purpose: "Unified database service with retry logic",
    color: "#3fb950",
  },
  {
    name: "fly/client.ts",
    path: "/lib/fly/client.ts",
    purpose: "Centralized Fly.io API client",
    color: "#f0883e",
  },
  {
    name: "provisioning.ts",
    path: "/lib/admin/provisioning.ts",
    purpose: "11-step user provisioning orchestration",
    color: "#f85149",
  },
  {
    name: "token-usage-service.ts",
    path: "/app/lib/token-tracking/token-usage-service.ts",
    purpose: "Streaming token extraction and persistence",
    color: "#a78bfa",
  },
];

export default function Backend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Server },
    { id: "static" as ViewId, label: "Static Apps", icon: Globe },
    { id: "database" as ViewId, label: "Database", icon: Database },
    { id: "proxy" as ViewId, label: "Proxy", icon: RefreshCw },
    { id: "fly" as ViewId, label: "Fly.io", icon: Cloud },
    { id: "provision" as ViewId, label: "Provisioning", icon: Users },
    { id: "tokens" as ViewId, label: "Tokens", icon: BarChart3 },
    { id: "security" as ViewId, label: "Security", icon: Lock },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "static":
        return <StaticTab />;
      case "database":
        return <DatabaseTab />;
      case "proxy":
        return <ProxyTab />;
      case "fly":
        return <FlyTab />;
      case "provision":
        return <ProvisionTab />;
      case "tokens":
        return <TokensTab />;
      case "security":
        return <SecurityTab />;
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
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Backend Architecture</h1>
              <p className="text-sm text-[#6e7681]">
                Next.js 15 API Routes with Static Apps proxy layer
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            my-jarvis-web + my-jarvis-agent
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Intelligent gateway between frontend and pre-deployed agents with
            authentication, routing, and streaming proxy capabilities&quot;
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
