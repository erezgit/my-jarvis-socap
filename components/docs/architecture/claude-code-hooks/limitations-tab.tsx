"use client";

import { XCircle, Bug, ArrowRight, Shield } from "lucide-react";
import { limitations, knownIssues } from "./data";

export default function LimitationsTab() {
  return (
    <div className="space-y-6">
      {/* What Hooks Cannot Do */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">What Hooks Cannot Do</h2>

        <div className="space-y-2">
          {limitations.map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Known Issues */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Known Bugs & Issues</h2>

        <div className="space-y-3">
          {knownIssues.map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
              <div className="flex items-center gap-2 mb-2">
                <Bug className="w-4 h-4 text-[#f0883e]" />
                <span className="text-sm font-medium text-[#e6edf3]">{item.issue}</span>
              </div>
              <div className="flex items-center gap-2 ml-6">
                <ArrowRight className="w-3 h-3 text-[#6e7681]" />
                <span className="text-xs text-[#8b949e]">{item.workaround}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Environment-Specific Issues */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Environment-Specific Issues</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { env: "VSCode Extension", issue: "Notification hooks may not fire", color: "#58a6ff" },
            { env: "Remote/Web", issue: "CLAUDE_CODE_REMOTE=true indicates different context", color: "#3fb950" },
            { env: "Windows", issue: "Some path-related issues reported", color: "#f0883e" },
          ].map((item) => (
            <div
              key={item.env}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{ borderColor: item.color }}
            >
              <h3 className="text-sm font-medium mb-2" style={{ color: item.color }}>
                {item.env}
              </h3>
              <p className="text-xs text-[#6e7681]">{item.issue}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Security Considerations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Security Best Practices</h2>
        <div className="space-y-2">
          {[
            "Validate and sanitize inputs - Never trust input blindly",
            'Quote shell variables - Use "$VAR" not $VAR',
            "Block path traversal - Check for '..' in file paths",
            "Use absolute paths - Specify full paths using $CLAUDE_PROJECT_DIR",
            "Skip sensitive files - Don't process .env, .git/, keys",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <Shield className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* References */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">References</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Official Documentation</h3>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>code.claude.com/docs/en/hooks</div>
              <div>github.com/anthropics/claude-code</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Community Resources</h3>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>github.com/disler/claude-code-hooks-mastery</div>
              <div>github.com/hesreallyhim/awesome-claude-code</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
