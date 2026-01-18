"use client";

import { CheckCircle2, Circle, AlertTriangle, Terminal, FileCode, Server, Globe, Database, GitBranch, Clock } from "lucide-react";

// Implementation Log Entry Type
interface LogEntry {
  timestamp: string;
  action: string;
  status: "done" | "error" | "fix";
  details?: string;
  files?: string[];
  commands?: string[];
}

// Full implementation log for Phase 1
const implementationLog: LogEntry[] = [
  // ============ JAN 18, 2026 SESSION ============
  {
    timestamp: "Jan 18, 2026 - Session Start",
    action: "Investigating Production WebSocket Failures",
    status: "done",
    details: "User reported chat not working - stuck on 'loading history' when starting new tasks in Vibe Kanban.",
  },
  {
    timestamp: "Jan 18 - Error 7",
    action: "WebSocket Connecting to localhost",
    status: "error",
    details: "Console showed WebSocket trying to connect to ws://127.0.0.1:3100 instead of Fly.io backend. Worked locally, failed in production.",
  },
  {
    timestamp: "Jan 18 - Fix 7",
    action: "Fixed Vercel Environment Variable",
    status: "fix",
    details: "VITE_API_BASE_URL in Vercel had trailing newline character. Removed and re-added correctly.",
    commands: [
      "vercel env rm VITE_API_BASE_URL production",
      "vercel env add VITE_API_BASE_URL production (enter value, Ctrl+D)",
      "vercel --prod",
    ],
  },
  {
    timestamp: "Jan 18 - Error 8",
    action: "Worktree Metadata Directory Missing",
    status: "error",
    details: "Failed to read worktree metadata directory at /data/agent/react-test/.git/worktrees: No such file or directory",
  },
  {
    timestamp: "Jan 18 - Temp Fix",
    action: "Created worktrees directory manually",
    status: "fix",
    details: "SSH'd into Fly machine and created missing directory. Issue kept recurring.",
    commands: [
      "fly ssh console -a my-jarvis-agent-vk",
      "mkdir -p /data/agent/react-test/.git/worktrees",
    ],
  },
  {
    timestamp: "Jan 18 - Error 9",
    action: "Orphaned Branches Error",
    status: "error",
    details: "fatal: a branch named 'vk/XXXX-hi' already exists. Branches persisted but worktrees kept disappearing.",
  },
  {
    timestamp: "Jan 18 - Temp Fix",
    action: "Deleted orphaned branches manually",
    status: "fix",
    details: "Kept reappearing after each deploy or machine restart.",
    commands: [
      "fly ssh console -a my-jarvis-agent-vk",
      "cd /data/agent/react-test && git branch -D vk/XXXX-hi",
    ],
  },
  {
    timestamp: "Jan 18 - ROOT CAUSE DISCOVERY",
    action: "Found Ephemeral vs Persistent Storage Bug",
    status: "done",
    details: "User asked 'Why does it work locally but not in production?' Leading to deep investigation of how my-jarvis-agent solved this.",
  },
  {
    timestamp: "Jan 18 - Root Cause Analysis",
    action: "Worktrees on Ephemeral Storage",
    status: "error",
    details: "get_vibe_kanban_temp_dir() in path.rs returns /var/tmp/vibe-kanban on Linux. /var/tmp is EPHEMERAL container filesystem, NOT the persistent /data volume. Worktrees created in ephemeral storage → wiped on restart → branches remain → orphaned branches.",
    files: [
      "my-jarvis-agent-vk/crates/utils/src/path.rs:116 → returns /var/tmp on Linux",
      "my-jarvis-agent-vk/crates/services/src/services/worktree_manager.rs:525 → uses get_vibe_kanban_temp_dir().join('worktrees')",
    ],
  },
  {
    timestamp: "Jan 18 - Why Local Works",
    action: "macOS vs Linux Temp Directories",
    status: "done",
    details: "On macOS, std::env::temp_dir() returns /var/folders/... which IS persistent user storage. On Linux in Docker/Fly, /var/tmp is ephemeral container filesystem. Local development never sees this bug.",
  },
  {
    timestamp: "Jan 18 - Reference Pattern",
    action: "Studied my-jarvis-agent Architecture",
    status: "done",
    details: "In my-jarvis-agent, everything runs from /home/node which IS the mounted volume. WORKSPACE_DIR=/home/node. No temp directory issues because workspace IS the persistent volume.",
    files: [
      "my-jarvis-agent/fly.toml → mounts /home/node as workspace_data volume",
      "my-jarvis-agent/Dockerfile → WORKSPACE_DIR=/home/node",
      "my-jarvis-agent/docker-entrypoint.sh → Runs in /home/node",
    ],
  },
  {
    timestamp: "Jan 18 - Proposed Fix",
    action: "Add VK_TEMP_DIR Environment Variable",
    status: "done",
    details: "Same pattern as VK_DATA_DIR fix. Modify get_vibe_kanban_temp_dir() to check VK_TEMP_DIR env var first. Set VK_TEMP_DIR=/data/worktrees in fly.toml. Worktrees will persist on volume.",
    files: [
      "my-jarvis-agent-vk/crates/utils/src/path.rs → check VK_TEMP_DIR env var",
      "my-jarvis-agent-vk/fly.toml → VK_TEMP_DIR=/data/worktrees",
    ],
  },
  // ============ JAN 17, 2026 SESSION ============
  {
    timestamp: "Jan 17, 2026 - Session Start",
    action: "Resumed from context compaction",
    status: "done",
    details: "Both deployments were already live from previous session. Frontend on Vercel, Backend on Fly.io.",
  },
  {
    timestamp: "Jan 17 - Step 1",
    action: "CORS & WebSocket Configuration",
    status: "done",
    details: "Connected React frontend to Rust backend with cross-origin support",
    files: [
      "my-jarvis-web-vk/src/lib/config.ts (created - centralized API base URL)",
      "my-jarvis-web-vk/src/lib/api.ts (updated - use buildApiUrl)",
      "my-jarvis-web-vk/src/hooks/useJsonPatchWsStream.ts (updated - use buildWsUrl)",
      "my-jarvis-web-vk/src/components/ui-new/hooks/useWorkspaces.ts (updated)",
      "my-jarvis-agent-vk/crates/server/Cargo.toml (added tower-http)",
      "my-jarvis-agent-vk/crates/server/src/routes/mod.rs (added CORS layer)",
    ],
  },
  {
    timestamp: "Jan 17 - Error 1",
    action: "TypeScript Build Error",
    status: "error",
    details: "Property 'fly_app_url' does not exist on type 'ProfileResponse'",
    files: ["my-jarvis-web-vk/src/lib/ApiProvider.tsx"],
  },
  {
    timestamp: "Jan 17 - Fix 1",
    action: "Fixed ApiProvider.tsx",
    status: "fix",
    details: "Simplified to use VITE_API_BASE_URL env var instead of profile.fly_app_url",
    files: ["my-jarvis-web-vk/src/lib/ApiProvider.tsx"],
  },
  {
    timestamp: "Jan 17 - Error 2",
    action: "CORS Panic on Backend",
    status: "error",
    details: "Cannot combine Access-Control-Allow-Credentials: true with Access-Control-Allow-Headers: *",
  },
  {
    timestamp: "Jan 17 - Fix 2",
    action: "Fixed CORS Configuration",
    status: "fix",
    details: "Changed from AllowHeaders::any() to explicit headers list",
    files: ["my-jarvis-agent-vk/crates/server/src/routes/mod.rs"],
    commands: ["fly deploy --now"],
  },
  {
    timestamp: "Jan 17 - Error 3",
    action: "start.sh Git Clone Failure",
    status: "error",
    details: "start.sh was trying to clone private GitHub repo, failed without credentials",
  },
  {
    timestamp: "Jan 17 - Fix 3",
    action: "Simplified start.sh",
    status: "fix",
    details: "Removed Vite setup for Phase 1 - just run Rust server",
    files: ["my-jarvis-agent-vk/start.sh"],
    commands: ["fly deploy --now"],
  },
  {
    timestamp: "Jan 17 - Milestone",
    action: "Backend Deploy Successful",
    status: "done",
    details: "Health endpoint returns 200 OK, CORS headers present",
    commands: [
      "curl -s https://my-jarvis-agent-vk.fly.dev/health -H 'Origin: https://my-jarvis-web-vk.vercel.app'",
    ],
  },
  {
    timestamp: "Jan 17 - Step 2",
    action: "User Testing - No Repository",
    status: "error",
    details: "User could access frontend but no repo to select for project creation",
  },
  {
    timestamp: "Jan 17 - Fix 4",
    action: "Cloned Test Repository",
    status: "fix",
    details: "SSH'd into Fly machine, cloned facebook/react as test repo",
    commands: [
      "fly ssh console -a my-jarvis-agent-vk",
      "cd /data/agent && git clone --depth 1 https://github.com/facebook/react.git react-test",
    ],
  },
  {
    timestamp: "Jan 17 - Error 4",
    action: "Create Button Disabled",
    status: "error",
    details: "User could create project, select Claude Code, type message - but Create button stayed disabled",
  },
  {
    timestamp: "Jan 17 - Root Cause Analysis",
    action: "Found Branch Loading Issue",
    status: "done",
    details: "CreateAttemptDialog requires projectRepos.length > 0 AND allBranchesSelected. The /api/repos/{id}/branches endpoint was failing.",
  },
  {
    timestamp: "Jan 17 - Error 5",
    action: "Git Ownership Error",
    status: "error",
    details: "GitServiceError: repository path '/data/agent/react-test' is not owned by current user; class=Config (7); code=Owner (-36)",
  },
  {
    timestamp: "Jan 17 - Fix 5",
    action: "Added git safe.directory",
    status: "fix",
    details: "Added git config --global --add safe.directory '*' to start.sh",
    files: ["my-jarvis-agent-vk/start.sh"],
    commands: ["fly deploy --now"],
  },
  {
    timestamp: "Jan 17 - Error 6",
    action: "Database Wiped on Deploy",
    status: "error",
    details: "After deploy, project was gone. Database stored in ephemeral container storage, not persistent volume.",
  },
  {
    timestamp: "Jan 17 - Root Cause",
    action: "Found Database Path Issue",
    status: "done",
    details: "asset_dir() uses ProjectDirs which defaults to ~/.local/share/vibe-kanban/ - not /data volume",
    files: ["my-jarvis-agent-vk/crates/utils/src/assets.rs"],
  },
  {
    timestamp: "Jan 17 - Fix 6",
    action: "Added VK_DATA_DIR Environment Variable",
    status: "fix",
    details: "Modified asset_dir() to check VK_DATA_DIR first, set to /data/agent in fly.toml",
    files: [
      "my-jarvis-agent-vk/crates/utils/src/assets.rs (check VK_DATA_DIR env var first)",
      "my-jarvis-agent-vk/fly.toml (VK_DATA_DIR = /data/agent)",
    ],
    commands: ["fly deploy --now (full rebuild ~13 min)"],
  },
  {
    timestamp: "Jan 17 - Final State",
    action: "Database Now Persists",
    status: "done",
    details: "db.sqlite stored at /data/agent/db.sqlite on persistent volume. Created project via API, branches endpoint works.",
    commands: [
      "curl -s POST .../api/repos -d '{\"path\": \"/data/agent/react-test\", \"display_name\": \"react-test\"}'",
      "curl -s POST .../api/projects -d '{\"name\": \"react-test\", \"repositories\": [{\"display_name\": \"react-test\", \"git_repo_path\": \"/data/agent/react-test\"}]}'",
    ],
  },
];

