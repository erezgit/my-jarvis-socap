"use client";

import { Users, ArrowRight, Database, Cloud, Zap } from "lucide-react";

export default function MultiTenantTab() {
  return (
    <div className="space-y-6">
      {/* Architecture Overview - Updated */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Simplified Architecture (Jan 15, 2026)</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Two-piece architecture: VK React app with auth → Direct connection to user&apos;s Fly backend. No proxy layer.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Cloud className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">VK React App</div>
            <div className="text-xs text-[#6e7681]">Login + Workspace</div>
            <div className="text-xs text-[#6e7681]">Vercel (static)</div>
          </div>
          <ArrowRight className="w-6 h-6 text-[#3fb950]" />
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Database className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">Supabase</div>
            <div className="text-xs text-[#6e7681]">Auth + user_instances</div>
            <div className="text-xs text-[#6e7681]">Edge function lookup</div>
          </div>
          <ArrowRight className="w-6 h-6 text-[#3fb950]" />
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">Fly.io Backend</div>
            <div className="text-xs text-[#6e7681]">Per-user instance</div>
            <div className="text-xs text-[#6e7681]">Direct connection</div>
          </div>
        </div>
      </section>

      {/* Auth Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Authentication Flow</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">User lands on myjarvis.app</div>
              <div className="text-xs text-[#6e7681]">React app checks Supabase session. If logged in → skip to workspace.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Login/Signup page (copied from my-jarvis-web)</div>
              <div className="text-xs text-[#6e7681]">Supabase Auth with GitHub, Google, Magic Link options.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Supabase edge function: get user&apos;s fly_app_url</div>
              <div className="text-xs text-[#6e7681]">Query user_instances table, return fly_app_url + generate JWT.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">React stores fly_app_url, connects directly to Fly</div>
              <div className="text-xs text-[#6e7681]">All API calls: https://&#123;fly_app_url&#125;/api/* with JWT header.</div>
            </div>
          </div>
        </div>
      </section>

      {/* user_instances Table - Reusing Existing */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">user_instances Table (Existing)</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          We reuse the existing user_instances table from my-jarvis-web. No changes needed.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`-- Already exists in Supabase
user_instances {
  id: UUID (primary key)
  user_id: UUID (links to Supabase auth.users)
  fly_app_name: string     -- e.g., "my-jarvis-erez"
  fly_app_url: string      -- e.g., "my-jarvis-erez.fly.dev"
  status: string           -- "ready", "provisioning", "error"
  created_at: timestamp
}

-- Edge function query
SELECT fly_app_url FROM user_instances
WHERE user_id = auth.uid() AND status = 'ready';`}
          </pre>
        </div>
      </section>

      {/* Per-User Isolation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Per-User Isolation</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#3fb950] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User A
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">my-jarvis-usera.fly.dev</div>
              <div className="ml-4 text-[#6e7681]">├── SQLite database</div>
              <div className="ml-4 text-[#6e7681]">├── Projects, Tasks, Sessions</div>
              <div className="ml-4 text-[#6e7681]">├── Agent workspaces</div>
              <div className="ml-4 text-[#6e7681]">└── Persistent volume</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#a78bfa] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User B
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">my-jarvis-userb.fly.dev</div>
              <div className="ml-4 text-[#6e7681]">├── SQLite database</div>
              <div className="ml-4 text-[#6e7681]">├── Projects, Tasks, Sessions</div>
              <div className="ml-4 text-[#6e7681]">├── Agent workspaces</div>
              <div className="ml-4 text-[#6e7681]">└── Persistent volume</div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-4 text-center">
          Complete isolation: Each user has their own Fly.io app with separate database and storage.
        </p>
      </section>

      {/* What We DON&apos;T Need */}
      <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">What We Don&apos;t Need</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Vercel proxy routes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Next.js API routes for app</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>user_id in VK database tables</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Shared Postgres for app data</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Complex multi-tenant middleware</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Three separate systems</span>
          </div>
        </div>
      </section>
    </div>
  );
}
