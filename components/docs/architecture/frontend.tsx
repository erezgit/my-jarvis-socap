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
  FolderTree,
  Code,
  Radio,
  Volume2,
  Upload,
  KeyRound,
  Users,
  Terminal,
  Play,
  ArrowDown,
} from "lucide-react";

type ViewId =
  | "overview"
  | "components"
  | "state"
  | "streaming"
  | "admin"
  | "responsive"
  | "performance"
  | "security";

// Core Responsibilities - My Jarvis Specific
const coreResponsibilities = [
  {
    id: "ui-render",
    title: "UI Rendering",
    icon: Monitor,
    color: "#58a6ff",
    description: "Component-driven architecture built on React 19 and Next.js 15",
    details: [
      "Server and Client Components with App Router",
      "Streaming SSR for AI responses",
      "Suspense boundaries for loading states",
      "shadcn/ui component library integration",
    ],
  },
  {
    id: "state-mgmt",
    title: "State Management",
    icon: Database,
    color: "#a78bfa",
    description: "Multi-layer state management approach",
    details: [
      "TanStack Query for server state (5-min stale time)",
      "React Context for chat, settings, tokens",
      "Component state for local UI interactions",
      "Optimistic updates for instant feedback",
    ],
  },
  {
    id: "responsive",
    title: "Responsive Layout",
    icon: Smartphone,
    color: "#3fb950",
    description: "Professional IDE-like interface for all devices",
    details: [
      "Three-panel desktop layout (FileTree, Preview, Chat)",
      "Tabbed mobile interface with swipe navigation",
      "Shared ChatPage instance across layouts",
      "Resizable panels with user preferences",
    ],
  },
  {
    id: "real-time",
    title: "Real-Time Streaming",
    icon: Zap,
    color: "#f0883e",
    description: "NDJSON streaming through Static Apps proxy",
    details: [
      "BackendMessageProcessor for stream parsing",
      "Unified text + voice message components",
      "Tool operation progress indicators",
      "Automatic file tree refresh on changes",
    ],
  },
];

// File Locations - Actual My Jarvis paths
const fileLocations = [
  {
    name: "ResponsiveLayout.tsx",
    path: "/components/desktop/layout/ResponsiveLayout.tsx",
    purpose: "Device detection and layout orchestration",
    color: "#58a6ff",
  },
  {
    name: "DesktopLayout.tsx",
    path: "/components/desktop/layout/DesktopLayout.tsx",
    purpose: "Three-panel desktop interface with resizable panels",
    color: "#a78bfa",
  },
  {
    name: "MobileLayout.tsx",
    path: "/components/desktop/layout/MobileLayout.tsx",
    purpose: "Tabbed mobile interface with h-dvh handling",
    color: "#3fb950",
  },
  {
    name: "ChatPage.tsx",
    path: "/components/desktop/ChatPage.tsx",
    purpose: "Shared chat component between layouts",
    color: "#f0883e",
  },
  {
    name: "FileTree.tsx",
    path: "/components/desktop/FileTree.tsx",
    purpose: "Virtual scrolling file tree with operations",
    color: "#58a6ff",
  },
  {
    name: "Admin Page",
    path: "/app/admin/page.tsx",
    purpose: "PIN-protected user provisioning interface",
    color: "#f85149",
  },
];

// Layout Components with responsibilities
const layoutComponents = [
  {
    name: "ResponsiveLayout",
    type: "root",
    color: "#58a6ff",
    location: "/components/desktop/layout/ResponsiveLayout.tsx",
    description: "Root layout with breakpoint detection at 1024px",
    responsibilities: [
      "window.matchMedia('(min-width: 1024px)') detection",
      "Layout mode switching (desktop/mobile)",
      "Shared ChatPage instance preservation",
      "Context provider wrapping",
    ],
  },
  {
    name: "DesktopLayout",
    type: "desktop",
    color: "#a78bfa",
    location: "/components/desktop/layout/DesktopLayout.tsx",
    description: "Three-panel layout using react-resizable-panels",
    responsibilities: [
      "FileTree Panel (20% default width)",
      "FilePreview Panel (50% default width)",
      "Chat Panel (30% default width)",
      "Panel width preference persistence",
    ],
  },
  {
    name: "MobileLayout",
    type: "mobile",
    color: "#3fb950",
    location: "/components/desktop/layout/MobileLayout.tsx",
    description: "Tabbed interface with MobileScrollLock",
    responsibilities: [
      "h-dvh for mobile browser chrome handling",
      "Tab-based navigation (FileTree, Preview, Chat)",
      "Touch gesture handling",
      "MobileScrollLock for scroll conflicts",
    ],
  },
];

