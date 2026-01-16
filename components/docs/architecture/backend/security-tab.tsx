"use client";

import { Shield, Lock, CheckCircle2 } from "lucide-react";

export default function SecurityTab() {
  return (
    <div className="space-y-6">
      {/* Security Model */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Backend Security Model</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-[#3fb950]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Authentication</h3>
            </div>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                JWT validation on all user-scoped routes
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                5-minute token expiry for agents
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                Supabase RLS for database access
              </div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-5 h-5 text-[#58a6ff]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Isolation</h3>
            </div>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#58a6ff]" />
                User-specific containers on Fly.io
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#58a6ff]" />
                No cross-user data access
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#58a6ff]" />
                Persistent volumes per user
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Defense in Depth */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Defense in Depth</h2>

        <div className="space-y-3">
          {[
            { layer: "Network", measures: ["TLS 1.3 encryption", "Fly.io private network", "No public agent URLs"], color: "#58a6ff" },
            { layer: "Authentication", measures: ["Supabase Auth", "Short-lived JWT", "Server-side secrets"], color: "#3fb950" },
            { layer: "Authorization", measures: ["User ID validation", "Route-level checks", "Database RLS"], color: "#a78bfa" },
            { layer: "Data", measures: ["Encryption at rest", "No client-side secrets", "Isolated volumes"], color: "#f0883e" },
          ].map((item) => (
            <div
              key={item.layer}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
              style={{ borderColor: item.color }}
            >
              <div className="w-32">
                <span
                  className="text-sm font-medium px-3 py-1 rounded"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.layer}
                </span>
              </div>
              <div className="flex-1 flex gap-3">
                {item.measures.map((measure) => (
                  <span
                    key={measure}
                    className="text-xs bg-[#252525] px-2 py-1 rounded text-[#8b949e]"
                  >
                    {measure}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security Best Practices */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Implemented</h3>
            <div className="space-y-2">
              {[
                "JWT tokens generated server-side only",
                "Agent URLs never exposed to browser",
                "Parameterized database queries",
                "Request sanitization on all endpoints",
                "Environment-based secrets management",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f85149] mb-3">Avoided</h3>
            <div className="space-y-2">
              {[
                "No secrets in client-side code",
                "No logging of passwords/tokens",
                "No cross-user data access",
                "No direct database URLs exposed",
                "No sensitive data in error messages",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                  <span className="text-[#f85149]">✕</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
