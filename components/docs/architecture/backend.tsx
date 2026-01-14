"use client";

import { useState } from "react";
import {
  Server,
  Shield,
  Database,
  Zap,
  ArrowRight,
  Lock,
  Key,
  Globe,
  RefreshCw,
  MessageSquare,
  Activity,
  AlertTriangle,
  CheckCircle,
  Layers,
  GitBranch,
  FileCode,
  Cpu,
  Network,
  Terminal,
  Eye,
  Clock,
  BarChart3,
  ShieldAlert,
  Workflow,
  Box,
  Send,
  Receipt,
  HardDrive,
  Cloud,
  Users,
  Code,
  ArrowDown,
  Play,
  Settings,
} from "lucide-react";

type ViewId = "overview" | "static" | "database" | "proxy" | "fly" | "provision" | "tokens" | "security";

// Core responsibilities - My Jarvis specific
const coreResponsibilities = [
  {
    id: "auth",
    title: "Authentication",
    description: "JWT tokens with Supabase Auth integration for user sessions",
    icon: Shield,
    color: "#3fb950",
  },
  {
    id: "static",
    title: "Static Apps Service",
    description: "Database-driven routing to pre-deployed user agents",
    icon: Server,
    color: "#58a6ff",
  },
  {
    id: "proxy",
    title: "Static Proxy",
    description: "Direct URL forwarding with streaming and JWT injection",
    icon: RefreshCw,
    color: "#a78bfa",
  },
  {
    id: "fly",
    title: "Fly.io Client",
    description: "REST + GraphQL API client for machine provisioning",
    icon: Cloud,
    color: "#f0883e",
  },
  {
    id: "tokens",
    title: "Token Tracking",
    description: "Real-time usage extraction and cost persistence",
    icon: Activity,
    color: "#f85149",
  },
];

// API Route Structure - My Jarvis specific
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

// File locations - Actual My Jarvis paths
const fileLocations = [
  {
    name: "static-apps-service.ts",
    path: "/lib/machines/static-apps-service.ts",
    purpose: "User app lookup and JWT generation",
    color: "#58a6ff",
  },
  {
    name: "static-proxy.ts",
    path: "/lib/desktop/static-proxy.ts",
    purpose: "Direct URL routing to pre-deployed agents",
    color: "#a78bfa",
  },
  {
    name: "database-service.ts",
    path: "/app/lib/database/database-service.ts",
    purpose: "Unified database service with retry logic",
    color: "#3fb950",
  },
  {
    name: "fly/client.ts",
    path: "/lib/fly/client.ts",
    purpose: "Centralized Fly.io API client",
    color: "#f0883e",
  },
  {
    name: "provisioning.ts",
    path: "/lib/admin/provisioning.ts",
    purpose: "11-step user provisioning orchestration",
    color: "#f85149",
  },
  {
    name: "token-usage-service.ts",
    path: "/app/lib/token-tracking/token-usage-service.ts",
    purpose: "Streaming token extraction and persistence",
    color: "#a78bfa",
  },
];

// Three-client database architecture
const databaseClients = [
  {
    name: "Browser Client",
    location: "/lib/supabase/client.ts",
    pattern: "createBrowserClient<Database>()",
    useCase: "Frontend React components",
    color: "#58a6ff",
  },
  {
    name: "Server Client",
    location: "/lib/supabase/server.ts",
    pattern: "createServerClient<Database>()",
    useCase: "API routes with cookies",
    color: "#3fb950",
  },
  {
    name: "Database Service",
    location: "/app/lib/database/database-service.ts",
    pattern: "DatabaseService.withRetry()",
    useCase: "Backend operations with retry",
    color: "#a78bfa",
  },
];

// Fly.io client methods
const flyClientMethods = [
  { method: "createApp()", api: "REST", desc: "Create Fly app" },
  { method: "createVolume()", api: "REST", desc: "Provision volume" },
  { method: "createMachine()", api: "REST", desc: "Deploy machine" },
  { method: "updateMachine()", api: "REST", desc: "Update config" },
  { method: "waitForMachineStart()", api: "REST", desc: "Wait for start" },
  { method: "execCommand()", api: "REST", desc: "Run command" },
  { method: "restartMachine()", api: "REST", desc: "Restart machine" },
  { method: "allocateSharedIpv4()", api: "GraphQL", desc: "Get IPv4" },
  { method: "allocateIpv6()", api: "GraphQL", desc: "Get IPv6" },
  { method: "listIpAddresses()", api: "GraphQL", desc: "List IPs" },
];

