"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Ticket } from "lucide-react";
import type { Components } from "react-markdown";

interface TicketInfo {
  id: string;
  title: string;
  status: string;
  content: string;
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-2xl font-bold text-[#60a5fa] mb-4 mt-6 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-semibold text-[#60a5fa] mb-3 mt-6">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-medium text-[#60a5fa] mb-2 mt-4">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-[#e0e0e0] mb-4 leading-relaxed">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-1 text-[#e0e0e0]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-1 text-[#e0e0e0]">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-[#e0e0e0]">
      {children}
    </li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-[#58a6ff] hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  code: ({ className, children }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-[#1e1e1e] text-[#e0e0e0] px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      );
    }
    return (
      <code className="text-[#c9d1d9]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-[#0d1117] border border-[#333] rounded-lg p-4 mb-4 overflow-x-auto text-sm font-mono">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#58a6ff] pl-4 my-4 text-[#8b949e] italic">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full border-collapse">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#252525]">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-[#333]">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-[#333]">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2 text-left text-[#e0e0e0] font-medium border border-[#333]">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2 text-[#8b949e] border border-[#333]">
      {children}
    </td>
  ),
  hr: () => (
    <hr className="border-[#333] my-6" />
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">
      {children}
    </strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#8b949e]">
      {children}
    </em>
  ),
};

const statusColors: Record<string, string> = {
  complete: "bg-[#238636] text-white",
  done: "bg-[#238636] text-white",
  "in-progress": "bg-[#1f6feb] text-white",
  inprogress: "bg-[#1f6feb] text-white",
  todo: "bg-[#6e7681] text-white",
  paused: "bg-[#3b3b00] text-[#fbbf24]",
};

export default function ErezTicketsPage() {
  const [tickets, setTickets] = useState<TicketInfo[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<TicketInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTickets() {
      try {
        const response = await fetch("/api/tickets");
        const data = await response.json();
        setTickets(data);
        if (data.length > 0) {
          setSelectedTicket(data[0]);
        }
      } catch (error) {
        console.error("Error fetching tickets:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  return (
    <div className="flex h-full">
      {/* Left Panel - Tickets List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Erez&apos;s Tickets</h1>
          <p className="text-sm text-[#6e7681] mt-1">Active development tickets</p>
        </div>

        {/* Tickets List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-[#8b949e]">Loading tickets...</div>
          ) : tickets.length === 0 ? (
            <div className="p-4 text-center">
              <Ticket className="w-8 h-8 text-[#6e7681] mx-auto mb-2" />
              <p className="text-[#8b949e] text-sm">No tickets found</p>
            </div>
          ) : (
            <div>
              {tickets.map((ticket) => (
                <button
                  key={ticket.id}
                  onClick={() => setSelectedTicket(ticket)}
                  className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                    selectedTicket?.id === ticket.id
                      ? "bg-[#252525]"
                      : "hover:bg-[#1e1e1e]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center mt-1">
                      <Ticket className={`w-4 h-4 ${
                        selectedTicket?.id === ticket.id
                          ? "text-[#58a6ff]"
                          : "text-[#6e7681]"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#e6edf3] truncate">
                        {ticket.title}
                      </div>
                      <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${
                        statusColors[ticket.status.toLowerCase()] || statusColors.todo
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Ticket Content */}
      <div className="flex-1 overflow-hidden">
        {selectedTicket ? (
          <div className="h-full overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto">
              {/* Ticket Header */}
              <div className="flex items-center gap-3 mb-6">
                <h1 className="text-2xl font-bold text-[#60a5fa]">
                  {selectedTicket.title}
                </h1>
                <span className={`text-xs px-3 py-1 rounded ${
                  statusColors[selectedTicket.status.toLowerCase()] || statusColors.todo
                }`}>
                  {selectedTicket.status}
                </span>
              </div>

              {/* Markdown Content */}
              <div className="bg-[#252525] border border-[#333] rounded-lg p-6">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {selectedTicket.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-[#8b949e]">
              {loading ? "Loading..." : "Select a ticket to view its content"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
