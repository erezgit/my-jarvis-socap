"use client";

import { Lock, Shield, KeyRound, CheckCircle2 } from "lucide-react";

const securityConsiderations = [
  {
    name: "JWT Authentication",
    icon: Lock,
    color: "#f0883e",
    description: "Secure agent communication through Static proxy",
    measures: [
      "JWT tokens generated server-side only",
      "Agent URL never exposed to browser",
      "Automatic token refresh on expiry",
      "Supabase session validation",
    ],
  },
  {
    name: "Input Sanitization",
    icon: Shield,
    color: "#f85149",
    description: "All user inputs sanitized before processing",
    measures: [
      "React's default XSS escaping",
      "File upload type restrictions",
      "URL validation for external links",
      "Sandboxed file preview rendering",
    ],
  },
  {
    name: "Admin Protection",
    icon: KeyRound,
    color: "#a78bfa",
    description: "PIN-protected admin interface",
    measures: [
      "Environment-configured PIN code",
      "No admin routes without PIN auth",
      "Password visibility toggles",
      "Secure credential display",
    ],
  },
];

export default function SecurityTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-6">Security Considerations</h2>

        <div className="space-y-4">
          {securityConsiderations.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.name}
                className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                style={{ borderColor: sec.color }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${sec.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: sec.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold" style={{ color: sec.color }}>
                      {sec.name}
                    </h3>
                    <p className="text-xs text-[#6e7681]">{sec.description}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {sec.measures.map((measure, i) => (
                    <div
                      key={i}
                      className="text-xs text-[#8b949e] flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                    >
                      <Shield className="w-3 h-3 flex-shrink-0" style={{ color: sec.color }} />
                      {measure}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Security Best Practices */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Do</h3>
            <div className="space-y-2">
              {[
                "Use JWT tokens for agent auth (server-generated)",
                "Validate all file uploads (type + size)",
                "Implement CSP headers via Next.js",
                "Use Supabase session for auth state",
                "Clear sensitive data on logout",
              ].map((item, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f85149] mb-3">Never</h3>
            <div className="space-y-2">
              {[
                "Expose agent URL or JWT to browser console",
                "Store credentials in localStorage",
                "Trust client-side validation alone",
                "Render unsanitized user content",
                "Log sensitive data to console in production",
              ].map((item, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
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
