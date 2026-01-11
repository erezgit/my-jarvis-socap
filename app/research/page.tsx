import { Search, FileText, Calendar, Tag } from "lucide-react";

// Research documents and investigations
const researchItems = [
  {
    id: "188",
    title: "Dynamic UI Rendering Research",
    icon: "🎨",
    status: "active",
    date: "Jan 2026",
    tags: ["WebContainers", "Sandpack", "Lovable", "v0"],
    summary: "Investigating best approaches for agents to dynamically render React UIs - WebContainers vs Sandpack vs Lovable-style rendering",
    findings: [
      "WebContainers (StackBlitz) - Full Node.js in browser",
      "Sandpack (CodeSandbox) - Lightweight React bundler",
      "Lovable/v0 approach - Server-side rendering with preview",
      "Vite-in-Docker - Our own containerized approach",
    ],
  },
  {
    id: "187",
    title: "Agent-Controlled UI Architecture",
    icon: "🖥️",
    status: "done",
    date: "Jan 2026",
    tags: ["Architecture", "UI", "Agent"],
    summary: "Research into how agents can control and update UI components in real-time",
    findings: [
      "Identified streaming HTML approach",
      "Evaluated React Server Components",
      "Analyzed WebSocket vs SSE for updates",
    ],
  },
  {
    id: "182",
    title: "Vibe Kanban Chat Streaming",
    icon: "🔍",
    status: "review",
    date: "Jan 2026",
    tags: ["Streaming", "Vibe Kanban", "SSE"],
    summary: "Understanding how Vibe Kanban implements chat streaming to inform our architecture",
    findings: [
      "SSE-based streaming with chunking",
      "Keep-alive ping mechanism",
      "Session persistence patterns",
    ],
  },
  {
    id: "173",
    title: "Streaming & Delay Capabilities",
    icon: "⏸️",
    status: "paused",
    date: "Jan 2026",
    tags: ["Streaming", "Sleep", "Keep-alive"],
    summary: "Investigating why sleep commands kill connections and how to implement delays",
    findings: [
      "Root cause: No output = idle timeout",
      "Solution: Background keep-alive pings",
      "Workaround: Commands that produce periodic output",
    ],
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  active: { bg: "bg-[#1a3b5c]", text: "text-[#58a6ff]" },
  done: { bg: "bg-[#1a3b1a]", text: "text-[#3fb950]" },
  review: { bg: "bg-[#3b3b00]", text: "text-[#d29922]" },
  paused: { bg: "bg-[#333]", text: "text-[#6e7681]" },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Research & Investigations</h1>
        <span className="text-xs text-[#6e7681]">{researchItems.length} items</span>
      </div>

      {/* Description */}
      <div className="px-5 py-4 border-b border-[#333]">
        <p className="text-sm text-[#8b949e]">
          Research documents, technical investigations, and findings from exploring new approaches.
          Each research item is linked to a ticket.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-2 px-5 py-3 border-b border-[#333]">
        <button className="px-3 py-1.5 bg-[#58a6ff] text-white text-xs rounded-lg">All</button>
        <button className="px-3 py-1.5 bg-transparent border border-[#444] text-[#8b949e] text-xs rounded-lg hover:bg-[#333]">Active</button>
        <button className="px-3 py-1.5 bg-transparent border border-[#444] text-[#8b949e] text-xs rounded-lg hover:bg-[#333]">Completed</button>
      </div>

      {/* Research Items */}
      <div className="p-5 max-w-[900px]">
        <div className="space-y-4">
          {researchItems.map((item) => (
            <div key={item.id} className="bg-card rounded-lg p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="text-base font-semibold text-[#e6edf3]">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-[#6e7681]">Ticket #{item.id}</span>
                      <span className="text-xs text-[#6e7681]">•</span>
                      <span className="text-xs text-[#6e7681]">{item.date}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs rounded-full ${statusColors[item.status].bg} ${statusColors[item.status].text}`}>
                  {item.status}
                </span>
              </div>

              {/* Summary */}
              <p className="text-sm text-[#8b949e] mb-4">{item.summary}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {item.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-[#252525] text-[#8b949e] text-[10px] rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Findings */}
              <div className="border-t border-[#333] pt-3">
                <h4 className="text-xs uppercase tracking-wider text-[#6e7681] mb-2">Key Findings</h4>
                <ul className="space-y-1">
                  {item.findings.map((finding, idx) => (
                    <li key={idx} className="text-xs text-[#c9d1d9] flex items-start gap-2">
                      <span className="text-[#58a6ff]">•</span>
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Research documents are stored in ticket folders at{" "}
            <code className="bg-[#252525] px-1.5 py-0.5 rounded">spaces/my-jarvis/tickets/XXX-*/</code>
          </p>
        </div>
      </div>
    </div>
  );
}
