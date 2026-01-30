"use client";

import { ScrollText, Calendar, ArrowRight } from "lucide-react";

interface LogEntry {
  date: string;
  title: string;
  details: string[];
  type: "decision" | "progress" | "blocker" | "insight";
}

const logEntries: LogEntry[] = [
  {
    date: "Jan 30, 2026 (PM)",
    title: "HMR WebSocket WORKING! 🎉",
    type: "progress",
    details: [
      "Root cause: WebSocket message type mismatch - Buffer sent as binary, browser got Blob",
      "Fix: Check isBinary param, convert Buffer→string for text messages",
      "Key file: vite-proxy-handler.ts lines 73-92",
      "Pattern: viteWs.on('message', (data, isBinary) => isBinary ? send(data) : send(data.toString()))",
      "Deployed to Fly.io - HMR now triggers instant iframe updates",
      "NEXT: Move settings from FileTree to Chat, hide FileTree in app preview mode",
    ],
  },
  {
    date: "Jan 30, 2026 (AM)",
    title: "Ticket Created",
    type: "progress",
    details: [
      "Analyzed VK implementation for reference",
      "Created ticket structure with Roadmap, Product, Architecture, Testing, Log tabs",
      "Identified key files to create and modify",
      "Defined 4-phase implementation plan",
    ],
  },
  {
    date: "Jan 29, 2026",
    title: "Architecture Decision: Keep Vite WebSocket for HMR",
    type: "decision",
    details: [
      "SSE is for chat streaming (reconnection, proxy-friendly)",
      "Vite HMR uses its own WebSocket (contained in iframe)",
      "These are separate concerns - no conflict",
      "Same pattern as Lovable and Bolt",
    ],
  },
  {
    date: "Jan 29, 2026",
    title: "Strategic Pivot: VK Experiment → Improve Existing Product",
    type: "insight",
    details: [
      "VK experiment taught us the Vite+iframe pattern works",
      "But rebuilding all of my-jarvis-web-vk would take too long",
      "Decision: Port Vite integration to existing my-jarvis-agent",
      "Focus on what works: improve, don't rebuild",
    ],
  },
];

function getTypeColor(type: LogEntry["type"]) {
  switch (type) {
    case "decision":
      return "#58a6ff";
    case "progress":
      return "#3fb950";
    case "blocker":
      return "#f85149";
    case "insight":
      return "#f59e0b";
    default:
      return "#6e7681";
  }
}

function getTypeLabel(type: LogEntry["type"]) {
  switch (type) {
    case "decision":
      return "Decision";
    case "progress":
      return "Progress";
    case "blocker":
      return "Blocker";
    case "insight":
      return "Insight";
    default:
      return type;
  }
}

export default function LogTab() {
  return (
    <div className="space-y-6">
      {/* Log Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <ScrollText className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Development Log</h2>
        </div>
        <p className="text-sm text-[#8b949e]">
          Chronological record of decisions, progress, blockers, and insights during implementation.
        </p>
      </section>

      {/* Timeline */}
      <section className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-[#333]" />

        <div className="space-y-6">
          {logEntries.map((entry, i) => (
            <div key={i} className="relative pl-10">
              {/* Timeline dot */}
              <div
                className="absolute left-2 w-4 h-4 rounded-full border-2 bg-[#0d1117]"
                style={{ borderColor: getTypeColor(entry.type) }}
              />

              <div className="bg-[#1e1e1e] rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#6e7681]" />
                    <span className="text-sm text-[#6e7681]">{entry.date}</span>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: `${getTypeColor(entry.type)}20`,
                      color: getTypeColor(entry.type),
                    }}
                  >
                    {getTypeLabel(entry.type)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-md font-medium text-[#e6edf3] mb-3">{entry.title}</h3>

                {/* Details */}
                <div className="space-y-2">
                  {entry.details.map((detail, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm text-[#8b949e]">
                      <ArrowRight className="w-3 h-3 text-[#6e7681] mt-1 flex-shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Entry Placeholder */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-dashed border-[#333]">
        <div className="text-center text-[#6e7681]">
          <p className="text-sm">New entries will be added here as implementation progresses.</p>
          <p className="text-xs mt-2">Use this log to track decisions, blockers, and breakthroughs.</p>
        </div>
      </section>
    </div>
  );
}
