"use client";

import { useState } from "react";
import { FileText, Clock, Tag, Book } from "lucide-react";

interface ArchitectureDoc {
  id: string;
  title: string;
  description: string;
  lastUpdated: string;
  status: "Current" | "Draft" | "Review";
  tags: string[];
  content: React.ReactNode;
}

// Styled components for rendering content
const H1 = ({ children }: { children: React.ReactNode }) => (
  <h1 className="text-2xl font-bold text-[#e6edf3] mb-4">{children}</h1>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-semibold text-[#60a5fa] mt-8 mb-4">{children}</h2>
);

const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-semibold text-[#a78bfa] mt-6 mb-3">{children}</h3>
);

const H4 = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-base font-semibold text-[#e6edf3] mt-4 mb-2">{children}</h4>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm text-[#8b949e] mb-4 leading-relaxed">{children}</p>
);

const Strong = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-[#e6edf3] font-semibold">{children}</strong>
);

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="bg-[#0d1117] px-1.5 py-0.5 rounded text-[#e6edf3] font-mono text-xs">{children}</code>
);

const CodeBlock = ({ children, title }: { children: string; title?: string }) => (
  <div className="bg-[#0d1117] rounded-lg p-4 mb-4 overflow-x-auto">
    {title && <div className="text-xs text-[#6e7681] mb-2">{title}</div>}
    <pre className="font-mono text-xs text-[#c9d1d9] whitespace-pre">{children}</pre>
  </div>
);

const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-disc list-inside text-[#8b949e] text-sm space-y-1 mb-4 ml-2">{children}</ul>
);

const OL = ({ children }: { children: React.ReactNode }) => (
  <ol className="list-decimal list-inside text-[#8b949e] text-sm space-y-1 mb-4 ml-2">{children}</ol>
);

const LI = ({ children }: { children: React.ReactNode }) => (
  <li className="text-sm text-[#8b949e]">{children}</li>
);

const Section = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">{children}</div>
);

const Table = ({ children }: { children: React.ReactNode }) => (
  <div className="overflow-x-auto mb-4">
    <table className="w-full text-sm text-[#8b949e] border-collapse">
      {children}
    </table>
  </div>
);

const TH = ({ children }: { children: React.ReactNode }) => (
  <th className="text-left p-2 border-b border-[#333] text-[#e6edf3] font-semibold">{children}</th>
);

const TD = ({ children }: { children: React.ReactNode }) => (
  <td className="p-2 border-b border-[#333]">{children}</td>
);

const HR = () => <hr className="border-[#333] my-6" />;

// System Overview Content
const SystemOverviewContent = () => (
  <>
    <P><Strong>Purpose:</Strong> Architectural mental model and system design philosophy</P>
    <P><Strong>Audience:</Strong> AI agents, architects, and technical stakeholders</P>
    <P><Strong>Last Updated:</Strong> January 5, 2026</P>
    <HR />

    <H2>System Philosophy</H2>
    <P>My Jarvis is designed as a <Strong>distributed AI-powered development environment</Strong> with a core architectural principle: <Strong>simplicity through separation of concerns</Strong>. The system eliminates unnecessary complexity by maintaining clear boundaries between presentation, processing, and persistence layers.</P>

    <H3>Design Principles</H3>
    <OL>
      <LI><Strong>Single Responsibility Architecture:</Strong> Each component has one clear purpose</LI>
      <LI><Strong>Persistent Storage as Truth:</Strong> Volumes are the single source of data integrity</LI>
      <LI><Strong>Cost-Conscious Design:</Strong> Architecture optimized for economic sustainability</LI>
      <LI><Strong>User Isolation:</Strong> Each user operates in a completely isolated environment</LI>
      <LI><Strong>Stateless Services:</Strong> Components can be destroyed and recreated without data loss</LI>
    </OL>
    <HR />

    <H2>System Architecture</H2>
    <P>My Jarvis operates as a <Strong>Static Apps per-user architecture</Strong> with pre-deployed agent instances:</P>
    <CodeBlock>{`┌─────────────────────────────────────────────────────────────────┐
│                  MY JARVIS STATIC APPS ARCHITECTURE             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   NEXT.JS       │  │   NEXT.JS       │  │   MY JARVIS     │ │
│  │   FRONTEND      │  │   BACKEND       │  │   AGENT         │ │
│  │                 │  │                 │  │                 │ │
│  │ • React UI      │◄─┤ • API Routes    │◄─┤ • Claude Agent  │ │
│  │ • TanStack      │  │ • Supabase DB   │  │   SDK           │ │
│  │ • Responsive    │  │ • JWT Auth      │  │ • Express/Hono  │ │
│  │ • State Mgmt    │  │ • Static Proxy  │  │ • Pre-deployed  │ │
│  │                 │  │                 │  │ • User-specific │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│         │                       │                       │      │
│    localhost:3000         API Gateway            my-jarvis-    │
│                                                 dev.fly.dev   │
└─────────────────────────────────────────────────────────────────┘`}</CodeBlock>

    <H3>Technology Foundation</H3>
    <UL>
      <LI><Strong>Frontend:</Strong> React 19 + Next.js 15 + TailwindCSS + shadcn/ui</LI>
      <LI><Strong>Backend:</Strong> Next.js API Routes + Supabase + JWT Authentication + Unified Database Service</LI>
      <LI><Strong>AI Processing:</Strong> Claude Agent SDK + Express/Hono + Streaming NDJSON + Automatic Voice Generation + Composio Tool Router Integration</LI>
      <LI><Strong>External Integrations:</Strong> Composio Tool Router + Dynamic MCP Sessions + 500+ App Access via OAuth</LI>
      <LI><Strong>Infrastructure:</Strong> Pre-deployed Fly.io Apps + Direct HTTP Communication</LI>
      <LI><Strong>Deployment:</Strong> Vercel (Frontend) + Fly.io Pre-deployed Agents (user-specific URLs from database)</LI>
    </UL>

    <CodeBlock title="Location: /lib/machines/static-apps-service.ts">{`// Dynamic agent assignment per user
export interface StaticAppInstance {
  userId: string
  appName: string
  appUrl: string        // Dynamically determined from user_instances.fly_app_url
  status: 'ready' | 'provisioning' | 'error'
  instanceId: string
}

// Location: /lib/desktop/static-proxy.ts
// Database-driven dynamic routing to user's specific agent
const userApp = await staticAppsService.getUserApp(userId)  // Queries user_instances table
const targetUrl = \`https://\${userApp.appUrl}\${endpoint}\`    // Routes to user's assigned agent URL`}</CodeBlock>
    <HR />

    <H2>Core System Concepts</H2>

    <H3>Static Apps Resource Model</H3>
    <P>Each authenticated user is assigned a pre-deployed agent instance:</P>
    <UL>
      <LI><Strong>User-Specific Agent:</Strong> Each user assigned to a specific Fly.io app via user_instances database lookup</LI>
      <LI><Strong>Direct HTTP Communication:</Strong> JWT-authenticated requests via static proxy to user's assigned agent</LI>
      <LI><Strong>Dynamic Routing:</Strong> Agent URL determined from fly_app_url field in user's database record</LI>
      <LI><Strong>Persistent Agent State:</Strong> Agent maintains session context across requests</LI>
    </UL>

    <H3>Request Processing Architecture</H3>
    <P>My Jarvis uses a <Strong>Static Apps proxy pattern</Strong> where the Next.js backend routes to pre-deployed agents:</P>
    <OL>
      <LI><Strong>Client Request:</Strong> User interaction triggers frontend state change</LI>
      <LI><Strong>Static Proxy:</Strong> Next.js backend validates user and generates JWT token</LI>
      <LI><Strong>Database Lookup:</Strong> System queries user_instances table for user's specific fly_app_url</LI>
      <LI><Strong>Dynamic Routing:</Strong> Request proxied to user's assigned agent with <Code>Authorization: Bearer {'{token}'}</Code></LI>
      <LI><Strong>Streaming Response:</Strong> Agent processes with Claude SDK and streams NDJSON back</LI>
    </OL>

    <H3>Data Flow Strategy</H3>
    <P>The system maintains data consistency through a <Strong>agent-first architecture</Strong>:</P>
    <UL>
      <LI><Strong>Agent File System:</Strong> Single source of truth for user project files</LI>
      <LI><Strong>Database Records:</Strong> User authentication and agent assignments only</LI>
      <LI><Strong>Client Caching:</Strong> TanStack Query provides responsive UI with stale-while-revalidate</LI>
      <LI><Strong>Direct Agent Communication:</Strong> No complex machine orchestration needed</LI>
    </UL>
    <HR />

    <H2>Service Boundaries</H2>

    <H3>Next.js Frontend Domain</H3>
    <P><Strong>Responsibility:</Strong> User interface and client-side state management</P>
    <UL>
      <LI>Responsive layout system (desktop three-panel, mobile tabbed)</LI>
      <LI>Real-time chat interface with streaming AI responses</LI>
      <LI>File tree navigation and preview functionality</LI>
      <LI>Client-side caching and optimistic updates</LI>
    </UL>

    <H3>Next.js Backend Domain</H3>
    <P><Strong>Responsibility:</Strong> Authentication, authorization, and static proxy routing</P>
    <UL>
      <LI>User authentication via Supabase Auth with unified client pattern</LI>
      <LI>JWT token generation for agent communication</LI>
      <LI>Static Apps service for agent instance lookup via single source of truth database</LI>
      <LI>Request proxying with <Code>duplex: 'half'</Code> for streaming and retry logic</LI>
    </UL>

    <H3>My Jarvis Agent Domain</H3>
    <P><Strong>Responsibility:</Strong> Claude AI processing and development environment</P>
    <UL>
      <LI>Claude Agent SDK integration with streaming NDJSON responses</LI>
      <LI>Express/Hono server with authentication middleware</LI>
      <LI>File system operations and project management</LI>
      <LI>Session context management for authenticated users</LI>
    </UL>
    <HR />

    <H2>Architectural Decisions</H2>

    <H3>Persistent Volumes as Primary Storage</H3>
    <P><Strong>Decision:</Strong> Use Fly.io persistent volumes as the single data store</P>
    <P><Strong>Rationale:</Strong> Eliminates synchronization complexity while ensuring data persistence</P>
    <P><Strong>Trade-offs:</Strong> Slight startup latency vs. simplified architecture and cost reduction</P>

    <H3>Auto-Scaling Container Model</H3>
    <P><Strong>Decision:</Strong> Containers auto-stop after 5 minutes of inactivity, auto-resume on demand</P>
    <P><Strong>Rationale:</Strong> Optimizes infrastructure costs while maintaining responsive user experience</P>
    <P><Strong>Trade-offs:</Strong> 2-second resume delay vs. 90% cost reduction in compute resources</P>

    <H3>Proxy-Based Communication</H3>
    <P><Strong>Decision:</Strong> Next.js backend proxies all requests to user-specific AI containers</P>
    <P><Strong>Rationale:</Strong> Leverages Vercel's global edge network while maintaining user isolation</P>
    <P><Strong>Trade-offs:</Strong> Additional network hop vs. simplified authentication and global performance</P>

    <H3>Volume-First Data Architecture</H3>
    <P><Strong>Decision:</Strong> Files live only on persistent volumes, not duplicated to database</P>
    <P><Strong>Rationale:</Strong> Eliminates sync complexity, reduces costs, improves reliability</P>
    <P><Strong>Trade-offs:</Strong> Cannot query file metadata vs. simplified consistency model</P>
    <HR />

    <H2>Performance Characteristics</H2>

    <H3>Response Time Optimization</H3>
    <UL>
      <LI><Strong>Frontend Caching:</Strong> 5-minute stale-time for file operations</LI>
      <LI><Strong>Streaming Responses:</Strong> Real-time AI output via NDJSON</LI>
      <LI><Strong>Container Warmup:</Strong> Recently used machines stay warm for instant access</LI>
      <LI><Strong>Global Edge Delivery:</Strong> Frontend served from Vercel's global CDN</LI>
    </UL>

    <H3>Cost Optimization (92% Reduction Achieved)</H3>
    <UL>
      <LI><Strong>Auto-Stop Containers:</Strong> Pay only for active compute time</LI>
      <LI><Strong>Cache-Optimized AI:</Strong> Intelligent conversation caching reduces API costs</LI>
      <LI><Strong>Single Storage Layer:</Strong> No duplicate storage charges</LI>
      <LI><Strong>Efficient Resource Allocation:</Strong> Right-sized containers with 2GB memory</LI>
    </UL>

    <H3>Scalability Pattern</H3>
    <UL>
      <LI><Strong>Horizontal User Scaling:</Strong> Each user gets isolated resources</LI>
      <LI><Strong>Auto-Infrastructure Scaling:</Strong> Fly.io handles container orchestration</LI>
      <LI><Strong>Stateless Service Design:</Strong> Frontend and backend can scale independently</LI>
      <LI><Strong>Volume Persistence:</Strong> User data scales with storage, not compute</LI>
    </UL>
    <HR />

    <H2>Integration Points</H2>
    <P>The system integrates with external services through well-defined interfaces:</P>
    <UL>
      <LI><Strong>Supabase:</Strong> Authentication and infrastructure metadata</LI>
      <LI><Strong>Anthropic:</Strong> Claude AI processing via Agent SDK</LI>
      <LI><Strong>Composio:</Strong> Universal app integration layer (Gmail, Calendar, Slack, GitHub, 500+ apps)
        <UL>
          <LI>Tool Router architecture with ephemeral MCP sessions</LI>
          <LI>User isolation via Supabase UUID entities</LI>
          <LI>OAuth popup window authentication flows</LI>
          <LI>Dynamic session-based MCP URLs with automatic lifecycle management</LI>
        </UL>
      </LI>
      <LI><Strong>Fly.io:</Strong> Container orchestration, persistent storage, and automated provisioning
        <UL>
          <LI>Machines API for programmatic app/volume/machine creation</LI>
          <LI>GraphQL API for IP allocation</LI>
          <LI>Production image registry (my-jarvis-prod) for stable deployments</LI>
        </UL>
      </LI>
      <LI><Strong>Vercel:</Strong> Global frontend delivery and edge functions</LI>
    </UL>
    <HR />

    <H2>Success Metrics</H2>

    <H3>System Health Indicators</H3>
    <UL>
      <LI><Strong>User Response Time:</Strong> &lt; 2 seconds for file operations, instant for cached data</LI>
      <LI><Strong>AI Response Latency:</Strong> Real-time streaming with &lt; 500ms first token</LI>
      <LI><Strong>Container Reliability:</Strong> 99.9% uptime for active user sessions</LI>
      <LI><Strong>Data Durability:</Strong> Zero data loss through persistent volume architecture</LI>
    </UL>

    <H3>Economic Efficiency</H3>
    <UL>
      <LI><Strong>Cost Per User:</Strong> $2-3 daily operational cost with current usage patterns</LI>
      <LI><Strong>Resource Utilization:</Strong> 90% cost reduction through auto-scaling architecture</LI>
      <LI><Strong>Scaling Economics:</Strong> Linear cost scaling with user growth</LI>
    </UL>
    <HR />

    <H2>Admin Provisioning System</H2>

    <H3>Automated User Onboarding</H3>
    <P>The system includes a <Strong>fully automated provisioning workflow</Strong> accessible at <Code>/admin</Code>:</P>
    <CodeBlock>{`┌─────────────────────────────────────────────────────────────────┐
│                  ADMIN PROVISIONING ARCHITECTURE                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Admin Page          Provisioning          Fly.io               │
│  (/admin)            Service               Infrastructure       │
│                                                                 │
│  ┌─────────┐        ┌─────────────┐       ┌─────────────────┐  │
│  │ PIN     │───────▶│ 11-Step     │──────▶│ my-jarvis-prod  │  │
│  │ Entry   │        │ Orchestrator│       │ (Source Image)  │  │
│  │         │        │             │       │                 │  │
│  │ Create  │◀──SSE──│ Real-time   │       │ ┌─────────────┐ │  │
│  │ User    │        │ Progress    │       │ │my-jarvis-   │ │  │
│  │ Form    │        │ Updates     │       │ │{username}   │ │  │
│  └─────────┘        └─────────────┘       │ └─────────────┘ │  │
│                                           └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘`}</CodeBlock>

    <H3>11-Step Provisioning Process</H3>
    <Table>
      <thead>
        <tr>
          <TH>Step</TH>
          <TH>Operation</TH>
          <TH>API Used</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>1</TD><TD>Generate secure password</TD><TD>Local</TD></tr>
        <tr><TD>2</TD><TD>Create Supabase auth user</TD><TD>Supabase Admin API</TD></tr>
        <tr><TD>3</TD><TD>Create Fly.io app</TD><TD>Machines REST API</TD></tr>
        <tr><TD>4</TD><TD>Allocate public IPs</TD><TD>GraphQL API</TD></tr>
        <tr><TD>5</TD><TD>Create storage volume</TD><TD>Machines REST API</TD></tr>
        <tr><TD>6</TD><TD>Deploy or update machine</TD><TD>Machines REST API</TD></tr>
        <tr><TD>7</TD><TD>Wait for machine start</TD><TD>Machines REST API</TD></tr>
        <tr><TD>8</TD><TD>Create database mapping</TD><TD>Supabase</TD></tr>
        <tr><TD>9</TD><TD>Initialize workspace</TD><TD>Fly.io Exec API</TD></tr>
        <tr><TD>10</TD><TD>Restart machine</TD><TD>Machines REST API</TD></tr>
        <tr><TD>11</TD><TD>Verify health check</TD><TD>HTTP</TD></tr>
      </tbody>
    </Table>

    <H3>Production Image Architecture</H3>
    <P>New users are provisioned from a <Strong>stable production image checkpoint</Strong>:</P>
    <UL>
      <LI><Strong>Source:</Strong> <Code>registry.fly.io/my-jarvis-prod:deployment-{'{tag}'}</Code></LI>
      <LI><Strong>Purpose:</Strong> Consistent, tested baseline for all new users</LI>
      <LI><Strong>Updates:</Strong> Intentional promotion from my-jarvis-dev when ready</LI>
    </UL>

    <H3>Key Implementation Files</H3>
    <UL>
      <LI><Code>/app/admin/page.tsx</Code> - Admin UI with PIN gate</LI>
      <LI><Code>/lib/admin/provisioning.ts</Code> - 11-step orchestrator</LI>
      <LI><Code>/lib/fly/client.ts</Code> - Unified Fly.io API client</LI>
      <LI><Code>/lib/admin/database.ts</Code> - User instance management</LI>
    </UL>
  </>
);

