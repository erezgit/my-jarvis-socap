"use client";

import { ArrowRight, CheckCircle2, Circle, Terminal, Server, Globe, HardDrive, Code, Layers, Play, MessageSquare, Zap } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 6",
  title: "Terminal Integration",
  status: "deployed",
  statusColor: "#3fb950",
  duration: "Week 5",
  keyInsight: "Node.js terminal sidecar for interactive Claude Code. Single port 443, THREE WebSocket paths: /api/* (VK), /vite-ws (HMR), /terminal (PTY shell).",
};

// Tasks with completion status
const tasks = [
  { text: "Add terminal server (Node.js) to Fly machine startup script", done: true },
  { text: "Create terminal-server/index.js with ws + node-pty (adapted from desktop)", done: true },
  { text: "Configure path routing: /terminal → Node terminal server on port 3001", done: true },
  { text: "Add Terminal.tsx page using @xterm/xterm and @xterm/addon-fit", done: true },
  { text: "Add Terminal button in Navbar (next to Settings) linking to /terminal", done: true },
  { text: "Test: User opens terminal → runs 'claude' → interactive Claude Code session", done: false },
  { text: "Handle terminal resize events (xterm sends resize to node-pty)", done: true },
  { text: "Add heartbeat mechanism to clean up zombie terminal sessions", done: true },
];

// Architecture flow - 3 WebSocket paths
const architectureFlow = [
  { name: "Browser", icon: Globe, color: "#58a6ff", description: "React app" },
  { name: "Port 443", icon: Layers, color: "#f59e0b", description: "TLS termination" },
  { name: "Path Router", icon: Server, color: "#a78bfa", description: "Rust backend" },
];

// Volume layout
const volumeLayout = [
  { path: "/volume/agent/", purpose: "VK workspace - git repos, session data, SQLite", icon: Server, color: "#3fb950" },
  { path: "/volume/app/", purpose: "My Jarvis App - Vite serves this", icon: Code, color: "#58a6ff" },
  { path: "/volume/terminal-server/", purpose: "Node.js terminal server code", icon: Terminal, color: "#f0883e" },
];

// Key files to create/modify
const keyFiles = [
  { path: "terminal-server/index.js", purpose: "Node.js terminal server with ws + node-pty (✓ created)" },
  { path: "crates/server/src/routes/terminal_proxy.rs", purpose: "Rust WebSocket proxy for /terminal path (✓ created)" },
  { path: "start.sh", purpose: "Updated to launch VK + Terminal server (✓ modified)" },
  { path: "src/pages/Terminal.tsx", purpose: "React xterm.js page with reconnect button (✓ created)" },
];

// Terminal server code example
const terminalServerCode = `// /volume/terminal-server/index.ts
import express from 'express';
import { createServer } from 'http';
import { TerminalHandler } from './terminal-handler';

const app = express();
const httpServer = createServer(app);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'terminal-server' });
});

// Create terminal WebSocket handler
// Handles /terminal path for WebSocket upgrades
const terminalHandler = new TerminalHandler(httpServer);

const PORT = process.env.TERMINAL_PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(\`[Terminal Server] Running on port \${PORT}\`);
  console.log('[Terminal Server] WebSocket path: /terminal');
});`;

// Terminal handler code (simplified version of my-jarvis-desktop)
const terminalHandlerCode = `// /volume/terminal-server/terminal-handler.ts
import { WebSocketServer, WebSocket } from 'ws';
import * as pty from 'node-pty';
import * as os from 'os';
import type { Server } from 'node:http';

interface TerminalSession {
  pty: pty.IPty;
  ws: WebSocket;
  heartbeatInterval?: NodeJS.Timeout;
}

export class TerminalHandler {
  private wss: WebSocketServer;
  private terminals: Map<string, TerminalSession> = new Map();

  constructor(httpServer: Server) {
    // WebSocket server at /terminal path
    this.wss = new WebSocketServer({ noServer: true });

    httpServer.on('upgrade', (request, socket, head) => {
      const { pathname } = new URL(request.url || '', \`http://\${request.headers.host}\`);

      if (pathname === '/terminal') {
        this.wss.handleUpgrade(request, socket, head, (ws) => {
          this.wss.emit('connection', ws, request);
        });
      } else {
        socket.destroy();
      }
    });

    this.setupWebSocketServer();
  }

  private setupWebSocketServer() {
    this.wss.on('connection', (ws) => {
      const termId = 'term-' + Date.now();

      // Spawn PTY with user's shell
      const shell = process.env.SHELL || '/bin/bash';
      const ptyProcess = pty.spawn(shell, ['-l'], {
        name: 'xterm-256color',
        cols: 80,
        rows: 30,
        cwd: process.env.HOME,
        env: process.env as { [key: string]: string }
      });

      this.terminals.set(termId, { pty: ptyProcess, ws });

      // PTY output → WebSocket
      ptyProcess.on('data', (data) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'data', data }));
        }
      });

      // WebSocket messages → PTY
      ws.on('message', (message) => {
        const msg = JSON.parse(message.toString());
        switch (msg.type) {
          case 'data':
            ptyProcess.write(msg.data);
            break;
          case 'resize':
            ptyProcess.resize(msg.cols, msg.rows);
            break;
        }
      });

      // Cleanup on close
      ws.on('close', () => {
        ptyProcess.kill();
        this.terminals.delete(termId);
      });

      // Send connection confirmation
      ws.send(JSON.stringify({ type: 'connected', termId }));
    });
  }
}`;

