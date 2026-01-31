"use client";

import { AlertTriangle, CheckCircle2, XCircle, Code, FileCode, Terminal, Zap } from "lucide-react";

export default function TestingTab() {
  return (
    <div className="space-y-6">
      {/* Current Status Banner */}
      <section className="bg-[#f85149]/20 border-2 border-[#f85149] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-[#f85149]" />
          <h2 className="text-xl font-bold text-[#f85149]">HMR Broken on ALL Machines</h2>
        </div>
        <p className="text-sm text-[#e6edf3] mb-4">
          Both erezdev and yaronapp now have broken HMR (both updated to newer agent version).
          Root cause identified. Fix ready to implement.
        </p>
        <div className="bg-[#0d1117] rounded-lg p-4">
          <div className="text-sm font-medium text-[#e6edf3] mb-2">Next Steps:</div>
          <ol className="text-xs text-[#8b949e] space-y-1 list-decimal list-inside">
            <li>Apply fix to vite-proxy-handler.ts</li>
            <li>Deploy to Fly.io</li>
            <li>Delete yaronapp (Fly + Supabase)</li>
            <li>Provision new user</li>
            <li>Verify HMR works</li>
          </ol>
        </div>
      </section>

      {/* ROOT CAUSE - The Key Finding */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Root Cause Identified (9/10 Confidence)</h2>
        </div>

        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4 mb-4">
          <p className="text-[#f59e0b] font-medium text-lg mb-2">WebSocket Path Mismatch</p>
          <p className="text-sm text-[#e6edf3]">
            The proxy connects to <code className="bg-[#0d1117] px-2 py-0.5 rounded text-[#f85149]">ws://localhost:5173</code>
            but Vite's HMR WebSocket listens on <code className="bg-[#0d1117] px-2 py-0.5 rounded text-[#3fb950]">ws://localhost:5173/preview/vite-ws</code>
          </p>
        </div>

        <div className="space-y-4">
          {/* How We Found It */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-3">How We Found It</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Terminal className="w-4 h-4 text-[#6e7681] mt-0.5" />
                <div>
                  <code className="text-[#f85149]">wscat -c ws://localhost:5173</code>
                  <span className="text-[#6e7681] ml-2">→ TIMEOUT ❌</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Terminal className="w-4 h-4 text-[#6e7681] mt-0.5" />
                <div>
                  <code className="text-[#f85149]">wscat -c ws://localhost:5173/vite-ws</code>
                  <span className="text-[#6e7681] ml-2">→ TIMEOUT ❌</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Terminal className="w-4 h-4 text-[#3fb950] mt-0.5" />
                <div>
                  <code className="text-[#3fb950]">wscat -c ws://localhost:5173/preview/vite-ws</code>
                  <span className="text-[#3fb950] ml-2">→ CONNECTED ✅</span>
                </div>
              </div>
            </div>
          </div>

          {/* Why It Happens */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Why This Happens</h3>
            <div className="space-y-3 text-sm text-[#8b949e]">
              <p>
                In <code className="bg-[#0d1117] px-1 rounded">vite.config.ts</code>, we have:
              </p>
              <div className="bg-[#0d1117] p-3 rounded-lg font-mono text-xs overflow-x-auto">
                <div className="text-[#6e7681]">// When running on Fly.io:</div>
                <div><span className="text-[#f59e0b]">base</span>: <span className="text-[#a5d6ff]">'/preview/'</span>,</div>
                <div><span className="text-[#f59e0b]">hmr</span>: {"{"}</div>
                <div className="pl-4"><span className="text-[#f59e0b]">clientPort</span>: <span className="text-[#79c0ff]">443</span>,</div>
                <div className="pl-4"><span className="text-[#f59e0b]">path</span>: <span className="text-[#a5d6ff]">'/vite-ws'</span>,</div>
                <div>{"}"}</div>
              </div>
              <p>
                The <code className="bg-[#0d1117] px-1 rounded">base: '/preview/'</code> config means Vite prepends
                this path to ALL its URLs, including the HMR WebSocket. So the actual path becomes
                <code className="bg-[#0d1117] px-1 rounded">/preview/vite-ws</code>, not just <code className="bg-[#0d1117] px-1 rounded">/vite-ws</code>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE FIX */}
      <section className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">The Fix (One-Line Change)</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <FileCode className="w-4 h-4 text-[#6e7681]" />
              <code className="text-sm text-[#58a6ff]">vite-proxy-handler.ts:10</code>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <div className="bg-[#f85149]/10 p-3 rounded border-l-4 border-[#f85149]">
                <div className="text-xs text-[#f85149] mb-1">BEFORE (broken):</div>
                <code className="text-[#e6edf3]">const VITE_WS_URL = `ws://${"{"}VITE_HOST{"}"}:${"{"}VITE_PORT{"}"}`;</code>
              </div>

              <div className="bg-[#3fb950]/10 p-3 rounded border-l-4 border-[#3fb950]">
                <div className="text-xs text-[#3fb950] mb-1">AFTER (fixed):</div>
                <code className="text-[#e6edf3]">const VITE_WS_URL = `ws://${"{"}VITE_HOST{"}"}:${"{"}VITE_PORT{"}"}/preview/vite-ws`;</code>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-2">File Location</h3>
            <code className="text-xs text-[#58a6ff] bg-[#0d1117] px-2 py-1 rounded block">
              my-jarvis-agent/lib/claude-webui-server/vite/vite-proxy-handler.ts
            </code>
          </div>
        </div>
      </section>

      {/* What We Ruled Out */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-5 h-5 text-[#6e7681]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What We Ruled Out</h2>
        </div>

        <div className="space-y-3">
          {[
            { item: "Vite version difference", result: "Both machines have Vite 6.4.1" },
            { item: "vite.config.ts difference", result: "Identical on both machines" },
            { item: "vite-proxy-handler.ts difference", result: "Identical on both machines" },
            { item: "Environment variables", result: "Both have NODE_ENV=development, DISABLE_AUTH=true" },
            { item: "Vite 6.x token authentication", result: "Server-side connections don't need tokens" },
            { item: "my-jarvis-app content", result: "Copied entire 34MB folder - still broken" },
            { item: "Binary vs text message handling", result: "Fixed earlier (isBinary check), not the issue now" },
          ].map((check, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-[#e6edf3]">{check.item}:</span>
                <span className="text-[#6e7681] ml-2">{check.result}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Investigation Timeline */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Terminal className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Investigation Timeline</h2>
        </div>

        <div className="space-y-3 text-sm">
          {[
            { version: "v2.0.12", desc: "Working baseline (erezdev)", status: "works" },
            { version: "v2.0.13", desc: "Added template + vite-proxy changes - BROKE HMR", status: "broke" },
            { version: "v2.0.14", desc: "Fix Vite startup for new users", status: "neutral" },
            { version: "v2.0.17", desc: "Fix WebSocket URL (partial)", status: "partial" },
            { version: "v2.0.18", desc: "Yaron provisioned with broken HMR", status: "broke" },
            { version: "v2.0.19-23", desc: "Various investigation attempts, reverts didn't help", status: "neutral" },
            { version: "NOW", desc: "Root cause found: WebSocket path mismatch", status: "found" },
          ].map((entry, i) => (
            <div key={i} className="flex items-center gap-4">
              <code className={`text-xs font-mono px-2 py-0.5 rounded ${
                entry.status === "works" ? "bg-[#3fb950]/20 text-[#3fb950]" :
                entry.status === "broke" ? "bg-[#f85149]/20 text-[#f85149]" :
                entry.status === "found" ? "bg-[#f59e0b]/20 text-[#f59e0b]" :
                entry.status === "partial" ? "bg-[#58a6ff]/20 text-[#58a6ff]" :
                "bg-[#333] text-[#6e7681]"
              }`}>
                {entry.version}
              </code>
              <span className="text-[#8b949e]">{entry.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Next Step */}
      <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#58a6ff]">Next Step</h2>
        </div>
        <div className="space-y-3 text-sm text-[#e6edf3]">
          <p>1. Apply the one-line fix to <code className="bg-[#0d1117] px-1 rounded">vite-proxy-handler.ts</code></p>
          <p>2. Deploy new version to Fly.io</p>
          <p>3. Test on yaronapp - HMR should now work</p>
          <p>4. All newly provisioned users will get working HMR</p>
        </div>
      </section>
    </div>
  );
}
