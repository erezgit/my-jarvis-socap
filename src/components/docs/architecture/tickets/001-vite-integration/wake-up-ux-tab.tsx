"use client";

import { useCallback, useState } from "react";
import {
  ReactFlow,
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ArrowRight, ArrowDown, CheckCircle2, Circle, AlertTriangle, Zap, Database, Globe, Server, Smartphone, Play, Pause, Moon, Sun } from "lucide-react";

// Phase definitions for the lifecycle
type Phase = 1 | 2 | 3 | 4;

const phaseInfo: Record<Phase, { label: string; color: string; icon: typeof Play; description: string }> = {
  1: { label: "User Active", color: "#3fb950", icon: Play, description: "HMR working, machine running" },
  2: { label: "Going Inactive", color: "#f0883e", icon: Pause, description: "16 min no input, blocking WebSocket" },
  3: { label: "Machine Stopped", color: "#8b949e", icon: Moon, description: "Saving $, UI cached in browser" },
  4: { label: "User Returns", color: "#58a6ff", icon: Sun, description: "Chat wakes machine, HMR reconnects" },
};

// System Architecture Diagram Component
function SystemArchitectureDiagram() {
  const [activePhase, setActivePhase] = useState<Phase>(1);

  // Node styling based on phase
  const getNodeStyle = (isActive: boolean, color: string) => ({
    background: isActive ? `${color}20` : "#161b22",
    border: `2px solid ${isActive ? color : "#30363d"}`,
    borderRadius: "8px",
    padding: "12px",
    color: "#e6edf3",
    fontSize: "11px",
    minWidth: "140px",
  });

  // Define nodes for the architecture
  const initialNodes: Node[] = [
    // Browser container (group)
    {
      id: "browser",
      type: "group",
      position: { x: 0, y: 0 },
      style: {
        width: 700,
        height: 280,
        background: "#0d111720",
        border: "2px solid #30363d",
        borderRadius: "12px",
      },
      data: { label: "" },
    },
    {
      id: "browser-label",
      position: { x: 10, y: 10 },
      parentId: "browser",
      extent: "parent" as const,
      draggable: false,
      style: { background: "transparent", border: "none", color: "#6e7681", fontSize: "10px", fontWeight: "bold" },
      data: { label: "USER'S BROWSER" },
    },
    // my-jarvis-web
    {
      id: "web",
      position: { x: 20, y: 50 },
      parentId: "browser",
      extent: "parent" as const,
      style: getNodeStyle(activePhase === 1 || activePhase === 2 || activePhase === 4, "#58a6ff"),
      data: { label: "my-jarvis-web\n(Vercel)" },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    },
    // Activity Tracker
    {
      id: "tracker",
      position: { x: 20, y: 140 },
      parentId: "browser",
      extent: "parent" as const,
      style: getNodeStyle(activePhase === 2 || activePhase === 4, "#f0883e"),
      data: { label: "Activity Tracker\n(useKeepAlive)" },
      sourcePosition: Position.Right,
      targetPosition: Position.Top,
    },
    // IFRAME container
    {
      id: "iframe",
      type: "group",
      position: { x: 200, y: 40 },
      parentId: "browser",
      extent: "parent" as const,
      style: {
        width: 480,
        height: 220,
        background: "#161b2240",
        border: "2px dashed #58a6ff40",
        borderRadius: "8px",
      },
      data: { label: "" },
    },
    {
      id: "iframe-label",
      position: { x: 10, y: 5 },
      parentId: "iframe",
      extent: "parent" as const,
      draggable: false,
      style: { background: "transparent", border: "none", color: "#58a6ff", fontSize: "9px" },
      data: { label: "IFRAME: [user].fly.dev/preview/" },
    },
    // React App
    {
      id: "react-app",
      position: { x: 20, y: 35 },
      parentId: "iframe",
      extent: "parent" as const,
      style: getNodeStyle(true, "#3fb950"),
      data: { label: "React App\n(rendered in memory)" },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    // Service Worker
    {
      id: "service-worker",
      position: { x: 180, y: 35 },
      parentId: "iframe",
      extent: "parent" as const,
      style: getNodeStyle(activePhase === 3, "#3fb950"),
      data: { label: "Service Worker\n(caches assets)" },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    // WebSocket Blocker
    {
      id: "ws-blocker",
      position: { x: 340, y: 35 },
      parentId: "iframe",
      extent: "parent" as const,
      style: getNodeStyle(activePhase === 2 || activePhase === 3, "#a78bfa"),
      data: { label: activePhase === 2 || activePhase === 3 ? "WS Blocker\n🚫 BLOCKING" : "WS Blocker\n✅ ALLOWING" },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    // Vite WebSocket
    {
      id: "vite-ws",
      position: { x: 180, y: 140 },
      parentId: "iframe",
      extent: "parent" as const,
      style: getNodeStyle(activePhase === 1 || activePhase === 4, activePhase === 1 || activePhase === 4 ? "#3fb950" : "#f85149"),
      data: { label: activePhase === 1 || activePhase === 4 ? "Vite WebSocket\n✅ Connected" : "Vite WebSocket\n❌ Disconnected" },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    // Fly.io container
    {
      id: "flyio",
      type: "group",
      position: { x: 100, y: 340 },
      style: {
        width: 500,
        height: 160,
        background: activePhase === 3 ? "#f8514920" : "#3fb95020",
        border: `2px solid ${activePhase === 3 ? "#f85149" : "#3fb950"}`,
        borderRadius: "12px",
      },
      data: { label: "" },
    },
    {
      id: "flyio-label",
      position: { x: 10, y: 10 },
      parentId: "flyio",
      extent: "parent" as const,
      draggable: false,
      style: {
        background: "transparent",
        border: "none",
        color: activePhase === 3 ? "#f85149" : "#3fb950",
        fontSize: "10px",
        fontWeight: "bold"
      },
      data: { label: activePhase === 3 ? "FLY.IO: STOPPED (saving $)" : "FLY.IO: RUNNING" },
    },
    // Express Backend
    {
      id: "express",
      position: { x: 30, y: 50 },
      parentId: "flyio",
      extent: "parent" as const,
      style: {
        ...getNodeStyle(activePhase !== 3, "#58a6ff"),
        opacity: activePhase === 3 ? 0.4 : 1,
      },
      data: { label: "Express Backend\n/api/* routes" },
      sourcePosition: Position.Top,
      targetPosition: Position.Bottom,
    },
    // Vite Server
    {
      id: "vite-server",
      position: { x: 220, y: 50 },
      parentId: "flyio",
      extent: "parent" as const,
      style: {
        ...getNodeStyle(activePhase !== 3, "#a78bfa"),
        opacity: activePhase === 3 ? 0.4 : 1,
      },
      data: { label: "Vite Dev Server\nport 5173 + HMR" },
      sourcePosition: Position.Top,
      targetPosition: Position.Bottom,
    },
    // Machine State indicator
    {
      id: "machine-state",
      position: { x: 380, y: 60 },
      parentId: "flyio",
      extent: "parent" as const,
      style: {
        background: activePhase === 3 ? "#f8514930" : "#3fb95030",
        border: `2px solid ${activePhase === 3 ? "#f85149" : "#3fb950"}`,
        borderRadius: "50%",
        width: "80px",
        height: "80px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: activePhase === 3 ? "#f85149" : "#3fb950",
        fontSize: "10px",
        fontWeight: "bold",
        textAlign: "center" as const,
      },
      data: { label: activePhase === 3 ? "STOPPED\n○" : "RUNNING\n◉" },
    },
  ];

  // Define edges based on phase
  const getEdges = (phase: Phase): Edge[] => {
    const baseEdges: Edge[] = [
      // Activity tracker to iframe
      {
        id: "tracker-iframe",
        source: "tracker",
        target: "ws-blocker",
        animated: phase === 2 || phase === 4,
        style: { stroke: phase === 2 || phase === 4 ? "#f0883e" : "#30363d" },
        label: phase === 2 ? "postMessage: sleep" : phase === 4 ? "postMessage: wake" : "",
        labelStyle: { fill: "#f0883e", fontSize: 9 },
        labelBgStyle: { fill: "#0d1117" },
      },
      // React app to WebSocket
      {
        id: "app-ws",
        source: "react-app",
        target: "vite-ws",
        animated: phase === 1 || phase === 4,
        style: { stroke: phase === 1 || phase === 4 ? "#3fb950" : "#30363d" },
      },
      // WebSocket blocker to Vite WS
      {
        id: "blocker-ws",
        source: "ws-blocker",
        target: "vite-ws",
        animated: phase === 2 || phase === 3,
        style: { stroke: phase === 2 || phase === 3 ? "#f85149" : "#30363d" },
        label: phase === 2 || phase === 3 ? "BLOCKED" : "",
        labelStyle: { fill: "#f85149", fontSize: 9 },
        labelBgStyle: { fill: "#0d1117" },
      },
    ];

    // Add connection to Fly.io only when machine is running
    if (phase !== 3) {
      baseEdges.push({
        id: "ws-flyio",
        source: "vite-ws",
        target: "vite-server",
        animated: true,
        style: { stroke: "#3fb950" },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#3fb950" },
        label: "WebSocket",
        labelStyle: { fill: "#3fb950", fontSize: 9 },
        labelBgStyle: { fill: "#0d1117" },
      });
    }

    return baseEdges;
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(getEdges(activePhase));

  // Update edges when phase changes
  const handlePhaseChange = (phase: Phase) => {
    setActivePhase(phase);
    setEdges(getEdges(phase));

    // Update node styles
    setNodes(nodes.map(node => {
      if (node.id === "flyio-label") {
        return {
          ...node,
          style: {
            ...node.style,
            color: phase === 3 ? "#f85149" : "#3fb950"
          },
          data: { label: phase === 3 ? "FLY.IO: STOPPED (saving $)" : "FLY.IO: RUNNING" },
        };
      }
      if (node.id === "flyio") {
        return {
          ...node,
          style: {
            ...node.style,
            background: phase === 3 ? "#f8514920" : "#3fb95020",
            border: `2px solid ${phase === 3 ? "#f85149" : "#3fb950"}`,
          },
        };
      }
      if (node.id === "ws-blocker") {
        return {
          ...node,
          style: getNodeStyle(phase === 2 || phase === 3, "#a78bfa"),
          data: { label: phase === 2 || phase === 3 ? "WS Blocker\n🚫 BLOCKING" : "WS Blocker\n✅ ALLOWING" },
        };
      }
      if (node.id === "vite-ws") {
        return {
          ...node,
          style: getNodeStyle(phase === 1 || phase === 4, phase === 1 || phase === 4 ? "#3fb950" : "#f85149"),
          data: { label: phase === 1 || phase === 4 ? "Vite WebSocket\n✅ Connected" : "Vite WebSocket\n❌ Disconnected" },
        };
      }
      if (node.id === "machine-state") {
        return {
          ...node,
          style: {
            ...node.style,
            background: phase === 3 ? "#f8514930" : "#3fb95030",
            border: `2px solid ${phase === 3 ? "#f85149" : "#3fb950"}`,
            color: phase === 3 ? "#f85149" : "#3fb950",
          },
          data: { label: phase === 3 ? "STOPPED\n○" : "RUNNING\n◉" },
        };
      }
      if (node.id === "express" || node.id === "vite-server") {
        return {
          ...node,
          style: {
            ...node.style,
            opacity: phase === 3 ? 0.4 : 1,
          },
        };
      }
      return node;
    }));
  };

  return (
    <section className="bg-[#0d1117] border-2 border-[#58a6ff] rounded-xl p-6">
      <h2 className="text-lg font-semibold text-[#58a6ff] mb-2">Complete System Architecture</h2>
      <p className="text-xs text-[#6e7681] mb-4">Interactive diagram: Click phases to see how components interact</p>

      {/* Phase Selector */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {([1, 2, 3, 4] as Phase[]).map((phase) => {
          const info = phaseInfo[phase];
          const Icon = info.icon;
          return (
            <button
              key={phase}
              onClick={() => handlePhaseChange(phase)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activePhase === phase
                  ? "ring-2 ring-offset-2 ring-offset-[#0d1117]"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{
                background: `${info.color}20`,
                border: `2px solid ${info.color}`,
                color: info.color,
                boxShadow: activePhase === phase ? `0 0 0 2px #0d1117, 0 0 0 4px ${info.color}` : undefined,
              }}
            >
              <Icon className="w-4 h-4" />
              <span>Phase {phase}: {info.label}</span>
            </button>
          );
        })}
      </div>

      {/* Current Phase Description */}
      <div
        className="mb-4 p-3 rounded-lg text-sm"
        style={{
          background: `${phaseInfo[activePhase].color}15`,
          border: `1px solid ${phaseInfo[activePhase].color}40`,
          color: phaseInfo[activePhase].color,
        }}
      >
        <strong>Phase {activePhase}:</strong> {phaseInfo[activePhase].description}
      </div>

      {/* React Flow Diagram */}
      <div className="h-[520px] bg-[#0d1117] rounded-lg border border-[#30363d]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={true}
          zoomOnScroll={true}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#30363d" gap={20} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      {/* Component Legend */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
        {[
          { label: "Service Worker", color: "#3fb950", desc: "Caches assets" },
          { label: "WS Blocker", color: "#a78bfa", desc: "Controls reconnects" },
          { label: "Activity Tracker", color: "#f0883e", desc: "Detects inactivity" },
          { label: "Vite WebSocket", color: "#58a6ff", desc: "HMR connection" },
          { label: "Machine State", color: "#3fb950", desc: "Running/Stopped" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 p-2 rounded bg-[#161b22]">
            <div className="w-3 h-3 rounded" style={{ background: item.color }} />
            <div>
              <div className="font-medium text-[#e6edf3]">{item.label}</div>
              <div className="text-[#6e7681]">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* The Formula */}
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
  );
}

export default function WakeUpUXTab() {
  return (
    <div className="space-y-6">
      {/* Current Reality - Jan 31, 2026 */}
      <section className="bg-[#f0883e]/20 border-2 border-[#f0883e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Current Reality (Jan 31, 2026)</h2>

        <div className="grid grid-cols-2 gap-4">
          {/* What's Working */}
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">✅ What's Actually Working</h3>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• <strong className="text-[#e6edf3]">WebSocket Blocker</strong> - Monkey-patches window.WebSocket in index.html</li>
              <li>• <strong className="text-[#e6edf3]">Activity Tracker</strong> - useKeepAlive + SessionProvider with isSleepingRef</li>
              <li>• <strong className="text-[#e6edf3]">Machine Auto-Stop</strong> - After ~5.5 min of blocked WebSocket</li>
              <li>• <strong className="text-[#e6edf3]">Wake on Return</strong> - visibilitychange triggers ensure API + iframe refresh</li>
              <li>• <strong className="text-[#e6edf3]">HMR After Wake</strong> - Iframe refresh resets Vite connection</li>
            </ul>
          </div>

          {/* What's NOT Working */}
          <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f85149] mb-2">❌ What's NOT Working</h3>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• <strong className="text-[#e6edf3]">Service Worker</strong> - vite-plugin-pwa only works in prod builds, we run dev mode</li>
              <li>• <strong className="text-[#e6edf3]">UI Caching</strong> - Browser memory keeps iframe alive, NOT Service Worker</li>
            </ul>
            <div className="mt-2 text-xs text-[#f85149]">
              The diagram below shows SW as part of the architecture, but it's <strong>dead code</strong> that never runs.
            </div>
          </div>
        </div>

        {/* Known Issues */}
        <div className="mt-4 bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2">⚠️ Known Issues</h3>
          <ul className="text-xs text-[#8b949e] space-y-1">
            <li>• <strong className="text-[#e6edf3]">Unnecessary refresh</strong> - We set isSleepingRef=true when sending sleep command, but machine takes 5+ min to actually stop. Tab switches during this window trigger unnecessary iframe refreshes.</li>
            <li>• <strong className="text-[#e6edf3]">Hard refresh on wake</strong> - iframe.src reset causes full React re-init. User loses scroll position, form state, etc.</li>
          </ul>
        </div>

        {/* Potential Solution for Blink - Jan 31, 2026 */}
        <div className="mt-4 bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">💡 Potential Solution: No-Blink Wake (Jan 31, 2026)</h3>
          <p className="text-xs text-[#8b949e] mb-3">
            We discovered that WE cause the blink by calling <code className="text-[#e6edf3]">refreshIframes()</code> which does <code className="text-[#e6edf3]">iframe.src = iframe.src</code> - a full page reload.
            There may be a simpler approach that avoids the blink entirely.
          </p>

          <div className="space-y-3">
            <div className="bg-[#0d1117] rounded p-3">
              <div className="text-xs font-medium text-[#3fb950] mb-2">Proposed Fix:</div>
              <ol className="text-xs text-[#8b949e] space-y-1 list-decimal list-inside">
                <li>Remove <code className="text-[#e6edf3]">refreshIframes()</code> call from <code className="text-[#e6edf3]">handleWake</code> in SessionProvider</li>
                <li>Just send <code className="text-[#e6edf3]">jarvis-wake</code> postMessage to unblock WebSocket</li>
                <li>On iframe side, temporarily block <code className="text-[#e6edf3]">location.reload()</code> for 5 seconds</li>
                <li>Vite reconnects naturally via WebSocket - no blink!</li>
              </ol>
            </div>

            <div className="bg-[#0d1117] rounded p-3">
              <div className="text-xs font-medium text-[#a78bfa] mb-2">Code Changes:</div>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-[#6e7681]">SessionProvider.tsx - handleWake:</div>
                  <pre className="text-xs text-[#e6edf3] font-mono mt-1 bg-[#161b22] p-2 rounded overflow-x-auto">{`const handleWake = useCallback(() => {
  if (!isSleepingRef.current) return
  isSleepingRef.current = false
  fetch(\`/api/desktop/\${userId}/infrastructure/ensure\`, { method: 'POST' })
  // Just send wake - no iframe refresh!
  sendToIframes({ type: 'jarvis-wake' })
}, [userId])`}</pre>
                </div>

                <div>
                  <div className="text-xs text-[#6e7681]">index.html - on jarvis-wake:</div>
                  <pre className="text-xs text-[#e6edf3] font-mono mt-1 bg-[#161b22] p-2 rounded overflow-x-auto">{`if (event.data.type === 'jarvis-wake') {
  sleepMode = false;

  // Block any reload Vite might try
  const originalReload = location.reload.bind(location);
  location.reload = () => console.log('[Blocked reload]');
  setTimeout(() => { location.reload = originalReload; }, 5000);
}`}</pre>
                </div>
              </div>
            </div>

            <div className="text-xs text-[#f0883e] bg-[#f0883e]/10 rounded p-2">
              <strong>Status:</strong> Not implemented. Documented for future consideration.
              Current behavior (iframe refresh on wake) works but causes a visual blink.
            </div>
          </div>
        </div>
      </section>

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
      <SystemArchitectureDiagram />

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
            <h3 className="text-sm font-medium text-[#f85149] mb-3">Phase 2: Service Worker (NOT WORKING)</h3>
            <div className="space-y-2">
              {[
                { task: "vite-plugin-pwa config added to vite.config.ts", done: true },
                { task: "Cache manifest defined (HTML, CSS, JS, fonts)", done: true },
                { task: "SW actually generated and running", done: false },
                { task: "Test: cached UI loads when machine stopped", done: false },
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
              <div className="text-xs bg-[#f85149]/20 border border-[#f85149]/50 rounded p-2 mt-2">
                <strong className="text-[#f85149]">BLOCKER:</strong> vite-plugin-pwa only generates SW during <code>vite build</code> (production).
                We run <code>vite dev</code> on Fly.io for HMR. <strong>SW is configured but NEVER RUNS.</strong>
                Consider removing this dead code or finding alternative approach.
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

          {/* Phase 4: WebSocket Blocker - COMPLETED */}
          <div>
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Phase 4: WebSocket Blocker ✅ COMPLETE</h3>
            <div className="space-y-2">
              {[
                { task: "Add activity tracker (useKeepAlive) to my-jarvis-web SessionProvider", done: true },
                { task: "Add WebSocket interceptor to my-jarvis-app-basic index.html (monkey-patches window.WebSocket)", done: true },
                { task: "Implement sleep/wake postMessage handling between parent and iframe", done: true },
                { task: "Add isSleepingRef to SessionProvider for visibilitychange wake trigger", done: true },
                { task: "Iframe refresh on wake to restore HMR connection", done: true },
                { task: "Test: user inactive → WebSocket blocked → machine stops after ~5min", done: true },
                { task: "Test: user returns → machine wakes → HMR works after iframe refresh", done: true },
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
              <div className="text-xs text-[#3fb950]/80 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded p-2 mt-2">
                <strong>Status (Jan 31, 2026):</strong> WebSocket blocker is fully working. Machines stop after inactivity,
                wake when user returns, and HMR reconnects via iframe refresh. The blocker is what enables Fly.io auto-stop.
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
