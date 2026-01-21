import { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronRight } from "lucide-react";
import { roadmapPhases } from "./data/roadmap-data";

// Type for the phase data
interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  status?: string;
  tasks: string[];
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
}

// Task completion status - track which tasks are done
// Updated Jan 21, 2026 - Phases 0-8 completed, Phase 9 in progress
const taskStatus: Record<string, boolean> = {
  // Phase 0 - COMPLETE (5/5)
  "Clone VK repository, understand codebase structure": true,
  "Set up local dev environment (Rust, Node, SQLite)": true,
  "Run VK locally, verify agents work end-to-end": true,
  "Study VK database schema: projects → tasks → workspaces → sessions": true,
  "Identify key files: container.rs, workspace_manager.rs, claude.rs": true,

  // Phase 1 - COMPLETE (9/9)
  "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)": true,
  "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app": true,
  "Extract VK crates/ into my-jarvis-agent-vk for independent deployment": true,
  "Deploy my-jarvis-web-vk to Vercel (static hosting, connect repo to Vercel project)": true,
  "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK Rust backend)": true,
  "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image": true,
  "Deploy my-jarvis-agent-vk to Fly.io (single test instance for Erez via Admin-VK)": true,
  "Configure CORS and WebSocket connection between Vercel → Fly": true,
  "Verify: React on Vercel can connect to Rust on Fly.io": true,

  // Phase 2 - COMPLETE (6/6)
  "Copy login/signup pages from my-jarvis-web into VK frontend": true,
  "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars": true,
  "Create useAuth hook that returns user + flyAppUrl": true,
  "Add auth guard to App.tsx - show login if no session": true,
  "Create Supabase edge function to lookup user_instances → fly_app_url": true,
  "Test: login → get fly_app_url → connect to Fly backend": true,

  // Phase 3 - COMPLETE (6/6)
  "Modify VK API client to use dynamic fly_app_url instead of static env var": true,
  "Update WebSocket connection to use fly_app_url directly": true,
  "Add JWT token to all API requests (Authorization: Bearer header)": true,
  "Create ApiProvider context that wraps workspace with fly_app_url": true,
  "Test: all API calls go directly to user's Fly backend, no proxy": true,
  "Verify WebSocket streaming works with direct connection": true,

  // Phase 4 - COMPLETE (8/8)
  "Add Vite dev server to Fly machine startup script": true,
  "Configure path-based routing in VK Rust backend: /api/* → VK agent, /vite-ws → Vite HMR": true,
  "Configure Vite with hmr.path='/vite-ws' and hmr.clientPort=443": true,
  "Clone my-jarvis-app as template to persistent volume (/app/)": true,
  "Create iframe component that loads user's Vite URL": true,
  "Test: Agent writes file → Vite HMR → iframe updates in <100ms": true,
  "Handle machine wake: ensure both processes start together": true,
  "Directory layout: /volume/agent/ (VK workspace) + /volume/app/ (Vite project)": true,

  // Phase 5 - COMPLETE (5/5)
  "Clone my-jarvis-app into /volume/app/ on Fly machine (the user's personal dashboard)": true,
  "Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory": true,
  "Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates": true,
  "Verify full flow: user sends message → agent processes → writes file → user sees result in iframe": true,
  "Add error boundary in My Jarvis App for graceful failure if agent writes bad code": true,

  // Phase 6 - COMPLETE (8/8)
  "Add terminal server (Node.js) to Fly machine startup script": true,
  "Copy terminal-handler-http.ts from my-jarvis-desktop (ws + node-pty)": true,
  "Configure path routing: /terminal → Node terminal server on port 3001": true,
  "Add TerminalComponent.tsx using @xterm/xterm and @xterm/addon-fit": true,
  "Create terminal tab/panel in UI alongside Chat and Preview": true,
  "Test: User opens terminal → runs 'claude' → interactive Claude Code session": true,
  "Handle terminal resize events (xterm sends resize to node-pty)": true,
  "Add heartbeat mechanism to clean up zombie terminal sessions": true,

  // Phase 7 - CURRENT (3/9 done, UI work ongoing)
  "Implement Jarvis mode UI adjustments (single workspace, sessions in sidebar)": true,
  "Hide project selector in UI - user doesn't need to see it": true,
  "History = Sessions UX (sessions list as chat history)": true,
  "Redesign chat bubbles: user messages in green bubbles (like my-jarvis-web)": false,
  "Agent responses: voice message style with play button + short text summary": false,
  "Add typing indicators and smooth animations": false,
  "Match my-jarvis-web visual style - dark theme, clean typography": false,
  "Remove any remaining terminal/code-like appearance from chat": false,
  "Test on mobile viewport sizes": false,

  // Phase 8 - COMPLETE (7/8 - auto-detect pending but deployed)
  "Research MCP start_workspace_session flow ✅": true,
  "Create architecture document for skip_worktree agent dispatch ✅": true,
  "Add skip_worktree parameter to StartWorkspaceSessionRequest in MCP ✅": true,
  "Add main_working_dir parameter (default /data/app) ✅": true,
  "Update start_workspace_session to pass parameters through ✅": true,
  "Regenerate TypeScript types ✅": true,
  "Deploy to Fly.io (v47 deployed Jan 21) ✅": true,
  "Auto-detect Jarvis mode and default skip_worktree=true (pending)": false,

  // Phase 9 - CURRENT (research done, implementation pending)
  "Analyze OLD my-jarvis-agent persistence architecture": true,
  "Analyze NEW my-jarvis-agent-vk and identify gap": true,
  "Document root cause: Alpine adduser -S + missing ENV HOME": true,
  "Document the fix: ENV HOME=/data in Dockerfile": true,
  "Add ENV HOME=/data to Dockerfile": false,
  "Create .claude directory structure on persistent volume": false,
  "Add Claude config initialization to startup script (patch-claude-config.sh)": false,
  "Test: Deploy update → claude login persists → no re-auth needed": false,

  // Phases 10-13: Not started
};

