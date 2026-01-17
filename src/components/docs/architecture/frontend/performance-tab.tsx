"use client";

import { HardDrive, Cpu, Radio, Timer, Zap, Clock, Layout } from "lucide-react";

const performanceOptimizations = [
  {
    category: "Caching",
    icon: HardDrive,
    color: "#3fb950",
    strategies: [
      {
        name: "TanStack Query Cache",
        description: "Server state with 5-minute staleness",
        benefit: "Reduced API calls",
      },
      {
        name: "Static Asset CDN",
        description: "Vercel Edge caching for assets",
        benefit: "< 50ms asset load",
      },
      {
        name: "Component Memoization",
        description: "React.memo for FileTree items",
        benefit: "Reduced re-renders",
      },
    ],
  },
  {
    category: "Rendering",
    icon: Cpu,
    color: "#58a6ff",
    strategies: [
      {
        name: "Virtual Scrolling",
        description: "File tree handles 10k+ files",
        benefit: "Constant memory usage",
      },
      {
        name: "Code Splitting",
        description: "Dynamic imports for PDF viewer, editors",
        benefit: "Smaller initial bundle",
      },
      {
        name: "Suspense Boundaries",
        description: "Progressive loading with fallbacks",
        benefit: "Better perceived perf",
      },
    ],
  },
  {
    category: "Streaming",
    icon: Radio,
    color: "#f0883e",
    strategies: [
      {
        name: "NDJSON Parsing",
        description: "BackendMessageProcessor for chunks",
        benefit: "Real-time AI display",
      },
      {
        name: "Incremental Rendering",
        description: "Token-by-token message display",
        benefit: "Instant feedback",
      },
      {
        name: "Voice Preloading",
        description: "Generate audio while streaming text",
        benefit: "No voice delay",
      },
    ],
  },
];

export default function PerformanceTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
          Performance Optimization Strategies
        </h2>

        <div className="space-y-6">
          {performanceOptimizations.map((opt) => {
            const Icon = opt.icon;
            return (
              <div key={opt.category} className="bg-[#1e1e1e] rounded-lg p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${opt.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: opt.color }} />
                  </div>
                  <h3 className="text-base font-medium" style={{ color: opt.color }}>
                    {opt.category}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {opt.strategies.map((strategy, i) => (
                    <div
                      key={i}
                      className="bg-[#252525] rounded-lg p-3 border-t-2"
                      style={{ borderColor: opt.color }}
                    >
                      <h4 className="text-xs font-medium text-[#e6edf3] mb-1">{strategy.name}</h4>
                      <p className="text-xs text-[#6e7681] mb-2">{strategy.description}</p>
                      <div
                        className="text-xs px-2 py-0.5 rounded inline-block"
                        style={{ backgroundColor: `${opt.color}20`, color: opt.color }}
                      >
                        {strategy.benefit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Core Web Vitals Targets</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#3fb950]">
            <Timer className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-lg font-bold text-[#3fb950]">&lt; 1.8s</div>
            <div className="text-xs text-[#6e7681]">FCP Target</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#58a6ff]">
            <Zap className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-lg font-bold text-[#58a6ff]">&lt; 2.5s</div>
            <div className="text-xs text-[#6e7681]">LCP Target</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#a78bfa]">
            <Clock className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-lg font-bold text-[#a78bfa]">&lt; 100ms</div>
            <div className="text-xs text-[#6e7681]">INP Target</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-2 border-[#f0883e]">
            <Layout className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-lg font-bold text-[#f0883e]">&lt; 0.1</div>
            <div className="text-xs text-[#6e7681]">CLS Target</div>
          </div>
        </div>
      </section>
    </div>
  );
}
