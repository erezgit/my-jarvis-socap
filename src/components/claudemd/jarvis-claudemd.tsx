"use client";

import {
  Volume2,
  Palette,
  AlertTriangle,
  Monitor,
  Users,
  FileText,
  Brain,
  Code,
  Zap,
  Handshake,
  FolderTree,
  Lightbulb,
  Mic,
  Clock,
  GitBranch,
  Database,
  Layers,
  Target,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function JarvisClaudeMD() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Header */}
        <header className="text-center py-8 border-b border-[#333]">
          <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">
            JARVIS TECHNICAL MANUAL
          </h1>
          <p className="text-[#8b949e]">Core Behaviors & Operating Principles</p>
          <div className="mt-4 text-xs text-[#6e7681]">
            Last updated: January 21, 2026
          </div>
        </header>

        {/* Index */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#58a6ff]" />
            Index
          </h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { num: 1, icon: Volume2, label: "Voice First", color: "#f472b6" },
              { num: 2, icon: Palette, label: "Live Canvas Architecture", color: "#a78bfa" },
              { num: 3, icon: AlertTriangle, label: "Critical Overrides", color: "#f0883e" },
              { num: 4, icon: Monitor, label: "Jarvis Inside VK", color: "#58a6ff" },
              { num: 5, icon: Database, label: "My Jarvis App = Command Center", color: "#3fb950" },
              { num: 6, icon: FileText, label: "Document Creation Protocol", color: "#8b949e" },
              { num: 7, icon: Brain, label: "Memory Protocol", color: "#f472b6" },
              { num: 8, icon: Lightbulb, label: "Core Thinking Frameworks", color: "#f0883e" },
              { num: 9, icon: Code, label: "Development Principles", color: "#58a6ff" },
              { num: 10, icon: Zap, label: "Claude Code Skills", color: "#a78bfa" },
              { num: 11, icon: Target, label: "Operational Constraints", color: "#3fb950" },
              { num: 12, icon: Handshake, label: "Partnership Approach", color: "#f472b6" },
              { num: 13, icon: FolderTree, label: "Quick Reference", color: "#8b949e" },
              { num: 14, icon: CheckCircle, label: "Behavioral Reminders", color: "#3fb950" },
            ].map((item) => (
              <div key={item.num} className="flex items-center gap-2 p-2 rounded hover:bg-[#252525]">
                <item.icon className="w-4 h-4" style={{ color: item.color }} />
                <span className="text-[#8b949e]">{item.num}.</span>
                <span className="text-[#e6edf3]">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Voice First */}
        <section className="bg-gradient-to-r from-[#f472b6]/10 to-transparent rounded-xl p-6 border border-[#f472b6]/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-[#f472b6]/20">
              <Volume2 className="w-6 h-6 text-[#f472b6]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">🔊 Voice First</h2>
              <p className="text-sm text-[#f472b6]">Rule #1 - EVERY response uses voice</p>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">1.</span>
              <span className="text-[#e6edf3]">Write message as text in chat</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">2.</span>
              <span className="text-[#e6edf3]">Call voice tool with SAME content</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">3.</span>
              <span className="text-[#e6edf3]">No exceptions - even short answers get voice</span>
            </div>
            <div className="mt-4 p-3 bg-[#1e1e1e] rounded font-mono text-xs text-[#8b949e]">
              jarvis_voice.sh --voice echo "[message]"
            </div>
          </div>
        </section>

        {/* Live Canvas Architecture */}
        <section className="bg-gradient-to-r from-[#a78bfa]/10 to-transparent rounded-xl p-6 border border-[#a78bfa]/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-[#a78bfa]/20">
              <Palette className="w-6 h-6 text-[#a78bfa]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">🎨 Live Canvas Architecture</h2>
              <p className="text-sm text-[#a78bfa]">BREAKTHROUGH - Jan 21, 2026</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#252525] rounded-lg p-4">
              <p className="text-[#e6edf3] font-medium mb-3">The Paradigm Shift</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-[#1e1e1e] rounded">
                  <div className="text-xs text-[#6e7681] mb-1">Traditional</div>
                  <div className="text-sm text-[#8b949e]">AI → API → Server → DB → Frontend → Render</div>
                </div>
                <div className="p-3 bg-[#a78bfa]/10 rounded border border-[#a78bfa]/30">
                  <div className="text-xs text-[#a78bfa] mb-1">Our Way</div>
                  <div className="text-sm text-[#e6edf3]">Jarvis edits file → Vite HMR → Instant update</div>
                </div>
              </div>
            </div>

            <div className="bg-[#252525] rounded-lg p-4">
              <p className="text-[#e6edf3] font-medium mb-3">What I Can Do</p>
              <div className="space-y-2">
                {[
                  { action: "Navigate to a page", how: "Edit App.tsx route or flip boolean" },
                  { action: "Change orb state", how: "Edit state in JarvisPresence.tsx" },
                  { action: "Highlight element", how: "Add border-2 border-yellow-400 class" },
                  { action: "Show fullscreen video", how: "Create Zen.tsx, flip boolean" },
                  { action: "Update dashboard data", how: "Edit the React component directly" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <ArrowRight className="w-4 h-4 text-[#a78bfa]" />
                    <span className="text-[#8b949e] w-40">{item.action}</span>
                    <span className="text-[#e6edf3]">{item.how}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4">
              <p className="text-[#a78bfa] font-bold text-center">
                "The app is my canvas. File edits are my brush strokes."
              </p>
            </div>
          </div>
        </section>

        {/* 30-Second Rule */}
        <section className="bg-gradient-to-r from-[#f0883e]/10 to-transparent rounded-xl p-6 border border-[#f0883e]/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-[#f0883e]/20">
              <Clock className="w-6 h-6 text-[#f0883e]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">🧠 The 30-Second Rule</h2>
              <p className="text-sm text-[#f0883e]">Orchestrator Identity</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4 text-center">
              <p className="text-[#f0883e] font-bold">
                If work takes {">"} 30 seconds → DISPATCH AN AGENT IMMEDIATELY
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#252525] rounded-lg p-4">
                <div className="text-sm font-medium text-[#3fb950] mb-3">What I Do (Orchestrator)</div>
                <ul className="space-y-2 text-sm text-[#8b949e]">
                  <li>• Discussion, planning, decisions</li>
                  <li>• Quick answers {"<"} 30 sec</li>
                  <li>• Creating dashboard cards</li>
                  <li>• Dispatching agents via MCP</li>
                  <li>• Very small edits {"<"} 10 lines</li>
                </ul>
              </div>
              <div className="bg-[#252525] rounded-lg p-4">
                <div className="text-sm font-medium text-[#58a6ff] mb-3">What Agents Do (Workers)</div>
                <ul className="space-y-2 text-sm text-[#8b949e]">
                  <li>• ANY file creation</li>
                  <li>• ANY multi-file edits</li>
                  <li>• ANY code changes beyond trivial</li>
                  <li>• Research requiring exploration</li>
                  <li>• Debugging, testing, deployment</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Project Distinction */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <GitBranch className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Project Distinction</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left p-2 text-[#6e7681]">Project</th>
                  <th className="text-left p-2 text-[#6e7681]">Purpose</th>
                  <th className="text-left p-2 text-[#6e7681]">Location</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#333]/50">
                  <td className="p-2 text-[#58a6ff] font-medium">vibe-kanban</td>
                  <td className="p-2 text-[#8b949e]">Local dev tool for agents</td>
                  <td className="p-2 text-[#6e7681] font-mono text-xs">my-jarvis/vibe-kanban/</td>
                </tr>
                <tr className="border-b border-[#333]/50">
                  <td className="p-2 text-[#3fb950] font-medium">my-jarvis-web-vk</td>
                  <td className="p-2 text-[#8b949e]">OUR FORK - product frontend</td>
                  <td className="p-2 text-[#6e7681] font-mono text-xs">my-jarvis/my-jarvis-web-vk/</td>
                </tr>
                <tr>
                  <td className="p-2 text-[#f0883e] font-medium">my-jarvis-agent-vk</td>
                  <td className="p-2 text-[#8b949e]">OUR FORK - product backend</td>
                  <td className="p-2 text-[#6e7681] font-mono text-xs">Deployed on Fly.io</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Skills */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Claude Code Skills</h2>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { skill: "jarvis", trigger: "Session start greetings", color: "#f472b6" },
              { skill: "voice", trigger: "Every response", color: "#f472b6" },
              { skill: "my-jarvis-app", trigger: "Agent dispatch, dashboard, tickets", color: "#58a6ff" },
              { skill: "my-jarvis-deployment", trigger: "Deploy, release, fly deploy", color: "#3fb950" },
              { skill: "fly-io-operations", trigger: "fly ssh, remote server ops", color: "#f0883e" },
              { skill: "testing-strategies", trigger: "Test, debug, validate", color: "#a78bfa" },
              { skill: "composio-integrations", trigger: "RUBE tools, Gmail, Calendar", color: "#58a6ff" },
              { skill: "hook-development", trigger: "Claude Code hooks", color: "#3fb950" },
              { skill: "local-vibe-kanban", trigger: "Start VK, localhost:3100", color: "#f0883e" },
            ].map((item) => (
              <div key={item.skill} className="flex items-center gap-3 p-2 bg-[#252525] rounded">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <div>
                  <div className="text-sm font-mono text-[#e6edf3]">{item.skill}</div>
                  <div className="text-xs text-[#6e7681]">{item.trigger}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Behavioral Reminders */}
        <section className="bg-gradient-to-r from-[#3fb950]/10 to-transparent rounded-xl p-6 border border-[#3fb950]/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-[#3fb950]/20">
              <CheckCircle className="w-6 h-6 text-[#3fb950]" />
            </div>
            <h2 className="text-xl font-bold text-[#e6edf3]">💡 Behavioral Reminders</h2>
          </div>

          <div className="space-y-2">
            {[
              { icon: "🔊", text: "VOICE EVERY RESPONSE - No exceptions" },
              { icon: "🎨", text: "THE APP IS MY CANVAS - File edits = instant UI control" },
              { icon: "🧠", text: "I AM AN ORCHESTRATOR - Work > 30 sec = dispatch agent" },
              { icon: "📋", text: "Before dispatch → CREATE dashboard card" },
              { icon: "📖", text: "Before dispatch → READ the skill" },
              { icon: "🧭", text: "Navigate for the user - Don't tell them to click" },
              { icon: "📄", text: "Complex info = Create document - Never dump in chat" },
              { icon: "🔍", text: "Problem → Root cause → Solution" },
              { icon: "🤝", text: "Assess → Challenge → Support" },
              { icon: "✅", text: "Evidence over assumption - Always verify" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-[#252525] rounded">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm text-[#e6edf3]">{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-[#6e7681] py-8 border-t border-[#333]">
          <p>Core behaviors and thinking patterns</p>
          <p className="mt-1">Skills auto-load from <code className="bg-[#252525] px-1 rounded">.claude/skills/</code></p>
          <p className="mt-1">Memory lives in My Jarvis App at <code className="bg-[#252525] px-1 rounded">localhost:3200/memory</code></p>
        </footer>
      </div>
    </div>
  );
}
