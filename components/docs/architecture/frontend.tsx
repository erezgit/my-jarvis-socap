"use client";

import { useState } from "react";
import {
  Layout,
  Monitor,
  Smartphone,
  Layers,
  Database,
  MessageSquare,
  Settings,
  Coins,
  FileText,
  Zap,
  RefreshCw,
  Shield,
  ArrowRight,
  CheckCircle,
  Clock,
  GitBranch,
  Box,
  Cpu,
  HardDrive,
  Lock,
  Eye,
  Workflow,
  Timer,
  Server,
} from "lucide-react";

type ViewId =
  | "overview"
  | "components"
  | "state"
  | "context"
  | "patterns"
  | "responsive"
  | "performance"
  | "security";

// Core Responsibilities
const coreResponsibilities = [
  {
    id: "ui-render",
    title: "UI Rendering",
    icon: Monitor,
    color: "#58a6ff",
    description: "Component-based rendering with React 18+ features",
    details: [
      "Server and Client Components",
      "Streaming SSR capabilities",
      "Suspense boundaries for loading states",
    ],
  },
  {
    id: "state-mgmt",
    title: "State Management",
    icon: Database,
    color: "#a78bfa",
    description: "Hybrid approach combining multiple state solutions",
    details: [
      "TanStack Query for server state",
      "React Context for UI state",
      "Local state for component-specific data",
    ],
  },
  {
    id: "responsive",
    title: "Responsive Design",
    icon: Smartphone,
    color: "#3fb950",
    description: "Adaptive layouts for all device sizes",
    details: [
      "Mobile-first approach",
      "Breakpoint-based layout switching",
      "Touch-optimized interactions",
    ],
  },
  {
    id: "real-time",
    title: "Real-Time Communication",
    icon: Zap,
    color: "#f0883e",
    description: "Live updates and streaming responses",
    details: [
      "WebSocket connections",
      "Server-Sent Events",
      "Optimistic UI updates",
    ],
  },
];

// Component Architecture
const layoutComponents = [
  {
    name: "ResponsiveLayout",
    type: "root",
    color: "#58a6ff",
    description: "Root layout component with breakpoint detection",
    responsibilities: [
      "Breakpoint detection and management",
      "Layout mode switching (desktop/mobile)",
      "Viewport size monitoring",
      "Context provision for child components",
    ],
  },
  {
    name: "DesktopLayout",
    type: "desktop",
    color: "#a78bfa",
    description: "Three-column layout for larger screens",
    responsibilities: [
      "Sidebar navigation rendering",
      "Main content area management",
      "Panel state coordination",
      "Keyboard shortcut handling",
    ],
  },
  {
    name: "MobileLayout",
    type: "mobile",
    color: "#3fb950",
    description: "Single-column layout with navigation drawer",
    responsibilities: [
      "Navigation drawer management",
      "Bottom navigation rendering",
      "Touch gesture handling",
      "View stack management",
    ],
  },
];

// Context Providers
const contextProviders = [
  {
    name: "ChatStateContext",
    icon: MessageSquare,
    color: "#58a6ff",
    purpose: "Manages active conversation state",
    state: [
      "currentConversationId",
      "messages[]",
      "isStreaming",
      "pendingMessage",
    ],
    actions: ["sendMessage", "clearHistory", "setActiveConversation"],
  },
  {
    name: "SettingsContext",
    icon: Settings,
    color: "#a78bfa",
    purpose: "User preferences and configuration",
    state: ["theme", "fontSize", "voiceEnabled", "notificationsEnabled"],
    actions: ["updateSetting", "resetToDefaults", "exportSettings"],
  },
  {
    name: "TokenUsageContext",
    icon: Coins,
    color: "#3fb950",
    purpose: "Tracks API token consumption",
    state: ["tokensUsed", "tokensRemaining", "usageHistory[]"],
    actions: ["trackUsage", "resetCounter", "getUsageReport"],
  },
];

