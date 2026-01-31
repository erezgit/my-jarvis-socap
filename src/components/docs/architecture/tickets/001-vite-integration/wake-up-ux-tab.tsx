"use client";

import { ArrowRight, ArrowDown, CheckCircle2, Circle, AlertTriangle, Zap, Database, Globe, Server, Smartphone } from "lucide-react";

export default function WakeUpUXTab() {
  return (
    <div className="space-y-6">
      {/* Problem Statement */}
      <section className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">The Problem</h2>
        <div className="space-y-3 text-sm">
          <p className="text-[#e6edf3]">
            When Fly.io machine auto-stops after inactivity, the iframe immediately shows an error.
            Chat works fine (cached UI), but the preview iframe fails instantly.
          </p>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs">
            <div className="text-[#f85149]">Error: "The server is configured with a public base URL of /preview/ - did you mean to visit /preview/ instead?"</div>
          </div>
          <p className="text-[#8b949e]">
            <strong>Root cause:</strong> The iframe unmounts on tab switch and reloads fresh each time.
            When machine is asleep, the reload fails immediately.
          </p>
        </div>
      </section>

      {/* The Solution: Service Worker */}
      <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          The Solution: Service Worker App Shell
        </h2>
        <p className="text-sm text-[#e6edf3] mb-4">
          A Service Worker is a JavaScript file that runs in the browser and acts as a proxy between
          the app and the network. It can cache the UI and serve it even when the server is down.
        </p>
        <div className="bg-[#252525] rounded-lg p-4 text-sm text-[#8b949e]">
          <strong className="text-[#3fb950]">Key insight:</strong> The UI shell (HTML, CSS, JS) never changes
          between sessions. Only the data changes. We cache the shell, and the user sees their dashboard
          instantly - even when the machine is asleep.
        </div>
      </section>

      {/* Architecture: Current vs Proposed */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Architecture Comparison</h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Current Architecture */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-[#f85149] text-center">Current (Broken)</h3>
            <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs border border-[#f85149]/30 space-y-3">
              <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded p-2 text-center">
                <span className="text-[#58a6ff]">User visits iframe</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded p-2 text-center">
                <span className="text-[#f0883e]">Request → Fly.io</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#f85149]/10 border border-[#f85149] rounded p-2 text-center">
                <span className="text-[#f85149]">Machine asleep → ERROR</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#f85149]/20 border border-[#f85149] rounded p-2 text-center">
                <span className="text-[#f85149]">"Preview Failed"</span>
              </div>
            </div>
          </div>

          {/* Proposed Architecture */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-[#3fb950] text-center">Proposed (Service Worker)</h3>
            <div className="bg-[#161b22] rounded-lg p-4 font-mono text-xs border border-[#3fb950]/30 space-y-3">
              <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded p-2 text-center">
                <span className="text-[#58a6ff]">User visits iframe</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#a78bfa]/10 border border-[#a78bfa] rounded p-2 text-center">
                <span className="text-[#a78bfa]">Service Worker intercepts</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded p-2 text-center">
                <span className="text-[#3fb950]">Return cached UI (&lt;100ms)</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#6e7681]" />
              </div>
              <div className="bg-[#3fb950]/20 border border-[#3fb950] rounded p-2 text-center">
                <span className="text-[#3fb950]">User sees dashboard!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete System Architecture Diagram */}
      <section className="bg-[#0d1117] border-2 border-[#58a6ff] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-2">Complete System Architecture</h2>
        <p className="text-xs text-[#6e7681] mb-6">Engineering diagram: How Service Worker + WebSocket Blocker work together</p>

        {/* The Big Picture */}
        <div className="bg-[#161b22] rounded-lg p-4 mb-6">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-4 text-center">System Components</h3>
          <div className="font-mono text-xs">
            <pre className="text-[#8b949e] overflow-x-auto whitespace-pre">
{`┌─────────────────────────────────────────────────────────────────────────────────┐
│                              USER'S BROWSER                                      │
│                                                                                  │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                        my-jarvis-web (Vercel)                             │   │
│  │                                                                           │   │
│  │   ┌─────────────────┐     ┌────────────────────────────────────────┐     │   │
│  │   │ Activity        │     │              IFRAME                    │     │   │
│  │   │ Tracker         │────▶│  src="https://[user].fly.dev/preview/" │     │   │
│  │   │ (useKeepAlive)  │     │                                        │     │   │
│  │   └─────────────────┘     │  ┌──────────────────────────────────┐  │     │   │
│  │          │                │  │       my-jarvis-app               │  │     │   │
│  │          │ inactive?      │  │  ┌─────────────┐ ┌─────────────┐  │  │     │   │
│  │          ▼                │  │  │ React App   │ │ Service     │  │  │     │   │
│  │   ┌─────────────────┐     │  │  │ (cached in  │ │ Worker      │  │  │     │   │
│  │   │ postMessage:    │────▶│  │  │  memory)    │ │ (caches     │  │  │     │   │
│  │   │ "sleep"/"wake"  │     │  │  └─────────────┘ │  assets)    │  │  │     │   │
│  │   └─────────────────┘     │  │        │        └─────────────┘  │  │     │   │
│  │                           │  │        │                          │  │     │   │
│  └───────────────────────────│  │  ┌─────▼─────────────────────┐   │  │─────┘   │
│                              │  │  │ WebSocket Blocker         │   │  │         │
│                              │  │  │ (blocks Vite reconnects   │   │  │         │
│                              │  │  │  when userActive=false)   │   │  │         │
│                              │  │  └───────────────────────────┘   │  │         │
│                              │  └──────────────────────────────────┘  │         │
│                              └────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────────────────────────┘
                                          │
                                          │ HTTP / WebSocket
                                          ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           FLY.IO: my-jarvis-agent                                │
│                                                                                  │
│   ┌────────────────────────────┐      ┌────────────────────────────────────┐    │
│   │   Express Backend          │      │   Vite Dev Server (port 5173)      │    │
│   │   - API routes (/api/*)    │      │   - Serves my-jarvis-app           │    │
│   │   - Chat endpoint          │◀────▶│   - HMR WebSocket (/vite-ws)       │    │
│   │   - Wakes machine!         │      │   - File watching                  │    │
│   └────────────────────────────┘      └────────────────────────────────────┘    │
│                                                                                  │
│   Machine State: RUNNING ◉ ──(no connections for 5 min)──▶ STOPPED ○            │
│                  STOPPED ○ ──(HTTP request received)──────▶ RUNNING ◉ (10-30s)  │
└─────────────────────────────────────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </div>

        {/* Phase-by-Phase Timeline */}
        <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Lifecycle: Phase-by-Phase</h3>

        {/* Phase 1: Active */}
        <div className="mb-4 border-l-4 border-[#3fb950] pl-4">
          <h4 className="text-sm font-bold text-[#3fb950] mb-2">Phase 1: User Active</h4>
          <div className="font-mono text-xs bg-[#161b22] rounded p-3">
            <pre className="text-[#8b949e] overflow-x-auto whitespace-pre">
{`User ──mouse/keyboard──▶ Activity Tracker: userActive = true
                                │
                                ▼
                         WebSocket Blocker: ALLOWS connections
                                │
                                ▼
┌─────────────┐         ┌───────────────┐         ┌─────────────────┐
│ React App   │◀───────▶│ Vite WebSocket│◀───────▶│ Fly.io Machine  │
│ (renders)   │   HMR   │ (connected)   │   WS    │ (RUNNING)       │
└─────────────┘         └───────────────┘         └─────────────────┘

State: ✅ Machine ON | ✅ WebSocket ON | ✅ HMR working | ✅ Live updates`}
            </pre>
          </div>
        </div>

        {/* Phase 2: Going Inactive */}
        <div className="mb-4 border-l-4 border-[#f0883e] pl-4">
          <h4 className="text-sm font-bold text-[#f0883e] mb-2">Phase 2: User Goes Inactive (16 min no input)</h4>
          <div className="font-mono text-xs bg-[#161b22] rounded p-3">
            <pre className="text-[#8b949e] overflow-x-auto whitespace-pre">
{`Activity Tracker: 16 min no input
        │
        ▼
userActive = false ──postMessage──▶ Iframe receives "sleep"
                                          │
                                          ▼
                                   WebSocket Blocker: BLOCKS reconnects
                                          │
                                          ▼
                                   Closes existing WebSocket
                                          │
                                          ▼
                    Vite client tries to reconnect... ✖ BLOCKED
                                          │
                                          ▼
                    No connections to Fly.io for 5 minutes
                                          │
                                          ▼
                              ┌─────────────────────┐
                              │ Fly.io auto-STOPS   │
                              │ machine             │
                              └─────────────────────┘

State: 💰 Machine OFF (saving $) | ✖ WebSocket OFF | UI still rendered in browser`}
            </pre>
          </div>
        </div>

        {/* Phase 3: Asleep */}
        <div className="mb-4 border-l-4 border-[#8b949e] pl-4">
          <h4 className="text-sm font-bold text-[#8b949e] mb-2">Phase 3: Machine Stopped, User Away</h4>
          <div className="font-mono text-xs bg-[#161b22] rounded p-3">
            <pre className="text-[#8b949e] overflow-x-auto whitespace-pre">
{`┌────────────────────────────────────────────────────────────────────┐
│                        BROWSER (still open)                         │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                         IFRAME                               │   │
│  │                                                              │   │
│  │   ┌──────────────────┐    ┌─────────────────────────────┐   │   │
│  │   │ React App        │    │ Service Worker               │   │   │
│  │   │ ✅ Still rendered│    │ ✅ Assets cached             │   │   │
│  │   │ ✅ Can navigate  │    │ ✅ Ready to serve on refresh │   │   │
│  │   │ ✅ UI visible    │    │                              │   │   │
│  │   └──────────────────┘    └─────────────────────────────┘   │   │
│  │                                                              │   │
│  │   ┌──────────────────────────────────────────────────────┐  │   │
│  │   │ WebSocket Blocker: BLOCKING (userActive=false)       │  │   │
│  │   │ Vite reconnect attempts: ✖ ✖ ✖ (all blocked)        │  │   │
│  │   └──────────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────┘

                              ✖ NO CONNECTION ✖

┌────────────────────────────────────────────────────────────────────┐
│                     FLY.IO MACHINE: STOPPED                         │
│                         (saving money)                              │
└────────────────────────────────────────────────────────────────────┘

Key insight: App is STILL VISIBLE because it's JavaScript running in browser.
             No server needed for the UI to stay rendered.`}
            </pre>
          </div>
        </div>

        {/* Phase 4: Wake Up */}
        <div className="mb-4 border-l-4 border-[#58a6ff] pl-4">
          <h4 className="text-sm font-bold text-[#58a6ff] mb-2">Phase 4: User Returns</h4>
          <div className="font-mono text-xs bg-[#161b22] rounded p-3">
            <pre className="text-[#8b949e] overflow-x-auto whitespace-pre">
{`User moves mouse / clicks
        │
        ▼
Activity Tracker: userActive = true ──postMessage──▶ "wake"
                                                        │
        ┌───────────────────────────────────────────────┘
        ▼
WebSocket Blocker: ALLOWS connections again
        │
        │ (but machine is still stopped, so WebSocket can't connect yet)
        │
        ▼
User sends chat message / interacts with agent
        │
        ▼
HTTP POST /api/chat ─────────────────────────────────▶ Fly.io
                                                         │
                              ┌───────────────────────────┘
                              ▼
                    ┌─────────────────────┐
                    │ Fly.io auto-STARTS  │
                    │ machine (10-30 sec) │
                    └─────────────────────┘
                              │
                              ▼
                    Chat response returns
                              │
        ┌─────────────────────┘
        ▼
Vite WebSocket reconnects ─────────────────────────────▶ HMR restored
        │
        ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    BACK TO PHASE 1: FULLY OPERATIONAL               │
└─────────────────────────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </div>

        {/* Summary Table */}
        <div className="mt-6 bg-[#161b22] rounded-lg p-4">
          <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Component Responsibilities</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-[#8b949e]">
                  <th className="pb-2 pr-4">Component</th>
                  <th className="pb-2 pr-4">Location</th>
                  <th className="pb-2">Responsibility</th>
                </tr>
              </thead>
              <tbody className="text-[#e6edf3]">
                <tr className="border-t border-[#30363d]">
                  <td className="py-2 pr-4 text-[#3fb950] font-medium">Service Worker</td>
                  <td className="py-2 pr-4 font-mono text-[#58a6ff]">my-jarvis-app-basic</td>
                  <td className="py-2">Caches HTML/JS/CSS, serves on refresh when machine stopped</td>
                </tr>
                <tr className="border-t border-[#30363d]">
                  <td className="py-2 pr-4 text-[#a78bfa] font-medium">WebSocket Blocker</td>
                  <td className="py-2 pr-4 font-mono text-[#58a6ff]">my-jarvis-app-basic</td>
                  <td className="py-2">Blocks Vite reconnects when user inactive, allows machine to stop</td>
                </tr>
                <tr className="border-t border-[#30363d]">
                  <td className="py-2 pr-4 text-[#f0883e] font-medium">Activity Tracker</td>
                  <td className="py-2 pr-4 font-mono text-[#58a6ff]">my-jarvis-web</td>
                  <td className="py-2">Tracks mouse/keyboard, sends sleep/wake to iframe</td>
                </tr>
                <tr className="border-t border-[#30363d]">
                  <td className="py-2 pr-4 text-[#58a6ff] font-medium">Fly.io auto-stop</td>
                  <td className="py-2 pr-4 font-mono text-[#58a6ff]">fly.toml</td>
                  <td className="py-2">Stops machine after 5 min no connections</td>
                </tr>
                <tr className="border-t border-[#30363d]">
                  <td className="py-2 pr-4 text-[#58a6ff] font-medium">Fly.io auto-start</td>
                  <td className="py-2 pr-4 font-mono text-[#58a6ff]">fly.toml</td>
                  <td className="py-2">Starts machine when HTTP request received</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Equations */}
        <div className="mt-4 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
          <h4 className="text-sm font-medium text-[#3fb950] mb-2">The Formula</h4>
          <div className="font-mono text-sm text-center space-y-2">
            <div className="text-[#e6edf3]">
              <span className="text-[#a78bfa]">WebSocket Blocker</span> = Machine CAN stop
            </div>
            <div className="text-[#e6edf3]">
              <span className="text-[#3fb950]">Service Worker</span> = UI available when machine IS stopped
            </div>
            <div className="text-[#e6edf3] border-t border-[#3fb950]/30 pt-2 mt-2">
              <span className="text-[#a78bfa]">Blocker</span> + <span className="text-[#3fb950]">SW</span> =
              <span className="text-[#58a6ff]"> Seamless UX</span> + <span className="text-[#f0883e]">Cost savings</span>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Complete Flow</h2>

        <div className="space-y-6">
          {/* First Visit */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">First Visit (Machine Running)</h3>
            <div className="space-y-2">
              {[
                { step: "1", text: "User visits my-jarvis-app for the first time", color: "#58a6ff" },
                { step: "2", text: "Service Worker installs and caches app shell (HTML, CSS, JS, fonts)", color: "#a78bfa" },
                { step: "3", text: "App loads normally with live Vite HMR connection", color: "#3fb950" },
                { step: "4", text: "Cache is now populated in user's browser", color: "#3fb950" },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${item.color}20`, color: item.color }}
                  >
                    {item.step}
                  </span>
                  <span className="text-sm text-[#e6edf3]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Later Visit - Machine Asleep */}
          <div>
            <h3 className="text-sm font-medium text-[#f0883e] mb-3">Later Visit (Machine Asleep)</h3>
            <div className="space-y-2">
              {[
                { step: "1", text: "User returns after machine auto-stopped", color: "#f0883e" },
                { step: "2", text: "Browser requests iframe URL", color: "#58a6ff" },
                { step: "3", text: "Service Worker intercepts → returns cached UI instantly", color: "#a78bfa" },
                { step: "4", text: "User sees dashboard (from cache)", color: "#3fb950" },
                { step: "5", text: "Vite HMR tries to connect → fails (shows 'Connecting...')", color: "#f0883e" },
                { step: "6", text: "User clicks something that needs backend (e.g., sends chat)", color: "#58a6ff" },
                { step: "7", text: "API request goes to Fly.io → wakes machine (200ms with suspend)", color: "#f0883e" },
                { step: "8", text: "Machine wakes, HMR reconnects, full functionality restored", color: "#3fb950" },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${item.color}20`, color: item.color }}
                  >
                    {item.step}
                  </span>
                  <span className="text-sm text-[#e6edf3]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Architectural Note */}
      <section className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4 flex items-center gap-2">
          <Database className="w-5 h-5" />
          Where Changes Go: my-jarvis-app-basic
        </h2>
        <div className="space-y-3 text-sm">
          <p className="text-[#e6edf3]">
            <strong>Critical insight:</strong> The Service Worker runs in the user's BROWSER, not on the server.
            When the iframe loads, JavaScript registers the SW for that domain. The cache is browser-local.
          </p>
          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <div className="text-[#a78bfa]">Template location:</div>
            <div className="text-[#e6edf3]">/app/templates/my-jarvis-app-basic/</div>
            <div className="text-[#6e7681] mt-2">Copied to user's volume during provisioning by setup-new-app.sh</div>
          </div>
          <p className="text-[#8b949e]">
            <strong>my-jarvis-app-basic is our primary template.</strong> All changes go here.
            When a new user is provisioned, they get a copy of this template.
            Updates to existing users require deploying the template changes.
          </p>
        </div>
      </section>

      {/* What Needs to Change */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#a78bfa]" />
          What Needs to Change
        </h2>

        <div className="space-y-4">
          {/* my-jarvis-app-basic changes */}
          <div>
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">my-jarvis-app-basic (the template)</h3>
            <div className="space-y-2">
              {[
                { file: "public/sw.js", desc: "New: Service Worker file to cache app shell", isNew: true },
                { file: "src/main.tsx", desc: "Register Service Worker on app load", isNew: false },
                { file: "vite.config.ts", desc: "Configure PWA plugin (vite-plugin-pwa) or manual SW", isNew: false },
                { file: "index.html", desc: "Add SW registration script", isNew: false },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  {item.isNew ? (
                    <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">NEW</span>
                  ) : (
                    <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">EDIT</span>
                  )}
                  <code className="text-sm text-[#58a6ff] font-mono">{item.file}</code>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fly.io changes */}
          <div>
            <h3 className="text-sm font-medium text-[#f0883e] mb-3">Fly.io Configuration</h3>
            <div className="space-y-2">
              {[
                { file: "fly.toml", desc: "Change auto_stop_machines from 'stop' to 'suspend' (200ms wake)", isNew: false },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">EDIT</span>
                  <code className="text-sm text-[#58a6ff] font-mono">{item.file}</code>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Optional: my-jarvis-web changes */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">my-jarvis-web (optional improvements)</h3>
            <div className="space-y-2">
              {[
                { file: "components/AppPreview.tsx", desc: "Add skeleton UI while iframe loads", isNew: false },
                { file: "components/AppPreview.tsx", desc: "Better error states with 'Waking up...' message", isNew: false },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg p-3">
                  <span className="text-xs bg-[#6e7681]/20 text-[#6e7681] px-2 py-0.5 rounded">OPTIONAL</span>
                  <code className="text-sm text-[#58a6ff] font-mono">{item.file}</code>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Potential Issues */}
      <section className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Potential Issues & Mitigations
        </h2>

        <div className="space-y-4">
          {[
            {
              issue: "Stale Cache",
              desc: "User sees old UI version after we deploy updates",
              mitigation: "Version the cache (sw-v2.js) and invalidate on deploy. SW update triggers refresh prompt.",
              severity: "medium"
            },
            {
              issue: "Cross-Origin Limitations",
              desc: "Service Worker can only cache same-origin resources",
              mitigation: "Not an issue - my-jarvis-app is served from user's Fly.io domain, same origin as iframe.",
              severity: "low"
            },
            {
              issue: "First Visit Cold Start",
              desc: "Very first visit has no cache, still hits sleeping machine",
              mitigation: "First visit requires machine to be running anyway (to install SW). Subsequent visits are cached.",
              severity: "low"
            },
            {
              issue: "HMR Disconnect UX",
              desc: "Vite HMR WebSocket disconnects when machine sleeps",
              mitigation: "Add exponential backoff reconnection + 'Connecting...' status indicator instead of full page reload.",
              severity: "medium"
            },
            {
              issue: "Storage Quota",
              desc: "Browser cache has limits",
              mitigation: "App shell is small (~500KB). Well within browser limits. Monitor with navigator.storage.estimate().",
              severity: "low"
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#f0883e]">{item.issue}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  item.severity === 'low' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  item.severity === 'medium' ? 'bg-[#f0883e]/20 text-[#f0883e]' :
                  'bg-[#f85149]/20 text-[#f85149]'
                }`}>
                  {item.severity}
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-2">{item.desc}</p>
              <p className="text-xs text-[#3fb950]"><strong>Mitigation:</strong> {item.mitigation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Checklist */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Checklist</h2>

        <div className="space-y-6">
          {/* Phase 1 */}
          <div>
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Phase 1: Quick Win</h3>
            <div className="space-y-2">
              {[
                { task: "Improve error message: 'Waking up workspace...' with activity indicator", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#6e7681]" />
                  )}
                  <span className={`text-sm ${item.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                    {item.task}
                  </span>
                </div>
              ))}
              <div className="text-xs text-[#6e7681] bg-[#1a1a1a] rounded p-2 mt-2">
                Use existing activity indicator (same as chat thinking state). Keep machine stop mode.
              </div>
            </div>
          </div>

          {/* Phase 2 */}
          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Phase 2: Service Worker</h3>
            <div className="space-y-2">
              {[
                { task: "Create sw.js with cache-first strategy for app shell", done: true },
                { task: "Register Service Worker in main.tsx", done: true },
                { task: "Define cache manifest (HTML, CSS, JS, fonts)", done: true },
                { task: "Test: visit with machine running, stop machine, reload - should show cached UI", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#6e7681]" />
                  )}
                  <span className={`text-sm ${item.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                    {item.task}
                  </span>
                </div>
              ))}
              <div className="text-xs text-[#6e7681] bg-[#1a1a1a] rounded p-2 mt-2">
                <strong>Cache versioning:</strong> When deploying updates, change cache name (e.g., "app-v1" → "app-v2")
                so browser knows to refresh. This is handled by vite-plugin-pwa automatically.
              </div>
            </div>
          </div>

          {/* Phase 3 */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Phase 3: Test Service Worker</h3>
            <div className="space-y-2">
              {[
                { task: "Test: machine asleep → visit app → cached UI loads → send chat → machine wakes → works", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#6e7681]" />
                  )}
                  <span className={`text-sm ${item.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                    {item.task}
                  </span>
                </div>
              ))}
              <div className="text-xs text-[#6e7681] bg-[#1a1a1a] rounded p-2 mt-2">
                <strong>Blocker discovered:</strong> Vite's WebSocket keeps machine alive. Must implement Phase 4 first.
              </div>
            </div>
          </div>

          {/* Phase 4: WebSocket Blocker */}
          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Phase 4: WebSocket Blocker (NEW - Required for auto-stop)</h3>
            <div className="space-y-2">
              {[
                { task: "Add activity tracker to my-jarvis-web that sends postMessage to iframe", done: false },
                { task: "Add WebSocket interceptor to my-jarvis-app-basic that blocks Vite reconnects when inactive", done: false },
                { task: "Implement sleep/wake message handling in iframe", done: false },
                { task: "Test: user inactive 16min → WebSocket blocked → machine stops after 5min", done: false },
                { task: "Test: user returns → WebSocket unblocked → chat wakes machine → HMR reconnects", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#6e7681]" />
                  )}
                  <span className={`text-sm ${item.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                    {item.task}
                  </span>
                </div>
              ))}
              <div className="text-xs text-[#6e7681] bg-[#1a1a1a] rounded p-2 mt-2">
                <strong>Key insight:</strong> Without this, Vite's HMR WebSocket keeps the machine alive forever.
                The WebSocket blocker is what enables Fly.io's auto-stop to actually work.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insight */}
      <section className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Key Insight from Research</h2>
        <p className="text-sm text-[#e6edf3] italic">
          "The best cloud IDEs don't try to hide the sleep/wake cycle - they make it so fast and smooth
          that users barely notice. Cached UI renders instantly, connection happens in background,
          and 'Waking up...' for 200ms feels intentional, not broken."
        </p>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#3fb950]">&lt;100ms</div>
            <div className="text-xs text-[#6e7681]">Cached UI render</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#f0883e]">~200ms</div>
            <div className="text-xs text-[#6e7681]">Suspend wake time</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#58a6ff]">Seamless</div>
            <div className="text-xs text-[#6e7681]">User experience</div>
          </div>
        </div>
      </section>
    </div>
  );
}
