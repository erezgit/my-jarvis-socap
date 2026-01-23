"use client";

import React from "react";
import {
  UserPlus,
  Server,
  Database,
  Key,
  Globe,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Code,
  Settings,
  HardDrive,
  Shield,
  RefreshCw,
  Layers,
  GitCompare,
} from "lucide-react";

// Document metadata
const docInfo = {
  title: "Admin-VK User Provisioning Design",
  status: "planned",
  statusColor: "#58a6ff",
  updatedDate: "January 23, 2026",
  keyInsight: "Differences from old admin: uses my-jarvis-agent-vk image, mounts /data, skip_worktree=true. Same Supabase auth + Fly.io machine approach.",
};

// Comparison: Old Admin vs Admin-VK
const comparisonTable = [
  {
    aspect: "Docker Image",
    oldAdmin: "my-jarvis-agent (Express/Node.js)",
    adminVk: "my-jarvis-agent-vk (Rust VK backend)",
  },
  {
    aspect: "Internal Port",
    oldAdmin: "10000",
    adminVk: "3100",
  },
  {
    aspect: "Volume Mount Path",
    oldAdmin: "/home/node",
    adminVk: "/data",
  },
  {
    aspect: "Volume Contents",
    oldAdmin: "Workspace files only",
    adminVk: "/data/agent (VK), /data/app (UI), /data/.claude (config)",
  },
  {
    aspect: "Environment Variables",
    oldAdmin: "JWT_SECRET, API keys, USER_ID",
    adminVk: "Same + VITE_PORT, TERMINAL_PORT, VK_DATA_DIR, VK_TEMP_DIR",
  },
  {
    aspect: "Startup Script",
    oldAdmin: "npm start (single process)",
    adminVk: "start.sh (VK + Vite + Terminal + MCP config)",
  },
  {
    aspect: "Claude Code MCP",
    oldAdmin: "Not configured",
    adminVk: "Auto-configured on boot via start.sh jq merge",
  },
  {
    aspect: "Post-Deploy Setup",
    oldAdmin: "Clone workspace repo",
    adminVk: "Clone my-jarvis-app to /data/app, create VK project",
  },
];

// Provisioning steps for VK-based users
const provisioningSteps = [
  {
    id: 1,
    name: "Generate secure password",
    description: "12-character random password for Supabase auth",
    apiCall: null,
    notes: "Same as old admin",
  },
  {
    id: 2,
    name: "Create Supabase auth user",
    description: "Create user with username@myjarvis.io email",
    apiCall: "supabase.auth.admin.createUser()",
    notes: "Idempotent - checks if user exists first",
  },
  {
    id: 3,
    name: "Create Fly.io app",
    description: "Create my-jarvis-{username} app in sjc region",
    apiCall: "fly.createApp(appName)",
    notes: "Idempotent - checks if app exists",
  },
  {
    id: 4,
    name: "Allocate IP addresses",
    description: "Shared IPv4 + dedicated IPv6 for HTTPS",
    apiCall: "fly.allocateSharedIpv4() + fly.allocateIpv6()",
    notes: "Required for fly.dev subdomain routing",
  },
  {
    id: 5,
    name: "Create storage volume",
    description: "10GB volume named vol_{username} in sjc",
    apiCall: "fly.createVolume(appName, volumeName, 'sjc', 10)",
    notes: "Persistent across deploys. CRITICAL: must mount at /data",
  },
  {
    id: 6,
    name: "Deploy machine",
    description: "Create machine with my-jarvis-agent-vk image",
    apiCall: "fly.createMachine(appName, machineConfig)",
    notes: "NEW: Uses VK image, port 3100, /data mount",
  },
  {
    id: 7,
    name: "Wait for machine start",
    description: "Poll until machine reports running state",
    apiCall: "fly.waitForMachineStart()",
    notes: "Timeout after 60s",
  },
  {
    id: 8,
    name: "Create database mapping",
    description: "Insert into user_instances table",
    apiCall: "supabase.from('user_instances').upsert()",
    notes: "Links Supabase user_id to fly_app_url",
  },
  {
    id: 9,
    name: "Initialize workspace",
    description: "Clone my-jarvis-app, create VK project",
    apiCall: "fly.execCommand() or custom setup script",
    notes: "NEW: Must clone to /data/app, not /home/node",
  },
  {
    id: 10,
    name: "Restart machine",
    description: "Restart to pick up new config",
    apiCall: "fly.restartMachine()",
    notes: "MCP config is set by start.sh on boot",
  },
  {
    id: 11,
    name: "Verify health check",
    description: "Poll /api/health until 200 OK",
    apiCall: "fetch(`https://${appUrl}/api/health`)",
    notes: "NEW: endpoint is /api/health not /health",
  },
];

