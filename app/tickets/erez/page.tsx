"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Step {
  text: string;
  done: boolean;
}

interface Ticket {
  id: number;
  title: string;
  status: "done" | "in-progress" | "todo" | "paused";
  steps: Step[];
  requirements: React.ReactNode;
  architecture: React.ReactNode;
  testing: React.ReactNode;
  log: React.ReactNode;
}

const allTickets: Ticket[] = [
  {
    id: 196,
    title: "Session Memory Auto-Save with Hooks",
    status: "todo",
    steps: [
      { text: "Backend writes token % to file (~/.jarvis/token-status.json)", done: false },
      { text: "Create Claude Code hook (Stop or PreCompact) to read file", done: false },
      { text: "Hook injects token % via additionalContext (invisible)", done: false },
      { text: "Add CLAUDE.md rules: 'When token % > 80, save session'", done: false },
      { text: "Test end-to-end flow", done: false },
      { text: "Deploy to my-jarvis-dev", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Automatically save session memory when context is filling up, using Claude Code hooks + backend token tracking.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">The Problem</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Hooks don&apos;t have direct access to token %. Claude can&apos;t reliably know its own context usage. Need a bridge.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Solution: Hybrid Approach</h3>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff] mb-4">
          Backend (tracks %) → File → Hook (reads, injects) → CLAUDE.md (rules) → Claude saves
        </div>
      </>
    ),
    architecture: (
      <>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Option 1: Pure Hook (Rejected)</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#f85149] mb-2">Problem: Hooks don&apos;t have token % access</p>
          <p className="text-xs text-[#8b949e]">Can&apos;t know when to trigger save</p>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Option 2: Pure CLAUDE.md (Rejected)</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#f85149] mb-2">Problem: Claude can&apos;t know its own token %</p>
          <p className="text-xs text-[#8b949e]">No reliable way to detect threshold</p>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Option 3: Hybrid (Selected)</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Backend tracks % → File → Hook injects → Rules trigger</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>My Jarvis Web already has TokenUsageContext</li>
            <li>Write to ~/.jarvis/token-status.json</li>
            <li>Hook reads file, injects via additionalContext</li>
            <li>additionalContext is invisible to chat transcript</li>
            <li>CLAUDE.md: &quot;When you see 80%, save session&quot;</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Hook Types Considered</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
          <div><span className="text-[#f59e0b]">SessionEnd</span> - Too late (cleanup only)</div>
          <div><span className="text-[#3fb950]">Stop</span> - Right moment, can block & continue</div>
          <div><span className="text-[#3fb950]">PreCompact</span> - Fires when context filling</div>
        </div>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Backend writes token % to file</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Hook reads and injects correctly</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">additionalContext stays invisible</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Claude triggers save at 80%</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Session file created correctly</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 22:15</div>
          <div className="text-sm text-[#58a6ff] font-medium">Ticket Created</div>
          <p className="text-sm text-[#8b949e]">Architecture research complete, ready to implement</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 20:00</div>
          <div className="text-sm text-[#3fb950] font-medium">Hooks Research Complete</div>
          <p className="text-sm text-[#8b949e]">10 hook types documented, hybrid approach recommended</p>
        </div>
      </div>
    ),
  },
  {
    id: 195,
    title: "Memory System Architecture",
    status: "todo",
    steps: [
      { text: "Review code changes in feature/memory-system branch", done: false },
      { text: "Test deploy to a test Fly machine", done: false },
      { text: "Verify memory loading on session start", done: false },
      { text: "Test preference detection and storage", done: false },
      { text: "Test idle monitor and auto-summary", done: false },
      { text: "Merge to main", done: false },
      { text: "Deploy to my-jarvis-dev", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Overview</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Persistent memory system for My Jarvis agent. Enables session continuity, preference learning, project tracking, and auto-summarization.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Key Design Decision</h3>
        <div className="bg-[#1a3b5c] border-l-4 border-[#58a6ff] p-3 rounded-r-lg mb-4">
          <p className="text-sm text-[#58a6ff] font-medium">NO LLM CALLS for memory operations</p>
          <p className="text-sm text-[#8b949e]">Everything uses rule-based regex extraction and direct file I/O. This avoids additional API costs and latency.</p>
        </div>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Data Flow</h3>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
          Session Start → Load Memory Files → Inject into Claude Context → Track Messages → Analyze with Regex → Write to Files → Auto-Summary on Idle
        </div>
      </>
    ),
    architecture: (
      <>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">1. auto-loader.ts - Memory Injection</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: Direct file reads (fs/promises) - NO LLM</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>Reads profile.md, context.md, projects/_index.md</li>
            <li>Loads last 3 session summaries from sessions/</li>
            <li>Formats into XML tags for Claude context</li>
            <li>Limits: 50 lines/file, 2000 chars for sessions</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">2. session-manager.ts - History Tracking</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: In-memory Map - NO LLM</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>Global Map stores SessionMemoryManager per session</li>
            <li>Tracks conversation history (role, content, timestamp)</li>
            <li>Provides idle detection and summary status</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">3. message-analyzer.ts - Preference Detection</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: Regex patterns - NO LLM</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>Patterns: &quot;I prefer X&quot;, &quot;always use X&quot;, &quot;call me X&quot;</li>
            <li>Project detection: &quot;working on X&quot;, &quot;in X project&quot;</li>
            <li>Debounced writes (5 sec) to prevent excessive I/O</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">4. tool-hooks.ts - Tool Execution Tracking</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: Parse tool params directly - NO LLM</p>
          <p className="text-xs text-[#f59e0b] mb-2">⚠️ This is CUSTOM CODE, not Claude Code hooks config</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>chat.ts intercepts Claude&apos;s tool_use blocks</li>
            <li>Calls onToolExecution(name, params) via setImmediate</li>
            <li>Detects: Write/Edit → file ops, Bash → git/npm/deploy</li>
            <li>Logs milestones to context.md</li>
          </ul>
          <div className="bg-[#0d1117] rounded p-2 mt-2 font-mono text-xs text-[#58a6ff]">
            sdkMessage.content.filter(b =&gt; b.type === &apos;tool_use&apos;)
          </div>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">5. idle-monitor.ts - Background Monitor</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: setInterval scheduling - NO LLM</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>Checks every 60 seconds</li>
            <li>5 min idle + 4 messages → trigger summary</li>
            <li>30 min post-summary → cleanup session</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">6. auto-summary.ts - Session Summaries</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <p className="text-xs text-[#3fb950] mb-2">Method: Rule-based regex extraction - NO LLM</p>
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>extractFocus(): First substantial user message</li>
            <li>extractActivities(): &quot;I&apos;ve created/updated/fixed...&quot;</li>
            <li>extractDecisions(): &quot;decided to&quot;, &quot;chose X because&quot;</li>
            <li>extractNextSteps(): &quot;next we&apos;ll&quot;, &quot;I recommend&quot;</li>
          </ul>
        </div>

        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Storage Structure</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
          ~/memories/<br/>
          ├── profile.md (preferences)<br/>
          ├── context.md (activity, milestones)<br/>
          ├── projects/_index.md + *.md<br/>
          └── sessions/YYYY-MM-DD.md
        </div>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Memory loads on first message</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Preferences detected via regex patterns</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Tool hooks intercept tool_use blocks</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Git commits logged as milestones</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Idle monitor triggers at 5min</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Summary uses regex, not LLM</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 17:30</div>
          <div className="text-sm text-[#58a6ff] font-medium">Architecture Documented</div>
          <p className="text-sm text-[#8b949e]">Detailed each module&apos;s mechanism and data source</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 17:20</div>
          <div className="text-sm text-[#58a6ff] font-medium">Ticket Created</div>
          <p className="text-sm text-[#8b949e]">Branch: feature/memory-system (1,512 lines added)</p>
        </div>
      </div>
    ),
  },
  {
    id: 194,
    title: "Skills Page - Render Markdown in App",
    status: "done",
    steps: [
      { text: "Create /skills page listing all skills", done: true },
      { text: "Create /skills/[slug] dynamic route", done: true },
      { text: "Install react-markdown and remark-gfm", done: true },
      { text: "Style markdown with custom components", done: true },
      { text: "Add Skills link to sidebar", done: true },
      { text: "Test with all existing skills", done: true },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Create /skills route in My Jarvis App that reads and renders skill markdown files from .claude/skills/ with styled components.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">User Stories</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1">
          <li>As a user, I can see a list of all available skills</li>
          <li>As a user, I can click on a skill to see its full documentation</li>
          <li>As a user, I can navigate back to the skills list</li>
        </ul>
      </>
    ),
    architecture: (
      <>
        <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#a78bfa] mb-2">/skills/page.tsx</h4>
          <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1">
            <li>Server component - reads .claude/skills/ directory</li>
            <li>Extracts title from SKILL.md frontmatter</li>
            <li>Renders grid of skill cards</li>
          </ul>
        </div>
        <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
          <h4 className="text-sm font-medium text-[#a78bfa] mb-2">/skills/[slug]/page.tsx</h4>
          <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1">
            <li>Dynamic route with react-markdown</li>
            <li>Custom styled components for headers, code, tables</li>
          </ul>
        </div>
        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Dependencies</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
          react-markdown ^10.1.0 | remark-gfm ^4.0.1 | gray-matter ^4.0.3
        </div>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Skills page loads without error</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">All skills appear in list</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Click skill → navigates to detail</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Markdown renders correctly</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Empty folder shows &quot;No skills found&quot;</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 16:00</div>
          <div className="text-sm text-[#3fb950] font-medium">Verified Working</div>
          <p className="text-sm text-[#8b949e]">Skills page working at localhost:3200/skills</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 15:50</div>
          <div className="text-sm text-[#f59e0b] font-medium">Issue Discovered</div>
          <p className="text-sm text-[#8b949e]">Agent committed to main instead of vk branch</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 14:30</div>
          <div className="text-sm text-[#58a6ff] font-medium">Agent Dispatched</div>
          <p className="text-sm text-[#8b949e]">Task ID: 194, Branch: vk/0901-194-skills-page</p>
        </div>
      </div>
    ),
  },
  {
    id: 193,
    title: "Vibe Kanban Orchestration Process",
    status: "in-progress",
    steps: [
      { text: "Create vibe-kanban-orchestration skill", done: true },
      { text: "Document dispatch workflow", done: true },
      { text: "Document follow-up patterns", done: true },
      { text: "Document merge & cleanup process", done: false },
      { text: "Add branch behavior rules", done: false },
      { text: "Test full workflow end-to-end", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Document the complete agent orchestration workflow so it&apos;s repeatable and reliable.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">User Stories</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1">
          <li>As Jarvis, I can dispatch agents to work on tickets</li>
          <li>As Jarvis, I can check agent progress via follow-ups</li>
          <li>As Jarvis, I can merge agent work back to main</li>
        </ul>
      </>
    ),
    architecture: (
      <>
        <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Workflow</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4">
          Ticket Created → Create VK Task → Dispatch Agent → Agent works in worktree → Follow-ups → Merge → Cleanup
        </div>
        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">MCP Tools</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 font-mono text-xs text-[#58a6ff] space-y-1">
          <div>mcp__vibe_kanban__create_task</div>
          <div>mcp__vibe_kanban__start_workspace_session</div>
          <div>mcp__vibe_kanban__update_task</div>
        </div>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm mb-4">
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Create ticket → VK task created</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Dispatch agent → worktree created</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Agent stays on vk branch</span></div>
        </div>
        <div className="bg-[#1e1e1e] border-l-3 border-[#f59e0b] p-3 rounded-r-lg">
          <p className="text-sm text-[#f59e0b] font-medium">Known Issue</p>
          <p className="text-sm text-[#8b949e]">Agent committed to main instead of vk branch - investigating</p>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 15:50</div>
          <div className="text-sm text-[#f59e0b] font-medium">Branch Issue Found</div>
          <p className="text-sm text-[#8b949e]">Agent committed to main, not vk branch</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 14:00</div>
          <div className="text-sm text-[#3fb950] font-medium">Tested Dispatch</div>
          <p className="text-sm text-[#8b949e]">Dispatched agent for ticket 194</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 12, 2026 - 13:00</div>
          <div className="text-sm text-[#58a6ff] font-medium">Skill Created</div>
          <p className="text-sm text-[#8b949e]">Created vibe-kanban-orchestration skill</p>
        </div>
      </div>
    ),
  },
];

const archivedTickets: Ticket[] = [
  {
    id: 192,
    title: "Claude Code Skills Implementation",
    status: "done",
    steps: [
      { text: "Research Skills system", done: true },
      { text: "Create .claude/skills/ folder", done: true },
      { text: "Migrate guides to skills", done: true },
    ],
    requirements: <p className="text-sm text-[#8b949e]">Set up Claude Code Skills to replace /guides/ system.</p>,
    architecture: <p className="text-sm text-[#8b949e]">Skills are markdown in .claude/skills/[name]/SKILL.md</p>,
    testing: <p className="text-sm text-[#8b949e]">All skills tested and working.</p>,
    log: <p className="text-sm text-[#8b949e]">Completed Jan 11, 2026</p>,
  },
  {
    id: 191,
    title: "Vite Live Preview",
    status: "paused",
    steps: [
      { text: "Add Vite to container", done: false },
      { text: "Configure for Docker", done: false },
      { text: "Add iframe preview component", done: false },
    ],
    requirements: <p className="text-sm text-[#8b949e]">Implement live Vite preview in file preview panel.</p>,
    architecture: <p className="text-sm text-[#8b949e]">Vite dev server in Docker container.</p>,
    testing: <p className="text-sm text-[#8b949e]">Not started.</p>,
    log: <p className="text-sm text-[#8b949e]">Paused - lower priority.</p>,
  },
];

const statusConfig = {
  "done": { icon: "✓", color: "text-[#3fb950]", badge: "bg-[#238636] text-white", label: "Done" },
  "in-progress": { icon: "○", color: "text-[#58a6ff]", badge: "bg-[#1f6feb] text-white", label: "In Progress" },
  "todo": { icon: "○", color: "text-[#6e7681]", badge: "bg-[#333] text-[#8b949e]", label: "Todo" },
  "paused": { icon: "⏸", color: "text-[#f59e0b]", badge: "bg-[#9e6a03] text-white", label: "Paused" },
};

type View = "tickets" | "archive";

export default function TicketsDashboard() {
  const [currentView, setCurrentView] = useState<View>("tickets");
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(allTickets[0]?.id || null);

  const ticketList = currentView === "tickets" ? allTickets : archivedTickets;
  const selectedTicket = ticketList.find(t => t.id === selectedTicketId) || ticketList[0];

  const handleTicketClick = (ticketId: number) => {
    setSelectedTicketId(ticketId);
  };

  return (
    <div className="flex h-full">
      {/* Left Panel - Ticket List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Erez&apos;s Tickets</h1>
          <div className="flex gap-2 mt-3">
            <Button
              variant={currentView === "tickets" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("tickets");
                setSelectedTicketId(allTickets[0]?.id || null);
              }}
              className={currentView === "tickets" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Tickets
            </Button>
            <Button
              variant={currentView === "archive" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setCurrentView("archive");
                setSelectedTicketId(archivedTickets[0]?.id || null);
              }}
              className={currentView === "archive" ? "bg-[#58a6ff] border-[#58a6ff] text-white hover:bg-[#4a90e0]" : "bg-transparent border-[#444] text-[#8b949e] hover:bg-[#333]"}
            >
              Archive
            </Button>
          </div>
        </div>

        {/* Ticket List */}
        <div className="flex-1 overflow-y-auto">
          {ticketList.map((ticket) => {
            const status = statusConfig[ticket.status];
            return (
              <div
                key={ticket.id}
                onClick={() => handleTicketClick(ticket.id)}
                className={`p-4 cursor-pointer transition-colors border-b border-[#333] ${
                  selectedTicketId === ticket.id
                    ? "bg-[#252525]"
                    : "hover:bg-[#1e1e1e]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-lg font-bold min-w-[24px] ${status.color}`}>
                    {status.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#e6edf3]">
                      #{ticket.id} {ticket.title}
                    </div>
                    <div className="mt-2">
                      <span className="inline-block px-2 py-0.5 text-xs rounded bg-[#1a3b5c] text-[#58a6ff]">
                        Roadmap
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Panel - Roadmap */}
      <div className="flex-1 overflow-hidden">
        {selectedTicket ? (
          <div className="h-full overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Ticket Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-[#60a5fa]">
                    #{selectedTicket.id} {selectedTicket.title}
                  </h1>
                  <span className="text-sm text-[#6e7681]">Roadmap</span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusConfig[selectedTicket.status].badge}`}>
                  {statusConfig[selectedTicket.status].label}
                </span>
              </div>

              {/* Implementation Steps */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Implementation Steps</h2>
                <div className="space-y-3">
                  {selectedTicket.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className={`text-lg ${step.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                        {step.done ? "✓" : "○"}
                      </span>
                      <span className={`text-sm ${step.done ? "text-[#8b949e]" : "text-[#e6edf3]"}`}>
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Requirements */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Requirements</h2>
                {selectedTicket.requirements}
              </section>

              {/* Architecture */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Architecture</h2>
                {selectedTicket.architecture}
              </section>

              {/* Testing */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Testing</h2>
                {selectedTicket.testing}
              </section>

              {/* Log */}
              <section className="bg-[#1e1e1e] rounded-lg p-4">
                <h2 className="text-xl font-semibold text-[#60a5fa] mb-3">Log</h2>
                {selectedTicket.log}
              </section>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-[#6e7681]">Select a ticket to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}
