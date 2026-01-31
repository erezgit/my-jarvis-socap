"use client";

import { GitBranch, Package, Bot, ArrowRight, ArrowDown, Cpu, HardDrive, MemoryStick, DollarSign } from "lucide-react";

const machineSpecs = [
  { label: "CPU", value: "2 × shared", icon: Cpu, color: "#58a6ff", note: "shared-cpu-2x" },
  { label: "RAM", value: "4 GB", icon: MemoryStick, color: "#3fb950", note: "4096 MB" },
  { label: "Volume", value: "6 GB", icon: HardDrive, color: "#a78bfa", note: "Persistent storage" },
  { label: "Cost", value: "~$22/mo", icon: DollarSign, color: "#f0883e", note: "Pay per use" },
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

      {/* Machine Specifications */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Machine Specifications</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Each user agent runs on a Fly.io machine with these specs:
        </p>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {machineSpecs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div key={spec.label} className="bg-[#252525] rounded-lg p-4 text-center">
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: spec.color }} />
                <div className="text-lg font-bold" style={{ color: spec.color }}>{spec.value}</div>
                <div className="text-xs text-[#e6edf3]">{spec.label}</div>
                <div className="text-xs text-[#6e7681] mt-1">{spec.note}</div>
              </div>
            );
          })}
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

      {/* Safe Operations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Safe Agent Operations</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Commands for managing deployed user agents. Full 11-step provisioning workflow is in{" "}
          <code className="text-[#a78bfa] bg-[#252525] px-1 rounded">Backend → Provisioning</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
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
