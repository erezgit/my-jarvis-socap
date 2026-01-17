"use client";

import {
  Server,
  Zap,
  FileCode,
  Eye,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  XCircle,
  Box,
  Database,
  Globe,
  Shield,
  ExternalLink,
  Code,
  Terminal,
  Clock,
  Users,
  Cpu,
  HardDrive,
  Network,
  RefreshCw,
  GitBranch,
  Layers,
  AlertTriangle,
} from "lucide-react";

// ============================================================
// LOVABLE ARCHITECTURE DEEP DIVE - SERVER-SIDE SANDBOX APPROACH
// ============================================================
// Research conducted: January 17, 2026
// Total web pages analyzed: 20+
// Topics covered: Fly.io Machines API, Firecracker MicroVMs, E2B,
//   Daytona, Beam Cloud, BAML, FastMCP, Vite HMR, AST parsing
// KEY FINDING: Lovable uses SERVER-SIDE sandboxes on Fly.io,
//   NOT browser-based WebContainers like Bolt.new
// ============================================================

export default function LovableApproach() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">
                Lovable Architecture Deep Dive
              </h1>
              <p className="text-sm text-[#6e7681]">
                Server-side sandboxes with Fly.io + Firecracker MicroVMs
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            January 17, 2026 Research
          </div>
        </div>

        {/* Key Insight Box */}
        <section className="bg-[#f0883e]/10 rounded-xl p-6 border border-[#f0883e]/30">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-[#f0883e] mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-[#f0883e] mb-3">Key Discovery: Two Different Approaches</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4">
                  <div className="text-sm font-medium text-[#58a6ff] mb-2">Bolt.new (StackBlitz)</div>
                  <ul className="text-xs text-[#6e7681] space-y-1">
                    <li>• WebContainers in browser</li>
                    <li>• Client-side Node.js via WASM</li>
                    <li>• No server for preview</li>
                    <li>• Instant, offline-capable</li>
                  </ul>
                </div>
                <div className="bg-[#a78bfa]/10 rounded-lg p-4 border border-[#a78bfa]/30">
                  <div className="text-sm font-medium text-[#a78bfa] mb-2">Lovable (This Document)</div>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• Fly.io Firecracker MicroVMs</li>
                    <li>• Server-side sandboxes</li>
                    <li>• 4,000+ instances running</li>
                    <li>• Stronger security isolation</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-[#8b949e] mt-4">
                <strong className="text-[#f0883e]">Both achieve instant preview</strong> - but through completely different architectures.
                Lovable&apos;s approach is closer to what we already have with Fly.io.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 1: LOVABLE ARCHITECTURE ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <Layers className="w-5 h-5 text-[#a78bfa]" />
            Lovable&apos;s Architecture
          </h2>

          {/* Architecture Diagram */}
          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <div className="text-xs text-[#6e7681] text-center mb-4">How Lovable Renders Preview in Real-Time</div>

            {/* Flow Diagram */}
            <div className="flex flex-col items-center gap-4">
              {/* Row 1: User to AI */}
              <div className="flex items-center gap-3">
                <div className="bg-[#58a6ff]/20 rounded-lg px-4 py-3 text-center">
                  <Users className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
                  <div className="text-xs text-[#58a6ff]">User types prompt</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#f0883e]/20 rounded-lg px-4 py-3 text-center">
                  <Zap className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
                  <div className="text-xs text-[#f0883e]">AI generates code</div>
                </div>
              </div>

              <ArrowDown className="w-4 h-4 text-[#6e7681]" />

              {/* Row 2: Browser AST */}
              <div className="bg-[#3fb950]/20 rounded-lg px-6 py-3 text-center">
                <Code className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                <div className="text-xs text-[#3fb950]">Browser parses code to AST</div>
                <div className="text-xs text-[#6e7681]">(Babel/SWC in browser)</div>
              </div>

              <ArrowDown className="w-4 h-4 text-[#6e7681]" />

              {/* Row 3: Fly.io Sandbox */}
              <div className="bg-[#a78bfa]/20 rounded-lg px-6 py-4 text-center border border-[#a78bfa]/30">
                <Server className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                <div className="text-sm font-medium text-[#a78bfa]">Fly.io MicroVM Sandbox</div>
                <div className="text-xs text-[#6e7681] mt-1">Firecracker • Isolated Node.js • Vite Dev Server</div>
                <div className="flex justify-center gap-2 mt-2">
                  <span className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#6e7681]">~4,000 instances</span>
                  <span className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#6e7681]">Multi-region</span>
                </div>
              </div>

              <ArrowDown className="w-4 h-4 text-[#6e7681]" />

              {/* Row 4: HMR + Preview */}
              <div className="flex items-center gap-3">
                <div className="bg-[#3fb950]/20 rounded-lg px-4 py-3 text-center">
                  <RefreshCw className="w-5 h-5 text-[#3fb950] mx-auto mb-1" />
                  <div className="text-xs text-[#3fb950]">Vite HMR triggered</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <div className="bg-[#e6edf3]/20 rounded-lg px-4 py-3 text-center">
                  <Eye className="w-5 h-5 text-[#e6edf3] mx-auto mb-1" />
                  <div className="text-xs text-[#e6edf3]">Preview iframe updates</div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Components */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#a78bfa] mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Firecracker MicroVMs
              </h3>
              <ul className="text-xs text-[#6e7681] space-y-2">
                <li>• Boot in <strong className="text-[#3fb950]">~125ms</strong></li>
                <li>• &lt;5 MiB memory overhead per VM</li>
                <li>• Hardware-level KVM isolation</li>
                <li>• Up to 150 VMs/second per host</li>
                <li>• Same tech as AWS Lambda</li>
              </ul>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#58a6ff] mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4" /> Fly.io Infrastructure
              </h3>
              <ul className="text-xs text-[#6e7681] space-y-2">
                <li>• 4,000+ always-on instances</li>
                <li>• Multi-region deployment</li>
                <li>• Machines API for dynamic spawn</li>
                <li>• Persistent volumes available</li>
                <li>• ~300ms cold boot</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 2: THE HMR FLOW ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-[#3fb950]" />
            How HMR Works (The Magic)
          </h2>

          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] text-sm font-bold flex-shrink-0">1</div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">Custom Vite Plugin assigns stable IDs</div>
                  <p className="text-xs text-[#6e7681] mt-1">
                    At compile-time, each JSX component gets a unique ID. These persist across visual changes,
                    enabling bidirectional mapping between DOM elements and source code.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] text-sm font-bold flex-shrink-0">2</div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">AST parsed in browser (Babel/SWC)</div>
                  <p className="text-xs text-[#6e7681] mt-1">
                    The entire codebase syncs to browser as an Abstract Syntax Tree - a live, interactive
                    data structure. Changes are made declaratively, not via regex.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] text-sm font-bold flex-shrink-0">3</div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">Diff computed, only changed lines sent</div>
                  <p className="text-xs text-[#6e7681] mt-1">
                    Clean JSX/TSX is generated from the modified AST. Diffs are computed to update
                    only precisely modified lines - not the whole file.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] text-sm font-bold flex-shrink-0">4</div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">Changes pushed to cloud sandbox</div>
                  <p className="text-xs text-[#6e7681] mt-1">
                    WebSocket connection streams changes to the Fly.io container running your dev server.
                    The container receives the file updates.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#e6edf3]/20 flex items-center justify-center text-[#e6edf3] text-sm font-bold flex-shrink-0">5</div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">Vite HMR triggers instantly</div>
                  <p className="text-xs text-[#6e7681] mt-1">
                    Vite detects the file change and triggers Hot Module Replacement. The preview iframe
                    updates without full page reload - state is preserved.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-[#3fb950]/10 rounded-lg text-xs text-[#3fb950]">
              <strong>Result:</strong> From visual click to updated preview in milliseconds.
              No page reload, no state loss, feels like native desktop app.
            </div>
          </div>
        </section>

        {/* ==================== SECTION 3: CLONED PROJECTS ANALYSIS ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <GitBranch className="w-5 h-5 text-[#58a6ff]" />
            Cloned Projects for Analysis
          </h2>

          <div className="bg-[#58a6ff]/10 rounded-lg p-4 mb-4 text-sm">
            <strong className="text-[#58a6ff]">📁 Local copies at:</strong>
            <code className="ml-2 text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
              /Users/erezfern/Workspace/jarvis/lovable-clone
            </code>
            <span className="mx-2 text-[#6e7681]">and</span>
            <code className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
              /Users/erezfern/Workspace/jarvis/Adorable
            </code>
          </div>

          <div className="grid gap-6">
            {/* Project 1: beam-cloud/lovable-clone */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#3fb950]/20">
                    <Code className="w-5 h-5 text-[#3fb950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">beam-cloud/lovable-clone</h3>
                    <p className="text-sm text-[#6e7681]">Python + BAML + Beam Cloud sandboxes</p>
                  </div>
                </div>
                <span className="text-[#3fb950] text-xs px-2 py-1 rounded bg-[#1e1e1e]">Best Match</span>
              </div>

              {/* Architecture breakdown */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#58a6ff] mb-1 font-medium">Model Client</div>
                  <div className="text-xs text-[#6e7681]">BAML for typed prompts</div>
                  <div className="text-xs text-[#3fb950] mt-1">baml_src/build.baml</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#a78bfa] mb-1 font-medium">Sandbox</div>
                  <div className="text-xs text-[#6e7681]">Beam compute container</div>
                  <div className="text-xs text-[#3fb950] mt-1">src/tools.py</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#f0883e] mb-1 font-medium">Agent</div>
                  <div className="text-xs text-[#6e7681]">WebSocket real-time</div>
                  <div className="text-xs text-[#3fb950] mt-1">src/agent.py</div>
                </div>
              </div>

              {/* Key Code Insight */}
              <div className="bg-[#1e1e1e] rounded-lg p-4 mb-3">
                <div className="text-xs text-[#f0883e] mb-2 font-medium">🔑 How It Spawns Sandboxes (src/tools.py)</div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`sandbox = Sandbox(
    name="lovable-clone",
    cpu=1,
    memory=1024,
    image=image,  # Node:20 + Vite + shadcn
    keep_warm_seconds=300,
).create()

url = sandbox.expose_port(3000)
sandbox.process.exec("npm run dev -- --host :: --port 3000")`}
                </pre>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="text-xs">
                  <div className="text-[#3fb950] font-medium mb-1">✓ What We Can Learn</div>
                  <ul className="text-[#6e7681] space-y-1">
                    <li>• Simple, clean architecture (~200 lines)</li>
                    <li>• BAML for structured AI responses</li>
                    <li>• WebSocket streaming pattern</li>
                    <li>• Sandbox file sync via fs API</li>
                  </ul>
                </div>
                <div className="text-xs">
                  <div className="text-[#f85149] font-medium mb-1">✗ Differences from Lovable</div>
                  <ul className="text-[#6e7681] space-y-1">
                    <li>• Uses Beam, not Fly.io</li>
                    <li>• No AST parsing in browser</li>
                    <li>• No Git integration</li>
                    <li>• No authentication/multi-user</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Project 2: freestyle-sh/Adorable */}
            <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#a78bfa]/20">
                    <Code className="w-5 h-5 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e6edf3]">freestyle-sh/Adorable</h3>
                    <p className="text-sm text-[#6e7681]">Next.js + Anthropic + Freestyle Sandboxes</p>
                  </div>
                </div>
                <span className="text-[#a78bfa] text-xs px-2 py-1 rounded bg-[#1e1e1e]">Production Ready</span>
              </div>

              {/* Architecture breakdown */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#58a6ff] mb-1 font-medium">Framework</div>
                  <div className="text-xs text-[#6e7681]">Next.js + Drizzle</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#3fb950] mb-1 font-medium">AI Agent</div>
                  <div className="text-xs text-[#6e7681]">Mastra + Claude</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#a78bfa] mb-1 font-medium">Sandbox</div>
                  <div className="text-xs text-[#6e7681]">Freestyle SDK</div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-3">
                  <div className="text-xs text-[#f0883e] mb-1 font-medium">Auth</div>
                  <div className="text-xs text-[#6e7681]">Stack Auth</div>
                </div>
              </div>

              {/* Key Code Insight */}
              <div className="bg-[#1e1e1e] rounded-lg p-4 mb-3">
                <div className="text-xs text-[#f0883e] mb-2 font-medium">🔑 How It Creates Dev Servers (src/actions/create-app.ts)</div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// Git repo per user
const repo = await freestyle.createGitRepository({
  name: "Unnamed App",
  source: { type: "git", url: templates[templateId].repo },
});

// Dev server per user
const { mcpEphemeralUrl, fs } = await freestyle.requestDevServer({
  repoId: repo.repoId,
});

// AI can then write files via MCP + fs`}
                </pre>
              </div>

              {/* Agent Definition */}
              <div className="bg-[#1e1e1e] rounded-lg p-4 mb-3">
                <div className="text-xs text-[#3fb950] mb-2 font-medium">📦 Mastra Agent (src/mastra/agents/builder.ts)</div>
                <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`export const builderAgent = new Agent({
  name: "BuilderAgent",
  model: anthropic("claude-3-7-sonnet-20250219"),
  instructions: SYSTEM_MESSAGE,
  memory,  // PostgreSQL-backed
  tools: { update_todo_list: todoTool },
});`}
                </pre>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="text-xs">
                  <div className="text-[#3fb950] font-medium mb-1">✓ What We Can Learn</div>
                  <ul className="text-[#6e7681] space-y-1">
                    <li>• Full production architecture</li>
                    <li>• Git repo per user pattern</li>
                    <li>• Mastra framework for agents</li>
                    <li>• Auth + Database + Redis setup</li>
                  </ul>
                </div>
                <div className="text-xs">
                  <div className="text-[#f85149] font-medium mb-1">✗ Dependencies</div>
                  <ul className="text-[#6e7681] space-y-1">
                    <li>• Freestyle (proprietary sandbox)</li>
                    <li>• Stack Auth (external service)</li>
                    <li>• Morph API (optional fast apply)</li>
                    <li>• More complex setup</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-[#1e1e1e] rounded-xl p-5">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Side-by-Side Comparison</h3>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 px-3 text-[#6e7681]">Aspect</th>
                    <th className="text-left py-2 px-3 text-[#3fb950]">lovable-clone</th>
                    <th className="text-left py-2 px-3 text-[#a78bfa]">Adorable</th>
                    <th className="text-left py-2 px-3 text-[#58a6ff]">My Jarvis (target)</th>
                  </tr>
                </thead>
                <tbody className="text-[#8b949e]">
                  <tr className="border-b border-[#252525]">
                    <td className="py-2 px-3 font-medium text-[#e6edf3]">Backend</td>
                    <td className="py-2 px-3">Python (FastAPI)</td>
                    <td className="py-2 px-3">Next.js (TypeScript)</td>
                    <td className="py-2 px-3">Express + Fly.io</td>
                  </tr>
                  <tr className="border-b border-[#252525]">
                    <td className="py-2 px-3 font-medium text-[#e6edf3]">AI Framework</td>
                    <td className="py-2 px-3">BAML + OpenAI</td>
                    <td className="py-2 px-3">Mastra + Claude</td>
                    <td className="py-2 px-3">Claude Code agents</td>
                  </tr>
                  <tr className="border-b border-[#252525]">
                    <td className="py-2 px-3 font-medium text-[#e6edf3]">Sandbox</td>
                    <td className="py-2 px-3">Beam Cloud</td>
                    <td className="py-2 px-3">Freestyle SDK</td>
                    <td className="py-2 px-3">Fly.io Machines</td>
                  </tr>
                  <tr className="border-b border-[#252525]">
                    <td className="py-2 px-3 font-medium text-[#e6edf3]">Complexity</td>
                    <td className="py-2 px-3 text-[#3fb950]">~200 lines</td>
                    <td className="py-2 px-3 text-[#f0883e]">~5000+ lines</td>
                    <td className="py-2 px-3">TBD</td>
                  </tr>
                  <tr className="border-b border-[#252525]">
                    <td className="py-2 px-3 font-medium text-[#e6edf3]">Best For</td>
                    <td className="py-2 px-3">Learning concepts</td>
                    <td className="py-2 px-3">Production reference</td>
                    <td className="py-2 px-3">Our implementation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 4: SANDBOX PROVIDERS COMPARISON ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#f0883e]" />
            Sandbox Providers Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left py-3 px-4 text-[#6e7681]">Provider</th>
                  <th className="text-left py-3 px-4 text-[#6e7681]">Technology</th>
                  <th className="text-left py-3 px-4 text-[#6e7681]">Boot Time</th>
                  <th className="text-left py-3 px-4 text-[#6e7681]">Isolation</th>
                  <th className="text-left py-3 px-4 text-[#6e7681]">Best For</th>
                </tr>
              </thead>
              <tbody className="text-[#8b949e]">
                <tr className="border-b border-[#252525] bg-[#a78bfa]/5">
                  <td className="py-3 px-4 font-medium text-[#a78bfa]">Fly.io Machines</td>
                  <td className="py-3 px-4">Firecracker MicroVM</td>
                  <td className="py-3 px-4 text-[#3fb950]">~300ms</td>
                  <td className="py-3 px-4">Hardware (KVM)</td>
                  <td className="py-3 px-4">Full dev environments</td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-3 px-4 font-medium text-[#58a6ff]">E2B</td>
                  <td className="py-3 px-4">Firecracker MicroVM</td>
                  <td className="py-3 px-4 text-[#3fb950]">~150ms</td>
                  <td className="py-3 px-4">Hardware (KVM)</td>
                  <td className="py-3 px-4">AI agent sandboxes</td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-3 px-4 font-medium text-[#f0883e]">Daytona</td>
                  <td className="py-3 px-4">Containers</td>
                  <td className="py-3 px-4 text-[#3fb950]">&lt;90ms</td>
                  <td className="py-3 px-4">Container</td>
                  <td className="py-3 px-4">AI code execution</td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-3 px-4 font-medium text-[#3fb950]">Beam Cloud</td>
                  <td className="py-3 px-4">Custom runtime</td>
                  <td className="py-3 px-4 text-[#3fb950]">1-3s</td>
                  <td className="py-3 px-4">Container</td>
                  <td className="py-3 px-4">GPU workloads</td>
                </tr>
                <tr className="border-b border-[#252525]">
                  <td className="py-3 px-4 font-medium text-[#6e7681]">Modal</td>
                  <td className="py-3 px-4">gVisor containers</td>
                  <td className="py-3 px-4">Varies</td>
                  <td className="py-3 px-4">gVisor</td>
                  <td className="py-3 px-4">ML inference</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-sm">
            <strong className="text-[#a78bfa]">Why Lovable chose Fly.io:</strong>
            <span className="text-[#8b949e] ml-2">
              Hardware-level isolation (Firecracker), global regions, Machines API for dynamic provisioning,
              persistent volumes, and cost-effective at scale (~4,000 instances running continuously).
            </span>
          </div>
        </section>

        {/* ==================== SECTION 5: WHAT THIS MEANS FOR MY JARVIS ==================== */}
        <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
          <div className="flex items-start gap-4 mb-6">
            <Zap className="w-8 h-8 text-[#3fb950] mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-[#3fb950] mb-2">
                What This Means for My Jarvis
              </h2>
              <p className="text-[#e6edf3] leading-relaxed">
                We already use Fly.io! This architecture is closer to what we have than WebContainers.
                Here&apos;s how we could implement Lovable-style preview:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#3fb950] mb-2">What We Already Have</h3>
              <ul className="text-xs text-[#6e7681] space-y-1">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#3fb950]" /> Fly.io infrastructure</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#3fb950]" /> Persistent volumes</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#3fb950]" /> Agents writing files</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#3fb950]" /> React/Vite frontend</li>
              </ul>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#f0883e] mb-2">What We Need to Add</h3>
              <ul className="text-xs text-[#6e7681] space-y-1">
                <li className="flex items-center gap-2"><XCircle className="w-3 h-3 text-[#f0883e]" /> Per-user sandbox spawning</li>
                <li className="flex items-center gap-2"><XCircle className="w-3 h-3 text-[#f0883e]" /> Vite dev server per user</li>
                <li className="flex items-center gap-2"><XCircle className="w-3 h-3 text-[#f0883e]" /> WebSocket file sync</li>
                <li className="flex items-center gap-2"><XCircle className="w-3 h-3 text-[#f0883e]" /> Preview iframe routing</li>
              </ul>
            </div>
          </div>

          {/* Architecture for My Jarvis */}
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="text-xs text-[#6e7681] mb-3">Proposed Architecture for My Jarvis</div>
            <div className="flex items-center justify-center gap-2 flex-wrap text-xs">
              <div className="bg-[#58a6ff]/20 rounded px-3 py-2 text-[#58a6ff]">User opens app</div>
              <ArrowRight className="w-3 h-3 text-[#6e7681]" />
              <div className="bg-[#a78bfa]/20 rounded px-3 py-2 text-[#a78bfa]">Spawn Fly Machine</div>
              <ArrowRight className="w-3 h-3 text-[#6e7681]" />
              <div className="bg-[#f0883e]/20 rounded px-3 py-2 text-[#f0883e]">Vite dev server starts</div>
              <ArrowRight className="w-3 h-3 text-[#6e7681]" />
              <div className="bg-[#3fb950]/20 rounded px-3 py-2 text-[#3fb950]">Agent writes files</div>
              <ArrowRight className="w-3 h-3 text-[#6e7681]" />
              <div className="bg-[#e6edf3]/20 rounded px-3 py-2 text-[#e6edf3]">HMR updates preview</div>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 6: TECHNOLOGY STACK ==================== */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-3">
            <Terminal className="w-5 h-5 text-[#58a6ff]" />
            Key Technologies to Learn
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#58a6ff] mb-2">BAML</h3>
              <p className="text-xs text-[#6e7681] mb-2">Typed prompts as functions. No more string manipulation.</p>
              <a href="https://docs.boundaryml.com" target="_blank" rel="noopener noreferrer"
                 className="text-xs text-[#58a6ff] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> docs.boundaryml.com
              </a>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#a78bfa] mb-2">FastMCP</h3>
              <p className="text-xs text-[#6e7681] mb-2">Python framework for MCP servers. Simple tool definitions.</p>
              <a href="https://github.com/jlowin/fastmcp" target="_blank" rel="noopener noreferrer"
                 className="text-xs text-[#a78bfa] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> GitHub
              </a>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4">
              <h3 className="text-sm font-medium text-[#3fb950] mb-2">Fly Machines API</h3>
              <p className="text-xs text-[#6e7681] mb-2">REST API to spawn/manage MicroVMs dynamically.</p>
              <a href="https://fly.io/docs/machines/" target="_blank" rel="noopener noreferrer"
                 className="text-xs text-[#3fb950] hover:underline flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> Fly Docs
              </a>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 7: RESEARCH SOURCES ==================== */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-[#58a6ff]" />
            Research Sources
          </h2>
          <div className="grid grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="text-[#58a6ff] font-medium mb-2">Lovable Architecture</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li><a href="https://lovable.dev/blog/visual-edits" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">How we built Visual Edits - Lovable Blog</a></li>
                <li><a href="https://lovable.dev/blog/frontend-development-with-lovable" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Frontend Development - Lovable Blog</a></li>
                <li><a href="https://docs.lovable.dev" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Lovable Documentation</a></li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">Fly.io & Firecracker</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li><a href="https://fly.io/docs/blueprints/per-user-dev-environments/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Per-User Dev Environments - Fly Docs</a></li>
                <li><a href="https://fly.io/docs/machines/guides-examples/functions-with-machines/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Run User Code - Fly Docs</a></li>
                <li><a href="https://firecracker-microvm.github.io/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Firecracker Official</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#58a6ff] font-medium mb-2">Open Source Projects</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li><a href="https://github.com/beam-cloud/lovable-clone" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">beam-cloud/lovable-clone</a></li>
                <li><a href="https://github.com/dyad-sh/dyad" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">dyad-sh/dyad</a></li>
                <li><a href="https://github.com/freestyle-sh/Adorable" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">freestyle-sh/Adorable</a></li>
                <li><a href="https://github.com/nextify-limited/libra" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">nextify-limited/libra</a></li>
              </ul>

              <h3 className="text-[#58a6ff] font-medium mt-4 mb-2">Sandbox Providers</h3>
              <ul className="space-y-1 text-[#6e7681]">
                <li><a href="https://e2b.dev/docs" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">E2B Documentation</a></li>
                <li><a href="https://www.daytona.io/" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Daytona</a></li>
                <li><a href="https://docs.beam.cloud/v2/sandbox/overview" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">Beam Cloud Sandboxes</a></li>
                <li><a href="https://docs.boundaryml.com" className="hover:text-[#58a6ff]" target="_blank" rel="noopener noreferrer">BAML Documentation</a></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-xs text-[#6e7681] pb-4">
          Research completed: January 17, 2026 | 20+ web pages analyzed | Deep dive into server-side sandbox architecture
        </div>
      </div>
    </div>
  );
}
