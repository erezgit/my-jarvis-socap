// Implementation phases - UPDATED Jan 17, 2026 based on architecture discussion
// Key insight: My Jarvis is NOT Lovable/Bolt. It's a personal dashboard Jarvis controls.

export const roadmapPhases = [
  {
    phase: "Phase 0",
    title: "Local Development Setup",
    duration: "Day 1-2",
    status: "current",
    tasks: [
      "Clone VK repository, understand codebase structure",
      "Set up local dev environment (Rust, Node, SQLite)",
      "Run VK locally, verify agents work end-to-end",
      "Study VK database schema: projects → tasks → workspaces → sessions",
      "Identify key files: container.rs, workspace_manager.rs, claude.rs",
    ],
    deliverable: "Working local VK environment with full understanding of code flow",
    dependencies: [],
    keyFiles: ["crates/local-deployment/src/container.rs", "crates/services/src/services/workspace_manager.rs"],
    keyInsight: "Understand VK's architecture before modifying. Local iteration is faster than deploying broken code.",
    color: "#6e7681",
  },
  {
    phase: "Phase 1",
    title: "Fork & Deploy Base",
    duration: "Day 3-5",
    status: "next",
    tasks: [
      "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)",
      "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app",
      "Extract VK crates/ into my-jarvis-agent-vk for independent deployment",
      "Deploy my-jarvis-web-vk to Vercel (static hosting)",
      "Deploy my-jarvis-agent-vk to Fly.io (single test instance)",
      "Configure CORS and WebSocket connection between Vercel → Fly",
      "Verify: React on Vercel can connect to Rust on Fly.io",
    ],
    deliverable: "Vanilla VK split into React (Vercel) + Rust (Fly.io), working together",
    dependencies: ["Phase 0"],
    keyFiles: ["my-jarvis-web-vk/vite.config.ts", "my-jarvis-agent-vk/fly.toml", "vercel.json"],
    keyInsight: "Prove the split architecture works with vanilla VK before adding any customizations.",
    repositories: {
      frontend: "https://github.com/erezgit/my-jarvis-web-vk",
      backend: "https://github.com/erezgit/my-jarvis-agent-vk",
      note: "Later: retire my-jarvis-web and my-jarvis-agent, rename these to take their place",
    },
    color: "#58a6ff",
  },
  {
    phase: "Phase 2",
    title: "Add Auth to VK React App",
    duration: "Week 1",
    status: "planned",
    tasks: [
      "Copy login/signup pages from my-jarvis-web into VK frontend",
      "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars",
      "Create useAuth hook that returns user + flyAppUrl",
      "Add auth guard to App.tsx - show login if no session",
      "Create Supabase edge function to lookup user_instances → fly_app_url",
      "Test: login → get fly_app_url → connect to Fly backend",
    ],
    deliverable: "VK React app has login page, authenticated users connect to their Fly backend",
    dependencies: ["Phase 1"],
    keyFiles: ["lib/supabase.ts", "hooks/useAuth.ts", "App.tsx"],
    keyInsight: "Copy from my-jarvis-web, adapt to Vite. No new auth logic needed.",
    color: "#3fb950",
  },
  {
    phase: "Phase 3",
    title: "Direct React-to-Fly Connection",
    duration: "Week 2",
    status: "planned",
    tasks: [
      "Modify VK API client to use dynamic fly_app_url instead of static env var",
      "Update WebSocket connection to use fly_app_url directly",
      "Add JWT token to all API requests (Authorization: Bearer header)",
      "Create ApiProvider context that wraps workspace with fly_app_url",
      "Test: all API calls go directly to user's Fly backend, no proxy",
      "Verify WebSocket streaming works with direct connection",
    ],
    deliverable: "React app connects directly to Fly backend, no Vercel proxy needed",
    dependencies: ["Phase 2"],
    keyComponents: ["ApiProvider", "useApiConfig", "WebSocketClient"],
    keyInsight: "VK already has API client - just make baseUrl dynamic from auth state",
    color: "#a78bfa",
  },
  {
    phase: "Phase 4",
    title: "Chat UI & History Navigation",
    duration: "Week 3",
    status: "planned",
    tasks: [
      "Add two-panel layout: My Jarvis App iframe (left) + Chat/History panel (right)",
      "Add three navigation buttons: Chat | History | Plus (new conversation)",
      "Convert Kanban board view to History list (single column of conversation cards)",
      "Clicking a History card switches to Chat view showing that conversation",
      "Plus button creates new conversation, moves current to history",
      "Jarvis chat always works on main branch (Direct Mode, no worktrees)",
    ],
    deliverable: "Two-panel layout with Chat/History navigation and iframe preview",
    dependencies: ["Phase 3"],
    keyComponents: ["PreviewIframe", "ChatView", "HistoryList", "NavigationButtons"],
    keyInsight: "VK chat IS the Jarvis chat. Kanban board becomes History list. Same data, different views.",
    uiLayout: `
┌─────────────────────────────────────────────────────────────┐
│  [Chat] [History] [+]                                       │
├──────────────────────────┬──────────────────────────────────┤
│                          │                                  │
│   My Jarvis App          │   Chat View (default)            │
│   (iframe)               │   - Current Jarvis conversation  │
│                          │   - Always on main branch        │
│                          │                                  │
│                          │   OR                             │
│                          │                                  │
│                          │   History View                   │
│                          │   - Single column list of cards  │
│                          │   - Click card → switch to Chat  │
│                          │                                  │
└──────────────────────────┴──────────────────────────────────┘`,
    color: "#f0883e",
  },
  {
    phase: "Phase 5",
    title: "Vite Dev Server Integration",
    duration: "Week 4",
    status: "planned",
    tasks: [
      "Add Vite dev server to Fly machine startup script",
      "Configure fly.toml to expose port 3000 (Vite) AND port 3100 (VK agent)",
      "Set up My Jarvis App template on persistent volume (/app/)",
      "Create iframe component that loads user's Vite URL (user123.fly.dev:3000)",
      "Test: Agent writes file → Vite HMR → iframe updates in <100ms",
      "Handle machine wake: ensure both processes start together",
    ],
    deliverable: "Vite dev server running alongside VK agent, HMR working in iframe",
    dependencies: ["Phase 4"],
    keyFiles: ["fly.toml", "start.sh", "app/vite.config.ts"],
    keyInsight: "Two WebSockets: VK WebSocket for chat/agent, Vite WebSocket for HMR. Both independent.",
    codeExample: `# fly.toml
[[services]]
  internal_port = 3100  # VK Agent
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

[[services]]
  internal_port = 3000  # Vite Dev Server
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 3000`,
    color: "#f59e0b",
  },
  {
    phase: "Phase 6",
    title: "Agent → App Write Flow",
    duration: "Week 5",
    status: "planned",
    tasks: [
      "Define conventions: Jarvis writes to /app/src/ for UI updates",
      "Create standard component templates Jarvis knows how to update",
      "Implement 'show research results' → agent writes to /app/src/pages/research.tsx",
      "Implement 'create ticket view' → agent writes to /app/src/pages/tickets/[id].tsx",
      "Test full flow: user request → agent processes → writes file → user sees in iframe",
      "Add error boundary in My Jarvis App for graceful failure handling",
    ],
    deliverable: "Complete flow from user request to visible UI update in My Jarvis App",
    dependencies: ["Phase 5"],
    keyInsight: "Jarvis controls CODE, not browser. Edit file → Vite reloads → browser reflects instantly.",
    innovation: "The app IS the conversation output. Each user's app becomes unique over time.",
    conventions: [
      "/app/src/pages/ - Jarvis creates pages here",
      "/app/src/components/ - Reusable components",
      "/app/src/data/ - JSON data files for dynamic content",
      "/app/src/lib/ - Utilities and helpers",
    ],
    color: "#3ecf8e",
  },
  {
    phase: "Phase 7",
    title: "Production Hardening",
    duration: "Week 6",
    status: "planned",
    tasks: [
      "Implement HMR error handling (don't crash on bad code)",
      "Add TypeScript checking before hot reload (warn but don't block)",
      "Create graceful degradation when Vite server restarts",
      "Implement iframe loading states and error boundaries",
      "Test machine wake/sleep cycle with both processes",
      "Add health checks for both VK agent and Vite server",
    ],
    deliverable: "Rock-solid preview that handles errors gracefully",
    dependencies: ["Phase 6"],
    keyInsight: "Dev server is NOT production server. This is intentional - HMR only works in dev mode.",
    color: "#f85149",
  },
  {
    phase: "Phase 8",
    title: "Deploy & Polish",
    duration: "Week 7-8",
    status: "planned",
    tasks: [
      "Deploy to production Fly.io with auto-stop/wake",
      "Verify two-port configuration works in production",
      "Load testing: verify isolation with 50+ concurrent users",
      "Implement workspace cleanup automation",
      "Set up monitoring: Vite process health, HMR latency metrics",
      "Create admin dashboard for user management",
    ],
    deliverable: "Production-ready system supporting 100+ users",
    dependencies: ["Phase 7"],
    costNote: "~$2-5/user/month for Fly machine (much cheaper than E2B's $22/user/month)",
    goal: "100 paying users at $10-20/month within 3 months of launch",
    color: "#6e7681",
  },
  {
    phase: "Phase 9",
    title: "Future: Advanced Features",
    duration: "As needed",
    status: "planned",
    tasks: [
      "User-initiated component creation ('add a calendar widget')",
      "My Jarvis App templates for different user types (researcher, manager, developer)",
      "Git backup of user's My Jarvis App code",
      "Export/share My Jarvis App as standalone",
      "Multi-device sync for My Jarvis App state",
    ],
    deliverable: "Advanced personalization and sharing features",
    dependencies: ["Phase 8"],
    keyInsight: "Each user's My Jarvis App evolves uniquely based on their needs.",
    color: "#8b949e",
  },
];

