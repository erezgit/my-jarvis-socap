import { ArrowRight, CheckCircle2, Circle, GitFork, Cloud, Server, Globe, ExternalLink, FolderGit2, AlertTriangle, FileCode, Clock } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 1",
  title: "Fork & Deploy Base",
  status: "In Progress",
  statusColor: "#f0883e",
  updatedDate: "January 18, 2026",
  updatedTime: "11:45",
  keyInsight: "ROOT CAUSE FOUND: Worktrees on ephemeral /var/tmp, not persistent /data volume.",
};

// Implementation Log - Jan 17-18, 2026 debugging sessions
interface LogEntry {
  timestamp: string;
  action: string;
  status: "done" | "error" | "fix";
  details?: string;
  files?: string[];
  commands?: string[];
}

const implementationLog: LogEntry[] = [
  // ============ JAN 18, 2026 SESSION (continued) ============
  {
    timestamp: "Jan 18 - Fix 10",
    action: "Fixed All WebSocket Hooks to Use buildWsUrl()",
    status: "fix",
    details: "Root cause: useLogStream.ts and streamJsonPatchEntries.ts were using window.location.host (Vercel) instead of VITE_API_BASE_URL (Fly.io). Vercel rewrites only work for HTTP, not WebSocket. Now all hooks use buildWsUrl() from config.",
    files: [
      "FIXED: my-jarvis-web-vk/src/hooks/useLogStream.ts → import { buildWsUrl } from config",
      "FIXED: my-jarvis-web-vk/src/utils/streamJsonPatchEntries.ts → use buildWsUrl() instead of url.replace()",
      "ALREADY OK: useJsonPatchWsStream.ts already used buildWsUrl()",
      "COMMIT: 6af4781 - pushed to main, Vercel auto-deploying",
    ],
  },
  // ============ JAN 18, 2026 SESSION ============
  {
    timestamp: "Jan 18 - Session Start",
    action: "Investigating Production WebSocket Failures",
    status: "done",
    details: "User reported chat not working - stuck on 'loading history' when starting new tasks.",
  },
  {
    timestamp: "Jan 18 - Error 7",
    action: "WebSocket Connecting to localhost",
    status: "error",
    details: "Console showed WebSocket trying to connect to ws://127.0.0.1:3100 instead of Fly.io backend.",
  },
  {
    timestamp: "Jan 18 - Fix 7",
    action: "Fixed Vercel Environment Variable",
    status: "fix",
    details: "VITE_API_BASE_URL in Vercel had trailing newline character. Removed and re-added correctly.",
  },
  {
    timestamp: "Jan 18 - Error 8",
    action: "Worktree Metadata Directory Missing",
    status: "error",
    details: "Failed to read worktree metadata at /data/agent/react-test/.git/worktrees",
  },
  {
    timestamp: "Jan 18 - Error 9",
    action: "Orphaned Branches Error",
    status: "error",
    details: "fatal: a branch named 'vk/XXXX-hi' already exists. Branches persisted but worktrees kept disappearing.",
  },
  {
    timestamp: "Jan 18 - ROOT CAUSE",
    action: "Worktrees on Ephemeral Storage",
    status: "error",
    details: "get_vibe_kanban_temp_dir() returns /var/tmp on Linux. That's EPHEMERAL container storage, NOT the persistent /data volume. Worktrees → wiped on restart → branches remain → orphaned branches.",
    files: [
      "path.rs:116 → returns /var/tmp on Linux",
      "worktree_manager.rs:525 → uses get_vibe_kanban_temp_dir().join('worktrees')",
    ],
  },
  {
    timestamp: "Jan 18 - Why Local Works",
    action: "macOS vs Linux Temp Directories",
    status: "done",
    details: "On macOS, temp_dir() returns /var/folders/... which IS persistent. On Linux in Docker/Fly, /var/tmp is ephemeral.",
  },
  {
    timestamp: "Jan 18 - Proposed Fix",
    action: "Add VK_TEMP_DIR Environment Variable",
    status: "done",
    details: "Same pattern as VK_DATA_DIR. Modify get_vibe_kanban_temp_dir() to check VK_TEMP_DIR env var first. Set VK_TEMP_DIR=/data/worktrees in fly.toml.",
    files: [
      "FILE TO EDIT: my-jarvis-agent-vk/crates/utils/src/path.rs",
      "FUNCTION: get_vibe_kanban_temp_dir() at line ~104-121",
      "CHANGE: Add env::var('VK_TEMP_DIR') check before hardcoded /var/tmp",
      "THEN: my-jarvis-agent-vk/fly.toml → add VK_TEMP_DIR = '/data/worktrees' in [env]",
      "DEPLOY: fly deploy --now from my-jarvis-agent-vk directory",
    ],
  },
  {
    timestamp: "Jan 18 - Reference: VK_DATA_DIR Pattern",
    action: "How VK_DATA_DIR was implemented (copy this pattern)",
    status: "done",
    details: "In asset_dir() function, we added: if let Ok(dir) = env::var('VK_DATA_DIR') { return PathBuf::from(dir); } at the start. Do the same for get_vibe_kanban_temp_dir() with VK_TEMP_DIR.",
    files: [
      "PATTERN: Check env var first, fall back to default if not set",
      "CODE: if let Ok(dir) = std::env::var('VK_TEMP_DIR') { return std::path::PathBuf::from(dir); }",
    ],
  },
  // ============ JAN 17, 2026 SESSION ============
  {
    timestamp: "Jan 17 - Step 1",
    action: "CORS & WebSocket Configuration",
    status: "done",
    details: "Connected React frontend to Rust backend with cross-origin support",
  },
  {
    timestamp: "Jan 17 - Fix 1",
    action: "Fixed ApiProvider.tsx",
    status: "fix",
    details: "Simplified to use VITE_API_BASE_URL env var instead of profile.fly_app_url",
  },
  {
    timestamp: "Jan 17 - Fix 2",
    action: "Fixed CORS Configuration",
    status: "fix",
    details: "Changed from AllowHeaders::any() to explicit headers list",
  },
  {
    timestamp: "Jan 17 - Error 5",
    action: "Git Ownership Error",
    status: "error",
    details: "repository path '/data/agent/react-test' is not owned by current user",
  },
  {
    timestamp: "Jan 17 - Fix 5",
    action: "Added git safe.directory",
    status: "fix",
    details: "Added git config --global --add safe.directory '*' to start.sh",
  },
  {
    timestamp: "Jan 17 - Fix 6",
    action: "Added VK_DATA_DIR Environment Variable",
    status: "fix",
    details: "Database was on ephemeral storage. Modified asset_dir() to check VK_DATA_DIR first, set to /data/agent in fly.toml",
  },
];

