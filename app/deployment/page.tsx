import { Terminal, Server, Database, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

export default function DeploymentPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Deployment Procedure</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Key Insight */}
      <div className="px-5 py-4 border-b border-[#333] bg-[#1e1e1e]">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-[#3fb950] mb-1">Key Insight: Single Golden Image</h2>
            <p className="text-xs text-[#8b949e]">
              Both dev and production updates pull from the same <code className="bg-[#252525] px-1.5 py-0.5 rounded">my-jarvis-prod</code> registry image.
              This ensures consistent testing - dev uses the exact same update mechanism as users.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Reference Cards */}
      <div className="p-5 max-w-[1000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-card rounded-lg p-5">
            <h2 className="text-[#60a5fa] text-base font-semibold mb-4 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#1e3a5f] text-[#60a5fa] text-xs rounded">DEV</span>
              Deploy to Development
            </h2>
            <ol className="text-sm text-[#c9d1d9] space-y-2">
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">1</span>
                <span>Bump version in <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">package.json</code></span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">2</span>
                <span>Push changes to both GitHub repos</span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">3</span>
                <span>Run: <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">fly deploy --remote-only --app my-jarvis-prod</code></span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">4</span>
                <span>Update Supabase: <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">production_image_ref</code></span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">5</span>
                <span>Admin Panel → Update my-jarvis-dev</span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#3b82f6] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">6</span>
                <span>Test at my-jarvis-web-dev.vercel.app</span>
              </li>
            </ol>
          </div>

          <div className="bg-card rounded-lg p-5">
            <h2 className="text-[#3fb950] text-base font-semibold mb-4 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#14532d] text-[#3fb950] text-xs rounded">PROD</span>
              Deploy to Production
            </h2>
            <ol className="text-sm text-[#c9d1d9] space-y-2">
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">1</span>
                <span>Bump version in <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">package.json</code></span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">2</span>
                <span>Push to both GitHub repos</span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">3</span>
                <span>Run: <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">fly deploy --remote-only --app my-jarvis-prod</code></span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">4</span>
                <span>Update Supabase settings</span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">5</span>
                <span>Admin Panel → Update my-jarvis-dev first</span>
              </li>
              <li className="flex gap-2">
                <span className="w-5 h-5 bg-[#10b981] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">6</span>
                <span>Test on dev, then update all users</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Environment Architecture
          </h2>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#c9d1d9]">{`┌─────────────────────────────────────────────────────────────────────────────┐
