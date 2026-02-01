"use client";

import { CheckCircle2, Circle, Clock, AlertTriangle } from "lucide-react";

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
    title: "Vite Server Setup on Fly.io",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Create vite-proxy-handler.ts with WebSocket + HTTP proxy", done: true },
      { text: "Register /vite-ws WebSocket handler", done: true },
      { text: "Add /preview/* route for Vite static files", done: true },
      { text: "Update docker-entrypoint.sh to start Vite dev server", done: true },
      { text: "Configure Vite for Docker (host 0.0.0.0, polling)", done: true },
    ],
  },
  {
    phase: "Phase 2",
    title: "App Preview in Frontend",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Create AppPreview component with iframe", done: true },
      { text: "Add app preview toggle in UI", done: true },
      { text: "Handle loading states", done: true },
      { text: "Test HMR updates in iframe (erezdev)", done: true },
    ],
  },
  {
    phase: "Phase 3",
    title: "Fix HMR Issues (erezdev)",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Fix WebSocket message type (Buffer→string for TEXT frames)", done: true },
      { text: "Verify HMR works on erezdev machine", done: true },
      { text: "Deploy v2.0.12 with working HMR", done: true },
    ],
  },
  {
    phase: "Phase 4",
    title: "Fix HMR for New Users (Provisioning)",
    status: "completed",
    color: "#3fb950",
    tasks: [
      { text: "Identified: HMR broken on yaronapp (newly provisioned)", done: true },
      { text: "Investigated: Compared erezdev vs yaronapp configs", done: true },
      { text: "Root cause found: WebSocket path mismatch", done: true },
      { text: "Fix VITE_WS_URL to include /preview/vite-ws path", done: true },
      { text: "Deploy v2.0.24 and verify on yaronapp", done: true },
      { text: "Verify new user provisioning creates working HMR", done: true },
    ],
  },
  {
    phase: "Phase 5",
    title: "Auto-Stop & Wake (WebSocket Blocker)",
    status: "current",
    color: "#f59e0b",
    tasks: [
      { text: "WebSocket blocker script in my-jarvis-app-basic index.html", done: true },
      { text: "useKeepAlive hook with onSleep/onWake callbacks", done: true },
      { text: "SessionProvider sleep/wake handling with postMessage", done: true },
      { text: "Iframe refresh on wake to restore HMR connection", done: true },
      { text: "Verified: Machine stops after inactivity (5.5 min total)", done: true },
      { text: "Verified: HMR works after wake (iframe refresh resets Vite connection)", done: true },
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
      {/* Current State Summary - Jan 31, 2026 */}
      <section className="bg-[#f0883e]/20 border-2 border-[#f0883e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Current State (Jan 31, 2026)</h2>

        <div className="space-y-4">
          {/* What's Working */}
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">✅ What's Working</h3>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Machine auto-stops after ~5.5 min of inactivity (WebSocket blocker works)</li>
              <li>• Machine wakes when user returns to tab (visibilitychange triggers ensure API)</li>
              <li>• HMR works after wake (iframe refresh resets Vite connection)</li>
            </ul>
          </div>

          {/* Known Issues */}
          <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f85149] mb-2">🐛 Known Issues</h3>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>
                <strong className="text-[#e6edf3]">Unnecessary iframe refresh:</strong> We set isSleepingRef=true when sending sleep command,
                but machine takes 5+ min to stop. Tab switches during this window trigger unnecessary refreshes.
              </li>
              <li>
                <strong className="text-[#e6edf3]">Hard refresh on wake:</strong> iframe.src reset causes full React re-init.
                User loses scroll position, form state, etc.
              </li>
            </ul>
          </div>

          {/* Caching Clarification */}
          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">📦 Caching Status</h3>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>
                <strong className="text-[#e6edf3]">Service Worker:</strong> vite-plugin-pwa is CONFIGURED but only works in production builds.
                We run Vite in dev mode (for HMR), so SW is never generated.
              </li>
              <li>
                <strong className="text-[#e6edf3]">Why UI stays visible:</strong> Browser keeps iframe in memory.
                Not SW caching - just React app still running until we force refresh.
              </li>
              <li>
                <strong className="text-[#e6edf3]">Trade-off:</strong> Can't have both HMR (dev mode) AND Service Worker (prod mode) with current setup.
              </li>
            </ul>
          </div>

          {/* Potential Fixes */}
          <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">🔧 Potential Fixes</h3>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>
                <strong className="text-[#e6edf3]">Fix unnecessary refresh:</strong> Only set isSleepingRef=true when machine ACTUALLY stops,
                not when we send sleep command. Or: don't refresh if machine is still running.
              </li>
              <li>
                <strong className="text-[#e6edf3]">Softer wake:</strong> Instead of iframe refresh, try sending wake postMessage
                and let Vite reconnect naturally. May not work if Vite is stuck in polling mode.
              </li>
              <li>
                <strong className="text-[#e6edf3]">State persistence:</strong> Save route to sessionStorage before sleep,
                restore on wake. At least user lands on same page.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Three Goals */}
      <section className="bg-[#1e1e1e] border border-[#333] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Goals</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">1. Vite Server with HMR</div>
              <div className="text-xs text-[#6e7681]">Agent edits files → instant UI updates via HMR</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">2. Create New App Flow</div>
              <div className="text-xs text-[#6e7681]">New users get working Vite + HMR on first load</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#f59e0b] mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">3. Auto-Stop Cost Optimization</div>
              <div className="text-xs text-[#6e7681]">Machines sleep when user inactive, wake on return with HMR intact</div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Status */}
      <section className="bg-[#f59e0b]/20 border-2 border-[#f59e0b] rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5 text-[#f59e0b]" />
          <span className="font-semibold text-[#f59e0b]">Phase 5: Auto-Stop & Wake Testing</span>
        </div>
        <p className="text-sm text-[#e6edf3]">
          WebSocket blocker implemented and working - machines now stop after inactivity.
          HMR after wake fixed via iframe refresh. Final testing: verify full cycle works
          (machine stops → user returns → HMR works).
        </p>
      </section>

      {/* Progress Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Progress</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 h-2 bg-[#252525] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#3fb950] to-[#f59e0b]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-[#6e7681]">{progress}%</span>
        </div>
        <div className="grid grid-cols-5 gap-4 text-center">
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
                <span className={`text-sm ${task.done ? "text-[#8b949e]" : "text-[#e6edf3]"}`}>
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
