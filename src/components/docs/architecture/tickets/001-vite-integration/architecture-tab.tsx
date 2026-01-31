"use client";

import { ArrowRight, Server, Globe, Code } from "lucide-react";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
          How It Works
        </h2>

        <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
          {/* Browser */}
          <div className="mb-6">
            <div className="text-[#58a6ff] font-bold mb-2 text-center">
              Browser (my-jarvis-web on Vercel)
            </div>
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4 text-center">
              <span className="text-[#8b949e]">Preview Panel: </span>
              <span className="text-[#a78bfa]">iframe → /preview/</span>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center mb-6">
            <div className="flex flex-col items-center text-[#6e7681]">
              <ArrowRight className="w-4 h-4 rotate-90" />
              <div className="text-xs">HTTPS</div>
            </div>
          </div>

          {/* Fly.io Container */}
          <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4">
            <div className="text-[#f0883e] font-bold mb-3 text-center">
              Fly.io Container (my-jarvis-agent)
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Hono Server */}
              <div className="bg-[#252525] rounded-lg p-3">
                <div className="text-[#58a6ff] font-medium mb-2">Hono Server :10000</div>
                <div className="space-y-1 text-[#8b949e]">
                  <div>/api/* → Backend</div>
                  <div className="text-[#a78bfa]">/vite-ws → WS Proxy</div>
                  <div className="text-[#a78bfa]">/preview/* → HTTP Proxy</div>
                </div>
              </div>

              {/* Vite Server */}
              <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-3">
                <div className="text-[#3fb950] font-medium mb-2">Vite :5173</div>
                <div className="space-y-1 text-[#8b949e]">
                  <div>Serves my-jarvis-app</div>
                  <div>HMR WebSocket</div>
                  <div>Static files</div>
                </div>
              </div>
            </div>

            {/* Proxy Arrow */}
            <div className="flex items-center justify-center my-3 text-[#6e7681]">
              <span className="text-xs">Proxy connects to:</span>
              <code className="ml-2 text-[#3fb950]">ws://localhost:5173/preview/vite-ws</code>
            </div>
          </div>
        </div>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">HMR Data Flow</h2>
        <div className="space-y-3">
          {[
            { step: "1", text: "Agent edits React file in my-jarvis-app", color: "#58a6ff" },
            { step: "2", text: "Vite detects change, sends HMR message via WebSocket", color: "#3fb950" },
            { step: "3", text: "vite-proxy-handler relays message to browser", color: "#a78bfa" },
            { step: "4", text: "Browser's Vite client hot-reloads the component", color: "#f59e0b" },
            { step: "5", text: "User sees update instantly (no page refresh)", color: "#3fb950" },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                {item.step}
              </span>
              <span className="text-sm text-[#e6edf3]">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#a78bfa]" />
          Key Files
        </h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-[#f0883e] mb-3 flex items-center gap-2">
              <Server className="w-4 h-4" />
              Backend (my-jarvis-agent)
            </h3>
            <div className="space-y-2">
              {[
                { file: "vite/vite-proxy-handler.ts", desc: "WebSocket + HTTP proxy (FIX NEEDED HERE)" },
                { file: "vite/vite.config.ts", desc: "Vite config with base: '/preview/'" },
                { file: "scripts/docker-entrypoint.sh", desc: "Starts Vite dev server" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <code className="text-sm text-[#58a6ff] font-mono">{item.file}</code>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Frontend (my-jarvis-web)
            </h3>
            <div className="space-y-2">
              {[
                { file: "components/AppPreview.tsx", desc: "iframe showing /preview/" },
                { file: "components/DesktopLayout.tsx", desc: "Toggle between file/app preview" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <code className="text-sm text-[#58a6ff] font-mono">{item.file}</code>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Current Issue */}
      <section className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">The Current Issue</h2>
        <div className="space-y-3 text-sm">
          <p className="text-[#e6edf3]">
            <strong>Problem:</strong> vite-proxy-handler.ts connects to wrong WebSocket URL
          </p>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs">
            <div className="text-[#f85149]">Current: ws://localhost:5173</div>
            <div className="text-[#3fb950]">Should be: ws://localhost:5173/preview/vite-ws</div>
          </div>
          <p className="text-[#8b949e]">
            Because vite.config.ts has <code className="bg-[#0d1117] px-1 rounded">base: '/preview/'</code>,
            Vite moves its HMR WebSocket to /preview/vite-ws.
          </p>
        </div>
      </section>
    </div>
  );
}
