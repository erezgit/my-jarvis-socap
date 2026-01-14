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
} from "lucide-react";

type ViewId = "philosophy" | "architecture" | "technology" | "concepts" | "boundaries";

// Design Principles
const designPrinciples = [
  {
    id: "simplicity",
    title: "Simplicity First",
    icon: Target,
    color: "#3fb950",
    description: "Every component serves a clear purpose with minimal complexity",
    details: [
      "Single responsibility for each module",
      "Clear, predictable behavior",
      "Minimal dependencies between components",
    ],
  },
  {
    id: "modularity",
    title: "Modular Design",
    icon: Box,
    color: "#58a6ff",
    description: "Components are self-contained and independently deployable",
    details: [
      "Loose coupling between services",
      "Well-defined interfaces",
      "Easy to replace or upgrade parts",
    ],
  },
  {
    id: "scalability",
    title: "Built for Scale",
    icon: Layers,
    color: "#a78bfa",
    description: "Architecture supports growth without fundamental changes",
    details: [
      "Horizontal scaling capability",
      "Stateless service design",
      "Efficient resource utilization",
    ],
  },
  {
    id: "reliability",
    title: "Reliability by Design",
    icon: Shield,
    color: "#f0883e",
    description: "System continues operating even when parts fail",
    details: [
      "Graceful degradation",
      "Automatic recovery mechanisms",
      "Comprehensive error handling",
    ],
  },
  {
    id: "observability",
    title: "Full Observability",
    icon: Activity,
    color: "#f85149",
    description: "Complete visibility into system behavior and health",
    details: [
      "Structured logging throughout",
      "Metrics collection at every layer",
      "Distributed tracing support",
    ],
  },
];

