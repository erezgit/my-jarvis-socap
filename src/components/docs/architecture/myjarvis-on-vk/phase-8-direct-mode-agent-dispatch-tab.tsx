"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Circle, GitBranch, Server, Zap, Code, Database, MessageSquare, Users } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 8",
  title: "Direct Mode Agent Dispatch",
  status: "in-progress",
  statusColor: "#f59e0b", // orange/amber
  updatedDate: "January 21, 2026",
  updatedTime: "01:50",
  keyInsight: "All agents on Fly.io should share /data/app directly. No worktrees = simpler architecture, faster startup, shared context.",
};

// Tasks with completion status
const tasks = [
  { text: "Research MCP start_workspace_session flow", done: true },
  { text: "Create architecture document for skip_worktree agent dispatch", done: true },
  { text: "Add skip_worktree parameter to StartWorkspaceSessionRequest in MCP", done: false },
  { text: "Add main_working_dir parameter (default /data/app)", done: false },
  { text: "Update start_workspace_session to pass parameters through", done: false },
  { text: "Regenerate TypeScript types (pnpm run generate-types)", done: false },
  { text: "Deploy to Fly.io and test", done: false },
  { text: "Auto-detect Jarvis mode and default skip_worktree=true", done: false },
];

// Current vs Target architecture
const architectureComparison = {
  current: {
    name: "Current (Hardcoded)",
    color: "#6e7681",
    code: `// task_server.rs line 700-706
let payload = CreateTaskAttemptBody {
    task_id,
    executor_profile_id,
    repos: workspace_repos,
    skip_worktree: false,  // HARDCODED!
    main_working_dir: None,
};`,
  },
  target: {
    name: "Target (Configurable)",
    color: "#3fb950",
    code: `// task_server.rs - proposed
let payload = CreateTaskAttemptBody {
    task_id,
    executor_profile_id,
    repos: workspace_repos,
    skip_worktree: skip_worktree.unwrap_or(false),
    main_working_dir: main_working_dir.or_else(|| {
        if skip_worktree.unwrap_or(false) {
            Some("/data/app".to_string())
        } else {
            None
        }
    }),
};`,
  },
};

// MCP Request Schema Changes
const schemaChanges = {
  current: `#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub struct StartWorkspaceSessionRequest {
    pub task_id: Uuid,
    pub executor: String,
    pub variant: Option<String>,
    pub repos: Vec<McpWorkspaceRepoInput>,
    // No skip_worktree parameter!
}`,
  proposed: `#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub struct StartWorkspaceSessionRequest {
    pub task_id: Uuid,
    pub executor: String,
    pub variant: Option<String>,
    pub repos: Vec<McpWorkspaceRepoInput>,

    #[serde(default)]
    #[schemars(description = "Skip worktree, work on main")]
    pub skip_worktree: Option<bool>,

    #[schemars(description = "Working dir (default /data/app)")]
    pub main_working_dir: Option<String>,
}`,
};

// Data flow diagram
const dataFlow = [
  { from: "Jarvis Session", to: "MCP Tool", action: "start_workspace_session" },
  { from: "MCP Tool", to: "Backend API", action: "POST /api/task-attempts" },
  { from: "Backend API", to: "Container Service", action: "create workspace" },
  { from: "Container Service", to: "/data/app", action: "if skip_worktree=true" },
];

// What already works
const existingSupport = [
  {
    component: "CreateTaskAttemptBody",
    file: "task_attempts.rs:141-151",
    status: "ready",
    description: "Already has skip_worktree and main_working_dir fields",
  },
  {
    component: "Container Service",
    file: "container.rs:926-945",
    status: "ready",
    description: "Detects branch=='main' and uses /data/app directly",
  },
  {
    component: "Frontend (Jarvis mode)",
    file: "CreateChatBoxContainer.tsx:169",
    status: "ready",
    description: "Already sends skip_worktree:true for Jarvis sessions",
  },
  {
    component: "MCP start_workspace_session",
    file: "task_server.rs:700-706",
    status: "needs update",
    description: "Currently hardcodes skip_worktree:false",
  },
];

// Benefits of direct mode
const benefits = [
  { icon: Zap, text: "Faster startup - no git worktree creation", color: "#f59e0b" },
  { icon: Database, text: "Shared context - agents see each other's files", color: "#3fb950" },
  { icon: Server, text: "Simpler architecture - one working directory", color: "#58a6ff" },
  { icon: Users, text: "Coordination - Jarvis can dispatch and follow-up", color: "#ec4899" },
];

// Considerations
const considerations = [
  {
    title: "Shared Working Directory",
    risk: "medium",
    description: "Multiple agents modify the same files. Could conflict if not coordinated.",
    mitigation: "In practice, Jarvis dispatches one agent at a time. Agents work on different files.",
  },
  {
    title: "Git Commits",
    risk: "low",
    description: "All agents commit to main branch.",
    mitigation: "This is desired for Jarvis mode - all work goes to main.",
  },
  {
    title: "Repos Parameter",
    risk: "low",
    description: "The repos parameter is less meaningful in skip_worktree mode.",
    mitigation: "Could make repos optional when skip_worktree=true in future.",
  },
];

