import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";

// Architecture documents from spaces/my-jarvis/docs/architecture/
const architectureDocs = [
  {
    id: "01-system-overview",
    title: "System Overview",
    description: "High-level architecture of My Jarvis - the mission, components, and how they fit together",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "02-agent-architecture",
    title: "Agent Architecture",
    description: "How the Jarvis agent works - Claude Code integration, tool execution, and session management",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "03-user-isolation",
    title: "User Isolation",
    description: "Container isolation strategy, user data separation, and security model",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "04-streaming",
    title: "Streaming Architecture",
    description: "Real-time communication - SSE streaming, chunking, and keep-alive mechanisms",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "05-file-operations",
    title: "File Operations",
    description: "How file previews work - tool interception, content extraction, and frontend rendering",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "06-authentication",
    title: "Authentication",
    description: "User authentication flow with Supabase, session management, and access control",
    lastUpdated: "Jan 2026",
    status: "current",
  },
  {
    id: "07-deployment",
    title: "Deployment",
    description: "Fly.io deployment process, environment configuration, and version management",
    lastUpdated: "Jan 2026",
    status: "current",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Architecture Documentation</h1>
        <span className="text-xs text-[#6e7681]">{architectureDocs.length} documents</span>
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
                    <span className="file-tag">{doc.id}.md</span>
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

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Source: <code className="bg-[#252525] px-1.5 py-0.5 rounded">spaces/my-jarvis/docs/architecture/</code>
          </p>
          <p className="text-xs text-[#6e7681] mt-1">
            These documents are HTML files that can be viewed directly in the browser.
          </p>
        </div>
      </div>
    </div>
  );
}
