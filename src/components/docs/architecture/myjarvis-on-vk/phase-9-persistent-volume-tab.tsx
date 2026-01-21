"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Circle, AlertTriangle, Server, Database, FileCode, Terminal, HardDrive } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 9",
  title: "Persistent Volume & Claude Code Setup",
  status: "in-progress",
  statusColor: "#f59e0b",
  updatedDate: "January 21, 2026",
  keyInsight: "OLD my-jarvis-agent had ENV HOME=/home/node with volume at /home/node. NEW my-jarvis-agent-vk uses Alpine with appuser (no home) and volume at /data. Fix: ENV HOME=/data.",
};

// Tasks with completion status
const tasks = [
  { text: "Analyze OLD my-jarvis-agent persistence architecture", done: true },
  { text: "Analyze NEW my-jarvis-agent-vk and identify gap", done: true },
  { text: "Document root cause: Alpine adduser -S + missing ENV HOME", done: true },
  { text: "Document the fix: ENV HOME=/data in Dockerfile", done: true },
  { text: "Add ENV HOME=/data to Dockerfile", done: false },
  { text: "Create .claude directory structure on persistent volume", done: false },
  { text: "Add Claude config initialization to startup script (simple approach first)", done: false },
  { text: "Test: Deploy update → claude login persists → no re-auth needed", done: false },
  { text: "Verify: Claude Code doesn't overwrite .claude.json (if it does, add patch script)", done: false },
];

// Architecture comparison
const architectureComparison = {
  old: {
    name: "OLD (my-jarvis-agent) ✅",
    color: "#3fb950",
    details: [
      { label: "Base Image", value: "node:20 (Debian-based)" },
      { label: "User", value: "node (built-in, has /home/node)" },
      { label: "ENV HOME", value: "/home/node ✅" },
      { label: "WORKDIR", value: "/home/node" },
      { label: "Volume Mount", value: "/home/node (matches HOME)" },
      { label: "Claude Config", value: "setup-new-app.sh creates .claude.json" },
    ],
  },
  new: {
    name: "NEW (my-jarvis-agent-vk) ❌",
    color: "#f85149",
    details: [
      { label: "Base Image", value: "Alpine (minimal)" },
      { label: "User", value: "appuser (adduser -S, no home dir)" },
      { label: "ENV HOME", value: "NOT SET ❌" },
      { label: "WORKDIR", value: "/data" },
      { label: "Volume Mount", value: "/data" },
      { label: "Claude Config", value: "Nothing - no initialization" },
    ],
  },
};

// Root cause analysis
const rootCauseAnalysis = [
  {
    issue: "Alpine adduser -S creates system user",
    explanation: "System users don't get home directories by default. The -S flag is for service accounts.",
    impact: "appuser has no /home/appuser directory",
  },
  {
    issue: "No ENV HOME in Dockerfile",
    explanation: "Without explicit HOME, the system tries to determine it from /etc/passwd",
    impact: "dirs::home_dir() in Rust returns wrong/nonexistent path",
  },
  {
    issue: "Volume at /data, but HOME points elsewhere",
    explanation: "Persistent volume is mounted at /data, but Claude Code looks in HOME for config",
    impact: "Claude writes to ephemeral container filesystem, lost on redeploy",
  },
];

// Files that need persistence
const persistentFiles = [
  { path: "~/.claude.json", description: "Claude Code main configuration", critical: true },
  { path: "~/.claude/", description: "Claude Code session data, auth tokens", critical: true },
  { path: "~/.claude/statsig/", description: "Feature flags and analytics", critical: false },
  { path: "~/.config/", description: "General config directory (some tools use this)", critical: false },
];

