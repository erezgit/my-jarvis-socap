"use client";

import { ArrowRight, Server, Globe, Code, FileCode, Settings, Shield, Container } from "lucide-react";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
          Vite Integration Architecture
        </h2>

        <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
          {/* my-jarvis-web */}
          <div className="mb-6">
            <div className="text-[#58a6ff] font-bold mb-2 text-center">
              my-jarvis-web (Vercel)
            </div>
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-[#252525] rounded p-2">
                  <div className="text-[#8b949e]">FileTree</div>
                  <div className="text-[#6e7681] text-xs">20%</div>
                </div>
                <div className="bg-[#a78bfa]/20 border border-[#a78bfa] rounded p-2">
                  <div className="text-[#a78bfa]">FilePreview</div>
                  <div className="text-[#6e7681] text-xs">50%</div>
                  <div className="mt-2 text-xs">
                    <span className="bg-[#252525] px-1 rounded">file</span>
                    <span className="mx-1">|</span>
                    <span className="bg-[#a78bfa]/30 px-1 rounded text-[#a78bfa]">app ← NEW</span>
                  </div>
                </div>
                <div className="bg-[#252525] rounded p-2">
                  <div className="text-[#8b949e]">Chat</div>
                  <div className="text-[#6e7681] text-xs">30%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center mb-6">
            <div className="flex flex-col items-center text-[#6e7681]">
              <div className="text-xs mb-1">iframe src</div>
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>
          </div>

          {/* my-jarvis-agent */}
          <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4">
            <div className="text-[#f0883e] font-bold mb-3 text-center">
              my-jarvis-agent (Fly.io)
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Hono Server */}
              <div className="bg-[#252525] rounded-lg p-3">
                <div className="text-[#58a6ff] font-medium mb-2">Hono Server :10000</div>
                <div className="space-y-1 text-[#8b949e]">
                  <div>/api/* → API routes</div>
                  <div>/terminal → WebSocket</div>
                  <div className="text-[#a78bfa]">/vite-ws → Vite HMR proxy ← NEW</div>
                  <div className="text-[#a78bfa]">/preview/* → Vite static proxy ← NEW</div>
                </div>
              </div>

              {/* Vite Server */}
              <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-3">
                <div className="text-[#3fb950] font-medium mb-2">Vite Dev :5173 ← NEW</div>
                <div className="space-y-1 text-[#8b949e]">
                  <div>Serves my-jarvis-app</div>
                  <div>HMR WebSocket</div>
                  <div>Static files</div>
                </div>
              </div>
            </div>

            {/* Volume */}
            <div className="mt-4 bg-[#252525] rounded-lg p-3">
              <div className="text-[#6e7681] text-xs mb-2">Persistent Volume: /home/node</div>
              <div className="flex gap-4 text-[#8b949e]">
                <div>/home/node/my-jarvis-app/ ← Vite serves this</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files to Create/Modify</h2>

        <div className="space-y-4">
          {/* Backend */}
          <div>
            <h3 className="text-sm font-medium text-[#f0883e] mb-3 flex items-center gap-2">
              <Server className="w-4 h-4" />
              my-jarvis-agent (Backend)
            </h3>
            <div className="space-y-2">
              {[
                {
                  file: "lib/claude-webui-server/vite-proxy.ts",
                  action: "CREATE",
                  desc: "WebSocket and HTTP proxy handlers for Vite",
                },
                {
                  file: "lib/claude-webui-server/app.ts",
                  action: "MODIFY",
                  desc: "Add /vite-ws and /preview/* routes",
                },
                {
                  file: "scripts/docker-entrypoint.sh",
                  action: "MODIFY",
                  desc: "Clone my-jarvis-app, start Vite dev server",
                },
                {
                  file: "Dockerfile",
                  action: "MODIFY",
                  desc: "Ensure npm/vite available in runtime",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      item.action === "CREATE"
                        ? "bg-[#3fb950]/20 text-[#3fb950]"
                        : "bg-[#f59e0b]/20 text-[#f59e0b]"
                    }`}
                  >
                    {item.action}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-mono text-[#e6edf3]">{item.file}</div>
                    <div className="text-xs text-[#6e7681]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              my-jarvis-web (Frontend)
            </h3>
            <div className="space-y-2">
              {[
                {
                  file: "components/desktop/FilePreview/AppPreview.tsx",
                  action: "CREATE",
                  desc: "Iframe component for my-jarvis-app",
                },
                {
                  file: "components/desktop/FilePreview/FilePreview.tsx",
                  action: "MODIFY",
                  desc: "Add 'app' contentType handling",
                },
                {
                  file: "components/desktop/layout/DesktopLayout.tsx",
                  action: "MODIFY",
                  desc: "Add toggle for app preview mode",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      item.action === "CREATE"
                        ? "bg-[#3fb950]/20 text-[#3fb950]"
                        : "bg-[#f59e0b]/20 text-[#f59e0b]"
                    }`}
                  >
                    {item.action}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-mono text-[#e6edf3]">{item.file}</div>
                    <div className="text-xs text-[#6e7681]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proxy Logic */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#a78bfa]" />
          Proxy Implementation
        </h2>

        <div className="space-y-4">
          {/* WebSocket Proxy */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">WebSocket Proxy (/vite-ws)</h3>
            <div className="text-xs text-[#8b949e] space-y-2">
              <div>1. Accept WebSocket upgrade with <code className="text-[#e6edf3]">Sec-WebSocket-Protocol: vite-hmr</code></div>
              <div>2. Connect to <code className="text-[#e6edf3]">ws://localhost:5173/preview/vite-ws</code></div>
              <div>3. Bidirectional relay: client ↔ Vite</div>
              <div>4. <span className="text-[#f59e0b]">CRITICAL:</span> Preserve message type - TEXT vs BINARY</div>
              <div>5. Handle close frames from either side</div>
            </div>
          </div>

          {/* Message Type Warning */}
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-3">⚠️ WebSocket Message Type (Critical Fix)</h3>
            <div className="text-xs text-[#8b949e] space-y-2">
              <div><span className="text-[#f85149]">Problem:</span> Node.js ws library receives messages as Buffer. Sending Buffer directly = BINARY frame.</div>
              <div><span className="text-[#f85149]">Symptom:</span> Browser gets Blob instead of string, JSON.parse fails with "[object Blob]" error.</div>
              <div><span className="text-[#3fb950]">Solution:</span> Check <code className="text-[#e6edf3]">isBinary</code> param, convert Buffer→string for text messages.</div>
              <div className="bg-[#161b22] rounded p-2 font-mono mt-2">
                <div className="text-[#6e7681]">// vite-proxy-handler.ts</div>
                <div>viteWs.on('message', (data, isBinary) =&gt; {'{'}</div>
                <div className="pl-4">isBinary ? send(data) : send(data.toString())</div>
                <div>{'}'});</div>
              </div>
            </div>
          </div>

          {/* HTTP Proxy */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">HTTP Proxy (/preview/*)</h3>
            <div className="text-xs text-[#8b949e] space-y-2">
              <div>1. Strip <code className="text-[#e6edf3]">/preview</code> prefix from path</div>
              <div>2. Forward to <code className="text-[#e6edf3]">http://localhost:5173/...</code></div>
              <div>3. Copy response headers and body</div>
              <div>4. Handle 404s gracefully (return index.html for SPA routes)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference: VK Implementation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#6e7681]" />
          Reference: VK Implementation
        </h2>
        <div className="text-sm text-[#8b949e] space-y-2">
          <p>The proxy logic was already implemented in my-jarvis-agent-vk (Rust). We port it to TypeScript:</p>
          <div className="bg-[#252525] rounded-lg p-3 font-mono text-xs">
            <div className="text-[#6e7681]"># VK reference files:</div>
            <div>my-jarvis-agent-vk/crates/server/src/routes/vite_proxy.rs</div>
            <div>my-jarvis-agent-vk/start.sh</div>
            <div>my-jarvis-agent-vk/fly.toml (VITE_PORT=5173)</div>
          </div>
        </div>
      </section>

      {/* Vite Configuration (CRITICAL) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#f59e0b]" />
          Vite Configuration (Critical)
        </h2>
        <div className="text-sm text-[#8b949e] space-y-3">
          <p>my-jarvis-app/vite.config.ts must be configured for Docker + Fly.io:</p>
          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <pre className="text-[#e6edf3]">{`server: {
  host: '0.0.0.0',        // Required for Docker (not localhost)
  port: 5173,
  strictPort: true,       // Fail if port busy
  hmr: {
    clientPort: 443,      // External HTTPS port on Fly.io
    protocol: 'wss',      // WebSocket Secure for HTTPS
  },
  watch: {
    usePolling: true,     // Required for Docker file watching
    interval: 300,        // Poll every 300ms
  },
}`}</pre>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#f59e0b] mb-1">host: 0.0.0.0</div>
              <div className="text-xs text-[#6e7681]">localhost won't work inside Docker container</div>
            </div>
            <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#f59e0b] mb-1">usePolling: true</div>
              <div className="text-xs text-[#6e7681]">Docker can't use inotify for file changes</div>
            </div>
            <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#f59e0b] mb-1">clientPort: 443</div>
              <div className="text-xs text-[#6e7681]">Must match external HTTPS port, not internal 5173</div>
            </div>
            <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#f59e0b] mb-1">protocol: wss</div>
              <div className="text-xs text-[#6e7681]">WebSocket Secure required for Fly.io HTTPS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Docker Process Management */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Container className="w-5 h-5 text-[#58a6ff]" />
          Docker Process Management
        </h2>
        <div className="text-sm text-[#8b949e] space-y-3">
          <p>Need to run both Node.js backend AND Vite dev server in the container:</p>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">Approach: Shell Script (Simpler)</h3>
            <div className="font-mono text-xs text-[#e6edf3]">
              <pre>{`# docker-entrypoint.sh
# Start Vite in background
cd /home/node/my-jarvis-app && npm run dev &

# Start Node server in foreground
node /app/lib/claude-webui-server/dist/cli/node.js`}</pre>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#6e7681] mb-2">Alternative: Supervisord (More Robust)</h3>
            <div className="text-xs text-[#6e7681]">
              Use supervisord if you need auto-restart on process failure. Shell script is simpler for our use case.
            </div>
          </div>

          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3">
            <div className="text-xs font-medium text-[#58a6ff] mb-1">Startup Order</div>
            <div className="text-xs text-[#8b949e]">
              1. Clone/update my-jarvis-app → 2. npm install → 3. Start Vite (background) → 4. Wait for Vite ready → 5. Start Node server
            </div>
          </div>
        </div>
      </section>

      {/* iframe Security */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#3fb950]" />
          iframe Security
        </h2>
        <div className="text-sm text-[#8b949e] space-y-3">
          <p>The app preview iframe needs specific security configuration:</p>

          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <pre className="text-[#e6edf3]">{`<iframe
  src="{agentUrl}/preview/"
  sandbox="allow-scripts allow-same-origin"
  title="App Preview"
/>`}</pre>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#3fb950] mb-1">allow-scripts</div>
              <div className="text-xs text-[#6e7681]">Required for React/Vite JavaScript execution</div>
            </div>
            <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3">
              <div className="text-xs font-medium text-[#3fb950] mb-1">allow-same-origin</div>
              <div className="text-xs text-[#6e7681]">Required for HMR WebSocket same-origin access</div>
            </div>
          </div>

          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3">
            <div className="text-xs font-medium text-[#58a6ff] mb-1">Why Same-Origin is Safe</div>
            <div className="text-xs text-[#8b949e]">
              The iframe loads from the same agent URL (via /preview/* proxy), so it's same-origin.
              No cross-origin security risks since we control both the parent page and iframe content.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
