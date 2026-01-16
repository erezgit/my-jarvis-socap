"use client";

import { Activity, Send, Receipt, HardDrive, BarChart3, ArrowRight } from "lucide-react";

const tokenCode = `// Token extraction and persistence
async function saveTokenUsage(userId: string, tokenData: TokenUsageData) {
  const tokenService = new TokenUsageService(userId)
  await tokenService.processSessionUsage({
    sessionId,
    inputTokens: Number(tokenData.usage.input_tokens),
    outputTokens: Number(tokenData.usage.output_tokens),
    cacheCreationTokens: Number(tokenData.usage.cache_creation_tokens),
    sessionStartedAt: sessionStartTimes.get(sessionId)
  })
}`;

export default function TokensTab() {
  return (
    <div className="space-y-6">
      {/* Token Usage Tracking */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#f85149]/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#f85149]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#f85149]">Token Usage Service</h2>
            <p className="text-xs text-[#6e7681] font-mono">
              /app/lib/token-tracking/token-usage-service.ts
            </p>
          </div>
        </div>

        <p className="text-sm text-[#8b949e] mb-6">
          Streaming token extraction from AI responses with asynchronous persistence and retry logic
        </p>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "Input Tokens", value: "Prompt size", color: "#58a6ff", icon: Send },
            { label: "Output Tokens", value: "Response size", color: "#3fb950", icon: Receipt },
            { label: "Cache Tokens", value: "Cached context", color: "#a78bfa", icon: HardDrive },
            { label: "Cost", value: "USD estimate", color: "#f0883e", icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
                style={{ borderColor: item.color }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                  <span className="text-sm font-medium text-[#e6edf3]">{item.label}</span>
                </div>
                <p className="text-xs text-[#6e7681]">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-[#252525] rounded-lg p-4">
          <h4 className="text-sm font-medium text-[#e6edf3] mb-4">Processing Pipeline</h4>
          <div className="flex items-center justify-between gap-2">
            {[
              { step: "Extract", desc: "Parse from stream" },
              { step: "Calculate", desc: "Apply pricing" },
              { step: "Dedupe", desc: "Check session" },
              { step: "Persist", desc: "Database upsert" },
              { step: "Report", desc: "Frontend update" },
            ].map((item, i, arr) => (
              <div key={item.step} className="flex items-center gap-2 flex-1">
                <div className="flex-1 text-center">
                  <div className="bg-[#f85149]/10 rounded-lg px-3 py-2 mb-1">
                    <span className="text-xs font-medium text-[#f85149]">{item.step}</span>
                  </div>
                  <span className="text-xs text-[#6e7681]">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#6e7681] flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Token Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Token Processing Code</h2>
        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {tokenCode}
        </pre>
      </section>
    </div>
  );
}
