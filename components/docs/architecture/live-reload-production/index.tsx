"use client";

import { useState } from "react";
import {
  Layers,
  ListChecks,
  Target,
  Radio,
} from "lucide-react";

import OverviewTab from "./overview-tab";
import OptionsTab from "./options-tab";
import RecommendationTab from "./recommendation-tab";

type ViewId = "overview" | "options" | "recommendation";

export default function LiveReloadProduction() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Layers },
    { id: "options" as ViewId, label: "Options Analysis", icon: ListChecks },
    { id: "recommendation" as ViewId, label: "Recommendation", icon: Target },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview":
        return <OverviewTab />;
      case "options":
        return <OptionsTab />;
      case "recommendation":
        return <RecommendationTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Production Live Reload Architecture</h1>
              <p className="text-sm text-[#6e7681]">How to achieve instant updates when agents write files in production</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Chokidar + SSE + Supabase
          </div>
        </div>

        {/* Core Problem Banner */}
        <div className="bg-[#f85149]/10 rounded-xl p-4 text-center border border-[#f85149]/30">
          <p className="text-lg text-[#f85149] italic font-medium">
            &quot;Vite HMR works in dev. How do we get the same instant updates in production?&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {renderTab()}

        {/* Research Sources */}
        <section className="bg-[#1e1e1e] rounded-xl p-4 text-xs text-[#6e7681]">
          <h3 className="font-medium text-[#e6edf3] mb-2">Research Sources (January 2026)</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong className="text-[#58a6ff]">WebContainers:</strong>
              <ul className="ml-4 list-disc">
                <li><a href="https://webcontainers.io/guides/introduction" className="hover:text-[#58a6ff]">WebContainers Introduction</a></li>
                <li><a href="https://webcontainers.io/guides/working-with-the-file-system" className="hover:text-[#58a6ff]">WebContainers File System API</a></li>
              </ul>
            </div>
            <div>
              <strong className="text-[#58a6ff]">Vite Security:</strong>
              <ul className="ml-4 list-disc">
                <li><a href="https://blog.certcube.com/vite-development-server-file-read-cve-2025-30208/" className="hover:text-[#58a6ff]">CVE-2025-30208 Analysis</a></li>
                <li><a href="https://github.com/vitejs/vite/security" className="hover:text-[#58a6ff]">Vite Security Overview</a></li>
              </ul>
            </div>
            <div>
              <strong className="text-[#58a6ff]">File Watching & SSE:</strong>
              <ul className="ml-4 list-disc">
                <li><a href="https://github.com/paulmillr/chokidar" className="hover:text-[#58a6ff]">Chokidar GitHub</a></li>
                <li><a href="https://ably.com/blog/websockets-vs-sse" className="hover:text-[#58a6ff]">WebSockets vs SSE Comparison</a></li>
              </ul>
            </div>
            <div>
              <strong className="text-[#58a6ff]">Supabase & Others:</strong>
              <ul className="ml-4 list-disc">
                <li><a href="https://supabase.com/docs/guides/realtime/benchmarks" className="hover:text-[#58a6ff]">Supabase Realtime Benchmarks</a></li>
                <li><a href="https://nextjs.org/blog/next-16-1" className="hover:text-[#58a6ff]">Next.js 16.1 / Turbopack</a></li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