// Provisioning steps
const provisioningSteps = [
  { step: 1, name: "Generate Password", status: "Local crypto", check: "Always new" },
  { step: 2, name: "Create Supabase User", status: "Supabase Admin API", check: "Skip if exists" },
  { step: 3, name: "Insert DB Record", status: "Supabase SQL", check: "Upsert pattern" },
  { step: 4, name: "Create Fly App", status: "Fly REST API", check: "Skip if exists" },
  { step: 5, name: "Create Volume", status: "Fly REST API", check: "Skip if exists" },
  { step: 6, name: "Allocate IP", status: "Fly GraphQL API", check: "Skip if exists" },
  { step: 7, name: "Set Secrets", status: "Fly REST API", check: "Always update" },
  { step: 8, name: "Deploy Machine", status: "Fly REST API", check: "Create or update" },
  { step: 9, name: "Wait for Start", status: "Polling loop", check: "30s timeout" },
  { step: 10, name: "Health Check", status: "HTTP GET /health", check: "5s timeout" },
  { step: 11, name: "Update Status", status: "Supabase SQL", check: "Set active" },
];

// Machine configuration
const machineConfig = {
  services: [
    {
      autostop: true,
      autostart: true,
      concurrency: "connections: 20-25",
      healthCheck: "/health @ 10s",
    },
  ],
};

// Code examples
const staticAppsCode = `// Static Apps Service - getUserApp()
// Location: /lib/machines/static-apps-service.ts

async getUserApp(userId: string) {
  // Query user_instances table for THIS user's specific agent
  const instance = await this.databaseService
    .from('user_instances')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (!instance) {
    throw new Error(\`No agent assigned to user \${userId}\`)
  }

  return {
    instanceId: instance.instance_id,
    appName: instance.app_name,
    appUrl: instance.fly_app_url, // DYNAMIC: Each user has own URL
    status: instance.status
  }
}`;

const jwtCode = `// Agent Token Generation - 5-minute expiry
// Location: /lib/machines/static-apps-service.ts

generateAgentToken(userId: string, instanceId?: string, flyAppName?: string): string {
  return jwt.sign(
    {
      userId,
      instanceId: instanceId || flyAppName,
      flyAppName: flyAppName,
      iat: Math.floor(Date.now() / 1000)
    },
    this.jwtSecret,
    { expiresIn: '5m' } // Short-lived for security
  )
}`;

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

const databaseCode = `// Three-Client Database Architecture
// Frontend Browser Client: /lib/supabase/client.ts
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// Server-side Client: /lib/supabase/server.ts
export async function createClient() {
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { /* cookie handling */ } }
  )
}

// Database Service: /app/lib/database/database-service.ts
class DatabaseService {
  async withRetry<T>(operation: () => Promise<T>, maxRetries = 3) {
    // Exponential backoff retry logic
  }
}`;

const machineConfigCode = `// Machine Configuration - Auto-stop for cost savings
services: [{
  autostop: true,    // Stop when idle (Machines API)
  autostart: true,   // Wake on request (Machines API)
  concurrency: {
    type: "connections",
    hard_limit: 25,
    soft_limit: 20
  },
  checks: [{
    type: "http",
    path: "/health",
    interval: "10s",
    timeout: "2s"
  }]
}]`;