export default function Phase8DirectModeAgentDispatchTab() {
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

      {/* Problem Statement */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#f59e0b]" />
          The Problem
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f59e0b]">
          <p className="text-sm text-[#e6edf3] mb-3">
            When Jarvis runs on Fly.io and wants to dispatch a worker agent via MCP, what happens?
          </p>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li>• <strong className="text-[#e6edf3]">Current:</strong> MCP hardcodes <code className="bg-[#333] px-1 rounded">skip_worktree: false</code>, trying to create a worktree</li>
            <li>• <strong className="text-[#e6edf3]">Problem:</strong> On Fly.io there's only <code className="bg-[#333] px-1 rounded">/data/app</code> - creating worktrees is messy</li>
            <li>• <strong className="text-[#e6edf3]">Solution:</strong> Let MCP pass <code className="bg-[#333] px-1 rounded">skip_worktree: true</code> so agents use <code className="bg-[#333] px-1 rounded">/data/app</code> directly</li>
          </ul>
        </div>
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
              <span className={`text-sm ${task.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <ArrowRight className="w-5 h-5 text-[#58a6ff]" />
          Data Flow
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {dataFlow.map((step, i) => (
            <React.Fragment key={i}>
              <div className="bg-[#252525] rounded-lg px-3 py-2">
                <span className="text-sm text-[#e6edf3]">{step.from}</span>
              </div>
              <div className="flex items-center gap-1">
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <span className="text-xs text-[#6e7681]">{step.action}</span>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              </div>
            </React.Fragment>
          ))}
          <div className="bg-[#3fb950]/20 border border-[#3fb950]/30 rounded-lg px-3 py-2">
            <span className="text-sm text-[#3fb950]">/data/app</span>
          </div>
        </div>
      </section>

      {/* What Already Works */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
          What Already Works
        </h2>
        <div className="space-y-3">
          {existingSupport.map((item) => (
            <div key={item.component} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{item.component}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  item.status === 'ready' ? 'bg-[#3fb950]/20 text-[#3fb950]' : 'bg-[#f59e0b]/20 text-[#f59e0b]'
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

      {/* Code Changes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#f59e0b]" />
          Code Changes Required
        </h2>

        {/* MCP Request Schema */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-[#8b949e] mb-3">MCP Request Schema (StartWorkspaceSessionRequest)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#252525] rounded-lg p-4 border border-[#6e7681]/30">
              <span className="text-xs text-[#6e7681] mb-2 block">Current</span>
              <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{schemaChanges.current}</pre>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
              <span className="text-xs text-[#3fb950] mb-2 block">Proposed</span>
              <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{schemaChanges.proposed}</pre>
            </div>
          </div>
        </div>

        {/* Payload Logic */}
        <div>
          <h3 className="text-sm font-medium text-[#8b949e] mb-3">Payload Logic (start_workspace_session function)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#252525] rounded-lg p-4 border border-[#6e7681]/30">
              <span className="text-xs text-[#6e7681] mb-2 block">{architectureComparison.current.name}</span>
              <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{architectureComparison.current.code}</pre>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
              <span className="text-xs text-[#3fb950] mb-2 block">{architectureComparison.target.name}</span>
              <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{architectureComparison.target.code}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#3fb950]" />
          Benefits
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${benefit.color}20` }}
              >
                <benefit.icon className="w-4 h-4" style={{ color: benefit.color }} />
              </div>
              <span className="text-sm text-[#e6edf3]">{benefit.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Considerations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Considerations</h2>
        <div className="space-y-3">
          {considerations.map((item) => (
            <div key={item.title} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#e6edf3]">{item.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  item.risk === 'low' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  item.risk === 'medium' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' :
                  'bg-[#f85149]/20 text-[#f85149]'
                }`}>
                  {item.risk} risk
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-2">{item.description}</p>
              <p className="text-xs text-[#6e7681]"><strong>Mitigation:</strong> {item.mitigation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Files to Modify */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-[#58a6ff]" />
          Files to Modify
        </h2>
        <div className="space-y-2">
          <div className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
            <code className="text-sm text-[#e6edf3]">crates/server/src/mcp/task_server.rs</code>
            <span className="text-xs text-[#f59e0b]">main change</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
            <code className="text-sm text-[#e6edf3]">shared/types.ts</code>
            <span className="text-xs text-[#6e7681]">auto-generated</span>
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
              <span className="text-sm text-[#e6edf3]">Phase 7: Chat UI Customization (Jarvis mode foundation)</span>
              <span className="text-xs text-[#3fb950] ml-auto">completed</span>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Backend skip_worktree support</span>
              <span className="text-xs text-[#3fb950] ml-auto">ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Jarvis running on Fly.io can dispatch worker agents via MCP with <code className="bg-[#333] px-1 rounded">skip_worktree: true</code>.
          All agents share <code className="bg-[#333] px-1 rounded">/data/app</code> - no worktrees, no git branch overhead,
          faster startup, shared context.
        </p>
      </section>
    </div>
  );
}