// Repositories
const repositories = {
  frontend: {
    name: "my-jarvis-web-vk",
    url: "https://github.com/erezgit/my-jarvis-web-vk",
    description: "VK React frontend adapted for My Jarvis",
    deployTo: "Vercel",
    deployUrl: "https://my-jarvis-web-vk.vercel.app",
    source: "vibe-kanban/frontend/",
    status: "LIVE",
  },
  backend: {
    name: "my-jarvis-agent-vk",
    url: "https://github.com/erezgit/my-jarvis-agent-vk",
    description: "VK Rust backend for My Jarvis",
    deployTo: "Fly.io",
    deployUrl: "https://my-jarvis-agent-vk.fly.dev",
    source: "vibe-kanban/crates/",
    status: "LIVE",
  },
};

// Tasks with completion status
const tasks = [
  { text: "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)", done: true },
  { text: "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app", done: true },
  { text: "Extract VK crates/ into my-jarvis-agent-vk for independent deployment", done: true },
  { text: "Deploy my-jarvis-web-vk to Vercel (connect repo to Vercel project)", done: true },
  { text: "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK backend)", done: false },
  { text: "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image", done: false },
  { text: "Deploy my-jarvis-agent-vk to Fly.io (single test instance via Admin-VK)", done: true },
  { text: "Configure CORS and WebSocket connection between Vercel → Fly", done: true },
  { text: "Verify: React on Vercel can connect to Rust on Fly.io", done: false },
];

// Architecture diagram data
const architectureFlow = [
  { name: "VK Repo", icon: FolderGit2, color: "#6e7681", description: "Original codebase" },
  { name: "my-jarvis-web-vk", icon: Globe, color: "#58a6ff", description: "React → Vercel" },
  { name: "my-jarvis-agent-vk", icon: Server, color: "#3fb950", description: "Rust → Fly.io" },
];

