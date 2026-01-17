// React preview implementation - UPDATED Jan 17, 2026
// Key insight: My Jarvis is NOT a code builder like Lovable/Bolt.
// It's a personal dashboard that Jarvis controls to display knowledge work.

// The core architectural pattern - exactly how Lovable does it on Fly.io
export const implementationSteps = [
  {
    step: 1,
    title: "Single Fly Machine with Two Ports",
    description: "One machine per user runs both VK agent (3100) and Vite dev server (3000)",
    codeExample: `# fly.toml - expose both ports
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
  cpus = 1`,
  },
  {
    step: 2,
    title: "Startup Script - Both Processes",
    description: "Machine wake starts both the Rust agent and the Vite dev server together",
    codeExample: `#!/bin/bash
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
wait $VK_PID $VITE_PID`,
  },
  {
    step: 3,
    title: "iframe Embedding - Let Vite Handle HMR",
    description: "Main React app just embeds an iframe. Vite's HMR WebSocket is automatic inside.",
    codeExample: `// PreviewIframe.tsx - the simplest possible implementation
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
}`,
  },
  {
    step: 4,
    title: "Agent Writes File → User Sees Instantly",
    description: "Jarvis edits files on the persistent volume. Vite auto-detects and hot reloads.",
    codeExample: `// Example: Agent creates a research results page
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
// 5. User sees the new content in <100ms`,
  },
  {
    step: 5,
    title: "Error Handling - Graceful Degradation",
    description: "Handle Vite crashes, syntax errors, and machine wake gracefully",
    codeExample: `// vite.config.ts - configure for resilience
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
}`,
  },
];

// Key insights from research
export const keyInsights = {
  whyThisWorks: [
    "Vite HMR is instant (<100ms) - no waiting for rebuilds",
    "iframe is self-contained - HMR WebSocket runs inside automatically",
    "Agent just writes files - no complex browser automation needed",
    "Same pattern Lovable uses with Fly.io machines",
    "Each user's app persists and evolves over time",
  ],
  flyIoAdvantage: [
    "We already have Fly.io infrastructure for VK",
    "Supports multiple ports on same machine (3100 + 3000)",
    "Persistent volumes keep user's app between sessions",
    "Auto-stop saves cost, wake in 2-3 seconds",
    "Built-in HTTPS and WebSocket support",
  ],
  viteHmrDetails: [
    "Vite uses WebSocket on the same port as the dev server",
    "HMR updates only the changed component, not full page",
    "Browser maintains state during hot reload",
    "Error overlay shows in iframe, doesn't crash main app",
    "Works automatically - no extra config needed in iframe",
  ],
  notLovableBolt: [
    "Lovable/Bolt: User builds apps, AI generates code",
    "My Jarvis: Jarvis builds the UI, user does knowledge work",
    "Lovable/Bolt: Ephemeral sandboxes, per-task billing",
    "My Jarvis: Persistent personal dashboard, fixed cost",
    "Lovable/Bolt: Each session generates new code",
    "My Jarvis: App evolves over time based on user's needs",
  ],
  nextSteps: [
    "Add Vite dev server to Fly machine startup script",
    "Configure fly.toml to expose both ports",
    "Create PreviewIframe component with loading states",
    "Define agent conventions for writing to /app/src/",
    "Add error boundary in My Jarvis App template",
    "Test full flow: message → agent → file → HMR → user sees",
  ],
};

// Machine lifecycle
export const machineLifecycle = [
  { state: "User logs in", action: "Fly proxy wakes machine (2-3 sec)" },
  { state: "Machine starts", action: "start.sh runs VK agent + Vite dev server" },
  { state: "User works", action: "Chat on 3100, preview on 3000, both via WebSocket" },
  { state: "User idle 5 min", action: "Machine auto-stops (Fly.io feature)" },
  { state: "User returns", action: "First request wakes machine again" },
];

// Cost comparison
export const costComparison = {
  e2b: {
    name: "E2B (ephemeral sandboxes)",
    hourlyRate: "$0.03/hour",
    alwaysOn: "$22/user/month",
    note: "Designed for short tasks, not persistent apps",
  },
  fly: {
    name: "Fly.io (persistent machines)",
    hourlyRate: "$0.005/hour (with auto-stop)",
    alwaysOn: "$2-5/user/month",
    note: "Auto-stop when idle, wake on demand",
  },
};
