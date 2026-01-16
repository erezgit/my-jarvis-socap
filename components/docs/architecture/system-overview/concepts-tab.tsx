"use client";

import { FileCode, RefreshCw, Wrench } from "lucide-react";

export default function ConceptsTab() {
  return (
    <div className="space-y-6">
      {/* Static Apps Resource Model */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <FileCode className="w-6 h-6 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#58a6ff]">Static Apps Resource Model</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Each authenticated user is assigned a pre-deployed agent instance.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-2">User-Specific Agent</h4>
            <p className="text-xs text-[#6e7681]">
              Each user assigned to a specific Fly.io app via user_instances database lookup
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Direct HTTP Communication</h4>
            <p className="text-xs text-[#6e7681]">
              JWT-authenticated requests via static proxy to user&apos;s assigned agent
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Dynamic Routing</h4>
            <p className="text-xs text-[#6e7681]">
              Agent URL determined from fly_app_url field in user&apos;s database record
            </p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Persistent Agent State</h4>
            <p className="text-xs text-[#6e7681]">
              Agent maintains session context across requests with volume-backed storage
            </p>
          </div>
        </div>
      </section>

      {/* Data Flow Strategy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <RefreshCw className="w-6 h-6 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">Data Flow Strategy</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Agent-first architecture maintains data consistency.
        </p>
        <div className="space-y-3">
          {[
            { label: "Agent File System", desc: "Single source of truth for user project files", color: "#58a6ff" },
            { label: "Database Records", desc: "User authentication and agent assignments only", color: "#3fb950" },
            { label: "Client Caching", desc: "TanStack Query provides responsive UI with stale-while-revalidate", color: "#a78bfa" },
            { label: "Direct Agent Communication", desc: "No complex machine orchestration needed", color: "#f0883e" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <div className="flex-1">
                <span className="text-sm text-[#e6edf3]">{item.label}</span>
                <span className="text-xs text-[#6e7681] ml-2">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Composio Integration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wrench className="w-6 h-6 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#a78bfa]">Composio Tool Router</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Universal app integration layer with 500+ apps via OAuth.
        </p>
        <div className="grid grid-cols-4 gap-3">
          {[
            "Tool Router architecture with ephemeral MCP sessions",
            "User isolation via Supabase UUID entities",
            "OAuth popup window authentication flows",
            "Dynamic session-based MCP URLs with auto lifecycle",
          ].map((feature, i) => (
            <div key={i} className="bg-[#1e1e1e] rounded-lg p-3 text-xs text-[#8b949e]">
              {feature}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
