"use client";

import { Server, Shield, Database, Cloud, Terminal, ArrowRight, Code, RefreshCw, BarChart3 } from "lucide-react";
import { coreResponsibilities, fileLocations } from "./index";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Backend Domain Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Responsibilities</h2>

        <div className="grid grid-cols-5 gap-4">
          {coreResponsibilities.map((resp) => {
            const Icon = resp.icon;
            return (
              <div
                key={resp.id}
                className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 text-center"
                style={{ borderColor: resp.color }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${resp.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: resp.color }} />
                </div>
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{resp.title}</h3>
                <p className="text-xs text-[#6e7681]">{resp.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-8">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
          Static Apps Proxy Architecture
        </h2>

        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
            <Terminal className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3]">Frontend</div>
            <div className="text-xs text-[#6e7681]">Browser</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-32">
            <Server className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">API Routes</div>
            <div className="text-xs text-[#6e7681]">Next.js</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-32">
            <Shield className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Supabase Auth</div>
            <div className="text-xs text-[#6e7681]">JWT</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-36">
            <Database className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">Static Apps Service</div>
            <div className="text-xs text-[#6e7681]">DB Lookup</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-32">
            <Cloud className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e]">Pre-Deployed</div>
            <div className="text-xs text-[#6e7681]">Agent</div>
          </div>
        </div>

        {/* Return flow */}
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-[#6e7681]">
          <span>Response Stream</span>
          <span>←</span>
          <span>Transform</span>
          <span>←</span>
          <span>Token Tracking</span>
          <span>←</span>
          <span>NDJSON</span>
          <span>←</span>
          <span>Agent Response</span>
        </div>
      </section>

      {/* Key File Locations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key File Locations</h2>
        <div className="grid grid-cols-2 gap-3">
          {fileLocations.map((file) => (
            <div
              key={file.name}
              className="bg-[#1e1e1e] rounded-lg p-4 border-l-2"
              style={{ borderColor: file.color }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Code className="w-4 h-4" style={{ color: file.color }} />
                <span className="text-sm font-medium text-[#e6edf3]">{file.name}</span>
              </div>
              <p className="text-xs font-mono text-[#6e7681] mb-1">{file.path}</p>
              <p className="text-xs text-[#8b949e]">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
