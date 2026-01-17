"use client";

import { Users, Database, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

export default function MultiTenantTab() {
  return (
    <div className="space-y-8">
      {/* What is Multi-Tenancy */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What is Multi-Tenancy?</h2>
        </div>
        <p className="text-[#8b949e]">
          Multi-tenancy is when a single application serves multiple customers (tenants), keeping each
          customer&apos;s data isolated from others. There are three main approaches:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <Database className="w-5 h-5 text-[#f0883e]" />
            <span className="text-[#e6edf3] font-medium block">Database per Tenant</span>
            <p className="text-xs text-[#6e7681]">Complete isolation, highest cost</p>
            <div className="text-xs text-[#f0883e]">Complex, expensive</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <Database className="w-5 h-5 text-[#f0883e]" />
            <span className="text-[#e6edf3] font-medium block">Schema per Tenant</span>
            <p className="text-xs text-[#6e7681]">Postgres schemas, medium isolation</p>
            <div className="text-xs text-[#f0883e]">Complex migrations</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2 border border-[#3fb950]/30">
            <Database className="w-5 h-5 text-[#3fb950]" />
            <span className="text-[#e6edf3] font-medium block">Row-Level (RLS)</span>
            <p className="text-xs text-[#6e7681]">Shared tables, policy isolation</p>
            <div className="text-xs text-[#3fb950]">Recommended</div>
          </div>
        </div>
      </div>

      {/* RLS Multi-Tenancy Pattern */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">RLS Multi-Tenancy Pattern</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`-- Table structure with user_id
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS policy for tenant isolation
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "tenant_isolation" ON projects
  FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Create index for performance
CREATE INDEX idx_projects_user_id ON projects(user_id);`}</pre>
        </div>
      </div>

      {/* When to Use What */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Choosing the Right Approach</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-[#6e7681]">Factor</th>
                <th className="text-left py-2 text-[#6e7681]">RLS</th>
                <th className="text-left py-2 text-[#6e7681]">Schema/DB</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#333]/50">
                <td className="py-2 text-[#8b949e]">Cost</td>
                <td className="py-2 text-[#3fb950]">Low (shared resources)</td>
                <td className="py-2 text-[#f85149]">High (dedicated resources)</td>
              </tr>
              <tr className="border-b border-[#333]/50">
                <td className="py-2 text-[#8b949e]">Complexity</td>
                <td className="py-2 text-[#3fb950]">Simple</td>
                <td className="py-2 text-[#f85149]">Complex provisioning</td>
              </tr>
              <tr className="border-b border-[#333]/50">
                <td className="py-2 text-[#8b949e]">Isolation</td>
                <td className="py-2 text-[#f0883e]">Logical (policy-based)</td>
                <td className="py-2 text-[#3fb950]">Physical</td>
              </tr>
              <tr className="border-b border-[#333]/50">
                <td className="py-2 text-[#8b949e]">Migrations</td>
                <td className="py-2 text-[#3fb950]">Single migration</td>
                <td className="py-2 text-[#f85149]">Per-tenant migrations</td>
              </tr>
              <tr>
                <td className="py-2 text-[#8b949e]">Use Case</td>
                <td className="py-2 text-[#3fb950]">SaaS, consumer apps</td>
                <td className="py-2 text-[#f0883e]">Enterprise, compliance</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Common Pitfalls */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Common Multi-Tenant Pitfalls</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-[#f85149] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Forgetting to add user_id</span>
              <p className="text-sm text-[#6e7681]">Every tenant-scoped table must have a user_id column</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-[#f85149] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Missing indexes</span>
              <p className="text-sm text-[#6e7681]">RLS filters on user_id - without index, queries are slow</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-[#f85149] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Service role leaks</span>
              <p className="text-sm text-[#6e7681]">Using service role in frontend bypasses ALL isolation</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-[#f85149] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">JOINs crossing tenants</span>
              <p className="text-sm text-[#6e7681]">Ensure all joined tables also have RLS policies</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Jarvis Decision */}
      <div className="bg-[#1a1a1a] border border-[#3ecf8e]/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#3ecf8e]">My Jarvis Multi-Tenant Decision</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">RLS-based isolation</span>
              <p className="text-sm text-[#6e7681]">Simple, cost-effective, perfect for our scale</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Single user per machine</span>
              <p className="text-sm text-[#6e7681]">VK runs locally - no team sharing needed initially</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">user_id on Supabase tables only</span>
              <p className="text-sm text-[#6e7681]">Local SQLite doesn&apos;t need user_id - it&apos;s per-machine</p>
            </div>
          </div>
        </div>
        <div className="bg-[#252525] rounded-lg p-4 mt-4">
          <p className="text-sm text-[#8b949e]">
            <strong className="text-[#e6edf3]">Key insight:</strong> We&apos;re not building true multi-tenancy.
            We&apos;re using Supabase for user authentication and cross-device preference sync.
            The &quot;tenant&quot; is just &quot;this user&quot; - simple owner-based RLS.
          </p>
        </div>
      </div>
    </div>
  );
}
