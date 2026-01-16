"use client";

import { MessageSquare, Settings, Coins, RefreshCw, Layers, Box, CheckCircle2 } from "lucide-react";

const contextProviders = [
  {
    name: "ChatStateContext",
    icon: MessageSquare,
    color: "#58a6ff",
    purpose: "Conversation state and message streaming",
    state: [
      "messages: Message[]",
      "isStreaming: boolean",
      "pendingToolApprovals: ToolOp[]",
      "conversationId: string",
    ],
    actions: ["sendMessage()", "approveToolOp()", "cancelStream()", "clearHistory()"],
  },
  {
    name: "SettingsContext",
    icon: Settings,
    color: "#a78bfa",
    purpose: "User preferences and panel configuration",
    state: [
      "panelWidths: { left, center, right }",
      "theme: 'dark' | 'light'",
      "voiceEnabled: boolean",
      "autoPlayVoice: boolean",
    ],
    actions: ["updatePanelWidth()", "toggleVoice()", "resetToDefaults()"],
  },
  {
    name: "TokenUsageContext",
    icon: Coins,
    color: "#3fb950",
    purpose: "Real-time token consumption monitoring",
    state: [
      "tokensUsed: number",
      "tokenLimit: number",
      "costEstimate: number",
      "usageHistory: Usage[]",
    ],
    actions: ["trackUsage()", "resetCounter()", "getUsageReport()"],
  },
];

const stateStrategies = [
  {
    name: "TanStack Query",
    category: "Server State",
    color: "#f0883e",
    icon: RefreshCw,
    config: "staleTime: 5 minutes",
    features: [
      "Automatic background refetching",
      "Cache invalidation on file changes",
      "Optimistic updates for chat messages",
      "Request deduplication",
    ],
    useCases: ["File tree data", "Chat history", "Infrastructure status"],
  },
  {
    name: "React Context",
    category: "Client State",
    color: "#58a6ff",
    icon: Layers,
    config: "Provider hierarchy",
    features: [
      "ChatStateContext for messages",
      "SettingsContext for preferences",
      "TokenUsageContext for limits",
      "No prop drilling across layouts",
    ],
    useCases: ["Chat state", "Panel widths", "Voice settings"],
  },
  {
    name: "Component State",
    category: "Local State",
    color: "#a78bfa",
    icon: Box,
    config: "useState/useReducer",
    features: [
      "Form input values",
      "Modal/dropdown open state",
      "File selection state",
      "Animation triggers",
    ],
    useCases: ["Input fields", "UI toggles", "Temporary state"],
  },
];

export default function StateTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">
          State Management Architecture
        </h2>
        <p className="text-sm text-[#6e7681] mb-6">
          Multi-layer approach: TanStack Query for server state, Context for global UI, component state for local
        </p>

        <div className="space-y-4">
          {stateStrategies.map((strategy) => {
            const Icon = strategy.icon;
            return (
              <div key={strategy.name} className="bg-[#1e1e1e] rounded-lg p-5">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${strategy.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: strategy.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-base font-medium" style={{ color: strategy.color }}>
                        {strategy.name}
                      </h3>
                      <span className="text-xs bg-[#252525] px-2 py-1 rounded text-[#6e7681]">
                        {strategy.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#6e7681] font-mono mt-1">{strategy.config}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-medium text-[#6e7681] mb-2">Features:</h4>
                    <div className="space-y-1">
                      {strategy.features.map((feature, i) => (
                        <div key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                          <CheckCircle2 className="w-3 h-3" style={{ color: strategy.color }} />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-[#6e7681] mb-2">Use Cases:</h4>
                    <div className="flex flex-wrap gap-1">
                      {strategy.useCases.map((useCase, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded"
                          style={{ backgroundColor: `${strategy.color}20`, color: strategy.color }}
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Context Providers */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Context Providers</h2>

        <div className="space-y-4">
          {contextProviders.map((ctx) => {
            const Icon = ctx.icon;
            return (
              <div
                key={ctx.name}
                className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                style={{ borderColor: ctx.color }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${ctx.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: ctx.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-mono" style={{ color: ctx.color }}>
                      {ctx.name}
                    </h3>
                    <p className="text-xs text-[#6e7681]">{ctx.purpose}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-medium text-[#6e7681] mb-2">State:</h4>
                    <div className="bg-[#252525] rounded-lg p-3 space-y-1">
                      {ctx.state.map((s, i) => (
                        <div key={i} className="text-xs font-mono text-[#8b949e]">{s}</div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-[#6e7681] mb-2">Actions:</h4>
                    <div className="flex flex-wrap gap-1">
                      {ctx.actions.map((action, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono px-2 py-1 rounded"
                          style={{ backgroundColor: `${ctx.color}20`, color: ctx.color }}
                        >
                          {action}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Provider Hierarchy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Provider Hierarchy</h2>
        <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
          <div className="text-[#6e7681]">{`<`}<span className="text-[#f0883e]">QueryClientProvider</span>{`>`}</div>
          <div className="pl-4 text-[#6e7681]">{`<`}<span className="text-[#a78bfa]">SettingsContext.Provider</span>{`>`}</div>
          <div className="pl-8 text-[#6e7681]">{`<`}<span className="text-[#58a6ff]">ChatStateContext.Provider</span>{`>`}</div>
          <div className="pl-12 text-[#6e7681]">{`<`}<span className="text-[#3fb950]">TokenUsageContext.Provider</span>{`>`}</div>
          <div className="pl-16 text-[#e6edf3]">{`<ResponsiveLayout />`}</div>
          <div className="pl-12 text-[#6e7681]">{`</`}<span className="text-[#3fb950]">TokenUsageContext.Provider</span>{`>`}</div>
          <div className="pl-8 text-[#6e7681]">{`</`}<span className="text-[#58a6ff]">ChatStateContext.Provider</span>{`>`}</div>
          <div className="pl-4 text-[#6e7681]">{`</`}<span className="text-[#a78bfa]">SettingsContext.Provider</span>{`>`}</div>
          <div className="text-[#6e7681]">{`</`}<span className="text-[#f0883e]">QueryClientProvider</span>{`>`}</div>
        </div>
      </section>
    </div>
  );
}
