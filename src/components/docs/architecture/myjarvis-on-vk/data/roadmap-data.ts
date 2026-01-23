// Implementation phases - UPDATED Jan 22, 2026
// Key insight: My Jarvis is NOT Lovable/Bolt. It's a personal dashboard Jarvis controls.
// User doesn't know about VK - they just see Chat + History + My Jarvis App
// User provisioning is MANUAL via Admin Panel (not automated)
//
// SINGLE SOURCE OF TRUTH: Task completion status is stored here with each task as {text, done}
// The roadmap-tab.tsx component reads this directly - no separate taskStatus map needed

export interface TaskItem {
  text: string;
  done: boolean;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  status: "completed" | "current" | "next" | "planned";
  archived?: boolean;  // true for completed phases we want to hide by default
  tasks: TaskItem[];
  deliverable: string;
  dependencies?: string[];
  keyFiles?: string[];
  keyComponents?: string[];
  keyInsight?: string;
  keyPattern?: string;
  innovation?: string;
  architecture?: string;
  costNote?: string;
  executors?: string[];
  goal?: string;
  uiLayout?: string;
  color: string;
  // Phase-specific fields
  repositories?: { frontend: string; backend: string };
  adminPanel?: { location: string; copiedFrom: string; changes: string };
  architectureDecision?: { decision: string; rationale: string; implementation: string; viteConfig?: string };
  volumeLayout?: { agent: string; app: string };
  appSetup?: { source: string; location: string; instructions: string };
  terminalArchitecture?: { backendStack: string; frontendStack: string; wsPath: string; port: number; source: string };
  threeWebSocketPaths?: { api: string; vite: string; terminal: string };
  rootCause?: string;
  implementationDetails?: { dockerfile: string; startScript: string };
  environments?: { dev: { web: string; agent: string; purpose: string }; prod: { web: string; agent: string; purpose: string } };
  playwrightStrategy?: { approach: string; why: string };
  openQuestion?: string;
}

