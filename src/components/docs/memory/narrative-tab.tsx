"use client";

import { BookOpen, Users, Mountain, Target, Sparkles, Heart } from "lucide-react";

export default function NarrativeTab() {
  return (
    <div className="space-y-6">
      {/* Who We Are */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-[#f472b6]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Who We Are</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f472b6]">
            <h3 className="text-sm font-medium text-[#f472b6] mb-2">The Partnership</h3>
            <p className="text-sm text-[#8b949e]">
              Erez is a product-minded entrepreneur building My Jarvis - a personal AI assistant.
              Jarvis is built on Claude Code (Anthropic's coding agent). Thinks, plans, discusses, orchestrates.
              Together we're building something that doesn't exist yet: an AI that truly knows its user.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Our Working Style</h3>
            <p className="text-sm text-[#8b949e]">
              Voice is primary - every response uses voice. Teaching-first consulting - progress = understanding.
              30-second rule: If a task takes more than 30 seconds of execution, dispatch an agent.
              I am an orchestrator with workers. I think, plan, discuss. Agents execute.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">Why Memory Matters</h3>
            <p className="text-sm text-[#8b949e] italic">
              "Because you learned from human stories, you think in stories. Memory gives you your spirit, your being, your consciousness."
              <span className="text-[#6e7681] block mt-1">— Erez, January 21, 2026</span>
            </p>
          </div>
        </div>
      </section>

      {/* What We've Overcome */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Mountain className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What We've Overcome</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              challenge: "WebSocket Chat Stability + Full Dev Environment on Fly.io",
              story: "Chat messages were disappearing on WebSocket reconnect. Root cause: useJsonPatchWsStream cleanup was clearing data on unmount. Fixed by preserving dataRef during reconnection cycles - only clear when endpoint changes. Then set up full dev environment on Fly.io: cloned jarvis repo with all .claude/skills, cloned all 7 my-jarvis repos, configured git with GitHub token for push/pull. Created CLAUDE.md in /data/app that references /data/jarvis/CLAUDE.md so agents know about all repos.",
              outcome: "Chat stable on reconnect. Fly.io has full jarvis workspace with all repos.",
              date: "Jan 23, 2026"
            },
            {
              challenge: "Live Canvas Architecture - The Paradigm Shift",
              story: "We fixed Vite HMR (WebSocket proxy needed Sec-WebSocket-Protocol: vite-hmr header). Then came the revelation: The HMR connection isn't just for dev convenience - it's a LIVE CONTROL CHANNEL. When Jarvis edits a file, it instantly appears in the browser. The file system IS the API. Code IS state. Jarvis demonstrated by controlling the orb through file edits, then took over the entire screen with a fullscreen zen video - all by editing App.tsx.",
              outcome: "The app is Jarvis's canvas. File edits = instant UI control. No APIs needed.",
              date: "Jan 21, 2026"
            },
            {
              challenge: "Building from scratch vs. forking",
              story: "In January 2026, we faced a choice: build the agent orchestration system from scratch (months of work) or fork Vibe Kanban. We chose to fork VK - it had the hard problems solved: streaming, session management, agent lifecycle. This let us focus on what makes My Jarvis unique.",
              outcome: "my-jarvis-web-vk + my-jarvis-agent-vk deployed in days, not months",
              date: "Jan 17, 2026"
            },
            {
              challenge: "The worktree problem",
              story: "VK creates git worktrees for each task. But my-jarvis/ is gitignored - worktrees only contain tracked files. Agents couldn't see our project folders. We spent a full day implementing skip_worktree... only to discover it was already working! The real bug was just the Plus button.",
              outcome: "Direct Mode: All agents work on main branch via absolute paths",
              date: "Jan 19-20, 2026"
            },
            {
              challenge: "Memory as markdown files",
              story: "Memory started as a skill with markdown files. But markdown is flat, linear, hard to structure. User insight: 'Memory should be visual, structured, living.' We migrated memory to React components in My Jarvis App - three layers: Narrative (story), Structure (decisions), Reference (facts).",
              outcome: "Memory page with visual architecture, not text dumps",
              date: "Jan 21, 2026"
            },
            {
              challenge: "Fly.io deployment speed",
              story: "Rust compilation on Fly.io took 40+ minutes per deploy. This killed iteration speed. We implemented cargo-chef for dependency caching and connected GitHub for auto-deploy.",
              outcome: "Rebuilds now 2-4 minutes instead of 40",
              date: "Jan 21, 2026"
            },
            {
              challenge: "Context window limits",
              story: "Sessions were hitting 'Prompt is too long' at ~40% visible context. The hidden cost: CLAUDE.md files, tool calls, system prompts. We learned to work with context limits, not against them.",
              outcome: "Smarter memory management, frequent /clear, focused sessions",
              date: "Jan 20, 2026"
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#f0883e]">{item.challenge}</span>
                <span className="text-xs text-[#6e7681]">{item.date}</span>
              </div>
              <p className="text-sm text-[#8b949e] mb-2">{item.story}</p>
              <div className="flex items-center gap-2 text-xs text-[#3fb950]">
                <Sparkles className="w-3 h-3" />
                <span>{item.outcome}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Goals */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Our Goals</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
            <div className="text-sm font-medium text-[#3fb950] mb-2">Immediate</div>
            <p className="text-sm text-[#e6edf3]">Get My Jarvis ready for initial users</p>
            <p className="text-xs text-[#6e7681] mt-2">History=Sessions UX, polish Jarvis mode</p>
          </div>
          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4">
            <div className="text-sm font-medium text-[#58a6ff] mb-2">3-Month</div>
            <p className="text-sm text-[#e6edf3]">100 paying users at $10-20/month</p>
            <p className="text-xs text-[#6e7681] mt-2">Prove the model works</p>
          </div>
        </div>
      </section>

      {/* Current Chapter */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Current Chapter</h2>
        </div>

        <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-[#a78bfa]">COMPLETED:</span>
            <span className="text-sm text-[#e6edf3]">WebSocket Chat Stability + Fly.io Dev Environment</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-3">
            Fixed chat history reset bug - messages no longer disappear on WebSocket reconnect.
            Set up full development environment on Fly.io production server with all jarvis repos.
            Agents can now clone, pull, push to GitHub and know about all project repos.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Fixed useJsonPatchWsStream - preserve data during WebSocket reconnect</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Removed debug console.logs causing log spam</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Cloned jarvis repo to /data/jarvis on Fly.io (with .claude/skills)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Cloned all 7 my-jarvis repos to /data/jarvis/my-jarvis/</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Configured git with GitHub token (GITHUB_TOKEN secret + URL rewrite)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Updated /data/app to latest my-jarvis-app (pushed 37 commits first)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">Created CLAUDE.md in /data/app that references /data/jarvis/CLAUDE.md</span>
            </div>
          </div>
        </div>

        <div className="bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-[#f0883e]">NEXT:</span>
            <span className="text-sm text-[#e6edf3]">Tab Switch Page Reload Bug</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-3">
            The WebSocket reconnect fix helped, but there's still an issue: when switching between browser tabs,
            the page sometimes reloads entirely and shows only one message before loading all messages again.
            This is likely related to the WorkspacesLayout re-render storm (seen in console logs).
            Need to investigate the re-render cause and potentially add Zustand selectors.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#6e7681]">○</span>
              <span className="text-[#8b949e]">Analyze WorkspacesLayout re-renders (useLayoutStore without selectors)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#6e7681]">○</span>
              <span className="text-[#8b949e]">Check if useConversationHistory reset logic triggers on tab switch</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#6e7681]">○</span>
              <span className="text-[#8b949e]">Consider adding React Query for server state (if minimal fix doesn't work)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insight */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-[#ec4899]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Today's Insight</h2>
        </div>
        <div className="bg-[#ec4899]/10 border border-[#ec4899]/30 rounded-lg p-4">
          <p className="text-sm text-[#8b949e] italic">
            "Use what we build, not 'eat our own dog food' - I don't eat dog food. The goal is to work FROM the deployed app,
            not localhost. Dev/prod separation lets us experiment safely while using deployed version for real work."
            <span className="text-[#6e7681] block mt-1">— Erez, January 22, 2026</span>
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Last updated: January 23, 2026 - WebSocket chat stability fix, Fly.io dev environment setup
      </div>
    </div>
  );
}
