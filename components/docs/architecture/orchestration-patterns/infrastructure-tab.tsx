"use client";

import { ArrowRight, Check } from "lucide-react";
import { infrastructureComponents } from "./data";

export default function InfrastructureTab() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Our Infrastructure</h2>
        <p className="text-sm text-[#8b949e]">
          What we already have built that enables agent orchestration. These components work together
          to provide agent dispatch, progress visibility, and coordination.
        </p>
      </section>

      {/* Infrastructure Components */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Core Components</h2>

        <div className="grid grid-cols-2 gap-4">
          {infrastructureComponents.map((component) => {
            const Icon = component.icon;
            return (
              <div
                key={component.name}
                className="bg-[#252525] rounded-lg p-4"
                style={{ borderLeft: `4px solid ${component.color}` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${component.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: component.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#e6edf3]">{component.name}</h3>
                    <p className="text-xs text-[#6e7681]">{component.description}</p>
                  </div>
                </div>
                <ul className="space-y-1">
                  {component.features.map((feature) => (
                    <li key={feature} className="text-xs text-[#8b949e] flex items-center gap-2">
                      <Check className="w-3 h-3 text-[#3fb950]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">System Architecture</h2>

        <div className="bg-[#0d1117] rounded-lg p-6 font-mono text-xs text-[#8b949e]">
          <pre>{`
┌─────────────────────────────────────────────────────────────────────────┐
│                           USER / JARVIS                                  │
│                      (Orchestrator Session)                              │
└──────────────────────────────┬──────────────────────────────────────────┘
                               │
                               │ Dispatch / Follow-up
                               ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          VIBE KANBAN                                     │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                  │
│  │   Tasks     │    │  Sessions   │    │  Worktrees  │                  │
│  │  (SQLite)   │───▶│  (Active)   │───▶│  (Git)      │                  │
│  └─────────────┘    └─────────────┘    └─────────────┘                  │
│                            │                                             │
│                            │ REST API / WebSocket                        │
│                            ▼                                             │
│  ┌──────────────────────────────────────────────────────┐               │
│  │              Follow-Up API Endpoint                   │               │
│  │         POST /api/sessions/{id}/follow-up             │               │
│  └──────────────────────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────────────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│    AGENT A      │  │    AGENT B      │  │    AGENT C      │
│  (Worktree 1)   │  │  (Worktree 2)   │  │  (Worktree 3)   │
│                 │  │                 │  │                 │
│  Updates own    │  │  Updates own    │  │  Updates own    │
│  card file      │  │  card file      │  │  card file      │
└────────┬────────┘  └────────┬────────┘  └────────┬────────┘
         │                    │                    │
         └────────────────────┼────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      MY JARVIS APP (Dashboard)                           │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │  AgentOrchestrationPanel                                           │ │
│  │  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐      │ │
│  │  │  Agent A Card   │ │  Agent B Card   │ │  Agent C Card   │      │ │
│  │  │  status: working│ │  status: done   │ │  status: idle   │      │ │
│  │  │  steps: ✓→○○    │ │  steps: ✓✓✓✓    │ │  steps: ○○○○    │      │ │
│  │  └─────────────────┘ └─────────────────┘ └─────────────────┘      │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  Hot Module Reload ◀─── Card file changes trigger instant UI update     │
└─────────────────────────────────────────────────────────────────────────┘
          `}</pre>
        </div>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Data Flows</h2>

        <div className="space-y-4">
          {/* Flow 1: Dispatch */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">1. Agent Dispatch</h3>
            <div className="flex items-center gap-2 text-xs text-[#8b949e]">
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Create VK Task</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">start_workspace_session</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Git worktree created</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Agent starts</span>
            </div>
          </div>

          {/* Flow 2: Progress Update */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">2. Progress Visibility</h3>
            <div className="flex items-center gap-2 text-xs text-[#8b949e]">
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Agent edits card</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">File change detected</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Next.js HMR</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Dashboard updates</span>
            </div>
          </div>

          {/* Flow 3: Follow-up */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">3. Agent Communication</h3>
            <div className="flex items-center gap-2 text-xs text-[#8b949e]">
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Get session ID</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">POST follow-up</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Agent receives</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Agent responds</span>
            </div>
          </div>

          {/* Flow 4: Notification */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f0883e] mb-3">4. Completion Notification</h3>
            <div className="flex items-center gap-2 text-xs text-[#8b949e]">
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Agent completes</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">curl to Jarvis session</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Jarvis notified</span>
              <ArrowRight className="w-4 h-4" />
              <span className="bg-[#1e1e1e] px-2 py-1 rounded">Review & merge</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Operating Modes</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#3fb950]/10 rounded-lg p-4" style={{ borderTop: "3px solid #3fb950" }}>
            <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Direct Mode (90%)</h3>
            <p className="text-xs text-[#8b949e] mb-3">
              Agent works directly on main repo. No merge needed.
            </p>
            <ul className="text-xs text-[#6e7681] space-y-1">
              <li>• Research tasks</li>
              <li>• Documentation</li>
              <li>• Configuration changes</li>
              <li>• Quick fixes</li>
            </ul>
          </div>

          <div className="bg-[#58a6ff]/10 rounded-lg p-4" style={{ borderTop: "3px solid #58a6ff" }}>
            <h3 className="text-sm font-semibold text-[#58a6ff] mb-2">Branch Mode (10%)</h3>
            <p className="text-xs text-[#8b949e] mb-3">
              Agent works in isolated worktree. Requires merge.
            </p>
            <ul className="text-xs text-[#6e7681] space-y-1">
              <li>• Code implementation</li>
              <li>• Risky changes</li>
              <li>• Feature branches</li>
              <li>• Review-required work</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