// The fix - code changes
const dockerfileFix = {
  current: `# Current Dockerfile (problematic)
FROM rust:alpine AS builder
# ... build steps ...

FROM alpine:latest
RUN addgroup -S appgroup && adduser -u 1001 -S appuser -G appgroup
# NO ENV HOME SET!
WORKDIR /data
RUN chown -R appuser:appgroup /data
USER appuser`,
  fixed: `# Fixed Dockerfile
FROM rust:alpine AS builder
# ... build steps ...

FROM alpine:latest
RUN addgroup -S appgroup && adduser -u 1001 -S appuser -G appgroup

# CRITICAL: Set HOME to persistent volume location
ENV HOME=/data

WORKDIR /data

# Create .claude directory structure
RUN mkdir -p /data/.claude && chown -R appuser:appgroup /data

USER appuser`,
};

// Startup script addition
const startupScriptFix = `# Add to start.sh - Claude config initialization
# Ensure .claude directory exists
mkdir -p "$HOME/.claude"

# Create .claude.json if it doesn't exist
# NOTE: Start simple - create config once. If Claude Code overwrites it,
# we'll add a patch script like the old my-jarvis-agent had.
if [ ! -f "$HOME/.claude.json" ]; then
  echo '{"projects":{"/data/app":{"allowedTools":["Bash","Read","Write","Edit","Glob","Grep","TodoRead","TodoWrite","WebFetch","WebSearch","Task","mcp__vibe_kanban__*"]}}}' > "$HOME/.claude.json"
  echo "Created initial Claude config at $HOME/.claude.json"
fi`;

// Verification steps
const verificationSteps = [
  { step: 1, action: "SSH into Fly machine", command: "fly ssh console -a my-jarvis-agent-vk-erez" },
  { step: 2, action: "Check HOME variable", command: "echo $HOME  # Should output: /data" },
  { step: 3, action: "Check .claude.json exists", command: "ls -la $HOME/.claude.json" },
  { step: 4, action: "Run claude login", command: "claude login" },
  { step: 5, action: "Redeploy the app", command: "fly deploy" },
  { step: 6, action: "SSH again and verify auth persists", command: "claude --version  # Should work without re-login" },
];

