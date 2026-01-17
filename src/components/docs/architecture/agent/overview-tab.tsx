"use client";

import { Bot, Server, Database, Cpu, Globe, ArrowRight } from "lucide-react";
import { coreResponsibilities, fileLocations } from "./index";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Agent Domain Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">My Jarvis Agent Domain</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Pre-deployed Express/Hono servers on Fly.io as static apps. Each user is assigned to a specific agent
          via the <code className="text-[#a78bfa] bg-[#252525] px-1 rounded">user_instances</code> table.
          Agents provide dedicated AI processing through Claude Agent SDK integration, streaming NDJSON responses,
          and JWT-based authentication middleware.
        </p>

        <div className="grid grid-cols-7 gap-3">
          {coreResponsibilities.map((resp) => {
            const Icon = resp.icon;
            return (
              <div
                key={resp.id}
                className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 text-center"
                style={{ borderColor: resp.color }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                  style={{ backgroundColor: `${resp.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: resp.color }} />
                </div>
                <h3 className="text-xs font-medium text-[#e6edf3] mb-1">{resp.title}</h3>
                <p className="text-xs text-[#6e7681] leading-tight">{resp.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* High-Level Architecture Flow - Static Apps */}
      <section className="bg-[#1e1e1e] rounded-xl p-8">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Static Apps Architecture Flow</h2>

        <div className="flex items-center justify-center gap-3">
          {/* Frontend */}
          <div className="bg-[#252525] rounded-lg p-3 text-center w-24">
            <Globe className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
            <div className="text-xs text-[#e6edf3]">Frontend</div>
            <div className="text-xs text-[#6e7681]">Next.js</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          {/* Next.js Proxy */}
          <div className="bg-[#58a6ff]/10 rounded-lg p-3 text-center w-24">
            <Server className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
            <div className="text-xs text-[#58a6ff]">Proxy</div>
            <div className="text-xs text-[#6e7681]">JWT Auth</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          {/* Database Lookup */}
          <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center w-24">
            <Database className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
            <div className="text-xs text-[#f0883e]">DB Lookup</div>
            <div className="text-xs text-[#6e7681]">user_instances</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          {/* User Agent */}
          <div className="bg-[#a78bfa]/10 rounded-lg p-3 text-center w-24">
            <Bot className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
            <div className="text-xs text-[#a78bfa]">User Agent</div>
            <div className="text-xs text-[#6e7681]">Fly.io App</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          {/* Claude SDK */}
          <div className="bg-[#3fb950]/10 rounded-lg p-3 text-center w-24">
            <Cpu className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
            <div className="text-xs text-[#3fb950]">Claude SDK</div>
            <div className="text-xs text-[#6e7681]">AI Processing</div>
          </div>
        </div>

        {/* Architecture Note */}
        <div className="mt-6 bg-[#1e1e1e] rounded-lg p-4 text-center">
          <p className="text-xs text-[#8b949e]">
            <span className="text-[#a78bfa] font-medium">No Dynamic Infrastructure</span> - Database-driven routing to pre-deployed agents.
            Each user&apos;s <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">fly_app_url</code> from user_instances table.
          </p>
        </div>
      </section>

      {/* File Locations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key File Locations</h2>
        <div className="grid grid-cols-2 gap-3">
          {fileLocations.map((loc) => (
            <div
              key={loc.path}
              className="bg-[#252525] rounded-lg p-3 border-l-2"
              style={{ borderColor: loc.color }}
            >
              <code className="text-xs font-mono" style={{ color: loc.color }}>{loc.path}</code>
              <p className="text-xs text-[#6e7681] mt-1">{loc.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
