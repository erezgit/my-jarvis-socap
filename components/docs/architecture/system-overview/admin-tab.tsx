"use client";

import { ArrowRight } from "lucide-react";

const provisioningSteps = [
  { step: 1, operation: "Generate secure password", api: "Local" },
  { step: 2, operation: "Create Supabase auth user", api: "Supabase Admin API" },
  { step: 3, operation: "Create Fly.io app", api: "Machines REST API" },
  { step: 4, operation: "Allocate public IPs", api: "GraphQL API" },
  { step: 5, operation: "Create storage volume", api: "Machines REST API" },
  { step: 6, operation: "Deploy or update machine", api: "Machines REST API" },
  { step: 7, operation: "Wait for machine start", api: "Machines REST API" },
  { step: 8, operation: "Create database mapping", api: "Supabase" },
  { step: 9, operation: "Initialize workspace", api: "Fly.io Exec API" },
  { step: 10, operation: "Restart machine", api: "Machines REST API" },
  { step: 11, operation: "Verify health check", api: "HTTP" },
];

export default function AdminTab() {
  return (
    <div className="space-y-6">
      {/* Admin Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
          Admin Provisioning Architecture
        </h2>

        <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
          <div className="grid grid-cols-3 gap-6">
            {/* Admin Page */}
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-4 text-center">
              <div className="text-[#58a6ff] font-bold mb-2">Admin Page</div>
              <div className="text-[#8b949e]">(/admin)</div>
              <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                <div>• PIN Entry</div>
                <div>• Create User Form</div>
                <div>• SSE Progress</div>
              </div>
            </div>

            {/* Provisioning Service */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-4 text-center">
              <div className="text-[#3fb950] font-bold mb-2">Provisioning</div>
              <div className="text-[#8b949e]">Service</div>
              <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                <div>• 11-Step Orchestrator</div>
                <div>• Real-time Progress</div>
                <div>• Idempotent Steps</div>
              </div>
            </div>

            {/* Fly.io */}
            <div className="bg-[#f0883e]/10 border border-[#f0883e] rounded-lg p-4 text-center">
              <div className="text-[#f0883e] font-bold mb-2">Fly.io</div>
              <div className="text-[#8b949e]">Infrastructure</div>
              <div className="mt-3 space-y-1 text-[#6e7681] text-left">
                <div>• my-jarvis-prod</div>
                <div>• my-jarvis-{`{user}`}</div>
                <div>• Stable Image</div>
              </div>
            </div>
          </div>

          {/* Arrows */}
          <div className="flex justify-center items-center gap-8 mt-4 text-[#6e7681]">
            <ArrowRight className="w-4 h-4" />
            <span>SSE Updates</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </section>

      {/* 11-Step Process */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">11-Step Provisioning Process</h2>

        <div className="grid grid-cols-2 gap-3">
          {provisioningSteps.map((step) => (
            <div
              key={step.step}
              className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
            >
              <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 text-[#3fb950] flex items-center justify-center text-sm font-bold flex-shrink-0">
                {step.step}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-[#e6edf3] truncate">{step.operation}</div>
                <div className="text-xs text-[#6e7681]">{step.api}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Implementation Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Implementation Files</h2>
        <div className="space-y-2 font-mono text-sm">
          {[
            { path: "/app/admin/page.tsx", desc: "Admin UI with PIN gate" },
            { path: "/lib/admin/provisioning.ts", desc: "11-step orchestrator" },
            { path: "/lib/fly/client.ts", desc: "Unified Fly.io API client" },
            { path: "/lib/admin/database.ts", desc: "User instance management" },
          ].map((file) => (
            <div key={file.path} className="flex items-center justify-between bg-[#252525] rounded-lg p-3">
              <code className="text-[#58a6ff]">{file.path}</code>
              <span className="text-xs text-[#6e7681]">{file.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
