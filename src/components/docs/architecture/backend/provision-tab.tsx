"use client";

import { Users } from "lucide-react";

const provisioningSteps = [
  { step: 1, name: "Generate Password", status: "Local crypto", check: "Always new" },
  { step: 2, name: "Create Supabase User", status: "Supabase Admin API", check: "Skip if exists" },
  { step: 3, name: "Insert DB Record", status: "Supabase SQL", check: "Upsert pattern" },
  { step: 4, name: "Create Fly App", status: "Fly REST API", check: "Skip if exists" },
  { step: 5, name: "Create Volume", status: "Fly REST API", check: "Skip if exists" },
  { step: 6, name: "Allocate IP", status: "Fly GraphQL API", check: "Skip if exists" },
  { step: 7, name: "Set Secrets", status: "Fly REST API", check: "Always update" },
  { step: 8, name: "Deploy Machine", status: "Fly REST API", check: "Create or update" },
  { step: 9, name: "Wait for Start", status: "Polling loop", check: "30s timeout" },
  { step: 10, name: "Health Check", status: "HTTP GET /health", check: "5s timeout" },
  { step: 11, name: "Update Status", status: "Supabase SQL", check: "Set active" },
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
