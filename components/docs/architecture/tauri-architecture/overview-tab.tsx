'use client';

export function OverviewTab() {
  return (
    <div className="space-y-8">
      {/* Executive Summary */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Executive Summary</h2>
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <p className="text-gray-300 leading-relaxed">
            My Jarvis can be packaged as a <span className="text-white font-medium">Tauri desktop application</span> for
            enterprise clients who need local/secure deployment. The core architecture is already well-suited for this
            transition - the backend runs as a standalone Node.js process, and the frontend is a React SPA.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-[#1a1a1a] rounded p-4 text-center">
              <div className="text-3xl font-bold text-[#3fb950]">70%</div>
              <div className="text-sm text-gray-400">Code Reuse</div>
            </div>
            <div className="bg-[#1a1a1a] rounded p-4 text-center">
              <div className="text-3xl font-bold text-[#f0883e]">Medium</div>
              <div className="text-sm text-gray-400">Effort Level</div>
            </div>
            <div className="bg-[#1a1a1a] rounded p-4 text-center">
              <div className="text-3xl font-bold text-[#60a5fa]">4-6 wks</div>
              <div className="text-sm text-gray-400">Timeline</div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Comparison */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Architecture Comparison</h2>
        <div className="grid grid-cols-2 gap-6">
          {/* SaaS */}
          <div className="bg-[#252525] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="text-[#60a5fa]">&#9729;</span> SaaS Mode (Current)
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-300">
                <span>Frontend</span>
                <span className="text-gray-400">Next.js on Vercel</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Backend</span>
                <span className="text-gray-400">Hono/Express on Fly.io</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Database</span>
                <span className="text-gray-400">Supabase Postgres</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Auth</span>
                <span className="text-gray-400">Supabase Auth + JWT</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Claude</span>
                <span className="text-gray-400">Remote containers</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Storage</span>
                <span className="text-gray-400">Fly.io Volumes</span>
              </div>
            </div>
          </div>

          {/* Desktop */}
          <div className="bg-[#252525] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="text-[#3fb950]">&#128187;</span> Desktop Mode (Tauri)
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-300">
                <span>Frontend</span>
                <span className="text-[#3fb950]">Tauri WebView (same React)</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Backend</span>
                <span className="text-[#3fb950]">Sidecar Node.js process</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Database</span>
                <span className="text-[#3fb950]">SQLite local file</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Auth</span>
                <span className="text-[#3fb950]">Local-only / PIN</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Claude</span>
                <span className="text-[#3fb950]">Local Claude Code CLI</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Storage</span>
                <span className="text-[#3fb950]">Local filesystem</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insight */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Key Insight: The Backend IS the Product</h2>
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <p className="text-gray-300 leading-relaxed">
            The <code className="bg-[#1a1a1a] px-2 py-1 rounded text-[#f0883e]">my-jarvis-agent</code> backend (running
            in <code className="bg-[#1a1a1a] px-2 py-1 rounded">lib/claude-webui-server</code>) is already designed
            to run as a standalone process. In SaaS mode, it runs in Docker on Fly.io. For desktop, we
            simply run it locally as a Tauri sidecar.
          </p>

          <div className="bg-[#1a1a1a] p-4 rounded-lg font-mono text-sm">
            <div className="text-gray-400"># SaaS: Running in Docker on Fly.io</div>
            <div className="text-[#60a5fa]">CMD ["node", "/app/lib/claude-webui-server/dist/cli/node.js", "--port", "10000"]</div>
            <div className="text-gray-400 mt-3"># Desktop: Running as Tauri sidecar</div>
            <div className="text-[#3fb950]">tauri::api::process::sidecar("backend").spawn();</div>
          </div>
        </div>
      </section>

      {/* Recommendation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Recommendation</h2>
        <div className="bg-gradient-to-r from-[#3fb950]/20 to-[#252525] rounded-lg p-6 border border-[#3fb950]/30">
          <div className="flex items-start gap-4">
            <div className="text-3xl">&#9989;</div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Proceed with Tauri Desktop Version</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                The architecture is well-positioned for desktop deployment. The main work involves:
              </p>
              <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                <li>Creating Tauri shell with sidecar configuration</li>
                <li>Adding SQLite adapter for local database</li>
                <li>Implementing environment detection for auth bypass</li>
                <li>Packaging with code signing for distribution</li>
              </ul>
              <p className="text-gray-400 text-xs mt-2">
                No major architectural changes needed - mostly configuration and deployment packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Use Case */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Target Use Case</h2>
        <div className="bg-[#252525] rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">&#128100;</div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-white">Enterprise CTO - Local Deployment</h3>
              <p className="text-gray-300 text-sm">
                Needs Jarvis running locally on their machine. No cloud dependency.
                Full access to local Claude Code CLI and terminal. Secure, air-gapped compatible.
              </p>
              <div className="flex gap-2 mt-3">
                <span className="text-xs bg-[#1a1a1a] px-2 py-1 rounded text-[#3fb950]">Privacy-first</span>
                <span className="text-xs bg-[#1a1a1a] px-2 py-1 rounded text-[#60a5fa]">Local terminal</span>
                <span className="text-xs bg-[#1a1a1a] px-2 py-1 rounded text-[#f0883e]">No cloud auth</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
