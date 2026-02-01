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
              <strong className="text-[#e6edf3]"> Two terminals + dashboard:</strong> Erez works with 2 Claude Code terminals side by side,
              my-jarvis-app dashboard in the middle. Human in the loop - Erez orchestrates the agents directly,
              switching between them as needed. Similar to Boris Cherny's workflow (creator of Claude Code) with iTerm2 + tmux.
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
              challenge: "v2.1.1 Deployment - Cleanup & Production Config",
              story: "Removed dead service worker code (vite-plugin-pwa only runs in prod builds, we run vite dev). Updated keep-alive from test config (30 sec × 1 cycle) to production (4 min × 4 cycles = 16 min inactive before sleep). Documented potential no-blink wake solution in ticket 001: instead of refreshing iframe (which we do now), just send jarvis-wake and block location.reload() temporarily - Vite reconnects naturally without visual blink.",
              outcome: "v2.1.1 deployed. Clean template, production timing. No-blink solution documented for future.",
              date: "Feb 1, 2026"
            },
            {
              challenge: "WebSocket Blocker for Fly.io Auto-Stop",
              story: "Goal: Allow Fly.io machines to auto-stop when user is inactive to save costs (~$22/mo per machine). Problem: Vite HMR WebSocket keeps connection alive indefinitely. Solution: Monkey-patch WebSocket constructor in my-jarvis-app-basic index.html - when sleep mode is active, return dummy WebSocket objects that never connect. useKeepAlive hook tracks activity, calls onSleep after max inactive cycles. SessionProvider sends 'jarvis-sleep' postMessage to iframe. Key fix: Vite switches to HTTP polling when WebSocket blocked, but doesn't reconnect when unblocked - solved by refreshing iframe on wake to reset Vite connection.",
              outcome: "COMPLETE. Machine stops after ~21 min inactivity (16 min inactive + 5 min Fly timeout). HMR works after wake.",
              date: "Jan 31, 2026"
            },
            {
              challenge: "Architecture Docs Audit + Provisioning Consolidation",
              story: "Full 5-cycle audit of architecture documentation. Found 6 issues: server-tab missing Vite (only showed 2 services, not 3), storage-tab had wrong workspace paths, provision-tab step names didn't match code, deployment-tab missing machine specs (2 CPU, 4GB RAM, 6GB volume, ~$22/mo), system-overview had duplicate provisioning tab. Also discovered Step 9 (setup-new-app.sh) copies my-jarvis-app-basic but docs didn't show this - added detailed breakdown of what the script does.",
              outcome: "Consolidated provisioning to Backend only. Added Step 9 details showing template copy. Machine specs documented. All docs match code.",
              date: "Jan 31, 2026"
            },
            {
              challenge: "Fly.io 4GB RAM Fix",
              story: "Provisioning failed with 'cannot exceed 2048 MiB' error. Root cause: Fly.io shared CPU type has a rule - max 2GB RAM per CPU. We had cpus:1 + 4GB RAM = invalid. Fixed by changing to cpus:2, which allows up to 4GB RAM (2GB × 2 CPUs). Also discovered the machine spec ($22/mo) includes autostop/autostart for cost optimization.",
              outcome: "v2.0.25 deployed. New users provision correctly with 2 CPU, 4GB RAM, 6GB volume.",
              date: "Jan 31, 2026"
            },
            {
              challenge: "Opus/Sonnet Auto-Switching (Ticket 003)",
              story: "Researched Claude Agent SDK model switching - found Bug #8413: fallback_model only triggers on 529 (overloaded), NOT on 429 (rate limit). Built custom solution: per-user model state with in-memory Map, time-based reset (2.5 hours = half of Anthropic's 5-hour window), error detection via message string matching. When Opus quota exhausted, user gets Sonnet until reset.",
              outcome: "Ticket 003 complete. Ready to deploy with next release. Roadmap updated with Kanban board.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Roadmap Page Simplification",
              story: "Roadmap had sidebar with MVP/Current State/Future Vision navigation - too complex. Removed sidebar entirely, made single full-width page with two Kanban boards: MVP Features on top (Todo/In Progress/Done), Future Vision below. Added tag system for badges (orange 'Testing' tag). Progress circles show completion percentage.",
              outcome: "Clean Kanban-style roadmap. Tags for status tracking. One page, no navigation.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Large PDF Reading Investigation",
              story: "User reported Claude can't read large PDFs - says 'file too big'. Investigated: not a proxy issue (originally suspected). The problem is Claude Code CLI itself has built-in file size limits for its Read tool. The solution is behavioral: teach Claude in CLAUDE.md to check file size first, use PDF extraction skill for large files instead of trying to read directly.",
              outcome: "Root cause identified: Claude Code internal limit. Fix is CLAUDE.md instructions, not code. Needs testing.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Voice Player Collapsed State Fix",
              story: "Voice player boxes would auto-expand when new autoplay message arrived - user wanted collapsed state to persist. Found the line: setIsCollapsed(false) in autoplay useEffect. Removed it. Now collapsed state only changes on user click. Audio still plays in background when collapsed.",
              outcome: "Voice boxes stay collapsed during autoplay. User controls UI state.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "HMR Blinking Investigation - CRITICAL FINDING",
              story: "Deep investigation into why my-jarvis-app blinks on Yaron but works on Erez dev. ELIMINATED my-jarvis-app as the cause: copied ENTIRE 34MB folder from Erez dev to Yaron - still doesn't work. Both machines now have IDENTICAL my-jarvis-app content. Key findings: (1) Adding basename to main.tsx breaks HMR but fixes routing. (2) Removing basename fixes HMR but causes redirect to login. (3) Erez dev Vite log shows 'hmr update' (works), Yaron shows 'page reload' (fails). (4) Agent versions differ: Erez 2.0.12, Yaron 2.0.16. The problem is NOT in my-jarvis-app - it must be in the agent code, proxy handling, or Fly.io machine configuration.",
              outcome: "my-jarvis-app ELIMINATED as cause. Next: investigate agent code differences (2.0.12 vs 2.0.16), proxy/routing handling, or machine setup differences.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Dashboard Redesign - 6 Product Sections",
              story: "Redesigned Dashboard.tsx with 6 sections as envisioned: Development (current ticket, recent work, tech stack), Positioning (tagline, differentiators), System Health (services, version), Roadmap (current phase, items), Research (key findings), Revenue (consulting sessions with totals). Revenue tracks real income: Dan Ariely $400 completed, Quantum Machines $1200 pending. Dashboard IS the product overview - each box is a section of the business.",
              outcome: "Dashboard reflects the actual business. Revenue tracking live. 6-box layout complete.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Multi-Terminal Voice Player for Dashboard",
              story: "Working with two Claude Code terminals side by side, needed voice messages to appear in my-jarvis-app dashboard instead of playing from terminal. Built VoicePlayer component: voice script writes to voice-log.json manifest (last 20 entries), symlink from voice output to public/voice for HTTP access, component polls every 2 seconds (negligible for local dev). Shows last 2 messages stacked, 60fps smooth progress bar via requestAnimationFrame. Auto-plays only when nothing else is playing. Collapsible - chevron button shrinks to small bubble icon, click to expand. New messages auto-expand the player.",
              outcome: "Voice from any terminal appears in dashboard. Collapsible UI. Two-terminal workflow complete.",
              date: "Jan 30, 2026"
            },
            {
              challenge: "Sidebar Consolidation & Dashboard Vision",
              story: "my-jarvis-app sidebar had 16 items - way too cluttered. Consolidated to 7: Dashboard, Architecture, Memory, Roadmap, CLAUDE.md, Knowledge Base, Users. Created Knowledge Base page as hub for archived/reference content (Skills, Product, Marketing, Expression, Research, Process Evolution + archived VK pages). Dashboard vision: should be 'dashboard of the product' with 6 sections (Development, Users, System Health, Roadmap, Research, Positioning). Dashboard IS the navigation - minimal sidebar, click boxes to dive in.",
              outcome: "Clean 7-item sidebar. Knowledge Base consolidates docs. Dashboard redesign planned.",
              date: "Jan 30, 2026"
            },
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

        {/* CURRENT FOCUS - READ THIS */}
        <div className="bg-[#f0883e]/20 border-2 border-[#f0883e] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-[#f0883e]">🎤 NEXT: Voice Input (like Wispr Flow)</span>
          </div>
          <p className="text-sm text-[#e6edf3] mb-3">
            <strong>What:</strong> Build voice-to-text for the product (like Wispr Flow does for our dev workflow)<br />
            <strong>Status:</strong> Research phase - evaluating OpenAI Whisper API vs alternatives<br />
            <strong>Goal:</strong> Users can speak to Jarvis instead of typing
          </p>
          <div className="bg-[#1a1a1a] rounded p-3 font-mono text-xs text-[#8b949e]">
            <strong className="text-[#f0883e]">RESEARCH QUESTIONS:</strong><br />
            • OpenAI Whisper API - most straightforward?<br />
            • Build our own vs use existing solution?<br />
            • Browser-based (WebRTC) vs server-side transcription?<br />
            • Latency requirements for real-time conversation?
          </div>
        </div>

        {/* Template Strategy */}
        <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-[#a78bfa]">📦 TEMPLATE STRATEGY (Jan 31, 2026)</span>
          </div>
          <p className="text-xs text-[#8b949e]">
            <strong className="text-[#e6edf3]">my-jarvis-app-basic is now the primary focus.</strong><br />
            This is the first template for all users. We build features here, not in my-jarvis-app (local dev only).
            Future variations will be created from this base template.
          </p>
        </div>

        {/* Completed Tickets */}
        <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-[#3fb950]">✅ TICKET 001 - Vite Integration & Create New App (COMPLETE)</span>
          </div>
          <p className="text-xs text-[#8b949e]">
            All 4 phases complete. HMR working for all users. v2.0.25 deployed.
            Machine specs: 2 CPU, 4GB RAM, 6GB volume (~$22/mo with autostop).
          </p>
        </div>

        <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-[#3fb950]">✅ TICKET 002 - Opus/Sonnet Fallback (DONE)</span>
          </div>
          <p className="text-xs text-[#8b949e]">
            Per-user model state, auto-switch on 429 rate limit, 2.5hr reset timer.
            Deployed in v2.0.25.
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
            "v2.1.1 deployed - cleaned up dead service worker code and set production timing (16 min before sleep).
            The iframe blink on wake? We're causing it ourselves by calling iframe.src = iframe.src.
            Documented a potential fix: just send jarvis-wake without refreshing, temporarily block location.reload().
            Now moving to voice input - building our own Wispr Flow for the product."
            <span className="text-[#6e7681] block mt-1">— February 1, 2026</span>
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <div className="text-center text-xs text-[#6e7681] pt-4 border-t border-[#333]">
        Last updated: February 1, 2026 - v2.1.1 deployed. Starting voice input research.
      </div>
    </div>
  );
}
