"use client";

import { CheckCircle2, Circle, Clock } from "lucide-react";

interface Task {
  text: string;
  done: boolean;
}

interface Phase {
  phase: string;
  title: string;
  status: "completed" | "current" | "planned";
  tasks: Task[];
  color: string;
}

const phases: Phase[] = [
  {
    phase: "Phase 1",
    title: "Backend: Add Vite Dev Server",
    status: "completed",
    color: "#58a6ff",
    tasks: [
      { text: "Create vite-proxy-handler.ts with WebSocket and HTTP proxy handlers", done: true },
      { text: "Register /vite-ws WebSocket handler in cli/node.ts", done: true },
      { text: "Add /preview/* route for Vite static files in app.ts", done: true },
      { text: "Update docker-entrypoint.sh to install deps if needed", done: true },
      { text: "Update docker-entrypoint.sh to start Vite dev server on port 5173", done: true },
      { text: "Configure Vite for Docker (host 0.0.0.0, HMR settings)", done: true },
    ],
  },
  {
    phase: "Phase 2",
    title: "Frontend: Add App Preview",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Extend FilePreview props to support 'app' contentType", done: true },
      { text: "Create AppPreview component with iframe", done: true },
      { text: "Add app preview toggle/button to DesktopLayout", done: true },
      { text: "Handle loading states for iframe", done: true },
      { text: "Test HMR updates in iframe", done: true },
    ],
  },
  {
    phase: "Phase 3",
    title: "Integration & UX Polish",
    status: "completed",
    color: "#f0883e",
    tasks: [
      { text: "Test full flow: Jarvis edits file → Vite HMR → iframe updates", done: true },
      { text: "Fix WebSocket message type (Buffer→string for TEXT frames)", done: true },
      { text: "Refactor UserMenu to composition pattern (children as trigger)", done: true },
      { text: "Move settings to hamburger menu in ChatHeader", done: true },
      { text: "Remove UserMenu from FileTree panel", done: true },
      { text: "Hide FileTree panel when in app preview mode (key-based remount)", done: true },
      { text: "Hide AppPreview header in fullScreen mode", done: true },
    ],
  },
  {
    phase: "Phase 4",
    title: "Future Polish (Deferred)",
    status: "planned",
    color: "#a78bfa",
    tasks: [
      { text: "Add error boundary for iframe content", done: false },
      { text: "Add Vite server health check endpoint", done: false },
      { text: "Test on mobile viewport", done: false },
    ],
  },
];

function getStatusIcon(status: Phase["status"]) {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />;
    case "current":
      return <Clock className="w-5 h-5 text-[#f59e0b]" />;
    default:
      return <Circle className="w-5 h-5 text-[#6e7681]" />;
  }
}

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Progress</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 h-2 bg-[#252525] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#3fb950] to-[#58a6ff]"
              style={{ width: "85%" }}
            />
          </div>
          <span className="text-sm text-[#6e7681]">85%</span>
        </div>
        <div className="grid grid-cols-4 gap-4 text-center">
          {phases.map((phase) => (
            <div key={phase.phase} className="text-xs">
              <div
                className="w-3 h-3 rounded-full mx-auto mb-1"
                style={{
                  backgroundColor: phase.status === "completed" ? "#3fb950" :
                                   phase.status === "current" ? "#f59e0b" : "#333"
                }}
              />
              <span className="text-[#6e7681]">{phase.phase}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Phases */}
      {phases.map((phase) => (
        <section
          key={phase.phase}
          className="bg-[#1e1e1e] rounded-xl p-6 border-l-4"
          style={{ borderColor: phase.color }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {getStatusIcon(phase.status)}
              <div>
                <span className="text-xs text-[#6e7681]">{phase.phase}</span>
                <h3 className="text-md font-semibold" style={{ color: phase.color }}>
                  {phase.title}
                </h3>
              </div>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                phase.status === "completed"
                  ? "bg-[#3fb950]/20 text-[#3fb950]"
                  : phase.status === "current"
                  ? "bg-[#f59e0b]/20 text-[#f59e0b]"
                  : "bg-[#333] text-[#6e7681]"
              }`}
            >
              {phase.status === "completed" ? "Done" : phase.status === "current" ? "In Progress" : "Planned"}
            </span>
          </div>

          <div className="space-y-2">
            {phase.tasks.map((task, i) => (
              <div key={i} className="flex items-start gap-3">
                {task.done ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#6e7681] mt-0.5 flex-shrink-0" />
                )}
                <span className="text-sm text-[#e6edf3]">
                  {task.text}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
