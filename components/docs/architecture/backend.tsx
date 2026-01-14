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
} from "lucide-react";

type ViewId = "overview" | "api" | "auth" | "proxy" | "messaging" | "tokens" | "errors" | "security";

// Core responsibilities for the backend
const coreResponsibilities = [
  {
    id: "api",
    title: "API Gateway",
    description: "Route and process all incoming requests with validation",
    icon: Globe,
    color: "#58a6ff",
  },
  {
    id: "auth",
    title: "Authentication",
    description: "JWT-based session management and user verification",
    icon: Shield,
    color: "#3fb950",
  },
  {
    id: "proxy",
    title: "Proxy Services",
    description: "Forward requests to Claude API with response streaming",
    icon: RefreshCw,
    color: "#a78bfa",
  },
  {
    id: "messaging",
    title: "Message Processing",
    description: "Process and route messages between frontend and AI",
    icon: MessageSquare,
    color: "#f0883e",
  },
  {
    id: "tokens",
    title: "Token Tracking",
    description: "Real-time monitoring of API token usage and costs",
    icon: Activity,
    color: "#f85149",
  },
];

// API Route Structure
const apiRoutes = [
  { path: "/api/auth/*", method: "ALL", description: "Authentication endpoints", color: "#3fb950" },
  { path: "/api/messages", method: "POST", description: "Send messages to Claude", color: "#58a6ff" },
  { path: "/api/conversations", method: "GET/POST", description: "Conversation management", color: "#a78bfa" },
  { path: "/api/proxy/*", method: "ALL", description: "Proxy service endpoints", color: "#f0883e" },
  { path: "/api/tokens", method: "GET", description: "Token usage statistics", color: "#f85149" },
  { path: "/api/static-apps/*", method: "ALL", description: "Static app management", color: "#6e7681" },
];

// Request Processing Pipeline stages
const pipelineStages = [
  { name: "Request", icon: Send, description: "Incoming HTTP request" },
  { name: "Validate", icon: CheckCircle, description: "Input validation & sanitization" },
  { name: "Authenticate", icon: Key, description: "JWT verification" },
  { name: "Authorize", icon: Lock, description: "Permission checks" },
  { name: "Process", icon: Cpu, description: "Business logic execution" },
  { name: "Response", icon: Receipt, description: "Format and send response" },
];

// Error levels
const errorLevels = [
  {
    level: "Application",
    description: "Business logic errors, validation failures",
    recovery: "Return structured error response",
    color: "#f0883e",
  },
  {
    level: "Service",
    description: "External API failures, timeout errors",
    recovery: "Retry with exponential backoff",
    color: "#f85149",
  },
  {
    level: "Infrastructure",
    description: "Database connection, network issues",
    recovery: "Circuit breaker, failover",
    color: "#a371f7",
  },
  {
    level: "Critical",
    description: "System-wide failures, data corruption",
    recovery: "Alert + manual intervention",
    color: "#da3633",
  },
];

// Security considerations
const securityItems = [
  { title: "Input Validation", description: "Sanitize all user inputs to prevent injection attacks", icon: CheckCircle },
  { title: "Rate Limiting", description: "Protect against DDoS and brute force attempts", icon: ShieldAlert },
  { title: "CORS Policy", description: "Strict cross-origin resource sharing configuration", icon: Globe },
  { title: "Token Security", description: "Secure JWT storage and transmission", icon: Key },
  { title: "API Key Protection", description: "Server-side only storage of sensitive keys", icon: Lock },
  { title: "Audit Logging", description: "Track all security-relevant events", icon: Eye },
];

