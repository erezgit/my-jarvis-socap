"use client";

import { Users, Package, FolderOpen, Play } from "lucide-react";

const provisioningSteps = [
  { step: 1, name: "Generate secure password", status: "Local crypto", check: "Always new" },
  { step: 2, name: "Create Supabase auth user", status: "Supabase Admin API", check: "Skip if exists" },
  { step: 3, name: "Create Fly.io app", status: "Fly REST API", check: "Skip if exists" },
  { step: 4, name: "Allocate public IP addresses", status: "Fly GraphQL API", check: "Skip if exists" },
  { step: 5, name: "Create storage volume", status: "Fly REST API", check: "6GB, skip if exists" },
  { step: 6, name: "Deploy or update machine", status: "Fly Machines API", check: "2 CPU, 4GB RAM" },
  { step: 7, name: "Wait for machine to start", status: "Polling loop", check: "30s timeout" },
  { step: 8, name: "Create database instance mapping", status: "Supabase SQL", check: "Upsert pattern" },
  { step: 9, name: "Initialize workspace (setup-new-app.sh)", status: "fly exec", check: "Copies template + starts Vite" },
  { step: 10, name: "Restart machine", status: "Fly Machines API", check: "Apply changes" },
  { step: 11, name: "Verify health check", status: "HTTP GET /health", check: "60s timeout" },
];

// What Step 9 (setup-new-app.sh) actually does
const step9Details = [
  { task: "Copy CLAUDE.md, tools/, guides/", icon: FolderOpen, color: "#58a6ff" },
  { task: "Create my-jarvis/ structure (Docs, Tickets, Uploads)", icon: FolderOpen, color: "#3fb950" },
  { task: "Copy my-jarvis-app-basic template", icon: Package, color: "#f0883e" },
  { task: "npm install (with devDependencies)", icon: Package, color: "#a78bfa" },
  { task: "Start Vite dev server on port 5173", icon: Play, color: "#3fb950" },
];

const idempotentCode = `// Example: Step 6 - Deploy or update machine
const existingMachine = existingMachines.data?.find(m => m.name === "app");

if (existingMachine) {
  // Machine exists - UPDATE to ensure correct config
  await flyClient.updateMachine(appName, machineId, machineConfig);
  updateStep(6, "success", "Machine updated");
} else {
  // Create new machine
  await flyClient.createMachine(appName, machineConfig);
  updateStep(6, "success", "Machine created");
}`;

export default function ProvisionTab() {
  return (
    <div className="space-y-6">
      {/* 11-Step Provisioning */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-[#f85149]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#f85149]">11-Step User Provisioning</h2>
            <p className="text-xs text-[#6e7681] font-mono">/lib/admin/provisioning.ts</p>
          </div>
        </div>

        <p className="text-sm text-[#8b949e] mb-6">
          SSE streaming provisioning with idempotent design. Each step checks for existing resources
          before creating new ones.
        </p>

        <div className="grid grid-cols-3 gap-3">
          {provisioningSteps.map((step) => (
            <div
              key={step.step}
              className="bg-[#1e1e1e] rounded-lg p-3 border-l-2 border-[#f85149]"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-[#f85149]">{step.step}.</span>
                <span className="text-xs text-[#e6edf3]">{step.name}</span>
              </div>
              <p className="text-xs text-[#6e7681] font-mono">{step.status}</p>
              <p className="text-xs text-[#58a6ff]">{step.check}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Step 9 Details - What setup-new-app.sh Does */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Step 9: Initialize Workspace (setup-new-app.sh)</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          This script runs via <code className="text-[#f0883e] bg-[#252525] px-1 rounded">fly exec</code> and sets up the user&apos;s workspace:
        </p>
        <div className="grid grid-cols-5 gap-3">
          {step9Details.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.task} className="bg-[#252525] rounded-lg p-3 text-center">
                <Icon className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
                <div className="text-xs text-[#e6edf3]">{item.task}</div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 text-xs text-[#6e7681]">
          Script location: <code className="text-[#58a6ff]">/app/scripts/setup-new-app.sh</code> (in my-jarvis-agent)
        </div>
      </section>

      {/* Idempotent Design */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Idempotent Design Pattern</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Each step checks for existing resources before creation. Safe to re-run on failures.
        </p>

        <div className="bg-[#1e1e1e] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {idempotentCode}
          </pre>
        </div>
      </section>

      {/* Status Legend */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">SSE Status States</h2>
        <div className="flex items-center gap-6 justify-center">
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
    </div>
  );
}