// Machine configuration for VK-based users
const machineConfig = {
  image: "registry.fly.io/my-jarvis-agent-vk:deployment-{sha}",
  env: {
    JWT_SECRET: "(from env)",
    LOGIN_URL: "https://www.myjarvis.io/login",
    OPENAI_API_KEY: "(from env)",
    COMPOSIO_API_KEY: "(from env)",
    ANTHROPIC_API_KEY: "(from env)",
    SUPABASE_URL: "(from env)",
    SUPABASE_SERVICE_KEY: "(from env)",
    USER_ID: "(generated uuid)",
    // VK-specific env vars (set in image's fly.toml, but can override):
    // HOST: "0.0.0.0",
    // PORT: "3100",
    // VK_DATA_DIR: "/data/agent",
    // VK_TEMP_DIR: "/data/worktrees",
    // VITE_PORT: "5173",
    // TERMINAL_PORT: "3001",
  },
  services: [
    {
      internal_port: 3100, // NOT 10000 like old admin
      ports: [{ port: 443 }, { port: 80 }],
      autostop: true,
      autostart: true,
    },
  ],
  mounts: [
    {
      volume: "(volume_id)",
      path: "/data", // NOT /home/node like old admin
    },
  ],
  guest: {
    cpu_kind: "shared",
    cpus: 1,
    memory_mb: 2048,
  },
};

// Setup script for workspace initialization
const setupScript = `#!/bin/sh
# setup-workspace.sh - Run after machine starts

# Clone my-jarvis-app to /data/app (for Vite dev server)
if [ ! -d "/data/app/.git" ]; then
  git clone https://github.com/erezgit/my-jarvis-app.git /data/app
fi

# Create VK project via API (if not exists)
PROJECT=$(curl -s http://localhost:3100/api/projects | jq -r '.data[0].id // empty')
if [ -z "$PROJECT" ]; then
  PROJECT=$(curl -s -X POST http://localhost:3100/api/projects \\
    -H "Content-Type: application/json" \\
    -d '{"name": "my-jarvis"}' | jq -r '.data.id')
fi
echo "Project ID: $PROJECT"

# Note: Repo not required since skip_worktree defaults to true
# Agents work directly on /data/app without creating git worktrees
`;

// Key differences to implement
const implementationTasks = [
  {
    task: "Update machineConfig image",
    description: "Use my-jarvis-agent-vk image instead of my-jarvis-agent",
    priority: "critical",
    file: "lib/admin/provisioning.ts",
  },
  {
    task: "Change internal port to 3100",
    description: "VK backend listens on 3100, not 10000",
    priority: "critical",
    file: "lib/admin/provisioning.ts",
  },
  {
    task: "Update mount path to /data",
    description: "Volume mounts at /data, not /home/node",
    priority: "critical",
    file: "lib/admin/provisioning.ts",
  },
  {
    task: "Update health check endpoint",
    description: "VK uses /api/health, not /health",
    priority: "high",
    file: "lib/admin/provisioning.ts",
  },
  {
    task: "Update setup script",
    description: "Clone to /data/app, create VK project, skip repo setup",
    priority: "high",
    file: "Create setup-vk-workspace.sh",
  },
  {
    task: "Add VK-specific env vars (optional)",
    description: "VITE_PORT, TERMINAL_PORT already in image, but can override",
    priority: "low",
    file: "lib/admin/provisioning.ts",
  },
];

