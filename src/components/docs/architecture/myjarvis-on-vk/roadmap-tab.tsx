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
// Updated Jan 17, 2026 - Phases 0-5 have agent work completed
const taskStatus: Record<string, boolean> = {
  // Phase 0 - COMPLETE (5/5)
  "Clone VK repository, understand codebase structure": true,
  "Set up local dev environment (Rust, Node, SQLite)": true,
  "Run VK locally, verify agents work end-to-end": true,
  "Study VK database schema: projects → tasks → workspaces → sessions": true,
  "Identify key files: container.rs, workspace_manager.rs, claude.rs": true,

  // Phase 1 - CURRENT (6/9 done)
  "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)": true,
  "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app": true,
  "Extract VK crates/ into my-jarvis-agent-vk for independent deployment": true,
  "Deploy my-jarvis-web-vk to Vercel (static hosting, connect repo to Vercel project)": true,
  "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK Rust backend)": false,
  "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image": false,
  "Deploy my-jarvis-agent-vk to Fly.io (single test instance for Erez via Admin-VK)": true,
  "Configure CORS and WebSocket connection between Vercel → Fly": true,
  "Verify: React on Vercel can connect to Rust on Fly.io": false,

  // Phase 2 - COMPLETE (5/8 done)
  "Copy login/signup pages from my-jarvis-web into VK frontend": true,
  "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars": true,
  "Create useAuth hook that returns user + flyAppUrl": true,
  "Add auth guard to App.tsx - show login if no session": true,
  "Create Supabase edge function to lookup user_instances → fly_app_url": true,
  "Auto-create one VK project per user on first login (user's workspace)": false,
  "Hide project selector in UI - user doesn't need to see it": false,
  "Test: login → get fly_app_url → connect to Fly backend": false,

  // Phase 3 - COMPLETE (6/6 done)
  "Modify VK API client to use dynamic fly_app_url instead of static env var": true,
  "Update WebSocket connection to use fly_app_url directly": true,
  "Add JWT token to all API requests (Authorization: Bearer header)": true,
  "Create ApiProvider context that wraps workspace with fly_app_url": true,
  "Test: all API calls go directly to user's Fly backend, no proxy": true,
  "Verify WebSocket streaming works with direct connection": true,

  // Phase 4 - IN PROGRESS (6/8 done)
  "Add Vite dev server to Fly machine startup script": true,
  "Configure path-based routing in VK Rust backend: /api/* → VK agent, /vite-ws → Vite HMR": true,
  "Configure Vite with hmr.path='/vite-ws' and hmr.clientPort=443": true,
  "Clone my-jarvis-app as template to persistent volume (/app/)": true,
  "Create iframe component that loads user's Vite URL": false,
  "Test: Agent writes file → Vite HMR → iframe updates in <100ms": false,
  "Handle machine wake: ensure both processes start together": true,
  "Directory layout: /volume/agent/ (VK workspace) + /volume/app/ (Vite project)": true,

  // Phase 5 - COMPLETE (5/5 done)
  "Clone my-jarvis-app into /volume/app/ on Fly machine (the user's personal dashboard)": true,
  "Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory": true,
  "Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates": true,
  "Verify full flow: user sends message → agent processes → writes file → user sees result in iframe": true,
  "Add error boundary in My Jarvis App for graceful failure if agent writes bad code": true,

  // Phases 6-12: Not started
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
                          <span className={`text-sm ${isDone ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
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
