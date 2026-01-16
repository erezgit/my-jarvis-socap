"use client";

import { Play, Pause, Clock, RotateCw } from "lucide-react";

const lifecycleStates = [
  { state: "Active", icon: Play, color: "#3fb950", description: "Processing requests, full allocation" },
  { state: "Idle", icon: Pause, color: "#f0883e", description: "5-minute inactivity threshold" },
  { state: "Auto-Stop", icon: Clock, color: "#6e7681", description: "Graceful shutdown to volume" },
  { state: "Resume", icon: RotateCw, color: "#58a6ff", description: "Instant restart on request" },
];

const keepaliveCode = `let lastActivityTime = Date.now()

export const keepaliveMiddleware: MiddlewareHandler = async (c, next) => {
  lastActivityTime = Date.now()
  await next()

  // Activity recorded - extends container lifetime
  c.header('X-Last-Activity', lastActivityTime.toString())
}`;

export default function LifecycleTab() {
  return (
    <div className="space-y-6">
      {/* Container State Management */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#d2a8ff] mb-4">Container State Management</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Intelligent lifecycle management with automatic stop/resume based on activity monitoring.
        </p>

        <div className="grid grid-cols-4 gap-4">
          {lifecycleStates.map((state) => {
            const Icon = state.icon;
            return (
              <div
                key={state.state}
                className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
                style={{ borderColor: state.color }}
              >
                <Icon className="w-8 h-8 mx-auto mb-3" style={{ color: state.color }} />
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{state.state}</h3>
                <p className="text-xs text-[#6e7681]">{state.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Keepalive Monitoring */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Keepalive Monitoring</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#f0883e] bg-[#252525] px-1 rounded">/middleware/keepalive.ts</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {keepaliveCode}
          </pre>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Stop Triggers</h4>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-[#f0883e]" />
                5-minute inactivity threshold
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-[#f0883e]" />
                No keepalive ping received
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-[#f0883e]" />
                User explicit stop request
              </div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Resume Triggers</h4>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <Play className="w-3 h-3 text-[#3fb950]" />
                New chat message received
              </div>
              <div className="flex items-center gap-2">
                <Play className="w-3 h-3 text-[#3fb950]" />
                API request to agent endpoint
              </div>
              <div className="flex items-center gap-2">
                <Play className="w-3 h-3 text-[#3fb950]" />
                Instant restart preserving state
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
