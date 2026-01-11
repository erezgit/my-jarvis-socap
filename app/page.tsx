"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

// Sample ticket data - in a real app this would come from an API
const allTickets = [
  { id: 190, title: "190 📄 Jarvis KB Docs Sync", done: false },
  { id: 189, title: "189 🔧 Vite Docker Preview Research", done: false },
  { id: 188, title: "188 🎨 Dynamic UI Rendering Research", done: false },
  { id: 187, title: "187 ✅ Agent-Controlled UI Research", done: true },
  { id: 185, title: "185 ✅ Admin Panel Version Display", done: true },
  { id: 184, title: "184 ✅ Jarvis KB Dashboard Conversion", done: true },
  { id: 183, title: "183 ✅ Version Validation Audit", done: true },
  { id: 177, title: "177 ⏸️ Always-On Jarvis Vibe Kanban", done: false },
  { id: 178, title: "178 ⏸️ Vibe Kanban Notification Hook", done: false },
  { id: 173, title: "173 ⏸️ Agent Message Streaming Pause", done: false },
  { id: 170, title: "170 🚧 Client-Side Keepalive", done: false },
];

interface TicketFile {
  name: string;
  href: string;
}

interface ActiveTicket {
  id: number;
  title: string;
  syncStatus: string;
  desc: string;
  status: string;
  statusLabel: string;
  progress: { text: string; done: boolean }[];
  files: TicketFile[];
}

const activeTickets: ActiveTicket[] = [
  {
    id: 190,
    title: "190 📄 Jarvis KB Docs Sync",
    syncStatus: "ahead",
    desc: "Sync all documentation from docs/ directory into jarvis-kb pages with correct content and styling",
    status: "active",
    statusLabel: "Agent Running",
    progress: [
      { text: "Read all docs in docs/ directory", done: false },
      { text: "Update /deployment page with real content", done: false },
      { text: "Update /architecture page", done: false },
      { text: "Update /product page", done: false },
      { text: "Update /research page", done: false },
      { text: "Ensure consistent header styling", done: false },
      { text: "Verify build passes", done: false },
    ],
    files: [],
  },
  {
    id: 189,
    title: "189 🔧 Vite Docker Preview Research",
    syncStatus: "ahead",
    desc: "Research best practices for running Vite dev server in Docker for live React preview",
    status: "active",
    statusLabel: "Agent Running",
    progress: [
      { text: "Research Vite in Docker best practices", done: false },
      { text: "Research live preview architecture", done: false },
      { text: "Research Fly.io specific setup", done: false },
      { text: "Research agent-controlled file writing", done: false },
      { text: "Research performance optimization", done: false },
      { text: "Create findings document", done: false },
    ],
    files: [],
  },
  {
    id: 188,
    title: "188 🎨 Dynamic UI Rendering Research",
    syncStatus: "synced",
    desc: "Find best way for agents to dynamically render React UIs - WebContainers, Sandpack, Lovable-style",
    status: "review",
    statusLabel: "In Review",
    progress: [
      { text: "Research WebContainers (StackBlitz)", done: true },
      { text: "Research Sandpack (CodeSandbox)", done: true },
      { text: "Analyze how Lovable/v0 work", done: true },
      { text: "Evaluate Vite-in-Docker option", done: true },
      { text: "Create comparison table", done: true },
      { text: "Write recommendation", done: true },
    ],
    files: [],
  },
];

const completedTickets = [
  "187 Agent-Controlled UI Research",
  "185 Admin Panel Version Display",
  "184 Jarvis KB Dashboard Conversion",
  "183 Version Validation Audit",
  "172 Persistent Memory System",
  "171 Agent Orchestration Workflow",
  "176 Vibe Kanban Cross-Session",
  "175 Orchestration Infographics",
  "174 Admin Version Management",
];

type View = "all" | "priority";

export default function TicketsDashboard() {
  const [currentView, setCurrentView] = useState<View>("all");

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Tickets Dashboard</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026 01:55</span>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 px-5 py-3 border-b border-[#333]">
        <Button
          variant={currentView === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentView("all")}
          className={currentView === "all" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
        >
          All Tickets
        </Button>
        <Button
          variant={currentView === "priority" ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentView("priority")}
          className={currentView === "priority" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
        >
          Priority List
        </Button>
      </div>

      {/* All Tickets View */}
      {currentView === "all" && (
        <div className="p-5 max-w-[800px]">
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
              📂 All Tickets (Last 10)
            </h2>
            {allTickets.map((ticket) => (
              <div key={ticket.id} className="flex items-start gap-3 p-3 bg-card rounded-lg mb-2">
                <span className={`text-lg font-bold min-w-[24px] ${ticket.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                  {ticket.done ? "✓" : "○"}
                </span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#e6edf3]">{ticket.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Priority List View */}
      {currentView === "priority" && (
        <div className="p-5 max-w-[800px]">
          {/* Active Now Section */}
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
              🔥 Active Now (3 Tickets)
            </h2>
            {activeTickets.map((ticket, idx) => (
              <div key={ticket.id} className="flex items-start gap-3 p-3 bg-card rounded-lg mb-2">
                <span className="text-lg font-bold text-[#58a6ff] min-w-[24px]">{idx + 1}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#e6edf3] mb-1">
                    {ticket.title}
                    <span className={`sync-status ml-2 ${ticket.syncStatus}`}>{ticket.syncStatus === "ahead" ? "agent ahead" : "synced"}</span>
                  </div>
                  {ticket.files.length > 0 && (
                    <div className="my-1">
                      {ticket.files.map((file) => (
                        <a key={file.name} href={file.href} className="file-tag">
                          {file.name}
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="text-xs text-[#7d8590]">{ticket.desc}</div>
                  <div className="mt-2 text-xs leading-relaxed">
                    {ticket.progress.map((step, i) => (
                      <div key={i} className="flex items-center gap-2 py-0.5">
                        <span className={step.done ? "text-[#3fb950]" : "text-[#6e7681]"}>
                          {step.done ? "✓" : "○"}
                        </span>
                        <span className={step.done ? "text-[#7d8590]" : "text-[#8b949e]"}>
                          {step.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <span className="bg-[#238636] text-white text-xs px-2 py-1 rounded-md font-medium">
                  {ticket.statusLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Up Next Section */}
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
              📋 Up Next
            </h2>
            <div className="flex items-start gap-3 p-3 bg-card rounded-lg mb-2 opacity-70">
              <span className="text-lg font-bold text-[#6e7681] min-w-[24px]">-</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-[#8b949e]">No tickets queued</div>
              </div>
            </div>
          </div>

          {/* Backlog Section */}
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
              📦 Backlog
            </h2>
            <div className="flex items-start gap-3 p-3 bg-card rounded-lg mb-2 opacity-70">
              <span className="text-lg font-bold text-[#6e7681] min-w-[24px]">-</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-[#8b949e]">Ideas and future work go here</div>
                <div className="text-xs text-[#7d8590]">Not in Vibe Kanban yet - just tracked locally</div>
              </div>
            </div>
          </div>

          {/* Recently Completed Section */}
          <div className="mb-6 mt-8 opacity-70">
            <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
              ✅ Recently Completed
            </h2>
            {completedTickets.map((ticket) => (
              <div key={ticket} className="flex items-center gap-2 px-3 py-2 text-[13px] text-[#7d8590]">
                <span className="text-[#3fb950]">✓</span>
                {ticket}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
