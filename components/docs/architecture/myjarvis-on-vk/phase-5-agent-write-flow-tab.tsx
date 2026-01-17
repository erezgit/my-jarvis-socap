"use client";

import { ArrowRight, CheckCircle2, FileCode, FolderTree, Zap } from "lucide-react";

// Phase 5: Agent → App Write Flow - PLANNED
// Content sourced from: react-preview-data.ts, roadmap-data.ts

// File conventions for agent writes
const fileConventions = [
  { path: "/app/src/pages/", purpose: "Jarvis creates pages here" },
  { path: "/app/src/components/", purpose: "Reusable components" },
  { path: "/app/src/data/", purpose: "JSON data files for dynamic content" },
  { path: "/app/src/lib/", purpose: "Utilities and helpers" },
];

export default function Phase5AgentWriteFlowTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#6e7681]/10 rounded-xl p-6 border border-[#6e7681]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#f59e0b]">Phase 5: Agent → App Write Flow</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#6e7681]/20 text-[#6e7681] font-medium">
            planned
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Define conventions for how Jarvis writes to the My Jarvis App.
          User request → Agent processes → Writes file → User sees in iframe.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Complete flow from user request to visible UI update in My Jarvis App.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
            File conventions for agent writes
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
            Standard component templates
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
            Error boundary for graceful failure
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
            Full request → display flow
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#f0883e] font-medium">After Phase 4</span> (Vite integration),
          we have HMR working. Now we define HOW Jarvis writes to create the user experience.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 6:</span> Production hardening -
          handling errors when agent writes bad code.
        </p>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <p className="text-xs text-[#f59e0b]">
            <strong>Innovation:</strong> The app IS the conversation output. Each user's app becomes unique over time.
          </p>
        </div>
      </section>

      {/* Key Insight: Code Control */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Key Insight: Jarvis Controls Code, Not Browser</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          The My Jarvis App is a <span className="text-[#f59e0b] font-medium">living canvas</span> that Jarvis modifies in real-time.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm font-medium text-[#f85149] mb-2">NOT This (Browser Automation)</div>
            <div className="space-y-1 text-xs text-[#6e7681]">
              <div>- Click element X</div>
              <div>- Fill form field Y</div>
              <div>- Navigate to page Z</div>
              <div className="text-[#f85149]">Complex, fragile, unnecessary</div>
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4">
            <div className="text-sm font-medium text-[#3fb950] mb-2">THIS (Code Control)</div>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>- Edit React component - Vite hot reloads</div>
              <div>- Create new page - Router adds it</div>
              <div>- Browser reflects code instantly</div>
              <div className="text-[#3fb950]">Direct, simple, powerful</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Define file conventions</div>
              <div className="text-xs text-[#6e7681]">Jarvis writes to /app/src/ for UI updates</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create component templates</div>
              <div className="text-xs text-[#6e7681]">Standard templates Jarvis knows how to update</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Implement research results flow</div>
              <div className="text-xs text-[#6e7681]">'show research' → writes to /app/src/pages/research.tsx</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Implement ticket view flow</div>
              <div className="text-xs text-[#6e7681]">'create ticket view' → writes to /app/src/pages/tickets/[id].tsx</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add error boundary</div>
              <div className="text-xs text-[#6e7681]">Graceful failure handling in My Jarvis App</div>
            </div>
          </div>
        </div>
      </section>

      {/* File Conventions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FolderTree className="w-5 h-5 text-[#58a6ff]" />
          File Conventions
        </h2>
        <div className="space-y-2">
          {fileConventions.map((conv) => (
            <div key={conv.path} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <code className="text-sm font-mono text-[#58a6ff] w-48">{conv.path}</code>
              <span className="text-sm text-[#8b949e]">{conv.purpose}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* Research Results Page */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Example: Agent Creates Research Results Page</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// File: /data/app/src/pages/research-results.tsx
// Jarvis creates this when user asks for research

export default function ResearchResults() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Research Results</h1>

      {/* Jarvis populates this based on user's request */}
      <div className="space-y-4">
        <div className="bg-[#252525] p-4 rounded-lg">
          <h2 className="text-lg font-medium text-[#58a6ff]">Finding 1</h2>
          <p className="text-[#8b949e]">
            E2B costs $22/user/month for always-on sandboxes...
          </p>
        </div>
        <div className="bg-[#252525] p-4 rounded-lg">
          <h2 className="text-lg font-medium text-[#58a6ff]">Finding 2</h2>
          <p className="text-[#8b949e]">
            Fly.io costs $2-5/user/month with auto-stop...
          </p>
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
// 5. User sees the new content in <100ms`}</pre>
          </div>
        </div>

        {/* Error Boundary */}
        <div>
          <h3 className="text-sm font-medium text-[#f85149] mb-2">ErrorBoundary for Graceful Failure</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`class ErrorBoundary extends React.Component {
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
}`}</pre>
          </div>
        </div>
      </section>

      {/* 7. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#58a6ff]" />
            /app/src/pages/*.tsx
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#3fb950]" />
            /app/src/components/*.tsx
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#a78bfa]" />
            /app/src/App.tsx (ErrorBoundary)
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-[#f0883e]" />
            /app/src/data/*.json
          </div>
        </div>
      </section>

      {/* 8. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#f0883e]/20 rounded-lg px-3 py-2 text-sm text-[#f0883e]">
            Phase 4: Vite Integration
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f59e0b]/20 rounded-lg px-3 py-2 text-sm text-[#f59e0b] font-medium">
            Phase 5: Agent Write Flow (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
