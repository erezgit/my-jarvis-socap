"use client";

import { documentedEndpoints, internalEndpoints } from "./data";

export default function ApiTab() {
  return (
    <div className="space-y-6">
      {/* Documented MCP Endpoints */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Documented via MCP</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          These endpoints are exposed through the Model Context Protocol for AI agent access.
        </p>

        <div className="space-y-2">
          {documentedEndpoints.map((endpoint, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
            >
              <span
                className={`text-xs font-mono px-2 py-1 rounded w-16 text-center ${
                  endpoint.method === "GET"
                    ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                    : endpoint.method === "POST"
                    ? "bg-[#3fb950]/20 text-[#3fb950]"
                    : endpoint.method === "PATCH"
                    ? "bg-[#f0883e]/20 text-[#f0883e]"
                    : "bg-[#f85149]/20 text-[#f85149]"
                }`}
              >
                {endpoint.method}
              </span>
              <code className="text-sm text-[#e6edf3] font-mono flex-1">{endpoint.path}</code>
              <span className="text-xs text-[#6e7681]">{endpoint.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Undocumented Internal Endpoints */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Undocumented Internal</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Internal endpoints used by the frontend but not exposed via MCP.
        </p>

        <div className="space-y-2">
          {internalEndpoints.map((endpoint, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3"
            >
              <span
                className={`text-xs font-mono px-2 py-1 rounded w-16 text-center ${
                  endpoint.method === "WS"
                    ? "bg-[#a78bfa]/20 text-[#a78bfa]"
                    : endpoint.method === "GET"
                    ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                    : "bg-[#3fb950]/20 text-[#3fb950]"
                }`}
              >
                {endpoint.method}
              </span>
              <code className="text-sm text-[#e6edf3] font-mono flex-1">{endpoint.path}</code>
              <span className="text-xs text-[#6e7681]">{endpoint.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Follow-Up API */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Follow-Up API</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Send messages to active agent sessions.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Request Format</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`POST /api/follow-up
{
  "session_id": "uuid",
  "message": "string",
  "priority": "normal|high"
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Response Format</h3>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`{
  "success": true,
  "message_id": "uuid",
  "queued_at": "timestamp"
}`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
