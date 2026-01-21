"use client";

import { ArrowRight, CheckCircle2, Circle, MessageSquare, Palette, Smartphone, Volume2, Sparkles, Eye, Play } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 7",
  title: "Chat UI Customization",
  status: "current",
  statusColor: "#ec4899",
  updatedDate: "January 21, 2026",
  updatedTime: "01:30",
  keyInsight: "User experience matters. Chat should feel like talking to Jarvis, not using a dev tool. Green bubbles for user, voice-style responses for Jarvis.",
};

// Tasks with completion status - synced with roadmap-data.ts
const tasks = [
  // Core chat UI tasks (from roadmap)
  { text: "Redesign chat bubbles: user messages in green bubbles (like my-jarvis-web)", done: false },
  { text: "Agent responses: voice message style with play button + short text summary", done: false },
  { text: "Add typing indicators and smooth animations", done: false },
  { text: "Match my-jarvis-web visual style - dark theme, clean typography", done: false },
  { text: "Remove any remaining terminal/code-like appearance from chat", done: false },
  { text: "Test on mobile viewport sizes", done: false },
  // Jarvis mode infrastructure (completed)
  { text: "Implement Jarvis mode UI adjustments (single workspace, sessions in sidebar)", done: true },
  { text: "Fix navigateToCreate for plus button in Jarvis mode", done: true },
  { text: "Auto-create Jarvis workspace on first load", done: true },
  { text: "History = Sessions UX (sessions list as chat history)", done: true },
];

// Visual style comparison
const styleComparison = {
  current: {
    name: "Current VK Style",
    color: "#6e7681",
    features: [
      "Terminal-like appearance",
      "Code-focused styling",
      "Monospace fonts",
      "Developer-oriented",
    ],
  },
  target: {
    name: "Target Jarvis Style",
    color: "#ec4899",
    features: [
      "Conversational bubbles",
      "Voice-first responses",
      "Clean, modern fonts",
      "User-friendly",
    ],
  },
};

// UI Components to modify
const uiComponents = [
  {
    name: "Chat Messages",
    description: "User = green bubble (right), Jarvis = dark bubble with voice player (left)",
    icon: MessageSquare,
    color: "#3fb950",
    status: "planned",
  },
  {
    name: "Voice Player",
    description: "Play button + waveform visualization for audio responses",
    icon: Volume2,
    color: "#ec4899",
    status: "planned",
  },
  {
    name: "Typing Indicator",
    description: "Animated dots when Jarvis is thinking/processing",
    icon: Sparkles,
    color: "#f59e0b",
    status: "planned",
  },
  {
    name: "Mobile Layout",
    description: "Responsive design for smaller viewports",
    icon: Smartphone,
    color: "#58a6ff",
    status: "planned",
  },
];

// Jarvis mode specific work completed
const jarvisModeWork = {
  title: "Jarvis Mode Foundation (Completed)",
  items: [
    {
      feature: "skip_worktree Flag",
      description: "VK already had this! Sessions run on main branch without creating worktrees.",
      file: "crates/services/src/services/workspace_manager.rs",
      status: "discovered",
    },
    {
      feature: "Auto-Create Workspace",
      description: "JarvisProvider automatically creates 'Jarvis' project and workspace on first load.",
      file: "my-jarvis-web-vk/src/contexts/JarvisProvider.tsx",
      status: "implemented",
    },
    {
      feature: "navigateToCreate Fix",
      description: "Plus button now creates sessions directly in Jarvis workspace, not tasks.",
      file: "my-jarvis-web-vk/src/components/Sidebar/WorkspaceList.tsx",
      status: "implemented",
    },
    {
      feature: "History = Sessions",
      description: "Sidebar shows sessions (conversation history) instead of workspaces.",
      file: "my-jarvis-web-vk/src/components/Sidebar/",
      status: "in-progress",
    },
  ],
};

// Chat bubble design
const chatBubbleDesign = `// User message (right side, green)
<div className="flex justify-end">
  <div className="bg-[#238636] text-white rounded-2xl rounded-br-sm px-4 py-2 max-w-[80%]">
    {message.content}
  </div>
</div>

// Jarvis response (left side, dark with voice)
<div className="flex justify-start">
  <div className="bg-[#252525] rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
    {/* Voice player */}
    <div className="flex items-center gap-3 mb-2">
      <button className="w-10 h-10 bg-[#ec4899] rounded-full flex items-center justify-center">
        <Play className="w-5 h-5 text-white" />
      </button>
      <div className="flex-1 h-8 bg-[#333] rounded-full overflow-hidden">
        {/* Waveform visualization */}
      </div>
    </div>
    {/* Text summary */}
    <p className="text-sm text-[#8b949e]">{message.summary}</p>
  </div>
</div>`;