// Context Providers - My Jarvis specific
const contextProviders = [
  {
    name: "ChatStateContext",
    icon: MessageSquare,
    color: "#58a6ff",
    purpose: "Conversation state and message streaming",
    state: [
      "messages: Message[]",
      "isStreaming: boolean",
      "pendingToolApprovals: ToolOp[]",
      "conversationId: string",
    ],
    actions: ["sendMessage()", "approveToolOp()", "cancelStream()", "clearHistory()"],
  },
  {
    name: "SettingsContext",
    icon: Settings,
    color: "#a78bfa",
    purpose: "User preferences and panel configuration",
    state: [
      "panelWidths: { left, center, right }",
      "theme: 'dark' | 'light'",
      "voiceEnabled: boolean",
      "autoPlayVoice: boolean",
    ],
    actions: ["updatePanelWidth()", "toggleVoice()", "resetToDefaults()"],
  },
  {
    name: "TokenUsageContext",
    icon: Coins,
    color: "#3fb950",
    purpose: "Real-time token consumption monitoring",
    state: [
      "tokensUsed: number",
      "tokenLimit: number",
      "costEstimate: number",
      "usageHistory: Usage[]",
    ],
    actions: ["trackUsage()", "resetCounter()", "getUsageReport()"],
  },
];

// SSE Provisioning Steps
const provisioningSteps = [
  { step: 1, name: "Generate Password", api: "Local crypto" },
  { step: 2, name: "Create Supabase User", api: "Supabase Admin API" },
  { step: 3, name: "Insert DB Record", api: "Supabase SQL" },
  { step: 4, name: "Create Fly App", api: "Fly.io GraphQL" },
  { step: 5, name: "Create Volume", api: "Fly.io GraphQL" },
  { step: 6, name: "Allocate IP", api: "Fly.io GraphQL" },
  { step: 7, name: "Set Secrets", api: "Fly.io GraphQL" },
  { step: 8, name: "Deploy Machine", api: "Fly.io Machine API" },
  { step: 9, name: "Initialize Volume", api: "SSH + script" },
  { step: 10, name: "Health Check", api: "HTTP GET /health" },
  { step: 11, name: "Update Status", api: "Supabase SQL" },
];

