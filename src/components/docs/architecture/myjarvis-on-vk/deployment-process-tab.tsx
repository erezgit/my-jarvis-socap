"use client";

import React from "react";
import {
  Rocket,
  GitBranch,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Server,
  Layers,
  ArrowRight,
  Terminal,
  RefreshCw,
  Zap,
  Package,
  FileCode,
  Settings
} from "lucide-react";

// Document metadata
const docInfo = {
  title: "Deployment Process",
  status: "active",
  statusColor: "#3fb950",
  updatedDate: "January 26, 2026",
  keyInsight: "Deploy my-jarvis-agent-vk to Fly.io with cargo-chef caching. skip_worktree defaults to true - no repos needed for agent dispatch!",
};

// Deployment methods
const deploymentMethods = [
  {
    name: "Manual Deploy (Recommended)",
    command: "cd my-jarvis-agent-vk && fly deploy --remote-only",
    time: "First: ~15-20min, Cached: ~2-4min",
    status: "primary",
    description: "Builds on Fly.io's remote builders. Uses cargo-chef for dependency caching.",
  },
  {
    name: "GitHub Auto-Deploy",
    command: "git push origin main (triggers webhook)",
    time: "Same as manual",
    status: "configured",
    description: "Auto-deploy on push enabled in Fly.io dashboard. Requires dockerfile specified in fly.toml.",
  },
];

// Build stages (cargo-chef)
const buildStages = [
  {
    stage: "1. Chef",
    description: "Install cargo-chef tool",
    cached: true,
    time: "~30s (cached)",
  },
  {
    stage: "2. Planner",
    description: "Analyze dependencies, create recipe.json",
    cached: false,
    time: "~30s",
  },
  {
    stage: "3. Builder (deps)",
    description: "Compile ALL dependencies (this is what gets cached!)",
    cached: true,
    time: "~12min (cached after first build)",
  },
  {
    stage: "4. Builder (app)",
    description: "Compile our Rust code only",
    cached: false,
    time: "~2-3min",
  },
  {
    stage: "5. Runtime",
    description: "Copy binary, install Claude Code CLI, setup terminal server",
    cached: true,
    time: "~30s (mostly cached)",
  },
];

// Key files
const keyFiles = [
  {
    file: "Dockerfile",
    purpose: "Multi-stage build with cargo-chef caching",
    location: "my-jarvis-agent-vk/Dockerfile",
  },
  {
    file: "fly.toml",
    purpose: "Fly.io configuration (app name, region, env vars, mounts)",
    location: "my-jarvis-agent-vk/fly.toml",
  },
  {
    file: "start.sh",
    purpose: "Startup script (runs VK server, Vite, terminal server)",
    location: "my-jarvis-agent-vk/start.sh",
  },
];

// Environment variables
const envVars = [
  { name: "HOST", value: "0.0.0.0", description: "Server bind address" },
  { name: "PORT", value: "3100", description: "Main server port" },
  { name: "VK_DATA_DIR", value: "/data/agent", description: "VK workspace (SQLite, session data)" },
  { name: "VK_TEMP_DIR", value: "/data/worktrees", description: "Git worktrees location" },
  { name: "VITE_PORT", value: "5173", description: "Vite dev server port" },
  { name: "TERMINAL_PORT", value: "3001", description: "Terminal server port" },
];

// Volume layout (Updated Jan 26, 2026 - matches start.sh VITE_APP_DIR)
const volumeLayout = [
  { path: "/data/agent/", description: "VK workspace - git repos, session data, SQLite database" },
  { path: "/data/jarvis/", description: "Main jarvis workspace - Claude Code works here" },
  { path: "/data/jarvis/my-jarvis/my-jarvis-app/", description: "My Jarvis App - Vite serves this (VITE_APP_DIR in start.sh)" },
  { path: "/data/worktrees/", description: "Git worktrees for non-Jarvis sessions" },
  { path: "/data/.claude/", description: "Claude Code config directory (created by start.sh)" },
  { path: "/data/.claude.json", description: "Claude Code settings with MCP config (merged on boot)" },
];

