"use client";

import { useState } from "react";
import {
  Bot,
  Server,
  Terminal,
  Cpu,
  Volume2,
  Shield,
  MessageSquare,
  Wrench,
  HardDrive,
  Container,
  Code2,
  ArrowRight,
  CheckCircle,
  Zap,
  Settings,
  FileCode,
  FolderOpen,
  Key,
  Activity,
  Clock,
  Play,
  Pause,
  RotateCw,
  Folder,
  Lock,
  Users,
  Wifi,
  GitBranch,
  Database,
  Mic,
  Globe,
  Layers,
  Network,
  Box,
  RefreshCw,
  Cloud,
  ArrowDown,
  AlertCircle,
  Package,
  Upload,
  Radio,
} from "lucide-react";

type ViewId = "overview" | "server" | "claude-sdk" | "voice" | "composio" | "mcp" | "storage" | "lifecycle" | "deployment";

// 7 Core responsibilities for the agent domain - My Jarvis specific
const coreResponsibilities = [
  {
    id: "claude-sdk",
    title: "Claude Agent SDK",
    description: "Direct integration with Anthropic's Agent SDK for AI processing",
    icon: Bot,
    color: "#a78bfa",
  },
  {
    id: "auth-middleware",
    title: "Auth Middleware",
    description: "JWT token validation and session context management",
    icon: Shield,
    color: "#f0883e",
  },
  {
    id: "streaming",
    title: "Streaming NDJSON",
    description: "Real-time AI output with streaming responses",
    icon: Wifi,
    color: "#58a6ff",
  },
  {
    id: "voice",
    title: "Auto Voice Gen",
    description: "Backend-first voice for ALL assistant messages",
    icon: Volume2,
    color: "#3fb950",
  },
  {
    id: "composio",
    title: "Composio Router",
    description: "Dynamic MCP sessions for 500+ app integrations",
    icon: Network,
    color: "#d2a8ff",
  },
  {
    id: "file-ops",
    title: "File Operations",
    description: "Direct manipulation of workspace files",
    icon: FolderOpen,
    color: "#79c0ff",
  },
  {
    id: "hono-server",
    title: "Express/Hono",
    description: "HTTP server handling API routes and proxy",
    icon: Server,
    color: "#f85149",
  },
];

// File locations for agent codebase
const fileLocations = [
  { path: "/my-jarvis-agent/lib/claude-webui-server/", desc: "Main server code", color: "#58a6ff" },
  { path: "/lib/claude-webui-server/middleware/auth.ts", desc: "JWT validation middleware", color: "#3fb950" },
  { path: "/lib/claude-webui-server/handlers/chat.ts", desc: "Chat request handling", color: "#a78bfa" },
  { path: "/lib/claude-webui-server/cli/validation.ts", desc: "Claude CLI detection", color: "#f0883e" },
  { path: "/lib/claude-webui-server/app.ts", desc: "Hono app configuration", color: "#d2a8ff" },
  { path: "/middleware/keepalive.ts", desc: "Activity monitoring", color: "#79c0ff" },
  { path: "/utils/voiceGenerator.ts", desc: "OpenAI TTS integration", color: "#3fb950" },
];

// Voice generation flow steps
const voiceGenerationSteps = [
  { step: "1", label: "Claude Response", desc: "Receive complete text", color: "#6e7681" },
  { step: "2", label: "Extract Text", desc: "Get speakable content", color: "#58a6ff" },
  { step: "3", label: "Await TTS", desc: "Backend WAITS for voice", color: "#a78bfa" },
  { step: "4", label: "Attach URL", desc: "Add audioUrl to message", color: "#3fb950" },
  { step: "5", label: "Stream", desc: "Unified text+voice msg", color: "#f0883e" },
];

// Composio tool categories
const composioCapabilities = [
  { name: "Gmail", desc: "Email operations", icon: MessageSquare, color: "#f85149" },
  { name: "GitHub", desc: "Repository operations", icon: GitBranch, color: "#3fb950" },
  { name: "Slack", desc: "Team messaging", icon: Radio, color: "#a78bfa" },
  { name: "Calendar", desc: "Event management", icon: Clock, color: "#58a6ff" },
  { name: "Notion", desc: "Document operations", icon: FileCode, color: "#f0883e" },
  { name: "500+ Apps", desc: "Dynamic toolkits", icon: Network, color: "#d2a8ff" },
];

