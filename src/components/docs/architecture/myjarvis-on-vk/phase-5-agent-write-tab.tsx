"use client";

import { ArrowRight, CheckCircle2, Circle, FileCode, Zap, Eye, MessageSquare, Shield, Settings, Server, FolderCode, RefreshCw } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 5",
  title: "Agent → App Write Flow",
  status: "planned",
  statusColor: "#6e7681",
  duration: "Week 4",
  keyInsight: "Jarvis controls CODE, not browser. Edit file → Vite reloads → browser reflects instantly. What Jarvis writes and how is defined in CLAUDE.md, not hardcoded templates.",
};

// App Setup configuration
const appSetup = {
  source: "Clone from my-jarvis-app repo",
  location: "/volume/app/",
  instructions: "CLAUDE.md in my-jarvis-agent-vk tells Jarvis how to update the app",
  repo: "https://github.com/erezgit/my-jarvis-app",
};

// Tasks with completion status
const tasks = [
  { text: "Clone my-jarvis-app into /home/node/app/ on Fly machine (the user's personal dashboard)", done: false },
  { text: "Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory", done: false },
  { text: "Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates", done: false },
  { text: "Verify full flow: user sends message → agent processes → writes file → user sees result in iframe", done: false },
  { text: "Add error boundary in My Jarvis App for graceful failure if agent writes bad code", done: false },
];

// Flow diagram data - the complete write flow
const writeFlow = [
  { step: 1, icon: MessageSquare, name: "User Message", description: "User sends request in chat", color: "#58a6ff" },
  { step: 2, icon: FileCode, name: "Agent Writes", description: "Jarvis edits /app/src/*", color: "#a78bfa" },
  { step: 3, icon: Zap, name: "Vite HMR", description: "Detects file change", color: "#f59e0b" },
  { step: 4, icon: RefreshCw, name: "Hot Reload", description: "Pushes update via WS", color: "#3ecf8e" },
  { step: 5, icon: Eye, name: "User Sees", description: "Iframe updates <100ms", color: "#3fb950" },
];

// Key files to create/modify
const keyFiles = [
  { path: "/volume/app/", purpose: "My Jarvis App clone - Vite serves this directory" },
  { path: "my-jarvis-agent-vk/CLAUDE.md", purpose: "Instructions telling Jarvis about /app/ directory" },
  { path: "/volume/app/src/components/", purpose: "Where Jarvis writes new components" },
  { path: "/volume/app/src/ErrorBoundary.tsx", purpose: "Catches bad code from agent writes" },
];

// CLAUDE.md configuration example
const claudeMdConfig = `# JARVIS AGENT CONFIGURATION

## App Directory Awareness
You have access to a user's personal dashboard app at:
\`\`\`
/volume/app/
\`\`\`

This is a Vite + React application. When you write or modify files here,
Vite's HMR (Hot Module Replacement) will instantly update the user's view.

## Key Directories
- /volume/app/src/           - Main source directory
- /volume/app/src/components/ - React components
- /volume/app/src/pages/      - Page components
- /volume/app/public/         - Static assets

## Writing Guidelines
1. Use TypeScript (.tsx) for all components
2. Export components as default exports
3. Follow the existing styling patterns (Tailwind CSS)
4. Always create valid React components - errors crash the HMR
5. Test your code mentally before writing

## Example Component Write
\`\`\`tsx
// /volume/app/src/components/UserDashboard.tsx
export default function UserDashboard() {
  return (
    <div className="p-4 bg-[#1e1e1e] rounded-lg">
      <h1 className="text-xl font-bold text-white">Dashboard</h1>
      {/* User's personalized content */}
    </div>
  );
}
\`\`\``;

// Error boundary example
const errorBoundaryCode = `// ErrorBoundary.tsx - Catches bad agent writes gracefully
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Agent write caused error:', error, errorInfo);
    // Could send to monitoring service
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <h2 className="text-red-400 font-medium">Something went wrong</h2>
          <p className="text-sm text-gray-400 mt-1">
            The agent may have written invalid code.
            Jarvis will fix this automatically.
          </p>
          <pre className="mt-2 text-xs text-red-300 overflow-auto">
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-3 px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Usage in App.tsx:
// <ErrorBoundary>
//   <DynamicComponent />
// </ErrorBoundary>`;

// Vite HMR flow explanation
const hmrExplanation = {
  title: "How Vite HMR Works",
  steps: [
    "Vite watches filesystem for changes (chokidar)",
    "On file change, Vite calculates affected modules",
    "Sends HMR update via WebSocket to browser",
    "Browser applies update without full page reload",
    "React component re-renders with new code (<100ms)",
  ],
};

