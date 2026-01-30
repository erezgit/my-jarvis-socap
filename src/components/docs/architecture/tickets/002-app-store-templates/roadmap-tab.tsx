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
    title: "Basic Template Ready",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Create my-jarvis-app-store repo on GitHub", done: true },
      { text: "Create my-jarvis-app-basic template folder", done: true },
      { text: "Basic template with Vite config and React structure", done: true },
    ],
  },
  {
    phase: "Phase 2",
    title: "Integrate with Create New User Flow",
    status: "current",
    color: "#f59e0b",
    tasks: [
      { text: "Add COPY step in Dockerfile: templates/my-jarvis-app-basic", done: true },
      { text: "Update setup-new-app.sh to copy template to /home/node/my-jarvis-app", done: true },
      { text: "Fix NODE_ENV=production issue (use npm install --include=dev for vite)", done: true },
      { text: "Test provisioning flow creates user with basic app", done: true },
      { text: "Verify Vite serves the basic app via iframe", done: true },
      { text: "Fix HMR blink issue (still investigating - inline bg color didn't fully fix)", done: false },
    ],
  },
  {
    phase: "Phase 3",
    title: "Template Polish (deferred)",
    status: "planned",
    color: "#58a6ff",
    tasks: [
      { text: "Convert to light theme (match my-jarvis-web palette)", done: false },
      { text: "Add welcome/intro content for new users", done: false },
      { text: "Strip to essential pages only", done: false },
    ],
  },
  {
    phase: "Phase 4",
    title: "Template Switching (future)",
    status: "planned",
    color: "#a78bfa",
    tasks: [
      { text: "Define template folder structure standard", done: false },
      { text: "Enable Jarvis to switch templates via SSH", done: false },
      { text: "Create user-specific templates (therapist, engineer, etc.)", done: false },
      { text: "Build template browser UI in my-jarvis-web", done: false },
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
  const completedTasks = phases.flatMap(p => p.tasks).filter(t => t.done).length;
  const totalTasks = phases.flatMap(p => p.tasks).length;
  const progress = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Progress</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 h-2 bg-[#252525] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#f59e0b] to-[#3fb950]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-[#6e7681]">{progress}%</span>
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
