"use client";

import { useState } from "react";
import { Ticket, List } from "lucide-react";
import dynamic from "next/dynamic";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

// Dynamically import ticket components
const ticketComponents: Record<string, React.ComponentType> = {
  "207": dynamic(() => import("@/components/tickets/ticket-207")),
  "203": dynamic(() => import("@/components/tickets/ticket-203")),
  "202": dynamic(() => import("@/components/tickets/ticket-202")),
  "201": dynamic(() => import("@/components/tickets/ticket-201")),
  "199": dynamic(() => import("@/components/tickets/ticket-199")),
  "193": dynamic(() => import("@/components/tickets/ticket-193")),
  "192": dynamic(() => import("@/components/tickets/ticket-192")),
  "191": dynamic(() => import("@/components/tickets/ticket-191")),
  "173": dynamic(() => import("@/components/tickets/ticket-173")),
};

interface TicketMeta {
  id: string;
  title: string;
  status: "done" | "in-progress" | "todo" | "paused";
}

const tickets: TicketMeta[] = [
  { id: "207", title: "VK Chat UI Architecture Research", status: "done" },
  { id: "203", title: "Multi-Agent Orchestration", status: "in-progress" },
  { id: "202", title: "Vibe Kanban Integration", status: "done" },
  { id: "201", title: "Direct Mode Implementation", status: "done" },
  { id: "199", title: "Session Memory System", status: "in-progress" },
  { id: "193", title: "Voice System Enhancement", status: "done" },
  { id: "192", title: "Claude Code Skills", status: "in-progress" },
  { id: "191", title: "My Jarvis App Setup", status: "done" },
  { id: "173", title: "Agent Workspace Architecture", status: "done" },
];

const statusColors: Record<string, string> = {
  done: "bg-[#238636] text-white",
  "in-progress": "bg-[#1f6feb] text-white",
  todo: "bg-[#6e7681] text-white",
  paused: "bg-[#3b3b00] text-[#fbbf24]",
};

// Ticket list component - reused in sidebar and sheet
function TicketList({
  selectedTicketId,
  onSelect
}: {
  selectedTicketId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      {tickets.map((ticket) => (
        <button
          key={ticket.id}
          onClick={() => onSelect(ticket.id)}
          className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
            selectedTicketId === ticket.id
              ? "bg-[#252525]"
              : "hover:bg-[#1e1e1e]"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center mt-1">
              <Ticket
                className={`w-4 h-4 ${
                  selectedTicketId === ticket.id
                    ? "text-[#58a6ff]"
                    : "text-[#6e7681]"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-[#e6edf3]">
                #{ticket.id}
              </div>
              <div className="text-sm text-[#8b949e] truncate">
                {ticket.title}
              </div>
              <span
                className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${
                  statusColors[ticket.status]
                }`}
              >
                {ticket.status}
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export default function ErezTicketsPage() {
  const [selectedTicketId, setSelectedTicketId] = useState<string>("207");
  const { fileListOpen, openFileList, closeFileList } = useMobileNav();

  const SelectedComponent = ticketComponents[selectedTicketId];
  const selectedTicket = tickets.find((t) => t.id === selectedTicketId);

  const handleSelectTicket = (id: string) => {
    setSelectedTicketId(id);
    closeFileList();
  };

  return (
    <div className="flex h-full">
      {/* Left Panel - Tickets List - hidden on mobile */}
      <div className="hidden md:flex w-80 border-r border-[#333] flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Erez&apos;s Tickets</h1>
          <p className="text-sm text-[#6e7681] mt-1">Active development tickets</p>
        </div>

        {/* Tickets List */}
        <TicketList selectedTicketId={selectedTicketId} onSelect={setSelectedTicketId} />
      </div>

      {/* Right Panel - Ticket Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Mobile sub-header with ticket selector */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[#333] bg-[#1a1a1a] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#e6edf3]">Erez&apos;s Tickets</span>
          </div>
          <button
            onClick={openFileList}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#252525] text-[#8b949e] hover:text-white transition-colors"
          >
            <List className="w-4 h-4" />
            <span className="text-sm">#{selectedTicketId}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            {SelectedComponent ? (
              <SelectedComponent />
            ) : (
              <div className="text-[#8b949e]">Select a ticket to view</div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sheet for Ticket Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Ticket">
        <TicketList selectedTicketId={selectedTicketId} onSelect={handleSelectTicket} />
      </MobileSheet>
    </div>
  );
}
