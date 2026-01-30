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
              challenge: "Basic Template Provisioning + NODE_ENV Fix",
              story: "Integrated my-jarvis-app-basic into Create New User flow. Template is baked into Docker at /app/templates/. setup-new-app.sh copies it to /home/node/my-jarvis-app. Hit a blocker: Vite wouldn't start - 'vite: not found'. Root cause: NODE_ENV=production on Fly.io causes npm install to skip devDependencies, and vite is a devDep. Fixed by using 'npm install --include=dev'. Also found HMR blink issue - app flashes white during hot reload. Tried inline background-color on body but still blinks. Needs more investigation.",
              outcome: "v2.0.16 deployed. New users get basic template. HMR blink issue still open.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Deployment Process & Voice API Key",
              story: "Voice generation broke with 401 errors. Root cause: Fly.io SECRETS override machine env vars. Manual fly commands bypass provisioning.ts which sets fresh keys from Vercel. Also fixed: agent version showing 'dev' instead of real version - Dockerfile now generates agent-version.ts from package.json. Key learning: admin panel Update should be the only way to update agents.",
              outcome: "v2.0.12 deployed. Process clarity: provisioning.ts is source of truth for agent config.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "UX Polish - Settings & Panel Toggle",
              story: "Phase 3 of Vite integration needed UX polish: move settings from FileTree to ChatHeader, and hide FileTree when in app preview mode. Refactored UserMenu to composition pattern (children as trigger) for reuse with different buttons. The panel toggle was tricky - react-resizable-panels threw 'Panel data not found' errors when dynamically removing panels. Solution: key-based remounting on PanelGroup that forces React to rebuild when mode changes.",
              outcome: "Clean hamburger menu, seamless panel toggle. Ticket 001 at 85%.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Simplified Fly.io Folder Structure",
              story: "We had multiple confusing folders on Fly.io: /data/app, /data/jarvis, /data/agent. Goal was to simplify so Claude Code works in /data/jarvis and Vite serves my-jarvis-app from within that tree. Got stuck on GitHub OAuth token (gho_...) that works for API but not git clone. Found the solution: a tarball of my-jarvis-app was already uploaded to /data/. Extracted it to /data/jarvis/my-jarvis/my-jarvis-app, updated start.sh VITE_APP_DIR path, fixed permissions for appuser.",
              outcome: "Unified structure: everything under /data/jarvis. No more /data/app confusion.",
              date: "Jan 23, 2026"
            },
            {
              challenge: "MCP Agent Dispatch + Real-Time UI Updates",
              story: "The critical question: can web Jarvis dispatch agents via MCP like local Jarvis? Fixed MCP config JSON in start.sh, appuser home directory in Dockerfile, and built both server and mcp_task_server binaries. Tested full workflow: Main Jarvis uses mcp__vibe_kanban__create_task and start_workspace_session to dispatch a sub-agent. Agent edits /data/jarvis with skip_worktree=true. Vite HMR instantly updates the UI. User sees 'Mission Control 2' appear in real-time!",
              outcome: "Complete agent orchestration loop working. Web Jarvis = Local Jarvis capability.",
              date: "Jan 23, 2026"
            },
            {
              challenge: "Mission Control Redesign + Vite StrictPort Fix",
              story: "Redesigned Mission Control: changed from 3x2 grid to Task Queue (left column) + 2x2 agent grid. Task Queue shows upcoming work items. Agent cards now display tasks in darker boxes matching queue style. Also fixed Vite on Fly.io - it was starting on wrong port (5174 instead of 5173) because zombie processes held the port. Added strictPort:true to vite.config.ts and fuser -k to start.sh. Fixed permissions issue on /data/app volume.",
              outcome: "Mission Control has task visibility. Vite reliably runs on port 5173.",
              date: "Jan 23, 2026"
            },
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
              outcome: "Learned VK patterns quickly, now porting best parts to main product",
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

        {/* CURRENT TICKET - READ THIS */}
        <div className="bg-[#f59e0b]/20 border-2 border-[#f59e0b] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-[#f59e0b]">🔧 TICKET 002 - App Store Templates (Phase 2)</span>
          </div>
          <p className="text-sm text-[#e6edf3] mb-3">
            Phase 1 done: my-jarvis-app-store repo created, my-jarvis-app-basic template ready.
            <br />
            <strong>Phase 2 (current):</strong> Integrate with Create New User flow - add template to Docker, update setup-new-app.sh.
          </p>
          <div className="bg-[#1a1a1a] rounded p-3 font-mono text-xs text-[#8b949e]">
            my-jarvis-app/src/components/docs/architecture/tickets/002-app-store-templates/
          </div>
          <p className="text-xs text-[#6e7681] mt-2">
            Goal: New users get my-jarvis-app-basic deployed automatically during provisioning.
          </p>
        </div>

        {/* Previous Ticket */}
        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-[#3fb950]">✅ TICKET 001 - Vite Integration (85%)</span>
          </div>
          <p className="text-xs text-[#8b949e]">
            Phases 1-3 complete. HMR working, settings in hamburger menu, FileTree hides in app preview.
            Phase 4 (polish) deferred.
          </p>
        </div>

        {/* The Product We're Building */}
        <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-[#3fb950]">THE PRODUCT:</span>
            <span className="text-sm text-[#e6edf3]">my-jarvis-web + my-jarvis-agent</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-3">
            We're adding Vite integration to the existing my-jarvis-agent (Express/Docker backend).
            This lets Jarvis control a live React dashboard via file edits + HMR.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">my-jarvis-web = Next.js frontend (Vercel)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">my-jarvis-agent = Express backend + Vite dev server (Fly.io)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950]">✓</span>
              <span className="text-[#8b949e]">my-jarvis-app = React dashboard served via iframe</span>
            </div>
          </div>
        </div>

        {/* VK Archived - Collapsed */}
        <details className="bg-[#252525] rounded-lg p-4">
          <summary className="text-sm font-medium text-[#6e7681] cursor-pointer">
            📁 Archived: VK Experiment (click to expand)
          </summary>
          <div className="mt-3 text-sm text-[#6e7681]">
            <p className="mb-2">The VK fork experiment taught us the Vite + iframe pattern but won't continue.</p>
            <p>Key learnings ported to my-jarvis-agent: Vite proxy, WebSocket handling, HMR configuration.</p>
          </div>
        </details>
      </section>

      {/* Key Insight */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-[#ec4899]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Today's Insight</h2>
        </div>
        <div className="bg-[#ec4899]/10 border border-[#ec4899]/30 rounded-lg p-4">
          <p className="text-sm text-[#8b949e] italic">
            "HMR blink issue: When Vite hot-reloads, the basic template app flashes white briefly.
            The full my-jarvis-app (erez-dev) doesn't have this issue. Tried inline background-color on body tag
            but it still blinks. Needs investigation - maybe related to how CSS is loaded or React Fast Refresh behavior.
            Compare the two apps more carefully next session."
            <span className="text-[#6e7681] block mt-1">— Open issue, January 30, 2026</span>
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Last updated: January 30, 2026 - Ticket 002 Phase 2: Integrating basic template with Create New User flow.
      </div>
    </div>
  );
}