// Status badge colors
const statusColors: Record<string, { bg: string; text: string }> = {
  completed: { bg: "bg-[#3fb950]/20", text: "text-[#3fb950]" },
  current: { bg: "bg-[#a78bfa]/20", text: "text-[#a78bfa]" },
  next: { bg: "bg-[#f0883e]/20", text: "text-[#f0883e]" },
  planned: { bg: "bg-[#6e7681]/20", text: "text-[#6e7681]" },
};

export default function RoadmapTab() {
  // Track which phases are expanded - current phase starts expanded
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(() => {
    const currentPhase = (roadmapPhases as RoadmapPhase[]).find(p => p.status === "current");
    return new Set(currentPhase ? [currentPhase.phase] : []);
  });

  const togglePhase = (phase: string) => {
    setExpandedPhases(prev => {
      const next = new Set(prev);
      if (next.has(phase)) {
        next.delete(phase);
      } else {
        next.add(phase);
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Clean Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#e6edf3]">Implementation Roadmap ✓</h1>
        <p className="text-sm text-[#6e7681] mt-1">My Jarvis on Vibe Kanban</p>
      </div>

      {/* Phase List */}
      <div className="space-y-2">
        {(roadmapPhases as RoadmapPhase[]).map((phase) => {
          const isExpanded = expandedPhases.has(phase.phase);
          const statusStyle = statusColors[phase.status || "planned"];

          return (
            <div key={phase.phase} className="rounded-lg overflow-hidden">
              {/* Phase Header - Clickable */}
              <button
                onClick={() => togglePhase(phase.phase)}
                className="w-full flex items-center gap-3 px-4 py-3 bg-[#1e1e1e] hover:bg-[#252525] transition-colors"
              >
                {/* Expand/Collapse Icon */}
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-[#6e7681]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#6e7681]" />
                )}

                {/* Phase Number */}
                <span className="text-sm font-bold" style={{ color: phase.color }}>
                  {phase.phase}
                </span>

                {/* Phase Title */}
                <span className="text-sm text-[#e6edf3] font-medium">{phase.title}</span>

                {/* Status Badge */}
                {phase.status && (
                  <span className={`text-xs px-2 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text}`}>
                    {phase.status}
                  </span>
                )}

                {/* Duration */}
                <span className="text-xs text-[#6e7681] ml-auto">{phase.duration}</span>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-6 py-4 bg-[#1e1e1e] space-y-4">
                  {/* Task List - matching Phase 1 styling exactly */}
                  <div className="space-y-2">
                    {phase.tasks.map((task, i) => {
                      const isDone = taskStatus[task] || false;
                      return (
                        <div
                          key={i}
                          className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
                          )}
                          <span className="text-sm text-[#e6edf3]">
                            {task}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