// Frontend Architecture Content
const FrontendArchitectureContent = () => (
  <>
    <P><Strong>Purpose:</Strong> Next.js frontend domain design and component organization</P>
    <P><Strong>Scope:</Strong> Client-side presentation layer, state management, and user interaction patterns</P>
    <P><Strong>Last Updated:</Strong> January 5, 2026</P>
    <HR />

    <H2>Frontend Domain Overview</H2>
    <P>The frontend domain implements a <Strong>responsive, component-driven architecture</Strong> built on React 19 and Next.js 15. The system provides a professional development environment interface that adapts seamlessly between desktop and mobile form factors while maintaining consistent functionality.</P>

    <H3>Core Responsibilities</H3>
    <OL>
      <LI><Strong>Responsive Layout Management:</Strong> Adaptive UI that optimizes for different screen sizes</LI>
      <LI><Strong>Real-Time State Management:</Strong> Efficient handling of streaming AI responses and file operations</LI>
      <LI><Strong>Client-Side Caching:</Strong> Intelligent data caching to minimize backend requests</LI>
      <LI><Strong>User Interaction Orchestration:</Strong> Coordinating complex workflows across multiple panels</LI>
    </OL>
    <HR />

    <H2>Component Architecture</H2>

    <H3>Layout System Design</H3>
    <P>The frontend employs a <Strong>hierarchical layout architecture</Strong> with clear separation of concerns:</P>
    <CodeBlock>{`ResponsiveLayout (Root Container)
├── DesktopLayout (≥1024px)
│   ├── FileTree Panel (20% default width)
│   ├── FilePreview Panel (50% default width)
│   └── Chat Panel (30% default width)
└── MobileLayout (<1024px)
    ├── Navigation Tabs
    ├── FileTree Tab
    ├── FilePreview Tab
    └── Chat Tab`}</CodeBlock>

    <H3>Component Responsibility Model</H3>

    <H4>ResponsiveLayout Component</H4>
    <P><Strong>Location:</Strong> <Code>/components/desktop/layout/ResponsiveLayout.tsx</Code></P>
    <P><Strong>Responsibility:</Strong> Device detection and layout orchestration</P>
    <P>The component uses <Code>window.matchMedia('(min-width: 1024px)')</Code> for responsive breakpoint detection, ensuring consistent behavior across different viewport sizes. It maintains a single shared <Code>ChatPage</Code> instance between layouts to preserve conversation state during layout transitions.</P>
    <CodeBlock title="Location: /components/desktop/layout/ResponsiveLayout.tsx">{`// Core responsive detection pattern
const [isDesktop, setIsDesktop] = useState(false)

useEffect(() => {
  const mediaQuery = window.matchMedia('(min-width: 1024px)')
  setIsDesktop(mediaQuery.matches)

  const handleChange = () => setIsDesktop(mediaQuery.matches)
  mediaQuery.addListener(handleChange)
  return () => mediaQuery.removeListener(handleChange)
}, [])`}</CodeBlock>

    <H4>DesktopLayout Component</H4>
    <P><Strong>Location:</Strong> <Code>/components/desktop/layout/DesktopLayout.tsx</Code></P>
    <P><Strong>Responsibility:</Strong> Three-panel desktop interface</P>
    <P>Implements a resizable panel system using <Code>react-resizable-panels</Code> with user-configurable width allocations. Panels communicate through props-based callbacks while maintaining independent scroll states and resize behaviors.</P>

    <H4>MobileLayout Component</H4>
    <P><Strong>Location:</Strong> <Code>/components/desktop/layout/MobileLayout.tsx</Code></P>
    <P><Strong>Responsibility:</Strong> Tabbed mobile interface</P>
    <P>Uses <Code>h-dvh</Code> (dynamic viewport height) to handle mobile browser chrome behavior. Implements <Code>MobileScrollLock</Code> component to prevent scroll conflicts during touch interactions.</P>
    <HR />

    <H2>State Management Architecture</H2>

    <H3>Client-Side State Strategy</H3>
    <P>The frontend implements a <Strong>multi-layer state management approach</Strong>:</P>
    <OL>
      <LI><Strong>React Component State:</Strong> Local UI state, form inputs, and temporary selections</LI>
      <LI><Strong>TanStack Query:</Strong> Server state with intelligent caching and synchronization</LI>
      <LI><Strong>Context Providers:</Strong> Cross-component shared state for chat, settings, and authentication</LI>
    </OL>

    <H3>TanStack Query Integration</H3>
    <P><Strong>Pattern:</Strong> Stale-while-revalidate with intelligent cache invalidation</P>
    <P>The system uses TanStack Query for all server communication with a 5-minute stale-time configuration. Cache invalidation occurs automatically when file operations are detected through the <Code>BackendMessageProcessor</Code>.</P>
    <P><Strong>Key Query Patterns:</Strong></P>
    <UL>
      <LI><Strong>File Tree Data:</Strong> Cached with automatic invalidation on file changes</LI>
      <LI><Strong>Infrastructure Status:</Strong> Real-time polling for machine state</LI>
      <LI><Strong>Chat History:</Strong> Paginated loading with optimistic updates</LI>
    </UL>

    <H3>Context Provider Architecture</H3>

    <H4>ChatStateContext</H4>
    <P><Strong>Purpose:</Strong> Manages conversation state and message streaming</P>
    <UL>
      <LI>Message history and real-time updates</LI>
      <LI>Streaming response state management</LI>
      <LI>Tool approval workflow coordination</LI>
    </UL>

    <H4>SettingsContext</H4>
    <P><Strong>Purpose:</Strong> User preferences and configuration</P>
    <UL>
      <LI>Panel width preferences</LI>
      <LI>Theme and display settings</LI>
      <LI>Feature toggle management</LI>
    </UL>

    <H4>TokenUsageContext</H4>
    <P><Strong>Purpose:</Strong> Usage tracking and limits</P>
    <UL>
      <LI>Real-time token consumption monitoring</LI>
      <LI>Cost tracking and alerts</LI>
      <LI>Usage analytics</LI>
    </UL>
    <HR />

    <H2>Component Interaction Patterns</H2>

    <H3>File Operation Workflow</H3>
    <P>The frontend orchestrates file operations through a <Strong>coordination pattern</Strong>:</P>
    <OL>
      <LI><Strong>User Action:</Strong> Click on file tree item or preview action</LI>
      <LI><Strong>State Update:</Strong> Component state reflects pending operation</LI>
      <LI><Strong>API Request:</Strong> TanStack Query mutation triggered</LI>
      <LI><Strong>Optimistic Update:</Strong> UI updates immediately with expected result</LI>
      <LI><Strong>Backend Response:</Strong> Server response validates or corrects optimistic state</LI>
      <LI><Strong>Cache Invalidation:</Strong> Related data automatically refreshes</LI>
    </OL>

    <H3>Real-Time Chat Integration</H3>
    <P><Strong>Pattern:</Strong> NDJSON streaming with static proxy communication</P>
    <P>The chat interface receives real-time AI responses through the Static Apps proxy. The <Code>BackendMessageProcessor</Code> parses NDJSON streams from My Jarvis Agent and updates component state through React state setters.</P>
    <P><Strong>Message Type Handling:</Strong></P>
    <UL>
      <LI><Strong>Chat Messages:</Strong> Immediate display with streaming animation and unified text+voice components</LI>
      <LI><Strong>Tool Operations:</Strong> Progress indicators and approval prompts</LI>
      <LI><Strong>File Changes:</Strong> Automatic file tree refresh and preview updates</LI>
      <LI><Strong>Voice Messages:</Strong> Automatic voice generation for all assistant messages with unified VoicePlayer components</LI>
      <LI><Strong>Unified Text+Voice:</Strong> Every assistant message displays both text and voice controls as a single inseparable unit</LI>
    </UL>
    <HR />

    <H2>Responsive Design Strategy</H2>

    <H3>Breakpoint Management</H3>
    <P>The system uses a <Strong>mobile-first responsive approach</Strong> with two primary breakpoints:</P>
    <UL>
      <LI><Strong>Mobile:</Strong> 0px - 1023px (stacked navigation, full-width panels)</LI>
      <LI><Strong>Desktop:</Strong> 1024px+ (multi-panel layout, resizable sections)</LI>
    </UL>

    <H3>Layout Adaptation Patterns</H3>

    <H4>Desktop Three-Panel Layout</H4>
    <UL>
      <LI>Resizable panels with user preference persistence</LI>
      <LI>Independent scroll areas for each panel</LI>
      <LI>Keyboard navigation and accessibility support</LI>
    </UL>

    <H4>Mobile Tabbed Interface</H4>
    <UL>
      <LI>Single-panel focus with tab-based navigation</LI>
      <LI>Touch-optimized interaction patterns</LI>
      <LI>Dynamic viewport height handling for mobile browsers</LI>
    </UL>

    <H3>Component Reuse Strategy</H3>
    <P>The architecture maximizes component reuse through <Strong>presentation/container separation</Strong>:</P>
    <UL>
      <LI><Strong>ChatPage:</Strong> Shared between desktop and mobile layouts</LI>
      <LI><Strong>FileTree:</Strong> Identical functionality across layouts</LI>
      <LI><Strong>FilePreview:</Strong> Consistent rendering regardless of container</LI>
    </UL>
    <HR />

    <H2>Performance Optimization</H2>

    <H3>Client-Side Caching Strategy</H3>
    <P><Strong>Pattern:</Strong> Multi-level caching with intelligent invalidation</P>
    <OL>
      <LI><Strong>Browser Cache:</Strong> Static assets and CDN-delivered resources</LI>
      <LI><Strong>TanStack Query Cache:</Strong> Server state with 5-minute staleness</LI>
      <LI><Strong>Component State Cache:</Strong> Local UI state persistence across renders</LI>
    </OL>

    <H3>Rendering Optimization</H3>

    <H4>Virtualization Strategy</H4>
    <UL>
      <LI>File tree implements virtual scrolling for large directories</LI>
      <LI>Chat message list uses windowing for long conversations</LI>
      <LI>File preview lazy-loads content based on viewport visibility</LI>
    </UL>

    <H4>Bundle Optimization</H4>
    <UL>
      <LI>Code splitting at route and component levels</LI>
      <LI>Dynamic imports for heavy components (PDF viewer, image editor)</LI>
      <LI>Tree shaking for unused utilities and dependencies</LI>
    </UL>

    <H3>Memory Management</H3>
    <P><Strong>Pattern:</Strong> Automatic cleanup and resource optimization</P>
    <UL>
      <LI>Event listeners automatically cleaned up on component unmount</LI>
      <LI>Large file content cleared from state when not actively viewed</LI>
      <LI>Chat message history pruned after configurable message limits</LI>
    </UL>
    <HR />

    <H2>Integration Points</H2>

    <H3>Backend API Communication</H3>
    <P><Strong>Pattern:</Strong> Static proxy API routing with JWT authentication</P>
    <P>The frontend communicates with pre-deployed agents through the Next.js static proxy that handles:</P>
    <UL>
      <LI>JWT token generation for agent authentication</LI>
      <LI>Request proxying with <Code>duplex: 'half'</Code> for streaming</LI>
      <LI>Direct agent routing based on user instance lookup</LI>
      <LI>Error boundary integration for graceful failure handling</LI>
    </UL>

    <H3>External Service Integration</H3>

    <H4>File Upload System</H4>
    <UL>
      <LI>Drag-and-drop file handling with progress indicators</LI>
      <LI>Multi-file upload with chunking for large files</LI>
      <LI>Integration with backend storage service</LI>
    </UL>

    <H4>Voice System Integration</H4>
    <UL>
      <LI>Audio playback with waveform visualization</LI>
      <LI>Voice message recording and upload</LI>
      <LI>Real-time audio streaming for AI responses</LI>
    </UL>
    <HR />

    <H2>Security Considerations</H2>

    <H3>Client-Side Security Model</H3>
    <OL>
      <LI><Strong>Authentication State:</Strong> JWT tokens stored securely with automatic refresh</LI>
      <LI><Strong>Input Sanitization:</Strong> All user inputs sanitized before display</LI>
      <LI><Strong>Content Security:</Strong> File preview rendering in sandboxed contexts</LI>
      <LI><Strong>Session Management:</Strong> Automatic logout on token expiration</LI>
    </OL>

    <H3>Data Protection Patterns</H3>
    <UL>
      <LI>Sensitive data never persisted in browser storage</LI>
      <LI>File content loaded on-demand and cleared after use</LI>
      <LI>Chat history stored with user-specific encryption keys</LI>
    </UL>
    <HR />

    <H2>Component Development Guidelines</H2>

    <H3>Architectural Consistency</H3>
    <P>Components follow established patterns for maintainability:</P>
    <OL>
      <LI><Strong>Props Interface Design:</Strong> TypeScript interfaces for all component props</LI>
      <LI><Strong>State Management:</Strong> Prefer TanStack Query for server state, React state for UI</LI>
      <LI><Strong>Error Handling:</Strong> Consistent error boundary usage and fallback UI</LI>
      <LI><Strong>Accessibility:</Strong> ARIA compliance and keyboard navigation support</LI>
    </OL>

    <H3>Code Organization</H3>
    <P><Strong>Structure:</Strong> Domain-based component organization</P>
    <UL>
      <LI><Code>/components/desktop/</Code>: Main application components</LI>
      <LI><Code>/components/ui/</Code>: Reusable UI primitives (shadcn/ui)</LI>
      <LI><Code>/contexts/</Code>: React context providers</LI>
      <LI><Code>/hooks/</Code>: Custom hooks for shared logic</LI>
    </UL>
    <HR />

    <H2>Admin Interface</H2>

    <H3>Admin Page Architecture</H3>
    <P><Strong>Location:</Strong> <Code>/app/admin/page.tsx</Code></P>
    <P><Strong>Purpose:</Strong> User provisioning and management interface</P>
    <P>The admin page provides a <Strong>PIN-protected interface</Strong> for user management:</P>

    <H4>Key Features</H4>
    <UL>
      <LI>PIN code authentication gate (environment-configured)</LI>
      <LI>User creation form with automatic email generation</LI>
      <LI>Real-time SSE progress streaming during provisioning</LI>
      <LI>User list with password display and reset functionality</LI>
    </UL>

    <H4>SSE Progress Integration</H4>
    <P>The admin page consumes <Strong>Server-Sent Events</Strong> for real-time provisioning updates:</P>
    <CodeBlock>{`// SSE consumption pattern
const eventSource = new EventSource(\`/api/admin/provision?username=\${username}\`)

eventSource.onmessage = (event) => {
  const steps = JSON.parse(event.data)
  // Update UI with step status (pending/running/success/skipped/error)
  setProvisioningSteps(steps)
}

eventSource.addEventListener('complete', (event) => {
  const result = JSON.parse(event.data)
  // Show credentials: email, password, appUrl
})`}</CodeBlock>

    <H4>Component Structure</H4>
    <UL>
      <LI>PIN entry modal with secure input</LI>
      <LI>User creation form with username validation</LI>
      <LI>Progress display with 11-step status indicators</LI>
      <LI>User table with password visibility toggle</LI>
      <LI>Password reset action buttons</LI>
    </UL>
  </>
);