// State Management Strategies
const stateStrategies = [
  {
    name: "TanStack Query",
    category: "Server State",
    color: "#f0883e",
    icon: RefreshCw,
    config: "staleTime: 5 minutes",
    features: [
      "Automatic background refetching",
      "Cache invalidation on file changes",
      "Optimistic updates for chat messages",
      "Request deduplication",
    ],
    useCases: ["File tree data", "Chat history", "Infrastructure status"],
  },
  {
    name: "React Context",
    category: "Client State",
    color: "#58a6ff",
    icon: Layers,
    config: "Provider hierarchy",
    features: [
      "ChatStateContext for messages",
      "SettingsContext for preferences",
      "TokenUsageContext for limits",
      "No prop drilling across layouts",
    ],
    useCases: ["Chat state", "Panel widths", "Voice settings"],
  },
  {
    name: "Component State",
    category: "Local State",
    color: "#a78bfa",
    icon: Box,
    config: "useState/useReducer",
    features: [
      "Form input values",
      "Modal/dropdown open state",
      "File selection state",
      "Animation triggers",
    ],
    useCases: ["Input fields", "UI toggles", "Temporary state"],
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
        name: "TanStack Query Cache",
        description: "Server state with 5-minute staleness",
        benefit: "Reduced API calls",
      },
      {
        name: "Static Asset CDN",
        description: "Vercel Edge caching for assets",
        benefit: "< 50ms asset load",
      },
      {
        name: "Component Memoization",
        description: "React.memo for FileTree items",
        benefit: "Reduced re-renders",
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
        description: "File tree handles 10k+ files",
        benefit: "Constant memory usage",
      },
      {
        name: "Code Splitting",
        description: "Dynamic imports for PDF viewer, editors",
        benefit: "Smaller initial bundle",
      },
      {
        name: "Suspense Boundaries",
        description: "Progressive loading with fallbacks",
        benefit: "Better perceived perf",
      },
    ],
  },
  {
    category: "Streaming",
    icon: Radio,
    color: "#f0883e",
    strategies: [
      {
        name: "NDJSON Parsing",
        description: "BackendMessageProcessor for chunks",
        benefit: "Real-time AI display",
      },
      {
        name: "Incremental Rendering",
        description: "Token-by-token message display",
        benefit: "Instant feedback",
      },
      {
        name: "Voice Preloading",
        description: "Generate audio while streaming text",
        benefit: "No voice delay",
      },
    ],
  },
];

// Security Considerations
const securityConsiderations = [
  {
    name: "JWT Authentication",
    icon: Lock,
    color: "#f0883e",
    description: "Secure agent communication through Static proxy",
    measures: [
      "JWT tokens generated server-side only",
      "Agent URL never exposed to browser",
      "Automatic token refresh on expiry",
      "Supabase session validation",
    ],
  },
  {
    name: "Input Sanitization",
    icon: Shield,
    color: "#f85149",
    description: "All user inputs sanitized before processing",
    measures: [
      "React's default XSS escaping",
      "File upload type restrictions",
      "URL validation for external links",
      "Sandboxed file preview rendering",
    ],
  },
  {
    name: "Admin Protection",
    icon: KeyRound,
    color: "#a78bfa",
    description: "PIN-protected admin interface",
    measures: [
      "Environment-configured PIN code",
      "No admin routes without PIN auth",
      "Password visibility toggles",
      "Secure credential display",
    ],
  },
];

// Code example for responsive detection
const responsiveCode = `// Location: /components/desktop/layout/ResponsiveLayout.tsx
const [isDesktop, setIsDesktop] = useState(false)

useEffect(() => {
  const mediaQuery = window.matchMedia('(min-width: 1024px)')
  setIsDesktop(mediaQuery.matches)

  const handleChange = () => setIsDesktop(mediaQuery.matches)
  mediaQuery.addListener(handleChange)
  return () => mediaQuery.removeListener(handleChange)
}, [])

// Shared ChatPage instance preserves conversation state
const chatPageInstance = useMemo(() => <ChatPage />, [])

return isDesktop
  ? <DesktopLayout chatPage={chatPageInstance} />
  : <MobileLayout chatPage={chatPageInstance} />`;

// SSE consumption code
const sseCode = `// Admin page SSE consumption for real-time provisioning
const eventSource = new EventSource(
  \`/api/admin/provision?username=\${username}\`
)

eventSource.onmessage = (event) => {
  const steps = JSON.parse(event.data)
  // Update UI with step status: pending/running/success/error
  setProvisioningSteps(steps)
}

eventSource.addEventListener('complete', (event) => {
  const result = JSON.parse(event.data)
  // Show credentials: email, password, appUrl
  setCredentials(result)
  eventSource.close()
})

eventSource.addEventListener('error', (event) => {
  const error = JSON.parse(event.data)
  setError(error.message)
  eventSource.close()
})`;