export default function Phase7ChatUICustomizationTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header */}
      <section
        className="rounded-xl p-6 border"
        style={{ backgroundColor: `${phaseInfo.statusColor}10`, borderColor: `${phaseInfo.statusColor}30` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold" style={{ color: phaseInfo.statusColor }}>
              {phaseInfo.phase}
            </span>
            <span className="text-xl font-semibold text-[#e6edf3]">{phaseInfo.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <span className="text-sm text-[#6e7681]">{phaseInfo.updatedDate}</span>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
      </section>

      {/* Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className="text-sm text-[#e6edf3]">
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* What We're Building */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Transform the VK chat interface from a developer-focused terminal into a user-friendly
          conversational UI. Users should feel like they're talking to Jarvis, not using a code editor.
        </p>

        {/* Style Comparison */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border border-[#6e7681]/30">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="w-5 h-5 text-[#6e7681]" />
              <span className="text-sm font-medium text-[#6e7681]">{styleComparison.current.name}</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              {styleComparison.current.features.map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border border-[#ec4899]/30">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#ec4899]" />
              <span className="text-sm font-medium text-[#ec4899]">{styleComparison.target.name}</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              {styleComparison.target.features.map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Jarvis Mode Foundation (Completed Work) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
          {jarvisModeWork.title}
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Before styling the chat, we built the Jarvis mode foundation. This work was completed in
          January 2026 as preparation for UI customization.
        </p>
        <div className="space-y-3">
          {jarvisModeWork.items.map((item) => (
            <div key={item.feature} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{item.feature}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  item.status === 'implemented' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  item.status === 'discovered' ? 'bg-[#58a6ff]/20 text-[#58a6ff]' :
                  'bg-[#f59e0b]/20 text-[#f59e0b]'
                }`}>
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-1">{item.description}</p>
              <code className="text-xs text-[#6e7681]">{item.file}</code>
            </div>
          ))}
        </div>
      </section>

      {/* UI Components to Modify */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#ec4899]" />
          UI Components
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {uiComponents.map((component) => (
            <div key={component.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${component.color}20` }}
                >
                  <component.icon className="w-4 h-4" style={{ color: component.color }} />
                </div>
                <span className="text-sm font-medium text-[#e6edf3]">{component.name}</span>
              </div>
              <p className="text-xs text-[#8b949e]">{component.description}</p>
              <span className={`text-xs mt-2 inline-block px-2 py-0.5 rounded ${
                component.status === 'planned' ? 'bg-[#6e7681]/20 text-[#6e7681]' : 'bg-[#3fb950]/20 text-[#3fb950]'
              }`}>
                {component.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Chat Bubble Design */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#3fb950]" />
          Chat Bubble Design
        </h2>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{chatBubbleDesign}</pre>
        </div>

        {/* Visual Preview */}
        <div className="mt-4 bg-[#252525] rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Preview</h3>
          <div className="space-y-3">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-[#238636] text-white rounded-2xl rounded-br-sm px-4 py-2 max-w-[80%]">
                Hey Jarvis, can you help me with my dashboard?
              </div>
            </div>
            {/* Jarvis response */}
            <div className="flex justify-start">
              <div className="bg-[#333] rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-center gap-3 mb-2">
                  <button className="w-10 h-10 bg-[#ec4899] rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" />
                  </button>
                  <div className="flex-1 h-6 bg-[#444] rounded-full overflow-hidden flex items-center px-2 gap-0.5">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-[#ec4899] rounded-full"
                        style={{ height: `${Math.random() * 16 + 4}px` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#8b949e]">Of course! I'd be happy to help with your dashboard...</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="space-y-2">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Phase 6: Terminal Integration</span>
              <span className="text-xs text-[#3fb950] ml-auto">completed</span>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Jarvis Mode Foundation (skip_worktree, auto-create)</span>
              <span className="text-xs text-[#3fb950] ml-auto">completed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Next Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <ArrowRight className="w-5 h-5 text-[#ec4899] flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-sm text-[#e6edf3]">Finish History = Sessions UI</span>
              <p className="text-xs text-[#6e7681]">Replace workspace list with session list in sidebar</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ArrowRight className="w-5 h-5 text-[#ec4899] flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-sm text-[#e6edf3]">Implement chat bubble redesign</span>
              <p className="text-xs text-[#6e7681]">Green user bubbles, voice-style Jarvis responses</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ArrowRight className="w-5 h-5 text-[#ec4899] flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-sm text-[#e6edf3]">Add typing indicators</span>
              <p className="text-xs text-[#6e7681]">Animated dots while Jarvis is thinking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#ec4899]/10 rounded-xl p-6 border border-[#ec4899]/30">
        <h2 className="text-lg font-semibold text-[#ec4899] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Chat looks like my-jarvis-web - polished, conversational, not terminal-like.
          User messages in green bubbles, Jarvis responses with voice player and text summary.
          Mobile-friendly with smooth animations.
        </p>
      </section>
    </div>
  );
}
