"use client";

import { Target, CheckCircle2, Zap } from "lucide-react";

export default function ProductTab() {
  return (
    <div className="space-y-6">
      {/* Goal */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Goal</h2>
        </div>
        <div className="bg-[#58a6ff]/10 rounded-lg p-4 mb-4">
          <p className="text-lg text-[#58a6ff] font-medium">
            "The app is Jarvis's canvas. File edits = instant UI control."
          </p>
        </div>
        <p className="text-sm text-[#8b949e]">
          Users see a live React dashboard (my-jarvis-app) in the preview panel.
          When the agent edits files, users see changes instantly via Vite HMR.
        </p>
      </section>

      {/* Two Goals */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Two Goals</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">1. Vite Server with HMR</h3>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Vite dev server runs inside each user's Fly.io container</li>
              <li>• WebSocket proxy relays HMR messages to browser iframe</li>
              <li>• Agent edits React files → browser updates in milliseconds</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">2. Create New App Flow</h3>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Admin provisions new user from admin panel</li>
              <li>• Fly.io machine spins up with Vite + my-jarvis-app</li>
              <li>• User opens app → sees live dashboard with working HMR</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Success Criteria */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Success Criteria</h2>
        <div className="space-y-2">
          {[
            "User can toggle to 'App' view in preview panel",
            "my-jarvis-app loads in iframe without errors",
            "Agent edits a component → user sees change instantly",
            "Works after Fly.io machine wake (auto-start)",
            "Works for newly provisioned users on first load",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
