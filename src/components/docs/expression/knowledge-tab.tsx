"use client";

import { Brain, FileCode, Sparkles, Layout, Eye, Zap, ArrowUp, CheckCircle2, Target } from "lucide-react";

// The evolution: From markdown to React components
// Rich visual knowledge that reduces friction for the brain to consume patterns

export default function KnowledgeTab() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#3fb950]/10 to-[#3fb950]/5 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#3fb950]/20">
            <Brain className="w-6 h-6 text-[#3fb950]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#e6edf3]">Knowledge</h1>
            <p className="text-sm text-[#8b949e]">Rich Visual Communication</p>
          </div>
        </div>
        <p className="text-sm text-[#e6edf3] leading-relaxed">
          Doing what we do now, but better. React components that display knowledge
          in visually rich ways - reducing friction so your brain can consume patterns faster.
        </p>
      </section>

      {/* Evolution Story */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <ArrowUp className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Evolution</h2>
        </div>

        <div className="space-y-4">
          {/* Stage 1: Markdown */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#6e7681]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#6e7681]/20 text-[#6e7681]">Before</span>
              <span className="text-sm font-medium text-[#8b949e]">Markdown Files</span>
            </div>
            <p className="text-xs text-[#6e7681]">
              Flat, linear, hard to structure. Memory as skill with markdown files.
              Knowledge dumped in text blocks - friction for the brain.
            </p>
          </div>

          {/* Stage 2: VS Code UI */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f59e0b]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#f59e0b]/20 text-[#f59e0b]">Then</span>
              <span className="text-sm font-medium text-[#f59e0b]">Claude Code / VS Code UI</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Better for code, but still code-focused. Terminal aesthetic.
              Good for developers, not optimized for knowledge consumption.
            </p>
          </div>

          {/* Stage 3: My Jarvis App */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#3fb950]/20 text-[#3fb950]">Now</span>
              <span className="text-sm font-medium text-[#3fb950]">My Jarvis App (React Components)</span>
            </div>
            <p className="text-xs text-[#e6edf3]">
              Visual, structured, living. Memory as React components with three layers.
              Knowledge displayed with visual hierarchy, colors, icons, sections.
              Brain consumes patterns with minimal friction.
            </p>
          </div>
        </div>
      </section>

      {/* What Changed */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5 text-[#f778ba]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What Changed</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <span className="text-sm font-medium text-[#f85149] block mb-3">Before: Text Dumps</span>
            <div className="bg-[#1a1a1a] rounded p-3 font-mono text-xs text-[#6e7681]">
              # Memory<br/>
              We are building My Jarvis...<br/>
              The architecture uses VK...<br/>
              Key files: container.rs...<br/>
              <span className="text-[#8b949e]">(walls of text)</span>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <span className="text-sm font-medium text-[#3fb950] block mb-3">Now: Visual Structure</span>
            <div className="bg-[#1a1a1a] rounded p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#f472b6]/20" />
                <span className="text-xs text-[#e6edf3]">Narrative</span>
                <span className="text-xs text-[#6e7681]">Story & context</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#58a6ff]/20" />
                <span className="text-xs text-[#e6edf3]">Structure</span>
                <span className="text-xs text-[#6e7681]">Decisions & flow</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#3fb950]/20" />
                <span className="text-xs text-[#e6edf3]">Reference</span>
                <span className="text-xs text-[#6e7681]">Facts & paths</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Goal */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Goal</h2>
        </div>

        <div className="bg-[#a78bfa]/10 rounded-lg p-4 border border-[#a78bfa]/30">
          <p className="text-sm text-[#e6edf3] mb-3">
            <strong>Reduce friction</strong> between information and understanding.
          </p>
          <p className="text-sm text-[#8b949e]">
            Your brain is pattern-matching machine. The better we display knowledge -
            with visual hierarchy, color coding, spatial organization - the faster
            you consume and understand. React components let us do exactly this.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Layout className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What Jarvis Can Express</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { name: "Tabs & Sections", desc: "Organized information", done: true },
            { name: "Progress Lists", desc: "✓ done / ○ pending", done: true },
            { name: "Color Coding", desc: "Status at a glance", done: true },
            { name: "Cards & Grids", desc: "Comparative layouts", done: true },
            { name: "Timelines", desc: "Sequential events", done: true },
            { name: "Code Blocks", desc: "Syntax highlighted", done: true },
            { name: "Flow Diagrams", desc: "Process visualization", done: true },
            { name: "Tables", desc: "Data comparison", done: true },
            { name: "Interactive UI", desc: "Buttons, toggles", done: true },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                {item.done ? (
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                ) : (
                  <div className="w-3 h-3 rounded-full border border-[#6e7681]" />
                )}
                <span className="text-xs font-medium text-[#e6edf3]">{item.name}</span>
              </div>
              <span className="text-xs text-[#6e7681]">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Improvement Areas */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Areas to Improve</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              area: "Information Density",
              desc: "More data in less space without overwhelming",
              priority: "high"
            },
            {
              area: "Contextual Navigation",
              desc: "Jump between related concepts seamlessly",
              priority: "high"
            },
            {
              area: "Search & Filter",
              desc: "Find specific knowledge instantly",
              priority: "medium"
            },
            {
              area: "Personalized Views",
              desc: "Adapt display to user's current focus",
              priority: "medium"
            },
            {
              area: "Animation & Transitions",
              desc: "Guide attention with motion",
              priority: "low"
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 flex items-start justify-between">
              <div>
                <span className="text-sm font-medium text-[#e6edf3]">{item.area}</span>
                <p className="text-xs text-[#8b949e] mt-1">{item.desc}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                item.priority === 'high' ? 'bg-[#f85149]/20 text-[#f85149]' :
                item.priority === 'medium' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' :
                'bg-[#6e7681]/20 text-[#6e7681]'
              }`}>
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <p className="text-sm text-[#e6edf3] italic text-center">
          "We really reduce the friction more and more to allow my brain to consume patterns.
          A whole new dimension of UI/UX design - just better for me, more and more."
        </p>
        <p className="text-xs text-[#6e7681] text-center mt-2">— Vision Statement, January 21, 2026</p>
      </section>
    </div>
  );
}
