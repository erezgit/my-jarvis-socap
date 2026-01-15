"use client";

import { Terminal, Play } from "lucide-react";
import { devCommands, prodCommands } from "./data";

export default function BuildingTab() {
  return (
    <div className="space-y-6">
      {/* Development Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Development</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Commands for local development and testing.
        </p>

        <div className="space-y-2">
          {devCommands.map((cmd, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
            >
              <Terminal className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              <code className="text-sm text-[#e6edf3] font-mono flex-1">{cmd.cmd}</code>
              <span className="text-xs text-[#6e7681]">{cmd.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Production Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Production Build</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Commands for building and deploying production releases.
        </p>

        <div className="space-y-2">
          {prodCommands.map((cmd, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
            >
              <Play className="w-4 h-4 text-[#58a6ff] flex-shrink-0" />
              <code className="text-sm text-[#e6edf3] font-mono flex-1">{cmd.cmd}</code>
              <span className="text-xs text-[#6e7681]">{cmd.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Environment Setup */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Environment Setup</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-3">Prerequisites</h3>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>Rust 1.75+</div>
              <div>Node.js 18+</div>
              <div>SQLite 3.40+</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Environment Variables</h3>
            <div className="space-y-1 text-xs font-mono text-[#8b949e]">
              <div>DATABASE_URL=./data/vibe-kanban.db</div>
              <div>RUST_LOG=debug</div>
              <div>PORT=8080</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
