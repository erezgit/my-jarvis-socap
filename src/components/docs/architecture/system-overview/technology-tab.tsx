"use client";

import { Layout, Server, Bot, Cloud } from "lucide-react";

const technologies = [
  {
    category: "Frontend",
    icon: Layout,
    color: "#58a6ff",
    items: [
      { name: "React 19", description: "Latest React with concurrent features" },
      { name: "Next.js 15", description: "App Router with server components" },
      { name: "TailwindCSS", description: "Utility-first styling" },
      { name: "shadcn/ui", description: "Accessible component primitives" },
      { name: "TanStack Query", description: "Server state management" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    color: "#3fb950",
    items: [
      { name: "Next.js API Routes", description: "Serverless endpoints" },
      { name: "Supabase", description: "Auth & database" },
      { name: "JWT Auth", description: "Agent authentication tokens" },
      { name: "Static Proxy", description: "Agent request forwarding" },
      { name: "Unified DB Service", description: "Standardized data access" },
    ],
  },
  {
    category: "AI Processing",
    icon: Bot,
    color: "#a78bfa",
    items: [
      { name: "Claude Agent SDK", description: "Anthropic AI integration" },
      { name: "Express/Hono", description: "Agent server runtime" },
      { name: "Streaming NDJSON", description: "Real-time AI responses" },
      { name: "Auto Voice Gen", description: "Backend-first TTS" },
      { name: "Composio Router", description: "500+ app integrations" },
    ],
  },
  {
    category: "Infrastructure",
    icon: Cloud,
    color: "#f0883e",
    items: [
      { name: "Fly.io", description: "Container orchestration" },
      { name: "Persistent Volumes", description: "User data storage" },
      { name: "Vercel", description: "Frontend deployment" },
      { name: "Pre-deployed Agents", description: "User-specific URLs" },
      { name: "Machines API", description: "Automated provisioning" },
    ],
  },
];

const integrationPoints = [
  { name: "Supabase", purpose: "Authentication and infrastructure metadata", color: "#3fb950" },
  { name: "Anthropic", purpose: "Claude AI processing via Agent SDK", color: "#a78bfa" },
  { name: "Composio", purpose: "Universal app integration (Gmail, Calendar, Slack, 500+ apps)", color: "#f0883e" },
  { name: "Fly.io", purpose: "Container orchestration, persistent storage, provisioning", color: "#58a6ff" },
  { name: "Vercel", purpose: "Global frontend delivery and edge functions", color: "#f85149" },
];

export default function TechnologyTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Technology Foundation</h2>
        <p className="text-sm text-[#6e7681] mb-6">
          Core technologies powering the My Jarvis platform.
        </p>

        <div className="grid grid-cols-2 gap-6">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.category}
                className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                style={{ borderColor: tech.color }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${tech.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: tech.color }} />
                  </div>
                  <h3 className="text-base font-medium text-[#e6edf3]">{tech.category}</h3>
                </div>
                <div className="space-y-3">
                  {tech.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-sm text-[#e6edf3]">{item.name}</span>
                      <span className="text-xs text-[#6e7681]">{item.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Integration Points */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">External Integrations</h2>
        <div className="grid grid-cols-5 gap-3">
          {integrationPoints.map((point) => (
            <div
              key={point.name}
              className="bg-[#252525] rounded-lg p-3 text-center border-t-2"
              style={{ borderColor: point.color }}
            >
              <div className="text-sm font-medium text-[#e6edf3] mb-1">{point.name}</div>
              <div className="text-xs text-[#6e7681]">{point.purpose}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Code Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Static App Instance Pattern</h2>
        <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <div className="text-[#6e7681] mb-2">// Location: /lib/machines/static-apps-service.ts</div>
          <div className="text-[#a78bfa]">export interface</div>
          <span className="text-[#79c0ff]"> StaticAppInstance</span>
          <span className="text-[#e6edf3]"> {`{`}</span>
          <div className="pl-4 text-[#e6edf3]">
            <div>userId: <span className="text-[#79c0ff]">string</span></div>
            <div>appName: <span className="text-[#79c0ff]">string</span></div>
            <div>appUrl: <span className="text-[#79c0ff]">string</span> <span className="text-[#6e7681]">// Dynamically from user_instances.fly_app_url</span></div>
            <div>status: <span className="text-[#a5d6ff]">&apos;ready&apos;</span> | <span className="text-[#a5d6ff]">&apos;provisioning&apos;</span> | <span className="text-[#a5d6ff]">&apos;error&apos;</span></div>
            <div>instanceId: <span className="text-[#79c0ff]">string</span></div>
          </div>
          <div className="text-[#e6edf3]">{`}`}</div>
        </div>
      </section>
    </div>
  );
}
