"use client";

import { BookOpen, CheckCircle2, AlertTriangle } from "lucide-react";

export default function ResearchFindingsTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Key Learnings</h2>
        </div>
        <p className="text-sm text-[#8b949e]">
          What we learned while implementing Vite + HMR integration.
        </p>
      </section>

      {/* What Works */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          What Works
        </h2>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-2">Separate Process Model</h3>
            <p className="text-sm text-[#8b949e]">
              Vite runs as separate process from backend (not middleware mode).
              Simpler, more reliable, avoids NODE_ENV conflicts.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-2">WebSocket Proxy Pattern</h3>
            <p className="text-sm text-[#8b949e]">
              Backend accepts WebSocket on /vite-ws, connects to Vite internally,
              relays messages bidirectionally. Must include 'vite-hmr' subprotocol.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-2">HTTP Proxy for Static Files</h3>
            <p className="text-sm text-[#8b949e]">
              /preview/* routes proxy to Vite's static server.
              Strips /preview prefix, forwards to localhost:5173.
            </p>
          </div>
        </div>
      </section>

      {/* Critical Gotchas */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Critical Gotchas
        </h2>

        <div className="space-y-4">
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-2">WebSocket Message Type</h3>
            <p className="text-sm text-[#8b949e] mb-2">
              Node.js ws library receives messages as Buffer. Sending Buffer directly = binary frame.
              Browser expects text, gets Blob, JSON.parse fails.
            </p>
            <div className="bg-[#0d1117] rounded p-2 font-mono text-xs text-[#e6edf3]">
              Fix: isBinary ? send(data) : send(data.toString())
            </div>
          </div>

          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-2">Vite base Path Affects HMR</h3>
            <p className="text-sm text-[#8b949e] mb-2">
              When vite.config has <code className="bg-[#0d1117] px-1 rounded">base: '/preview/'</code>,
              Vite's HMR WebSocket moves to /preview/vite-ws, not just /vite-ws.
            </p>
            <div className="bg-[#0d1117] rounded p-2 font-mono text-xs text-[#e6edf3]">
              Proxy must connect to: ws://localhost:5173/preview/vite-ws
            </div>
          </div>

          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-2">Docker File Watching</h3>
            <p className="text-sm text-[#8b949e]">
              Docker can't use inotify for volumes. Must enable polling:
              <code className="bg-[#0d1117] px-1 rounded ml-1">usePolling: true</code>
            </p>
          </div>

          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-2">Fly.io HTTPS</h3>
            <p className="text-sm text-[#8b949e]">
              Vite HMR config needs <code className="bg-[#0d1117] px-1 rounded">clientPort: 443</code>
              because Fly terminates TLS at the edge.
            </p>
          </div>
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="space-y-2 font-mono text-sm">
          {[
            { file: "vite-proxy-handler.ts", desc: "WebSocket + HTTP proxy (THE FIX IS HERE)" },
            { file: "vite.config.ts", desc: "Vite config with base + HMR settings" },
            { file: "docker-entrypoint.sh", desc: "Starts Vite process" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
              <code className="text-[#58a6ff]">{item.file}</code>
              <span className="text-[#6e7681] text-xs">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
