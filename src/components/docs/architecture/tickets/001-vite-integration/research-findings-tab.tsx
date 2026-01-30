import { ExternalLink, Check, AlertTriangle, BookOpen, Code, Lightbulb, FileQuestion } from "lucide-react";

export default function ResearchFindingsTab() {
  return (
    <div className="space-y-8">
      {/* Research Metadata */}
      <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d]">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-[#6e7681] mb-1">Research Date</div>
            <div className="text-sm text-[#e6edf3]">January 30, 2026</div>
          </div>
          <div>
            <div className="text-xs text-[#6e7681] mb-1">Sources Analyzed</div>
            <div className="text-sm text-[#e6edf3]">20+ web searches, 10+ code files</div>
          </div>
          <div>
            <div className="text-xs text-[#6e7681] mb-1">Focus</div>
            <div className="text-sm text-[#e6edf3]">Vite + Express HMR Integration</div>
          </div>
        </div>
      </div>

      {/* Section 1: Architecture Comparison */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Code className="w-5 h-5 text-[#60a5fa]" />
          <h2 className="text-xl font-bold text-[#60a5fa]">1. Architecture Comparison</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-6">
          {/* VK (Rust) Architecture */}
          <div>
            <h3 className="text-lg font-semibold text-[#3fb950] mb-3 flex items-center gap-2">
              <Check className="w-4 h-4" />
              VK Rust Implementation (What Works)
            </h3>

            <div className="space-y-3 text-sm text-[#adbac7]">
              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">Process Model: Separate Vite Process</div>
                <ul className="space-y-1 ml-4">
                  <li>• Vite runs as background child process via bash script (start.sh)</li>
                  <li>• Started with: <code className="bg-[#1a1a1a] px-2 py-0.5 rounded text-[#f59e0b]">npx vite --port 5173 --host 0.0.0.0 --strictPort &</code></li>
                  <li>• PID tracked for graceful cleanup on shutdown</li>
                  <li>• Completely independent from Rust backend process</li>
                </ul>
              </div>

              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">Path-Based Routing (Axum Router)</div>
                <ul className="space-y-1 ml-4">
                  <li>• <code className="bg-[#1a1a1a] px-2 py-0.5 rounded text-[#60a5fa]">/api/*</code> → VK backend routes</li>
                  <li>• <code className="bg-[#1a1a1a] px-2 py-0.5 rounded text-[#60a5fa]">/vite-ws</code> → Vite HMR WebSocket proxy</li>
                  <li>• <code className="bg-[#1a1a1a] px-2 py-0.5 rounded text-[#60a5fa]">/*</code> → Vite static files (fallback)</li>
                  <li>• Single port (443/3100) serves everything</li>
                </ul>
              </div>

              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">WebSocket Proxy Implementation</div>
                <ul className="space-y-1 ml-4">
                  <li>• Bidirectional relay: Client ↔ Rust Proxy ↔ Vite</li>
                  <li>• Handles 'vite-hmr' subprotocol (REQUIRED by Vite)</li>
                  <li>• TCP connection first, then WebSocket upgrade</li>
                  <li>• Message type conversion between Axum and Tungstenite WebSocket types</li>
                  <li>• Timeouts: 5s TCP, 10s WS handshake</li>
                </ul>
              </div>

              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">HTTP Proxy (Static Files)</div>
                <ul className="space-y-1 ml-4">
                  <li>• Simple HTTP proxy using hyper client</li>
                  <li>• Forwards all headers except 'host'</li>
                  <li>• Preserves request method, body, query params</li>
                  <li>• No caching - direct passthrough to Vite</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Express Target Architecture */}
          <div>
            <h3 className="text-lg font-semibold text-[#f59e0b] mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Express Target (Our Backend)
            </h3>

            <div className="space-y-3 text-sm text-[#adbac7]">
              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">Current Stack</div>
                <ul className="space-y-1 ml-4">
                  <li>• Hono app (Web API compatible) on Node.js</li>
                  <li>• @hono/node-server for HTTP serving</li>
                  <li>• Returns HTTP server instance to caller</li>
                  <li>• CORS already configured (origin: *)</li>
                  <li>• Already has /preview/* routes for Vite proxy</li>
                </ul>
              </div>

              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">Existing Vite Integration (Partial)</div>
                <ul className="space-y-1 ml-4">
                  <li>• ViteProxyHandler class exists in vite/vite-proxy-handler.ts</li>
                  <li>• Uses 'ws' package for WebSocket proxy</li>
                  <li>• Handles HTTP server 'upgrade' event for /vite-ws</li>
                  <li>• HTTP proxy via fetch() API for /preview/* paths</li>
                  <li>• BUT: Vite process must be started separately (not integrated)</li>
                </ul>
              </div>

              <div className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2">Key Differences from VK</div>
                <ul className="space-y-1 ml-4">
                  <li>• Express (via Hono) vs Rust Axum</li>
                  <li>• 'ws' package vs tokio-tungstenite</li>
                  <li>• fetch() for HTTP proxy vs hyper client</li>
                  <li>• No automatic Vite startup script yet</li>
                  <li>• Docker setup doesn't include Node/npm for Vite</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Patterns from VK */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-xl font-bold text-[#3fb950]">2. Key Patterns from VK (What Works)</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-4">
          <div className="space-y-3 text-sm text-[#adbac7]">
            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#3fb950] mb-2">✓ Pattern 1: Separate Process Model</div>
              <p className="mb-2">Vite runs as completely separate child process, not integrated into backend runtime.</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <div className="text-xs text-[#6e7681] mb-1">Why it works:</div>
                <ul className="space-y-1 ml-4">
                  <li>• No process.env.NODE_ENV conflicts (dev vs prod)</li>
                  <li>• Isolated memory space - Vite's watch system doesn't interfere</li>
                  <li>• Can restart Vite without restarting backend</li>
                  <li>• Simpler than middleware mode for production deployment</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#3fb950] mb-2">✓ Pattern 2: 'vite-hmr' Subprotocol</div>
              <p className="mb-2">WebSocket upgrade MUST include Sec-WebSocket-Protocol: vite-hmr header</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <div className="text-xs text-[#6e7681] mb-1">Critical for:</div>
                <ul className="space-y-1 ml-4">
                  <li>• Vite server accepts the WebSocket connection</li>
                  <li>• Client doesn't show "no response" errors</li>
                  <li>• HMR messages are properly understood by both sides</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#3fb950] mb-2">✓ Pattern 3: Path-Based Routing</div>
              <p className="mb-2">Single port serves both API and Vite content via URL paths</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <div className="text-xs text-[#6e7681] mb-1">Benefits:</div>
                <ul className="space-y-1 ml-4">
                  <li>• No CORS issues - same origin for frontend and API</li>
                  <li>• Simpler client configuration</li>
                  <li>• Works behind reverse proxies (Fly.io, nginx)</li>
                  <li>• One health check endpoint, one port to expose</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#3fb950] mb-2">✓ Pattern 4: Graceful Shutdown</div>
              <p className="mb-2">Track Vite PID and kill on exit with cleanup trap</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <pre className="text-xs text-[#e6edf3] overflow-x-auto">
{`cleanup() {
  echo "[start.sh] Cleaning up..."
  for pid in $PIDS_TO_KILL; do
    kill $pid 2>/dev/null || true
  done
}
trap cleanup EXIT`}
                </pre>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#3fb950] mb-2">✓ Pattern 5: Environment-Based Vite Config</div>
              <p className="mb-2">Vite config detects deployment environment and adjusts HMR settings</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <pre className="text-xs text-[#e6edf3] overflow-x-auto">
{`const isFlydeploy = process.env.FLY_APP_NAME !== undefined

server: {
  hmr: isFlydeploy ? {
    clientPort: 443,  // Fly terminates TLS
    path: '/vite-ws', // Custom proxy path
  } : undefined,
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Best Practices from Web Research */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-xl font-bold text-[#a78bfa]">3. Best Practices from Industry (2026)</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-4">
          <div className="space-y-3 text-sm text-[#adbac7]">
            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Two Valid Approaches</div>
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#3fb950] font-semibold mb-1">Middleware Mode</div>
                  <ul className="space-y-1 ml-4 text-xs">
                    <li>• Vite runs in same process as Express</li>
                    <li>• Use createServer() API</li>
                    <li>• app.use(vite.middlewares)</li>
                    <li>• Full control over server</li>
                  </ul>
                  <div className="mt-2 text-xs text-[#f59e0b]">
                    ⚠️ Conflict risk: NODE_ENV, process lifecycle
                  </div>
                </div>
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#3fb950] font-semibold mb-1">Separate Process (VK Choice)</div>
                  <ul className="space-y-1 ml-4 text-xs">
                    <li>• Vite runs as child process</li>
                    <li>• Backend proxies HTTP + WS</li>
                    <li>• Isolated memory/lifecycle</li>
                    <li>• Simpler production setup</li>
                  </ul>
                  <div className="mt-2 text-xs text-[#3fb950]">
                    ✓ Recommended for Docker/production
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">WebSocket Proxy Requirements</div>
              <ul className="space-y-1 ml-4">
                <li>• Reverse proxies MUST support WebSocket upgrade</li>
                <li>• Required headers: Upgrade, Connection</li>
                <li>• Vite HMR uses 'vite-hmr' subprotocol</li>
                <li>• clientPort config for proxy scenarios (443 for HTTPS)</li>
                <li>• Fallback: Vite client will try direct connection if proxy fails</li>
              </ul>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Docker + Vite Considerations</div>
              <ul className="space-y-1 ml-4">
                <li>• Dev server in production is discouraged but works for admin tools</li>
                <li>• File watching: use polling (CHOKIDAR_USEPOLLING=true) for volumes</li>
                <li>• Bind to 0.0.0.0 for external access</li>
                <li>• strictPort mode prevents port conflicts</li>
                <li>• Health check: test both backend and Vite endpoints</li>
              </ul>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Third-Party Package: vite-express</div>
              <p className="mb-2">Popular package (1000+ stars) that integrates Vite with Express</p>
              <div className="bg-[#1a1a1a] p-3 rounded-md mt-2">
                <div className="text-xs text-[#6e7681] mb-1">Pros:</div>
                <ul className="space-y-1 ml-4 text-xs">
                  <li>• Simple API: ViteExpress.listen(app, port)</li>
                  <li>• Automatic middleware mode setup</li>
                  <li>• Production/dev mode switching</li>
                </ul>
                <div className="text-xs text-[#6e7681] mt-2 mb-1">Cons:</div>
                <ul className="space-y-1 ml-4 text-xs">
                  <li>• Extra dependency</li>
                  <li>• Less control than manual integration</li>
                  <li>• Our existing code is already close to complete</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sources */}
          <div className="mt-6 pt-4 border-t border-[#30363d]">
            <div className="text-xs font-semibold text-[#6e7681] mb-3 flex items-center gap-2">
              <ExternalLink className="w-3 h-3" />
              KEY SOURCES
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="https://vite.dev/guide/api-javascript" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                Vite JavaScript API (Official)
              </a>
              <a href="https://vite.dev/config/server-options" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                Vite Server Options (Official)
              </a>
              <a href="https://github.com/szymmis/vite-express" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                vite-express Package
              </a>
              <a href="https://github.com/vitejs/vite/discussions/6473" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                HMR Behind Proxy Discussion
              </a>
              <a href="https://aronschueler.de/blog/2024/07/29/enabling-hot-module-replacement-hmr-in-vite-with-nginx-reverse-proxy/" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                Vite HMR + NGINX Reverse Proxy
              </a>
              <a href="https://fly.io/blog/websockets-and-fly/" target="_blank" rel="noopener noreferrer"
                 className="text-[#60a5fa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                WebSockets and Fly.io
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Recommended Approach */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-xl font-bold text-[#f59e0b]">4. Recommended Approach</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-4">
          <div className="bg-[#252525] p-4 rounded-lg border-l-4 border-[#3fb950]">
            <div className="font-bold text-[#3fb950] mb-2">RECOMMENDATION: Port VK's Separate Process Model</div>
            <p className="text-sm text-[#adbac7]">
              Adopt VK's battle-tested approach with minimal changes to fit our Express/Hono stack.
            </p>
          </div>

          <div className="space-y-3 text-sm text-[#adbac7]">
            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Why This Approach?</div>
              <ul className="space-y-2 ml-4">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong>Proven:</strong> VK already runs this successfully in production on Fly.io</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong>Minimal Change:</strong> 90% of our proxy code already exists and works</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong>Isolated:</strong> Vite process lifecycle doesn't affect backend stability</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong>Docker-Friendly:</strong> Fits naturally into our Docker entrypoint script</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                  <span><strong>No New Dependencies:</strong> Uses child_process (built-in) + existing ws package</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Architecture Overview</div>
              <div className="bg-[#1a1a1a] p-4 rounded-md mt-2 text-xs font-mono">
                <pre className="text-[#e6edf3]">
{`┌─────────────────────────────────────────────────────────────┐
│ Docker Container (my-jarvis-agent on Fly.io)               │
│                                                             │
│  ┌──────────────────────┐      ┌──────────────────────┐   │
│  │ Node.js Process 1    │      │ Node.js Process 2    │   │
│  │ Hono + Express       │      │ Vite Dev Server      │   │
│  │ Port 10000           │◄─────┤ Port 5173            │   │
│  │                      │      │                      │   │
│  │ Routes:              │      │ Serves:              │   │
│  │ • /api/*  → Backend  │      │ • /preview/*         │   │
│  │ • /vite-ws → WS Proxy│      │ • /vite-ws (HMR)     │   │
│  │ • /preview/* → Proxy │      │                      │   │
│  └──────────────────────┘      └──────────────────────┘   │
│          ▲                               ▲                 │
│          │                               │                 │
│          │      Started by               │                 │
│          │   docker-entrypoint.sh        │                 │
│          │                               │                 │
└──────────┼───────────────────────────────┼─────────────────┘
           │                               │
           │ Proxies HTTP & WebSocket     │
           └───────────────────────────────┘`}
                </pre>
              </div>
            </div>

            <div className="bg-[#252525] p-4 rounded-lg">
              <div className="font-semibold text-[#e6edf3] mb-2">Implementation Components</div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#60a5fa] font-semibold mb-2 text-xs">1. Startup Script Changes</div>
                  <ul className="space-y-1 text-xs">
                    <li>• Modify docker-entrypoint.sh</li>
                    <li>• Add Vite startup logic</li>
                    <li>• Track PID for cleanup</li>
                    <li>• Handle SIGTERM gracefully</li>
                  </ul>
                </div>
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#60a5fa] font-semibold mb-2 text-xs">2. Docker Setup</div>
                  <ul className="space-y-1 text-xs">
                    <li>• Install npm in Dockerfile</li>
                    <li>• Copy my-jarvis-app source</li>
                    <li>• Set VITE_PORT env var</li>
                    <li>• Ensure port 5173 accessible</li>
                  </ul>
                </div>
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#60a5fa] font-semibold mb-2 text-xs">3. Proxy Handler (Exists)</div>
                  <ul className="space-y-1 text-xs">
                    <li>• ViteProxyHandler class ✓</li>
                    <li>• WebSocket /vite-ws ✓</li>
                    <li>• HTTP /preview/* ✓</li>
                    <li>• Just wire up to HTTP server</li>
                  </ul>
                </div>
                <div className="bg-[#1a1a1a] p-3 rounded">
                  <div className="text-[#60a5fa] font-semibold mb-2 text-xs">4. Node Runtime Update</div>
                  <ul className="space-y-1 text-xs">
                    <li>• Call onServerCreated callback</li>
                    <li>• Pass HTTP server instance</li>
                    <li>• Enable upgrade event handling</li>
                    <li>• Initialize ViteProxyHandler</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Implementation Steps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Code className="w-5 h-5 text-[#60a5fa]" />
          <h2 className="text-xl font-bold text-[#60a5fa]">5. Implementation Steps</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-3">
          <div className="space-y-2 text-sm">
            {[
              {
                step: 1,
                title: "Update Dockerfile",
                desc: "Add Node.js, npm, and my-jarvis-app to the image",
                files: ["Dockerfile"],
                effort: "30 min"
              },
              {
                step: 2,
                title: "Modify docker-entrypoint.sh",
                desc: "Add Vite startup logic similar to VK's start.sh",
                files: ["scripts/docker-entrypoint.sh"],
                effort: "45 min"
              },
              {
                step: 3,
                title: "Wire Up ViteProxyHandler",
                desc: "Connect proxy to HTTP server in node-fixed.ts",
                files: ["cli/node-fixed.ts", "runtime/node.ts"],
                effort: "30 min"
              },
              {
                step: 4,
                title: "Update my-jarvis-app Vite Config",
                desc: "Configure for Fly.io deployment (HMR settings)",
                files: ["my-jarvis-app/vite.config.ts"],
                effort: "15 min"
              },
              {
                step: 5,
                title: "Test Locally",
                desc: "Build Docker image, run, verify HMR works",
                files: [],
                effort: "1 hour"
              },
              {
                step: 6,
                title: "Deploy to Fly.io",
                desc: "Deploy, test WebSocket HMR through HTTPS",
                files: ["fly.toml"],
                effort: "30 min"
              },
            ].map(({ step, title, desc, files, effort }) => (
              <div key={step} className="bg-[#252525] p-4 rounded-lg">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-mono bg-[#60a5fa]/20 text-[#60a5fa] px-2 py-0.5 rounded">
                        STEP {step}
                      </span>
                      <span className="font-semibold text-[#e6edf3]">{title}</span>
                    </div>
                    <p className="text-xs text-[#6e7681] mb-2">{desc}</p>
                    {files.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {files.map(file => (
                          <code key={file} className="text-xs bg-[#1a1a1a] text-[#f59e0b] px-2 py-0.5 rounded">
                            {file}
                          </code>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-[#6e7681]">{effort}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#30363d]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6e7681]">Total Estimated Effort:</span>
              <span className="text-[#3fb950] font-semibold">~3.5 hours</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Open Questions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileQuestion className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-xl font-bold text-[#f59e0b]">6. Open Questions</h2>
        </div>

        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d] space-y-3">
          <div className="space-y-2 text-sm">
            {[
              {
                q: "Should Vite run in dev mode or production mode on Fly.io?",
                context: "VK runs in dev mode for HMR. This is unusual but works for admin tools. Production mode would serve static build.",
                decision: "Dev mode for now (live editing capability). Can switch to prod mode later if needed."
              },
              {
                q: "Do we need to copy my-jarvis-app source into Docker or volume mount it?",
                context: "VK volume-mounts the source code. We could COPY during build or mount at runtime.",
                decision: "COPY source into image for Fly.io. Volume mount is for local dev only."
              },
              {
                q: "How to handle my-jarvis-app npm dependencies in Docker?",
                context: "VK runs npm install at container startup. This adds startup time but ensures fresh deps.",
                decision: "Run npm install in Dockerfile (cached layer) + startup check for changes."
              },
              {
                q: "Should we expose Vite's dev server port externally?",
                context: "VK exposes only backend port. Vite is internal, accessed via proxy.",
                decision: "Keep Vite internal (localhost only). All access through /preview/* proxy."
              },
              {
                q: "How to handle Vite process crash/restart?",
                context: "If Vite dies, HMR breaks but backend stays up. Need monitoring + auto-restart?",
                decision: "Accept temporary HMR failure. Vite rarely crashes. Can add restart logic later."
              },
            ].map(({ q, context, decision }, i) => (
              <div key={i} className="bg-[#252525] p-4 rounded-lg">
                <div className="font-semibold text-[#e6edf3] mb-2 flex items-start gap-2">
                  <FileQuestion className="w-4 h-4 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                  {q}
                </div>
                <div className="ml-6 space-y-2">
                  <div>
                    <div className="text-xs text-[#6e7681] mb-1">Context:</div>
                    <p className="text-xs text-[#adbac7]">{context}</p>
                  </div>
                  <div>
                    <div className="text-xs text-[#3fb950] mb-1">Proposed Decision:</div>
                    <p className="text-xs text-[#adbac7]">{decision}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-start gap-4">
          <Check className="w-6 h-6 text-[#3fb950] flex-shrink-0" />
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#3fb950]">Research Complete - Ready to Implement</h3>
            <p className="text-sm text-[#adbac7]">
              We have a clear path forward: port VK's separate process model to our Express/Hono backend.
              The pattern is proven, the code exists, and the effort is reasonable (~3.5 hours).
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded-full">
                HIGH CONFIDENCE
              </span>
              <span className="text-xs text-[#6e7681]">•</span>
              <span className="text-xs text-[#6e7681]">20+ sources analyzed</span>
              <span className="text-xs text-[#6e7681]">•</span>
              <span className="text-xs text-[#6e7681]">Working reference implementation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