export default function Phase5AgentWriteTab() {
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
          Enable the agent to write directly to the user's app, with changes appearing instantly via Vite HMR.
          The user sees their personal dashboard evolve in real-time as Jarvis modifies the code.
        </p>

        {/* Visual Write Flow */}
        <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-4 text-center">Agent → App Write Flow</h3>
          <div className="flex items-center justify-between">
            {writeFlow.map((item, index) => (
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
                {index < writeFlow.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#6e7681] mx-2 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Setup */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FolderCode className="w-5 h-5 text-[#3ecf8e]" />
          App Setup
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3ecf8e]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-[#6e7681] mb-1">Source</div>
              <div className="text-sm text-[#e6edf3]">{appSetup.source}</div>
            </div>
            <div>
              <div className="text-xs text-[#6e7681] mb-1">Location</div>
              <code className="text-sm text-[#3ecf8e] bg-[#1e1e1e] px-2 py-0.5 rounded">{appSetup.location}</code>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xs text-[#6e7681] mb-1">Configuration</div>
            <div className="text-sm text-[#8b949e]">{appSetup.instructions}</div>
          </div>
          <a
            href={appSetup.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-3 text-xs text-[#58a6ff] hover:underline"
          >
            View Repository →
          </a>
        </div>

        <div className="mt-4 bg-[#3ecf8e]/10 rounded-lg p-3 border border-[#3ecf8e]/30">
          <p className="text-xs text-[#3ecf8e]">
            <strong>Key Insight:</strong> Each user's My Jarvis App evolves uniquely based on their needs.
            Jarvis writes the code, Vite serves it, user sees instant updates.
          </p>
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
              <code className="text-xs text-[#3ecf8e] font-mono">{file.path}</code>
              <p className="text-xs text-[#6e7681] mt-1">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLAUDE.md Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#a78bfa]" />
          CLAUDE.md Configuration
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          This configuration goes in <code className="text-[#a78bfa]">my-jarvis-agent-vk/CLAUDE.md</code> to tell
          Jarvis about the app directory and how to write valid code.
        </p>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{claudeMdConfig}</pre>
        </div>
      </section>

      {/* Error Boundary */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#f85149]" />
          Error Boundary
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          When the agent writes bad code, the error boundary catches it gracefully instead of crashing the entire app.
          This is critical for a good user experience - errors become recoverable.
        </p>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{errorBoundaryCode}</pre>
        </div>
        <div className="mt-4 bg-[#f85149]/10 rounded-lg p-3 border border-[#f85149]/30">
          <p className="text-xs text-[#f85149]">
            <strong>Best Practice:</strong> Wrap all dynamically-written components in error boundaries.
            Use the <code className="text-[#f85149]">react-error-boundary</code> library for advanced features like auto-reset.
          </p>
        </div>
      </section>

      {/* HMR Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          {hmrExplanation.title}
        </h2>
        <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
          <div className="space-y-3">
            {hmrExplanation.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}
                >
                  {index + 1}
                </div>
                <span className="text-sm text-[#e6edf3]">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3 text-center">
          The entire cycle happens in under 100ms - users see changes appear instantly.
        </p>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">System Architecture</h2>
        <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
          <div className="flex gap-4 h-56">
            {/* Fly Machine */}
            <div className="flex-1 bg-[#3fb950]/10 rounded-lg border border-[#3fb950]/30 p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-5 h-5 text-[#3fb950]" />
                <span className="text-sm font-medium text-[#3fb950]">Fly Machine</span>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#1e1e1e] rounded p-2">
                  <div className="text-[#a78bfa] font-medium">VK Agent</div>
                  <div className="text-[#6e7681]">Port 3100</div>
                  <div className="text-[#6e7681]">Claude Code</div>
                </div>
                <div className="bg-[#1e1e1e] rounded p-2">
                  <div className="text-[#f59e0b] font-medium">Vite Dev</div>
                  <div className="text-[#6e7681]">HMR Server</div>
                  <div className="text-[#6e7681]">/vite-ws</div>
                </div>
                <div className="col-span-2 bg-[#1e1e1e] rounded p-2">
                  <div className="text-[#3ecf8e] font-medium">/volume/app/</div>
                  <div className="text-[#6e7681]">My Jarvis App source</div>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center justify-center">
              <ArrowRight className="w-6 h-6 text-[#f0883e] mb-1" />
              <div className="text-[10px] text-[#6e7681]">Writes</div>
              <ArrowRight className="w-6 h-6 text-[#3ecf8e] mt-4 mb-1" />
              <div className="text-[10px] text-[#6e7681]">HMR</div>
            </div>

            {/* Browser */}
            <div className="flex-1 bg-[#58a6ff]/10 rounded-lg border border-[#58a6ff]/30 p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-[#58a6ff]" />
                <span className="text-sm font-medium text-[#58a6ff]">User's Browser</span>
              </div>
              <div className="flex-1 flex flex-col justify-center text-xs">
                <div className="bg-[#1e1e1e] rounded p-3 mb-2">
                  <div className="text-[#58a6ff] font-medium">VK UI (iframe parent)</div>
                  <div className="text-[#6e7681]">Chat + History panel</div>
                </div>
                <div className="bg-[#1e1e1e] rounded p-3">
                  <div className="text-[#3ecf8e] font-medium">My Jarvis App (iframe)</div>
                  <div className="text-[#6e7681]">Updates via HMR WebSocket</div>
                </div>
              </div>
            </div>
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
              <Circle className="w-5 h-5 text-[#6e7681]" />
              <span className="text-sm text-[#8b949e]">Phase 4 must be complete: Vite running on Fly, HMR WebSocket working</span>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#3ecf8e]/10 rounded-xl p-6 border border-[#3ecf8e]/30">
        <h2 className="text-lg font-semibold text-[#3ecf8e] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Agent can write to My Jarvis App and user sees updates instantly via HMR.
          Error boundary catches bad code gracefully. CLAUDE.md configures agent's app awareness.
        </p>
      </section>
    </div>
  );
}