export default function Phase9PersistentVolumeTab() {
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
          <AlertTriangle className="w-5 h-5 text-[#f85149]" />
          The Problem
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
          <p className="text-sm text-[#e6edf3] mb-3">
            Every time the Fly.io machine is updated/redeployed, users must re-authenticate with <code className="bg-[#333] px-1 rounded">claude login</code>.
          </p>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li>• <strong className="text-[#e6edf3]">Symptom:</strong> Authentication token lost after every deploy</li>
            <li>• <strong className="text-[#e6edf3]">Cause:</strong> Claude Code saves auth in HOME directory, which isn't on persistent volume</li>
            <li>• <strong className="text-[#e6edf3]">Impact:</strong> Poor UX - manual re-login required after every update</li>
          </ul>
        </div>
      </section>

      {/* Architecture Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#58a6ff]" />
          Architecture Comparison
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Old Architecture */}
          <div className="bg-[#252525] rounded-lg p-4 border" style={{ borderColor: `${architectureComparison.old.color}30` }}>
            <h3 className="text-sm font-medium mb-3" style={{ color: architectureComparison.old.color }}>
              {architectureComparison.old.name}
            </h3>
            <div className="space-y-2">
              {architectureComparison.old.details.map((item) => (
                <div key={item.label} className="flex justify-between text-xs">
                  <span className="text-[#8b949e]">{item.label}</span>
                  <span className="text-[#e6edf3] font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          {/* New Architecture */}
          <div className="bg-[#252525] rounded-lg p-4 border" style={{ borderColor: `${architectureComparison.new.color}30` }}>
            <h3 className="text-sm font-medium mb-3" style={{ color: architectureComparison.new.color }}>
              {architectureComparison.new.name}
            </h3>
            <div className="space-y-2">
              {architectureComparison.new.details.map((item) => (
                <div key={item.label} className="flex justify-between text-xs">
                  <span className="text-[#8b949e]">{item.label}</span>
                  <span className="text-[#e6edf3] font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Root Cause Analysis */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#f59e0b]" />
          Root Cause Analysis
        </h2>
        <div className="space-y-3">
          {rootCauseAnalysis.map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-lg font-bold text-[#f59e0b]">{i + 1}</span>
                <div>
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{item.issue}</h4>
                  <p className="text-xs text-[#8b949e] mb-2">{item.explanation}</p>
                  <p className="text-xs text-[#f85149]"><strong>Impact:</strong> {item.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Files That Need Persistence */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-[#3fb950]" />
          Files That Need Persistence
        </h2>
        <div className="space-y-2">
          {persistentFiles.map((file) => (
            <div key={file.path} className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <code className="text-sm text-[#58a6ff] font-mono">{file.path}</code>
                <span className="text-xs text-[#8b949e]">{file.description}</span>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded ${file.critical ? 'bg-[#f85149]/20 text-[#f85149]' : 'bg-[#6e7681]/20 text-[#6e7681]'}`}>
                {file.critical ? 'critical' : 'optional'}
              </span>
            </div>
          ))}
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
              <span className="text-sm text-[#e6edf3]">
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* The Fix - Dockerfile */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#3fb950]" />
          The Fix: Dockerfile Changes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border border-[#f85149]/30">
            <span className="text-xs text-[#f85149] mb-2 block">Current (Broken)</span>
            <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{dockerfileFix.current}</pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
            <span className="text-xs text-[#3fb950] mb-2 block">Fixed</span>
            <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{dockerfileFix.fixed}</pre>
          </div>
        </div>
      </section>

      {/* The Fix - Startup Script */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#58a6ff]" />
          The Fix: Startup Script Addition
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 border border-[#58a6ff]/30">
          <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto whitespace-pre-wrap">{startupScriptFix}</pre>
        </div>
      </section>

      {/* Verification Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
          Verification Steps
        </h2>
        <div className="space-y-3">
          {verificationSteps.map((step) => (
            <div key={step.step} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {step.step}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-[#e6edf3] mb-1">{step.action}</p>
                  <code className="text-xs text-[#8b949e] font-mono">{step.command}</code>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Insight Box */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Key Insight</h2>
        <p className="text-sm text-[#e6edf3]">
          The OLD my-jarvis-agent worked because it used a <code className="bg-[#333] px-1 rounded">node:20</code> image
          with a built-in <code className="bg-[#333] px-1 rounded">node</code> user that has <code className="bg-[#333] px-1 rounded">/home/node</code>,
          AND the volume was mounted at <code className="bg-[#333] px-1 rounded">/home/node</code>, AND <code className="bg-[#333] px-1 rounded">ENV HOME=/home/node</code> was set.
          All three aligned. The NEW implementation broke this alignment.
        </p>
      </section>

      {/* Deliverable */}
      <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <h2 className="text-lg font-semibold text-[#f85149] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          Claude Code authentication and configuration persist across Fly.io deployments.
          Users authenticate once with <code className="bg-[#333] px-1 rounded">claude login</code> and never need to re-authenticate
          unless their token expires naturally.
        </p>
      </section>

      {/* Future Consideration */}
      <section className="bg-[#6e7681]/10 rounded-xl p-6 border border-[#6e7681]/30">
        <h2 className="text-lg font-semibold text-[#6e7681] mb-2">Future Consideration (If Needed)</h2>
        <p className="text-sm text-[#8b949e] mb-3">
          The OLD my-jarvis-agent had a <code className="bg-[#333] px-1 rounded">patch-claude-config.sh</code> background script
          that waited for Claude Code to initialize, then merged the projects config. This was needed because Claude Code
          would overwrite <code className="bg-[#333] px-1 rounded">.claude.json</code> on startup.
        </p>
        <p className="text-sm text-[#e6edf3]">
          <strong>Our approach:</strong> Start simple - create config once in startup script. If testing reveals that
          Claude Code overwrites it, we'll add a similar patch script. No need to over-engineer until we confirm the problem exists.
        </p>
      </section>
    </div>
  );
}
