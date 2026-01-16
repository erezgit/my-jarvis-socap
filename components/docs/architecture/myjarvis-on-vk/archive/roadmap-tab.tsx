"use client";

import { CheckCircle, Circle } from "lucide-react";
import { roadmapPhases } from "../data/roadmap-data";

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
  color: string;
}

// Task completion status - track which tasks are done
const taskStatus: Record<string, boolean> = {
  // Phase 0 - all done
  "Clone VK repository, understand codebase structure": true,
  "Set up local dev environment (Rust, Node, SQLite)": true,
  "Run VK locally, verify agents work end-to-end": true,
  "Study VK database schema: projects → tasks → workspaces → sessions": true,
  "Identify key files: container.rs, workspace_manager.rs, claude.rs": true,
  // Phase 1
  "Copy login/signup pages from my-jarvis-web into VK frontend": false,
  "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars": false,
  "Create useAuth hook that returns user + flyAppUrl": false,
  "Add auth guard to App.tsx - show login if no session": false,
  "Create Supabase edge function to lookup user_instances → fly_app_url": false,
  "Test: login → get fly_app_url → connect to Fly backend": false,
  // All other phases default to false
};

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
      {/* Clean Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#e6edf3]">Implementation Roadmap</h1>
        <p className="text-sm text-[#6e7681] mt-1">My Jarvis on Vibe Kanban</p>
      </div>

      {/* Phase List */}
      <div className="space-y-4">
        {(roadmapPhases as RoadmapPhase[]).map((phase) => (
          <div key={phase.phase} className="space-y-2">
            {/* Phase Header */}
            <div
              className="flex items-center gap-3 px-4 py-2 rounded-lg"
              style={{ backgroundColor: `${phase.color}15` }}
            >
              <span className="text-sm font-bold" style={{ color: phase.color }}>
                {phase.phase}
              </span>
              <span className="text-sm text-[#e6edf3] font-medium">{phase.title}</span>
              <span className="text-xs text-[#6e7681] ml-auto">{phase.duration}</span>
            </div>

            {/* Task List */}
            <div className="space-y-1">
              {phase.tasks.map((task, i) => {
                const isDone = taskStatus[task] || false;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-4 py-2 rounded-lg ml-4"
                    style={{ backgroundColor: `${phase.color}08` }}
                  >
                    {isDone ? (
                      <CheckCircle className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#6e7681] flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${isDone ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                      {task}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