export const roadmapPhases = [
  {
    phase: "Phase 0",
    title: "Local Development Setup",
    duration: "Day 1-2",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Clone VK repository, understand codebase structure", done: true },
      { text: "Set up local dev environment (Rust, Node, SQLite)", done: true },
      { text: "Run VK locally, verify agents work end-to-end", done: true },
      { text: "Study VK database schema: projects → tasks → workspaces → sessions", done: true },
      { text: "Identify key files: container.rs, workspace_manager.rs, claude.rs", done: true },
    ],
    deliverable: "Working local VK environment with full understanding of code flow",
    dependencies: [],
    keyFiles: ["crates/local-deployment/src/container.rs", "crates/services/src/services/workspace_manager.rs"],
    keyInsight: "Understand VK's architecture before modifying. Local iteration is faster than deploying broken code.",
    color: "#3fb950",
  },
  {
    phase: "Phase 1",
    title: "Fork & Deploy Base",
    duration: "Day 3-5",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)", done: true },
      { text: "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app", done: true },
      { text: "Extract VK crates/ into my-jarvis-agent-vk for independent deployment", done: true },
      { text: "Deploy my-jarvis-web-vk to Vercel (static hosting, connect repo to Vercel project)", done: true },
      { text: "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK Rust backend)", done: true },
      { text: "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image", done: true },
      { text: "Deploy my-jarvis-agent-vk to Fly.io (single test instance for Erez via Admin-VK)", done: true },
      { text: "Configure CORS and WebSocket connection between Vercel → Fly", done: true },
      { text: "Verify: React on Vercel can connect to Rust on Fly.io", done: true },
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
    status: "completed",
    archived: true,
    tasks: [
      { text: "Copy login/signup pages from my-jarvis-web into VK frontend", done: true },
      { text: "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars", done: true },
      { text: "Create useAuth hook that returns user + flyAppUrl", done: true },
      { text: "Add auth guard to App.tsx - show login if no session", done: true },
      { text: "Create Supabase edge function to lookup user_instances → fly_app_url", done: true },
      { text: "Test: login → get fly_app_url → connect to Fly backend", done: true },
    ],
    deliverable: "VK React app has login, users connect to their Fly backend via Supabase lookup",
    dependencies: ["Phase 1"],
    keyFiles: ["lib/supabase.ts", "hooks/useAuth.ts", "App.tsx"],
    keyInsight: "Copy from my-jarvis-web, adapt to Vite. User provisioning is MANUAL via Admin Panel.",
    color: "#3fb950",
  },
  {
    phase: "Phase 3",
    title: "Direct React-to-Fly Connection",
    duration: "Week 2",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Modify VK API client to use dynamic fly_app_url instead of static env var", done: true },
      { text: "Update WebSocket connection to use fly_app_url directly", done: true },
      { text: "Add JWT token to all API requests (Authorization: Bearer header)", done: true },
      { text: "Create ApiProvider context that wraps workspace with fly_app_url", done: true },
      { text: "Test: all API calls go directly to user's Fly backend, no proxy", done: true },
      { text: "Verify WebSocket streaming works with direct connection", done: true },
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
    status: "completed",
    archived: true,
    tasks: [
      { text: "Add Vite dev server to Fly machine startup script", done: true },
      { text: "Configure path-based routing in VK Rust backend: /api/* → VK agent, /vite-ws → Vite HMR", done: true },
      { text: "Configure Vite with hmr.path='/vite-ws' and hmr.clientPort=443", done: true },
      { text: "Clone my-jarvis-app as template to persistent volume (/app/)", done: true },
      { text: "Create iframe component that loads user's Vite URL", done: true },
      { text: "Test: Agent writes file → Vite HMR → iframe updates in <100ms", done: true },
      { text: "Handle machine wake: ensure both processes start together", done: true },
      { text: "Directory layout: /volume/agent/ (VK workspace) + /volume/app/ (Vite project)", done: true },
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
    status: "completed",
    archived: true,
    tasks: [
      { text: "Clone my-jarvis-app into /volume/app/ on Fly machine (the user's personal dashboard)", done: true },
      { text: "Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory", done: true },
      { text: "Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates", done: true },
      { text: "Verify full flow: user sends message → agent processes → writes file → user sees result in iframe", done: true },
      { text: "Add error boundary in My Jarvis App for graceful failure if agent writes bad code", done: true },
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
    title: "Terminal Integration",
    duration: "Week 5",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Add terminal server (Node.js) to Fly machine startup script", done: true },
      { text: "Copy terminal-handler-http.ts from my-jarvis-desktop (ws + node-pty)", done: true },
      { text: "Configure path routing: /terminal → Node terminal server on port 3001", done: true },
      { text: "Add TerminalComponent.tsx using @xterm/xterm and @xterm/addon-fit", done: true },
      { text: "Create terminal tab/panel in UI alongside Chat and Preview", done: true },
      { text: "Test: User opens terminal → runs 'claude' → interactive Claude Code session", done: true },
      { text: "Handle terminal resize events (xterm sends resize to node-pty)", done: true },
      { text: "Add heartbeat mechanism to clean up zombie terminal sessions", done: true },
    ],
    deliverable: "Interactive terminal in browser - users can run Claude Code directly",
    dependencies: ["Phase 5"],
    keyComponents: ["TerminalComponent", "TerminalHandler", "start.sh"],
    keyInsight: "Node.js terminal sidecar for interactive Claude Code. Single port 443, THREE WebSocket paths: /api/* (VK), /vite-ws (HMR), /terminal (PTY shell).",
    terminalArchitecture: {
      backendStack: "Node.js with ws + node-pty packages",
      frontendStack: "React with @xterm/xterm + @xterm/addon-fit",
      wsPath: "/terminal",
      port: 3001,
      source: "Copied from my-jarvis-desktop/lib/terminal/terminal-handler-http.ts",
    },
    threeWebSocketPaths: {
      api: "/api/* → VK Agent (Rust, :3100) - chat, commands",
      vite: "/vite-ws → Vite HMR (Node, :5173) - hot reload",
      terminal: "/terminal → Terminal server (Node, :3001) - PTY shell",
    },
    color: "#f0883e",
  },
  {
    phase: "Phase 7",
    title: "Chat UI Customization",
    duration: "Week 6",
    status: "planned",
    archived: true,
    tasks: [
      { text: "Implement Jarvis mode UI adjustments (single workspace, sessions in sidebar)", done: true },
      { text: "Hide project selector in UI - user doesn't need to see it", done: true },
      { text: "History = Sessions UX (sessions list as chat history)", done: true },
      { text: "Redesign chat bubbles: user messages in green bubbles (like my-jarvis-web)", done: false },
      { text: "Agent responses: voice message style with play button + short text summary", done: false },
      { text: "Add typing indicators and smooth animations", done: false },
      { text: "Match my-jarvis-web visual style - dark theme, clean typography", done: false },
      { text: "Remove any remaining terminal/code-like appearance from chat", done: false },
      { text: "Test on mobile viewport sizes", done: false },
    ],
    deliverable: "Chat looks like my-jarvis-web - polished, not terminal-like",
    dependencies: ["Phase 6"],
    keyInsight: "User experience matters. Chat should feel like talking to Jarvis, not using a dev tool.",
    color: "#ec4899",
  },
  {
    phase: "Phase 8",
    title: "Direct Mode Agent Dispatch",
    duration: "Week 7",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Research MCP start_workspace_session flow", done: true },
      { text: "Create architecture document for skip_worktree agent dispatch", done: true },
      { text: "Add skip_worktree parameter to StartWorkspaceSessionRequest in MCP", done: true },
      { text: "Add main_working_dir parameter (default /data/app)", done: true },
      { text: "Update start_workspace_session to pass parameters through", done: true },
      { text: "Regenerate TypeScript types", done: true },
      { text: "Deploy to Fly.io (v47 deployed Jan 21)", done: true },
      { text: "Auto-detect Jarvis mode and default skip_worktree=true (useAttemptCreation.ts + CreateChatBoxContainer.tsx)", done: true },
    ],
    deliverable: "Jarvis on Fly.io can dispatch agents via MCP with skip_worktree:true - all agents share /data/app",
    dependencies: ["Phase 7"],
    keyInsight: "All agents share /data/app directly. No worktrees = simpler architecture, faster startup, shared context.",
    color: "#3fb950",
  },
  {
    phase: "Phase 9",
    title: "Persistent Volume & Claude Code Setup",
    duration: "Week 8",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Analyze OLD my-jarvis-agent persistence architecture", done: true },
      { text: "Analyze NEW my-jarvis-agent-vk and identify gap", done: true },
      { text: "Document root cause: Alpine adduser -S + missing ENV HOME", done: true },
      { text: "Document the fix: ENV HOME=/data in Dockerfile", done: true },
      { text: "Add ENV HOME=/data to Dockerfile", done: true },
      { text: "Create .claude directory structure on persistent volume (mkdir in Dockerfile + start.sh)", done: true },
      { text: "Add Claude config initialization to startup script (start.sh creates .claude.json)", done: true },
      { text: "Test: Deploy update → claude login persists → no re-auth needed", done: true },
    ],
    deliverable: "Claude Code authentication and config persist across Fly.io deployments",
    dependencies: ["Phase 8"],
    keyInsight: "OLD my-jarvis-agent had ENV HOME=/home/node with volume at /home/node. NEW my-jarvis-agent-vk uses Alpine with appuser (no home) and volume at /data. Fix: ENV HOME=/data.",
    rootCause: "Alpine's adduser -S creates system user without home directory. Without ENV HOME, dirs::home_dir() returns wrong location.",
    implementationDetails: {
      dockerfile: "ENV HOME=/data + mkdir -p /data/.claude in runtime stage",
      startScript: "start.sh creates .claude.json with project allowedTools config if not exists",
    },
    color: "#3fb950",
  },
  {
    phase: "Phase 10",
    title: "Dev Environment Deployment",
    duration: "Week 9",
    status: "completed",
    archived: true,
    tasks: [
      { text: "Purchase React Virtuoso Message List license (€99/year)", done: true },
      { text: "Create Vercel project 'my-jarvis-web-vk-dev' (my-jarvis-web-vk-dev.vercel.app)", done: true },
      { text: "Configure environment variables on Vercel (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, Virtuoso license)", done: true },
      { text: "Push to main branch → Vercel auto-deploys, verify it loads", done: true },
      { text: "Create my-jarvis-agent-vk-dev on Fly.io (clone from my-jarvis-agent-vk image)", done: true },
      { text: "Test full flow: Vercel → Fly.io → chat works, iframe works", done: true },
      { text: "Start using deployed app instead of localhost for real work", done: true },
      { text: "Fix MCP config JSON structure in start.sh", done: true },
      { text: "Fix Dockerfile to build both server and mcp_task_server binaries", done: true },
      { text: "Verify all 9 MCP tools working (vibe_kanban tools)", done: true },
      { text: "Test MCP agent dispatch: Main Jarvis → create_task → start_workspace_session → agent edits UI", done: true },
      { text: "Verify Vite HMR updates UI in real-time when dispatched agents edit /data/app", done: true },
    ],
    deliverable: "Working dev environment on Vercel + Fly.io with full MCP agent dispatch capability.",
    dependencies: ["Phase 9"],
    keyInsight: "MCP agent dispatch is now working! Main Jarvis can dispatch sub-agents that edit /data/app, and Vite HMR updates the UI in real-time. The complete orchestration loop is proven.",
    environments: {
      dev: {
        web: "my-jarvis-web-vk.vercel.app",
        agent: "my-jarvis-agent-vk on Fly.io",
        purpose: "Development, testing, iteration, real work",
      },
      prod: {
        web: "(future)",
        agent: "(future)",
        purpose: "(future - when ready for external users)",
      },
    },
    color: "#ec4899",
  },
  {
    phase: "Phase 10.5",
    title: "Mobile UI Polish",
    duration: "Week 9-10",
    status: "current",
    tasks: [
      { text: "Review my-jarvis-web mobile top bar implementation", done: false },
      { text: "Add settings button to my-jarvis-web-vk mobile top bar", done: false },
      { text: "Reorganize mobile navigation: chat, history, plus, settings buttons", done: false },
      { text: "Settings button placement: left side or next to plus button", done: false },
      { text: "Test mobile layout responsiveness", done: false },
    ],
    deliverable: "Mobile-friendly UI with settings accessible in top bar",
    dependencies: ["Phase 10"],
    keyInsight: "Mobile is important for real usage. Top bar needs: chat button, history button, plus button, settings button.",
    color: "#f59e0b",
  },
  {
    phase: "Phase 11",
    title: "Voice Message Integration",
    duration: "Week 10",
    status: "planned",
    tasks: [
      { text: "Research: How does Jarvis generate voice in VK context? MCP tool or Bash command?", done: false },
      { text: "Implement voice generation - likely uses existing jarvis_voice.sh script via Bash", done: false },
      { text: "Store generated audio files on persistent volume or cloud storage", done: false },
      { text: "Add play button UI for voice messages in chat", done: false },
      { text: "Handle audio playback in browser (not auto-play, user clicks to play)", done: false },
      { text: "Test full flow: user message → Jarvis processes → voice response appears with play button", done: false },
    ],
    deliverable: "Jarvis can respond with voice messages that users can play",
    dependencies: ["Phase 10"],
    keyInsight: "Voice is NOT automatic like before. Jarvis explicitly generates voice via tool call when appropriate.",
    openQuestion: "Where to store audio files? Volume? Supabase storage? CDN?",
    color: "#8b5cf6",
  },
  {
    phase: "Phase 12",
    title: "Production Hardening",
    duration: "Week 11",
    status: "planned",
    tasks: [
      { text: "Implement HMR error handling (don't crash on bad code)", done: false },
      { text: "Add TypeScript checking before hot reload (warn but don't block)", done: false },
      { text: "Create graceful degradation when Vite server restarts", done: false },
      { text: "Implement iframe loading states and error boundaries", done: false },
      { text: "Test machine wake/sleep cycle with both processes", done: false },
      { text: "Add health checks for both VK agent and Vite server", done: false },
    ],
    deliverable: "Rock-solid preview that handles errors gracefully",
    dependencies: ["Phase 11"],
    keyInsight: "Dev server is NOT production server. This is intentional - HMR only works in dev mode.",
    color: "#f59e0b",
  },
  {
    phase: "Phase 13",
    title: "Deploy & Scale",
    duration: "Week 12-13",
    status: "planned",
    tasks: [
      { text: "Deploy to production Fly.io with auto-stop/wake", done: false },
      { text: "Verify port configuration works in production", done: false },
      { text: "Load testing: verify isolation with 50+ concurrent users", done: false },
      { text: "Implement workspace cleanup automation", done: false },
      { text: "Set up monitoring: Vite process health, HMR latency metrics", done: false },
      { text: "Admin Panel - build VK provisioning UI for creating user instances", done: false },
      { text: "Auto-create one VK project per user on first login (user's workspace)", done: false },
    ],
    deliverable: "Production-ready system supporting 100+ users with admin provisioning",
    dependencies: ["Phase 12"],
    costNote: "~$2-5/user/month for Fly machine. Plus $2/mo if dedicated IPv4 needed.",
    goal: "100 paying users at $10-20/month within 3 months of launch",
    color: "#6e7681",
  },
  {
    phase: "Phase 14",
    title: "Future: Advanced Features",
    duration: "As needed",
    status: "planned",
    tasks: [
      { text: "User-initiated component creation ('add a calendar widget')", done: false },
      { text: "My Jarvis App templates for different user types (researcher, manager, developer)", done: false },
      { text: "Git backup of user's My Jarvis App code", done: false },
      { text: "Export/share My Jarvis App as standalone", done: false },
      { text: "Multi-device sync for My Jarvis App state", done: false },
      { text: "Agent orchestration from chat (dispatch background agents)", done: false },
    ],
    deliverable: "Advanced personalization and sharing features",
    dependencies: ["Phase 13"],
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