// Current status
const currentStatus = {
  frontend: {
    url: "https://my-jarvis-web-vk.vercel.app",
    status: "deployed",
    env: "VITE_API_BASE_URL=https://my-jarvis-agent-vk.fly.dev",
  },
  backend: {
    url: "https://my-jarvis-agent-vk.fly.dev",
    status: "deployed",
    database: "/data/agent/db.sqlite (persistent)",
    testRepo: "/data/agent/react-test",
  },
  blocking: {
    issue: "Worktrees stored on ephemeral /var/tmp instead of persistent /data volume",
    suspectedCause: "get_vibe_kanban_temp_dir() in path.rs hardcodes /var/tmp on Linux",
    nextStep: "Add VK_TEMP_DIR env var support to path.rs, set VK_TEMP_DIR=/data/worktrees in fly.toml",
  },
};

// Commits made during Phase 1
const commits = [
  { hash: "e5b8467", message: "Fix database persistence and git ownership for Fly.io deployment", repo: "my-jarvis-agent-vk" },
  { hash: "43cd241", message: "Simplified start.sh for Phase 1 - just Rust backend", repo: "my-jarvis-agent-vk" },
  { hash: "(earlier)", message: "Add tower-http CORS support", repo: "my-jarvis-agent-vk" },
  { hash: "(vercel)", message: "Add centralized API config, fix ApiProvider", repo: "my-jarvis-web-vk" },
];

