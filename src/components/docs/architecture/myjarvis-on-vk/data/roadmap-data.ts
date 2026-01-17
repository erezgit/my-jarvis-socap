// Implementation phases - UPDATED Jan 17, 2026 based on architecture discussion
// Key insight: My Jarvis is NOT Lovable/Bolt. It's a personal dashboard Jarvis controls.
// User doesn't know about VK - they just see Chat + History + My Jarvis App
// User provisioning is MANUAL via Admin Panel (not automated)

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
      "Deploy my-jarvis-web-vk to Vercel (static hosting, connect repo to Vercel project)",
      "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK Rust backend)",
      "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image",
      "Deploy my-jarvis-agent-vk to Fly.io (single test instance for Erez via Admin-VK)",
      "Configure CORS and WebSocket connection between Vercel → Fly",
      "Verify: React on Vercel can connect to Rust on Fly.io",
    ],
    deliverable: "Vanilla VK split into React (Vercel) + Rust (Fly.io), working together. Admin-VK panel provisions VK-based instances.",
    dependencies: ["Phase 0"],
    keyFiles: ["my-jarvis-web-vk/vite.config.ts", "my-jarvis-agent-vk/fly.toml", "my-jarvis-web/app/admin-vk/page.tsx"],
    keyInsight: "Prove the split architecture works with vanilla VK before adding any customizations. Admin-VK is separate from existing Admin - don't disrupt current my-jarvis-web admin.",
    repositories: {
      frontend: "https://github.com/erezgit/my-jarvis-web-vk",
      backend: "https://github.com/erezgit/my-jarvis-agent-vk",
    },
    adminPanel: {
      location: "my-jarvis-web/app/admin-vk/",
      copiedFrom: "my-jarvis-web/app/admin/",
      changes: "Adapt provisioning to deploy my-jarvis-agent-vk image instead of my-jarvis-agent",
    },
    color: "#58a6ff",
  },
  {
    phase: "Phase 2",
    title: "Add Auth & User Setup",
    duration: "Week 1",
    status: "planned",
    tasks: [
      "Copy login/signup pages from my-jarvis-web into VK frontend",
      "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars",
      "Create useAuth hook that returns user + flyAppUrl",
      "Add auth guard to App.tsx - show login if no session",
      "Create Supabase edge function to lookup user_instances → fly_app_url",
      "Auto-create one VK project per user on first login (user's workspace)",
      "Hide project selector in UI - user doesn't need to see it",
      "Test: login → get fly_app_url → connect to Fly backend",
    ],
    deliverable: "VK React app has login, users auto-get a project, connect to their Fly backend",
    dependencies: ["Phase 1"],
    keyFiles: ["lib/supabase.ts", "hooks/useAuth.ts", "App.tsx"],
    keyInsight: "Copy from my-jarvis-web, adapt to Vite. One project per user, auto-created, hidden from UI. User provisioning is MANUAL via Admin Panel.",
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
    title: "Vite Dev Server Integration",
    duration: "Week 3",
    status: "planned",
    tasks: [
      "Add Vite dev server to Fly machine startup script",
      "Configure path-based routing in VK Rust backend: /api/* → VK agent, /vite-ws → Vite HMR",
      "Configure Vite with hmr.path='/vite-ws' and hmr.clientPort=443",
      "Clone my-jarvis-app as template to persistent volume (/app/)",
      "Create iframe component that loads user's Vite URL",
      "Test: Agent writes file → Vite HMR → iframe updates in <100ms",
      "Handle machine wake: ensure both processes start together",
      "Directory layout: /volume/agent/ (VK workspace) + /volume/app/ (Vite project)",
    ],
    deliverable: "Vite dev server running alongside VK agent, HMR working in iframe",
    dependencies: ["Phase 3"],
    keyFiles: ["fly.toml", "start.sh", "app/vite.config.ts", "crates/server/src/routes/mod.rs"],
    keyInsight: "Single port 443, two WebSocket paths. VK agent at /api/*, Vite HMR at /vite-ws. No dedicated IPv4 needed = $0 extra cost.",
    architectureDecision: {
      decision: "Path-based routing on single port (443)",
      rationale: "Dedicated IPv4 costs $2/month per user. At 100 users = $200/month. Path routing avoids this entirely.",
      implementation: "Rust backend routes by path prefix. /api/* goes to VK (unchanged). /vite-ws goes to Vite dev server.",
      viteConfig: "server.hmr.path = '/vite-ws', server.hmr.clientPort = 443",
    },
    volumeLayout: {
      agent: "/volume/agent/ - VK workspace, git repos, session data",
      app: "/volume/app/ - My Jarvis App clone, Vite serves this",
    },
    color: "#f59e0b",
  },
  {
    phase: "Phase 5",
    title: "Agent → App Write Flow",
    duration: "Week 4",
    status: "planned",
    tasks: [
      "Clone my-jarvis-app into /volume/app/ on Fly machine (the user's personal dashboard)",
      "Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory",
      "Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates",
      "Verify full flow: user sends message → agent processes → writes file → user sees result in iframe",
      "Add error boundary in My Jarvis App for graceful failure if agent writes bad code",
    ],
    deliverable: "Agent can write to My Jarvis App and user sees updates instantly via HMR",
    dependencies: ["Phase 4"],
    keyInsight: "Jarvis controls CODE, not browser. Edit file → Vite reloads → browser reflects instantly. What Jarvis writes and how is defined in CLAUDE.md, not hardcoded templates.",
    appSetup: {
      source: "Clone from my-jarvis-app repo",
      location: "/volume/app/",
      instructions: "CLAUDE.md in my-jarvis-agent-vk tells Jarvis how to update the app",
    },
    color: "#3ecf8e",
  },
  {
    phase: "Phase 6",
    title: "Simplify UI to Chat + History",
    duration: "Week 5",
    status: "planned",
    tasks: [
      "Strip VK UI down to ONLY: Chat panel + History toggle + Plus button",
      "Remove: settings page, project selector, top bar, all VK branding",
      "Add two-panel layout: My Jarvis App iframe (left) + Chat panel (right)",
      "Convert Kanban board to History view (single column list of old conversations)",
      "Plus button creates new conversation, moves current to history",
      "User sees ONLY chat interface - doesn't know about VK underneath",
    ],
    deliverable: "Clean chat UI with history - user thinks they're talking to Jarvis, not using VK",
    dependencies: ["Phase 5"],
    keyComponents: ["ChatPanel", "HistoryList", "PreviewIframe"],
    keyInsight: "VK becomes invisible infrastructure. User sees Chat + History + My Jarvis App. That's it.",
    uiLayout: `
┌─────────────────────────────────────────────────────────────┐
│  [Chat] [History] [+]                                       │
├──────────────────────────┬──────────────────────────────────┤
│                          │                                  │
│   My Jarvis App          │   Chat View (default)            │
│   (iframe)               │   - Talk to Jarvis               │
│                          │   - No VK branding visible       │
│                          │                                  │
│                          │   OR                             │
│                          │                                  │
│                          │   History View                   │
│                          │   - Single column list           │
│                          │   - Click → switch to that chat  │
│                          │                                  │
└──────────────────────────┴──────────────────────────────────┘`,
    color: "#f0883e",
  },
  {
    phase: "Phase 7",
    title: "Chat UI Customization",
    duration: "Week 6",
    status: "planned",
    tasks: [
      "Redesign chat bubbles: user messages in green bubbles (like my-jarvis-web)",
      "Agent responses: voice message style with play button + short text summary",
      "Add typing indicators and smooth animations",
      "Match my-jarvis-web visual style - dark theme, clean typography",
      "Remove any remaining terminal/code-like appearance from chat",
      "Test on mobile viewport sizes",
    ],
    deliverable: "Chat looks like my-jarvis-web - polished, not terminal-like",
    dependencies: ["Phase 6"],
    keyInsight: "User experience matters. Chat should feel like talking to Jarvis, not using a dev tool.",
    color: "#ec4899",
  },
  {
    phase: "Phase 8",
    title: "Voice Message Integration",
    duration: "Week 7",
    status: "planned",
    tasks: [
      "Research: How does Jarvis generate voice in VK context? MCP tool or Bash command?",
      "Implement voice generation - likely uses existing jarvis_voice.sh script via Bash",
      "Store generated audio files on persistent volume or cloud storage",
      "Add play button UI for voice messages in chat",
      "Handle audio playback in browser (not auto-play, user clicks to play)",
      "Test full flow: user message → Jarvis processes → voice response appears with play button",
    ],
    deliverable: "Jarvis can respond with voice messages that users can play",
    dependencies: ["Phase 7"],
    keyInsight: "Voice is NOT automatic like before. Jarvis explicitly generates voice via tool call when appropriate.",
    openQuestion: "Where to store audio files? Volume? Supabase storage? CDN?",
    color: "#8b5cf6",
  },
  {
    phase: "Phase 9",
    title: "Disable Worktrees (Direct Mode)",
    duration: "Week 8",
    status: "planned",
    tasks: [
      "Identify VK code that creates worktrees for each task",
      "Add config flag or modify code: Jarvis sessions work on main branch only",
      "Remove worktree creation logic for Jarvis chat sessions",
      "Keep worktree capability for future agent-dispatched tasks (TBD)",
      "Test: Jarvis writes directly to /app/ on main branch",
    ],
    deliverable: "Jarvis chat works on main branch, no worktrees created",
    dependencies: ["Phase 8"],
    keyInsight: "Jarvis is the main conversation - always on main. Agents might use branches later.",
    color: "#f59e0b",
  },
  {
    phase: "Phase 10",
    title: "Production Hardening",
    duration: "Week 9",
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
    dependencies: ["Phase 9"],
    keyInsight: "Dev server is NOT production server. This is intentional - HMR only works in dev mode.",
    color: "#f85149",
  },
  {
    phase: "Phase 11",
    title: "Deploy & Scale",
    duration: "Week 10-11",
    status: "planned",
    tasks: [
      "Deploy to production Fly.io with auto-stop/wake",
      "Verify port configuration works in production",
      "Load testing: verify isolation with 50+ concurrent users",
      "Implement workspace cleanup automation",
      "Set up monitoring: Vite process health, HMR latency metrics",
      "Admin Panel already exists - verify it works for new VK-based backend",
    ],
    deliverable: "Production-ready system supporting 100+ users",
    dependencies: ["Phase 10"],
    costNote: "~$2-5/user/month for Fly machine. Plus $2/mo if dedicated IPv4 needed.",
    goal: "100 paying users at $10-20/month within 3 months of launch",
    color: "#6e7681",
  },
  {
    phase: "Phase 12",
    title: "Future: Advanced Features",
    duration: "As needed",
    status: "planned",
    tasks: [
      "User-initiated component creation ('add a calendar widget')",
      "My Jarvis App templates for different user types (researcher, manager, developer)",
      "Git backup of user's My Jarvis App code",
      "Export/share My Jarvis App as standalone",
      "Multi-device sync for My Jarvis App state",
      "Agent orchestration from chat (dispatch background agents)",
    ],
    deliverable: "Advanced personalization and sharing features",
    dependencies: ["Phase 11"],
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
  userExperience: [
    "User doesn't know about VK - it's invisible infrastructure",
    "User sees: Chat panel + History + My Jarvis App iframe",
    "No settings, no project selector, no VK branding",
    "Feels like talking to Jarvis, not using a dev tool",
  ],
  dataStorage: [
    "VK SQLite stays on Fly volume (per-user) - sessions, tasks, workspaces",
    "Supabase only for multi-tenant: auth, user_instances table",
    "My Jarvis App code on same volume (/app/)",
    "Complete isolation between users",
  ],
  userProvisioning: [
    "MANUAL via Admin Panel - not automated",
    "Admin creates Fly machine, adds to user_instances table",
    "User receives credentials and can log in",
    "Automation can be added later if needed",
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

// Open questions to resolve
export const openQuestions = [
  {
    question: "Two-port strategy: dedicated IPv4 ($2/mo) or path routing through port 443?",
    phase: "Phase 4",
    options: [
      "Dedicated IPv4: Clean separation, two external ports (443 + 3000)",
      "Path routing: Single port, route /vite/* to Vite server internally",
    ],
    recommendation: "Need to research if path routing works with Vite HMR WebSocket",
  },
  {
    question: "Where to store voice audio files?",
    phase: "Phase 8",
    options: [
      "Persistent volume on Fly (simple, local)",
      "Supabase storage (shared, accessible)",
      "CDN like Cloudflare R2 (scalable, fast)",
    ],
    recommendation: "Start with persistent volume, migrate if needed",
  },
];
