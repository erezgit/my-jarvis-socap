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
} from "lucide-react";

type ViewId = "overview" | "server" | "claude-sdk" | "voice" | "pipeline" | "mcp" | "storage" | "lifecycle" | "devenv";

// 7 Core responsibilities for the agent domain
const coreResponsibilities = [
  {
    id: "runtime",
    title: "Runtime Environment",
    description: "Express/Hono server with containerized execution",
    icon: Server,
    color: "#58a6ff",
  },
  {
    id: "claude",
    title: "Claude SDK Integration",
    description: "Agent SDK with CLI validation and path detection",
    icon: Bot,
    color: "#a78bfa",
  },
  {
    id: "voice",
    title: "Voice Generation",
    description: "Backend-first automatic voice synthesis system",
    icon: Volume2,
    color: "#3fb950",
  },
  {
    id: "auth",
    title: "Request Processing",
    description: "Authentication, authorization, and chat handling",
    icon: Shield,
    color: "#f0883e",
  },
  {
    id: "mcp",
    title: "MCP Tool System",
    description: "Model Context Protocol with file, dev, and voice tools",
    icon: Wrench,
    color: "#f85149",
  },
  {
    id: "storage",
    title: "Persistent Storage",
    description: "Volume mounting and workspace organization",
    icon: HardDrive,
    color: "#79c0ff",
  },
  {
    id: "lifecycle",
    title: "Container Lifecycle",
    description: "Auto-stop, resume, and keepalive monitoring",
    icon: Container,
    color: "#d2a8ff",
  },
];

// Server configuration items
const serverConfig = [
  { name: "AGENT_PORT", value: "3001", description: "Agent server listening port" },
  { name: "WORKSPACE_ROOT", value: "/home/node/workspace", description: "Primary workspace directory" },
  { name: "MEMORIES_PATH", value: "/home/node/memories", description: "Persistent memory storage" },
  { name: "CLAUDE_CLI_PATH", value: "Auto-detected", description: "Claude CLI binary location" },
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
  { state: "Running", icon: Play, color: "#3fb950", description: "Container active, processing requests" },
  { state: "Idle", icon: Pause, color: "#f0883e", description: "No activity, keepalive monitoring" },
  { state: "Stopped", icon: Clock, color: "#6e7681", description: "Auto-stopped after timeout" },
  { state: "Resuming", icon: RotateCw, color: "#58a6ff", description: "Restarting from stopped state" },
];

// Development stack features
const devStackFeatures = [
  { name: "Node.js Runtime", version: "v20 LTS", icon: Code2 },
  { name: "Git Version Control", version: "Latest", icon: GitBranch },
  { name: "SSH Access", version: "OpenSSH", icon: Terminal },
  { name: "Package Managers", version: "npm, yarn, pnpm", icon: Box },
];

