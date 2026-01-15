"use client";

import {
  HardDrive,
  RefreshCw,
  Table,
  ArrowRight,
} from "lucide-react";
import { databaseTables } from "./data";

export default function DatabaseTab() {
  return (
    <div className="space-y-6">
      {/* Database Location */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Database Schema</h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 flex-1">
            <div className="flex items-center gap-3">
              <HardDrive className="w-5 h-5 text-[#58a6ff]" />
              <div>
                <span className="text-sm text-[#e6edf3]">SQLite Location:</span>
                <code className="text-sm text-[#8b949e] font-mono ml-2">./data/vibe-kanban.db</code>
              </div>
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#3fb950]">SQLx Compile-Time Verification</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Tables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Tables</h2>

        <div className="grid grid-cols-2 gap-4">
          {databaseTables.map((table) => (
            <div
              key={table.name}
              className="bg-[#1e1e1e] rounded-lg p-4 border-l-4"
              style={{ borderColor: table.color }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Table className="w-4 h-4" style={{ color: table.color }} />
                <h3 className="text-sm font-mono font-bold" style={{ color: table.color }}>
                  {table.name}
                </h3>
              </div>
              <p className="text-xs text-[#6e7681] mb-3">{table.description}</p>
              <div className="flex flex-wrap gap-1">
                {table.columns.map((col) => (
                  <span
                    key={col}
                    className="text-xs font-mono px-2 py-0.5 rounded bg-[#252525] text-[#8b949e]"
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Schema Relationships */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Entity Relationships</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#58a6ff]/10 rounded-lg p-3 text-center">
            <span className="text-xs text-[#58a6ff]">projects</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3fb950]/10 rounded-lg p-3 text-center">
            <span className="text-xs text-[#3fb950]">tasks</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#a78bfa]/10 rounded-lg p-3 text-center">
            <span className="text-xs text-[#a78bfa]">workspaces</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center">
            <span className="text-xs text-[#f0883e]">sessions</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#6e7681]/10 rounded-lg p-3 text-center">
            <span className="text-xs text-[#6e7681]">messages</span>
          </div>
        </div>
      </section>
    </div>
  );
}