│                         UNIFIED DEPLOYMENT FLOW                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   GitHub Repos                    Golden Image                All Apps      │
│   ───────────                     ────────────               ────────       │
│                                                                              │
│  ┌───────────────────┐          ┌───────────────────┐                       │
│  │ my-jarvis-agent   │          │ my-jarvis-prod    │     Admin Panel       │
│  │ my-jarvis-web     │─────────▶│ (Fly.io Registry) │────────────┐          │
│  └───────────────────┘          └───────────────────┘            │          │
│           │                                                      │          │
│           │ fly deploy                                           ▼          │
│           │ --remote-only                              ┌─────────────────┐  │
│           │ --app my-jarvis-prod                       │ Update via Admin│  │
│           │                                            │                 │  │
│                                                        │ 1. my-jarvis-dev│  │
│  ┌───────────────────┐                                │    (test first) │  │
│  │ my-jarvis-web-dev │   Vercel auto-deploy           │                 │  │
│  │ (Vercel)          │◀──on push                      │ 2. All users    │  │
│  └───────────────────┘                                │    my-jarvis-*  │  │
│                                                        └─────────────────┘  │
│                                                                              │
│  KEY: my-jarvis-dev is just another user app - updated via Admin Panel      │
└─────────────────────────────────────────────────────────────────────────────┘`}</pre>
          </div>
        </div>

        {/* Repository Connections */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Repositories & Connections
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-[#333]">
                  <th className="py-2 text-[#60a5fa]">Repository</th>
                  <th className="py-2 text-[#60a5fa]">Platform</th>
                  <th className="py-2 text-[#60a5fa]">Auto-Deploy?</th>
                </tr>
              </thead>
              <tbody className="text-[#c9d1d9]">
                <tr className="border-b border-[#333]">
                  <td className="py-2"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">my-jarvis-web</code></td>
                  <td className="py-2">my-jarvis-web-dev (Vercel)</td>
                  <td className="py-2"><span className="text-[#3fb950]">Yes</span> (on push)</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">my-jarvis-web</code></td>
                  <td className="py-2">my-jarvis-web (Vercel)</td>
                  <td className="py-2"><span className="text-[#f59e0b]">Manual only</span></td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">my-jarvis-agent</code></td>
                  <td className="py-2">my-jarvis-prod (Fly.io)</td>
                  <td className="py-2">Jarvis runs <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">fly deploy</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 bg-[#1e1e1e] border-l-3 border-[#60a5fa] rounded-r">
            <p className="text-xs text-[#8b949e]">
              <span className="text-[#60a5fa] font-medium">Key Principle:</span> GitHub is always the source of truth. All builds pull from GitHub, never from local files.
            </p>
          </div>
        </div>

        {/* Admin Panel */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Admin Panel Features
          </h2>
          <p className="text-sm text-[#8b949e] mb-4">Location: <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-xs">https://myjarvis.io/admin</code></p>

          <h3 className="text-sm font-medium text-[#a78bfa] mb-3">User Management</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
            {["User", "App", "Version", "Status", "Actions"].map((col) => (
              <div key={col} className="text-xs text-[#6e7681] bg-[#1e1e1e] px-2 py-1.5 rounded">{col}</div>
            ))}
          </div>

          <h3 className="text-sm font-medium text-[#a78bfa] mb-3">Bulk Operations</h3>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-[#252525] text-[#8b949e] px-3 py-1.5 rounded">Select All</span>
            <span className="text-xs bg-[#252525] text-[#8b949e] px-3 py-1.5 rounded">Update Selected</span>
            <span className="text-xs bg-[#252525] text-[#8b949e] px-3 py-1.5 rounded">Refresh</span>
          </div>
        </div>

        {/* Version Rules */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Version Number Rules
          </h2>
          <div className="p-3 bg-[#1e1e1e] border-l-3 border-[#3fb950] rounded-r mb-4">
            <p className="text-xs text-[#8b949e]">
              <span className="text-[#3fb950] font-medium">Always Bump Version:</span> Every deployment deploys to my-jarvis-prod, so always bump the version for clear tracking.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-[#333]">
                  <th className="py-2 text-[#60a5fa]">Change Type</th>
                  <th className="py-2 text-[#60a5fa]">Action</th>
                  <th className="py-2 text-[#60a5fa]">Example</th>
                </tr>
              </thead>
              <tbody className="text-[#c9d1d9]">
                <tr className="border-b border-[#333]">
                  <td className="py-2">Bug fix</td>
                  <td className="py-2">Bump PATCH</td>
                  <td className="py-2">2.1.0 → 2.1.1</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2">New feature</td>
                  <td className="py-2">Bump MINOR</td>
                  <td className="py-2">2.1.0 → 2.2.0</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2">Breaking change</td>
                  <td className="py-2">Bump MAJOR</td>
                  <td className="py-2">2.1.0 → 3.0.0</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6e7681] mt-3">
            <strong>Location:</strong> <code className="bg-[#252525] px-1.5 py-0.5 rounded">my-jarvis-agent/package.json</code> (single source of truth)
          </p>
        </div>

        {/* Troubleshooting */}
        <div className="bg-card rounded-lg p-5 mb-6">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Troubleshooting
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Version Mismatch After Update</h3>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#c9d1d9]">
                fly ssh console -a my-jarvis-USERNAME -C &quot;cat /app/package.json | grep version&quot;
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[#a78bfa] mb-2">User App Not Responding</h3>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#c9d1d9] space-y-1">
                <div># Check status</div>
                <div>fly status --app my-jarvis-USERNAME</div>
                <div className="mt-2"># View logs</div>
                <div>fly logs --app my-jarvis-USERNAME</div>
                <div className="mt-2"># Restart if needed</div>
                <div>fly apps restart my-jarvis-USERNAME</div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Multiple Machines Running (Agent Not Responding)</h3>
              <div className="p-3 bg-[#1e1e1e] border-l-3 border-[#f59e0b] rounded-r mb-2">
                <p className="text-xs text-[#8b949e]">
                  <span className="text-[#f59e0b] font-medium">Symptom:</span> Agent loads but doesn&apos;t respond. This happens when multiple machines are running - requests get load-balanced, breaking session state.
                </p>
              </div>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#c9d1d9] space-y-1">
                <div># Check how many machines are running</div>
                <div>fly machines list --app my-jarvis-USERNAME</div>
                <div className="mt-2"># If more than 1 machine shows &quot;started&quot;, stop the older one(s)</div>
                <div>fly machines stop MACHINE_ID --app my-jarvis-USERNAME</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Source: <code className="bg-[#252525] px-1.5 py-0.5 rounded">docs/architecture/07-deployment.html</code>
          </p>
          <p className="text-xs text-[#6e7681] mt-1">
            Current Version: 2.0.8 | Last Deploy: January 11, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