// MCP tool categories
const mcpToolCategories = [
  {
    category: "File System",
    color: "#58a6ff",
    tools: ["Read", "Write", "Edit", "Glob", "Grep", "LS"],
  },
  {
    category: "Development",
    color: "#3fb950",
    tools: ["Bash", "Task", "NotebookEdit", "TodoWrite"],
  },
  {
    category: "Voice Generation",
    color: "#a78bfa",
    tools: ["GenerateVoice", "ListVoices", "GetVoiceStatus"],
  },
];

// Container lifecycle states
const lifecycleStates = [
  { state: "Active", icon: Play, color: "#3fb950", description: "Processing requests, full allocation" },
  { state: "Idle", icon: Pause, color: "#f0883e", description: "5-minute inactivity threshold" },
  { state: "Auto-Stop", icon: Clock, color: "#6e7681", description: "Graceful shutdown to volume" },
  { state: "Resume", icon: RotateCw, color: "#58a6ff", description: "Instant restart on request" },
];

// Provisioning deployment flow
const provisioningSteps = [
  { num: "1", label: "Create App", desc: "fly apps create" },
  { num: "2", label: "Set Secrets", desc: "JWT, API keys" },
  { num: "3", label: "Create Volume", desc: "Persistent storage" },
  { num: "4", label: "Allocate IPs", desc: "IPv4 + IPv6" },
  { num: "5", label: "Create Machine", desc: "From prod image" },
  { num: "6", label: "Health Check", desc: "Verify /health" },
];