// Technology Foundation
const technologies = [
  {
    category: "Frontend",
    icon: Layout,
    color: "#58a6ff",
    items: [
      { name: "Next.js 14", description: "React framework with App Router" },
      { name: "TypeScript", description: "Type-safe development" },
      { name: "Tailwind CSS", description: "Utility-first styling" },
      { name: "Radix UI", description: "Accessible component primitives" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    color: "#3fb950",
    items: [
      { name: "Node.js", description: "Runtime environment" },
      { name: "Next.js API Routes", description: "Serverless endpoints" },
      { name: "Prisma", description: "Database ORM" },
      { name: "tRPC", description: "End-to-end type safety" },
    ],
  },
  {
    category: "Infrastructure",
    icon: Cloud,
    color: "#a78bfa",
    items: [
      { name: "Docker", description: "Container runtime" },
      { name: "PostgreSQL", description: "Primary database" },
      { name: "Redis", description: "Caching layer" },
      { name: "Nginx", description: "Reverse proxy" },
    ],
  },
  {
    category: "AI/Agent",
    icon: Cpu,
    color: "#f0883e",
    items: [
      { name: "Claude API", description: "LLM integration" },
      { name: "MCP Protocol", description: "Model Context Protocol" },
      { name: "Tool System", description: "Agent capabilities" },
      { name: "Memory Store", description: "Persistent context" },
    ],
  },
];

// Core System Concepts
const coreConcepts = [
  {
    id: "static-apps",
    title: "Static Apps Resource Model",
    icon: FileCode,
    color: "#58a6ff",
    description: "Applications are defined as static resources with declarative configurations",
    keyPoints: [
      "Apps defined in configuration files",
      "Resource-based routing system",
      "Static assets served efficiently",
      "Dynamic behavior via API endpoints",
    ],
    diagram: [
      { label: "App Config", type: "config" },
      { label: "Route Definitions", type: "routes" },
      { label: "Static Assets", type: "assets" },
      { label: "API Handlers", type: "api" },
    ],
  },
  {
    id: "request-processing",
    title: "Request Processing Architecture",
    icon: Workflow,
    color: "#3fb950",
    description: "Multi-stage pipeline for handling incoming requests with middleware support",
    keyPoints: [
      "Request validation layer",
      "Authentication middleware",
      "Rate limiting and throttling",
      "Response transformation",
    ],
    stages: [
      { name: "Ingress", icon: Globe, color: "#58a6ff" },
      { name: "Auth", icon: Shield, color: "#f0883e" },
      { name: "Process", icon: Cpu, color: "#3fb950" },
      { name: "Response", icon: ArrowRight, color: "#a78bfa" },
    ],
  },
  {
    id: "data-flow",
    title: "Data Flow Strategy",
    icon: RefreshCw,
    color: "#a78bfa",
    description: "Unidirectional data flow with clear state management patterns",
    keyPoints: [
      "Server-side data fetching",
      "Client state hydration",
      "Optimistic updates",
      "Cache invalidation strategy",
    ],
    flowSteps: [
      { label: "Server Fetch", position: "top" },
      { label: "State Hydration", position: "right" },
      { label: "Client Update", position: "bottom" },
      { label: "Sync Back", position: "left" },
    ],
  },
];

// Service Boundaries
const serviceBoundaries = [
  {
    name: "Frontend Layer",
    color: "#58a6ff",
    services: [
      { name: "Web Application", description: "Next.js React app" },
      { name: "Static Assets", description: "CDN-served resources" },
      { name: "Client State", description: "Local state management" },
    ],
    communicates: ["API Gateway"],
  },
  {
    name: "API Gateway",
    color: "#3fb950",
    services: [
      { name: "Route Handler", description: "Request routing" },
      { name: "Auth Middleware", description: "Token validation" },
      { name: "Rate Limiter", description: "Traffic control" },
    ],
    communicates: ["Core Services", "Agent Services"],
  },
  {
    name: "Core Services",
    color: "#a78bfa",
    services: [
      { name: "User Service", description: "User management" },
      { name: "Data Service", description: "CRUD operations" },
      { name: "Notification Service", description: "Event dispatch" },
    ],
    communicates: ["Data Layer"],
  },
  {
    name: "Agent Services",
    color: "#f0883e",
    services: [
      { name: "LLM Gateway", description: "Claude API proxy" },
      { name: "Tool Executor", description: "MCP tool runner" },
      { name: "Memory Manager", description: "Context persistence" },
    ],
    communicates: ["Data Layer", "External APIs"],
  },
  {
    name: "Data Layer",
    color: "#f85149",
    services: [
      { name: "PostgreSQL", description: "Primary storage" },
      { name: "Redis Cache", description: "Hot data cache" },
      { name: "File Storage", description: "Binary assets" },
    ],
    communicates: [],
  },
];

export default function SystemOverview() {
  const [activeView, setActiveView] = useState<ViewId>("philosophy");
  const [selectedPrinciple, setSelectedPrinciple] = useState<string | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<string | null>("static-apps");

  const views = [
    { id: "philosophy" as ViewId, label: "Philosophy", icon: Target },
    { id: "architecture" as ViewId, label: "Architecture", icon: GitBranch },
    { id: "technology" as ViewId, label: "Technology", icon: Cpu },
    { id: "concepts" as ViewId, label: "Core Concepts", icon: Layers },
    { id: "boundaries" as ViewId, label: "Boundaries", icon: Box },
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
              <p className="text-sm text-[#6e7681]">Architecture and Design Documentation</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            My Jarvis Architecture
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Simple, modular, and built for the future.&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#0d1117] p-1 rounded-lg w-fit">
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
                Five core principles guide every architectural decision in the system.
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
                        <h3 className="text-sm font-medium text-[#e6edf3]">{principle.title}</h3>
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
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
                System Architecture Diagram
              </h2>

              {/* Three-tier architecture diagram */}
              <div className="space-y-6">
                {/* Next.js Frontend */}
                <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-6 h-6 text-[#58a6ff]" />
                    <h3 className="text-lg font-bold text-[#58a6ff]">Next.js Frontend</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Layout className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">React Components</div>
                      <div className="text-xs text-[#6e7681]">UI Layer</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <RefreshCw className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">State Management</div>
                      <div className="text-xs text-[#6e7681]">Client State</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Workflow className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">App Router</div>
                      <div className="text-xs text-[#6e7681]">Navigation</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Zap className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Server Components</div>
                      <div className="text-xs text-[#6e7681]">SSR/RSC</div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="flex flex-col items-center">
                    <ArrowDown className="w-6 h-6 text-[#6e7681]" />
                    <span className="text-xs text-[#6e7681]">API Requests / Responses</span>
                    <ArrowDown className="w-6 h-6 text-[#6e7681]" />
                  </div>
                </div>

                {/* Backend */}
                <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Server className="w-6 h-6 text-[#3fb950]" />
                    <h3 className="text-lg font-bold text-[#3fb950]">Backend Services</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Shield className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Auth Service</div>
                      <div className="text-xs text-[#6e7681]">JWT/Sessions</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Database className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Data Service</div>
                      <div className="text-xs text-[#6e7681]">Prisma ORM</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Activity className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">API Routes</div>
                      <div className="text-xs text-[#6e7681]">REST/tRPC</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Settings className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Background Jobs</div>
                      <div className="text-xs text-[#6e7681]">Async Tasks</div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="flex flex-col items-center">
                    <ArrowDown className="w-6 h-6 text-[#6e7681]" />
                    <span className="text-xs text-[#6e7681]">Tool Calls / LLM Requests</span>
                    <ArrowDown className="w-6 h-6 text-[#6e7681]" />
                  </div>
                </div>

                {/* My Jarvis Agent */}
                <div className="bg-[#f0883e]/10 border-2 border-[#f0883e] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Cpu className="w-6 h-6 text-[#f0883e]" />
                    <h3 className="text-lg font-bold text-[#f0883e]">My Jarvis Agent</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Cpu className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Claude LLM</div>
                      <div className="text-xs text-[#6e7681]">AI Core</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Box className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">MCP Tools</div>
                      <div className="text-xs text-[#6e7681]">Capabilities</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Database className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Memory Store</div>
                      <div className="text-xs text-[#6e7681]">Context</div>
                    </div>
                    <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
                      <Workflow className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                      <div className="text-xs text-[#e6edf3]">Orchestrator</div>
                      <div className="text-xs text-[#6e7681]">Task Flow</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Flow */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Request Flow</h2>
              <div className="flex items-center justify-between">
                {[
                  { icon: Users, label: "User", color: "#58a6ff" },
                  { icon: Globe, label: "Frontend", color: "#58a6ff" },
                  { icon: Server, label: "Backend", color: "#3fb950" },
                  { icon: Cpu, label: "Agent", color: "#f0883e" },
                  { icon: Database, label: "Storage", color: "#a78bfa" },
                ].map((step, index, arr) => (
                  <div key={index} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${step.color}20` }}
                      >
                        <step.icon className="w-6 h-6" style={{ color: step.color }} />
                      </div>
                      <span className="text-xs text-[#6e7681] mt-2">{step.label}</span>
                    </div>
                    {index < arr.length - 1 && (
                      <ArrowRight className="w-8 h-8 text-[#333] mx-4" />
                    )}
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

            {/* Tech Stack Visual */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Stack Overview</h2>
              <div className="space-y-3">
                {[
                  { layer: "Presentation", tech: "Next.js + React + Tailwind", color: "#58a6ff" },
                  { layer: "Application", tech: "TypeScript + tRPC + API Routes", color: "#3fb950" },
                  { layer: "Intelligence", tech: "Claude API + MCP Protocol", color: "#f0883e" },
                  { layer: "Data", tech: "PostgreSQL + Prisma + Redis", color: "#a78bfa" },
                  { layer: "Infrastructure", tech: "Docker + Nginx", color: "#f85149" },
                ].map((layer, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
                    style={{ borderLeft: `4px solid ${layer.color}` }}
                  >
                    <div className="w-32 text-sm font-medium" style={{ color: layer.color }}>
                      {layer.layer}
                    </div>
                    <div className="text-sm text-[#8b949e]">{layer.tech}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Core Concepts View */}
        {activeView === "concepts" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Core System Concepts</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Fundamental patterns that define how the system operates.
              </p>

              {/* Concept selector */}
              <div className="flex gap-2 mb-6">
                {coreConcepts.map((concept) => {
                  const Icon = concept.icon;
                  return (
                    <button
                      key={concept.id}
                      onClick={() => setSelectedConcept(concept.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                        selectedConcept === concept.id
                          ? "bg-[#252525] border border-[#333]"
                          : "bg-[#1e1e1e] hover:bg-[#252525]"
                      }`}
                      style={{
                        borderColor: selectedConcept === concept.id ? concept.color : undefined,
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{
                          color: selectedConcept === concept.id ? concept.color : "#6e7681",
                        }}
                      />
                      <span
                        style={{
                          color: selectedConcept === concept.id ? "#e6edf3" : "#6e7681",
                        }}
                      >
                        {concept.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected concept details */}
              {selectedConcept && (
                <div className="space-y-6">
                  {(() => {
                    const concept = coreConcepts.find((c) => c.id === selectedConcept);
                    if (!concept) return null;
                    const Icon = concept.icon;

                    return (
                      <>
                        <div
                          className="bg-[#1e1e1e] rounded-xl p-6 border-l-4"
                          style={{ borderColor: concept.color }}
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <Icon className="w-6 h-6" style={{ color: concept.color }} />
                            <h3 className="text-lg font-medium text-[#e6edf3]">{concept.title}</h3>
                          </div>
                          <p className="text-sm text-[#8b949e] mb-4">{concept.description}</p>
                          <div className="grid grid-cols-2 gap-4">
                            {concept.keyPoints.map((point, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm text-[#6e7681]">
                                <CheckCircle className="w-4 h-4" style={{ color: concept.color }} />
                                {point}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Concept-specific diagrams */}
                        {concept.id === "static-apps" && concept.diagram && (
                          <div className="bg-[#252525] rounded-xl p-6">
                            <h4 className="text-sm font-medium text-[#e6edf3] mb-4">Resource Model</h4>
                            <div className="flex items-center justify-center gap-4">
                              {concept.diagram.map((item, i, arr) => (
                                <div key={i} className="flex items-center">
                                  <div className="bg-[#1e1e1e] rounded-lg p-4 text-center min-w-[120px]">
                                    <FileCode className="w-5 h-5 text-[#58a6ff] mx-auto mb-2" />
                                    <div className="text-xs text-[#e6edf3]">{item.label}</div>
                                  </div>
                                  {i < arr.length - 1 && (
                                    <ArrowRight className="w-5 h-5 text-[#333] mx-2" />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {concept.id === "request-processing" && concept.stages && (
                          <div className="bg-[#252525] rounded-xl p-6">
                            <h4 className="text-sm font-medium text-[#e6edf3] mb-4">
                              Processing Pipeline
                            </h4>
                            <div className="flex items-center justify-center gap-4">
                              {concept.stages.map((stage, i, arr) => {
                                const StageIcon = stage.icon;
                                return (
                                  <div key={i} className="flex items-center">
                                    <div
                                      className="rounded-lg p-4 text-center min-w-[100px]"
                                      style={{ backgroundColor: `${stage.color}10` }}
                                    >
                                      <StageIcon
                                        className="w-6 h-6 mx-auto mb-2"
                                        style={{ color: stage.color }}
                                      />
                                      <div className="text-xs" style={{ color: stage.color }}>
                                        {stage.name}
                                      </div>
                                    </div>
                                    {i < arr.length - 1 && (
                                      <ArrowRight className="w-5 h-5 text-[#333] mx-2" />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {concept.id === "data-flow" && concept.flowSteps && (
                          <div className="bg-[#252525] rounded-xl p-6">
                            <h4 className="text-sm font-medium text-[#e6edf3] mb-4">
                              Unidirectional Flow
                            </h4>
                            <div className="flex items-center justify-center">
                              <div className="relative w-64 h-64">
                                {concept.flowSteps.map((step, i) => {
                                  const positions = {
                                    top: { top: 0, left: "50%", transform: "translateX(-50%)" },
                                    right: { right: 0, top: "50%", transform: "translateY(-50%)" },
                                    bottom: { bottom: 0, left: "50%", transform: "translateX(-50%)" },
                                    left: { left: 0, top: "50%", transform: "translateY(-50%)" },
                                  };
                                  return (
                                    <div
                                      key={i}
                                      className="absolute bg-[#1e1e1e] rounded-lg p-3 text-center"
                                      style={positions[step.position as keyof typeof positions]}
                                    >
                                      <div className="text-xs text-[#a78bfa]">{step.label}</div>
                                    </div>
                                  );
                                })}
                                <div className="absolute inset-8 border-2 border-[#a78bfa]/30 rounded-full">
                                  <RefreshCw className="w-8 h-8 text-[#a78bfa] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Boundaries View */}
        {activeView === "boundaries" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Service Boundaries</h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Clear boundaries between system components enable independent development and scaling.
              </p>

              <div className="space-y-4">
                {serviceBoundaries.map((boundary, index) => (
                  <div
                    key={boundary.name}
                    className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                    style={{ borderColor: boundary.color }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-base font-medium" style={{ color: boundary.color }}>
                        {boundary.name}
                      </h3>
                      {boundary.communicates.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-[#6e7681]">
                          <span>Communicates with:</span>
                          {boundary.communicates.map((target, i) => (
                            <span
                              key={i}
                              className="bg-[#252525] px-2 py-1 rounded text-[#8b949e]"
                            >
                              {target}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {boundary.services.map((service, i) => (
                        <div key={i} className="bg-[#252525] rounded-lg p-3">
                          <div className="text-sm text-[#e6edf3] mb-1">{service.name}</div>
                          <div className="text-xs text-[#6e7681]">{service.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Boundary Principles */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Boundary Principles</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Single Responsibility</h3>
                  <p className="text-xs text-[#8b949e]">
                    Each service owns one domain. No overlapping responsibilities between boundaries.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Clear Interfaces</h3>
                  <p className="text-xs text-[#8b949e]">
                    Well-defined APIs between layers. Changes inside a boundary don&apos;t affect others.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Independent Deployment</h3>
                  <p className="text-xs text-[#8b949e]">
                    Each layer can be updated, scaled, or replaced without affecting others.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