// State Management Strategies
const stateStrategies = [
  {
    name: "TanStack Query",
    category: "Server State",
    color: "#f0883e",
    icon: RefreshCw,
    features: [
      "Automatic background refetching",
      "Cache invalidation strategies",
      "Optimistic updates",
      "Request deduplication",
    ],
    useCases: ["API data fetching", "Conversation history", "User preferences"],
  },
  {
    name: "React Context",
    category: "Client State",
    color: "#58a6ff",
    icon: Layers,
    features: [
      "Global UI state sharing",
      "Theme and preferences",
      "Authentication state",
      "Modal/drawer states",
    ],
    useCases: ["Layout mode", "Active panel", "User session"],
  },
  {
    name: "Local State",
    category: "Component State",
    color: "#a78bfa",
    icon: Box,
    features: [
      "Form input values",
      "Toggle states",
      "Temporary UI state",
      "Animation states",
    ],
    useCases: ["Input fields", "Dropdowns", "Hover states"],
  },
];

// Performance Optimizations
const performanceOptimizations = [
  {
    category: "Caching",
    icon: HardDrive,
    color: "#3fb950",
    strategies: [
      {
        name: "Query Cache",
        description: "TanStack Query caches API responses",
        ttl: "5 minutes default",
      },
      {
        name: "Component Memoization",
        description: "React.memo for expensive components",
        ttl: "Until props change",
      },
      {
        name: "Static Asset Caching",
        description: "Browser caching for images, fonts",
        ttl: "1 year",
      },
    ],
  },
  {
    category: "Rendering",
    icon: Cpu,
    color: "#58a6ff",
    strategies: [
      {
        name: "Virtual Scrolling",
        description: "Only render visible items in long lists",
        benefit: "Handles 10k+ items",
      },
      {
        name: "Code Splitting",
        description: "Dynamic imports for route-based splitting",
        benefit: "Smaller initial bundle",
      },
      {
        name: "Suspense Boundaries",
        description: "Progressive loading with fallbacks",
        benefit: "Better perceived performance",
      },
    ],
  },
  {
    category: "Memory",
    icon: Database,
    color: "#a78bfa",
    strategies: [
      {
        name: "Cleanup Effects",
        description: "Proper useEffect cleanup functions",
        benefit: "Prevents memory leaks",
      },
      {
        name: "Ref Management",
        description: "Avoid storing large objects in refs",
        benefit: "Reduced memory footprint",
      },
      {
        name: "Event Listener Cleanup",
        description: "Remove listeners on unmount",
        benefit: "Prevents stale handlers",
      },
    ],
  },
];

// Security Considerations
const securityConsiderations = [
  {
    name: "Input Sanitization",
    icon: Shield,
    color: "#f85149",
    description: "All user inputs sanitized before processing",
    measures: [
      "XSS prevention via React's default escaping",
      "URL validation for external links",
      "File upload type restrictions",
    ],
  },
  {
    name: "Token Security",
    icon: Lock,
    color: "#f0883e",
    description: "API tokens never exposed to client",
    measures: [
      "Server-side API key storage",
      "Secure cookie for session tokens",
      "Token rotation on suspicious activity",
    ],
  },
  {
    name: "Content Security",
    icon: Eye,
    color: "#a78bfa",
    description: "CSP headers and safe content rendering",
    measures: [
      "Strict CSP policy enforcement",
      "Sandboxed iframe content",
      "Safe markdown rendering",
    ],
  },
];

// Responsive Breakpoints
const breakpoints = [
  { name: "Mobile", minWidth: "0px", maxWidth: "639px", layout: "MobileLayout" },
  {
    name: "Tablet",
    minWidth: "640px",
    maxWidth: "1023px",
    layout: "MobileLayout",
  },
  {
    name: "Desktop",
    minWidth: "1024px",
    maxWidth: "1279px",
    layout: "DesktopLayout",
  },
  {
    name: "Large Desktop",
    minWidth: "1280px",
    maxWidth: "...",
    layout: "DesktopLayout",
  },
];

