"use client";

import {
  Box,
  Server,
  Shield,
  Zap,
  Database,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Globe,
  Cpu,
  Lock,
  Users,
  Code,
  Radio,
  Layers,
} from "lucide-react";

interface OptionCardProps {
  title: string;
  icon: React.ElementType;
  iconColor: string;
  description: string;
  howItWorks: string[];
  pros: string[];
  cons: string[];
  verdict: "recommended" | "possible" | "not-recommended";
  verdictReason: string;
  complexity: "Low" | "Medium" | "High" | "Very High";
  securityRisk: "Low" | "Medium" | "High";
  scalability: "Good" | "Moderate" | "Limited";
}

function OptionCard({
  title,
  icon: Icon,
  iconColor,
  description,
  howItWorks,
  pros,
  cons,
  verdict,
  verdictReason,
  complexity,
  securityRisk,
  scalability,
}: OptionCardProps) {
  const verdictConfig = {
    recommended: { bg: "bg-[#3fb950]/10", border: "border-[#3fb950]/30", text: "text-[#3fb950]", label: "RECOMMENDED" },
    possible: { bg: "bg-[#f0883e]/10", border: "border-[#f0883e]/30", text: "text-[#f0883e]", label: "POSSIBLE" },
    "not-recommended": { bg: "bg-[#f85149]/10", border: "border-[#f85149]/30", text: "text-[#f85149]", label: "NOT RECOMMENDED" },
  };

  const v = verdictConfig[verdict];

  return (
    <div className={`${v.bg} border ${v.border} rounded-xl p-6 space-y-4`}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg`} style={{ backgroundColor: `${iconColor}20` }}>
            <Icon className="w-5 h-5" style={{ color: iconColor }} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#e6edf3]">{title}</h3>
            <p className="text-sm text-[#6e7681]">{description}</p>
          </div>
        </div>
        <span className={`${v.text} text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]`}>
          {v.label}
        </span>
      </div>

      {/* Quick Stats */}
      <div className="flex gap-4 text-xs">
        <div className="flex items-center gap-1">
          <Code className="w-3 h-3 text-[#6e7681]" />
          <span className="text-[#6e7681]">Complexity:</span>
          <span className={complexity === "Low" ? "text-[#3fb950]" : complexity === "Medium" ? "text-[#f0883e]" : "text-[#f85149]"}>
            {complexity}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Lock className="w-3 h-3 text-[#6e7681]" />
          <span className="text-[#6e7681]">Security Risk:</span>
          <span className={securityRisk === "Low" ? "text-[#3fb950]" : securityRisk === "Medium" ? "text-[#f0883e]" : "text-[#f85149]"}>
            {securityRisk}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3 text-[#6e7681]" />
          <span className="text-[#6e7681]">Scalability:</span>
          <span className={scalability === "Good" ? "text-[#3fb950]" : scalability === "Moderate" ? "text-[#f0883e]" : "text-[#f85149]"}>
            {scalability}
          </span>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-[#1e1e1e] rounded-lg p-4">
        <h4 className="text-sm font-medium text-[#e6edf3] mb-2 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#58a6ff]" />
          How It Works
        </h4>
        <ol className="text-sm text-[#6e7681] space-y-1 list-decimal list-inside">
          {howItWorks.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Pros and Cons */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-[#3fb950] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Pros
          </h4>
          <ul className="text-sm text-[#6e7681] space-y-1">
            {pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-1">+</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-[#f85149] flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Cons
          </h4>
          <ul className="text-sm text-[#6e7681] space-y-1">
            {cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#f85149] mt-1">-</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Verdict */}
      <div className={`${v.bg} rounded-lg p-3`}>
        <p className={`text-sm ${v.text}`}>
          <strong>Verdict:</strong> {verdictReason}
        </p>
      </div>
    </div>
  );
}

export default function OptionsTab() {
  return (
    <div className="space-y-6">
      {/* Options Legend */}
      <section className="bg-[#1e1e1e] rounded-xl p-4">
        <div className="flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3fb950]"></div>
            <span className="text-[#6e7681]">Recommended</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f0883e]"></div>
            <span className="text-[#6e7681]">Possible (with caveats)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f85149]"></div>
            <span className="text-[#6e7681]">Not Recommended</span>
          </div>
        </div>
      </section>

      {/* Option 1: WebContainers */}
      <OptionCard
        title="StackBlitz WebContainers"
        icon={Box}
        iconColor="#a78bfa"
        description="Run Node.js/Vite entirely in the browser via WebAssembly"
        howItWorks={[
          "WebContainers boot a micro-OS in the browser using WebAssembly",
          "Virtual file system stores files in memory, supports fs.watch()",
          "Node.js runtime runs entirely client-side - no server needed",
          "Vite HMR works because it's running IN the browser",
          "Files sync to/from Fly.io volumes via API calls",
        ]}
        pros={[
          "True HMR experience - identical to dev mode",
          "No server resources for file watching",
          "Secure sandbox - runs in browser isolation",
          "Has built-in fs.watch() API for file changes",
          "Used by major projects (SvelteKit tutorials)",
        ]}
        cons={[
          "Requires Cross-Origin-Isolation headers (COOP/COEP)",
          "Memory-heavy - browser stores entire environment",
          "Beta support on Firefox/Safari, full only on Chrome",
          "Native C++ modules need WASM compilation",
          "Complex sync between browser memory and Fly volumes",
          "Overkill if we just need status updates (not full dev env)",
        ]}
        verdict="possible"
        verdictReason="Interesting for a full in-browser IDE experience, but overkill for status updates. The complexity of maintaining file sync between WebContainers memory and Fly volumes adds significant overhead. Better suited for educational/tutorial platforms."
        complexity="Very High"
        securityRisk="Low"
        scalability="Limited"
      />

      {/* Option 2: Vite in Production */}
      <OptionCard
        title="Vite Dev Server in Production"
        icon={Zap}
        iconColor="#f0883e"
        description="Run Vite's development server on Fly.io instead of a static build"
        howItWorks={[
          "Deploy Vite in dev mode (vite instead of vite build)",
          "Vite's built-in HMR continues to work in production",
          "File changes trigger the same hot reload as local dev",
          "Users connect to Vite dev server instead of static files",
        ]}
        pros={[
          "Exact same experience as development",
          "No additional code needed - just deploy differently",
          "Full React Fast Refresh support",
        ]}
        cons={[
          "SECURITY RISK: CVE-2025-30208 allows arbitrary file read",
          "Dev server exposes internal APIs not meant for public",
          "Higher resource usage (memory, CPU) than static files",
          "No production optimizations (minification, tree-shaking)",
          "Vite team explicitly states 'not for production'",
          "Any website can make requests and read responses (GHSA-vg6x-rcgg-rjx6)",
        ]}
        verdict="not-recommended"
        verdictReason="DO NOT DO THIS. The Vite dev server has active security vulnerabilities and was never designed for production use. The January 2025 CVE-2025-30208 allows attackers to read arbitrary files. This is a hard no."
        complexity="Low"
        securityRisk="High"
        scalability="Limited"
      />

      {/* Option 3: File Watch + WebSocket/SSE */}
      <OptionCard
        title="Chokidar + Server-Sent Events (SSE)"
        icon={Radio}
        iconColor="#3fb950"
        description="Watch files on server with chokidar, push updates to browser via SSE"
        howItWorks={[
          "Chokidar (v5, stable) watches agent card files on Fly volume",
          "When a file changes, server reads the new content",
          "Server pushes update to connected clients via SSE stream",
          "Frontend receives event and updates React state",
          "React re-renders the relevant component with new data",
        ]}
        pros={[
          "SSE simpler than WebSocket for one-way server→client",
          "Built-in browser reconnection with EventSource API",
          "Chokidar v5 is battle-tested (30M+ repos use it)",
          "Works with HTTP/2 multiplexing (no connection limits)",
          "Lower server resources than running Vite",
          "Can filter to only watch relevant files",
        ]}
        cons={[
          "Custom implementation needed",
          "Chokidar uses CPU for file watching (can be tuned)",
          "Need to handle connection drops gracefully",
          "SSE is one-way only (ok for this use case)",
          "Need separate solution for persisting state",
        ]}
        verdict="recommended"
        verdictReason="Best balance of simplicity, security, and effectiveness. SSE is simpler than WebSocket for this one-way update pattern. Chokidar is mature and efficient. This approach recreates the instant feedback loop without HMR's complexity."
        complexity="Medium"
        securityRisk="Low"
        scalability="Good"
      />

      {/* Option 4: Database-Only */}
      <OptionCard
        title="Database-Only (Supabase Realtime)"
        icon={Database}
        iconColor="#58a6ff"
        description="Agents write status to database; frontend uses realtime subscriptions"
        howItWorks={[
          "Agents write status updates to Supabase/Postgres table",
          "Supabase Realtime broadcasts changes via PostgreSQL logical replication",
          "Frontend subscribes to table changes with Supabase client",
          "Updates trigger React state changes automatically",
          "No file watching needed - database is source of truth",
        ]}
        pros={[
          "No file system complexity - pure database",
          "Built-in with Supabase (already in our stack)",
          "Persistence included - state survives restarts",
          "Works across multiple Fly machines (shared DB)",
          "Row-level security for multi-tenant isolation",
        ]}
        cons={[
          "100 channel limit, 200 users per channel (default)",
          "Single-threaded change processing (can bottleneck)",
          "No guarantee of message delivery (per Supabase docs)",
          "Subscriptions can be lost when tab loses focus",
          "Agents must write to DB instead of files (refactoring)",
          "Each user subscription checks RLS (DB load)",
        ]}
        verdict="possible"
        verdictReason="Good alternative that sidesteps file watching entirely. The scaling limits (100 channels, 200 users/channel) are fine for early stage but would need architecture changes at scale. Consider as backup or complement to SSE approach."
        complexity="Low"
        securityRisk="Low"
        scalability="Moderate"
      />

      {/* Option 5: Module Federation */}
      <OptionCard
        title="Module Federation"
        icon={Layers}
        iconColor="#6e7681"
        description="Load remote React modules dynamically at runtime"
        howItWorks={[
          "Host app loads remote modules via Module Federation",
          "Remote modules can be updated independently",
          "loadRemote() fetches updated code from server",
          "Theoretically could hot-swap components in production",
        ]}
        pros={[
          "Designed for micro-frontends",
          "MFv2 has standalone runtime (no build tool dependency)",
          "Can swap modules without full page reload",
        ]}
        cons={[
          "Multiple production bugs reported in 2025",
          "CSS loading issues in production (styles missing)",
          "Manifest loading issues with loadRemote()",
          "Complex configuration and debugging",
          "Not designed for real-time file-driven updates",
          "Requires significant architecture changes",
        ]}
        verdict="not-recommended"
        verdictReason="Module Federation is for micro-frontends, not real-time file updates. The 2025 production issues (CSS loading, manifest resolution) make it risky. It solves a different problem than what we need."
        complexity="Very High"
        securityRisk="Medium"
        scalability="Good"
      />

      {/* Option 6: Turbopack */}
      <OptionCard
        title="Turbopack"
        icon={Globe}
        iconColor="#6e7681"
        description="Next.js's new bundler - now default in Next.js 16"
        howItWorks={[
          "Turbopack replaces Webpack as Next.js bundler",
          "2-5x faster production builds",
          "File system caching for dev restarts",
          "Fast Refresh 10x faster in development",
        ]}
        pros={[
          "Now default in Next.js 16 (December 2025)",
          "Battle-tested (vercel.com, v0.app, nextjs.org)",
          "Faster builds mean faster deploy cycles",
          "Stable file system caching",
        ]}
        cons={[
          "Turbopack is for BUILD speed, not live reload",
          "Production builds are still static files",
          "No built-in production file watching",
          "Doesn't solve our core problem",
        ]}
        verdict="not-recommended"
        verdictReason="Turbopack is excellent but solves a different problem (build speed). It doesn't provide production live reload. We should use it for faster builds, but it won't help with real-time updates."
        complexity="Low"
        securityRisk="Low"
        scalability="Good"
      />
    </div>
  );
}
