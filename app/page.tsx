"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

// Sample ticket data - in a real app this would come from an API
const allTickets = [
  { id: 170, title: "170 🚧 Client-Side Keepalive", done: false },
  { id: 171, title: "171 ✅ Agent Orchestration Workflow", done: true },
  { id: 172, title: "172 ✅ Persistent Memory System", done: true },
  { id: 173, title: "173 ⏸️ Agent Message Streaming Pause", done: false },
  { id: 174, title: "174 ✅ Admin Version Management", done: true },
  { id: 175, title: "175 ✅ Orchestration Infographics", done: true },
  { id: 176, title: "176 ✅ Vibe Kanban Cross-Session", done: true },
  { id: 177, title: "177 🤖 Always-On Jarvis Vibe Kanban", done: false },
  { id: 178, title: "178 🔔 Vibe Kanban Notification Hook", done: false },
  { id: 179, title: "179 ✅ Users Table Update", done: true },
  { id: 180, title: "180 🚀 Deploy to Dev", done: false },
];

const activeTickets = [
  {
    id: 182,
    title: "182 🔍 VK Chat Streaming Research",
    syncStatus: "ahead",
    desc: "NEW: Find how Vibe Kanban handles streaming - compare to our implementation",
    status: "active",
    statusLabel: "Agent Running",
    progress: [
      { text: "Find VK source code on GitHub", done: false },
      { text: "Locate chat/streaming components", done: false },
      { text: "Analyze SSE/fetch streaming approach", done: false },
      { text: "Identify key difference from our code", done: false },
    ],
    files: [],
  },
  {
    id: 173,
    title: "173 ⏸️ Agent Message Streaming Pause",
    syncStatus: "synced",
    desc: "KEY FINDING: VK uses WebSocket + JSON Patch, we use bundled NDJSON. Fix: message queue with delay.",
    status: "research",
    statusLabel: "Research Done",
    progress: [
      { text: "Confirmed: same SDK, VK streams correctly", done: true },
      { text: "Tested sleep pattern in VK - delays visible", done: true },
      { text: "Found key difference: WebSocket + JSON Patch vs NDJSON", done: true },
      { text: "Solution identified: message queue with 50ms delay", done: true },
    ],
    files: [
      { name: "1-roadmap.html", href: "/tickets/173" },
      { name: "2-investigation.html", href: "#" },
      { name: "3-batching.html", href: "#" },
      { name: "4-vk-research.html", href: "#" },
    ],
  },
];

const completedTickets = [
  "179 Users Table HTML Update",
  "181 Web Speech API Research",
  "172 Persistent Memory System",
  "171 Agent Orchestration Workflow",
  "176 Vibe Kanban Notification Research",
  "175 Orchestration Infographics",
  "174 Admin Version Management",
  "167 Agent File Preview Control",
];

const kanbanColumns = [
  {
    title: "To Do",
    dotColor: "bg-[#6e7681]",
    tickets: [
      {
        title: "172 🧠 Persistent Memory System",
        desc: "Yaron's PR - code analyzed, pending discussion",
        tag: "waiting",
        tagLabel: "Waiting on Yaron",
      },
    ],
  },
  {
    title: "In Progress",
    dotColor: "bg-[#58a6ff]",
    tickets: [],
  },
  {
    title: "In Review",
    dotColor: "bg-[#d29922]",
    tickets: [
      {
        title: "173 ⏸️ Agent Message Streaming Pause",
        desc: "Testing prompt-based single-tool approach",
        tag: "active",
        tagLabel: "Active - Testing",
      },
      {
        title: "181 🎙️ Web Speech API",
        desc: "Research complete. Ready for implementation.",
        tag: "research",
        tagLabel: "Research Done",
      },
    ],
  },
  {
    title: "Done",
    dotColor: "bg-[#3fb950]",
    tickets: [
      { title: "171 ✅ Agent Orchestration", desc: "", tag: "", tagLabel: "" },
      { title: "176 ✅ Notification Research", desc: "", tag: "", tagLabel: "" },
      { title: "175 ✅ Infographics", desc: "", tag: "", tagLabel: "" },
      { title: "174 ✅ Version Management", desc: "", tag: "", tagLabel: "" },
      { title: "167 ✅ File Preview", desc: "", tag: "", tagLabel: "" },
    ],
  },
];

type View = "all" | "priority" | "board";

export default function TicketsDashboard() {
  const [currentView, setCurrentView] = useState<View>("priority");

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Tickets Dashboard</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 11, 2026 07:45</span>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 px-5 py-3 border-b border-[#333]">
        <Button
          variant={currentView === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentView("all")}
          className={currentView === "all" ? "bg-[#238636] border-[#238636] text-white hover:bg-[#2ea043]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
        >
          All Tickets
        </Button>
        <Button
          variant={currentView === "priority" ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentView("priority")}
          className={currentView === "priority" ? "bg-[#238636] border-[#238636] text-white hover:bg-[#2ea043]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
        >
          Priority List
        </Button>
        <Button
          variant={currentView === "board" ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentView("board")}
          className={currentView === "board" ? "bg-[#238636] border-[#238636] text-white hover:bg-[#2ea043]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
        >
          Kanban Board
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
              🔥 Active Now (2 Agents Running)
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
                      <div key={i} className={`step ${step.done ? "done" : "pending"}`}>
                        {step.text}
                      </div>
                    ))}
                  </div>
                </div>
                <span className={`priority-status ${ticket.status}`}>{ticket.statusLabel}</span>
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

      {/* Kanban Board View */}
      {currentView === "board" && (
        <div className="grid grid-cols-4 h-[calc(100vh-120px)]">
          {kanbanColumns.map((column) => (
            <div key={column.title} className="border-r border-[#333] last:border-r-0 overflow-y-auto">
              {/* Column Header */}
              <div className="flex items-center justify-between px-4 py-3 sticky top-0 bg-background z-10">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`}></span>
                  <span className="text-sm text-[#8b949e]">{column.title}</span>
                </div>
                <span className="text-xs text-[#6e7681] bg-[#333] px-2 py-0.5 rounded-lg">
                  {column.tickets.length}
                </span>
              </div>

              {/* Tickets */}
              <div className="p-2">
                {column.tickets.map((ticket, idx) => (
                  <div key={idx} className="bg-card rounded-lg p-3 mb-2">
                    <div className="text-sm font-medium text-[#e6edf3] mb-2">{ticket.title}</div>
                    {ticket.desc && <div className="text-[13px] text-[#7d8590] leading-relaxed">{ticket.desc}</div>}
                    {ticket.tag && <span className={`tag ${ticket.tag}`}>{ticket.tagLabel}</span>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
