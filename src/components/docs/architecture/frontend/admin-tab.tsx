"use client";

import { Users, CheckCircle2, Lock } from "lucide-react";

const provisioningSteps = [
  { step: 1, name: "Generate Password", api: "Local crypto" },
  { step: 2, name: "Create Supabase User", api: "Supabase Admin API" },
  { step: 3, name: "Insert DB Record", api: "Supabase SQL" },
  { step: 4, name: "Create Fly App", api: "Fly.io GraphQL" },
  { step: 5, name: "Create Volume", api: "Fly.io GraphQL" },
  { step: 6, name: "Allocate IP", api: "Fly.io GraphQL" },
  { step: 7, name: "Set Secrets", api: "Fly.io GraphQL" },
  { step: 8, name: "Deploy Machine", api: "Fly.io Machine API" },
  { step: 9, name: "Initialize Volume", api: "SSH + script" },
  { step: 10, name: "Health Check", api: "HTTP GET /health" },
  { step: 11, name: "Update Status", api: "Supabase SQL" },
];

const sseCode = `// Admin page SSE consumption for real-time provisioning
const eventSource = new EventSource(
  \`/api/admin/provision?username=\${username}\`
)

eventSource.onmessage = (event) => {
  const steps = JSON.parse(event.data)
  // Update UI with step status: pending/running/success/error
  setProvisioningSteps(steps)
}

eventSource.addEventListener('complete', (event) => {
  const result = JSON.parse(event.data)
  // Show credentials: email, password, appUrl
  setCredentials(result)
  eventSource.close()
})

eventSource.addEventListener('error', (event) => {
  const error = JSON.parse(event.data)
  setError(error.message)
  eventSource.close()
})`;

export default function AdminTab() {
  return (
    <div className="space-y-6">
      {/* Admin Interface Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-[#f85149]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#f85149]">Admin Interface</h2>
            <p className="text-xs text-[#6e7681] font-mono">/app/admin/page.tsx</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Key Features</h3>
            <div className="space-y-2">
              {[
                "PIN-protected access gate",
                "User creation form with username validation",
                "Real-time SSE progress streaming",
                "11-step provisioning status display",
                "User list with password management",
                "Password visibility toggles",
              ].map((feature, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#f85149]" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Security Measures</h3>
            <div className="space-y-2">
              {[
                "Environment-configured PIN code",
                "No admin routes without PIN auth",
                "Server-side password generation",
                "Secure credential display pattern",
                "Session-based access control",
                "No credentials in browser storage",
              ].map((measure, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                  <Lock className="w-3 h-3 text-[#f0883e]" />
                  {measure}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SSE Provisioning Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">SSE Provisioning Steps</h2>
        <p className="text-sm text-[#6e7681] mb-6">
          Real-time streaming updates show each step&apos;s status during user provisioning
        </p>

        <div className="grid grid-cols-3 gap-3">
          {provisioningSteps.map((step) => (
            <div
              key={step.step}
              className="bg-[#1e1e1e] rounded-lg p-3 border-l-2 border-[#58a6ff]"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-[#58a6ff]">{step.step}.</span>
                <span className="text-xs text-[#e6edf3]">{step.name}</span>
              </div>
              <p className="text-xs text-[#6e7681] font-mono">{step.api}</p>
            </div>
          ))}
        </div>

        {/* Status Legend */}
        <div className="mt-6 flex items-center gap-4 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#6e7681]" />
            <span className="text-xs text-[#6e7681]">pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#58a6ff] animate-pulse" />
            <span className="text-xs text-[#58a6ff]">running</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
            <span className="text-xs text-[#3fb950]">success</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f0883e]" />
            <span className="text-xs text-[#f0883e]">skipped</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f85149]" />
            <span className="text-xs text-[#f85149]">error</span>
          </div>
        </div>
      </section>

      {/* SSE Code Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">SSE Consumption Pattern</h2>
        <pre className="bg-[#1a1a1a] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {sseCode}
        </pre>
      </section>
    </div>
  );
}
