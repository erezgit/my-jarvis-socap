"use client";

import { Database, Globe, Terminal, FolderOpen, GitBranch, Server, AlertTriangle } from "lucide-react";

export default function ReferenceTab() {
  return (
    <div className="space-y-6">
      {/* Paths */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <FolderOpen className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Paths</h2>
        </div>

        <div className="space-y-2 font-mono text-xs">
          {[
            { label: "Main repo", path: "/Users/erezfern/Workspace/jarvis" },
            { label: "My Jarvis App", path: "/Users/erezfern/Workspace/jarvis/my-jarvis/my-jarvis-app" },
            { label: "VK Web Fork", path: "/Users/erezfern/Workspace/jarvis/my-jarvis/my-jarvis-web-vk" },
            { label: "VK Agent Fork", path: "/Users/erezfern/Workspace/jarvis/my-jarvis/my-jarvis-agent-vk" },
            { label: "VK Database", path: "/Users/erezfern/Workspace/jarvis/my-jarvis/vibe-kanban/dev_assets/db.sqlite" },
            { label: "Skills", path: "/Users/erezfern/Workspace/jarvis/.claude/skills/" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#252525] rounded p-2">
              <span className="text-[#58a6ff] w-28 flex-shrink-0">{item.label}</span>
              <span className="text-[#8b949e] break-all">{item.path}</span>
            </div>
          ))}
        </div>
      </section>

      {/* URLs */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">URLs</h2>
        </div>

        <div className="space-y-2 font-mono text-xs">
          {[
            { label: "Frontend (Vercel)", url: "https://my-jarvis-web-vk.vercel.app" },
            { label: "Backend (Fly.io)", url: "https://my-jarvis-agent-vk.fly.dev" },
            { label: "My Jarvis App", url: "http://localhost:3200" },
            { label: "My Jarvis Web VK", url: "http://localhost:3100" },
            { label: "Local VK (original)", url: "http://localhost:3101" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#252525] rounded p-2">
              <span className="text-[#3fb950] w-36 flex-shrink-0">{item.label}</span>
              <span className="text-[#8b949e]">{item.url}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Port Guide */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Server className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Port Guide (CRITICAL - FIXED PORTS)</h2>
        </div>

        <div className="space-y-2">
          {[
            { port: "3100", what: "My Jarvis product (my-jarvis-web-vk)", worktrees: "NO - single workspace", color: "#f0883e" },
            { port: "3101", what: "Local VK Frontend (original)", worktrees: "YES - VK creates temp worktrees", color: "#58a6ff" },
            { port: "3102", what: "Local VK Backend (MCP connects here)", worktrees: "YES", color: "#58a6ff" },
            { port: "3200", what: "My Jarvis App (dashboard/knowledge)", worktrees: "N/A", color: "#a78bfa" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#252525] rounded p-3">
              <span className="text-2xl font-bold w-16" style={{ color: item.color }}>{item.port}</span>
              <div className="flex-1">
                <div className="text-sm text-[#e6edf3]">{item.what}</div>
                <div className="text-xs text-[#6e7681]">Worktrees: {item.worktrees}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-[#252525] rounded border border-[#f0883e]/30">
          <div className="text-xs text-[#f0883e] font-medium mb-1">⚠️ VK Ports are FIXED via .dev-ports.json</div>
          <div className="text-xs text-[#8b949e]">
            VK dynamically assigns ports by default. We lock them to 3101/3102 in:<br/>
            <span className="font-mono text-[#58a6ff]">my-jarvis/vibe-kanban/.dev-ports.json</span><br/>
            MCP config expects port 3102. If VK uses different ports, MCP fails.
          </div>
        </div>
      </section>

      {/* Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Terminal className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Commands</h2>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Fly.io</h3>
            <div className="bg-[#161b22] rounded p-3 font-mono text-xs text-[#8b949e] space-y-1">
              <div>fly ssh console -a my-jarvis-agent-vk</div>
              <div>fly logs -a my-jarvis-agent-vk</div>
              <div>fly secrets set KEY=value -a my-jarvis-agent-vk</div>
              <div>fly deploy -a my-jarvis-agent-vk</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">VK Database Query</h3>
            <div className="bg-[#161b22] rounded p-3 font-mono text-xs text-[#8b949e]">
              <div>sqlite3 dev_assets/db.sqlite "SELECT * FROM coding_agent_turns ORDER BY created_at DESC LIMIT 10;"</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">VK MCP Tools</h3>
            <div className="bg-[#161b22] rounded p-3 font-mono text-xs text-[#8b949e] space-y-1">
              <div>list_projects, list_repos, list_tasks</div>
              <div>create_task, get_task, update_task, delete_task</div>
              <div>start_workspace_session - Dispatch agent</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Start Local VK</h3>
            <div className="bg-[#161b22] rounded p-3 font-mono text-xs text-[#8b949e] space-y-1">
              <div># Kill stale processes first</div>
              <div>pkill -f "vibe-kanban"; lsof -ti :3101 | xargs kill -9; lsof -ti :3102 | xargs kill -9</div>
              <div># Start VK</div>
              <div>cd /Users/erezfern/Workspace/jarvis/my-jarvis/vibe-kanban && pnpm run dev</div>
              <div># Verify ports</div>
              <div>curl -s http://localhost:3101 && curl -s http://localhost:3102/api/health</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <GitBranch className="w-5 h-5 text-[#f472b6]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Key Files</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Vite HMR Integration (NEW)</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>vite-proxy-handler.ts - WebSocket + HTTP proxy</div>
              <div>docker-entrypoint.sh - Starts Vite</div>
              <div>AppPreview.tsx - iframe component</div>
              <div>/preview/* routes, /vite-ws WebSocket</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Jarvis Mode (Frontend)</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>WorkspaceContext.tsx</div>
              <div>useAutoCreateJarvisWorkspace.ts</div>
              <div>WorkspacesLayout.tsx</div>
              <div>JarvisNavbar.tsx</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">VK Database Tables</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>sessions - conversation sessions</div>
              <div>workspaces - workspace containers</div>
              <div>coding_agent_turns - prompts/summaries</div>
              <div>execution_processes - agent runs</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">Jarvis Mode Detection</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>Env: VITE_JARVIS_MODE=true</div>
              <div>Hook: useIsJarvisMode()</div>
              <div>Store: useLayoutStore</div>
            </div>
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-5 h-5 text-[#f85149]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Troubleshooting</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              error: 'HMR "[object Blob]" JSON Parse Error',
              cause: "WebSocket proxy sending Buffer (BINARY) instead of string (TEXT). Browser receives Blob, can't JSON.parse.",
              fix: "In ws 'message' handler, check isBinary param: isBinary ? send(data) : send(data.toString())"
            },
            {
              error: '"At least one repository" Error',
              cause: "No repo linked to project, or skip_worktree not being sent",
              fix: "Ensure VITE_JARVIS_MODE=true → frontend sends skip_worktree: true"
            },
            {
              error: "WebSocket vite-ws Connection Failed",
              cause: "Vite HMR path mismatch - base: '/preview/' means HMR is at /preview/vite-ws",
              fix: "Connect proxy to ws://localhost:5173/preview/vite-ws, accept both /vite-ws and /preview/vite-ws paths"
            },
            {
              error: "Workspace Not Creating",
              cause: "Hook not called or activeWorkspaces unavailable",
              fix: "Check useAutoCreateJarvisWorkspace hook is called"
            },
            {
              error: "Session Dropdown Empty",
              cause: "Sessions exist per workspace - need workspace ID first",
              fix: "In Jarvis mode, there should be ONE workspace with MANY sessions"
            },
            {
              error: "MCP 500 Error / Failed to parse VK API response",
              cause: "Version mismatch between local VK (0.0.148) and npm MCP (@latest = 0.0.160+)",
              fix: "Pin MCP to same version as local VK in .mcp.json: vibe-kanban@0.0.148"
            },
            {
              error: "VK using wrong ports (not 3101/3102)",
              cause: "VK dynamically assigns ports, .dev-ports.json has old values",
              fix: "Edit my-jarvis/vibe-kanban/.dev-ports.json to set frontend:3101, backend:3102"
            },
            {
              error: "EPIPE errors in VK",
              cause: "Broken pipe - connection/process closed unexpectedly",
              fix: "Usually harmless. If blocking, restart VK or refresh browser"
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
              <div className="text-sm font-medium text-[#f85149] mb-1">{item.error}</div>
              <div className="text-xs text-[#8b949e] mb-2">Cause: {item.cause}</div>
              <div className="text-xs text-[#3fb950]">Fix: {item.fix}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Last Updated */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Last updated: January 30, 2026 - Added Vite HMR files, WebSocket message type troubleshooting
      </div>
    </div>
  );
}