// MCP Configuration (CRITICAL - discovered Jan 23, 2026)
const mcpConfig = {
  overview: "MCP config is auto-merged into ~/.claude.json on every boot by start.sh",
  binaries: [
    { name: "server", path: "/usr/local/bin/server", description: "Main VK backend (Rust)" },
    { name: "mcp_task_server", path: "/usr/local/bin/mcp_task_server", description: "MCP server for Claude Code to call VK API" },
  ],
  keySettings: [
    { setting: "bypassPermissionsModeAccepted", value: "true", description: "Agents skip permission dialogs" },
    { setting: "mcpServers.vibe_kanban.command", value: "/usr/local/bin/mcp_task_server", description: "MCP binary path" },
    { setting: "mcpServers.vibe_kanban.env.VIBE_BACKEND_URL", value: "http://localhost:3100", description: "VK API endpoint" },
    { setting: "projects./data/app.allowedTools", value: "[Bash,Read,Write,Edit,...]", description: "Pre-approved tools for /data/app" },
    { setting: "projects./data/app.hasTrustDialogAccepted", value: "true", description: "Skip trust dialog for this project" },
  ],
  homeDir: "/data (via ENV HOME=/data in Dockerfile)",
};

// Useful commands
const usefulCommands = [
  {
    name: "Check releases",
    command: "fly releases -a my-jarvis-agent-vk",
    description: "See deployment history and versions",
  },
  {
    name: "View logs",
    command: "fly logs -a my-jarvis-agent-vk",
    description: "Stream live logs from the app",
  },
  {
    name: "SSH into machine",
    command: "fly ssh console -a my-jarvis-agent-vk",
    description: "Interactive shell on the Fly.io machine",
  },
  {
    name: "Check machine status",
    command: "fly machine list -a my-jarvis-agent-vk",
    description: "See machine state, region, volume",
  },
  {
    name: "Restart app",
    command: "fly apps restart my-jarvis-agent-vk",
    description: "Restart without redeploying",
  },
];

// Post-deploy setup steps for NEW USER PROVISIONING (Updated Jan 26, 2026)
// These steps are for setting up a brand new user instance from scratch
const postDeploySteps = [
  {
    step: "1. Clone my-jarvis-app to correct path",
    command: "fly ssh console -a {APP_NAME} -C \"sh -c 'mkdir -p /data/jarvis/my-jarvis && cd /data/jarvis/my-jarvis && git clone https://erezgit:\\$GITHUB_TOKEN@github.com/erezgit/my-jarvis-app.git my-jarvis-app'\"",
    description: "Clone to /data/jarvis/my-jarvis/my-jarvis-app (where start.sh expects it). Uses GITHUB_TOKEN env var for private repo auth.",
    critical: true,
  },
  {
    step: "2. Install npm dependencies",
    command: "fly ssh console -a {APP_NAME} -C \"sh -c 'cd /data/jarvis/my-jarvis/my-jarvis-app && npm install'\"",
    description: "Install node_modules BEFORE first restart. Otherwise Vite won't start until 2nd restart.",
    critical: true,
  },
  {
    step: "3. Restart machine",
    command: "fly apps restart {APP_NAME}",
    description: "Restart to run start.sh which starts VK server + Vite + terminal server. MCP config auto-merges.",
    critical: true,
  },
  {
    step: "4. Verify API Health",
    command: "curl https://{APP_NAME}.fly.dev/api/health",
    description: "Should return {\"success\":true,\"data\":\"OK\"}",
    critical: false,
  },
  {
    step: "5. Verify Vite is running",
    command: "fly ssh console -a {APP_NAME} -C \"ps\" | grep vite",
    description: "Should see node .../vite process running. If not, check /data/jarvis/my-jarvis/my-jarvis-app/node_modules exists.",
    critical: true,
  },
  {
    step: "6. Create VK Project",
    command: "curl -X POST https://{APP_NAME}.fly.dev/api/projects -H \"Content-Type: application/json\" -d '{\"name\": \"my-jarvis\", \"repositories\": []}'",
    description: "Creates a project to hold tasks. Note: repositories field is required even if empty.",
    critical: true,
  },
  {
    step: "7. Verify frontend loads",
    command: "curl -s -o /dev/null -w \"%{http_code}\" https://{APP_NAME}.fly.dev/",
    description: "Should return 200. This confirms Vite is serving the app.",
    critical: false,
  },
];

