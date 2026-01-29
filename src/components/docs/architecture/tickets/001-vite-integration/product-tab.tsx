"use client";

import { Target, Users, Zap, CheckCircle2, XCircle } from "lucide-react";

export default function ProductTab() {
  return (
    <div className="space-y-6">
      {/* Goal */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Goal</h2>
        </div>
        <p className="text-sm text-[#8b949e] mb-4">
          Enable users to see a live, personalized React dashboard (my-jarvis-app) directly within
          the my-jarvis-web interface. When Jarvis edits files in my-jarvis-app, users see changes
          instantly via Vite's Hot Module Replacement.
        </p>
        <div className="bg-[#58a6ff]/10 rounded-lg p-4">
          <p className="text-sm text-[#58a6ff] font-medium">
            "The app is Jarvis's canvas. File edits = instant UI control."
          </p>
        </div>
      </section>

      {/* User Stories */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">User Stories</h2>
        </div>
        <div className="space-y-4">
          {[
            {
              as: "User",
              want: "see my personal dashboard in the file preview area",
              so: "I can view my knowledge, research, and Jarvis's work in a visual format",
            },
            {
              as: "User",
              want: "see instant updates when Jarvis edits my dashboard",
              so: "I feel like Jarvis is actively working with me, not just sending text",
            },
            {
              as: "Jarvis",
              want: "control the dashboard by editing React components",
              so: "I can present information visually instead of just in chat",
            },
            {
              as: "Developer",
              want: "the Vite dev server to run reliably on Fly.io",
              so: "users don't experience preview failures or delays",
            },
          ].map((story, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <p className="text-sm text-[#e6edf3]">
                <span className="text-[#3fb950]">As a</span> {story.as},{" "}
                <span className="text-[#58a6ff]">I want to</span> {story.want},{" "}
                <span className="text-[#f0883e]">so that</span> {story.so}.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Requirements */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Requirements</h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Functional */}
          <div>
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Functional</h3>
            <div className="space-y-2">
              {[
                "Preview shows my-jarvis-app in an iframe",
                "HMR updates appear in < 100ms",
                "Toggle between file preview and app preview",
                "Works on desktop and mobile",
                "Iframe handles errors gracefully",
              ].map((req, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                  {req}
                </div>
              ))}
            </div>
          </div>

          {/* Non-Functional */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Non-Functional</h3>
            <div className="space-y-2">
              {[
                "Vite server starts within 10 seconds",
                "Minimal memory footprint (< 200MB for Vite)",
                "WebSocket reconnects automatically",
                "Works through Fly.io proxy",
                "No additional cost per user",
              ].map((req, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                  <CheckCircle2 className="w-4 h-4 text-[#58a6ff] mt-0.5 flex-shrink-0" />
                  {req}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Out of Scope */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">Out of Scope</h2>
        <div className="space-y-2">
          {[
            "Production build mode (we use dev server intentionally for HMR)",
            "User editing my-jarvis-app directly (Jarvis controls it)",
            "Multiple simultaneous my-jarvis-app instances per user",
            "SSE migration (separate ticket)",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Success Criteria */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Success Criteria</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <ol className="space-y-3 text-sm text-[#e6edf3] list-decimal list-inside">
            <li>User can toggle to "App" view in the preview panel</li>
            <li>my-jarvis-app loads in iframe without errors</li>
            <li>When Jarvis edits a component, user sees change within 100ms</li>
            <li>Preview works after Fly.io machine wake (auto-start)</li>
            <li>No impact to existing file preview functionality</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