// Backend Architecture Content
const BackendArchitectureContent = () => (
  <>
    <P><Strong>Purpose:</Strong> Next.js backend domain design and API infrastructure</P>
    <P><Strong>Scope:</Strong> Server-side processing, authentication, proxy coordination, and static app routing</P>
    <P><Strong>Last Updated:</Strong> January 5, 2026</P>
    <HR />

    <H2>Backend Domain Overview</H2>
    <P>The backend domain implements a <Strong>Static Apps proxy layer</Strong> built on Next.js 15 API Routes. The system serves as an intelligent gateway between the frontend client and pre-deployed agent instances, providing authentication, agent routing, and streaming proxy capabilities.</P>

    <H3>Core Responsibilities</H3>
    <OL>
      <LI><Strong>User Authentication & Authorization:</Strong> JWT-based session management with Supabase Auth integration</LI>
      <LI><Strong>Static Apps Service:</Strong> User instance lookup and agent URL routing via single source of truth database</LI>
      <LI><Strong>Request Proxy & Streaming:</Strong> Direct forwarding to pre-deployed agents with streaming support</LI>
      <LI><Strong>Token Usage Tracking:</Strong> Real-time monitoring and persistence of AI API consumption</LI>
      <LI><Strong>Agent Communication:</Strong> Backend message processing for NDJSON stream handling</LI>
    </OL>
    <HR />

    <H2>API Architecture</H2>

    <H3>Request Processing Pipeline</H3>
    <P>The backend employs a <Strong>Static Apps proxy architecture</Strong> with simplified request routing:</P>
    <CodeBlock>{`Frontend Request → Next.js API Route → Authentication → Static Apps Service → Static Proxy → Pre-Deployed Agent
     ↓                    ↓                 ↓                    ↓                  ↓                  ↓
User Action         Route Handler      JWT Validation   Database Lookup    URL Forwarding      AI Processing
     ↑                    ↑                 ↑                    ↑                  ↑                  ↑
Response Stream ← Transform Stream ← Token Tracking ← NDJSON Processing ← Proxy Response ← Agent Response`}</CodeBlock>

    <H3>API Route Structure</H3>
    <P>The system uses <Strong>nested dynamic routing</Strong> to provide user-scoped API endpoints:</P>
    <CodeBlock>{`/api/
├── auth/                           # Authentication endpoints
├── waitlist/                       # Public signup flow
├── launch/                         # Public app launcher
├── admin/                          # Admin provisioning endpoints
│   ├── provision/                  # SSE streaming user provisioning
│   ├── users/                      # User list with passwords
│   └── reset-password/             # Password reset endpoint
└── desktop/[userId]/               # User-scoped endpoints
    ├── chat/                       # AI conversation proxy
    ├── abort/[requestId]/          # Request cancellation
    ├── voice/[filename]/           # Voice message serving
    └── projects/[projectId]/       # Project-specific operations
        ├── histories/              # Chat history management
        └── histories/[historyId]/  # Specific history operations`}</CodeBlock>
    <HR />

    <H2>Authentication & Authorization</H2>

    <H3>JWT-Based Session Management</H3>
    <P><Strong>Pattern:</Strong> Short-lived agent tokens with pre-deployed instance routing</P>
    <P>The backend implements a <Strong>Static Apps authentication system</Strong>:</P>

    <H4>Primary Authentication (Supabase)</H4>
    <UL>
      <LI>User registration and login through Supabase Auth</LI>
      <LI>Long-lived refresh tokens for session persistence</LI>
      <LI>Integration with frontend authentication state</LI>
    </UL>

    <H4>Agent Authentication (JWT Bearer Tokens)</H4>
    <P><Strong>Location:</Strong> <Code>/lib/machines/static-apps-service.ts</Code></P>
    <P><Strong>Purpose:</Strong> Agent-specific access tokens</P>
    <CodeBlock>{`// Core agent token generation - short-lived for security
generateAgentToken(userId: string, instanceId?: string, flyAppName?: string): string {
  return jwt.sign(
    {
      userId,
      instanceId: instanceId || flyAppName, // Static Apps pattern compatibility
      flyAppName: flyAppName,               // Static Apps pattern compatibility
      iat: Math.floor(Date.now() / 1000)
    },
    this.jwtSecret,
    { expiresIn: '5m' } // Short-lived for security
  )
}

// Direct proxy to pre-deployed agents - no machine creation needed
const targetUrl = \`https://\${userApp.appUrl}\${endpoint}\``}</CodeBlock>

    <H3>Database Integration</H3>
    <P><Strong>Service:</Strong> Unified database service with standardized client patterns</P>
    <P><Strong>Location:</Strong> <Code>/app/lib/database/database-service.ts</Code></P>
    <P>The system uses a <Strong>three-client architecture</Strong> for optimal authentication and connection handling:</P>
    <CodeBlock>{`// Frontend Browser Client: /lib/supabase/client.ts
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
  async getClient() {
    return await createClient() // Uses server client pattern
  }

  async withRetry<T>(operation: () => Promise<T>, maxRetries = 3) {
    // Retry logic with exponential backoff
  }
}`}</CodeBlock>
    <HR />

    <H2>Infrastructure Management</H2>

    <H3>Static Apps Service Architecture</H3>
    <P><Strong>Core Function:</Strong> <Code>getUserApp(userId: string)</Code></P>
    <P><Strong>Location:</Strong> <Code>/lib/machines/static-apps-service.ts</Code></P>
    <P><Strong>Pattern:</Strong> Database-first static app lookup with single source of truth</P>

    <H4>Static App Resolution</H4>
    <P>The system implements a <Strong>pure database lookup pattern</Strong> for pre-deployed agent routing:</P>
    <OL>
      <LI><Strong>Database Query:</Strong> Direct lookup in <Code>user_instances</Code> table</LI>
      <LI><Strong>URL Mapping:</Strong> Extract <Code>fly_app_url</Code> for target agent</LI>
      <LI><Strong>Token Generation:</Strong> Create short-lived JWT for authentication</LI>
      <LI><Strong>Proxy Routing:</Strong> Forward requests to pre-deployed static app</LI>
    </OL>

    <H4>User App Lookup Flow</H4>
    <CodeBlock>{`// Dynamic user-specific agent resolution via database
async getUserApp(userId: string) {
  // Query user_instances table for THIS user's specific agent assignment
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
    appUrl: instance.fly_app_url, // DYNAMIC: Each user has their own agent URL
    status: instance.status
  }
}`}</CodeBlock>

    <H3>Pre-Deployed Agent Integration</H3>
    <P><Strong>Architecture:</Strong> User-specific agents pre-deployed and tracked in database</P>
    <P><Strong>Location:</Strong> Fly.io infrastructure with user_instances table tracking agent assignments</P>
    <P><Strong>Pattern:</Strong> No dynamic creation - database-driven routing to user's assigned agent</P>
    <P>The backend coordinates with user-assigned agents through database lookups, routing each user to their specific agent URL while eliminating infrastructure management complexity.</P>
    <HR />

    <H2>Proxy Architecture</H2>

    <H3>Request Forwarding System</H3>
    <P><Strong>Core Function:</Strong> Static proxy forwarding to pre-deployed agents</P>
    <P><Strong>Location:</Strong> <Code>/lib/desktop/static-proxy.ts</Code></P>
    <P><Strong>Pattern:</Strong> URL-based routing with JWT authentication injection</P>

    <H4>Static App Proxy Strategy</H4>
    <P>The proxy implements <Strong>direct URL routing</Strong> to pre-deployed static apps using the unified database service:</P>
    <CodeBlock>{`// Direct URL routing to pre-deployed static apps
const userApp = await staticAppsService.getUserApp(userId)
const targetUrl = \`https://\${userApp.appUrl}\${endpoint}\`

const headers: HeadersInit = {
  ...Object.fromEntries(request.headers),
  'X-User-Id': userId,
  'X-Session-Id': sessionId,
  'Authorization': \`Bearer \${token}\`,
  'duplex': 'half'  // CRITICAL: Enables request body streaming
}

// Uses standardized database service for agent URL lookup
export async function proxyToStaticAgent(request: NextRequest, userId: string, endpoint: string, sessionId: string)`}</CodeBlock>

    <H4>Response Streaming Architecture</H4>
    <P>The system provides <Strong>streaming response handling</Strong> for real-time AI interactions:</P>
    <OL>
      <LI><Strong>Transform Stream:</Strong> Intercepts response chunks for processing</LI>
      <LI><Strong>Message Parsing:</Strong> NDJSON format handling for structured messages</LI>
      <LI><Strong>Token Extraction:</Strong> Real-time usage tracking from stream metadata</LI>
      <LI><Strong>Cache Invalidation:</Strong> File operation detection for frontend updates</LI>
    </OL>
    <HR />

    <H2>Message Processing System</H2>

    <H3>Backend Message Processor</H3>
    <P><Strong>Class:</Strong> <Code>BackendMessageProcessor</Code></P>
    <P><Strong>Location:</Strong> <Code>/lib/backend/BackendMessageProcessor.ts</Code></P>
    <P><Strong>Purpose:</Strong> Real-time analysis of AI tool operations</P>

    <H4>Tool Operation Detection</H4>
    <P>The processor implements <Strong>intelligent file operation detection</Strong>:</P>
    <CodeBlock>{`async processMessage(message: SDKMessage) {
  // Cache tool_use for correlation
  if (message.type === 'assistant' && message.content) {
    for (const item of message.content) {
      if (item.type === 'tool_use') {
        this.toolUseCache.set(item.id, { name: item.name, input: item.input })
      }
    }
  }

  // Detect file operations in tool_result
  if (message.type === 'result') {
    const fileOp = this.detectFileOperation(message.result)
    if (fileOp) {
      return { type: 'file_synced', path: fileOp.path } // Notify frontend
    }
  }
}`}</CodeBlock>

    <H4>Cache Invalidation Strategy</H4>
    <P>When file operations are detected, the system triggers <Strong>selective cache invalidation</Strong> in the frontend, ensuring data consistency without full page refreshes.</P>
    <HR />

    <H2>Token Usage Tracking</H2>

    <H3>Real-Time Token Monitoring</H3>
    <P><Strong>Service:</Strong> <Code>TokenUsageService</Code></P>
    <P><Strong>Location:</Strong> <Code>/app/lib/token-tracking/token-usage-service.ts</Code></P>
    <P><Strong>Pattern:</Strong> Asynchronous usage persistence with retry logic</P>

    <H4>Token Processing Pipeline</H4>
    <P>The system implements <Strong>streaming token extraction</Strong> from AI responses:</P>
    <OL>
      <LI><Strong>Stream Interception:</Strong> Transform stream captures token metadata</LI>
      <LI><Strong>Usage Calculation:</Strong> Cost calculation based on Claude pricing model</LI>
      <LI><Strong>Session Tracking:</Strong> Prevention of duplicate session creation</LI>
      <LI><Strong>Database Persistence:</Strong> Retry logic with exponential backoff</LI>
    </OL>

    <H4>Cost Management Architecture</H4>
    <CodeBlock>{`async function saveTokenUsage(userId: string, tokenData: TokenUsageData) {
  const tokenService = new TokenUsageService(userId)
  await tokenService.processSessionUsage({
    sessionId,
    inputTokens: Number(tokenData.usage.input_tokens),
    outputTokens: Number(tokenData.usage.output_tokens),
    cacheCreationTokens: Number(tokenData.usage.cache_creation_tokens),
    sessionStartedAt: sessionStartTimes.get(sessionId)
  })
}`}</CodeBlock>
    <HR />

    <H2>File Operations & Storage</H2>

    <H3>Storage Service Integration</H3>
    <P><Strong>Service:</Strong> <Code>StorageService</Code></P>
    <P><Strong>Location:</Strong> <Code>/app/lib/storage/storage-service.ts</Code></P>
    <P><Strong>Purpose:</Strong> File system abstraction for AI container operations</P>

    <H4>File System Access Pattern</H4>
    <P>The storage service provides <Strong>abstracted file operations</Strong> through container command execution:</P>
    <UL>
      <LI>File tree listing with metadata parsing</LI>
      <LI>Directory creation and management</LI>
      <LI>File content retrieval and modification</LI>
      <LI>Workspace navigation and organization</LI>
    </UL>

    <H4>Command Execution Architecture</H4>
    <P>File operations execute <Strong>directly on persistent volumes</Strong> through container command interfaces, ensuring data persistence across container restarts.</P>
    <HR />

    <H2>Error Handling & Resilience</H2>

    <H3>Multi-Level Error Recovery</H3>
    <P>The backend implements <Strong>comprehensive error handling</Strong> across all operation layers:</P>

    <H4>Database Operations</H4>
    <UL>
      <LI>Retry logic with exponential backoff</LI>
      <LI>Connection pooling and health checking</LI>
      <LI>Graceful degradation for non-critical operations</LI>
    </UL>

    <H4>Infrastructure Operations</H4>
    <UL>
      <LI>Container creation fallback mechanisms</LI>
      <LI>Machine resume error recovery</LI>
      <LI>Volume attachment validation and retry</LI>
    </UL>

    <H4>Proxy Operations</H4>
    <UL>
      <LI>Connection timeout handling</LI>
      <LI>Response streaming error recovery</LI>
      <LI>Graceful service degradation</LI>
    </UL>

    <H3>Logging & Monitoring</H3>
    <P><Strong>Pattern:</Strong> Structured logging with operation correlation</P>
    <P>All backend operations include <Strong>comprehensive logging</Strong> for observability:</P>
    <CodeBlock>{`console.log(\`[Ephemeral] Machine \${machineId} status: \${status.state}\`)
console.log(\`[Proxy] Routing to ephemeral container: \${machineId}\`)
console.log(\`[TOKEN_SERVICE] Processing session usage for user: \${userId}\`)`}</CodeBlock>
    <HR />

    <H2>Performance Optimizations</H2>

    <H3>Resource Pooling & Caching</H3>

    <H4>Container Instance Caching</H4>
    <UL>
      <LI>In-memory cache for active container metadata</LI>
      <LI>Database-backed persistence for cross-request consistency</LI>
      <LI>Intelligent cache invalidation on container state changes</LI>
    </UL>

    <H4>Global Mutex Management</H4>
    <CodeBlock>{`const globalMutex = globalThis.__machineCreationLock || new Map()`}</CodeBlock>
    <P>Prevents <Strong>race conditions</Strong> during concurrent infrastructure creation requests.</P>

    <H3>Request Processing Optimizations</H3>

    <H4>Streaming Response Architecture</H4>
    <UL>
      <LI>Zero-buffering proxy forwarding for real-time responses</LI>
      <LI>Transform streams for non-blocking message processing</LI>
      <LI>Selective header passthrough for optimal performance</LI>
    </UL>

    <H4>Database Query Optimization</H4>
    <UL>
      <LI>Single-query infrastructure lookups</LI>
      <LI>Efficient upsert operations for token tracking</LI>
      <LI>Connection reuse through singleton service pattern</LI>
    </UL>
    <HR />

    <H2>Security Considerations</H2>

    <H3>Backend Security Model</H3>
    <OL>
      <LI><Strong>Authentication Validation:</Strong> All user-scoped routes validate JWT tokens</LI>
      <LI><Strong>Request Sanitization:</Strong> Input validation and sanitization on all endpoints</LI>
      <LI><Strong>Container Isolation:</Strong> User-specific containers with no cross-user access</LI>
      <LI><Strong>Token Rotation:</Strong> Short-lived ephemeral tokens with automatic expiration</LI>
    </OL>

    <H3>Data Protection Patterns</H3>
    <UL>
      <LI><Strong>No Persistent User Data:</Strong> Files remain only on persistent volumes</LI>
      <LI><Strong>Token Security:</Strong> Ephemeral JWT tokens with 5-minute expiration</LI>
      <LI><Strong>Container Security:</Strong> Isolated execution environments per user</LI>
      <LI><Strong>Database Security:</Strong> Service role authentication with Supabase RLS</LI>
    </UL>
    <HR />

    <H2>Development Guidelines</H2>

    <H3>Backend Code Organization</H3>
    <P><Strong>Structure:</Strong> Domain-based service organization</P>
    <UL>
      <LI><Code>/app/api/</Code>: Next.js API route handlers</LI>
      <LI><Code>/lib/desktop/</Code>: Infrastructure management utilities</LI>
      <LI><Code>/app/lib/</Code>: Backend service implementations</LI>
      <LI><Code>/lib/backend/</Code>: Message processing and coordination</LI>
    </UL>

    <H3>API Design Patterns</H3>
    <OL>
      <LI><Strong>Route Handler Design:</Strong> Consistent error handling and response formatting</LI>
      <LI><Strong>Service Abstraction:</Strong> Clear separation between route logic and business logic</LI>
      <LI><Strong>Database Access:</Strong> Centralized service pattern with retry logic</LI>
      <LI><Strong>Infrastructure Operations:</Strong> Mutex-protected critical sections</LI>
    </OL>
    <HR />

    <H2>Admin Provisioning Infrastructure</H2>

    <H3>Fly.io API Client</H3>
    <P><Strong>Location:</Strong> <Code>/lib/fly/client.ts</Code></P>
    <P><Strong>Purpose:</Strong> Unified client for all Fly.io API operations</P>
    <P>The system uses a <Strong>centralized Fly.io client</Strong> for infrastructure management:</P>
    <CodeBlock>{`export class FlyClient {
  // REST API Methods (api.machines.dev)
  async createApp(appName: string): Promise<FlyResult<AppInfo>>
  async createVolume(appName: string, name: string, region: string, sizeGb: number): Promise<FlyResult<VolumeInfo>>
  async createMachine(appName: string, config: MachineConfig): Promise<FlyResult<MachineInfo>>
  async updateMachine(appName: string, machineId: string, config: MachineConfig): Promise<FlyResult<MachineInfo>>
  async waitForMachineStart(appName: string, machineId: string): Promise<FlyResult>
  async execCommand(appName: string, machineId: string, cmd: string): Promise<FlyResult<ExecResult>>
  async restartMachine(appName: string, machineId: string): Promise<FlyResult>

  // GraphQL API Methods (api.fly.io/graphql)
  async listIpAddresses(appName: string): Promise<FlyResult<IpAddressInfo[]>>
  async allocateSharedIpv4(appName: string): Promise<FlyResult<string>>
  async allocateIpv6(appName: string): Promise<FlyResult<string>>
}`}</CodeBlock>

    <H3>Provisioning Service</H3>
    <P><Strong>Location:</Strong> <Code>/lib/admin/provisioning.ts</Code></P>
    <P><Strong>Purpose:</Strong> Orchestrates the 11-step user provisioning process</P>

    <H4>Idempotent Design</H4>
    <P>Each provisioning step checks for existing resources before creating:</P>
    <CodeBlock>{`// Example: Step 6 - Deploy or update machine
const existingMachine = existingMachines.data?.find(m => m.name === "app");

if (existingMachine) {
  // Machine exists - UPDATE to ensure correct config
  await flyClient.updateMachine(appName, machineId, machineConfig);
  updateStep(6, "success", "Machine updated");
} else {
  // Create new machine
  await flyClient.createMachine(appName, machineConfig);
  updateStep(6, "success", "Machine created");
}`}</CodeBlock>

    <H4>Machine Configuration</H4>
    <P>New machines are created with <Strong>cost-optimized settings</Strong>:</P>
    <CodeBlock>{`services: [{
  autostop: true,    // Stop when idle (Machines API naming)
  autostart: true,   // Wake on request (Machines API naming)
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
}]`}</CodeBlock>

    <H3>Database Service</H3>
    <P><Strong>Location:</Strong> <Code>/lib/admin/database.ts</Code></P>
    <P><Strong>Purpose:</Strong> User instance management with password storage</P>
    <CodeBlock>{`export async function createUserInstance(params: {
  userId: string;
  flyAppName: string;
  flyAppUrl: string;
  password?: string;  // Stored for admin access
}): Promise<{ success: boolean; error?: string }>

export async function resetUserPassword(userId: string): Promise<{
  success: boolean;
  password?: string;
  error?: string;
}>`}</CodeBlock>
  </>
);