// Troubleshooting
const troubleshooting = [
  {
    problem: "Vite server unavailable (client error Connect)",
    solution: "Vite not running. Check: 1) /data/jarvis/my-jarvis/my-jarvis-app exists, 2) node_modules installed, 3) run 'fly apps restart'. On first boot, npm install must complete before Vite can start.",
  },
  {
    problem: "Auto-deploy not triggering",
    solution: "Check fly.toml has [build] dockerfile = \"Dockerfile\". Verify GitHub webhook in Fly.io dashboard.",
  },
  {
    problem: "Build takes too long",
    solution: "First build with cargo-chef is slow (~15min). Subsequent builds use cached dependencies (~2-4min).",
  },
  {
    problem: "App not listening warning",
    solution: "start.sh needs time to initialize. Check fly logs - if health checks pass, it's working.",
  },
  {
    problem: "Volume data lost",
    solution: "Volumes persist across deploys. If recreating machine, ensure volume is attached.",
  },
  {
    problem: "MCP tools work but start_workspace_session fails",
    solution: "Check skip_worktree is true (default). If using repos, ensure they're configured. Usually this means the project doesn't exist.",
  },
  {
    problem: "MCP config missing after deploy",
    solution: "start.sh should merge MCP config on every boot. Check jq is installed in Dockerfile. SSH in and check /data/.claude.json.",
  },
  {
    problem: "Git clone fails with 'could not read Username'",
    solution: "Private repo needs auth. Use: git clone https://erezgit:$GITHUB_TOKEN@github.com/... Ensure GITHUB_TOKEN env var is set on the machine.",
  },
  {
    problem: "API returns 'missing field repositories'",
    solution: "When creating VK project, include repositories field: {\"name\": \"my-jarvis\", \"repositories\": []}",
  },
  {
    problem: "CORS error blocking requests from frontend",
    solution: "CORS_ORIGINS env var may be outdated. Update with: fly machine update MACHINE_ID -a APP_NAME -e CORS_ORIGINS=\"https://my-jarvis-web-vk.vercel.app,https://my-jarvis-web-vk-dev.vercel.app,http://localhost:3100,http://localhost:3000\" --yes, then fly machine stop/start.",
  },
  {
    problem: "Vite shows as zombie process [npm exec vite -] in ps output",
    solution: "start.sh Vite process failed. Fix: 1) chown -R 1001:1001 /data/jarvis (fix permissions to appuser), 2) Manually start Vite: fly ssh console -a APP_NAME -C \"sh -c 'cd /data/jarvis/my-jarvis/my-jarvis-app && fuser -k 5173/tcp; npm exec vite -- --port 5173 --host 0.0.0.0 &'\". This will start a working Vite alongside the zombie.",
  },
];

