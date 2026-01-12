"use client";

import Link from "next/link";

export default function TicketsIndex() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center space-y-8">
        <h1 className="text-2xl font-bold text-[#e0e0e0]">Tickets</h1>
        <p className="text-[#8b949e]">Select a ticket board:</p>
        <div className="flex gap-6">
          <Link
            href="/tickets/erez"
            className="flex flex-col items-center gap-3 p-6 bg-[#1e1e1e] rounded-lg border border-[#333] hover:border-[#58a6ff] transition-colors"
          >
            <div className="w-16 h-16 rounded-lg bg-[#58a6ff] flex items-center justify-center text-white font-bold text-2xl">
              E
            </div>
            <span className="text-[#e6edf3] font-medium">Erez&apos;s Tickets</span>
          </Link>
          <Link
            href="/tickets/yaron"
            className="flex flex-col items-center gap-3 p-6 bg-[#1e1e1e] rounded-lg border border-[#333] hover:border-[#a78bfa] transition-colors"
          >
            <div className="w-16 h-16 rounded-lg bg-[#a78bfa] flex items-center justify-center text-white font-bold text-2xl">
              Y
            </div>
            <span className="text-[#e6edf3] font-medium">Yaron&apos;s Tickets</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
