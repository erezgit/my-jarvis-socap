"use client";

import {
  AlertTriangle,
  Monitor,
  Server,
  RefreshCw,
  Cloud,
  Eye,
  ArrowRight,
  Zap,
  Target,
} from "lucide-react";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Problem Statement */}
      <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#f85149] mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-lg font-semibold text-[#f85149] mb-2">The Problem</h2>
            <p className="text-[#e6edf3] leading-relaxed">
              In development, Vite&apos;s Hot Module Replacement (HMR) instantly reflects file changes in the browser.
              When agents write to React component files, the user sees progress updates immediately.
              <strong className="text-[#f85149]"> This is the desired user experience.</strong>
            </p>
            <p className="text-[#6e7681] mt-2">
              But Vite HMR is a development-only feature. In production, there&apos;s no file watching,
              no hot reloading, and no instant updates. When we deploy to Fly.io, agents write to
              persistent volumes but users see... nothing until they manually refresh.
            </p>
          </div>
        </div>
      </section>

      {/* The Goal */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <Target className="w-6 h-6 text-[#3fb950] mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-lg font-semibold text-[#3fb950] mb-2">The Goal</h2>
            <p className="text-[#e6edf3] leading-relaxed">
              Agents write status updates to files on Fly.io volumes → Users see updates instantly in their browser.
              <strong className="text-[#3fb950]"> Same magical experience as dev mode, but in production.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Current vs Desired Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Current vs Desired State</h2>

        {/* Development Flow (Working) */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-[#3fb950] rounded-full"></div>
            <span className="text-[#3fb950] font-medium">Development (Working)</span>
          </div>
          <div className="flex items-center justify-center gap-3 p-4 bg-[#252525] rounded-lg">
            <div className="bg-[#a78bfa]/20 text-[#a78bfa] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Server className="w-4 h-4" />
              Agent writes file
            </div>
            <ArrowRight className="w-4 h-4 text-[#3fb950]" />
            <div className="bg-[#f0883e]/20 text-[#f0883e] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Vite HMR detects
            </div>
            <ArrowRight className="w-4 h-4 text-[#3fb950]" />
            <div className="bg-[#58a6ff]/20 text-[#58a6ff] px-3 py-2 rounded text-sm flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Component hot-swaps
            </div>
            <ArrowRight className="w-4 h-4 text-[#3fb950]" />
            <div className="bg-[#3fb950]/20 text-[#3fb950] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Eye className="w-4 h-4" />
              User sees update
            </div>
          </div>
        </div>

        {/* Production Flow (Broken) */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-[#f85149] rounded-full"></div>
            <span className="text-[#f85149] font-medium">Production (Broken)</span>
          </div>
          <div className="flex items-center justify-center gap-3 p-4 bg-[#252525] rounded-lg">
            <div className="bg-[#a78bfa]/20 text-[#a78bfa] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Server className="w-4 h-4" />
              Agent writes file
            </div>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <div className="bg-[#6e7681]/20 text-[#6e7681] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              File on Fly volume
            </div>
            <ArrowRight className="w-4 h-4 text-[#f85149]" />
            <div className="bg-[#f85149]/20 text-[#f85149] px-3 py-2 rounded text-sm line-through flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              No hot reload
            </div>
            <ArrowRight className="w-4 h-4 text-[#f85149]" />
            <div className="bg-[#f85149]/20 text-[#f85149] px-3 py-2 rounded text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Manual refresh
            </div>
          </div>
        </div>

        {/* Desired Production Flow */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-[#58a6ff] rounded-full"></div>
            <span className="text-[#58a6ff] font-medium">Desired Production Flow</span>
          </div>
          <div className="flex items-center justify-center gap-3 p-4 bg-[#252525] rounded-lg">
            <div className="bg-[#a78bfa]/20 text-[#a78bfa] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Server className="w-4 h-4" />
              Agent writes file
            </div>
            <ArrowRight className="w-4 h-4 text-[#58a6ff]" />
            <div className="bg-[#f0883e]/20 text-[#f0883e] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Zap className="w-4 h-4" />
              ??? detects change
            </div>
            <ArrowRight className="w-4 h-4 text-[#58a6ff]" />
            <div className="bg-[#58a6ff]/20 text-[#58a6ff] px-3 py-2 rounded text-sm flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              ??? notifies browser
            </div>
            <ArrowRight className="w-4 h-4 text-[#58a6ff]" />
            <div className="bg-[#3fb950]/20 text-[#3fb950] px-3 py-2 rounded text-sm flex items-center gap-2">
              <Eye className="w-4 h-4" />
              User sees update
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Executive Summary</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Recommended Approach</h3>
            <p className="text-sm text-[#e6edf3]">
              <strong>Hybrid: Chokidar + SSE + Database</strong>
            </p>
            <p className="text-xs text-[#6e7681] mt-1">
              File watching on server, Server-Sent Events to browser,
              with database as backup for reliability and persistence.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#f85149] font-medium mb-2">Options Evaluated</h3>
            <ul className="text-sm text-[#6e7681] space-y-1">
              <li>• WebContainers - Promising but complex</li>
              <li>• Vite in Production - Not recommended (security)</li>
              <li>• File Watch + WebSocket - Good option</li>
              <li>• Database-Only - Alternative approach</li>
              <li>• Module Federation - Not suitable</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key Insight */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
        <p className="text-[#a78bfa] italic">
          &quot;The magic of Vite HMR isn&apos;t the hot module replacement itself -
          it&apos;s the instant feedback loop. We can recreate that feedback loop
          in production without actual HMR.&quot;
        </p>
      </section>
    </div>
  );
}