export default function Backend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Server },
    { id: "static" as ViewId, label: "Static Apps", icon: Globe },
    { id: "database" as ViewId, label: "Database", icon: Database },
    { id: "proxy" as ViewId, label: "Proxy", icon: RefreshCw },
    { id: "fly" as ViewId, label: "Fly.io", icon: Cloud },
    { id: "provision" as ViewId, label: "Provisioning", icon: Users },
    { id: "tokens" as ViewId, label: "Tokens", icon: BarChart3 },
    { id: "security" as ViewId, label: "Security", icon: Lock },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Backend Architecture</h1>
              <p className="text-sm text-[#6e7681]">
                Next.js 15 API Routes with Static Apps proxy layer
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            my-jarvis-web + my-jarvis-agent
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Intelligent gateway between frontend and pre-deployed agents with
            authentication, routing, and streaming proxy capabilities&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#0d1117] p-1 rounded-lg w-fit flex-wrap">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Overview View */}
        {activeView === "overview" && (
          <div className="space-y-6">
            {/* Backend Domain Overview */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Core Responsibilities</h2>

              <div className="grid grid-cols-5 gap-4">
                {coreResponsibilities.map((resp) => {
                  const Icon = resp.icon;
                  return (
                    <div
                      key={resp.id}
                      className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 text-center"
                      style={{ borderColor: resp.color }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                        style={{ backgroundColor: `${resp.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: resp.color }} />
                      </div>
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{resp.title}</h3>
                      <p className="text-xs text-[#6e7681]">{resp.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Architecture Diagram */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
                Static Apps Proxy Architecture
              </h2>

              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Terminal className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Frontend</div>
                  <div className="text-xs text-[#6e7681]">Browser</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-32">
                  <Globe className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">API Routes</div>
                  <div className="text-xs text-[#6e7681]">Next.js</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-32">
                  <Shield className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Supabase Auth</div>
                  <div className="text-xs text-[#6e7681]">JWT</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-36">
                  <Database className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Static Apps Service</div>
                  <div className="text-xs text-[#6e7681]">DB Lookup</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-32">
                  <Cloud className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Pre-Deployed</div>
                  <div className="text-xs text-[#6e7681]">Agent</div>
                </div>
              </div>

              {/* Return flow */}
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-[#6e7681]">
                <span>Response Stream</span>
                <span>←</span>
                <span>Transform</span>
                <span>←</span>
                <span>Token Tracking</span>
                <span>←</span>
                <span>NDJSON</span>
                <span>←</span>
                <span>Agent Response</span>
              </div>
            </section>

            {/* Key File Locations */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key File Locations</h2>
              <div className="grid grid-cols-2 gap-3">
                {fileLocations.map((file) => (
                  <div
                    key={file.name}
                    className="bg-[#1e1e1e] rounded-lg p-4 border-l-2"
                    style={{ borderColor: file.color }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Code className="w-4 h-4" style={{ color: file.color }} />
                      <span className="text-sm font-medium text-[#e6edf3]">{file.name}</span>
                    </div>
                    <p className="text-xs font-mono text-[#6e7681] mb-1">{file.path}</p>
                    <p className="text-xs text-[#8b949e]">{file.purpose}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Static Apps View */}
        {activeView === "static" && (
          <div className="space-y-6">
            {/* Static Apps Service */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
                  <Server className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#58a6ff]">Static Apps Service</h2>
                  <p className="text-xs text-[#6e7681] font-mono">
                    /lib/machines/static-apps-service.ts
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#8b949e] mb-6">
                Database-first static app lookup with single source of truth. No dynamic container creation -
                pure database lookup for pre-deployed agent routing.
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { step: "1", label: "Database Query", desc: "user_instances table" },
                  { step: "2", label: "URL Mapping", desc: "Extract fly_app_url" },
                  { step: "3", label: "Token Generation", desc: "5-minute JWT" },
                  { step: "4", label: "Proxy Routing", desc: "Forward to agent" },
                ].map((item, i, arr) => (
                  <div key={item.step} className="text-center">
                    <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 mb-2">
                      <div className="text-lg font-bold text-[#58a6ff] mb-1">{item.step}</div>
                      <div className="text-xs font-medium text-[#e6edf3]">{item.label}</div>
                    </div>
                    <div className="text-xs text-[#6e7681]">{item.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* getUserApp Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">getUserApp() Implementation</h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {staticAppsCode}
              </pre>
            </section>

            {/* JWT Token Generation */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#3fb950]/20 flex items-center justify-center">
                  <Key className="w-5 h-5 text-[#3fb950]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#3fb950]">Agent Token Generation</h2>
                  <p className="text-xs text-[#6e7681]">Short-lived JWT for agent authentication</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Clock className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#3fb950]">5 min</div>
                  <div className="text-xs text-[#6e7681]">Token Expiry</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Shield className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-sm font-bold text-[#58a6ff]">HS256</div>
                  <div className="text-xs text-[#6e7681]">Algorithm</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Lock className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-sm font-bold text-[#a78bfa]">Server-Only</div>
                  <div className="text-xs text-[#6e7681]">Secret Storage</div>
                </div>
              </div>

              <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {jwtCode}
              </pre>
            </section>
          </div>
        )}

        {/* Database View */}
        {activeView === "database" && (
          <div className="space-y-6">
            {/* Three-Client Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Three-Client Database Architecture</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Optimal authentication and connection handling with three specialized Supabase clients
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {databaseClients.map((client) => (
                  <div
                    key={client.name}
                    className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                    style={{ borderColor: client.color }}
                  >
                    <h3 className="text-sm font-bold mb-2" style={{ color: client.color }}>
                      {client.name}
                    </h3>
                    <p className="text-xs font-mono text-[#6e7681] mb-2">{client.location}</p>
                    <code
                      className="text-xs px-2 py-1 rounded block mb-2"
                      style={{ backgroundColor: `${client.color}20`, color: client.color }}
                    >
                      {client.pattern}
                    </code>
                    <p className="text-xs text-[#8b949e]">{client.useCase}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Database Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Client Implementation</h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {databaseCode}
              </pre>
            </section>

            {/* Core Tables */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Core Database Tables</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">user_instances</h3>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex gap-2">
                      <span className="text-[#a78bfa] font-mono w-24">user_id</span>
                      <span className="text-[#6e7681]">UUID (FK to auth.users)</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#a78bfa] font-mono w-24">app_name</span>
                      <span className="text-[#6e7681]">Fly app name</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#a78bfa] font-mono w-24">fly_app_url</span>
                      <span className="text-[#6e7681]">Agent URL</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#a78bfa] font-mono w-24">status</span>
                      <span className="text-[#6e7681]">active/inactive</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#a78bfa] font-mono w-24">password</span>
                      <span className="text-[#6e7681]">For admin access</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Activity className="w-5 h-5 text-[#f85149]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">token_usage</h3>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex gap-2">
                      <span className="text-[#f85149] font-mono w-24">user_id</span>
                      <span className="text-[#6e7681]">UUID</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#f85149] font-mono w-24">session_id</span>
                      <span className="text-[#6e7681]">Chat session</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#f85149] font-mono w-24">input_tokens</span>
                      <span className="text-[#6e7681]">Prompt size</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#f85149] font-mono w-24">output_tokens</span>
                      <span className="text-[#6e7681]">Response size</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#f85149] font-mono w-24">cost</span>
                      <span className="text-[#6e7681]">USD estimate</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Proxy View */}
        {activeView === "proxy" && (
          <div className="space-y-6">
            {/* Static Proxy */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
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

                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 text-center w-28">
                  <Database className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
                  <div className="text-xs text-[#58a6ff]">DB Lookup</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center w-28">
                  <Key className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">JWT Gen</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 text-center w-32">
                  <Send className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
                  <div className="text-xs text-[#a78bfa]">Forward</div>
                  <div className="text-xs text-[#6e7681]">duplex: half</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center w-28">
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
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {proxyCode}
              </pre>
            </section>

            {/* API Routes */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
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
        )}

        {/* Fly.io View */}
        {activeView === "fly" && (
          <div className="space-y-6">
            {/* Fly.io Client */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#f0883e]/20 flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-[#f0883e]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#f0883e]">Fly.io API Client</h2>
                  <p className="text-xs text-[#6e7681] font-mono">/lib/fly/client.ts</p>
                </div>
              </div>

              <p className="text-sm text-[#8b949e] mb-6">
                Unified client for all Fly.io API operations. Combines REST (api.machines.dev) and
                GraphQL (api.fly.io/graphql) endpoints.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-3">REST API Methods</h3>
                  <div className="space-y-2">
                    {flyClientMethods.filter(m => m.api === "REST").map((method) => (
                      <div key={method.method} className="flex items-center gap-2 text-xs">
                        <code className="text-[#58a6ff] font-mono bg-[#252525] px-2 py-0.5 rounded">
                          {method.method}
                        </code>
                        <span className="text-[#6e7681]">{method.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-3">GraphQL API Methods</h3>
                  <div className="space-y-2">
                    {flyClientMethods.filter(m => m.api === "GraphQL").map((method) => (
                      <div key={method.method} className="flex items-center gap-2 text-xs">
                        <code className="text-[#a78bfa] font-mono bg-[#252525] px-2 py-0.5 rounded">
                          {method.method}
                        </code>
                        <span className="text-[#6e7681]">{method.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Machine Configuration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Machine Configuration</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Cost-optimized settings with auto-stop and auto-start for pay-per-use billing
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#3fb950]">
                  <Play className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-sm font-medium text-[#3fb950]">autostart</div>
                  <div className="text-xs text-[#6e7681]">true</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#f85149]">
                  <Settings className="w-6 h-6 text-[#f85149] mx-auto mb-2" />
                  <div className="text-sm font-medium text-[#f85149]">autostop</div>
                  <div className="text-xs text-[#6e7681]">true</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#58a6ff]">
                  <Network className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-sm font-medium text-[#58a6ff]">connections</div>
                  <div className="text-xs text-[#6e7681]">20-25</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#a78bfa]">
                  <Activity className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-sm font-medium text-[#a78bfa]">health check</div>
                  <div className="text-xs text-[#6e7681]">/health @ 10s</div>
                </div>
              </div>

              <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {machineConfigCode}
              </pre>
            </section>
          </div>
        )}

        {/* Provisioning View */}
        {activeView === "provision" && (
          <div className="space-y-6">
            {/* 11-Step Provisioning */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#f85149]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#f85149]">11-Step User Provisioning</h2>
                  <p className="text-xs text-[#6e7681] font-mono">/lib/admin/provisioning.ts</p>
                </div>
              </div>

              <p className="text-sm text-[#8b949e] mb-6">
                SSE streaming provisioning with idempotent design. Each step checks for existing resources
                before creating new ones.
              </p>

              <div className="grid grid-cols-3 gap-3">
                {provisioningSteps.map((step) => (
                  <div
                    key={step.step}
                    className="bg-[#1e1e1e] rounded-lg p-3 border-l-2 border-[#f85149]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#f85149]">{step.step}.</span>
                      <span className="text-xs text-[#e6edf3]">{step.name}</span>
                    </div>
                    <p className="text-xs text-[#6e7681] font-mono">{step.status}</p>
                    <p className="text-xs text-[#58a6ff]">{step.check}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Idempotent Design */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Idempotent Design Pattern</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Each step checks for existing resources before creation. Safe to re-run on failures.
              </p>

              <div className="bg-[#1e1e1e] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Example: Step 6 - Deploy or update machine
const existingMachine = existingMachines.data?.find(m => m.name === "app");

if (existingMachine) {
  // Machine exists - UPDATE to ensure correct config
  await flyClient.updateMachine(appName, machineId, machineConfig);
  updateStep(6, "success", "Machine updated");
} else {
  // Create new machine
  await flyClient.createMachine(appName, machineConfig);
  updateStep(6, "success", "Machine created");
}`}
                </pre>
              </div>
            </section>

            {/* Status Legend */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">SSE Status States</h2>
              <div className="flex items-center gap-6 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#6e7681]" />
                  <span className="text-xs text-[#6e7681]">pending</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#58a6ff] animate-pulse" />
                  <span className="text-xs text-[#58a6ff]">running</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
                  <span className="text-xs text-[#3fb950]">success</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#f0883e]" />
                  <span className="text-xs text-[#f0883e]">skipped</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#f85149]" />
                  <span className="text-xs text-[#f85149]">error</span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Tokens View */}
        {activeView === "tokens" && (
          <div className="space-y-6">
            {/* Token Usage Tracking */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-[#f85149]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#f85149]">Token Usage Service</h2>
                  <p className="text-xs text-[#6e7681] font-mono">
                    /app/lib/token-tracking/token-usage-service.ts
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#8b949e] mb-6">
                Streaming token extraction from AI responses with asynchronous persistence and retry logic
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Input Tokens", value: "Prompt size", color: "#58a6ff", icon: Send },
                  { label: "Output Tokens", value: "Response size", color: "#3fb950", icon: Receipt },
                  { label: "Cache Tokens", value: "Cached context", color: "#a78bfa", icon: HardDrive },
                  { label: "Cost", value: "USD estimate", color: "#f0883e", icon: BarChart3 },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                      style={{ borderColor: item.color }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4" style={{ color: item.color }} />
                        <span className="text-sm font-medium text-[#e6edf3]">{item.label}</span>
                      </div>
                      <p className="text-xs text-[#6e7681]">{item.value}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#252525] rounded-lg p-4">
                <h4 className="text-sm font-medium text-[#e6edf3] mb-4">Processing Pipeline</h4>
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "Extract", desc: "Parse from stream" },
                    { step: "Calculate", desc: "Apply pricing" },
                    { step: "Dedupe", desc: "Check session" },
                    { step: "Persist", desc: "Database upsert" },
                    { step: "Report", desc: "Frontend update" },
                  ].map((item, i, arr) => (
                    <div key={item.step} className="flex items-center gap-2 flex-1">
                      <div className="flex-1 text-center">
                        <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg px-3 py-2 mb-1">
                          <span className="text-xs font-medium text-[#f85149]">{item.step}</span>
                        </div>
                        <span className="text-xs text-[#6e7681]">{item.desc}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Token Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Token Processing Code</h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
{`// Token extraction and persistence
async function saveTokenUsage(userId: string, tokenData: TokenUsageData) {
  const tokenService = new TokenUsageService(userId)
  await tokenService.processSessionUsage({
    sessionId,
    inputTokens: Number(tokenData.usage.input_tokens),
    outputTokens: Number(tokenData.usage.output_tokens),
    cacheCreationTokens: Number(tokenData.usage.cache_creation_tokens),
    sessionStartedAt: sessionStartTimes.get(sessionId)
  })
}`}
              </pre>
            </section>
          </div>
        )}

        {/* Security View */}
        {activeView === "security" && (
          <div className="space-y-6">
            {/* Security Model */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Backend Security Model</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Authentication</h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      JWT validation on all user-scoped routes
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      5-minute token expiry for agents
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Supabase RLS for database access
                    </div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Lock className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Isolation</h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#58a6ff]" />
                      User-specific containers on Fly.io
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#58a6ff]" />
                      No cross-user data access
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#58a6ff]" />
                      Persistent volumes per user
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Defense in Depth */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Defense in Depth</h2>

              <div className="space-y-3">
                {[
                  { layer: "Network", measures: ["TLS 1.3 encryption", "Fly.io private network", "No public agent URLs"], color: "#58a6ff" },
                  { layer: "Authentication", measures: ["Supabase Auth", "Short-lived JWT", "Server-side secrets"], color: "#3fb950" },
                  { layer: "Authorization", measures: ["User ID validation", "Route-level checks", "Database RLS"], color: "#a78bfa" },
                  { layer: "Data", measures: ["Encryption at rest", "No client-side secrets", "Isolated volumes"], color: "#f0883e" },
                ].map((item) => (
                  <div
                    key={item.layer}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                    style={{ borderColor: item.color }}
                  >
                    <div className="w-32">
                      <span
                        className="text-sm font-medium px-3 py-1 rounded"
                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                      >
                        {item.layer}
                      </span>
                    </div>
                    <div className="flex-1 flex gap-3">
                      {item.measures.map((measure) => (
                        <span
                          key={measure}
                          className="text-xs bg-[#252525] px-2 py-1 rounded text-[#8b949e]"
                        >
                          {measure}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Security Best Practices */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">Implemented</h3>
                  <div className="space-y-2">
                    {[
                      "JWT tokens generated server-side only",
                      "Agent URLs never exposed to browser",
                      "Parameterized database queries",
                      "Request sanitization on all endpoints",
                      "Environment-based secrets management",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f85149] mb-3">Avoided</h3>
                  <div className="space-y-2">
                    {[
                      "No secrets in client-side code",
                      "No logging of passwords/tokens",
                      "No cross-user data access",
                      "No direct database URLs exposed",
                      "No sensitive data in error messages",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <span className="text-[#f85149]">✕</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
