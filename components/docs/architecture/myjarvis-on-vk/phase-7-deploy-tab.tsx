"use client";

import { ArrowRight, CheckCircle2, Rocket, Users, DollarSign, Activity, Trash2 } from "lucide-react";

// Phase 7: Deploy & Polish - PLANNED
// Content sourced from: roadmap-data.ts

export default function Phase7DeployTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#6e7681]/10 rounded-xl p-6 border border-[#6e7681]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#f85149]">Phase 7: Deploy & Polish</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#6e7681]/20 text-[#6e7681] font-medium">
            planned
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Deploy to production Fly.io with auto-stop/wake. Load testing, monitoring,
          admin dashboard. Target: 100+ users.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Production-ready system supporting 100+ users.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Production Fly.io deployment
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Auto-stop/wake with two-port config
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Load testing (50+ concurrent users)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Workspace cleanup automation
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Monitoring: process health, HMR latency
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#f85149]" />
            Admin dashboard for user management
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#3ecf8e] font-medium">After Phase 6</span> (hardening),
          we have a solid system. Now we deploy it and prepare for real users.
        </p>
        <div className="mt-4 bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/30">
          <p className="text-sm text-[#3fb950] font-medium">
            Goal: 100 paying users at $10-20/month within 3 months of launch
          </p>
        </div>
      </section>

      {/* Cost Note */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5" />
          Cost Structure
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20">
            <div className="text-sm font-medium text-[#f85149] mb-2">E2B (comparison)</div>
            <div className="text-2xl font-bold text-[#f85149] mb-1">$22/user/mo</div>
            <div className="text-xs text-[#6e7681]">If always-on</div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20">
            <div className="text-sm font-medium text-[#3fb950] mb-2">Fly.io (our choice)</div>
            <div className="text-2xl font-bold text-[#3fb950] mb-1">$2-5/user/mo</div>
            <div className="text-xs text-[#6e7681]">With auto-stop/wake</div>
          </div>
        </div>
        <p className="text-xs text-[#8b949e] text-center">
          Much cheaper than E2B's $22/user/month for persistent personal dashboards
        </p>
      </section>

      {/* 4. HOW section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Deploy to production Fly.io</div>
              <div className="text-xs text-[#6e7681]">Configure auto-stop/wake, verify two-port setup</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Verify two-port production config</div>
              <div className="text-xs text-[#6e7681]">Test that both ports work through Fly.io proxy</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Load testing</div>
              <div className="text-xs text-[#6e7681]">Verify isolation with 50+ concurrent users</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Workspace cleanup automation</div>
              <div className="text-xs text-[#6e7681]">Auto-cleanup inactive workspaces, manage disk space</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Set up monitoring</div>
              <div className="text-xs text-[#6e7681]">Vite process health, HMR latency metrics</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3ecf8e]/20 flex items-center justify-center text-[#3ecf8e] font-bold text-xs flex-shrink-0">6</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create admin dashboard</div>
              <div className="text-xs text-[#6e7681]">User management, instance provisioning, status overview</div>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring Checklist */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Monitoring Metrics
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#e6edf3] mb-1">Process Health</div>
            <div className="text-xs text-[#6e7681]">VK agent + Vite server uptime</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#e6edf3] mb-1">HMR Latency</div>
            <div className="text-xs text-[#6e7681]">Time from file change to iframe update</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#e6edf3] mb-1">Machine Wake Time</div>
            <div className="text-xs text-[#6e7681]">Time from sleep to ready</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#e6edf3] mb-1">Error Rate</div>
            <div className="text-xs text-[#6e7681]">HMR failures, compile errors</div>
          </div>
        </div>
      </section>

      {/* 6. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* Workspace Cleanup */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2 flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Workspace Cleanup Automation
          </h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// Supabase edge function: cleanup-workspaces
// Runs daily via cron

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_KEY')!
  );

  // Find inactive instances (no activity in 30 days)
  const { data: inactive } = await supabase
    .from('user_instances')
    .select('id, fly_app_name')
    .lt('last_activity', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));

  for (const instance of inactive || []) {
    // Stop Fly machine (keeps data, saves cost)
    await fetch(\`https://api.fly.io/apps/\${instance.fly_app_name}/machines/stop\`, {
      method: 'POST',
      headers: { Authorization: \`Bearer \${FLY_TOKEN}\` }
    });

    console.log(\`Stopped inactive machine: \${instance.fly_app_name}\`);
  }

  return new Response(JSON.stringify({ cleaned: inactive?.length || 0 }));
});`}</pre>
          </div>
        </div>

        {/* Admin Dashboard Query */}
        <div>
          <h3 className="text-sm font-medium text-[#3ecf8e] mb-2 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Admin Dashboard Query
          </h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`-- Admin dashboard: user overview
SELECT
  u.email,
  i.fly_app_name,
  i.status,
  i.last_activity,
  CASE
    WHEN i.last_activity > NOW() - INTERVAL '5 minutes' THEN 'active'
    WHEN i.last_activity > NOW() - INTERVAL '1 day' THEN 'recent'
    ELSE 'inactive'
  END as activity_status
FROM auth.users u
JOIN user_instances i ON u.id = i.user_id
ORDER BY i.last_activity DESC;

-- Machine status from Fly.io API
-- GET https://api.fly.io/v1/apps/{app}/machines
-- Returns: id, state (created, started, stopped), region, created_at`}</pre>
          </div>
        </div>
      </section>

      {/* 7. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Rocket className="w-4 h-4 text-[#f85149]" />
            fly.toml (production)
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-[#a78bfa]" />
            functions/cleanup-workspaces
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#58a6ff]" />
            Grafana dashboards
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Users className="w-4 h-4 text-[#3ecf8e]" />
            Admin panel components
          </div>
        </div>
      </section>

      {/* 8. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#3ecf8e]/20 rounded-lg px-3 py-2 text-sm text-[#3ecf8e]">
            Phase 6: Production Hardening
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f85149]/20 rounded-lg px-3 py-2 text-sm text-[#f85149] font-medium">
            Phase 7: Deploy & Polish (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
