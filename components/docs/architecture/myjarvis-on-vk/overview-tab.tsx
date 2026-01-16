"use client";

import {
  Users,
  Layout,
  Shield,
  Cloud,
  Bot,
  ArrowRight,
} from "lucide-react";
import { coreConceptPoints } from "./data/overview-data";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Core Concepts */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Concepts</h2>
        <div className="grid grid-cols-5 gap-4">
          {coreConceptPoints.map((point) => {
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

      {/* High-Level Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
            <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3]">Users</div>
            <div className="text-xs text-[#6e7681]">Browser</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center w-28">
            <Layout className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Vercel</div>
            <div className="text-xs text-[#6e7681]">React SPA</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-28">
            <Shield className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">Supabase</div>
            <div className="text-xs text-[#6e7681]">Auth</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-28">
            <Cloud className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e]">Fly.io</div>
            <div className="text-xs text-[#6e7681]">Rust + Axum</div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#6e7681]" />
          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-28">
            <Bot className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">Agents</div>
            <div className="text-xs text-[#6e7681]">Claude/Codex</div>
          </div>
        </div>
      </section>

      {/* The Equation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">The Formula</h2>
        <div className="flex items-center justify-center gap-4 text-lg">
          <span className="bg-[#f0883e]/10 text-[#f0883e] px-4 py-2 rounded-lg font-mono">Vibe Kanban</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#58a6ff]/10 text-[#58a6ff] px-4 py-2 rounded-lg font-mono">Chat UI</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#a78bfa]/10 text-[#a78bfa] px-4 py-2 rounded-lg font-mono">React Preview</span>
          <span className="text-[#6e7681]">+</span>
          <span className="bg-[#3fb950]/10 text-[#3fb950] px-4 py-2 rounded-lg font-mono">Multi-Tenant</span>
          <span className="text-[#6e7681]">=</span>
          <span className="bg-[#f85149]/10 text-[#f85149] px-4 py-2 rounded-lg font-mono font-bold">My Jarvis</span>
        </div>
      </section>
    </div>
  );
}
