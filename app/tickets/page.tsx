"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Sample ticket data - in a real app this would come from an API
const allTickets = [
  { id: 194, title: "194 📄 Skills Page - Render Markdown in App", done: false },
  { id: 193, title: "193 🎯 Vibe Kanban Orchestration Process", done: false },
  { id: 192, title: "192 ✅ Claude Code Skills Implementation", done: true },
  { id: 191, title: "191 🎨 Vite Live Preview", done: false },
  { id: 190, title: "190 ✅ Jarvis KB Docs Sync", done: true },
  { id: 189, title: "189 ✅ Vite Docker Preview Research", done: true },
  { id: 188, title: "188 ✅ Dynamic UI Rendering Research", done: true },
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
    id: 194,
    title: "194 📄 Skills Page - Render Markdown in App",
    syncStatus: "no worktree",
    desc: "Create /skills route in My Jarvis App that reads and renders skill markdown files from .claude/skills/ with styled components",
    status: "inprogress",
    statusLabel: "In Progress",
    progress: [
      { text: "Create /skills page listing all skills", done: false },
      { text: "Create /skills/[slug] dynamic route", done: false },
      { text: "Read markdown from ../../.claude/skills/[slug]/SKILL.md", done: false },
      { text: "Install react-markdown for rendering", done: false },
      { text: "Style markdown with custom components (headers, code, tables)", done: false },
      { text: "Test with deployment skill", done: false },
    ],
    files: [],
  },
  {
    id: 193,
    title: "193 🎯 Vibe Kanban Orchestration Process",
    syncStatus: "synced",
    desc: "Document the complete agent orchestration workflow step-by-step",
    status: "inprogress",
    statusLabel: "In Progress",
    progress: [
      { text: "Step 1: Create ticket in my-jarvis-app", done: true },
      { text: "Step 2: Commit ticket to git (agent needs it)", done: false },
      { text: "Step 3: Create VK task with instructions", done: false },
      { text: "Step 4: Dispatch agent (start_workspace_session)", done: false },
      { text: "Step 5: Agent clones repo into worktree", done: false },
      { text: "Step 6: Agent does work, commits to branch", done: false },
      { text: "Step 7: Jarvis checks worktree or sends follow-up", done: false },
      { text: "Step 8: Merge agent branch to main", done: false },
      { text: "Step 9: Cleanup worktree (after user confirms)", done: false },
    ],
    files: [],
  },
  {
    id: 192,
    title: "192 🔍 Claude Code Skills Implementation",
    syncStatus: "synced",
    desc: "Set up Claude Code Skills to replace our /guides/ trigger system",
    status: "inprogress",
    statusLabel: "In Progress",
    progress: [
      { text: "Research complete - Skills are markdown files in .claude/skills/", done: true },
      { text: "Create .claude/skills/ folder at root my-jarvis level", done: true },
      { text: "Create first Skill: browser-control (navigate tabs)", done: true },
      { text: "Create Skill: fly-io-operations (from guide 05)", done: true },
      { text: "Create Skill: vibe-kanban-orchestration (from guide 06)", done: true },
      { text: "Test Skills trigger automatically on relevant requests", done: true },
      { text: "Remove Section 9 triggers from CLAUDE.md", done: true },
    ],
    files: [],
  },
  {
    id: 191,
    title: "191 🎨 Vite Live Preview",
    syncStatus: "synced",
    desc: "Implement live Vite preview in file preview panel for React projects",
    status: "todo",
    statusLabel: "Todo",
    progress: [
      { text: "Add Vite dev server to container Dockerfile", done: false },
      { text: "Configure Vite for Docker (usePolling, host 0.0.0.0)", done: false },
      { text: "Expose Vite port (5173) alongside existing ports", done: false },
      { text: "Add iframe component to file preview panel", done: false },
      { text: "Auto-detect React projects and start Vite", done: false },
      { text: "Handle CORS for iframe embedding", done: false },
    ],
    files: [],
  },
];

const completedTickets = [
  "189 Vite Docker Preview Research",
  "190 Jarvis KB Docs Sync",
  "188 Dynamic UI Rendering Research",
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
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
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
              <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
                <div className="flex items-start gap-3 p-3 bg-card rounded-lg mb-2 hover:bg-[#2a2a2a] cursor-pointer transition-colors">
                  <span className={`text-lg font-bold min-w-[24px] ${ticket.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                    {ticket.done ? "✓" : "○"}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#e6edf3]">{ticket.title}</div>
                  </div>
                </div>
              </Link>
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
              🔥 Active Now (1 Ticket)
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
