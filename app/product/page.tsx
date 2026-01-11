import { Package, Target, Users, Lightbulb } from "lucide-react";

// Product documentation categories
const productSections = [
  {
    icon: Target,
    title: "Vision & Mission",
    description: "What My Jarvis is building towards - AI assistants that help knowledge workers become agent developers",
    items: [
      { title: "Co-Intelligence Vision", desc: "Helping people create and own their own AI assistants" },
      { title: "Target User", desc: "Technical professionals who want AI-augmented workflows" },
      { title: "Value Proposition", desc: "From using AI to owning AI - the transformation journey" },
    ],
  },
  {
    icon: Users,
    title: "User Experience",
    description: "How users interact with Jarvis and what they can accomplish",
    items: [
      { title: "Onboarding Flow", desc: "First-time user experience and setup process" },
      { title: "Chat Interface", desc: "Conversational AI with file previews and tool execution" },
      { title: "Presentation Mode", desc: "Agent-controlled slides for demos and teaching" },
    ],
  },
  {
    icon: Package,
    title: "Features",
    description: "Current capabilities and what's being built",
    items: [
      { title: "File Operations", desc: "Create, edit, and preview files in the browser" },
      { title: "Tool Execution", desc: "Run bash commands, search the web, manage files" },
      { title: "Streaming Responses", desc: "Real-time character-by-character output" },
      { title: "Voice Messages", desc: "Audio responses for key moments" },
    ],
  },
  {
    icon: Lightbulb,
    title: "Roadmap",
    description: "What's planned for upcoming releases",
    items: [
      { title: "Agent Orchestration", desc: "Jarvis dispatching and monitoring sub-agents" },
      { title: "Dynamic UI Rendering", desc: "Agent-generated React components" },
      { title: "Multi-User Support", desc: "Team workspaces and collaboration" },
    ],
  },
];

export default function ProductPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Product Documentation</h1>
        <span className="text-xs text-[#6e7681]">My Jarvis</span>
      </div>

      {/* Hero Section */}
      <div className="px-5 py-6 border-b border-[#333] bg-[#1e1e1e]">
        <h2 className="text-xl font-bold text-[#e0e0e0] mb-2">My Jarvis</h2>
        <p className="text-sm text-[#8b949e] max-w-[600px]">
          An AI assistant platform that helps technical professionals become agent developers.
          Not just using AI - owning and customizing your own AI assistant.
        </p>
        <div className="flex gap-3 mt-4">
          <span className="px-3 py-1 bg-[#1a3b5c] text-[#58a6ff] text-xs rounded-full">In Development</span>
          <span className="px-3 py-1 bg-[#252525] text-[#8b949e] text-xs rounded-full">v2.0.x</span>
        </div>
      </div>

      {/* Product Sections */}
      <div className="p-5 max-w-[1000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {productSections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="bg-card rounded-lg p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#252525] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#58a6ff]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#e6edf3]">{section.title}</h3>
                    <p className="text-xs text-[#6e7681]">{section.description}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {section.items.map((item) => (
                    <div key={item.title} className="pl-4 border-l-2 border-[#333] hover:border-[#58a6ff] transition-colors">
                      <h4 className="text-sm font-medium text-[#c9d1d9]">{item.title}</h4>
                      <p className="text-xs text-[#7d8590]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Goals Section */}
        <div className="mt-8 bg-card rounded-lg p-5">
          <h3 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Current Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="finding">
              <div className="finding-title">Immediate</div>
              <p className="text-sm text-[#c9d1d9]">Get My Jarvis ready for initial users</p>
            </div>
            <div className="finding success">
              <div className="finding-title">3-Month Target</div>
              <p className="text-sm text-[#c9d1d9]">100 paying users at $10-20/month</p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            Product documentation is evolving as we build. For the latest, see the architecture docs.
          </p>
        </div>
      </div>
    </div>
  );
}
