"use client";

import { Monitor, Database, Smartphone, Zap, CheckCircle2, Code } from "lucide-react";

const coreResponsibilities = [
  {
    id: "ui-render",
    title: "UI Rendering",
    icon: Monitor,
    color: "#58a6ff",
    description: "Component-driven architecture built on React 19 and Next.js 15",
    details: [
      "Server and Client Components with App Router",
      "Streaming SSR for AI responses",
      "Suspense boundaries for loading states",
      "shadcn/ui component library integration",
    ],
  },
  {
    id: "state-mgmt",
    title: "State Management",
    icon: Database,
    color: "#a78bfa",
    description: "Multi-layer state management approach",
    details: [
      "TanStack Query for server state (5-min stale time)",
      "React Context for chat, settings, tokens",
      "Component state for local UI interactions",
      "Optimistic updates for instant feedback",
    ],
  },
  {
    id: "responsive",
    title: "Responsive Layout",
    icon: Smartphone,
    color: "#3fb950",
    description: "Professional IDE-like interface for all devices",
    details: [
      "Three-panel desktop layout (FileTree, Preview, Chat)",
      "Tabbed mobile interface with swipe navigation",
      "Shared ChatPage instance across layouts",
      "Resizable panels with user preferences",
    ],
  },
  {
    id: "real-time",
    title: "Real-Time Streaming",
    icon: Zap,
    color: "#f0883e",
    description: "NDJSON streaming through Static Apps proxy",
    details: [
      "BackendMessageProcessor for stream parsing",
      "Unified text + voice message components",
      "Tool operation progress indicators",
      "Automatic file tree refresh on changes",
    ],
  },
];

const fileLocations = [
  {
    name: "ResponsiveLayout.tsx",
    path: "/components/desktop/layout/ResponsiveLayout.tsx",
    purpose: "Device detection and layout orchestration",
    color: "#58a6ff",
  },
  {
    name: "DesktopLayout.tsx",
    path: "/components/desktop/layout/DesktopLayout.tsx",
    purpose: "Three-panel desktop interface with resizable panels",
    color: "#a78bfa",
  },
  {
    name: "MobileLayout.tsx",
    path: "/components/desktop/layout/MobileLayout.tsx",
    purpose: "Tabbed mobile interface with h-dvh handling",
    color: "#3fb950",
  },
  {
    name: "ChatPage.tsx",
    path: "/components/desktop/ChatPage.tsx",
    purpose: "Shared chat component between layouts",
    color: "#f0883e",
  },
  {
    name: "FileTree.tsx",
    path: "/components/desktop/FileTree.tsx",
    purpose: "Virtual scrolling file tree with operations",
    color: "#58a6ff",
  },
  {
    name: "Admin Page",
    path: "/app/admin/page.tsx",
    purpose: "PIN-protected user provisioning interface",
    color: "#f85149",
  },
];

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Core Responsibilities */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
          Core Responsibilities
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {coreResponsibilities.map((resp) => {
            const Icon = resp.icon;
            return (
              <div
                key={resp.id}
                className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                style={{ borderColor: resp.color }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${resp.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: resp.color }} />
                  </div>
                  <h3 className="text-sm font-bold" style={{ color: resp.color }}>
                    {resp.title}
                  </h3>
                </div>
                <p className="text-xs text-[#8b949e] mb-3">{resp.description}</p>
                <div className="space-y-1">
                  {resp.details.map((detail, i) => (
                    <div key={i} className="text-xs text-[#6e7681] flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3" style={{ color: resp.color }} />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Technology Stack</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Framework</h3>
            <p className="text-xs text-[#8b949e]">Next.js 15 App Router</p>
            <p className="text-xs text-[#6e7681] mt-1">React 19</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Styling</h3>
            <p className="text-xs text-[#8b949e]">Tailwind CSS</p>
            <p className="text-xs text-[#6e7681] mt-1">shadcn/ui</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">State</h3>
            <p className="text-xs text-[#8b949e]">TanStack Query</p>
            <p className="text-xs text-[#6e7681] mt-1">React Context</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Deployment</h3>
            <p className="text-xs text-[#8b949e]">Vercel Edge</p>
            <p className="text-xs text-[#6e7681] mt-1">CDN caching</p>
          </div>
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
