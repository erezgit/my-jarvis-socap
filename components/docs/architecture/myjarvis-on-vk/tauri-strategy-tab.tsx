"use client";

import {
  Check,
  X,
  Layers,
  Database,
  FolderOpen,
  Terminal,
  Shield,
  Zap,
  ArrowRight,
  Package,
  Settings,
  GitMerge,
} from "lucide-react";

// The original assumption about deviations
const originalAssumptions = [
  {
    area: "Authentication",
    assumption: "Desktop needs different auth flow",
    reality: "Supabase auth works for both. Desktop users still authenticate through Supabase. Same flow, same code.",
    deviation: false,
    color: "#3fb950",
  },
  {
    area: "Database",
    assumption: "Desktop needs local database",
    reality: "Supabase only holds user metadata and settings. Same for both platforms. No local DB needed.",
    deviation: false,
    color: "#3fb950",
  },
  {
    area: "File System",
    assumption: "Completely different storage approach",
    reality: "Just a config/env var difference. Web uses Fly volumes, Desktop uses local filesystem.",
    deviation: true,
    color: "#f0883e",
  },
  {
    area: "Terminal/Agent",
    assumption: "Different agent architecture",
    reality: "Web connects to remote container running Claude Code. Desktop spawns local Claude Code process.",
    deviation: true,
    color: "#f0883e",
  },
];

// The two real deviations
const realDeviations = [
  {
    name: "File System Path",
    description: "Where user workspaces and files are stored",
    webBehavior: "Fly.io persistent volumes mounted at /data/workspaces/{user_id}",
    desktopBehavior: "Local filesystem at ~/jarvis-workspaces or user-configured path",
    implementation: "Environment variable: WORKSPACE_ROOT",
    effort: "Trivial - just read from config",
    icon: FolderOpen,
    color: "#58a6ff",
  },
  {
    name: "Terminal Connection",
    description: "How the app connects to Claude Code",
    webBehavior: "WebSocket connection to remote container on Fly.io running Claude Code server",
    desktopBehavior: "Spawn local Claude Code process and communicate via IPC/stdio",
    implementation: "TerminalAdapter interface with RemoteTerminal and LocalTerminal implementations",
    effort: "Medium - need to implement local process spawning",
    icon: Terminal,
    color: "#a78bfa",
  },
];

// Architecture layers
const architectureLayers = [
  { layer: "React Frontend", shared: "100%", note: "Exact same components, no changes needed" },
  { layer: "Express Backend", shared: "100%", note: "Same API routes, same business logic" },
  { layer: "Supabase Auth", shared: "100%", note: "Same auth flow, same user management" },
  { layer: "Supabase DB", shared: "100%", note: "Same user metadata, same settings storage" },
  { layer: "File System Adapter", shared: "Config-driven", note: "Switch via WORKSPACE_ROOT env var" },
  { layer: "Terminal Adapter", shared: "Interface-driven", note: "2 implementations, 1 interface" },
];

// Key strategic points
const strategyPoints = [
  {
    title: "NOT a Fork",
    description: "Single codebase serves both platforms",
    icon: GitMerge,
    color: "#3fb950",
  },
  {
    title: "Environment Flag",
    description: "MODE=web or MODE=desktop determines behavior",
    icon: Settings,
    color: "#58a6ff",
  },
  {
    title: "Minimal Abstraction",
    description: "Only 2 adapters needed, everything else shared",
    icon: Layers,
    color: "#a78bfa",
  },
  {
    title: "Ship Both Day One",
    description: "Can release web and desktop versions simultaneously",
    icon: Package,
    color: "#f0883e",
  },
];

