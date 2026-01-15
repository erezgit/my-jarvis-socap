"use client";

import {
  Package,
  Code,
  Database,
} from "lucide-react";
import { projectStructure } from "./data";

export default function StructureTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Project Structure</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Monorepo structure with Rust backend crates and React frontend.
        </p>

        <div className="bg-[#1e1e1e] rounded-lg p-4 font-mono text-sm">
          {projectStructure.map((item, i) => {
            const Icon = item.icon;
            const isFolder = item.path.endsWith("/");
            return (
              <div
                key={i}
                className="flex items-center gap-3 py-1.5"
                style={{ paddingLeft: `${item.indent * 16}px` }}
              >
                <Icon
                  className="w-4 h-4 flex-shrink-0"
                  style={{
                    color: isFolder
                      ? item.indent === 0
                        ? "#f0883e"
                        : "#58a6ff"
                      : "#6e7681",
                  }}
                />
                <span
                  className={isFolder ? "text-[#e6edf3]" : "text-[#8b949e]"}
                >
                  {item.path.trim()}
                </span>
                <span className="text-[#6e7681] text-xs ml-auto">{item.description}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Crates Detail */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Rust Crates Overview</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <Package className="w-6 h-6 text-[#f0883e] mb-3" />
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">vibe-kanban-api</h3>
            <p className="text-xs text-[#8b949e]">
              Main HTTP server with Axum routes, handlers, and middleware.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <Code className="w-6 h-6 text-[#58a6ff] mb-3" />
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">vibe-kanban-types</h3>
            <p className="text-xs text-[#8b949e]">
              Shared type definitions, DTOs, and serialization logic.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <Database className="w-6 h-6 text-[#3fb950] mb-3" />
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">vibe-kanban-db</h3>
            <p className="text-xs text-[#8b949e]">
              SQLx database layer with queries and migrations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
