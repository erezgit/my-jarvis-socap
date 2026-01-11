import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";

// Architecture documents from spaces/my-jarvis/docs/architecture/
// Based on actual files: 01-system-overview.md, 02-frontend-architecture.md,
// 03-backend-architecture.md, 04-ai-agent-architecture.md, 05-vibe-kanban-architecture.md,
// 05-system-flows.html, 07-deployment.html
const architectureDocs = [
  {
    id: "01-system-overview",
    title: "System Overview",
    description: "High-level architecture of My Jarvis - the mission, components, and design philosophy. Single responsibility architecture with persistent storage as truth.",
    lastUpdated: "Jan 5, 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "02-frontend-architecture",
    title: "Frontend Architecture",
    description: "Next.js frontend domain design - responsive layouts, component organization, state management with React 19 and TailwindCSS.",
    lastUpdated: "Jan 5, 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "03-backend-architecture",
    title: "Backend Architecture",
    description: "Next.js API routes and infrastructure - Static Apps proxy layer, authentication, streaming proxy, and token tracking.",
    lastUpdated: "Jan 5, 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "04-ai-agent-architecture",
    title: "AI Agent Architecture",
    description: "My Jarvis Agent backend on Fly.io - Claude Agent SDK integration, Express/Hono server, JWT auth, and Composio MCP router.",
    lastUpdated: "Jan 5, 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "05-vibe-kanban-architecture",
    title: "Vibe Kanban Architecture",
    description: "Agent orchestration system - Rust backend with SQLite, MCP server integration, git worktrees for isolated execution, follow-up API.",
    lastUpdated: "Jan 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "05-system-flows",
    title: "System Flows",
    description: "Visual Mermaid diagrams of key system flows - authentication, chat streaming, file operations, and agent lifecycle.",
    lastUpdated: "Jan 2026",
    status: "current",
    fileType: "html",
  },
  {
    id: "07-deployment",
    title: "Deployment Procedure",
    description: "Fly.io deployment process - single golden image strategy, version management, Admin Panel operations, and troubleshooting.",
    lastUpdated: "Jan 11, 2026",
    status: "current",
    fileType: "html",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Architecture Documentation</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Description */}
      <div className="px-5 py-4 border-b border-[#333]">
        <p className="text-sm text-[#8b949e]">
          Technical architecture documentation for My Jarvis. These docs describe how the system is built and why decisions were made.
        </p>
      </div>

      {/* Document List */}
      <div className="p-5 max-w-[900px]">
        <div className="space-y-3">
          {architectureDocs.map((doc) => (
            <div
              key={doc.id}
              className="bg-card rounded-lg p-4 hover:bg-[#333] transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1a3b5c] flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-[#e6edf3] group-hover:text-[#58a6ff] transition-colors">
                      {doc.title}
                    </h3>
                    <span className="file-tag">{doc.id}.{doc.fileType}</span>
                  </div>
                  <p className="text-xs text-[#7d8590] mb-2">{doc.description}</p>
                  <div className="flex items-center gap-3 text-xs text-[#6e7681]">
                    <span>Updated {doc.lastUpdated}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] ${
                      doc.status === "current"
                        ? "bg-[#1a3b1a] text-[#3fb950]"
                        : "bg-[#3b3b00] text-[#d29922]"
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#6e7681] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-8 bg-card rounded-lg p-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Quick Links
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/deployment" className="flex items-center gap-3 p-3 bg-[#1e1e1e] rounded-lg hover:bg-[#252525] transition-colors">
              <span className="text-xl">🚀</span>
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">Deployment Guide</div>
                <div className="text-xs text-[#6e7681]">Full deployment procedure with troubleshooting</div>
              </div>
            </Link>
            <div className="flex items-center gap-3 p-3 bg-[#1e1e1e] rounded-lg">
              <span className="text-xl">🔄</span>
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">System Flows</div>
                <div className="text-xs text-[#6e7681]">Mermaid diagrams of key flows</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Source: <code className="bg-[#252525] px-1.5 py-0.5 rounded">spaces/my-jarvis/docs/architecture/</code>
          </p>
          <p className="text-xs text-[#6e7681] mt-1">
            {architectureDocs.length} documents • Markdown and HTML formats
          </p>
        </div>
      </div>
    </div>
  );
}
