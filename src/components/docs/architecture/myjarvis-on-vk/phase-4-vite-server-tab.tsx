import { ArrowRight, CheckCircle2, Circle, Zap, Server, Globe, HardDrive, Code, Terminal, Layers } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 4",
  title: "Vite Dev Server Integration",
  status: "Planned",
  statusColor: "#f59e0b",
  updatedDate: "January 17, 2026",
  updatedTime: "18:30",
  keyInsight: "Single port 443, two WebSocket paths. VK agent at /api/*, Vite HMR at /vite-ws. No dedicated IPv4 = $0 extra cost.",
};

// Tasks with completion status
const tasks = [
  { text: "Add Vite dev server to Fly machine startup script", done: false },
  { text: "Configure path-based routing in VK Rust backend: /api/* → VK agent, /vite-ws → Vite HMR", done: false },
  { text: "Configure Vite with hmr.path='/vite-ws' and hmr.clientPort=443", done: false },
  { text: "Clone my-jarvis-app as template to persistent volume (/app/)", done: false },
  { text: "Create iframe component that loads user's Vite URL", done: false },
  { text: "Test: Agent writes file → Vite HMR → iframe updates in <100ms", done: false },
  { text: "Handle machine wake: ensure both processes start together", done: false },
  { text: "Directory layout: /volume/agent/ (VK workspace) + /volume/app/ (Vite project)", done: false },
];

// Architecture flow
const architectureFlow = [
  { name: "Browser", icon: Globe, color: "#58a6ff", description: "React app + iframe" },
  { name: "Port 443", icon: Layers, color: "#f59e0b", description: "Single entry point" },
  { name: "VK + Vite", icon: Server, color: "#3fb950", description: "Same Fly machine" },
];

// Key files to create/modify
const keyFiles = [
  { path: "fly.toml", purpose: "Fly.io deployment config with single port" },
  { path: "start.sh", purpose: "Startup script launching VK + Vite together" },
  { path: "app/vite.config.ts", purpose: "Vite HMR path configuration" },
  { path: "crates/server/src/routes/mod.rs", purpose: "Rust path-based router" },
];

// Volume layout
const volumeLayout = [
  { path: "/volume/agent/", purpose: "VK workspace - git repos, session data, SQLite", icon: Server, color: "#3fb950" },
  { path: "/volume/app/", purpose: "My Jarvis App clone - Vite serves this", icon: Code, color: "#58a6ff" },
];

// Configuration examples
const configExamples = {
  flyToml: `app = "user-123-jarvis"
primary_region = "ord"

[build]
  dockerfile = "Dockerfile"

[http_service]
  internal_port = 3100
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0

# Single port 443 - path routing handled by Rust backend
# /api/* → VK agent (port 3100)
# /vite-ws → Vite HMR (internal proxy to port 5173)
# /* → Vite static (internal proxy to port 5173)

[[vm]]
  memory = "1gb"
  cpu_kind = "shared"
  cpus = 1`,

  startScript: `#!/bin/bash
# start.sh - Launch both VK agent and Vite dev server

# Start Vite dev server in background
cd /volume/app
npm run dev -- --host 0.0.0.0 --port 5173 &
VITE_PID=$!

# Start VK agent (foreground - main process)
cd /app
./vk-server --port 3100 --volume /volume

# Cleanup on exit
trap "kill $VITE_PID 2>/dev/null" EXIT`,

  viteConfig: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    hmr: {
      // Path-based routing through port 443
      path: '/vite-ws',
      clientPort: 443,
      protocol: 'wss',
    },
  },
});`,

  rustRouter: `// In crates/server/src/routes/mod.rs
// Add path-based routing for Vite

pub fn router(deployment: DeploymentImpl) -> IntoMakeService<Router> {
    let base_routes = Router::new()
        .route("/health", get(health::health_check))
        // ... existing VK routes ...
        .with_state(deployment);

    // Vite proxy for HMR WebSocket and static files
    let vite_proxy = Router::new()
        .route("/vite-ws", get(proxy_vite_ws))  // HMR WebSocket
        .fallback(proxy_vite_static);           // Static files

    Router::new()
        .nest("/api", base_routes)      // VK API at /api/*
        .merge(vite_proxy)              // Vite at root
        .into_make_service()
}

async fn proxy_vite_ws(ws: WebSocketUpgrade) -> impl IntoResponse {
    // Proxy WebSocket to Vite at localhost:5173
    ws.on_upgrade(|socket| proxy_to_vite(socket, "ws://127.0.0.1:5173"))
}

