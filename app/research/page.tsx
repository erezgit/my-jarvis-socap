import { Search, FileText, ExternalLink } from "lucide-react";

// Research documents from spaces/my-jarvis/docs/research/
// Based on actual files in the directory
const researchDocs = [
  {
    id: "claude-code-sdk-research-2025",
    title: "Claude Code SDK Research",
    description: "Deep dive into Claude Agent SDK capabilities, patterns, and integration strategies for My Jarvis.",
    lastUpdated: "Jan 2026",
    status: "current",
    tags: ["Claude", "SDK", "Agent"],
    fileType: "md",
  },
  {
    id: "sdk-capabilities-summary",
    title: "SDK Capabilities Summary",
    description: "Summary of Claude Agent SDK features, limitations, and best practices.",
    lastUpdated: "Jan 2026",
    status: "current",
    tags: ["SDK", "Capabilities"],
    fileType: "md",
  },
  {
    id: "my-jarvis-cloud-analysis",
    title: "My Jarvis Cloud Analysis",
    description: "Analysis of cloud deployment options and infrastructure decisions for My Jarvis.",
    lastUpdated: "Jan 2026",
    status: "current",
    tags: ["Cloud", "Infrastructure"],
    fileType: "md",
  },
  {
    id: "prompt-caching-analysis",
    title: "Prompt Caching Analysis",
    description: "Research on Anthropic's prompt caching features and optimization strategies.",
    lastUpdated: "Jan 2026",
    status: "current",
    tags: ["Caching", "Optimization"],
    fileType: "md",
  },
  {
    id: "architecture-scalability-analysis",
    title: "Architecture Scalability Analysis",
    description: "Comprehensive analysis of scaling strategies, bottlenecks, and growth patterns.",
    lastUpdated: "Nov 2025",
    status: "current",
    tags: ["Architecture", "Scalability"],
    fileType: "md",
  },
  {
    id: "database-first-vs-filesystem-architecture",
    title: "Database vs Filesystem Architecture",
    description: "Comparison of database-first vs filesystem approaches for agent state management.",
    lastUpdated: "Nov 2025",
    status: "current",
    tags: ["Architecture", "Storage"],
    fileType: "md",
  },
  {
    id: "authentication-architecture",
    title: "Authentication Architecture",
    description: "Research on authentication patterns, JWT handling, and session management.",
    lastUpdated: "Nov 2025",
    status: "current",
    tags: ["Auth", "Security"],
    fileType: "md",
  },
  {
    id: "tools-architecture",
    title: "Tools Architecture",
    description: "Analysis of tool execution patterns, MCP integration, and capability design.",
    lastUpdated: "Nov 2025",
    status: "current",
    tags: ["Tools", "MCP"],
    fileType: "md",
  },
  {
    id: "crm-architecture-analysis",
    title: "CRM Architecture Analysis",
    description: "Research on CRM integration patterns and customer data management.",
    lastUpdated: "Nov 2025",
    status: "reference",
    tags: ["CRM", "Integration"],
    fileType: "md",
  },
  {
    id: "icount-integration-analysis",
    title: "iCount Integration Analysis",
    description: "Analysis of iCount accounting system integration possibilities.",
    lastUpdated: "Jan 2026",
    status: "reference",
    tags: ["iCount", "Integration"],
    fileType: "md",
  },
  {
    id: "excel-integration-guide",
    title: "Excel Integration Guide",
    description: "Guide for Excel file operations and data extraction patterns.",
    lastUpdated: "Nov 2025",
    status: "reference",
    tags: ["Excel", "Integration"],
    fileType: "md",
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  current: { bg: "bg-[#1a3b1a]", text: "text-[#3fb950]" },
  reference: { bg: "bg-[#333]", text: "text-[#6e7681]" },
  active: { bg: "bg-[#1a3b5c]", text: "text-[#58a6ff]" },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Research Documentation</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Description */}
      <div className="px-5 py-4 border-b border-[#333]">
        <p className="text-sm text-[#8b949e]">
          Research documents, technical investigations, and analysis from exploring new approaches and making architectural decisions.
        </p>
      </div>

      {/* Stats */}
      <div className="flex gap-4 px-5 py-3 border-b border-[#333]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#3fb950]"></span>
          <span className="text-xs text-[#6e7681]">{researchDocs.filter(d => d.status === "current").length} Current</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#6e7681]"></span>
          <span className="text-xs text-[#6e7681]">{researchDocs.filter(d => d.status === "reference").length} Reference</span>
        </div>
      </div>

      {/* Research Documents */}
      <div className="p-5 max-w-[900px]">
        <div className="space-y-3">
          {researchDocs.map((doc) => (
            <div
              key={doc.id}
              className="bg-card rounded-lg p-4 hover:bg-[#333] transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#252525] flex items-center justify-center flex-shrink-0">
                  <Search className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-[#e6edf3] group-hover:text-[#a78bfa] transition-colors">
                      {doc.title}
                    </h3>
                    <span className="file-tag">{doc.id}.{doc.fileType}</span>
                  </div>
                  <p className="text-xs text-[#7d8590] mb-2">{doc.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {doc.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-[#252525] text-[#8b949e] text-[10px] rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#6e7681]">
                    <span>Updated {doc.lastUpdated}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] ${statusColors[doc.status].bg} ${statusColors[doc.status].text}`}>
                      {doc.status}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#6e7681] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Categories Summary */}
        <div className="mt-8 bg-card rounded-lg p-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Research Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 bg-[#1e1e1e] rounded-lg text-center">
              <div className="text-lg font-bold text-[#58a6ff]">4</div>
              <div className="text-xs text-[#6e7681]">Architecture</div>
            </div>
            <div className="p-3 bg-[#1e1e1e] rounded-lg text-center">
              <div className="text-lg font-bold text-[#a78bfa]">3</div>
              <div className="text-xs text-[#6e7681]">SDK & Agent</div>
            </div>
            <div className="p-3 bg-[#1e1e1e] rounded-lg text-center">
              <div className="text-lg font-bold text-[#f59e0b]">3</div>
              <div className="text-xs text-[#6e7681]">Integrations</div>
            </div>
            <div className="p-3 bg-[#1e1e1e] rounded-lg text-center">
              <div className="text-lg font-bold text-[#3fb950]">1</div>
              <div className="text-xs text-[#6e7681]">Security</div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Source: <code className="bg-[#252525] px-1.5 py-0.5 rounded">spaces/my-jarvis/docs/research/</code>
          </p>
          <p className="text-xs text-[#6e7681] mt-1">
            {researchDocs.length} documents • Markdown format
          </p>
        </div>
      </div>
    </div>
  );
}
