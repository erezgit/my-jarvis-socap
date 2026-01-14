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
    id: 203,
    title: "Multi-Agent Orchestration Alternatives Research",
    status: "done",
    steps: [
      { text: "Research 40+ tools and frameworks", done: true },
      { text: "Compare direct mode support across tools", done: true },
      { text: "Document findings in ticket", done: true },
    ],
    requirements: (<><h3 className="text-base font-semibold text-[#e6edf3] mb-3">Recommendation</h3><p className="text-sm text-[#8b949e]">Stay with Vibe Kanban + Direct Mode workaround. No tool natively supports direct main branch work.</p></>),
    architecture: (<><p className="text-sm text-[#8b949e]">See /tickets/203 for full comparison table</p></>),
    testing: (<><p className="text-sm text-[#8b949e]">Research complete</p></>),
    log: (<div className="text-sm text-[#8b949e]">Jan 14, 2026 - Research completed by direct agent</div>),
  },
  {
    id: 202,
    title: "Vibe Kanban Deep Research",
    status: "done",
    steps: [
      { text: "Fetch official VK documentation", done: true },
      { text: "Search GitHub for skip-worktree options", done: true },
      { text: "Review architecture and MCP integration", done: true },
      { text: "Document findings", done: true },
    ],
    requirements: (<><h3 className="text-base font-semibold text-[#e6edf3] mb-3">Key Finding</h3><p className="text-sm text-[#8b949e]">VK always creates worktrees by design. No native direct mode. Our WORKING DIRECTORY workaround is valid.</p></>),
    architecture: (<><p className="text-sm text-[#8b949e]">See /tickets/202 for full technical notes</p></>),
    testing: (<><p className="text-sm text-[#8b949e]">Research complete</p></>),
    log: (<div className="text-sm text-[#8b949e]">Jan 14, 2026 - Research completed by direct agent</div>),
  },
  {
    id: 201,
    title: "Direct Mode Research Summary",
    status: "done",
    steps: [
      { text: "Research VK Rust codebase", done: true },
      { text: "Discover agents can write to any path", done: true },
      { text: "Test atomic instructions pattern", done: true },
      { text: "Document in CLAUDE.md", done: true },
    ],
    requirements: (<><h3 className="text-base font-semibold text-[#e6edf3] mb-3">Discovery</h3><p className="text-sm text-[#8b949e]">Agents can write to any path. Direct Mode uses WORKING DIRECTORY instruction to bypass worktree.</p></>),
    architecture: (<><p className="text-sm text-[#8b949e]">See /tickets/201 for architecture flow</p></>),
    testing: (<><p className="text-sm text-[#8b949e]">Tested successfully with checkmark and ticket creation</p></>),
    log: (<div className="text-sm text-[#8b949e]">Jan 14, 2026 - Pattern validated and documented</div>),
  },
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
  {
    id: 197,
    title: "Architecture: My Jarvis + Vibe Kanban Migration",
    status: "todo",
    steps: [
      { text: "Document current architecture (simplified)", done: true },
      { text: "Document proposed VK-based architecture", done: true },
      { text: "Deploy VK locally, explore features", done: false },
      { text: "Test VK Docker on Fly.io", done: false },
      { text: "Prototype auth gateway wrapping VK", done: false },
      { text: "Evaluate voice injection approach", done: false },
      { text: "Decision: Option A, B, or C", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Replace My Jarvis Agent (Claude-only) with Vibe Kanban (multi-agent) to gain support for Claude, Codex, Gemini, Cursor, and parallel execution.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Why Vibe Kanban?</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1 mb-4">
          <li>Multi-agent: Claude, Codex, Gemini, Cursor, OpenCode</li>
          <li>Parallel execution with git worktree isolation</li>
          <li>Built-in task management</li>
          <li>Apache 2.0 license (commercial use OK)</li>
          <li>Active development by Bloop AI</li>
        </ul>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">What We Keep</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1">
          <li>Supabase auth + user management</li>
          <li>Multi-tenant routing</li>
          <li>Voice generation (add on top)</li>
          <li>Fly.io deployment pattern</li>
        </ul>
      </>
    ),
    architecture: (
      <>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Current Architecture</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-4 whitespace-pre">{`┌─────────────────┐     ┌─────────────────┐
│ Next.js Web     │────▶│ My Jarvis Agent │
│ (Vercel)        │     │ (Fly.io)        │
│ • React UI      │◀────│ • Claude ONLY   │
│ • Multi-tenant  │     │ • Single-tenant │
└─────────────────┘     └─────────────────┘`}</div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Proposed Architecture</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-4 whitespace-pre">{`┌─────────────────┐     ┌─────────────────┐
│ Auth Gateway    │────▶│ VIBE KANBAN     │
│ (thin layer)    │     │ (Fly.io)        │
│ • Supabase auth │◀────│ • ALL agents    │
│ • Voice inject  │     │ • Parallel exec │
│ • User routing  │     │ • Task mgmt     │
└─────────────────┘     └─────────────────┘`}</div>

        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">Migration Options</h4>
        <div className="space-y-2">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Option A: Full Replacement (Recommended)</p>
            <p className="text-xs text-[#8b949e]">Use VK frontend + backend. Add thin auth layer.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#f59e0b] font-medium">Option B: Backend Only</p>
            <p className="text-xs text-[#8b949e]">Keep My Jarvis UI, replace agent with VK backend.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#58a6ff] font-medium">Option C: Hybrid</p>
            <p className="text-xs text-[#8b949e]">My Jarvis for auth/routing, VK for everything else.</p>
          </div>
        </div>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK runs locally with all agents</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK Docker deploys on Fly.io</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Auth gateway routes to VK</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Voice injection works</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Multi-tenant isolation</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:35</div>
          <div className="text-sm text-[#58a6ff] font-medium">Ticket Created</div>
          <p className="text-sm text-[#8b949e]">Documented current vs proposed architecture. VK is Apache 2.0 - commercial use allowed.</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:30</div>
          <div className="text-sm text-[#3fb950] font-medium">License Verified</div>
          <p className="text-sm text-[#8b949e]">Vibe Kanban is Apache 2.0 licensed. Can fork, modify, deploy commercially.</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:50</div>
          <div className="text-sm text-[#a78bfa] font-medium">Option D Identified</div>
          <p className="text-sm text-[#8b949e]">Same pattern as current: VK React in Next.js, VK Rust on Fly.io per-user. See ticket 198 for deep dive.</p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:00</div>
          <div className="text-sm text-[#a78bfa] font-medium">Architecture Research</div>
          <p className="text-sm text-[#8b949e]">Analyzed VK: Rust backend + React frontend, multi-agent Executor trait, SQLite state, git worktrees.</p>
        </div>
      </div>
    ),
  },
  {
    id: 198,
    title: "Option D: VK Migration - Detailed Architecture",
    status: "in-progress",
    steps: [
      { text: "Document current My Jarvis architecture in detail", done: true },
      { text: "Map VK components to our pattern", done: true },
      { text: "Design the integration architecture", done: true },
      { text: "Identify API endpoints to proxy", done: false },
      { text: "Plan React component migration", done: false },
      { text: "Prototype the integration", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Option D: Same Pattern, Better Backend</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Take VK&apos;s React components, put them inside our Next.js app on Vercel.
          Deploy VK&apos;s Rust backend per-user on Fly.io. Same architecture pattern we already use.
        </p>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Why This Pattern Works</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1 mb-4">
          <li><strong>Proven:</strong> Already working with My Jarvis today</li>
          <li><strong>Multi-tenant:</strong> One Next.js app serves all users</li>
          <li><strong>Cost-efficient:</strong> Fly.io backends auto-stop after 5 min</li>
          <li><strong>Scalable:</strong> Add users without changing frontend deployment</li>
        </ul>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">What Changes</h3>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-[#f59e0b] font-medium mb-1">REPLACE</p>
              <p className="text-[#8b949e]">My Jarvis React → VK React</p>
              <p className="text-[#8b949e]">My Jarvis Agent → VK Rust</p>
            </div>
            <div>
              <p className="text-[#3fb950] font-medium mb-1">KEEP</p>
              <p className="text-[#8b949e]">Next.js wrapper</p>
              <p className="text-[#8b949e]">Supabase auth</p>
              <p className="text-[#8b949e]">API route proxying</p>
              <p className="text-[#8b949e]">Fly.io per-user pattern</p>
            </div>
          </div>
        </div>
      </>
    ),
    architecture: (
      <>
        {/* SECTION 1: CURRENT ARCHITECTURE */}
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 border-b border-[#333] pb-2">1. Current My Jarvis Architecture</h3>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">High-Level Overview</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────────────┐
│                          CURRENT MY JARVIS ARCHITECTURE                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  BROWSER                VERCEL (server)              FLY.IO (per-user)      │
│  ═══════                ═══════════════              ═════════════════      │
│                                                                             │
│  ┌─────────────┐       ┌─────────────────┐         ┌─────────────────┐     │
│  │ React       │       │  Next.js        │         │ my-jarvis-erez  │     │
│  │ Frontend    │       │  Backend        │   JWT   │ (Fly container) │     │
│  │             │       │                 │ ──────▶ │                 │     │
│  │ • ChatPage  │ ────▶ │  API Routes     │         │ Express/Hono    │     │
│  │ • FileTree  │       │  /api/desktop/  │ ◀────── │                 │     │
│  │ • Preview   │ ◀──── │                 │ NDJSON  │ ┌─────────────┐ │     │
│  │             │       │  ┌───────────┐  │         │ │ Claude SDK  │ │     │
│  │ (runs in    │       │  │ Static    │  │         │ │ (ONLY)      │ │     │
│  │  browser)   │       │  │ Proxy     │──┼─────────│ └─────────────┘ │     │
│  │             │       │  │ • JWT gen │  │         │                 │     │
│  └─────────────┘       │  │ • Route   │  │         │ ┌─────────────┐ │     │
│        │               │  │ • Stream  │  │         │ │ Voice Gen   │ │     │
│        │               │  └───────────┘  │         │ └─────────────┘ │     │
│        │               └─────────────────┘         └─────────────────┘     │
│        │                       │                            │              │
│        │                       │                   ┌─────────────────┐     │
│        │                       │                   │ Persistent Vol  │     │
│        │                       │                   │ • /workspace    │     │
│        │                       │                   │ • git repos     │     │
│        │                       │                   └─────────────────┘     │
│        │                       │                                           │
│        │                       ▼                                           │
│        │               ┌─────────────────┐         ┌─────────────────┐     │
│        │               │    Supabase     │         │ my-jarvis-yaron │     │
│        └──────────────▶│ • auth.users    │         │ (another user)  │     │
│          (auth only)   │ • user_instance │─────────│ ...             │     │
│                        │ • token_usage   │ lookup  └─────────────────┘     │
│                        └─────────────────┘                                 │
│                                                                             │
│  ═══════════════════════════════════════════════════════════════════════   │
│  KEY POINT: React NEVER talks to Fly.io directly.                          │
│  All requests go through Next.js API Routes which proxy to Fly.io.         │
│  ═══════════════════════════════════════════════════════════════════════   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Request Flow (Current)</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌──────────────────────────────────────────────────────────────────────────┐
│                         CURRENT REQUEST FLOW                              │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  USER types message                                                      │
│       │                                                                  │
│       ▼                                                                  │
│  ┌─────────────┐    ┌──────────────┐    ┌─────────────┐    ┌─────────┐ │
│  │ React       │───▶│ Next.js API  │───▶│ Static      │───▶│ Fly.io  │ │
│  │ ChatPage    │    │ /api/desktop │    │ Proxy       │    │ Agent   │ │
│  │             │    │ /[userId]/   │    │             │    │         │ │
│  │ sendMessage │    │ chat         │    │ getUserApp()│    │ Claude  │ │
│  │ ()          │    │              │    │ addJWT()    │    │ SDK     │ │
│  └─────────────┘    └──────────────┘    └─────────────┘    └─────────┘ │
│       ▲                                                         │       │
│       │                                                         │       │
│       │              NDJSON Stream Response                     │       │
│       └─────────────────────────────────────────────────────────┘       │
│                                                                          │
│  Key Files:                                                              │
│  • /app/api/desktop/[userId]/chat/route.ts  → API endpoint              │
│  • /lib/desktop/static-proxy.ts             → Proxy logic               │
│  • /lib/machines/static-apps-service.ts     → User→App lookup           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Component Structure (Current)</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
my-jarvis-web/                          my-jarvis-agent/
├── app/                                ├── lib/claude-webui-server/
│   ├── page.tsx (main)                 │   ├── app.ts (Hono server)
│   ├── api/                            │   ├── handlers/
│   │   └── desktop/[userId]/           │   │   ├── chat.ts ◀── Claude SDK
│   │       ├── chat/route.ts           │   │   └── files.ts
│   │       └── projects/               │   ├── middleware/
│   └── admin/                          │   │   └── auth.ts (JWT verify)
├── components/                         │   └── cli/
│   └── desktop/                        │       └── node.ts
│       ├── ChatPage.tsx                │
│       ├── FileTree.tsx                └── Dockerfile
│       └── FilePreview.tsx
├── lib/
│   ├── desktop/static-proxy.ts
│   └── machines/static-apps-service.ts
└── contexts/
    └── ChatStateContext.tsx
`}</pre>
        </div>

        {/* SECTION 2: VIBE KANBAN ARCHITECTURE */}
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 border-b border-[#333] pb-2 mt-8">2. Vibe Kanban Architecture</h3>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">VK Component Structure</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
vibe-kanban/
├── frontend/                           ◀── React app (port to Next.js)
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskBoard/              ◀── Kanban board UI
│   │   │   ├── AgentRunner/            ◀── Agent execution UI
│   │   │   ├── CodeReview/             ◀── Diff viewer
│   │   │   └── Settings/               ◀── Agent selection
│   │   ├── hooks/
│   │   │   └── useWebSocket.ts         ◀── Real-time updates
│   │   └── api/
│   │       └── client.ts               ◀── API calls to Rust backend
│   └── package.json
│
├── crates/                             ◀── Rust backend (deploy to Fly.io)
│   ├── server/                         ◀── HTTP API (Axum)
│   │   └── src/
│   │       ├── main.rs
│   │       ├── routes/
│   │       │   ├── tasks.rs
│   │       │   ├── agents.rs           ◀── Start/stop agents
│   │       │   └── projects.rs
│   │       └── handlers/
│   ├── executors/                      ◀── Agent abstraction
│   │   └── src/
│   │       ├── lib.rs
│   │       ├── claude.rs               ◀── Claude Code executor
│   │       ├── codex.rs                ◀── Codex executor
│   │       ├── gemini.rs               ◀── Gemini executor
│   │       └── cursor.rs               ◀── Cursor executor
│   ├── db/                             ◀── SQLite with SQLx
│   └── services/                       ◀── Business logic
│
└── Dockerfile                          ◀── Builds Rust binary + serves React
`}</pre>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">VK&apos;s Executor Pattern (Key Innovation)</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌──────────────────────────────────────────────────────────────────────────┐
│                      VIBE KANBAN EXECUTOR PATTERN                         │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Frontend sends:  { "agent": "claude", "task": "Fix bug in auth.ts" }   │
│       │                                                                  │
│       ▼                                                                  │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                     Rust Backend (Axum)                          │    │
│  │                                                                  │    │
│  │   request ──▶ ┌─────────────────────────────────────────┐       │    │
│  │               │         Executor Trait                   │       │    │
│  │               │                                          │       │    │
│  │               │   match agent {                          │       │    │
│  │               │     "claude" => ClaudeExecutor::run()    │       │    │
│  │               │     "codex"  => CodexExecutor::run()     │       │    │
│  │               │     "gemini" => GeminiExecutor::run()    │       │    │
│  │               │     "cursor" => CursorExecutor::run()    │       │    │
│  │               │   }                                      │       │    │
│  │               │                                          │       │    │
│  │               └─────────────────────────────────────────┘       │    │
│  │                              │                                   │    │
│  │                              ▼                                   │    │
│  │               ┌─────────────────────────────────────────┐       │    │
│  │               │         Git Worktree                     │       │    │
│  │               │   (Isolated branch per task)             │       │    │
│  │               │   • Task 1 → /worktrees/task-1           │       │    │
│  │               │   • Task 2 → /worktrees/task-2           │       │    │
│  │               │   (Parallel execution, no conflicts)     │       │    │
│  │               └─────────────────────────────────────────┘       │    │
│  │                                                                  │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        {/* SECTION 3: OPTION D ARCHITECTURE */}
        <h3 className="text-lg font-semibold text-[#3fb950] mb-4 border-b border-[#333] pb-2 mt-8">3. Option D: The Integration Architecture</h3>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Full System Diagram</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────────────┐
│                    OPTION D: MY JARVIS + VIBE KANBAN                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  BROWSER            VERCEL (server)                FLY.IO (per-user)        │
│  ═══════            ═══════════════                ═════════════════        │
│                                                                             │
│  ┌─────────────┐   ┌─────────────────────────┐    ┌─────────────────────┐  │
│  │ VK React    │   │    my-jarvis-web        │    │  vk-erez            │  │
│  │ Components  │   │    (Next.js 15)         │    │  (VK Rust backend)  │  │
│  │ (in Next.js)│   │                         │    │                     │  │
│  │             │   │  ┌───────────────────┐  │    │  ┌───────────────┐  │  │
│  │ • TaskBoard │   │  │   API Routes      │  │    │  │ Axum Server   │  │  │
│  │ • AgentRun  │──▶│  │   /api/vk/        │  │    │  │ (Rust)        │  │  │
│  │ • CodeReview│   │  │   • tasks         │  │    │  │               │  │  │
│  │ • Settings  │   │  │   • agents        │  │    │  │ ┌───────────┐ │  │  │
│  │             │   │  │   • projects      │  │    │  │ │ Executors │ │  │  │
│  │ (runs in    │   │  │   • stream        │  │    │  │ │ • Claude  │ │  │  │
│  │  browser)   │◀──│  │                   │  │    │  │ │ • Codex   │ │  │  │
│  └─────────────┘   │  └─────────┬─────────┘  │    │  │ │ • Gemini  │ │  │  │
│                    │            │            │    │  │ │ • Cursor  │ │  │  │
│                    │            ▼            │    │  │ └───────────┘ │  │  │
│                    │  ┌───────────────────┐  │    │  │               │  │  │
│                    │  │   VK Proxy Layer  │  │    │  │ ┌───────────┐ │  │  │
│                    │  │   • JWT generation│  │JWT │  │ │ SQLite DB │ │  │  │
│                    │  │   • User routing  │──┼────┼─▶│ │ (volume)  │ │  │  │
│                    │  │   • Voice inject  │◀─┼────┼──│ └───────────┘ │  │  │
│                    │  └───────────────────┘  │NDJSON │               │  │  │
│                    │            │            │    │  │ ┌───────────┐ │  │  │
│                    │            ▼            │    │  │ │Git Worktrs│ │  │  │
│                    │  ┌───────────────────┐  │    │  │ │(parallel) │ │  │  │
│                    │  │  Voice Generation │  │    │  │ └───────────┘ │  │  │
│                    │  │  (stays in Next)  │  │    │  └───────────────┘  │  │
│                    │  └───────────────────┘  │    │                     │  │
│                    └─────────────────────────┘    │  Persistent Volume  │  │
│                              │                    │  • /repos           │  │
│                              ▼                    │  • /db.sqlite       │  │
│                    ┌─────────────────────────┐    │  • /worktrees       │  │
│                    │       Supabase          │    └─────────────────────┘  │
│                    │  • user_instances table │                             │
│                    │  • auth.users           │    ┌─────────────────────┐  │
│                    └─────────────────────────┘    │  vk-yaron (user 2)  │  │
│                              ▲                    │  (same pattern)     │  │
│                              │                    └─────────────────────┘  │
│                    Maps user_id → vk_app_url                               │
│                                                                             │
│  ═══════════════════════════════════════════════════════════════════════   │
│  KEY: React (browser) → Next.js API Routes → VK Proxy → Fly.io backend    │
│  React NEVER talks to Fly.io directly. All traffic goes through Next.js.  │
│  ═══════════════════════════════════════════════════════════════════════   │
│                                                                             │
│  BENEFITS:                                                                  │
│  ✓ Multi-agent support (Claude, Codex, Gemini, Cursor)                     │
│  ✓ Parallel execution with git worktrees                                   │
│  ✓ Same cost model (auto-stop after 5 min)                                 │
│  ✓ Same multi-tenant pattern                                               │
│  ✓ Voice generation preserved                                              │
│  ✓ Supabase auth preserved                                                 │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Request Flow (Option D)</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌──────────────────────────────────────────────────────────────────────────┐
│                      OPTION D REQUEST FLOW                                │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  USER selects agent (e.g., "Gemini") and creates task                   │
│       │                                                                  │
│       ▼                                                                  │
│  ┌─────────────┐    ┌──────────────┐    ┌─────────────┐    ┌─────────┐ │
│  │ VK React    │───▶│ Next.js API  │───▶│ VK Proxy    │───▶│ Fly.io  │ │
│  │ TaskBoard   │    │ /api/vk/     │    │ Layer       │    │ VK Rust │ │
│  │ (in Next.js)│    │ tasks        │    │             │    │ Backend │ │
│  │             │    │              │    │ getUserVK() │    │         │ │
│  │ createTask()│    │              │    │ addJWT()    │    │ Executor│ │
│  └─────────────┘    └──────────────┘    └─────────────┘    │ Pattern │ │
│       ▲                                                     └─────────┘ │
│       │                                                         │       │
│       │              NDJSON Stream + Voice                      │       │
│       │◀────────────────────────────────────────────────────────┘       │
│       │                    │                                            │
│       │                    ▼                                            │
│       │         ┌─────────────────────┐                                 │
│       │         │ Voice Injection     │                                 │
│       │         │ (in Next.js proxy)  │                                 │
│       │         │ • Intercept text    │                                 │
│       └─────────│ • Generate audio    │                                 │
│                 │ • Attach audioUrl   │                                 │
│                 └─────────────────────┘                                 │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        {/* SECTION 4: MAPPING */}
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 border-b border-[#333] pb-2 mt-8">4. Component Mapping</h3>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">What Maps to What</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[#60a5fa]">
                <th className="text-left p-2 border-b border-[#333]">Current (My Jarvis)</th>
                <th className="text-left p-2 border-b border-[#333]">→</th>
                <th className="text-left p-2 border-b border-[#333]">Option D (VK)</th>
              </tr>
            </thead>
            <tbody className="text-[#8b949e]">
              <tr><td className="p-2 border-b border-[#333]">ChatPage.tsx</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">TaskBoard + AgentRunner</td></tr>
              <tr><td className="p-2 border-b border-[#333]">FileTree.tsx</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">VK&apos;s FileExplorer</td></tr>
              <tr><td className="p-2 border-b border-[#333]">FilePreview.tsx</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">CodeReview (better!)</td></tr>
              <tr><td className="p-2 border-b border-[#333]">/api/desktop/chat</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">/api/vk/agents/run</td></tr>
              <tr><td className="p-2 border-b border-[#333]">static-proxy.ts</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">vk-proxy.ts (same pattern)</td></tr>
              <tr><td className="p-2 border-b border-[#333]">Claude SDK only</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">Executor trait (all agents)</td></tr>
              <tr><td className="p-2 border-b border-[#333]">Express/Hono (Node)</td><td className="p-2 border-b border-[#333]">→</td><td className="p-2 border-b border-[#333]">Axum (Rust)</td></tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">New File Structure</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
my-jarvis-web/                          vk-backend/ (new repo)
├── app/                                ├── crates/
│   ├── page.tsx                        │   ├── server/     ◀── Axum HTTP
│   ├── api/                            │   ├── executors/  ◀── Agent abstraction
│   │   └── vk/           ◀── NEW       │   ├── db/         ◀── SQLite
│   │       ├── tasks/                  │   └── services/
│   │       ├── agents/                 │
│   │       ├── projects/               ├── Dockerfile      ◀── Rust only, no React
│   │       └── stream/                 │
│   └── admin/                          └── fly.toml
├── components/
│   └── vk/               ◀── VK React ported
│       ├── TaskBoard.tsx
│       ├── AgentRunner.tsx
│       ├── CodeReview.tsx
│       └── Settings.tsx
├── lib/
│   ├── vk/
│   │   ├── vk-proxy.ts   ◀── Same pattern as static-proxy
│   │   └── vk-service.ts ◀── Same pattern as static-apps-service
│   └── voice/            ◀── Keep voice generation
└── contexts/
    └── VKStateContext.tsx
`}</pre>
        </div>

        {/* SECTION 5: MIGRATION STEPS */}
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 border-b border-[#333] pb-2 mt-8">5. Migration Steps</h3>

        <div className="space-y-3">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 1: Fork VK Rust Backend</p>
            <p className="text-xs text-[#8b949e]">Create vk-backend repo with just the Rust crates. Remove React frontend from Docker build.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 2: Deploy VK Rust to Fly.io</p>
            <p className="text-xs text-[#8b949e]">Same pattern as my-jarvis-agent. Per-user apps, persistent volumes, auto-stop.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 3: Port VK React to Next.js</p>
            <p className="text-xs text-[#8b949e]">Copy VK frontend/src/components into my-jarvis-web/components/vk/</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 4: Create VK Proxy Layer</p>
            <p className="text-xs text-[#8b949e]">Copy static-proxy.ts pattern. Add JWT, route to user&apos;s VK instance.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 5: Add Voice Injection</p>
            <p className="text-xs text-[#8b949e]">Intercept responses in proxy, generate voice, attach audioUrl.</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium">Step 6: Update Provisioning</p>
            <p className="text-xs text-[#8b949e]">Admin page creates vk-{'{username}'} apps instead of my-jarvis-{'{username}'}</p>
          </div>
        </div>
      </>
    ),
    testing: (
      <>
        <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Validation Checklist</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK Rust builds and runs standalone</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK Rust deploys to Fly.io</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK React components render in Next.js</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">API proxy routes correctly to VK backend</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Claude executor works through proxy</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Gemini executor works through proxy</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Codex executor works through proxy</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Voice injection works</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Auto-stop after 5 min works</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Wake on demand works</span></div>
          <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Multi-user isolation works</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:55</div>
          <div className="text-sm text-[#58a6ff] font-medium">Detailed Architecture Created</div>
          <p className="text-sm text-[#8b949e]">Full diagrams showing current state, VK structure, and Option D integration.</p>
        </div>
      </div>
    ),
  },
  {
    id: 199,
    title: "VK Migration: Multi-Agent Architecture MVP",
    status: "todo",
    steps: [
      { text: "PHASE 1: Local VK Setup", done: false },
      { text: "Clone Vibe Kanban repo locally", done: false },
      { text: "Run VK locally (Docker or native Rust)", done: false },
      { text: "Understand VK file structure and components", done: false },
      { text: "Test creating a project and running an agent", done: false },

      { text: "PHASE 2: Direct Mode Workaround", done: true },
      { text: "Use VK unmodified - no Rust code changes", done: true },
      { text: "Give agents WORKING DIRECTORY instruction pointing to main repo", done: true },
      { text: "Agents write to /Users/erezfern/Workspace/jarvis directly", done: true },
      { text: "Worktrees still created but unused (acceptable overhead)", done: true },
      { text: "If bugs arise, reconsider modifying VK Rust code", done: false },

      { text: "PHASE 3: Fork React & Change Layout", done: false },
      { text: "Create my-jarvis-vk-frontend repo (fork VK React)", done: false },
      { text: "Create new layout: FileTree | Preview | Chat (always visible)", done: false },
      { text: "Reframe Kanban as 'Active Agents' strip (horizontal, collapsible)", done: false },
      { text: "Active Agents strip only appears when agents are running", done: false },
      { text: "Strip shows next to chat panel when active", done: false },
      { text: "Click agent card → expand to see output", done: false },
      { text: "Keep AgentRunner, FileExplorer, CodeReview components", done: false },
      { text: "Test new layout connects to local VK backend", done: false },

      { text: "PHASE 4: Add Supabase Auth", done: false },
      { text: "Add @supabase/supabase-js to React app", done: false },
      { text: "Create user_apps table in Supabase", done: false },
      { text: "Create login page with Supabase Auth", done: false },
      { text: "Fetch user's fly_app_url after login", done: false },
      { text: "Add JWT verification to VK Rust backend", done: false },

      { text: "PHASE 5: Deploy Static React to Vercel", done: false },
      { text: "Build React app (npm run build)", done: false },
      { text: "Deploy to Vercel as static site", done: false },
      { text: "Configure environment variables (Supabase URL/key)", done: false },
      { text: "Test login flow on deployed site", done: false },

      { text: "PHASE 6: Deploy VK Backend to Fly.io", done: false },
      { text: "Create fly.toml for VK Rust backend", done: false },
      { text: "Create Fly.io app: my-jarvis-vk-erez", done: false },
      { text: "Configure persistent volume for repos/db", done: false },
      { text: "Deploy VK Rust to Fly.io", done: false },
      { text: "Add fly_app_url to Supabase user_apps", done: false },
      { text: "Configure CORS for Vercel domain", done: false },

      { text: "PHASE 7: End-to-End Testing", done: false },
      { text: "Test login → get backend URL → WebSocket connect", done: false },
      { text: "Test agent execution (Claude) through full stack", done: false },
      { text: "Test file tree and preview sync", done: false },
      { text: "Test auto-stop after 5 min inactivity", done: false },
      { text: "Test auto-wake on reconnect", done: false },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Replace My Jarvis architecture with Vibe Kanban&apos;s multi-agent system. Enable Claude, Codex, Gemini, and Cursor support while keeping our chat-first UI.
        </p>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Why VK?</h3>
        <ul className="list-disc list-inside text-sm text-[#8b949e] space-y-1 mb-4">
          <li><span className="text-[#3fb950]">Multi-agent executor pattern</span> - Switch between Claude, Codex, Gemini, Cursor</li>
          <li><span className="text-[#3fb950]">Battle-tested streaming</span> - WebSocket + JSON Patch</li>
          <li><span className="text-[#3fb950]">Rust backend</span> - Fast, reliable, modern</li>
          <li><span className="text-[#3fb950]">Apache 2.0 license</span> - Commercial use allowed</li>
        </ul>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Key Decisions</h3>
        <div className="bg-[#1a3b5c] border-l-4 border-[#58a6ff] p-3 rounded-r-lg mb-4">
          <p className="text-sm text-[#58a6ff] font-medium mb-2">Orchestrator Model (Not Team Model)</p>
          <p className="text-sm text-[#8b949e]">
            Jarvis is the brain, helpers are hands. No git worktrees needed - Jarvis coordinates to avoid conflicts. All agents work on main branch.
          </p>
        </div>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">What We Keep vs Change</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#3fb950] font-medium mb-2">KEEP FROM VK</p>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Executor pattern (multi-agent)</li>
              <li>• WebSocket streaming</li>
              <li>• Rust backend</li>
              <li>• React components</li>
              <li>• Task/Kanban data model</li>
            </ul>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <p className="text-xs text-[#f85149] font-medium mb-2">CHANGE FROM VK</p>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Kanban → Active Agents strip</li>
              <li>• Git worktrees → main branch</li>
              <li>• Task-first → Chat-first</li>
              <li>• Branch isolation → shared repo</li>
            </ul>
          </div>
        </div>

        <h3 className="text-base font-semibold text-[#e6edf3] mb-3 mt-4">UI Concept: Active Agents Strip</h3>
        <div className="bg-[#1a3b5c] border-l-4 border-[#58a6ff] p-3 rounded-r-lg">
          <p className="text-sm text-[#8b949e]">
            When Jarvis dispatches helper agents, they appear in a collapsible strip next to the chat.
            The strip only shows when agents are active. Click an agent card to see its live output.
            VK&apos;s &quot;tasks&quot; become &quot;agents&quot; - same data model, different UI metaphor.
          </p>
        </div>
      </>
    ),
    architecture: (
      <>
        {/* === OVERVIEW SECTION === */}
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Target Architecture Overview</h4>
        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs text-[#8b949e] mb-4 overflow-x-auto">
          <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────────────┐
│                         MY JARVIS + VK ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  BROWSER            VERCEL (static)           FLY.IO (per-user)             │
│  ┌─────────────┐   ┌─────────────────┐       ┌─────────────────┐           │
│  │ VK React    │   │ Static build    │       │ VK Rust Backend │           │
│  │ (forked)    │──▶│ Vercel CDN      │       │ • Executors     │           │
│  │ FileTree    │   │ (FREE)          │       │ • WebSocket API │           │
│  │ Preview     │   └────────┬────────┘       │ • NO worktrees  │           │
│  │ Chat        │            │                └────────▲────────┘           │
│  └─────────────┘            │  1. Login              │                     │
│        │                    ▼                        │ 3. WebSocket        │
│        │           ┌─────────────────┐               │    + JWT            │
│        └──────────▶│    SUPABASE     │───────────────┘                     │
│                    │ Auth + user_apps │  2. Get fly_url                    │
│                    └─────────────────┘                                     │
└─────────────────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        {/* === PHASE 1: LOCAL VK SETUP === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            📦 PHASE 1: Local VK Setup — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">VK Crate Structure</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
vibe-kanban/
├── Cargo.toml              # Workspace manifest
├── crates/
│   ├── server/             # Main HTTP server + WebSocket
│   │   ├── src/main.rs     # Entry point (line 28: tokio::main)
│   │   ├── src/lib.rs      # DeploymentImpl type alias
│   │   └── src/routes/     # API endpoints
│   │       ├── mod.rs      # Route registration
│   │       ├── sessions/   # Session management
│   │       └── tasks.rs    # Task CRUD
│   │
│   ├── db/                 # SQLite + SQLx models
│   │   └── src/models/     # workspace.rs, session.rs, etc.
│   │
│   ├── executors/          # Multi-agent executor pattern
│   │   └── src/executors/  # claude.rs, codex.rs, cursor.rs
│   │
│   ├── services/           # Business logic
│   │   └── src/services/
│   │       ├── workspace_manager.rs   # Creates workspaces
│   │       ├── worktree_manager.rs    # Git worktree ops
│   │       └── container.rs           # ContainerService trait
│   │
│   ├── local-deployment/   # LocalDeployment impl
│   │   └── src/
│   │       ├── lib.rs      # LocalDeployment struct
│   │       └── container.rs # LocalContainerService
│   │
│   └── utils/              # Shared utilities
│
└── frontend/               # React app (Vite)
    └── src/
        ├── App.tsx         # Routes & providers
        ├── components/     # UI components
        ├── contexts/       # React contexts
        └── hooks/          # Custom hooks
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Boot Sequence</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
main.rs:29  → tokio::main async
main.rs:53  → DeploymentImpl::new().await
            ↓
local-deployment/lib.rs:69 → Deployment::new()
  → load_config_from_file()       # Read ~/.vk/config.json
  → DBService::new().await?       # Open SQLite
  → LocalContainerService::new()  # Setup execution tracking
  → EventService::new()           # SSE events
            ↓
main.rs:96  → routes::router(deployment)  # Build Axum router
main.rs:136 → axum::serve(listener, app)  # Start server
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Environment Variables</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs">
              <table className="w-full text-[#8b949e]">
                <thead><tr className="text-[#e6edf3] border-b border-[#30363d]">
                  <th className="text-left pb-2">Variable</th>
                  <th className="text-left pb-2">Default</th>
                  <th className="text-left pb-2">Purpose</th>
                </tr></thead>
                <tbody className="font-mono">
                  <tr><td className="py-1">BACKEND_PORT</td><td>0 (auto)</td><td>Server port</td></tr>
                  <tr><td className="py-1">HOST</td><td>127.0.0.1</td><td>Bind address</td></tr>
                  <tr><td className="py-1">RUST_LOG</td><td>info</td><td>Log level</td></tr>
                  <tr><td className="py-1">ANTHROPIC_API_KEY</td><td>—</td><td>Claude API</td></tr>
                  <tr><td className="py-1">OPENAI_API_KEY</td><td>—</td><td>Codex API</td></tr>
                </tbody>
              </table>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2 mt-3">Native Rust Setup Commands</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
              <pre>{`# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Clone VK
git clone https://github.com/vibe-kanban/vibe-kanban.git
cd vibe-kanban

# Install deps and run
pnpm install
pnpm run dev  # Starts both backend and frontend`}</pre>
            </div>
          </div>
        </details>

        {/* === PHASE 2: REMOVE WORKTREE LOGIC === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            🔧 PHASE 2: Remove Worktree Logic — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Current Worktree Flow (TO BE BYPASSED)</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
User creates workspace → workspace_manager.rs:59
                              ↓
                      WorkspaceManager::create_workspace()
                              ↓
                      WorktreeManager::create_worktree()  ← SKIP THIS
                              ↓
                      Creates: /tmp/vibe-kanban/worktrees/{uuid}-{title}/{repo}
                              ↓
                      Agent executes in worktree (isolated branch)
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Files to Modify</h5>

            <div className="mb-3">
              <p className="text-xs text-[#f0883e] font-mono mb-1">crates/db/src/models/workspace.rs</p>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
                <pre>{`// ADD new field to Workspace struct
pub struct Workspace {
    pub id: Uuid,
    pub task_id: Uuid,
    pub branch: String,
    pub container_ref: Option<String>,
    pub agent_working_dir: Option<String>,
    pub use_main_branch: bool,  // ← NEW FIELD
    // ...
}

// ADD to CreateWorkspace
pub struct CreateWorkspace {
    pub branch: String,
    pub use_main_branch: Option<bool>,  // ← NEW
}`}</pre>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs text-[#f0883e] font-mono mb-1">crates/services/src/services/workspace_manager.rs:59-137</p>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
                <pre>{`// MODIFY create_workspace() - add bypass logic
pub async fn create_workspace(
    workspace_dir: &Path,
    repos: &[RepoWorkspaceInput],
    branch_name: &str,
    use_main_branch: bool,  // ← NEW PARAM
) -> Result<WorktreeContainer, WorkspaceError> {

    // NEW: If use_main_branch, skip worktree creation
    if use_main_branch {
        info!("Skipping worktree creation - using main branch directly");
        let worktrees = repos.iter().map(|input| {
            RepoWorktree {
                repo_id: input.repo.id,
                repo_name: input.repo.name.clone(),
                source_repo_path: input.repo.path.clone(),
                worktree_path: input.repo.path.clone(), // USE ORIGINAL PATH
            }
        }).collect();

        return Ok(WorktreeContainer {
            workspace_dir: repos[0].repo.path.clone(),
            worktrees,
        });
    }

    // ... existing worktree logic ...
}`}</pre>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs text-[#f0883e] font-mono mb-1">crates/local-deployment/src/container.rs:912-970</p>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
                <pre>{`// MODIFY create() in ContainerService impl
async fn create(&self, workspace: &Workspace) -> Result<ContainerRef, ContainerError> {
    let task = workspace.parent_task(&self.db.pool).await?...;

    // NEW: Check use_main_branch flag
    if workspace.use_main_branch {
        // Return the original repo path as container_ref
        let repositories = WorkspaceRepo::find_repos_for_workspace(...).await?;
        let primary_repo = &repositories[0];
        let container_ref = primary_repo.path.to_string_lossy().to_string();

        Workspace::update_container_ref(&self.db.pool, workspace.id, &container_ref).await?;
        return Ok(container_ref);
    }

    // ... existing worktree creation logic ...
}`}</pre>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs text-[#f0883e] font-mono mb-1">crates/server/src/routes/sessions/mod.rs:177-186</p>
              <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e]">
                <pre>{`// MODIFY follow_up() - skip restore_worktrees_to_process for main branch
if let Some(proc_id) = payload.retry_process_id {
    // ... validation ...

    // NEW: Skip git reset for main branch workspaces
    if !workspace.use_main_branch {
        let perform_git_reset = payload.perform_git_reset.unwrap_or(true);
        restore_worktrees_to_process(...).await?;
    }

    // ... rest of logic ...
}`}</pre>
              </div>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2 mt-3">Migration Script (SQLite)</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
              <pre>{`-- Add column to workspaces table
ALTER TABLE workspaces ADD COLUMN use_main_branch BOOLEAN DEFAULT false;

-- For new installations, this goes in migrations/`}</pre>
            </div>
          </div>
        </details>

        {/* === PHASE 3: FORK REACT & CHANGE LAYOUT === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            🎨 PHASE 3: Fork React & Change Layout — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">VK React Component Architecture</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
frontend/src/
├── App.tsx                   # Main router - MODIFY for new routes
│   └── Uses: BrowserRouter, Routes from react-router-dom
│
├── components/
│   ├── layout/
│   │   ├── NormalLayout.tsx  # Current 3-column layout - REPLACE
│   │   └── NewDesignLayout.tsx  # New design - USE AS BASE
│   │
│   ├── ui-new/              # New design system - KEEP
│   │   ├── Sidebar/
│   │   ├── ChatPanel/
│   │   └── FileExplorer/
│   │
│   └── tasks/               # Task/Agent components - REUSE
│       └── TaskRunner.tsx   # Executes agents - KEEP
│
├── contexts/
│   ├── WorkspaceContext.tsx # Workspace state - KEEP
│   ├── ExecutionProcessesContext.tsx  # Agent tracking - KEEP
│   └── SearchContext.tsx    # Global search - KEEP
│
├── hooks/
│   ├── useAttempt.ts        # Workspace data - KEEP
│   ├── useWorkspaceSessions.ts  # Session mgmt - KEEP
│   └── useDiffStream.ts     # File changes - KEEP
│
└── stores/                  # Zustand stores
    └── Various state stores - KEEP
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">New Layout Component</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
// NEW FILE: src/components/layout/MyJarvisLayout.tsx

import { Allotment } from 'allotment';
import { FileExplorer } from '../ui-new/FileExplorer';
import { CodePreview } from '../ui-new/CodePreview';
import { ChatPanel } from '../ui-new/ChatPanel';
import { ActiveAgentsStrip } from '../agents/ActiveAgentsStrip';
import { useExecutionProcesses } from '@/contexts/ExecutionProcessesContext';

export function MyJarvisLayout() {
  const { runningProcesses } = useExecutionProcesses();
  const hasActiveAgents = runningProcesses.length > 0;

  return (
    <div className="flex flex-col h-screen">
      {/* Active Agents Strip - only when agents running */}
      {hasActiveAgents && (
        <ActiveAgentsStrip processes={runningProcesses} />
      )}

      {/* Main 3-panel layout */}
      <Allotment className="flex-1">
        <Allotment.Pane preferredSize={250} minSize={200}>
          <FileExplorer />
        </Allotment.Pane>

        <Allotment.Pane preferredSize="50%">
          <CodePreview />
        </Allotment.Pane>

        <Allotment.Pane preferredSize={400} minSize={300}>
          <ChatPanel alwaysVisible={true} />
        </Allotment.Pane>
      </Allotment>
    </div>
  );
}
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Active Agents Strip Component</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
// NEW FILE: src/components/agents/ActiveAgentsStrip.tsx

import { ExecutionProcess, ExecutionProcessStatus } from 'shared/types';

interface Props {
  processes: ExecutionProcess[];
}

export function ActiveAgentsStrip({ processes }: Props) {
  return (
    <div className="h-20 bg-[#161b22] border-b border-[#30363d] flex items-center px-4 gap-3 overflow-x-auto">
      <span className="text-xs text-[#8b949e] font-medium whitespace-nowrap">
        ACTIVE AGENTS
      </span>

      {processes.map(proc => (
        <AgentCard key={proc.id} process={proc} />
      ))}
    </div>
  );
}

function AgentCard({ process }: { process: ExecutionProcess }) {
  const isRunning = process.status === ExecutionProcessStatus.RUNNING;

  return (
    <div className="flex-shrink-0 w-32 h-14 bg-[#0d1117] rounded-lg p-2
                    border border-[#30363d] hover:border-[#58a6ff] cursor-pointer">
      <div className="flex items-center gap-2">
        {isRunning ? (
          <span className="animate-spin">🔄</span>
        ) : (
          <span>✓</span>
        )}
        <span className="text-xs text-[#e6edf3] truncate">
          {process.summary || 'Agent'}
        </span>
      </div>
    </div>
  );
}
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Key Dependencies (from VK)</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs">
              <table className="w-full text-[#8b949e]">
                <thead><tr className="text-[#e6edf3] border-b border-[#30363d]">
                  <th className="text-left pb-2">Package</th>
                  <th className="text-left pb-2">Purpose</th>
                </tr></thead>
                <tbody className="font-mono">
                  <tr><td className="py-1">allotment</td><td>Resizable panels</td></tr>
                  <tr><td className="py-1">@tanstack/react-query</td><td>Data fetching</td></tr>
                  <tr><td className="py-1">zustand</td><td>State management</td></tr>
                  <tr><td className="py-1">react-router-dom</td><td>Routing</td></tr>
                  <tr><td className="py-1">rfc6902</td><td>JSON Patch (WebSocket)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        {/* === PHASE 4: ADD SUPABASE AUTH === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            🔐 PHASE 4: Add Supabase Auth — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Auth Flow Diagram</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  React Client   │     │    Supabase     │     │   VK Backend    │
└────────┬────────┘     └────────┬────────┘     └────────┬────────┘
         │                       │                       │
         │ 1. Login (email/pw)   │                       │
         │──────────────────────▶│                       │
         │                       │                       │
         │ 2. JWT + user_id      │                       │
         │◀──────────────────────│                       │
         │                       │                       │
         │ 3. Query user_apps    │                       │
         │──────────────────────▶│                       │
         │                       │                       │
         │ 4. Return fly_app_url │                       │
         │◀──────────────────────│                       │
         │                       │                       │
         │ 5. WebSocket + JWT in header                  │
         │──────────────────────────────────────────────▶│
         │                       │                       │
         │                       │     6. Verify JWT     │
         │                       │◀──────────────────────│
         │                       │                       │
         │                       │     7. OK / 401       │
         │                       │──────────────────────▶│
         │                       │                       │
         │ 8. Connection established                     │
         │◀──────────────────────────────────────────────│
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Supabase Table Schema</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff] mb-3">
              <pre>{`-- user_apps table
CREATE TABLE user_apps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL UNIQUE,
  fly_app_name TEXT NOT NULL,        -- e.g., "my-jarvis-vk-erez"
  fly_app_url TEXT NOT NULL,         -- e.g., "https://my-jarvis-vk-erez.fly.dev"
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_apps ENABLE ROW LEVEL SECURITY;

-- Policy: users can only read their own row
CREATE POLICY "Users can read own app" ON user_apps
  FOR SELECT USING (auth.uid() = user_id);`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">React Auth Hook</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre>{`// NEW FILE: src/hooks/useSupabaseAuth.ts

import { createClient } from '@supabase/supabase-js';
import { useState, useEffect } from 'react';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

interface UserApp {
  fly_app_url: string;
}

export function useSupabaseAuth() {
  const [user, setUser] = useState(null);
  const [flyAppUrl, setFlyAppUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);

        if (session?.user) {
          // Fetch user's Fly.io app URL
          const { data } = await supabase
            .from('user_apps')
            .select('fly_app_url')
            .eq('user_id', session.user.id)
            .single();

          setFlyAppUrl(data?.fly_app_url ?? null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const getAccessToken = async () => {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token;
  };

  return { user, flyAppUrl, loading, getAccessToken, supabase };
}`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Rust JWT Verification Middleware</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre>{`// NEW FILE: crates/server/src/middleware/supabase_auth.rs

use axum::{
    extract::Request,
    http::StatusCode,
    middleware::Next,
    response::Response,
};
use jsonwebtoken::{decode, DecodingKey, Validation, Algorithm};

#[derive(Debug, Deserialize)]
struct Claims {
    sub: String,  // user_id
    exp: usize,
}

pub async fn verify_supabase_jwt(
    request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    let auth_header = request
        .headers()
        .get("Authorization")
        .and_then(|h| h.to_str().ok())
        .ok_or(StatusCode::UNAUTHORIZED)?;

    let token = auth_header
        .strip_prefix("Bearer ")
        .ok_or(StatusCode::UNAUTHORIZED)?;

    let jwt_secret = std::env::var("SUPABASE_JWT_SECRET")
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    let key = DecodingKey::from_secret(jwt_secret.as_bytes());
    let validation = Validation::new(Algorithm::HS256);

    decode::<Claims>(token, &key, &validation)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    Ok(next.run(request).await)
}`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Environment Variables</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs">
              <table className="w-full text-[#8b949e]">
                <thead><tr className="text-[#e6edf3] border-b border-[#30363d]">
                  <th className="text-left pb-2">Variable</th>
                  <th className="text-left pb-2">Where</th>
                </tr></thead>
                <tbody className="font-mono">
                  <tr><td className="py-1">VITE_SUPABASE_URL</td><td>React (Vercel)</td></tr>
                  <tr><td className="py-1">VITE_SUPABASE_ANON_KEY</td><td>React (Vercel)</td></tr>
                  <tr><td className="py-1">SUPABASE_JWT_SECRET</td><td>Rust (Fly.io)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        {/* === PHASE 5: DEPLOY STATIC REACT TO VERCEL === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            🚀 PHASE 5: Deploy Static React to Vercel — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Build & Deploy Flow</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────┐
│                        VERCEL DEPLOYMENT                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  GitHub Push  ───▶  Vercel Build  ───▶  CDN Distribution            │
│                                                                     │
│  Build Process:                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ 1. pnpm install                                                │ │
│  │ 2. pnpm run generate-types  (if using shared types)            │ │
│  │ 3. cd frontend && pnpm run build                               │ │
│  │ 4. Output: frontend/dist/                                      │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  Output Structure:                                                  │
│  dist/                                                              │
│  ├── index.html                                                     │
│  ├── assets/                                                        │
│  │   ├── index-[hash].js                                           │
│  │   └── index-[hash].css                                          │
│  └── favicon.ico                                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">vercel.json Configuration</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff] mb-3">
              <pre>{`{
  "buildCommand": "cd frontend && pnpm run build",
  "outputDirectory": "frontend/dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Vercel Environment Variables</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs mb-3">
              <table className="w-full text-[#8b949e]">
                <thead><tr className="text-[#e6edf3] border-b border-[#30363d]">
                  <th className="text-left pb-2">Variable</th>
                  <th className="text-left pb-2">Value</th>
                </tr></thead>
                <tbody className="font-mono">
                  <tr><td className="py-1">VITE_SUPABASE_URL</td><td>https://xxx.supabase.co</td></tr>
                  <tr><td className="py-1">VITE_SUPABASE_ANON_KEY</td><td>eyJ...</td></tr>
                </tbody>
              </table>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">CLI Commands</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
              <pre>{`# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (from repo root)
vercel --prod

# Set environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY`}</pre>
            </div>
          </div>
        </details>

        {/* === PHASE 6: DEPLOY VK BACKEND TO FLY.IO === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            ☁️ PHASE 6: Deploy VK Backend to Fly.io — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Fly.io Architecture</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────┐
│                         FLY.IO DEPLOYMENT                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │                    Fly.io Machine                              │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │                  VK Rust Server                          │  │ │
│  │  │  • Axum HTTP + WebSocket                                 │  │ │
│  │  │  • Executor processes (Claude, Codex, etc.)              │  │ │
│  │  │  • SQLite DB at /data/vk.db                              │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  │                           │                                    │ │
│  │                           ▼                                    │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │           Persistent Volume (/data)                      │  │ │
│  │  │  • SQLite database                                       │  │ │
│  │  │  • Git repos (cloned once)                               │  │ │
│  │  │  • Config files                                          │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  Auto-stop: Machine stops after 5 min idle (saves $$$)              │
│  Auto-start: Wakes on first HTTP request                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">fly.toml Configuration</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff] mb-3">
              <pre>{`# fly.toml
app = "my-jarvis-vk-erez"
primary_region = "iad"

[build]
  dockerfile = "Dockerfile"

[env]
  HOST = "0.0.0.0"
  PORT = "3000"
  RUST_LOG = "info"

[http_service]
  internal_port = 3000
  force_https = true
  auto_stop_machines = "stop"    # Stop after idle
  auto_start_machines = true     # Wake on request
  min_machines_running = 0       # Allow full stop

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1

[mounts]
  source = "vk_data"
  destination = "/data"`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Modified Dockerfile for Fly.io</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3">
              <pre>{`# Dockerfile - modifications for Fly.io

# ... (build stage same as existing) ...

# Runtime stage
FROM alpine:latest AS runtime

RUN apk add --no-cache ca-certificates tini libgcc git

# Create data directory for persistent volume
RUN mkdir -p /data && chown -R appuser:appgroup /data

# Set data paths
ENV VK_DATA_DIR=/data
ENV VK_DB_PATH=/data/vk.db
ENV VK_REPOS_DIR=/data/repos

WORKDIR /data
CMD ["server"]`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">CORS Configuration</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3">
              <pre>{`// crates/server/src/routes/mod.rs - CORS setup

use tower_http::cors::{CorsLayer, Any};

fn cors_layer() -> CorsLayer {
    CorsLayer::new()
        .allow_origin([
            "https://my-jarvis.vercel.app".parse().unwrap(),
            "http://localhost:3000".parse().unwrap(),  // Dev
        ])
        .allow_methods(Any)
        .allow_headers(Any)
        .allow_credentials(true)
}`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Fly.io CLI Commands</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
              <pre>{`# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Create app
fly apps create my-jarvis-vk-erez

# Create persistent volume
fly volumes create vk_data --size 1 --region iad

# Set secrets
fly secrets set ANTHROPIC_API_KEY=sk-ant-...
fly secrets set SUPABASE_JWT_SECRET=...

# Deploy
fly deploy

# Check status
fly status
fly logs`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Fly.io Secrets</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs">
              <table className="w-full text-[#8b949e]">
                <thead><tr className="text-[#e6edf3] border-b border-[#30363d]">
                  <th className="text-left pb-2">Secret</th>
                  <th className="text-left pb-2">Purpose</th>
                </tr></thead>
                <tbody className="font-mono">
                  <tr><td className="py-1">ANTHROPIC_API_KEY</td><td>Claude executor</td></tr>
                  <tr><td className="py-1">OPENAI_API_KEY</td><td>Codex executor</td></tr>
                  <tr><td className="py-1">SUPABASE_JWT_SECRET</td><td>Auth verification</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        {/* === PHASE 7: END-TO-END TESTING === */}
        <details className="mb-4 bg-[#161b22] rounded-lg border border-[#30363d]">
          <summary className="cursor-pointer p-3 text-sm font-semibold text-[#58a6ff] hover:bg-[#1c2128]">
            🧪 PHASE 7: End-to-End Testing — Detailed Architecture
          </summary>
          <div className="p-4 border-t border-[#30363d]">
            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">E2E Test Flow</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-3 overflow-x-auto">
              <pre className="whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────┐
│                       END-TO-END TEST FLOW                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  TEST 1: Authentication Flow                                        │
│  ───────────────────────────────────────────────────────────────   │
│  1. Open https://my-jarvis.vercel.app                               │
│  2. Login with Supabase credentials                                 │
│  3. Verify JWT stored in localStorage                               │
│  4. Verify fly_app_url fetched from user_apps                       │
│  5. Verify WebSocket connection established                         │
│                                                                     │
│  TEST 2: Agent Execution (Claude)                                   │
│  ───────────────────────────────────────────────────────────────   │
│  1. Create new workspace (use_main_branch: true)                    │
│  2. Send message: "Create a hello.txt file with 'Hello World'"      │
│  3. Verify agent appears in Active Agents strip                     │
│  4. Verify streaming output in agent card                           │
│  5. Verify file appears in FileTree                                 │
│  6. Verify file content in Preview panel                            │
│                                                                     │
│  TEST 3: Auto-Stop/Wake                                             │
│  ───────────────────────────────────────────────────────────────   │
│  1. Complete agent task, wait 5+ minutes                            │
│  2. Verify Fly machine stops (fly status shows 'stopped')          │
│  3. Send new message                                                │
│  4. Verify machine wakes (may take 2-5 seconds)                     │
│  5. Verify response received                                        │
│                                                                     │
│  TEST 4: Multiple Executors                                         │
│  ───────────────────────────────────────────────────────────────   │
│  1. Run task with Claude executor                                   │
│  2. Switch to Codex executor in settings                            │
│  3. Run same task                                                   │
│  4. Verify both complete successfully                               │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
`}</pre>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2">Test Checklist</h5>
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[#3fb950] font-medium mb-2">Frontend Tests</p>
                  <ul className="text-[#8b949e] space-y-1">
                    <li>○ Login page renders</li>
                    <li>○ Auth redirect works</li>
                    <li>○ Layout renders 3 panels</li>
                    <li>○ Chat always visible</li>
                    <li>○ Active Agents strip shows/hides</li>
                    <li>○ File tree updates in real-time</li>
                    <li>○ Preview shows file content</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[#3fb950] font-medium mb-2">Backend Tests</p>
                  <ul className="text-[#8b949e] space-y-1">
                    <li>○ Health endpoint responds</li>
                    <li>○ JWT validation works</li>
                    <li>○ WebSocket connects</li>
                    <li>○ Agent spawns correctly</li>
                    <li>○ Main branch mode works</li>
                    <li>○ File changes persist</li>
                    <li>○ Auto-stop triggers</li>
                  </ul>
                </div>
              </div>
            </div>

            <h5 className="text-xs font-medium text-[#e6edf3] mb-2 mt-3">Debug Commands</h5>
            <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#58a6ff]">
              <pre>{`# View Fly.io logs
fly logs -a my-jarvis-vk-erez

# SSH into running machine
fly ssh console -a my-jarvis-vk-erez

# Check machine status
fly status -a my-jarvis-vk-erez

# View Vercel deployment logs
vercel logs my-jarvis.vercel.app

# Test WebSocket connection
websocat wss://my-jarvis-vk-erez.fly.dev/ws`}</pre>
            </div>
          </div>
        </details>

        {/* === COST MODEL === */}
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3 mt-4">Cost Model</h4>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#1e1e1e] rounded-lg p-2 text-center">
            <p className="text-xs text-[#3fb950] font-medium">Vercel</p>
            <p className="text-lg text-[#e6edf3]">$0</p>
            <p className="text-xs text-[#6e7681]">Static hosting</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-2 text-center">
            <p className="text-xs text-[#3fb950] font-medium">Supabase</p>
            <p className="text-lg text-[#e6edf3]">$0</p>
            <p className="text-xs text-[#6e7681]">Free tier</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-2 text-center">
            <p className="text-xs text-[#3fb950] font-medium">Fly.io</p>
            <p className="text-lg text-[#e6edf3]">~$2</p>
            <p className="text-xs text-[#6e7681]">/user/month</p>
          </div>
        </div>
      </>
    ),
    testing: (
      <>
        <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Phase Testing Checklist</h4>

        <div className="mb-4">
          <p className="text-xs text-[#60a5fa] font-medium mb-2">Phase 1-2: Local VK</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">VK runs locally</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Agent executes on main branch (no worktree)</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">File changes persist correctly</span></div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-[#60a5fa] font-medium mb-2">Phase 3-4: React + Auth</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">New layout renders correctly</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Chat panel always visible</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Supabase login works</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">JWT passed to backend</span></div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-[#60a5fa] font-medium mb-2">Phase 5-6: Deployment</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">React loads from Vercel</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">WebSocket connects to Fly.io</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">CORS configured correctly</span></div>
          </div>
        </div>

        <div>
          <p className="text-xs text-[#60a5fa] font-medium mb-2">Phase 7: E2E</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Full flow: Login → Chat → Agent runs → Files update</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Auto-stop after 5 min works</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Auto-wake on reconnect works</span></div>
            <div className="flex items-center gap-2"><span className="text-[#6e7681]">○</span><span className="text-[#8b949e]">Multiple executors work (Claude, Codex)</span></div>
          </div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 14, 2026 - 00:45</div>
          <div className="text-sm text-[#3fb950] font-medium">UI Evolution: Active Agents Strip</div>
          <p className="text-sm text-[#8b949e]">
            Refined UI concept: Keep Kanban but reframe as &quot;Active Agents&quot; strip. Strip only appears when Jarvis dispatches helpers. Click agent card to see output. VK&apos;s tasks = agents, same backend.
          </p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 14, 2026 - 00:35</div>
          <div className="text-sm text-[#58a6ff] font-medium">Ticket Created</div>
          <p className="text-sm text-[#8b949e]">
            Comprehensive MVP roadmap after deep architecture discussion. Decision: Fork VK, remove worktrees, chat-first UI, static React on Vercel, VK Rust on Fly.io.
          </p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 14, 2026 - 00:00</div>
          <div className="text-sm text-[#f59e0b] font-medium">Architecture Analysis</div>
          <p className="text-sm text-[#8b949e]">
            Analyzed VK&apos;s worktree system. Moderate difficulty (15-25 hrs) to remove. Key insight: Orchestrator model doesn&apos;t need git isolation - Jarvis coordinates to avoid conflicts.
          </p>
        </div>
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 13, 2026 - 23:30</div>
          <div className="text-sm text-[#3fb950] font-medium">VK Deep Dive Complete</div>
          <p className="text-sm text-[#8b949e]">
            Confirmed: VK uses WebSockets + JSON Patch (not HTTP streaming). Executor pattern supports Claude, Codex, Gemini, Cursor. Apache 2.0 license - commercial OK.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 202,
    title: "Vibe Kanban Deep Research",
    status: "done",
    steps: [
      { text: "Fetch vibekanban.com official documentation", done: true },
      { text: "Search GitHub BloopAI/vibe-kanban for skip-worktree options", done: true },
      { text: "Review all environment variables", done: true },
      { text: "Search feature requests for direct mode", done: true },
      { text: "Review architecture - Rust backend is core design", done: true },
      { text: "Confirm MCP server integration details", done: true },
      { text: "Document best practices from Vibe Guide", done: true },
    ],
    requirements: (
      <>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Research Goal</h3>
        <p className="text-sm text-[#8b949e] mb-4">
          Deep research on Vibe Kanban to understand if native &quot;direct mode&quot; exists - a way for agents to work on main branch without worktree isolation.
        </p>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Key Findings</h3>
        <div className="bg-[#1a3b5c] border-l-4 border-[#58a6ff] p-3 rounded-r-lg mb-4">
          <p className="text-sm text-[#f85149] font-medium mb-2">NO Native Direct Mode Exists</p>
          <p className="text-sm text-[#8b949e]">
            VK ALWAYS creates worktrees. This is by design - &quot;Isolation is a prerequisite for autonomy&quot;.
            No flag, environment variable, or configuration option to skip worktree creation.
          </p>
        </div>
        <h3 className="text-base font-semibold text-[#e6edf3] mb-3">Our Workaround is Valid</h3>
        <div className="bg-[#1a3a1a] border-l-4 border-[#3fb950] p-3 rounded-r-lg">
          <p className="text-sm text-[#3fb950] font-medium mb-2">WORKING DIRECTORY Pattern Works</p>
          <p className="text-sm text-[#8b949e]">
            Agents CAN write to any path on the filesystem. Our workaround tells agents to write to main repo instead of worktree.
            This is unofficial but functional.
          </p>
        </div>
      </>
    ),
    architecture: (
      <>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">VK Architecture Overview</h4>
        <div className="bg-[#1e1e1e] rounded-lg p-3 mb-4">
          <ul className="list-disc list-inside text-xs text-[#8b949e] space-y-1">
            <li>Rust backend (50.8%) + TypeScript frontend (46.4%)</li>
            <li>SQLite for workflow state, Git for code state</li>
            <li>Worktrees at: ~/.vibe-kanban/workspaces/&#123;workspace_id&#125;/</li>
            <li>Branch naming: vk/&#123;hash&#125;-&#123;task-name&#125;</li>
          </ul>
        </div>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">MCP Server Configuration</h4>
        <div className="bg-[#0d1117] rounded-lg p-3 font-mono text-xs text-[#8b949e] mb-4">
          <pre>{`{
  "mcpServers": {
    "vibe_kanban": {
      "command": "npx",
      "args": ["-y", "vibe-kanban@latest", "--mcp"]
    }
  }
}`}</pre>
        </div>
        <h4 className="text-sm font-medium text-[#60a5fa] mb-3">Supported Agents</h4>
        <p className="text-xs text-[#8b949e]">
          Claude Code, Gemini CLI, Codex, Amp, Cursor CLI, Qwen Code, Opencode, Copilot, Droid
        </p>
      </>
    ),
    testing: (
      <>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Confirmed no skip-worktree flag exists</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Reviewed all environment variables</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Searched GitHub issues for feature requests</span></div>
          <div className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span><span className="text-[#8b949e]">Validated WORKING DIRECTORY workaround</span></div>
        </div>
      </>
    ),
    log: (
      <div className="border-l-2 border-[#333] pl-4 space-y-4">
        <div>
          <div className="text-xs text-[#6e7681] mb-1">Jan 14, 2026</div>
          <div className="text-sm text-[#3fb950] font-medium">Research Complete</div>
          <p className="text-sm text-[#8b949e]">
            Comprehensive research on VK. Conclusion: No native direct mode. Our workaround is valid.
            Alternative: Run Claude Code directly without VK for main branch work.
          </p>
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
    <div className="flex h-screen">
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
                  {selectedTicket.steps.map((step, i) => {
                    const isPhaseHeader = step.text.startsWith("PHASE ");
                    if (isPhaseHeader) {
                      return (
                        <h3 key={i} className="text-base font-semibold text-[#60a5fa] mt-4 mb-1 pt-2 border-t border-[#333] first:border-t-0 first:mt-0 first:pt-0">
                          {step.text}
                        </h3>
                      );
                    }
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <span className={`text-lg ${step.done ? "text-[#3fb950]" : "text-[#6e7681]"}`}>
                          {step.done ? "✓" : "○"}
                        </span>
                        <span className={`text-sm ${step.done ? "text-[#8b949e]" : "text-[#e6edf3]"}`}>
                          {step.text}
                        </span>
                      </div>
                    );
                  })}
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
