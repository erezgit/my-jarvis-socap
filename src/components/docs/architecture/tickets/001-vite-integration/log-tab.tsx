"use client";

import { ScrollText, Calendar, ArrowRight } from "lucide-react";

interface LogEntry {
  date: string;
  title: string;
  details: string[];
  type: "milestone" | "discovery" | "blocker" | "fix";
}

const logEntries: LogEntry[] = [
  {
    date: "Jan 31, 2026",
    title: "Root Cause Found: WebSocket Path Mismatch",
    type: "discovery",
    details: [
      "Tested WebSocket connections directly inside container",
      "ws://localhost:5173 → TIMEOUT",
      "ws://localhost:5173/preview/vite-ws → CONNECTED",
      "Proxy connects to wrong path - missing /preview/vite-ws",
      "Fix: Update VITE_WS_URL in vite-proxy-handler.ts",
    ],
  },
  {
    date: "Jan 30, 2026",
    title: "HMR Broken on New Users",
    type: "blocker",
    details: [
      "yaronapp (newly provisioned) has broken HMR",
      "erezdev (v2.0.12) works fine",
      "Both have identical code and configs",
      "Ruled out: Vite version, configs, env vars, tokens",
    ],
  },
  {
    date: "Jan 30, 2026",
    title: "Fixed WebSocket Message Type",
    type: "fix",
    details: [
      "Browser received '[object Blob]' instead of JSON",
      "Root cause: Node.js ws sends Buffer as binary frame",
      "Fix: Check isBinary, convert Buffer→string for text",
      "HMR now works on erezdev",
    ],
  },
  {
    date: "Jan 29, 2026",
    title: "Vite Integration Complete",
    type: "milestone",
    details: [
      "Vite dev server running on Fly.io containers",
      "WebSocket proxy relays HMR to browser",
      "HTTP proxy serves static files via /preview/*",
      "Iframe shows my-jarvis-app in frontend",
    ],
  },
  {
    date: "Jan 29, 2026",
    title: "Ported VK Architecture",
    type: "milestone",
    details: [
      "Studied VK Rust implementation (working reference)",
      "Ported to Express/Hono + ws package",
      "Same pattern: separate Vite process + proxy",
    ],
  },
];

function getTypeColor(type: LogEntry["type"]) {
  switch (type) {
    case "milestone": return "#3fb950";
    case "discovery": return "#f59e0b";
    case "blocker": return "#f85149";
    case "fix": return "#58a6ff";
    default: return "#6e7681";
  }
}

export default function LogTab() {
  return (
    <div className="space-y-6">
      {/* Log Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <ScrollText className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Development Log</h2>
        </div>
        <p className="text-sm text-[#8b949e]">
          Key milestones, discoveries, and fixes during implementation.
        </p>
      </section>

      {/* Timeline */}
      <section className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-[#333]" />

        <div className="space-y-6">
          {logEntries.map((entry, i) => (
            <div key={i} className="relative pl-10">
              <div
                className="absolute left-2 w-4 h-4 rounded-full border-2 bg-[#0d1117]"
                style={{ borderColor: getTypeColor(entry.type) }}
              />

              <div className="bg-[#1e1e1e] rounded-xl p-4">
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
                    {entry.type}
                  </span>
                </div>

                <h3 className="text-md font-medium text-[#e6edf3] mb-3">{entry.title}</h3>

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
    </div>
  );
}