// NDJSON streaming code
const streamingCode = `// BackendMessageProcessor - NDJSON stream handling
async function processStream(response: Response) {
  const reader = response.body?.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\\n')
    buffer = lines.pop() || ''

    for (const line of lines) {
      if (!line.trim()) continue
      const message = JSON.parse(line)

      switch (message.type) {
        case 'text':
          appendToCurrentMessage(message.content)
          break
        case 'tool_use':
          showToolApprovalPrompt(message.tool)
          break
        case 'file_change':
          invalidateFileTreeQuery()
          break
        case 'voice':
          preloadVoiceAudio(message.audioUrl)
          break
      }
    }
  }
}`;

export default function Frontend() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layout },
    { id: "components" as ViewId, label: "Components", icon: Layers },
    { id: "state" as ViewId, label: "State", icon: Database },
    { id: "streaming" as ViewId, label: "Streaming", icon: Radio },
    { id: "admin" as ViewId, label: "Admin", icon: Users },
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
                Next.js 15 + React 19 with responsive layout and real-time streaming
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            my-jarvis-web
          </div>
        </div>

        {/* Core Principle Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4 text-center">
          <p className="text-lg text-[#58a6ff] italic font-medium">
            &quot;Professional development environment interface with real-time AI streaming
            and unified text + voice message components&quot;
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
                    Next.js 15 App Router
                  </p>
                  <p className="text-xs text-[#6e7681] mt-1">React 19</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">
                    Styling
                  </h3>
                  <p className="text-xs text-[#8b949e]">Tailwind CSS</p>
                  <p className="text-xs text-[#6e7681] mt-1">shadcn/ui</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-2">
                    State
                  </h3>
                  <p className="text-xs text-[#8b949e]">TanStack Query</p>
                  <p className="text-xs text-[#6e7681] mt-1">React Context</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h3 className="text-sm font-medium text-[#f0883e] mb-2">
                    Deployment
                  </h3>
                  <p className="text-xs text-[#8b949e]">Vercel Edge</p>
                  <p className="text-xs text-[#6e7681] mt-1">CDN caching</p>
                </div>
              </div>
            </section>

            {/* Key File Locations */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Key File Locations
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {fileLocations.map((file) => (
                  <div
                    key={file.name}
                    className="bg-[#1e1e1e] rounded-lg p-4 border-l-2"
                    style={{ borderColor: file.color }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Code className="w-4 h-4" style={{ color: file.color }} />
                      <span className="text-sm font-medium text-[#e6edf3]">
                        {file.name}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[#6e7681] mb-1">
                      {file.path}
                    </p>
                    <p className="text-xs text-[#8b949e]">{file.purpose}</p>
                  </div>
                ))}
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
                <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-4 text-center w-80">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Layout className="w-5 h-5 text-[#58a6ff]" />
                    <span className="text-sm font-bold text-[#58a6ff]">
                      ResponsiveLayout
                    </span>
                  </div>
                  <p className="text-xs text-[#6e7681]">
                    window.matchMedia(&apos;(min-width: 1024px)&apos;)
                  </p>
                </div>

                {/* Connector */}
                <div className="h-8 w-px bg-[#333]" />
                <div className="flex items-center gap-4">
                  <div className="h-px w-48 bg-[#333]" />
                  <div className="h-px w-48 bg-[#333]" />
                </div>

                {/* Children */}
                <div className="flex gap-8 mt-4">
                  <div className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl p-4 text-center w-56">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Monitor className="w-5 h-5 text-[#a78bfa]" />
                      <span className="text-sm font-bold text-[#a78bfa]">
                        DesktopLayout
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681] mb-2">
                      Three-panel with react-resizable-panels
                    </p>
                    <div className="flex gap-1 justify-center">
                      <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">
                        20%
                      </div>
                      <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">
                        50%
                      </div>
                      <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">
                        30%
                      </div>
                    </div>
                    <p className="text-xs text-[#8b949e] mt-2">
                      width &gt;= 1024px
                    </p>
                  </div>

                  <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-4 text-center w-56">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Smartphone className="w-5 h-5 text-[#3fb950]" />
                      <span className="text-sm font-bold text-[#3fb950]">
                        MobileLayout
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681] mb-2">
                      Tabbed interface with h-dvh
                    </p>
                    <div className="flex gap-1 justify-center">
                      <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">
                        Files
                      </div>
                      <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">
                        Preview
                      </div>
                      <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">
                        Chat
                      </div>
                    </div>
                    <p className="text-xs text-[#8b949e] mt-2">
                      width &lt; 1024px
                    </p>
                  </div>
                </div>

                {/* Shared ChatPage */}
                <div className="mt-6 bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3">
                  <p className="text-xs text-[#f0883e] text-center">
                    <span className="font-bold">Shared ChatPage Instance</span> -
                    preserves conversation state during layout transitions
                  </p>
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
                      <div className="flex-1">
                        <h3
                          className="text-sm font-bold"
                          style={{ color: comp.color }}
                        >
                          {comp.name}
                        </h3>
                        <p className="text-xs font-mono text-[#6e7681]">
                          {comp.location}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#8b949e] mb-3">
                      {comp.description}
                    </p>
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

            {/* Responsive Detection Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Responsive Detection Pattern
              </h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {responsiveCode}
              </pre>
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
                Multi-layer approach: TanStack Query for server state, Context for global UI, component state for local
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
                          <p className="text-xs text-[#6e7681] font-mono mt-1">
                            {strategy.config}
                          </p>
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

            {/* Context Providers */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
                Context Providers
              </h2>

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
                                {action}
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

        {/* Streaming View */}
        {activeView === "streaming" && (
          <div className="space-y-6">
            {/* NDJSON Streaming Architecture */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-6">
                NDJSON Streaming Architecture
              </h2>

              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="bg-[#252525] rounded-lg p-3 text-center w-32">
                  <Server className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
                  <div className="text-xs text-[#e6edf3]">My Jarvis Agent</div>
                  <div className="text-xs text-[#6e7681]">Claude SDK</div>
                </div>

                <div className="flex flex-col items-center">
                  <ArrowRight className="w-4 h-4 text-[#f0883e]" />
                  <div className="text-xs text-[#f0883e]">NDJSON</div>
                </div>

                <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-3 text-center w-36">
                  <Radio className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <div className="text-xs text-[#f0883e]">Static Proxy</div>
                  <div className="text-xs text-[#6e7681]">JWT + duplex</div>
                </div>

                <div className="flex flex-col items-center">
                  <ArrowRight className="w-4 h-4 text-[#58a6ff]" />
                  <div className="text-xs text-[#58a6ff]">Stream</div>
                </div>

                <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 text-center w-40">
                  <Terminal className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
                  <div className="text-xs text-[#58a6ff]">BackendMessageProcessor</div>
                  <div className="text-xs text-[#6e7681]">Parse + dispatch</div>
                </div>

                <div className="flex flex-col items-center">
                  <ArrowRight className="w-4 h-4 text-[#3fb950]" />
                  <div className="text-xs text-[#3fb950]">Update</div>
                </div>

                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3 text-center w-32">
                  <MessageSquare className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">Chat UI</div>
                  <div className="text-xs text-[#6e7681]">Text + Voice</div>
                </div>
              </div>

              {/* Message Types */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
                    <span className="text-sm font-medium text-[#58a6ff]">text</span>
                  </div>
                  <p className="text-xs text-[#8b949e]">
                    Streaming AI response tokens for immediate display
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <div className="flex items-center gap-2 mb-2">
                    <Workflow className="w-4 h-4 text-[#a78bfa]" />
                    <span className="text-sm font-medium text-[#a78bfa]">tool_use</span>
                  </div>
                  <p className="text-xs text-[#8b949e]">
                    Tool operation progress and approval prompts
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <div className="flex items-center gap-2 mb-2">
                    <FolderTree className="w-4 h-4 text-[#3fb950]" />
                    <span className="text-sm font-medium text-[#3fb950]">file_change</span>
                  </div>
                  <p className="text-xs text-[#8b949e]">
                    Triggers automatic file tree cache invalidation
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <div className="flex items-center gap-2 mb-2">
                    <Volume2 className="w-4 h-4 text-[#f0883e]" />
                    <span className="text-sm font-medium text-[#f0883e]">voice</span>
                  </div>
                  <p className="text-xs text-[#8b949e]">
                    Audio URL for preloading voice playback
                  </p>
                </div>
              </div>
            </section>

            {/* Unified Text + Voice */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Unified Text + Voice Components
              </h2>
              <div className="bg-[#1e1e1e] rounded-lg p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-medium text-[#58a6ff]">Assistant Message</span>
                      <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">
                        Voice Ready
                      </span>
                    </div>
                    <div className="bg-[#252525] rounded-lg p-4 mb-3">
                      <p className="text-sm text-[#8b949e]">
                        Every assistant message displays both text content and voice controls as a single
                        inseparable unit. Voice is automatically generated for all AI responses.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff] text-xs">
                        <Play className="w-3 h-3" />
                        Play Voice
                      </button>
                      <div className="flex-1 h-6 bg-[#252525] rounded flex items-center px-2">
                        <div className="flex gap-0.5">
                          {[...Array(30)].map((_, i) => (
                            <div
                              key={i}
                              className="w-1 bg-[#58a6ff]/40 rounded-sm"
                              style={{ height: `${Math.random() * 16 + 4}px` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* NDJSON Streaming Code */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                BackendMessageProcessor Implementation
              </h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {streamingCode}
              </pre>
            </section>
          </div>
        )}

        {/* Admin View */}
        {activeView === "admin" && (
          <div className="space-y-6">
            {/* Admin Interface Overview */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#f85149]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#f85149]">
                    Admin Interface
                  </h2>
                  <p className="text-xs text-[#6e7681] font-mono">
                    /app/admin/page.tsx
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-3">
                    Key Features
                  </h3>
                  <div className="space-y-2">
                    {[
                      "PIN-protected access gate",
                      "User creation form with username validation",
                      "Real-time SSE progress streaming",
                      "11-step provisioning status display",
                      "User list with password management",
                      "Password visibility toggles",
                    ].map((feature, i) => (
                      <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-[#f85149]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-3">
                    Security Measures
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Environment-configured PIN code",
                      "No admin routes without PIN auth",
                      "Server-side password generation",
                      "Secure credential display pattern",
                      "Session-based access control",
                      "No credentials in browser storage",
                    ].map((measure, i) => (
                      <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                        <Lock className="w-3 h-3 text-[#f0883e]" />
                        {measure}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SSE Provisioning Steps */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                SSE Provisioning Steps
              </h2>
              <p className="text-sm text-[#6e7681] mb-6">
                Real-time streaming updates show each step&apos;s status during user provisioning
              </p>

              <div className="grid grid-cols-3 gap-3">
                {provisioningSteps.map((step) => (
                  <div
                    key={step.step}
                    className="bg-[#1e1e1e] rounded-lg p-3 border-l-2 border-[#58a6ff]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#58a6ff]">
                        {step.step}.
                      </span>
                      <span className="text-xs text-[#e6edf3]">{step.name}</span>
                    </div>
                    <p className="text-xs text-[#6e7681] font-mono">{step.api}</p>
                  </div>
                ))}
              </div>

              {/* Status Legend */}
              <div className="mt-6 flex items-center gap-4 justify-center">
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

            {/* SSE Code Example */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                SSE Consumption Pattern
              </h2>
              <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
                {sseCode}
              </pre>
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
              <p className="text-sm text-[#6e7681] mb-4">
                Mobile-first approach with single breakpoint at 1024px
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4">
                  <div className="w-24 text-sm font-medium text-[#3fb950]">
                    Mobile
                  </div>
                  <div className="flex-1 bg-[#252525] rounded-full h-3 relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-[#3fb950]/50"
                      style={{ width: "50%" }}
                    />
                  </div>
                  <div className="text-xs text-[#6e7681] w-32 text-right">
                    0px - 1023px
                  </div>
                  <div className="text-xs px-2 py-1 rounded bg-[#3fb950]/20 text-[#3fb950]">
                    MobileLayout
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4">
                  <div className="w-24 text-sm font-medium text-[#a78bfa]">
                    Desktop
                  </div>
                  <div className="flex-1 bg-[#252525] rounded-full h-3 relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-[#a78bfa]/50"
                      style={{ width: "100%" }}
                    />
                  </div>
                  <div className="text-xs text-[#6e7681] w-32 text-right">
                    1024px+
                  </div>
                  <div className="text-xs px-2 py-1 rounded bg-[#a78bfa]/20 text-[#a78bfa]">
                    DesktopLayout
                  </div>
                </div>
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
                      Desktop Three-Panel
                    </h3>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
                    <div className="flex gap-2 h-24">
                      <div className="w-12 bg-[#a78bfa]/30 rounded flex items-center justify-center">
                        <FolderTree className="w-4 h-4 text-[#a78bfa]" />
                      </div>
                      <div className="flex-1 bg-[#252525] rounded flex items-center justify-center">
                        <FileText className="w-4 h-4 text-[#6e7681]" />
                      </div>
                      <div className="w-16 bg-[#a78bfa]/20 rounded flex items-center justify-center">
                        <MessageSquare className="w-4 h-4 text-[#a78bfa]" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>- react-resizable-panels library</div>
                    <div>- User preference persistence</div>
                    <div>- Independent scroll areas</div>
                    <div>- Keyboard shortcuts enabled</div>
                  </div>
                </div>

                {/* Mobile */}
                <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Smartphone className="w-5 h-5 text-[#3fb950]" />
                    <h3 className="text-sm font-bold text-[#3fb950]">
                      Mobile Tabbed Interface
                    </h3>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
                    <div className="flex flex-col gap-2 h-24">
                      <div className="h-6 bg-[#3fb950]/30 rounded flex items-center justify-center gap-4">
                        <span className="text-xs text-[#3fb950]">Files</span>
                        <span className="text-xs text-[#6e7681]">Preview</span>
                        <span className="text-xs text-[#6e7681]">Chat</span>
                      </div>
                      <div className="flex-1 bg-[#252525] rounded" />
                      <div className="h-8 bg-[#3fb950]/20 rounded" />
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-[#8b949e]">
                    <div>- h-dvh for browser chrome handling</div>
                    <div>- MobileScrollLock component</div>
                    <div>- Touch gesture navigation</div>
                    <div>- Bottom navigation bar</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Component Reuse */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
                Component Reuse Strategy
              </h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <p className="text-sm text-[#8b949e] mb-4">
                  Presentation/container separation maximizes component reuse between layouts:
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#58a6ff]">
                    <span className="text-xs font-mono text-[#58a6ff]">ChatPage</span>
                    <p className="text-xs text-[#6e7681] mt-1">
                      Single instance shared between layouts
                    </p>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#3fb950]">
                    <span className="text-xs font-mono text-[#3fb950]">FileTree</span>
                    <p className="text-xs text-[#6e7681] mt-1">
                      Identical functionality, different container
                    </p>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#a78bfa]">
                    <span className="text-xs font-mono text-[#a78bfa]">FilePreview</span>
                    <p className="text-xs text-[#6e7681] mt-1">
                      Consistent rendering regardless of layout
                    </p>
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
                              {strategy.benefit}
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
                Core Web Vitals Targets
              </h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#3fb950]">
                  <Timer className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <div className="text-lg font-bold text-[#3fb950]">
                    &lt; 1.8s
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
                  <div className="text-xs text-[#6e7681]">INP Target</div>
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

            {/* Security Best Practices */}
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
                      "Use JWT tokens for agent auth (server-generated)",
                      "Validate all file uploads (type + size)",
                      "Implement CSP headers via Next.js",
                      "Use Supabase session for auth state",
                      "Clear sensitive data on logout",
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
                    Never
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Expose agent URL or JWT to browser console",
                      "Store credentials in localStorage",
                      "Trust client-side validation alone",
                      "Render unsanitized user content",
                      "Log sensitive data to console in production",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="text-xs text-[#8b949e] flex items-center gap-2"
                      >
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