export default function Phase1ImplementationLog() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl p-6 bg-gradient-to-r from-[#58a6ff]/20 to-[#3fb950]/20">
        <div className="flex items-center gap-3 mb-2">
          <Terminal className="w-6 h-6 text-[#58a6ff]" />
          <h1 className="text-2xl font-bold text-[#e6edf3]">Phase 1: Implementation Log</h1>
        </div>
        <p className="text-[#8b949e]">Fork & Deploy VK Base - Detailed session log</p>
        <p className="text-xs text-[#6e7681] mt-2">January 17-18, 2026</p>
      </div>

      {/* Current Status */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#e6edf3] flex items-center gap-2">
          <Server className="w-5 h-5 text-[#3fb950]" />
          Current Deployment Status
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#e6edf3]">Frontend (Vercel)</span>
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">deployed</span>
            </div>
            <a href={currentStatus.frontend.url} target="_blank" className="text-xs text-[#58a6ff] hover:underline">
              {currentStatus.frontend.url}
            </a>
            <div className="text-xs text-[#6e7681] mt-1 font-mono">{currentStatus.frontend.env}</div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#e6edf3]">Backend (Fly.io)</span>
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">deployed</span>
            </div>
            <a href={currentStatus.backend.url} target="_blank" className="text-xs text-[#58a6ff] hover:underline">
              {currentStatus.backend.url}
            </a>
            <div className="text-xs text-[#6e7681] mt-1 font-mono">DB: {currentStatus.backend.database}</div>
          </div>
        </div>

        <div className="bg-[#f0883e]/10 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-[#f0883e]" />
            <span className="text-sm font-medium text-[#f0883e]">Blocking Issue</span>
          </div>
          <p className="text-sm text-[#e6edf3]">{currentStatus.blocking.issue}</p>
          <p className="text-xs text-[#6e7681] mt-1">Next: {currentStatus.blocking.nextStep}</p>
        </div>
      </div>

      {/* Commits */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#e6edf3] flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-[#a78bfa]" />
          Commits This Session
        </h2>
        <div className="space-y-2">
          {commits.map((c, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <code className="text-xs text-[#f0883e] font-mono">{c.hash}</code>
              <span className="text-sm text-[#e6edf3]">{c.message}</span>
              <span className="text-xs text-[#6e7681] ml-auto">{c.repo}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Implementation Log */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#e6edf3] flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#f59e0b]" />
          Full Implementation Log
        </h2>

        <div className="space-y-3">
          {implementationLog.map((entry, i) => {
            const statusColors = {
              done: { bg: "bg-[#3fb950]/10", icon: <CheckCircle2 className="w-4 h-4 text-[#3fb950]" /> },
              error: { bg: "bg-[#f85149]/10", icon: <AlertTriangle className="w-4 h-4 text-[#f85149]" /> },
              fix: { bg: "bg-[#58a6ff]/10", icon: <FileCode className="w-4 h-4 text-[#58a6ff]" /> },
            };
            const style = statusColors[entry.status];

            return (
              <div key={i} className={`${style.bg} rounded-lg p-4`}>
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
                    {entry.commands && (
                      <div className="mt-2 space-y-1">
                        {entry.commands.map((cmd, j) => (
                          <code key={j} className="block text-xs bg-[#0d1117] text-[#7ee787] px-2 py-1 rounded font-mono">
                            $ {cmd}
                          </code>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