export default function TauriStrategyTab() {
  return (
    <div className="space-y-6">
      {/* Key Insight Banner */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <Zap className="w-6 h-6 text-[#3fb950] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-[#e6edf3] font-semibold mb-2">Key Insight: Deviations Are Minimal</h3>
            <p className="text-[#6e7681] text-sm">
              After analysis, the differences between SaaS (web) and Desktop (Tauri) are surprisingly small.
              Auth and database work identically. Only file paths and terminal connections differ.
            </p>
          </div>
        </div>
      </section>

      {/* Original Assumptions vs Reality */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#58a6ff]" />
          Assumptions vs Reality
        </h2>
        <div className="space-y-3">
          {originalAssumptions.map((item) => (
            <div key={item.area} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#e6edf3] font-medium">{item.area}</h3>
                <span
                  className="text-xs px-2 py-1 rounded font-medium flex items-center gap-1"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.deviation ? (
                    <>
                      <X className="w-3 h-3" />
                      DEVIATION
                    </>
                  ) : (
                    <>
                      <Check className="w-3 h-3" />
                      NO DEVIATION
                    </>
                  )}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#6e7681] mb-1">Original Assumption</p>
                  <p className="text-[#f85149]">{item.assumption}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6e7681] mb-1">Reality</p>
                  <p className="text-[#3fb950]">{item.reality}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Only Two Deviations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#f0883e]" />
          The Only Two Real Deviations
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {realDeviations.map((deviation) => {
            const Icon = deviation.icon;
            return (
              <div key={deviation.name} className="bg-[#252525] rounded-lg p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${deviation.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: deviation.color }} />
                  </div>
                  <div>
                    <h3 className="text-[#e6edf3] font-medium">{deviation.name}</h3>
                    <p className="text-xs text-[#6e7681]">{deviation.description}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#58a6ff] font-medium mb-1">Web (SaaS)</p>
                    <p className="text-xs text-[#6e7681] bg-[#1a1a1a] p-2 rounded">{deviation.webBehavior}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#a78bfa] font-medium mb-1">Desktop (Tauri)</p>
                    <p className="text-xs text-[#6e7681] bg-[#1a1a1a] p-2 rounded">{deviation.desktopBehavior}</p>
                  </div>
                  <div className="pt-2 border-t border-[#333]">
                    <p className="text-xs text-[#3fb950] font-medium mb-1">Implementation</p>
                    <p className="text-xs text-[#e6edf3]">{deviation.implementation}</p>
                    <p className="text-xs text-[#6e7681] mt-1">Effort: {deviation.effort}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Strategy Points */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#3fb950]" />
          Simplified Strategy
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {strategyPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="bg-[#252525] rounded-lg p-4 text-center"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${point.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: point.color }} />
                </div>
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{point.title}</h3>
                <p className="text-xs text-[#6e7681]">{point.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#a78bfa]" />
          Unified Architecture
        </h2>

        {/* Visual Architecture */}
        <div className="bg-[#252525] rounded-lg p-6 mb-6">
          <div className="text-center mb-6">
            <span className="text-sm font-medium text-[#e6edf3] bg-[#3fb950]/20 px-4 py-2 rounded-lg">
              Same Codebase
            </span>
          </div>

          <div className="space-y-3">
            {/* Shared Layers */}
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-3 text-center border border-[#3fb950]/30">
                <span className="text-sm text-[#3fb950]">React Frontend (100% shared)</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-3 text-center border border-[#3fb950]/30">
                <span className="text-sm text-[#3fb950]">Express Backend (100% shared)</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-3 text-center border border-[#3fb950]/30">
                <span className="text-sm text-[#3fb950]">Supabase Auth (100% shared)</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-3 text-center border border-[#3fb950]/30">
                <span className="text-sm text-[#3fb950]">Supabase DB for user metadata (100% shared)</span>
              </div>
            </div>

            {/* Adapters Section */}
            <div className="pt-4 mt-4 border-t border-[#333]">
              <div className="text-center mb-3">
                <span className="text-xs text-[#6e7681]">Config-Driven Adapters</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#58a6ff]/10 rounded-lg p-3 border border-[#58a6ff]/30">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FolderOpen className="w-4 h-4 text-[#58a6ff]" />
                    <span className="text-sm text-[#58a6ff]">FileSystemAdapter</span>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <div className="flex-1 bg-[#1a1a1a] rounded p-2 text-center">
                      <span className="text-[#f0883e]">FLY_VOLUME_PATH</span>
                    </div>
                    <span className="text-[#6e7681] self-center">or</span>
                    <div className="flex-1 bg-[#1a1a1a] rounded p-2 text-center">
                      <span className="text-[#a78bfa]">LOCAL_PATH</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#a78bfa]/10 rounded-lg p-3 border border-[#a78bfa]/30">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Terminal className="w-4 h-4 text-[#a78bfa]" />
                    <span className="text-sm text-[#a78bfa]">TerminalAdapter</span>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <div className="flex-1 bg-[#1a1a1a] rounded p-2 text-center">
                      <span className="text-[#f0883e]">RemoteContainer</span>
                    </div>
                    <span className="text-[#6e7681] self-center">or</span>
                    <div className="flex-1 bg-[#1a1a1a] rounded p-2 text-center">
                      <span className="text-[#a78bfa]">LocalProcess</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#6e7681] border-b border-[#333]">
                <th className="py-2 pr-4">Layer</th>
                <th className="py-2 px-4">Code Sharing</th>
                <th className="py-2 pl-4">Notes</th>
              </tr>
            </thead>
            <tbody>
              {architectureLayers.map((row) => (
                <tr key={row.layer} className="border-b border-[#252525]">
                  <td className="py-2 pr-4 text-[#e6edf3]">{row.layer}</td>
                  <td className="py-2 px-4">
                    <span className={row.shared === "100%" ? "text-[#3fb950]" : "text-[#58a6ff]"}>
                      {row.shared}
                    </span>
                  </td>
                  <td className="py-2 pl-4 text-[#6e7681] text-xs">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Implementation Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-[#f0883e]" />
          Implementation Path
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 text-[#3fb950] flex items-center justify-center text-sm font-bold">1</div>
            <div className="flex-1 bg-[#252525] rounded-lg p-3">
              <p className="text-sm text-[#e6edf3]">Build web version normally (already in progress)</p>
              <p className="text-xs text-[#6e7681]">Express backend + React frontend + Supabase</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-sm font-bold">2</div>
            <div className="flex-1 bg-[#252525] rounded-lg p-3">
              <p className="text-sm text-[#e6edf3]">Add FileSystemAdapter with environment-based path</p>
              <p className="text-xs text-[#6e7681]">Read WORKSPACE_ROOT from env, use for all file operations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 text-[#a78bfa] flex items-center justify-center text-sm font-bold">3</div>
            <div className="flex-1 bg-[#252525] rounded-lg p-3">
              <p className="text-sm text-[#e6edf3]">Add TerminalAdapter with LocalTerminal implementation</p>
              <p className="text-xs text-[#6e7681]">Spawn local Claude Code process instead of connecting to remote</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 text-[#f0883e] flex items-center justify-center text-sm font-bold">4</div>
            <div className="flex-1 bg-[#252525] rounded-lg p-3">
              <p className="text-sm text-[#e6edf3]">Wrap in Tauri for desktop distribution</p>
              <p className="text-xs text-[#6e7681]">Set MODE=desktop, WORKSPACE_ROOT=local path, ship it</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Takeaway */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-[#e6edf3] mb-3">Key Takeaway</h3>
          <p className="text-[#6e7681] mb-4">
            We don&apos;t need separate codebases, forked repos, or complex abstraction layers.
            Two simple adapters + environment configuration = both platforms from day one.
          </p>
          <div className="inline-flex gap-4 text-sm">
            <div className="bg-[#252525] rounded-lg px-4 py-2">
              <span className="text-[#3fb950]">4 layers</span>
              <span className="text-[#6e7681]"> fully shared</span>
            </div>
            <div className="bg-[#252525] rounded-lg px-4 py-2">
              <span className="text-[#58a6ff]">2 adapters</span>
              <span className="text-[#6e7681]"> for platform differences</span>
            </div>
            <div className="bg-[#252525] rounded-lg px-4 py-2">
              <span className="text-[#f0883e]">1 codebase</span>
              <span className="text-[#6e7681]"> for everything</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
