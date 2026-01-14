"use client";

import { useState } from "react";
import {
  Server,
  Globe,
  Database,
  Layers,
  ArrowRight,
  ArrowDown,
  Box,
  Cpu,
  Cloud,
  Zap,
  Target,
  Shield,
  Settings,
  FileCode,
  Layout,
  RefreshCw,
  GitBranch,
  Activity,
  CheckCircle,
  Clock,
  Users,
  Workflow,
  DollarSign,
  HardDrive,
  Lock,
  Bot,
  Wrench,
  UserPlus,
} from "lucide-react";

type ViewId = "philosophy" | "architecture" | "technology" | "concepts" | "decisions" | "admin" | "metrics";

// Design Principles from original doc
const designPrinciples = [
  {
    id: "single-responsibility",
    title: "Single Responsibility",
    icon: Target,
    color: "#3fb950",
    description: "Each component has one clear purpose",
    details: [
      "Single responsibility for each module",
      "Clear, predictable behavior",
      "Minimal dependencies between components",
    ],
  },
  {
    id: "persistent-storage",
    title: "Persistent Storage as Truth",
    icon: HardDrive,
    color: "#58a6ff",
    description: "Volumes are the single source of data integrity",
    details: [
      "No data duplication to database",
      "Files live only on persistent volumes",
      "Simplified consistency model",
    ],
  },
  {
    id: "cost-conscious",
    title: "Cost-Conscious Design",
    icon: DollarSign,
    color: "#a78bfa",
    description: "Architecture optimized for economic sustainability",
    details: [
      "Auto-stop containers after inactivity",
      "92% cost reduction achieved",
      "Pay only for active compute time",
    ],
  },
  {
    id: "user-isolation",
    title: "User Isolation",
    icon: Lock,
    color: "#f0883e",
    description: "Each user operates in completely isolated environment",
    details: [
      "Dedicated container per user",
      "Isolated volumes and workspaces",
      "No cross-user data access",
    ],
  },
  {
    id: "stateless-services",
    title: "Stateless Services",
    icon: RefreshCw,
    color: "#f85149",
    description: "Components can be destroyed and recreated without data loss",
    details: [
      "Horizontal scaling capability",
      "Easy recovery and updates",
      "State persisted to volumes",
    ],
  },
];

