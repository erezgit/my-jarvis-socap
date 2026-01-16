"use client";

import {
  Radio,
  AlertTriangle,
  Target,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Server,
  Zap,
  Eye,
  Box,
  Database,
  Layers,
  Globe,
  Shield,
  ExternalLink,
  Code,
  Terminal,
  RefreshCw,
  FileCode,
  Clock,
  Users,
} from "lucide-react";

// ============================================================
// PRODUCTION LIVE RELOAD ARCHITECTURE - DEEP RESEARCH DOCUMENT
// ============================================================
// Research conducted: January 2026 (Updated January 17, 2026)
// Total web searches: 30+
// Topics covered: WebContainers, Bolt.new, Lovable, Base44,
//   Sandpack, esbuild-wasm, chokidar, SSE, Supabase Realtime,
//   Turbopack, security analysis
// KEY FINDING: Bolt.new uses WebContainers (browser-side)
//   Lovable uses Fly.io Firecracker MicroVMs (server-side)
//   TWO DIFFERENT APPROACHES - both achieve instant preview
// ============================================================

export default function LiveReloadProduction() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">
                Production Live Reload Architecture
              </h1>
              <p className="text-sm text-[#6e7681]">
                Deep research on achieving instant updates when agents write files in production
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            January 2026 Research
          </div>
        </div>

        {/* ==================== SECTION 1: THE PROBLEM ==================== */}
        <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-[#f85149] mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-[#f85149] mb-3">The Problem</h2>
              <p className="text-[#e6edf3] leading-relaxed mb-3">
                In development, Vite&apos;s Hot Module Replacement (HMR) instantly reflects file changes.
                When agents write to React components, users see progress updates immediately.
                <strong className="text-[#f85149]"> This is the desired experience.</strong>
              </p>
              <p className="text-[#6e7681]">
                But Vite HMR is development-only. In production on Fly.io, agents write to persistent
                volumes but users see nothing until they manually refresh. We need to recreate that
                instant feedback loop without running Vite in production.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 2: ALL OPTIONS ANALYSIS ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <Target className="w-5 h-5 text-[#58a6ff]" />
            All Options Analyzed
          </h2>

          {/* Legend */}
          <div className="bg-[#1e1e1e] rounded-lg p-3 flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
              <span className="text-[#6e7681]">Recommended</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f0883e]" />
              <span className="text-[#6e7681]">Possible (with caveats)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f85149]" />
              <span className="text-[#6e7681]">Not Recommended</span>
            </div>
          </div>

          {/* Option Grid */}
          <div className="grid gap-4">
            {/* OPTION 1: Chokidar + SSE - RECOMMENDED */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#3fb950]/20">
                    <Radio className="w-5 h-5 text-[#3fb950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">Chokidar + Server-Sent Events (SSE)</h3>
                    <p className="text-sm text-[#6e7681]">Watch files on server, push updates via SSE</p>
                  </div>
                </div>
                <span className="text-[#3fb950] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  RECOMMENDED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ SSE simpler than WebSocket for one-way updates</li>
                    <li>+ Built-in browser reconnection (EventSource API)</li>
                    <li>+ Chokidar v5 battle-tested (VS Code, webpack, gulp)</li>
                    <li>+ Works with HTTP/2 multiplexing</li>
                    <li>+ Near-identical performance to WebSockets</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- Custom implementation needed</li>
                    <li>- 6 concurrent SSE connections per browser limit</li>
                    <li>- Need to handle connection drops</li>
                    <li>- One machine per volume (Fly.io constraint)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#3fb950]">
                <strong>Verdict:</strong> Best balance of simplicity, security, and effectiveness.
                SSE + chokidar recreates the instant feedback loop with ~200ms latency (matching dev HMR).
              </div>
            </div>

            {/* OPTION 2: Supabase Realtime - POSSIBLE */}
            <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#58a6ff]/20">
                    <Database className="w-5 h-5 text-[#58a6ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">Database-Only (Supabase Realtime)</h3>
                    <p className="text-sm text-[#6e7681]">Agents write to DB; frontend subscribes to changes</p>
                  </div>
                </div>
                <span className="text-[#f0883e] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  POSSIBLE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ No file system complexity</li>
                    <li>+ Built-in persistence, works across machines</li>
                    <li>+ Row-level security for multi-tenant</li>
                    <li>+ Already in our stack (Supabase)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- 100 channels, 200 users/channel default limits</li>
                    <li>- No guaranteed message delivery (per docs)</li>
                    <li>- Agents must write to DB (refactoring)</li>
                    <li>- 100 events/sec limit per tenant</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f0883e]">
                <strong>Verdict:</strong> Good alternative or complement. Limits are fine early-stage.
                Consider as backup/fallback or if multi-machine sync is needed from day one.
              </div>
            </div>

            {/* OPTION 3: WebContainers - RECOMMENDED FOR FULL PREVIEW */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#3fb950]/20">
                    <Box className="w-5 h-5 text-[#3fb950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">StackBlitz WebContainers (Bolt.new)</h3>
                    <p className="text-sm text-[#6e7681]">Run Node.js/Vite entirely in browser via WASM</p>
                  </div>
                </div>
                <span className="text-[#3fb950] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  INDUSTRY STANDARD
                </span>
              </div>

              <div className="bg-[#58a6ff]/10 rounded-lg p-3 mb-3 text-xs text-[#58a6ff]">
                <strong>🔍 January 2026 Research Update:</strong> This is how Bolt.new achieves instant React preview.
                The entire Node.js runtime runs in the browser - no remote server needed for rendering.
                <strong className="text-[#f0883e]"> Note: Lovable uses a DIFFERENT approach (server-side Fly.io sandboxes).</strong>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ <strong className="text-[#3fb950]">True HMR</strong> - identical to local dev</li>
                    <li>+ Instant boot - no server provisioning</li>
                    <li>+ Zero latency - all client-side</li>
                    <li>+ Offline capable - works without internet</li>
                    <li>+ Browser sandbox = secure by default</li>
                    <li>+ npm/pnpm cached in IndexedDB</li>
                    <li>+ <strong className="text-[#3fb950]">Proven at scale</strong> (Bolt.new, Lovable)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- Requires COOP/COEP headers for SharedArrayBuffer</li>
                    <li>- Must serve over HTTPS in production</li>
                    <li>- Memory-heavy in browser (~500MB+)</li>
                    <li>- Best support in Chrome, beta in Firefox/Safari</li>
                    <li>- Need sync mechanism: browser ↔ persistent storage</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#3fb950]">
                <strong>How It Works:</strong> AI generates code → WebContainer receives files →
                Vite detects changes → HMR updates iframe preview. All in the browser.
                This is the exact architecture powering $40M ARR Bolt.new.
              </div>
            </div>

            {/* OPTION 4: Sandpack - POSSIBLE */}
            <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#58a6ff]/20">
                    <Code className="w-5 h-5 text-[#58a6ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">CodeSandbox Sandpack</h3>
                    <p className="text-sm text-[#6e7681]">In-browser bundler with iframe isolation</p>
                  </div>
                </div>
                <span className="text-[#f0883e] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  POSSIBLE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ Self-hostable bundler</li>
                    <li>+ Iframe isolation (cookie protection)</li>
                    <li>+ npm support, HMR, works offline</li>
                    <li>+ Nodebox for cross-browser Node.js</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- No native C++ modules (Prisma, etc.)</li>
                    <li>- Performance degrades with larger projects</li>
                    <li>- No local dependencies support</li>
                    <li>- Still overkill for status updates</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f0883e]">
                <strong>Verdict:</strong> Good for code playgrounds, but same &quot;overkill&quot; problem as
                WebContainers. We don&apos;t need a full bundler, just file change notifications.
              </div>
            </div>

            {/* OPTION 5: Vite in Production - NOT RECOMMENDED */}
            <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#f85149]/20">
                    <Shield className="w-5 h-5 text-[#f85149]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">Vite Dev Server in Production</h3>
                    <p className="text-sm text-[#6e7681]">Run vite instead of vite build on Fly.io</p>
                  </div>
                </div>
                <span className="text-[#f85149] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  NOT RECOMMENDED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ Exact same experience as development</li>
                    <li>+ No additional code needed</li>
                    <li>+ Full React Fast Refresh</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li className="font-semibold text-[#f85149]">- CVE-2025-30208: Arbitrary file read!</li>
                    <li>- Exposes internal APIs not meant for public</li>
                    <li>- Higher resource usage, no optimization</li>
                    <li>- Vite team: &quot;not for production&quot;</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f85149]">
                <strong>DO NOT DO THIS.</strong> CVE-2025-30208 (March 2025) allows attackers to read
                arbitrary files via @fs path traversal. Vite dev server was never designed for production.
              </div>
            </div>

            {/* OPTION 6: esbuild-wasm - NOT RECOMMENDED */}
            <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#6e7681]/20">
                    <Zap className="w-5 h-5 text-[#6e7681]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">esbuild-wasm In-Browser Bundling</h3>
                    <p className="text-sm text-[#6e7681]">Run esbuild via WebAssembly in browser</p>
                  </div>
                </div>
                <span className="text-[#f85149] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  NOT RECOMMENDED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ Runs in browser, no server needed</li>
                    <li>+ Plugin system for HTTP imports</li>
                    <li>+ Tree-shaking, code splitting</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li className="font-semibold text-[#f85149]">- 10x slower than native esbuild</li>
                    <li>- ~11MB WASM file to download</li>
                    <li>- Single-threaded (Go WASM limitation)</li>
                    <li>- Not designed for this use case</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f85149]">
                <strong>Verdict:</strong> The WASM version is an order of magnitude slower than native.
                The 11MB bundle size and single-threaded performance make it impractical.
              </div>
            </div>

            {/* OPTION 7: Turbopack - NOT RECOMMENDED */}
            <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#6e7681]/20">
                    <Globe className="w-5 h-5 text-[#6e7681]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">Turbopack (Next.js 16)</h3>
                    <p className="text-sm text-[#6e7681]">Vercel&apos;s new Rust-based bundler</p>
                  </div>
                </div>
                <span className="text-[#f85149] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  WRONG PROBLEM
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ Default in Next.js 16 (Dec 2025)</li>
                    <li>+ 10x faster Fast Refresh in dev</li>
                    <li>+ 2-5x faster production builds</li>
                    <li>+ File system caching stable</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- Solves BUILD speed, not live reload</li>
                    <li>- Production builds are still static</li>
                    <li>- No production file watching</li>
                    <li>- Doesn&apos;t solve our problem</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f85149]">
                <strong>Verdict:</strong> Turbopack is excellent for build speed, but solves a different problem.
                We should use it for faster builds, but it won&apos;t provide production live reload.
              </div>
            </div>

            {/* OPTION 8: Module Federation - NOT RECOMMENDED */}
            <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#6e7681]/20">
                    <Layers className="w-5 h-5 text-[#6e7681]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">Module Federation</h3>
                    <p className="text-sm text-[#6e7681]">Load remote modules dynamically at runtime</p>
                  </div>
                </div>
                <span className="text-[#f85149] text-xs font-bold px-2 py-1 rounded bg-[#1e1e1e]">
                  NOT RECOMMENDED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pros
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>+ Can hot-swap modules in production</li>
                    <li>+ MFv2 standalone runtime</li>
                    <li>+ Designed for micro-frontends</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#f85149] mb-2 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Cons
                  </h4>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>- Production bugs in 2025 (CSS, manifest)</li>
                    <li>- HMR doesn&apos;t work with MF (known issue)</li>
                    <li>- Complex configuration and debugging</li>
                    <li>- Significant architecture changes needed</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-3 text-sm text-[#f85149]">
                <strong>Verdict:</strong> Module Federation is for micro-frontends, not real-time file updates.
                The 2025 production issues make it risky. It solves a different problem.
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 3: FINAL RECOMMENDATION ==================== */}
        <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
          <div className="flex items-start gap-4 mb-6">
            <Target className="w-8 h-8 text-[#3fb950] mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-[#3fb950] mb-2">
                Final Recommendation: Two Proven Approaches
              </h2>
              <p className="text-[#e6edf3] leading-relaxed">
                Two proven approaches exist: <strong>WebContainers</strong> (Bolt.new - browser-side) or
                <strong>Server-side sandboxes</strong> (Lovable - Fly.io). See the Lovable Architecture doc for the server approach.
              </p>
            </div>
          </div>

          {/* Architecture Flow - WebContainers */}
          <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
            <div className="text-xs text-[#6e7681] text-center mb-3">WebContainers Architecture (Client-Side)</div>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <div className="bg-[#a78bfa]/20 rounded-lg px-3 py-2 text-center">
                <Terminal className="w-4 h-4 text-[#a78bfa] mx-auto mb-1" />
                <div className="text-xs text-[#a78bfa]">User prompt</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#f0883e]/20 rounded-lg px-3 py-2 text-center">
                <Zap className="w-4 h-4 text-[#f0883e] mx-auto mb-1" />
                <div className="text-xs text-[#f0883e]">AI generates</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#58a6ff]/20 rounded-lg px-3 py-2 text-center">
                <Box className="w-4 h-4 text-[#58a6ff] mx-auto mb-1" />
                <div className="text-xs text-[#58a6ff]">WebContainer</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2 text-center">
                <Radio className="w-4 h-4 text-[#3fb950] mx-auto mb-1" />
                <div className="text-xs text-[#3fb950]">Vite HMR</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#e6edf3]/20 rounded-lg px-3 py-2 text-center">
                <Eye className="w-4 h-4 text-[#e6edf3] mx-auto mb-1" />
                <div className="text-xs text-[#e6edf3]">iframe preview</div>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-4 text-center mb-4">
            <div className="bg-[#1e1e1e] rounded-lg p-3">
              <Clock className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
              <div className="text-lg font-bold text-[#3fb950]">&lt;100ms</div>
              <div className="text-xs text-[#6e7681]">HMR latency</div>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3">
              <Users className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
              <div className="text-lg font-bold text-[#58a6ff]">Client</div>
              <div className="text-xs text-[#6e7681]">Zero server load</div>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3">
              <Server className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
              <div className="text-lg font-bold text-[#f0883e]">Offline</div>
              <div className="text-xs text-[#6e7681]">Works without network</div>
            </div>
          </div>

          {/* Fallback Option */}
          <div className="bg-[#252525] rounded-lg p-3 text-xs">
            <strong className="text-[#f0883e]">Fallback for server-side file changes:</strong>
            <span className="text-[#6e7681] ml-2">
              If agents write to Fly volumes (not browser), use Chokidar + SSE to notify frontend,
              then sync files to WebContainer. Supabase Realtime as backup for persistence.
            </span>
          </div>
        </section>

        {/* Key Insight */}
        <section className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-[#a78bfa] italic text-lg">
            &quot;Choose your architecture based on your constraints.&quot;
          </p>
          <p className="text-sm text-[#6e7681] mt-2">
            <strong>Bolt.new:</strong> WebContainers in browser - zero server load, works offline, Chrome-optimized.<br/>
            <strong>Lovable:</strong> Fly.io MicroVMs - stronger isolation, works in all browsers, leverages existing infra.
          </p>
        </section>

        {/* ==================== SECTION 4: RESEARCH SOURCES ==================== */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-[#58a6ff]" />
            Research Sources (January 2026)
          </h2>
          <div className="grid grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="text-[#58a6ff] font-medium mb-2">WebContainers & Bolt.new</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://webcontainers.io/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    WebContainers Official Docs
                  </a>
                </li>
                <li>
                  <a href="https://blog.stackblitz.com/posts/introducing-webcontainers/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Introducing WebContainers
                  </a>
                </li>
                <li>
                  <a href="https://newsletter.posthog.com/p/from-0-to-40m-arr-inside-the-tech" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    How Bolt.new Works - PostHog
                  </a>
                </li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">CodeSandbox Sandpack</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://sandpack.codesandbox.io/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Sandpack Official Docs
                  </a>
                </li>
                <li>
                  <a href="https://codesandbox.io/blog/announcing-sandpack-2" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Sandpack 2.0 + Nodebox
                  </a>
                </li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">File Watching</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://github.com/paulmillr/chokidar" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Chokidar GitHub
                  </a>
                </li>
                <li>
                  <a href="https://man7.org/linux/man-pages/man7/inotify.7.html" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Linux inotify Manual
                  </a>
                </li>
                <li>
                  <a href="https://github.com/emcrisostomo/fswatch" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    fswatch Cross-Platform
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#58a6ff] font-medium mb-2">Vite Security</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://nvd.nist.gov/vuln/detail/CVE-2025-30208" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    CVE-2025-30208 (NVD)
                  </a>
                </li>
                <li>
                  <a href="https://github.com/advisories/GHSA-x574-m823-4x7w" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    GitHub Security Advisory
                  </a>
                </li>
                <li>
                  <a href="https://www.offsec.com/blog/cve-2025-30208/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    OffSec Analysis
                  </a>
                </li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">SSE vs WebSockets</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://ably.com/blog/websockets-vs-sse" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Ably: WebSockets vs SSE
                  </a>
                </li>
                <li>
                  <a href="https://www.timeplus.com/post/websocket-vs-sse" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Performance Comparison
                  </a>
                </li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">Turbopack & Bundlers</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://nextjs.org/blog/next-16" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Next.js 16 Release
                  </a>
                </li>
                <li>
                  <a href="https://nextjs.org/docs/app/api-reference/turbopack" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Turbopack Docs
                  </a>
                </li>
                <li>
                  <a href="https://esbuild.github.io/getting-started/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    esbuild (native vs wasm)
                  </a>
                </li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">Supabase & Fly.io</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li>
                  <a href="https://supabase.com/docs/guides/realtime" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Supabase Realtime Docs
                  </a>
                </li>
                <li>
                  <a href="https://fly.io/docs/volumes/overview/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">
                    Fly.io Volumes Overview
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-xs text-[#6e7681] pb-4">
          Research completed: January 17, 2026 | 30+ web searches | Updated: WebContainers as primary recommendation
        </div>
      </div>
    </div>
  );
}