export default function Frontend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layout },
    { id: "components" as ViewId, label: "Components", icon: Layers },
    { id: "state" as ViewId, label: "State", icon: Database },
    { id: "context" as ViewId, label: "Context", icon: GitBranch },
    { id: "patterns" as ViewId, label: "Patterns", icon: Workflow },
    { id: "responsive" as ViewId, label: "Responsive", icon: Smartphone },
    { id: "performance" as ViewId, label: "Performance", icon: Zap },
    { id: "security" as ViewId, label: "Security", icon: Shield },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Layout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">
                Frontend Architecture
              </h1>
              <p className="text-sm text-[#6e7681]">
                React-based UI with responsive design and real-time capabilities
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Frontend Domain
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Component-driven architecture with separation of concerns
            between UI, state, and business logic&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#0d1117] p-1 rounded-lg w-fit">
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
            {/* Core Responsibilities */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Core Responsibilities
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {coreResponsibilities.map((resp) => {
                  const Icon = resp.icon;
                  return (
                    <div
                      key={resp.id}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderColor: resp.color }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${resp.color}20` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: resp.color }}
                          />
                        </div>
                        <h3
                          className="text-sm font-bold"
                          style={{ color: resp.color }}
                        >
                          {resp.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#8b949e] mb-3">
                        {resp.description}
                      </p>
                      <div className="space-y-1">
                        {resp.details.map((detail, i) => (
                          <div
                            key={i}
                            className="text-xs text-[#6e7681] flex items-center gap-2"
                          >
                            <CheckCircle
                              className="w-3 h-3"
                              style={{ color: resp.color }}
                            />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Technology Stack */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Technology Stack
              </h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-2">
                    Framework
                  </h3>
                  <p className="text-xs text-[#8b949e]">
                    Next.js 14+ with App Router
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">
                    Styling
                  </h3>
                  <p className="text-xs text-[#8b949e]">
                    Tailwind CSS + CSS Modules
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">
                    State
                  </h3>
                  <p className="text-xs text-[#8b949e]">
                    TanStack Query + Context
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">
                    Icons
                  </h3>
                  <p className="text-xs text-[#8b949e]">Lucide React</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Components View */}
        {activeView === "components" && (
          <div className="space-y-6">
            {/* Layout System Design */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
                Layout System Design
              </h2>

              {/* Visual Tree */}
              <div className="flex flex-col items-center mb-8">
                {/* Root */}
                <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-4 text-center w-64">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Layout className="w-5 h-5 text-[#58a6ff]" />
                    <span className="text-sm font-bold text-[#58a6ff]">
                      ResponsiveLayout
                    </span>
                  </div>
                  <p className="text-xs text-[#6e7681]">
                    Breakpoint Detection
                  </p>
                </div>

                {/* Connector */}
                <div className="h-8 w-px bg-[#333]" />
                <div className="flex items-center gap-4">
                  <div className="h-px w-32 bg-[#333]" />
                  <div className="h-px w-32 bg-[#333]" />
                </div>

                {/* Children */}
                <div className="flex gap-8 mt-4">
                  <div className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl p-4 text-center w-48">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Monitor className="w-5 h-5 text-[#a78bfa]" />
                      <span className="text-sm font-bold text-[#a78bfa]">
                        DesktopLayout
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681]">
                      3-column layout
                    </p>
                    <p className="text-xs text-[#8b949e] mt-1">
                      width &gt;= 1024px
                    </p>
                  </div>

                  <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-4 text-center w-48">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Smartphone className="w-5 h-5 text-[#3fb950]" />
                      <span className="text-sm font-bold text-[#3fb950]">
                        MobileLayout
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681]">
                      Single column + drawer
                    </p>
                    <p className="text-xs text-[#8b949e] mt-1">
                      width &lt; 1024px
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Component Responsibility Model */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Component Responsibility Model
              </h2>

              <div className="space-y-4">
                {layoutComponents.map((comp) => (
                  <div
                    key={comp.name}
                    className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                    style={{ borderColor: comp.color }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${comp.color}20` }}
                      >
                        {comp.type === "root" ? (
                          <Layout
                            className="w-5 h-5"
                            style={{ color: comp.color }}
                          />
                        ) : comp.type === "desktop" ? (
                          <Monitor
                            className="w-5 h-5"
                            style={{ color: comp.color }}
                          />
                        ) : (
                          <Smartphone
                            className="w-5 h-5"
                            style={{ color: comp.color }}
                          />
                        )}
                      </div>
                      <div>
                        <h3
                          className="text-sm font-bold"
                          style={{ color: comp.color }}
                        >
                          {comp.name}
                        </h3>
                        <p className="text-xs text-[#6e7681]">
                          {comp.description}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {comp.responsibilities.map((resp, i) => (
                        <div
                          key={i}
                          className="text-xs text-[#8b949e] flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                        >
                          <CheckCircle
                            className="w-3 h-3 flex-shrink-0"
                            style={{ color: comp.color }}
                          />
                          {resp}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* State View */}
        {activeView === "state" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">
                State Management Architecture
              </h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Hybrid approach combining server state, client state, and
                component-local state
              </p>

              <div className="space-y-4">
                {stateStrategies.map((strategy) => {
                  const Icon = strategy.icon;
                  return (
                    <div
                      key={strategy.name}
                      className="bg-[#1e1e1e] rounded-lg p-5"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${strategy.color}20` }}
                        >
                          <Icon
                            className="w-6 h-6"
                            style={{ color: strategy.color }}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3
                              className="text-base font-medium"
                              style={{ color: strategy.color }}
                            >
                              {strategy.name}
                            </h3>
                            <span className="text-xs bg-[#252525] px-2 py-1 rounded text-[#6e7681]">
                              {strategy.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">
                            Features:
                          </h4>
                          <div className="space-y-1">
                            {strategy.features.map((feature, i) => (
                              <div
                                key={i}
                                className="text-xs text-[#8b949e] flex items-center gap-2"
                              >
                                <CheckCircle
                                  className="w-3 h-3"
                                  style={{ color: strategy.color }}
                                />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">
                            Use Cases:
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {strategy.useCases.map((useCase, i) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-1 rounded"
                                style={{
                                  backgroundColor: `${strategy.color}20`,
                                  color: strategy.color,
                                }}
                              >
                                {useCase}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* State Flow Diagram */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
                State Flow
              </h2>

              <div className="flex items-center justify-center gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center w-28">
                  <Server className="w-6 h-6 text-[#6e7681] mx-auto mb-2" />
                  <div className="text-xs text-[#e6edf3]">API</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center w-32">
                  <RefreshCw className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-xs text-[#f0883e]">TanStack Query</div>
                  <div className="text-xs text-[#6e7681]">Cache + Fetch</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center w-28">
                  <Layers className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-xs text-[#58a6ff]">Context</div>
                  <div className="text-xs text-[#6e7681]">Global UI</div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#6e7681]" />

                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center w-28">
                  <Box className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-xs text-[#a78bfa]">Components</div>
                  <div className="text-xs text-[#6e7681]">Local State</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Context View */}
        {activeView === "context" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">
                Context Provider Architecture
              </h2>
              <p className="text-sm text-[#6e7681] mb-6">
                React Context provides global state without prop drilling
              </p>

              <div className="space-y-4">
                {contextProviders.map((ctx) => {
                  const Icon = ctx.icon;
                  return (
                    <div
                      key={ctx.name}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderColor: ctx.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${ctx.color}20` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: ctx.color }}
                          />
                        </div>
                        <div>
                          <h3
                            className="text-sm font-bold font-mono"
                            style={{ color: ctx.color }}
                          >
                            {ctx.name}
                          </h3>
                          <p className="text-xs text-[#6e7681]">{ctx.purpose}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">
                            State:
                          </h4>
                          <div className="bg-[#252525] rounded-lg p-3 space-y-1">
                            {ctx.state.map((s, i) => (
                              <div
                                key={i}
                                className="text-xs font-mono text-[#8b949e]"
                              >
                                {s}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">
                            Actions:
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {ctx.actions.map((action, i) => (
                              <span
                                key={i}
                                className="text-xs font-mono px-2 py-1 rounded"
                                style={{
                                  backgroundColor: `${ctx.color}20`,
                                  color: ctx.color,
                                }}
                              >
                                {action}()
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Provider Hierarchy */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Provider Hierarchy
              </h2>
              <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
                <div className="text-[#6e7681]">{`<`}<span className="text-[#f0883e]">QueryClientProvider</span>{`>`}</div>
                <div className="pl-4 text-[#6e7681]">{`<`}<span className="text-[#a78bfa]">SettingsContext.Provider</span>{`>`}</div>
                <div className="pl-8 text-[#6e7681]">{`<`}<span className="text-[#58a6ff]">ChatStateContext.Provider</span>{`>`}</div>
                <div className="pl-12 text-[#6e7681]">{`<`}<span className="text-[#3fb950]">TokenUsageContext.Provider</span>{`>`}</div>
                <div className="pl-16 text-[#e6edf3]">{`<ResponsiveLayout />`}</div>
                <div className="pl-12 text-[#6e7681]">{`</`}<span className="text-[#3fb950]">TokenUsageContext.Provider</span>{`>`}</div>
                <div className="pl-8 text-[#6e7681]">{`</`}<span className="text-[#58a6ff]">ChatStateContext.Provider</span>{`>`}</div>
                <div className="pl-4 text-[#6e7681]">{`</`}<span className="text-[#a78bfa]">SettingsContext.Provider</span>{`>`}</div>
                <div className="text-[#6e7681]">{`</`}<span className="text-[#f0883e]">QueryClientProvider</span>{`>`}</div>
              </div>
            </section>
          </div>
        )}

        {/* Patterns View */}
        {activeView === "patterns" && (
          <div className="space-y-6">
            {/* File Operation Workflow */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <h2 className="text-lg font-semibold text-[#58a6ff] mb-6">
                File Operation Workflow
              </h2>

              <div className="flex items-center justify-center gap-3">
                <div className="bg-[#252525] rounded-lg p-3 text-center w-28">
                  <FileText className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
                  <div className="text-xs text-[#e6edf3]">User Request</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 text-center w-28">
                  <Shield className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
                  <div className="text-xs text-[#58a6ff]">Validate</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center w-28">
                  <Zap className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <div className="text-xs text-[#f0883e]">Process</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 text-center w-28">
                  <RefreshCw className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
                  <div className="text-xs text-[#a78bfa]">Update Cache</div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#6e7681]" />

                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center w-28">
                  <CheckCircle className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">Render</div>
                </div>
              </div>
            </section>

            {/* Real-Time Chat Integration */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <h2 className="text-lg font-semibold text-[#a78bfa] mb-6">
                Real-Time Chat Integration
              </h2>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#58a6ff]">
                      Message Send
                    </h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">1.</span> Optimistic UI
                      update
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">2.</span> Send to API
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">3.</span> Stream response
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">4.</span> Update on
                      complete
                    </div>
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-[#f0883e]" />
                    <h3 className="text-sm font-medium text-[#f0883e]">
                      Streaming
                    </h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#f0883e]">-</span> Chunk-by-chunk
                      rendering
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#f0883e]">-</span> Token counting
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#f0883e]">-</span> Progress
                      indicators
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#f0883e]">-</span> Cancel support
                    </div>
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#a78bfa]">
                      State Sync
                    </h3>
                  </div>
                  <div className="space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#a78bfa]">-</span> Context update
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#a78bfa]">-</span> Cache
                      invalidation
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#a78bfa]">-</span> History append
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#a78bfa]">-</span> Error recovery
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Responsive View */}
        {activeView === "responsive" && (
          <div className="space-y-6">
            {/* Breakpoint Management */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Breakpoint Management
              </h2>

              <div className="space-y-3">
                {breakpoints.map((bp, i) => (
                  <div
                    key={bp.name}
                    className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4"
                  >
                    <div
                      className="w-24 text-sm font-medium"
                      style={{
                        color:
                          bp.layout === "DesktopLayout" ? "#a78bfa" : "#3fb950",
                      }}
                    >
                      {bp.name}
                    </div>
                    <div className="flex-1 bg-[#252525] rounded-full h-3 relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: `${(i + 1) * 25}%`,
                          backgroundColor:
                            bp.layout === "DesktopLayout"
                              ? "#a78bfa"
                              : "#3fb950",
                          opacity: 0.5,
                        }}
                      />
                    </div>
                    <div className="text-xs text-[#6e7681] w-32 text-right">
                      {bp.minWidth} - {bp.maxWidth}
                    </div>
                    <div
                      className="text-xs px-2 py-1 rounded"
                      style={{
                        backgroundColor:
                          bp.layout === "DesktopLayout"
                            ? "#a78bfa20"
                            : "#3fb95020",
                        color:
                          bp.layout === "DesktopLayout" ? "#a78bfa" : "#3fb950",
                      }}
                    >
                      {bp.layout}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Layout Adaptation */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Layout Adaptation Strategy
              </h2>

              <div className="grid grid-cols-2 gap-6">
                {/* Desktop */}
                <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Monitor className="w-5 h-5 text-[#a78bfa]" />
                    <h3 className="text-sm font-bold text-[#a78bfa]">
                      Desktop Layout
                    </h3>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
                    <div className="flex gap-2 h-24">
                      <div className="w-12 bg-[#a78bfa]/30 rounded" />
                      <div className="flex-1 bg-[#252525] rounded" />
                      <div className="w-16 bg-[#a78bfa]/20 rounded" />
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>- Persistent sidebar navigation</div>
                    <div>- Three-column layout</div>
                    <div>- Keyboard shortcuts enabled</div>
                    <div>- Hover interactions</div>
                  </div>
                </div>

                {/* Mobile */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Smartphone className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-bold text-[#3fb950]">
                      Mobile Layout
                    </h3>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
                    <div className="flex flex-col gap-2 h-24">
                      <div className="h-6 bg-[#3fb950]/30 rounded" />
                      <div className="flex-1 bg-[#252525] rounded" />
                      <div className="h-8 bg-[#3fb950]/20 rounded" />
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>- Slide-out navigation drawer</div>
                    <div>- Single column with stacking</div>
                    <div>- Bottom navigation bar</div>
                    <div>- Touch gestures (swipe, tap)</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Performance View */}
        {activeView === "performance" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Performance Optimization Strategies
              </h2>

              <div className="space-y-6">
                {performanceOptimizations.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <div key={opt.category} className="bg-[#1e1e1e] rounded-lg p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${opt.color}20` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: opt.color }}
                          />
                        </div>
                        <h3
                          className="text-base font-medium"
                          style={{ color: opt.color }}
                        >
                          {opt.category}
                        </h3>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        {opt.strategies.map((strategy, i) => (
                          <div
                            key={i}
                            className="bg-[#252525] rounded-lg p-3 border-t-2"
                            style={{ borderColor: opt.color }}
                          >
                            <h4 className="text-xs font-medium text-[#e6edf3] mb-1">
                              {strategy.name}
                            </h4>
                            <p className="text-xs text-[#6e7681] mb-2">
                              {strategy.description}
                            </p>
                            <div
                              className="text-xs px-2 py-0.5 rounded inline-block"
                              style={{
                                backgroundColor: `${opt.color}20`,
                                color: opt.color,
                              }}
                            >
                              {"ttl" in strategy
                                ? strategy.ttl
                                : strategy.benefit}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Performance Metrics */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Performance Targets
              </h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#3fb950]">
                  <Timer className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#3fb950]">
                    &lt; 100ms
                  </div>
                  <div className="text-xs text-[#6e7681]">FCP Target</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#58a6ff]">
                  <Zap className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#58a6ff]">
                    &lt; 2.5s
                  </div>
                  <div className="text-xs text-[#6e7681]">LCP Target</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#a78bfa]">
                  <Clock className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#a78bfa]">
                    &lt; 100ms
                  </div>
                  <div className="text-xs text-[#6e7681]">FID Target</div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#f0883e]">
                  <Layout className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#f0883e]">
                    &lt; 0.1
                  </div>
                  <div className="text-xs text-[#6e7681]">CLS Target</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Security View */}
        {activeView === "security" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <h2 className="text-lg font-semibold text-[#f85149] mb-6">
                Security Considerations
              </h2>

              <div className="space-y-4">
                {securityConsiderations.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <div
                      key={sec.name}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderColor: sec.color }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${sec.color}20` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: sec.color }}
                          />
                        </div>
                        <div>
                          <h3
                            className="text-sm font-bold"
                            style={{ color: sec.color }}
                          >
                            {sec.name}
                          </h3>
                          <p className="text-xs text-[#6e7681]">
                            {sec.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {sec.measures.map((measure, i) => (
                          <div
                            key={i}
                            className="text-xs text-[#8b949e] flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                          >
                            <Shield
                              className="w-3 h-3 flex-shrink-0"
                              style={{ color: sec.color }}
                            />
                            {measure}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Security Checklist */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Security Best Practices
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">
                    Do
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Sanitize all user inputs",
                      "Use HTTPS for all requests",
                      "Implement CSP headers",
                      "Validate file uploads",
                      "Use secure cookies",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="text-xs text-[#8b949e] flex items-center gap-2"
                      >
                        <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#f85149] mb-3">
                    Avoid
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Exposing API keys to client",
                      "Using dangerouslySetInnerHTML",
                      "Storing sensitive data in localStorage",
                      "Disabling CORS protections",
                      "Trusting client-side validation only",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="text-xs text-[#8b949e] flex items-center gap-2"
                      >
                        <span className="text-[#f85149]">X</span>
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