// React terminal component code
const reactTerminalCode = `// TerminalComponent.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';

interface TerminalComponentProps {
  wsUrl: string;  // e.g., 'wss://user-123.fly.dev/terminal'
}

export function TerminalComponent({ wsUrl }: TerminalComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const [status, setStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  useEffect(() => {
    if (!containerRef.current) return;

    // Create terminal with dark theme
    const term = new Terminal({
      cursorBlink: true,
      fontSize: 14,
      fontFamily: 'Menlo, Monaco, "Courier New", monospace',
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#ffffff',
      }
    });

    // Load fit addon for responsive sizing
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    // Open terminal in container
    term.open(containerRef.current);
    fitAddon.fit();

    terminalRef.current = term;
    fitAddonRef.current = fitAddon;

    // Connect WebSocket to terminal server
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => setStatus('connected');

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === 'data') {
        term.write(msg.data);
      }
    };

    ws.onclose = () => setStatus('disconnected');

    // Send user input to server
    term.onData((data) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'data', data }));
      }
    });

    // Handle resize
    const handleResize = () => {
      fitAddon.fit();
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'resize',
          cols: term.cols,
          rows: term.rows
        }));
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ws.close();
      term.dispose();
    };
  }, [wsUrl]);

  return (
    <div className="relative h-full w-full">
      {status !== 'connected' && (
        <div className="absolute top-2 right-2 z-10 px-3 py-1 bg-gray-800 text-white text-sm rounded">
          {status === 'connecting' ? '⏳ Connecting...' : '❌ Disconnected'}
        </div>
      )}
      <div ref={containerRef} className="h-full w-full" style={{ backgroundColor: '#1e1e1e' }} />
    </div>
  );
}`;

// Updated start.sh
const startScriptCode = `#!/bin/bash
# start.sh - Launch VK + Vite + Terminal (3 processes)

echo "[start.sh] Starting all services..."

# 1. Start Terminal server in background
cd /volume/terminal-server
npm start &
TERMINAL_PID=$!
echo "[start.sh] Terminal server started (PID: $TERMINAL_PID)"

# 2. Start Vite dev server in background
cd /volume/app
npm run dev -- --host 0.0.0.0 --port 5173 &
VITE_PID=$!
echo "[start.sh] Vite dev server started (PID: $VITE_PID)"

# 3. Start VK agent (foreground - main process)
cd /app
echo "[start.sh] Starting VK agent on port 3100..."
./vk-server --port 3100 --volume /volume

# Cleanup on exit
trap "kill $TERMINAL_PID $VITE_PID 2>/dev/null" EXIT`;

// Package.json for terminal server
const packageJsonCode = `{
  "name": "terminal-server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "tsx index.ts",
    "dev": "tsx watch index.ts"
  },
  "dependencies": {
    "express": "^4.18.2",
    "ws": "^8.16.0",
    "node-pty": "^1.0.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/ws": "^8.5.10",
    "tsx": "^4.7.0",
    "typescript": "^5.3.3"
  }
}`;

// Why terminal is needed
const whyTerminalNeeded = {
  title: "Why Interactive Terminal?",
  reasons: [
    "Users can run 'claude' command directly for interactive sessions",
    "Debugging and exploration without waiting for agent responses",
    "Power users can run shell commands, git operations, npm installs",
    "Essential for development workflow - not everything goes through chat",
    "Matches desktop experience - terminal is expected in a dev environment",
  ],
};

