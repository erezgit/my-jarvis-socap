"use client";

import { useState } from "react";
import {
  Layers,
  Shield,
  Users,
  Key,
  Database,
  Workflow,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import RlsTab from "./rls-tab";
import AuthTab from "./auth-tab";
import MultiTenantTab from "./multi-tenant-tab";
import MigrationsTab from "./migrations-tab";
import BestPracticesTab from "./best-practices-tab";

type ViewId =
  | "overview"
  | "rls"
  | "auth"
  | "multi-tenant"
  | "migrations"
  | "best-practices";

export default function SupabaseBestPractices() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "rls" as ViewId, label: "Row Level Security", icon: Shield },
    { id: "auth" as ViewId, label: "Authentication", icon: Key },
    { id: "multi-tenant" as ViewId, label: "Multi-Tenant", icon: Users },
    { id: "migrations" as ViewId, label: "Migrations", icon: Database },
    { id: "best-practices" as ViewId, label: "Best Practices", icon: Workflow },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "rls":
        return <RlsTab />;
      case "auth":
        return <AuthTab />;
      case "multi-tenant":
        return <MultiTenantTab />;
      case "migrations":
        return <MigrationsTab />;
      case "best-practices":
        return <BestPracticesTab />;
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
            <div className="p-3 rounded-lg bg-[#3ecf8e]/20 text-[#3ecf8e]">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Supabase Best Practices</h1>
              <p className="text-sm text-[#6e7681]">Authentication, RLS, and multi-tenant patterns for My Jarvis</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Postgres + Auth + RLS
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#3ecf8e]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#3ecf8e] italic font-medium">
            &quot;Security at the database level - RLS policies enforce ownership, not application logic&quot;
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
