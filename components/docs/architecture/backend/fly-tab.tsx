"use client";

import { Cloud, Play, Settings, Network, Activity } from "lucide-react";

const flyClientMethods = [
  { method: "createApp()", api: "REST", desc: "Create Fly app" },
  { method: "createVolume()", api: "REST", desc: "Provision volume" },
  { method: "createMachine()", api: "REST", desc: "Deploy machine" },
  { method: "updateMachine()", api: "REST", desc: "Update config" },
  { method: "waitForMachineStart()", api: "REST", desc: "Wait for start" },
  { method: "execCommand()", api: "REST", desc: "Run command" },
  { method: "restartMachine()", api: "REST", desc: "Restart machine" },
  { method: "allocateSharedIpv4()", api: "GraphQL", desc: "Get IPv4" },
  { method: "allocateIpv6()", api: "GraphQL", desc: "Get IPv6" },
  { method: "listIpAddresses()", api: "GraphQL", desc: "List IPs" },
];

const machineConfigCode = `// Machine Configuration - Auto-stop for cost savings
services: [{
  autostop: true,    // Stop when idle (Machines API)
  autostart: true,   // Wake on request (Machines API)
  concurrency: {
    type: "connections",
    hard_limit: 25,
    soft_limit: 20
  },
  checks: [{
    type: "http",
    path: "/health",
    interval: "10s",
    timeout: "2s"
  }]
}]`;

export default function FlyTab() {
  return (
    <div className="space-y-6">
      {/* Fly.io Client */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#f0883e]/20 flex items-center justify-center">
            <Cloud className="w-5 h-5 text-[#f0883e]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#f0883e]">Fly.io API Client</h2>
            <p className="text-xs text-[#6e7681] font-mono">/lib/fly/client.ts</p>
          </div>
        </div>

        <p className="text-sm text-[#8b949e] mb-6">
          Unified client for all Fly.io API operations. Combines REST (api.machines.dev) and
          GraphQL (api.fly.io/graphql) endpoints.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">REST API Methods</h3>
            <div className="space-y-2">
              {flyClientMethods.filter(m => m.api === "REST").map((method) => (
                <div key={method.method} className="flex items-center gap-2 text-xs">
                  <code className="text-[#58a6ff] font-mono bg-[#252525] px-2 py-0.5 rounded">
                    {method.method}
                  </code>
                  <span className="text-[#6e7681]">{method.desc}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">GraphQL API Methods</h3>
            <div className="space-y-2">
              {flyClientMethods.filter(m => m.api === "GraphQL").map((method) => (
                <div key={method.method} className="flex items-center gap-2 text-xs">
                  <code className="text-[#a78bfa] font-mono bg-[#252525] px-2 py-0.5 rounded">
                    {method.method}
                  </code>
                  <span className="text-[#6e7681]">{method.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Machine Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Machine Configuration</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Cost-optimized settings with auto-stop and auto-start for pay-per-use billing
        </p>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#3fb950]">
            <Play className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#3fb950]">autostart</div>
            <div className="text-xs text-[#6e7681]">true</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#f85149]">
            <Settings className="w-6 h-6 text-[#f85149] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#f85149]">autostop</div>
            <div className="text-xs text-[#6e7681]">true</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#58a6ff]">
            <Network className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#58a6ff]">connections</div>
            <div className="text-xs text-[#6e7681]">20-25</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2 border-[#a78bfa]">
            <Activity className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#a78bfa]">health check</div>
            <div className="text-xs text-[#6e7681]">/health @ 10s</div>
          </div>
        </div>

        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {machineConfigCode}
        </pre>
      </section>
    </div>
  );
}