// Database schema reference
const userInstancesSchema = `
-- Supabase: user_instances table
CREATE TABLE user_instances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  fly_app_name TEXT NOT NULL,
  fly_app_url TEXT NOT NULL,  -- hostname only, e.g. "my-jarvis-john.fly.dev"
  status TEXT NOT NULL DEFAULT 'provisioning',  -- 'provisioning' | 'ready' | 'error'
  provisioned_at TIMESTAMPTZ DEFAULT now(),
  password TEXT,  -- stored for admin reference
  agent_version TEXT,  -- e.g. "1.2.3" from deployment
  UNIQUE(user_id)
);
`;

export default function AdminVkProvisioningTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section
        className="rounded-xl p-6 border"
        style={{ backgroundColor: `${docInfo.statusColor}10`, borderColor: `${docInfo.statusColor}30` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <UserPlus className="w-6 h-6" style={{ color: docInfo.statusColor }} />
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

      {/* Comparison Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-[#f59e0b]" />
          Old Admin vs Admin-VK
        </h2>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#333]">
              <tr>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Aspect</th>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Old Admin (my-jarvis-agent)</th>
                <th className="text-left px-4 py-2 text-[#8b949e] font-medium">Admin-VK (my-jarvis-agent-vk)</th>
              </tr>
            </thead>
            <tbody>
              {comparisonTable.map((row) => (
                <tr key={row.aspect} className="border-t border-[#333]">
                  <td className="px-4 py-2 text-[#e6edf3] font-medium">{row.aspect}</td>
                  <td className="px-4 py-2 text-[#6e7681] font-mono text-xs">{row.oldAdmin}</td>
                  <td className="px-4 py-2 text-[#3fb950] font-mono text-xs">{row.adminVk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Provisioning Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#3fb950]" />
          Provisioning Steps (11 steps)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Same 11-step flow as old admin, but with VK-specific configuration changes highlighted.
        </p>
        <div className="space-y-2">
          {provisioningSteps.map((step) => (
            <div key={step.id} className="bg-[#252525] rounded-lg p-3 flex items-start gap-4">
              <div className="w-8 h-8 flex items-center justify-center bg-[#333] rounded-full text-sm font-medium text-[#58a6ff]">
                {step.id}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-[#e6edf3]">{step.name}</span>
                  {step.notes.includes("NEW") && (
                    <span className="text-xs px-2 py-0.5 rounded bg-[#3fb950]/20 text-[#3fb950]">changed</span>
                  )}
                </div>
                <p className="text-xs text-[#8b949e] mb-1">{step.description}</p>
                {step.apiCall && (
                  <code className="text-xs text-[#f59e0b] bg-[#333] px-2 py-0.5 rounded">{step.apiCall}</code>
                )}
                <p className="text-xs text-[#6e7681] mt-1">{step.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Machine Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#a78bfa]" />
          Machine Configuration
        </h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto whitespace-pre">
{`{
  "image": "registry.fly.io/my-jarvis-agent-vk:deployment-{sha}",
  "env": {
    "JWT_SECRET": "(from env)",
    "LOGIN_URL": "https://www.myjarvis.io/login",
    "OPENAI_API_KEY": "(from env)",
    "COMPOSIO_API_KEY": "(from env)",
    "ANTHROPIC_API_KEY": "(from env)",
    "SUPABASE_URL": "(from env)",
    "SUPABASE_SERVICE_KEY": "(from env)",
    "USER_ID": "(generated uuid)"
  },
  "services": [{
    "internal_port": 3100,  // <-- NOT 10000
    "ports": [{ "port": 443 }, { "port": 80 }],
    "autostop": true,
    "autostart": true,
    "checks": [{
      "type": "http",
      "path": "/api/health",  // <-- NOT /health
      "port": 3100
    }]
  }],
  "mounts": [{
    "volume": "(volume_id)",
    "path": "/data"  // <-- NOT /home/node
  }],
  "guest": {
    "cpu_kind": "shared",
    "cpus": 1,
    "memory_mb": 2048
  }
}`}
          </pre>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-xs font-medium text-[#f59e0b]">Port Change</span>
            </div>
            <p className="text-xs text-[#8b949e]">internal_port: 3100 (was 10000)</p>
          </div>
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <HardDrive className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-xs font-medium text-[#f59e0b]">Mount Path</span>
            </div>
            <p className="text-xs text-[#8b949e]">path: /data (was /home/node)</p>
          </div>
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-xs font-medium text-[#f59e0b]">Health Check</span>
            </div>
            <p className="text-xs text-[#8b949e]">path: /api/health (was /health)</p>
          </div>
        </div>
      </section>

      {/* Setup Script */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#3ecf8e]" />
          Workspace Setup Script (Step 9)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Run after machine starts to initialize the workspace. Key difference: clone to /data/app, create VK project.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto whitespace-pre">
{setupScript}
          </pre>
        </div>
      </section>

      {/* Implementation Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#f0883e]" />
          Implementation Tasks
        </h2>
        <div className="space-y-2">
          {implementationTasks.map((task) => (
            <div key={task.task} className="bg-[#252525] rounded-lg p-3 flex items-center gap-4">
              <span className={`text-xs px-2 py-0.5 rounded ${
                task.priority === 'critical' ? 'bg-[#f85149]/20 text-[#f85149]' :
                task.priority === 'high' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' :
                'bg-[#6e7681]/20 text-[#6e7681]'
              }`}>
                {task.priority}
              </span>
              <div className="flex-1">
                <span className="text-sm font-medium text-[#e6edf3]">{task.task}</span>
                <p className="text-xs text-[#8b949e]">{task.description}</p>
              </div>
              <code className="text-xs text-[#6e7681]">{task.file}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Database Schema */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#3ecf8e]" />
          Database Schema (unchanged)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          user_instances table is the same. fly_app_url stores the hostname for VK machines.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto whitespace-pre">
{userInstancesSchema}
          </pre>
        </div>
      </section>

      {/* MCP Configuration (CRITICAL) */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          MCP Configuration (Auto-configured!)
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Unlike old admin, VK machines auto-configure MCP on every boot via start.sh. No manual setup needed!
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto whitespace-pre">
{`# From start.sh - runs on every boot
MCP_CONFIG='{
  "bypassPermissionsModeAccepted": true,
  "mcpServers": {
    "vibe_kanban": {
      "command": "/usr/local/bin/mcp_task_server",
      "args": [],
      "env": {
        "VIBE_BACKEND_URL": "http://localhost:3100"
      }
    }
  },
  "projects": {
    "/data/app": {
      "allowedTools": ["Bash","Read","Write","Edit",...],
      "hasTrustDialogAccepted": true
    }
  }
}'

# Merges with existing config (preserves user settings)
jq -s '.[0] * .[1]' "$HOME/.claude.json" <(echo "$MCP_CONFIG") > /tmp/claude.json.tmp
mv /tmp/claude.json.tmp "$HOME/.claude.json"`}
          </pre>
        </div>
        <div className="mt-4 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5" />
          <div>
            <span className="text-sm font-medium text-[#3fb950]">Key advantage:</span>
            <p className="text-xs text-[#8b949e] mt-1">
              MCP config is guaranteed on every boot. Old admin required manual configuration.
              Also sets HOME=/data so Claude Code finds its config on the persistent volume.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Quick Reference: What to Change</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-[#252525] rounded-lg p-3">
            <span className="text-[#8b949e]">Image:</span>
            <code className="text-[#3fb950] ml-2 text-xs">my-jarvis-agent-vk</code>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <span className="text-[#8b949e]">Port:</span>
            <code className="text-[#3fb950] ml-2 text-xs">3100</code>
            <span className="text-[#6e7681] ml-2">(was 10000)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <span className="text-[#8b949e]">Mount:</span>
            <code className="text-[#3fb950] ml-2 text-xs">/data</code>
            <span className="text-[#6e7681] ml-2">(was /home/node)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <span className="text-[#8b949e]">Health:</span>
            <code className="text-[#3fb950] ml-2 text-xs">/api/health</code>
            <span className="text-[#6e7681] ml-2">(was /health)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 col-span-2">
            <span className="text-[#8b949e]">Clone to:</span>
            <code className="text-[#3fb950] ml-2 text-xs">/data/app</code>
            <span className="text-[#6e7681] ml-2">(my-jarvis-app repo for Vite)</span>
          </div>
        </div>
      </section>
    </div>
  );
}
