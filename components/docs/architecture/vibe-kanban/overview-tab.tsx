"use client";

import {
  Server,
  Database,
  Layout,
  Bot,
  Users,
  ArrowRight,
} from "lucide-react";
import { systemOverviewPoints, repoLocations } from "./data";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* System Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">System Overview</h2>

        <div className="grid grid-cols-5 gap-4">
          {systemOverviewPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 text-center"
                style={{ borderColor: point.color }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${point.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: point.color }} />
                </div>
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{point.title}</h3>
                <p className="text-xs text-[#6e7681]">{point.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Repository Location */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Repository Location</h2>
        <div className="grid grid-cols-3 gap-4">
          {repoLocations.map((repo) => {
            const Icon = repo.icon;
            return (
              <div
                key={repo.name}
                className="bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                style={{ borderColor: repo.color }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5" style={{ color: repo.color }} />
                  <h3 className="text-sm font-medium" style={{ color: repo.color }}>
                    {repo.name}
                  </h3>
                </div>
                <code className="text-xs text-[#8b949e] font-mono block mb-2">{repo.path}</code>
                <p className="text-xs text-[#6e7681]">{repo.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>

        <div className="flex items-center justify-center gap-6">
          <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
            <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3]">Users</div>
            <div className="text-xs text-[#6e7681]">Browser</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-28">
            <Layout className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Frontend</div>
            <div className="text-xs text-[#6e7681]">React + Vite</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-28">
            <Server className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e]">API Server</div>
            <div className="text-xs text-[#6e7681]">Rust + Axum</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-28">
            <Database className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">SQLite</div>
            <div className="text-xs text-[#6e7681]">Database</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-28">
            <Bot className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">AI Agents</div>
            <div className="text-xs text-[#6e7681]">MCP Protocol</div>
          </div>
        </div>
      </section>
    </div>
  );
}