// Technology Foundation - specific to My Jarvis
const technologies = [
  {
    category: "Frontend",
    icon: Layout,
    color: "#58a6ff",
    items: [
      { name: "React 19", description: "Latest React with concurrent features" },
      { name: "Next.js 15", description: "App Router with server components" },
      { name: "TailwindCSS", description: "Utility-first styling" },
      { name: "shadcn/ui", description: "Accessible component primitives" },
      { name: "TanStack Query", description: "Server state management" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    color: "#3fb950",
    items: [
      { name: "Next.js API Routes", description: "Serverless endpoints" },
      { name: "Supabase", description: "Auth & database" },
      { name: "JWT Auth", description: "Agent authentication tokens" },
      { name: "Static Proxy", description: "Agent request forwarding" },
      { name: "Unified DB Service", description: "Standardized data access" },
    ],
  },
  {
    category: "AI Processing",
    icon: Bot,
    color: "#a78bfa",
    items: [
      { name: "Claude Agent SDK", description: "Anthropic AI integration" },
      { name: "Express/Hono", description: "Agent server runtime" },
      { name: "Streaming NDJSON", description: "Real-time AI responses" },
      { name: "Auto Voice Gen", description: "Backend-first TTS" },
      { name: "Composio Router", description: "500+ app integrations" },
    ],
  },
  {
    category: "Infrastructure",
    icon: Cloud,
    color: "#f0883e",
    items: [
      { name: "Fly.io", description: "Container orchestration" },
      { name: "Persistent Volumes", description: "User data storage" },
      { name: "Vercel", description: "Frontend deployment" },
      { name: "Pre-deployed Agents", description: "User-specific URLs" },
      { name: "Machines API", description: "Automated provisioning" },
    ],
  },
];

// Architectural Decisions
const architecturalDecisions = [
  {
    title: "Persistent Volumes as Primary Storage",
    rationale: "Eliminates synchronization complexity while ensuring data persistence",
    tradeoffs: "Slight startup latency vs. simplified architecture and cost reduction",
    color: "#58a6ff",
  },
  {
    title: "Auto-Scaling Container Model",
    rationale: "Optimizes infrastructure costs while maintaining responsive UX",
    tradeoffs: "2-second resume delay vs. 90% cost reduction in compute resources",
    color: "#3fb950",
  },
  {
    title: "Proxy-Based Communication",
    rationale: "Leverages Vercel's global edge network while maintaining user isolation",
    tradeoffs: "Additional network hop vs. simplified auth and global performance",
    color: "#a78bfa",
  },
  {
    title: "Volume-First Data Architecture",
    rationale: "Eliminates sync complexity, reduces costs, improves reliability",
    tradeoffs: "Cannot query file metadata vs. simplified consistency model",
    color: "#f0883e",
  },
];

// Admin provisioning steps
const provisioningSteps = [
  { step: 1, operation: "Generate secure password", api: "Local" },
  { step: 2, operation: "Create Supabase auth user", api: "Supabase Admin API" },
  { step: 3, operation: "Create Fly.io app", api: "Machines REST API" },
  { step: 4, operation: "Allocate public IPs", api: "GraphQL API" },
  { step: 5, operation: "Create storage volume", api: "Machines REST API" },
  { step: 6, operation: "Deploy or update machine", api: "Machines REST API" },
  { step: 7, operation: "Wait for machine start", api: "Machines REST API" },
  { step: 8, operation: "Create database mapping", api: "Supabase" },
  { step: 9, operation: "Initialize workspace", api: "Fly.io Exec API" },
  { step: 10, operation: "Restart machine", api: "Machines REST API" },
  { step: 11, operation: "Verify health check", api: "HTTP" },
];

// Service boundaries
const serviceBoundaries = [
  {
    name: "Next.js Frontend Domain",
    responsibility: "User interface and client-side state management",
    color: "#58a6ff",
    services: [
      "Responsive layout system (desktop three-panel, mobile tabbed)",
      "Real-time chat interface with streaming AI responses",
      "File tree navigation and preview functionality",
      "Client-side caching and optimistic updates",
    ],
  },
  {
    name: "Next.js Backend Domain",
    responsibility: "Authentication, authorization, and static proxy routing",
    color: "#3fb950",
    services: [
      "User authentication via Supabase Auth with unified client pattern",
      "JWT token generation for agent communication",
      "Static Apps service for agent instance lookup",
      "Request proxying with duplex streaming and retry logic",
    ],
  },
  {
    name: "My Jarvis Agent Domain",
    responsibility: "Claude AI processing and development environment",
    color: "#f0883e",
    services: [
      "Claude Agent SDK integration with streaming NDJSON",
      "Express/Hono server with authentication middleware",
      "File system operations and project management",
      "Session context management for authenticated users",
    ],
  },
];

// Integration points
const integrationPoints = [
  { name: "Supabase", purpose: "Authentication and infrastructure metadata", color: "#3fb950" },
  { name: "Anthropic", purpose: "Claude AI processing via Agent SDK", color: "#a78bfa" },
  { name: "Composio", purpose: "Universal app integration (Gmail, Calendar, Slack, 500+ apps)", color: "#f0883e" },
  { name: "Fly.io", purpose: "Container orchestration, persistent storage, provisioning", color: "#58a6ff" },
  { name: "Vercel", purpose: "Global frontend delivery and edge functions", color: "#f85149" },
];

export default function SystemOverview() {
  const [activeView, setActiveView] = useState<ViewId>("philosophy");
  const [selectedPrinciple, setSelectedPrinciple] = useState<string | null>(null);

  const views = [
    { id: "philosophy" as ViewId, label: "Philosophy", icon: Target },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "technology" as ViewId, label: "Technology", icon: Cpu },
    { id: "concepts" as ViewId, label: "Concepts", icon: Layers },
    { id: "decisions" as ViewId, label: "Decisions", icon: Settings },
    { id: "admin" as ViewId, label: "Provisioning", icon: UserPlus },
    { id: "metrics" as ViewId, label: "Metrics", icon: Activity },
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
              <h1 className="text-2xl font-bold text-[#e6edf3]">System Overview</h1>
              <p className="text-sm text-[#6e7681]">My Jarvis Architecture & Design Philosophy</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Static Apps Architecture
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Distributed AI-powered development environment with simplicity through separation of concerns&quot;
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

        {/* Philosophy View */}
        {activeView === "philosophy" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Design Principles</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Five core principles guide every architectural decision in My Jarvis.
              </p>

              <div className="grid grid-cols-5 gap-4 mb-6">
                {designPrinciples.map((principle, index) => {
                  const Icon = principle.icon;
                  const isSelected = selectedPrinciple === principle.id;
                  return (
                    <div
                      key={principle.id}
                      onClick={() => setSelectedPrinciple(isSelected ? null : principle.id)}
                      className={`relative bg-[#1e1e1e] rounded-xl p-4 cursor-pointer transition-all border-2 ${
                        isSelected ? `border-[${principle.color}]` : "border-transparent hover:border-[#333]"
                      }`}
                      style={{ borderColor: isSelected ? principle.color : undefined }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center mb-3 mx-auto"
                        style={{ backgroundColor: `${principle.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: principle.color }} />
                      </div>
                      <div className="text-center">
                        <div
                          className="text-2xl font-bold mb-1"
                          style={{ color: principle.color }}
                        >
                          {index + 1}
                        </div>
                        <h3 className="text-xs font-medium text-[#e6edf3]">{principle.title}</h3>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Expanded principle details */}
              {selectedPrinciple && (
                <div
                  className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                  style={{
                    borderColor: designPrinciples.find((p) => p.id === selectedPrinciple)?.color,
                  }}
                >
                  {(() => {
                    const principle = designPrinciples.find((p) => p.id === selectedPrinciple);
                    if (!principle) return null;
                    const Icon = principle.icon;
                    return (
                      <>
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="w-5 h-5" style={{ color: principle.color }} />
                          <h3 className="text-base font-medium text-[#e6edf3]">
                            {principle.title}
                          </h3>
                        </div>
                        <p className="text-sm text-[#8b949e] mb-4">{principle.description}</p>
                        <div className="space-y-2">
                          {principle.details.map((detail, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-[#6e7681]">
                              <CheckCircle
                                className="w-4 h-4"
                                style={{ color: principle.color }}
                              />
                              {detail}
                            </div>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </section>

            {/* Philosophy Summary */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why These Principles Matter</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">For Developers</h3>
                  <p className="text-xs text-[#8b949e]">
                    Clear patterns reduce cognitive load. Developers can focus on features, not infrastructure.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">For Operations</h3>
                  <p className="text-xs text-[#8b949e]">
                    Observable, modular systems are easier to monitor, debug, and maintain in production.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">For Scale</h3>
                  <p className="text-xs text-[#8b949e]">
                    Stateless services and clear boundaries enable horizontal scaling when needed.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">For Users</h3>
                  <p className="text-xs text-[#8b949e]">
                    Reliable, fast systems provide consistent experiences and build trust.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Architecture View */}
        {activeView === "architecture" && (
          <div className="space-y-6">
            {/* ASCII-style Architecture Diagram */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
                My Jarvis Static Apps Architecture
              </h2>

              {/* Main Architecture Box */}
              <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
                <div className="text-center text-[#58a6ff] mb-4 font-bold">
                  MY JARVIS STATIC APPS ARCHITECTURE
                </div>

                {/* Three Main Components */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {/* Next.js Frontend */}
                  <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4">
                    <div className="text-[#58a6ff] font-bold mb-2 text-center">NEXT.JS FRONTEND</div>
                    <div className="space-y-1 text-[#8b949e]">
                      <div>• React UI</div>
                      <div>• TanStack</div>
                      <div>• Responsive</div>
                      <div>• State Mgmt</div>
                    </div>
                    <div className="text-center mt-3 text-[#6e7681]">localhost:3000</div>
                  </div>

                  {/* Next.js Backend */}
                  <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-4">
                    <div className="text-[#3fb950] font-bold mb-2 text-center">NEXT.JS BACKEND</div>
                    <div className="space-y-1 text-[#8b949e]">
                      <div>• API Routes</div>
                      <div>• Supabase DB</div>
                      <div>• JWT Auth</div>
                      <div>• Static Proxy</div>
                    </div>
                    <div className="text-center mt-3 text-[#6e7681]">API Gateway</div>
                  </div>

                  {/* My Jarvis Agent */}
                  <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4">
                    <div className="text-[#f0883e] font-bold mb-2 text-center">MY JARVIS AGENT</div>
                    <div className="space-y-1 text-[#8b949e]">
                      <div>• Claude Agent SDK</div>
                      <div>• Express/Hono</div>
                      <div>• Pre-deployed</div>
                      <div>• User-specific</div>
                    </div>
                    <div className="text-center mt-3 text-[#6e7681]">my-jarvis-dev.fly.dev</div>
                  </div>
                </div>

                {/* Data Flow Arrows */}
                <div className="flex justify-center items-center gap-4 text-[#6e7681]">
                  <span>Frontend</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>API Gateway</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>Agent</span>
                </div>
              </div>
            </section>

            {/* Request Processing Flow */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Request Processing Architecture</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Static Apps proxy pattern where Next.js backend routes to pre-deployed agents.
              </p>

              <div className="space-y-4">
                {[
                  { step: "Client Request", desc: "User interaction triggers frontend state change", color: "#58a6ff" },
                  { step: "Static Proxy", desc: "Next.js backend validates user and generates JWT token", color: "#3fb950" },
                  { step: "Database Lookup", desc: "System queries user_instances table for fly_app_url", color: "#a78bfa" },
                  { step: "Dynamic Routing", desc: "Request proxied to user's agent with Bearer token", color: "#f0883e" },
                  { step: "Streaming Response", desc: "Agent processes with Claude SDK, streams NDJSON back", color: "#f85149" },
                ].map((item, i, arr) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#e6edf3]">{item.step}</div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                    </div>
                    {i < arr.length - 1 && (
                      <ArrowDown className="w-4 h-4 text-[#333] mt-6" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Service Boundaries */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Service Boundaries</h2>
              <div className="space-y-4">
                {serviceBoundaries.map((boundary) => (
                  <div
                    key={boundary.name}
                    className="bg-[#252525] rounded-lg p-4 border-l-4"
                    style={{ borderColor: boundary.color }}
                  >
                    <h3 className="text-sm font-medium mb-1" style={{ color: boundary.color }}>
                      {boundary.name}
                    </h3>
                    <p className="text-xs text-[#8b949e] mb-3">{boundary.responsibility}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {boundary.services.map((service, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#6e7681]">
                          <CheckCircle className="w-3 h-3" style={{ color: boundary.color }} />
                          {service}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Technology View */}
        {activeView === "technology" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Technology Foundation</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Core technologies powering the My Jarvis platform.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {technologies.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.category}
                      className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                      style={{ borderColor: tech.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${tech.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: tech.color }} />
                        </div>
                        <h3 className="text-base font-medium text-[#e6edf3]">{tech.category}</h3>
                      </div>
                      <div className="space-y-3">
                        {tech.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <span className="text-sm text-[#e6edf3]">{item.name}</span>
                            <span className="text-xs text-[#6e7681]">{item.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Integration Points */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">External Integrations</h2>
              <div className="grid grid-cols-5 gap-3">
                {integrationPoints.map((point) => (
                  <div
                    key={point.name}
                    className="bg-[#252525] rounded-lg p-3 text-center border-t-2"
                    style={{ borderColor: point.color }}
                  >
                    <div className="text-sm font-medium text-[#e6edf3] mb-1">{point.name}</div>
                    <div className="text-xs text-[#6e7681]">{point.purpose}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Code Example */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Static App Instance Pattern</h2>
              <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs overflow-x-auto">
                <div className="text-[#6e7681] mb-2">// Location: /lib/machines/static-apps-service.ts</div>
                <div className="text-[#a78bfa]">export interface</div>
                <span className="text-[#79c0ff]"> StaticAppInstance</span>
                <span className="text-[#e6edf3]"> {`{`}</span>
                <div className="pl-4 text-[#e6edf3]">
                  <div>userId: <span className="text-[#79c0ff]">string</span></div>
                  <div>appName: <span className="text-[#79c0ff]">string</span></div>
                  <div>appUrl: <span className="text-[#79c0ff]">string</span> <span className="text-[#6e7681]">// Dynamically from user_instances.fly_app_url</span></div>
                  <div>status: <span className="text-[#a5d6ff]">&apos;ready&apos;</span> | <span className="text-[#a5d6ff]">&apos;provisioning&apos;</span> | <span className="text-[#a5d6ff]">&apos;error&apos;</span></div>
                  <div>instanceId: <span className="text-[#79c0ff]">string</span></div>
                </div>
                <div className="text-[#e6edf3]">{`}`}</div>
              </div>
            </section>
          </div>
        )}

        {/* Concepts View */}
        {activeView === "concepts" && (
          <div className="space-y-6">
            {/* Static Apps Resource Model */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <div className="flex items-center gap-3 mb-4">
                <FileCode className="w-6 h-6 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#58a6ff]">Static Apps Resource Model</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-4">
                Each authenticated user is assigned a pre-deployed agent instance.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">User-Specific Agent</h4>
                  <p className="text-xs text-[#6e7681]">
                    Each user assigned to a specific Fly.io app via user_instances database lookup
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Direct HTTP Communication</h4>
                  <p className="text-xs text-[#6e7681]">
                    JWT-authenticated requests via static proxy to user&apos;s assigned agent
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Dynamic Routing</h4>
                  <p className="text-xs text-[#6e7681]">
                    Agent URL determined from fly_app_url field in user&apos;s database record
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Persistent Agent State</h4>
                  <p className="text-xs text-[#6e7681]">
                    Agent maintains session context across requests with volume-backed storage
                  </p>
                </div>
              </div>
            </section>

            {/* Data Flow Strategy */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-6 h-6 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">Data Flow Strategy</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-4">
                Agent-first architecture maintains data consistency.
              </p>
              <div className="space-y-3">
                {[
                  { label: "Agent File System", desc: "Single source of truth for user project files", color: "#58a6ff" },
                  { label: "Database Records", desc: "User authentication and agent assignments only", color: "#3fb950" },
                  { label: "Client Caching", desc: "TanStack Query provides responsive UI with stale-while-revalidate", color: "#a78bfa" },
                  { label: "Direct Agent Communication", desc: "No complex machine orchestration needed", color: "#f0883e" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <div className="flex-1">
                      <span className="text-sm text-[#e6edf3]">{item.label}</span>
                      <span className="text-xs text-[#6e7681] ml-2">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Composio Integration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="w-6 h-6 text-[#a78bfa]" />
                <h2 className="text-lg font-semibold text-[#a78bfa]">Composio Tool Router</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-4">
                Universal app integration layer with 500+ apps via OAuth.
              </p>
              <div className="grid grid-cols-4 gap-3">
                {[
                  "Tool Router architecture with ephemeral MCP sessions",
                  "User isolation via Supabase UUID entities",
                  "OAuth popup window authentication flows",
                  "Dynamic session-based MCP URLs with auto lifecycle",
                ].map((feature, i) => (
                  <div key={i} className="bg-[#1e1e1e] rounded-lg p-3 text-xs text-[#8b949e]">
                    {feature}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Decisions View */}
        {activeView === "decisions" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Architectural Decisions</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Key decisions that shape the My Jarvis architecture and their trade-offs.
              </p>

              <div className="space-y-4">
                {architecturalDecisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                    style={{ borderColor: decision.color }}
                  >
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-3">{decision.title}</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-[#6e7681] mb-1">Rationale:</div>
                        <div className="text-xs text-[#8b949e]">{decision.rationale}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6e7681] mb-1">Trade-offs:</div>
                        <div className="text-xs text-[#8b949e]">{decision.tradeoffs}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Admin Provisioning View */}
        {activeView === "admin" && (
          <div className="space-y-6">
            {/* Admin Architecture Diagram */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
                Admin Provisioning Architecture
              </h2>

              <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
                <div className="grid grid-cols-3 gap-6">
                  {/* Admin Page */}
                  <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4 text-center">
                    <div className="text-[#58a6ff] font-bold mb-2">Admin Page</div>
                    <div className="text-[#8b949e]">(/admin)</div>
                    <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                      <div>• PIN Entry</div>
                      <div>• Create User Form</div>
                      <div>• SSE Progress</div>
                    </div>
                  </div>

                  {/* Provisioning Service */}
                  <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-4 text-center">
                    <div className="text-[#3fb950] font-bold mb-2">Provisioning</div>
                    <div className="text-[#8b949e]">Service</div>
                    <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                      <div>• 11-Step Orchestrator</div>
                      <div>• Real-time Progress</div>
                      <div>• Idempotent Steps</div>
                    </div>
                  </div>

                  {/* Fly.io */}
                  <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4 text-center">
                    <div className="text-[#f0883e] font-bold mb-2">Fly.io</div>
                    <div className="text-[#8b949e]">Infrastructure</div>
                    <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                      <div>• my-jarvis-prod</div>
                      <div>• my-jarvis-{`{user}`}</div>
                      <div>• Stable Image</div>
                    </div>
                  </div>
                </div>

                {/* Arrows */}
                <div className="flex justify-center items-center gap-8 mt-4 text-[#6e7681]">
                  <ArrowRight className="w-4 h-4" />
                  <span>SSE Updates</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </section>

            {/* 11-Step Process */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">11-Step Provisioning Process</h2>

              <div className="grid grid-cols-2 gap-3">
                {provisioningSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 text-[#3fb950] flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-[#e6edf3] truncate">{step.operation}</div>
                      <div className="text-xs text-[#6e7681]">{step.api}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Implementation Files */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Implementation Files</h2>
              <div className="space-y-2 font-mono text-sm">
                {[
                  { path: "/app/admin/page.tsx", desc: "Admin UI with PIN gate" },
                  { path: "/lib/admin/provisioning.ts", desc: "11-step orchestrator" },
                  { path: "/lib/fly/client.ts", desc: "Unified Fly.io API client" },
                  { path: "/lib/admin/database.ts", desc: "User instance management" },
                ].map((file) => (
                  <div key={file.path} className="flex items-center justify-between bg-[#252525] rounded-lg p-3">
                    <code className="text-[#58a6ff]">{file.path}</code>
                    <span className="text-xs text-[#6e7681]">{file.desc}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Metrics View */}
        {activeView === "metrics" && (
          <div className="space-y-6">
            {/* Performance Metrics */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Performance Characteristics</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Response Time Optimization</h4>
                  <div className="space-y-2">
                    {[
                      { metric: "Frontend Caching", value: "5-minute stale-time" },
                      { metric: "Streaming Responses", value: "Real-time via NDJSON" },
                      { metric: "Container Warmup", value: "Recently used stay warm" },
                      { metric: "Edge Delivery", value: "Vercel global CDN" },
                    ].map((item) => (
                      <div key={item.metric} className="flex justify-between text-xs">
                        <span className="text-[#8b949e]">{item.metric}</span>
                        <span className="text-[#3fb950]">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Cost Optimization (92% Reduction)</h4>
                  <div className="space-y-2">
                    {[
                      { metric: "Auto-Stop Containers", value: "Pay for active time only" },
                      { metric: "Cache-Optimized AI", value: "Reduced API costs" },
                      { metric: "Single Storage Layer", value: "No duplicate charges" },
                      { metric: "Resource Allocation", value: "2GB right-sized containers" },
                    ].map((item) => (
                      <div key={item.metric} className="flex justify-between text-xs">
                        <span className="text-[#8b949e]">{item.metric}</span>
                        <span className="text-[#a78bfa]">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* System Health Indicators */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">System Health Indicators</h2>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { metric: "User Response Time", target: "< 2 seconds", desc: "File operations, instant cached", color: "#3fb950" },
                  { metric: "AI Response Latency", target: "< 500ms first token", desc: "Real-time streaming", color: "#58a6ff" },
                  { metric: "Container Reliability", target: "99.9% uptime", desc: "Active user sessions", color: "#a78bfa" },
                  { metric: "Data Durability", target: "Zero data loss", desc: "Persistent volumes", color: "#f0883e" },
                ].map((item) => (
                  <div
                    key={item.metric}
                    className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                    style={{ borderColor: item.color }}
                  >
                    <div className="text-lg font-bold mb-1" style={{ color: item.color }}>{item.target}</div>
                    <div className="text-sm text-[#e6edf3] mb-1">{item.metric}</div>
                    <div className="text-xs text-[#6e7681]">{item.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Economic Efficiency */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Economic Efficiency</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <div className="text-2xl font-bold text-[#3fb950] mb-1">$2-3</div>
                  <div className="text-sm text-[#e6edf3]">Daily Cost Per User</div>
                  <div className="text-xs text-[#6e7681]">Current usage patterns</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <div className="text-2xl font-bold text-[#58a6ff] mb-1">90%</div>
                  <div className="text-sm text-[#e6edf3]">Cost Reduction</div>
                  <div className="text-xs text-[#6e7681]">Auto-scaling architecture</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <div className="text-2xl font-bold text-[#a78bfa] mb-1">Linear</div>
                  <div className="text-sm text-[#e6edf3]">Scaling Economics</div>
                  <div className="text-xs text-[#6e7681]">Cost scales with user growth</div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