// Key architectural decisions (for reference)
export const architectureDecisions = {
  whyNotE2B: [
    "E2B charges per-second ($0.03/hour) - $22/user/month if always-on",
    "E2B is designed for ephemeral tasks, not persistent personal dashboards",
    "We need persistent state that evolves over time",
    "Fly.io gives us fixed monthly cost with auto-stop/wake",
  ],
  whyViteDevMode: [
    "HMR only works in dev mode - this is the point",
    "Dev server is lightweight, designed for this exact use case",
    "Lovable uses this exact pattern with Fly.io",
    "No security concern: each user only sees their own machine",
  ],
  whySameMachine: [
    "Same lifecycle: wake together, sleep together",
    "Shared persistent volume for agent workspace and app code",
    "Simpler than coordinating two machines",
    "Cost effective: one machine per user, not two",
  ],
  twoWebSockets: [
    "WebSocket 1 (port 3100): VK agent - chat, commands, agent status",
    "WebSocket 2 (port 3000): Vite HMR - file changes, hot reload",
    "Browser connects to both independently",
    "No mixing concerns - clean separation",
  ],
};

// The flow diagram data
export const flowSteps = [
  { step: 1, actor: "User", action: "Sends message in chat", target: "VK WebSocket" },
  { step: 2, actor: "VK Agent", action: "Processes request (research, analysis, etc.)", target: "Claude Code" },
  { step: 3, actor: "VK Agent", action: "Writes result to /app/src/pages/results.tsx", target: "Persistent Volume" },
  { step: 4, actor: "Vite", action: "Detects file change via filesystem watch", target: "HMR System" },
  { step: 5, actor: "Vite", action: "Pushes HMR update through WebSocket", target: "Browser iframe" },
  { step: 6, actor: "Browser", action: "Hot reloads component (<100ms)", target: "User sees result" },
];
