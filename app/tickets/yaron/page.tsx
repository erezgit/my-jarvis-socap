"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Ticket, List } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileSheet } from "@/components/ui/mobile-sheet";

interface Step {
  text: string;
  done: boolean;
}

interface TicketType {
  id: number;
  title: string;
  status: "done" | "in-progress" | "todo" | "paused";
  steps: Step[];
  requirements: React.ReactNode;
  architecture: React.ReactNode;
  testing: React.ReactNode;
  log: React.ReactNode;
}

const allTickets: TicketType[] = [
  {
    id: 1,
    title: "Sample Ticket",
    status: "todo",
    steps: [
      { text: "Step 1", done: false },
      { text: "Step 2", done: false },
      { text: "Step 3", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Add your ticket requirements here.
        </p>
      </>
    ),
    architecture: (
      <>
        <p className="text-sm text-[#8b949e]">Architecture details go here.</p>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Test case 1</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Test case 2</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026</div>
          <div className="text-sm text-[#58a6ff] font-medium">Ticket Created</div>
          <p className="text-sm text-[#8b949e]">Initial ticket setup</p>
        </div>
      </div>
    ),
  },
];

const archivedTickets: TicketType[] = [];

const statusConfig = {
  "done": { icon: "✓", color: "text-[#3fb950]", badge: "bg-[#238636] text-white", label: "Done" },
  "in-progress": { icon: "○", color: "text-[#58a6ff]", badge: "bg-[#1f6feb] text-white", label: "In Progress" },
  "todo": { icon: "○", color: "text-[#6e7681]", badge: "bg-[#333] text-[#8b949e]", label: "Todo" },
  "paused": { icon: "⏸", color: "text-[#f59e0b]", badge: "bg-[#9e6a03] text-white", label: "Paused" },
};

type View = "tickets" | "archive";

// Ticket list component - reused in sidebar and sheet
function TicketListComponent({
  ticketList,
  selectedTicketId,
  onSelect
}: {
  ticketList: TicketType[];
  selectedTicketId: number | null;
  onSelect: (id: number) => void;
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      {ticketList.length === 0 ? (
        <div className="p-4 text-center text-[#6e7681]">
          No tickets yet
        </div>
      ) : (
        ticketList.map((ticket) => {
          const status = statusConfig[ticket.status];
          return (
            <div
              key={ticket.id}
              onClick={() => onSelect(ticket.id)}
              className={`p-4 cursor-pointer transition-colors border-b border-[#333] ${
                selectedTicketId === ticket.id
                  ? "bg-[#252525]"
                  : "hover:bg-[#1e1e1e]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-lg font-bold min-w-[24px] ${status.color}`}>
                  {status.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#e6edf3]">
                    #{ticket.id} {ticket.title}
                  </div>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-0.5 text-xs rounded bg-[#1a3b5c] text-[#58a6ff]">
                      Roadmap
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default function YaronTicketsDashboard() {
  const [currentView, setCurrentView] = useState<View>("tickets");
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(allTickets[0]?.id || null);
  const { fileListOpen, openFileList, closeFileList } = useMobileNav();

  const ticketList = currentView === "tickets" ? allTickets : archivedTickets;
  const selectedTicket = ticketList.find(t => t.id === selectedTicketId) || ticketList[0];

  const handleTicketClick = (ticketId: number) => {
    setSelectedTicketId(ticketId);
    closeFileList();
  };

  return (
    <div className="flex h-full">
      {/* Left Panel - Ticket List - hidden on mobile */}
      <div className="hidden md:flex w-80 border-r border-[#333] flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Yaron&apos;s Tickets</h1>
          <div className="flex gap-2 mt-3">
            <Button
              variant={currentView === "tickets" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("tickets");
                setSelectedTicketId(allTickets[0]?.id || null);
              }}
              className={currentView === "tickets" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Tickets
            </Button>
            <Button
              variant={currentView === "archive" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("archive");
                setSelectedTicketId(archivedTickets[0]?.id || null);
              }}
              className={currentView === "archive" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Archive
            </Button>
          </div>
        </div>

        {/* Ticket List */}
        <TicketListComponent
          ticketList={ticketList}
          selectedTicketId={selectedTicketId}
          onSelect={setSelectedTicketId}
        />
      </div>

      {/* Right Panel - Roadmap */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Mobile sub-header with ticket selector */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[#333] bg-[#1a1a1a] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#e6edf3]">Yaron&apos;s Tickets</span>
          </div>
          <button
            onClick={openFileList}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#252525] text-[#8b949e] hover:text-white transition-colors"
          >
            <List className="w-4 h-4" />
            <span className="text-sm">#{selectedTicketId}</span>
          </button>
        </div>

        {selectedTicket ? (
          <div className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Ticket Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-[#60a5fa]">
                    #{selectedTicket.id} {selectedTicket.title}
                  </h1>
                  <span className="text-sm text-[#6e7681]">Roadmap</span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusConfig[selectedTicket.status].badge}`}>
                  {statusConfig[selectedTicket.status].label}
                </span>
              </div>

              {/* Implementation Steps */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-lg md:text-xl font-semibold text-[#60a5fa] mb-3">Implementation Steps</h2>
                <div className="space-y-3">
                  {selectedTicket.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className={`text-lg ${step.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                        {step.done ? "✓" : "○"}
                      </span>
                      <span className={`text-sm ${step.done ? "text-[#8b949e]" : "text-[#e6edf3]"}`}>
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Requirements */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-lg md:text-xl font-semibold text-[#60a5fa] mb-3">Requirements</h2>
                {selectedTicket.requirements}
              </section>

              {/* Architecture */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-lg md:text-xl font-semibold text-[#60a5fa] mb-3">Architecture</h2>
                {selectedTicket.architecture}
              </section>

              {/* Testing */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-lg md:text-xl font-semibold text-[#60a5fa] mb-3">Testing</h2>
                {selectedTicket.testing}
              </section>

              {/* Log */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-lg md:text-xl font-semibold text-[#60a5fa] mb-3">Log</h2>
                {selectedTicket.log}
              </section>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-[#6e7681]">Select a ticket to view details</p>
          </div>
        )}
      </div>

      {/* Mobile Sheet for Ticket Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Ticket">
        <div className="p-4 border-b border-[#333]">
          <div className="flex gap-2">
            <Button
              variant={currentView === "tickets" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("tickets");
                setSelectedTicketId(allTickets[0]?.id || null);
              }}
              className={currentView === "tickets" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Tickets
            </Button>
            <Button
              variant={currentView === "archive" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("archive");
                setSelectedTicketId(archivedTickets[0]?.id || null);
              }}
              className={currentView === "archive" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Archive
            </Button>
          </div>
        </div>
        <TicketListComponent
          ticketList={ticketList}
          selectedTicketId={selectedTicketId}
          onSelect={handleTicketClick}
        />
      </MobileSheet>
    </div>
  );
}
