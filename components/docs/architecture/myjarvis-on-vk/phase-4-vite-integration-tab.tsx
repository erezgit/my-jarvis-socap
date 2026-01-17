"use client";

import { ArrowRight, CheckCircle2, Server, Zap, FileCode, Eye, Code, RefreshCw, Loader2 } from "lucide-react";

// Phase 4: Vite Dev Server Integration - NEXT
// Content sourced from: react-preview-tab.tsx, react-preview-data.ts, ui-architecture-tab.tsx

export default function Phase4ViteIntegrationTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#f0883e]/10 rounded-xl p-6 border border-[#f0883e]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#f0883e]">Phase 4: Vite Dev Server Integration</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#f0883e]/20 text-[#f0883e] font-medium">
            next
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Add Vite dev server to Fly machine. Two ports: VK agent (3100) + Vite (3000).
          HMR updates iframe in &lt;100ms when agent writes files.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Vite dev server running alongside VK agent on same Fly machine.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f0883e]" />
            Vite dev server on port 3000
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f0883e]" />
            VK agent on port 3100 (existing)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f0883e]" />
            Shared persistent volume
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f0883e]" />
            HMR working in iframe
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#a78bfa] font-medium">After Phase 3</span> (UI layout),
          the iframe is ready but needs content. Vite dev server serves the user's personal My Jarvis App.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 5:</span> Agent → App write flow.
          Agent writes file → Vite HMR → User sees instantly.
        </p>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <p className="text-xs text-[#f59e0b]">
            <strong>Key insight:</strong> Two WebSockets: VK WebSocket for chat/agent, Vite WebSocket for HMR. Both independent.
          </p>
        </div>
      </section>

      {/* Visual Flow Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">How It All Connects</h2>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <FileCode className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">Agent writes file</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Vite detects change</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
            <Code className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">HMR sends update</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f59e0b]/10 rounded-lg p-4 text-center">
            <Eye className="w-6 h-6 text-[#f59e0b] mx-auto mb-2" />
            <div className="text-xs text-[#f59e0b]">iframe shows change</div>
            <div className="text-xs text-[#6e7681]">&lt;100ms</div>
          </div>
        </div>
      </section>

      {/* 4. HOW section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add Vite to Fly startup script</div>
              <div className="text-xs text-[#6e7681]">start.sh runs both VK agent and npm run dev</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Configure fly.toml for two ports</div>
              <div className="text-xs text-[#6e7681]">Port 3100 (agent) + Port 3000 (Vite)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Set up My Jarvis App template</div>
              <div className="text-xs text-[#6e7681]">React app template on persistent volume (/app/)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create iframe component</div>
              <div className="text-xs text-[#6e7681]">Loads user's Vite URL (user123.fly.dev:3000)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Test HMR flow</div>
              <div className="text-xs text-[#6e7681]">Agent writes file → Vite HMR → iframe updates in &lt;100ms</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* fly.toml */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">fly.toml - Two Port Configuration</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`app = "user123-jarvis"

[build]
  dockerfile = "Dockerfile"

# VK Agent on port 3100
[[services]]
  internal_port = 3100
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

# Vite Dev Server on port 3000
[[services]]
  internal_port = 3000
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 3000

[mounts]
  source = "user_data"
  destination = "/data"

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1`}</pre>
          </div>
        </div>

        {/* start.sh */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#3fb950] mb-2">start.sh - Both Processes</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`#!/bin/bash
# start.sh - run on machine wake

# Start VK agent in background
cd /data/agent
./vk-server --port 3100 &
VK_PID=$!

# Start Vite dev server in background
cd /data/app
npm run dev -- --host 0.0.0.0 --port 3000 &
VITE_PID=$!

# Wait for both
wait $VK_PID $VITE_PID`}</pre>
          </div>
        </div>

        {/* PreviewIframe */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2">PreviewIframe.tsx - The Simplest Implementation</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`interface PreviewIframeProps {
  flyAppUrl: string;  // e.g., "user123.fly.dev"
}

export function PreviewIframe({ flyAppUrl }: PreviewIframeProps) {
  const [key, setKey] = useState(0);
  const [loading, setLoading] = useState(true);

  // Vite URL - port 3000 for dev server
  const viteUrl = \`https://\${flyAppUrl}:3000\`;

  return (
    <div className="h-full w-full relative bg-[#1e1e1e]">
      {/* Loading state */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#6e7681]" />
        </div>
      )}

      {/* Manual refresh button */}
      <button
        onClick={() => { setLoading(true); setKey(k => k + 1); }}
        className="absolute top-2 right-2 z-10 p-2 bg-[#252525] rounded hover:bg-[#333]"
      >
        <RefreshCw className="w-4 h-4 text-[#6e7681]" />
      </button>

      {/* The magic: iframe connects directly to Vite */}
      {/* HMR WebSocket is handled automatically inside */}
      <iframe
        key={key}  // Change key to force full refresh
        src={viteUrl}
        className="w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-forms"
        title="My Jarvis App"
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}`}</pre>
          </div>
        </div>

        {/* vite.config.ts */}
        <div>
          <h3 className="text-sm font-medium text-[#f0883e] mb-2">vite.config.ts - HMR Configuration</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    hmr: {
      // Use the Fly.io URL for HMR WebSocket
      host: process.env.FLY_APP_NAME + '.fly.dev',
      port: 3000,
      protocol: 'wss',
    },
  },
});`}</pre>
          </div>
        </div>
      </section>

      {/* Machine Lifecycle */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Machine Lifecycle</h2>
        <div className="space-y-2">
          {[
            { state: "User logs in", action: "Fly proxy wakes machine (2-3 sec)" },
            { state: "Machine starts", action: "start.sh runs VK agent + Vite dev server" },
            { state: "User works", action: "Chat on 3100, preview on 3000, both via WebSocket" },
            { state: "User idle 5 min", action: "Machine auto-stops (Fly.io feature)" },
            { state: "User returns", action: "First request wakes machine again" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#58a6ff] font-bold text-xs">{i + 1}</span>
              </div>
              <span className="text-sm text-[#e6edf3] w-32">{item.state}</span>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <span className="text-sm text-[#8b949e]">{item.action}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Server className="w-4 h-4 text-[#58a6ff]" />
            fly.toml
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#3fb950]" />
            start.sh
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#a78bfa]" />
            app/vite.config.ts
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#f0883e]" />
            PreviewIframe.tsx
          </div>
        </div>
      </section>

      {/* 8. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#a78bfa]/20 rounded-lg px-3 py-2 text-sm text-[#a78bfa]">
            Phase 3: Two-Panel UI
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f0883e]/20 rounded-lg px-3 py-2 text-sm text-[#f0883e] font-medium">
            Phase 4: Vite Integration (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
