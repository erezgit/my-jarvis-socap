import Link from "next/link";

import Ticket173 from "@/components/tickets/ticket-173";
import Ticket191 from "@/components/tickets/ticket-191";
import Ticket192 from "@/components/tickets/ticket-192";
import Ticket193 from "@/components/tickets/ticket-193";
import Ticket199 from "@/components/tickets/ticket-199";
import Ticket201 from "@/components/tickets/ticket-201";
import Ticket202 from "@/components/tickets/ticket-202";
import Ticket203 from "@/components/tickets/ticket-203";
import Ticket207 from "@/components/tickets/ticket-207";

const ticketComponents: Record<string, React.ReactNode> = {
  "173": <Ticket173 />,
  "191": <Ticket191 />,
  "192": <Ticket192 />,
  "193": <Ticket193 />,
  "199": <Ticket199 />,
  "201": <Ticket201 />,
  "202": <Ticket202 />,
  "203": <Ticket203 />,
  "207": <Ticket207 />,
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TicketPage({ params }: PageProps) {
  const { id } = await params;
  const ticketComponent = ticketComponents[id];

  if (!ticketComponent) {
    return (
      <div className="min-h-screen p-5">
        <Link href="/" className="text-[#58a6ff] hover:underline mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        <div className="bg-card rounded-lg p-6">
          <h1 className="text-xl font-bold text-[#e0e0e0]">Ticket not found</h1>
          <p className="text-[#7d8590] mt-2">Ticket #{id} does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 max-w-[1000px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333] mb-6">
        <Link href="/" className="text-[#58a6ff] hover:underline text-sm">
          ← Dashboard
        </Link>
      </div>

      {/* Ticket Content */}
      {ticketComponent}
    </div>
  );
}