export default function Agent() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Bot },
    { id: "server" as ViewId, label: "Server", icon: Server },
    { id: "claude-sdk" as ViewId, label: "Claude SDK", icon: Cpu },
    { id: "voice" as ViewId, label: "Voice", icon: Volume2 },
    { id: "pipeline" as ViewId, label: "Pipeline", icon: MessageSquare },
    { id: "mcp" as ViewId, label: "MCP Tools", icon: Wrench },
    { id: "storage" as ViewId, label: "Storage", icon: HardDrive },
    { id: "lifecycle" as ViewId, label: "Lifecycle", icon: Container },
    { id: "devenv" as ViewId, label: "Dev Env", icon: Code2 },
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
              <h1 className="text-2xl font-bold text-[#e6edf3]">Agent Architecture</h1>
              <p className="text-sm text-[#6e7681]">My Jarvis Agent Domain - Containerized AI Runtime</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Express/Hono + Claude SDK
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Intelligent agent runtime with persistent workspaces, voice synthesis, and MCP tool orchestration&quot;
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
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">My Jarvis Agent Domain Overview</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                The Agent domain provides a containerized runtime environment for Claude AI, handling voice generation,
                tool orchestration, and persistent workspace management across sessions.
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

            {/* High-Level Architecture Flow */}
            <section className="bg-[#0d1117] rounded-xl p-8 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Agent Architecture Flow</h2>

              <div className="flex items-center justify-center gap-4">
                {/* Frontend */}
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Globe className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">Frontend</div>
                  <div className="text-xs text-[#6e7681]">Next.js App</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Agent Server */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-28">
                  <Server className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Agent Server</div>
                  <div className="text-xs text-[#6e7681]">Express/Hono</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Claude SDK */}
                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-28">
                  <Bot className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Claude SDK</div>
                  <div className="text-xs text-[#6e7681]">AI Runtime</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* MCP Tools */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center w-28">
                  <Wrench className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-xs text-[#3fb950]">MCP Tools</div>
                  <div className="text-xs text-[#6e7681]">File/Dev/Voice</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                {/* Persistent Storage */}
                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-28">
                  <HardDrive className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">Storage</div>
                  <div className="text-xs text-[#6e7681]">Volumes</div>
                </div>
              </div>
            </section>

            {/* Key Capabilities */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Capabilities</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Voice-First AI</h3>
                  <p className="text-xs text-[#8b949e]">Automatic TTS generation with ElevenLabs integration</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Persistent Workspace</h3>
                  <p className="text-xs text-[#8b949e]">Volume-mounted storage survives container restarts</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">MCP Protocol</h3>
                  <p className="text-xs text-[#8b949e]">Model Context Protocol for structured tool access</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Auto-Lifecycle</h3>
                  <p className="text-xs text-[#8b949e]">Smart container management with keepalive monitoring</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Server Architecture View */}
        {activeView === "server" && (
          <div className="space-y-6">
            {/* Express/Hono Runtime Environment */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Express/Hono Runtime Environment</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                The agent server runs on Express with Hono middleware, providing a lightweight yet powerful HTTP runtime
                inside Docker containers.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Server className="w-8 h-8 text-[#58a6ff] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Express Server</h3>
                  <p className="text-xs text-[#6e7681]">Core HTTP server framework</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Zap className="w-8 h-8 text-[#3fb950] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Hono Middleware</h3>
                  <p className="text-xs text-[#6e7681]">Fast, lightweight routing</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Container className="w-8 h-8 text-[#a78bfa] mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Docker Container</h3>
                  <p className="text-xs text-[#6e7681]">Isolated execution environment</p>
                </div>
              </div>
            </section>

            {/* Server Configuration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Server Configuration</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Environment variables and configuration settings for the agent server.
              </p>

              <div className="space-y-3">
                {serverConfig.map((config) => (
                  <div
                    key={config.name}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#58a6ff]"
                  >
                    <div className="w-40">
                      <code className="text-sm font-mono text-[#58a6ff]">{config.name}</code>
                    </div>
                    <div className="w-48">
                      <code className="text-sm font-mono text-[#3fb950] bg-[#252525] px-2 py-1 rounded">
                        {config.value}
                      </code>
                    </div>
                    <div className="flex-1 text-sm text-[#6e7681]">{config.description}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Application Layer Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Application Layer Architecture</h2>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { layer: "Routes", desc: "HTTP endpoint handlers", icon: Network, color: "#58a6ff" },
                  { layer: "Middleware", desc: "Auth, logging, CORS", icon: Layers, color: "#3fb950" },
                  { layer: "Services", desc: "Business logic layer", icon: Settings, color: "#a78bfa" },
                  { layer: "Handlers", desc: "Tool execution logic", icon: Cpu, color: "#f0883e" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.layer}
                      className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                      style={{ borderColor: item.color }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
                      <div className="text-sm font-medium text-[#e6edf3] mb-1">{item.layer}</div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                    </div>
                  );
                })}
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
                Integration with Anthropic&apos;s Claude SDK for AI agent capabilities with streaming support and tool use.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Bot className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Claude Client</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">Official Anthropic SDK client instantiation</p>
                  <div className="bg-[#252525] rounded p-2">
                    <code className="text-xs text-[#8b949e] font-mono">
                      new Anthropic(&#123; apiKey &#125;)
                    </code>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Streaming</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">Real-time response streaming via SSE</p>
                  <div className="bg-[#252525] rounded p-2">
                    <code className="text-xs text-[#8b949e] font-mono">
                      stream: true
                    </code>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Wrench className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Tool Use</h3>
                  </div>
                  <p className="text-xs text-[#6e7681] mb-3">MCP-based tool definitions and execution</p>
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
              <p className="text-sm text-[#8b949e] mb-6">
                Automatic detection and validation of Claude CLI binary for local execution.
              </p>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Detection Flow</h3>
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "1", label: "Check PATH", color: "#6e7681" },
                    { step: "2", label: "Verify Binary", color: "#58a6ff" },
                    { step: "3", label: "Test Version", color: "#3fb950" },
                    { step: "4", label: "Cache Path", color: "#a78bfa" },
                    { step: "5", label: "Ready", color: "#3fb950" },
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

            {/* Hono Application Architecture */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Hono Application Architecture</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <Zap className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Fast Routing</h3>
                  <p className="text-xs text-[#8b949e]">Trie-based router with regex support for high-performance routing</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <Layers className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Middleware Stack</h3>
                  <p className="text-xs text-[#8b949e]">Composable middleware for auth, logging, and request processing</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <Code2 className="w-6 h-6 text-[#a78bfa] mb-3" />
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">TypeScript Native</h3>
                  <p className="text-xs text-[#8b949e]">Full type safety with inference for routes and handlers</p>
                </div>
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
                Automatic voice generation system that converts Claude responses to speech using ElevenLabs API,
                with intelligent caching and streaming delivery.
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Text Analysis", desc: "Parse response for TTS", icon: FileCode, color: "#58a6ff" },
                  { label: "Voice Selection", desc: "Choose voice profile", icon: Mic, color: "#a78bfa" },
                  { label: "TTS Generation", desc: "ElevenLabs API call", icon: Volume2, color: "#3fb950" },
                  { label: "Audio Delivery", desc: "Stream to client", icon: Wifi, color: "#f0883e" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                      style={{ borderColor: item.color }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
                      <div className="text-xs font-medium text-[#e6edf3] mb-1">{item.label}</div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Voice Generation Flow */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Voice Generation Flow</h2>

              <div className="bg-[#252525] rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between gap-4">
                  {[
                    { step: "Response", desc: "Claude text output", color: "#6e7681" },
                    { step: "Extract", desc: "Get speakable text", color: "#58a6ff" },
                    { step: "Queue", desc: "Add to generation queue", color: "#a78bfa" },
                    { step: "Generate", desc: "Call ElevenLabs API", color: "#3fb950" },
                    { step: "Cache", desc: "Store audio file", color: "#f0883e" },
                    { step: "Stream", desc: "Deliver to client", color: "#3fb950" },
                  ].map((item, i, arr) => (
                    <div key={item.step} className="text-center flex-1">
                      <div
                        className="rounded-lg p-3 mb-2"
                        style={{ backgroundColor: `${item.color}20`, border: `1px solid ${item.color}30` }}
                      >
                        <div className="text-sm font-medium" style={{ color: item.color }}>
                          {item.step}
                        </div>
                      </div>
                      <div className="text-xs text-[#6e7681]">{item.desc}</div>
                      {i < arr.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#6e7681] mx-auto mt-2" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Key Features */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Features</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <RefreshCw className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Smart Caching</h3>
                  </div>
                  <p className="text-xs text-[#6e7681]">
                    Cache generated audio to avoid redundant API calls for identical text
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Multiple Voices</h3>
                  </div>
                  <p className="text-xs text-[#6e7681]">
                    Support for various voice profiles with user preference storage
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">Async Generation</h3>
                  </div>
                  <p className="text-xs text-[#6e7681]">
                    Non-blocking audio generation with status polling support
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Request Pipeline View */}
        {activeView === "pipeline" && (
          <div className="space-y-6">
            {/* Authentication & Authorization */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Authentication &amp; Authorization</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Multi-layer security for all incoming requests with JWT validation and permission checks.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#3fb950]">
                  <Key className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">JWT Validation</h4>
                  <p className="text-xs text-[#6e7681]">
                    Verify token signature, expiration, and claims
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#58a6ff]">
                  <Shield className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Permission Check</h4>
                  <p className="text-xs text-[#6e7681]">
                    Verify user has access to requested resource
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#a78bfa]">
                  <Lock className="w-6 h-6 text-[#a78bfa] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Rate Limiting</h4>
                  <p className="text-xs text-[#6e7681]">
                    Enforce request limits per user/session
                  </p>
                </div>
              </div>
            </section>

            {/* Chat Request Handling */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Chat Request Handling</h2>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "Receive", desc: "Accept chat message", icon: MessageSquare },
                    { step: "Validate", desc: "Check message format", icon: CheckCircle },
                    { step: "Context", desc: "Load conversation", icon: Database },
                    { step: "Process", desc: "Send to Claude", icon: Bot },
                    { step: "Stream", desc: "Return response", icon: Wifi },
                  ].map((item, i, arr) => {
                    const Icon = item.icon;
                    const colors = ["#6e7681", "#3fb950", "#58a6ff", "#a78bfa", "#3fb950"];
                    return (
                      <div key={item.step} className="flex items-center gap-2 flex-1">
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
                              {item.step}
                            </div>
                          </div>
                          <div className="text-xs text-[#6e7681] text-center mt-1">{item.desc}</div>
                        </div>
                        {i < arr.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Token Usage Tracking */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Token Usage Tracking</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Real-time monitoring and logging of API token consumption for cost management.
              </p>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { metric: "Input Tokens", desc: "Prompt size tracking", color: "#58a6ff" },
                  { metric: "Output Tokens", desc: "Response size tracking", color: "#3fb950" },
                  { metric: "Total Cost", desc: "USD cost calculation", color: "#f0883e" },
                  { metric: "Rate Limits", desc: "TPM/RPM monitoring", color: "#a78bfa" },
                ].map((item) => (
                  <div
                    key={item.metric}
                    className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                    style={{ borderColor: item.color }}
                  >
                    <Activity className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
                    <div className="text-sm font-medium text-[#e6edf3] mb-1">{item.metric}</div>
                    <div className="text-xs text-[#6e7681]">{item.desc}</div>
                  </div>
                ))}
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
                  <div className="text-center flex-1">
                    <div className="bg-[#252525] rounded-lg p-3 mb-2">
                      <Bot className="w-5 h-5 text-[#a78bfa] mx-auto" />
                    </div>
                    <div className="text-xs text-[#a78bfa]">Claude</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-3 mb-2">
                      <Wrench className="w-5 h-5 text-[#f85149] mx-auto" />
                    </div>
                    <div className="text-xs text-[#f85149]">MCP Protocol</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 mb-2">
                      <Settings className="w-5 h-5 text-[#3fb950] mx-auto" />
                    </div>
                    <div className="text-xs text-[#3fb950]">Tool Handler</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                  <div className="text-center flex-1">
                    <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 mb-2">
                      <Terminal className="w-5 h-5 text-[#58a6ff] mx-auto" />
                    </div>
                    <div className="text-xs text-[#58a6ff]">Execution</div>
                  </div>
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

            {/* Tool Execution */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tool Execution Model</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Tool Input</h4>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#0d1117] p-3 rounded overflow-x-auto">
{`{
  "type": "tool_use",
  "name": "Read",
  "input": {
    "file_path": "/path/to/file"
  }
}`}
                  </pre>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Tool Result</h4>
                  <pre className="text-xs text-[#8b949e] font-mono bg-[#0d1117] p-3 rounded overflow-x-auto">
{`{
  "type": "tool_result",
  "tool_use_id": "...",
  "content": "File contents..."
}`}
                  </pre>
                </div>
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
                Docker volumes provide persistent storage that survives container restarts, enabling
                continuous workspace access across sessions.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#79c0ff]">
                  <HardDrive className="w-6 h-6 text-[#79c0ff] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Workspace Volume</h4>
                  <code className="text-xs text-[#6e7681] font-mono">/home/node/workspace</code>
                  <p className="text-xs text-[#6e7681] mt-2">User project files and code</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#3fb950]">
                  <Database className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Memories Volume</h4>
                  <code className="text-xs text-[#6e7681] font-mono">/home/node/memories</code>
                  <p className="text-xs text-[#6e7681] mt-2">Persistent AI memory storage</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#a78bfa]">
                  <FolderOpen className="w-6 h-6 text-[#a78bfa] mb-3" />
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Static Apps</h4>
                  <code className="text-xs text-[#6e7681] font-mono">/home/node/static-apps</code>
                  <p className="text-xs text-[#6e7681] mt-2">Generated web applications</p>
                </div>
              </div>
            </section>

            {/* Workspace Organization */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Workspace Organization</h2>

              <div className="bg-[#1e1e1e] rounded-lg p-4">
                <div className="space-y-2">
                  {[
                    { path: "/home/node/", type: "root", desc: "Agent home directory" },
                    { path: "  workspace/", type: "volume", desc: "User workspace (mounted)" },
                    { path: "    projects/", type: "dir", desc: "Project directories" },
                    { path: "    tickets/", type: "dir", desc: "Ticket workspaces" },
                    { path: "  memories/", type: "volume", desc: "AI memory (mounted)" },
                    { path: "    profile.md", type: "file", desc: "User profile" },
                    { path: "    context.md", type: "file", desc: "Active context" },
                    { path: "  static-apps/", type: "volume", desc: "Generated apps (mounted)" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 font-mono text-sm">
                      <span className={
                        item.type === "root" ? "text-[#f0883e]" :
                        item.type === "volume" ? "text-[#3fb950]" :
                        item.type === "dir" ? "text-[#58a6ff]" :
                        "text-[#6e7681]"
                      }>
                        {item.type === "volume" && <Folder className="w-4 h-4 inline mr-1" />}
                        {item.path}
                      </span>
                      <span className="text-xs text-[#6e7681]">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Permission Management */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Permission Management</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <Lock className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">User Isolation</h3>
                  <p className="text-xs text-[#8b949e]">Each user has isolated workspace with UID/GID mapping</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <Shield className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">File Permissions</h3>
                  <p className="text-xs text-[#8b949e]">Proper ownership set on mount with node:node</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <Key className="w-6 h-6 text-[#a78bfa] mb-3" />
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Access Control</h3>
                  <p className="text-xs text-[#8b949e]">Read/write restricted to container process</p>
                </div>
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

            {/* Auto-Stop & Resume */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Auto-Stop &amp; Resume</h2>

              <div className="bg-[#252525] rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between gap-2">
                  {[
                    { step: "Active", desc: "Processing requests", color: "#3fb950" },
                    { step: "Idle Timer", desc: "No activity detected", color: "#f0883e" },
                    { step: "Auto-Stop", desc: "Container paused", color: "#6e7681" },
                    { step: "Request", desc: "New request arrives", color: "#58a6ff" },
                    { step: "Resume", desc: "Container restarted", color: "#3fb950" },
                  ].map((item, i, arr) => (
                    <div key={item.step} className="flex items-center gap-2 flex-1">
                      <div className="flex-1 text-center">
                        <div
                          className="rounded-lg px-3 py-2 mb-1"
                          style={{ backgroundColor: `${item.color}20`, border: `1px solid ${item.color}30` }}
                        >
                          <span className="text-xs font-medium" style={{ color: item.color }}>{item.step}</span>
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

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Stop Triggers</h4>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-[#f0883e]" />
                      Idle timeout (configurable, default 30min)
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
                      Scheduled task activation
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Keepalive Monitoring */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Keepalive Monitoring</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <Wifi className="w-6 h-6 text-[#58a6ff] mb-3" />
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Ping Interval</h3>
                  <p className="text-xs text-[#8b949e]">Frontend sends keepalive ping every 60 seconds</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <Activity className="w-6 h-6 text-[#3fb950] mb-3" />
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">Health Check</h3>
                  <p className="text-xs text-[#8b949e]">Agent responds with status and resource usage</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <Clock className="w-6 h-6 text-[#f0883e] mb-3" />
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">Timeout Handler</h3>
                  <p className="text-xs text-[#8b949e]">Missed pings trigger idle state countdown</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Development Environment View */}
        {activeView === "devenv" && (
          <div className="space-y-6">
            {/* Complete Development Stack */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Complete Development Stack</h2>
              <p className="text-sm text-[#8b949e] mb-6">
                Full-featured development environment with pre-installed tools and runtimes for any project type.
              </p>

              <div className="grid grid-cols-4 gap-4">
                {devStackFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.name} className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                      <Icon className="w-8 h-8 text-[#58a6ff] mx-auto mb-3" />
                      <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{feature.name}</h3>
                      <p className="text-xs text-[#6e7681]">{feature.version}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SSH Access & Remote Development */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <h2 className="text-lg font-semibold text-[#3fb950] mb-4">SSH Access &amp; Remote Development</h2>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">SSH Configuration</h3>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#6e7681]">Port:</span>
                      <code className="text-[#3fb950] font-mono">22 (mapped)</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6e7681]">User:</span>
                      <code className="text-[#3fb950] font-mono">node</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6e7681]">Auth:</span>
                      <code className="text-[#3fb950] font-mono">Key-based only</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6e7681]">Shell:</span>
                      <code className="text-[#3fb950] font-mono">/bin/bash</code>
                    </div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Code2 className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#e6edf3]">IDE Integration</h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      VS Code Remote SSH support
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      JetBrains Gateway compatible
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      Vim/Neovim pre-configured
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                      tmux session management
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Additional Tools */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Pre-Installed Tools</h2>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: "Docker CLI", desc: "Container management", color: "#58a6ff" },
                  { name: "Git", desc: "Version control", color: "#f0883e" },
                  { name: "Python 3", desc: "Python runtime", color: "#3fb950" },
                  { name: "Go", desc: "Go compiler", color: "#79c0ff" },
                  { name: "Rust", desc: "Rust toolchain", color: "#f85149" },
                  { name: "Make", desc: "Build automation", color: "#a78bfa" },
                  { name: "curl/wget", desc: "HTTP clients", color: "#6e7681" },
                  { name: "jq", desc: "JSON processor", color: "#d2a8ff" },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="bg-[#252525] rounded-lg p-3 text-center border-t-2"
                    style={{ borderColor: tool.color }}
                  >
                    <div className="text-sm font-medium text-[#e6edf3]">{tool.name}</div>
                    <div className="text-xs text-[#6e7681]">{tool.desc}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
