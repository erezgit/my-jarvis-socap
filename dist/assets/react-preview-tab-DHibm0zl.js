import{j as e,F as l,Z as n,C as o,S as d}from"./index-B9TF9YuT.js";import{D as c}from"./dollar-sign-C8_uGI1o.js";import{A as i}from"./arrow-right-DHAfINEt.js";import{C as m}from"./code-BEwuUwSN.js";import{E as x}from"./eye-23AYz-Fx.js";const h=[{step:1,title:"Single Fly Machine with Two Ports",description:"One machine per user runs both VK agent (3100) and Vite dev server (3000)",codeExample:`# fly.toml - expose both ports
app = "user123-jarvis"

[build]
  dockerfile = "Dockerfile"

# VK Agent on port 3100
[[services]]
  internal_port = 3100
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

# Vite Dev Server on port 3000
[[services]]
  internal_port = 3000
  protocol = "tcp"
  [[services.ports]]
    handlers = ["tls", "http"]
    port = 3000

[mounts]
  source = "user_data"
  destination = "/data"

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1`},{step:2,title:"Startup Script - Both Processes",description:"Machine wake starts both the Rust agent and the Vite dev server together",codeExample:`#!/bin/bash
# start.sh - run on machine wake

# Start VK agent in background
cd /data/agent
./vk-server --port 3100 &
VK_PID=$!

# Start Vite dev server in background
cd /data/app
npm run dev -- --host 0.0.0.0 --port 3000 &
VITE_PID=$!

# Wait for both
wait $VK_PID $VITE_PID`},{step:3,title:"iframe Embedding - Let Vite Handle HMR",description:"Main React app just embeds an iframe. Vite's HMR WebSocket is automatic inside.",codeExample:`// PreviewIframe.tsx - the simplest possible implementation
import { useState } from 'react';
import { RefreshCw, Loader2 } from 'lucide-react';

interface PreviewIframeProps {
  flyAppUrl: string;  // e.g., "user123.fly.dev"
}

export function PreviewIframe({ flyAppUrl }: PreviewIframeProps) {
  const [key, setKey] = useState(0);
  const [loading, setLoading] = useState(true);

  // Vite URL - port 3000 for dev server
  const viteUrl = \`https://\${flyAppUrl}:3000\`;

  return (
    <div className="h-full w-full relative bg-[#1e1e1e]">
      {/* Loading state */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#6e7681]" />
        </div>
      )}

      {/* Manual refresh button */}
      <button
        onClick={() => { setLoading(true); setKey(k => k + 1); }}
        className="absolute top-2 right-2 z-10 p-2 bg-[#252525] rounded hover:bg-[#333]"
      >
        <RefreshCw className="w-4 h-4 text-[#6e7681]" />
      </button>

      {/* The magic: iframe connects directly to Vite */}
      {/* HMR WebSocket is handled automatically inside */}
      <iframe
        key={key}  // Change key to force full refresh
        src={viteUrl}
        className="w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-forms"
        title="My Jarvis App"
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}`},{step:4,title:"Agent Writes File → User Sees Instantly",description:"Jarvis edits files on the persistent volume. Vite auto-detects and hot reloads.",codeExample:`// Example: Agent creates a research results page
// File: /data/app/src/pages/research-results.tsx

export default function ResearchResults() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Research Results</h1>

      {/* Jarvis populates this based on user's request */}
      <div className="space-y-4">
        <div className="bg-[#252525] p-4 rounded-lg">
          <h2 className="text-lg font-medium text-[#58a6ff]">Finding 1</h2>
          <p className="text-[#8b949e]">E2B costs $22/user/month for always-on sandboxes...</p>
        </div>
        <div className="bg-[#252525] p-4 rounded-lg">
          <h2 className="text-lg font-medium text-[#58a6ff]">Finding 2</h2>
          <p className="text-[#8b949e]">Fly.io costs $2-5/user/month with auto-stop...</p>
        </div>
      </div>
    </div>
  );
}

// When Jarvis writes this file:
// 1. Vite detects the change via filesystem watch
// 2. Vite compiles the new component
// 3. HMR pushes update through its WebSocket
// 4. iframe re-renders the component (no full page reload)
// 5. User sees the new content in <100ms`},{step:5,title:"Error Handling - Graceful Degradation",description:"Handle Vite crashes, syntax errors, and machine wake gracefully",codeExample:`// vite.config.ts - configure for resilience
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    hmr: {
      // Use the Fly.io URL for HMR WebSocket
      host: process.env.FLY_APP_NAME + '.fly.dev',
      port: 3000,
      protocol: 'wss',
    },
  },
  // Don't exit on error - just show error overlay
  build: {
    rollupOptions: {
      onwarn: () => {},  // Suppress warnings
    },
  },
});

// ErrorBoundary in My Jarvis App
// Shows friendly error instead of crashing
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-[#f85149]/10 rounded-lg">
          <h2 className="text-[#f85149] font-medium">Something went wrong</h2>
          <p className="text-[#8b949e] text-sm mt-2">
            Jarvis is fixing the issue...
          </p>
          <pre className="mt-4 text-xs text-[#6e7681] overflow-auto">
            {this.state.error?.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}`}],r={whyThisWorks:["Vite HMR is instant (<100ms) - no waiting for rebuilds","iframe is self-contained - HMR WebSocket runs inside automatically","Agent just writes files - no complex browser automation needed","Same pattern Lovable uses with Fly.io machines","Each user's app persists and evolves over time"],flyIoAdvantage:["We already have Fly.io infrastructure for VK","Supports multiple ports on same machine (3100 + 3000)","Persistent volumes keep user's app between sessions","Auto-stop saves cost, wake in 2-3 seconds","Built-in HTTPS and WebSocket support"],notLovableBolt:["Lovable/Bolt: User builds apps, AI generates code","My Jarvis: Jarvis builds the UI, user does knowledge work","Lovable/Bolt: Ephemeral sandboxes, per-task billing","My Jarvis: Persistent personal dashboard, fixed cost","Lovable/Bolt: Each session generates new code","My Jarvis: App evolves over time based on user's needs"],nextSteps:["Add Vite dev server to Fly machine startup script","Configure fly.toml to expose both ports","Create PreviewIframe component with loading states","Define agent conventions for writing to /app/src/","Add error boundary in My Jarvis App template","Test full flow: message → agent → file → HMR → user sees"]},p=[{state:"User logs in",action:"Fly proxy wakes machine (2-3 sec)"},{state:"Machine starts",action:"start.sh runs VK agent + Vite dev server"},{state:"User works",action:"Chat on 3100, preview on 3000, both via WebSocket"},{state:"User idle 5 min",action:"Machine auto-stops (Fly.io feature)"},{state:"User returns",action:"First request wakes machine again"}],a={e2b:{name:"E2B (ephemeral sandboxes)",hourlyRate:"$0.03/hour",alwaysOn:"$22/user/month",note:"Designed for short tasks, not persistent apps"},fly:{name:"Fly.io (persistent machines)",hourlyRate:"$0.005/hour (with auto-stop)",alwaysOn:"$2-5/user/month",note:"Auto-stop when idle, wake on demand"}};function N(){return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("section",{className:"bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#f59e0b] mb-4",children:"My Jarvis ≠ Lovable/Bolt"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4 mb-4",children:[e.jsxs("div",{className:"bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20",children:[e.jsx("div",{className:"text-sm font-medium text-[#f85149] mb-3",children:"❌ Lovable/Bolt Model"}),e.jsx("div",{className:"space-y-2",children:r.notLovableBolt.filter((s,t)=>t%2===0).map((s,t)=>e.jsxs("div",{className:"text-xs text-[#8b949e] flex items-start gap-2",children:[e.jsx("span",{className:"text-[#f85149]",children:"•"}),s]},t))})]}),e.jsxs("div",{className:"bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20",children:[e.jsx("div",{className:"text-sm font-medium text-[#3fb950] mb-3",children:"✓ My Jarvis Model"}),e.jsx("div",{className:"space-y-2",children:r.notLovableBolt.filter((s,t)=>t%2===1).map((s,t)=>e.jsxs("div",{className:"text-xs text-[#e6edf3] flex items-start gap-2",children:[e.jsx("span",{className:"text-[#3fb950]",children:"•"}),s]},t))})]})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 text-center",children:e.jsx("p",{className:"text-sm text-[#f59e0b]",children:'"Jarvis controls a personal dashboard for each user. The user does knowledge work. Jarvis updates the UI to display results."'})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(c,{className:"w-5 h-5 text-[#3fb950]"}),"Why Fly.io, Not E2B"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20",children:[e.jsx("div",{className:"text-sm font-medium text-[#f85149] mb-2",children:a.e2b.name}),e.jsx("div",{className:"text-2xl font-bold text-[#f85149] mb-1",children:a.e2b.alwaysOn}),e.jsx("div",{className:"text-xs text-[#6e7681] mb-2",children:a.e2b.hourlyRate}),e.jsx("div",{className:"text-xs text-[#8b949e]",children:a.e2b.note})]}),e.jsxs("div",{className:"bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20",children:[e.jsx("div",{className:"text-sm font-medium text-[#3fb950] mb-2",children:a.fly.name}),e.jsx("div",{className:"text-2xl font-bold text-[#3fb950] mb-1",children:a.fly.alwaysOn}),e.jsx("div",{className:"text-xs text-[#6e7681] mb-2",children:a.fly.hourlyRate}),e.jsx("div",{className:"text-xs text-[#8b949e]",children:a.fly.note})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6 border border-[#3fb950]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3fb950] mb-4",children:"Key Insight: Jarvis Controls Code, Not Browser"}),e.jsxs("p",{className:"text-sm text-[#8b949e] mb-4",children:["The My Jarvis App is not a fixed product - it's a ",e.jsx("span",{className:"text-[#f59e0b] font-medium",children:"living canvas"})," that Jarvis modifies in real-time based on user needs."]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4 mb-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("div",{className:"text-sm font-medium text-[#f85149] mb-2",children:"NOT This (Browser Automation)"}),e.jsxs("div",{className:"space-y-2 text-xs text-[#6e7681]",children:[e.jsx("div",{children:"- Click element X"}),e.jsx("div",{children:"- Fill form field Y"}),e.jsx("div",{children:"- Navigate to page Z"}),e.jsx("div",{className:"text-[#f85149]",children:"Complex, fragile, unnecessary"})]})]}),e.jsxs("div",{className:"bg-[#3fb950]/10 rounded-lg p-4",children:[e.jsx("div",{className:"text-sm font-medium text-[#3fb950] mb-2",children:"THIS (Code Control)"}),e.jsxs("div",{className:"space-y-2 text-xs text-[#8b949e]",children:[e.jsx("div",{children:"- Edit React component - Vite hot reloads"}),e.jsx("div",{children:"- Create new page - Router adds it"}),e.jsx("div",{children:"- Browser reflects code instantly"}),e.jsx("div",{className:"text-[#3fb950]",children:"Direct, simple, powerful"})]})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3] mb-2",children:"The Innovation"}),e.jsxs("p",{className:"text-xs text-[#8b949e]",children:[`User says "research E2B pricing" - Jarvis does research, writes a results page - user sees it instantly. Each user's My Jarvis App becomes unique over time based on their work.`,e.jsx("span",{className:"block mt-2 text-[#f59e0b]",children:"The app IS the interface between Jarvis and user."})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#58a6ff] mb-4",children:"Machine Lifecycle"}),e.jsx("div",{className:"space-y-2",children:p.map((s,t)=>e.jsxs("div",{className:"flex items-center gap-4 bg-[#252525] rounded-lg p-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-[#58a6ff] font-bold text-xs",children:t+1})}),e.jsxs("div",{className:"flex-1 flex items-center gap-4",children:[e.jsx("span",{className:"text-sm text-[#e6edf3] w-32",children:s.state}),e.jsx(i,{className:"w-4 h-4 text-[#6e7681]"}),e.jsx("span",{className:"text-sm text-[#8b949e]",children:s.action})]})]},t))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6 border border-[#a78bfa]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#a78bfa] mb-2",children:"Implementation Steps (with code examples)"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-6",children:"The exact pattern Lovable uses with Fly.io. Single machine, two ports, Vite HMR in iframe."}),e.jsx("div",{className:"space-y-4",children:h.map(s=>e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center",children:e.jsx("span",{className:"text-[#3fb950] font-bold text-sm",children:s.step})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-sm font-medium text-[#e6edf3] mb-1",children:s.title}),e.jsx("p",{className:"text-xs text-[#8b949e] mb-3",children:s.description}),e.jsx("div",{className:"bg-[#1e1e1e] rounded-lg p-3 font-mono text-xs text-[#58a6ff] overflow-x-auto",children:e.jsx("pre",{className:"whitespace-pre-wrap",children:s.codeExample})})]})]})},s.step))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3fb950] mb-4",children:"How It All Connects"}),e.jsxs("div",{className:"flex items-center justify-center gap-3 flex-wrap",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4 text-center",children:[e.jsx(l,{className:"w-6 h-6 text-[#a78bfa] mx-auto mb-2"}),e.jsx("div",{className:"text-xs text-[#a78bfa]",children:"Agent writes file"})]}),e.jsx(i,{className:"w-4 h-4 text-[#6e7681]"}),e.jsxs("div",{className:"bg-[#3fb950]/10 rounded-lg p-4 text-center",children:[e.jsx(n,{className:"w-6 h-6 text-[#3fb950] mx-auto mb-2"}),e.jsx("div",{className:"text-xs text-[#3fb950]",children:"Vite detects change"})]}),e.jsx(i,{className:"w-4 h-4 text-[#6e7681]"}),e.jsxs("div",{className:"bg-[#58a6ff]/10 rounded-lg p-4 text-center",children:[e.jsx(m,{className:"w-6 h-6 text-[#58a6ff] mx-auto mb-2"}),e.jsx("div",{className:"text-xs text-[#58a6ff]",children:"HMR sends update"})]}),e.jsx(i,{className:"w-4 h-4 text-[#6e7681]"}),e.jsxs("div",{className:"bg-[#f59e0b]/10 rounded-lg p-4 text-center",children:[e.jsx(x,{className:"w-6 h-6 text-[#f59e0b] mx-auto mb-2"}),e.jsx("div",{className:"text-xs text-[#f59e0b]",children:"iframe shows change"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"<100ms"})]})]})]}),e.jsx("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:e.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-semibold text-[#3fb950] mb-3 flex items-center gap-2",children:[e.jsx(o,{className:"w-4 h-4"}),"Why This Pattern Works"]}),e.jsx("div",{className:"space-y-2",children:r.whyThisWorks.map((s,t)=>e.jsxs("div",{className:"text-xs text-[#8b949e] flex items-start gap-2",children:[e.jsx("span",{className:"text-[#3fb950]",children:"-"}),s]},t))})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-semibold text-[#58a6ff] mb-3 flex items-center gap-2",children:[e.jsx(d,{className:"w-4 h-4"}),"Fly.io Advantage"]}),e.jsx("div",{className:"space-y-2",children:r.flyIoAdvantage.map((s,t)=>e.jsxs("div",{className:"text-xs text-[#8b949e] flex items-start gap-2",children:[e.jsx("span",{className:"text-[#58a6ff]",children:"-"}),s]},t))})]})]})}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6 border border-[#f59e0b]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#f59e0b] mb-4",children:"Implementation Next Steps"}),e.jsx("div",{className:"grid grid-cols-2 gap-4",children:r.nextSteps.map((s,t)=>e.jsxs("div",{className:"bg-[#252525] rounded-lg p-3 flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-[#f59e0b] font-bold text-xs",children:t+1})}),e.jsx("span",{className:"text-xs text-[#8b949e]",children:s})]},t))})]})]})}export{N as default};
