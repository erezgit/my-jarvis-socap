"use client";

import { ArrowRight, ArrowDown, CheckCircle2 } from "lucide-react";

const serviceBoundaries = [
  {
    name: "Next.js Frontend Domain",
    responsibility: "User interface and client-side state management",
    color: "#58a6ff",
    services: [
      "Responsive layout system (desktop three-panel, mobile tabbed)",
      "Real-time chat interface with streaming AI responses",
      "File tree navigation and preview functionality",
      "Client-side caching and optimistic updates",
    ],
  },
  {
    name: "Next.js Backend Domain",
    responsibility: "Authentication, authorization, and static proxy routing",
    color: "#3fb950",
    services: [
      "User authentication via Supabase Auth with unified client pattern",
      "JWT token generation for agent communication",
      "Static Apps service for agent instance lookup",
      "Request proxying with duplex streaming and retry logic",
    ],
  },
  {
    name: "My Jarvis Agent Domain",
    responsibility: "Claude AI processing and development environment",
    color: "#f0883e",
    services: [
      "Claude Agent SDK integration with streaming NDJSON",
      "Express/Hono server with authentication middleware",
      "File system operations and project management",
      "Session context management for authenticated users",
    ],
  },
];

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* ASCII-style Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
          My Jarvis Static Apps Architecture
        </h2>

        {/* Main Architecture Box */}
        <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
          <div className="text-center text-[#58a6ff] mb-4 font-bold">
            MY JARVIS STATIC APPS ARCHITECTURE
          </div>

          {/* Three Main Components */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {/* Next.js Frontend */}
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4">
              <div className="text-[#58a6ff] font-bold mb-2 text-center">NEXT.JS FRONTEND</div>
              <div className="space-y-1 text-[#8b949e]">
                <div>• React UI</div>
                <div>• TanStack</div>
                <div>• Responsive</div>
                <div>• State Mgmt</div>
              </div>
              <div className="text-center mt-3 text-[#6e7681]">localhost:3000</div>
            </div>

            {/* Next.js Backend */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-4">
              <div className="text-[#3fb950] font-bold mb-2 text-center">NEXT.JS BACKEND</div>
              <div className="space-y-1 text-[#8b949e]">
                <div>• API Routes</div>
                <div>• Supabase DB</div>
                <div>• JWT Auth</div>
                <div>• Static Proxy</div>
              </div>
              <div className="text-center mt-3 text-[#6e7681]">API Gateway</div>
            </div>

            {/* My Jarvis Agent */}
            <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4">
              <div className="text-[#f0883e] font-bold mb-2 text-center">MY JARVIS AGENT</div>
              <div className="space-y-1 text-[#8b949e]">
                <div>• Claude Agent SDK</div>
                <div>• Express/Hono</div>
                <div>• Pre-deployed</div>
                <div>• User-specific</div>
              </div>
              <div className="text-center mt-3 text-[#6e7681]">my-jarvis-{"{user}"}.fly.dev</div>
            </div>
          </div>

          {/* Data Flow Arrows */}
          <div className="flex justify-center items-center gap-4 text-[#6e7681]">
            <span>Frontend</span>
            <ArrowRight className="w-4 h-4" />
            <span>API Gateway</span>
            <ArrowRight className="w-4 h-4" />
            <span>Agent</span>
          </div>
        </div>
      </section>

      {/* Request Processing Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Request Processing Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Static Apps proxy pattern where Next.js backend routes to pre-deployed agents.
        </p>

        <div className="space-y-4">
          {[
            { step: "Client Request", desc: "User interaction triggers frontend state change", color: "#58a6ff" },
            { step: "Static Proxy", desc: "Next.js backend validates user and generates JWT token", color: "#3fb950" },
            { step: "Database Lookup", desc: "System queries user_instances table for fly_app_url", color: "#a78bfa" },
            { step: "Dynamic Routing", desc: "Request proxied to user's agent with Bearer token", color: "#f0883e" },
            { step: "Streaming Response", desc: "Agent processes with Claude SDK, streams NDJSON back", color: "#f85149" },
          ].map((item, i, arr) => (
            <div key={i} className="flex items-start gap-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-[#e6edf3]">{item.step}</div>
                <div className="text-xs text-[#6e7681]">{item.desc}</div>
              </div>
              {i < arr.length - 1 && (
                <ArrowDown className="w-4 h-4 text-[#333] mt-6" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Service Boundaries */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Service Boundaries</h2>
        <div className="space-y-4">
          {serviceBoundaries.map((boundary) => (
            <div
              key={boundary.name}
              className="bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: boundary.color }}
            >
              <h3 className="text-sm font-medium mb-1" style={{ color: boundary.color }}>
                {boundary.name}
              </h3>
              <p className="text-xs text-[#8b949e] mb-3">{boundary.responsibility}</p>
              <div className="grid grid-cols-2 gap-2">
                {boundary.services.map((service, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#6e7681]">
                    <CheckCircle2 className="w-3 h-3" style={{ color: boundary.color }} />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
