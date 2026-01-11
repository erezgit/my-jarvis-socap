import { FileText, Target, Lightbulb, ExternalLink } from "lucide-react";

// Product documents from spaces/my-jarvis/docs/product/
// Based on actual files in the directory
const productDocs = [
  {
    id: "project-overview",
    title: "Project Overview",
    description: "High-level overview of the My Jarvis project - mission, goals, and target users.",
    lastUpdated: "Nov 2025",
    status: "current",
    fileType: "md",
  },
  {
    id: "product-roadmap",
    title: "Product Roadmap",
    description: "Product development timeline and feature priorities for My Jarvis.",
    lastUpdated: "Nov 2025",
    status: "current",
    fileType: "md",
  },
  {
    id: "product-requirements-auth-monetization",
    title: "Auth & Monetization Requirements",
    description: "Product requirements for authentication, authorization, and monetization features.",
    lastUpdated: "Jan 2026",
    status: "current",
    fileType: "md",
  },
  {
    id: "paradigm-shift-composio-integration",
    title: "Composio Integration Paradigm",
    description: "Strategic shift to Composio MCP for 500+ app integrations and tool routing.",
    lastUpdated: "Dec 2025",
    status: "current",
    fileType: "md",
  },
  {
    id: "ticket-roadmap-template",
    title: "Ticket Roadmap Template",
    description: "Standard template for creating ticket documentation with roadmap sections.",
    lastUpdated: "Dec 2025",
    status: "template",
    fileType: "md",
  },
];

// Brand documents from spaces/my-jarvis/docs/product/brand/
const brandDocs = [
  {
    id: "brand-foundation-summary",
    title: "Brand Foundation Summary",
    description: "Core brand values, positioning, and personality for My Jarvis.",
    lastUpdated: "Dec 2025",
    fileType: "html",
  },
  {
    id: "name-evaluation-final",
    title: "Name Evaluation",
    description: "Final evaluation and decision on the My Jarvis brand name.",
    lastUpdated: "Dec 2025",
    fileType: "html",
  },
  {
    id: "brand-naming-roadmap",
    title: "Brand Naming Roadmap",
    description: "Process and criteria used for brand naming decisions.",
    lastUpdated: "Dec 2025",
    fileType: "html",
  },
];

export default function ProductPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Product Documentation</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Hero Section */}
      <div className="px-5 py-6 border-b border-[#333] bg-[#1e1e1e]">
        <h2 className="text-xl font-bold text-[#e0e0e0] mb-2">My Jarvis</h2>
        <p className="text-sm text-[#8b949e] max-w-[600px]">
          An AI assistant platform that helps technical professionals become agent developers.
          Not just using AI - owning and customizing your own AI assistant.
        </p>
        <div className="flex gap-3 mt-4">
          <span className="px-3 py-1 bg-[#1a3b5c] text-[#58a6ff] text-xs rounded-full">In Development</span>
          <span className="px-3 py-1 bg-[#252525] text-[#8b949e] text-xs rounded-full">v2.0.x</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 max-w-[900px]">
        {/* Goals Section */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Current Goals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-[#1e1e1e] border-l-3 border-[#f59e0b] rounded-r">
              <div className="text-xs font-medium text-[#f59e0b] mb-1">Immediate</div>
              <p className="text-sm text-[#c9d1d9]">Get My Jarvis ready for initial users</p>
            </div>
            <div className="p-3 bg-[#1e1e1e] border-l-3 border-[#3fb950] rounded-r">
              <div className="text-xs font-medium text-[#3fb950] mb-1">3-Month Target</div>
              <p className="text-sm text-[#c9d1d9]">100 paying users at $10-20/month</p>
            </div>
          </div>
        </div>

        {/* Product Documents */}
        <div className="mb-8">
          <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
            Product Documents ({productDocs.length})
          </h2>
          <div className="space-y-3">
            {productDocs.map((doc) => (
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
                          : doc.status === "template"
                          ? "bg-[#3b2e1a] text-[#f59e0b]"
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
        </div>

        {/* Brand Documents */}
        <div className="mb-8">
          <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
            Brand & Identity ({brandDocs.length})
          </h2>
          <div className="space-y-3">
            {brandDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-card rounded-lg p-4 hover:bg-[#333] transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#3b2e1a] flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-[#f59e0b]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-medium text-[#e6edf3] group-hover:text-[#f59e0b] transition-colors">
                        {doc.title}
                      </h3>
                      <span className="file-tag">{doc.id}.{doc.fileType}</span>
                    </div>
                    <p className="text-xs text-[#7d8590] mb-2">{doc.description}</p>
                    <div className="flex items-center gap-3 text-xs text-[#6e7681]">
                      <span>Updated {doc.lastUpdated}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#6e7681] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="pl-4 border-l-2 border-[#333] hover:border-[#58a6ff] transition-colors">
              <h4 className="text-sm font-medium text-[#c9d1d9]">File Operations</h4>
              <p className="text-xs text-[#7d8590]">Create, edit, and preview files in the browser</p>
            </div>
            <div className="pl-4 border-l-2 border-[#333] hover:border-[#58a6ff] transition-colors">
              <h4 className="text-sm font-medium text-[#c9d1d9]">Tool Execution</h4>
              <p className="text-xs text-[#7d8590]">Run bash commands, search the web, manage files</p>
            </div>
            <div className="pl-4 border-l-2 border-[#333] hover:border-[#58a6ff] transition-colors">
              <h4 className="text-sm font-medium text-[#c9d1d9]">Streaming Responses</h4>
              <p className="text-xs text-[#7d8590]">Real-time character-by-character output</p>
            </div>
            <div className="pl-4 border-l-2 border-[#333] hover:border-[#58a6ff] transition-colors">
              <h4 className="text-sm font-medium text-[#c9d1d9]">Composio Integration</h4>
              <p className="text-xs text-[#7d8590]">500+ app integrations via MCP router</p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Source: <code className="bg-[#252525] px-1.5 py-0.5 rounded">spaces/my-jarvis/docs/product/</code>
          </p>
          <p className="text-xs text-[#6e7681] mt-1">
            {productDocs.length + brandDocs.length} documents • Brand subfolder at <code className="bg-[#252525] px-1.5 py-0.5 rounded">product/brand/</code>
          </p>
        </div>
      </div>
    </div>
  );
}
