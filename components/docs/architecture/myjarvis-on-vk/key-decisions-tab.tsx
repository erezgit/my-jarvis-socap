"use client";

import {
  Globe,
  Server,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { criticalDecisions } from "./data/key-decisions-data";

export default function KeyDecisionsTab() {
  return (
    <div className="space-y-6">
      {/* Decisions Grid */}
      <div className="space-y-4">
        {criticalDecisions.map((decision) => {
          const Icon = decision.icon;
          return (
            <section
              key={decision.title}
              className="bg-[#1e1e1e] rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: `${decision.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: decision.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: decision.color }}>
                    {decision.title}
                  </h3>
                  <p className="text-sm text-[#e6edf3] mb-4">{decision.description}</p>
                  <div className="space-y-2">
                    {decision.details.map((detail, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#8b949e]">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Deployment Architecture</h2>
        <div className="flex items-center justify-center gap-4 text-center">
          <div className="bg-[#3fb950]/10 rounded-lg p-4 w-32">
            <Globe className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950] font-medium">Vercel</div>
            <div className="text-xs text-[#6e7681]">React (static)</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <span className="text-xs text-[#6e7681]">HTTPS</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 w-32">
            <Users className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3]">Browser</div>
            <div className="text-xs text-[#6e7681]">User</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <span className="text-xs text-[#58a6ff]">WebSocket</span>
          </div>
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 w-32">
            <Server className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff] font-medium">Fly.io</div>
            <div className="text-xs text-[#6e7681]">Rust (sleeps)</div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] text-center mt-4">
          WebSockets bypass Vercel → connect directly to Fly.io
        </p>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Data Storage Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">VK Metadata</h3>
            <p className="text-xs text-[#8b949e] mb-2">Projects, tasks, sessions</p>
            <div className="text-xs text-[#6e7681]">→ Supabase Postgres</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Claude Memory</h3>
            <p className="text-xs text-[#8b949e] mb-2">Conversation history</p>
            <div className="text-xs text-[#6e7681]">→ Persistent Volume</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">User Content</h3>
            <p className="text-xs text-[#8b949e] mb-2">My Jarvis App files</p>
            <div className="text-xs text-[#6e7681]">→ Volume + Git backup</div>
          </div>
        </div>
      </section>
    </div>
  );
}