export default function Agent() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Bot },
    { id: "server" as ViewId, label: "Server", icon: Server },
    { id: "claude-sdk" as ViewId, label: "Claude SDK", icon: Cpu },
    { id: "voice" as ViewId, label: "Voice", icon: Volume2 },
    { id: "composio" as ViewId, label: "Composio", icon: Network },
    { id: "mcp" as ViewId, label: "MCP Tools", icon: Wrench },
    { id: "storage" as ViewId, label: "Storage", icon: HardDrive },
    { id: "lifecycle" as ViewId, label: "Lifecycle", icon: Container },
    { id: "deployment" as ViewId, label: "Deployment", icon: Cloud },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">AI Agent Architecture</h1>
              <p className="text-sm text-[#6e7681]">My Jarvis Agent - Pre-deployed Fly.io Static Apps</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Express/Hono + Claude Agent SDK
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Pre-deployed agents with JWT auth, streaming NDJSON, backend-first voice, and database-driven routing&quot;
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
            {/* Agent Domain Overview */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">My Jarvis Agent Domain</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Pre-deployed Express/Hono servers on Fly.io as static apps. Each user is assigned to a specific agent
                via the <code className="text-[#a78bfa] bg-[#252525] px-1 rounded">user_instances</code> table.
                Agents provide dedicated AI processing through Claude Agent SDK integration, streaming NDJSON responses,
                and JWT-based authentication middleware.
              </p>

              <div className="grid grid-cols-7 gap-3">
                {coreResponsibilities.map((resp) => {
                  const Icon = resp.icon;
                  return (
                    <div
                      key={resp.id}
                      className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 text-center"
                      style={{ borderColor: resp.color }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                        style={{ backgroundColor: `${resp.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: resp.color }} />
                      </div>
                      <h3 className="text-xs font-medium text-[#e6edf3] mb-1">{resp.title}</h3>
                      <p className="text-xs text-[#6e7681] leading-tight">{resp.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* High-Level Architecture Flow - Static Apps */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Static Apps Architecture Flow</h2>

              <div className="flex items-center justify-center gap-3">
                {/* Frontend */}
                <div className="bg-[#252525] rounded-lg p-3 text-center w-24">
                  <Globe className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
                  <div className="text-xs text-[#e6edf3]">Frontend</div>
                  <div className="text-xs text-[#6e7681]">Next.js</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                {/* Next.js Proxy */}
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 text-center w-24">
                  <Server className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
                  <div className="text-xs text-[#58a6ff]">Proxy</div>
                  <div className="text-xs text-[#6e7681]">JWT Auth</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                {/* Database Lookup */}
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center w-24">
                  <Database className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <div className="text-xs text-[#f0883e]">DB Lookup</div>
                  <div className="text-xs text-[#6e7681]">user_instances</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                {/* User Agent */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 text-center w-24">
                  <Bot className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
                  <div className="text-xs text-[#a78bfa]">User Agent</div>
                  <div className="text-xs text-[#6e7681]">Fly.io App</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                {/* Claude SDK */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center w-24">
                  <Cpu className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">Claude SDK</div>
                  <div className="text-xs text-[#6e7681]">AI Processing</div>
                </div>
              </div>

              {/* Architecture Note */}
              <div className="mt-6 bg-[#1e1e1e] rounded-lg p-4 text-center">
                <p className="text-xs text-[#8b949e]">
                  <span className="text-[#a78bfa] font-medium">No Dynamic Infrastructure</span> - Database-driven routing to pre-deployed agents.
                  Each user&apos;s <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">fly_app_url</code> from user_instances table.
                </p>
              </div>
            </section>

            {/* File Locations */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key File Locations</h2>
              <div className="grid grid-cols-2 gap-3">
                {fileLocations.map((loc) => (
                  <div
                    key={loc.path}
                    className="bg-[#252525] rounded-lg p-3 border-l-2"
                    style={{ borderColor: loc.color }}
                  >
                    <code className="text-xs font-mono" style={{ color: loc.color }}>{loc.path}</code>
                    <p className="text-xs text-[#6e7681] mt-1">{loc.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Server Architecture View */}
        {activeView === "server" && (
          <div className="space-y-6">
            {/* Express/Hono Runtime */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Express/Hono Runtime Environment</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Agent provides Claude SDK integration with comprehensive authentication middleware.
                Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/my-jarvis-agent/lib/claude-webui-server/</code>
              </p>

              {/* Auth Middleware Code Example */}
              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-[#3fb950]" />
                  <span className="text-sm text-[#e6edf3]">Authentication Middleware</span>
                  <code className="text-xs text-[#6e7681] ml-auto">/middleware/auth.ts</code>
                </div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`export const authMiddleware = createMiddleware<AuthContext>(async (c, next) => {
  // Check for JWT token in Authorization header or query params
  let token = c.req.query("token");
  if (!token) {
    const authHeader = c.req.header("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
  }

  // Validate JWT and create session context
  const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;
  c.set("userId", payload.userId);
  c.set("sessionId", sessionId);

  return next();
});`}
                </pre>
              </div>
            </section>

            {/* Dual-Service Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Dual-Service Container Architecture</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#a78bfa]">
                  <div className="flex items-center gap-2 mb-3">
                    <Server className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Claude WebUI Server</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-2">Hono-based API server for AI interactions</p>
                  <code className="text-xs text-[#58a6ff] font-mono">Port 10000</code>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#3fb950]">
                  <div className="flex items-center gap-2 mb-3">
                    <Terminal className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Terminal WebSocket</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-2">Complete workspace with volume mounting</p>
                  <code className="text-xs text-[#58a6ff] font-mono">Port 3001</code>
                </div>
              </div>

              {/* Dockerfile Structure */}
              <div className="bg-[#252525] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Box className="w-4 h-4 text-[#79c0ff]" />
                  <span className="text-sm text-[#e6edf3]">Dockerfile Structure</span>
                </div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`WORKDIR /app
COPY lib/claude-webui-server ./lib/claude-webui-server
COPY lib/terminal ./lib/terminal

# Build backend server
RUN npm run build:clean && npm run build:bundle

# Expose ports for API (10000) and terminal WebSocket (3001)
EXPOSE 10000 3001`}
                </pre>
              </div>
            </section>

            {/* Hono Middleware Stack */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Hono Middleware Stack</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/claude-webui-server/app.ts</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`export function createApp(runtime: Runtime, config: AppConfig) {
  const app = new Hono<ConfigContext>()

  // CORS middleware - accepts requests from Next.js proxy
  app.use("*", cors({
    origin: [
      "https://www.myjarvis.io",
      "https://my-jarvis-web.vercel.app",
      "http://localhost:3000"
    ],
    credentials: true
  }))

  // Configuration middleware - runtime context
  app.use("*", createConfigMiddleware({ runtime, cliPath: config.cliPath }))

  // Keepalive middleware - activity monitoring for auto-stop
  app.use("*", keepaliveMiddleware)

  // Authentication middleware - JWT validation
  app.use("*", authMiddleware)
}`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Claude SDK Integration View */}
        {activeView === "claude-sdk" && (
          <div className="space-y-6">
            {/* Agent SDK Implementation */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Agent SDK Implementation</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Core Dependency: <code className="text-[#a78bfa] bg-[#252525] px-1 rounded">@anthropic-ai/claude-agent-sdk@^0.1.42</code>
                <br />
                Pattern: WebUI server proxy to Claude CLI with streaming responses
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Bot className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Claude Client</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">Official Anthropic SDK client</p>
                  <div className="bg-[#252525] rounded p-2">
                    <code className="text-xs text-[#8b949e] font-mono">
                      new Anthropic(&#123; apiKey &#125;)
                    </code>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Wifi className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Streaming NDJSON</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">Real-time response streaming</p>
                  <div className="bg-[#252525] rounded p-2">
                    <code className="text-xs text-[#8b949e] font-mono">
                      stream: true
                    </code>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Wrench className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">MCP Tool Use</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">Tool definitions & execution</p>
                  <div className="bg-[#252525] rounded p-2">
                    <code className="text-xs text-[#8b949e] font-mono">
                      tools: mcpTools
                    </code>
                  </div>
                </div>
              </div>
            </section>

            {/* CLI Validation & Path Detection */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">CLI Validation &amp; Path Detection</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/claude-webui-server/cli/validation.ts</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`async function validateClaudeCli(runtime: NodeRuntime, providedPath?: string) {
  // Try provided path first, then search common locations
  const candidates = [
    providedPath,
    '/usr/local/bin/claude',
    'claude',
    await runtime.findExecutable('claude')
  ].filter(Boolean)

  for (const candidate of candidates) {
    const result = await runtime.runCommand(candidate, ['--version'])
    if (result.success && result.stdout.includes('claude-cli')) {
      return candidate
    }
  }

  throw new Error('Claude CLI not found - required for AI processing')
}`}
                </pre>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Search Locations</h4>
                  <div className="space-y-2 text-xs text-[#8b949e] font-mono">
                    <div>/usr/local/bin/claude</div>
                    <div>/home/node/.local/bin/claude</div>
                    <div>$HOME/.claude/bin/claude</div>
                    <div>npx @anthropic-ai/claude-cli</div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Validation Checks</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Binary exists and is executable
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Version command succeeds
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      API key configured
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      MCP tools available
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Token Usage Tracking */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Token Usage Tracking Integration</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Real-time token extraction from Claude SDK responses streamed back to Next.js for database persistence.
              </p>

              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Token extraction from Claude SDK stream
if (streamData.type === 'claude_json' && streamData.data?.usage) {
  const tokenUpdate = {
    type: 'token_update',
    sessionId: request.sessionId,
    usage: streamData.data.usage
  }

  // Stream token data back to Next.js for database persistence
  yield JSON.stringify(tokenUpdate) + '\\n'
}`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Voice Generation View */}
        {activeView === "voice" && (
          <div className="space-y-6">
            {/* Backend-First Voice Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Backend-First Voice Architecture</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                <span className="text-[#3fb950] font-medium">Core Principle:</span> The agent ALWAYS generates voice for ALL assistant messages BEFORE streaming to frontend.
                <br />
                Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/handlers/chat.ts lines 280-319</code>
              </p>

              {/* Voice Generation Flow */}
              <div className="bg-[#252525] rounded-lg p-6 mb-6">
                <h3 className="text-sm font-medium text-[#e6edf3] mb-4 text-center">Voice Generation Flow</h3>
                <div className="flex items-center justify-between gap-2">
                  {voiceGenerationSteps.map((item, i, arr) => (
                    <div key={item.step} className="flex items-center gap-2 flex-1">
                      <div className="flex-1 flex flex-col items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          {item.step}
                        </div>
                        <div className="text-xs font-medium text-[#e6edf3]">{item.label}</div>
                        <div className="text-xs text-[#6e7681] text-center">{item.desc}</div>
                      </div>
                      {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Code Implementation */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Voice Generation Implementation</h2>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Volume2 className="w-4 h-4 text-[#3fb950]" />
                  <span className="text-sm text-[#e6edf3]">CRITICAL: Backend WAITS (await)</span>
                </div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Voice generation happens BEFORE streaming message
const textToVoice = extractedText.trim();

// Backend WAITS for voice generation (CRITICAL: await)
const voiceResult = await generateVoiceResponse({
  text: textToVoice,
  voice: 'echo',
  speed: 1.0
});

// Attach audioUrl to message BEFORE streaming
if (voiceResult.success && voiceResult.audioPath) {
  const audioUrl = generateAudioUrl(voiceResult.audioPath);
  sdkMessage.message.audioUrl = audioUrl;
}

// ONLY THEN stream complete message with text+voice
yield sdkMessage;`}
                </pre>
              </div>

              {/* OpenAI TTS Integration */}
              <div className="bg-[#252525] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Mic className="w-4 h-4 text-[#a78bfa]" />
                  <span className="text-sm text-[#e6edf3]">OpenAI TTS Integration</span>
                  <code className="text-xs text-[#6e7681] ml-auto">/utils/voiceGenerator.ts</code>
                </div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`# Voice generation workflow (Python)
openai_client = OpenAI(api_key=os.environ['OPENAI_API_KEY'])
response = openai_client.audio.speech.create(
    model="tts-1",
    voice="echo",
    input=text_content
)`}
                </pre>
              </div>
            </section>

            {/* Key Features */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Voice Features</h2>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { title: "Backend-First", desc: "Voice generation NEVER in frontend", color: "#3fb950" },
                  { title: "Unified Messages", desc: "Every msg includes text + audioUrl", color: "#58a6ff" },
                  { title: "Graceful Fallback", desc: "VoicePlayer handles missing audio", color: "#a78bfa" },
                  { title: "Auto-Play Once", desc: "Intelligent tracking prevents replay", color: "#f0883e" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#252525] rounded-lg p-4 border-t-2"
                    style={{ borderColor: item.color }}
                  >
                    <h3 className="text-sm font-medium mb-2" style={{ color: item.color }}>{item.title}</h3>
                    <p className="text-xs text-[#8b949e]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Composio Tool Router View */}
        {activeView === "composio" && (
          <div className="space-y-6">
            {/* Dynamic MCP Session Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#d2a8ff]">
              <h2 className="text-lg font-semibold text-[#d2a8ff] mb-4">Composio Tool Router Integration</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Dynamic MCP sessions for 500+ app integrations. Each user gets isolated Composio entity via Supabase UUID.
                <br />
                Integration Point: <code className="text-[#d2a8ff] bg-[#252525] px-1 rounded">/lib/claude-webui-server/executeClaudeCommand()</code>
              </p>

              {/* Status Warning */}
              <div className="bg-[#f8514920] border border-[#f85149]/30 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-[#f85149]" />
                  <h3 className="text-sm font-medium text-[#f85149]">Current Status: BLOCKED</h3>
                </div>
                <p className="text-xs text-[#8b949e]">
                  esbuild externalization completely ineffective - Composio still bundled causing crashes.
                  <br />
                  Evidence: Stack trace shows bundled location: <code className="text-[#f85149]">node_modules/composio-core/index.js (file:///app/.../node.js:66021:17)</code>
                </p>
              </div>

              {/* Code Example */}
              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Create Composio session per chat
const composioSession = await composio.create(userId, {
  toolkits: ['gmail', 'github', 'slack']
});

// Configure Claude SDK with dynamic MCP URL
const mcpServers = {
  composio: {
    type: 'http',
    url: composioSession.mcp.url,
    headers: composioSession.mcp.headers
  }
};

// Claude SDK automatically discovers and uses Composio tools
const response = await claude.query(message, { mcpServers });`}
                </pre>
              </div>
            </section>

            {/* Tool Router Benefits */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Tool Router Benefits</h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { title: "Dynamic Sessions", desc: "Ephemeral MCP URLs with automatic lifecycle management", icon: RefreshCw },
                  { title: "User Isolation", desc: "Each user gets isolated Composio entity via Supabase UUID", icon: Users },
                  { title: "OAuth Management", desc: "Composio handles ALL credential storage and refresh", icon: Key },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="bg-[#1e1e1e] rounded-lg p-4">
                      <Icon className="w-6 h-6 text-[#3fb950] mb-3" />
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{item.title}</h3>
                      <p className="text-xs text-[#6e7681]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 500+ Apps Integration */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">500+ App Integrations</h2>
              <div className="grid grid-cols-6 gap-4">
                {composioCapabilities.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={cap.name}
                      className="bg-[#252525] rounded-lg p-4 text-center border-t-2"
                      style={{ borderColor: cap.color }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: cap.color }} />
                      <div className="text-sm font-medium text-[#e6edf3]">{cap.name}</div>
                      <div className="text-xs text-[#6e7681]">{cap.desc}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* MCP Tool System View */}
        {activeView === "mcp" && (
          <div className="space-y-6">
            {/* Model Context Protocol */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">Model Context Protocol (MCP)</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Standardized protocol for Claude to interact with external tools and services through
                structured tool definitions and execution handlers.
              </p>

              <div className="bg-[#1e1e1e] rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between gap-4">
                  {[
                    { label: "Claude", icon: Bot, color: "#a78bfa" },
                    { label: "MCP Protocol", icon: Wrench, color: "#f85149" },
                    { label: "Tool Handler", icon: Settings, color: "#3fb950" },
                    { label: "Execution", icon: Terminal, color: "#58a6ff" },
                  ].map((item, i, arr) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-4 flex-1">
                        <div className="text-center flex-1">
                          <div
                            className="rounded-lg p-3 mb-2"
                            style={{ backgroundColor: `${item.color}10`, border: `1px solid ${item.color}30` }}
                          >
                            <Icon className="w-5 h-5 mx-auto" style={{ color: item.color }} />
                          </div>
                          <div className="text-xs" style={{ color: item.color }}>{item.label}</div>
                        </div>
                        {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Tool Categories */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">MCP Tool Categories</h2>

              <div className="grid grid-cols-3 gap-6">
                {mcpToolCategories.map((cat) => (
                  <div
                    key={cat.category}
                    className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                    style={{ borderColor: cat.color }}
                  >
                    <h3 className="text-sm font-medium mb-4" style={{ color: cat.color }}>
                      {cat.category} Tools
                    </h3>
                    <div className="space-y-2">
                      {cat.tools.map((tool) => (
                        <div
                          key={tool}
                          className="flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                        >
                          <Wrench className="w-3 h-3" style={{ color: cat.color }} />
                          <code className="text-xs text-[#8b949e] font-mono">{tool}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Terminal Integration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Terminal WebSocket Integration</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/lib/terminal/</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Terminal WebSocket handler
app.get('/terminal', upgradeWebSocket((c) => {
  const pty = spawn('bash', [], {
    cwd: '/home/node',
    env: process.env
  })

  // Bidirectional stream between WebSocket and terminal process
  return {
    onMessage: (event) => pty.write(event.data),
    onClose: () => pty.kill()
  }
}))`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Storage Architecture View */}
        {activeView === "storage" && (
          <div className="space-y-6">
            {/* Volume Mounting Strategy */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#79c0ff]">
              <h2 className="text-lg font-semibold text-[#79c0ff] mb-4">Volume Mounting Strategy</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Direct volume mounting during machine creation for seamless persistence.
                Mount Point: <code className="text-[#79c0ff] bg-[#252525] px-1 rounded">/home/node</code> (workspace root)
              </p>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { path: "/home/node/workspace", desc: "User project files and code", icon: FolderOpen, color: "#79c0ff" },
                  { path: "/home/node/projects/", desc: "Project directories", icon: Folder, color: "#3fb950" },
                  { path: "/home/node/.ssh/", desc: "SSH keys and configuration", icon: Key, color: "#a78bfa" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.path} className="bg-[#1e1e1e] rounded-lg p-4 border-l-2" style={{ borderColor: item.color }}>
                      <Icon className="w-6 h-6 mb-3" style={{ color: item.color }} />
                      <code className="text-xs font-mono" style={{ color: item.color }}>{item.path}</code>
                      <p className="text-xs text-[#6e7681] mt-2">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Workspace Organization */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Workspace Organization</h2>

              <div className="bg-[#1e1e1e] rounded-lg p-4">
                <pre className="text-xs font-mono overflow-x-auto">
                  <span className="text-[#f0883e]">/home/node/</span>                    <span className="text-[#6e7681]"># Workspace root (volume-mounted)</span>{"\n"}
                  <span className="text-[#6e7681]">├──</span> <span className="text-[#79c0ff]">.claude.json</span>              <span className="text-[#6e7681]"># Claude CLI configuration</span>{"\n"}
                  <span className="text-[#6e7681]">├──</span> <span className="text-[#3fb950]">projects/</span>                 <span className="text-[#6e7681]"># User project directories</span>{"\n"}
                  <span className="text-[#6e7681]">├──</span> <span className="text-[#a78bfa]">.ssh/</span>                     <span className="text-[#6e7681]"># SSH keys and configuration</span>{"\n"}
                  <span className="text-[#6e7681]">└──</span> <span className="text-[#58a6ff]">workspace/</span>                <span className="text-[#6e7681]"># Active development files</span>
                </pre>
              </div>
            </section>

            {/* Permission Management */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Permission Management</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Security Model: Container runs as non-root user (<code className="text-[#3fb950]">node:1000</code>)
                <br />
                Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/scripts/docker-entrypoint.sh</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`# Docker entrypoint permission fixing
if [ -d "/home/node" ] && [ "$(stat -c '%u' /home/node)" = "0" ]; then
    chown -R node:node /home/node
fi

# Drop privileges and execute as node user
exec gosu node "$@"`}
                </pre>
              </div>
            </section>
          </div>
        )}

        {/* Container Lifecycle View */}
        {activeView === "lifecycle" && (
          <div className="space-y-6">
            {/* Container State Management */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#d2a8ff]">
              <h2 className="text-lg font-semibold text-[#d2a8ff] mb-4">Container State Management</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Intelligent lifecycle management with automatic stop/resume based on activity monitoring.
              </p>

              <div className="grid grid-cols-4 gap-4">
                {lifecycleStates.map((state) => {
                  const Icon = state.icon;
                  return (
                    <div
                      key={state.state}
                      className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                      style={{ borderColor: state.color }}
                    >
                      <Icon className="w-8 h-8 mx-auto mb-3" style={{ color: state.color }} />
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{state.state}</h3>
                      <p className="text-xs text-[#6e7681]">{state.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Keepalive Monitoring */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Keepalive Monitoring</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#f0883e] bg-[#252525] px-1 rounded">/middleware/keepalive.ts</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`let lastActivityTime = Date.now()

export const keepaliveMiddleware: MiddlewareHandler = async (c, next) => {
  lastActivityTime = Date.now()
  await next()

  // Activity recorded - extends container lifetime
  c.header('X-Last-Activity', lastActivityTime.toString())
}`}
                </pre>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Stop Triggers</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-[#f0883e]" />
                      5-minute inactivity threshold
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-[#f0883e]" />
                      No keepalive ping received
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-[#f0883e]" />
                      User explicit stop request
                    </div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Resume Triggers</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Play className="w-3 h-3 text-[#3fb950]" />
                      New chat message received
                    </div>
                    <div className="flex items-center gap-2">
                      <Play className="w-3 h-3 text-[#3fb950]" />
                      API request to agent endpoint
                    </div>
                    <div className="flex items-center gap-2">
                      <Play className="w-3 h-3 text-[#3fb950]" />
                      Instant restart preserving state
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Static Apps Deployment View */}
        {activeView === "deployment" && (
          <div className="space-y-6">
            {/* Production Image Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Static Apps Deployment Architecture</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                User-specific pre-deployed agents serve authenticated users via database-driven proxy routing.
                <span className="text-[#3fb950] font-medium"> No dynamic infrastructure needed.</span>
              </p>

              {/* Architecture Diagram */}
              <div className="bg-[#1e1e1e] rounded-lg p-6 mb-6">
                <div className="text-center mb-6">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Production Image Flow</h3>

                  {/* Top Row - Dev & Prod */}
                  <div className="flex justify-center gap-8 mb-6">
                    <div className="bg-[#252525] rounded-lg p-4 w-40">
                      <GitBranch className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                      <div className="text-xs text-[#f0883e] font-medium">my-jarvis-dev</div>
                      <div className="text-xs text-[#6e7681]">GitHub linked</div>
                      <div className="text-xs text-[#6e7681]">For testing</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#6e7681] self-center" />
                    <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 w-40">
                      <Package className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                      <div className="text-xs text-[#3fb950] font-medium">my-jarvis-prod</div>
                      <div className="text-xs text-[#6e7681]">Stable image</div>
                      <div className="text-xs text-[#6e7681]">Version tag</div>
                    </div>
                  </div>

                  {/* Arrow Down */}
                  <ArrowDown className="w-5 h-5 text-[#6e7681] mx-auto mb-4" />
                  <div className="text-xs text-[#6e7681] mb-4">Provisioning creates from prod image</div>

                  {/* Bottom Row - User Agents */}
                  <div className="flex justify-center gap-4">
                    {["erez", "yaron", "alon"].map((user) => (
                      <div key={user} className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 w-36">
                        <Bot className="w-4 h-4 text-[#a78bfa] mx-auto mb-1" />
                        <div className="text-xs text-[#a78bfa] font-medium">my-jarvis-{user}</div>
                        <div className="text-xs text-[#6e7681]">from prod v1.0</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Machine Configuration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Machine Configuration via Machines API</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/admin/provisioning.ts</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`services: [{
  ports: [
    { port: 443, handlers: ["tls", "http"] },
    { port: 80, handlers: ["http"] }
  ],
  protocol: "tcp",
  internal_port: 10000,
  autostop: true,    // Cost optimization: stop when idle
  autostart: true,   // Resume on incoming request
  concurrency: {
    type: "connections",
    hard_limit: 25,
    soft_limit: 20
  },
  checks: [{
    type: "http",
    interval: "10s",
    timeout: "2s",
    grace_period: "5s",
    method: "get",
    path: "/health",
    protocol: "http",
    port: 10000
  }]
}]`}
                </pre>
              </div>

              {/* fly deploy vs Machines API */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#f0883e] mb-3">fly deploy (dev)</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div>Config source: fly.toml file</div>
                    <div>Use case: Manual deployment</div>
                    <div>IP allocation: Automatic</div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#58a6ff] mb-3">Machines API (provisioning)</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div>Config source: JSON in API request</div>
                    <div>Use case: Automated provisioning</div>
                    <div>IP allocation: Requires GraphQL</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Provisioning Steps */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Provisioning Workflow</h2>

              <div className="flex items-center justify-between gap-2 mb-6">
                {provisioningSteps.map((step, i, arr) => (
                  <div key={step.num} className="flex items-center gap-2 flex-1">
                    <div className="flex-1 text-center">
                      <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 text-[#a78bfa] flex items-center justify-center mx-auto mb-1 text-sm font-bold">
                        {step.num}
                      </div>
                      <div className="text-xs text-[#e6edf3] font-medium">{step.label}</div>
                      <div className="text-xs text-[#6e7681]">{step.desc}</div>
                    </div>
                    {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />}
                  </div>
                ))}
              </div>

              {/* Deployment Commands */}
              <div className="bg-[#252525] rounded-lg p-4">
                <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Safe Agent Operations</h4>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`# Safe restart (affects users assigned to this agent)
fly machine restart --app [AGENT_APP_NAME]

# Safe deployment (updates agent for assigned users)
fly deploy --app [AGENT_APP_NAME]

# Safe status check
fly status --app [AGENT_APP_NAME]

# Health endpoint test
curl https://[USER_AGENT_URL]/health`}
                </pre>
              </div>
            </section>

            {/* Static Apps Configuration */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Static Apps Service</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/lib/machines/static-apps-service.ts</code>
              </p>

              <div className="bg-[#252525] rounded-lg p-4">
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// User instance lookup - routes to user's specific agent
async getUserApp(userId: string) {
  const instance = await this.databaseService
    .from('user_instances')
    .select('*')
    .eq('user_id', userId)
    .single()

  return {
    appUrl: instance.fly_app_url,  // DYNAMIC: User's assigned agent URL
    appName: instance.app_name,    // DYNAMIC: User's assigned agent name
    status: instance.status
  }
}`}
                </pre>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
