import{j as e,M as x,T as n,C as a,L as p,S as i,Z as h}from"./index-BEYXwrxZ.js";import{G as m}from"./globe-aKs3sA2t.js";import{C as l}from"./code-DfcAfirE.js";import{A as f}from"./arrow-right-DNzKwGvp.js";import{P as o}from"./play-DUv42hvj.js";import{H as u}from"./hard-drive-1UgJD_Ei.js";import{C as j}from"./circle-DbOjjY-1.js";const t={phase:"Phase 6",title:"Terminal Integration",status:"planned",statusColor:"#f0883e",duration:"Week 5",keyInsight:"Node.js terminal sidecar for interactive Claude Code. Single port 443, THREE WebSocket paths: /api/* (VK), /vite-ws (HMR), /terminal (PTY shell)."},v=[{text:"Add terminal server (Node.js) to Fly machine startup script",done:!1},{text:"Copy terminal-handler-http.ts from my-jarvis-desktop (ws + node-pty)",done:!1},{text:"Configure path routing: /terminal → Node terminal server on port 3001",done:!1},{text:"Add TerminalComponent.tsx using @xterm/xterm and @xterm/addon-fit",done:!1},{text:"Create terminal tab/panel in UI alongside Chat and Preview",done:!1},{text:"Test: User opens terminal → runs 'claude' → interactive Claude Code session",done:!1},{text:"Handle terminal resize events (xterm sends resize to node-pty)",done:!1},{text:"Add heartbeat mechanism to clean up zombie terminal sessions",done:!1}],N=[{path:"/volume/agent/",purpose:"VK workspace - git repos, session data, SQLite",icon:i,color:"#3fb950"},{path:"/volume/app/",purpose:"My Jarvis App - Vite serves this",icon:l,color:"#58a6ff"},{path:"/volume/terminal-server/",purpose:"Node.js terminal server code",icon:n,color:"#f0883e"}],b=[{path:"/volume/terminal-server/index.ts",purpose:"Node.js terminal server entry point"},{path:"/volume/terminal-server/terminal-handler.ts",purpose:"WebSocket + node-pty handler (copied from my-jarvis-desktop)"},{path:"start.sh",purpose:"Updated to launch 3 processes: VK + Vite + Terminal"},{path:"TerminalComponent.tsx",purpose:"React xterm.js component for browser"}],g=`// /volume/terminal-server/index.ts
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
});`,w=`// /volume/terminal-server/terminal-handler.ts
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
}`,y=`// TerminalComponent.tsx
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
}`,S=`#!/bin/bash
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
trap "kill $TERMINAL_PID $VITE_PID 2>/dev/null" EXIT`,k=`{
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
}`,c={title:"Why Interactive Terminal?",reasons:["Users can run 'claude' command directly for interactive sessions","Debugging and exploration without waiting for agent responses","Power users can run shell commands, git operations, npm installs","Essential for development workflow - not everything goes through chat","Matches desktop experience - terminal is expected in a dev environment"]},d=[{step:1,icon:x,name:"User Input",description:"Types in terminal",color:"#58a6ff"},{step:2,icon:m,name:"WebSocket",description:"Sends to /terminal",color:"#f0883e"},{step:3,icon:n,name:"Node PTY",description:"Executes in shell",color:"#3fb950"},{step:4,icon:l,name:"Output",description:"Returns to browser",color:"#a78bfa"}];function E(){return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("section",{className:"rounded-xl p-6 border",style:{backgroundColor:`${t.statusColor}10`,borderColor:`${t.statusColor}30`},children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl font-bold",style:{color:t.statusColor},children:t.phase}),e.jsx("span",{className:"text-xl font-semibold text-[#e6edf3]",children:t.title})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs px-3 py-1 rounded-full font-medium",style:{backgroundColor:`${t.statusColor}20`,color:t.statusColor},children:t.status}),e.jsx("span",{className:"text-sm text-[#6e7681]",children:t.duration})]})]}),e.jsx("p",{className:"text-sm text-[#8b949e]",children:t.keyInsight})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"What We're Building"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-6",children:"Add a Node.js terminal server sidecar alongside VK agent and Vite. Users get an interactive terminal in the browser where they can run Claude Code directly, execute shell commands, and have full control."}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-6 border border-[#333]",children:[e.jsx("h3",{className:"text-sm font-medium text-[#e6edf3] mb-4 text-center",children:"Interactive Terminal Flow"}),e.jsx("div",{className:"flex items-center justify-between",children:d.map((s,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-2",style:{backgroundColor:`${s.color}20`},children:e.jsx(s.icon,{className:"w-7 h-7",style:{color:s.color}})}),e.jsx("div",{className:"text-xs font-medium text-[#e6edf3]",children:s.name}),e.jsx("div",{className:"text-[10px] text-[#6e7681] mt-0.5",children:s.description})]}),r<d.length-1&&e.jsx(f,{className:"w-5 h-5 text-[#6e7681] mx-2 flex-shrink-0"})]},s.step))})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(o,{className:"w-5 h-5 text-[#3fb950]"}),c.title]}),e.jsx("div",{className:"space-y-2",children:c.reasons.map((s,r)=>e.jsxs("div",{className:"flex items-start gap-3 bg-[#252525] rounded-lg px-4 py-3",children:[e.jsx(a,{className:"w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:s})]},r))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(p,{className:"w-5 h-5 text-[#f59e0b]"}),"Three WebSocket Paths (Single Port 443)"]}),e.jsxs("div",{className:"bg-[#f59e0b]/10 rounded-lg p-4 mb-6",children:[e.jsx("p",{className:"text-sm text-[#f59e0b] font-medium mb-2",children:"Architecture Decision"}),e.jsx("p",{className:"text-sm text-[#e6edf3]",children:"Path-based routing through single port 443 - no extra IPv4 costs"}),e.jsx("p",{className:"text-xs text-[#8b949e] mt-1",children:"Rust backend routes to three services based on path prefix"})]}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-6",children:[e.jsx("div",{className:"text-center mb-4",children:e.jsx("span",{className:"text-sm font-medium text-[#e6edf3]",children:"Port 443 → Path Router → Three Services"})}),e.jsxs("div",{className:"flex flex-col gap-3",children:[e.jsx("div",{className:"flex items-center justify-center",children:e.jsxs("div",{className:"bg-[#58a6ff]/20 rounded-lg px-4 py-2 flex items-center gap-2",children:[e.jsx(m,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm text-[#58a6ff]",children:"Browser (React App)"})]})}),e.jsx("div",{className:"flex justify-center",children:e.jsx("div",{className:"w-px h-6 bg-[#6e7681]"})}),e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{className:"bg-[#f59e0b]/20 rounded-lg px-4 py-2",children:e.jsx("span",{className:"text-sm text-[#f59e0b]",children:"Port 443 (TLS)"})})}),e.jsx("div",{className:"flex justify-center",children:e.jsx("div",{className:"w-px h-6 bg-[#6e7681]"})}),e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{className:"bg-[#a78bfa]/20 rounded-lg px-6 py-3",children:e.jsx("span",{className:"text-sm text-[#a78bfa] font-medium",children:"Rust Path Router"})})}),e.jsxs("div",{className:"flex justify-center gap-8",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-px h-6 bg-[#6e7681] mx-auto"}),e.jsx("code",{className:"text-xs text-[#6e7681] block mb-2",children:"/api/*"}),e.jsxs("div",{className:"bg-[#3fb950]/20 rounded-lg px-3 py-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(i,{className:"w-4 h-4 text-[#3fb950]"}),e.jsx("span",{className:"text-sm text-[#3fb950]",children:"VK Agent"})]}),e.jsx("div",{className:"text-[10px] text-[#6e7681] mt-1",children:":3100 (Rust)"})]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-px h-6 bg-[#6e7681] mx-auto"}),e.jsx("code",{className:"text-xs text-[#6e7681] block mb-2",children:"/vite-ws"}),e.jsxs("div",{className:"bg-[#58a6ff]/20 rounded-lg px-3 py-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(h,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm text-[#58a6ff]",children:"Vite HMR"})]}),e.jsx("div",{className:"text-[10px] text-[#6e7681] mt-1",children:":5173 (Node)"})]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-px h-6 bg-[#6e7681] mx-auto"}),e.jsx("code",{className:"text-xs text-[#6e7681] block mb-2",children:"/terminal"}),e.jsxs("div",{className:"bg-[#f0883e]/20 rounded-lg px-3 py-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(n,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm text-[#f0883e]",children:"Terminal"})]}),e.jsx("div",{className:"text-[10px] text-[#6e7681] mt-1",children:":3001 (Node)"})]})]})]})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(u,{className:"w-5 h-5 text-[#a78bfa]"}),"Volume Layout"]}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-6",children:[e.jsx("div",{className:"space-y-4",children:N.map(s=>e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",style:{backgroundColor:`${s.color}20`},children:e.jsx(s.icon,{className:"w-5 h-5",style:{color:s.color}})}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm font-mono",style:{color:s.color},children:s.path}),e.jsx("p",{className:"text-xs text-[#8b949e] mt-1",children:s.purpose})]})]},s.path))}),e.jsx("div",{className:"mt-4 pt-4 border-t border-[#333]",children:e.jsx("p",{className:"text-xs text-[#6e7681]",children:"Terminal server is a Node.js sidecar - separate from VK Rust and Vite. Uses ws + node-pty packages for real PTY shell access."})})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Tasks"}),e.jsx("div",{className:"space-y-2",children:v.map((s,r)=>e.jsxs("div",{className:"flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]",children:[s.done?e.jsx(a,{className:"w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5"}):e.jsx(j,{className:"w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5"}),e.jsx("span",{className:`text-sm ${s.done?"text-[#6e7681] line-through":"text-[#e6edf3]"}`,children:s.text})]},r))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Key Files"}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:b.map(s=>e.jsxs("div",{className:"bg-[#252525] rounded-lg p-3",children:[e.jsx("code",{className:"text-xs text-[#f0883e] font-mono",children:s.path}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-1",children:s.purpose})]},s.path))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Code Examples"}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(i,{className:"w-4 h-4 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"Terminal Server (index.ts)"})]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:g})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(n,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm font-medium text-[#f0883e]",children:"Terminal Handler (WebSocket + PTY)"})]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:w})}),e.jsxs("p",{className:"text-xs text-[#8b949e] mt-2",children:[e.jsx("strong",{children:"Source:"})," Adapted from my-jarvis-desktop/lib/terminal/terminal-handler-http.ts"]})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(l,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"React Terminal Component"})]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:y})}),e.jsxs("p",{className:"text-xs text-[#8b949e] mt-2",children:[e.jsx("strong",{children:"Dependencies:"})," @xterm/xterm, @xterm/addon-fit, @xterm/addon-web-links"]})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(o,{className:"w-4 h-4 text-[#f59e0b]"}),e.jsx("span",{className:"text-sm font-medium text-[#f59e0b]",children:"start.sh (3 Processes)"})]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:S})})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(l,{className:"w-4 h-4 text-[#a78bfa]"}),e.jsx("span",{className:"text-sm font-medium text-[#a78bfa]",children:"package.json (Terminal Server)"})]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:k})})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Dependencies"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(a,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 4: Vite Dev Server Integration"}),e.jsx("span",{className:"text-xs text-[#3fb950] ml-auto",children:"required"})]})}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(a,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 5: Agent → App Write Flow"}),e.jsx("span",{className:"text-xs text-[#3fb950] ml-auto",children:"required"})]})}),e.jsx("p",{className:"text-xs text-[#8b949e] px-4",children:"Path routing infrastructure must exist (Phase 4). Terminal adds a third path alongside /api/* and /vite-ws."})]})]}),e.jsxs("section",{className:"bg-[#f0883e]/10 rounded-xl p-6 border border-[#f0883e]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#f0883e] mb-2",children:"Deliverable"}),e.jsx("p",{className:"text-sm text-[#e6edf3]",children:"Interactive terminal in browser via xterm.js. Users can run 'claude' command for Claude Code sessions, execute shell commands, and have full control - all through a third WebSocket path on the same port 443."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Technical References"}),e.jsxs("div",{className:"space-y-2 text-xs text-[#8b949e]",children:[e.jsxs("p",{children:["• ",e.jsx("a",{href:"https://xtermjs.org/",className:"text-[#58a6ff] hover:underline",children:"xterm.js"})," — Terminal emulator for the browser"]}),e.jsxs("p",{children:["• ",e.jsx("a",{href:"https://github.com/microsoft/node-pty",className:"text-[#58a6ff] hover:underline",children:"node-pty"})," — Fork pseudoterminals in Node.js"]}),e.jsxs("p",{children:["• ",e.jsx("a",{href:"https://github.com/websockets/ws",className:"text-[#58a6ff] hover:underline",children:"ws"})," — WebSocket client and server for Node.js"]}),e.jsxs("p",{children:["• ",e.jsx("strong",{children:"Source code:"})," my-jarvis-desktop/lib/terminal/terminal-handler-http.ts"]})]})]})]})}export{E as default};
