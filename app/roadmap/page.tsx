"use client";

import { CheckCircle2, Rocket, Sparkles, Map } from "lucide-react";

export default function RoadmapPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
            <Map className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">Product Roadmap</h1>
            <p className="text-sm text-[#6e7681]">Development phases & feature planning</p>
          </div>
        </div>

        {/* ==================== CURRENT STATE ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Current State</h2>
            <span className="text-sm text-[#6e7681]">Shipped features</span>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Features in Production</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-[#3fb950] font-medium mb-3">Core Chat</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Chat interface with Claude
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Streaming responses
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Chat history persistence
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#3fb950] font-medium mb-3">File Management</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    File tree navigation
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Document preview
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    File upload
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#3fb950] font-medium mb-3">Voice</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Text-to-speech (ElevenLabs)
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Voice input
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#3fb950] font-medium mb-3">Authentication</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    Supabase auth integration
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                    User workspaces
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MVP ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Rocket className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">MVP</h2>
            <span className="text-sm text-[#6e7681]">Core features in progress</span>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">In Development</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-[#58a6ff] font-medium mb-3">Methodology Framework</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Structured discovery phase
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Planning templates
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Execution tracking
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#58a6ff] font-medium mb-3">Ticket System</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Ticket creation from chat
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Status tracking
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Progress visualization
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#58a6ff] font-medium mb-3">Enhanced Documents</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    MDX component support
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Interactive elements
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Real-time updates
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#58a6ff] font-medium mb-3">User Experience</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Onboarding flow
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    Domain-specific templates
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <span className="w-4 h-4 border border-gray-500 rounded"></span>
                    User preferences
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FUTURE VISION ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Sparkles className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Future Vision</h2>
            <span className="text-sm text-[#6e7681]">Long-term possibilities</span>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">The Vision</h3>
            <p className="text-gray-300 mb-4">
              A self-improving AI assistant that can modify its own interface, create new tools, and collaborate across teams.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Planned Features</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                My Jarvis App inside My Jarvis
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Multi-agent orchestration
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Custom tool creation
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Team collaboration features
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Plugin ecosystem
              </li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Ideas to Explore</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-[#a78bfa] pl-4">
                <h4 className="text-[#a78bfa] font-medium">Recursive Self-Improvement</h4>
                <p className="text-gray-300">
                  My Jarvis App running inside My Jarvis - the agent can modify its own dashboard and create new pages.
                </p>
              </div>
              <div className="border-l-4 border-[#f0883e] pl-4">
                <h4 className="text-[#f0883e] font-medium">Multi-Agent System</h4>
                <p className="text-gray-300">
                  Multiple specialized agents working together. Orchestrator dispatches to specialists.
                </p>
              </div>
              <div className="border-l-4 border-[#3fb950] pl-4">
                <h4 className="text-[#3fb950] font-medium">Tool Marketplace</h4>
                <p className="text-gray-300">
                  Users can create, share, and install custom tools and workflows.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-[#252525] rounded-lg p-6">
          <p className="text-gray-400 italic text-center">
            &quot;The Jarvis methodology transforms how teams work with AI - from occasional chat assistance to continuous collaborative development.&quot;
          </p>
        </section>
      </div>
    </div>
  );
}