export default function DeploymentProcessTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section
        className="rounded-xl p-6 border"
        style={{ backgroundColor: `${docInfo.statusColor}10`, borderColor: `${docInfo.statusColor}30` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Rocket className="w-6 h-6" style={{ color: docInfo.statusColor }} />
            <span className="text-xl font-semibold text-[#e6edf3]">{docInfo.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${docInfo.statusColor}20`, color: docInfo.statusColor }}
            >
              {docInfo.status}
            </span>
            <span className="text-sm text-[#6e7681]">{docInfo.updatedDate}</span>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">{docInfo.keyInsight}</p>
      </section>

      {/* Deployment Methods */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Rocket className="w-5 h-5 text-[#3fb950]" />
          Deployment Methods
        </h2>
        <div className="space-y-4">
          {deploymentMethods.map((method) => (
            <div key={method.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{method.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  method.status === 'primary' ? 'bg-[#3fb950]/20 text-[#3fb950]' : 'bg-[#58a6ff]/20 text-[#58a6ff]'
                }`}>
                  {method.status}
                </span>
              </div>
              <code className="text-xs text-[#f59e0b] bg-[#333] px-2 py-1 rounded block mb-2 font-mono">
                {method.command}
              </code>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-3 h-3 text-[#6e7681]" />
                <span className="text-xs text-[#6e7681]">{method.time}</span>
              </div>
              <p className="text-xs text-[#8b949e]">{method.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Build Stages (cargo-chef) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#f59e0b]" />
          Build Stages (cargo-chef)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          The Dockerfile uses cargo-chef to separate dependency compilation from app compilation.
          Dependencies are cached, so only code changes trigger recompilation.
        </p>
        <div className="space-y-2">
          {buildStages.map((stage) => (
            <div key={stage.stage} className="bg-[#252525] rounded-lg p-3 flex items-center gap-4">
              <div className="w-24 flex-shrink-0">
                <span className="text-sm font-medium text-[#e6edf3]">{stage.stage}</span>
              </div>
              <div className="flex-1">
                <span className="text-sm text-[#8b949e]">{stage.description}</span>
              </div>
              <div className="flex items-center gap-2">
                {stage.cached ? (
                  <span className="text-xs px-2 py-0.5 rounded bg-[#3fb950]/20 text-[#3fb950]">cached</span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded bg-[#6e7681]/20 text-[#6e7681]">runs each time</span>
                )}
                <span className="text-xs text-[#6e7681] w-32 text-right">{stage.time}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <Zap className="w-4 h-4 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-sm font-medium text-[#3fb950]">Why this matters:</span>
              <p className="text-xs text-[#8b949e] mt-1">
                First build compiles ~500 dependencies (~12min). After that, only stages 2 and 4 run for code changes (~2-4min total).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#58a6ff]" />
          Key Files
        </h2>
        <div className="space-y-2">
          {keyFiles.map((file) => (
            <div key={file.file} className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
              <div>
                <code className="text-sm text-[#e6edf3] font-mono">{file.file}</code>
                <p className="text-xs text-[#8b949e] mt-1">{file.purpose}</p>
              </div>
              <code className="text-xs text-[#6e7681]">{file.location}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Environment Variables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#a78bfa]" />
          Environment Variables
        </h2>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#333]">
              <tr>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Variable</th>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Value</th>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {envVars.map((env) => (
                <tr key={env.name} className="border-t border-[#333]">
                  <td className="px-4 py-2 font-mono text-[#f59e0b]">{env.name}</td>
                  <td className="px-4 py-2 font-mono text-[#e6edf3]">{env.value}</td>
                  <td className="px-4 py-2 text-[#8b949e]">{env.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Volume Layout */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#3ecf8e]" />
          Volume Layout (/data)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Persistent volume mounted at /data. Data survives restarts and deploys.
        </p>
        <div className="space-y-2">
          {volumeLayout.map((vol) => (
            <div key={vol.path} className="bg-[#252525] rounded-lg p-3 flex items-center gap-4">
              <code className="text-sm text-[#3fb950] font-mono w-40">{vol.path}</code>
              <span className="text-sm text-[#8b949e]">{vol.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MCP Configuration (CRITICAL) */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          MCP Configuration (Auto-configured on Boot!)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">{mcpConfig.overview}</p>

        {/* Binaries */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-2">Built Binaries (Dockerfile stage 4)</h3>
          <div className="space-y-2">
            {mcpConfig.binaries.map((bin) => (
              <div key={bin.name} className="bg-[#252525] rounded-lg p-3 flex items-center gap-4">
                <code className="text-sm text-[#3fb950] font-mono w-40">{bin.name}</code>
                <code className="text-xs text-[#6e7681]">{bin.path}</code>
                <span className="text-xs text-[#8b949e]">{bin.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Settings */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-2">MCP Config Settings (merged by start.sh)</h3>
          <div className="bg-[#252525] rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-[#333]">
                <tr>
                  <th className="text-left px-3 py-2 text-[#8b949e] font-medium">Setting</th>
                  <th className="text-left px-3 py-2 text-[#8b949e] font-medium">Value</th>
                  <th className="text-left px-3 py-2 text-[#8b949e] font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {mcpConfig.keySettings.map((item) => (
                  <tr key={item.setting} className="border-t border-[#333]">
                    <td className="px-3 py-2 font-mono text-[#f59e0b]">{item.setting}</td>
                    <td className="px-3 py-2 font-mono text-[#e6edf3]">{item.value}</td>
                    <td className="px-3 py-2 text-[#8b949e]">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Home Dir */}
        <div className="bg-[#252525] rounded-lg p-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm text-[#e6edf3]">HOME directory:</span>
            <code className="text-xs text-[#3fb950] font-mono">{mcpConfig.homeDir}</code>
          </div>
          <p className="text-xs text-[#8b949e] mt-1 ml-6">
            Critical: HOME must be /data so Claude Code finds .claude.json on the persistent volume
          </p>
        </div>
      </section>

      {/* Post-Deploy Setup (CRITICAL) */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Post-Deploy Setup (REQUIRED!)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          After deploying, complete these steps. skip_worktree defaults to true, so repos are optional.
          Agents work directly on /data/app without creating git worktrees.
        </p>
        <div className="space-y-3">
          {postDeploySteps.map((item) => (
            <div key={item.step} className={`bg-[#252525] rounded-lg p-4 ${item.critical ? 'border border-[#f59e0b]/50' : ''}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{item.step}</span>
                {item.critical && (
                  <span className="text-xs px-2 py-0.5 rounded bg-[#f59e0b]/20 text-[#f59e0b]">critical</span>
                )}
              </div>
              <code className="text-xs text-[#f59e0b] bg-[#333] px-2 py-1 rounded block mb-2 font-mono whitespace-pre-wrap break-all">
                {item.command}
              </code>
              <p className="text-xs text-[#8b949e]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Useful Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#f0883e]" />
          Useful Commands
        </h2>
        <div className="space-y-3">
          {usefulCommands.map((cmd) => (
            <div key={cmd.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{cmd.name}</span>
              </div>
              <code className="text-xs text-[#f59e0b] bg-[#333] px-2 py-1 rounded block mb-2 font-mono">
                {cmd.command}
              </code>
              <p className="text-xs text-[#8b949e]">{cmd.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f59e0b]" />
          Troubleshooting
        </h2>
        <div className="space-y-3">
          {troubleshooting.map((item) => (
            <div key={item.problem} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium text-[#e6edf3]">{item.problem}</span>
                  <p className="text-xs text-[#8b949e] mt-1">{item.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Reference */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Quick Reference</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-[#8b949e]">App Name:</span>
            <span className="text-[#e6edf3] ml-2 font-mono">my-jarvis-agent-vk</span>
          </div>
          <div>
            <span className="text-[#8b949e]">Region:</span>
            <span className="text-[#e6edf3] ml-2">sjc (San Jose)</span>
          </div>
          <div>
            <span className="text-[#8b949e]">URL:</span>
            <span className="text-[#58a6ff] ml-2">https://my-jarvis-agent-vk.fly.dev</span>
          </div>
          <div>
            <span className="text-[#8b949e]">Volume:</span>
            <span className="text-[#e6edf3] ml-2 font-mono">vk_data</span>
          </div>
          <div>
            <span className="text-[#8b949e]">Machine:</span>
            <span className="text-[#e6edf3] ml-2">shared-cpu-1x, 2GB RAM</span>
          </div>
          <div>
            <span className="text-[#8b949e]">GitHub:</span>
            <span className="text-[#e6edf3] ml-2 font-mono">erezgit/my-jarvis-agent-vk</span>
          </div>
        </div>
      </section>
    </div>
  );
}