// AI Agent Architecture Content
const AIAgentArchitectureContent = () => (
  <>
    <P><Strong>Purpose:</Strong> My Jarvis Agent backend design and implementation on Fly.io</P>
    <P><Strong>Scope:</Strong> Claude Agent SDK integration, Express/Hono server, authentication middleware, and streaming responses</P>
    <P><Strong>Last Updated:</Strong> January 5, 2026</P>
    <HR />

    <H2>My Jarvis Agent Domain Overview</H2>
    <P>The My Jarvis Agent domain implements <Strong>pre-deployed Express/Hono servers</Strong> running on Fly.io as static applications. Each user is assigned to a specific agent via the user_instances database table. Agents provide dedicated AI processing for authenticated users through Claude Agent SDK integration, streaming NDJSON responses, and JWT-based authentication middleware.</P>

    <H3>Core Responsibilities</H3>
    <OL>
      <LI><Strong>Claude Agent SDK Integration:</Strong> Direct integration with Anthropic's Agent SDK for AI processing</LI>
      <LI><Strong>Authentication Middleware:</Strong> JWT token validation and session context management</LI>
      <LI><Strong>Streaming Response Handling:</Strong> NDJSON streaming with real-time AI output</LI>
      <LI><Strong>Automatic Voice Generation:</Strong> Backend-first voice generation for all assistant messages</LI>
      <LI><Strong>Composio Tool Router Integration:</Strong> Dynamic MCP sessions for 500+ app integrations</LI>
      <LI><Strong>File System Operations:</Strong> Direct manipulation of workspace files and directories</LI>
      <LI><Strong>Express/Hono Server:</Strong> HTTP server handling API routes and proxy communication</LI>
    </OL>
    <HR />

    <H2>Agent Server Architecture</H2>

    <H3>Express/Hono Runtime Environment</H3>
    <P><Strong>Base Technology:</Strong> Express server with Hono middleware framework</P>
    <P><Strong>Location:</Strong> <Code>/my-jarvis-agent/lib/claude-webui-server/</Code></P>

    <H4>Server Configuration</H4>
    <P>The agent provides a <Strong>Claude Agent SDK integration</Strong> with authentication middleware:</P>
    <CodeBlock title="Location: /my-jarvis-agent/lib/claude-webui-server/middleware/auth.ts">{`// Authentication middleware for JWT token validation
export const authMiddleware = createMiddleware<AuthContext>(async (c, next) => {
  // Check for JWT token in Authorization header (API calls) or query params
  let token = c.req.query("token");

  if (!token) {
    const authHeader = c.req.header("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
  }

  // Validate JWT and create session context
  const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;

  // Set context variables for downstream handlers
  c.set("userId", payload.userId);
  c.set("sessionId", sessionId);

  return next();
});`}</CodeBlock>

    <H4>Application Layer Architecture</H4>
    <P>The container runs a <Strong>dual-service architecture</Strong>:</P>
    <OL>
      <LI><Strong>Claude WebUI Server:</Strong> Hono-based API server for AI interactions</LI>
      <LI><Strong>Development Environment:</Strong> Complete workspace with persistent volume mounting</LI>
    </OL>
    <CodeBlock>{`# Application structure
WORKDIR /app
COPY lib/claude-webui-server ./lib/claude-webui-server
COPY lib/terminal ./lib/terminal

# Build backend server
RUN npm run build:clean && npm run build:bundle

# Expose ports for API (10000) and terminal WebSocket (3001)
EXPOSE 10000 3001`}</CodeBlock>
    <HR />

    <H2>Claude SDK Integration</H2>

    <H3>Agent SDK Implementation</H3>
    <P><Strong>Core Dependency:</Strong> <Code>@anthropic-ai/claude-agent-sdk@^0.1.42</Code></P>
    <P><Strong>Integration Pattern:</Strong> WebUI server proxy to Claude CLI with streaming responses</P>

    <H4>CLI Validation & Path Detection</H4>
    <P>The system implements <Strong>dynamic Claude CLI detection</Strong> for flexible deployment:</P>
    <P><Strong>Location:</Strong> <Code>/lib/claude-webui-server/cli/validation.ts</Code></P>
    <CodeBlock>{`async function validateClaudeCli(runtime: NodeRuntime, providedPath?: string) {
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
}`}</CodeBlock>

    <H4>Hono Application Architecture</H4>
    <P><Strong>Core Application:</Strong> Hono-based web server with middleware pipeline</P>
    <P><Strong>Location:</Strong> <Code>/lib/claude-webui-server/app.ts</Code></P>
    <P>The application implements a <Strong>comprehensive middleware stack</Strong>:</P>
    <CodeBlock>{`export function createApp(runtime: Runtime, config: AppConfig) {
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
}`}</CodeBlock>
    <HR />

    <H2>Automatic Voice Generation System</H2>

    <H3>Backend-First Voice Architecture</H3>
    <P><Strong>Core Principle:</Strong> The agent ALWAYS generates voice for ALL assistant messages before streaming to frontend.</P>
    <P><Strong>Integration:</Strong> <Code>/lib/claude-webui-server/handlers/chat.ts</Code> lines 280-319</P>
    <CodeBlock>{`// Voice generation happens BEFORE streaming message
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
yield sdkMessage;`}</CodeBlock>

    <H3>Voice Generation Flow</H3>
    <OL>
      <LI><Strong>Claude SDK Response:</Strong> Backend receives complete text from Claude</LI>
      <LI><Strong>Synchronous Voice Generation:</Strong> Backend awaits voice generation (OpenAI TTS)</LI>
      <LI><Strong>Message Enhancement:</Strong> Backend attaches audioUrl to message</LI>
      <LI><Strong>Unified Streaming:</Strong> Frontend receives complete text+voice message</LI>
      <LI><Strong>Automatic Playback:</Strong> VoicePlayer component auto-plays with controls</LI>
    </OL>

    <H3>Key Features</H3>
    <UL>
      <LI><Strong>Backend-First:</Strong> Voice generation never happens in frontend</LI>
      <LI><Strong>Unified Messages:</Strong> Every assistant message includes both text and audioUrl</LI>
      <LI><Strong>Graceful Degradation:</Strong> VoicePlayer handles missing audioUrl without breaking</LI>
      <LI><Strong>Auto-Play Once:</Strong> Intelligent tracking prevents voice replay on re-renders</LI>
    </UL>
    <HR />

    <H2>Composio Tool Router Integration</H2>

    <H3>Dynamic MCP Session Architecture</H3>
    <Section>
      <P><Strong>Current Status:</Strong> BLOCKED - esbuild externalization completely ineffective, Composio still bundled causing crashes</P>
    </Section>
    <P><Strong>Integration Point:</Strong> <Code>/lib/claude-webui-server/executeClaudeCommand()</Code></P>
    <CodeBlock>{`// Create Composio session per chat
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
const response = await claude.query(message, { mcpServers });`}</CodeBlock>

    <H3>Tool Router Benefits</H3>
    <UL>
      <LI><Strong>Dynamic Sessions:</Strong> Ephemeral MCP URLs with automatic lifecycle management</LI>
      <LI><Strong>User Isolation:</Strong> Each user gets isolated Composio entity via Supabase UUID</LI>
      <LI><Strong>500+ Apps:</Strong> Gmail, Calendar, Slack, GitHub, Notion, and more</LI>
      <LI><Strong>OAuth Management:</Strong> Composio handles ALL credential storage and refresh</LI>
    </UL>

    <H3>Bundling Challenge (UNRESOLVED)</H3>
    <P><Strong>Challenge:</Strong> Dynamic require() in Composio dependencies incompatible with esbuild</P>
    <P><Strong>Attempted Solution:</Strong> esbuild-node-externals plugin for automatic externalization</P>
    <P><Strong>Status:</Strong> FAILED - All packages still bundled despite external declarations</P>
    <P><Strong>Evidence:</Strong> Stack trace shows bundled location: <Code>node_modules/composio-core/index.js (file:///app/lib/claude-webui-server/dist/cli/node.js:66021:17)</Code></P>
    <P><Strong>Root Cause:</Strong> esbuild externalization configuration completely ignored</P>
    <P><Strong>Current Impact:</Strong> Backend crashes on startup, Composio integration non-functional</P>
    <HR />

    <H2>Request Processing Pipeline</H2>

    <H3>Authentication & Authorization</H3>
    <P><Strong>Pattern:</Strong> JWT-based machine-specific authentication with user context validation</P>
    <P>The container validates <Strong>ephemeral tokens</Strong> generated by the Next.js backend:</P>
    <CodeBlock>{`// Authentication flow
const token = request.headers.get('Authorization')?.replace('Bearer ', '')
const decoded = jwt.verify(token, process.env.JWT_SECRET)

// Validate machine targeting
if (decoded.machineId !== expectedMachineId) {
  return unauthorizedResponse('Machine mismatch')
}`}</CodeBlock>

    <H3>Chat Request Handling</H3>
    <P><Strong>Core Handler:</Strong> <Code>/handlers/chat.ts</Code></P>
    <P><Strong>Pattern:</Strong> Streaming Claude SDK interaction with real-time token tracking</P>

    <H4>Chat Processing Architecture</H4>
    <P>The chat handler implements <Strong>streaming AI responses</Strong> with comprehensive monitoring:</P>
    <OL>
      <LI><Strong>Request Validation:</Strong> JWT authentication and input sanitization</LI>
      <LI><Strong>Claude CLI Invocation:</Strong> Direct process spawning with streaming output</LI>
      <LI><Strong>Response Processing:</Strong> NDJSON parsing and token extraction</LI>
      <LI><Strong>Stream Forwarding:</Strong> Real-time response delivery to frontend</LI>
    </OL>

    <H4>Token Usage Tracking Integration</H4>
    <P>The system extracts <Strong>real-time token usage</Strong> from Claude SDK responses:</P>
    <CodeBlock>{`// Token extraction from Claude SDK stream
if (streamData.type === 'claude_json' && streamData.data?.usage) {
  const tokenUpdate = {
    type: 'token_update',
    sessionId: request.sessionId,
    usage: streamData.data.usage
  }

  // Stream token data back to Next.js for database persistence
  yield JSON.stringify(tokenUpdate) + '\\n'
}`}</CodeBlock>
    <HR />

    <H2>MCP Tool System</H2>

    <H3>Model Context Protocol Implementation</H3>
    <P><Strong>Integration:</Strong> MCP tools provide extensible AI capabilities through standardized protocol</P>
    <P><Strong>Architecture:</Strong> Tool registry with dynamic capability discovery</P>

    <H4>File System Tools</H4>
    <P>The container provides <Strong>direct file system access</Strong> through MCP tools:</P>
    <UL>
      <LI><Strong>Read/Write Operations:</Strong> Direct file content manipulation</LI>
      <LI><Strong>Directory Navigation:</Strong> File tree traversal and organization</LI>
      <LI><Strong>File Metadata:</Strong> Size, modification time, and permission information</LI>
      <LI><Strong>Search Capabilities:</Strong> Content search across workspace files</LI>
    </UL>

    <H4>Development Environment Tools</H4>
    <P><Strong>Terminal Integration:</Strong> WebSocket-based terminal access for development workflows</P>
    <P><Strong>Location:</Strong> <Code>/lib/terminal/</Code></P>
    <P>The system provides <Strong>full terminal capabilities</Strong> through the container:</P>
    <CodeBlock>{`// Terminal WebSocket handler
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
}))`}</CodeBlock>

    <H4>Voice Generation Tools</H4>
    <P><Strong>Integration:</Strong> Python-based OpenAI TTS integration for voice responses</P>
    <P><Strong>Location:</Strong> <Code>/utils/voiceGenerator.ts</Code></P>
    <P>The container supports <Strong>voice message generation</Strong> through AI tools:</P>
    <CodeBlock>{`# Voice generation workflow
openai_client = OpenAI(api_key=os.environ['OPENAI_API_KEY'])
response = openai_client.audio.speech.create(
    model="tts-1",
    voice="echo",
    input=text_content
)`}</CodeBlock>
    <HR />

    <H2>Persistent Storage Architecture</H2>

    <H3>Volume Mounting Strategy</H3>
    <P><Strong>Pattern:</Strong> Direct volume mounting during machine creation for seamless persistence</P>
    <P><Strong>Mount Point:</Strong> <Code>/home/node</Code> (workspace root)</P>
    <P><Strong>Volume Size:</Strong> Configurable per user (default: persistent across sessions)</P>

    <H4>Workspace Organization</H4>
    <P>The container organizes user workspace with <Strong>standardized directory structure</Strong>:</P>
    <CodeBlock>{`/home/node/                    # Workspace root (volume-mounted)
├── .claude.json              # Claude CLI configuration
├── projects/                 # User project directories
├── .ssh/                     # SSH keys and configuration
└── workspace/                # Active development files`}</CodeBlock>

    <H4>Permission Management</H4>
    <P><Strong>Security Model:</Strong> Container runs as non-root user (<Code>node:1000</Code>) with proper volume permissions</P>
    <CodeBlock title="Location: /scripts/docker-entrypoint.sh">{`# Docker entrypoint permission fixing
if [ -d "/home/node" ] && [ "$(stat -c '%u' /home/node)" = "0" ]; then
    chown -R node:node /home/node
fi

# Drop privileges and execute as node user
exec gosu node "$@"`}</CodeBlock>
    <HR />

    <H2>Development Environment Features</H2>

    <H3>Complete Development Stack</H3>
    <P>The container provides <Strong>full development capabilities</Strong> including:</P>

    <H4>Language Support</H4>
    <UL>
      <LI><Strong>Node.js 20:</Strong> Modern JavaScript/TypeScript runtime</LI>
      <LI><Strong>Python 3:</Strong> Data processing and AI tool integration</LI>
      <LI><Strong>Build Tools:</Strong> gcc, make, development headers for native compilation</LI>
    </UL>

    <H4>Development Tools</H4>
    <UL>
      <LI><Strong>Git:</Strong> Version control with SSH key support</LI>
      <LI><Strong>Terminal Access:</Strong> Full bash shell through WebSocket</LI>
      <LI><Strong>Package Managers:</Strong> npm, pip3 for dependency management</LI>
      <LI><Strong>Claude CLI:</Strong> Direct access to Claude Code for development workflows</LI>
    </UL>

    <H3>SSH Access & Remote Development</H3>
    <P><Strong>Fly.io Integration:</Strong> Native SSH access through <Code>fly ssh</Code> for direct container access</P>
    <P><Strong>Use Case:</Strong> Manual setup, debugging, and advanced configuration</P>
    <CodeBlock>{`# Direct SSH access to user container
fly ssh console -a my-jarvis-runtime -s {machine-id}

# Automatic environment setup in SSH sessions
source /etc/profile.d/node-env.sh
cd /home/node`}</CodeBlock>
    <HR />

    <H2>Container Lifecycle Management</H2>

    <H3>Auto-Stop & Resume Architecture</H3>
    <P><Strong>Pattern:</Strong> Automatic container suspension after inactivity with resume-on-demand</P>

    <H4>Keepalive Monitoring</H4>
    <P><Strong>Location:</Strong> <Code>/middleware/keepalive.ts</Code></P>
    <P>The system tracks <Strong>user activity</Strong> to optimize resource usage:</P>
    <CodeBlock>{`let lastActivityTime = Date.now()

export const keepaliveMiddleware: MiddlewareHandler = async (c, next) => {
  lastActivityTime = Date.now()
  await next()

  // Activity recorded - extends container lifetime
  c.header('X-Last-Activity', lastActivityTime.toString())
}`}</CodeBlock>

    <H4>Container State Management</H4>
    <P>The container coordinates with Fly.io for <Strong>intelligent lifecycle management</Strong>:</P>
    <OL>
      <LI><Strong>Active State:</Strong> Processing requests with full resource allocation</LI>
      <LI><Strong>Idle Detection:</Strong> 5-minute inactivity threshold</LI>
      <LI><Strong>Auto-Stop:</Strong> Graceful shutdown preserving all state to volume</LI>
      <LI><Strong>Resume-on-Demand:</Strong> Instant restart when new requests arrive</LI>
    </OL>
    <HR />

    <H2>Performance Optimizations</H2>

    <H3>Resource Management</H3>

    <H4>Memory Allocation</H4>
    <UL>
      <LI><Strong>Container Limit:</Strong> 2GB for Claude SDK and development tools</LI>
      <LI><Strong>Garbage Collection:</Strong> Optimized Node.js heap management</LI>
      <LI><Strong>Process Management:</Strong> Efficient subprocess handling for tool execution</LI>
    </UL>

    <H4>Startup Optimization</H4>
    <UL>
      <LI><Strong>Dependency Caching:</Strong> Pre-built images with all dependencies installed</LI>
      <LI><Strong>Configuration Patching:</Strong> Background Claude CLI configuration setup</LI>
      <LI><Strong>Volume Prewarming:</Strong> Persistent storage ready on container start</LI>
    </UL>

    <H3>AI Processing Efficiency</H3>

    <H4>Claude SDK Optimization</H4>
    <UL>
      <LI><Strong>Streaming Responses:</Strong> Zero-buffering response forwarding</LI>
      <LI><Strong>Connection Reuse:</Strong> Persistent connections to Claude API</LI>
      <LI><Strong>Token Tracking:</Strong> Real-time usage monitoring without blocking</LI>
    </UL>

    <H4>Tool Execution Optimization</H4>
    <UL>
      <LI><Strong>Process Pooling:</Strong> Reuse of common tool processes</LI>
      <LI><Strong>File System Caching:</Strong> Intelligent directory traversal caching</LI>
      <LI><Strong>Response Compression:</Strong> Efficient large file handling</LI>
    </UL>
    <HR />

    <H2>Security & Isolation</H2>

    <H3>Container Security Model</H3>

    <H4>User Isolation</H4>
    <OL>
      <LI><Strong>Process Isolation:</Strong> Each user gets dedicated container instance</LI>
      <LI><Strong>File System Isolation:</Strong> Volume-based separation between users</LI>
      <LI><Strong>Network Isolation:</Strong> Container-level networking with Fly.io security</LI>
      <LI><Strong>Resource Limits:</Strong> CPU and memory quotas per container</LI>
    </OL>

    <H4>Authentication Security</H4>
    <UL>
      <LI><Strong>JWT Validation:</Strong> Machine-specific token verification</LI>
      <LI><Strong>Request Sanitization:</Strong> Input validation for all file operations</LI>
      <LI><Strong>Environment Protection:</Strong> Secure environment variable handling</LI>
    </UL>

    <H3>Data Security Patterns</H3>

    <H4>Volume Security</H4>
    <UL>
      <LI><Strong>Encryption at Rest:</Strong> Fly.io volume encryption for persistent data</LI>
      <LI><Strong>Access Control:</Strong> Container-level file permissions</LI>
      <LI><Strong>Backup Strategy:</Strong> Volume snapshots for data protection</LI>
    </UL>
    <HR />

    <H2>Static Apps Deployment Architecture</H2>

    <H3>STATIC APPS ARCHITECTURE</H3>
    <P><Strong>FUNDAMENTAL PRINCIPLE:</Strong> User-specific pre-deployed agents serve authenticated users via database-driven proxy routing.</P>

    <H3>Automated User Provisioning</H3>
    <P>New user agents are created automatically via the <Strong>Admin Provisioning System</Strong>:</P>
    <CodeBlock>{`┌─────────────────────────────────────────────────────────────────┐
│                  PRODUCTION IMAGE ARCHITECTURE                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────┐     Deploy when ready     ┌────────────────┐
│  │  my-jarvis-dev   │ ─────────────────────────▶│ my-jarvis-prod │
│  │                  │                            │                │
│  │  • GitHub linked │                            │ • Stable image │
│  │  • Constantly    │                            │ • Version tag  │
│  │    updated       │                            │ • Release      │
│  │  • For testing   │                            │   checkpoint   │
│  └──────────────────┘                            └───────┬────────┘
│                                                          │
│                                  Provisioning creates    │
│                                  from prod image         │
│                                                          ▼
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  │ my-jarvis-erez   │  │ my-jarvis-yaron  │  │ my-jarvis-alon   │
│  │ (from prod v1.0) │  │ (from prod v1.0) │  │ (from prod v1.0) │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘
│                                                                 │
└─────────────────────────────────────────────────────────────────┘`}</CodeBlock>

    <H4>Machine Configuration via Machines API</H4>
    <P>User machines are created with <Strong>optimized service configuration</Strong>:</P>
    <CodeBlock title="From /lib/admin/provisioning.ts">{`services: [{
  ports: [
    { port: 443, handlers: ["tls", "http"] },
    { port: 80, handlers: ["http"] }
  ],
  protocol: "tcp",
  internal_port: 10000,
  autostop: true,    // Cost optimization: stop when idle (Machines API naming)
  autostart: true,   // Resume on incoming request (Machines API naming)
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
}]`}</CodeBlock>

    <H4>Key Differences: fly deploy vs Machines API</H4>
    <Table>
      <thead>
        <tr>
          <TH>Aspect</TH>
          <TH>fly deploy (dev)</TH>
          <TH>Machines API (provisioning)</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>Config source</TD><TD>fly.toml file</TD><TD>JSON in API request</TD></tr>
        <tr><TD>Use case</TD><TD>Manual deployment</TD><TD>Automated provisioning</TD></tr>
        <tr><TD>Settings</TD><TD>Read from file</TD><TD>Must be explicit in code</TD></tr>
        <tr><TD>IP allocation</TD><TD>Automatic</TD><TD>Requires GraphQL API call</TD></tr>
      </tbody>
    </Table>

    <H4>Static Apps Deployment Model</H4>
    <UL>
      <LI><Strong>User-Specific Agents:</Strong> Each user assigned to a pre-deployed Fly.io agent via database lookup</LI>
      <LI><Strong>User Authentication:</Strong> JWT-based routing via Next.js proxy to user's assigned agent</LI>
      <LI><Strong>Database-Driven Routing:</Strong> Each user routes to their specific agent URL from user_instances table</LI>
      <LI><Strong>No Dynamic Infrastructure:</Strong> No machine creation or destruction needed - only database lookups</LI>
    </UL>
  </>
);

// Vibe Kanban Architecture Content
const VibeKanbanArchitectureContent = () => (
  <>
    <OL>
      <LI>Full-stack Rust backend (Axum) + TypeScript/React frontend (Vite)</LI>
      <LI>SQLite database with SQLx for persistence (projects, tasks, sessions, execution logs)</LI>
      <LI>REST API at <Code>localhost:3100</Code> with undocumented <Code>/api/sessions/{'{id}'}/follow-up</Code> endpoint</LI>
      <LI>MCP Server exposes tools for external LLM integration (list_tasks, create_task, etc.)</LI>
      <LI>Git worktrees for isolated agent execution - each task gets its own branch</LI>
    </OL>
    <HR />

    <H2>Repository Location</H2>
    <P><Strong>Fork:</Strong> https://github.com/erezgit/vibe-kanban</P>
    <P><Strong>Local:</Strong> <Code>/Users/erezfern/Workspace/my-jarvis/spaces/my-jarvis-desktop/projects/vibe-kanban</Code></P>
    <P><Strong>Upstream:</Strong> https://github.com/BloopAI/vibe-kanban</P>
    <HR />

    <H2>Project Structure</H2>
    <CodeBlock>{`vibe-kanban/
├── crates/                    # Rust backend (51.7% of codebase)
│   ├── server/               # Main HTTP server (Axum)
│   │   ├── src/
│   │   │   ├── main.rs       # Entry point
│   │   │   ├── routes/       # API endpoints
│   │   │   │   ├── sessions/ # Session management + follow-up API
│   │   │   │   ├── task_attempts/
│   │   │   │   └── ...
│   │   │   ├── mcp/          # MCP server implementation
│   │   │   └── middleware/
│   │   └── bin/              # Binaries (type generation)
│   ├── db/                   # SQLx models + migrations
│   │   ├── src/models/       # Data models (session, workspace, task, etc.)
│   │   └── migrations/       # SQL migrations
│   ├── executors/            # Agent executors (Claude, Codex, Gemini, etc.)
│   │   └── src/
│   │       ├── executors/    # Per-agent implementations
│   │       └── actions/      # Execution actions (follow-up, initial request)
│   ├── services/             # Business logic services
│   ├── utils/                # Shared utilities
│   ├── deployment/           # Deployment logic
│   ├── local-deployment/     # Local container management
│   ├── remote/               # Remote deployment
│   └── review/               # Code review service
├── frontend/                 # React + TypeScript (45.4% of codebase)
│   └── src/
│       ├── components/       # UI components
│       ├── pages/            # Page components
│       │   └── settings/     # Settings including notifications
│       ├── hooks/            # React hooks
│       ├── contexts/         # React contexts
│       ├── stores/           # State management
│       └── types/            # TypeScript types
├── shared/                   # Generated types (Rust → TypeScript via ts-rs)
├── remote-frontend/          # Remote deployment UI
├── npx-cli/                  # npm package wrapper
├── docs/                     # Documentation
└── scripts/                  # Build/dev scripts`}</CodeBlock>
    <HR />

    <H2>Key Technologies</H2>
    <Table>
      <thead>
        <tr>
          <TH>Layer</TH>
          <TH>Technology</TH>
          <TH>Purpose</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>Backend</TD><TD>Rust + Axum</TD><TD>HTTP server, API routes</TD></tr>
        <tr><TD>Database</TD><TD>SQLite + SQLx</TD><TD>Persistence, migrations</TD></tr>
        <tr><TD>Frontend</TD><TD>React + TypeScript + Vite</TD><TD>Web UI</TD></tr>
        <tr><TD>Styling</TD><TD>Tailwind CSS</TD><TD>UI styling</TD></tr>
        <tr><TD>Types</TD><TD>ts-rs</TD><TD>Rust → TypeScript type generation</TD></tr>
        <tr><TD>Package</TD><TD>npm (npx)</TD><TD>Distribution via npx vibe-kanban</TD></tr>
      </tbody>
    </Table>
    <HR />

    <H2>REST API Endpoints (Key for Our Integration)</H2>

    <H3>Documented (via MCP)</H3>
    <Table>
      <thead>
        <tr>
          <TH>Endpoint</TH>
          <TH>Method</TH>
          <TH>Description</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD><Code>/api/projects</Code></TD><TD>GET</TD><TD>List all projects</TD></tr>
        <tr><TD><Code>/api/tasks</Code></TD><TD>GET/POST</TD><TD>List/create tasks</TD></tr>
        <tr><TD><Code>/api/tasks/{'{id}'}</Code></TD><TD>GET/PUT/DELETE</TD><TD>Task CRUD</TD></tr>
        <tr><TD><Code>/api/workspaces</Code></TD><TD>POST</TD><TD>Create workspace for task</TD></tr>
      </tbody>
    </Table>

    <H3>Undocumented (Internal - We Discovered)</H3>
    <Table>
      <thead>
        <tr>
          <TH>Endpoint</TH>
          <TH>Method</TH>
          <TH>Description</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD><Code>/api/sessions/{'{id}'}/follow-up</Code></TD><TD>POST</TD><TD><Strong>Send message to running agent</Strong></TD></tr>
        <tr><TD><Code>/api/sessions/{'{id}'}/queue</Code></TD><TD>GET/POST/DELETE</TD><TD>Message queue management</TD></tr>
        <tr><TD><Code>/api/execution-processes/{'{id}'}/raw-logs/ws</Code></TD><TD>WS</TD><TD>WebSocket for raw logs</TD></tr>
        <tr><TD><Code>/api/execution-processes/{'{id}'}/normalized-logs/ws</Code></TD><TD>WS</TD><TD>WebSocket for normalized logs</TD></tr>
      </tbody>
    </Table>

    <H3>Follow-Up API (Critical for Orchestration)</H3>
    <P><Strong>Endpoint:</Strong> <Code>POST /api/sessions/{'{session_id}'}/follow-up</Code></P>
    <P><Strong>Request:</Strong></P>
    <CodeBlock>{`{
  "prompt": "Your message to the agent",
  "variant": "optional-executor-variant",
  "retry_process_id": "optional-uuid-to-retry-from",
  "force_when_dirty": false,
  "perform_git_reset": true
}`}</CodeBlock>
    <P><Strong>Response:</Strong></P>
    <CodeBlock>{`{
  "success": true,
  "data": {
    "id": "execution-process-uuid",
    "session_id": "session-uuid",
    "status": "running",
    ...
  }
}`}</CodeBlock>
    <P><Strong>Source:</Strong> <Code>crates/server/src/routes/sessions/mod.rs:100-251</Code></P>
    <HR />

    <H2>Database Schema (SQLite)</H2>
    <P><Strong>Location:</Strong> <Code>~/Library/Application Support/ai.bloop.vibe-kanban/db.sqlite</Code></P>

    <H3>Key Tables</H3>
    <Table>
      <thead>
        <tr>
          <TH>Table</TH>
          <TH>Purpose</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD><Code>projects</Code></TD><TD>Project metadata</TD></tr>
        <tr><TD><Code>tasks</Code></TD><TD>Task definitions</TD></tr>
        <tr><TD><Code>workspaces</Code></TD><TD>Git worktree associations</TD></tr>
        <tr><TD><Code>sessions</Code></TD><TD>Agent sessions (tied to workspaces)</TD></tr>
        <tr><TD><Code>execution_processes</Code></TD><TD>Individual execution runs</TD></tr>
        <tr><TD><Code>execution_process_logs</Code></TD><TD>JSONL conversation logs</TD></tr>
        <tr><TD><Code>coding_agent_turns</Code></TD><TD>Summarized agent turns</TD></tr>
        <tr><TD><Code>scratches</Code></TD><TD>Draft messages, follow-up drafts</TD></tr>
      </tbody>
    </Table>

    <H3>Getting Session ID from Task</H3>
    <CodeBlock>{`SELECT lower(printf('%s-%s-%s-%s-%s',
  substr(hex(s.id),1,8),
  substr(hex(s.id),9,4),
  substr(hex(s.id),13,4),
  substr(hex(s.id),17,4),
  substr(hex(s.id),21,12)
))
FROM sessions s
JOIN workspaces w ON s.workspace_id = w.id
WHERE w.task_id = X'TASK_ID_HEX'
ORDER BY s.created_at DESC LIMIT 1;`}</CodeBlock>
    <HR />

    <H2>Notification System (Current State)</H2>

    <H3>What Exists</H3>
    <Table>
      <thead>
        <tr>
          <TH>Feature</TH>
          <TH>Location</TH>
          <TH>How It Works</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>Sound notifications</TD><TD><Code>frontend/src/pages/settings/GeneralSettings.tsx</Code></TD><TD>Browser plays audio file when task completes</TD></tr>
        <tr><TD>Push notifications</TD><TD>Same file</TD><TD>Browser Notification API</TD></tr>
      </tbody>
    </Table>

    <H3>What Doesn't Exist (Yet)</H3>
    <UL>
      <LI><Strong>No cross-session messaging</Strong> - agents can't notify each other</LI>
      <LI><Strong>No webhook callbacks</Strong> - no external notification on completion</LI>
      <LI><Strong>No script execution hook</Strong> - can't run arbitrary script on notification</LI>
    </UL>

    <H3>Relevant PRs (Not Merged)</H3>
    <Table>
      <thead>
        <tr>
          <TH>PR</TH>
          <TH>Feature</TH>
          <TH>Status</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>#1716</TD><TD>Browser notifications + <Strong>script execution</Strong></TD><TD>Open</TD></tr>
        <tr><TD>#1109</TD><TD>Webhook notifications (Slack, Discord, etc.)</TD><TD>Draft</TD></tr>
        <tr><TD>#1642</TD><TD>ntfy push notifications</TD><TD>Open</TD></tr>
      </tbody>
    </Table>
    <HR />

    <H2>Agent Executors</H2>
    <P>Each agent type has its own executor in <Code>crates/executors/src/executors/</Code>:</P>
    <Table>
      <thead>
        <tr>
          <TH>Agent</TH>
          <TH>File</TH>
          <TH>Notes</TH>
        </tr>
      </thead>
      <tbody>
        <tr><TD>Claude Code</TD><TD><Code>claude.rs</Code></TD><TD>Primary executor</TD></tr>
        <tr><TD>OpenAI Codex</TD><TD><Code>codex.rs</Code> + <Code>codex/</Code></TD><TD>Multi-file implementation</TD></tr>
        <tr><TD>Gemini CLI</TD><TD><Code>gemini.rs</Code></TD><TD>Google's agent</TD></tr>
        <tr><TD>Cursor Agent</TD><TD><Code>cursor.rs</Code></TD><TD>Cursor IDE agent</TD></tr>
        <tr><TD>Amp</TD><TD><Code>amp.rs</Code></TD><TD>Sourcegraph agent</TD></tr>
        <tr><TD>Copilot</TD><TD><Code>copilot.rs</Code></TD><TD>GitHub Copilot</TD></tr>
        <tr><TD>OpenCode</TD><TD><Code>opencode.rs</Code></TD><TD>Open source agent</TD></tr>
        <tr><TD>Qwen Code</TD><TD><Code>qwen.rs</Code></TD><TD>Alibaba's agent</TD></tr>
        <tr><TD>Droid</TD><TD><Code>droid.rs</Code></TD><TD>Factory Droid agent</TD></tr>
      </tbody>
    </Table>

    <H3>Follow-Up Execution</H3>
    <P><Strong>File:</Strong> <Code>crates/executors/src/actions/coding_agent_follow_up.rs</Code></P>
    <P>When a follow-up message is sent:</P>
    <OL>
      <LI>Load executor profile from previous execution</LI>
      <LI>Get agent session ID from last coding agent turn</LI>
      <LI>Spawn follow-up process with prompt + session context</LI>
      <LI>Agent maintains conversation history</LI>
    </OL>
    <HR />

    <H2>Building & Running</H2>

    <H3>Development</H3>
    <CodeBlock>{`# Install dependencies
pnpm install

# Run dev (frontend + backend)
pnpm run dev

# Backend only (watch mode)
pnpm run backend:dev:watch

# Frontend only
pnpm run frontend:dev

# Type generation (Rust → TypeScript)
pnpm run generate-types`}</CodeBlock>

    <H3>Production Build</H3>
    <CodeBlock>{`# Build npx package
pnpm run build:npx

# Package for npm
cd npx-cli && pnpm pack`}</CodeBlock>

    <H3>Running Our Fork</H3>
    <CodeBlock>{`cd /Users/erezfern/Workspace/my-jarvis/spaces/my-jarvis-desktop/projects/vibe-kanban

# Option 1: Dev mode
pnpm run dev

# Option 2: Build and run
cargo build --release
./target/release/vibe-kanban`}</CodeBlock>
    <HR />

    <H2>Potential Modification Points</H2>

    <H3>Adding Notification Script Hook (Like PR #1716)</H3>
    <OL>
      <LI><Strong>Config:</Strong> Add <Code>notification_script</Code> field to config schema
        <UL>
          <LI><Code>crates/server/src/</Code> - Rust types</LI>
          <LI><Code>shared/types.ts</Code> - TypeScript types (auto-generated)</LI>
        </UL>
      </LI>
      <LI><Strong>Frontend:</Strong> Add UI in <Code>frontend/src/pages/settings/GeneralSettings.tsx</Code>
        <UL>
          <LI>Text input for script path</LI>
          <LI>Environment variables display</LI>
        </UL>
      </LI>
      <LI><Strong>Backend:</Strong> Add script execution in notification trigger
        <UL>
          <LI>Find where notifications are triggered (task completion events)</LI>
          <LI>Execute script with VK_ environment variables</LI>
        </UL>
      </LI>
    </OL>

    <H3>Adding Cross-Session Messaging</H3>
    <OL>
      <LI><Strong>New MCP Tool:</Strong> <Code>send_session_message</Code>
        <UL>
          <LI>Add to <Code>crates/server/src/mcp/</Code></LI>
          <LI>Register in tool list</LI>
        </UL>
      </LI>
      <LI><Strong>Event Subscription:</Strong> Allow sessions to subscribe to task events
        <UL>
          <LI>Add event bus or pub/sub in <Code>crates/services/</Code></LI>
          <LI>Trigger on task status changes</LI>
        </UL>
      </LI>
    </OL>
    <HR />

    <H2>Integration with My Jarvis</H2>

    <H3>Current Usage</H3>
    <P>We use Vibe Kanban as an orchestration layer:</P>
    <OL>
      <LI><Strong>MCP Tools</Strong> - Create tasks, start agents via Claude Code MCP</LI>
      <LI><Strong>REST API</Strong> - Send follow-up messages to guide agents</LI>
      <LI><Strong>SQLite</Strong> - Read agent outputs directly from database</LI>
    </OL>

    <H3>Future Enhancement (With Fork)</H3>
    <P>Add notification hook that calls Jarvis when agents complete:</P>
    <CodeBlock>{`# Notification script (config.json)
{
  "notification_script": "/path/to/notify-jarvis.sh"
}

# Script receives environment variables:
# VK_TASK_ID, VK_TASK_TITLE, VK_STATUS, VK_PROJECT_NAME`}</CodeBlock>
    <P>Script could:</P>
    <CodeBlock>{`#!/bin/bash
curl -X POST "http://localhost:3100/api/sessions/$JARVIS_SESSION_ID/follow-up" \\
  -H "Content-Type: application/json" \\
  -d "{\\"prompt\\": \\"Agent $VK_TASK_TITLE completed with status $VK_STATUS\\"}"`}</CodeBlock>
    <HR />

    <H2>Commands Reference</H2>
    <CodeBlock>{`# Sync with upstream
git fetch upstream
git merge upstream/main

# Check what changed
git diff upstream/main

# Create feature branch
git checkout -b feature/notification-hook

# Build and test
cargo test --workspace
pnpm run check`}</CodeBlock>
    <HR />
    <P><em>Document created: January 11, 2026</em></P>
    <P><em>Vibe Kanban version: v0.0.148</em></P>
  </>
);

const architectureDocs: ArchitectureDoc[] = [
  {
    id: "01-system-overview",
    title: "System Overview",
    description: "Architectural mental model and system design philosophy. Single responsibility architecture with persistent storage as truth.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    tags: ["Core", "Overview"],
    content: <SystemOverviewContent />,
  },
  {
    id: "02-frontend-architecture",
    title: "Frontend Architecture",
    description: "Next.js frontend domain design - responsive layouts, component organization, state management with React 19 and TailwindCSS.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    tags: ["Frontend", "React"],
    content: <FrontendArchitectureContent />,
  },
  {
    id: "03-backend-architecture",
    title: "Backend Architecture",
    description: "Next.js API routes and infrastructure - Static Apps proxy layer, authentication, streaming proxy, and token tracking.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    tags: ["Backend", "API"],
    content: <BackendArchitectureContent />,
  },
  {
    id: "04-ai-agent-architecture",
    title: "AI Agent Architecture",
    description: "My Jarvis Agent backend on Fly.io - Claude Agent SDK integration, Express/Hono server, JWT auth, and Composio MCP router.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    tags: ["AI", "Agent", "Backend"],
    content: <AIAgentArchitectureContent />,
  },
  {
    id: "05-vibe-kanban-architecture",
    title: "Vibe Kanban Architecture",
    description: "Agent orchestration system - Rust backend with SQLite, MCP server integration, git worktrees for isolated execution, follow-up API.",
    lastUpdated: "Jan 11, 2026",
    status: "Current",
    tags: ["Orchestration", "Rust"],
    content: <VibeKanbanArchitectureContent />,
  },
];

export default function ArchitecturePage() {
  const [selectedDoc, setSelectedDoc] = useState<ArchitectureDoc>(architectureDocs[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Current":
        return "bg-[#1a3b1a] text-[#3fb950]";
      case "Draft":
        return "bg-[#3b3b00] text-[#d29922]";
      case "Review":
        return "bg-[#3b1a3b] text-[#a371f7]";
      default:
        return "bg-[#333] text-[#8b949e]";
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Fixed Header */}
      <div className="flex-shrink-0 flex justify-between items-center px-5 py-4 border-b border-[#333] bg-[#161616]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Architecture</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Master-Detail Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Document List (1/3 width) */}
        <div className="w-1/3 border-r border-[#333] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {architectureDocs.map((doc, index) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`p-4 cursor-pointer transition-colors flex items-center gap-3 ${
                  selectedDoc.id === doc.id
                    ? "bg-[#252525]"
                    : "hover:bg-[#1e1e1e]"
                } ${index < architectureDocs.length - 1 ? "border-b border-[#333]" : ""}`}
              >
                <FileText className={`w-5 h-5 flex-shrink-0 ${
                  selectedDoc.id === doc.id ? "text-[#58a6ff]" : "text-[#6e7681]"
                }`} />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-[#e6edf3]">
                    #{doc.id.split("-")[0]} {doc.title}
                  </h3>
                  <span className={`inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(doc.status)}`}>
                    {doc.tags[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Document Content (2/3 width) */}
        <div className="w-2/3 flex flex-col overflow-hidden">
          {/* Document Header */}
          <div className="flex-shrink-0 px-6 py-4 border-b border-[#333] bg-[#1a1a1a]">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#e6edf3]">{selectedDoc.title}</h2>
                <p className="text-sm text-[#7d8590] mt-1">{selectedDoc.description}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${getStatusColor(selectedDoc.status)}`}>
                {selectedDoc.status}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-[#6e7681]">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Updated {selectedDoc.lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1">
                <Book className="w-3 h-3" />
                <span>{selectedDoc.id}.md</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag className="w-3 h-3" />
                <div className="flex gap-1">
                  {selectedDoc.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 bg-[#333] rounded text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Document Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {selectedDoc.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