// Flow diagram data
const terminalFlow = [
  { step: 1, icon: MessageSquare, name: "User Input", description: "Types in terminal", color: "#58a6ff" },
  { step: 2, icon: Globe, name: "WebSocket", description: "Sends to /terminal", color: "#f0883e" },
  { step: 3, icon: Terminal, name: "Node PTY", description: "Executes in shell", color: "#3fb950" },
  { step: 4, icon: Code, name: "Output", description: "Returns to browser", color: "#a78bfa" },
];

export default function Phase6TerminalTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header */}
      <section
        className="rounded-xl p-6 border"
        style={{ backgroundColor: `${phaseInfo.statusColor}10`, borderColor: `${phaseInfo.statusColor}30` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold" style={{ color: phaseInfo.statusColor }}>
              {phaseInfo.phase}
            </span>
            <span className="text-xl font-semibold text-[#e6edf3]">{phaseInfo.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <span className="text-sm text-[#6e7681]">{phaseInfo.duration}</span>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
      </section>

      {/* What We're Building */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Add a Node.js terminal server sidecar alongside VK agent and Vite. Users get an interactive terminal
          in the browser where they can run Claude Code directly, execute shell commands, and have full control.
        </p>

        {/* Terminal Flow */}
        <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-4 text-center">Interactive Terminal Flow</h3>
          <div className="flex items-center justify-between">
            {terminalFlow.map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div className="text-center">
                  <div
                    className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-7 h-7" style={{ color: item.color }} />
                  </div>
                  <div className="text-xs font-medium text-[#e6edf3]">{item.name}</div>
                  <div className="text-[10px] text-[#6e7681] mt-0.5">{item.description}</div>
                </div>
                {index < terminalFlow.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#6e7681] mx-2 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Terminal Needed */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Play className="w-5 h-5 text-[#3fb950]" />
          {whyTerminalNeeded.title}
        </h2>
        <div className="space-y-2">
          {whyTerminalNeeded.reasons.map((reason, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#252525] rounded-lg px-4 py-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-[#e6edf3]">{reason}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Three WebSocket Paths - Key Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#f59e0b]" />
          Three WebSocket Paths (Single Port 443)
        </h2>

        <div className="bg-[#f59e0b]/10 rounded-lg p-4 mb-6">
          <p className="text-sm text-[#f59e0b] font-medium mb-2">Architecture Decision</p>
          <p className="text-sm text-[#e6edf3]">Path-based routing through single port 443 - no extra IPv4 costs</p>
          <p className="text-xs text-[#8b949e] mt-1">Rust backend routes to three services based on path prefix</p>
        </div>

        {/* Routing Diagram */}
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="text-sm font-medium text-[#e6edf3]">Port 443 → Path Router → Three Services</span>
          </div>
          <div className="flex flex-col gap-3">
            {/* Browser */}
            <div className="flex items-center justify-center">
              <div className="bg-[#58a6ff]/20 rounded-lg px-4 py-2 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#58a6ff]" />
                <span className="text-sm text-[#58a6ff]">Browser (React App)</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-6 bg-[#6e7681]" />
            </div>

            {/* Port 443 */}
            <div className="flex items-center justify-center">
              <div className="bg-[#f59e0b]/20 rounded-lg px-4 py-2">
                <span className="text-sm text-[#f59e0b]">Port 443 (TLS)</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-6 bg-[#6e7681]" />
            </div>

            {/* Rust Router */}
            <div className="flex items-center justify-center">
              <div className="bg-[#a78bfa]/20 rounded-lg px-6 py-3">
                <span className="text-sm text-[#a78bfa] font-medium">Rust Path Router</span>
              </div>
            </div>

            {/* Three-way split */}
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="w-px h-6 bg-[#6e7681] mx-auto" />
                <code className="text-xs text-[#6e7681] block mb-2">/api/*</code>
                <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-[#3fb950]" />
                    <span className="text-sm text-[#3fb950]">VK Agent</span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] mt-1">:3100 (Rust)</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-px h-6 bg-[#6e7681] mx-auto" />
                <code className="text-xs text-[#6e7681] block mb-2">/vite-ws</code>
                <div className="bg-[#58a6ff]/20 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#58a6ff]" />
                    <span className="text-sm text-[#58a6ff]">Vite HMR</span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] mt-1">:5173 (Node)</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-px h-6 bg-[#6e7681] mx-auto" />
                <code className="text-xs text-[#6e7681] block mb-2">/terminal</code>
                <div className="bg-[#f0883e]/20 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#f0883e]" />
                    <span className="text-sm text-[#f0883e]">Terminal</span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] mt-1">:3001 (Node)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volume Layout */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-[#a78bfa]" />
          Volume Layout
        </h2>
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="space-y-4">
            {volumeLayout.map((vol) => (
              <div key={vol.path} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${vol.color}20` }}
                >
                  <vol.icon className="w-5 h-5" style={{ color: vol.color }} />
                </div>
                <div>
                  <code className="text-sm font-mono" style={{ color: vol.color }}>{vol.path}</code>
                  <p className="text-xs text-[#8b949e] mt-1">{vol.purpose}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#333]">
            <p className="text-xs text-[#6e7681]">
              Terminal server is a Node.js sidecar - separate from VK Rust and Vite.
              Uses ws + node-pty packages for real PTY shell access.
            </p>
          </div>
        </div>
      </section>

      {/* Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className={`text-sm ${task.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          {keyFiles.map((file) => (
            <div key={file.path} className="bg-[#252525] rounded-lg p-3">
              <code className="text-xs text-[#f0883e] font-mono">{file.path}</code>
              <p className="text-xs text-[#6e7681] mt-1">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* Terminal Server Entry Point */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm font-medium text-[#3fb950]">Terminal Server (index.ts)</span>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{terminalServerCode}</pre>
          </div>
        </div>

        {/* Terminal Handler */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-4 h-4 text-[#f0883e]" />
            <span className="text-sm font-medium text-[#f0883e]">Terminal Handler (WebSocket + PTY)</span>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{terminalHandlerCode}</pre>
          </div>
          <p className="text-xs text-[#8b949e] mt-2">
            <strong>Source:</strong> Adapted from my-jarvis-desktop/lib/terminal/terminal-handler-http.ts
          </p>
        </div>

        {/* React Terminal Component */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#58a6ff]">React Terminal Component</span>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{reactTerminalCode}</pre>
          </div>
          <p className="text-xs text-[#8b949e] mt-2">
            <strong>Dependencies:</strong> @xterm/xterm, @xterm/addon-fit, @xterm/addon-web-links
          </p>
        </div>

        {/* Updated start.sh */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Play className="w-4 h-4 text-[#f59e0b]" />
            <span className="text-sm font-medium text-[#f59e0b]">start.sh (3 Processes)</span>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{startScriptCode}</pre>
          </div>
        </div>

        {/* package.json */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#a78bfa]">package.json (Terminal Server)</span>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{packageJsonCode}</pre>
          </div>
        </div>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="space-y-2">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Phase 4: Vite Dev Server Integration</span>
              <span className="text-xs text-[#3fb950] ml-auto">required</span>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Phase 5: Agent → App Write Flow</span>
              <span className="text-xs text-[#3fb950] ml-auto">required</span>
            </div>
          </div>
          <p className="text-xs text-[#8b949e] px-4">
            Path routing infrastructure must exist (Phase 4). Terminal adds a third path alongside /api/* and /vite-ws.
          </p>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#f0883e]/10 rounded-xl p-6 border border-[#f0883e]/30">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Interactive terminal in browser via xterm.js. Users can run 'claude' command for Claude Code sessions,
          execute shell commands, and have full control - all through a third WebSocket path on the same port 443.
        </p>
      </section>

      {/* Technical References */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Technical References</h2>
        <div className="space-y-2 text-xs text-[#8b949e]">
          <p>• <a href="https://xtermjs.org/" className="text-[#58a6ff] hover:underline">xterm.js</a> — Terminal emulator for the browser</p>
          <p>• <a href="https://github.com/microsoft/node-pty" className="text-[#58a6ff] hover:underline">node-pty</a> — Fork pseudoterminals in Node.js</p>
          <p>• <a href="https://github.com/websockets/ws" className="text-[#58a6ff] hover:underline">ws</a> — WebSocket client and server for Node.js</p>
          <p>• <strong>Source code:</strong> my-jarvis-desktop/lib/terminal/terminal-handler-http.ts</p>
        </div>
      </section>
    </div>
  );
}
