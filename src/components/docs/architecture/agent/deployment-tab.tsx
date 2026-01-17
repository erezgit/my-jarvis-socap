"use client";

import { GitBranch, Package, Bot, ArrowRight, ArrowDown } from "lucide-react";

const provisioningSteps = [
  { num: "1", label: "Create App", desc: "fly apps create" },
  { num: "2", label: "Set Secrets", desc: "JWT, API keys" },
  { num: "3", label: "Create Volume", desc: "Persistent storage" },
  { num: "4", label: "Allocate IPs", desc: "IPv4 + IPv6" },
  { num: "5", label: "Create Machine", desc: "From prod image" },
  { num: "6", label: "Health Check", desc: "Verify /health" },
];

const machineConfigCode = `services: [{
  ports: [
    { port: 443, handlers: ["tls", "http"] },
    { port: 80, handlers: ["http"] }
  ],
  protocol: "tcp",
  internal_port: 10000,
  autostop: true,    // Cost optimization: stop when idle
  autostart: true,   // Resume on incoming request
  concurrency: {
    type: "connections",
    hard_limit: 25,
    soft_limit: 20
  },
  checks: [{
    type: "http",
    interval: "10s",
    timeout: "2s",
    grace_period: "5s",
    method: "get",
    path: "/health",
    protocol: "http",
    port: 10000
  }]
}]`;

const safeOperationsCode = `# Safe restart (affects users assigned to this agent)
fly machine restart --app [AGENT_APP_NAME]

# Safe deployment (updates agent for assigned users)
fly deploy --app [AGENT_APP_NAME]

# Safe status check
fly status --app [AGENT_APP_NAME]

# Health endpoint test
curl https://[USER_AGENT_URL]/health`;

const staticAppsCode = `// User instance lookup - routes to user's specific agent
async getUserApp(userId: string) {
  const instance = await this.databaseService
    .from('user_instances')
    .select('*')
    .eq('user_id', userId)
    .single()

  return {
    appUrl: instance.fly_app_url,  // DYNAMIC: User's assigned agent URL
    appName: instance.app_name,    // DYNAMIC: User's assigned agent name
    status: instance.status
  }
}`;

export default function DeploymentTab() {
  return (
    <div className="space-y-6">
      {/* Production Image Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Static Apps Deployment Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          User-specific pre-deployed agents serve authenticated users via database-driven proxy routing.
          <span className="text-[#3fb950] font-medium"> No dynamic infrastructure needed.</span>
        </p>

        {/* Architecture Diagram */}
        <div className="bg-[#1e1e1e] rounded-lg p-6 mb-6">
          <div className="text-center mb-6">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Production Image Flow</h3>

            {/* Top Row - Dev & Prod */}
            <div className="flex justify-center gap-8 mb-6">
              <div className="bg-[#252525] rounded-lg p-4 w-40">
                <GitBranch className="w-5 h-5 text-[#f0883e] mx-auto mb-2" />
                <div className="text-xs text-[#f0883e] font-medium">my-jarvis-dev</div>
                <div className="text-xs text-[#6e7681]">GitHub linked</div>
                <div className="text-xs text-[#6e7681]">For testing</div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#6e7681] self-center" />
              <div className="bg-[#3fb950]/10 rounded-lg p-4 w-40">
                <Package className="w-5 h-5 text-[#3fb950] mx-auto mb-2" />
                <div className="text-xs text-[#3fb950] font-medium">my-jarvis-prod</div>
                <div className="text-xs text-[#6e7681]">Stable image</div>
                <div className="text-xs text-[#6e7681]">Version tag</div>
              </div>
            </div>

            {/* Arrow Down */}
            <ArrowDown className="w-5 h-5 text-[#6e7681] mx-auto mb-4" />
            <div className="text-xs text-[#6e7681] mb-4">Provisioning creates from prod image</div>

            {/* Bottom Row - User Agents */}
            <div className="flex justify-center gap-4">
              {["erez", "yaron", "alon"].map((user) => (
                <div key={user} className="bg-[#a78bfa]/10 rounded-lg p-3 w-36">
                  <Bot className="w-4 h-4 text-[#a78bfa] mx-auto mb-1" />
                  <div className="text-xs text-[#a78bfa] font-medium">my-jarvis-{user}</div>
                  <div className="text-xs text-[#6e7681]">from prod v1.0</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Machine Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Machine Configuration via Machines API</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/admin/provisioning.ts</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {machineConfigCode}
          </pre>
        </div>

        {/* fly deploy vs Machines API */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#f0883e] mb-3">fly deploy (dev)</h4>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>Config source: fly.toml file</div>
              <div>Use case: Manual deployment</div>
              <div>IP allocation: Automatic</div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#58a6ff] mb-3">Machines API (provisioning)</h4>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>Config source: JSON in API request</div>
              <div>Use case: Automated provisioning</div>
              <div>IP allocation: Requires GraphQL</div>
            </div>
          </div>
        </div>
      </section>

      {/* Provisioning Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Provisioning Workflow</h2>

        <div className="flex items-center justify-between gap-2 mb-6">
          {provisioningSteps.map((step, i, arr) => (
            <div key={step.num} className="flex items-center gap-2 flex-1">
              <div className="flex-1 text-center">
                <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 text-[#a78bfa] flex items-center justify-center mx-auto mb-1 text-sm font-bold">
                  {step.num}
                </div>
                <div className="text-xs text-[#e6edf3] font-medium">{step.label}</div>
                <div className="text-xs text-[#6e7681]">{step.desc}</div>
              </div>
              {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />}
            </div>
          ))}
        </div>

        {/* Deployment Commands */}
        <div className="bg-[#252525] rounded-lg p-4">
          <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Safe Agent Operations</h4>
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {safeOperationsCode}
          </pre>
        </div>
      </section>

      {/* Static Apps Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Static Apps Service</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/lib/machines/static-apps-service.ts</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {staticAppsCode}
          </pre>
        </div>
      </section>
    </div>
  );
}