async fn proxy_vite_static(req: Request) -> impl IntoResponse {
    // Reverse proxy to Vite static server
    proxy_request(req, "http://127.0.0.1:5173").await
}`,
};

// Architecture decision
const architectureDecision = {
  decision: "Path-based routing on single port (443)",
  rationale: "Dedicated IPv4 costs $2/month per user. At 100 users = $200/month. Path routing avoids this entirely.",
  implementation: "Rust backend routes by path prefix. /api/* goes to VK (unchanged). /vite-ws goes to Vite dev server.",
  viteConfig: "server.hmr.path = '/vite-ws', server.hmr.clientPort = 443, server.hmr.protocol = 'wss'",
};

// Cost comparison
const costComparison = [
  { approach: "Dedicated IPv4 per user", cost: "$2/mo × 100 users = $200/mo", recommended: false },
  { approach: "Path-based routing (single port)", cost: "$0 extra", recommended: true },
];

export default function Phase4ViteServerTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header - matching Phase 1 style */}
      <section className="bg-gradient-to-r from-[#f59e0b]/20 to-[#3fb950]/20 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="w-8 h-8 text-[#f59e0b]" />
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">{phaseInfo.phase}: {phaseInfo.title}</h2>
              <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
            </div>
          </div>
          <div className="text-right">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <div className="text-xs text-[#6e7681] mt-2">{phaseInfo.updatedDate}</div>
            <div className="text-[10px] text-[#6e7681]">{phaseInfo.updatedTime}</div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Run Vite dev server alongside VK agent on the same Fly machine. Both share port 443 via path-based routing.
          Agent writes code → Vite HMR updates browser instantly.
        </p>

        {/* Visual Architecture */}
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex items-center justify-center gap-8">
            {architectureFlow.map((item, index) => (
              <div key={item.name} className="flex items-center gap-8">
                <div className="text-center">
                  <div
                    className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <div className="text-sm font-medium text-[#e6edf3]">{item.name}</div>
                  <div className="text-xs text-[#6e7681]">{item.description}</div>
                </div>
                {index < architectureFlow.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-[#6e7681]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Path-Based Routing - Key Architecture Decision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#f59e0b]" />
          Path-Based Routing ($0 Cost Approach)
        </h2>

        <div className="bg-[#f59e0b]/10 rounded-lg p-4 mb-6">
          <p className="text-sm text-[#f59e0b] font-medium mb-2">Architecture Decision</p>
          <p className="text-sm text-[#e6edf3] mb-2">{architectureDecision.decision}</p>
          <p className="text-xs text-[#8b949e]">{architectureDecision.rationale}</p>
        </div>

        {/* Routing Diagram */}
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="text-sm font-medium text-[#e6edf3]">Single Port 443 → Path Router → Two Services</span>
          </div>
          <div className="flex flex-col gap-3">
            {/* Browser */}
            <div className="flex items-center justify-center">
              <div className="bg-[#58a6ff]/20 rounded-lg px-4 py-2 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#58a6ff]" />
                <span className="text-sm text-[#58a6ff]">Browser (React + iframe)</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-8 bg-[#6e7681]" />
            </div>

            {/* Port 443 */}
            <div className="flex items-center justify-center">
              <div className="bg-[#f59e0b]/20 rounded-lg px-4 py-2">
                <span className="text-sm text-[#f59e0b]">Port 443 (TLS)</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-8 bg-[#6e7681]" />
            </div>

            {/* Rust Router */}
            <div className="flex items-center justify-center">
              <div className="bg-[#a78bfa]/20 rounded-lg px-6 py-3">
                <span className="text-sm text-[#a78bfa] font-medium">Rust Path Router</span>
              </div>
            </div>

            {/* Split */}
            <div className="flex justify-center gap-16">
              <div className="text-center">
                <div className="w-px h-8 bg-[#6e7681] mx-auto" />
                <code className="text-xs text-[#6e7681] block mb-2">/api/*</code>
                <div className="bg-[#3fb950]/20 rounded-lg px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-[#3fb950]" />
                    <span className="text-sm text-[#3fb950]">VK Agent</span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] mt-1">:3100</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-px h-8 bg-[#6e7681] mx-auto" />
                <code className="text-xs text-[#6e7681] block mb-2">/vite-ws + /*</code>
                <div className="bg-[#58a6ff]/20 rounded-lg px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#58a6ff]" />
                    <span className="text-sm text-[#58a6ff]">Vite Dev</span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] mt-1">:5173</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Comparison */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {costComparison.map((item) => (
            <div
              key={item.approach}
              className={`rounded-lg p-3 ${item.recommended ? 'bg-[#3fb950]/10 border border-[#3fb950]/30' : 'bg-[#252525]'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs ${item.recommended ? 'text-[#3fb950]' : 'text-[#8b949e]'}`}>
                  {item.approach}
                </span>
                {item.recommended && (
                  <span className="text-[10px] text-[#3fb950] bg-[#3fb950]/20 px-2 py-0.5 rounded">CHOSEN</span>
                )}
              </div>
              <span className={`text-sm font-medium ${item.recommended ? 'text-[#3fb950]' : 'text-[#6e7681]'}`}>
                {item.cost}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Volume Layout */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-[#a78bfa]" />
          Volume Layout
        </h2>
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="space-y-4">
            {volumeLayout.map((vol) => (
              <div key={vol.path} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${vol.color}20` }}
                >
                  <vol.icon className="w-5 h-5" style={{ color: vol.color }} />
                </div>
                <div>
                  <code className="text-sm font-mono" style={{ color: vol.color }}>{vol.path}</code>
                  <p className="text-xs text-[#8b949e] mt-1">{vol.purpose}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#333]">
            <p className="text-xs text-[#6e7681]">
              Both directories persist across machine sleep/wake cycles. Agent writes to /volume/app/,
              Vite watches for changes and triggers HMR.
            </p>
          </div>
        </div>
      </section>

      {/* Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className={`text-sm ${task.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          {keyFiles.map((file) => (
            <div key={file.path} className="bg-[#252525] rounded-lg p-3">
              <code className="text-xs text-[#58a6ff] font-mono">{file.path}</code>
              <p className="text-xs text-[#6e7681] mt-1">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* fly.toml */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm font-medium text-[#3fb950]">fly.toml</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.flyToml}</pre>
          </div>
        </div>

        {/* start.sh */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-4 h-4 text-[#f59e0b]" />
            <span className="text-sm font-medium text-[#f59e0b]">start.sh</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.startScript}</pre>
          </div>
        </div>

        {/* vite.config.ts */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#58a6ff]">vite.config.ts (HMR Configuration)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.viteConfig}</pre>
          </div>
          <p className="text-xs text-[#8b949e] mt-2">
            <strong>Key settings:</strong> hmr.path='/vite-ws' routes HMR through custom path,
            hmr.clientPort=443 tells browser to connect on HTTPS port,
            hmr.protocol='wss' ensures secure WebSocket connection.
          </p>
        </div>

        {/* Rust Router */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#a78bfa]">Rust Path Router (conceptual)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.rustRouter}</pre>
          </div>
        </div>
      </section>

      {/* HMR Flow Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">HMR Update Flow</h2>
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex flex-col gap-3">
            {[
              { step: "1", text: "User sends message in chat", color: "#58a6ff" },
              { step: "2", text: "VK Agent processes request via Claude", color: "#3fb950" },
              { step: "3", text: "Agent writes file to /volume/app/src/", color: "#3fb950" },
              { step: "4", text: "Vite detects file change (filesystem watch)", color: "#f59e0b" },
              { step: "5", text: "Vite pushes HMR update via /vite-ws WebSocket", color: "#f59e0b" },
              { step: "6", text: "Browser iframe hot reloads (<100ms)", color: "#58a6ff" },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.step}
                </div>
                <span className="text-sm text-[#e6edf3]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3 text-center">
          End-to-end latency target: &lt;100ms from file write to browser update
        </p>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="space-y-2">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6e7681]" />
              <span className="text-sm text-[#e6edf3]">Phase 3: Direct React-to-Fly Connection</span>
              <span className="text-xs text-[#6e7681] ml-auto">required</span>
            </div>
          </div>
          <p className="text-xs text-[#8b949e] px-4">
            React must already connect directly to user's Fly backend before adding Vite integration.
          </p>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Vite dev server running alongside VK agent on same Fly machine, sharing port 443 via path-based routing.
          HMR working in iframe — agent writes file, user sees update instantly.
        </p>
      </section>

      {/* Technical References */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Technical References</h2>
        <div className="space-y-2 text-xs text-[#8b949e]">
          <p>• <a href="https://vite.dev/config/server-options" className="text-[#58a6ff] hover:underline">Vite Server Options</a> — HMR configuration (hmr.path, hmr.clientPort, hmr.protocol)</p>
          <p>• <a href="https://fly.io/docs/networking/services/" className="text-[#58a6ff] hover:underline">Fly.io Networking</a> — Single port exposure, TLS termination</p>
          <p>• <a href="https://fly.io/docs/app-guides/global-nginx-proxy/" className="text-[#58a6ff] hover:underline">Fly.io NGINX Proxy</a> — Path-based routing patterns</p>
        </div>
      </section>
    </div>
  );
}