export default function Backend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Server },
    { id: "api" as ViewId, label: "API Architecture", icon: Globe },
    { id: "auth" as ViewId, label: "Auth & DB", icon: Shield },
    { id: "proxy" as ViewId, label: "Proxy", icon: RefreshCw },
    { id: "messaging" as ViewId, label: "Messaging", icon: MessageSquare },
    { id: "tokens" as ViewId, label: "Tokens", icon: BarChart3 },
    { id: "errors" as ViewId, label: "Errors", icon: AlertTriangle },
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
              <p className="text-sm text-[#6e7681]">Server-side infrastructure and services</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Next.js API Routes + Edge Functions
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Secure, scalable, and resilient backend services powering the AI assistant&quot;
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
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Backend Domain Overview</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                The backend serves as the secure bridge between the frontend application and external services,
                handling authentication, message processing, and infrastructure management.
              </p>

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
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">High-Level Architecture</h2>

              <div className="flex items-center justify-center gap-6">
                {/* Client */}
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Terminal className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Client</div>
                  <div className="text-xs text-[#6e7681]">Browser</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* API Gateway */}
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-28">
                  <Globe className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">API Gateway</div>
                  <div className="text-xs text-[#6e7681]">Routes</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Auth Layer */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-28">
                  <Shield className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">Auth Layer</div>
                  <div className="text-xs text-[#6e7681]">JWT</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Service Layer */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-28">
                  <Layers className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Services</div>
                  <div className="text-xs text-[#6e7681]">Business Logic</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* External APIs */}
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-28">
                  <Network className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Claude API</div>
                  <div className="text-xs text-[#6e7681]">External</div>
                </div>
              </div>
            </section>

            {/* Key Technologies */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Technologies</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Next.js API Routes</h3>
                  <p className="text-xs text-[#8b949e]">Server-side endpoints with built-in routing</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Edge Functions</h3>
                  <p className="text-xs text-[#8b949e]">Low-latency serverless compute at the edge</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Supabase</h3>
                  <p className="text-xs text-[#8b949e]">PostgreSQL database with real-time features</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Anthropic SDK</h3>
                  <p className="text-xs text-[#8b949e]">Official Claude API client with streaming</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* API Architecture View */}
        {activeView === "api" && (
          <div className="space-y-6">
            {/* Request Processing Pipeline */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Request Processing Pipeline</h2>

              <div className="flex items-center justify-between gap-2 mb-6">
                {pipelineStages.map((stage, i) => {
                  const Icon = stage.icon;
                  const colors = ["#6e7681", "#3fb950", "#58a6ff", "#a78bfa", "#f0883e", "#3fb950"];
                  return (
                    <div key={stage.name} className="flex items-center gap-2 flex-1">
                      <div className="flex-1">
                        <div
                          className="rounded-lg p-3 text-center border"
                          style={{
                            backgroundColor: `${colors[i]}10`,
                            borderColor: `${colors[i]}30`,
                          }}
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1" style={{ color: colors[i] }} />
                          <div className="text-xs font-medium" style={{ color: colors[i] }}>
                            {stage.name}
                          </div>
                          <div className="text-xs text-[#6e7681] mt-1">{stage.description}</div>
                        </div>
                      </div>
                      {i < pipelineStages.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* API Route Structure */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">API Route Structure</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                All API routes follow RESTful conventions with consistent error handling and response formats.
              </p>

              <div className="space-y-3">
                {apiRoutes.map((route) => (
                  <div
                    key={route.path}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-2"
                    style={{ borderColor: route.color }}
                  >
                    <div className="w-24">
                      <span
                        className="text-xs font-mono px-2 py-1 rounded"
                        style={{ backgroundColor: `${route.color}20`, color: route.color }}
                      >
                        {route.method}
                      </span>
                    </div>
                    <div className="flex-1">
                      <code className="text-sm text-[#e6edf3] font-mono">{route.path}</code>
                    </div>
                    <div className="text-sm text-[#6e7681]">{route.description}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Response Format */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Standard Response Format</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">Success Response</h3>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#0d1117] p-3 rounded overflow-x-auto">
{`{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "...",
    "requestId": "..."
  }
}`}
                  </pre>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f85149]">
                  <h3 className="text-sm font-medium text-[#f85149] mb-3">Error Response</h3>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#0d1117] p-3 rounded overflow-x-auto">
{`{
  "success": false,
  "error": {
    "code": "AUTH_FAILED",
    "message": "...",
    "details": { ... }
  }
}`}
                  </pre>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Auth & Database View */}
        {activeView === "auth" && (
          <div className="space-y-6">
            {/* JWT-Based Session Management */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">JWT-Based Session Management</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Secure, stateless authentication using JSON Web Tokens with refresh token rotation.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Key className="w-8 h-8 text-[#3fb950] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Access Token</h3>
                  <p className="text-xs text-[#6e7681]">Short-lived (15 min)</p>
                  <p className="text-xs text-[#6e7681]">Contains user claims</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <RefreshCw className="w-8 h-8 text-[#58a6ff] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Refresh Token</h3>
                  <p className="text-xs text-[#6e7681]">Long-lived (7 days)</p>
                  <p className="text-xs text-[#6e7681]">Rotated on use</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Shield className="w-8 h-8 text-[#a78bfa] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Session Store</h3>
                  <p className="text-xs text-[#6e7681]">Redis-backed</p>
                  <p className="text-xs text-[#6e7681]">Revocation support</p>
                </div>
              </div>

              {/* Auth Flow */}
              <div className="bg-[#252525] rounded-lg p-4">
                <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Authentication Flow</h3>
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "1", label: "Login Request", color: "#6e7681" },
                    { step: "2", label: "Validate Credentials", color: "#3fb950" },
                    { step: "3", label: "Generate Tokens", color: "#58a6ff" },
                    { step: "4", label: "Store Session", color: "#a78bfa" },
                    { step: "5", label: "Return Tokens", color: "#3fb950" },
                  ].map((item, i, arr) => (
                    <div key={item.step} className="flex items-center gap-2 flex-1">
                      <div className="flex-1 flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          {item.step}
                        </div>
                        <span className="text-xs text-[#8b949e]">{item.label}</span>
                      </div>
                      {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Database Integration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Database Integration</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Supabase PostgreSQL with row-level security for multi-tenant data isolation.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Core Tables</h3>
                  </div>
                  <div className="space-y-2">
                    {["users", "conversations", "messages", "sessions", "tokens_usage"].map((table) => (
                      <div key={table} className="flex items-center gap-2 text-xs">
                        <Box className="w-3 h-3 text-[#6e7681]" />
                        <code className="text-[#8b949e] font-mono">{table}</code>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Security Features</h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Row-Level Security (RLS)
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Encrypted connections (SSL)
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Automatic backups
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Audit logging
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Proxy Architecture View */}
        {activeView === "proxy" && (
          <div className="space-y-6">
            {/* Static Apps Service Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Infrastructure Management</h2>
              <h3 className="text-sm text-[#a78bfa] mb-6">Static Apps Service Architecture</h3>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#58a6ff]">
                  <FileCode className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Static File Serving</h4>
                  <p className="text-xs text-[#6e7681]">
                    Serve generated HTML/CSS/JS files from isolated user directories
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#3fb950]">
                  <GitBranch className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Version Control</h4>
                  <p className="text-xs text-[#6e7681]">
                    Track app versions and enable rollback capabilities
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#f0883e]">
                  <Workflow className="w-6 h-6 text-[#f0883e] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Deployment Pipeline</h4>
                  <p className="text-xs text-[#6e7681]">
                    Automated build and deploy for user-generated apps
                  </p>
                </div>
              </div>
            </section>

            {/* Request Forwarding System */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Request Forwarding System</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Secure proxy layer that forwards requests to Claude API while managing credentials and rate limits.
              </p>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="text-center flex-1">
                    <div className="bg-[#1e1e1e] rounded-lg p-3 mb-2">
                      <Terminal className="w-5 h-5 text-[#6e7681] mx-auto" />
                    </div>
                    <div className="text-xs text-[#8b949e]">Client Request</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 mb-2">
                      <RefreshCw className="w-5 h-5 text-[#a78bfa] mx-auto" />
                    </div>
                    <div className="text-xs text-[#a78bfa]">Proxy Layer</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 mb-2">
                      <Key className="w-5 h-5 text-[#3fb950] mx-auto" />
                    </div>
                    <div className="text-xs text-[#3fb950]">Add API Key</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 mb-2">
                      <Network className="w-5 h-5 text-[#f0883e] mx-auto" />
                    </div>
                    <div className="text-xs text-[#f0883e]">Claude API</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Proxy Responsibilities</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Inject API credentials server-side
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Rate limit enforcement
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Request validation and sanitization
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Response transformation
                    </div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Security Measures</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-[#58a6ff]" />
                      API keys never exposed to client
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-[#58a6ff]" />
                      Request signing for integrity
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-[#58a6ff]" />
                      IP-based throttling
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-[#58a6ff]" />
                      Payload size limits
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Response Streaming Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Response Streaming Architecture</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Real-time streaming of Claude responses using Server-Sent Events (SSE) for optimal user experience.
              </p>

              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "SSE Connection", desc: "Establish stream", icon: Zap, color: "#58a6ff" },
                  { label: "Chunk Processing", desc: "Parse tokens", icon: Cpu, color: "#a78bfa" },
                  { label: "Buffer Management", desc: "Handle backpressure", icon: Layers, color: "#f0883e" },
                  { label: "Client Delivery", desc: "Real-time updates", icon: Send, color: "#3fb950" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="bg-[#1e1e1e] rounded-lg p-4 text-center"
                      style={{ borderTop: `2px solid ${item.color}` }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
                      <div className="text-xs font-medium text-[#e6edf3] mb-1">{item.label}</div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Messaging View */}
        {activeView === "messaging" && (
          <div className="space-y-6">
            {/* Backend Message Processor */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Message Processing System</h2>
              <h3 className="text-sm text-[#8b949e] mb-6">Backend Message Processor</h3>

              <div className="bg-[#252525] rounded-lg p-6 mb-6">
                <div className="grid grid-cols-5 gap-4">
                  {[
                    { step: "Receive", desc: "Accept message from client", color: "#6e7681" },
                    { step: "Validate", desc: "Check format & permissions", color: "#3fb950" },
                    { step: "Enrich", desc: "Add context & metadata", color: "#58a6ff" },
                    { step: "Process", desc: "Send to Claude API", color: "#f0883e" },
                    { step: "Store", desc: "Persist to database", color: "#a78bfa" },
                  ].map((item, i, arr) => (
                    <div key={item.step} className="text-center">
                      <div
                        className="w-full rounded-lg p-3 mb-2"
                        style={{ backgroundColor: `${item.color}20`, border: `1px solid ${item.color}30` }}
                      >
                        <div className="text-sm font-medium" style={{ color: item.color }}>
                          {item.step}
                        </div>
                      </div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                      {i < arr.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#6e7681] mx-auto mt-2 rotate-0 md:rotate-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Message Types Handled</h4>
                  <div className="space-y-2">
                    {[
                      { type: "user_message", desc: "User input to assistant" },
                      { type: "assistant_response", desc: "Claude API response" },
                      { type: "tool_call", desc: "Function/tool invocation" },
                      { type: "tool_result", desc: "Tool execution result" },
                      { type: "system_message", desc: "System notifications" },
                    ].map((item) => (
                      <div key={item.type} className="flex items-center gap-2 text-xs">
                        <code className="text-[#f0883e] font-mono bg-[#252525] px-2 py-0.5 rounded">
                          {item.type}
                        </code>
                        <span className="text-[#6e7681]">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Context Enrichment</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Conversation history retrieval
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      User preference injection
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      System prompt assembly
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Tool availability mapping
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Tool Operation Detection */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Tool Operation Detection</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Intelligent detection and routing of tool invocations from Claude responses.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Eye className="w-5 h-5 text-[#58a6ff]" />
                    <h4 className="text-sm font-medium text-[#e6edf3]">Detection</h4>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">
                    Parse streaming response for tool_use blocks
                  </p>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#252525] p-2 rounded overflow-x-auto">
{`{
  "type": "tool_use",
  "name": "file_write",
  "input": {...}
}`}
                  </pre>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Workflow className="w-5 h-5 text-[#f0883e]" />
                    <h4 className="text-sm font-medium text-[#e6edf3]">Routing</h4>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">
                    Route to appropriate tool handler
                  </p>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>file_* → File System Handler</div>
                    <div>browser_* → Browser Handler</div>
                    <div>code_* → Execution Handler</div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Send className="w-5 h-5 text-[#3fb950]" />
                    <h4 className="text-sm font-medium text-[#e6edf3]">Result Return</h4>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">
                    Format and return tool results
                  </p>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#252525] p-2 rounded overflow-x-auto">
{`{
  "type": "tool_result",
  "tool_use_id": "...",
  "content": "..."
}`}
                  </pre>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Tokens View */}
        {activeView === "tokens" && (
          <div className="space-y-6">
            {/* Real-Time Token Monitoring */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">Token Usage Tracking</h2>
              <h3 className="text-sm text-[#8b949e] mb-6">Real-Time Token Monitoring</h3>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Input Tokens", value: "Prompt size", color: "#58a6ff", icon: Send },
                  { label: "Output Tokens", value: "Response size", color: "#3fb950", icon: Receipt },
                  { label: "Total Cost", value: "USD estimate", color: "#f0883e", icon: BarChart3 },
                  { label: "Rate Limit", value: "TPM remaining", color: "#a78bfa", icon: Activity },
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
                <h4 className="text-sm font-medium text-[#e6edf3] mb-4">Tracking Flow</h4>
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "Extract", desc: "Parse usage from API response" },
                    { step: "Calculate", desc: "Compute costs per model" },
                    { step: "Aggregate", desc: "Sum by user/conversation" },
                    { step: "Store", desc: "Persist to database" },
                    { step: "Report", desc: "Real-time dashboard updates" },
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

            {/* Usage Analytics */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Usage Analytics Features</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <Clock className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Historical Tracking</h3>
                  <p className="text-xs text-[#8b949e]">Daily, weekly, monthly aggregations with trend analysis</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <BarChart3 className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Cost Projection</h3>
                  <p className="text-xs text-[#8b949e]">Forecast monthly costs based on usage patterns</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <AlertTriangle className="w-6 h-6 text-[#f0883e] mb-3" />
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Quota Alerts</h3>
                  <p className="text-xs text-[#8b949e]">Configurable alerts when approaching limits</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Errors View */}
        {activeView === "errors" && (
          <div className="space-y-6">
            {/* Multi-Level Error Recovery */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <h2 className="text-lg font-semibold text-[#f85149] mb-4">Error Handling & Resilience</h2>
              <h3 className="text-sm text-[#8b949e] mb-6">Multi-Level Error Recovery</h3>

              <div className="space-y-3">
                {errorLevels.map((level) => (
                  <div
                    key={level.level}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
                    style={{ borderColor: level.color }}
                  >
                    <div className="w-28">
                      <span
                        className="text-sm font-medium px-2 py-1 rounded"
                        style={{ backgroundColor: `${level.color}20`, color: level.color }}
                      >
                        {level.level}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#e6edf3]">{level.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#6e7681]">Recovery:</p>
                      <p className="text-xs" style={{ color: level.color }}>{level.recovery}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Logging & Monitoring */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Logging & Monitoring</h2>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Log Levels</h3>
                  </div>
                  <div className="space-y-2">
                    {[
                      { level: "ERROR", color: "#f85149", desc: "Exceptions and failures" },
                      { level: "WARN", color: "#f0883e", desc: "Potential issues" },
                      { level: "INFO", color: "#58a6ff", desc: "Key operations" },
                      { level: "DEBUG", color: "#6e7681", desc: "Detailed traces" },
                    ].map((item) => (
                      <div key={item.level} className="flex items-center gap-3">
                        <code
                          className="text-xs font-mono px-2 py-0.5 rounded w-16 text-center"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          {item.level}
                        </code>
                        <span className="text-xs text-[#8b949e]">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Monitoring Stack</h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Structured JSON logging
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Request correlation IDs
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Performance metrics collection
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Health check endpoints
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Alert integration (PagerDuty, Slack)
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Retry Strategy */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Retry Strategy</h2>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { attempt: 1, delay: "0ms", action: "Immediate retry" },
                  { attempt: 2, delay: "1s", action: "Short backoff" },
                  { attempt: 3, delay: "5s", action: "Medium backoff" },
                  { attempt: 4, delay: "30s", action: "Final attempt" },
                ].map((item) => (
                  <div
                    key={item.attempt}
                    className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#f0883e]"
                  >
                    <div className="text-lg font-bold text-[#f0883e] mb-1">#{item.attempt}</div>
                    <div className="text-sm text-[#e6edf3] mb-1">{item.delay}</div>
                    <div className="text-xs text-[#6e7681]">{item.action}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Security View */}
        {activeView === "security" && (
          <div className="space-y-6">
            {/* Security Considerations */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Security Considerations</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Comprehensive security measures to protect user data and prevent unauthorized access.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {securityItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="bg-[#1e1e1e] rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className="w-5 h-5 text-[#3fb950]" />
                        <h3 className="text-sm font-medium text-[#e6edf3]">{item.title}</h3>
                      </div>
                      <p className="text-xs text-[#6e7681]">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Security Layers */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Defense in Depth</h2>

              <div className="space-y-3">
                {[
                  { layer: "Network", measures: ["TLS 1.3 encryption", "WAF protection", "DDoS mitigation"], color: "#58a6ff" },
                  { layer: "Application", measures: ["Input validation", "Output encoding", "CSRF protection"], color: "#a78bfa" },
                  { layer: "Authentication", measures: ["JWT with short expiry", "Refresh token rotation", "Session invalidation"], color: "#3fb950" },
                  { layer: "Data", measures: ["Encryption at rest", "Field-level encryption", "Data masking"], color: "#f0883e" },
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

            {/* Security Checklist */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  {[
                    "Never log sensitive data (passwords, tokens)",
                    "Use parameterized queries for database access",
                    "Implement proper error handling without data leakage",
                    "Regular dependency vulnerability scanning",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    "Least privilege access for all services",
                    "Secrets management via environment variables",
                    "Regular security audits and penetration testing",
                    "Incident response plan documentation",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                      <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
