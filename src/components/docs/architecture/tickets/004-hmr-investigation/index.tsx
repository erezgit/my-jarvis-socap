"use client";

import { Search, AlertTriangle } from "lucide-react";

export default function Ticket004HmrInvestigation() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">
                  TICKET-004
                </span>
                <h1 className="text-2xl font-bold text-[#e6edf3]">HMR Investigation: 2.0.12 → 2.0.18</h1>
              </div>
              <p className="text-sm text-[#6e7681]">Why HMR broke and what changed between versions</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-1 rounded-full">
              Investigating
            </span>
          </div>
        </div>

        {/* Current Status - CRITICAL */}
        <div className="bg-[#f85149]/20 border-2 border-[#f85149] rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-[#f85149]" />
            <span className="text-lg font-bold text-[#f85149]">WebSocket URL Fix Deployed - HMR STILL BROKEN</span>
          </div>
          <p className="text-sm text-[#e6edf3]">
            We reverted the WebSocket URL change in 2.0.17, but Yaron (2.0.18) still has broken HMR.
            <strong className="text-[#f59e0b]"> The root cause is something else in the 2.0.13-2.0.14 changes.</strong>
          </p>
        </div>

        {/* Problem Statement */}
        <div className="bg-[#f59e0b]/10 rounded-xl p-4">
          <p className="text-lg text-[#f59e0b] font-medium">
            Erez dev (2.0.12) has working HMR. Yaron app (2.0.18) has broken HMR. WebSocket URL fix didn't help.
          </p>
        </div>

        {/* Commits Table */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Commits from 2.0.12 → 2.0.17</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left py-2 px-3 text-[#6e7681]">Version</th>
                  <th className="text-left py-2 px-3 text-[#6e7681]">Commit</th>
                  <th className="text-left py-2 px-3 text-[#6e7681]">Description</th>
                  <th className="text-left py-2 px-3 text-[#6e7681]">HMR Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#252525]">
                  <td className="py-2 px-3 text-[#e6edf3] font-mono">2.0.13</td>
                  <td className="py-2 px-3 text-[#8b949e] font-mono">05e56abd</td>
                  <td className="py-2 px-3 text-[#8b949e]">Add template + vite-proxy changes</td>
                  <td className="py-2 px-3"><span className="text-[#f85149] bg-[#f85149]/20 px-2 py-0.5 rounded">BROKE HMR</span></td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-2 px-3 text-[#e6edf3] font-mono">2.0.14</td>
                  <td className="py-2 px-3 text-[#8b949e] font-mono">d79afe32</td>
                  <td className="py-2 px-3 text-[#8b949e]">Fix Vite startup for new users</td>
                  <td className="py-2 px-3"><span className="text-[#6e7681]">None</span></td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-2 px-3 text-[#e6edf3] font-mono">-</td>
                  <td className="py-2 px-3 text-[#8b949e] font-mono">b2512aad</td>
                  <td className="py-2 px-3 text-[#8b949e]">Rebuild template from full app</td>
                  <td className="py-2 px-3"><span className="text-[#6e7681]">None</span></td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-2 px-3 text-[#e6edf3] font-mono">-</td>
                  <td className="py-2 px-3 text-[#8b949e] font-mono">c2cde9ea</td>
                  <td className="py-2 px-3 text-[#8b949e]">Opus/Sonnet auto-fallback</td>
                  <td className="py-2 px-3"><span className="text-[#6e7681]">None</span></td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-[#e6edf3] font-mono">2.0.17</td>
                  <td className="py-2 px-3 text-[#8b949e] font-mono">404df133</td>
                  <td className="py-2 px-3 text-[#8b949e]">Fix WebSocket URL (partial fix)</td>
                  <td className="py-2 px-3"><span className="text-[#3fb950] bg-[#3fb950]/20 px-2 py-0.5 rounded">Partial Fix</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* The Two Changes */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Changes in vite-proxy-handler.ts (v2.0.13)</h2>

          {/* Change 1 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">FIXED in 2.0.17</span>
              <h3 className="text-sm font-medium text-[#e6edf3]">Change 1: WebSocket URL Path</h3>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm">
              <div className="text-[#f85149]">- VITE_WS_URL = ws://localhost:5173</div>
              <div className="text-[#3fb950]">+ VITE_WS_URL = ws://localhost:5173/preview/vite-ws</div>
            </div>
            <p className="text-sm text-[#8b949e] mt-2">
              <strong className="text-[#f85149]">Why this broke HMR:</strong> Vite's internal WebSocket listens at the ROOT path,
              not at /preview/vite-ws. The hmr.path config tells the BROWSER where to connect externally,
              not the internal server path. So the proxy was connecting to nothing.
            </p>
          </div>

          {/* Change 2 */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">NOT REVERTED</span>
              <h3 className="text-sm font-medium text-[#e6edf3]">Change 2: Message Handling</h3>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <div className="text-[#6e7681] mb-2">// OLD (2.0.12):</div>
              <div className="text-[#f85149]">viteWs.on('message', (data) =&gt; {"{"}</div>
              <div className="text-[#f85149]">  clientWs.send(data);</div>
              <div className="text-[#f85149]">{"}"});</div>
              <div className="text-[#6e7681] mt-4 mb-2">// NEW (2.0.13+):</div>
              <div className="text-[#3fb950]">viteWs.on('message', (data, isBinary) =&gt; {"{"}</div>
              <div className="text-[#3fb950]">  if (isBinary) {"{"}</div>
              <div className="text-[#3fb950]">    clientWs.send(data);</div>
              <div className="text-[#3fb950]">  {"}"} else {"{"}</div>
              <div className="text-[#3fb950]">    clientWs.send(data.toString());</div>
              <div className="text-[#3fb950]">  {"}"}</div>
              <div className="text-[#3fb950]">{"}"});</div>
            </div>
            <p className="text-sm text-[#8b949e] mt-2">
              <strong className="text-[#f59e0b]">Potential issue:</strong> This change converts Buffer to string for text messages.
              The 2.0.12 version just forwarded data directly. If HMR still doesn't work after 2.0.17, this could be the cause.
            </p>
          </div>
        </section>

        {/* What We've Ruled Out */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We've Ruled Out</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-[#3fb950]">✓</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">vite-proxy-handler.ts:</strong> Code is IDENTICAL between 2.0.12 and 2.0.18 (both reverts applied)
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#3fb950]">✓</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">terminal-handler-http.ts:</strong> No changes between versions
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#3fb950]">✓</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">cli/node.ts:</strong> No changes - handler registration order identical
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#3fb950]">✓</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">my-jarvis-app content:</strong> Copied entire 34MB folder from Erez to Yaron - still broken
              </p>
            </div>
          </div>
        </section>

        {/* Remaining Suspects */}
        <section className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Remaining Suspects</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-[#f59e0b]">1.</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">Environment variables:</strong> Is FLY_APP_NAME set correctly? This controls isFlydeploy in vite.config.ts
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#f59e0b]">2.</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">Vite startup:</strong> How Vite reads config at runtime - same code, different behavior?
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#f59e0b]">3.</span>
              <p className="text-sm text-[#8b949e]">
                <strong className="text-[#e6edf3]">Fly.io machine config:</strong> Different regions, VM sizes, or network setup?
              </p>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Next Steps</h2>
          <div className="space-y-2">
            <p className="text-sm text-[#8b949e]">1. SSH to both machines, compare: <code className="bg-[#0d1117] px-1 rounded">echo $FLY_APP_NAME</code></p>
            <p className="text-sm text-[#8b949e]">2. Check Vite logs on both: <code className="bg-[#0d1117] px-1 rounded">cat /tmp/vite.log</code></p>
            <p className="text-sm text-[#8b949e]">3. Compare node_modules versions between machines</p>
            <p className="text-sm text-[#8b949e]">4. Check browser DevTools Network tab for WebSocket connection details</p>
          </div>
        </section>

        {/* File Reference */}
        <div className="text-xs text-[#6e7681] border-t border-[#333] pt-4">
          <strong>Key Files:</strong> vite-proxy-handler.ts, vite.config.ts (base &amp; hmr config), main.tsx (basename)
        </div>
      </div>
    </div>
  );
}
