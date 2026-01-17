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
// Updated Jan 17, 2026
const taskStatus: Record<string, boolean> = {
  // Phase 0 - ALL DONE
  "Clone VK repository, understand codebase structure": true,
  "Set up local dev environment (Rust, Node, SQLite)": true,
  "Run VK locally, verify agents work end-to-end": true,
  "Study VK database schema: projects → tasks → workspaces → sessions": true,
  "Identify key files: container.rs, workspace_manager.rs, claude.rs": true,
  // Phase 1 - IN PROGRESS (6/9 done)
  "Create two new GitHub repos: my-jarvis-web-vk (React) and my-jarvis-agent-vk (Rust)": true,
  "Extract VK frontend/ into my-jarvis-web-vk as standalone Vite app": true,
  "Extract VK crates/ into my-jarvis-agent-vk for independent deployment": true,
  "Deploy my-jarvis-web-vk to Vercel (static hosting, connect repo to Vercel project)": true,
  "Create /admin-vk page in my-jarvis-web (copy from /admin, adapt for VK Rust backend)": false,
  "Admin-VK provisioning: Create Fly app, volume, machine with my-jarvis-agent-vk image": false,
  "Deploy my-jarvis-agent-vk to Fly.io (single test instance for Erez via Admin-VK)": true,
  "Configure CORS and WebSocket connection between Vercel → Fly": true,
  "Verify: React on Vercel can connect to Rust on Fly.io": false,
  // Phase 2 - NOT STARTED
  "Copy login/signup pages from my-jarvis-web into VK frontend": false,
  "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars": false,
  "Create useAuth hook that returns user + flyAppUrl": false,
  "Add auth guard to App.tsx - show login if no session": false,
  "Create Supabase edge function to lookup user_instances → fly_app_url": false,
  "Auto-create one VK project per user on first login (user's workspace)": false,
  "Hide project selector in UI - user doesn't need to see it": false,
  "Test: login → get fly_app_url → connect to Fly backend": false,
  // All other phases default to false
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
