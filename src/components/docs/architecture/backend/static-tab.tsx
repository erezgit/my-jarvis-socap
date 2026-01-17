"use client";

import { Server, Key, Shield, Lock, Clock } from "lucide-react";

const staticAppsCode = `// Static Apps Service - getUserApp()
// Location: /lib/machines/static-apps-service.ts

async getUserApp(userId: string) {
  // Query user_instances table for THIS user's specific agent
  const instance = await this.databaseService
    .from('user_instances')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (!instance) {
    throw new Error(\`No agent assigned to user \${userId}\`)
  }

  return {
    instanceId: instance.instance_id,
    appName: instance.app_name,
    appUrl: instance.fly_app_url, // DYNAMIC: Each user has own URL
    status: instance.status
  }
}`;

const jwtCode = `// Agent Token Generation - 5-minute expiry
// Location: /lib/machines/static-apps-service.ts

generateAgentToken(userId: string, instanceId?: string, flyAppName?: string): string {
  return jwt.sign(
    {
      userId,
      instanceId: instanceId || flyAppName,
      flyAppName: flyAppName,
      iat: Math.floor(Date.now() / 1000)
    },
    this.jwtSecret,
    { expiresIn: '5m' } // Short-lived for security
  )
}`;

export default function StaticTab() {
  return (
    <div className="space-y-6">
      {/* Static Apps Service */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
            <Server className="w-5 h-5 text-[#58a6ff]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#58a6ff]">Static Apps Service</h2>
            <p className="text-xs text-[#6e7681] font-mono">
              /lib/machines/static-apps-service.ts
            </p>
          </div>
        </div>

        <p className="text-sm text-[#8b949e] mb-6">
          Database-first static app lookup with single source of truth. No dynamic container creation -
          pure database lookup for pre-deployed agent routing.
        </p>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { step: "1", label: "Database Query", desc: "user_instances table" },
            { step: "2", label: "URL Mapping", desc: "Extract fly_app_url" },
            { step: "3", label: "Token Generation", desc: "5-minute JWT" },
            { step: "4", label: "Proxy Routing", desc: "Forward to agent" },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="bg-[#58a6ff]/10 rounded-lg p-4 mb-2">
                <div className="text-lg font-bold text-[#58a6ff] mb-1">{item.step}</div>
                <div className="text-xs font-medium text-[#e6edf3]">{item.label}</div>
              </div>
              <div className="text-xs text-[#6e7681]">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* getUserApp Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">getUserApp() Implementation</h2>
        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {staticAppsCode}
        </pre>
      </section>

      {/* JWT Token Generation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#3fb950]/20 flex items-center justify-center">
            <Key className="w-5 h-5 text-[#3fb950]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#3fb950]">Agent Token Generation</h2>
            <p className="text-xs text-[#6e7681]">Short-lived JWT for agent authentication</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <Clock className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-lg font-bold text-[#3fb950]">5 min</div>
            <div className="text-xs text-[#6e7681]">Token Expiry</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <Shield className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-sm font-bold text-[#58a6ff]">HS256</div>
            <div className="text-xs text-[#6e7681]">Algorithm</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
            <Lock className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-sm font-bold text-[#a78bfa]">Server-Only</div>
            <div className="text-xs text-[#6e7681]">Secret Storage</div>
          </div>
        </div>

        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {jwtCode}
        </pre>
      </section>
    </div>
  );
}