// Key files to create/modify
const keyFiles = [
  { path: "my-jarvis-web-vk/vite.config.ts", purpose: "Configure Vite for standalone build" },
  { path: "my-jarvis-web-vk/vercel.json", purpose: "Vercel deployment config" },
  { path: "my-jarvis-agent-vk/fly.toml", purpose: "Fly.io deployment config" },
  { path: "my-jarvis-agent-vk/Dockerfile", purpose: "Container build for Fly" },
  { path: "my-jarvis-web/app/admin-vk/page.tsx", purpose: "Admin panel for VK provisioning" },
];

// Configuration examples
const configExamples = {
  vercel: `{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://my-jarvis-agent-vk.fly.dev/api/:path*" }
  ]
}`,
  flyToml: `app = "my-jarvis-agent-vk"
primary_region = "ord"

[build]
  dockerfile = "Dockerfile"

[http_service]
  internal_port = 3100
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1`,
  viteConfig: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:3100',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
  },
});`,
};

export default function Phase1ForkDeployTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header - matching VK vs AgentRooms style */}
      <section className="bg-gradient-to-r from-[#f0883e]/20 to-[#3fb950]/20 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <GitFork className="w-8 h-8 text-[#f0883e]" />
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">{phaseInfo.phase}: {phaseInfo.title}</h2>
              <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
            </div>
          </div>
          <div className="text-right">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <div className="text-xs text-[#6e7681] mt-2">{phaseInfo.updatedDate}</div>
            <div className="text-[10px] text-[#6e7681]">{phaseInfo.updatedTime}</div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Split VK into two independent deployments: React frontend on Vercel, Rust backend on Fly.io.
          This proves our architecture before adding customizations.
        </p>

        {/* Visual Architecture */}
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex items-center justify-center gap-8">
            {architectureFlow.map((item, index) => (
              <div key={item.name} className="flex items-center gap-8">
                <div className="text-center">
                  <div
                    className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <div className="text-sm font-medium text-[#e6edf3]">{item.name}</div>
                  <div className="text-xs text-[#6e7681]">{item.description}</div>
                </div>
                {index < architectureFlow.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-[#6e7681]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repositories */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <GitFork className="w-5 h-5 text-[#a78bfa]" />
          Repositories
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Frontend Repo */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#58a6ff]">{repositories.frontend.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">{repositories.frontend.status}</span>
              </div>
              <a
                href={repositories.frontend.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#6e7681] hover:text-[#58a6ff] flex items-center gap-1"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">{repositories.frontend.description}</p>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <Cloud className="w-3 h-3 text-[#58a6ff]" />
                <span className="text-[#58a6ff]">{repositories.frontend.deployTo}</span>
              </div>
              <a
                href={repositories.frontend.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3fb950] hover:underline flex items-center gap-1"
              >
                {repositories.frontend.deployUrl?.replace('https://', '')} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Backend Repo */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#3fb950]">{repositories.backend.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">{repositories.backend.status}</span>
              </div>
              <a
                href={repositories.backend.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#6e7681] hover:text-[#3fb950] flex items-center gap-1"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">{repositories.backend.description}</p>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <Server className="w-3 h-3 text-[#3fb950]" />
                <span className="text-[#3fb950]">{repositories.backend.deployTo}</span>
              </div>
              <a
                href={repositories.backend.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3fb950] hover:underline flex items-center gap-1"
              >
                {repositories.backend.deployUrl?.replace('https://', '')} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-[#f0883e]/10 rounded-lg p-3">
          <p className="text-xs text-[#f0883e]">
            <strong>Migration Plan:</strong> Later, retire my-jarvis-web and my-jarvis-agent, then rename these repos to take their place.
          </p>
        </div>
      </section>

      {/* Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className={`text-sm ${task.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          {keyFiles.map((file) => (
            <div key={file.path} className="bg-[#252525] rounded-lg p-3">
              <code className="text-xs text-[#58a6ff] font-mono">{file.path}</code>
              <p className="text-xs text-[#6e7681] mt-1">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* vercel.json */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Cloud className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#58a6ff]">vercel.json</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.vercel}</pre>
          </div>
        </div>

        {/* fly.toml */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm font-medium text-[#3fb950]">fly.toml</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.flyToml}</pre>
          </div>
        </div>

        {/* vite.config.ts */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#a78bfa]">vite.config.ts</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono">{configExamples.viteConfig}</pre>
          </div>
        </div>
      </section>

      {/* Deployment Flow Visual */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Deployment Architecture</h2>
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex gap-4 h-48">
            {/* Vercel Side */}
            <div className="flex-1 bg-[#58a6ff]/10 rounded-lg p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Cloud className="w-5 h-5 text-[#58a6ff]" />
                <span className="text-sm font-medium text-[#58a6ff]">Vercel</span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-xs text-[#e6edf3] mb-1">my-jarvis-web-vk</div>
                <div className="text-xs text-[#6e7681]">Static React app</div>
                <div className="text-xs text-[#6e7681]">CDN distribution</div>
                <div className="mt-2 text-xs text-[#58a6ff]">myjarvis.app</div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex items-center">
              <div className="text-center">
                <ArrowRight className="w-6 h-6 text-[#f0883e] mb-1" />
                <div className="text-[10px] text-[#6e7681]">WebSocket</div>
                <div className="text-[10px] text-[#6e7681]">+ API</div>
              </div>
            </div>

            {/* Fly.io Side */}
            <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-5 h-5 text-[#3fb950]" />
                <span className="text-sm font-medium text-[#3fb950]">Fly.io</span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-xs text-[#e6edf3] mb-1">my-jarvis-agent-vk</div>
                <div className="text-xs text-[#6e7681]">Rust backend</div>
                <div className="text-xs text-[#6e7681]">Auto-stop/wake</div>
                <div className="mt-2 text-xs text-[#3fb950]">*.fly.dev:3100</div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3 text-center">
          React connects directly to Fly.io backend. No proxy needed after initial deploy.
        </p>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
            <span className="text-sm text-[#e6edf3]">Phase 0: Local Development Setup</span>
            <span className="text-xs text-[#3fb950] ml-auto">completed</span>
          </div>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#f0883e]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-2 flex items-center gap-2">
          <Circle className="w-5 h-5" />
          Deliverable - IN PROGRESS
        </h2>
        <p className="text-sm text-[#e6edf3] mb-4">
          Both deployments live. Root cause found: worktrees on ephemeral storage.
        </p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[#58a6ff] font-medium">Frontend</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">LIVE</span>
            </div>
            <a href="https://my-jarvis-web-vk.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#8b949e] hover:underline text-xs">
              my-jarvis-web-vk.vercel.app
            </a>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[#3fb950] font-medium">Backend</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">LIVE</span>
            </div>
            <a href="https://my-jarvis-agent-vk.fly.dev" target="_blank" rel="noopener noreferrer" className="text-[#8b949e] hover:underline text-xs">
              my-jarvis-agent-vk.fly.dev (health: 200)
            </a>
          </div>
        </div>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <div className="text-xs text-[#f0883e] font-medium mb-1">Next Step:</div>
          <ul className="text-xs text-[#8b949e] space-y-1">
            <li>• Add VK_TEMP_DIR env var support to path.rs</li>
            <li>• Set VK_TEMP_DIR=/data/worktrees in fly.toml</li>
            <li>• Redeploy and test</li>
          </ul>
        </div>
      </section>

      {/* Implementation Log */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#f59e0b]" />
          Implementation Log (Jan 17-18, 2026)
        </h2>
        <div className="space-y-3">
          {implementationLog.map((entry, i) => {
            const statusColors = {
              done: { bg: "bg-[#3fb950]/10", border: "border-[#3fb950]/30", icon: <CheckCircle2 className="w-4 h-4 text-[#3fb950]" /> },
              error: { bg: "bg-[#f85149]/10", border: "border-[#f85149]/30", icon: <AlertTriangle className="w-4 h-4 text-[#f85149]" /> },
              fix: { bg: "bg-[#58a6ff]/10", border: "border-[#58a6ff]/30", icon: <FileCode className="w-4 h-4 text-[#58a6ff]" /> },
            };
            const style = statusColors[entry.status];

            return (
              <div key={i} className={`${style.bg} border ${style.border} rounded-lg p-4`}>
                <div className="flex items-start gap-3">
                  {style.icon}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-[#e6edf3]">{entry.action}</span>
                      <span className="text-xs text-[#6e7681]">{entry.timestamp}</span>
                    </div>
                    {entry.details && (
                      <p className="text-sm text-[#8b949e] mb-2">{entry.details}</p>
                    )}
                    {entry.files && (
                      <div className="space-y-1">
                        {entry.files.map((f, j) => (
                          <div key={j} className="text-xs text-[#6e7681] font-mono">• {f}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
