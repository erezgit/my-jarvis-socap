"use client";

import { RefreshCw, Terminal, Database, Key, Send, Cloud, ArrowRight } from "lucide-react";

const proxyCode = `// Static Proxy - Direct URL routing
// Location: /lib/desktop/static-proxy.ts

export async function proxyToStaticAgent(
  request: NextRequest,
  userId: string,
  endpoint: string,
  sessionId: string
) {
  const userApp = await staticAppsService.getUserApp(userId)
  const targetUrl = \`https://\${userApp.appUrl}\${endpoint}\`
  const token = staticAppsService.generateAgentToken(userId)

  const headers: HeadersInit = {
    ...Object.fromEntries(request.headers),
    'X-User-Id': userId,
    'X-Session-Id': sessionId,
    'Authorization': \`Bearer \${token}\`,
    'duplex': 'half'  // CRITICAL: Enables request body streaming
  }

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: request.body,
    duplex: 'half' as const
  })

  return new Response(response.body, {
    status: response.status,
    headers: response.headers
  })
}`;

const apiRoutes = [
  { path: "/api/auth/*", method: "ALL", description: "Supabase Auth endpoints", color: "#3fb950" },
  { path: "/api/admin/provision", method: "GET", description: "SSE streaming provisioning", color: "#f85149" },
  { path: "/api/admin/users", method: "GET", description: "User list with passwords", color: "#f85149" },
  { path: "/api/admin/reset-password", method: "POST", description: "Password reset", color: "#f85149" },
  { path: "/api/desktop/[userId]/chat", method: "POST", description: "AI conversation proxy", color: "#58a6ff" },
  { path: "/api/desktop/[userId]/abort/[requestId]", method: "POST", description: "Request cancellation", color: "#a78bfa" },
  { path: "/api/desktop/[userId]/voice/[filename]", method: "GET", description: "Voice message serving", color: "#f0883e" },
  { path: "/api/desktop/[userId]/projects/*", method: "ALL", description: "Project operations", color: "#6e7681" },
];

export default function ProxyTab() {
  return (
    <div className="space-y-6">
      {/* Static Proxy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center">
            <RefreshCw className="w-5 h-5 text-[#a78bfa]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#a78bfa]">Static Proxy</h2>
            <p className="text-xs text-[#6e7681] font-mono">/lib/desktop/static-proxy.ts</p>
          </div>
        </div>

        <p className="text-sm text-[#8b949e] mb-6">
          Direct URL routing to pre-deployed agents with JWT authentication injection and streaming support.
          Uses &apos;duplex: half&apos; for bidirectional request body streaming.
        </p>

        {/* Proxy Flow */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="bg-[#252525] rounded-lg p-3 text-center w-28">
            <Terminal className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
            <div className="text-xs text-[#e6edf3]">Request</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          <div className="bg-[#58a6ff]/10 rounded-lg p-3 text-center w-28">
            <Database className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
            <div className="text-xs text-[#58a6ff]">DB Lookup</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          <div className="bg-[#3fb950]/10 rounded-lg p-3 text-center w-28">
            <Key className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
            <div className="text-xs text-[#3fb950]">JWT Gen</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          <div className="bg-[#a78bfa]/10 rounded-lg p-3 text-center w-32">
            <Send className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
            <div className="text-xs text-[#a78bfa]">Forward</div>
            <div className="text-xs text-[#6e7681]">duplex: half</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#6e7681]" />

          <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center w-28">
            <Cloud className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
            <div className="text-xs text-[#f0883e]">Agent</div>
          </div>
        </div>

        {/* Headers */}
        <div className="bg-[#1e1e1e] rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Injected Headers</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-[#252525] rounded px-3 py-2 font-mono">
              <span className="text-[#a78bfa]">X-User-Id:</span> <span className="text-[#8b949e]">userId</span>
            </div>
            <div className="bg-[#252525] rounded px-3 py-2 font-mono">
              <span className="text-[#a78bfa]">X-Session-Id:</span> <span className="text-[#8b949e]">sessionId</span>
            </div>
            <div className="bg-[#252525] rounded px-3 py-2 font-mono">
              <span className="text-[#a78bfa]">Authorization:</span> <span className="text-[#8b949e]">Bearer JWT</span>
            </div>
            <div className="bg-[#252525] rounded px-3 py-2 font-mono">
              <span className="text-[#f0883e]">duplex:</span> <span className="text-[#8b949e]">half</span>
            </div>
          </div>
        </div>
      </section>

      {/* Proxy Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">proxyToStaticAgent() Implementation</h2>
        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {proxyCode}
        </pre>
      </section>

      {/* API Routes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">API Route Structure</h2>
        <div className="space-y-2">
          {apiRoutes.map((route) => (
            <div
              key={route.path}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3 border-l-2"
              style={{ borderColor: route.color }}
            >
              <div className="w-16">
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${route.color}20`, color: route.color }}
                >
                  {route.method}
                </span>
              </div>
              <div className="flex-1">
                <code className="text-xs text-[#e6edf3] font-mono">{route.path}</code>
              </div>
              <div className="text-xs text-[#6e7681]">{route.description}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
